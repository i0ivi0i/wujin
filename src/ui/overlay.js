/* 《无尽公路》屏幕合成层
 * 容器只有一块屏幕画布 = 第一块 #world（WebGL）。#scene/#ink/#uicv 均为离屏，
 * 原先 UI 画在 #uicv 上从未上屏，真机黑屏。此层按官方 Three.js 规范：
 * 主画布保持 WebGL，2D 层（ink HUD 标记 + uicv 界面）以 CanvasTexture
 * 全屏四边形叠加到同一渲染器。战斗帧在场景渲染后由 gpu 钩子调用；
 * 主页/启动/弹窗（场景不出帧时）由本层 rAF 清屏后叠加。 */
(function () {
  "use strict";
  var t160Value = window.__T160;
  if (!t160Value) return;
  var byId = function (byId2) { return window.__erById ? window.__erById(byId2) : null; };
  var inkCv = window.__ER_INK_CV || byId("ink"), uiCv = window.__ER_UI_CV || byId("uicv");
  if (!uiCv) return;

  var scene = new t160Value.Scene();
  var orthographicCamera = new t160Value.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  orthographicCamera.position.z = 1;
  function canvasTexture(canvasTexture2) {
    var canvasTexture3 = new t160Value.CanvasTexture(canvasTexture2);
    canvasTexture3.colorSpace = t160Value.SRGBColorSpace;
    canvasTexture3.generateMipmaps = false;
    canvasTexture3.minFilter = t160Value.LinearFilter;
    canvasTexture3.magFilter = t160Value.LinearFilter;
    return canvasTexture3;
  }
  function layer(layer2, order) {
    if (!layer2) return null;
    var meshBasicMaterial = new t160Value.MeshBasicMaterial({
      map: canvasTexture(layer2), transparent: true, depthTest: false, depthWrite: false
    });
    var mesh = new t160Value.Mesh(new t160Value.PlaneGeometry(2, 2), meshBasicMaterial);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    scene.add(mesh);
    return { material: meshBasicMaterial, mesh: mesh, width: layer2.width, height: layer2.height };
  }
  function updateTexture(slot, canvas, painted) {
    if (!slot || !canvas || !canvas.width || !canvas.height) return;
    var texture = slot.material.map;
    if (texture.image !== canvas || slot.width !== canvas.width || slot.height !== canvas.height) {
      // WebGL2 分配纹理后尺寸固定，切换 Feed 和详情页时需要重新分配。
      slot.material.map = canvasTexture(canvas);
      slot.width = canvas.width;
      slot.height = canvas.height;
      texture.dispose();
    } else if (painted) {
      texture.needsUpdate = true;
    }
  }
  var inkLayer = layer(inkCv, 1);
  var uiLayer = layer(uiCv, 2);
  var lastUiSeq = -1, lastDrawAt = 0;

  function shown(shown2) { var element = byId(shown2); return !!element && !element.hidden; }

  function draw(clear) {
    var erGpuValue = window.__ER_GPU;
    if (!erGpuValue || !erGpuValue.renderer) return false;
    var renderer = erGpuValue.renderer;
    var drawFallbackValue = window.__ER_UI_SEQ || 0;
    updateTexture(uiLayer, uiCv, drawFallbackValue !== lastUiSeq);
    lastUiSeq = drawFallbackValue;
    /* ink 全屏纹理上传限 10fps, 防手机主线程被 texSubImage 占满; 非战斗不画ink层 */
    var timestamp = performance.now();
    if (inkLayer) inkLayer.mesh.visible = shown("match");
    var inkPainted = shown("match") && timestamp - (draw._inkAt || 0) >= 100;
    updateTexture(inkLayer, window.__ER_INK_CV || inkCv, inkPainted);
    if (inkPainted) draw._inkAt = timestamp;
    var prevAutoClear = renderer.autoClear;
    renderer.autoClear = false;
    try {
      if (clear) { renderer.setClearColor(0x061730, 1); renderer.clear(true, true, false); }
      renderer.render(scene, orthographicCamera);
    } catch (drawEntry) { /* 单帧异常不拖垮主循环 */ }
    renderer.autoClear = prevAutoClear;
    lastDrawAt = performance.now();
    return true;
  }

  /* 战斗帧钩子：gpu 场景渲染后立即叠加（index.html gpu 段调用） */
  window.__ER_OVERLAY = function () { draw(false); };

  /* 主页/启动/弹窗：场景不出帧时清屏叠加；战斗中场景持续出帧则不抢画，
   * 仅当超过 250ms 无场景帧（暂停/结算弹窗）才补画一帧（保留缓冲不清除，
   * 界面变化时才补，避免半透明层反复叠加变暗）。 */
  var lastSeqDrawn = -1;
  function frame() {
    requestAnimationFrame(frame);
    if (!window.__ER_GPU) return;
    var inMatch = shown("match") && !shown("curtain") && !shown("boot");
    if (inMatch) {
      if (performance.now() - lastDrawAt > 250 && (window.__ER_UI_SEQ || 0) !== lastSeqDrawn) {
        if (draw(false)) lastSeqDrawn = window.__ER_UI_SEQ || 0;
      }
      return;
    }
    if (draw(true)) lastSeqDrawn = window.__ER_UI_SEQ || 0;
  }
  requestAnimationFrame(frame);
  window.__ER_OVERLAY_STATE = function () {
    return { gpu: !!window.__ER_GPU, lastDrawAt: lastDrawAt, uiSeq: window.__ER_UI_SEQ || 0 };
  };
})();
