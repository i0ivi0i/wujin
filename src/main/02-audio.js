/* ===== 《无尽公路》共享音频播放层 =====
 * 全部声音为构建期烘焙的 44.1kHz MP3 (audio/manifest.json 清单),
 * 运行时只做: 取文件 -> decodeAudioData -> BufferSource + Gain 播放/混音。
 * 主链 EQ (highpass124/lowpass5740/peaking3100) 已烘进每条 clip;
 * shots 母线 EQ 已烘进枪 stem; impacts 母线 EQ 与移动端压缩器去掉
 * (压缩依赖混音电平无法烘焙, 主增益 .53 保留, 见 createMasterChain)。
 * 声像: 左右双 Gain 等功率律; 双 Gain 必须经 ChannelMerger 才能真正
 * 分到左右声道 (单 Gain 直连 destination 只会单声道上混), 故默认
 * panMode='merger' (另用 ChannelSplitter 保立体声 clip 的声像);
 * 若平台白名单不许 merger/splitter, init 时传 panMode='direct',
 * 此时声像退化为无声像 (增益补偿仍保留), 其余功能不变。
 *
 * 与基座的接口映射 (签名保持, 集成时按此替换):
 * [02-audio.js 整文件删除, 由本层顶替]
 *   sparkleArpeggio(ctx,name) -> 同名函数, 返回乐器 MP3 缓冲 (未就绪 null)
 *   playCue(ctx,key)          -> 同名函数, key='soft:0'接触 / 'flyover-right'等 ambience
 *   renderWeaponBuffer(ctx,name,right) -> 同名函数, 返回 ambience 缓冲
 *   AudioEngine               -> 同名类, shot(...) 签名不变, 但返回 shot 描述符
 *                                (多源分解混音无法用单个缓冲表达), 须经 send 播放
 *   midiNoteFor / instrumentDurations -> 同名保留 (音序器依赖)
 *   playSfx(profile)/unlockAudio() -> 同名保留, 语义变为预加载 MP3/就绪查询
 *   PcmBuilder/ambienceRecipes/synthInstrument/采样片段表 -> 删除 (已烘焙)
 * [06-online.js 音频段删除]
 *   ch(ctx,dest,isShots)      -> 同名函数, 直接返回 dest (EQ 已烘/已去)
 *   _u(ctx,name)              -> 同名函数, 返回 accent 缓冲
 *   $u(ctx,type,s,i)          -> 同名函数, 返回最近代表 captain 缓冲;
 *                                想要变体音高抖动改用 AudioLayer.captainClip
 *   WA/JA/XA/YA/ZA            -> 删除 (已烘焙, 代表映射表在本层)
 * [07-music-boot.js]
 *   音序器 no 类 (14曲/5档强度 road/push/boost/boss/final) 原样保留,
 *   仅两处换: sample(e) 仍调 sparkleArpeggio (已顶替);
 *   voice(...) 函数体换成 AudioLayer.playInstrument(...) —— 乐器 clip
 *   烘焙时缩放 0.6 防削波, playInstrument 内含 x(1/0.6) 补偿;
 *   若坚持不改 voice, 须把 score.level(musicGain) 改为
 *   score.level(musicGain / 0.6), 否则音乐整体低 4.4dB。
 *   ao.create() 母线搭建换 AudioLayer.createMasterChain(ctx,settings,mobile)
 *   ao.warm()   换 AudioLayer.warm(); ao.wake() 里 1 采样静音源删除
 *               (改为首个手势时 ctx.resume + AudioLayer.preload())
 *   ao.place/contactClip/balance 保留逻辑或换本层 sendClip 内置量化;
 *   ao.send(e,s,i,r,n,a,o) 函数体换:
 *     var h = AudioLayer.sendClip(this.ctx, this, e, s, i, r, n, a, o);
 *     if (h) { h.onended = this.ended; this.playing.add(h); }
 *     return h;
 *     (this 须含 mix/ambience/impacts/launchesBus/mobile, 与原字段同名;
 *      返回句柄含 stop()/onended, 兼容 attackNode/alarmNode/playing 集合)
 *   ao.special 的取缓冲换 AudioLayer.captainClip(e,s,n) 并把 rate 传 sendClip
 *   ao.accent/sample/detail 取缓冲分别换 accentClip/contactClip/detailClip
 *   ao.note/theme 换 AudioLayer.note/theme (theme 琶音已烘一条)
 *   ao.fire/audition 的 launches.shot(...) 不变, 结果经 send 播放 (分解混音)
 */
var AudioLayer = (() => {
  'use strict';
  var INSTRUMENTS = ['pad', 'keys', 'wire', 'glass', 'reed', 'pluck', 'bass', 'kick',
    'snare', 'hat', 'tom', 'rim', 'clap', 'drive', 'strings', 'brass'];
  var AMBIENCE = ['coastWind', 'railWind', 'highWind', 'rifle', 'scatter', 'gatling',
    'rail', 'arc', 'nova', 'prism', 'seeker', 'glacier', 'fire', 'ice', 'spark',
    'split', 'through', 'core', 'flyover', 'sortie', 'drones', 'wolf', 'chopper',
    'titan', 'warden', 'dragon', 'wisp', 'disc', 'slip', 'evade', 'latch', 'stepUp',
    'unlock', 'install', 'promote', 'evolve', 'recover', 'collect', 'ready',
    'surplus', 'chest', 'arrival', 'victory', 'danger', 'fatal', 'meteor', 'arrows',
    'surge', 'frost', 'thunder', 'sweep', 'impact', 'incoming', 'kick', 'rim', 'tick'];
  var CONTACT = ['soft', 'skitter', 'rotor', 'armor', 'shield', 'glass', 'heavy',
    'core', 'crit', 'spinOut', 'unseal', 'buckle', 'break', 'cascade', 'crush',
    'rupture', 'guarded', 'depleted', 'deflect', 'zoneHit', 'collision', 'barrier',
    'energy', 'heavyHit', 'pierced', 'revive', 'down', 'penalty', 'low', 'tap', 'rumble'];
  var ACCENTS = ['incoming', 'fork', 'shatter', 'needle', 'release', 'burst'];
  var AMMO = ['fire', 'ice', 'spark', 'split', 'through', 'core']; // 01 ammo 顺序, ammoMix 每种2bit
  var GUN_PROFILES = { // 01 weaponAudioProfiles 的 speed/pellets (shot 分解用)
    rifle: { speed: 61, pellets: 1 }, scatter: { speed: 54, pellets: 3 },
    gatling: { speed: 73, pellets: 1 }, rail: { speed: 111, pellets: 1 },
    arc: { speed: 64, pellets: 1 }, nova: { speed: 41, pellets: 1 },
    prism: { speed: 79, pellets: 2 }, seeker: { speed: 44, pellets: 1 },
    glacier: { speed: 96, pellets: 1 },
  };
  var CAPTAIN_REPS = { // captain/<type>/<idx> 烘焙所用 motion 索引 s
    entry: [0, 9, 18, 27], charge: [0, 9, 18, 27], launch: [0, 9, 18, 27],
    side: [0, 1, 2, 3], body: [0, 9, 18, 27], plate: [0, 9, 18, 27],
    fracture: [0, 9, 18, 27], finish: [0, 9, 18, 27],
    pick: [0, 2, 4, 6], shuffle: [0, 2, 4, 6],
  };
  var INSTRUMENT_COMP = 1 / 0.6; // 乐器烘焙缩放补偿
  var THEME_BAKED_GAIN = 0.084 * 4; // theme 烘焙增益 x 放大倍数

  var audioState = {
    ctx: null, baseUrl: 'audio/', manifest: null, manifestPromise: null,
    buffers: new Map(), pending: new Map(), loadArrayBuffer: null,
    panMode: 'merger', maxVoices: 48, voices: new Set(), gainPool: [], seq: 0,
    encoderDelay: 0, // MP3 编码延迟补偿(秒), 默认0; 真机若整体迟滞可设0.025
  };

  function allKeys() {
    var keys = [];
    INSTRUMENTS.forEach((INSTRUMENTS2) => keys.push('instrument/' + INSTRUMENTS2));
    AMBIENCE.forEach((AMBIENCE2) => keys.push('ambience/' + AMBIENCE2));
    keys.push('ambience/sortie-right', 'ambience/flyover-right');
    CONTACT.forEach((CONTACT2) => { for (var allKeysNumericValue = 0; allKeysNumericValue < 4; allKeysNumericValue++) keys.push('contact/' + CONTACT2 + '/' + allKeysNumericValue); });
    Object.keys(CAPTAIN_REPS).forEach((allKeysItem) => { for (var allKeysNumericValue = 0; allKeysNumericValue < 4; allKeysNumericValue++) keys.push('captain/' + allKeysItem + '/' + allKeysNumericValue); });
    ACCENTS.forEach((ACCENTS2) => keys.push('accent/' + ACCENTS2));
    keys.push('theme');
    Object.keys(GUN_PROFILES).forEach((allKeysItem) => { for (var allKeysNumericValue = 0; allKeysNumericValue < 5; allKeysNumericValue++) keys.push('stem/' + allKeysItem + '/' + allKeysNumericValue); });
    return keys;
  }
  function keyToFile(keyToFile2) {
    var entry = audioState.manifest && audioState.manifest.clips && audioState.manifest.clips[keyToFile2];
    if (entry && entry.file) return entry.file;
    return keyToFile2.replace(/\//g, '-') + '.mp3'; // 命名约定与烘焙脚本一致
  }
  function fetchArrayBuffer(fetchArrayBuffer2) {
    if (audioState.loadArrayBuffer) return audioState.loadArrayBuffer(fetchArrayBuffer2);
    return fetch(fetchArrayBuffer2).then((resolvedValue) => {
      if (!resolvedValue.ok) throw new Error('audio fetch ' + resolvedValue.status + ' ' + fetchArrayBuffer2);
      return resolvedValue.arrayBuffer();
    });
  }
  function loadManifest() {
    if (audioState.manifest) return Promise.resolve(audioState.manifest);
    if (!audioState.manifestPromise) {
      audioState.manifestPromise = fetchArrayBuffer(audioState.baseUrl + 'manifest.json')
        .then((resolvedValue) => { audioState.manifest = JSON.parse(new TextDecoder().decode(resolvedValue)); return audioState.manifest; })
        .catch(() => { audioState.manifest = { clips: {} }; return audioState.manifest; }); // 清单缺失走命名约定
    }
    return audioState.manifestPromise;
  }
  function decode(decode2) {
    return new Promise((resolve, reject) => {
      var done = false;
      var decodeHandler = (decode2) => { if (!done) { done = true; resolve(decode2); } };
      var decodeHandler2 = (decode2) => { if (!done) { done = true; reject(decode2); } };
      try {
        var decodeAudioDataResult = audioState.ctx.decodeAudioData(decode2.slice(0), decodeHandler, decodeHandler2); // 兼容回调式与 Promise 式
        if (decodeAudioDataResult && decodeAudioDataResult.then) decodeAudioDataResult.then(decodeHandler, decodeHandler2);
      } catch (decodeEntry) { decodeHandler2(decodeEntry); }
    });
  }
  function ensure(ensure2) {
    if (audioState.buffers.has(ensure2)) return Promise.resolve(audioState.buffers.get(ensure2));
    if (audioState.pending.has(ensure2)) return audioState.pending.get(ensure2);
    if (!audioState.ctx) return Promise.reject(new Error('AudioLayer.init(ctx) not called'));
    var catchResult = loadManifest()
      .then(() => fetchArrayBuffer(audioState.baseUrl + keyToFile(ensure2)))
      .then(decode)
      .then((resolvedValue) => { audioState.buffers.set(ensure2, resolvedValue); audioState.pending.delete(ensure2); return resolvedValue; })
      .catch((error) => { audioState.pending.delete(ensure2); throw error; });
    audioState.pending.set(ensure2, catchResult);
    return catchResult;
  }
  function bufferFor(bufferFor2) { // 同步取缓冲; 未就绪触发异步加载并返回 null (本次静音)
    var bufferForValue = audioState.buffers.get(bufferFor2);
    if (!bufferForValue && audioState.ctx) ensure(bufferFor2).catch(() => {});
    return bufferForValue || null;
  }
  function preload(categories) {
    var cats = categories || ['instrument', 'stem', 'contact', 'ambience', 'captain', 'accent', 'theme'];
    var keys = allKeys().filter((preloadItem) => cats.indexOf(preloadItem.split('/')[0]) >= 0);
    /* 手机卡死修复: 290 条 MP3 不再 8 路齐发抢主线程; 战斗必需音优先,
       2 路 + 每条间隔 30ms 分帧解码, 其余靠 bufferFor 懒加载兜底 */
    var prio = { stem: 0, contact: 1, theme: 2, accent: 3, ambience: 4, captain: 5, instrument: 6 };
    keys.sort((leftItem, rightItem) => (prio[leftItem.split('/')[0]] ?? 9) - (prio[rightItem.split('/')[0]] ?? 9));
    var loaded = 0, failed = [], preloadConstantValue = 0;
    function worker() {
      if (preloadConstantValue >= keys.length) return Promise.resolve();
      var localValue = keys[preloadConstantValue++];
      return ensure(localValue).then(() => { loaded++; }, () => { failed.push(localValue); })
        .then(() => new Promise((resolvePromise) => setTimeout(resolvePromise, 30))).then(worker);
    }
    var lanes = [];
    /* 先让战斗首帧出画, 1.5s 后再开始解码, 防点开始即卡死 */
    return new Promise((resolvePromise) => setTimeout(resolvePromise, 1500)).then(() => {
      for (var preloadConstantValue = 0; preloadConstantValue < Math.min(2, keys.length); preloadConstantValue++) lanes.push(worker());
      return Promise.all(lanes);
    }).then(() => ({ loaded: loaded, failed: failed, total: keys.length }));
  }
  function init(init2, opts) {
    opts = opts || {};
    audioState.ctx = init2;
    if (opts.baseUrl) audioState.baseUrl = opts.baseUrl;
    if (opts.loadArrayBuffer) audioState.loadArrayBuffer = opts.loadArrayBuffer;
    if (opts.panMode) audioState.panMode = opts.panMode;
    if (opts.maxVoices) audioState.maxVoices = opts.maxVoices;
    if (opts.encoderDelay != null) audioState.encoderDelay = opts.encoderDelay;
    if (opts.manifest) audioState.manifest = opts.manifest;
    return opts.preload ? preload(opts.preload === true ? undefined : opts.preload) : Promise.resolve(null);
  }

  // ---- 母线 (原 ao.create 的 Gain 部分; EQ 已烘, 压缩去掉) ----
  function createMasterChain(masterChain, settings, mobile) {
    settings = settings || {};
    var master = masterChain.createGain();
    window.__erParam(master.gain).value = mobile ? 0.53 : 0.44;
    master.connect(masterChain.destination);
    var createGainResult = masterChain.createGain(); createGainResult.connect(master);
    var ambience = masterChain.createGain();
    window.__erParam(ambience.gain).value = settings.sfx ? (mobile ? 0.102 : 0.15) : 0;
    ambience.connect(createGainResult);
    var shots = masterChain.createGain();
    window.__erParam(shots.gain).value = settings.gunGain != null ? settings.gunGain : 0.75;
    shots.connect(createGainResult);
    var impacts = masterChain.createGain();
    window.__erParam(impacts.gain).value = settings.hitGain != null ? settings.hitGain : 0.85;
    impacts.connect(createGainResult);
    var launchesBus = masterChain.createGain(); launchesBus.connect(shots);
    return { master: master, mix: createGainResult, ambience: ambience, shots: shots, impacts: impacts, launchesBus: launchesBus };
  }
  function levels(levels2, dests, settings, mobile) { // 原 ao.levels 的 sfx 部分
    if (!levels2 || !dests.shots) return;
    var currentTime = levels2.currentTime;
    if (dests.ambience) window.__erParam(dests.ambience.gain).value = settings.sfx ? (mobile ? 0.102 : 0.15) : 0;
    [[dests.shots.gain, settings.gunGain != null ? settings.gunGain : 0.75],
     [dests.impacts.gain, settings.hitGain != null ? settings.hitGain : 0.85]].forEach((pair) => {
      window.__erParam(pair[0]).cancelScheduledValues(currentTime);
      window.__erParam(pair[0]).setValueAtTime(pair[0].value, currentTime);
      window.__erParam(pair[0]).linearRampToValueAtTime(pair[1], currentTime + 0.018);
    });
  }

  // ---- 池化播放: BufferSource 本身一次性不可复用, 池化的是 Gain 节点与声部槽位 ----
  function acquireGain() {
    var acquireGainFallbackValue = audioState.gainPool.pop() || audioState.ctx.createGain();
    window.__erParam(acquireGainFallbackValue.gain).cancelScheduledValues(audioState.ctx.currentTime);
    window.__erParam(acquireGainFallbackValue.gain).value = 1;
    return acquireGainFallbackValue;
  }
  function releaseGain(releaseGain2) {
    try { releaseGain2.disconnect(); } catch (releaseGainEntry) {}
    if (audioState.gainPool.length < 96) audioState.gainPool.push(releaseGain2);
  }
  function stealIfNeeded(priority) {
    if (audioState.voices.size < audioState.maxVoices) return;
    var victim = null;
    audioState.voices.forEach((voice) => {
      if (voice.priority > priority) return;
      if (!victim || voice.priority < victim.priority || (voice.priority === victim.priority && voice.seq < victim.seq)) victim = voice;
    });
    if (victim) victim.stop();
  }
  function panGains(panGains2) { // 等功率律, 与原 StereoPanner 一致
    var panGainsRatio = (Math.max(-1, Math.min(1, panGains2)) + 1) * Math.PI / 4;
    return [Math.cos(panGainsRatio), Math.sin(panGainsRatio)];
  }
  // opts: {dest,gain,pan,panEnd,panDur,when,rate,offset,duration,priority,
  //        fadeIn,holdUntil,fadeOutAt} 时间均为 ctx 时间轴秒
  function playBuffer(buffer, opts) {
    if (!buffer || !audioState.ctx) return null;
    opts = opts || {};
    var stateContext = audioState.ctx;
    var when = Math.max(stateContext.currentTime, (opts.when != null ? opts.when : stateContext.currentTime) - audioState.encoderDelay);
    var priority = opts.priority || 0;
    stealIfNeeded(priority);
    var createBufferSourceResult = stateContext.createBufferSource();
    createBufferSourceResult.buffer = buffer;
    window.__erParam(createBufferSourceResult.playbackRate).value = opts.rate || 1;
    var main = acquireGain();
    var gain = opts.gain != null ? opts.gain : 1;
    var gain2 = main.gain;
    if (opts.fadeIn || opts.fadeOutAt) {
      window.__erParam(gain2).setValueAtTime(opts.fadeIn ? 0 : gain, when);
      if (opts.fadeIn) window.__erParam(gain2).linearRampToValueAtTime(gain, when + opts.fadeIn);
      if (opts.fadeOutAt) {
        var hold = Math.max(when + (opts.fadeIn || 0), opts.holdUntil != null ? opts.holdUntil : opts.fadeOutAt);
        window.__erParam(gain2).setValueAtTime(gain, hold);
        window.__erParam(gain2).linearRampToValueAtTime(0, Math.max(hold + 0.001, opts.fadeOutAt));
      }
    } else window.__erParam(gain2).setValueAtTime(gain, when);
    createBufferSourceResult.connect(main);
    var nodes = [main];
    var playBufferFallbackValue = opts.pan || 0, sweep = opts.panEnd != null && opts.panEnd !== playBufferFallbackValue;
    if (audioState.panMode === 'merger' && (playBufferFallbackValue !== 0 || sweep) && stateContext.createChannelMerger) {
      var merger = stateContext.createChannelMerger(2);
      var acquireGainResult = acquireGain(), acquireGainResult2 = acquireGain();
      nodes.push(acquireGainResult, acquireGainResult2);
      if (buffer.numberOfChannels > 1 && stateContext.createChannelSplitter) {
        var splitter = stateContext.createChannelSplitter(2);
        main.connect(splitter);
        splitter.connect(acquireGainResult, 0); splitter.connect(acquireGainResult2, 1);
        nodes.push(splitter);
      } else { main.connect(acquireGainResult); main.connect(acquireGainResult2); }
      acquireGainResult.connect(merger, 0, 0); acquireGainResult2.connect(merger, 0, 1);
      merger.connect(opts.dest);
      nodes.push(merger);
      if (sweep) {
        var playBufferFallbackValue2 = opts.panDur || 1.35, playBufferNumericValue = 33;
        var curveL = new Float32Array(playBufferNumericValue), curveR = new Float32Array(playBufferNumericValue);
        for (var playBufferNumericValue2 = 0; playBufferNumericValue2 < playBufferNumericValue; playBufferNumericValue2++) {
          var pair = panGains(playBufferFallbackValue + (opts.panEnd - playBufferFallbackValue) * playBufferNumericValue2 / (playBufferNumericValue - 1));
          curveL[playBufferNumericValue2] = pair[0]; curveR[playBufferNumericValue2] = pair[1];
        }
        window.__erParam(acquireGainResult.gain).setValueCurveAtTime(curveL, when, playBufferFallbackValue2);
        window.__erParam(acquireGainResult2.gain).setValueCurveAtTime(curveR, when, playBufferFallbackValue2);
      } else {
        var pair2 = panGains(playBufferFallbackValue);
        window.__erParam(acquireGainResult.gain).setValueAtTime(pair2[0], when);
        window.__erParam(acquireGainResult2.gain).setValueAtTime(pair2[1], when);
      }
    } else {
      main.connect(opts.dest);
    }
    var handle = {
      seq: audioState.seq++, priority: priority, _onended: null, _stopped: false,
      stop: function (stop) {
        if (handle._stopped) return;
        handle._stopped = true;
        try { createBufferSourceResult.stop(stop != null ? stop : stateContext.currentTime); } catch (stopEntry) {}
      },
    };
    Object.defineProperty(handle, 'onended', {
      get: function () { return handle._onended; },
      set: function (callback) { handle._onended = callback; },
    });
    createBufferSourceResult.onended = function () {
      audioState.voices.delete(handle);
      nodes.forEach((node) => { if (node.gain) releaseGain(node); else { try { node.disconnect(); } catch (onendedEntry) {} } });
      if (handle._onended) handle._onended({ target: handle });
    };
    audioState.voices.add(handle);
    if (opts.duration) createBufferSourceResult.start(when, opts.offset || 0, opts.duration);
    else createBufferSourceResult.start(when, opts.offset || 0);
    if (opts.stopAt) { try { createBufferSourceResult.stop(opts.stopAt); } catch (playBufferEntry) {} }
    return handle;
  }

  // ---- 原 ao.send 语义: dests 含 mix/ambience/impacts/launchesBus/mobile ----
  function sendClip(sendClip2, dests, clip, gain, sendClip3, when, ambience, launches, impacts, opts) {
    if (!sendClip2 || !clip) return null;
    opts = opts || {};
    if (clip.kind === 'shot') return sendShot(sendClip2, dests, clip, gain, when);
    var sendClipComputedValue = Math.max(when || 0, sendClip2.currentTime);
    if (launches) {
      return playBuffer(clip, { dest: dests.launchesBus, gain: gain, when: sendClipComputedValue, rate: opts.rate, priority: 1 });
    }
    if (ambience) { // 风声等: 声像从 pan 扫到 -pan, 1.35s (原 send 的 n&&i 分支)
      return playBuffer(clip, {
        dest: dests.ambience, gain: gain, when: sendClipComputedValue, rate: opts.rate,
        pan: sendClip3 || 0, panEnd: sendClip3 ? -sendClip3 : null, panDur: 1.35,
      });
    }
    // 原 place(): 声像量化到 1/12 步进 (移动端更粗), 有声像时增益 xSQRT2 补偿
    var steps = dests.mobile ? 7 : 12;
    var sendClipComputedValue2 = Math.round(Math.max(-0.32, Math.min(0.32, sendClip3 || 0)) * steps);
    var dest = impacts ? dests.impacts : dests.mix;
    return playBuffer(clip, {
      dest: dest, gain: gain * (sendClipComputedValue2 ? Math.SQRT2 : 1), when: sendClipComputedValue, rate: opts.rate,
      pan: sendClipComputedValue2 ? sendClipComputedValue2 / 12 : 0, priority: opts.priority || 0,
    });
  }

  // ---- shot 分解混音 (原 AudioEngine.shot 的 PCM 混音拆成多源同播) ----
  function sendShot(sendShot2, dests, desc, gain, when) {
    var sendShotComputedValue = Math.max(when || 0, sendShot2.currentTime);
    var profile = GUN_PROFILES[desc.gun] || GUN_PROFILES.rifle;
    var stem = bufferFor('stem/' + desc.gun + '/' + desc.variant);
    if (!stem) return null;
    var sendShotValue = desc.gap;
    var sendShotChosenValue = sendShotValue < 0.056 ? 76 : sendShotValue < 0.09 ? 114 : sendShotValue < 0.125 ? 157 : sendShotValue < 0.18 ? 213 : 410; // 原截断档位(ms)
    var fast = sendShotChosenValue <= 114;
    var acquireGainResult = acquireGain(); // shot 总线: 淡入 + 按射速截断淡出 (原 M/S 包络近似)
    acquireGainResult.connect(dests.launchesBus);
    var gain2 = acquireGainResult.gain;
    var fadeIn = desc.gun === 'nova' ? 0.005 : 0.0019;
    window.__erParam(gain2).setValueAtTime(0, sendShotComputedValue);
    window.__erParam(gain2).linearRampToValueAtTime(gain, sendShotComputedValue + fadeIn);
    if (sendShotChosenValue < 410) {
      window.__erParam(gain2).setValueAtTime(gain, sendShotComputedValue + sendShotChosenValue * 0.00065);
      window.__erParam(gain2).linearRampToValueAtTime(0, sendShotComputedValue + sendShotChosenValue / 1000);
    }
    var handles = [];
    var push = (push2) => { if (push2) handles.push(push2); };
    push(playBuffer(stem, { dest: acquireGainResult, gain: 1, when: sendShotComputedValue, priority: 1 }));
    if (desc.rounds > profile.pellets) { // 多弹丸 7ms 回声
      push(playBuffer(stem, { dest: acquireGainResult, gain: 0.145, when: sendShotComputedValue + 0.007, priority: 1 }));
    }
    // 弹药涂层: 每种 2bit 等级, 延迟 1220/speed ms, 增益按原 coatings() 公式
    var levelsArr = AMMO.map((AMMO2, sendShotIndex) => (desc.ammoMix >> sendShotIndex * 2) & 3);
    var maxLv = Math.max.apply(null, levelsArr.concat([1]));
    var norm = 0;
    levelsArr.forEach((levelsArr2) => { if (levelsArr2) norm += Math.pow(1 + (levelsArr2 - 1) * 0.25, 2); });
    if (norm > 0) {
      var coatGain = sendShotChosenValue === 76 ? 0.18 : fast ? 0.26 : 0.33; // 原 B
      var delayMs = Math.round(1220 / profile.speed) + (fast ? (desc.variant * 19 % 131) / 24 : 0);
      AMMO.forEach((ammo, sendShotIndex) => {
        var levelsArr2 = levelsArr[sendShotIndex];
        if (!levelsArr2) return;
        var bufferForResult = bufferFor('ambience/' + ammo);
        if (!bufferForResult) return;
        var sendShotRatio = (1 + (maxLv - 1) * 0.092) * (1 + (levelsArr2 - 1) * 0.25) / Math.sqrt(norm);
        push(playBuffer(bufferForResult, { dest: acquireGainResult, gain: coatGain * sendShotRatio, when: sendShotComputedValue + delayMs / 1000, priority: 1 }));
      });
    }
    if (desc.linked && GUN_PROFILES[desc.linked]) { // 副枪 7ms
      var bufferForResult = bufferFor('stem/' + desc.linked + '/0');
      if (bufferForResult) push(playBuffer(bufferForResult, {
        dest: acquireGainResult, gain: (fast ? 0.23 : 0.32) * (desc.linked === 'nova' ? 0.71 : 1),
        when: sendShotComputedValue + 0.007, priority: 1,
      }));
    }
    // 回声抽头 19/36/49ms (36ms 为负增益, 与原 PCM 一致), 不经截断包络
    [[0.019, fast ? 0.044 : 0.097], [0.036, -(fast ? 0.032 : 0.085)], [0.049, fast ? 0.028 : 0.056]]
      .forEach((sendShotItem) => push(playBuffer(stem, {
        dest: dests.launchesBus, gain: gain * sendShotItem[1], when: sendShotComputedValue + sendShotItem[0], priority: 1,
      })));
    var primary = handles[0];
    var group = {
      _onended: null,
      stop: function () { handles.forEach((handle) => handle.stop()); },
    };
    Object.defineProperty(group, 'onended', {
      get: function () { return group._onended; },
      set: function (callback) { group._onended = callback; }, // 主 stem 的 onended 包装会回调它
    });
    // bus 在主 stem 结束后回收 (涂层/副枪同量级时长, 延迟回收 0.6s 兜底)
    if (primary) {
      var prev = primary.onended;
      primary.onended = function (event) {
        setTimeout(() => releaseGain(acquireGainResult), 600);
        if (prev) prev(event);
        if (group._onended && group._onended !== prev) group._onended(event);
      };
    }
    return group;
  }
  function AudioEngine() {}
  AudioEngine.prototype.clear = function () {};
  AudioEngine.prototype.shot = function (shot, shot2, variant, rank, rounds, shot3, ammoMix, linked) {
    // rank(威力档) 原只微调滤波扫频, 分解混音下忽略; 其余参数全保留
    return {
      kind: 'shot', gun: GUN_PROFILES[shot2] ? shot2 : 'rifle',
      variant: Math.abs(variant | 0) % 5, rank: rank, rounds: rounds,
      gap: shot3, ammoMix: ammoMix || 0, linked: linked || '',
    };
  };

  // ---- 音序器乐器声部 (原 no.voice 函数体替换, 含烘焙缩放补偿) ----
  function midiNoteFor(name) { return name === 'bass' || name === 'drive' ? 40 : name === 'pad' ? 57 : 64; }
  function playInstrument(name, when, midi, gain, playInstrument2, dest, rhythm) {
    var bufferForResult = bufferFor('instrument/' + name);
    if (!bufferForResult) return null;
    var gainValue = gain;
    if ((name === 'kick' || name === 'tom' || name === 'bass' || name === 'drive') && rhythm) gainValue *= rhythm;
    var rate = midi ? Math.pow(2, (midi - midiNoteFor(name)) / 12) : 1;
    var playInstrumentComputedValue = Math.min(playInstrument2, bufferForResult.duration / rate);
    var tail = name === 'pad' ? 0.31 : midi ? 0.067 : 0.012;
    var playInstrumentTotal = when + playInstrumentComputedValue;
    return playBuffer(bufferForResult, {
      dest: dest, gain: gainValue * INSTRUMENT_COMP, when: when, rate: rate, priority: 2,
      holdUntil: playInstrumentTotal - Math.min(playInstrumentComputedValue * 0.46, tail), fadeOutAt: playInstrumentTotal, stopAt: playInstrumentTotal + 0.002,
    });
  }

  // ---- 各类 clip 取用 ----
  function instrumentClip(name) { return bufferFor('instrument/' + name); }
  function detailClip(name, right) { return bufferFor('ambience/' + name + (right ? '-right' : '')); }
  function contactClip(name, variant) { return bufferFor('contact/' + name + '/' + (Math.abs(variant | 0) % 4)); }
  function accentClip(name) { return bufferFor('accent/' + (ACCENTS.indexOf(name) >= 0 ? name : 'burst')); }
  function captainClip(type, captainClip2, variant) {
    var reps = CAPTAIN_REPS[type] || CAPTAIN_REPS.launch;
    var captainClipNumericValue = 0, best = Infinity;
    reps.forEach((localValue, captainClipIndex) => {
      var captainClipComputedValue = Math.abs((captainClip2 || 0) - localValue);
      if (captainClipComputedValue < best) { best = captainClipComputedValue; captainClipNumericValue = captainClipIndex; }
    });
    return {
      buffer: bufferFor('captain/' + type + '/' + captainClipNumericValue),
      rate: [1, 0.98, 1.02, 1.01][Math.abs(variant | 0) % 4], // 变体种子差异的音高抖动近似
      key: 'captain/' + type + '/' + captainClipNumericValue, rep: reps[captainClipNumericValue],
    };
  }
  function theme(theme2, dests, freqs, step, gain) {
    var bufferForResult = bufferFor('theme');
    if (!bufferForResult) return null;
    var rate = freqs && freqs[0] ? freqs[0] / 440 : 1; // 烘焙为 [440,554.37,659.25] 步进.14
    return playBuffer(bufferForResult, {
      dest: dests.mix, gain: (gain != null ? gain : 0.067) / THEME_BAKED_GAIN,
      when: theme2.currentTime, rate: rate,
    });
  }
  function note(note2, dests, freq, gain, note3, delay) { // theme clip 单音近似
    var bufferForResult = bufferFor('theme');
    if (!bufferForResult) return null;
    var noteTotal = note2.currentTime + (delay || 0);
    return playBuffer(bufferForResult, {
      dest: dests.mix, gain: gain / THEME_BAKED_GAIN, when: noteTotal,
      rate: freq / 440, duration: note3, fadeOutAt: noteTotal + note3, holdUntil: noteTotal + note3 * 0.62,
    });
  }
  function warm() { return preload(['contact', 'ambience', 'stem']); }
  function playSfx(profile) { // 原 playSfx: 启动 Worker 预渲染; 现为预加载 MP3
    if (!audioState.ctx || !profile) return false;
    var cats = [];
    if (profile.music && profile.musicGain > 0) cats.push('instrument');
    if (profile.sfx) cats.push('stem', 'contact', 'ambience', 'captain', 'accent', 'theme');
    if (!cats.length) return false;
    preload(cats).catch(() => {});
    return true;
  }
  function unlockAudio() { return audioState.buffers.size > 0; }

  return {
    init: init, preload: preload, ensure: ensure, bufferFor: bufferFor,
    createMasterChain: createMasterChain, levels: levels,
    playBuffer: playBuffer, sendClip: sendClip, sendShot: sendShot,
    AudioEngine: AudioEngine, playInstrument: playInstrument, midiNoteFor: midiNoteFor,
    instrumentClip: instrumentClip, detailClip: detailClip, contactClip: contactClip,
    accentClip: accentClip, captainClip: captainClip, theme: theme, note: note,
    warm: warm, playSfx: playSfx, unlockAudio: unlockAudio,
    INSTRUMENTS: INSTRUMENTS, AMBIENCE: AMBIENCE, CONTACT: CONTACT, ACCENTS: ACCENTS,
    AMMO: AMMO, GUN_PROFILES: GUN_PROFILES, CAPTAIN_REPS: CAPTAIN_REPS,
    INSTRUMENT_COMP: INSTRUMENT_COMP,
    get readyCount() { return audioState.buffers.size; },
    get activeVoices() { return audioState.voices.size; },
  };
})();
if (typeof globalThis !== 'undefined') globalThis.AudioLayer = AudioLayer;

/* ---- 与基座同名的顶替函数/变量 (签名保持, 见文件头映射表) ---- */
var instrumentDurations = {
  pad: 3.6, keys: 2.3, wire: 1.75, glass: 2.4, reed: 2, pluck: 1.2, bass: 0.95,
  kick: 0.31, snare: 0.34, hat: 0.135, tom: 0.43, rim: 0.21, clap: 0.36,
  drive: 0.96, strings: 2.7, brass: 1.25,
};
function midiNoteFor(name) { return AudioLayer.midiNoteFor(name); }
function sparkleArpeggio(sparkleArpeggio2, name) { return AudioLayer.instrumentClip(name); }
function playCue(playCue2, playCue3) {
  if (playCue3.indexOf(':') >= 0) {
    var parts = playCue3.split(':');
    return AudioLayer.contactClip(parts[0], Number(parts[1]) || 0);
  }
  return AudioLayer.bufferFor('ambience/' + playCue3);
}
function renderWeaponBuffer(weaponBuffer, name, right) { return AudioLayer.detailClip(name, right); }
var AudioEngine = AudioLayer.AudioEngine;
function destHelper(context, dest, isShots) { return dest; } // EQ 已烘进 clip / 已去掉
function accentClipHelper(context, name) { return AudioLayer.accentClip(name); }
function contactClipHelper(context, name, variant) { return AudioLayer.contactClip(name, variant); }
function bufferHelper(context, type, state, variant) { return AudioLayer.captainClip(type, state, variant).buffer; }
function playSfx(profile) { return AudioLayer.playSfx(profile); }
function unlockAudio() { return AudioLayer.unlockAudio(); }

