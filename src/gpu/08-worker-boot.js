	/* ===== 模块 gpu/08-worker-boot.js：Worker入口：消息处理与启动 ===== */
	// Worker入口：configure初始化 / draw逐帧渲染，postToHost回传帧数据
	var hostScript = __host;
	function postToHost(i, e = []) {
		hostScript ? hostScript.reply?.(i) : self.postMessage(i, { transfer: e });
	}
	var Sc = new bt(1), bootState = xb(), currentScript, Ou = -1, _w = 0, workerState, Mw = Array.from({ length: 48 }, (i, e) => Cf(e, 0, 0)), vb = [], yb = [], ww = [];
	async function Sw(i) {
		let e = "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";
		if (!hostScript && typeof FontFace < "u") try {
			let t = await new FontFace("BarlowHUD", "url(data:font/woff2;base64," + e + ")", { weight: "900" }).load();
			globalThis.fonts.add(t);
		} catch {}
		for (let [t, n] of i) try {
			if (!n) continue;
			let src = (n.startsWith("/") || n.startsWith("assets/") || n.startsWith("data:") || /\.(?:jpe?g|png)$/i.test(n)) ? n : "data:image/png;base64," + n.slice(n.indexOf(",") + 1);
			Su[t] = await window.__erLoadImage(src);
		} catch {}
	}
	function Tw(i) {
		setLanguage(i.locale);
		let e = !!hostScript || typeof innerWidth > "u" || i.w !== innerWidth || i.h !== innerHeight || i.dpi !== devicePixelRatio;
		hostScript || Object.assign(globalThis, {
			innerWidth: i.w,
			innerHeight: i.h,
			devicePixelRatio: i.dpi
		});
		let t = bootState.quality;
		if (Object.assign(bootState, i.profile), i.canvas) {
			Sc.info = stageInfo(i.zone);
			let n = performance.now();
			currentScript = new Au(i.canvas, bootState, i.mobile); window.__ER_GPU = currentScript; /* douyin: overlay composite */
			let s = i.art ? Vm(i.art, currentScript.renderer) : Promise.resolve();
			i.factor !== 1 && (currentScript.resolution = i.factor, currentScript.resize());
			let r = performance.now();
			currentScript.prime(Sc);
			let a = currentScript.renderer.getContext(), o = performance.now();
			a.finish();
			i.canvas.addEventListener("webglcontextlost", () => postToHost({
				type: "failure",
				note: "context lost"
			}));
			let c = [
				n,
				r - n,
				o - r,
				performance.now() - o
			];
			hostScript || currentScript.prepare(Sc.info.zone);
			Promise.race([s.catch(() => {}), new Promise((l) => setTimeout(l, 1450))]).then(() => postToHost({
				type: "ready",
				timing: c
			}));
		} else currentScript && !workerState?.active && (t !== bootState.quality || e || currentScript.resolution !== i.factor) && (currentScript.resolution = i.factor, currentScript.resize(), Ou !== -1 && (currentScript.camera.aspect = i.w / i.h, currentScript.camera.updateProjectionMatrix(), currentScript.draw(Sc, 0, 1, false, true)));
	}
	function Aw(i) {
		let e = Sc, t = i.box;
		i.epoch !== Ou && (currentScript.reset(), e.fusion.cast = undefined, Ou = i.epoch);
		i.cast && (e.fusion.cast = i.cast);
		e.info.level !== i.level && (e.info = stageInfo(i.level));
		let n = i.equipment;
		e.crownTime = i.crownTime;
		e.crownX = i.crownX;
		e.crownD = i.crownD;
		n && (e.marks = n.marks, e.mastery.update(e.marks), e.skills.flankLine = n.flankLine, e.rounds = n.rounds, e.squadRounds = n.squadRounds, e.squadPower = n.squadPower, e.reach = n.reach, e.effect = n.effect, e.force = n.force, e.forms = n.forms, e.skills.clockwork = n.clockwork, e.skills.oath = n.oath, e.skills.trident = n.trident, e.skills.polarity = n.dual, e.levels = n.levels, e.skills.nest = n.nest, e.kit = n.kit, e.ammoLights = n.ammoLights, e.teams = n.teams, e.gearLevel = n.gear, e.companion = n.companion, e.shell = n.shell, e.mount = n.mount, e.modules = n.modules, e.load = n.load, e.synergies = n.synergies, e.petTeam = e.lineup("pet").filter((c) => c !== e.load.pet), i.revision < 795 && e.petTeam.reverse(), e.sideTeam = e.lineup("side").filter((c) => c !== e.load.side).reverse());
		e.pulseTime = i.pulseTime;
		e.pulseField = i.pulseField;
		e.pulseType = i.pulseType;
		e.pulseTint = i.pulseTint;
		e.pulseRise = i.pulseRise;
		e.pulseItem = i.pulseItem;
		e.formationPulse = i.pulse;
		e.armyRank = i.armyRank;
		e.mechFlash = i.mechFlash;
		e.guest = i.guest;
		e.guestTime = i.guestTime;
		e.wing = i.wing;
		e.wingTime = i.wingTime;
		e.late.tier = i.band;
		e.late.tone = i.accent;
		e.late.pulse = i.flash;
		e.round !== i.round && e.duel.reset(i.round);
		e.duel.active = +(i.counter !== undefined);
		e.duel.target = i.counter ?? 0;
		e.duel.exposed = i.exposed;
		e.duel.progress = i.reply;
		e.revision !== i.revision && Object.assign(e, { revision: i.revision });
		e.round = i.round;
		e.elapsed = i.elapsed;
		e.volley = i.volley;
		e.rate = i.rate;
		e.firedGap = i.firedGap;
		e.firedSlots = i.firedSlots;
		e.chest = i.chest;
		e.incident = i.incident;
		e.sector.fork.task = i.fork ?? -1;
		e.sector.target = i.targetX;
		e.sector.hot = i.targetLit;
		i.rail && Object.assign(e.rail, i.rail);
		e.rail.on && e.round <= 8 && (e.info.zone = 1);
		e.level = i.level;
		e.steer.x = i.x;
		e.steer.bank = i.bank;
		e.t = i.t;
		e.distance = i.distance;
		e.warning = i.warning;
		e.hazards = i.hazards;
		e.gate = i.gate;
		e.boss = i.boss;
		e.armor = i.armor;
		e.invincible = i.invincible;
		e.overdrive = i.overdrive;
		e.sideKick = i.sideKick;
		e.petKick = i.petKick;
		e.petCasts = i.petCasts;
		e.petAim = i.petAim;
		e.burstTimer = i.burstTimer;
		e.nodes = i.nodes;
		e.bossGuard = i.bossGuard;
		let s = 0;
		e.squads.length = i.men;
		e.enemies.length = i.foes;
		e.shots.length = i.visible;
		for (let c = 0; c < i.men; c++) {
			let l = e.squads[c] = Mw[c];
			l.px = t[s++];
			l.x = t[s++];
			l.pz = t[s++];
			l.z = t[s++];
			l.seed = t[s++];
			l.yaw = t[s++];
			l.kick = t[s++];
			l.flash = t[s++];
			l.rise = t[s++];
		}
		for (let c = 0; c < i.foes; c++) {
			let l = e.enemies[c] = vb[c] ?? (vb[c] = {});
			l.kind = gb[t[s++]];
			l.px = t[s++];
			l.x = t[s++];
			l.pd = t[s++];
			l.d = t[s++];
			l.y = t[s++];
			l.phase = t[s++];
			l.dx = t[s++];
			l.hp = t[s++];
			l.hit = t[s++];
			l.burn = t[s++];
			l.cold = t[s++];
			l.age = t[s++];
			l.speed = t[s++];
			l.trait = t[s++];
			l.r = enemyBodyRadii[l.kind];
			let h = t[s++];
			l.drop = h < 0;
			l.officer = h > 0 ? h : 0;
			l.mark = t[s++];
			l.elite = l.kind === "elite";
			l.base = t[s++];
		}
		for (let c = 0; c < i.visible; c++) {
			let l = e.shots[c] = yb[c] ?? (yb[c] = {});
			l.x = t[s++];
			l.d = t[s++];
			l.y = t[s++];
			l.py = t[s++];
			l.vx = t[s++];
			l.vy = t[s++];
			l.vd = t[s++];
			l.r = t[s++];
			l.tint = t[s++];
			l.style = t[s++];
			l.gun = Af[l.style];
			let h = t[s++];
			l.special = !!(h & 8);
			l.src = h & 7;
			l.strand = h >> 4 & 3;
			l.coat = h >> 6 & 63;
			l.seq = h >> 12;
		}
		bb(t, s, i.fieldCount, ww, e.powers.fields);
		let r = currentScript.rig, a = currentScript.camera, o = i.cam;
		a.position.set(o[0], o[1], o[2]);
		a.rotation.set(o[3], o[4], o[5], "YXZ");
		a.fov = o[6];
		a.aspect = o[7];
		r.heading = o[8];
		r.intro = o[9];
		r.boss = o[10];
		a.updateProjectionMatrix();
		a.updateMatrixWorld(true);
		for (let c of i.fx) currentScript.effect(c);
		currentScript.fullCount = i.full;
		currentScript.seconds = i.clock - i.dt;
		currentScript.draw(e, i.dt, i.mix, false, true);
	}
	function _b(i) {
		try {
			if (i.type === "configure") Tw(i);
			else if (i.type === "prepare") currentScript.prepare(i.zone);
			else if (i.type === "icons") Sw(i.files).then(() => currentScript.doors.invalidate());
			else if (i.type === "turn") workerState?.turn(i.delta);
			else if (i.type === "scale") !workerState?.active && (currentScript.resolution !== i.factor || bootState.quality !== i.quality) && (bootState.quality = i.quality, currentScript.resolution = i.factor, currentScript.resize());
			else if (i.type === "display") {
				if (!i.id) {
					workerState?.stop();
					return;
				}
				try {
					workerState || (workerState = new Ef(currentScript, (e) => postToHost({
						type: "preview",
						seq: e,
						ok: true
					}), (e) => postToHost({
						type: "preview",
						seq: e,
						ok: false
					})));
					workerState.start(i);
				} catch {
					postToHost({
						type: "preview",
						seq: i.seq,
						ok: false
					});
				}
			} else {
				let e = performance.now();
				Aw(i);
				let t = currentScript.renderer.info.render, n = i.box.buffer, s = aa.value + 2 * mo.value + (Qn[0].ready ? 4 : 0) + (Qn[1].ready ? 8 : 0) + (Qn[2].ready ? 16 : 0);
				postToHost({
					type: "done",
					textures: s,
					width: currentScript.canvas.width,
					height: currentScript.canvas.height,
					issued: i.issued,
					buf: n,
					epoch: Ou,
					tris: t.triangles,
					calls: t.calls,
					cost: performance.now() - e,
					seq: ++_w
				}, [n]);
			}
		} catch (e) {
			postToHost({
				type: "failure",
				note: String(e)
			});
		}
	}
	hostScript ? hostScript.draw = _b : self.onmessage = (i) => _b(i.data);
})();

