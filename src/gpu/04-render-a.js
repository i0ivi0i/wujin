	/* ===== 模块 gpu/04-render-a.js：渲染：几何拼装、模型部件 ===== */
	var { min: minFn2, max: maxFn2, abs: Qt, sign: Np } = Math, buildSlotKeys = [
		"gun",
		"mech",
		"pet",
		"troop",
		"side",
		"support",
		"life"
	], W_ = [
		"主武器",
		"机甲",
		"召唤物",
		"士兵",
		"副武器",
		"支援",
		"生命"
	], Kf = [
		"点名齐射",
		"双拳合体",
		"云鳐骑兵",
		"先锋冲锋",
		"蜂群无人机",
		"空袭接力",
		"生命潮汐"
	];
	var dx = [
		"夺取列车",
		"车顶攻防",
		"破盾决战"
	], hx = [
		16765004,
		5950463,
		5308379,
		16757047,
		4186111,
		16748875,
		6946737
	], Zf = 4778751, Cr = 16761139, railActive = (i) => i.round >= 6 && i.round <= 8 && i.rail.on, rc = .55, ac = 1.18, sc = 6, zp = 6, fx = 4, q_ = 90, Jf = .44, Do = .77;
	var Op = .69;
	function px(i) {
		railActive(i) && (i.info.zone = 1, i.info.map = vo[1]);
	}
	function mx(i, e, t, n = 1) {
		if (e < 6 || e > 8) return i;
		let s = seededRng(t ^ Math.imul(e, 72931)), r = (v) => Math.floor(s() * v), a = i.bossAt, o = i.gates, c = [], l = [];
		for (let v = 0; v < o.length - 1; v++) {
			let b = o[v].time;
			o[v + 1].time - b > 9 && c.push(b);
		}
		let h = e === 8 ? 3 : e === 6 ? sc : zp, f = Array.from({ length: h }, (v, b) => c[Math.floor((c.length - 2) * b / (h - 1))]);
		e === 7 && l.push(...f);
		let u = c.filter((v) => !f.includes(v)), d = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		];
		for (let v = d.length - 1; v > 0; v--) {
			let b = r(v + 1);
			[d[v], d[b]] = [d[b], d[v]];
		}
		let m = (v, b) => {
			[d[v], d[b]] = [d[b], d[v]];
		}, g = minFn2(6, u.length);
		d.slice(0, g).some((v) => v <= 2) || m(0, d.indexOf(0));
		d.slice(0, 2).some((v) => v === 3 || v === 6) || m(1, d.findIndex((v) => v === 3 || v === 6));
		i.incidents = [];
		for (let v = 0; v < g; v++) {
			let b = Math.floor(v * u.length / g), _ = Math.floor((v + 1) * u.length / g), S = u[b + r(_ - b)], w = d[v], A = S + 1.49 + s() * .29, T = w === 3 || w === 6, M = (s() < .5 ? 1 : -1) * (T ? 3.75 : 3.08);
			i.incidents.push({
				time: A,
				kind: w,
				x: M,
				left: w === 6 ? 1 : 0,
				end: A + (w === 3 ? 4.36 : w === 6 ? 3.72 : 5.77)
			});
		}
		let x = (v) => !i.incidents.some((b) => v > b.time - 2.15 && v < b.time + 7.16) && !f.some((b) => v > b - .64 && v < b + 8.48);
		i.raids = i.raids.filter((v) => x(v) && v > 6 && v < a - 6);
		i.invader = -1;
		let p = [], y = [
			0,
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10
		];
		for (let v of i.queue) {
			let b = clamp(v.t / a, 0, 1);
			if (a - v.t < 1.1) continue;
			if (v.kind === "block") {
				x(v.t) && s() < .52 && p.push(v);
				continue;
			}
			let S = v.kind === "elite" || v.kind === "cache";
			if (!S && s() > (v.drop ? .9 : e === 6 ? .68 : e === 7 ? .59 : .61)) continue;
			let w = 1 + .28 * Math.sin(b * Math.PI * 7.5), A = (e === 6 ? 42 : e === 7 ? 55 : 64) * (1 + b * .8) * w, T = v.kind === "elite" ? 6.1 : v.kind === "tank" ? 2.44 : v.kind === "guard" ? 1.42 : v.kind === "skitter" ? .75 : 1;
			if (v.hp = Math.ceil(A * T * (.9 + .2 * s())), v.aggressive = v.aggressive && x(v.t) && s() < (e === 7 ? .64 : .52), !S && v.kind !== "guard" && s() < .117) {
				let M = y[r(y.length)];
				v.trait = M;
				v.kind = M === 3 || M === 4 || M === 10 ? "drone" : M === 1 || M === 6 ? "guard" : M === 2 || M === 7 || M === 9 ? "tank" : M === 5 || M === 8 ? "skitter" : "grunt";
				v.pattern = M === 6 ? 5 : v.kind === "drone" ? 3 : v.kind === "skitter" ? 2 : 0;
			}
			p.push(v);
		}
		for (let v of i.incidents) {
			if (v.kind !== 4 && v.kind !== 5) continue;
			let b = v.kind === 5, _ = Np(v.x);
			for (let S = 0; S < 3; S++) for (let w = 0; w < (b ? 5 : 3); w++) {
				let A = b ? _ * (w * 2.28 - 4.56) : _ * (S % 2 ? -1 : 1) * (1.35 + w * 1.87);
				p.push({
					t: v.time + .14 + S * 1.22 + w * .098,
					x: A,
					d: 22.7,
					speed: b ? 9.74 : 7.92,
					hp: b ? 93 : 221,
					kind: b ? "drone" : "tank",
					trait: b ? 10 : w === 0 ? 1 : 9,
					pattern: b ? 3 : 0,
					aggressive: w === 0,
					phase: s() * 6.28,
					drop: true
				});
			}
		}
		if (e === 7) {
			let v = o.slice(1, -1).filter((_, S) => o[S + 2].time - _.time < 8 && x(_.time + .34) && !i.raids.some((w) => Qt(_.time - w) < 3.7));
			for (let _ = 0; _ < v.length; _ += 2) l.push(v[_ + r(minFn2(2, v.length - _))].time);
			let b = s() < .5 ? -1 : 1;
			for (let _ of l.sort((S, w) => S - w)) {
				let S = f.includes(_), w = S ? 6 + r(3) : 2 + r(2), A = _ + .34 + (S ? s() * .64 : 0);
				for (let T = 0; T < w; T++) {
					let M = T % 3 === 0 ? b : -b;
					p.push({
						t: A + T * (S ? .566 : .293),
						x: M * (1.34 + s() * 3.44),
						d: 7.8 + s() * 3.1,
						hp: 88 + r(61),
						kind: "grunt",
						trait: 23,
						speed: 5.2 + s(),
						pattern: 0,
						phase: M,
						aggressive: false
					});
				}
				S && p.push({
					t: A + .87,
					x: b * (3.28 + .71 * s()),
					d: 8.24,
					hp: Math.round(493 + _ * 3.75),
					kind: "elite",
					trait: 24,
					speed: 0,
					pattern: 0,
					phase: b,
					aggressive: false
				});
				b = s() < .74 ? -b : b;
			}
		}
		i.queue = p.sort((v, b) => v.t - b.t);
		for (let v of i.queue) v.kind !== "block" && (v.hp = Math.ceil(v.hp * n));
		return i.lockStops = f, i;
	}
	var X_ = [
		[
			"moreShot",
			"moreRate",
			"moreForce"
		],
		[
			"kit_plate",
			"moreMech",
			"kit_aegis"
		],
		[
			"kit_wolf",
			"kit_dragon",
			"morePet"
		],
		[
			"moreTeamShot",
			"moreTeamHit",
			"moreTeamRank"
		],
		[
			"kit_orbit",
			"kit_plasma",
			"moreSide"
		],
		[
			"startAir",
			"moreAir",
			"chargeAir"
		],
		[
			"moreLife",
			"bulkLife",
			"guardLife"
		]
	];
	function ux(i, e) {
		let t = i.rail.points[e], n = t >= 7;
		switch (e) {
			case 0: return t % 2 && i.rate < 240 ? makeEffect("rate", "+", minFn2(n ? 10 : 25, 240 - i.rate)) : n && t % 4 === 1 && i.reach < 12 ? makeEffect("reach", "+", 1) : makeEffect("force", "+", n ? 17 : 35);
			case 1: return t % 2 ? makeEffect("shell", "+", 1) : moduleById.plate;
			case 2: return t % 2 ? makeEffect("companion", "+", 1) : moduleById.wolf;
			case 3: return n && t % 5 === 0 && i.squadRounds < 4 ? makeEffect("squadRounds", "+", 1) : t % 2 ? makeEffect("squadPower", "+", n ? 18 : 35) : makeEffect("men", "+", n ? 6 : 12);
			case 4: return t % 2 ? makeEffect("mount", "+", 1) : moduleById.orbit;
			case 5: return makeEffect("supply", "+", 1);
			default: return makeEffect("maxHP", "+", n ? 14 : 32);
		}
	}
	function xx(i) {
		let e = i.rail, t = (i.seed % 7 + i.passed * 2 + (i.round - 6) * 3) % 7, n = e.mode >= 0 ? e.mode : e.last >= 0 ? e.last : i.mastery.total ? buildSlotKeys.indexOf(i.mastery.main) : -1, s = seededRng(i.seed ^ Math.imul(i.round, 493651) ^ Math.imul(i.passed, 23719)), r = e.mode >= 0 && e.power === 3, a = n >= 0 && (!r || s() < .54) ? n : t, o = i.mastery.sub, c = o && s() < .39 ? buildSlotKeys.indexOf(o) : i.passed < 3 && e.mode < 0 ? (t + 1) % 7 : Math.floor(s() * 7);
		c === a && (c = (a + 1 + Math.floor(s() * 6)) % 7);
		let l = ux(i, a), h = ux(i, c);
		return (i.passed < 3 && e.mode < 0 ? i.passed === 1 : s() < .5) ? [h, l] : [l, h];
	}
	function gx(i) {
		let e = i.rail, t = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		], n = (i.seed + i.round + i.rerolls * 3) % 7, s = (a) => e.points[a] * 8 + +(a === e.last) * 2 + +(e.mode === a) * 55 + (a + 7 - n) % 7;
		return t.sort((a, o) => s(o) - s(a)), [
			t[0],
			t[1 + i.rerolls % 2],
			e.mode < 0 && e.points[t[2]] > 0 && !i.rerolls ? t[2] : t[3 + i.rerolls % 4]
		].map((a, o) => {
			if (o === 2 && i.soldiers >= 2 && !i.skill("flankLine") && !i.rerolls && i.round !== 7) return "flankLine";
			let c = a === 3 && !i.soldiers ? ["moreTeam"] : X_[a], l = i.levels[buildSlotKeys[a]] === 0 ? 0 : 1;
			for (let h = 0; h < c.length; h++) {
				let f = c[(l + i.rerolls + h) % c.length], u = talentByKey[f];
				if (!u) throw Error("Unknown reward");
				let d = u.stat;
				if (!(d && d !== "men" && (d === "hp" ? i.hp >= i.maxHP : i[d] >= statCaps[d])) && !(d === "reach" && i.engagement >= 28) && !(u.tiers && i.skill(f) >= u.tiers.length)) return f;
			}
			return c[0];
		});
	}
	var $f = class {
		constructor() {
			this.strength = 1;
			this.open = false;
			this.unlock = 0;
			this.guardX = -3.5;
			this.relays = 0;
			this.hold = 0;
			this.relayAt = 0;
			this.centered = 0;
			this.coast = 0;
			this.retry = 0;
			this.lastStand = 0;
			this.wave = 0;
			this.atKills = 0;
			this.on = false;
			this.mode = -1;
			this.last = -1;
			this.points = [
				0,
				0,
				0,
				0,
				0,
				0,
				0
			];
			this.fired = 0;
			this.locks = 0;
			this.cells = 0;
			this.rescued = 0;
			this.lost = 0;
			this.deck = 0;
			this.boarding = 0;
			this.startX = 0;
			this.arrival = 0;
			this.nextLock = 0;
			this.lockHits = 0;
			this.lockAt = -5;
			this.shot = -3;
			this.guard = false;
			this.repairAt = 0;
			this.nextSquad = 0;
			this.charge = 0;
			this.window = 0;
			this.flight = 0;
			this.impact = -3;
			this.ram = false;
			this.smashes = 0;
			this.cast = 0;
			this.cool = 0;
			this.lastX = 0;
			this.distance = 0;
			this.still = 0;
			this.side = 0;
			this.origin = 0;
			this.mark = 0;
			this.aim = 0;
			this.lock = 0;
			this.focusX = 0;
			this.focusD = 0;
			this.strikeX = 0;
			this.strikeD = 0;
			this.from = 1;
			this.phase = 0;
			this.turn = 0;
			this.intro = 0;
			this.insight = -1;
			this.shine = 0;
		}
		get power() {
			return this.mode < 0 ? 0 : minFn2(3, 1 + Math.floor((this.points[this.mode] - 3) / 2));
		}
		get pull() {
			return this.smashes % 2 === 0 ? -1 : 1;
		}
		get quota() {
			return 10 + this.locks * 2;
		}
		get onRoof() {
			return this.on && this.deck === 1;
		}
		save() {
			return {
				smashes: this.smashes,
				on: this.on,
				mode: this.mode,
				points: [...this.points],
				last: this.last,
				fired: this.fired,
				locks: this.locks,
				cells: this.cells,
				rescued: this.rescued,
				lost: this.lost
			};
		}
		perk(e, t) {
			let n = buildSlotKeys.indexOf(e), s = this.points[n] + t;
			return this.mode >= 0 ? this.mode === n ? this.power < 3 ? "强化 " + Kf[n] + " · " + Math.min(7, s) + "/7" : "专精满级" : "保留 " + Kf[this.mode] : s >= 3 ? "觉醒 " + Kf[n] : W_[n] + " " + s + "/3 · " + Kf[n];
		}
		reward(e, t, n) {
			if (!this.on) return;
			let s = buildSlotKeys.indexOf(t);
			s < 0 || (this.last = s, this.points[s] += n, this.mode < 0 && this.points[s] >= 3 ? (this.mode = s, this.resetSkill(e.x), this.shine = 3.4, this.insight = s, this.cue(e, 4), e.fx("shock", e.x, 2, .25, 2.7, hx[s])) : this.mode === s && (this.shine = 2, this.insight = s));
		}
		resetSkill(e) {
			this.side = Qt(e) > 1.12 ? Np(e) : 0;
			this.lastX = e;
			this.origin = e;
			this.aim = this.lock = this.mark = this.cool = this.cast = this.distance = this.still = 0;
			this.turn = 0;
			this.intro = 2;
		}
		stage(e) {
			this.open = false;
			this.unlock = this.relays = this.hold = this.centered = this.coast = this.retry = 0;
			this.lastStand = this.wave = this.atKills = 0;
			this.lockHits = this.phase = this.charge = this.window = this.flight = 0;
			this.smashes = e.round > 8 ? 3 : 0;
			this.guard = this.ram = false;
			this.lockAt = -5;
			this.impact = -3;
			this.shot = -3;
			this.nextSquad = 0;
			this.nextLock = 3.56;
			this.relayAt = 5.06;
			this.deck = e.round === 8 || e.round === 7 && e.choosing ? 1 : 0;
			this.boarding = 0;
			this.arrival = 0;
			this.startX = 0;
			this.resetSkill(e.x);
		}
		approach(e) {
			if (!this.on || e.round !== 7 || this.deck === 1 || e.choosing) return false;
			if (this.arrival += simStep, !this.boarding) {
				if (e.x < 4.06 || this.arrival < .18) return true;
				this.boarding = simStep;
				this.startX = e.x;
				e.steer.stop();
				this.cue(e, 1);
			}
			this.boarding += simStep;
			let t = minFn2(1, this.boarding / 1.15);
			this.deck = t * t * (3 - 2 * t);
			let n = (1 - this.deck) * this.startX + 1.92 * Math.sin(t * Math.PI);
			return e.steer.x = e.steer.target = n, e.steer.v = 0, this.deck === 1 && (e.steer.stop(), this.resetSkill(0), e.fx("loot", 0, 3, 1, 1, Zf, "登车成功")), true;
		}
		shootLock(e) {
			return e.round !== 6 || this.locks >= sc || !this.open || this.guard || e.gate || e.warning || e.x < 1.92 || e.t - this.lockAt < 1.28 ? false : (this.shot = e.t, this.lockHits += minFn2(2, 1 + Math.floor((e.rounds - 1) / 4) + +(e.levels.gun >= 4)), this.lockHits >= this.quota && (this.lockHits = 0, this.locks++, this.lockAt = e.t, this.cue(e, 3), this.open = false, e.fx("shock", 6.19, 4.36, 3.41, 1.51, Cr), this.nextLock = maxFn2(e.t + 2.65, (e.route.lockStops?.[this.locks] ?? 0) + .16), this.locks === sc && (this.cue(e, 4), e.charge(100), e.overdrive = maxFn2(6, e.overdrive), e.fx("rank", e.x, 3, 1, 1, Cr, "列车到手 · 护送突围"))), true);
		}
		steal(e) {
			if (!(this.locks >= sc) && (!this.open && !this.guard && e.t >= this.nextLock && !e.warning && !e.incident && !e.gate && (this.guard = true, this.unlock = 0, this.guardX = -(2.45 + (e.seed + this.locks * 23) % 5 * .57), e.railEnemy(21, this.guardX, 17, Math.round((733 + this.locks * 247) * this.strength)), this.locks >= 1 && e.railEnemy(22, 2.95, 18, Math.round(537 * this.strength)), this.locks > 2 && e.railEnemy(22, -1.18, 15, Math.round(763 * this.strength)), this.cue(e, 3), e.fx("rank", this.guardX, 6, 1, 1, Cr, "左翼护锁车 · 对准破盾")), this.guard)) {
				let t = e.enemies.find((n) => n.trait === 21 && n.hp > 0);
				if (!t) return;
				if (this.guardX = t.x, !e.warning && Qt(e.x - t.x) < 1.51 && t.age > .48) {
					let n = this.unlock;
					this.unlock = minFn2(1, n + simStep / (.67 + this.locks * .091));
					n < 1 && this.unlock === 1 && e.fx("shock", t.x, t.d, 1.52, 2.15, Zf);
				}
			}
		}
		killed(e, t) {
			t.trait === 21 && (this.guard = false, this.open = true, this.cue(e, 3), e.charge(21), e.fx("loot", t.x, t.d, 1.4, 1, Cr, "干扰解除 · 右移拆锁"));
			t.trait === 24 && (this.rescued++, this.cells = minFn2(zp, this.cells + 1), e.charge(18), e.addArmor(1), e.overdrive = maxFn2(e.overdrive, 2.4), e.fx("loot", t.x, t.d, 1.44, 1, Zf, "保住电芯 " + this.cells + "/" + zp), this.cue(e, 2));
		}
		switchTrack(e) {
			if (this.relays >= 3 || e.t < this.relayAt || e.warning || e.incident || e.gate) return;
			let t = this.relayX;
			Qt(e.x - t) < 1.13 ? this.hold = minFn2(1, this.hold + simStep / .94) : this.hold = maxFn2(0, this.hold - simStep * .45);
			this.hold >= 1 && (this.relays++, this.hold = 0, this.cue(e, 6), this.relayAt = maxFn2(e.t + 2, (e.route.lockStops?.[this.relays] ?? 1 / 0) + .5), e.overdrive = maxFn2(e.overdrive, 3), e.charge(20), e.fx("loot", t, 1, 1, 1, Zf, "牵引道岔 " + this.relays + "/3"));
		}
		get relayX() {
			return [
				-3.82,
				3.82,
				0
			][this.relays] ?? 0;
		}
		get docking() {
			return this.phase === 2;
		}
		get ready() {
			return this.phase === 3;
		}
		get driveX() {
			return this.pull * (this.smashes === 1 ? 3.32 : 4.3);
		}
		get releaseX() {
			return -this.pull * (this.smashes === 2 ? 3.25 : 4.03);
		}
		get windowTime() {
			return 3.04 + .14 * this.cells + .42 * +(this.smashes > 0);
		}
		duel(e) {
			if (!(!e.boss || !e.nodes || e.boss.age < .7)) {
				if (this.flight > 0) {
					if (this.flight = maxFn2(0, this.flight - simStep), !this.flight) {
						let t = e.enemies.find((n) => n.kind === "node" && n.hp > 0);
						if (!t || (this.ram = true, e.hit(t, t.max * 80, false), this.ram = false, t.hp > 0)) return;
						this.smashes++;
						this.impact = e.t;
						this.cue(e, 5);
						e.fx("shock", t.x, t.d, 2, 3.25, Cr);
						this.centered = 0;
						this.coast = 0;
						e.overdrive = maxFn2(4, e.overdrive);
						e.bossWait = maxFn2(1.34, e.bossWait);
						e.nodes || (e.breach = 6, e.hit(e.boss, e.boss.max * (.076 + .029 * this.cells), false));
					}
					return;
				}
				if (!(e.t - this.impact < Do || e.warning)) if (this.window > 0) {
					if (this.smashes && this.centered < 1) Qt(e.x) < 1.62 && (this.centered = minFn2(1, this.centered + simStep / (this.smashes === 1 ? .15 : .22)));
					else if (Qt(e.x - this.releaseX) < 1.73) {
						this.window = 0;
						this.charge = 0;
						this.flight = Op;
						this.cue(e, 8);
						e.bossWait = maxFn2(2.18, e.bossWait);
						return;
					}
					this.window = maxFn2(0, this.window - simStep);
					this.window || (this.charge = 0, this.centered = 0, this.coast = 0);
				} else {
					if (this.smashes === 2 && this.coast < 1) {
						Qt(e.x + 1.64) < 1.38 && (this.coast = minFn2(1, this.coast + simStep / .2));
						return;
					}
					Qt(e.x - this.driveX) < 1.73 ? this.charge = minFn2(Jf, this.charge + simStep) : this.charge = maxFn2(0, this.charge - simStep * .43);
					this.charge >= Jf && (this.window = this.windowTime, this.cue(e, 2));
				}
			}
		}
		get anchorX() {
			return this.window ? this.smashes && this.centered < 1 ? 0 : this.releaseX : this.smashes === 2 && this.coast < 1 ? -1.64 : this.driveX;
		}
		finishRoad(e) {
			if (e.boss || this.ready || (e.round === 6 && this.steal(e), e.round === 8 && this.switchTrack(e), e.t < e.route.bossAt - 1.2 || e.passed < e.route.gates.length)) return;
			if (e.round === 7 && this.cells < fx && e.t >= this.retry && !e.enemies.some((n) => n.trait === 24 && n.hp > 0) && (this.retry = e.t + 6.7, e.railEnemy(24, this.lost % 2 ? 3.8 : -3.8, 8, Math.round(565 * this.strength))), (e.round === 6 ? this.locks >= sc : e.round === 7 ? this.cells >= fx : this.relays === 3) && !this.docking && (this.phase = 2, this.lastStand = e.t, this.atKills = e.kills, this.nextSquad = 0, this.wave = 0, e.fx("rank", e.x, 3, 1, 1, Cr, "最后防线 · 清剿援军")), this.docking && this.wave >= 9 && e.t - this.lastStand >= 30 && e.kills - this.atKills >= q_ && !e.warning) {
				this.phase = 3;
				return;
			}
			if (e.t >= this.nextSquad && e.enemies.length < 44) {
				let n = this.wave++, s = n % 2 ? 1 : -1;
				this.docking && n % 3 === 1 && !e.warning && Yf(e, {
					time: e.t,
					kind: (e.round + n + e.seed) % 3,
					flip: s,
					beats: n > 3 ? 2 : 1
				});
				this.nextSquad = e.t + (this.docking ? 3.31 : 3.72);
				let r = this.docking ? 22 : 10;
				for (let a = 0; a < r; a++) {
					let o = (a % 7 - 3) * 1.62;
					e.railEnemy(0, o * s, 20 + Math.floor(a / 7) * 3.7 + .42 * Qt(o), Math.ceil((76 + n % 5 * 23) * this.strength));
				}
				n % 3 === 2 && e.railEnemy(22, s * 3.17, 17, Math.round(1490 * this.strength));
			}
		}
		tick(e) {
			e.live && (this.shine = maxFn2(0, this.shine - simStep), this.intro = maxFn2(0, this.intro - simStep), this.cool = maxFn2(0, this.cool - simStep), this.cast = maxFn2(0, this.cast - simStep), this.on && this.finishRoad(e), this.on && e.round === 8 && this.duel(e), !(this.mode < 0 || this.mode === 3 && !e.soldiers || !e.live) && (this.mode === 0 ? this.focus(e) : this.mode === 1 ? this.punch(e) : this.mode === 2 ? this.ride(e) : this.automatic(e)));
		}
		automatic(e) {
			if (this.cool || !e.live) return;
			let t = this.best(e, 12);
			if (!t) return;
			let n = this.mode, s = (1 + .28 * (this.power - 1)) * e.mastery.strength[buildSlotKeys[n]];
			if (this.fired++, this.cast = n === 3 ? .84 : n === 4 ? .55 : 1.1, this.cool = (n === 3 ? 3.1 : n === 4 ? 1.58 : n === 5 ? 5.4 : 6) - .11 * this.power, this.strikeX = t.x, this.strikeD = t.d, this.cue(e, n === 3 ? 8 : n === 4 ? 6 : n === 5 ? 9 : 2), n === 3) {
				for (let r of e.enemies) r.hp > 0 && r.d > 0 && r.d < 23 && Qt(r.x - e.x) < 3.65 && e.hit(r, s * (68 + e.soldiers * 6), false);
				e.boss && Qt(e.boss.x - e.x) < 3.9 && e.hit(e.boss, 340 * s, false);
			} else if (n === 4) e.hit(t, 172 * s, false), e.chain(t, 75 * s, 3);
			else if (n === 5) {
				for (let r of e.enemies) r.hp > 0 && r.d > 0 && r.d < 24 && e.hit(r, s * 248, false);
				e.boss && e.hit(e.boss, s * 532, false);
				for (let r of [-3, 3]) e.fx("shock", r, 12, .52, 2.36, Cr);
			} else {
				e.hp === e.maxHP ? e.addArmor(1) : e.heal(Math.ceil(e.maxHP * .067 * s));
				for (let r of e.enemies) r.hp > 0 && r.d > 0 && r.d < 13 && e.hit(r, e.maxHP * .81 * s, false);
				e.boss && e.hit(e.boss, e.maxHP * .9 * s, false);
				e.fx("shock", e.x, 3, .3, 2.2, 5898164);
			}
		}
		cue(e, t) {
			e.fx("rail", e.x, 6, 1, t, hx[this.mode]);
		}
		best(e, t) {
			let n, s = 1e4;
			for (let r = -1; r < e.enemies.length; r++) {
				let a = r < 0 ? e.boss : e.enemies[r];
				if (!a || a.hp <= 0 || a.kind === "block" || a.d < 1 || a.d > 23 || Qt(e.x - a.x) > t) continue;
				let o = Qt(e.x - a.x) + a.d * .035 - (a.kind === "node" ? 7 : a.elite ? 4 : a.kind === "tank" ? 1 : 0);
				o < s && (s = o, n = a);
			}
			return n;
		}
		focus(e) {
			if (this.lock > 0) {
				this.lock = maxFn2(0, this.lock - simStep);
				let n = this.find(e);
				if (n && (this.focusX = n.x, this.focusD = n.d), this.cast <= 0 && this.lock > 0) if (this.cast = .26, n) e.hit(n, 30 * e.power * e.mastery.strength.gun + e.soldiers * 2, false);
				else for (let s of e.enemies) s.hp > 0 && s.d > 0 && Qt(s.x - this.focusX) < 1.64 && e.hit(s, 14 * e.power * e.mastery.strength.gun, false);
				return;
			}
			if (this.cool > 0) return;
			let t = this.best(e, 2.12);
			if (!t) {
				this.aim = 0;
				return;
			}
			this.mark !== t.id && (this.mark = t.id, this.aim = Math.min(this.aim, .29));
			this.focusX = t.x;
			this.focusD = t.d;
			this.aim = minFn2(.45, this.aim + simStep);
			this.aim >= .45 && Qt(e.x - this.focusX) < 1.96 && (this.origin = e.x, this.lock = 2, this.cool = 2.76 - .21 * (this.power - 1), this.fired++, this.aim = 0, this.cast = .02, this.cue(e, 6));
		}
		find(e) {
			if (this.lock) return e.boss?.id === this.mark && e.boss.hp > 0 ? e.boss : e.enemies.find((t) => t.id === this.mark && t.hp > 0 && t.d > .4);
		}
		punch(e) {
			let t = Qt(e.x - this.lastX);
			if (this.lastX = e.x, this.cast > 0) {
				if (this.turn === 0 && this.cast <= .74) {
					this.turn = 1;
					this.cue(e, 7);
					let n = this.strikeX, s = this.strikeD;
					for (let r of e.enemies) if (!(r.hp <= 0 || r.d < .1 || Qt(r.x - n) > 4.35 || Qt(r.d - s) > 6.9)) {
						if (r.kind === "block") {
							r.hp = 0;
							continue;
						}
						e.hit(r, (160 + e.soldiers * 12) * e.power * e.mastery.strength.mech, false);
					}
					e.boss && Qt(e.boss.d - s) < 7.3 && e.hit(e.boss, (300 + e.soldiers * 14) * e.power * e.mastery.strength.mech, false);
					e.fx("shock", n, s, .45, 3.25, Cr);
				}
				return;
			}
			if (!this.cool && (this.distance += t, this.still = Qt(e.steer.v) < 1.85 ? this.still + simStep : 0, this.distance >= 1.4 && this.still >= .4)) {
				let n = this.best(e, 4);
				this.strikeX = clamp(n?.x ?? e.x, -4.2, 4.2);
				this.strikeD = clamp((n?.d ?? 10) - (n?.speed || 0) * .44, 5.6, 14.5);
				this.cast = 1.64;
				this.turn = 0;
				this.cool = 2.26 - .19 * (this.power - 1);
				this.still = this.distance = 0;
				this.fired++;
				this.cue(e, 8);
			}
		}
		ride(e) {
			let t = Qt(e.x) > 1.32 ? Np(e.x) : 0;
			t && (this.side && t !== this.side && !this.cool && (this.cast = 2.48, this.cool = 2.88 - .19 * (this.power - 1), this.from = this.side, this.turn = 0, this.fired++, this.cue(e, 9)), this.side = t);
		}
		dive(e) {
			if (this.mode !== 2 || !this.cast) return;
			let t = 2.48 - this.cast;
			if (this.turn < 3 && t >= .55 + this.turn * .49) {
				let n = this.from * [
					3.62,
					1.1,
					-2.8
				][this.turn++];
				for (let s of e.enemies) s.hp > 0 && s.d > 0 && s.d < 25 && Qt(s.x - n) < 2.7 && e.hit(s, e.power * e.mastery.strength.pet * (67 + 5.1 * e.soldiers) * (s.elite ? 1.6 : 1), false);
				e.boss && Qt(e.boss.x - n) < 4 && e.hit(e.boss, e.power * e.mastery.strength.pet * (125 + e.soldiers * 8), false);
				e.fx("shock", n, 12, .68, 1.8, 3211231);
			}
		}
	};
	var { cos: bx, sin: oc, PI: lc } = Math, smoothstepUi = (i) => {
		let e = clamp(i, 0, 1);
		return e * e * (3 - 2 * e);
	}, Lo = 13.62, vx = 1.61, yx = 3.68;
	function _x(i) {
		return !i.rail.on || i.round !== 7 ? i.round === 8 ? 1 : 0 : i.rail.boarding ? smoothstepUi((i.rail.boarding + i.t) / 4.4) : i.rail.deck === 1 ? 1 : 0;
	}
	function Mx(i) {
		let e = clamp((i - .16) / .84, 0, 1);
		return e * e;
	}
	function ba(i) {
		return i.rail?.on ? i.round >= 7 ? 1 : i.rail.locks < 6 ? 0 : smoothstepUi((i.t - i.rail.lockAt - .43) / 3.24) : 0;
	}
	function wx(i, e = false) {
		let t = i.rail, n = i.t;
		if (!(!t.on || i.round > 8 || i.end)) {
			if (i.round === 6 || i.round === 7) {
				let s = ba(i), r = n - t.lockAt, a = r < 1.24 ? Math.sin(lc * r / 1.24) : 0, c = (e ? 14.6 : 1.54) + .62 * oc(n * 1.1) + 20 * (1 - smoothstepUi(n / 2.14)) + a * .75;
				return {
					x: (e ? 8.24 : 9.36) * (1 - s) + Lo * (s - t.deck),
					d: c * (1 - s) + 41.52 * s,
					yaw: 0,
					owned: t.locks === 6
				};
			}
			if (!(i.chest || !i.boss) && i.round === 8) {
				let s = n - t.impact, r = s >= 0 && s < Do;
				if (t.smashes >= 3 && !r) return;
				let a = r ? t.smashes % 2 ? -1 : 1 : t.pull, o = r ? 1 : t.flight > 0 ? smoothstepUi(1 - t.flight / Op) : 0, c = r ? smoothstepUi(s / Do) : 0, l = 13.4 - 5.65 * clamp(t.charge / Jf, 0, 1), h = i.boss?.x ?? 0;
				return {
					x: a * 8.48 * (1 - o) + o * (h + a * 3.4) - a * c * 16,
					d: l + (15 - l) * o + c * 21,
					yaw: -a * (.16 + 1.21 * o),
					owned: true
				};
			}
		}
	}
	function Hp(i) {
		let e = i.rail;
		return e.mode !== 1 || e.cast <= 0 ? 0 : Math.min(smoothstepUi((1.64 - e.cast) * 5.8), smoothstepUi(e.cast * 4.3));
	}
	function Sx(i, e) {
		let t = i.rail, n = 1.64 - t.cast, s = Hp(i), r = t.cast > 0 ? smoothstepUi((n - .28) / .62) * (1 - smoothstepUi((n - 1.12) / .48)) : 0, a = i.x + e * 3.24, o = a + (t.strikeX + e * 1.738 - a) * r, c = 3.44 + (t.strikeD - 3.44) * r - .7 * Math.sin(Math.min(1, n / .44) * lc) * s, l = (.74 + .397 * s) * (i.warning ? .44 : 1);
		return {
			x: o,
			d: c,
			k: r,
			y: 1.36 + .23 * oc(i.t * 5.7 + e) + s * .53,
			scale: l
		};
	}
	function Tx(i, e) {
		let t = i.rail, n = 2.48 - t.cast, s = i.t * 2.2 + e * 2.3, a = e === 2 ? clamp(-i.x * .71, -3, 3) : (e === 1 ? 1 : -1) * 4.48, o = a, c = e === 2 ? -2.36 : 3.29 + e * 1.67, l = e === 2 ? 1.03 : 1.83, h = .15 * oc(s), f = .17 * bx(s), u = t.cast > 0 ? clamp((n - e * .36) / 1.71, 0, 1) : 0, d = oc(lc * u);
		u > 0 && u < 1 && (o = a * (1 - d) + t.from * (3.24 - e * 2.86 + 2.08 * bx(lc * u)) * d, c += d * (16.7 + e * .43), l += d * 1.86, h += t.from * .74 * d, f += t.from * 2 * lc * smoothstepUi((u - .37) * 2.43));
		let m = i.warning ? .58 : 1;
		return {
			x: o,
			d: c,
			y: l + .25 * oc(s),
			yaw: f,
			roll: h,
			scale: (e === 2 ? .665 : .82) * m,
			lift: d
		};
	}
	var sidesLR2 = [-1, 1];
	function makeCanvas(i, e, t, n = false) {
		let s = window.__erCanvas(i, e);
		s.width = i;
		s.height = e;
		let r = s.getContext("2d", n ? { willReadFrequently: true } : undefined);
		t(r);
		let a = new xl(s);
		return a.colorSpace = di, a.anisotropy = 4, a.wrapS = a.wrapT = Ja, a;
	}
	function j_(i = false) {
		let e = seededRng(78198);
		return makeCanvas(i ? 512 : 1024, i ? 1024 : 2048, (t) => {
			i && t.scale(.5, .5);
			let n = t.createLinearGradient(0, 0, 1024, 0);
			for (let [s, r] of [
				[0, "#253347"],
				[.1, "#536779"],
				[.28, "#58697a"],
				[.5, "#768898"],
				[.72, "#536879"],
				[.91, "#54637a"],
				[1, "#293a50"]
			]) n.addColorStop(s, r);
			t.fillStyle = n;
			t.fillRect(0, 0, 1024, 2048);
			for (let s = 0; s < 126; s++) t.fillStyle = "rgba(20,33,55," + e() * .045 + ")", t.fillRect(1024 * e(), 2048 * e() - 536, 4 + 12 * e(), 320 + e() * 1311);
			for (let s = 0; s < 4; s++) {
				let r = 512 * s;
				t.fillStyle = "#4958748e";
				t.fillRect(0, r, 1024, 4);
				t.fillStyle = "#e1eaff90";
				t.fillRect(0, r + 5, 1024, 2);
				for (let a of [
					0,
					211,
					803,
					1024
				]) t.fillStyle = "#545d6f69", t.fillRect(a, r, 3, 512), t.fillStyle = "#eaf4fc4d", t.fillRect(a + 3, r, 2, 511);
				t.fillStyle = "#f2f8f5ca";
				t.fillRect(505, r + 82, 14, 191);
				t.fillStyle = "#f6fffee0";
				t.fillRect(507, r + 82, 4, 191);
				for (let a of sidesLR2) {
					t.save();
					a > 0 && (t.translate(1024, 0), t.scale(-1, 1));
					t.fillStyle = "#47596c";
					t.fillRect(0, r, 55, 512);
					t.fillStyle = "#ffbd3b";
					t.fillRect(52, r, 13, 512);
					t.fillStyle = "#fff9de";
					t.fillRect(72, r, 6, 512);
					t.fillStyle = "#fffcee85";
					t.fillRect(176, r + 29, 5, 163);
					t.fillStyle = "#627185";
					t.fillRect(87, r + 19, 57, 132);
					for (let o = 0; o < 9; o++) t.fillStyle = "#394961", t.fillRect(91, r + o * 14 + 23, 48, 6), t.fillStyle = "#9cabb6", t.fillRect(91, r + o * 14 + 30, 48, 2);
					for (let o = 0; o < 3; o++) {
						let c = r + 234 + 46 * o;
						t.beginPath();
						t.moveTo(92, c + 28);
						t.lineTo(138, c);
						t.lineTo(138, c + 17);
						t.lineTo(92, c + 45);
						t.fillStyle = "#ecf3f6bb";
						t.fill();
					}
					for (let o of [
						159,
						191,
						230,
						396
					]) t.fillStyle = "#414e5e99", t.beginPath(), t.arc(o, r + 18, 3, 0, Math.PI * 2), t.fill();
					t.restore();
				}
			}
			for (let s = 0; s < 2; s++) {
				t.save();
				s === 1 && (t.translate(1024, 0), t.scale(-1, 1));
				for (let r = 0; r < 8; r++) {
					let a = r * 256;
					t.strokeStyle = "#c5dcf963";
					t.lineWidth = 3.5;
					t.beginPath();
					t.moveTo(197, a + 11);
					t.lineTo(197, a + 225);
					t.lineTo(170, a + 246);
					t.lineTo(84, a + 246);
					t.stroke();
					t.strokeStyle = "#0a203b6c";
					t.lineWidth = 2.8;
					t.beginPath();
					t.moveTo(198, a + 14);
					t.lineTo(198, a + 223);
					t.lineTo(170, a + 244);
					t.lineTo(82, a + 244);
					t.stroke();
					for (let o of [
						165,
						222,
						464
					]) t.fillStyle = "#273448", t.beginPath(), t.arc(o, a + 32, 5, 0, 6.29), t.fill(), t.fillStyle = "#92a5b8", t.beginPath(), t.arc(o, a + 33, 3.1, 0, 6.29), t.fill();
					if (t.fillStyle = "#101e3399", t.fillRect(432, a + 49, 9, 76), t.fillStyle = "#c6d9e57d", t.fillRect(432, a + 118, 9, 7), r % 4 === 0) for (let o = 0; o < 4; o++) t.beginPath(), t.moveTo(222, a + 9 + o * 19), t.lineTo(281, a + 9 + o * 19), t.lineTo(262, a + 24 + o * 19), t.lineTo(222, a + 24 + o * 19), t.fillStyle = "#fff0bc8e", t.fill();
				}
				t.restore();
			}
			for (let s = 0; s < 23; s++) {
				let r = 200 + e() * 620, a = e() * 2031, o = 4 + 11 * e();
				t.lineWidth = o;
				t.strokeStyle = "rgba(20,31,39," + (.068 * e() + .016) + ")";
				t.beginPath();
				t.moveTo(r, a);
				t.quadraticCurveTo(r + e() * 63 - 34, a + 161, r + e() * 154 - 79, a + 491);
				t.stroke();
			}
			for (let s = 0; s < 6; s++) {
				let r = s * 7 + 1920;
				t.fillStyle = s % 2 ? "#d3d9db" : "#354963";
				t.fillRect(0, r, 1024, 6);
			}
			for (let s = 0; s < 400; s++) t.fillStyle = s % 3 ? "#0c234030" : "#dbe3f43a", t.fillRect(Math.floor(1024 * e()), Math.floor(2048 * e()), 1 + e() * 2, 1 + e() * 14);
		});
	}
	function Y_(i) {
		let e = new W(true);
		e.box([
			0,
			.143,
			0
		], [
			.772,
			.301,
			4
		], ee, .024).box([
			0,
			.394,
			0
		], [
			.51,
			.444,
			3.99
		], ae, .052).box([
			0,
			.623,
			0
		], [
			.565,
			.163,
			4
		], se, .045).box([
			0,
			.392,
			0
		], [
			.531,
			.229,
			3.52
		], i).box([
			0,
			.712,
			-.081
		], [
			.382,
			.064,
			2.79
		], i, .046, [
			0,
			0,
			0
		], 1.7);
		for (let t of sidesLR2) {
			e.box([
				.281 * t,
				.436,
				1.62
			], [
				.096,
				.34,
				.279
			], ee, .067);
			for (let n = -2; n <= 2; n++) e.box([
				.272 * t,
				.401,
				n * .432 - .312
			], [
				.027,
				.26,
				.201
			], ue, 0, [
				.51,
				0,
				0
			]);
		}
		return e.done();
	}
	function K_(i) {
		let e = new W(true);
		return e.box([
			0,
			.779,
			0
		], [
			.903,
			1.564,
			1.035
		], se, .126).box([
			0,
			1.268,
			0
		], [
			.924,
			.383,
			1.089
		], Oe, .117).box([
			0,
			.771,
			.486
		], [
			.519,
			.8,
			.162
		], i, .065).tube([
			0,
			2.633,
			0
		], .135, 3.456, ee, [
			0,
			0,
			0
		], .099).bar([
			0,
			4.313,
			0
		], [
			.627,
			4.843,
			0
		], .108, ee, .086).box([
			.721,
			4.814,
			0
		], [
			.969,
			.137,
			.346
		], ue, .07).box([
			.826,
			4.751,
			0
		], [
			.663,
			.093,
			.29
		], 16776413, .078, [
			0,
			0,
			0
		], 3).tube([
			0,
			1.62,
			0
		], .29, .371, i, [
			0,
			0,
			0
		], .254, 8, 2), e.done();
	}
	function Z_(i) {
		let e = new W(true), t = i.accent, n = i.theme === "orbit" || i.theme === "corona" || i.theme === "city", s = i.theme === "ice", r = i.theme === "desert" || i.theme === "lava", a = s ? 13169663 : r ? 12022081 : n ? 7431314 : Oe;
		e.box([
			0,
			2,
			-18
		], [
			19,
			15,
			1
		], ue).box([
			0,
			.31,
			-16.8
		], [
			13,
			5,
			.4
		], i.haze);
		for (let o of sidesLR2) {
			e.box([
				o * 10,
				1,
				0
			], [
				3.7,
				16.2,
				14
			], ee, .11).box([
				o * 9.6,
				1,
				6.72
			], [
				3.2,
				13.9,
				1.72
			], a, .08).box([
				o * 8.35,
				1.28,
				7.64
			], [
				.54,
				9.84,
				.36
			], t, 0, [
				0,
				0,
				0
			], 2.1);
			e.box([
				o * 11.7,
				-1.3,
				-.52
			], [
				4.1,
				8.2,
				11.8
			], se, .12);
			for (let c = 0; c < 3; c++) e.box([
				o * 9.52,
				1.54 + 1.37 * c,
				7.83
			], [
				1.67,
				.48,
				.19
			], ue);
			for (let c = 0; c < 3; c++) e.box([
				o * (10.1 + c * 1.52),
				3.51,
				7.49
			], [
				1,
				.53,
				.52
			], t, 0, [
				0,
				0,
				0
			], 2.31);
			e.bar([
				o * 7.28,
				.08,
				6
			], [
				o * 7.28,
				.08,
				-17
			], .37, t, .23, 5);
			(r || s) && e.tube([
				o * 13.96,
				5,
				-2.42
			], 5.1, 10.8, i.stone, [
				0,
				0,
				-.22 * o
			], s ? .65 : 3.64, 6);
		}
		if (n) e.hoop([
			0,
			.32,
			6.61
		], 10.56, 2.06, se, [
			0,
			0,
			0
		], 1, 24).hoop([
			0,
			.32,
			8.42
		], 10.11, .57, t, [
			0,
			0,
			0
		], 2.3, 24);
		else {
			e.box([
				0,
				8.18,
				0
			], [
				22,
				2.32,
				7.8
			], ee, .1);
			for (let o = -3; o <= 3; o++) e.box([
				o * 2.41,
				8.2,
				6.5
			], [
				1.38,
				1.86,
				.5
			], o % 2 ? ue : t, 0, [
				0,
				0,
				-.58
			]);
			e.box([
				0,
				7.66,
				7.51
			], [
				19,
				.98,
				.79
			], ee).box([
				0,
				7.67,
				7.97
			], [
				12.84,
				.51,
				.42
			], t, 0, [
				0,
				0,
				0
			], 2.07);
		}
		return e.done();
	}
	function J_(i) {
		let e = new W();
		e.box([
			0,
			-2.35,
			0
		], [
			1.46,
			7.44,
			2.12
		], ee, .051);
		e.box([
			0,
			3.72,
			0
		], [
			1.23,
			9.02,
			1.581
		], ae, .044).box([
			0,
			8.11,
			0
		], [
			1.35,
			1.16,
			1.615
		], i, .079).box([
			0,
			8.644,
			0
		], [
			.41,
			1.221,
			.48
		], se).box([
			0,
			1.42,
			.808
		], [
			.482,
			5.463,
			.062
		], i);
		for (let t of sidesLR2) for (let n = 1; n < 5; n++) e.bar([
			0,
			7.49 - .17 * n,
			t * .051
		], [
			0,
			.12,
			t * (3.46 * n + 3.2)
		], .063, 12241883, .068, 6);
		return e.done();
	}
	function $_() {
		let i = new W(true), e = 4335657, t = 16756004;
		for (let n of sidesLR2) {
			let s = 9.7 * n;
			i.box([
				s,
				2.4,
				0
			], [
				1.29,
				18.3,
				1.58
			], e, .1).box([
				s,
				6,
				.81
			], [
				.75,
				11.2,
				.21
			], 7356210).box([
				s,
				10.1,
				.87
			], [
				2.38,
				2.23,
				.53
			], 4204339, .06).bar([
				s,
				5.6,
				0
			], [
				n * 4.93,
				10.28,
				0
			], .35, e, .32, 6).bar([
				s,
				5.6,
				.28
			], [
				n * 4.93,
				10.28,
				.28
			], .075, t, .074, 5);
			for (let r of [-.63, .63]) i.box([
				s,
				5,
				r
			], [
				1.55,
				12.6,
				.24
			], 4269618);
			for (let r of [
				1.73,
				5.9,
				9.3
			]) i.box([
				s,
				r,
				0
			], [
				1.85,
				.65,
				2.12
			], 3285810).box([
				s,
				r + .1,
				1.11
			], [
				1.35,
				.29,
				.07
			], t);
			for (let r of sidesLR2) for (let a of sidesLR2) i.tube([
				s + r * .81,
				10.17 + a * .67,
				1.21
			], .135, .21, 11108461, [
				Be,
				0,
				0
			], .116, 6);
		}
		i.box([
			0,
			10.5,
			0
		], [
			20,
			1.12,
			1.1
		], 7880760);
		for (let n of [
			9.74,
			11.2,
			12.45
		]) i.box([
			0,
			n,
			0
		], [
			21.7,
			n > 12 ? .09 : .3,
			1.67
		], e);
		for (let n = -6; n <= 6; n++) i.box([
			n * 1.64,
			11.86,
			.79
		], [
			.084,
			1.5,
			.093
		], e), n > -5 && n < 5 && i.box([
			n * 1.64,
			10.5,
			.63
		], [
			.807,
			1.28,
			.09
		], t, 0, [
			0,
			0,
			-.69
		]);
		for (let n of [-4.8, 5.5]) {
			i.box([
				n,
				9.52,
				0
			], [
				1.64,
				.88,
				1.6
			], e, .09);
			for (let s of sidesLR2) i.bar([
				n + s * .5,
				9.2,
				0
			], [
				n + s * .49,
				8.14,
				0
			], .044, e);
			i.box([
				n,
				8.14,
				0
			], [
				1.22,
				.55,
				1.08
			], 16755481, .15, [
				0,
				0,
				0
			], 1.62).box([
				n,
				8.11,
				.61
			], [
				1.07,
				.31,
				.17
			], 16774051, 0, [
				0,
				0,
				0
			], 2.2);
			for (let s of [7.8, 8.49]) i.box([
				n,
				s,
				0
			], [
				1.54,
				.21,
				1.28
			], e);
		}
		return i.done();
	}
	function Q_() {
		let i = new W(true);
		i.box([
			0,
			1.15,
			0
		], [
			.28,
			2.94,
			.29
		], 3152167).box([
			0,
			2.5,
			0
		], [
			.58,
			.82,
			.48
		], 3680820, .11).box([
			0,
			2.44,
			.24
		], [
			.355,
			.52,
			.087
		], 16751126, 0, [
			0,
			0,
			0
		], 1.94).box([
			0,
			2.45,
			.3
		], [
			.205,
			.31,
			.077
		], 16771970, 0, [
			0,
			0,
			0
		], 2).box([
			0,
			2.87,
			0
		], [
			.71,
			.143,
			.68
		], 5714729);
		for (let e of [.44, 1.19]) i.box([
			0,
			e,
			-4
		], [
			.124,
			.166,
			8.05
		], 3351607);
		return i.done();
	}
	function e6() {
		let i = new W(true);
		i.box([
			0,
			-1.92,
			0
		], [
			12.95,
			3.73,
			13.76
		], 794948, .064).box([
			0,
			-.58,
			0
		], [
			13.31,
			.97,
			13.64
		], 1456491, .081).box([
			0,
			-.139,
			6.94
		], [
			10,
			.132,
			.44
		], 1450808).box([
			0,
			-.029,
			6.87
		], [
			12.4,
			.034,
			.075
		], 8368083);
		for (let e of sidesLR2) {
			i.box([
				e * 6.28,
				-.62,
				0
			], [
				1.15,
				1.31,
				13.52
			], 9967652, .13).box([
				e * 6.41,
				.011,
				0
			], [
				.55,
				.18,
				13.45
			], 12790810, .21).box([
				e * 6.38,
				.103,
				0
			], [
				.45,
				.046,
				13.39
			], 16741958).box([
				e * 6.52,
				-1.61,
				0
			], [
				.19,
				.35,
				13.26
			], 15440654);
			for (let t of [-4.28, 3.48]) i.box([
				e * 6.013,
				.086,
				t
			], [
				1.12,
				.52,
				3.73
			], 1058897, .17).box([
				e * 6.008,
				.318,
				t - .14
			], [
				1.02,
				.58,
				3.38
			], 13114904, .18).box([
				e * 6.008,
				.623,
				t - .15
			], [
				.54,
				.06,
				2.256
			], 6623009, .08).box([
				e * 6.008,
				.66,
				t + .615
			], [
				.433,
				.044,
				.34
			], 16763722, 0, [
				0,
				0,
				0
			], 1.49).box([
				e * 5.53,
				.246,
				t - .25
			], [
				.2,
				.38,
				3.18
			], 16755231, .15).box([
				e * 6.021,
				.31,
				t + 1.52
			], [
				.62,
				.42,
				.26
			], 16755993, .18).box([
				e * 6.021,
				.31,
				t + 1.66
			], [
				.4,
				.246,
				.06
			], 16772500, 0, [
				0,
				0,
				0
			], 2).box([
				e * 6.35,
				-1.24,
				t
			], [
				.74,
				1.86,
				3.23
			], 1455204, .08);
		}
		return i.done();
	}
	function t6() {
		let i = new W(true);
		i.box([
			0,
			-4.17,
			0
		], [
			.38,
			12.74,
			.44
		], 1587024).box([
			0,
			1.31,
			0
		], [
			.627,
			1.51,
			.733
		], 1319734, .096).box([
			0,
			1.506,
			.39
		], [
			.398,
			.66,
			.138
		], 16757035, .094, [
			0,
			0,
			0
		], 1.47).box([
			0,
			1.494,
			.47
		], [
			.194,
			.36,
			.068
		], 16774861, 0, [
			0,
			0,
			0
		], 1.86).box([
			0,
			.303,
			0
		], [
			.579,
			.438,
			.58
		], 13313564).box([
			0,
			2.127,
			0
		], [
			.817,
			.167,
			.886
		], 1515831).box([
			0,
			-1.38,
			-9
		], [
			.159,
			.21,
			18.12
		], 1719131).box([
			0,
			-1.228,
			-9
		], [
			.161,
			.064,
			18.12
		], 16760113).box([
			0,
			-2.74,
			-9
		], [
			.105,
			.117,
			18.12
		], 2107705);
		for (let e = 0; e < 3; e++) i.box([
			0,
			-1.47,
			-2 - e * 6
		], [
			.51,
			.632,
			1.56
		], 2245216).box([
			0,
			-1.309,
			-2 - e * 6
		], [
			.534,
			.249,
			1.116
		], 4779519, 0, [
			0,
			0,
			0
		], 1.72);
		return i.done();
	}
	function i6() {
		let i = new W(true);
		for (let e = 0; e < 5; e++) {
			let t = .42 + e * 3.6 % 2.8, n = e * 5.66, s = -1.72 + e * 3.67 % 4.1;
			i.box([
				t,
				s,
				n
			], [
				.032,
				.031,
				1.81 + e * .53
			], e % 2 ? 8052991 : 16777215);
		}
		return i.done();
	}
	function n6() {
		let i = new W(true);
		i.box([
			0,
			.075,
			0
		], [
			5.17,
			.16,
			3.67
		], 2373446);
		for (let e = 0; e < 10; e++) i.box([
			e * .506 - 2.27,
			.18,
			0
		], [
			.415,
			.11,
			3.56
		], 5530996);
		for (let e of sidesLR2) i.box([
			0,
			.25,
			e * 1.65
		], [
			5.16,
			.12,
			.16
		], 16761641);
		return i.done();
	}
	function s6() {
		let i = new W(true);
		i.box([
			0,
			-.68,
			0
		], [
			4.76,
			.72,
			12.02
		], 5977904);
		for (let e = 0; e < 10; e++) {
			let t = e * 1.2 - 5.42;
			i.box([
				0,
				-.237,
				t
			], [
				4.72,
				.22,
				.59
			], e % 2 ? 8470829 : 6501415);
		}
		for (let e of sidesLR2) i.box([
			e * 1.87,
			-.079,
			0
		], [
			.166,
			.24,
			12.02
		], 8885929), i.box([
			e * 1.87,
			.042,
			0
		], [
			.225,
			.075,
			12.02
		], 13745563), i.box([
			e * 1.74,
			-1.7,
			0
		], [
			.56,
			2.11,
			1.68
		], 7356461), i.bar([
			e * 1.75,
			-.52,
			0
		], [
			0,
			-5.5,
			0
		], .18, 4468529);
		return i.done();
	}
	function r6() {
		let i = new W(true);
		for (let e of sidesLR2) {
			i.box([
				e * .65,
				1.74,
				0
			], [
				.37,
				14.62,
				.51
			], 5319976);
			i.box([
				e * .65,
				1.74,
				.24
			], [
				.153,
				14.66,
				.11
			], 14055225);
			for (let t = 0; t < 6; t++) i.bar([
				e * .67,
				8.88 - 2.4 * t,
				.15
			], [
				-e * .67,
				6.47 - 2.4 * t,
				.15
			], .113, 9063473, .125, 5);
		}
		i.box([
			0,
			8.94,
			0
		], [
			2.33,
			.56,
			1.6
		], 4533542);
		i.box([
			0,
			5.3,
			.39
		], [
			1.69,
			2.57,
			.39
		], 2301223);
		for (let e = 0; e < 3; e++) i.box([
			0,
			4.46 + .8 * e,
			.65
		], [
			1.32,
			.47,
			.19
		], e === 2 ? 16761671 : 16601120, .08, [
			0,
			0,
			0
		], e === 2 ? 2.04 : 1.12);
		return i.box([
			0,
			9.46,
			0
		], [
			1.44,
			.36,
			1.1
		], 16760133), i.done();
	}
	function a6(i, e, t = false) {
		let n = new W(t), { theme: s, accent: r } = e, a = e.sky < 4194304 && s !== "bay";
		if (s === "desert" || s === "ice" || s === "lava") {
			let l = s === "lava" ? 5321538 : s === "ice" ? 7711703 : 11489334;
			for (let h = 0; h < (t ? 3 : 5); h++) {
				let f = [
					-.46,
					.022,
					.438,
					-.24,
					.33
				][h], u = [
					.025,
					.016,
					-.281,
					-.511,
					.38
				][h], d = [
					.452,
					1.22,
					.721,
					.813,
					.32
				][h] * (.88 + .23 * Math.sin(i * 123 + h * 41)), m = h === 1 ? .55 : .314, g = .136 * Math.cos(h * 12 + i), x = s === "ice" ? ae : s === "lava" ? 3483452 : 16288834;
				if (s === "ice") n.bar([
					f,
					0,
					u
				], [
					f + g,
					d * .532,
					u
				], m * 1.265, l, m * .77, 6), n.bar([
					f + g,
					d * .531,
					u
				], [
					f + g + .124,
					d * .725,
					u
				], m * .799, h % 2 ? 11132411 : e.stone, m * .5, 6), n.bar([
					f + g + .124,
					d * .722,
					u
				], [
					f + g + .081,
					d,
					u
				], m * .56, x, m * .03, 6), (h === 0 || h === 2) && n.bar([
					f,
					.15,
					u
				], [
					f - .238,
					.61,
					u
				], .134, 7010047, .023, 5, 1.33);
				else {
					let p = s === "lava", y = s === "lava" ? .169 : .263;
					if (n.tube([
						f,
						d * .271,
						u
					], m * 1.31, d * .54, l, [
						0,
						i + h,
						0
					], m * .759, 7).tube([
						f,
						d * .553,
						u
					], m * .827, d * .149, p ? 3879486 : 13592112, [
						0,
						i + h,
						0
					], m * .81, 7).tube([
						f,
						d * .731,
						u
					], m * .776, d * .249, e.stone, [
						0,
						i + h,
						0
					], m * (p ? .48 : .626), 7).tube([
						f,
						d * .853,
						u
					], m * .54, .048, p ? 16603920 : 15898955, [
						0,
						i + h,
						0
					], m * .518, 7, p ? 3.21 : 1.18).tube([
						f,
						d * .927,
						u
					], m * .537, d * .146, x, [
						0,
						i + h,
						0
					], y, 7), t) continue;
					if (p) {
						n.tube([
							f,
							d,
							u
						], y * .82, .041, 16738337, [
							0,
							0,
							0
						], y, 7, 2.91);
						let v = Math.cos(i + h);
						n.bar([
							f + m * .47,
							d * .862,
							u
						], [
							f + m * .765,
							d * .64,
							u + v * .119
						], .024, 16744998, .018, 5, 2.25);
					} else if (h % 2 === 1) for (let v = 0; v < 3; v++) {
						let b = f + m * Math.sin(v * 2.55), _ = u + m * Math.cos(v * 2.55);
						n.tube([
							b,
							d * .539,
							_
						], .063, d * .73, 13988665, [
							0,
							h,
							0
						], .082, 5);
					}
				}
			}
			return n.done();
		}
		if (s === "forest") {
			n.tube([
				0,
				.264,
				0
			], .237, .712, 3629937, [
				0,
				i,
				0
			], .53, 7).tube([
				0,
				.62,
				0
			], .543, .119, 4110176, [
				0,
				i,
				0
			], .527, 8);
			for (let l = 0; l < (t ? 5 : 9); l++) {
				let h = .324 * Math.cos(l * 2.51), f = .326 * Math.sin(l * 2.51);
				n.tube([
					h,
					.712,
					f
				], .029, .249, 6375997, [
					0,
					0,
					0
				], .029, t ? 5 : 10);
				n.ball([
					h,
					.819 + .036 * (l % 3),
					f
				], [
					.139,
					.137,
					.149
				], [
					7065138,
					2464858,
					4829255
				][l % 3], [
					0,
					l,
					0
				], 1, 7);
			}
			return n.done();
		}
		let o = s === "city" ? 2437978 : s === "orbit" ? 4342116 : e.stone, c = s === "city" ? 8755933 : 13293277;
		if (i === 0) {
			n.box([
				0,
				.479,
				0
			], [
				.976,
				.95,
				.823
			], o, .027);
			n.box([
				.14,
				.974,
				.034
			], [
				.424,
				.103,
				.623
			], c);
			n.tube([
				.143,
				1.124,
				0
			], .008, .269, se);
			for (let l = 0; l < 12; l++) {
				let h = .924 - l * .069;
				n.box([
					0,
					h,
					0
				], [
					.995,
					.039,
					.847
				], a && l % 6 === 0 ? r : 3166836);
				l % 3 === 0 && n.box([
					0,
					h - .023,
					0
				], [
					1.022,
					.01,
					.89
				], c);
			}
			n.box([
				-.322,
				.52,
				0
			], [
				.089,
				.942,
				.876
			], c, .061);
			n.box([
				.29,
				.543,
				0
			], [
				.037,
				.774,
				.881
			], r, 0, [
				0,
				0,
				0
			], 1.9);
		} else if (i === 1) {
			n.tube([
				0,
				.49,
				0
			], .49, .98, o, [
				0,
				.31,
				0
			], .382, 8);
			for (let l = 0; l < 7; l++) n.tube([
				0,
				.079 + l * .142,
				0
			], .519 - l * .0147, .05, l === 6 ? r : c, [
				0,
				.31,
				0
			], .506 - l * .0147, 8);
			n.tube([
				0,
				1.023,
				0
			], .32, .163, se, [
				0,
				.31,
				0
			], .305, 8);
			n.tube([
				0,
				1.205,
				0
			], .015, .314, r);
		} else if (i === 2) {
			n.box([
				0,
				.469,
				0
			], [
				.586,
				.938,
				.835
			], o, .057).box([
				.286,
				.359,
				-.08
			], [
				.416,
				.72,
				.632
			], c);
			for (let l of sidesLR2) n.box([
				-.144,
				.441,
				.406 * l
			], [
				.236,
				.905,
				.063
			], se).box([
				-.11,
				.43,
				.439 * l
			], [
				.034,
				.762,
				.027
			], r, 0, [
				0,
				0,
				0
			], 2.11);
			n.box([
				0,
				.832,
				0
			], [
				.622,
				.055,
				.891
			], r);
			for (let l = 0; l < 6; l++) n.box([
				.33,
				.63 - .095 * l,
				-.117
			], [
				.37,
				.037,
				.606
			], 3166580);
		} else {
			for (let l of sidesLR2) {
				n.box([
					.277 * l,
					.479,
					0
				], [
					.367,
					.96,
					.748
				], o, .036).box([
					.277 * l,
					.96,
					0
				], [
					.395,
					.084,
					.78
				], c).box([
					.326 * l,
					.581,
					0
				], [
					.088,
					.773,
					.762
				], 3427444);
				for (let h = 0; h < 5; h++) n.box([
					.277 * l,
					.19 + .165 * h,
					0
				], [
					.391,
					.028,
					.76
				], h === 4 ? r : c);
			}
			n.box([
				0,
				.66,
				0
			], [
				1.061,
				.094,
				.683
			], c);
			n.box([
				0,
				.243,
				.011
			], [
				.662,
				.48,
				.614
			], se);
		}
		return n.done();
	}
	function o6(i) {
		let e = new W().tube([
			0,
			-.325,
			0
		], 2.21, .878, se, [
			0,
			0,
			0
		], 2.137, 8).tube([
			0,
			.063,
			0
		], 2.27, .181, ee, [
			0,
			0,
			0
		], 2.26, 8);
		if (i.theme === "corona") {
			e.tube([
				0,
				2.15,
				0
			], 1.08, 4.4, se, [
				0,
				0,
				0
			], .48, 6);
			for (let t of sidesLR2) e.bar([
				t * .48,
				2,
				0
			], [
				t * 3.1,
				7,
				0
			], .48, ee), e.bar([
				t * 3.1,
				7,
				0
			], [
				t * 3.75,
				12.1,
				0
			], .2, i.accent), e.box([
				t * 3.55,
				8,
				0
			], [
				.22,
				3.5,
				1.05
			], 16475216, .04);
			e.hoop([
				0,
				7.5,
				0
			], 2.6, .31, se, [
				0,
				0,
				0
			], 1, 20).hoop([
				0,
				7.5,
				0
			], 2.18, .16, i.accent, [
				0,
				0,
				0
			], 2.4, 20).ball([
				0,
				7.5,
				0
			], [
				1.32,
				1.32,
				1.32
			], 16738609);
		} else if (i.theme === "bay" || i.theme === "desert") {
			let t = i.accent;
			for (let n of sidesLR2) e.bar([
				n * 1.77,
				0,
				0
			], [
				n * .371,
				7,
				0
			], .271, t, .172), e.bar([
				n * 1.71,
				0,
				0
			], [
				n * 1.51,
				0,
				2.1
			], .19, ee), e.bar([
				n * 1.51,
				0,
				2.1
			], [
				n * .392,
				7,
				0
			], .236, t);
			e.box([
				0,
				5.89,
				.44
			], [
				2.2,
				1.063,
				1.746
			], t, .07).box([
				0,
				6.13,
				1.29
			], [
				1.69,
				.342,
				.144
			], 3434398).box([
				0,
				7,
				0
			], [
				.751,
				2.196,
				.833
			], se, .09).box([
				1.336,
				8.1,
				0
			], [
				10.856,
				.454,
				.854
			], t, .03).box([
				-3.039,
				7.684,
				0
			], [
				1.86,
				1.268,
				1.243
			], ee, .055).bar([
				0,
				8.05,
				0
			], [
				.561,
				10.8,
				0
			], .149, t, .082).bar([
				.56,
				10.76,
				0
			], [
				6.68,
				8.266,
				0
			], .036, se).bar([
				.56,
				10.76,
				0
			], [
				-3.746,
				8.266,
				0
			], .041, ee).bar([
				4.161,
				8,
				0
			], [
				4.161,
				4.068,
				0
			], .046, se).box([
				4.16,
				3.61,
				0
			], [
				2.06,
				.94,
				1.144
			], 14373912, .057);
			for (let n = 0; n < 6; n++) e.box([
				3.4 + n * .29,
				3.61,
				.598
			], [
				.116,
				.945,
				.094
			], 16741409);
		} else if (i.theme === "forest") {
			for (let t of sidesLR2) e.bar([
				t * 1.2,
				0,
				0
			], [
				0,
				9,
				.13
			], .548, 3625283);
			e.ball([
				0,
				9,
				0
			], [
				2.36,
				1.839,
				2
			], 6337848);
			for (let t = 0; t < 6; t++) e.ball([
				Math.sin(t * 1.86) * 2.245,
				7.63 + t * .47,
				Math.cos(t * 1.86) * 1.744
			], [
				1.64,
				1.66,
				1.93
			], t % 2 ? 5220392 : 10213420);
		} else if (i.theme === "ice") {
			e.tube([
				0,
				4,
				0
			], .475, 8, ae, [
				0,
				0,
				0
			], .224).tube([
				0,
				8,
				0
			], .454, 1.093, i.accent, [
				Be,
				0,
				0
			]);
			for (let t = 0; t < 3; t++) {
				let n = t * 2.0943;
				e.bar([
					0,
					8,
					.434
				], [
					Math.cos(n) * 3.776,
					8 + Math.sin(n) * 3.776,
					.434
				], .215, ae, .099);
			}
		} else e.hoop([
			0,
			6,
			0
		], 4.688, .311, ee, [
			0,
			0,
			0
		], 1, 26).hoop([
			0,
			6,
			0
		], 4.325, .176, i.accent, [
			0,
			0,
			0
		], 2.5, 27).tube([
			0,
			1.59,
			0
		], 1.54, 3.15, se, [
			0,
			0,
			0
		], .76, 9).box([
			0,
			6,
			0
		], [
			3.22,
			3.22,
			.894
		], se, .162, [
			0,
			0,
			.7854
		]).box([
			0,
			6,
			.48
		], [
			2.431,
			2.431,
			.107
		], i.accent, .142, [
			0,
			0,
			.7854
		], 1.908).box([
			0,
			6,
			.596
		], [
			1.421,
			1.421,
			.164
		], se, .168, [
			0,
			0,
			.7854
		]).box([
			0,
			6,
			-.48
		], [
			2.431,
			2.431,
			.107
		], i.accent, .142, [
			0,
			0,
			.7854
		], 1.908).box([
			0,
			6,
			-.596
		], [
			1.421,
			1.421,
			.164
		], se, .168, [
			0,
			0,
			.7854
		]);
		return e.done();
	}
	function l6(i) {
		let e = new W();
		if (e.box([
			0,
			-.046,
			0
		], [
			1.68,
			.87,
			1.714
		], 2701640, .044).box([
			0,
			.375,
			0
		], [
			1.629,
			.194,
			1.632
		], 7965585, .034), i.theme === "bay" || i.theme === "city") for (let t of sidesLR2) e.box([
			.794 * t,
			.324,
			.18
		], [
			.077,
			.214,
			.567
		], i.accent), e.box([
			.664 * t,
			.558,
			.18
		], [
			.094,
			.221,
			.621
		], 4478034), e.box([
			.664 * t,
			.828,
			.18
		], [
			.09,
			.466,
			.52
		], t > 0 ? 1339231 : 2002049, .24), e.box([
			.33 * t,
			.684,
			-.658
		], [
			.417,
			.48,
			.126
		], t > 0 ? 13195816 : 4295086, .093);
		return e.done();
	}
	function c6(i) {
		let e = new W();
		e.box([
			0,
			0,
			0
		], [
			1.72,
			1.131,
			4.224
		], ee, .16).box([
			0,
			.22,
			-1.541
		], [
			1.296,
			1.002,
			2.192
		], 2504780, .187).box([
			0,
			-.042,
			-2.191
		], [
			1.472,
			.781,
			1.316
		], Oe, .079).box([
			0,
			.434,
			-2.044
		], [
			1.081,
			.453,
			.87
		], 5498623, .13).box([
			0,
			-.519,
			-.093
		], [
			1.34,
			.509,
			2.638
		], se, .157).box([
			0,
			.628,
			.281
		], [
			1.312,
			.21,
			2.116
		], i, .133);
		for (let t of sidesLR2) e.fin([
			[
				.5 * t,
				.15,
				-1.22
			],
			[
				3.91 * t,
				.11,
				.58
			],
			[
				4.18 * t,
				.225,
				1.354
			],
			[
				.7 * t,
				.1,
				1.276
			]
		], Oe, [
			0,
			.24,
			0
		]).box([
			t * 3.393,
			.25,
			.474
		], [
			.812,
			.817,
			2.113
		], se, .136).tube([
			t * 3.383,
			.26,
			1.53
		], .321, .242, 5830399, [
			Be,
			0,
			0
		], .281, 8, 3).box([
			t * 3.393,
			.31,
			-.412
		], [
			.891,
			.862,
			.244
		], i, .121).box([
			t * .869,
			.114,
			-.343
		], [
			.086,
			.296,
			2.481
		], i, .11).box([
			t * .932,
			.122,
			-1.156
		], [
			.068,
			.166,
			.81
		], 9699327, .12, [
			0,
			0,
			0
		], 2.2).bar([
			t * 1.032,
			.379,
			-.267
		], [
			t * 2.995,
			.575,
			.549
		], .108, ee).tube([
			t * 3.381,
			.081,
			.488
		], .773, .872, ee, [
			0,
			0,
			0
		], .673, 9).tube([
			t * 3.381,
			-.421,
			.488
		], .623, .165, 4718591, [
			0,
			0,
			0
		], .552, 9, 2.81).bar([
			t * .396,
			.136,
			1.83
		], [
			t * .94,
			1.59,
			2.53
		], .264, i, .147).tube([
			t * .465,
			0,
			1.911
		], .426, .542, ue, [
			Be,
			0,
			0
		]).tube([
			t * .465,
			0,
			2.191
		], .356, .151, 6810111, [
			Be,
			0,
			0
		], .32, 8, 2.6);
		return e.done();
	}
	var h6 = `
varying vec3 ray;
void main(){
  ray=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
  gl_Position.z=gl_Position.w;
}
`, f6 = `
varying vec3 ray;
uniform vec3 skyColor;
uniform vec3 fogColor;
uniform vec3 sunColor;
uniform float tick;
uniform float night;
uniform float orbit;
float rnd(vec2 uv){
 vec3 p=fract(vec3(uv.xyx)*.137);
 p+=dot(p,p.yzx+39.26);return fract((p.x+p.y)*p.z);
}
float noise(vec2 v){
 vec2 a=floor(v),b=fract(v);b=b*b*(3.-2.*b);
 return mix(mix(rnd(a),rnd(a+vec2(1.,0.)),b.x),mix(rnd(a+vec2(0.,1.)),rnd(a+vec2(1.,1.)),b.x),b.y);
}
void main(){
 vec3 d=normalize(ray);
 float y=d.y;
 float s=distance(d,normalize(vec3(-.176,.044,-1.)));
 vec3 col=mix(fogColor,skyColor,smoothstep(-.028,.142,y));
 col+=sunColor*(exp(-s*8.)*.86+(1.-smoothstep(.045,.047,s))*1.6)*(1.-.66*night);
 vec2 uv=d.xz/max(.09,y+.22)*1.89+vec2(tick*.014,0.);
 float val=noise(uv)+.42*noise(uv*2.4)+.24*noise(uv*5.6);
 col=mix(col,vec3(1.,.978,.96),smoothstep(.855,1.16,val)*.83*smoothstep(-.16,.081,y)*(1.-night*.86));
 col+=sunColor*.27*exp(-abs(d.y-.06)*62.)*exp(-s*3.4)*(1.-night);
 col+=vec3(.7,.8,1.)*smoothstep(.996,1.,rnd(floor(d.xy*560.)))*night;
 if(orbit>.5){
    vec2 uvplanet=(d.xy-vec2(.348,.033))*5.063;
    float r=length(uvplanet);
    float surf=sqrt(max(.0,1.-r*r));
    float ball=dot(vec3(uvplanet,surf),normalize(vec3(-.8,.62,.14)));
    float a=sin(uvplanet.y*39.+uvplanet.x*9.+noise(uvplanet*6.)*3.)*.06;
    vec3 moon=mix(vec3(.077,.037,.26),vec3(.951,.544,.177),smoothstep(-.178,.88,ball))+a+.122*(1.-surf);
    col=mix(col,moon,1.-smoothstep(.989,1.,r));
    col+=vec3(.49,.24,.9)*.76*exp(-abs(1.-r)*19.);
 }
 float brightness=dot(col,vec3(.2126,.7152,.0722));
 col=mix(brightness*vec3(1.06,.83,.73),col,.85)*.95;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}
`;
	function u6() {
		let i = {
			skyColor: { value: new De() },
			fogColor: { value: new De() },
			sunColor: { value: new De() },
			tick: { value: 0 },
			night: { value: 0 },
			orbit: { value: 0 }
		}, e = new wt({
			side: Ti,
			depthWrite: false,
			fog: false,
			uniforms: i,
			vertexShader: h6,
			fragmentShader: f6
		}), t = new Mt(new Zn(210, 28, 16), e);
		return t.renderOrder = 10, t.frustumCulled = false, t;
	}
	var d6 = `
 varying vec3 pt;
 void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
`, p6 = `
 varying vec3 pt;
 uniform float tick;
 uniform vec3 tint;
 uniform vec3 fog;
 uniform float heat;
 void main(){
   vec2 p=pt.xz*.48;
   float wave=0.;
   for(int i=0;i<3;i++){
     p=mat2(.796,.606,-.606,.796)*p;
     p+=.52*vec2(cos(p.y*1.54+tick*.8),sin(p.x*1.44-tick*.66));
     wave+=sin(p.x*3.+p.y*4.+tick)*.25;
     p*=1.46;
   }
   float beams=pow(max(0.,wave+.365),6.)*.57;
   vec3 c=tint*(.69+wave*.056)+beams*mix(vec3(.214,.388,.473),vec3(1.,.28,.017),heat)*.05;
   c=mix(c,fog,smoothstep(26.,156.,length(pt))*.791);
   c=mix(dot(c,vec3(.2126,.7152,.0722))*vec3(1.14,.57,.23),c,.72)*.65;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`, Ax = vo.map((i, e) => {
		let t = Number([
			"city",
			"orbit",
			"lava",
			"corona"
		].includes(i.theme) || e === 7 || e === 8);
		return {
			night: t,
			trim: new De(i.accent),
			sun: new De(i.sun),
			sky: new De(i.sky),
			sea: new De(i.sea),
			haze: new De(i.haze).lerp(new De(i.sky), e === 1 ? .028 : t ? .26 : .374),
			urban: Number([
				"city",
				"bay",
				"orbit"
			].includes(i.theme)),
			orbit: +(i.theme === "orbit" || i.theme === "corona"),
			heat: +(i.theme === "lava")
		};
	}), m6 = new De(11987711), x6 = new De(11132927), g6 = new De(9363455), b6 = new De(16775665), Qf = class {
		constructor(e, t = false) {
			this.scene = e;
			this.sky = u6();
			this.mural = Gm();
			this.current = -1;
			this.projection = new At();
			this.view = new pr();
			this.sun = new so(16773065, 2.48);
			this.light = new Tl(12905215, 10660302, 1.83);
			this.fill = new so(11525887, 1.09);
			this.ocean = new Mt(new Ct(390, 390), new wt({
				vertexShader: d6,
				fragmentShader: p6,
				uniforms: {
					tick: { value: 0 },
					tint: { value: new De() },
					fog: { value: new De() },
					heat: { value: 0 }
				}
			}));
			this.buildings = [];
			this.fog = new pl(13033456, 20, 113);
			this.prev = new De();
			let n = t && devicePixelRatio < 1.75;
			this.road = j_(n);
			t && (this.road.anisotropy = n ? 1 : 2);
			this.ground = new Mt(new Ct(13.84, 146), Wm(this.road, this.sun));
			e.fog = this.fog;
			this.batches = new wr(e, true);
			this.ground.renderOrder = 3;
			this.ocean.renderOrder = 6;
			this.ground.rotation.x = -Be;
			this.ground.position.set(0, 0, -54);
			this.ground.receiveShadow = true;
			this.ocean.rotation.x = -Be;
			this.ocean.position.y = -6.1;
			this.sun.castShadow = true;
			this.sun.position.set(-21, 34, -12);
			this.sun.target.position.set(0, 0, -7);
			this.sun.shadow.mapSize.set(1024, 1024);
			Object.assign(this.sun.shadow.camera, {
				left: -18,
				right: 18,
				top: 18,
				bottom: -18,
				near: 4,
				far: 84
			});
			this.sun.shadow.camera.updateProjectionMatrix();
			this.sun.shadow.bias = -18e-5;
			this.sun.shadow.normalBias = .022;
			this.sun.shadow.radius = 2.1;
			this.fill.position.set(10, 14, 29);
			e.add(this.ground, this.ocean, this.sky, this.mural, this.sun, this.light, this.fill, this.sun.target);
		}
		prepare(e, t) {
			if (e === this.current || this.prepared?.zone === e && this.prepared.compact === t) return;
			this.prepared?.b.dispose();
			let n = new wr(this.scene, true);
			this.prepared = {
				zone: e,
				compact: t,
				b: n,
				buildings: this.construct(n, e, t)
			};
		}
		setup(e, t = false) {
			this.current = e;
			this.batches.dispose();
			let n = this.prepared;
			this.prepared = undefined;
			n && n.zone === e && n.compact === t ? (this.batches = n.b, this.buildings = n.buildings) : (n?.b.dispose(), this.buildings = this.construct(this.batches, e, t));
		}
		construct(e, t, n) {
			let s = vo[t], r = [];
			t === 1 && (e.define("track", s6(), 28, true, false, false), e.define("railRoof", e6(), 8, true, false, false), e.define("skyPlate", new Ct(12.84, 13.745).rotateX(-Be), 8, Mf(), false, false), e.define("ramp", n6(), 1, true, false, false), e.define("signal", t6(), 16, true, false, false), e.define("wind", i6(), 10, new zt({
				vertexColors: true,
				transparent: true,
				opacity: .46,
				depthWrite: false
			}), false, false), e.define("truss", r6(), 14, true, false, false), e.define("span", $_(), 3, true, false, false), e.define("pole", Q_(), 14, true, false, false));
			e.define("terminal", Z_(s), 1, Nn(), false, false);
			e.define("barrier", Y_(s.accent), 64, true, false, true);
			e.define("railFar", new W().box([
				0,
				.324,
				0
			], [
				.676,
				.646,
				4
			], ae).box([
				0,
				.34,
				0
			], [
				.71,
				.23,
				3.65
			], s.accent).box([
				0,
				.662,
				0
			], [
				.61,
				.103,
				4
			], se).done(), 64, true, false, false);
			e.define("lamp", K_(s.accent), 16, true, false);
			e.define("feature", o6(s), 12, true, false, false);
			e.define("towerBridge", J_(s.accent), 8, true, false);
			e.define("quay", l6(s), 96, true, false, false);
			e.define("ship", c6(s.accent), 4, true, false, false);
			for (let o = 0; o < 4; o++) e.define("tower" + o, a6(o, s, n), 86, true, false, false);
			let a = seededRng(69013 + t);
			for (let o of sidesLR2) for (let c = 0; c < 38; c++) {
				let l = c % 3, h = [
					"ice",
					"desert",
					"forest",
					"lava"
				].includes(s.theme), f = 4 + a() * 5 + l * 1.46;
				r.push({
					x: o * (16 + a() * 10 + l * 15),
					y: -7.1,
					z: a() * 139,
					w: f * (h ? 1.51 : 1),
					h: 5.8 + a() * (l === 0 ? 9 : 17) + l * 3.9,
					k: c % 4,
					r: a() * (h ? 2 : .233)
				});
			}
			return r;
		}
		update(e, t, n, s, r = false, a = e, o = 1, c, l = 0, h = false, f = 0, u = h ? 1 : 0, d = 0, m = 0, g = 0, x = 30) {
			e !== a && o <= 0 && (e = a, o = 1);
			let p = e === 1 && f >= 6 && f <= 8, y = e !== a && o < 1;
			this.behind && (!y || this.behind.zone !== a || this.current !== e) && (this.behind.b.dispose(), this.behind = undefined);
			y && !this.behind ? (this.current !== a && this.setup(a, r), o > 0 && (this.behind = {
				b: this.batches,
				buildings: this.buildings,
				zone: a
			}, this.batches = new wr(this.scene, true), this.setup(e, r))) : e !== this.current && this.setup(e, r);
			let v = Ax[a], b = Ax[e], _ = o * o * (3 - 2 * o), S = lerp(v.night, b.night, _);
			this.sun.color.copy(v.sun).lerp(b.sun, _);
			this.sun.intensity = lerp(2.75, 2.06, S);
			this.fill.intensity = lerp(1.17, 1.65, S);
			this.light.intensity = lerp(1.86, 1.41, S);
			this.prev.copy(v.haze).lerp(b.haze, _);
			ht.skyTint.value.copy(v.sky).lerp(b.sky, _).lerp(m6, .28);
			ht.upright.value = f >= 6 && f <= 8 ? 0 : 1;
			ht.sunTint.value.copy(this.sun.color);
			ht.airTint.value.copy(this.prev);
			ht.night.value = S;
			ht.urban.value = lerp(v.urban, b.urban, _);
			this.fog.color.copy(this.prev);
			let w = this.mural.material.uniforms, A = e === 4 && g % 20 === 15 ? 11 : e, T = a === 4 && (g - 1) % 20 === 15 ? 11 : a, M = Qn[A >> 2], k = Qn[T >> 2], I = !p && M.ready;
			if (this.mural.visible = I || p && !!aa.value, this.sky.visible = this.ocean.visible = !this.mural.visible, w.tick.value = n, w.aspect.value = innerWidth / innerHeight, w.drift.value = (c?.position.x || 0) * .003, w.roll.value = 0, w.expanse.value = c && innerWidth >= 960 && innerWidth > innerHeight * 1.04 ? Math.min(1, Math.max(0, (c.position.y - 9.2) / 4.3)) : 0, w.haze.value.copy(this.prev), ht.decals.value.copy(v.trim).lerp(b.trim, _), ht.metal.value = p ? 0 : lerp(v.night, b.night, _), I) {
				Bl.value = -1;
				w.land.value = M.map;
				w.lastLand.value = k.ready ? k.map : M.map;
				w.tile.value.set((A & 1) * .5, (A >> 1 & 1) * .5);
				w.lastTile.value.set((T & 1) * .5, (T >> 1 & 1) * .5);
				w.oldRail.value = +(g === 9 && !!aa.value);
				let H = Math.min(1, o * 2.6);
				w.blend.value = g === 9 && w.oldRail.value ? Math.min(1, x / 4.2) : k.ready && a !== e ? H * H * (3 - 2 * H) : 1;
			}
			if (p) {
				let H = f === 8 ? 2 : f === 7 ? 1 : 0;
				Bl.value = H;
				w.board.value = H === 2 ? Math.min(1, x / 3.74) : m;
				w.drift.value = (c?.position.x || 0) * .003;
				w.roll.value = c?.rotation.z || 0;
				ht.airTint.value.setHex(H === 2 ? 4272003 : 16761223);
				ht.skyTint.value.setHex(H === 2 ? 8684543 : 11185893);
				ht.sunTint.value.setHex(H === 2 ? 15391743 : 16769213);
				H === 1 && (ht.airTint.value.lerp(x6, m), ht.skyTint.value.lerp(g6, m), ht.sunTint.value.lerp(b6, m));
				ht.night.value = H === 2 ? 1 : 0;
				w.haze.value.copy(ht.airTint.value);
			}
			let B = this.sky.material.uniforms;
			B.skyColor.value.copy(v.sky).lerp(b.sky, _);
			B.fogColor.value.copy(this.prev);
			B.sunColor.value.copy(this.sun.color);
			B.night.value = S;
			B.orbit.value = lerp(v.orbit, b.orbit, _);
			let D = this.ocean.material.uniforms;
			D.tint.value.copy(v.sea).lerp(b.sea, _);
			D.fog.value.copy(this.prev);
			D.heat.value = lerp(v.heat, b.heat, _);
			let L = this.batches, F = this.behind, q = o * 134 - 112, U = c ? this.view.setFromProjectionMatrix(this.projection.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)) : undefined;
			L.start(U);
			F?.b.start(U);
			let J = l * Lo, ie = t + d * 8.4, fe = h ? Mx(m) : 0, ce = J + fe * 125, Ne = -26 * fe, ut = l < 1 || h && fe < 1;
			if (this.ground.visible = ut, this.ground.position.x = -ce, this.ground.position.y = Ne, ht.phase.value = n, ht.roadZ.value = ie, this.sky.material.uniforms.tick.value = n, this.ocean.material.uniforms.tick.value = n + t * .16, this.fog.near = lerp(24, 20, s), this.fog.far = lerp(109, 98, s), p) {
				if (u > 0 || l > 0) {
					let H = 9.36 + (Lo - 9.36) * u - J, Z = -5.67 * (1 - u), he = .39 + .61 * u, Me = (t * vx + d * 4.4) % 14;
					for (let Se = -1; Se <= 5; Se++) {
						let $e = Me - Se * 14;
						u < 1 && $e < -37 * u - 4.8 || (L.at("railRoof", H, Z, $e, he, 1, 1), L.at("skyPlate", H, Z + .002, $e, he, 1, 1));
					}
					if (h && l < 1 && L.at("ramp", 6.71 - J, .02 - 1.75 * l ** 8, .14), l > .04) {
						let Se = t * yx + d * 26;
						for (let $e of sidesLR2) {
							let C = (Se + ($e < 0 ? 7 : 0)) % 18;
							for (let _e = -1; _e < 7; _e++) L.at("signal", $e * 8.8 + H, -6.5 * (1 - l), C - 18 * _e);
							for (let _e = 0; _e < 4; _e++) L.at("wind", H + $e * 6.81, -3.49 * (1 - l), (Se * 1.31 + ($e < 0 ? 9 : 0)) % 28 - _e * 28 - 15, 1, 1, 1, $e > 0 ? 0 : Math.PI);
						}
					}
				}
				if (ut) {
					if (u < 1) for (let Z = -1; Z <= 9; Z++) L.at("track", 8.79 + 4.83 * u, -4.18 * u, t % 12 - Z * 12);
					for (let Z = 0; Z < 13; Z++) L.at("pole", -6.98 - ce, .1 + Ne, ie % 8 + 2 - Z * 8);
					let H = 36 - (ie + 5) % 73;
					for (let Z = 0; Z < 2; Z++) {
						let he = H + 73 * Z;
						u < .5 && he > 7 && he < 98 && L.at("span", -J, Math.max(0, 25 - he) * 1.19 + l * 16 + u * 16, -he, 1, 1, 1);
					}
					for (let Z = 0; Z < 4; Z++) L.at("truss", -14.89 - ce, -7.43 + Ne, (ie + 3) % 32 - 32 * Z);
				}
			}
			let Ae = I ? w.expanse.value : 0;
			for (let H of sidesLR2) {
				for (let Z = -3; Z < (r ? 22 : 27); Z++) {
					if (p && (H > 0 || !ut)) continue;
					let he = ie % 4 - 4 * Z;
					(F && he > q ? F.b : L).at(Z > (r ? 4 : 10) ? "railFar" : "barrier", H * 6.835 - ce, Ne, he);
				}
				if (!p) {
					for (let Z = 0; Z < (r ? 4 : 6); Z++) {
						let he = (t + 9) % 21 + 2 - Z * 21;
						(F && he > q ? F.b : L).at("lamp", H * 7.349, 0, he, 1, 1, 1, H > 0 ? Math.PI : 0);
					}
					for (let Z = 0; Z < (r ? 2 : 3); Z++) {
						let he = (t * .91 + 27 + H * 10) % 49 - 49 * Z - 16, Me = F && he > q ? F.b : L;
						(!I || he > -46) && Me.at("feature", H * (14.34 + Ae * 1.2), -5.4 - Ae * Math.max(0, -he - 4) * .82, he, 1.18, I ? 1.08 : 1.49, 1.23, H < 0 ? -.282 : Math.PI + .262);
						let Se = (t + 31) % 59 - 59 * Z, $e = F && Se > q ? F.b : L;
						(!I || Se > -33) && $e.at("towerBridge", H * 7.958, 0, Se, 1, 1, 1, H > 0 ? Math.PI : 0);
					}
				}
			}
			let j = Math.max(.22, innerWidth / innerHeight * .51);
			for (let H = 0; H < (F ? 2 : 1); H++) {
				let Z = H ? F.buildings : this.buildings, he = H ? F.b : L, Me = H ? F.zone : this.current;
				if (!p) for (let Se of Z) {
					let $e = (t * .68 + Se.z) % 139 - 113;
					if ($e > 11 || $e < -103 || Math.abs(Se.x) - Se.w * 1.48 > 9 + j * (25 - $e) || I && (Math.abs(Se.x) > 29 || $e < -33) || r && (Math.abs(Se.x) > 45 || $e < -86 && Se.k % 2 === 1)) continue;
					let C = F ? Math.min(1, Math.max(0, (H ? $e - q : q - $e) / 9)) : 1;
					if (C === 0) continue;
					let _e = Ae * Math.max(0, -$e - 3) * .86;
					he.at("tower" + Se.k, Se.x, Se.y - _e, $e, Se.w, Se.h * C * (I ? .56 : 1), Se.w, Se.r);
					Me !== 4 && Me !== 1 && (!r || $e > -44) && he.at("quay", Se.x, -6.07 - _e, $e, Se.w, C, Se.w, Se.r);
				}
			}
			I && L.at("terminal", 0, -.91, -100 + .69 * Math.sin(t * .028), .86, .91, .86);
			for (let H = 0; H < (p ? 0 : 3); H++) {
				let Z = ((n * (3.8 + H * .222) + H * 41 + 16) % 124 - 62) * (H === 1 ? -1 : 1);
				L.at("ship", Z, 6 + H * 2.15 + Math.sin(n * 1.4 + H) * .74, -(41 + H * 17), .78, .78, .78, H === 1 ? 1.15 : -1.21, .034, .199);
			}
			L.end();
			F?.b.end();
		}
	};
	var { cos: cosFn8, sin: sinFn11, PI: PI3 } = Math, twoPI = PI3 * 2, v6 = 1055277, kx = 594983, y6 = 12863256, colorD = 16769916, eu = 16120314, _6 = 2451666, rotateXZ = (i, e, t, n = 0) => [
		e * cosFn8(i) - n * sinFn11(i),
		t,
		e * sinFn11(i) + n * cosFn8(i)
	];
	function boxPart2(i, e, t, n, s, r, a, o, c = .1, l = 1) {
		i.box(rotateXZ(e, t, n), [
			r,
			a,
			s
		], o, c, [
			-e,
			0,
			0
		], l);
	}
	function boxPart(i, e, t, n, s, r = 1) {
		i.fin(t.map(([a, o]) => rotateXZ(e, a, o, -n * .5)), s, [
			-sinFn11(e) * n,
			0,
			cosFn8(e) * n
		], r);
	}
	function M6(i, e, t, n, s) {
		for (let r = 0; r < e; r++) {
			let a = twoPI * (r + .5) / e;
			boxPart(i, a, [
				[t, n + .17],
				[t + .26, n - .09],
				[t + .255, n - .48],
				[t, n - .365]
			], .108, se);
			boxPart(i, a, [
				[t + .035, n + .09],
				[t + .222, n - .11],
				[t + .22, n - .4],
				[t + .03, n - .313]
			], .126, s);
			boxPart(i, a, [
				[t + .051, n - .21],
				[t + .207, n - .27],
				[t + .21, n - .322],
				[t + .051, n - .266]
			], .134, ae, 1.05);
		}
	}
	function tubePart(i, e, t, n) {
		i.tube([
			0,
			t,
			0
		], e, .155, ue, [
			0,
			0,
			0
		], e * 1.12, 12);
		i.tube([
			0,
			t - .067,
			0
		], e * 1.01, .08, Oe, [
			0,
			0,
			0
		], e * 1.02, 12);
		i.tube([
			0,
			t - .11,
			0
		], e * .78, .056, kx);
		i.tube([
			0,
			t - .148,
			0
		], e * .62, .035, n, [
			0,
			0,
			0
		], e * .57, 12, 1.72);
		i.tube([
			0,
			t - .17,
			0
		], e * .33, .015, 16774590, [
			0,
			0,
			0
		], e * .3, 10, 1.46);
	}
	function w6() {
		let i = new W(true);
		i.tube([
			0,
			-.045,
			0
		], .602, 1.34, v6, [
			0,
			0,
			0
		], .62, 12).tube([
			0,
			.755,
			0
		], .599, .435, qe, [
			0,
			0,
			0
		], .492, 12).tube([
			0,
			.979,
			0
		], .498, .15, $m, [
			0,
			0,
			0
		], .39, 12).tube([
			0,
			1.082,
			0
		], .395, .105, Oe, [
			0,
			0,
			0
		], .268, 12).tube([
			0,
			1.164,
			0
		], .241, .106, se).tube([
			0,
			1.24,
			0
		], .147, .085, te, [
			0,
			0,
			0
		], .108, 10, 1.32);
		for (let e = 0; e < 6; e++) {
			let t = e * twoPI / 6;
			if (boxPart2(i, t, .596, .001, .489, .137, .69, e % 2 ? 16745755 : 16752939, .155), boxPart2(i, t, .662, -.192, .352, .025, .065, y6, .03), e % 2) for (let n of [-1, 1]) i.box(rotateXZ(t, .666, .035, n * .073), [
				.02,
				.32,
				.063
			], eu, .03, [
				-t,
				0,
				0
			]);
			else {
				boxPart2(i, t, .667, .065, .36, .025, .226, se, .07);
				for (let n = -1; n <= 1; n++) i.box(rotateXZ(t, .684, .063, n * .084), [
					.013,
					.109,
					.042
				], colorD, .04, [
					-t,
					0,
					0
				], 1.6);
			}
			boxPart2(i, t, .587, -.557, .201, .16, .236, ee, .18);
			i.ball(rotateXZ(t, .672, -.57), [
				.044,
				.044,
				.044
			], Oe, [
				0,
				0,
				0
			], 1.34, 6);
		}
		return i.tube([
			0,
			.434,
			0
		], .695, .131, ee, [
			0,
			0,
			0
		], .695, 12).tube([
			0,
			.515,
			0
		], .688, .07, Oe, [
			0,
			0,
			0
		], .62, 12).tube([
			0,
			.687,
			0
		], .581, .122, ae, [
			0,
			0,
			0
		], .55, 12).tube([
			0,
			-.418,
			0
		], .683, .099, te, [
			0,
			0,
			0
		], .684, 12).tube([
			0,
			-.755,
			0
		], .66, .14, te, [
			0,
			0,
			0
		], .692, 12).tube([
			0,
			-.891,
			0
		], .48, .158, ee, [
			0,
			0,
			0
		], .62, 12), M6(i, 4, .445, -.96, te), tubePart(i, .387, -1.085, qe), i;
	}
	function Vp(i, e, t, n, s, r, a, o = 0) {
		let c = (u, d, m) => [
			e + cosFn8(a + twoPI * m / 6) * u * s,
			t + d * r,
			n + sinFn11(a + twoPI * m / 6) * u * s
		], l = [
			1529019,
			2918140,
			748746,
			1675220,
			1600694,
			3647725
		], h = o ? [
			621019,
			308732,
			6790399,
			624886,
			1432571,
			297164
		] : [
			4775676,
			9436159,
			5487352,
			1407197,
			2009855,
			12582911
		], f = (u, d, m, g, x) => {
			let p = i.vertices.length / 3, y = new z().subVectors(new z(d[0], d[1], d[2]), new z(u[0], u[1], u[2])).cross(new z(m[0], m[1], m[2]).sub(new z(u[0], u[1], u[2]))).normalize(), v = new De(g);
			for (let b of [
				u,
				d,
				m
			]) i.vertices.push(...b), i.normals.push(...y.toArray()), i.rgb.push(v.r * x, v.g * x, v.b * x);
			i.indices.push(p, p + 1, p + 2);
		};
		for (let u = 0; u < 6; u++) {
			let d = c(.52, 0, u), m = c(.52, 0, u + 1), g = c(1, .32 + u % 2 * .09, u), x = c(1, .32 + (u + 1) % 2 * .09, u + 1), p = [
				e + s * .17,
				t + r,
				n - s * .09
			];
			f(d, g, m, l[u], .99);
			f(g, x, m, h[(u + 3) % 6], .9);
			f(g, p, x, h[u], 1.12);
			u % 2 === 0 && i.bar(g, p, s * .048, 14942207, s * .009, 4, 1.25);
		}
	}
	function S6() {
		let i = new W(true);
		i.tube([
			0,
			-.44,
			0
		], .305, 1.48, se, [
			0,
			0,
			0
		], .39, 10);
		Vp(i, 0, -.258, 0, .413, 2.19, .25);
		for (let e = 0; e < 3; e++) {
			let t = twoPI * e / 3 + .19;
			boxPart(i, t, [
				[.24, -.97],
				[.66, -1.418],
				[.71, -.889],
				[.36, .12]
			], .157, zn);
			boxPart(i, t, [
				[.34, -.81],
				[.62, -1.127],
				[.617, -.856],
				[.364, -.16]
			], .185, rn);
			boxPart(i, t, [
				[.38, -.15],
				[.501, .092],
				[.61, .92],
				[.32, .412]
			], .114, Oe);
			boxPart(i, t, [
				[.403, -.04],
				[.484, .138],
				[.571, .815],
				[.386, .37]
			], .135, _6);
			boxPart2(i, t, .356, -.452, .25, .144, .65, la);
			boxPart2(i, t, .443, -.407, .068, .038, .388, Le, .04, 1.4);
		}
		return i.tube([
			0,
			-.16,
			0
		], .451, .123, Oe).tube([
			0,
			-.258,
			0
		], .44, .075, 4316927, [
			0,
			0,
			0
		], .44, 10, 1.4).tube([
			0,
			-.806,
			0
		], .405, .112, te).tube([
			0,
			-1.03,
			0
		], .35, .115, ee), tubePart(i, .28, -1.191, Le), i;
	}
	function Ex(i = false) {
		let e = new W(true), t = i ? 16726057 : te;
		e.tube([
			0,
			0,
			0
		], .282, 1.3, se, [
			0,
			0,
			0
		], .34, 10).tube([
			0,
			.715,
			0
		], .327, .22, i ? 14951186 : eu, [
			0,
			0,
			0
		], .272, 10).tube([
			0,
			.957,
			0
		], .272, .28, t, [
			0,
			0,
			0
		], .08, 10, 1.3).tube([
			0,
			.28,
			0
		], .369, .133, i ? colorD : te);
		for (let n = 0; n < 4; n++) {
			let s = n * PI3 * .5;
			boxPart2(e, s, .3, -.107, .19, .096, .534, i ? xi : eu, .1);
			boxPart2(e, s, .351, -.081, .068, .021, .37, i ? colorD : rn, .06, 1.16);
			boxPart(e, s, [
				[.223, .04],
				[.558, -.715],
				[.53, -.921],
				[.248, -.633]
			], .089, i ? Xt : zn);
			boxPart(e, s, [
				[.255, -.146],
				[.503, -.7],
				[.51, -.802],
				[.247, -.512]
			], .115, t, 1.16);
		}
		return e.tube([
			0,
			-.58,
			0
		], .328, .104, Oe), tubePart(e, .255, -.758, i ? qe : Le), e;
	}
	function T6() {
		let i = new W(true);
		i.tube([
			0,
			.004,
			0
		], .334, 1.6, se).tube([
			0,
			.99,
			0
		], .308, .53, te, [
			0,
			0,
			0
		], .113, 10).tube([
			0,
			.556,
			0
		], .416, .17, ae).tube([
			0,
			-.69,
			0
		], .42, .17, te);
		for (let e = 0; e < 3; e++) {
			let t = e * twoPI / 3 + .02, n = rotateXZ(t, .473, -.09);
			i.tube(n, .19, 1.183, ee);
			i.tube(rotateXZ(t, .473, .37), .21, .61, ae);
			i.tube(rotateXZ(t, .473, .821), .185, .3, 16751117, [
				0,
				0,
				0
			], .037, 8, 1.1);
			i.tube(rotateXZ(t, .473, -.709), .207, .18, te);
			i.tube(rotateXZ(t, .473, -.897), .16, .212, ue);
			i.tube(rotateXZ(t, .473, -1.021), .118, .042, Le, [
				0,
				0,
				0
			], .132, 8, 1.4);
			boxPart(i, t, [
				[.555, .19],
				[.96, -.557],
				[1.004, -.98],
				[.555, -.681]
			], .131, 1327790);
			boxPart(i, t, [
				[.626, -.042],
				[.935, -.571],
				[.949, -.811],
				[.623, -.563]
			], .15, 16755998, 1.04);
			boxPart(i, t, [
				[.617, -.39],
				[.963, -.702],
				[.96, -.811],
				[.617, -.509]
			], .164, ae);
		}
		return tubePart(i, .296, -.958, Le), i;
	}
	function A6() {
		let i = new W(true);
		i.tube([
			0,
			-.528,
			0
		], .42, 1.02, ee).tube([
			0,
			-.566,
			0
		], .546, .42, 1726129, [
			0,
			0,
			0
		], .605, 10).tube([
			0,
			-.838,
			0
		], .54, .14, te).tube([
			0,
			-.262,
			0
		], .62, .161, ue).tube([
			0,
			-.145,
			0
		], .58, .122, Oe).ball([
			0,
			.328,
			0
		], [
			.466,
			.534,
			.466
		], 16738826, [
			0,
			0,
			0
		], 1.48, 9).tube([
			0,
			.92,
			0
		], .325, .373, qe, [
			0,
			0,
			0
		], .16, 10).tube([
			0,
			1.174,
			0
		], .182, .148, colorD, [
			0,
			0,
			0
		], .069, 8, 1.47);
		for (let e = 0; e < 5; e++) {
			let t = e * twoPI / 5 + .17, n = rotateXZ(t, .49, -.14);
			boxPart2(i, t, .55, -.554, .131, .139, .415, 1453940, .08);
			boxPart2(i, t, .629, -.506, .067, .017, .263, Le, .06, 1.38);
			Vp(i, n[0], n[1], n[2], .213, 1.304, t, 1);
			let s = t + PI3 / 5;
			boxPart(i, s, [
				[.29, -.736],
				[.708, -1.37],
				[.692, -.78],
				[.326, -.24]
			], .102, 1453147);
			boxPart(i, s, [
				[.41, -.67],
				[.653, -1.182],
				[.664, -.825],
				[.47, -.46]
			], .132, rn);
			boxPart2(i, s, .5, -.033, .147, .193, .405, te);
		}
		return tubePart(i, .37, -1.064, qe), i;
	}
	function E6() {
		let i = new W(true);
		i.tube([
			0,
			-.065,
			0
		], .418, 1.54, ue, [
			0,
			0,
			0
		], .54, 10).tube([
			0,
			.853,
			0
		], .545, .45, xi, [
			0,
			0,
			0
		], .351, 10).tube([
			0,
			1.117,
			0
		], .365, .16, colorD, [
			0,
			0,
			0
		], .134, 10, 1.38).tube([
			0,
			.521,
			0
		], .559, .122, ae).tube([
			0,
			-.471,
			0
		], .575, .152, Xt);
		for (let e = 0; e < 4; e++) {
			let t = PI3 * e / 2;
			boxPart(i, t, [
				[.35, .19],
				[.717, .57],
				[.756, -.473],
				[.477, -.724]
			], .36, Xt);
			boxPart2(i, t, .548, .051, .294, .081, .54, 16732711);
			boxPart2(i, t, .67, .052, .132, .064, .414, 16765290, .02, 1.58);
			boxPart(i, t, [
				[.421, -.13],
				[.809, -.444],
				[.89, -1.11],
				[.381, -.726]
			], .113, xi);
			boxPart(i, t, [
				[.51, -.32],
				[.778, -.484],
				[.844, -.917],
				[.55, -.58]
			], .138, ae);
			boxPart2(i, t, .484, -.231, .245, .083, .234, qe);
		}
		return tubePart(i, .36, -.906, qe), i;
	}
	function Rx(i) {
		let e = (x, p, y) => i.define(x, p.done(), y, true, false, false), t = (x) => {
			let p = new W(true), y = x === 0, v = x === 2, b = y ? 16748832 : v ? 776139 : 4883455, _ = y ? 10091263 : v ? 8126452 : 6873343, S = v ? 2 : 3;
			p.tube([
				0,
				.1,
				0
			], .155, 1.32, b, [
				0,
				0,
				0
			], .237, 7, 1.53);
			p.tube([
				0,
				.71,
				0
			], .02, .49, eu, [
				0,
				0,
				0
			], .164, 7, 1.4);
			p.tube([
				0,
				-.42,
				0
			], .32, .128, ee, [
				0,
				0,
				0
			], .285, 8);
			p.tube([
				0,
				-.55,
				0
			], .243, .148, y ? colorD : _, [
				0,
				0,
				0
			], .13, 8, 1.45);
			for (let w = 0; w < S; w++) {
				let A = w * twoPI / S, T = A + .12;
				boxPart(p, A, [
					[.16, .62],
					[.468, .149],
					[.648, -.758],
					[.32, -.423]
				], .165, y ? 1084873 : zn, 1.06);
				boxPart(p, A, [
					[.16, .62],
					[.469, .15],
					[.648, -.76],
					[.43, -.21]
				], .179, _, 1.31);
				p.bar(rotateXZ(T, .36, -.34), rotateXZ(T, .224, .54), .071, ae, .026, 4, 1.29);
				v && boxPart2(p, A, .45, -.43, .166, .134, .35, _, .027, 1.36);
			}
			return p;
		};
		e("meltCage", t(0), 24);
		e("ionCage", t(1), 24);
		e("forkCage", t(2), 24);
		e("bomb", w6(), 10);
		e("lance", S6(), 10);
		e("cluster", T6(), 10);
		e("breachShell", A6(), 10);
		e("hunter", E6(), 18);
		e("dive", Ex(true), 32);
		e("wingDart", Ex(), 14);
		let n = new W();
		Vp(n, 0, 0, 0, .3, 1.95, 0);
		e("prong", n, 112);
		let s = (x, p) => {
			let y = new W(true);
			for (let [b, _, S] of x) {
				let w = new De(S);
				for (let A = 0; A < p; A++) {
					let T = A * twoPI / p;
					y.vertices.push(_ * cosFn8(T), b, _ * sinFn11(T));
					y.normals.push(cosFn8(T), 0, sinFn11(T));
					y.rgb.push(w.r, w.g, w.b);
				}
			}
			for (let b = 1; b < x.length; b++) for (let _ = 0; _ < p; _++) {
				let S = (b - 1) * p + _, w = (b - 1) * p + (_ + 1) % p;
				y.indices.push(S, S + p, w, w, S + p, w + p);
			}
			let v = p * (x.length - 1);
			for (let b = 1; b < p - 1; b++) y.indices.push(0, b, b + 1, v, v + b + 1, v + b);
			return y;
		};
		e("slug", s([
			[
				-.48,
				.145,
				16773011
			],
			[
				-.32,
				.184,
				10902030
			],
			[
				.27,
				.164,
				16761131
			],
			[
				.54,
				.046,
				16775629
			]
		], 5), 460);
		e("leadPin", s([
			[
				-.32,
				.175,
				6926303
			],
			[
				.29,
				.156,
				Oe
			],
			[
				.47,
				.037,
				Le
			]
		], 4), 140);
		e("shellLite", s([
			[
				-.55,
				.219,
				16766280
			],
			[
				-.35,
				.385,
				te
			],
			[
				.22,
				.366,
				ue
			],
			[
				.43,
				.348,
				qe
			],
			[
				.71,
				.095,
				16768391
			]
		], 6), 185);
		let r = new W(true);
		r.fin([
			[
				-.23,
				-.36,
				0
			],
			[
				0,
				.97,
				0
			],
			[
				.23,
				-.36,
				0
			],
			[
				0,
				-.08,
				0
			]
		], 5621756, [
			0,
			0,
			.12
		], 1.12);
		r.bar([
			0,
			-.28,
			.12
		], [
			0,
			.95,
			.08
		], .065, ae, .018, 5, 1.18);
		r.tube([
			0,
			-.345,
			0
		], .153, .22, ee, [
			0,
			0,
			0
		], .142, 5);
		e("icicle", r, 245);
		let a = new W(true);
		for (let x = 0; x < 3; x++) {
			let p = x * twoPI / 3;
			boxPart(a, p, [
				[.056, -.21],
				[.488, -.46],
				[.334, .13],
				[.121, .637]
			], .105, zn);
			boxPart(a, p, [
				[.224, -.209],
				[.456, -.398],
				[.309, .1],
				[.243, .277]
			], .12, Le, 1.31);
		}
		a.tube([
			0,
			.18,
			0
		], .193, 1.18, ae, [
			0,
			0,
			0
		], .049, 6);
		e("triBlade", a, 196);
		e("shellFlake", new W(true).box([
			0,
			0,
			0
		], [
			1,
			.6,
			.47
		], Oe, .04), 115);
		let o = new W(true);
		o.box([
			0,
			.05,
			0
		], [
			1.67,
			1.06,
			2.36
		], se, .23).box([
			0,
			.34,
			.31
		], [
			1.51,
			.74,
			1.24
		], xi, .17).box([
			0,
			.42,
			.94
		], [
			1.18,
			.29,
			.23
		], ue, .09).box([
			0,
			.42,
			1.065
		], [
			.86,
			.105,
			.063
		], colorD, .04, [
			0,
			0,
			0
		], 2.2).box([
			0,
			-.12,
			1.09
		], [
			.92,
			.66,
			.46
		], ee, .12);
		for (let x of [-1, 1]) o.fin([
			[
				x * .54,
				.36,
				.85
			],
			[
				x * 2.86,
				.08,
				.09
			],
			[
				x * 3.15,
				.24,
				-1.39
			],
			[
				x * .4,
				.29,
				-.91
			]
		], Xt, [
			0,
			.18,
			0
		]).box([
			x * 1.82,
			0,
			-.21
		], [
			.83,
			.93,
			1.87
		], se, .14).tube([
			x * 1.82,
			0,
			.71
		], .39, .49, ee, [
			PI3 / 2,
			0,
			0
		], .41, 8).tube([
			x * 1.82,
			0,
			.99
		], .29, .12, ue, [
			PI3 / 2,
			0,
			0
		], .29, 8).tube([
			x * 1.82,
			0,
			1.072
		], .16, .05, qe, [
			PI3 / 2,
			0,
			0
		], .17, 8, 2.4).box([
			x * 1.82,
			.46,
			-.92
		], [
			.27,
			.69,
			1.12
		], xi, .08, [
			.25,
			0,
			-x * .29
		]).box([
			x * 1.18,
			-.13,
			.31
		], [
			.63,
			.67,
			1.61
		], ee, .13).box([
			x * 1.18,
			-.13,
			1.12
		], [
			.49,
			.47,
			.24
		], kx, .07).box([
			x * 1.18,
			-.13,
			1.246
		], [
			.24,
			.26,
			.07
		], qe, .04, [
			0,
			0,
			0
		], 2.16);
		e("raider", o, 1);
		let c = new Ct().rotateX(-PI3 / 2), l = makeCanvas(192, 192, (x) => {
			let p = x.createRadialGradient(96, 96, 1, 96, 96, 95);
			for (let [y, v] of [
				[0, "#fc8125c9"],
				[.32, "#e64023a6"],
				[.69, "#8a142581"],
				[.78, "#400d20be"],
				[.85, "#fd4513fa"],
				[.89, "#ffae47"],
				[.92, "#88221ea2"],
				[1, "#64142600"]
			]) p.addColorStop(y, v);
			x.fillStyle = p;
			x.fillRect(0, 0, 192, 192);
			x.translate(96, 96);
			for (let y = 0; y < 10; y++) x.rotate(PI3 * .2), x.beginPath(), x.arc(0, 0, 83, .04, .52), x.strokeStyle = y % 2 ? "#ffcd68" : "#fa7834", x.lineWidth = 4, x.stroke(), x.beginPath(), x.moveTo(21, 2), x.lineTo(36 + y % 4 * 5, -6), x.lineTo(52, 1), x.lineTo(69 + y % 3 * 4, -4), x.strokeStyle = y % 3 ? "#ff9b4bba" : "#ffdf7799", x.lineWidth = 1 + y % 3, x.stroke();
		}), h = makeCanvas(96, 96, (x) => {
			let p = x.createRadialGradient(48, 48, 3, 48, 48, 48);
			p.addColorStop(0, "#ffefa1ee");
			p.addColorStop(.2, "#ffb538d9");
			p.addColorStop(.52, "#ff492976");
			p.addColorStop(1, "#ff281400");
			x.fillStyle = p;
			x.fillRect(0, 0, 96, 96);
		});
		i.define("landing", c, 32, new zt({
			map: l,
			transparent: true,
			depthWrite: false,
			toneMapped: false
		}), false, false);
		i.define("heat", c, 64, new zt({
			map: h,
			blending: Ai,
			transparent: true,
			depthWrite: false,
			toneMapped: false
		}), false, false);
		i.define("flareHot", new Ct(), 72, new zt({
			map: h,
			blending: Ai,
			transparent: true,
			depthWrite: false,
			toneMapped: false
		}), false, false);
		let f = makeCanvas(96, 192, (x) => {
			let p = x.createLinearGradient(0, 0, 96, 0);
			for (let [v, b] of [
				[0, "#f7310100"],
				[.16, "#ff39063a"],
				[.45, "#ff760a95"],
				[.5, "#ffc466ba"],
				[.55, "#ff760a95"],
				[.84, "#ff39063a"],
				[1, "#fb360000"]
			]) p.addColorStop(v, b);
			x.fillStyle = p;
			x.fillRect(0, 0, 96, 192);
			x.globalCompositeOperation = "destination-in";
			let y = x.createLinearGradient(0, 0, 0, 192);
			y.addColorStop(0, "#fff0");
			y.addColorStop(.42, "#fffb");
			y.addColorStop(.79, "#fff");
			y.addColorStop(1, "#fff0");
			x.fillStyle = y;
			x.fillRect(0, 0, 96, 192);
		});
		i.define("emberCast", c, 32, new zt({
			map: f,
			transparent: true,
			depthWrite: false,
			toneMapped: false,
			blending: Ai
		}), false, false);
		let u = new W(true);
		u.box([
			0,
			0,
			0
		], [
			.58,
			.32,
			1.49
		], ue, .11).box([
			0,
			.145,
			0
		], [
			.49,
			.18,
			1.4
		], ee, .06).box([
			0,
			.244,
			0
		], [
			.4,
			.05,
			1.23
		], xi, .05);
		for (let x of [-1, 1]) u.box([
			0,
			.28,
			x * .36
		], [
			.35,
			.084,
			.26
		], 16757825, .02, [
			0,
			0,
			-.025
		], 1.9);
		e("roadStud", u, 104);
		let d = makeCanvas(160, 512, (x) => {
			let p = x.createLinearGradient(0, 0, 160, 0);
			for (let [y, v] of [
				[0, "#ff6c1ccb"],
				[.11, "#ff280688"],
				[.5, "#d6162565"],
				[.89, "#ff280688"],
				[1, "#ff6c1ccb"]
			]) p.addColorStop(y, v);
			x.fillStyle = p;
			x.fillRect(0, 0, 160, 512);
			x.fillStyle = "#ff603b";
			x.fillRect(0, 0, 5, 512);
			x.fillRect(155, 0, 5, 512);
			x.fillStyle = "#621120ab";
			for (let y = -1; y < 17; y++) for (let v = 0; v < 2; v++) {
				let b = v * 136 + 6, _ = 32 * y;
				x.beginPath();
				x.moveTo(b, _);
				x.lineTo(b + 12, _ - 12);
				x.lineTo(b + 12, _ + 2);
				x.lineTo(b, _ + 14);
				x.fill();
			}
			x.fillStyle = "#ffce86";
			x.fillRect(0, 0, 160, 8);
			x.fillRect(0, 504, 160, 8);
		});
		i.define("threatPath", c, 24, new zt({
			map: d,
			transparent: true,
			opacity: .83,
			depthWrite: false
		}), false, false);
		let m = (x, p, y = 0) => {
			let v = p.map((_) => new z(..._.match(/../g).map((S) => parseInt(S, 16) / 255))), b = new wt({
				uniforms: {
					dark: { value: v[0] },
					mid: { value: v[1] },
					shine: { value: v[2] },
					edge: { value: v[3] }
				},
				vertexShader: "varying vec3 p,n;void main(){p=position;n=normalize(mat3(viewMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",
				fragmentShader: "uniform vec3 dark,mid,shine,edge;varying vec3 p,n;void main(){vec3 norm=normalize(n);float d=dot(norm,normalize(vec3(-.42,.87,.24)));float h=dot(normalize(p),vec3(-.32,.5,.34));float t=d*.75+h*.26;vec3 c=mix(dark,mid,smoothstep(-.38,.02,t));c=mix(c,shine,smoothstep(.12,.65,t));c=mix(c,edge,.87*(1.-smoothstep(.08,.36,abs(norm.z))));gl_FragColor=vec4(c,1.);}"
			});
			i.define(x, new mr(1, y), 52, b, false, false);
		};
		m("fx-smoke", [
			"431d28",
			"62313b",
			"905148",
			"f37839"
		]);
		m("fx-ash", [
			"292339",
			"434056",
			"71637a",
			"968392"
		]);
		m("fx-cloud", [
			"c53711",
			"fa5908",
			"ffac20",
			"ffd55e"
		]);
		m("fx-flame", [
			"ff7308",
			"ffb20e",
			"fff77f",
			"fff47f"
		]);
		m("fx-vapor", [
			"669bc2",
			"b1e0f4",
			"ebf9ff",
			"d4f9ff"
		]);
		m("fx-foam", [
			"207aca",
			"24bfe2",
			"a8fbff",
			"e7ffff"
		]);
		m("fx-mist", [
			"927870",
			"c19d7e",
			"edd5b5",
			"fff3dc"
		]);
		let g = new zt({
			color: 16777215,
			toneMapped: false
		});
		i.define("fx-hot", new mr(1, 0), 48, g, false, false);
		i.define("fx-plume", new Os(.1, .85, 1, 6), 150, g, false, false);
		i.define("fx-arc", new Zr(1, .038, 4, 10, .754).rotateX(-PI3 / 2), 90, g, false, false);
	}
	var cc = [
		Be,
		0,
		0
	], sidesLR4 = [-1, 1], { cos: tu, sin: Ir, PI: Pr } = Math, k6 = [
		16743457,
		13789951,
		3604462,
		16760625,
		16734415,
		16767820,
		16727627,
		8777471,
		12360703,
		16761411,
		16758088,
		5963007
	];
	function R6(i) {
		let e = new W(true), t = k6[i];
		function n(a, o, c, l, h = t) {
			e.tube([
				a,
				o,
				c
			], l, .46, se, cc, l * .93, 10).tube([
				a,
				o,
				c + .24
			], l * .81, .16, Oe, cc, l * .88, 10).tube([
				a,
				o,
				c + .36
			], l * .73, .16, ue, cc, l * .65, 10).tube([
				a,
				o,
				c + .49
			], l * .5, .16, h, cc, l * .44, 10, 2.71).tube([
				a,
				o,
				c + .58
			], l * .24, .08, ae, cc, l * .16, 7, 2.83);
		}
		function s(a, o, c) {
			e.box([
				0,
				o,
				c
			], [
				a,
				.81,
				1.62
			], se, .16);
			for (let l = -2; l < 3; l++) e.box([
				l * a * .177,
				o,
				c + .85
			], [
				a * .096,
				.5,
				.26
			], ee, .09);
		}
		function r(a, o, c, l, h) {
			e.box([
				a * o,
				c,
				l
			], [
				1.34,
				.68,
				.49
			], ue, .16, [
				0,
				0,
				h * a
			]).box([
				a * o,
				c,
				l + .241
			], [
				1.06,
				.214,
				.145
			], t, .12, [
				0,
				0,
				h * a
			], 2.9);
		}
		if (i === 0) {
			e.ball([
				0,
				.02,
				0
			], [
				2.51,
				2.25,
				1.85
			], 6757408);
			e.box([
				0,
				.55,
				1.13
			], [
				3.17,
				1.72,
				1.43
			], 10630182, .31);
			s(2, -1.01, 1);
			for (let a of sidesLR4) e.box([
				a * 1.34,
				1.58,
				.57
			], [
				1.23,
				1.24,
				2.24
			], 15292456, .19, [
				0,
				0,
				.23 * a
			]).bar([
				a * 1.41,
				1.72,
				.43
			], [
				a * 2.62,
				3.44,
				-.33
			], .57, 4922410, .04, 5).box([
				a * 2.28,
				.16,
				-.44
			], [
				1.69,
				2.73,
				1.87
			], 6365994, .15, [
				0,
				0,
				-.31 * a
			]).box([
				a * 1.93,
				.13,
				.54
			], [
				.22,
				1.82,
				.15
			], t, .1, [
				0,
				0,
				-.31 * a
			], 2.32), r(a, .78, .73, 1.96, .28);
			n(0, -.57, 1.91, .73);
		} else if (i === 1 || i === 11) {
			let a = i === 1 ? 4272522 : 1205674;
			e.ball([
				0,
				.31,
				0
			], [
				1.45,
				1.07,
				2.47
			], a);
			e.fin([
				[
					-.64,
					.34,
					1.96
				],
				[
					0,
					-.79,
					3.16
				],
				[
					.64,
					.34,
					1.96
				]
			], i === 1 ? te : ae, [
				0,
				.46,
				-.25
			]);
			for (let o of sidesLR4) e.fin([
				[
					o * .49,
					.97,
					.53
				],
				[
					o * 5.12,
					1.24,
					-1.68
				],
				[
					o * 5.74,
					.34,
					-2.91
				],
				[
					o * .87,
					-.6,
					-1.25
				]
			], a, [
				0,
				.44,
				0
			]).fin([
				[
					o * 1.1,
					1.28,
					.45
				],
				[
					o * 5.37,
					1.52,
					-1.86
				],
				[
					o * 4.42,
					1.72,
					-2.12
				],
				[
					o * 1.32,
					1.42,
					-.2
				]
			], i === 1 ? ji : Le, [
				0,
				.17,
				0
			]).box([
				o * 1.94,
				.03,
				.04
			], [
				1.46,
				.94,
				2.42
			], ee, .19), r(o, .647, .61, 1.9, .29), n(o * 1.97, .029, 1.23, .64), i === 11 && (e.bar([
				o * .34,
				.94,
				-1.71
			], [
				o * 2.93,
				2.63,
				-3.91
			], .445, 1348058, .18, 5), e.box([
				o * .85,
				-.61,
				.54
			], [
				1.08,
				.49,
				2.31
			], Oe, .19));
			i === 11 && n(0, -.31, 1.88, .8);
		} else if (i === 2 || i === 6) {
			let a = i === 2 ? 1416339 : 11606056;
			e.box([
				0,
				.36,
				0
			], [
				3.3,
				2.52,
				2.94
			], a, .26).box([
				0,
				-.12,
				1.53
			], [
				1.89,
				1.37,
				1.71
			], ee, .21).box([
				0,
				.22,
				2.17
			], [
				1.13,
				.76,
				.85
			], ue, .18);
			s(2.05, -.98, 1.23);
			for (let o of sidesLR4) if (e.bar([
				o * 1.1,
				1.13,
				0
			], [
				o * 2.41,
				2.86,
				-.89
			], .76, ue, .04, 4).bar([
				o * 1.02,
				1.51,
				.68
			], [
				o * 2.02,
				2.57,
				-.14
			], .325, t, .01, 4, 1.42).bar([
				o * .83,
				-.2,
				2.29
			], [
				o * .68,
				-1.41,
				2.52
			], .21, ae, .024, 5).box([
				o * 1.81,
				-.14,
				0
			], [
				1.25,
				1.36,
				2.12
			], a, .26), r(o, .86, .61, 1.47, .31), i === 6) for (let c = 0; c < 3; c++) e.bar([
				o * (1.66 + .42 * c),
				-.51,
				1
			], [
				o * (1.61 + .43 * c),
				-1.54,
				2.01
			], .21, Oe, .04, 5);
			n(0, 1.44, 1, .52);
		} else if (i === 4) {
			e.box([
				0,
				0,
				0
			], [
				2.82,
				2.82,
				2.82
			], 5906782, .118, [
				0,
				0,
				Pr / 4
			]);
			for (let a of sidesLR4) {
				e.box([
					a * 1.75,
					0,
					-.45
				], [
					1.42,
					1.42,
					1.42
				], 14371766, .13, [
					0,
					0,
					Pr / 4
				]);
				for (let o = 0; o < 4; o++) e.box([
					a * 1.67,
					.04,
					1.12
				], [
					.14,
					3.04,
					.21
				], o % 2 ? ue : Oe, 0, [
					0,
					0,
					(o + .51) * Pr * .5
				], 1.41);
			}
			n(0, 0, 1.39, 1.09);
		} else if (i === 5) {
			e.tube([
				0,
				.42,
				0
			], 3.16, 1.45, 3614010, [
				0,
				0,
				0
			], 2.24, 12).tube([
				0,
				-.37,
				0
			], 2.76, .38, te, [
				0,
				0,
				0
			], 3.23, 12).ball([
				0,
				1,
				0
			], [
				1.92,
				1.34,
				1.89
			], 9986610);
			for (let a = -2; a < 3; a++) n(1.16 * a, .21, 2.63 - .204 * a * a, .64);
			for (let a = 0; a < 7; a++) e.tube([
				1.58 * Ir(a * .9),
				-1,
				1.58 * tu(a * .9)
			], .39, 1.24, ee, [
				0,
				0,
				0
			], .71, 6);
			n(0, 1.42, 1.41, .77, 16730658);
		} else if (i === 7 || i === 8) {
			e.box([
				0,
				-.28,
				.14
			], [
				3.43,
				2.54,
				2.51
			], i === 7 ? 880325 : 6636467, .18).box([
				0,
				1.05,
				.27
			], [
				2.39,
				1.06,
				1.99
			], Oe, .15);
			n(0, -.08, 1.42, 1.4);
			for (let a of sidesLR4) {
				if (e.box([
					a * 2.18,
					.09,
					-.56
				], [
					1.58,
					2.12,
					2.64
				], ee, .18), i === 7) for (let o = 0; o < 3; o++) e.bar([
					a * (1.84 - o * .5),
					.64,
					-.46
				], [
					a * (3 - o * .86),
					2.55 + o * .22,
					-1.03
				], .51, o % 2 ? 2391789 : Le, .022, 4, 1.29);
				else {
					e.tube([
						a * 2.09,
						1.53,
						-.85
					], .416, 3.15, se, [
						0,
						0,
						0
					], .23, 8);
					for (let o = 0; o < 4; o++) e.tube([
						a * 2.09,
						1.33 + .45 * o,
						-.85
					], .69 - o * .056, .19, o % 2 ? t : Oe, [
						0,
						0,
						0
					], .59 - o * .059, 8, 1.95);
				}
				n(a * 2.12, -.21, .94, .75);
			}
		} else if (i === 9) {
			e.ball([
				0,
				0,
				0
			], [
				2.1,
				2.1,
				2.1
			], 1378854).hoop([
				0,
				0,
				.56
			], 2.16, .15, t, [
				0,
				0,
				0
			], 2.36, 24).hoop([
				0,
				0,
				.4
			], 2.45, .077, qe, [
				0,
				0,
				0
			], 2.16, 26);
			for (let a = 0; a < 12; a++) e.box([
				2.34 * Ir(a * Pr / 6),
				2.34 * tu(a * Pr / 6),
				0
			], [
				.27,
				.92,
				.53
			], ee, .07, [
				0,
				0,
				-a * Pr / 6
			]);
			n(0, 0, 1.91, 1.047, 16730075);
		} else {
			for (let a of sidesLR4) e.tube([
				0,
				a * 1.88,
				0
			], 1.95, .58, 7357229, [
				0,
				0,
				0
			], 2.09, 8), e.tube([
				0,
				.84 * a,
				0
			], 1.62, 1.58, te, [
				a < 0 ? 0 : Pr,
				0,
				0
			], .28, 10, 1.31), e.bar([
				a * 1.57,
				-1.91,
				.44
			], [
				a * 1.57,
				1.91,
				.44
			], .25, ee, .25, 8);
			n(0, 0, .68, .71, t);
		}
		return e.done();
	}
	var C6 = (i) => "emperor" + i;
	function Cx(i, e, t, n, s) {
		let r = fa(e.round, e.duel.profile.motion), a = C6(r), o = r === 3;
		!o && !i.bins.has(a) && i.define(a, R6(r), 1, true, false, false);
		let c = Ir(Pr * t.hit / .081), l = e.duel.exposed > 0, h = lerp(t.px, t.x, s), f = -lerp(t.pd, t.d, s) - c * .15, u = 1.06 + .032 * tu(n * 3.3), d = t.y + .192 * Ir(n * 2.78);
		o ? i.at("express", h, .12, f - 3.6, .93, .93, .93, -h * .048) : i.at(a, h, d, f, u, u, u, -h * .064, .056 + c * .064, .044 * Ir(n * 2.82), l ? 10485747 : t.hit > .045 ? 16762774 : 16777215);
		let m = e.duel.profile.trim;
		for (let g of sidesLR4) {
			if ((r === 0 || r === 8 || r === 7) && i.at("claw", h + g * 2.96, 1.34 + .64 * tu(n * 3 + g), f + .61, 1, 1, 1, g * .158, .24 * Ir(n * 3 + g), g * .18), r === 2) for (let x = 1; x <= 2; x++) i.segment("tracer", h + g * 1.82, d + .48, f, h + g * (3.5 + x * .71), d + 1.1 * Ir(n * 4 - x), f - .64, .122, m);
			(r === 9 || r === 10) && i.at("ring", h, d, f, 2.71 + g * .3, 1, 2.7, 0, 1.62 + g * .46, g * .71 + Ir(n) * .16, m);
		}
	}
	var { sin: sinFn9, cos: hc, PI: Px } = Math, Ix = [-1, 1];
	function Dx(i) {
		let e = new W(true);
		e.fin([
			[
				-.51,
				-.69,
				0
			],
			[
				-.64,
				.53,
				0
			],
			[
				0,
				2.03,
				0
			],
			[
				.51,
				-.69,
				0
			]
		], Oe, [
			0,
			0,
			.42
		]).fin([
			[
				-.38,
				-.47,
				.44
			],
			[
				-.42,
				.44,
				.44
			],
			[
				0,
				1.56,
				.44
			],
			[
				.27,
				-.48,
				.44
			]
		], ue, [
			0,
			0,
			.09
		]).fin([
			[
				-.18,
				-.29,
				.55
			],
			[
				0,
				1.14,
				.55
			],
			[
				.074,
				-.29,
				.55
			]
		], ae, [
			0,
			0,
			.049
		], 2.42).box([
			0,
			-.62,
			.17
		], [
			1.17,
			.29,
			.89
		], ee, .12).box([
			0,
			-.71,
			.636
		], [
			.58,
			.097,
			.117
		], ae, 0, [
			0,
			0,
			0
		], 2);
		i.define("crestBlade", e.done(), 18, true, false, false);
		let t = new W(true);
		t.box([
			0,
			0,
			-.15
		], [
			1.8,
			1.64,
			1.61
		], ee, .27).tube([
			0,
			0,
			.58
		], .83, .68, Oe, [
			Be,
			0,
			0
		], .96, 8).tube([
			0,
			0,
			.94
		], .69, .29, ue, [
			Be,
			0,
			0
		], .79, 8).tube([
			0,
			0,
			1.12
		], .35, .13, ae, [
			Be,
			0,
			0
		], .54, 8, 2.7).tube([
			0,
			0,
			1.2
		], .21, .12, ae, [
			Be,
			0,
			0
		], .22, 6, 4);
		for (let s of Ix) t.box([
			s * .94,
			0,
			-.16
		], [
			.33,
			1.12,
			.74
		], ae, .09, [
			0,
			0,
			0
		], 1.8);
		i.define("crestOrb", t.done(), 12, true, false, false);
		let n = new W(true);
		n.hoop([
			0,
			0,
			0
		], 1.65, .14, ee, [
			0,
			0,
			0
		], 1, 22).hoop([
			0,
			0,
			.077
		], 1.51, .054, ae, [
			0,
			0,
			0
		], 2.4, 22);
		for (let s = 0; s < 8; s++) {
			let r = s * Px * .25, a = sinFn9(r), o = hc(r);
			n.box([
				a * 1.71,
				o * 1.71,
				.11
			], [
				.72,
				.35,
				.56
			], Oe, .085, [
				0,
				0,
				-r
			]).box([
				a * 1.74,
				o * 1.74,
				.44
			], [
				.38,
				.092,
				.05
			], ae, 0, [
				0,
				0,
				-r
			], 2.7);
		}
		i.define("crestWheel", n.done(), 4, true, false, false);
	}
	function Lx(i, e, t, n) {
		let s = i.duel, r = i.warning, a = s.exposed > 0 ? 5963736 : r?.fatal ? 16725593 : s.profile.trim, o = s.profile.motion, c = getBoss(i.round).motif, l = r ? 1 - r.ttl / r.time : 0, h = n * (.88 + .13 * (o % 3)) + 2.7 * l, f = t.y + 1, u = -t.d - 1, d = t.x, m = 2.95 + .36 * sinFn9(h * 1.8) + .34 * l, g = r ? .71 : .89;
		for (let x of Ix) {
			let p = c < 6 ? c : o;
			if (p === 0) {
				for (let y = 0; y < 3; y++) {
					let v = y * .51 - .34;
					e.at("crestBlade", d + x * (2.17 + y * .86), f + 1.19 - y * .64, u - .43, 1, 1.49 - y * .14, 1, 0, .11, x * (-.39 - v - .21 * l), a);
				}
				e.at("crestOrb", d + x * m, f - .4, u + 1.35, .76, .76, .76, 0, 0, h * x, a);
			} else if (p === 1 || p === 6) {
				for (let y = 0; y < 5; y++) {
					let v = .21 + y * .34 + .16 * hc(3 * n + y * .4), b = m + 1.02 - .33 * y;
					e.at("crestBlade", d + x * b * hc(v), f + b * sinFn9(v) - .43, u + .23 * y, .77, 1.13 + .12 * y, .72, .19 * x, .18, x * (v - 1.46), a);
				}
				p === 6 && e.at("crestOrb", d + x * 1.21, f + 1.82, u, .78, .78, .78, 0, 0, x * h, a);
			} else if (p === 2) for (let y = 0; y < 5; y++) {
				let v = h * 1.4 - y * .62, b = .735 - y * .067;
				e.at("crestOrb", d + x * (2.2 + y * .85), f + .98 * sinFn9(v), u + .51 * y, b, b, b, 0, .34 * x, x * (v + y), a);
			}
			else if (p === 3) {
				e.at("crestWheel", d + x * m, f - .78, u, 1.29, 1.29, 1.29, 0, 0, x * h, a);
				for (let y = -1; y <= 1; y++) e.at("crestBlade", d + x * (m + y * .81), f + 1.05, u + .42, .85, 1.17, 1, 0, .23, -x * .19, a);
			} else if (p === 4 || p === 8) e.at("crestWheel", d + x * (m + .67), f + .3 * sinFn9(2 * h + x), u, 1.25, 1.25, 1.25, x * .35, 0, x * h, a), e.at("crestOrb", d + x * (m + .67), f + .3 * sinFn9(2 * h + x), u + .36, g, g, g, x * .23, 0, -x * h, a), p === 8 && e.at("crestBlade", d + x * 1.39, f + 1.8, u, 1, 1.31, .72, 0, 0, x * .31, a);
			else for (let y = 0; y < 3; y++) {
				let v = h + y * Px / 3, b = f + sinFn9(v) * x * (p === 7 ? 1.76 : 2.91);
				if (b < .44) continue;
				let _ = d + hc(v) * x * (m + .79);
				e.segment("tracer", d, f, u, _, b, u, .084, a);
				e.at(p === 5 ? "crestOrb" : "crestBlade", _, b, u, .78, .82, .78, 0, 0, x * h, a);
			}
		}
		!r && i.round >= 20 && e.at("crestWheel", d, f + .21, u - 2.62, 2.72, 2.72, 2.72, .1 * hc(n), 0, -h * .62, a);
		s.active && !r && (e.at("ring", s.target, .08, -8.2, 1.36, 1, 1.36, 0, 0, 0, 7208923), e.at("spark", s.target, .74, -8.2, .28, .59, .28, n * 3.7, .1, 0, 16768883));
		t.hit > .037 && e.at("light", d, f, -t.d + 2.62, 1.72, 1.56, 1, 0, 0, 0, a);
	}
	var Fx = [-1, 1], Wp = 1646689, qp = 3481941, Bx = 10495231, fc = 16734459, { sin: sinFn7, cos: iu } = Math, Gp = [
		Be,
		0,
		0
	];
	function P6() {
		let i = new W();
		i.ball([
			0,
			0,
			0
		], [
			.42,
			.44,
			1.58
		], 12786742, [
			0,
			0,
			0
		], 1, 9).ball([
			0,
			.25,
			.52
		], [
			.271,
			.314,
			.72
		], ue).bar([
			0,
			0,
			.82
		], [
			0,
			-.07,
			2.07
		], .32, 16727841, .03).bar([
			0,
			0,
			-.97
		], [
			0,
			.029,
			-2.82
		], .28, 16751110, .06, 8, 1.87);
		for (let e of Fx) i.fin([
			[
				e * .24,
				.02,
				.83
			],
			[
				e * 2.3,
				.16,
				-.67
			],
			[
				e * .49,
				-.12,
				-.52
			]
		], 15341604, [
			0,
			.16,
			.03
		]).bar([
			e * .29,
			.12,
			.91
		], [
			e * 2.18,
			.28,
			-.62
		], .081, 16747601, .024).bar([
			e * .388,
			-.11,
			-.89
		], [
			e * .94,
			.99,
			-1.57
		], .187, 11342117, .067).box([
			e * .743,
			-.05,
			-.1
		], [
			.14,
			.13,
			.69
		], ue);
		return i.done();
	}
	function I6() {
		let i = new W(true);
		for (let e = 0; e < 34; e++) {
			if ([
				0,
				1,
				7,
				8,
				9,
				14,
				16,
				24,
				25,
				26,
				30
			].includes(e)) continue;
			let t = e * Math.PI / 17, n = 13.49 + e % 3 * .15, s = (r, a, o, c, l, h, f) => {
				i.box([
					(n + a) * iu(t) - r * sinFn7(t),
					(n + a) * sinFn7(t) + r * iu(t),
					o
				], [
					l,
					c,
					h
				], f, .086, [
					0,
					0,
					t
				]);
			};
			s(0, 0, 0, 2.44, 1.14, 1.43, Wp);
			s(.16, .146, .7, 1.99, 1.15, .73, e % 3 === 1 ? 7566227 : 9671351);
			s(-.28, .546, 1.082, 1.54, .163, .153, qp);
			s(-.346, -.454, 1.145, .79, .165, .134, e % 3 ? 9577405 : fc);
			s(0, -1.059, -.396, 2.61, .27, .63, 4142724);
			s(0, -1.08, -.069, 2.66, .078, .054, 9454585);
			e % 4 === 0 && s(.89, -.35, 1.17, .533, 1.52, 1.21, qp);
		}
		return i.done();
	}
	function D6() {
		let i = new W();
		i.ball([
			0,
			.36,
			-.5
		], [
			3.66,
			2.598,
			2.02
		], 1643574).tube([
			0,
			.31,
			.842
		], 2.261, 1.37, 4797283, Gp, 2.372, 12).tube([
			0,
			.31,
			1.613
		], 1.85, .316, 1380138, Gp, 1.69, 12).tube([
			0,
			.31,
			1.875
		], 1.309, .316, 5845125, Gp, 1.39, 12).hoop([
			0,
			.31,
			2.107
		], 1.186, .09, Bx, [
			0,
			0,
			0
		], 2, 20).ball([
			0,
			.31,
			2.12
		], [
			.826,
			.826,
			.456
		], 14887423, [
			0,
			0,
			0
		], 2).ball([
			0,
			.31,
			2.45
		], [
			.528,
			.528,
			.34
		], 16763647, [
			0,
			0,
			0
		], 2.51).box([
			0,
			3.23,
			-.18
		], [
			2.09,
			1.38,
			1.998
		], Wp, .17).box([
			0,
			3.66,
			.517
		], [
			1.34,
			.34,
			.78
		], fc, .12, [
			0,
			0,
			0
		], 1.54);
		for (let e of Fx) {
			let t = (n, s, r) => [
				e * n,
				s,
				r
			];
			i.fin([
				t(.05, 2.1, .39),
				t(.8, 3.51, .39),
				t(3.8, 3.19, .39),
				t(6.81, 1.01, .39),
				t(4.41, .772, .39)
			], 10987977, [
				0,
				0,
				1.45
			]).fin([
				t(.69, 2.737, 1.92),
				t(.91, 3.43, 1.92),
				t(3.68, 3.136, 1.92),
				t(5.62, 1.67, 1.92)
			], 14935039, [
				0,
				0,
				.121
			]).box(t(1.36, 2.39, 1.91), [
				.187,
				1.75,
				.219
			], 2102323, .04, [
				0,
				0,
				-e * .28
			]).box(t(4.67, 1.93, 1.923), [
				.283,
				1.769,
				.243
			], 3024193, .04, [
				0,
				0,
				e * .74
			]).box(t(4.71, 1.89, 2.104), [
				.126,
				1.446,
				.136
			], fc, .07, [
				0,
				0,
				e * .74
			], 1.49).box(t(2.98, 2.39, 2.05), [
				1.69,
				.38,
				.27
			], 3156293, .098, [
				0,
				0,
				-e * .26
			]).box(t(2.98, 2.39, 2.23), [
				1.29,
				.124,
				.08
			], 12927487, .08, [
				0,
				0,
				-e * .26
			], 1.92).box(t(3.63, 2.57, 0), [
				1.93,
				1.91,
				2.39
			], qp, .154, [
				.32,
				0,
				-e * .58
			]).box(t(3.82, 3.23, .816), [
				1.42,
				.34,
				1.32
			], 15346175, .12, [
				.39,
				0,
				-e * .58
			], 1.7).box(t(5.91, .61, .461), [
				2.08,
				1.51,
				2.32
			], 2234174, .16, [
				0,
				0,
				-e * .31
			]).box(t(6.12, .994, 1.509), [
				1.52,
				.86,
				.98
			], Oe, .136, [
				0,
				0,
				-e * .44
			]).box(t(6.07, .081, 1.34), [
				1.81,
				.167,
				1.36
			], fc, .13, [
				0,
				0,
				0
			], 1.33).bar(t(2.2, -.91, .24), t(4.6, -2.41, 1), .442, Wp, .39);
			for (let n = 0; n < 4; n++) i.box(t(1.77 + n * .31, .19 - n * .34, 1.58), [
				.385,
				.295,
				1.024
			], n % 2 ? Bx : 9666221, .12, [
				.19,
				0,
				-e * .69
			]);
		}
		return i.done();
	}
	function L6() {
		return new wt({
			transparent: true,
			depthWrite: false,
			uniforms: { phase: ht.phase },
			vertexShader: `
   varying vec3 sphere;
   varying vec3 n;
   varying vec3 ray;
   void main(){
     mat4 m=modelMatrix*instanceMatrix;
     sphere=position;n=mat3(m)*normal;
     vec4 p=m*vec4(position,1.);
     ray=cameraPosition-p.xyz;
     gl_Position=projectionMatrix*viewMatrix*p;
   }`,
			fragmentShader: `
    uniform float phase;
    varying vec3 sphere;
    varying vec3 n;
    varying vec3 ray;
    void main(){
      vec2 p=(sphere.xy+vec2(0.,phase*.037))*3.83;
      vec2 d=vec2(1.,1.73205);
      vec2 a=mod(p,d)-d*.5,b=mod(p+d*.5,d)-d*.5;
      vec2 q=abs(dot(a,a)<dot(b,b)?a:b);
      float seam=max(q.x,dot(q,vec2(.5,.866)));
      float cell=smoothstep(.452,.498,seam);
      float edge=1.-max(0.,dot(normalize(n),normalize(ray)));
      float flare=pow(edge,2.);
      vec3 c=mix(vec3(.156,.012,.509),vec3(.82,.25,1.),.57*cell+flare);
      c+=vec3(.58,.56,.77)*smoothstep(.557,.92,edge);
      gl_FragColor=vec4(c,.432+.324*cell+.501*flare);
      #include <colorspace_fragment>
    }`
		});
	}
	function Ux(i) {
		i.define("outrider", P6(), 3, true, false, false);
		i.define("aster", I6(), 1, true, false, false);
		i.define("arbiter", D6(), 1, true, false, false);
		i.define("podField", new Zn(1, 20, 14), 3, L6(), false, false);
	}
	function Nx(i, e, t) {
		let n = i.t;
		if (i.rail.deck < .22) return;
		let s = Math.min(1, (i.rail.deck - .22) / .77);
		for (let r = -1; r <= 1; r++) {
			let a = (r === 0 ? 1.55 : 1.2) * s, o = n * .67 + r * 2.03;
			e.at("outrider", t + r * 8.94 + sinFn7(o) * 1.576, (r === 0 ? 10.58 : 8.5) + .88 * sinFn7(o * 2.14), -38 + iu(o) * 2.8, a, a, a, Math.PI + .23 * sinFn7(o), .26, -r * .28 + .211 * sinFn7(o));
		}
	}
	function zx(i, e) {
		let t = i.t;
		e.at("aster", 0, 4.28, -34.8, 1.12, 1.12, 1.12, .16, .133, t * .045);
		for (let n = 0; n < 16; n++) {
			let s = n % 2 ? 1 : -1, r = (t * 2.17 + n * 17) % 47 - 54, a = s * (10.57 + n % 4 * 1.6);
			e.at("debris", a, 2.42 + sinFn7(n * 3.6 + t * .31) * 6.47, r, .27 + n % 5 * .15, .67, .91, t * .29 + n, t * .47, 0, 5325686);
		}
	}
	function Ox(i, e, t) {
		e.origin(i.x, 3.87 + .238 * sinFn7(t * 2.34), -i.d, 1.07, -i.x * .029, .19, .029 * sinFn7(t * 2.3));
		e.child("arbiter", 0, 0, 0);
		e.child("light", 0, .33, 3.01, 0, 0, 0, 5.43, fc);
	}
	function Hx(i, e, t) {
		let n = 2.64 + .071 * sinFn7(t * 4 + i.x);
		e.at("podField", i.x, i.y + .52, -i.d + .01, n, n * .97, n);
		e.at("light", i.x, i.y + .52, -i.d, 3.06, 3.06, 3.06, 0, 0, 0, 14433279);
		for (let s = 0; s < 4; s++) {
			let r = t * 1.93 + s * 1.57, a = i.x + iu(r) * n, o = i.y + .52 + sinFn7(r) * n;
			e.at("spark", a, o, -i.d + .29, .127, .31, .13, 0, r, r, 16755455);
		}
	}
	var nu = Math.PI, halfPI = nu / 2, { sin: It, cos: cosFn2, abs: absFn4 } = Math, sidesLR5 = [-1, 1], colorA = 1581878, colorB = 1119523, colorK = 5795978, jp = 10268862, colorG = 14477038, Gx = 14100249, Wx = 8396578, B6 = 16737829, colorJ = 16757786, Yp = 1205725, $s = 1698303, Xp = 11010047, forwardAxis = [
		halfPI,
		0,
		0
	], upAxis2 = [
		0,
		0,
		halfPI
	];
	function F6() {
		let i = new W(), e = (t, n, s, r, a, o) => {
			i.fin([
				[
					-n,
					s,
					t
				],
				[
					-n,
					r - 1.05,
					t
				],
				[
					-n + .72,
					r - .21,
					t
				],
				[
					-n + 1.26,
					r,
					t
				],
				[
					n - 1.26,
					r,
					t
				],
				[
					n - .72,
					r - .21,
					t
				],
				[
					n,
					r - 1.05,
					t
				],
				[
					n,
					s,
					t
				]
			], o, [
				0,
				0,
				a
			]);
		};
		i.box([
			0,
			1.15,
			0
		], [
			4.7,
			.63,
			12.96
		], colorB, .14).box([
			0,
			1.86,
			0
		], [
			5.04,
			.54,
			13.12
		], 3218981, .11).box([
			0,
			2.03,
			0
		], [
			5.18,
			.16,
			13.18
		], 11905438, .13);
		e(-6.45, 2.38, 2.06, 5.88, 12.84, 7673116);
		e(-6.26, 2.41, 2.35, 5.8, 12.38, Gx);
		e(-3.8, 2.42, 3.96, 6.87, 7.03, 12198181);
		e(-3.43, 2.29, 5.24, 7.07, 6.26, 2368307);
		e(-3.26, 2.21, 5.4, 7.17, 5.97, 5919328);
		i.box([
			0,
			3.59,
			6.341
		], [
			4.64,
			2.38,
			.66
		], Wx, .18).box([
			0,
			3.775,
			6.714
		], [
			3.44,
			1.86,
			.21
		], colorB, .08).box([
			0,
			1.866,
			6.589
		], [
			4.89,
			.68,
			.534
		], colorK, .16).box([
			0,
			1.061,
			6.763
		], [
			2.07,
			.77,
			.827
		], colorB, .116).box([
			0,
			1.526,
			6.977
		], [
			1.16,
			.37,
			.866
		], jp, .12);
		for (let t = 0; t < 8; t++) i.box([
			0,
			3.029 + t * .202,
			6.873
		], [
			3.16,
			.091,
			.171
		], t % 2 ? 6903132 : colorK, .06);
		for (let t of sidesLR5) i.box([
			t * 1.16,
			5.062,
			6.41
		], [
			1.981,
			.92,
			.334
		], colorA, .135).box([
			t * 1.16,
			5.108,
			6.593
		], [
			1.781,
			.571,
			.135
		], 2377063, .146).box([
			t * 1.16,
			5.246,
			6.674
		], [
			1.51,
			.118,
			.07
		], 7443645).box([
			t * 1.953,
			3.947,
			6.681
		], [
			.699,
			.742,
			.353
		], 2235691, .147).tube([
			t * 1.953,
			3.971,
			6.905
		], .25, .179, 16748560, forwardAxis, .254, 12, 1.25).tube([
			t * 1.953,
			3.971,
			7.021
		], .199, .154, 16774828, forwardAxis, .187, 12, 2.12).box([
			t * 2.35,
			2.57,
			5.81
		], [
			.62,
			.519,
			2.25
		], 2497577, .09).box([
			t * 2.47,
			2.596,
			6.56
		], [
			.34,
			.303,
			.887
		], 16757018, .092, [
			0,
			0,
			0
		], 1.36);
		i.box([
			0,
			5.853,
			4.691
		], [
			3.44,
			1.43,
			3.07
		], 7345700, .18).box([
			0,
			5.99,
			6.249
		], [
			2.81,
			.743,
			.455
		], colorA, .139).box([
			0,
			6.029,
			6.508
		], [
			2.31,
			.265,
			.114
		], colorJ, .075, [
			0,
			0,
			0
		], 1.71).box([
			0,
			6.043,
			6.584
		], [
			1.89,
			.11,
			.042
		], 16772500, .115, [
			0,
			0,
			0
		], 2.11);
		for (let t = -1; t <= 1; t++) i.box([
			t * .423,
			3.833,
			6.987
		], [
			.239,
			.736,
			.19
		], colorJ, .13, [
			0,
			0,
			-.237
		]);
		i.box([
			0,
			6.98,
			-.13
		], [
			1.97,
			.71,
			5.52
		], 2367018, .13);
		i.box([
			0,
			7.36,
			-.48
		], [
			1.32,
			.14,
			3.24
		], colorK, .15);
		for (let t of sidesLR5) {
			let n = t * 2.43;
			i.box([
				n,
				4.02,
				-.15
			], [
				.17,
				2.91,
				12.38
			], 5247260, .06).box([
				n,
				2.42,
				-.16
			], [
				.25,
				.23,
				12.65
			], 14960166, .11).box([
				n,
				2.31,
				0
			], [
				.236,
				.11,
				12.5
			], 6825003).box([
				n,
				5.48,
				-.17
			], [
				.176,
				.23,
				12.43
			], 16738114, .13).box([
				n,
				5.65,
				-.21
			], [
				.116,
				.09,
				6.79
			], 3280663).box([
				t * 2.148,
				6,
				-.26
			], [
				.21,
				.71,
				6.21
			], 16398384, .1, [
				0,
				0,
				t * .59
			]).box([
				t * 1.98,
				6.34,
				-.08
			], [
				.211,
				.15,
				6.7
			], 7871270, .06, [
				0,
				0,
				t * .63
			]).box([
				t * 1.765,
				6.615,
				1.43
			], [
				.17,
				.554,
				2.29
			], 2168868, .13, [
				0,
				0,
				t * .69
			]).box([
				t * 1.797,
				6.655,
				1.43
			], [
				.18,
				.344,
				2.12
			], 16747539, .16, [
				0,
				0,
				t * .69
			], 1.8).box([
				t * 1.844,
				6.71,
				1.43
			], [
				.18,
				.151,
				1.81
			], 16773032, .13, [
				0,
				0,
				t * .69
			], 2).box([
				t * 1.72,
				6.656,
				-1.52
			], [
				.23,
				.571,
				2.84
			], 2168867, .1, [
				0,
				0,
				t * .71
			]);
			for (let s = 0; s < 8; s++) i.box([
				t * 1.81,
				6.724,
				-2.65 + .327 * s
			], [
				.143,
				.43,
				.105
			], 6574170, 0, [
				.31,
				0,
				t * .71
			]);
			for (let s of [
				-5.98,
				-3.19,
				3.08,
				5.97
			]) i.box([
				t * 2.52,
				2.38,
				s
			], [
				.32,
				.82,
				.32
			], 3480614, .13).tube([
				t * 2.69,
				2.37,
				s
			], .106, .13, 10127756, upAxis2, .12, 6).box([
				t * 2.29,
				5.69,
				s
			], [
				.36,
				.84,
				.176
			], 5510432, .06, [
				0,
				0,
				t * .512
			]);
			for (let s = 0; s < 6; s++) {
				let r = -5.3 + s * 2.11;
				i.box([
					t * 2.34,
					1.67,
					r
				], [
					.42,
					.53,
					1.73
				], 2301997, .1).box([
					t * 2.46,
					1.71,
					r
				], [
					.21,
					.19,
					1.28
				], 16353041, .08, [
					0,
					0,
					0
				], 1.25).box([
					t * 2.394,
					.71,
					r
				], [
					.19,
					.41,
					.51
				], 6636097, .11);
			}
		}
		return i.done();
	}
	function U6() {
		let i = new W(true);
		i.box([
			0,
			1.04,
			0
		], [
			4.39,
			.87,
			11.41
		], colorB, .09).box([
			0,
			1.52,
			0
		], [
			4.72,
			.49,
			11.92
		], colorA, .11).box([
			0,
			3.67,
			0
		], [
			4.65,
			4.31,
			11.55
		], 3218989, .08).box([
			0,
			5.52,
			0
		], [
			4.36,
			.94,
			11.21
		], 3813692, .19).box([
			0,
			3.41,
			0
		], [
			4.82,
			3.54,
			11.3
		], 7747884, .08).box([
			0,
			5.24,
			0
		], [
			4.91,
			.16,
			11.55
		], 14905641);
		for (let e of sidesLR5) {
			for (let t = -1; t <= 1; t++) {
				let n = t * 5.56;
				i.box([
					e * 2.423,
					3.4,
					n
				], [
					.34,
					3.97,
					.49
				], 2695214, .14).box([
					e * 2.605,
					3.4,
					n
				], [
					.093,
					3.35,
					.28
				], 15442742).box([
					e * 2.32,
					5.38,
					n
				], [
					.21,
					.65,
					.52
				], colorA, .1, [
					0,
					0,
					e * .38
				]).box([
					e * 2.41,
					1.71,
					n
				], [
					.37,
					.47,
					.52
				], 12811584);
			}
			i.box([
				e * 2.46,
				1.99,
				0
			], [
				.195,
				.14,
				11.52
			], colorJ);
			for (let t = -2; t <= 2; t++) {
				let n = t * 2.1;
				i.box([
					e * 2.3,
					1.11,
					n
				], [
					.38,
					.6,
					1.02
				], colorB, .16).box([
					e * 2.27,
					5.59,
					n
				], [
					.15,
					.322,
					1.66
				], 7227185).box([
					e * 2.31,
					5.63,
					n
				], [
					.18,
					.124,
					1.37
				], 16759365);
			}
		}
		return i.done();
	}
	function N6() {
		let i = new W(true);
		i.tube([
			0,
			0,
			0
		], .935, .5, colorB, upAxis2, .935, 16).tube([
			-.31,
			0,
			0
		], .87, .16, 9206136, upAxis2, .87, 16).tube([
			-.413,
			0,
			0
		], .736, .128, 2695728, upAxis2, .736, 16).tube([
			-.55,
			0,
			0
		], .331, .265, 9725014, upAxis2, .302, 10).tube([
			-.708,
			0,
			0
		], .205, .119, 4141623, upAxis2, .195, 8);
		for (let e = 0; e < 4; e++) i.box([
			-.489,
			0,
			0
		], [
			.111,
			1.428,
			.134
		], 5458259, 0, [
			e * nu / 4,
			0,
			0
		]);
		return i.tube([
			-.647,
			.477,
			0
		], .169, .3, 11573131, upAxis2, .16, 8), i.done();
	}
	function z6() {
		let i = new W();
		i.hoop([
			0,
			.53,
			0
		], .495, .153, 16758555, [
			0,
			0,
			0
		], 1.02, 24).hoop([
			0,
			.536,
			.098
		], .5, .073, 16772210, [
			0,
			0,
			0
		], 1.21, 24).box([
			0,
			-.27,
			0
		], [
			1.68,
			1.32,
			.68
		], 10506255, .16).box([
			0,
			-.2,
			.15
		], [
			1.66,
			1.24,
			.55
		], 16756228, .171).box([
			0,
			-.23,
			.42
		], [
			1.448,
			1.013,
			.085
		], 16764180, .14).box([
			0,
			.337,
			.412
		], [
			1.38,
			.085,
			.058
		], 16773522, .05, [
			0,
			0,
			0
		], 1.7).tube([
			0,
			-.113,
			.485
		], .197, .08, 4463884, forwardAxis, .197, 14).box([
			0,
			-.369,
			.478
		], [
			.21,
			.385,
			.091
		], 4463884);
		for (let e of sidesLR5) for (let t of [.102, -.545]) i.tube([
			e * .572,
			t,
			.484
		], .069, .067, 12014343, forwardAxis, .069, 6);
		return i.done();
	}
	function O6() {
		let i = new W();
		for (let e of sidesLR5) {
			i.box([
				e * 1.37,
				1.28,
				5.82
			], [
				3.16,
				1.85,
				.61
			], Yp, .14, [
				0,
				e * .28,
				0
			]).box([
				e * 1.43,
				1.64,
				6.175
			], [
				3.12,
				.25,
				.19
			], $s, .03, [
				0,
				e * .28,
				0
			], 1.52);
			for (let t = 0; t < 3; t++) i.bar([
				e * (.47 + t * .89),
				1.1,
				6.52 - t * .26
			], [
				e * (.47 + t * .89),
				1.1,
				7.98 - t * .42
			], .341, jp, .045, 6);
		}
		return i.done();
	}
	function H6() {
		let i = new W();
		i.box([
			0,
			0,
			0
		], [
			2.36,
			1.96,
			2
		], colorA, .12).box([
			0,
			0,
			0
		], [
			2.23,
			2.11,
			1.82
		], 1405334, .1);
		for (let e of sidesLR5) i.box([
			e * .86,
			0,
			0
		], [
			.26,
			2.15,
			2.12
		], colorG, .08).box([
			e * .86,
			0,
			1.075
		], [
			.28,
			.46,
			.09
		], colorJ);
		for (let e of [0, 1]) i.box([
			0,
			e * 1.08,
			1.07 * (1 - e)
		], [
			1.14,
			.32 + e * .01,
			e ? .32 : .14
		], Xp, .08, [
			0,
			0,
			0
		], 1.3).box([
			0,
			1.123 * e,
			1.08 * (1 - e)
		], [
			.32,
			e ? .122 : 1.14,
			e ? 1.21 : .11
		], Xp, .1, [
			0,
			0,
			0
		], 1.4);
		return i.done();
	}
	function V6() {
		let i = new W();
		i.box([
			0,
			.7,
			0
		], [
			2.14,
			.677,
			3.2
		], colorB, .14);
		i.box([
			0,
			1.18,
			.28
		], [
			2.16,
			1,
			2.94
		], Gx, .16).box([
			0,
			1.8,
			-.18
		], [
			1.91,
			.93,
			1.88
		], Wx, .2);
		i.box([
			0,
			1.85,
			.84
		], [
			1.72,
			.51,
			.14
		], colorA, .09).box([
			0,
			1.96,
			.935
		], [
			1.59,
			.127,
			.09
		], 16760375, .04);
		i.box([
			0,
			.81,
			1.81
		], [
			2.51,
			.46,
			.27
		], colorK, .13).box([
			0,
			.9,
			1.97
		], [
			1.29,
			.25,
			.1
		], colorB, .07);
		for (let e of sidesLR5) {
			for (let t of [-1, 1]) i.tube([
				e * 1.13,
				.65,
				t
			], .61, .48, colorA, upAxis2, .61, 10).tube([
				e * 1.381,
				.65,
				t
			], .34, .1, jp, upAxis2, .34, 8);
			i.box([
				e * .78,
				1.29,
				1.75
			], [
				.41,
				.22,
				.19
			], 16775267, 0, [
				0,
				0,
				0
			], 1.32).bar([
				e * .86,
				1.08,
				-1.1
			], [
				e * 1.45,
				2.42,
				.91
			], .187, colorK).bar([
				e * 1.45,
				2.42,
				.91
			], [
				e * 1.41,
				2.21,
				1.65
			], .15, colorJ, .03);
		}
		return i.done();
	}
	function G6() {
		let i = new W();
		i.box([
			0,
			0,
			.14
		], [
			2.18,
			1.59,
			2.22
		], colorB, .19).box([
			0,
			.56,
			.09
		], [
			2.21,
			.851,
			1.92
		], 606867, .18).tube([
			0,
			0,
			1.09
		], .927, 1.07, colorA, forwardAxis, .897, 10).tube([
			0,
			0,
			1.26
		], 1.085, .44, 16750105, forwardAxis, 1.01, 10).tube([
			0,
			0,
			1.49
		], 1.004, .16, 16767060, forwardAxis, .977, 10).tube([
			0,
			0,
			1.654
		], .876, .216, colorB, forwardAxis, .86, 10);
		for (let e = 0; e < 4; e++) {
			let t = (e - 1.5) * .643, n = e === 1 || e === 2 ? .16 : 0;
			i.box([
				t,
				.22 + n,
				-.94
			], [
				.62,
				1.65,
				1.361
			], 531529, .17).box([
				t,
				.554 + n,
				-1.079
			], [
				.597,
				1.23,
				1.23
			], 872107, .16).box([
				t,
				.98 + n,
				-.927
			], [
				.592,
				.686,
				1.29
			], 1534435, .168, [
				-.21,
				0,
				0
			]).box([
				t,
				1.206 + n,
				-1.29
			], [
				.546,
				.29,
				.344
			], colorG, .126, [
				-.21,
				0,
				0
			]).box([
				t,
				1.293 + n,
				-.573
			], [
				.359,
				.2,
				.198
			], e === 0 || e === 3 ? colorJ : 9690111, .14).box([
				t,
				-.432,
				-1.24
			], [
				.531,
				.67,
				.887
			], colorK, .168);
		}
		for (let e of sidesLR5) i.box([
			e * .52,
			.982,
			.458
		], [
			.963,
			.366,
			1.402
		], Yp, .18, [
			.13,
			0,
			0
		]).box([
			e * .517,
			1.176,
			.431
		], [
			.184,
			.045,
			.983
		], 3901951, .1, [
			.13,
			0,
			0
		]).box([
			e * 1.179,
			.263,
			.175
		], [
			.469,
			1.09,
			1.38
		], 1925318, .186).box([
			e * 1.389,
			.355,
			.166
		], [
			.121,
			.32,
			1.26
		], colorJ, .14);
		return i.box([
			1.1,
			-.53,
			-.61
		], [
			.86,
			.96,
			1.92
		], 1463741, .154, [
			.32,
			-.24,
			.14
		]), i.done();
	}
	function W6() {
		let i = new W();
		i.tube([
			0,
			0,
			.043
		], .67, 3.186, 2238531, forwardAxis, .718, 10).box([
			0,
			.089,
			0
		], [
			1.441,
			1.35,
			2.73
		], 931196, .16).box([
			0,
			.811,
			-.123
		], [
			1.161,
			.485,
			2.513
		], 1332430, .13).box([
			0,
			1.094,
			-.21
		], [
			.29,
			.142,
			1.948
		], 16759584, .082);
		for (let e of sidesLR5) i.box([
			e * .814,
			.12,
			-.488
		], [
			.364,
			1.48,
			1.52
		], colorG, .118).box([
			e * .794,
			.13,
			.79
		], [
			.487,
			1.38,
			.883
		], 1269699, .126).bar([
			e * .653,
			.854,
			-1.05
		], [
			e * .739,
			.88,
			.873
		], .163, 2372425, .149).box([
			e * .934,
			.39,
			.33
		], [
			.421,
			.512,
			1.48
		], colorJ, .18).box([
			e * .97,
			.56,
			.62
		], [
			.366,
			.33,
			.821
		], colorK, .14);
		for (let e of [-1.29, .54]) i.box([
			0,
			.656,
			e
		], [
			1.79,
			.481,
			.515
		], colorK, .144).box([
			0,
			.926,
			e
		], [
			1.682,
			.151,
			.458
		], colorG, .12).box([
			0,
			.95,
			e
		], [
			.84,
			.131,
			.277
		], colorJ);
		return i.box([
			0,
			.056,
			1.481
		], [
			1.74,
			1.561,
			1.031
		], colorA, .189).box([
			0,
			.437,
			1.727
		], [
			1.558,
			1.36,
			.853
		], Yp, .168).box([
			0,
			.68,
			2.106
		], [
			1.131,
			.413,
			.333
		], 3481107, .117).box([
			0,
			.658,
			2.303
		], [
			.756,
			.264,
			.114
		], 16756248, .103, [
			0,
			0,
			0
		], 1.5).box([
			0,
			.666,
			2.369
		], [
			.526,
			.144,
			.071
		], 16772231, .08, [
			0,
			0,
			0
		], 2).tube([
			0,
			-.151,
			2.34
		], .545, 1.431, colorK, forwardAxis, .454, 8).tube([
			0,
			-.151,
			2.634
		], .568, .463, 1054515, forwardAxis, .62, 8).tube([
			0,
			-.151,
			2.99
		], .511, .31, B6, forwardAxis, .49, 8).tube([
			0,
			-.151,
			3.184
		], .411, .137, 16763462, forwardAxis, .329, 8, 1.47), i.done();
	}
	function q6() {
		let i = new W(true);
		i.box([
			0,
			.583,
			0
		], [
			.621,
			.666,
			.524
		], 477882, .156).ball([
			0,
			1.092,
			0
		], [
			.469,
			.427,
			.476
		], 480962, [
			0,
			0,
			0
		], 1, 10).tube([
			0,
			1.044,
			0
		], .503, .182, colorB, [
			0,
			0,
			0
		], .487, 10).box([
			0,
			1.053,
			.501
		], [
			.487,
			.076,
			.04
		], $s).box([
			0,
			1.479,
			0
		], [
			.192,
			.12,
			.63
		], colorJ, .173).box([
			0,
			1.281,
			.368
		], [
			.178,
			.412,
			.146
		], colorJ, .15, [
			.512,
			0,
			0
		]).box([
			0,
			.643,
			.27
		], [
			.485,
			.47,
			.243
		], colorA, .17);
		for (let e of sidesLR5) i.box([
			e * .396,
			.614,
			-.122
		], [
			.269,
			.492,
			.46
		], colorJ, .16).tube([
			e * .468,
			1.045,
			0
		], .172, .127, colorJ, upAxis2, .159, 6).box([
			e * .228,
			.22,
			-.153
		], [
			.321,
			.36,
			.587
		], colorA);
		return i.done();
	}
	function X6() {
		let i = new W();
		i.ball([
			0,
			0,
			0
		], [
			1.053,
			.43,
			1.84
		], 472684, [
			0,
			0,
			0
		], 1, 12).ball([
			0,
			.165,
			-.32
		], [
			.765,
			.365,
			1.26
		], 102320).box([
			0,
			.353,
			.22
		], [
			.86,
			.224,
			1.98
		], 802922, .14).bar([
			0,
			0,
			1.16
		], [
			0,
			-.14,
			3.78
		], .21, 1490651, .038).fin([
			[
				0,
				-.13,
				3.98
			],
			[
				.517,
				.07,
				3.16
			],
			[
				0,
				0,
				3.4
			],
			[
				-.517,
				.07,
				3.16
			]
		], $s);
		for (let e of sidesLR5) i.bar([
			e * .39,
			0,
			-1.32
		], [
			e * .53,
			.228,
			-2.08
		], .157, colorJ, .04).ball([
			e * .68,
			.22,
			-.996
		], [
			.166,
			.101,
			.34
		], 16765229, [
			0,
			-e * .27,
			0
		], 2, 6).bar([
			e * .68,
			.22,
			.15
		], [
			e * .94,
			.18,
			1.12
		], .172, colorK, .33).tube([
			e * .94,
			.18,
			1.24
		], .243, .22, $s, forwardAxis, .22, 8, 1.8);
		return i.done();
	}
	function Vx(i) {
		let e = new W(), t = (n, s, r = 0) => {
			let a = .284 * It(n * 3.42) + .25 * n * n - .174 * s * s + .08 * It(s * 3.14), o = -1.157 + .51 * n + 2.17 * n * n, c = 1.03 - .331 * It(4.19 * n) + .194 * n;
			return [
				i * 2.706 * n,
				a + r,
				o * (1 - s) + c * s
			];
		};
		for (let n = 0; n < 6; n++) {
			let s = n / 6, r = (n + 1) / 6;
			e.fin([
				t(s, 0),
				t(r, 0),
				t(r, 1),
				t(s, 1)
			], 407155, [
				0,
				-.124,
				0
			]).fin([
				t(s, .18, .08),
				t(r, .18, .08),
				t(r, .93, .04),
				t(s, .93, .04)
			], n > 2 ? 36013 : 418967, [
				0,
				.039,
				0
			]).bar(t(s, .018, .067), t(r, .018, .067), .095, 2718657, .099, 5).bar(t(s, .955, .111), t(r, .955, .111), .055, Xp, .047, 5, 1.55);
			n > 0 && n < 5 && e.bar(t(s, .28, .132), t(r, .934, .118), .023, 7143423, .016, 5, 1.72);
		}
		return e.fin([
			[
				0,
				.21,
				-.88
			],
			[
				1.014 * i,
				.46,
				-.428
			],
			[
				1.741 * i,
				.41,
				.57
			],
			[
				.021 * i,
				.174,
				.218
			]
		], 1590936, [
			0,
			.144,
			0
		]).bar([
			0,
			.37,
			-.72
		], [
			1.064 * i,
			.603,
			-.367
		], .09, colorG, .046).bar([
			.16 * i,
			.41,
			.58
		], [
			.824 * i,
			.589,
			-.014
		], .105, colorJ, .123), e.done();
	}
	function qx(i) {
		let e = (t, n, s, r = false) => i.define(t, n, s, true, r, false);
		e("oreCar", U6(), 4);
		e("wheelset", N6(), 28);
		e("express", F6(), 1, true);
		i.define("skin", new Ct(1, 1), 5, Mf(true), false, false);
		e("crank", new W().box([
			0,
			0,
			0
		], [
			.125,
			.171,
			10.5
		], 9861481, .13).box([
			-.066,
			.044,
			0
		], [
			.083,
			.036,
			10.45
		], colorG).done(), 1);
		e("buckle", new W().box([
			0,
			0,
			0
		], [
			.38,
			2.06,
			1.95
		], 2300712, .13).box([
			-.22,
			.09,
			0
		], [
			.136,
			1.89,
			1.74
		], 7749674, .07).done(), 3);
		e("padlock", z6(), 4);
		e("medCase", H6(), 1);
		e("cowcatch", O6(), 1);
		e("hookCar", V6(), 3, true);
		e("fist", G6(), 2, true);
		e("sleeve", W6(), 2);
		e("skate", X6(), 3);
		e("wingPort", Vx(-1), 3);
		e("wingStar", Vx(1), 3);
		e("jockey", q6(), 12);
	}
	function j6(i, e, t, n, s) {
		let r = i.t, a = i.rail, o = -n, c = r - a.lockAt, l = -r * 13, h = ba(i), f = 1 + 1.13 * h, u = 1.343 - .144 * h, d = .029 * It(r * 19) - 2.11 * h;
		if (e.at("express", t, d, o, f, u, 1.31), e.at("skin", t - 2.549 * f, 3.968 * u + d, o - .21, 16.18, 2.688 * u, 1, -halfPI), e.at("light", t - 2.08 * f, 6.67 * u + d, o + 1.86, 2.4, 1.33, 1, 0, 0, 0, 16751383), h > 0) {
			for (let _ of sidesLR5) {
				let S = t + _ * 1.942 * f;
				e.at("light", S, 3.99 * u + d, o + 9.4, 2.41 * h, 1.72 * h, 1, 0, 0, 0, 16749841);
				e.at("tracer", t + _ * 1.168 * f, 5.236 * u + d, o + 8.81, 1.48 * f, .109 * h, .081, 0, 0, 0, 6553599);
			}
			for (let _ = -1; _ <= 1; _++) e.at("glow", t + .423 * _ * f, 3.824 * u + d, o + 9.261, .167 * h, .27 * h, .17 * h, 0, 0, -.23, 5832697);
		}
		if (h >= 1) return;
		for (let _ = 0; _ < 6; _++) {
			let S = o - 6.765 + _ * 2.706;
			e.at("wheelset", t - 2.21 * f, 1.213 + d, S, 1, 1.29, 1.29, 0, l);
		}
		e.at("crank", t - 2.21 * f - .812, 1.213 + d + .59 * cosFn2(l), o + .59 * It(l), 1, 1, 1.29);
		for (let _ = 0; _ < 4; _++) {
			let S = o - 14.78 - _ * 12.25;
			if (e.at("oreCar", t, d, S, 1, 1.21, 1), e.at("skin", t - 2.439, 4.27 + d, S, 11.15, 3.62, 1, -halfPI), !(_ > 1 && s)) for (let w = -2; w <= 2; w++) e.at("wheelset", t - 2.16, .814, S + w * 2.09, .87, .87, .87, 0, l);
		}
		for (let _ = 0; _ < 8; _++) {
			let S = (r * 2.12 + _ * .236) % 1, w = o + _ * 1.321 - 5.162;
			e.segment("tracer", t - 2.42, .16, w, t - 2.512 - S * .36, .148 + S * .38, w + S * .85, .035 * (1 - S), 16746513);
		}
		let m = Math.min(3, 6 - a.locks), g = !a.open, x = g ? clamp((a.nextLock - r) / 2.86, 0, 1) : 0, p = c > 0 && c < 1.08 ? 1 - Math.min(1, c / 1.08) ** 2 * (3 - 2 * Math.min(1, c / 1.08)) : 0, y = t - 3.042, v = 3.51 + d, b = o - 2.81 - 5.05 * p - 8.75 * x;
		for (let _ = 0; _ < m; _++) {
			let S = b - 5.05 * _, w = _ ? .845 : 1.213 + .047 * It(r * 5.1) - x * .371;
			e.at("buckle", t - 2.723, v, S);
			e.at("padlock", y, v, S, w, w, w, -.91, 0, .035 * It(r * 5));
			_ || (e.at("light", y - .22, v + .17, S + .31, 2.42, 2.6, 1, 0, 0, 0, a.guard ? 16725521 : g ? 5621247 : 16757248), a.guard && e.at("ring", y - .61, v, S + .45, 1.73, 1.72, 1.73, -.76, halfPI, 0, 16729913));
		}
		if (r - a.shot < .151 && m && c > .56) {
			let _ = (r - a.shot) / .151, S = y - .47 - i.x, w = b + 1.816, A = v - 1.62;
			for (let T = 0; T < 3; T++) {
				let M = clamp(_ * 1.63 - .29 * T, 0, .862), k = M + .138;
				e.segment("tracer", i.x + S * M, 1.62 + A * M, w * M - 1.47, i.x + S * k, 1.62 + A * k, w * k - 1.47, .089, 16764449);
			}
			e.at("light", y - .62, v, b + .47, 2.6, 2.6, 1, 0, 0, 0, 16761892);
			for (let T = 1; T <= 7; T++) {
				let M = It(T * 2.39), k = _ * .91;
				e.segment("tracer", y - .44 - k * .67, v + k * M, b + .38 + k * cosFn2(T * 2.39), y - .64 - k * .8, v + (k + .29) * M, b + .38 + (k + .26) * cosFn2(T * 2.39), .047 * (1 - _), T % 2 ? 16765739 : 16777130);
			}
		}
		if (!m) for (let _ = 0; _ < 5; _++) {
			let S = o - 2 - _ * 6;
			e.at("ring", t - 2.71, 4.14, S, .984, .946, .984, -1.159, halfPI, 0, 4915199);
			e.at("light", t - 2.96, 4.13, S, 2.88, 2.18, 1, 0, 0, 0, 648959);
		}
		if (c >= 0 && c < .69) {
			let _ = c / .69;
			e.at("padlock", y - 2.19 * _, v + 1.44 * It(nu * _) - _ * 2.56, o - .92 + 1.68 * _, 1 - _, 1 - _, 1 - _, _ * 6, _ * 4);
			for (let S = 0; S < 11; S++) {
				let w = S * 2.39, A = _ * (1.29 + .19 * S);
				e.at("debris", y - .43 - A * .62, v + It(w) * A - _ * _ * 1.42, o - 1 + cosFn2(w) * A, .125 * (1 - _), .25 * (1 - _), .112, w, _ * 6, w * 3, S % 3 ? colorJ : colorK);
			}
		}
	}
	function Xx(i, e, t) {
		if (!i.rail.on && i.rail.mode < 0) return;
		let n = i.rail, s = i.t, r = wx(i);
		if (r && i.round <= 7) j6(i, e, r.x, r.d, t);
		else if (r && i.round !== 7) {
			let { x: o, d: c, yaw: l, owned: h } = r, f = -c, u = .019 * It(s * 22);
			if (e.at("shadow", o, .04, f, 6.72, 1, 13, l), n.flight <= 0 && s - n.impact > Do) for (let m of sidesLR5) {
				let g = o + m * 1.727;
				e.at("tracer", g, -.51, f - 11, .15, .15, 34, l, 0, 0, 3176959);
				e.at("tracer", g, -.45, f - 11, .051, .11, 34, l, 0, 0, 7466495);
				e.at("light", g, .18, f + 3.47, 2.02, 1.17, 1.82, 0, 0, 0, 2267647);
			}
			if (e.origin(o, u, f, 1, l), e.child("express", 0, -.49, 0, 0, 0, 0, .827), h) {
				e.child("cowcatch", 0, 0, 0);
				for (let m = -1; m <= 1; m++) e.child("spark", m * .357, 2.67, 5.826, 0, s * 2, 0, .247, 6356991);
				e.child("ring", 0, 2.67, 5.826, 0, halfPI, 0, 1.07, $s);
			}
			let d = s * 14 % 6.283;
			for (let m of sidesLR5) {
				for (let v = 0; v < 5; v++) e.child("wheelset", m * 2.03, .82, -3.86 + v * 1.92, 0, d);
				e.child("light", m * 1.621, 2.801, 5.81, 0, 0, 0, 1.42, h ? $s : 16758323);
				let g = cosFn2(d) * .38, x = It(d) * .38, p = m * 2.51 * cosFn2(l) + x * It(l), y = f - m * 2.51 * It(l) + x * cosFn2(l);
				e.segment("tracer", o + p + 3.8 * It(l), .84 + g, y + 3.8 * cosFn2(l), o + p - 3.8 * It(l), .84 + g, y - 3.8 * cosFn2(l), .14, 12882536);
			}
		}
		if (i.round === 7 && n.deck < 1) {
			let o = 13.62 * n.deck;
			for (let c = 0; c < 4; c++) {
				let l = 2.31 + 1.653 * c - o;
				for (let h of sidesLR5) e.segment("tracer", l - .43, .33, .77 * h, l + .38, .33, 0, .184, c === Math.floor(n.arrival * 4) % 4 ? 16777215 : colorJ);
			}
			return;
		}
		if (i.round === 7 && !i.warning) {
			for (let o of i.enemies) if (o.trait >= 23 && o.age < 1.18) {
				let c = (o.trait === 24 ? 1.43 : .95) * (.79 + o.age * .23);
				e.at("ring", o.base, .165, -o.d, c, 1, c, 0, 0, 0, o.trait === 24 ? 16756022 : 16736327);
				e.segment("tracer", o.phase * 6.45, .48, -o.d, o.base, .14, -o.d, .076, 16757051);
			}
		}
		if (i.round === 8 && !i.boss && n.relays < 3 && i.t >= n.relayAt && !i.gate && !i.warning && (e.at("ring", n.relayX, .146, -3.14, 1.14, 1, 1.22, 0, 0, 0, 4782079), e.at("ring", n.relayX, .17, -3.14, .17 + n.hold, .1, .17 + n.hold, 0, 0, 0, 16768810)), i.round === 8 && i.boss && i.nodes && !i.warning && n.flight <= 0) {
			let o = n.anchorX, c = n.window ? 16766018 : 4456431;
			if (e.at("ring", o, .156, -3.42, 1.28, 1, 1.47, 0, 0, 0, c), n.charge > 0) for (let l of sidesLR5) e.segment("tracer", i.x + l * .34, .8, -.8, n.pull * 7.7, 1.84, -8, .09, c);
		}
		if (i.clearedRound || i.end) return;
		let a = !!i.warning || !!i.gate && i.gate.d < 12;
		if (n.mode === 3 && i.soldiers && n.cast > 0 && !a) {
			let o = 1 - n.cast / .84;
			for (let c = -2; c <= 2; c++) {
				let l = clamp(i.x + c * 1.48, -5.85, 5.85), h = 1 + o * 19;
				e.at("jockey", l, .21, -h, .86, .86, .86);
				e.segment("tracer", l, .41, -h + .5, l, .3, -h + 2, .14, colorJ);
			}
		}
		if (n.mode === 4 && !a) for (let o of sidesLR5) {
			let c = s * 3 + o, l = i.x + o * (1.9 + .33 * cosFn2(c)), h = 1.76 + It(c);
			e.at("jet", l, 2.04, -h, .55, .55, .55, o * .26, 0, .18 * It(c));
			n.cast > .29 && e.segment("tracer", l, 2.04, -h, n.strikeX, 1.4, -n.strikeD, .084, $s);
		}
		if (n.mode === 5 && n.cast > 0 && !a) for (let o of sidesLR5) e.at("jet", o * 3.56, 2.8, -32 * (1 - n.cast / 1.1), 1.25, 1.25, 1.25);
		if (n.mode === 6 && n.cast > 0 && !a) {
			let o = .84 + (1.1 - n.cast) * 6.1;
			e.at("ring", i.x, .23, -3, o, 1, o, 0, 0, 0, 6356923);
		}
		if (n.mode === 0 && n.lock > 0 && !a) {
			let o = n.focusX, c = n.focusD, l = .61 + .058 * It(s * 9);
			e.at("light", o, 3.12, -c, 2.31, 2.31, 2.31, 0, 0, 0, 16742673);
			for (let h of sidesLR5) for (let f of sidesLR5) e.segment("tracer", o + h * l, 3.12, -c, o, 3.12 + f * l, -c, .093, 16765995);
			e.at("light", o, 1.024, -c + .59, 2.12, 2.12, 2.12, 0, 0, 0, 16753943);
			for (let h = 1; h < Math.min(i.men, 13); h += 2) {
				let f = h + Math.floor(s * 10) % 2, u = i.squads[f], d = (s * 2.04 + h * .082) % 1;
				if (!u || d < .092) continue;
				let m = u.x, g = u.z, x = m + (o - m) * d, p = 1.1 + d * .37, y = g - (c + g) * d;
				absFn4(x - i.x) < 1.28 && absFn4(y) < 1.79 || (e.segment("tracer", x, p, y, x + (o - u.x) * .102, p + .02, y - (c + u.z) * .102, .086, 16764440), e.segment("tracer", x, p + .025, y, x + (o - u.x) * .083, p + .051, y - (c + u.z) * .083, .04, 16777149), d < .32 && e.at("light", m, 1.19, g - .994, 1.91, 1.91, 1.91, 0, 0, 0, 16757037));
			}
		}
		if (n.mode === 1) {
			let o = Hp(i);
			for (let c of sidesLR5) {
				let l = Sx(i, c), h = c * (.18 + .29 * l.k), f = l.x, u = l.y, d = l.d, m = l.scale;
				e.at("shadow", f, .063, -d, 3.5 * m, 1, 3.5 * m, h);
				let g = .563 - .224 * l.k;
				if (e.at("fist", f, u, -d, m * 1.082, m * 1.06, m, h, g, -c * .111), e.at("sleeve", f + It(h) * 2.91 * m, u - .466 * m, -d + 2.91 * cosFn2(h) * m, m * .94, m * .87, m, h, .132), a || e.at("light", f + It(h) * 5.09 * m, u + .026, -d + 5.09 * cosFn2(h) * m, 1.5, 1.5, 1, 0, 0, 0, 16741918), o > .11 && !a) for (let x = 0; x < 2; x++) {
					let p = f + c * (x ? .48 : -.56);
					e.segment("tracer", p, u, -d + 2.14, p + c * .84, 1, -d + 4.8 + 1.2 * o, .106, $s);
				}
			}
			if (!a && n.cast > 0 && n.cast < .74) {
				let c = (.74 - n.cast) / .74;
				e.at("ring", n.strikeX, .091, -n.strikeD, 1 + 4.5 * c, 1, .85 + 3.13 * c, 0, 0, 0, 16756279);
				for (let l = 0; l < 14; l++) {
					let h = l * 2.39;
					e.at("debris", n.strikeX + cosFn2(h) * c * 5.41, .43 + It(c * nu) * (1.64 + .46 * (l % 4)), -n.strikeD + It(h) * c * 3, .15 * (1 - c), .49 * (1 - c), .24, c * 6, h + c * 9, 0, l % 2 ? colorJ : colorK);
				}
			}
		}
		if (n.mode === 2) for (let o = 0; o < 3; o++) {
			let c = Tx(i, o), l = c.x, h = c.y, f = c.d, u = c.scale;
			if (absFn4(i.x - l) < 1.38 && absFn4(f) < 2.25) continue;
			let d = .299 * It(s * 5.81 + o * 1.92) - .141;
			e.at("shadow", l, .033, -f, 6.88 * u, 1, 2.98 * u, c.yaw);
			e.origin(l, h, -f, u, c.yaw, .035 * cosFn2(s * 5 + o), c.roll);
			e.child("skate", 0, 0, 0);
			e.child("wingPort", -.65, 0, 0, 0, 0, -d);
			e.child("wingStar", .65, 0, 0, 0, 0, d);
			for (let m = 0; m < Math.min(4, i.soldiers - 4 * o); m++) e.child("jockey", m % 2 ? .441 : -.441, .371, m > 1 ? .483 : -.483, 0, -.1, 0, .881);
			if (!a) for (let m of sidesLR5) {
				e.child("light", m * .94, .18, 1.4, 0, 0, 0, 1.3, $s);
				let g = l + cosFn2(c.yaw) * m * .94 * u + It(c.yaw) * 1.36 * u, x = h + .18, p = -f + cosFn2(c.yaw) * 1.36 * u - It(c.yaw) * m * .94 * u;
				for (let y = 1; y <= 6; y++) {
					let v = y / 6, b = (1.36 + v * (3.36 + 4.86 * c.lift)) * u, _ = (m * (.926 - .62 * v) + .94 * It(5.72 * v - s * 4.173 + o) * v) * u, S = l + It(c.yaw) * b + cosFn2(c.yaw) * _, w = h + .18 + It(4 * v) * .177 - v * .42, A = -f + cosFn2(c.yaw) * b - It(c.yaw) * _;
					(absFn4(S - i.x) > 1.49 || absFn4(A) > 1.74) && e.segment("tracer", g, x, p, S, w, A, (.034 + .157 * (1 - v)) * u, y < 3 ? 11403263 : 1499118);
					g = S;
					x = w;
					p = A;
				}
			}
		}
	}
	var wa = 27, jx = [
		["贯星靶场", "对准靶心连续开火"],
		["分翼夺旗", "左右夺旗，最后回中"],
		["蓄势震击", "横移后在亮圈停稳"],
		["跃迁追捕", "追上巡游的机械兽"],
		["旋刃交接", "跟随折返的飞刃"],
		["坐标引导", "依次点亮三处坐标"],
		["脉冲回收", "接住向内收缩的光环"],
		["救援护航", "护送青色补给机"],
		["遗失物资", "收回散落的物资"],
		["补给接力", "向另一侧转运补给"]
	];
	function Yx(i, e, t) {
		if (i.round < 10 || i.round % 2 && i.round < 21) return;
		let n = t.filter((o) => o > 20 && e.bossAt - o > 26 && e.incidents.every((c) => Math.abs(c.time - o) > 8));
		if (!n.length) return;
		let s = seededRng(i.seed ^ Math.imul(i.round, 328091)), r = n[Math.floor(s() * n.length)] + .41, a = (s() < .5 ? -1 : 1) * 3.48;
		e.incidents.push({
			kind: wa,
			time: r,
			end: r + 7.78,
			x: a,
			offer: 7 + Math.floor(s() * 3)
		});
	}
	var su = class {
		constructor() {
			this.side = 0;
			this.task = -1;
			this.progress = 0;
			this.title = "";
			this.tip = "";
			this.target = 0;
			this.reward = 0;
			this.selected = 0;
			this.until = 0;
			this.count = 0;
			this.charge = 0;
			this.last = 0;
		}
		begin() {
			this.side = this.progress = this.count = this.charge = this.last = 0;
			this.task = -1;
			this.title = "战地岔路";
			this.tip = "← 增幅挑战　救援补给 →";
			this.target = -3.4;
		}
		step(e, t) {
			if (e.t >= t.end) {
				e.incident = undefined;
				return;
			}
			if (e.warning) return;
			if (this.task < 0) {
				let u = e.t - t.time;
				if (u > 2.67) {
					e.incident = undefined;
					return;
				}
				let d = Math.abs(e.x) > 1.87 ? Math.sign(e.x) : 0;
				if (d !== this.side && (this.progress = 0, this.side = d), !d || u < .54 || (this.progress = Math.min(1, this.progress + simStep / .33), this.progress < 1)) return;
				this.task = d < 0 ? buildSlots.indexOf(e.mastery.main) : t.offer;
				this.title = jx[this.task][0];
				this.tip = jx[this.task][1];
				this.progress = 0;
				this.last = e.volley;
				this.selected = e.t;
				this.until = e.t + .4;
				e.fx("loot", e.x, 3, .5, .85, 6814463);
			}
			let n = e.t - this.selected, s = 1 + Math.min(.26, Math.floor(e.round / 20) * .046), r = t.x, a = n * s, o = this.count, c = 1, l = .37, h = 1.39;
			switch (this.task) {
				case 0:
					this.target = o ? r : -r;
					c = 2;
					break;
				case 1:
					this.target = o === 2 ? 0 : o ? -4.21 : 4.21;
					c = 3;
					l = .24;
					break;
				case 2:
					this.target = o ? r : -r;
					c = 2;
					l = .45;
					break;
				case 3:
					this.target = r * Math.sin(a * 1.27) * 1.17;
					l = 1.86;
					h = 1.67;
					break;
				case 4:
					this.target = r * Math.cos(a * .92);
					l = 1.66;
					break;
				case 5:
					this.target = o === 1 ? 0 : o ? -r : r;
					c = 3;
					l = .31;
					break;
				case 6:
					this.target = (o ? -1 : 1) * r * (.68 + .38 * Math.cos(a * 1.68));
					c = 2;
					l = .55;
					break;
				case 7:
					this.target = r * .83 * Math.sin(.77 * a);
					l = 1.46;
					h = 1.7;
					break;
				case 8:
					this.target = o ? r : 0;
					c = 2;
					l = .17;
					h = 1.61;
					break;
				default:
					this.target = o ? r : -r;
					c = 2;
					l = .22;
			}
			if (Math.abs(this.target - e.x) < h && e.t >= this.until ? this.task === 0 ? this.charge += (e.volley - this.last) / Math.max(2, Math.round(.5 / e.reload)) : (this.task !== 2 || Math.abs(e.steer.v) < 3.5) && (this.charge += simStep / l) : this.charge = Math.max(0, this.charge - .11 * simStep), this.last = e.volley, this.progress = clamp((o + this.charge) / c, 0, 1), this.charge < 1) return;
			if (this.charge = 0, this.until = e.t + .1, ++this.count < c) {
				e.fx("loot", this.target, 4, .4, 1, 5505001);
				return;
			}
			let f = this.task < 7;
			this.reward = f ? 1 : 2;
			e.incident = undefined;
			e.sector.wins++;
			e.sector.credits++;
			e.late.completed++;
			e.fx("shock", this.target, 5, 1, 2.28, f ? 16763447 : 5636068);
			f ? (e.coreCount++, e.overdrive = Math.max(e.overdrive, 5), e.fx("rank", e.x, 1, 1, 1, 16768594, "猎标 · 本段对强敌 +25%")) : (e.heal(e.maxHP * .21), e.addArmor(2), e.surgeCD = 0, e.charge(100), e.fx("rank", e.x, 1, 1, 1, 7340004, "补给 · 回血补甲，支援就绪"));
		}
	};
	var Kp = [
		"铁壁督军",
		"裂巢母舰",
		"双子猎手",
		"补给空投",
		"装甲车队",
		"蜂群突袭",
		"补给接力"
	], gateChance = .48, Sa = .5, uc = 1.53;
	function Kx(i, e, t, n, s, r) {
		let a = [];
		if (e < 6) return a;
		let o = seededRng(i ^ Math.imul(392407, e)), c = n.mode === "reward", l = n.mode === "surge" || n.mode === "summit", h = e < 9 ? 0 : e < 13 ? 1 : e < 20 ? 2 : e < 32 ? 3 : 4, f = [];
		for (let y = 1; y < s.length - 1; y++) s[y + 1].time - s[y].time > 8 && f.push(y);
		let u = Math.min(f.length, e === 6 ? 3 : e < 9 ? 4 : 5 + Math.min(3, h - 1) + Number(l)), d = false, m = Math.floor(o() * 3), g = o() < .5 ? 1 : -1;
		for (let y = 0; y < u; y++) {
			let v = Math.min(f.length - 1, Math.floor((y + .33 + o() * .35) * f.length / u)), b = s[f[v]].time + 2.26, _ = y % 2 === 0 ? (m + Math.floor(y / 2) * g + 9) % 3 : 3 + (e + m + Math.floor(y / 2)) % 3;
			e === 6 && (_ = [
				0,
				3,
				4
			][y]);
			e === 7 && (_ = [
				5,
				1,
				4,
				2
			][y]);
			c && (y === 1 || y === u - 1) && (_ = 3);
			e >= 21 && _ === 3 && !d && (_ = 6, d = true);
			let S = (o() < .5 ? -1 : 1) * (_ === 3 || _ === 6 ? 3.7 : 3.15), w = _ === 6 ? e >= 32 ? 2 : 1 : 0;
			a.push({
				time: b,
				kind: _,
				x: S,
				left: w,
				end: b + (_ === 3 ? 4.62 : _ === 6 ? 6.14 - 2.25 * w : 6.14)
			});
		}
		if (e >= 15) {
			let y = a.filter((S) => S.kind !== 6), v = seededRng(i ^ Math.imul(8641, e)), b = a.filter((S) => S.kind < 3).length, _ = 0;
			for (let S = y.length - 1; S >= 0 && _ < 4; S--) {
				let w = Math.floor(v() * (S + 1)), A = y[w];
				if (y[w] = y[S], A.kind < 3) {
					if (b <= 2) continue;
					b--;
				}
				A.offer = _++;
			}
		}
		let x = 0, p = 0;
		for (let y = 0; y < s.length - 1; y++) {
			let v = s[y].time, b = s[y + 1].time - v, _ = a[p]?.time === v + 2.26 ? a[p++] : undefined, S = y / (s.length - 1), w = t * n.unit * (30 + 55 * S) * (1 + .15 * h);
			for (let A = 0; A < (b > 8 ? 2 : 1); A++, x++) {
				let T = v + A * 5.91, M = o() < .5 ? -1 : 1, k = (x + e + m) % 4, I = e >= 9 ? 3 : 2;
				for (let B = 0; B < I; B++) {
					let D = T + [
						1.36,
						2.79,
						4.47
					][B] + o() * .15, L = _ && D > _.time - .4 && D < _.end - .12, F = L && e >= 18 && _.kind < 3 && B !== 1, q = L && (_.kind === 4 || _.kind === 5) || F, U = 3 + Math.floor(h * .64) + Number(l) + Number(c) + +!!q * 3, J = B === 1 && (q || x % (c ? 4 : l ? 2 : 3) === 0), ie = q ? _.kind === 5 || F && A === 0 ? 3 : 1 : k;
					for (let fe = 0; fe < U; fe++) {
						let ce = fe / (U - 1), Ne = M * (B % 2 ? -1 : 1), ut = ie === 0 ? (ce - .5) * 9.6 : ie === 1 ? Ne * (2.65 + (ce - .5) * 4.55) : ie === 2 ? (fe % 2 ? 1 : -1) * (4.88 - ce * 3.1) : Ne * (4.5 - ce * 8.6), Ae = J && fe === U >> 1, j = 18.8 + Math.abs(.5 - ce) * 4.7 + 1.3 * (fe % 2), H = ce * (h >= 2 ? .89 : .7), Z = D + H, he = s[y + 1].time - Z - Sa, Me = Ae ? 6.6 : 8.8 + o() * 2.6;
						he > 0 && he * Me > j - 14.1 && he * Me < j + 6.1 && (Me = (j - 14.1) / he);
						let Se = Ae ? "elite" : ie === 3 ? "drone" : ie === 2 ? "skitter" : ie === 1 && fe % 2 ? "tank" : "grunt", $e = Ae ? [
							1,
							3,
							5,
							6,
							7
						][(x + m) % 5] : Se === "drone" ? 10 : Se === "skitter" ? 8 : Se === "tank" ? 9 : 0, C = !c && fe === U >> 1 && (!!q || Ae || h >= 2 && B === 0 && x % 3 === 1);
						r.push({
							kind: Se,
							t: Z,
							d: j,
							speed: Me,
							x: clamp(ut, -5.33, 5.33),
							hp: Math.ceil(w * (Ae ? 18 : Se === "tank" ? 3.3 : 1.55)),
							pattern: ie === 3 ? 3 : ie === 2 ? 1 : 0,
							phase: o() * 6.28,
							trait: $e,
							aggressive: C,
							drop: true
						});
					}
				}
			}
		}
		return a;
	}
	var Y6 = [
		66e4,
		21e5,
		37e5
	], K6 = [
		1.35,
		2.4,
		3
	], Z6 = [
		1,
		.91,
		.8,
		.7
	];
	function Zx(i, e, t, n, s, r) {
		let a = Math.max(1, i * e);
		if (s) {
			let l = Math.min(Math.sqrt(Y6[n] / a), K6[n]), h = Math.min(l, Math.max(1, t)), f = Math.min(h, l * Z6[3]);
			return Math.max(f, h * r);
		}
		let o = [
			92e4,
			205e4,
			41e5
		][n];
		return Math.min(Math.sqrt(o / a), n === 0 ? 1.15 : n === 1 ? 1.6 : 2.1, Math.max(1, t) * (n === 2 ? 1.16 : 1)) * r;
	}
	var { sin: sinFn4, cos: Qp, PI: ru, abs: Jx } = Math, Zp = [-1, 1], Jp = 695984, $p = 9120980, dc = 16730824, pc = 16747046;
	function $x(i) {
		let e = (p, y, v = 68) => i.define(p, y.done(), v, true, true, true), t = (p, y, v, b = 0) => p.box([
			0,
			b,
			y
		], [
			.51,
			.24,
			.14
		], ue, .21).box([
			0,
			b,
			y + .072
		], [
			.36,
			.075,
			.079
		], v, .12, [
			0,
			0,
			0
		], 2.1);
		function n(p, y) {
			let v = new W().bar([
				-.24,
				0,
				0
			], [
				.24,
				0,
				0
			], .47, ue, .47, 12);
			for (let b = 0; b < 10; b++) {
				let _ = b * ru * .2;
				v.box([
					0,
					.46 * Qp(_),
					.46 * sinFn4(_)
				], [
					.43,
					.117,
					.185
				], b % 2 ? ee : p, .07, [
					_,
					0,
					0
				]);
			}
			for (let b of Zp) v.hoop([
				.235 * b,
				0,
				0
			], .282, .055, y, [
				0,
				ru * .5,
				0
			], 1.7, 12);
			return v;
		}
		e("cycler", n(pc, te));
		e("iceWheel", n(Jp, Le));
		let s = t(new W().box([
			0,
			.15,
			0
		], [
			.84,
			.34,
			.61
		], pc, .21), .29, qe, .09), r = new W(), a = new W().ball([
			0,
			0,
			-.08
		], [
			.51,
			.415,
			.51
		], $p, [
			0,
			0,
			0
		], 1, 8), o = new W().box([
			0,
			-.05,
			-.05
		], [
			.94,
			.52,
			.89
		], ue, .21), c = new W().bar([
			0,
			0,
			-.57
		], [
			0,
			0,
			.39
		], .25, qe, .135, 6), l = new W().ball([
			0,
			0,
			0
		], [
			.351,
			.222,
			.58
		], $p, [
			0,
			0,
			0
		], 1, 8), h = new W();
		for (let p of Zp) {
			s.box([
				p * .41,
				.09,
				0
			], [
				.124,
				.52,
				.41
			], pc, .13, [
				0,
				0,
				-p * .22
			]);
			r.bar([
				p * .24,
				.04,
				0
			], [
				p * .67,
				.05,
				.13
			], .078, ee, .064, 6).box([
				p * .63,
				.09,
				.34
			], [
				.246,
				.266,
				.49
			], ji, .2, [
				0,
				p * .23,
				0
			]).bar([
				p * .64,
				.151,
				.46
			], [
				p * .52,
				.14,
				.74
			], .12, te, .014, 5);
			for (let y of [
				-.3,
				.05,
				.35
			]) r.bar([
				p * .29,
				0,
				y
			], [
				p * .57,
				-.33,
				y + .116
			], .076, ue, .042, 5);
			a.box([
				p * .21,
				.31,
				-.16
			], [
				.286,
				.142,
				.54
			], qe, .17, [
				-.26,
				0,
				-p * .42
			]);
			o.box([
				p * .303,
				.22,
				.023
			], [
				.586,
				.53,
				.87
			], Jp, .184, [
				.15,
				0,
				-p * .42
			]).box([
				p * .32,
				.27,
				.436
			], [
				.389,
				.064,
				.069
			], Le, .042, [
				0,
				0,
				-p * .42
			], 1.75).bar([
				p * .31,
				.3,
				.32
			], [
				p * .35,
				.78,
				.64
			], .084, te, .017, 5);
			c.fin([
				[
					p * .106,
					0,
					.26
				],
				[
					p * .78,
					0,
					-.41
				],
				[
					p * .12,
					0,
					-.23
				]
			], xi, [
				0,
				.115,
				0
			]).bar([
				p * .52,
				.03,
				-.54
			], [
				p * .42,
				.06,
				-.15
			], .067, te, .081, 6, 1.5);
			l.fin([
				[
					p * .07,
					.02,
					.46
				],
				[
					p * 1.13,
					.17,
					-.3
				],
				[
					p * .29,
					0,
					-.35
				]
			], ji, [
				0,
				.09,
				.015
			]).bar([
				p * .11,
				.114,
				.427
			], [
				p * 1.12,
				.25,
				-.3
			], .047, dc, .033, 5, 2);
			h.bar([
				p * .22,
				0,
				-.35
			], [
				p * .45,
				.22,
				-.64
			], .093, ue, .07, 5);
		}
		e("cyclops", s);
		e("redCrab", t(a, .389, te));
		e("crabLegs", r, 92);
		e("emerald", t(o, .4, Xt, -.073));
		e("needle", t(c, .33, te));
		e("manta", t(l, .45, dc));
		e("stinger", h.bar([
			0,
			0,
			-.33
		], [
			0,
			.63,
			-.67
		], .122, ee, .085, 6).bar([
			0,
			.63,
			-.67
		], [
			0,
			.94,
			-.33
		], .106, ji, .14, 6).bar([
			0,
			.94,
			-.33
		], [
			0,
			.82,
			.1
		], .125, dc, .025, 6, 1.9));
		let f = new W().box([
			0,
			-.56,
			0
		], [
			.88,
			.39,
			.76
		], ue, .16).bar([
			0,
			-.45,
			0
		], [
			0,
			.52,
			0
		], .22, ee, .145, 7).ball([
			0,
			.56,
			0
		], [
			.295,
			.295,
			.295
		], Le, [
			0,
			0,
			0
		], 1.86, 8);
		for (let p = -1; p < 2; p++) f.hoop([
			0,
			.23 + p * .27,
			0
		], .334, .068, p ? ji : te, [
			ru / 2,
			0,
			0
		], 1.35, 12);
		e("teslaTower", f);
		let u = new W().box([
			0,
			0,
			0
		], [
			1.03,
			.77,
			.99
		], xi, .23).bar([
			0,
			.18,
			.4
		], [
			0,
			.53,
			1.02
		], .18, pc, .023, 6, 1.72), d = new W().ball([
			0,
			0,
			0
		], [
			.46,
			.251,
			.44
		], $p, [
			0,
			0,
			0
		], 1, 8), m = new W().bar([
			0,
			-.28,
			0
		], [
			0,
			.26,
			0
		], .07, dc, .16, 6), g = new W().box([
			0,
			.06,
			0
		], [
			.77,
			1.13,
			.72
		], se, .19).ball([
			0,
			.14,
			.37
		], [
			.204,
			.204,
			.111
		], te, [
			0,
			0,
			0
		], 2.13, 8).box([
			0,
			.74,
			.01
		], [
			.57,
			.481,
			.63
		], xi, .165);
		for (let p of Zp) u.bar([
			p * .379,
			.24,
			.22
		], [
			p * .61,
			.705,
			.39
		], .133, te, .012, 6).box([
			p * .49,
			.03,
			-.14
		], [
			.225,
			.54,
			.79
		], ue, .19), d.box([
			p * .48,
			.022,
			-.11
		], [
			.3,
			.32,
			.87
		], Jp, .21, [
			.1,
			0,
			-p * .18
		]).bar([
			p * .48,
			.06,
			.29
		], [
			p * .48,
			.06,
			.58
		], .13, Le, .07, 7, 2.2), m.fin([
			[
				0,
				0,
				0
			],
			[
				p * .94,
				.697,
				-.12
			],
			[
				p * .63,
				.055,
				.01
			]
		], ji, [
			0,
			.015,
			.105
		]).fin([
			[
				0,
				.011,
				0
			],
			[
				p * .67,
				-.39,
				-.08
			],
			[
				p * .445,
				.092,
				-.03
			]
		], dc, [
			0,
			0,
			.09
		]).ball([
			p * .572,
			.289,
			.03
		], [
			.105,
			.138,
			.069
		], Le, [
			0,
			0,
			0
		], 1.87, 6), g.box([
			p * .534,
			.333,
			0
		], [
			.596,
			.525,
			.69
		], Xt, .2, [
			0,
			0,
			-p * .22
		]).box([
			p * .65,
			-.09,
			.136
		], [
			.491,
			.673,
			.72
		], ee, .192, [
			.11,
			0,
			0
		]).box([
			p * .284,
			-.59,
			0
		], [
			.408,
			.58,
			.52
		], xi, .14).bar([
			p * .181,
			.808,
			0
		], [
			p * .371,
			1.18,
			.12
		], .082, te, .013, 6);
		e("rammer", t(u, .48, te));
		e("cruiser", t(d, .385, Le));
		e("butterfly", t(m, .1, ae));
		e("colossus", t(g, .31, te, .74));
		let x = new W().hoop([
			0,
			0,
			0
		], .59, .072, pc, [
			0,
			0,
			0
		], 1.64);
		for (let p = 0; p < 6; p++) {
			let y = p * ru / 3;
			x.box([
				.6 * Qp(y),
				.6 * sinFn4(y),
				0
			], [
				.23,
				.149,
				.142
			], p % 2 ? ae : te, .19, [
				0,
				0,
				y
			], 1.41);
		}
		e("sunShield", x, 36);
	}
	function Qx(i, e, t, n, s, r) {
		let a = e.trait, o = e.elite ? 1.85 : e.kind === "tank" ? 1.24 : e.kind === "grunt" ? .94 : 1, c = s * 8.3 + e.phase, l = -n, h = a === 11 || a === 17 || a === 18 || a === 19 ? e.y : a === 10 ? e.kind === "drone" ? e.y : 1.03 + .1 * sinFn4(c) : (a === 13 ? .79 : a === 20 ? .9 : a === 14 || a === 8 ? .51 : .49) * o;
		switch (i.origin(t, h, l, o, .054 * e.dx, 0, (a === 19 || a === 11 || a === 10 ? .25 : .041) * sinFn4(c * .48)), (a === 9 || a === 12 || a === 15 || a === 16) && i.child("crabLegs", 0, -.082, .018, 0, 0, sinFn4(c) * .14, a === 15 ? .93 : 1, r), a) {
			case 8:
			case 14:
				i.child(a === 8 ? "cycler" : "iceWheel", 0, 0, 0, 0, c * 1.63, 0, 1, r);
				i.child("cyclops", 0, .37, -.06, 0, 0, 0, a === 8 ? 1 : 1.15, a === 14 ? Le : r);
				break;
			case 9:
			case 16:
				i.child("redCrab", 0, .063 * sinFn4(c), 0, 0, 0, 0, 1, r);
				a === 16 && i.child("stinger", 0, .14, 0, .27 * Qp(c), sinFn4(c) * .1);
				break;
			case 10:
				i.child("needle", 0, 0, 0, 0, -.08, 0, .88, r);
				break;
			case 11:
				i.child("manta", 0, 0, 0, 0, .12 * sinFn4(c), 0, 1.09, r);
				break;
			case 12:
				i.child("emerald", 0, 0, 0, 0, .063 * sinFn4(c), 0, 1, r);
				break;
			case 13:
				i.child("teslaTower", 0, 0, 0, c * .33, 0, 0, 1, r);
				break;
			case 15:
				i.child("rammer", 0, .143 * Jx(sinFn4(c)), 0, 0, -.08, 0, .94, r);
				break;
			case 17:
				i.child("sunShield", 0, 0, .21, 0, 0, c * .41);
				i.child("needle", 0, 0, 0, 0, 0, 0, .74, r);
				break;
			case 18:
				i.child("cruiser", 0, 0, 0, 0, .085 * sinFn4(c), 0, 1, r);
				break;
			case 19:
				i.child("butterfly", 0, 0, 0, .55 * sinFn4(c), 0, 0, 1, r);
				break;
			case 20:
				i.child("colossus", 0, .07 * Jx(sinFn4(c)), 0, .18 * sinFn4(c * .76), 0, .05 * sinFn4(c), 1, r);
				i.child("sunShield", 0, .138, .43, 0, 0, c * .25, .55);
				break;
		}
	}
	var { sin: sinFn3, cos: cosFn5, min: au } = Math;
	function tg(i) {
		let e = (h, f, u = 20) => i.define(h, f.done(), u, true, false, false), t = new W().box([
			0,
			0,
			0
		], [
			.099,
			.155,
			.636
		], 1585494, .18).box([
			0,
			.03,
			-.231
		], [
			.115,
			.091,
			.413
		], te, .12, [
			0,
			0,
			0
		], 1.55).box([
			0,
			.018,
			-.469
		], [
			.06,
			.082,
			.137
		], ae, .09, [
			0,
			0,
			0
		], 2.4);
		e("crownBarrel", t);
		e("phoenixWing", new W().fin([
			[
				.05,
				0,
				0
			],
			[
				.42,
				.175,
				0
			],
			[
				.236,
				-.01,
				0
			],
			[
				.14,
				-.055,
				0
			]
		], te, [
			0,
			0,
			.054
		], 1.7).bar([
			.065,
			-.023,
			0
		], [
			.288,
			-.068,
			0
		], .042, qe, .022, 5, 1.52), 70);
		e("columnHalo", new W().hoop([
			0,
			0,
			0
		], .25, .037, te, [
			1.57,
			0,
			0
		], 1.82, 9), 28);
		e("unitHalo", new W().hoop([
			0,
			0,
			0
		], .254, .034, te, [
			1.57,
			0,
			0
		], 1.9), 36);
		let n = new W().box([
			0,
			0,
			0
		], [
			1.19,
			1.23,
			.23
		], 2258059, .19).box([
			0,
			0,
			.09
		], [
			1.035,
			.92,
			.187
		], 4375244, .11).box([
			0,
			.055,
			.19
		], [
			.877,
			.102,
			.078
		], Le, .07, [
			0,
			0,
			0
		], 2).box([
			0,
			.052,
			.193
		], [
			.097,
			.85,
			.08
		], ae, .12);
		e("ward", n);
		let s = new W();
		for (let h of [
			-1,
			0,
			1
		]) s.ball([
			h * .314,
			.12 - .18 * au(1, h * h),
			.05
		], [
			.254,
			.331,
			.286
		], 15618526, [
			0,
			0,
			0
		], 1.02, 8).box([
			h * .31,
			.181,
			.275
		], [
			.079,
			.202,
			.044
		], 16759286);
		e("eggs", s);
		let r = new W().box([
			0,
			0,
			0
		], [
			.58,
			.58,
			.206
		], 480055, .19).box([
			0,
			0,
			.142
		], [
			.44,
			.145,
			.058
		], 8257444, .06, [
			0,
			0,
			0
		], 1.83).box([
			0,
			0,
			.146
		], [
			.145,
			.44,
			.06
		], 8257444, .06, [
			0,
			0,
			0
		], 1.83);
		e("heart", r, 44);
		let a = new W(), o = new W(), c = new W(), l = new W();
		for (let h of [-1, 1]) a.box([
			.521 * h,
			0,
			0
		], [
			.292,
			.341,
			.778
		], ji, .13, [
			.28,
			0,
			0
		]).ball([
			.523 * h,
			-.14,
			.351
		], [
			.15,
			.144,
			.15
		], 16749310), o.bar([
			.24 * h,
			0,
			.018
		], [
			.49 * h,
			.53,
			.81
		], .183, qe, .026, 6, 1.42), c.fin([
			[
				.16 * h,
				0,
				.04
			],
			[
				.72 * h,
				.92,
				-.24
			],
			[
				.47 * h,
				-.17,
				.08
			]
		], 15684095, [
			0,
			.14,
			.11
		], 1.13), l.bar([
			h * .253,
			0,
			.04
		], [
			h * .397,
			1.032,
			.04
		], .066, ee, .13).ball([
			h * .39,
			1.04,
			.04
		], [
			.14,
			.14,
			.14
		], 16755781);
		e("breachBadge", a);
		e("horns", o);
		e("hunterBadge", c);
		e("beacon", l.hoop([
			0,
			.44,
			0
		], .31, .076, te));
		e("relic", new W().box([
			0,
			.06,
			0
		], [
			.28,
			.302,
			.139
		], ue, .15).box([
			0,
			.06,
			.084
		], [
			.205,
			.069,
			.043
		], 5898130, .07, [
			0,
			0,
			0
		], 1.83).box([
			0,
			.06,
			.085
		], [
			.068,
			.224,
			.039
		], 5898130, .05, [
			0,
			0,
			0
		], 1.83));
		e("thorn", new W().bar([
			0,
			0,
			0
		], [
			0,
			.44,
			-.26
		], .11, 16733038, .009, 6, 1.7));
		e("platelet", new W().box([
			0,
			0,
			0
		], [
			.136,
			.051,
			.235
		], Oe, .09).box([
			0,
			.039,
			.061
		], [
			.109,
			.052,
			.12
		], 5898146, .102, [
			0,
			0,
			0
		], 2.23));
		e("pinlight", new W().box([
			0,
			0,
			0
		], [
			.086,
			.13,
			.106
		], te, .08, [
			0,
			0,
			0
		], 1.82), 112);
		e("pulsePlus", new W().box([
			0,
			0,
			0
		], [
			.234,
			.07,
			.05
		], 5373854).box([
			0,
			0,
			0
		], [
			.073,
			.253,
			.054
		], 5373854));
	}
	function e0(i, e, t, n, s, r) {
		let a = e.trait;
		a === 1 && i.at("ward", t, .87, -s + .568, .99, 1, 1, -.01, -.21);
		a === 2 && i.at("eggs", t, 2.25, -s + .19, 1.19, 1.19, 1.19, 0, 0, .11 * sinFn3(r * 7));
		a === 3 && i.at("heart", t, e.y + .48, -s + .27, .93, .93, .93, 0, -.24);
		a === 4 && i.at("breachBadge", t, e.y, -s + .3, 1.38);
		a === 5 && i.at("horns", t, n + .41, -s + .16, 1.04);
		a === 6 && i.at("hunterBadge", t, n + 1.12, -s - .15, 1.013);
		a === 7 && i.at("beacon", t, 1.85, -s, 1.27, 1.27, 1.27, r * 1.6);
	}
	function t0(i, e, t, n) {
		let s = e.levels.life;
		if (s) {
			i.child("relic", 0, 1.025 + t, .518, 0, -.28, 0, 1.2);
			for (let c of [-1, 1]) if (s >= 3 && i.child("platelet", c * .51, 1.17 + t, .227, 0, -.34, c * .34, 1.62), s >= 5) for (let l = 0; l < (s >= 8 ? 3 : 2); l++) i.child(e.forms.life === 1 ? "platelet" : "thorn", c * (.49 + .119 * l), 1.15 + t - l * .108, .263, 0, -.22, -c * (1.02 + .24 * l), e.forms.life === 1 ? 2.12 : 1.13);
		}
		let r = e.skill("trident"), a = e.skill("polarity");
		if (r) for (let c of [-1, 1]) for (let l = 0; l < (r === 3 ? 2 : 1); l++) i.child("crownBarrel", .474 + c * (.14 + .11 * l), 1.32 + t + .11 * l, -1.29, c * (.08 + .066 * r), 0, 0, 1 + .14 * r);
		if (a) for (let c of [-1, 1]) i.child("halo", .46 + .25 * cosFn5(n * 4) * c, 1.22 + t + .2 * sinFn3(n * 4) * c, -1.25, 0, 0, n * 3, .46 + .05 * a, c < 0 ? 5890047 : 16736568);
		let o = au(6, e.rounds);
		for (let c = 0; c < o; c++) i.child("pinlight", (c - (o - 1) * .5) * .079, 1.514 + t, .318, 0, 0, 0, .621);
		e.effect > 0 && i.child("halo", .544, .957 + t, -.642, 0, 0, n * 3, .41 + .027 * e.effect);
	}
	var eg = [-1, 1];
	function ig(i, e, t, n, s) {
		if (i.pulseTime <= 0 || s < .03 || i.warning) return;
		let r = i.pulseType, a = i.pulseField, o = 1 - i.pulseTime / 1.18, c = i.x, l = r === "gun" ? 6803199 : i.pulseTint, h = au(1, s) * (1 - o * o) * (i.hazards.length ? .52 : 1), f = sinFn3(Math.PI * o), u = f * h, d = (g, x, p, y, v, b, _ = .1, S = l) => t.push(g, x, p, y, v, b, _, S, h);
		if (r === "troop") {
			for (let g = 1; g < i.men; g++) {
				let x = i.squads[g], p = o - (g - 1) * .011, v = (i.pulseRise > 1 && p >= .37 ? p - .37 : p) / (i.pulseRise > 1 ? .36 : .68);
				if (v <= 0 || v >= 1) continue;
				let b = sinFn3(v * Math.PI) * h, _ = .16 + v * 1.84;
				d(x.x, _, x.z, x.x, _ - .55, x.z, .19 * b);
				let S = (i.pulseRise ? .56 : .42) * b;
				e.at("ring", x.x, .17 + v * 1.36, x.z, S, 1, S, 0, 0, 0, l);
				v > .21 && v < .92 && e.at("spark", x.x, 1.28 + v * .67, x.z, .094 * b, .22 * b, .094 * b, 0, 0, 0, i.pulseRise ? 16774317 : 16777215);
			}
			return;
		}
		if (a === "armor" || r === "mech") {
			let g = 1.54 + (1 - o) ** 3 * 1.92;
			for (let x = 0; x < 6; x++) {
				let p = x * Math.PI / 3 + .19, y = .32 + f * (x % 2 ? .85 : 1.31), v = c + g * cosFn5(p), b = g * sinFn3(p), _ = c + g * cosFn5(p + 1.047), S = g * sinFn3(p + 1.047);
				d(v, .14, b, v, y, b, .13);
				d(v, y, b, _, y, S, .12);
				d(v, .14, b, _, .14, S, .075, 15597567);
			}
		} else if (r === "life") for (let g = 0; g < 7; g++) {
			let x = n * 2 + g * .898, p = 1.36 + .18 * sinFn3(n * 5), y = (o + .13 * g) % 1;
			e.at("pulsePlus", c + p * cosFn5(x), .17 + y * 2.38, p * sinFn3(x), 1.27 * sinFn3(y * 3.14) * h);
		}
		else if (r === "gun") {
			let g = a === "ammo", x = a === "force", p = g ? Math.max(2, i.ammoLights.length) : a === "gun" ? 1 + i.modules.length : a === "rounds" ? i.rounds : a === "rate" ? 6 : 3, y = a === "reach" ? i.engagement : 13, v = c + .5;
			for (let b = 0; b < p; b++) {
				let _ = b - (p - 1) * .5, S = (o * (a === "rate" ? 3.5 : 1.78) + b * (g ? .5 : .055)) % 1, w = a === "effect" ? sinFn3(S * 14 + b * 2) * 1.44 : _ * (.12 + S * .9), A = v + (g ? cosFn5(S * 13 + b * 2.4) * .88 : a === "gun" ? _ * .63 * (1 - .7 * S) : w), T = -2.58 - y * S, M = g ? 1.51 + sinFn3(S * 13 + b * 2.4) * .74 : 1.52, k = b % 2 ? 14745599 : l;
				d(A, M, T, A + (g ? sinFn3(S * 13) * .41 : 0), M, T + 1.24, x ? .33 : .16, k);
				e.at("spark", A, M, T, .12 * u, .12 * u, .34 * u, 0, 0, 0, k);
			}
			for (let b = 0; b < 2; b++) {
				let _ = (o * 1.9 + b * .5) % 1, S = (.39 + _ * (x ? 1.16 : .63)) * u;
				e.at("ring", v, 1.62, -2.1 - _ * 2, S, 1, S, 0, 1.57, 0, b ? l : 16775879);
			}
			if (a === "reach") for (let b = 1; b <= au(i.engagement / 2, o * i.engagement); b++) d(c - .56, .14, -b * 2, c + .56, .14, -b * 2, .1);
		} else if (r === "side") for (let g of eg) {
			let x = c + g * (1.04 + .68 * (1 - o)), p = 1.84;
			for (let y = 0; y < 3; y++) {
				let v = y * 2.094 + o * 8 * g, b = .78 * f, _ = x + b * cosFn5(v), S = p + b * sinFn3(v);
				d(_, S, -.85, _ + .34 * cosFn5(v + 1.92), S + .34 * sinFn3(v + 1.92), -.85, .16);
				d(_, S, -.86, _ + g * .38, S, -2.85 - 5.7 * o, .066);
			}
			e.at("ring", x, p, -.84, .84 * u, 1, .84 * u, 0, 1.57, 0, l);
		}
		else if (r === "pet") {
			let g = i.pulseItem !== "" && i.pulseItem !== i.load.pet, x = i.petPosition(g, i.pulseItem), p = -x.d;
			for (let y = 0; y < 7; y++) {
				let v = y * .8976 + o * 3, b = x.y + .19 + o * 1.3, _ = 1.25 * f, S = x.x + cosFn5(v) * _, w = p + sinFn3(v) * _;
				d(S, b, w, x.x + cosFn5(v + 1.795) * _, b, p + sinFn3(v + 1.795) * _, .093);
				d(S, b, w, S, b + .25 + y % 3 * .32, w, .09);
				e.at("spark", S, b + .35, w, .102 * u, .215 * u, .102 * u, 0, 0, 0, l);
			}
		} else if (r === "support") for (let g of eg) {
			let x = c + g * (3.6 - o * 1.82), p = -2.8 - 17 * o, y = .51 * u;
			e.at("jet", x, 3.1, p, y, y, y, .112 * g, .04, -g * .22);
			d(x, 3, p + .45, x + g * .45, 2.5, p + 3.6, .19);
			d(x, 3, p + .45, x + g * .25, 2.74, p + 2.28, .092, 16776150);
		}
		let m = (r === "life" ? 1.47 : 1.12) + 1.08 * o;
		e.at("ring", c, .095, 0, m * u, 1, m * u, 0, 0, 0, l);
	}
	var ng = {
		gun: [
			"聚光棱芯",
			"贯日长虹",
			"多束会合，沿瞄准线持续贯穿"
		],
		troop: [
			"远征军旗",
			"双翼军团",
			"左右先锋自主冲锋，向中路合击"
		],
		mech: [
			"重装引擎",
			"撼地巨神",
			"双拳震荡后在脚下叠出冲击环"
		],
		pet: [
			"万兽之契",
			"吞星巨兽",
			"伙伴合击，巨兽踏入敌阵并喷出火焰"
		],
		side: [
			"飞轮匣",
			"月蚀列阵",
			"双翼自瞄旋刃停留在目标处绞击"
		],
		support: [
			"信标矩阵",
			"天幕舰队",
			"两翼战机扫过敌阵，中心追加落星"
		],
		life: [
			"血潮之心",
			"不灭脉冲",
			"生命高于 68% 时震荡增强，每击破 24 人回血"
		]
	};
	var sg = [
		"余辉护符",
		"雷磁罗盘",
		"星火徽章"
	];
	function rg(i, e) {
		return e >= 4 && (i + e) % 4 === 0 ? Math.floor((e + i) / 4) % 3 : -1;
	}
	var n0 = [
		6,
		18,
		44,
		94,
		180,
		320,
		540,
		840,
		1200
	], J6 = (i) => n0.find((e) => i < e) ?? 1200 + 240 * (1 + Math.floor((i - 1200) / 240));
	var og = {
		gun: 16762164,
		troop: 4710143,
		mech: 12818431,
		pet: 9106770,
		side: 16742467,
		support: 6529791,
		life: 5436333
	}, i0 = (i) => clamp(i, 0, 1), ag = (i) => i * i * (3 - 2 * i), ou = class i {
		constructor() {
			this.main = "gun";
			this.total = 0;
			this.pair = 0;
			this.concentration = 0;
			this.rank = emptyBuildLevels();
			this.bonus = emptyBuildLevels();
			this.strength = emptyBuildLevels();
			this.share = emptyBuildLevels();
		}
		update(e) {
			let t = "gun", n = "troop", s = 0;
			for (let c of buildSlots) s += e[c], e[c] > e[t] ? (n = t, t = c) : c !== t && (n === t || e[c] > e[n]) && (n = c);
			this.total = s;
			this.main = t;
			let r = e[t], a = e[n], o = (r + a) / Math.max(1, s);
			this.concentration = ag(i0((o - .31) / .39));
			this.sub = a >= 5 && a >= r * .235 && a / s >= .155 ? n : undefined;
			this.link = this.sub && r >= 8 && a >= 6 ? Cp.find((c) => c.a === t && c.b === n || c.a === n && c.b === t) : undefined;
			this.pair = this.link ? this.concentration * i0((a - 4) / 26) * (.63 + .37 * a / r) : 0;
			for (let c of buildSlots) {
				let l = e[c], h = l / Math.max(1, s);
				this.share[c] = h;
				let f = ag(i0((h - .135) / .335)), u = c === t || c === this.sub ? this.concentration : 0, d = Math.log2(1 + Math.max(0, l - 4) / 38), m = Math.min(435, Math.round(58 * d * (.1 + .55 * f + .35 * u)));
				this.bonus[c] = m;
				this.strength[c] = 1 + m * .01;
				this.rank[c] = l < 6 ? 0 : n0.filter((g) => g <= l).length + Math.floor(Math.max(0, l - 1200) / 240);
			}
		}
		progress(e, t) {
			let n = e[t], s = J6(n), r = n0[this.rank[t] - 1] ?? (n >= 1200 ? s - 240 : 0);
			return {
				n,
				goal: s,
				ratio: clamp((n - r) / Math.max(1, s - r), 0, 1)
			};
		}
		signature(e) {
			return !this.rank[e] || e !== this.main && e !== this.sub ? 0 : Math.min(5, this.rank[e], 1 + Math.floor(this.bonus[e] / 32));
		}
		forecast(e, t, n) {
			let s = new i();
			return s.update({
				...e,
				[t]: e[t] + n
			}), s;
		}
	}, s0 = (i) => 1 + Math.min(.91, Math.max(0, i - 8) * .062) + Math.min(.97, Math.max(0, i - 23) * .018);
	var Oo = [
		6e6,
		8e6,
		1e7,
		12e6,
		15e6,
		18e6,
		2e7,
		23e6,
		26e6,
		3e7,
		35e6,
		4e7,
		5e7
	], $6 = [
		"王牌芯片 · 首领弱点",
		"追光航线 · 追猎芯片",
		"首领残影 · 双芯连携",
		"破译阵列 · 战场回收",
		"双影夹击 · 反应装甲",
		"折返突围 · 连击风暴",
		"天顶共鸣 · 双重奥义",
		"回环 · 闪避返能",
		"伴星 · 精英触发援护",
		"星轨 · 三芯连携",
		"远征 · 完成悬赏刷新支援",
		"极昼 · 弱点回响",
		"极光 · 合击后再充能"
	], o0 = [
		5368575,
		16764245,
		4980666,
		14455295,
		9095423,
		16750178,
		7012255,
		16742830,
		16768361
	], r0 = [
		[
			"弧闪",
			"跨越中线放出双刃",
			"跨越左右两侧时交叉斩击"
		],
		[
			"定星",
			"稳住 1 秒贯穿强敌",
			"停稳瞄准约一秒，射出长束光矛"
		],
		[
			"跃迁",
			"精准过门引发震波",
			"精准过门在前方释放两段冲击"
		],
		[
			"回天",
			"闪避重击反射雷电",
			"躲开破甲重击后向强敌反击"
		],
		[
			"霜猎",
			"击破精英冻结敌群",
			"击破精英或护盾核心，冻结前方敌群"
		],
		[
			"天火",
			"手动支援追加陨火",
			"手动呼叫支援时，追加两轮陨火"
		],
		[
			"回响",
			"收集物资引发涡流",
			"取得空投、补给箱或星核时牵制前方敌人"
		],
		[
			"棱盾",
			"护甲挡伤反射光刃",
			"护甲消耗时产生反击光墙"
		],
		[
			"星潮",
			"连击百次触发风暴",
			"每达成 100 连击触发雷暴"
		]
	];
	function a0(i) {
		let e = 0;
		for (; e < Oo.length && i >= Oo[e];) e++;
		return e;
	}
	function cg(i) {
		let e = a0(i.score);
		if (!e) return [];
		let t = Math.min(9, 3 + e), n = (i.seed % t + i.round + i.rerolls * 2) % t, s = 1 + (i.round + i.seed + i.rerolls) % (t - 1), r = 1 + (s + Math.floor(t / 2) - 1) % (t - 1);
		return [
			n,
			(n + s) % t,
			(n + r) % t
		];
	}
	function cu(i, e) {
		return r0[i][0] + " " + (e === 1 ? "Ⅰ" : e === 2 ? "Ⅱ" : e === 3 ? "Ⅲ" : "Ⅲ+" + (e - 3));
	}
	var Q6 = [
		5,
		5.8,
		4,
		4.2,
		6,
		6,
		5,
		7,
		4
	], { min: lg, max: maxFn4, abs: absFn2 } = Math, hg = [
		"双路补给",
		"追光充能",
		"破译阵列",
		"折返突围"
	], lu = class {
		constructor() {
			this.tier = 0;
			this.levels = Array(r0.length).fill(0);
			this.completed = 0;
			this.cooldowns = new Float64Array(r0.length);
			this.intent = -1;
			this.nextCast = 0;
			this.last = -1;
			this.lastTime = -20;
			this.link = 0;
			this.side = 0;
			this.still = 0;
			this.nextWeak = 0;
			this.lock = 0;
			this.markX = 0;
			this.count = 0;
			this.progress = 0;
			this.goal = 0;
			this.bonus = false;
			this.pulse = 0;
			this.tone = 0;
		}
		reset(e) {
			this.tier = a0(e.score);
			this.nextWeak = this.lock = this.still = this.nextCast = this.side = this.pulse = 0;
			this.count = this.progress = this.goal = 0;
			this.weak = undefined;
			this.last = this.intent = -1;
			this.lastTime = -20;
			this.cooldowns.fill(0);
			this.bonus = false;
			this.link = 0;
		}
		incident(e, t) {
			let n = t.offer;
			return n === undefined || this.tier < (n === 0 ? 1 : 2 * n) ? t : (this.progress = this.count = 0, this.goal = t.x, {
				...t,
				kind: 7 + n,
				time: e.t,
				end: t.time + 6.14,
				left: 0
			});
		}
		task(e, t) {
			let n = e.t - t.time, s = e.x;
			if (e.t >= t.end) {
				e.incident = undefined;
				return;
			}
			let r = Math.sign(t.x), a = false;
			if (t.kind === 7) {
				let c = absFn2(s) > 1.83 ? Math.sign(s) : 0;
				this.count !== c && (this.progress = 0);
				this.count = c;
				c && n > .86 && (this.progress += simStep / .58);
				a = this.progress >= 1;
			} else t.kind === 8 ? (this.goal = r * 4.2 * Math.cos(n * .91), absFn2(s - this.goal) < 1.61 && (this.progress += simStep / 1.66), a = this.progress >= 1) : t.kind === 9 ? (this.goal = r * (this.count - 1) * 3.88, absFn2(s - this.goal) < 1.33 && (this.progress += simStep / .31), this.progress >= 1 && (this.count++, this.progress = 0, e.charge(8), e.fx("shock", this.goal, 4, .1, 1.26, 6483199), a = this.count === 3)) : (this.goal = r * (this.count % 2 ? -4 : 4), absFn2(s - this.goal) < 1.4 && (this.count++, e.charge(5)), a = this.count >= 4);
			if (!a) return;
			this.completed++;
			e.incident = undefined;
			let o = "";
			t.kind === 7 && s > 0 ? (e.addArmor(2), e.heal(Math.ceil(e.maxHP * .14)), o = "防护 · 回血补甲") : t.kind === 7 ? (e.overdrive = maxFn4(e.overdrive, 7), e.surgeCD = 0, e.charge(100), o = "突击 · 支援就绪") : t.kind === 8 ? (e.coreCount++, e.overdrive = maxFn4(e.overdrive, 4), e.charge(35), o = "追光 · 星核 +1") : t.kind === 9 ? (this.bonus = true, e.addArmor(1), o = "破译 · 首领护盾削弱") : (e.overdrive = maxFn4(e.overdrive, 6), e.charge(100), this.cooldowns.fill(0), o = "折返 · 芯片重置");
			this.arm(6, e.t);
			this.tier >= 11 && (e.charge(100), e.surgeCD = 0);
			e.fx("rank", e.x, 2, 1, 1, 16768871, o);
		}
		arm(e, t) {
			this.tier >= 8 && e === 3 && (this.cooldowns[0] = t);
			this.tier >= 9 && e === 4 && this.levels[6] && this.cooldowns[6] <= t && (e = 6);
			!(!this.levels[e] || this.cooldowns[e] > t) && (this.intent < 0 || e > this.intent) && (this.intent = e);
		}
		step(e) {
			if (this.tier < Oo.length && e.score >= Oo[this.tier] && (this.tier = a0(e.score), e.fx("rank", e.x, 2, 1, 1, 6619119, $6[this.tier - 1])), this.pulse = maxFn4(0, this.pulse - simStep), this.levels[0] && absFn2(e.x) >= 2.06) {
				let a = Math.sign(e.x);
				this.side && this.side !== a && this.arm(0, e.t);
				this.side = a;
			}
			if (this.levels[1] && (this.still = absFn2(e.steer.v) < .88 ? this.still + simStep : 0, this.still >= 1 && (this.arm(1, e.t), this.still = 0)), this.intent < 0 || e.t < this.nextCast || e.warning || e.bossGuard > 0 || e.powers.fields.length > 12) return;
			let t = e.boss || e.target(e.x, 12);
			if (!t || t.d > 26) {
				this.nextCast = e.t + .05;
				return;
			}
			let n = this.intent, s = this.levels[n];
			this.intent = -1;
			let r = this.tier >= 3 && this.last >= 0 && this.last !== n && e.t - this.lastTime < 6;
			this.last = n;
			this.lastTime = e.t;
			this.nextCast = e.t + 1.48;
			this.cooldowns[n] = e.t + Q6[n] - .22 * lg(4, s - 1);
			this.pulse = .66;
			this.tone = o0[n];
			e.powers.tactical(e, t, n, s, r);
			this.link = r ? this.link + 1 : 0;
			this.tier >= 10 && this.link >= 2 && (this.link = 0, e.charge(32), e.overdrive = maxFn4(3.1, e.overdrive), e.fx("rank", e.x, 4, 1, 1, 7142655, "星轨 · 三芯共振"), this.tier >= 13 && this.cooldowns.fill(0));
		}
		aim(e, t) {
			if (e.warning || e.duel.active || e.bossGuard > 0 || e.t < this.nextWeak || t.age < 1.25) {
				this.weak = undefined;
				this.lock = 0;
				return;
			}
			let n = e.nodes ? e.enemies.find((s) => s.kind === "node" && s.hp > 0) : e.half && this.tier >= 3 && e.enemies.find((s) => s.officer >= 4 && s.hp > 0) || t;
			if (!n) {
				this.weak = undefined;
				return;
			}
			n !== this.weak && (this.weak = n, this.lock = 0);
			this.markX = n === t ? maxFn4(-4.94, lg(4.94, n.x + ((e.seed + e.round + e.bossPhase) % 2 ? 1.33 : -1.33))) : n.x;
			this.lock = maxFn4(0, this.lock + (absFn2(e.x - this.markX) < 1.42 ? 1 : -.66) * simStep);
			!(this.lock < .47) && (this.weak = undefined, this.lock = 0, this.nextWeak = e.t + (this.tier >= 12 ? 2.78 : 3.9), e.charge(13), e.fx("shock", this.markX, n.d, n.y, 1.7, 8978415), e.fx("graze", this.markX, n.d, n.y, 1, 16768882, "弱点击破"), e.hit(n, n.max * (n === t ? .048 : .32), false));
		}
	};
	var { max: maxFn3, abs: hu } = Math, fg = (i) => i === "ray" || i === "rush" || i === "wall" || i === "sweep" || i === "bolt";
	function eM(i, e) {
		let t = i.tx - i.x, n = i.td - i.d, s = clamp(((e.x - i.x) * t + (e.d - i.d) * n) / (t * t + n * n || 1), 0, 1);
		return (e.x - i.x - s * t) ** 2 + (e.d - i.d - s * n) ** 2 <= (e.r + i.r) ** 2;
	}
