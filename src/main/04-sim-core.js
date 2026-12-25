	/* ===== 模块 main/04-sim-core.js：构筑/天赋、战斗模拟核心、回放数据 ===== */
	var { min: Ct, max: nt, abs: absFn3, sign: Al } = Math, ps = [
		"gun",
		"mech",
		"pet",
		"troop",
		"side",
		"support",
		"life"
	], Br = [
		"主武器",
		"机甲",
		"召唤物",
		"士兵",
		"副武器",
		"支援",
		"生命"
	], ds = [
		"点名齐射",
		"双拳合体",
		"云鳐骑兵",
		"先锋冲锋",
		"蜂群无人机",
		"空袭接力",
		"生命潮汐"
	], ra = [
		"对准敌人，移开后全队继续集火",
		"移动后停稳，双拳自动夹击",
		"穿过中线，云鳐从侧翼俯冲",
		"先锋自动向前冲锋，撞穿敌阵",
		"无人机包抄并追击强敌",
		"自动轰炸两侧，支援后追加一轮",
		"周期回血并冲击近敌，满血补盾"
	], hf = [
		"夺取列车",
		"车顶攻防",
		"破盾决战"
	], of = [
		16765004,
		5950463,
		5308379,
		16757047,
		4186111,
		16748875,
		6946737
	], ta = 4778751, Qs = 16761139, _s = (t) => t.round >= 6 && t.round <= 8 && t.rail.on, Pr = .55, $s = 1.18, As = 6, pl = 6, sa = 4, Mr = 90, Ri = .44, ei = .77;
	var Er = .69;
	function cf(t) {
		_s(t) && (t.info.zone = 1, t.info.map = sectorThemes[1]);
	}
	function ff(t, e, s, i = 1) {
		if (e < 6 || e > 8) return t;
		let r = seededRng(s ^ Math.imul(e, 72931)), n = (b) => Math.floor(r() * b), a = t.bossAt, o = t.gates, l = [], h = [];
		for (let b = 0; b < o.length - 1; b++) {
			let k = o[b].time;
			o[b + 1].time - k > 9 && l.push(k);
		}
		let f = e === 8 ? 3 : e === 6 ? As : pl, c = Array.from({ length: f }, (b, k) => l[Math.floor((l.length - 2) * k / (f - 1))]);
		e === 7 && h.push(...c);
		let u = l.filter((b) => !c.includes(b)), d = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		];
		for (let b = d.length - 1; b > 0; b--) {
			let k = n(b + 1);
			[d[b], d[k]] = [d[k], d[b]];
		}
		let p = (b, k) => {
			[d[b], d[k]] = [d[k], d[b]];
		}, m = Ct(6, u.length);
		d.slice(0, m).some((b) => b <= 2) || p(0, d.indexOf(0));
		d.slice(0, 2).some((b) => b === 3 || b === 6) || p(1, d.findIndex((b) => b === 3 || b === 6));
		t.incidents = [];
		for (let b = 0; b < m; b++) {
			let k = Math.floor(b * u.length / m), w = Math.floor((b + 1) * u.length / m), B = u[k + n(w - k)], x = d[b], D = B + 1.49 + r() * .29, E = x === 3 || x === 6, y = (r() < .5 ? 1 : -1) * (E ? 3.75 : 3.08);
			t.incidents.push({
				time: D,
				kind: x,
				x: y,
				left: x === 6 ? 1 : 0,
				end: D + (x === 3 ? 4.36 : x === 6 ? 3.72 : 5.77)
			});
		}
		let A = (b) => !t.incidents.some((k) => b > k.time - 2.15 && b < k.time + 7.16) && !c.some((k) => b > k - .64 && b < k + 8.48);
		t.raids = t.raids.filter((b) => A(b) && b > 6 && b < a - 6);
		t.invader = -1;
		let v = [], g = [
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
		for (let b of t.queue) {
			let k = clamp(b.t / a, 0, 1);
			if (a - b.t < 1.1) continue;
			if (b.kind === "block") {
				A(b.t) && r() < .52 && v.push(b);
				continue;
			}
			let B = b.kind === "elite" || b.kind === "cache";
			if (!B && r() > (b.drop ? .9 : e === 6 ? .68 : e === 7 ? .59 : .61)) continue;
			let x = 1 + .28 * Math.sin(k * Math.PI * 7.5), D = (e === 6 ? 42 : e === 7 ? 55 : 64) * (1 + k * .8) * x, E = b.kind === "elite" ? 6.1 : b.kind === "tank" ? 2.44 : b.kind === "guard" ? 1.42 : b.kind === "skitter" ? .75 : 1;
			if (b.hp = Math.ceil(D * E * (.9 + .2 * r())), b.aggressive = b.aggressive && A(b.t) && r() < (e === 7 ? .64 : .52), !B && b.kind !== "guard" && r() < .117) {
				let y = g[n(g.length)];
				b.trait = y;
				b.kind = y === 3 || y === 4 || y === 10 ? "drone" : y === 1 || y === 6 ? "guard" : y === 2 || y === 7 || y === 9 ? "tank" : y === 5 || y === 8 ? "skitter" : "grunt";
				b.pattern = y === 6 ? 5 : b.kind === "drone" ? 3 : b.kind === "skitter" ? 2 : 0;
			}
			v.push(b);
		}
		for (let b of t.incidents) {
			if (b.kind !== 4 && b.kind !== 5) continue;
			let k = b.kind === 5, w = Al(b.x);
			for (let B = 0; B < 3; B++) for (let x = 0; x < (k ? 5 : 3); x++) {
				let D = k ? w * (x * 2.28 - 4.56) : w * (B % 2 ? -1 : 1) * (1.35 + x * 1.87);
				v.push({
					t: b.time + .14 + B * 1.22 + x * .098,
					x: D,
					d: 22.7,
					speed: k ? 9.74 : 7.92,
					hp: k ? 93 : 221,
					kind: k ? "drone" : "tank",
					trait: k ? 10 : x === 0 ? 1 : 9,
					pattern: k ? 3 : 0,
					aggressive: x === 0,
					phase: r() * 6.28,
					drop: true
				});
			}
		}
		if (e === 7) {
			let b = o.slice(1, -1).filter((w, B) => o[B + 2].time - w.time < 8 && A(w.time + .34) && !t.raids.some((x) => absFn3(w.time - x) < 3.7));
			for (let w = 0; w < b.length; w += 2) h.push(b[w + n(Ct(2, b.length - w))].time);
			let k = r() < .5 ? -1 : 1;
			for (let w of h.sort((B, x) => B - x)) {
				let B = c.includes(w), x = B ? 6 + n(3) : 2 + n(2), D = w + .34 + (B ? r() * .64 : 0);
				for (let E = 0; E < x; E++) {
					let y = E % 3 === 0 ? k : -k;
					v.push({
						t: D + E * (B ? .566 : .293),
						x: y * (1.34 + r() * 3.44),
						d: 7.8 + r() * 3.1,
						hp: 88 + n(61),
						kind: "grunt",
						trait: 23,
						speed: 5.2 + r(),
						pattern: 0,
						phase: y,
						aggressive: false
					});
				}
				B && v.push({
					t: D + .87,
					x: k * (3.28 + .71 * r()),
					d: 8.24,
					hp: Math.round(493 + w * 3.75),
					kind: "elite",
					trait: 24,
					speed: 0,
					pattern: 0,
					phase: k,
					aggressive: false
				});
				k = r() < .74 ? -k : k;
			}
		}
		t.queue = v.sort((b, k) => b.t - k.t);
		for (let b of t.queue) b.kind !== "block" && (b.hp = Math.ceil(b.hp * i));
		return t.lockStops = c, t;
	}
	var Xd = [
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
	function lf(t, e) {
		let s = t.rail.points[e], i = s >= 7;
		switch (e) {
			case 0: return s % 2 && t.rate < 240 ? makeEffect("rate", "+", Ct(i ? 10 : 25, 240 - t.rate)) : i && s % 4 === 1 && t.reach < 12 ? makeEffect("reach", "+", 1) : makeEffect("force", "+", i ? 17 : 35);
			case 1: return s % 2 ? makeEffect("shell", "+", 1) : moduleById.plate;
			case 2: return s % 2 ? makeEffect("companion", "+", 1) : moduleById.wolf;
			case 3: return i && s % 5 === 0 && t.squadRounds < 4 ? makeEffect("squadRounds", "+", 1) : s % 2 ? makeEffect("squadPower", "+", i ? 18 : 35) : makeEffect("men", "+", i ? 6 : 12);
			case 4: return s % 2 ? makeEffect("mount", "+", 1) : moduleById.orbit;
			case 5: return makeEffect("supply", "+", 1);
			default: return makeEffect("maxHP", "+", i ? 14 : 32);
		}
	}
	function uf(t) {
		let e = t.rail, s = (t.seed % 7 + t.passed * 2 + (t.round - 6) * 3) % 7, i = e.mode >= 0 ? e.mode : e.last >= 0 ? e.last : t.mastery.total ? ps.indexOf(t.mastery.main) : -1, r = seededRng(t.seed ^ Math.imul(t.round, 493651) ^ Math.imul(t.passed, 23719)), n = e.mode >= 0 && e.power === 3, a = i >= 0 && (!n || r() < .54) ? i : s, o = t.mastery.sub, l = o && r() < .39 ? ps.indexOf(o) : t.passed < 3 && e.mode < 0 ? (s + 1) % 7 : Math.floor(r() * 7);
		l === a && (l = (a + 1 + Math.floor(r() * 6)) % 7);
		let h = lf(t, a), f = lf(t, l);
		return (t.passed < 3 && e.mode < 0 ? t.passed === 1 : r() < .5) ? [f, h] : [h, f];
	}
	function df(t) {
		let e = t.rail, s = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		], i = (t.seed + t.round + t.rerolls * 3) % 7, r = (a) => e.points[a] * 8 + +(a === e.last) * 2 + +(e.mode === a) * 55 + (a + 7 - i) % 7;
		return s.sort((a, o) => r(o) - r(a)), [
			s[0],
			s[1 + t.rerolls % 2],
			e.mode < 0 && e.points[s[2]] > 0 && !t.rerolls ? s[2] : s[3 + t.rerolls % 4]
		].map((a, o) => {
			if (o === 2 && t.soldiers >= 2 && !t.skill("flankLine") && !t.rerolls && t.round !== 7) return "flankLine";
			let l = a === 3 && !t.soldiers ? ["moreTeam"] : Xd[a], h = t.levels[ps[a]] === 0 ? 0 : 1;
			for (let f = 0; f < l.length; f++) {
				let c = l[(h + t.rerolls + f) % l.length], u = talentByKey[c];
				if (!u) throw Error("Unknown reward");
				let d = u.stat;
				if (!(d && d !== "men" && (d === "hp" ? t.hp >= t.maxHP : t[d] >= statCaps[d])) && !(d === "reach" && t.engagement >= 28) && !(u.tiers && t.skill(c) >= u.tiers.length)) return c;
			}
			return l[0];
		});
	}
	var ia = class {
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
			return this.mode < 0 ? 0 : Ct(3, 1 + Math.floor((this.points[this.mode] - 3) / 2));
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
		perk(e, s) {
			let i = ps.indexOf(e), r = this.points[i] + s;
			return this.mode >= 0 ? this.mode === i ? this.power < 3 ? "强化 " + ds[i] + " · " + Math.min(7, r) + "/7" : "专精满级" : "保留 " + ds[this.mode] : r >= 3 ? "觉醒 " + ds[i] : Br[i] + " " + r + "/3 · " + ds[i];
		}
		reward(e, s, i) {
			if (!this.on) return;
			let r = ps.indexOf(s);
			r < 0 || (this.last = r, this.points[r] += i, this.mode < 0 && this.points[r] >= 3 ? (this.mode = r, this.resetSkill(e.x), this.shine = 3.4, this.insight = r, this.cue(e, 4), e.fx("shock", e.x, 2, .25, 2.7, of[r])) : this.mode === r && (this.shine = 2, this.insight = r));
		}
		resetSkill(e) {
			this.side = absFn3(e) > 1.12 ? Al(e) : 0;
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
			let s = Ct(1, this.boarding / 1.15);
			this.deck = s * s * (3 - 2 * s);
			let i = (1 - this.deck) * this.startX + 1.92 * Math.sin(s * Math.PI);
			return e.steer.x = e.steer.target = i, e.steer.v = 0, this.deck === 1 && (e.steer.stop(), this.resetSkill(0), e.fx("loot", 0, 3, 1, 1, ta, "登车成功")), true;
		}
		shootLock(e) {
			return e.round !== 6 || this.locks >= As || !this.open || this.guard || e.gate || e.warning || e.x < 1.92 || e.t - this.lockAt < 1.28 ? false : (this.shot = e.t, this.lockHits += Ct(2, 1 + Math.floor((e.rounds - 1) / 4) + +(e.levels.gun >= 4)), this.lockHits >= this.quota && (this.lockHits = 0, this.locks++, this.lockAt = e.t, this.cue(e, 3), this.open = false, e.fx("shock", 6.19, 4.36, 3.41, 1.51, Qs), this.nextLock = nt(e.t + 2.65, (e.route.lockStops?.[this.locks] ?? 0) + .16), this.locks === As && (this.cue(e, 4), e.charge(100), e.overdrive = nt(6, e.overdrive), e.fx("rank", e.x, 3, 1, 1, Qs, "列车到手 · 护送突围"))), true);
		}
		steal(e) {
			if (!(this.locks >= As) && (!this.open && !this.guard && e.t >= this.nextLock && !e.warning && !e.incident && !e.gate && (this.guard = true, this.unlock = 0, this.guardX = -(2.45 + (e.seed + this.locks * 23) % 5 * .57), e.railEnemy(21, this.guardX, 17, Math.round((733 + this.locks * 247) * this.strength)), this.locks >= 1 && e.railEnemy(22, 2.95, 18, Math.round(537 * this.strength)), this.locks > 2 && e.railEnemy(22, -1.18, 15, Math.round(763 * this.strength)), this.cue(e, 3), e.fx("rank", this.guardX, 6, 1, 1, Qs, "左翼护锁车 · 对准破盾")), this.guard)) {
				let s = e.enemies.find((i) => i.trait === 21 && i.hp > 0);
				if (!s) return;
				if (this.guardX = s.x, !e.warning && absFn3(e.x - s.x) < 1.51 && s.age > .48) {
					let i = this.unlock;
					this.unlock = Ct(1, i + simStep / (.67 + this.locks * .091));
					i < 1 && this.unlock === 1 && e.fx("shock", s.x, s.d, 1.52, 2.15, ta);
				}
			}
		}
		killed(e, s) {
			s.trait === 21 && (this.guard = false, this.open = true, this.cue(e, 3), e.charge(21), e.fx("loot", s.x, s.d, 1.4, 1, Qs, "干扰解除 · 右移拆锁"));
			s.trait === 24 && (this.rescued++, this.cells = Ct(pl, this.cells + 1), e.charge(18), e.addArmor(1), e.overdrive = nt(e.overdrive, 2.4), e.fx("loot", s.x, s.d, 1.44, 1, ta, "保住电芯 " + this.cells + "/" + pl), this.cue(e, 2));
		}
		switchTrack(e) {
			if (this.relays >= 3 || e.t < this.relayAt || e.warning || e.incident || e.gate) return;
			let s = this.relayX;
			absFn3(e.x - s) < 1.13 ? this.hold = Ct(1, this.hold + simStep / .94) : this.hold = nt(0, this.hold - simStep * .45);
			this.hold >= 1 && (this.relays++, this.hold = 0, this.cue(e, 6), this.relayAt = nt(e.t + 2, (e.route.lockStops?.[this.relays] ?? 1 / 0) + .5), e.overdrive = nt(e.overdrive, 3), e.charge(20), e.fx("loot", s, 1, 1, 1, ta, "牵引道岔 " + this.relays + "/3"));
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
					if (this.flight = nt(0, this.flight - simStep), !this.flight) {
						let s = e.enemies.find((i) => i.kind === "node" && i.hp > 0);
						if (!s || (this.ram = true, e.hit(s, s.max * 80, false), this.ram = false, s.hp > 0)) return;
						this.smashes++;
						this.impact = e.t;
						this.cue(e, 5);
						e.fx("shock", s.x, s.d, 2, 3.25, Qs);
						this.centered = 0;
						this.coast = 0;
						e.overdrive = nt(4, e.overdrive);
						e.bossWait = nt(1.34, e.bossWait);
						e.nodes || (e.breach = 6, e.hit(e.boss, e.boss.max * (.076 + .029 * this.cells), false));
					}
					return;
				}
				if (!(e.t - this.impact < ei || e.warning)) if (this.window > 0) {
					if (this.smashes && this.centered < 1) absFn3(e.x) < 1.62 && (this.centered = Ct(1, this.centered + simStep / (this.smashes === 1 ? .15 : .22)));
					else if (absFn3(e.x - this.releaseX) < 1.73) {
						this.window = 0;
						this.charge = 0;
						this.flight = Er;
						this.cue(e, 8);
						e.bossWait = nt(2.18, e.bossWait);
						return;
					}
					this.window = nt(0, this.window - simStep);
					this.window || (this.charge = 0, this.centered = 0, this.coast = 0);
				} else {
					if (this.smashes === 2 && this.coast < 1) {
						absFn3(e.x + 1.64) < 1.38 && (this.coast = Ct(1, this.coast + simStep / .2));
						return;
					}
					absFn3(e.x - this.driveX) < 1.73 ? this.charge = Ct(Ri, this.charge + simStep) : this.charge = nt(0, this.charge - simStep * .43);
					this.charge >= Ri && (this.window = this.windowTime, this.cue(e, 2));
				}
			}
		}
		get anchorX() {
			return this.window ? this.smashes && this.centered < 1 ? 0 : this.releaseX : this.smashes === 2 && this.coast < 1 ? -1.64 : this.driveX;
		}
		finishRoad(e) {
			if (e.boss || this.ready || (e.round === 6 && this.steal(e), e.round === 8 && this.switchTrack(e), e.t < e.route.bossAt - 1.2 || e.passed < e.route.gates.length)) return;
			if (e.round === 7 && this.cells < sa && e.t >= this.retry && !e.enemies.some((i) => i.trait === 24 && i.hp > 0) && (this.retry = e.t + 6.7, e.railEnemy(24, this.lost % 2 ? 3.8 : -3.8, 8, Math.round(565 * this.strength))), (e.round === 6 ? this.locks >= As : e.round === 7 ? this.cells >= sa : this.relays === 3) && !this.docking && (this.phase = 2, this.lastStand = e.t, this.atKills = e.kills, this.nextSquad = 0, this.wave = 0, e.fx("rank", e.x, 3, 1, 1, Qs, "最后防线 · 清剿援军")), this.docking && this.wave >= 9 && e.t - this.lastStand >= 30 && e.kills - this.atKills >= Mr && !e.warning) {
				this.phase = 3;
				return;
			}
			if (e.t >= this.nextSquad && e.enemies.length < 44) {
				let i = this.wave++, r = i % 2 ? 1 : -1;
				this.docking && i % 3 === 1 && !e.warning && Hn(e, {
					time: e.t,
					kind: (e.round + i + e.seed) % 3,
					flip: r,
					beats: i > 3 ? 2 : 1
				});
				this.nextSquad = e.t + (this.docking ? 3.31 : 3.72);
				let n = this.docking ? 22 : 10;
				for (let a = 0; a < n; a++) {
					let o = (a % 7 - 3) * 1.62;
					e.railEnemy(0, o * r, 20 + Math.floor(a / 7) * 3.7 + .42 * absFn3(o), Math.ceil((76 + i % 5 * 23) * this.strength));
				}
				i % 3 === 2 && e.railEnemy(22, r * 3.17, 17, Math.round(1490 * this.strength));
			}
		}
		tick(e) {
			e.live && (this.shine = nt(0, this.shine - simStep), this.intro = nt(0, this.intro - simStep), this.cool = nt(0, this.cool - simStep), this.cast = nt(0, this.cast - simStep), this.on && this.finishRoad(e), this.on && e.round === 8 && this.duel(e), !(this.mode < 0 || this.mode === 3 && !e.soldiers || !e.live) && (this.mode === 0 ? this.focus(e) : this.mode === 1 ? this.punch(e) : this.mode === 2 ? this.ride(e) : this.automatic(e)));
		}
		automatic(e) {
			if (this.cool || !e.live) return;
			let s = this.best(e, 12);
			if (!s) return;
			let i = this.mode, r = (1 + .28 * (this.power - 1)) * e.mastery.strength[ps[i]];
			if (this.fired++, this.cast = i === 3 ? .84 : i === 4 ? .55 : 1.1, this.cool = (i === 3 ? 3.1 : i === 4 ? 1.58 : i === 5 ? 5.4 : 6) - .11 * this.power, this.strikeX = s.x, this.strikeD = s.d, this.cue(e, i === 3 ? 8 : i === 4 ? 6 : i === 5 ? 9 : 2), i === 3) {
				for (let n of e.enemies) n.hp > 0 && n.d > 0 && n.d < 23 && absFn3(n.x - e.x) < 3.65 && e.hit(n, r * (68 + e.soldiers * 6), false);
				e.boss && absFn3(e.boss.x - e.x) < 3.9 && e.hit(e.boss, 340 * r, false);
			} else if (i === 4) e.hit(s, 172 * r, false), e.chain(s, 75 * r, 3);
			else if (i === 5) {
				for (let n of e.enemies) n.hp > 0 && n.d > 0 && n.d < 24 && e.hit(n, r * 248, false);
				e.boss && e.hit(e.boss, r * 532, false);
				for (let n of [-3, 3]) e.fx("shock", n, 12, .52, 2.36, Qs);
			} else {
				e.hp === e.maxHP ? e.addArmor(1) : e.heal(Math.ceil(e.maxHP * .067 * r));
				for (let n of e.enemies) n.hp > 0 && n.d > 0 && n.d < 13 && e.hit(n, e.maxHP * .81 * r, false);
				e.boss && e.hit(e.boss, e.maxHP * .9 * r, false);
				e.fx("shock", e.x, 3, .3, 2.2, 5898164);
			}
		}
		cue(e, s) {
			e.fx("rail", e.x, 6, 1, s, of[this.mode]);
		}
		best(e, s) {
			let i, r = 1e4;
			for (let n = -1; n < e.enemies.length; n++) {
				let a = n < 0 ? e.boss : e.enemies[n];
				if (!a || a.hp <= 0 || a.kind === "block" || a.d < 1 || a.d > 23 || absFn3(e.x - a.x) > s) continue;
				let o = absFn3(e.x - a.x) + a.d * .035 - (a.kind === "node" ? 7 : a.elite ? 4 : a.kind === "tank" ? 1 : 0);
				o < r && (r = o, i = a);
			}
			return i;
		}
		focus(e) {
			if (this.lock > 0) {
				this.lock = nt(0, this.lock - simStep);
				let i = this.find(e);
				if (i && (this.focusX = i.x, this.focusD = i.d), this.cast <= 0 && this.lock > 0) if (this.cast = .26, i) e.hit(i, 30 * e.power * e.mastery.strength.gun + e.soldiers * 2, false);
				else for (let r of e.enemies) r.hp > 0 && r.d > 0 && absFn3(r.x - this.focusX) < 1.64 && e.hit(r, 14 * e.power * e.mastery.strength.gun, false);
				return;
			}
			if (this.cool > 0) return;
			let s = this.best(e, 2.12);
			if (!s) {
				this.aim = 0;
				return;
			}
			this.mark !== s.id && (this.mark = s.id, this.aim = Math.min(this.aim, .29));
			this.focusX = s.x;
			this.focusD = s.d;
			this.aim = Ct(.45, this.aim + simStep);
			this.aim >= .45 && absFn3(e.x - this.focusX) < 1.96 && (this.origin = e.x, this.lock = 2, this.cool = 2.76 - .21 * (this.power - 1), this.fired++, this.aim = 0, this.cast = .02, this.cue(e, 6));
		}
		find(e) {
			if (this.lock) return e.boss?.id === this.mark && e.boss.hp > 0 ? e.boss : e.enemies.find((s) => s.id === this.mark && s.hp > 0 && s.d > .4);
		}
		punch(e) {
			let s = absFn3(e.x - this.lastX);
			if (this.lastX = e.x, this.cast > 0) {
				if (this.turn === 0 && this.cast <= .74) {
					this.turn = 1;
					this.cue(e, 7);
					let i = this.strikeX, r = this.strikeD;
					for (let n of e.enemies) if (!(n.hp <= 0 || n.d < .1 || absFn3(n.x - i) > 4.35 || absFn3(n.d - r) > 6.9)) {
						if (n.kind === "block") {
							n.hp = 0;
							continue;
						}
						e.hit(n, (160 + e.soldiers * 12) * e.power * e.mastery.strength.mech, false);
					}
					e.boss && absFn3(e.boss.d - r) < 7.3 && e.hit(e.boss, (300 + e.soldiers * 14) * e.power * e.mastery.strength.mech, false);
					e.fx("shock", i, r, .45, 3.25, Qs);
				}
				return;
			}
			if (!this.cool && (this.distance += s, this.still = absFn3(e.steer.v) < 1.85 ? this.still + simStep : 0, this.distance >= 1.4 && this.still >= .4)) {
				let i = this.best(e, 4);
				this.strikeX = clamp(i?.x ?? e.x, -4.2, 4.2);
				this.strikeD = clamp((i?.d ?? 10) - (i?.speed || 0) * .44, 5.6, 14.5);
				this.cast = 1.64;
				this.turn = 0;
				this.cool = 2.26 - .19 * (this.power - 1);
				this.still = this.distance = 0;
				this.fired++;
				this.cue(e, 8);
			}
		}
		ride(e) {
			let s = absFn3(e.x) > 1.32 ? Al(e.x) : 0;
			s && (this.side && s !== this.side && !this.cool && (this.cast = 2.48, this.cool = 2.88 - .19 * (this.power - 1), this.from = this.side, this.turn = 0, this.fired++, this.cue(e, 9)), this.side = s);
		}
		dive(e) {
			if (this.mode !== 2 || !this.cast) return;
			let s = 2.48 - this.cast;
			if (this.turn < 3 && s >= .55 + this.turn * .49) {
				let i = this.from * [
					3.62,
					1.1,
					-2.8
				][this.turn++];
				for (let r of e.enemies) r.hp > 0 && r.d > 0 && r.d < 25 && absFn3(r.x - i) < 2.7 && e.hit(r, e.power * e.mastery.strength.pet * (67 + 5.1 * e.soldiers) * (r.elite ? 1.6 : 1), false);
				e.boss && absFn3(e.boss.x - i) < 4 && e.hit(e.boss, e.power * e.mastery.strength.pet * (125 + e.soldiers * 8), false);
				e.fx("shock", i, 12, .68, 1.8, 3211231);
			}
		}
	};
	function makeWave(t, e, s, i, r, n) {
		return {
			mode: t,
			unit: e,
			speed: s,
			boss: i,
			delay: r,
			warning: n
		};
	}
	var Yd = makeWave("opening", .74, .935, .67, .46, .21), Zd = makeWave("build", .86, .97, .96, .21, .12), na = makeWave("reward", .66, .94, .65, .39, .18), ml = makeWave("build", 1.08, 1, 1.04, .12, .07), _d = makeWave("surge", 1.46, 1.06, 1.36, -.075, .02), Af = makeWave("surge", 1.54, 1.064, 1.57, -.09, 0), $d = makeWave("approach", 1.06, 1.018, 1.08, 0, 0), eA = makeWave("summit", 1.79, 1.088, 1.97, -.12, 0), tA = [
		na,
		ml,
		Af,
		na,
		ml,
		Af,
		na,
		ml,
		$d,
		eA
	];
	function aa(t) {
		if (t === 1) return Yd;
		if (t === 2) return Zd;
		if (t === 3) return _d;
		if (t === 6) return makeWave("build", 1.44, 1.026, 1.48, .07, .14);
		if (t === 7) return makeWave("surge", 1.69, 1.046, 1.72, -.03, .1);
		let e = t === 8 ? na : tA[(t - 1) % 10];
		if (t < 6) return e;
		let s = Math.min(1, Math.sqrt((t - 6) / 32)), i = e.mode === "surge" || e.mode === "summit", r = e.mode === "reward";
		return {
			...e,
			unit: e.unit * (1 + s * (i ? 1.18 : r ? .76 : 1)),
			boss: e.boss * (1 + s * (i ? 1.04 : r ? .69 : .88)),
			delay: e.delay - .16 * s
		};
	}
	var pf = [
		"常规",
		"壁盾",
		"裂巢",
		"修复",
		"轰炸",
		"冲锋",
		"猎手",
		"中继",
		"滚轮",
		"钳甲",
		"飞梭",
		"镜鳐",
		"壁甲虫",
		"雷塔",
		"霜轮",
		"彗星兽",
		"裂尾蝎",
		"环卫机",
		"脉冲机",
		"幻影蝶",
		"星核巨像",
		"护锁车",
		"重装哨车",
		"跳帮兵",
		"窃能者"
	], sA = 3.25, oa = [
		["港口突围", "步兵推进，后半段有快袭与重装"],
		["装甲纵队", "正面壁盾减伤，横移至侧面集火"],
		["冰原空袭", "飞行编队横扫，能量弹交错落下"],
		["霓虹裂巢", "紫色裂巢倒下后放出两只幼体"],
		["浮岛补给线", "绿色修复机治疗同排敌人"],
		["熔炉轰炸", "远处的轰炸机会发射扇形弹幕"],
		["沙海冲锋", "黄色冲锋兽在中段突然加速"],
		["冻原追猎", "猎手追随横移，抵近后锁定方向"],
		["风暴合围", "壁盾与治疗协作，轰炸机从侧面切入"],
		["轨道母群", "中继机持续投放增援，优先击破"],
		["日冕天桥", "火雨将至，寻找绿色通道"]
	], iA = [
		[
			0,
			1,
			5,
			2,
			3,
			8,
			4,
			0,
			5,
			9,
			8,
			3,
			2,
			4,
			7,
			9
		],
		[
			4,
			1,
			2,
			4,
			5,
			9,
			8,
			1,
			3,
			4,
			5,
			8,
			2,
			4,
			9,
			1,
			9
		],
		[
			6,
			5,
			0,
			2,
			6,
			8,
			4,
			6,
			3,
			5,
			9,
			8,
			0,
			6,
			2,
			6,
			9
		],
		[
			3,
			7,
			2,
			7,
			9,
			8,
			3,
			0,
			7,
			4,
			7,
			8,
			5,
			7,
			2,
			3,
			7,
			9
		],
		[
			0,
			6,
			4,
			5,
			9,
			8,
			2,
			1,
			6,
			9,
			8,
			3,
			6,
			4,
			0,
			9,
			6,
			9
		],
		[
			9,
			0,
			1,
			9,
			6,
			8,
			9,
			2,
			4,
			9,
			5,
			6,
			8,
			3,
			9,
			4,
			9,
			6,
			9
		],
		[
			3,
			5,
			3,
			2,
			7,
			9,
			8,
			3,
			1,
			3,
			4,
			2,
			7,
			8,
			3,
			9,
			2,
			3,
			9
		],
		[
			2,
			1,
			6,
			5,
			3,
			9,
			8,
			4,
			2,
			5,
			6,
			7,
			9,
			8,
			2,
			3,
			2,
			6,
			9
		],
		[
			4,
			6,
			2,
			7,
			5,
			9,
			8,
			0,
			9,
			4,
			6,
			3,
			2,
			9,
			8,
			4,
			6,
			1,
			3,
			9
		],
		[
			9,
			6,
			1,
			7,
			2,
			4,
			3,
			8,
			9,
			6,
			1,
			2,
			7,
			9,
			8,
			3,
			4,
			6,
			9,
			9
		]
	];
	function mf(t, e, s) {
		let i = Math.floor(e / 6) % 10, r = seededRng(t ^ Math.imul(s, 91373)), n = iA[i], a = aa(s), o = a.mode, l = o === "opening", h = o === "reward", f = o === "surge" || o === "summit", c = 7.58 + Math.min(2.85, s * .136), u = s <= 10 ? n.length : 20, d = Math.round((u - 1) * clamp((s - 2) / 8, 0, 1)), p = Array.from({ length: u }, (y, Q) => ({ time: sA + (Q + Math.floor(Q * d / (u - 1))) * 5.91 })), m = Math.floor(u / 2), A = s === 1 ? 1 / 0 : s === 2 ? p[m].time : 0, v = [], g = [], b = Pi(s), k = zc(s), w = s >= 128 ? (Math.floor((s - 128) / 2) + t) % 10 : k, B = w < 1 ? 0 : (s + Math.floor(t / 11)) % w, x = w >= 0 ? 1 + (s + w * 3 + t) % 7 : 0;
		for (let y = 0; y < u; y++) {
			let Qe = function(L, N, se, ce, be, G = 0, Y = false, ae = 0, le = 31.2) {
				let de = L === "block" ? 14 : 12.4, Oe = Xe ? Math.min(1.25, se * .3) : Math.min(3.22, se * .69), oe = S && y === 0 && se < .4 ? 0 : Q - (le - de) / ce + Oe;
				v.push({
					kind: L,
					t: Math.max(oe, 0),
					x: clamp(N * R, -5.72, 5.72),
					d: le + Math.min(0, oe) * ce,
					speed: ce,
					hp: Math.max(1, Math.round(Se * be * (.96 + .08 * r()))),
					pattern: G,
					aggressive: Y,
					phase: r() * 6.283,
					trait: ae
				});
			};
			var E = Qe;
			let Q = p[y].time, j = y / (u - 1), T = y + 1 < u && p[y + 1].time - Q > 8, M = v.length, S = s === 1 && y < 3, R = r() > .5 ? 1 : -1, I = n[(y + Math.floor((s - 1) / 10) + x * (y % 3 + 1)) % n.length], W = s === 2 && y >= m, X = s > 3 && o === "build" && y >= m, te = f && (y >= 4 && y <= 6 || y >= 10 && y <= 12 || y >= u - 2), ne = h && (y < 4 || y % 5 === 3 || y === u - 2), Z = ne ? [
				1,
				5,
				7,
				2
			][y % 4] : f && (y === 7 || y === 13) ? 8 : I, Se = b * a.unit * (W ? 1.19 + .26 * (y - m) / (u - m) : X ? 1.17 : 1) * ((l ? 4 : 9) + (l ? 21 : 15) * j + 69 * j ** 2) * (Z === 9 ? 1.14 : 1) * (te ? 1.14 : ne ? .71 : 1), ke = ((S ? 7.1 : 8.4) + j * 1.87 + Math.min(2.7, .15 * (s - 1))) * a.speed * (W ? 1.046 : 1), Je = s === 5 && y >= 11, Xe = Je && y === u - 1, C = Xe ? 3 : Je && Z !== 8 ? 5 : S ? Math.max(4, 3 + y) : Z === 8 ? 2 : 4 + Number(ne || te && (y % 2 === 0 || s >= 6)) + +(j > .17) + +(j > .65) + Math.min(3, Math.floor((s - 1) / 3)), z = Xe ? 5 : Je && Z !== 8 ? 6 : S ? 3 + y : Z === 8 ? 4 : 4 + +(y > 3) + +(y > 10) + Math.min(3, Math.floor((s - 1) / 3));
			for (let L = 0; L < C; L++) for (let N = 0; N < z; N++) {
				let se = N / (z - 1) * 2 - 1, ce = 4.95 * se, be = L * 4.72 / C, G = ke, Y = "grunt", ae = 0, le = 0, de = false;
				if (Z === 0 && (ce = se * 4.55 + Math.sign(se) * .5, be += Math.abs(se) * .67), Z === 1 && (ce = (N % 2 ? 1 : -1) * (.87 + 1.12 * Math.floor(N / 2)), be += N * .126), Z === 2 && (ce = se * 3.88, ae = 1, be += N * .078), Z === 3 && (Y = "skitter", G += 2.81, ae = 2, be += r() * .46), Z === 4 && L % 3 === 0 && N % 2 === 0 && (Y = "tank"), Z === 5 && (be += N % 2 * .38, ae = +!L), Z === 6 && L % 2 === 0 && (Y = "drone", ae = 3, be += Math.abs(se) * .74), Z === 7) {
					if (L === 0 && Math.abs(se) < .36) continue;
					L % 2 && (Y = "skitter");
				}
				if (Z === 9 && L === 0 && N % 2 === 1 && (Y = "tank"), !S && Z !== 8) {
					let oe = N === z >> 1;
					s >= 2 && (Z === 4 || Z === 1 || Z === 9) && L === 0 && N % 2 === 0 && (Y = "guard", le = 1, ae = 0);
					s >= 3 && L === 2 && (Z === 6 || i === 2) && N % 3 === 0 && (Y = "drone", ae = 3, de = true);
					s >= 4 && Z === 7 && L === 1 && N % 2 === 0 && (Y = "tank", le = 2, G *= .83);
					s >= 5 && (y % 3 === 1 || i === 4 || i === 8) && L === 1 && oe && (Y = "drone", ae = 3, le = 3, G *= .78);
					s >= 6 && (Z === 9 || Z === 6 && i === 5) && L === 0 && N === z - 1 && (Y = "drone", ae = 3, le = 4, G *= .63, de = true);
					s >= 7 && (Z === 3 || i === 6) && L % 2 === 0 && N % 3 === 1 && (Y = "skitter", ae = 2, le = 5);
					s >= 8 && Z === 2 && L === 0 && N % 2 === 1 && (Y = "guard", ae = 5, le = 6);
					s >= 10 && y % 3 === 0 && L === 1 && oe && (Y = "tank", le = 7, G *= .52, ae = 0);
					L === 0 && N === 1 && (y % 2 === 0 || s > 2 || j > .49) && (de = true);
					(s >= 5 || j > .52) && L === Math.floor(C / 2) && N === z - 2 && (de = true);
				}
				if (le || (Y === "skitter" && N % 2 === 0 || Y === "grunt" && L % 3 === 1 && N % 3 === 0 ? le = 8 : Y === "tank" || Y === "grunt" && L % 4 === 0 && N % 3 === 1 ? le = 9 : (Y === "drone" || Y === "grunt" && L % 3 === 2 && N % 3 === 2) && (le = 10)), w >= 0 && Z !== 8 && L === 1 && N === (y % 2 ? z - 2 : 1)) {
					let oe = y % 3 === 2 ? B : w;
					le = 11 + oe;
					Y = oe === 0 || oe === 6 || oe === 7 || oe === 8 ? "drone" : oe === 3 || oe === 4 ? "skitter" : "tank";
					G *= oe === 2 || oe === 7 ? .66 : oe === 3 ? .87 : .84;
					de = oe === 2 || oe === 7 || oe === 8;
					ae = 0;
				}
				S ? (ce = se * (1.22 + y * .42), be = L * (y === 0 ? 3.36 : 4.25) / C + N % 2 * .15) : ne ? (ce *= .76, de = false) : l ? ((y === 8 || y === 12) && (ce = (y === 8 ? -1 : 1) * (3.14 + se * 1.86)), de = de && y >= 5 && (y % 2 === 0 || y >= 11) && L === 0) : s === 2 ? de = W ? de || Z !== 8 && y % 3 === 2 && L === 1 && N === z - 1 : de && y >= 2 && (L === 0 || y % 2 === 0) : h ? de = de && y % 2 === 0 : o === "build" ? de = de && (L === 0 || y % 3 === 1 || X) : te && Z !== 8 && L === 1 && N === z - 1 && (de = true);
				o === "summit" && Z !== 8 && y > 1 && L === C - 1 && N === 1 && (de = true);
				Qe(Y, ce, be, G, (Y === "tank" ? 2.37 : Y === "skitter" ? .61 : Y === "drone" ? .89 : Y === "guard" ? 1.49 : 1) * (le >= 11 ? 3.6 : le === 7 ? 1.8 : S ? .75 : 1), ae, de, le, S && y === 0 ? 14 + L * 1.65 : S && y === 1 ? 22 + L % 2 * .86 : 30.5 + L % 2 * .86);
			}
			let K = l ? y === 9 || y === 14 : h ? y === 6 || y === u - 3 || Z === 9 && !ne : Z === 9 || y === u - 2 || y === 6 || W && (y === m || y === m + 4) || s >= 4 && y % 5 === 2 || te && y % 3 === 1;
			if (!S && K && Z !== 8) {
				let L = w >= 0 && (y % 2 === 0 || y === u - 2);
				Qe("elite", 0, .47, ke * .75, L ? 10.55 : 6.41, L ? 0 : 4, !l && !h || y >= u - 3, L ? 11 + w : 0);
			}
			(Z === 8 || y === u - 2 || h && y === 2 || l && y === 3) && Qe("cache", 3, .8, c, 1.75);
			let q = l ? y === 7 || y === 13 : s === 2 ? y === 4 || y === 10 || y === 15 : h ? !ne && y % 5 === 1 : o === "build" ? y % 3 === 1 : y % 3 === 1 || s > 5 && y % 2 === 0;
			if (!S && Z !== 8 && y > 2 && q) {
				let L = l ? 0 : pickRandom([
					-4.35,
					-2.7,
					0,
					2.7,
					4.35
				], r);
				Qe("block", L, 1.16, c, 999999);
				(s >= 7 && !h && o !== "build" || s >= 6 && te) && Z !== 3 && Qe("block", L >= 0 ? -3.42 : 3.42, 2.28, c, 999999);
			}
			if (T) {
				let L = v.length;
				for (let N = M; N < L; N++) {
					let se = v[N];
					se.kind === "block" || se.kind === "cache" || se.kind === "elite" || (N - M) % 4 === 3 || v.push({
						...se,
						t: se.t + 5.91,
						x: clamp(-se.x * .91 + R * .41, -5.65, 5.65),
						pattern: se.pattern || ((N - M) % 3 === 0 ? 1 : 0),
						hp: Math.ceil(se.hp * .89),
						aggressive: se.aggressive && !h
					});
				}
			}
			let H = l ? y === 6 || y === 9 || y === 11 || y === 14 : s === 2 ? W ? y === m || y % 2 === 0 || y === u - 2 : y >= 3 && y % 3 === 0 : h ? y >= 4 && !ne && y % 3 === 2 : o === "build" ? y % 2 === 1 || s >= 5 && y % 4 === 2 : f ? y >= 2 && (te || y % 2 === 1 || s >= 6) : y >= 1 && y % 3 !== 0;
			if (!S && y < u - 1 && (Z !== 8 || W) && H) {
				g.push(Q + .73);
				let L = s === 3 ? y === 5 || y === 6 || y === 9 || y === 11 || y === 12 || y === u - 2 : o === "summit" ? y >= 4 : te && y % 4 !== 0;
				(f && L || W && y === m + 4 || X && (y % 4 === 2 || y === u - 2 || y % 5 === 3) || o === "approach" && y > m && y % 3 === 1) && g.push(Q + 2.94);
				T && s >= 8 && (!h || y % 2 === 0) && g.push(Q + 6.94);
			}
		}
		if (s >= 6) for (let y = 0; y < v.length; y++) {
			let Q = v[y], j = p[u - 1].time + 2.05;
			if (Q.t > j && (Q.d += (Q.t - j) * Q.speed, Q.t = j), !(Q.kind === "cache" || Q.kind === "block") && (Q.kind === "elite" && (Q.hp = Math.ceil(Q.hp * (s < 10 ? 1.7 : 3.15))), Q.kind === "elite" || y % 4 < (s < 8 ? 2 : 3))) {
				let T = p[u - 1].time + 1.55 - Q.t, M = Math.max(0, Math.min(Q.d - (20.4 + (.5 + .5 * Math.sin(Q.phase)) * 2.95), T * Q.speed));
				Q.d -= M;
				Q.t += M / Q.speed;
			}
		}
		let D = af(t, s, b, a, p, v);
		if (s === 5) for (let y of v) {
			if (y.kind === "block" || y.kind === "cache") continue;
			let Q = y.t / p[u - 1].time, j = y.kind === "tank" || y.kind === "elite" || y.kind === "guard";
			y.hp = Math.ceil(y.hp * (j ? 1.75 + 12.36 * Q : 1.01 + 5.35 * Q) * (1 + 4.48 * clamp((Q - .58) / .35, 0, 1)));
		}
		return {
			incidents: D,
			pace: a,
			gates: p,
			queue: v.sort((y, Q) => y.t - Q.t),
			bossAt: p[u - 1].time + 1.55,
			pressureAt: A,
			scroll: c,
			raids: g,
			chapter: k,
			invader: w,
			crew: w < 0 ? oa[i][0] : It[w].name + " · " + oa[i][0]
		};
	}
	function vl(t, e) {
		let s = 20 + Math.min(23, 9 + Math.floor(e / 3)), i = -1, r = 0;
		for (let n of t.queue) {
			if (n.kind === "cache" || n.kind === "block" || n.drop || n.speed <= 0 || (n.trait || 0) >= 21) continue;
			e >= 6 && e <= 8 && n.kind !== "elite" && (n.hp = Math.ceil(n.hp * 2.1));
			let a = n.t - i;
			a > 1.85 ? r = Math.min(.91, (a - 1.85) * .54) : r = Math.max(0, r - a * .5);
			i = n.t;
			let o = s + 2.2 + n.speed * (.63 + .12 * Math.cos(n.phase)), l = Math.max(.52, (o - n.d) / n.speed), h = Math.max(0, n.t - l);
			n.d = Math.max(n.d + (n.t - h) * n.speed, e === 1 ? 21.2 : Math.min(o, s + 6));
			n.t = Math.max(0, h - r);
		}
		return t.queue.sort((n, a) => n.t - a.t), t;
	}
	var makeBeat = (t, e, s, i, r) => ({
		name: t,
		beats: e,
		seals: s,
		motion: i,
		trim: r
	}), Cr = [
		makeBeat("陨坑余火", "TO", "C", 0, 16748852),
		makeBeat("燕尾穿心", "DB", "EA", 1, 11310079),
		makeBeat("蛇环收束", "IC", "2", 2, 4650692),
		makeBeat("双轨变道", "OE", "Bd", 3, 16762436),
		makeBeat("光镜反折", "TA", "EC", 4, 16742861),
		makeBeat("蜂巢封口", "BI", "1E", 5, 4711935),
		makeBeat("猎影回身", "CT", "Ac", 6, 16739926),
		makeBeat("冰川断面", "IH", "cE", 7, 9104127),
		makeBeat("雷索换极", "DI", "40", 8, 13935615),
		makeBeat("日轮逆行", "EDB", "DCB", 9, 16755780),
		makeBeat("沙时回卷", "BTA", "bD", 3, 16764528),
		makeBeat("暗涌回潮", "HC", "3A", 2, 3733994),
		makeBeat("织网倒刺", "xC", "De", 4, 16750025),
		makeBeat("磁极过载", "BOE", "Ae", 1, 6142719),
		makeBeat("双棱分光", "EI", "BdB", 8, 11572735),
		makeBeat("钟摆回响", "CAC", "E0", 6, 16749658),
		makeBeat("岚眼折跃", "yB", "2A", 5, 7333887),
		makeBeat("幻影反扑", "TD", "D2", 7, 12899583),
		makeBeat("碎岩通路", "IHO", "cB", 0, 16156482),
		makeBeat("声呐回波", "RC", "0E", 9, 6081279),
		makeBeat("焰羽风切", "wD", "A1", 1, 16737857),
		makeBeat("裂隙合流", "OIL", "eA", 4, 13275391),
		makeBeat("星隐残光", "TC", "dB", 6, 9677567),
		makeBeat("虹桥重连", "vIE", "CEB", 2, 9240509),
		makeBeat("破晓协奏", "BHD", "C4A", 8, 16766294)
	], rA = new Set(Cr.map((t) => t.beats.replace(/H/g, "h").replace(/L/g, "l").replace(/R/g, "r"))), nA = [
		-4.23,
		-2.11,
		0,
		2.11,
		4.23
	];
	function vf(t) {
		if (t <= 33) return Cr[t - 9];
		let e = getBoss(t), s = "ABCDEabcde01234", i = "ABCDElbhdrvwxyz", r = 17;
		for (let l of e.road) r = Math.imul(r, 31) + l.charCodeAt(0) >>> 0;
		let n = r % 10, a = Array.from(e.road.slice(0, 3), (l, h) => {
			let f = Math.max(0, i.indexOf(l));
			return s[(f + (h === 1 ? 7 : 2) + n) % 15];
		}).join(""), o = Array.from(e.road, (l) => l === "T" ? "T" : i[(i.indexOf(l) + 6) % 15]).join("");
		return makeBeat("星阵 · " + e.skill, rA.has(o) ? o + "O" : o, a, n, Cr[e.motif].trim);
	}
	var bl = (t) => vf(t).motion, la = class {
		constructor() {
			this.profile = Cr[0];
			this.active = 0;
			this.index = 0;
			this.progress = 0;
			this.goal = 0;
			this.left = 0;
			this.target = 0;
			this.hold = 0;
			this.elapsed = 0;
			this.replies = 0;
			this.heat = 0;
			this.axis = 1;
			this.exposed = 0;
		}
		reset(e) {
			this.profile = e >= 9 ? vf(e) : Cr[0];
			this.active = this.exposed = this.replies = this.heat = 0;
		}
		absorb(e, s, i, r = 1) {
			if (this.exposed > 0 || e < 9) return s;
			let n = s / i, a = Math.max(0, this.heat - .115), o = n / (1 + a * (31 + a * 345) + Math.max(0, n - .06) * 2.8);
			return this.heat = Math.min(.77, this.heat + o / r), o * i;
		}
		followup(e, s) {
			let i = this.profile, r = gateReward(i.beats, e.x, getBoss(e.round).motif, s);
			for (let n = r; n; n = n.next) n.pursuit = i.name;
			return r;
		}
		invite(e, s) {
			!e.boss || e.round < 9 || s.style === undefined || s.pursuit || s.next || s.weather !== undefined || (this.index = 0, this.axis = e.half ? -1 : 1, this.elapsed = this.hold = this.progress = 0, this.left = this.active = 1.28 + this.profile.seals.length * .73, e.bossWait = Math.max(e.bossWait, this.left + .22), e.hazards.length = 0, e.late.weak = undefined, this.aim());
		}
		aim() {
			let e = this.profile.seals.charCodeAt(this.index), s = e < 65, i = e >= 97, r = e - (s ? 48 : i ? 97 : 65);
			this.target = this.axis * clamp(nA[r] + (s ? 1.34 * Math.sin(this.elapsed * 2.27) : 0), -4.87, 4.87);
			this.goal = s ? .56 : i ? .39 : .065;
		}
		step(e, s) {
			if (this.heat = Math.max(0, this.heat - simStep * .081), this.exposed = Math.max(0, this.exposed - simStep), !this.active) return;
			if (e.warning || e.bossGuard > 0) {
				e.bossWait = Math.max(e.bossWait, this.left + .16);
				return;
			}
			if (this.elapsed += simStep, this.left -= simStep, this.left <= 0) {
				this.active = 0;
				return;
			}
			if (this.aim(), Math.abs(e.x - this.target) < 1.39 ? this.hold += simStep : this.hold = Math.max(0, this.hold - simStep * .29), this.progress = Math.min(1, this.hold / this.goal), this.progress < 1) return;
			let i = this.target;
			if (this.hold = this.progress = 0, ++this.index < this.profile.seals.length) {
				this.aim();
				e.fx("loot", i, 3, .7, .87, 5308374);
				return;
			}
			this.active = 0;
			this.exposed = 1.74;
			this.heat = 0;
			this.replies++;
			e.charge(16);
			e.overdrive = Math.max(e.overdrive, 1.74);
			let r = e.enemies.find((n) => n.kind === "node" && n.hp > 0) ?? s;
			e.fx("crack", r.x, r.d, r.y, 1.61, 5046223, "反制破甲");
			e.fx("shock", r.x, r.d, r.y, 2.51, 5046223, "反制破甲");
			e.fx("graze", e.x, 3, 1.1, 1, 5570529, "破甲 · 超频");
			e.hit(r, r.max * (r === s ? .075 : .38), false);
		}
		move(e, s, i) {
			let r = e.age * (i ? 1.16 : 1), n = Math.sin(r), a = Math.cos(r), o = 0, l = 0;
			switch (this.profile.motion) {
				case 0:
					o = 3.1 * Math.sin(.82 * r);
					l = 1.46 * a;
					break;
				case 1:
					o = 3.56 * Math.tanh(2 * Math.sin(r * 1.35));
					l = .63 * n;
					break;
				case 2:
					o = 3.94 * n;
					l = 1.88 * Math.sin(2 * r);
					break;
				case 3:
					o = 3.75 * Math.tanh(3.8 * Math.cos(.87 * r));
					l = 1.48 * Math.cos(r * 1.74);
					break;
				case 4:
					o = -3.36 * Math.sin(.74 * r);
					l = 1.37 * Math.abs(n) - .81;
					break;
				case 5:
					o = 2.56 * n + Math.sin(2.86 * r);
					l = 1.37 * a;
					break;
				case 6:
					o = 3.24 * Math.cos(r * .73);
					l = -2.21 * Math.pow(.5 + .5 * n, 4);
					break;
				case 7:
					o = 1.89 * Math.sin(r * .62);
					l = 2 * Math.sin(r * .41);
					break;
				case 8:
					o = 3.11 * Math.sin(1.35 * r) * a;
					l = 1.61 * Math.cos(r * 2.15);
					break;
				default:
					o = 2.64 * a + .83 * Math.cos(r * .47);
					l = 1.92 * n;
			}
			let h = Math.min(1, e.age);
			e.x = o * (s ? .58 : 1) * h;
			e.d += l * h;
		}
	};
	var bf = {
		P: ["追影钉刺", 6],
		S: ["蛇潮移隙", 2],
		C: ["断轨炮台", 3],
		M: ["镜面夹击", 4],
		F: ["蜂巢合闸", 5],
		L: ["双极接力", 13],
		R: ["回溯雷区", 8]
	}, aA = [
		["P", "M"],
		["S", "F"],
		["CS", "PC"],
		["MP", "RM"],
		["FC", "SF"],
		["PR", "RMP"],
		["FS", "CLF"],
		["RL", "LRM"],
		["SL", "MSL"],
		["RP", "SRP"],
		["SC", "FCS"],
		["LF", "PLM"],
		["LM", "MLF"],
		["MF", "RFS"],
		["RS", "PSR"],
		["SP", "LSF"],
		["MR", "RPM"],
		["CF", "MFC"],
		["FS", "CSL"],
		["LP", "PLR"],
		["FM", "SML"],
		["PC", "RLCP"],
		["LSR", "FLMS"],
		["CMP", "SRLC"]
	], ha = "PSCMFLR";
	function oA(t, e) {
		let s = getBoss(t), i = t < 12 ? 1 : t < 30 ? 2 : t < 50 ? 3 : t < 80 ? 4 : 5, r = Math.min(5, i + +(e > 0 && t >= 15)), n = e ? s.final : s.road, a = aA[t - 10]?.[e % 2] || "", o = 0;
		for (; a.length < r;) {
			let h = ((n.charCodeAt(o % n.length) || s.motif) + s.motif * 5 + t * 3 + e + o * 11) % ha.length;
			ha[h] === a[a.length - 1] && (h = (h + 1) % ha.length);
			a += ha[h];
			o++;
		}
		return a.slice(0, r);
	}
	function Qr(t, e) {
		t.radius = 2.25;
		let s = t.radius, i = 1.34 + s, r = t.spots;
		r.length = 2;
		r[0] = e - i;
		r[1] = e + i;
		r[0] - s > -5.65 && r.push(r[0] - 2 * s + .04);
		r[1] + s < 5.65 && r.push(r[1] + 2 * s - .04);
		t.safe = e;
	}
	function ca(t, e) {
		t.safe = bestLaneSpot(t.spots, t.radius, e);
	}
	function lA(t, e, s, i) {
		let r = e > .42 ? -1 : e < -.42 ? 1 : i, n = r * (t === "S" ? 3.55 : 3.86), a = t === "L" ? 2.64 : t === "S" ? 2.34 : t === "F" || t === "P" ? 2.06 : 1.84, o = {
			kind: t,
			from: e,
			to: n,
			origin: s,
			locked: true,
			progress: 0,
			open: false,
			riposte: false
		}, l = {
			art: o,
			spots: [],
			style: bf[t][1],
			pursuit: bf[t][0],
			time: a,
			ttl: a,
			radius: 1.72,
			power: 7,
			heavy: true
		};
		switch (t) {
			case "P":
				l.tracking = .71;
				l.spots = [clamp(e, -4.45, 4.45)];
				l.radius = 2.03;
				ca(l, e);
				break;
			case "S":
				o.from = -n * .76;
				o.locked = false;
				Qr(l, o.from);
				break;
			case "C":
				Qr(l, n);
				break;
			case "M": {
				let h = Math.max(.85, Math.abs(e));
				l.spots = [-h, h];
				l.radius = 1.69;
				ca(l, e);
				break;
			}
			case "F":
				l.spots = [
					-5.45,
					0,
					5.45
				];
				l.radius = 1.57;
				l.safe = -r * 2.72;
				o.locked = false;
				break;
			case "L":
				l.star = -r * 2.6;
				Qr(l, n);
				break;
			case "R":
				l.spots = [e];
				Math.abs(s - e) > 1.42 ? l.spots.push(s) : l.spots.push(e > 0 ? -3.41 : 3.41);
				l.radius = 1.71;
				ca(l, e);
				break;
		}
		return l;
	}
	var fa = class {
		constructor() {
			this.sequence = "";
			this.cursor = 0;
			this.previous = 0;
			this.opening = false;
			this.second = false;
			this.cycle = 0;
			this.rotate = 2;
			this.counter = false;
			this.recorded = 0;
			this.lastLane = 0;
			this.recordAt = 0;
		}
		reset() {
			this.sequence = "";
			this.cursor = this.cycle = 0;
			this.opening = this.second = false;
			this.rotate = 2;
			this.counter = false;
			this.previous = 0;
			this.lastLane = this.recordAt = this.recorded = 0;
		}
		cast(e) {
			if (!e.boss || (e.boss.age >= this.recordAt && (this.recorded = this.recordAt ? this.lastLane : e.x, this.lastLane = e.x, this.recordAt = e.boss.age + .84), e.warning || e.duel.active || e.boss.age < .42)) return false;
			let s = !this.opening, i = e.half && !this.second && e.bossPhase > 0;
			if (!s && e.bossWait > 0 && !i) return false;
			if (this.cursor >= this.sequence.length) {
				if (!s && !i && (!this.second || e.bossPhase < this.rotate)) return false;
				this.sequence = oA(e.round, this.cycle++);
				this.cursor = 0;
				this.counter = false;
				s ? (this.opening = true, this.previous = e.x) : (this.second = true, this.rotate = e.bossPhase + 2);
			}
			let r = (e.round + this.cursor + this.cycle) % 2 ? 1 : -1, n = this.sequence[this.cursor++], a = lA(n, e.x, n === "R" ? this.recorded : this.previous, r);
			return this.previous = e.x, a.step = this.cursor, a.total = this.sequence.length, this.counter && this.cursor === this.sequence.length && (a.art.riposte = true, a.pursuit = "反扑 · " + a.pursuit), e.warning = a, e.hazards.length = 0, e.late.weak = undefined, e.bossWait = a.time + .23, e.fx("alarm", e.x, 0, 2, 1, 16741455, a.pursuit), true;
		}
		finish(e, s) {
			if (e.round >= 20 && s && !s.open && !this.counter) {
				let i = s.kind === "R" ? "M" : "R";
				this.sequence += this.sequence.endsWith(i) ? "P" : i;
				this.counter = true;
			}
			e.bossWait = this.cursor < this.sequence.length ? .21 : .52;
		}
		step(e, s) {
			let i = s.art, r = s.time - s.ttl;
			if (i.kind === "S" && !i.locked) {
				let o = clamp((r - .18) / 1.18, 0, 1);
				Qr(s, i.from + (i.to - i.from) * o * o * (3 - 2 * o));
				i.locked = o >= 1;
			}
			if (i.kind === "F" && !i.locked && (s.safe = (e.x < 0 ? -1 : 1) * 2.72, r >= .85 && (i.locked = true, i.to = s.safe, Qr(s, i.to))), s.tracking) {
				r > .24 && Math.abs(i.origin - s.spots[0]) > 2.1 && (s.spots[1] = i.origin);
				ca(s, e.x);
				return;
			}
			if (i.open || !i.locked || s.star !== undefined && !s.touched) return;
			let n = Math.abs(e.x - s.safe) < 1.03 && !s.spots.some((o) => Math.abs(o - e.x) < s.radius), a = i.kind === "C" ? .52 : .32;
			if (i.progress = n ? Math.min(1, i.progress + simStep / a) : 0, !(i.progress < 1)) {
				if (i.open = true, i.kind === "C") {
					e.fx("crack", e.x, 6, 1, 1.26, 5570508, "炮台击破");
					e.charge(12);
					e.overdrive = Math.max(e.overdrive, 1.15);
					e.warning = undefined;
					this.finish(e);
					return;
				}
				e.fx("loot", e.x, 4, .39, .82, 5767120);
			}
		}
	};
	var hA = [
		1,
		.83,
		.65,
		.46,
		.32,
		.22,
		.16,
		.11,
		.07
	];
	function kf(t, e) {
		let s = seededRng(t.seed ^ Math.imul(t.round, 1563025) ^ Math.imul(e, 2654435761)), i = t.round < 4 ? (seededRng(t.seed ^ 4749869)() - .5) * .22 * (4 - t.round) / 3 : 0;
		return clamp(s() + i, 0, .99999999);
	}
	function da(t) {
		return t.round <= 2 ? 0 : t.round <= 5 ? 1 : t.round <= 10 ? 2 : 3;
	}
	function Aa(t) {
		return t.rules === 790 ? [
			18,
			11,
			7,
			5
		][da(t)] : 25;
	}
	function Dr(t) {
		return t.rules === 790 ? [
			20,
			14,
			10,
			8
		][da(t)] : 20;
	}
	function Ds(t, e, s, i, r = false) {
		let n = da(t), a = kf(t, i), o = (l, h) => l + Math.floor(a * (h - l + 1));
		if (!n) return ua(t, e, s, i);
		if (e === "force" || e === "squadPower") {
			let h = e === "squadPower" ? [
				0,
				o(10, 19),
				o(7, 14),
				o(5, 10)
			][n] : [
				0,
				o(8, 15),
				o(5, 10),
				o(3, 7)
			][n];
			return r ? h + Math.ceil(h * .55) : h;
		}
		if (e === "rate") return [
			0,
			o(10, 17),
			o(7, 13),
			o(5, 10)
		][n] + (r ? 4 : 0);
		if (e === "men") return [
			0,
			o(3, 5),
			o(2, 4),
			o(2, 3)
		][n] + (r ? 2 : 0);
		if (e === "maxHP") {
			let l = [
				0,
				o(12, 19),
				o(9, 15),
				o(6, 12)
			][n] * (r ? 2 : 1);
			return Math.max(3, Math.round(l / (1 + Math.max(0, t.maxHP - 500) / 640)));
		}
		return e === "reach" ? Math.min(s, o(1, n === 1 ? 3 : 2) + (r ? 1 : 0)) : e === "armor" && s > 1 ? a < .78 ? 1 : 2 : e === "hp" ? r ? o(42, 66) : o(19, 32) : s;
	}
	function kl(t, e) {
		let s = statCapFor(t, "rate") - t.rate;
		return s <= e + 4 ? s : Math.min(e, s - 5);
	}
	function gl(t, e) {
		let s = seededRng(t.seed ^ Math.imul(t.round, 11987) ^ Math.imul(t.passed + 1, 45991) ^ e), i = [];
		if (t.rounds < statCapFor(t, "rounds") && i.push(makeEffect("rounds", "+", 1)), t.rate <= statCapFor(t, "rate") - 5) {
			let n = makeEffect("rate", "+", kl(t, Ds(t, "rate", 20, e)));
			i.push(n);
			t.round > 2 && i.push(n);
		}
		t.effect < statCapFor(t, "effect") && i.push(makeEffect("effect", "+", 1));
		t.engagement < mt(t) && t.reach < statCapFor(t, "reach") && i.push(makeEffect("reach", "+", Math.min(mt(t) - t.engagement, statCapFor(t, "reach") - t.reach, 2)));
		let r = s() < .5 ? slotCatalog.ammo : slotCatalog.gun;
		return i.push(r[Math.floor(s() * r.length)]), i[Math.floor(s() * i.length)];
	}
	function wf(t, e) {
		let s = da(t), i = [
			3,
			4,
			5,
			6
		][s], r = seededRng(t.seed ^ Math.imul(8179, t.round))(), n = (t.passed + Math.floor(r * i)) % i === 0, a = false;
		for (let o = 0; o < 2; o++) {
			let l = e[o], h = t.passed * 2 + o + 217;
			if (!("field" in l)) continue;
			let f = l.field;
			if (f === "force") {
				if (t.round > 1 && !n || a) {
					e[o] = gl(t, h);
					continue;
				}
				a = true;
				s && (e[o] = makeEffect(f, l.op, Ds(t, f, 25, h)));
			} else f === "rate" ? e[o] = t.rate > statCapFor(t, "rate") - 5 ? gl(t, h) : makeEffect("rate", "+", kl(t, s ? Ds(t, f, 20, h) : Math.max(5, l.n))) : s && (f === "squadPower" || f === "men" && l.op === "+") ? e[o] = makeEffect(f, "+", Ds(t, f, l.n, h)) : s && f === "men" && t.soldiers >= 12 && l.op === "×" && (e[o] = makeEffect("men", "+", Ds(t, f, 4, h)));
		}
		return e;
	}
	function ua(t, e, s, i) {
		let r = kf(t, i), n = hA[Math.min(8, t.round - 1)], a = (o, l) => o + Math.floor(r * (l - o + 1));
		if (e === "men" && t.round === 1 && t.passed === 0 && i === 1) return a(1, 6);
		if (e === "rate" && t.round === 1 && t.passed === 1 && i === 3) return a(15, 30);
		if (e === "rounds") return s === 1 && t.round <= 2 && r > .954 ? 2 : s;
		if (e === "reach") {
			let o = t.round === 1 ? 2 : t.round <= 5 ? 1 : 0;
			return a(Math.max(1, s - o), s + o);
		}
		if (e === "men" || e === "rate" || e === "force" || e === "squadPower" || e === "maxHP" || e === "hp") {
			let o = e === "men" ? Math.min(3, s * .59) : e === "rate" ? s * .32 : s * .31, l = Math.min(s - 1, Math.round(o * n));
			return a(s - l, s + l);
		}
		return s;
	}
	function xf(t, e) {
		return e === "men" ? 1 / 0 : e === "hp" ? Math.max(0, t.maxHP - t.hp) : e === "reach" ? Math.min(statCapFor(t, "reach") - t.reach, mt(t) - t.engagement) : Math.max(0, statCapFor(t, e) - t[e]);
	}
	function gf(t, e, s) {
		if (!("field" in e) || e.op !== "+") return e;
		let i = e.field, r = 1 + t.passed * 2 + s, n = t.rules === 790 ? Ds(t, i, e.n, r) : ua(t, i, e.n, r), a = Math.min(n, xf(t, i));
		return a > 0 ? a === e.n ? e : makeEffect(i, "+", a) : i === "hp" || i === "maxHP" ? makeEffect("maxHP", "+", 12) : i === "armor" ? makeEffect("shell", "+", 1) : i === "squadRounds" ? makeEffect("squadPower", "+", 19) : t.rules === 790 ? i === "squadRank" || i === "squadPower" ? makeEffect("men", "+", 3) : i === "shell" || i === "mount" || i === "companion" || i === "supply" ? makeEffect("maxHP", "+", 10) : gl(t, r) : makeEffect("force", "+", 18);
	}
	function yf(t, e) {
		return [gf(t, e[0], 0), gf(t, e[1], 1)];
	}
	var cA = new Set([
		"swiftPet",
		"swiftMech",
		"swiftSide",
		"fastAir"
	]);
	function pa(t, e) {
		let s = 5333362;
		for (let o = 0; o < e.key.length; o++) s = Math.imul(s ^ e.key.charCodeAt(o), 16777619);
		s ^= Math.imul(t.rerolls + 1, 271363);
		let i = e.stat, r = e.amount || 0;
		i && r > 0 && (t.rules === 790 ? (r = Ds(t, i, r, s, true), i === "rate" && (r = kl(t, r))) : e.key !== "bulkLife" && i !== "rounds" && (r = ua(t, i, r, s)), r = Math.min(r, xf(t, i)));
		let n = cA.has(e.key) ? (t.rules === 790 ? Ds : ua)(t, "rate", 25, s ^ 4174100) : 0, a = e.name;
		return i && r !== e.amount && e.key !== "bulkLife" && (a = a.replace(/\d+/, String(r))), {
			amount: r,
			haste: n,
			name: a
		};
	}
	function wl(t, e, s) {
		let i = e.tiers?.[s - 1] || e.effect, r = t.speedBonus[e.key];
		if (r) return {
			name: e.name,
			detail: i.replace("25%", r + "%")
		};
		let n = t.cardTotals[e.key];
		if (n !== undefined && e.key === "bulkLife" && t.rules === 790) return {
			name: e.name,
			detail: s === 1 ? i.replace("20", String(n)) : "生命上限 +" + n + " · 护甲 +" + s
		};
		if (n === undefined || !e.stat || !e.amount || e.key === "bulkLife") return {
			name: e.name,
			detail: i
		};
		let a = e.name.replace(/\s*\+?\d+[% 人]*$/, ""), o = [
			"force",
			"rate",
			"squadPower"
		].includes(e.stat) ? "%" : e.stat === "men" ? " 人" : "";
		if (a === e.name) return {
			name: e.name,
			detail: i
		};
		let l = " +" + n + o;
		return s === 1 ? {
			name: a + l,
			detail: i.replace(String(e.amount), String(n))
		} : {
			name: a,
			detail: "累计强化" + l
		};
	}
	// 战斗模拟核心：固定步长 simStep=1/120，数值与原版逐项一致，勿改时序
	var { sin: sinFn4, cos: cosFn2, min: minFn3, max: maxFn2, abs: absFn4 } = Math, fA = {
		grunt: .427,
		tank: .678,
		skitter: .431,
		drone: .49,
		elite: 1.036,
		guard: .584,
		cache: .744,
		block: .77,
		boss: 2.19,
		node: .991
	}, Bf = {
		grunt: .84,
		tank: 1.02,
		skitter: .44,
		drone: 1.66,
		elite: 1.36,
		guard: .836,
		cache: .71,
		block: .464,
		boss: 2.04,
		node: 1.42
	}, colorAccent = 6483967, colorBright = 16761134, simStepAlias = simStep, bt = class t {
		constructor(e, s = Dn(), i = 795) {
			this.revision = i;
			this.fusion = new Mn();
			this.mastery = new Gn();
			this.duel = new la();
			this.arts = new fa();
			this.hullWins = Array(12).fill(0);
			this.rail = new ia();
			this.sector = new Un();
			this.steer = new SteerController();
			this.contacts = new Zn();
			this.inactive = [];
			this.arcs = [];
			this.crownTime = 0;
			this.crownX = 0;
			this.crownD = 0;
			this.idShots = 0;
			this.round = 1;
			this.t = 0;
			this.elapsed = 0;
			this.distance = 0;
			this.passed = 0;
			this.kills = 0;
			this.totalKills = 0;
			this.score = 0;
			this.lost = 0;
			this.hits = 0;
			this.combo = 0;
			this.bestCombo = 0;
			this.chainTime = 0;
			this.squads = [];
			this.enemies = [];
			this.shots = [];
			this.hazards = [];
			this.events = [];
			this.load = emptyLoadout();
			this.known = new Set(["rifle"]);
			this.synergies = {
				heat: 0,
				volt: 0,
				frost: 0,
				swarm: 0,
				none: 0
			};
			this.gearLevel = {
				gun: 1,
				troop: 0,
				ammo: 0,
				side: 0,
				suit: 0,
				pet: 0
			};
			this.half = false;
			this.bossGuard = 0;
			this.bossWait = 0;
			this.bossPhase = 0;
			this.nodes = 0;
			this.breach = 0;
			this.storm = 0;
			this.armor = 0;
			this.rounds = 1;
			this.rate = 100;
			this.force = 100;
			this.energy = 0;
			this.invincible = 0;
			this.overdrive = 0;
			this.perfect = 0;
			this.repairs = 0;
			this.supplies = 0;
			this.casts = 0;
			this.sideTime = 0;
			this.petTime = 0;
			this.petKick = 0;
			this.sideKick = 0;
			this.swarmTime = 1;
			this.surgeCD = 0;
			this.modules = [];
			this.kit = {};
			this.teams = [];
			this.ammoLights = [];
			this.ammoMix = 0;
			this.gunCopies = 0;
			this.assistAt = {};
			this.fireSpeed = 1;
			this.eliteDamage = 1.21;
			this.ammoBoost = 1;
			this.critScale = 2;
			this.shellTime = 1;
			this.sideTeam = [];
			this.petTeam = [];
			this.sideTurn = 0;
			this.petTurn = 0;
			this.sideReady = 0;
			this.petReady = 0;
			this.guest = "";
			this.guestTime = 0;
			this.wing = "";
			this.wingTime = 0;
			this.next = 0;
			this.serial = 0;
			this.assist = true;
			this.burstTimer = 0;
			this.volley = 0;
			this.end = "";
			this.reason = "";
			this.history = [];
			this.defense = new Si(1);
			this.loneMarks = 0;
			this.coreCount = 0;
			this.coreX = 0;
			this.coreDrop = 0;
			this.coreWait = 0;
			this.coreReady = 0;
			this.fractures = 0;
			this.debt = 0;
			this.excessHeal = 0;
			this.revived = false;
			this.formationPulse = 0;
			this.shieldsSpent = 0;
			this.stats = {
				cores: 0,
				coreDrops: 0,
				specials: 0,
				protected: 0,
				revivals: 0,
				leaks: 0,
				rescues: 0,
				failures: 0,
				bounties: 0,
				lineDamage: 0,
				damage: 0,
				linksFound: 0,
				evolutions: 0,
				fusions: 0,
				fieldHits: 0,
				main: 0,
				side: 0,
				pet: 0,
				chain: 0,
				armor: 0,
				reinforced: 0,
				primaryHits: 0,
				explosions: 0,
				shock: 0,
				shots: 0,
				guardians: 0,
				shards: 0,
				nodes: 0,
				breaches: 0,
				mech: 0,
				air: 0,
				wingmen: 0
			};
			this.scoreTicket = "";
			this.saveId = "";
			this.settled = false;
			this.hp = 100;
			this.maxHP = 100;
			this.rankXP = 0;
			this.armyRank = 0;
			this.reach = 0;
			this.effect = 0;
			this.squadPower = 100;
			this.squadRounds = 1;
			this.supply = 0;
			this.companion = 0;
			this.mount = 0;
			this.shell = 0;
			this.levels = emptyBuildLevels();
			this.marks = emptyBuildLevels();
			this.trail = [];
			this.skills = {};
			this.mechTime = 1;
			this.airTime = 3;
			this.mechFlash = 0;
			this.omenAt = 5.1;
			this.omens = 0;
			this.incidentIndex = 0;
			this.hiddenGear = 0;
			this.trialHits = 0;
			this.reflexTime = 0;
			this.dodgeChain = 0;
			this.perfectDodges = 0;
			this.assaultChain = 0;
			this.breachRank = 0;
			this.precisionKits = 0;
			this.front = 0;
			this.raid = 0;
			this.rescued = false;
			this.pulseTime = 0;
			this.pulseType = "gun";
			this.pulseField = "";
			this.pulseSide = 0;
			this.pulseTint = 0;
			this.pulseRise = 0;
			this.pulseItem = "";
			this.pulseDeadline = 0;
			this.late = new qn();
			this.powers = new Xn();
			this.forms = {};
			this.deck = [];
			this.cards = [];
			this.rerolls = 0;
			this.spent = 0;
			this.credited = 0;
			this.prior = 0;
			this.purist = new Rn();
			this.firedGap = 0;
			this.firedSlots = 0;
			this.speedBonus = {};
			this.cardTotals = {};
			this.zapTick = -1;
			this.zapLink = new Array(128);
			this.petCasts = {};
			this.contactIndex = -1;
			this.contactCount = 0;
			this.seed = e;
			this.setup = { base: { ...s.base } };
			this.level = 0;
			this.info = stageInfo(0);
			this.rng = seededRng(e ^ 394);
			let r = s.base;
			this.maxHP = this.hp = 100 + 12 * r.life;
			this.rate = 100;
			this.force = 100 + 8 * r.force;
			this.rounds = 1 + r.rounds;
			this.armor = r.armor;
			this.energy = 15 + r.charge * 12;
			this.setMen(1, true);
			this.route = this.nextPlan();
			this.powers.reset(this);
			this.spawn();
		}
		get physical() {
			return this.revision >= 793 && this.round >= 9;
		}
		rank(e) {
			return this.kit[e] || 0;
		}
		lineup(e) {
			return Object.keys(this.kit).filter((s) => moduleById[s].slot === e);
		}
		action(e) {
			return e.slot === "gun" ? this.gunAction(e.id) : this.kit[e.id] ? "强化" : this.load[e.slot] ? e.slot === "ammo" ? "叠加" : e.slot === "troop" ? "合编" : e.slot === "suit" ? "加装" : "协同" : e.slot === "troop" ? "招募" : e.slot === "pet" ? "召唤" : e.slot === "ammo" ? "附加" : "装备";
		}
		attachKit(e) {
			let { id: s, slot: i } = e, r = !this.kit[s];
			this.kit[s] = (this.kit[s] || 0) + 1;
			this.gearLevel[i]++;
			this.load[i] ? r && i === "side" ? (this.sideTeam.unshift(s), this.sideReady = this.sideTurn = 0) : r && i === "pet" && (this.revision >= 795 ? this.petTeam.push(s) : this.petTeam.unshift(s), this.petReady = this.petTurn = 0) : this.load[i] = s;
			this.known.add(s);
			this.revision >= 796 && i === "side" && (this.assistAt[s] = 0, this.sideReady = 0);
			this.revision >= 795 && i === "pet" && (this.assistAt[s] = 0, this.petReady = 0);
		}
		get squadRank() {
			return this.armyRank;
		}
		set squadRank(e) {
			this.armyRank = e;
		}
		get focus() {
			return nl(this.marks);
		}
		get trial() {
			return Nn(this.seed, this.round);
		}
		get commander() {
			return getBoss(this.round)?.name || this.info.bossName;
		}
		get rules() {
			return this.revision === 770 ? 770 : 790;
		}
		unlock(e) {
			if (e === "gun" || e === "life" || e === "support") return;
			let s = e === "mech" ? "suit" : e;
			this.load[s] || this.attachKit(moduleById[Nc()[s]]);
		}
		nextPlan() {
			this.precisionKits = 0;
			this.front = 0;
			this.assaultLine = undefined;
			this.assaultChain = 0;
			this.breachRank = 0;
			this.mastery.update(this.marks);
			this.duel.reset(this.round);
			this.arts.reset();
			this.retreat = undefined;
			this.lastImpact = undefined;
			let e = mf(this.seed, this.level, this.round);
			if (this.rail.on = this.round >= 6 && this.round <= 8, this.rail.on) {
				cf(this);
				this.rail.stage(this);
				this.omenAt = 1 / 0;
				this.rail.strength = [
					4.1,
					5.8,
					7.3
				][this.round - 6];
				let s = ff(e, this.round, this.seed, this.rail.strength), i = s.lockStops[0] + .21;
				return this.rail.nextLock = this.rail.relayAt = i, ol(s, this.round, this.seed), this.rules === 790 ? vl(s, this.round) : s;
			}
			if (this.round >= 9) {
				this.rail.stage(this);
				this.sector.set(this, e);
				ol(e, this.round, this.seed);
				let s = dl(this.round);
				for (let i of e.queue) i.kind === "block" || i.kind === "cache" || (i.hp = Math.ceil(i.hp * (1 + (s - 1) * (i.kind === "elite" ? 1.05 : i.kind === "tank" ? .89 : .62))));
			}
			return this.rules === 790 ? vl(e, this.round) : e;
		}
		get x() {
			return this.steer.x;
		}
		get men() {
			return this.squads.length;
		}
		get soldiers() {
			return maxFn2(0, this.men - 1);
		}
		get wingLine() {
			return this.soldiers >= 2 && !!this.skills.flankLine;
		}
		get choosing() {
			return this.cards.length === 3;
		}
		get clearedRound() {
			return this.choosing || !!this.chest;
		}
		get cleared() {
			return this.round - 1 + Number(this.clearedRound);
		}
		get earned() {
			return maxFn2(this.credited, this.prior + qc(this));
		}
		get previousZone() {
			return this.roadBlend === 1 ? this.info.zone : stageInfo(us(this.round - 1)).zone;
		}
		get roadBlend() {
			return _s(this) || this.round === 1 ? 1 : clamp((this.t - 1.75) / 15, 0, 1);
		}
		get roadName() {
			return _s(this) ? hf[this.round - 6] : this.roadBlend < .22 && this.round !== 9 ? stageInfo(us(this.round - 1)).map.name : this.info.map.name;
		}
		get live() {
			return !this.end && !this.clearedRound;
		}
		get gunChosen() {
			return this.gearLevel.gun > 1 || this.load.gun !== "rifle";
		}
		gunAction(e) {
			return this.gunChosen ? e === this.load.gun ? "强化" : this.modules.some((s) => s.id === e) ? "增幅" : "融合" : "定型";
		}
		get gun() {
			return weaponAudioProfiles[this.load.gun];
		}
		get leader() {
			return 0;
		}
		get engagement() {
			return minFn3(mt(this), (this.load.gun === "rail" || this.load.gun === "glacier" ? 18 : this.load.gun === "scatter" ? 13 : 15) + 2 + this.reach + (this.boss ? 5 : 0));
		}
		get supportCooldown() {
			return Qn(this.skill("refuel"));
		}
		get airInterval() {
			return maxFn2(3.9, 7.4 / (1 + .07 * this.levels.support + .18 * this.skill("wing") + this.haste("fastAir")));
		}
		get raidCost() {
			let e = this.route.pace.mode;
			return this.round >= 20 && (e === "surge" || e === "summit") ? this.round >= 50 && e === "summit" ? 4 : 3 : this.round >= 6 ? 2 : 1;
		}
		get fireLine() {
			return this.engagement + 1.08;
		}
		get reload() {
			return Ec(this, this.gun.gap, this.rate, !!this.overdrive);
		}
		get power() {
			return this.force * .01;
		}
		get progress() {
			return minFn3(1, this.t / this.route.bossAt);
		}
		get damageFactor() {
			return 1 + minFn3(4, Math.floor(this.combo / 10)) * .25;
		}
		get escorts() {
			return minFn3(4, Math.floor(this.levels.pet / 2) + this.skill("nest") + +(this.skill("clockwork") > 0));
		}
		get mech() {
			return this.levels.mech;
		}
		secondaryBonus(e) {
			let s = this.marks[e], i = 1 + .024 * minFn3(25, s) + .036 * Math.sqrt(maxFn2(0, s - 25));
			return this.mastery.strength[e] * i * (this.boss && e !== "support" ? 1 + minFn3(.84, .053 * maxFn2(0, s - 3)) : 1);
		}
		haste(e) {
			return .01 * (this.speedBonus[e] ?? this.skill(e) * 25);
		}
		skill(e) {
			return this.skills[e] || 0;
		}
		heal(e) {
			let s = this.hp, i = this.skill("reservoir");
			if (i && this.hp + e > this.maxHP) {
				this.excessHeal += Math.ceil(this.hp + e - this.maxHP);
				let r = i === 3 ? 16 : i === 2 ? 24 : 36;
				this.excessHeal >= r && (this.addArmor(Math.floor(this.excessHeal / r)), this.excessHeal %= r, i === 3 && this.powers.spill(this));
			}
			this.hp = minFn3(this.maxHP, this.hp + Math.ceil(e));
			this.hp > s && this.fx("heal", this.x, 0, .88, this.hp - s, 4784020);
		}
		predictLevel(e, s) {
			return maxFn2(this.levels[e], il(this.marks[e] + s));
		}
		invest(e, s, i) {
			this.rules === 770 && this.rail.on && this.rail.reward(this, e, s === 4 ? 2 : 1);
			let r = this.levels[e], n = this.powers.active.length;
			this.marks[e] += s;
			this.trail.push(e);
			this.round === 5 && s === 1 && (this.assaultChain = this.assaultLine === e ? this.assaultChain + 1 : 1, this.assaultLine = e, this.assaultChain === 3 && this.breachRank < 4 && (this.assaultChain = 0, this.breachRank++, this.overdrive = maxFn2(this.overdrive, 2.6), e === "troop" && (this.recruit(4), this.addArmor(1)), this.fx("rank", this.x, 1, 1.6, 1, 6750193, "破阵 " + this.breachRank + "/4 · 对重装增伤")));
			this.trail.length > 16 && this.trail.shift();
			let a = this.levels[e] = maxFn2(r, il(this.marks[e]));
			return this.mastery.update(this.marks), r || this.unlock(e), i && !this.forms[e] && (this.forms[e] = i), this.powers.changed(this), n < this.powers.active.length && (this.stats.linksFound += this.powers.active.length - n), a > r;
		}
		signal(e, s, i, r = 1, n = "", a = false, o = 0, l = "") {
			this.pulseRise = o;
			this.pulseItem = l;
			this.pulseDeadline = this.elapsed + 3.5;
			let h = moduleById[l];
			this.pulseTint = o > 0 ? 16764738 : s === "ammo" ? ammoTintColors[l] : e === "gun" ? weaponAudioProfiles[l]?.tint ?? this.gun.tint : s === "armor" ? 6482431 : h && h.tag !== "none" ? parseInt(tagInfo[h.tag][1].slice(1), 16) : parseInt(buildSlotInfo[e].color.slice(1), 16);
			this.pulseType = e;
			this.pulseField = s;
			this.pulseTime = 1.18;
			this.pulseSide = this.x < 0 ? -1 : 1;
			this.events.push({
				k: "growth",
				x: this.x,
				d: 0,
				y: 1.44,
				n: r,
				color: this.pulseTint,
				text: i,
				caption: n || i,
				peak: a || o > 0
			});
			e === "gun" && (this.squads[0].cool = 0);
			e === "side" && (this.sideTime = 0);
			e === "pet" && (this.petTime = 0);
			e === "mech" && (this.mechTime = .09);
			e === "support" && this.levels.support === 1 && (this.airTime = minFn3(this.airTime, 1.1));
		}
		recruit(e, s = false) {
			if (!this.levels.troop || e <= 0) return;
			this.rankXP += e;
			let i = Math.floor(this.rankXP / 12);
			this.rankXP %= 12;
			this.armyRank += i;
			this.setMen(1 + minFn3(statCaps.men, this.soldiers + e), s);
			i && !s && this.powers.onRank(this);
			i && !s && this.fx("growth", this.x, 0, 1.8, i, 5502207, "squadRank");
		}
		forecast(e) {
			let s = e.field === "men" ? this.soldiers : this[e.field], i = e.op === "+" ? s + e.n : e.op === "×" ? s * e.n : 0, r = e.field === "men" ? maxFn2(0, i - s) : 0;
			return {
				before: s,
				after: e.field === "men" && this.skill("oath") >= 3 && isPenaltyEffect(e) ? s : e.field === "hp" ? minFn3(this.maxHP, s + e.n) : Eh(s, e, statCapFor(this, e.field)),
				gain: r,
				rise: Math.floor((this.rankXP + r) / 12)
			};
		}
		gateText(e) {
			return "slot" in e ? e.name : effectLabel(e);
		}
		choose(e) {
			return this.x < 0 ? e.left : e.right;
		}
		fx(e, s, i, r, n = 1, a = colorAccent, o = "", l) {
			this.events.push({
				k: e,
				x: s,
				d: i,
				y: r,
				n,
				color: a,
				text: o,
				reaction: l
			});
		}
		line(e, s, i, r, n, a, o = 1) {
			if (e === "zap" && a === 12157439 && this.shots.length > 280) {
				this.zapTick !== this.elapsed && (this.zapTick = this.elapsed, this.zapLink.fill(undefined));
				let l = n.id & 127, h = this.zapLink[l];
				if (h && h.x === s && h.d === i && h.y === r && h.tx === n.x && h.td === n.d && h.ty === n.y) return;
				this.zapLink[l] = {
					k: e,
					x: s,
					d: i,
					y: r,
					n: o,
					color: a,
					text: "",
					tx: n.x,
					td: n.d,
					ty: n.y
				};
				this.events.push(this.zapLink[l]);
				return;
			}
			this.events.push({
				k: e,
				x: s,
				d: i,
				y: r,
				n: o,
				color: a,
				text: "",
				tx: n.x,
				td: n.d,
				ty: n.y
			});
		}
		setMen(e, s = false) {
			e = clamp(Math.floor(e), 1, statCaps.men + 1);
			let i = this.men;
			for (; this.men < e;) {
				let r = this.men, n = steerSquad(r, this.x, this.t);
				this.squads.push(n);
				moveEnemy(n, r, e, this.x, 0, simStepAlias, true, this.wingLine ? 0 : -1);
				!s && r - i < 18 && this.fx("deploy", n.x, -n.z, .15, 1, colorAccent);
			}
			if (!s && e > i && (this.stats.reinforced += e - i), e < i) {
				for (let r = e; r < minFn3(i, e + 10); r++) {
					let n = this.squads[r];
					this.fx("deploy", n.x, -n.z, .12, -1, 16737052);
				}
				this.squads.length = e;
			}
			s && this.squads.forEach((r, n) => moveEnemy(r, n, e, this.x, 0, simStepAlias, true, this.wingLine ? 0 : -1));
		}
		charge(e) {
			let s = this.energy;
			this.energy = minFn3(100, this.energy + e * (1 + .051 * this.levels.support + .09 * this.skill("boost") + .03 * this.supply));
			s < 100 && this.energy === 100 && !this.surgeCD && this.fx("charge", this.x, 0, 2, 1, colorBright, "支援就绪");
		}
		addArmor(e) {
			this.armor = minFn3(6, this.armor + e);
		}
		slotPower(e) {
			let s = maxFn2(0, this.gearLevel[e] - 1);
			return e === "ammo" ? 1 + .075 * Math.sqrt(s) : e === "pet" || e === "side" || e === "suit" ? 1 + .15 * minFn3(4, s) + .082 * Math.sqrt(maxFn2(0, s - 4)) : 1 + .26 * minFn3(4, s) + .15 * Math.sqrt(maxFn2(0, s - 4));
		}
		recalc(e) {
			this.fusion.refresh(this, e);
			this.teams = this.lineup("troop").map((r) => moduleById[r].index + 1);
			let s = this.lineup("ammo");
			this.ammoLights = s.map((r) => ammoTintColors[r]);
			this.revision >= 796 && (this.gunCopies = Ht(this, this.load.gun), this.fireSpeed = hpGrowth(this.rank("gunner")), this.eliteDamage = dmgGrowth(this.rank("ranger")), this.critScale = 2 + .4 * growthCurve(this.rank("core")), this.shellTime = speedGrowth(this.rank("sapper")), this.ammoBoost = 1 + .042 * s.reduce((r, n) => r + growthCurve(this.rank(n)), 0));
			this.ammoMix = 0;
			for (let r of s) this.ammoMix |= minFn3(3, this.kit[r]) << 2 * moduleById[r].index;
			let i = {
				heat: 0,
				volt: 0,
				frost: 0,
				swarm: 0,
				none: 0
			};
			for (let r of slotKeys) {
				let n = new Set();
				if (this.load[r] && n.add(moduleById[this.load[r]].tag), r === "gun" && this.revision >= 796) for (let a of this.modules) n.add(moduleById[a.id].tag);
				for (let a of this.lineup(r)) n.add(moduleById[a].tag);
				for (let a of n) i[a]++;
			}
			for (let r of [
				"heat",
				"volt",
				"frost",
				"swarm"
			]) this.synergies[r] < 2 && i[r] >= 2 && this.fx("rank", this.x, 0, 2.8, i[r], parseInt(tagInfo[r][1].slice(1), 16), tagInfo[r][0] + "联动");
			this.synergies = i;
		}
		spawn() {
			if (this.rail.on && this.round === 7 && this.rail.deck < 1) return;
			let e = this.route.queue;
			for (this.round >= 6 && this.t < this.route.bossAt && this.encounters(); this.next < e.length && e[this.next].t <= this.t;) {
				let i = e[this.next++];
				if (this.boss && (this.physical || this.revision >= 792 && this.round >= 10 && i.kind === "block") || i.drop && this.enemies.length >= 76 && i.kind !== "elite") continue;
				let r = this.bot(i);
				(i.trait === 23 || i.trait === 24) && (r.x = r.px = i.phase * 7.68, r.y = -2.85);
				this.enemies.push(r);
			}
			let s = this.route.gates[this.passed];
			if (!this.gate && s && s.time - this.t < 3.35) {
				let i = yf(this, this.rules === 770 && this.rail.on ? uf(this) : Kc(this)), [r, n] = this.rules === 790 ? wf(this, this.purist.pair(this, i)) : i;
				this.gate = {
					time: s.time,
					d: (s.time - this.t) * this.route.scroll,
					left: r,
					right: n,
					broken: [false, false],
					power: [0, 0],
					amber: this.info.tier > 0 && this.passed % 5 === 4
				};
			}
		}
		encounters() {
			let e = this.t, s = this.incident;
			if (s) {
				if (s.kind >= 11) {
					this.sector.step(this, s);
					return;
				}
				if (s.kind >= 7) {
					this.late.task(this, s);
					return;
				}
				if ((s.kind === 3 || s.kind === 6) && s.end - e <= 1.45 && e <= s.end && absFn4(this.x - s.x) < Zs) if (this.late.arm(6, e), this.charge(32), this.overdrive = maxFn2(this.overdrive, 2.2), s.left) this.incident = {
					...s,
					x: -s.x,
					left: s.left - 1,
					time: e,
					end: e + 2.25
				}, this.fx("loot", s.x, 1, 1, 1, colorBright, "接力成功 · 换边");
				else {
					let o = s.kind === 6;
					this.heal(Math.ceil(this.maxHP * (o ? .18 : .12)));
					this.charge(16);
					o && this.addArmor(2);
					this.overdrive = maxFn2(this.overdrive, o ? 5.5 : 3);
					this.fx("loot", s.x, 1, 1, 1, colorBright, o ? "接力完成 · 护甲 + 超频" : "空投回收 · 超频");
					this.incident = undefined;
				}
				else e >= s.end && (this.incident = undefined);
				return;
			}
			let i = this.route.incidents[this.incidentIndex];
			if (!i || e < i.time) return;
			if (e > i.end - (i.kind === 6 ? 1.4 : 2.85)) {
				this.incidentIndex++;
				return;
			}
			if (this.warning) return;
			if (this.incidentIndex++, i.kind >= 11) {
				this.incident = i;
				this.sector.start(this, i);
				this.fx("rank", i.x, 5, .96, 1, 5500671, this.sector.title);
				return;
			}
			this.incident = this.late.incident(this, i);
			let r = this.incident.kind;
			if (this.fx("rank", i.x, 14, 1, 1, r === 3 ? colorBright : 16748866, "遭遇 · " + (r >= 7 ? Wn[r - 7] : Ti[r])), r >= 3) return;
			let n = this.rail.on ? Math.round((r === 2 ? 1030 : 1830) * (1 + .33 * (this.round - 6) + this.progress)) : Math.ceil(Pi(this.round) * this.route.pace.unit * (r === 2 ? 735 : 1410));
			for (let a = 0; a < (r === 2 ? 2 : 1); a++) {
				let o = this.bot({
					kind: "elite",
					x: a ? -i.x : i.x,
					d: 23 - a * 1.5,
					t: 0,
					speed: 0,
					hp: n,
					trait: r === 0 ? 20 : r === 1 ? 18 : 17,
					phase: a ? Math.PI : 0,
					pattern: 0,
					aggressive: false
				});
				o.officer = r + 1;
				o.nextPulse = r === 1 ? 1.14 : 2.18 + a * .71;
				this.enemies.push(o);
			}
		}
		lieutenant(e) {
			let s = e.officer, i = e.age * (s === 3 ? 1.88 : 1.28) + e.phase, r = 1 - clamp(e.age / 1.06, 0, 1);
			if (e.d = 13.7 + 8.8 * r ** 2 + 1.1 * cosFn2(i), e.y = s === 2 ? 2.12 + sinFn4(i) * .46 : 1.34, e.x = s === 2 ? e.base * cosFn2(e.age * .91) : e.base + sinFn4(i) * (s === 1 ? .47 : 1.18), e.dx = (e.x - e.px) / simStepAlias, e.age >= .53 && e.mark < lt && absFn4(this.x - e.x) < 1.76 && (e.mark += simStepAlias, e.mark >= lt && (e.mark = lt, this.charge(12), this.fx("shock", e.x, e.d, e.y, 2.46, colorAccent), this.hit(e, e.max * .19, false))), !(e.hp <= 0)) {
				if (!this.incident || this.t >= this.incident.end) {
					if (!this.warning) {
						let n = [clamp(this.x, -4.55, 4.55)], a = 1.85, o = 1.74;
						this.hazards.length = 0;
						this.warning = {
							spots: n,
							radius: a,
							time: o,
							ttl: o,
							heavy: true,
							power: 5,
							safe: bestLaneSpot(n, a, this.x),
							label: "撤退反击"
						};
						this.fx("alarm", this.x, 0, 2, 1, 16742213, "撤退反击");
					}
					e.hp = 0;
					return;
				}
				e.age >= e.nextPulse && (e.nextPulse += s === 2 ? 1.43 : 2.6, s === 2 ? this.spawnPair(e, "drone") : this.hazards.length < 5 && this.fireThreat(e, s === 1 ? 3 : 1));
			}
		}
		railEnemy(e, s, i, r) {
			!e && this.rules === 790 && (i += Math.max(5, this.engagement + 6 - 20), r = Math.ceil(r * 2.1));
			let n = this.bot({
				trait: e,
				x: s,
				d: i,
				hp: r,
				t: this.t,
				kind: e ? "elite" : "grunt",
				speed: e ? 0 : 5.4,
				pattern: 0,
				phase: Math.sign(s),
				aggressive: false
			});
			e >= 23 && (n.x = n.px = n.phase * 7.68, n.y = -2.85);
			this.enemies.push(n);
		}
		bot(e) {
			let s = e.kind === "elite" || e.kind === "boss";
			return {
				officer: 0,
				mark: 0,
				drop: !!e.drop,
				kind: e.kind,
				trait: e.trait || 0,
				nextPulse: 1.33,
				id: ++this.serial,
				x: e.x,
				px: e.x,
				base: e.x,
				d: e.d,
				pd: e.d,
				dx: 0,
				y: Bf[e.kind],
				speed: e.speed,
				age: 0,
				max: e.hp,
				hp: e.hp,
				r: fA[e.kind],
				hit: 0,
				move: e.pattern,
				burn: 0,
				cold: 0,
				fire: e.aggressive ? 1 : 0,
				phase: e.phase,
				elite: s
			};
		}
		upgrade(e) {
			this.history.push(effectDetail(e));
			let s = slotGroup(e);
			this.rules === 790 && this.purist.select(this, s, !isPenaltyEffect(e));
			let i = "slot" in e ? ki(this, e) : undefined, r = "slot" in e ? this.action(e) : "", n = this.armyRank, a = this.soldiers;
			"slot" in e && e.slot !== "gun" && this.attachKit(e);
			let l = !isPenaltyEffect(e) && this.invest(s, 1) && (this.levels[s] === 3 || this.levels[s] === 8 && this.forms[s]) ? fs(this.levels, this.forms, s) : "";
			if ("slot" in e) {
				let h = this.load[e.slot] === e.id, f;
				if (e.slot === "gun") {
					if (!this.gunChosen) this.load.gun = e.id;
					else if (!h) {
						let u = this.modules.find((d) => d.id === e.id);
						u ? (u.rank++, u.next = this.volley) : this.modules.push({
							id: e.id,
							rank: 1,
							next: this.volley
						});
					}
					this.gearLevel.gun++;
					f = r + "·" + e.name + (this.revision >= 796 ? " Lv." + Ht(this, e.id) : "  主枪 " + this.gearLevel.gun + " 阶");
				} else e.slot === "troop" && this.recruit(5), e.slot === "suit" && this.addArmor(e.id === "plate" ? 2 : 1), f = r + "·" + e.name + " Lv." + this.rank(e.id) + (e.slot === "troop" ? a === statCaps.men ? " · 训练 +5" : "  +" + (this.soldiers - a) + " 人" : "");
				this.known.add(e.id);
				let c = this.armyRank - n;
				c && (f += " · 晋阶 +" + c);
				this.signal(s, e.slot, e.id, 1, i || (l ? f + " · " + l : f), !!i || !!l, c, e.id);
			} else {
				let { before: h, after: f, gain: c, rise: u } = this.forecast(e);
				if (e.field === "men" ? c ? this.recruit(c) : this.setMen(f + 1) : e.field === "hp" ? this.heal(e.n) : (this[e.field] = f, e.field === "maxHP" && this.heal(f - h), e.field === "supply" && this.charge(34), e.field === "squadRank" && this.recruit(2)), isPenaltyEffect(e) && e.field === "men" && this.skill("oath") >= 3) this.formationPulse = .56, this.fx("guard", this.x, 0, .67, 1, colorBright, "不灭军团");
				else if (isPenaltyEffect(e)) this.fx("loss", this.x, 0, .93, 1, 16734010, effectDetail(e), "penalty");
				else {
					let d = e.field, p = f - h, m = this.armyRank - n, A = d === "men" && h === statCaps.men && c ? (e.op === "×" ? "满编 ×" + e.n : "训练 +" + c) + (m ? " · 全军 +" + m + " 阶" : " · " + this.rankXP + "/12") : d === "squadRank" ? "全军晋阶 +" + m + " · " + this.armyRank + " 阶" : d === "men" && e.op === "×" ? "士兵 ×" + e.n + "  ·  " + f + " 人" : d === "hp" ? "生命 +" + p : fieldNames[d] + " +" + p + ([
						"rate",
						"force",
						"squadPower"
					].includes(d) ? "%" : "");
					this.signal(s, d, d, c || p, l ? A + " · " + l : A, !!l || u > 0 || d === "squadRank", m);
				}
			}
			this.recalc("slot" in e ? e.id : undefined);
		}
		gateStep() {
			let e = this.gate;
			if (!e) return;
			e.d = maxFn2(0, e.time - this.t) * this.route.scroll;
			let s = this.x < 0 ? 0 : 1, i = s ? "right" : "left", r = absFn4(absFn4(this.x) - 3.14);
			if (isPenaltyEffect(e[i]) && r <= 1.66 && e.d < 26.68) {
				let a = 1.12 + this.info.tier * .096;
				e.power[s] = minFn3(1, e.power[s] + simStepAlias / a);
				e.power[s] === 1 && (e.broken[s] = true, e[i] = invertEffect(e[i]), this.repairs++, this.fx("repair", s ? 3.15 : -3.15, e.d, 1.8, 1, 16765505, "红门逆转"));
			}
			if (e.d > 1e-6) return;
			if (this.upgrade(e[i]), this.passed++, !isPenaltyEffect(e[i]) && this.round === 1 && this.passed <= 3 && (this.overdrive = maxFn2(this.overdrive, this.passed === 1 ? 5.4 : 3.7), this.charge(9)), r < .89) {
				this.score += 100;
				this.perfect++;
				this.charge(7);
				this.late.arm(2, this.t);
				!this.levels.troop && this.levels.gun >= 5 && ++this.loneMarks >= (this.levels.gun >= 8 ? 4 : 6) && (this.loneMarks = 0, this.addArmor(1), this.fx("guard", this.x, 0, .61, 1, colorAccent, "独行护甲"));
				let a = this.mastery, o = slotGroup(e[i]);
				this.round >= 6 && !isPenaltyEffect(e[i]) && a.concentration > .68 && a.rank[a.main] >= 3 && (o === a.main || o === a.sub) && (this.soldiers && (a.main === "troop" || a.sub === "troop") || a.main === "side") && ++this.precisionKits >= 3 && (this.precisionKits = 0, this.heal(Math.ceil(Math.min(54, .085 * this.maxHP + 4))), this.addArmor(1), this.fx("guard", this.x, 0, 1, 1, 7143392, "精准补给"));
				this.fx("perfect", this.x, 0, 1.4, 1, colorBright, "精准 +100");
			}
			this.powers.onGate(this, r < .89);
			let n = this.trial;
			r < .89 && (this.hiddenGear & 1 && this.heal(3), n >= 0 && this.passed >= 4 && this.passed <= 8 && ++this.trialHits === 3 && (this.hiddenGear |= 1 << n, this.coreCount += 2, this.charge(24), this.fx("rank", this.x, 0, 1.2, 1, colorBright, Ei[n] + " · 免费换牌")));
			this.round > 30 && this.passed % 5 === 0 && !this.coreDrop && (this.coreX = this.x < 0 ? 3.92 : -3.92, this.coreDrop = 2.16, this.stats.coreDrops++);
			e.amber && (this.rules === 770 && (this.force = minFn3(statCaps.force, this.force + 20)), this.charge(12));
			this.passed % 2 === 0 && this.levels.troop && this.recruit(2 * this.skill("rescue") + (this.kit.medic ? Xo(this.kit.medic) : 0));
			this.kit.aegis && this.passed % 2 === 0 && this.addArmor(this.revision >= 796 ? Yo(this.kit.aegis) : 1);
			this.kit.warden && this.passed % 3 === 0 && this.addArmor(1);
			this.gate = undefined;
		}
		hurt(e, s, i = false, r = false, n = false, a = false, o = "受击", l = "collision") {
			if (this.invincible > 0 || !this.live) return;
			this.invincible = maxFn2(this.invincible, .74);
			this.combo = 0;
			this.dodgeChain = 0;
			this.chainTime = 0;
			this.hits++;
			this.charge(5);
			let h = this.armor > 0;
			if (h) {
				if (this.late.arm(7, this.t), this.shieldsSpent++, this.armor = maxFn2(0, this.armor - (i && !r ? this.raidCost : 1)), this.stats.armor++, n || this.fx("guard", this.x, 0, .94, 2, colorAccent, "护甲抵挡", this.armor ? "guarded" : "depleted"), this.powers.onHit(this, true, false), this.kit.hive) {
					let b = this.revision >= 796 ? Zo(this.kit.hive) : 2;
					this.levels.troop ? this.recruit(b) : this.charge(9 * b);
				}
				if (this.kit.reactor && this.shock(this.x, 1.7, 10, (37 + 9 * this.gearLevel.suit) * (this.revision >= 796 ? 1 + .5 * growthCurve(this.kit.reactor) : 1)), !n) return;
			}
			let f = !i && this.soldiers > 0, c = Math.round((9 + e * 4.03) * (1 + minFn3(.75, (this.round - 1) * .075) + maxFn2(0, this.round - 11) * .108));
			if (!r && this.round <= 2 && (c = Math.round(c * (this.round === 1 ? .84 : .9))), f) {
				let b = minFn3(this.soldiers, maxFn2(1, e - (this.revision >= 796 ? supportCount(this.rank("veteran")) : this.kit.veteran ? 2 : 0) - this.skill("bastion"))), k = this.skill("oath"), w = this.revision >= 791 && this.purist.active === "troop" ? 2 : 1, B = k >= 3 ? 0 : this.debt + b / (k === 2 ? 4 : k === 1 ? 2 : 1) / w, x = Math.floor(B);
				this.debt = B - x;
				x < b && (this.stats.protected += b - x, this.formationPulse = .56);
				this.lost += x;
				this.setMen(this.men - x);
				c = Math.ceil(c * .52);
			}
			if (n) {
				let b = this.round === 2 ? .156 : .201 + .013 * minFn3(1, (this.round - 3) / 7) + .025 * minFn3(1, this.round / 35), k = 18 + 3 * minFn3(6, this.round - 3);
				c = Math.ceil(maxFn2(k, this.maxHP * b) * (h ? .7 - (this.revision >= 796 ? .14 * growthCurve(this.rank("plate")) : 0) : 1) * (1 + .64 * this.fractures));
				this.fractures = minFn3(5, this.fractures + 1);
			}
			let u = maxFn2(1, Math.round(c * (1 - minFn3(.46, minFn3(.4, this.skill("rind") * .1) + minFn3(.21, maxFn2(0, this.levels.life - 1) * .05))))), d = this.round >= 6 && n, p = a ? this.round === 6 ? .233 : this.round < 9 ? .27 : .331 : this.round < 8 ? .17 : .215, m = d ? Math.ceil(this.maxHP * p * (h ? .84 - (this.revision >= 796 ? .14 * growthCurve(this.rank("plate")) : 0) : 1) * (1 + .38 * maxFn2(0, this.fractures - 1))) : 0, A = minFn3(maxFn2(m, u), Math.ceil(this.maxHP * .8)), v = _s(this) ? minFn3(this.hp, maxFn2(1, Math.ceil(A * .91))) : minFn3(this.hp, A);
			this.hp -= v;
			this.stats.damage += v;
			let g = {
				k: "loss",
				x: this.x,
				d: 0,
				y: .93,
				n: v,
				color: 16734010,
				caption: o,
				text: "−" + v + (n ? " 破甲 ×" + this.fractures : ""),
				reaction: n ? h ? "pierced" : "heavy" : l,
				low: this.hp <= this.maxHP * .3 && this.hp + v > this.maxHP * .3
			};
			if (this.events.push(g), !this.hp && !this.revived && this.skill("glowwing")) {
				g.reaction = "revive";
				this.revived = true;
				this.stats.revivals++;
				let b = this.skill("glowwing");
				this.heal(this.maxHP * [
					0,
					.15,
					.25,
					.4
				][b]);
				b >= 2 && this.intercept(1 / 0, undefined, true);
				b >= 3 && this.addArmor(3);
				this.invincible = 1.64;
				this.signal("pet", "glowwing", "不死鸟");
			}
			if (!this.hp) {
				g.reaction = "down";
				this.end = "lost";
				this.reason = s;
				this.fx("finish", this.x, 0, 0, 0, 16728625, s);
				return;
			}
			h || this.powers.onHit(this, false, f);
			this.skill("thorn") && this.shock(this.x, 4, 6.8, this.maxHP * .4 * this.skill("thorn"));
			!this.rescued && this.skill("reflex") && this.hp < this.maxHP * .3 && (this.rescued = true, this.heal(24 * this.skill("reflex")));
		}
		graze() {
			this.stats.shards++;
			this.charge(6);
			this.skill("breath") && this.heal(4 * this.skill("breath"));
			this.score += 140;
			this.fx("graze", this.x, 0, 1.5, 1, colorBright, "擦身 +140", "graze");
			this.kit.dash && this.shock(this.x, 6, 8, 24 + 6 * this.rank("dash"));
		}
		shock(e, s, i, r, n, a = false) {
			let o = i * i;
			this.stats.explosions++;
			for (let l of this.enemies) l.hp <= 0 || l === n || l.kind === "block" || (l.x - e) ** 2 + (l.d - s) ** 2 <= o && this.hit(l, r, a);
			this.boss && this.boss !== n && absFn4(this.boss.d - s) < i + 1 && absFn4(this.boss.x - e) < i + 1.4 && this.hit(this.boss, r);
		}
		hit(e, s, i = true, r, n = false, a = false) {
			if (e.hp <= 0 || e.kind === "block" || e.pd <= 0 || !this.live) return;
			if (this.rail.on) {
				if (this.round === 8 && this.nodes && (e.kind === "node" || e.kind === "boss") && !this.rail.ram || e.trait === 21 && (this.rail.unlock < 1 || absFn4(this.x - e.x) > 1.75) || e.trait === 23 && e.age < Pr + .15 || e.trait === 24 && e.age < $s) return;
				if (e.trait === 24) {
					if (absFn4(e.base - this.x) > 1.95) return;
					s *= 1.65;
				}
			}
			if ((e.kind === "boss" || e.kind === "node") && (this.bossGuard > 0 || this.warning?.weapon?.ward || this.warning?.art && !this.warning.art.open)) return;
			if (e.kind === "boss" && this.nodes) {
				let l;
				for (let h of this.enemies) h.kind === "node" && h.hp > 0 && (!l || absFn4(h.x - this.x) < absFn4(l.x - this.x)) && (l = h);
				if (l) {
					this.hit(l, .256 * s, false, r, n);
					return;
				}
			}
			if (e.officer >= 4) {
				if (this.bossGuard > 0) return;
				s *= absFn4(this.x - e.x) < 1.82 ? 1.72 : .46;
			} else if (e.officer) {
				if (e.mark < lt) return;
				s *= 1.72;
			}
			if (e.drop && e.age < Yn && (s *= .048), e.trait === 1 && absFn4(e.x - this.x) < 1.7 && (s *= .49), e.trait >= 11 && e.d > 21.5 && (s *= .09), e.trait === 12 && absFn4(this.x - e.x) < 1.2 && e.cold === 0 && (s *= .42), e.trait === 17 && e.age < .8 && (s *= .55), e.kind === "node" && (s *= absFn4(this.x - e.x) < 1.82 ? 1.47 : .36), this.round === 5 && e.kind !== "cache") {
				let l = [
					1,
					1.39,
					2.14,
					3.67,
					14.2
				][this.breachRank];
				s *= l;
			}
			if (this.sector.fork.reward === 1 && (e.elite || e.kind === "node") && (s *= 1.25), e.kind === "boss" && this.breach > 0 && (s *= 1.25), e.brittle && e.brittle > this.elapsed && (s *= 1.2), e.cold > 0 && (s *= (this.synergies.frost >= 2 ? 1.33 : 1.17) * (1 + .3 * this.skill("fang"))), e.elite && this.kit.ranger && this.soldiers && (s *= this.eliteDamage), e.kind === "boss" && this.round >= 9) {
				let l = this.revision >= 791 && this.purist.active, h = l === "gun" && r?.src === 0 || l === "troop" && r?.src === 3, f = this.duel.absorb(this.round, s, e.max, h ? this.purist.multiplier : 1);
				s = a ? maxFn2(f, minFn3(s, e.max * .032)) : f;
			}
			if (e.hp = Math.max(0, e.hp - s), s > 0 && (e.hit < .012 || n && e.hit < .033)) {
				let l = e.kind === "node" || e.cold > 0, h = l ? "glass" : e.elite ? "heavy" : e.kind === "guard" || e.kind === "tank" ? "armor" : "metal";
				this.events.push({
					k: "hit",
					targetKind: e.kind,
					x: e.x,
					d: e.d,
					y: e.y,
					n: e.r,
					color: n ? 16768085 : l ? 7860223 : r?.tint ?? 16757844,
					text: r?.gun || "",
					critical: n,
					surface: h,
					at: this.elapsed,
					owner: r?.src
				});
				e.hit = .081;
			}
			if (e.kind === "boss" && !this.half && e.hp <= e.max * .5) {
				if (e.hp = e.max * .5, this.half = true, this.bossGuard = .813, this.bossWait = .74, this.round === 1 && (this.warning = undefined), this.warning && (this.bossWait = chainTime(this.warning) + .84), this.hazards = [], this.fx("crack", e.x, e.d, e.y, 2.43, 16755538, "装甲崩解"), this.fx("shock", e.x, e.d, 1, 5, 16737300, "装甲崩解"), this.warning || this.fx("alarm", e.x, e.d, e.y, 1, 16740944, "狂暴阶段"), this.round >= 6) {
					let l = this.route.pace.mode === "reward" ? 2 : this.round < 12 ? 4 : 6, h = this.late.tier >= 5 ? 2 : this.late.tier >= 3 ? 1 : 0;
					for (let f = 0; f < h; f++) {
						let c = h === 1 && this.x < 0 ? 1 : f === 0 ? -1 : 1, u = this.bot({
							kind: "elite",
							x: c * 4,
							d: 14,
							hp: Math.ceil(e.max * (h === 1 ? .079 : .052)),
							pattern: 0,
							phase: f * Math.PI,
							speed: 0,
							t: 0,
							aggressive: false
						});
						u.officer = c === 1 ? 5 : 4;
						u.mark = lt;
						u.nextPulse = 2.1 + 1.25 * f;
						this.enemies.push(u);
					}
					for (let f = 0; !this.physical && f < l - h; f++) {
						let c = f % 2 ? 1 : -1, u = f >> 1;
						this.enemies.push(this.bot({
							kind: u === 1 ? "drone" : "guard",
							trait: u === 0 ? 1 : u === 1 ? 10 : 9,
							x: c * (4.54 - 1.31 * u),
							d: 19 + u * 2.9,
							hp: Math.ceil(e.max * (u ? .008 : .016)),
							pattern: u === 1 ? 3 : 1,
							speed: 4.58,
							t: 0,
							phase: c + u,
							aggressive: !this.warning && u === 0,
							drop: true
						}));
					}
					this.warning?.fatal && (this.bossGuard = maxFn2(this.bossGuard, chainTime(this.warning)));
				}
				if (!this.physical && this.round % 5 === 0) for (let l of [-1, 1]) {
					let h = this.round % 10 === 0;
					this.enemies.push(this.bot({
						kind: h ? "tank" : "drone",
						trait: h ? 7 : 3,
						x: l * 4.15,
						d: 19,
						hp: Math.round(e.max * .036),
						pattern: h ? 0 : 3,
						speed: h ? 3.75 : 4.15,
						t: 0,
						phase: l,
						aggressive: true
					}));
				}
			}
			if (e.hp > 0) return;
			if (this.rail.on && e.trait >= 21 && this.rail.killed(this, e), (e.trait === 2 || e.trait === 16) && e.d > 1.6 && this.spawnPair(e, "skitter"), e.kind === "node") {
				this.nodes--;
				this.stats.nodes++;
				this.score += 720;
				this.late.arm(4, this.t);
				this.charge(12);
				this.levels.troop && this.recruit(2);
				this.fx("crack", e.x, e.d, e.y, this.nodes ? 1.28 : 2, 7666431, "护盾核心");
				this.fx("frag", e.x, e.d, e.y, 1.75, 16747820, "+720");
				this.nodes === 0 && (this.stats.breaches++, this.breach = 2.64, this.fx("rank", e.x, e.d, 2, 1, 16777029, "护盾瓦解 · 火力提升"));
				return;
			}
			if (e.kind === "cache") {
				this.supplies++;
				this.score += 450;
				this.charge(15);
				this.late.arm(6, this.t);
				let l = (this.seed + this.supplies) % 3, h = this.armor === 6 ? "护甲已满" : "护甲 +1";
				if (this.hp < this.maxHP * .76) {
					let f = this.hp;
					this.heal(14);
					h = "生命 +" + (this.hp - f);
				} else if (l === 0 && this.levels.troop) {
					let f = this.soldiers;
					this.recruit(4);
					h = f === 24 ? "训练 +4" : "增援 +" + (this.soldiers - f);
				} else l === 1 ? (this.overdrive = maxFn2(this.overdrive, 3), h = "超频 3 秒") : this.addArmor(1);
				this.fx("loot", e.x, e.d, 1, 2, 16763944, h);
				return;
			}
			e.trait >= 11 && !this.boss && this.t >= this.coreReady && !this.coreWait && !this.coreDrop && this.t < this.route.bossAt - 7 && (this.coreWait = e.x < 0 ? -1 : 1);
			this.combo++;
			this.bestCombo = maxFn2(this.bestCombo, this.combo);
			this.chainTime = 2.95;
			this.kills++;
			this.totalKills++;
			!this.boss && this.t < this.route.bossAt && this.defense.kill(e.x, e.elite, this.t) && (this.stats.bounties++, this.powers.onBounty(this), this.overdrive = maxFn2(this.overdrive, this.defense.boostUntil - this.t), this.fx("loot", e.x, e.d, 1, 1, colorBright, "击破奖励", "rapid"));
			e.elite && this.late.arm(4, this.t);
			this.combo % 100 === 0 && this.late.arm(8, this.t);
			this.powers.kill(this, e.x, e.d);
			this.charge(e.elite ? 6 : .34);
			let o = Math.round(this.damageFactor * (e.kind === "boss" ? 3e3 : e.elite ? 550 : e.kind === "tank" ? 160 : 100));
			if (this.score += o, this.events.push({
				k: "frag",
				targetKind: e.kind,
				x: e.x,
				d: e.d,
				y: e.y,
				n: e.kind === "boss" ? 5 : e.elite ? 2.15 : e.r,
				color: 16746532,
				text: e.elite ? "+" + o : "",
				owner: r?.src
			}), e.kind === "boss") {
				this.duel.active = 0;
				this.hazards = [];
				this.warning = undefined;
				this.boss = undefined;
				this.chest = {
					x: e.x,
					d: e.d,
					y: 2.23,
					age: 0
				};
				this.nodes = 0;
				this.burstTimer = 0;
				this.fx("clear", e.x, e.d, e.y, this.round, colorBright, "首领击破");
				return;
			}
			if (e.officer >= 4) {
				this.fx("graze", e.x, e.d, e.y, 1, colorAccent, "残影击破 · 反噬");
				this.charge(20);
				this.stats.guardians++;
				this.boss && this.hit(this.boss, this.boss.max * .055, false);
				return;
			}
			e.officer && (this.overdrive = maxFn2(4, this.overdrive), this.charge(25), this.enemies.some((l) => l.officer && l.hp > 0) ? this.fx("rank", e.x, e.d, e.y, 1, colorBright, "双子猎手 · 还剩一名") : (this.incident = undefined, this.fx("graze", e.x, e.d, e.y, 1, colorBright, Ti[e.officer - 1] + "击破 · 超频")));
			e.elite && (this.stats.guardians++, this.overdrive = maxFn2(this.overdrive, 2.6), this.fx("gain", e.x, e.d, e.y, 1, colorBright, "重装目标击破"));
			i && this.synergies.heat >= 2 && e.d < 35 && (this.shock(e.x, e.d, 2.36, 1.25 * this.power * this.synergies.heat, e), this.fx("shock", e.x, e.d, .5, 2.22, 16737329));
		}
		chain(e, s, i) {
			let r = e, n = this.arcs;
			n.length = 1;
			n[0] = e.id;
			for (let a = 0; a < i; a++) {
				let o, l = 21;
				for (let h of this.enemies) {
					if (h.hp <= 0 || h.kind === "block" || h.officer && h.mark < lt) continue;
					let f = h.x - r.x, c = h.d - r.d, u = f * f + c * c;
					u < l && !n.includes(h.id) && (l = u, o = h);
				}
				if (!o) break;
				n.push(o.id);
				this.stats.chain++;
				this.line("zap", r.x, r.d, r.y, o, 12157439);
				this.hit(o, s);
				r = o;
			}
		}
		strike(e, s) {
			e.src === 0 && this.stats.primaryHits++;
			let i = this.kit;
			if (i.fire && (s.burn = maxFn2(s.burn, lootGrowth(i.fire))), i.ice || e.gun === "glacier") {
				let o = scoreGrowth(i.ice || 1);
				s.cold = this.revision >= 796 ? maxFn2(s.cold, o + (i.ice && e.gun === "glacier" ? .48 : 0)) : o;
			}
			let r = i.core && this.rng() < shieldValue(i.core), n = e.damage * (r ? this.critScale : 1) * (s.elite && e.src === 3 ? this.round >= 15 ? .5 : this.round >= 6 ? .395 : .76 : s.elite && e.src === 0 ? 1 / (1 + .055 * maxFn2(0, this.rounds - 3)) : 1) * (e.src === 0 && s.elite ? 1 + .35 * this.skill("pierce") : 1) * (e.src === 0 && (s.kind === "boss" || s.kind === "node") ? 1 + .45 * this.skill("duelist") : 1), a = s.hp;
			if (this.hit(s, n, true, e, !!r && e.src === 0), this.revision >= 797 && e.src === 0 && s.hp < a && this.fusion.strike(this, s, e), e.src === 0 && this.effect && this.live && this.chain(s, e.damage * (.24 + .042 * this.effect), minFn3(statCapFor(this, "effect"), this.effect)), !!this.live) {
				if (e.gun === "arc" || i.spark && this.rng() < critChance(i.spark)) {
					let o = this.revision >= 796 && e.gun === "arc" && i.spark;
					this.chain(s, e.damage * (o ? .85 : e.gun === "arc" ? .62 : .36), o ? 3 + gateCount(i.spark) : e.gun === "arc" ? 3 : gateCount(i.spark));
				}
				if (i.split && (e.src !== 3 || this.revision >= 796) && this.rng() < armorValue(i.split) && (this.shock(s.x, s.d, 1.82, e.damage * (.28 + .06 * minFn3(5, i.split)), s), this.rng() < .42 && this.fx("hit", s.x, s.d, s.y, .85, 12451650)), e.gun === "nova" || e.gun === "plasma" || i.fire && this.rng() < dodgeChance(i.fire)) {
					let o = (e.gun === "plasma" ? 3.86 : e.gun === "nova" ? 2.83 : 1.8) + (this.revision >= 796 && i.fire && (e.gun === "plasma" || e.gun === "nova") ? .65 : 0);
					this.shock(s.x, s.d, o, e.damage * .67, s);
					(s.hp <= 0 || e.src !== 0 || s.hit > .04 && this.rng() < .14) && this.fx("shock", s.x, s.d, .66, o, 16743457);
				}
			}
		}
		target(e, s, i = 0) {
			let r, n = 1 / 0, a = this.engagement + 1.72;
			for (let l of this.enemies) {
				if (l.hp <= 0 || l.d < i - .32 || l.d > a || l.kind === "block" || l.officer && l.mark < lt || l.trait === 21 && this.x > -.98 || l.trait === 24 && absFn4(l.base - this.x) > 1.95 || (l.trait === 23 || l.trait === 24) && l.age < Pr) continue;
				let h = absFn4(e - l.x);
				if (h > s + l.r) continue;
				let f = h * 1.52 + l.d * .48 - (l.trait === 24 || l.trait === 21 ? 10 : l.kind === "node" ? 4 : l.elite ? 1 : 0) - (this.kit.ranger && l.elite ? 4 : 0);
				f < n && (r = l, n = f);
			}
			let o = this.boss;
			return o && o.d <= a && o.d >= i && (!r || r.d > o.d) && absFn4(e - o.x) < o.r + s && (r = o), r;
		}
		launch(e, s, i, r, n, a, o = 0, l, h, f = 0, c = 0) {
			let u = weaponAudioProfiles[r] || weaponAudioProfiles.rifle, d = this.load.ammo;
			this.revision >= 796 && (n *= this.ammoBoost);
			let p = u.speed, m = l ? maxFn2(.09, (l.d - s) / (p + l.speed)) : .4, A = l ? l.x + l.dx * m * .5 : e, v = l ? clamp((A - e) / m, -p * .52, p * .52) : 0, g = l ? clamp((l.y - i) / m, -p * .24, p * .24) : 0, b = r === "nova" || r === "plasma" ? .2 : a === 0 ? .068 : .12, k = h || u.tint, w = +(a === 0 && this.round === 1 && this.passed < 3) + (r === "rail" || r === "glacier" ? 6 : r === "disk" ? 4 : 1) + (this.kit.through ? choiceCount(this.kit.through) : 0) + (a === 0 ? minFn3(6, this.skill("pierce") + +(this.levels.gun >= 3)) : 0), B = this.inactive.pop(), x = weaponSoundIndex[r], D = c % 60;
			B ? (B.coat = D, B.strand = f, B.seq = this.idShots++, B.x = e, B.d = s, B.y = B.py = i, B.vx = v + o * p, B.vd = p, B.vy = g, B.style = x, B.damage = n, B.r = b, B.ammo = d, B.gun = r, B.tint = k, B.pass = w, B.special = a === 1 || a === 2 || a === 4, B.src = a, B.hits.length && (B.hits.length = 0), this.shots.push(B)) : this.shots.push({
				coat: D,
				strand: f,
				x: e,
				d: s,
				y: i,
				vx: v + o * p,
				vd: p,
				vy: g,
				py: i,
				style: x,
				r: b,
				pass: w,
				seq: this.idShots++,
				damage: n,
				ammo: d,
				gun: r,
				tint: k,
				hits: [],
				special: a === 1 || a === 2 || a === 4,
				src: a
			});
			this.stats.shots++;
		}
		fireLinks(e, s, i, r, n, a) {
			let o;
			for (let l = 0; l < this.modules.length; l++) {
				let h = this.modules[l];
				if (h.next > this.volley) continue;
				let { id: f, rank: c } = h, u = weaponAudioProfiles[f];
				h.next = this.volley + waveSize(c, n);
				let d = f === "gatling" ? 3 : f === "rifle" ? 2 : u.pellets, p = (l % 2 ? 1 : -1) * (1.17 + .31 * (l >> 1)), m = r * enemyHp(c) * u.scale / (d > u.pellets ? 1.5 : 1);
				for (let A = 0; A < d; A++) {
					let v = A - (d - 1) * .5, g = f === "scatter" ? v * .117 : f === "prism" ? -v * .162 : v * .026;
					this.launch(e + p + v * (f === "prism" ? 1.32 : .22), s + (f === "gatling" ? .49 * A : 0), i + .24 + .1 * (l >> 1), f, m, 4, g, a, u.tint, 0, l + A);
				}
				(!o || l === this.volley % this.modules.length) && (o = f);
			}
			return o;
		}
		linkedShot(e, s, i, r, n) {
			let a;
			for (let u of this.modules) u.next <= this.volley && (!a || u.next < a.next) && (a = u);
			if (!a) return;
			let { id: o, rank: l } = a, h = weaponAudioProfiles[o];
			a.next = this.volley + Math.max(5, 8 - Math.min(3, l - 1));
			let f = o === "gatling" ? 3 : o === "rifle" ? 2 : h.pellets, c = r * (.55 + .17 * Math.sqrt(l - 1)) * h.scale / (f > h.pellets ? 1.5 : 1);
			for (let u = 0; u < f; u++) {
				let d = u - (f - 1) * .5, p = o === "prism" ? d * 1.5 : d * .14;
				this.launch(e + p, s + (o === "gatling" ? u * .56 : 0), i + .16, o, c, 4, o === "scatter" ? d * .154 : o === "prism" ? -d * .15 : d * .025, n, h.tint);
			}
			return o;
		}
		captainPower() {
			let e = this.revision >= 791 && this.purist.active === "gun" ? this.purist.multiplier : 1;
			return 4.1 * this.mastery.strength.gun * (1 + .082 * this.levels.gun + .127 * minFn3(8, maxFn2(0, this.levels.gun - 2)) + .046 * Math.sqrt(maxFn2(0, this.levels.gun - 10))) * (1 + .55 * this.skill("focus")) * (1 + .075 * minFn3(4, this.gearLevel.gun - 1) + .06 * Math.sqrt(maxFn2(0, this.gearLevel.gun - 5))) * (this.hp < this.maxHP * .5 ? 1 + .4 * this.skill("courage") : 1) * e * (1 + .32 * growthCurve(this.gunCopies));
		}
		primaryDamage() {
			return this.power * this.gun.scale * this.slotPower("ammo") * this.captainPower() * this.ammoBoost;
		}
		squadStep() {
			let { gun: e } = this.load, s = Ms(this.armyRank), i = vt(this, "gun"), r = xi(this.armyRank, s, this.soldiers), n = this.gun, a = 0, o = 0, l = 0, h = this.assist ? 3.25 : .72, f = this.wingLine, c = this.revision >= 791 && this.purist.active === "troop" ? this.purist.multiplier : this.purist.wings > 0 ? 1.3 : 1, u = this.rail.mode === 0 ? this.rail.find(this) : undefined;
			for (let d = 0; d < this.men; d++) {
				let p = this.squads[d];
				if (moveEnemy(p, d, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1), p.cool -= simStepAlias, p.cool > 0) continue;
				d === 0 && (a = this.power * n.scale * this.slotPower("ammo"), o = this.captainPower());
				f && d && !u && (u = this.target(this.x, 5.7));
				!l && this.soldiers && (l = c * this.mastery.strength.troop * this.squadPower * .01 * (f ? 1.22 : 1) * (1.01 + .103 * this.levels.troop + .09 * maxFn2(0, this.levels.troop - 2) + .088 * this.gearLevel.troop) * (1 + .45 * this.skill("banner")) * (1 + .083 * minFn3(20, this.armyRank) + .048 * minFn3(60, maxFn2(0, this.armyRank - 20)) + .19 * Math.pow(maxFn2(0, this.armyRank - 80), .75)));
				let m = d && d <= r ? s + 1 : s, A = d % 2 ? -1 : 1, v = this.volley + d & 1 ? 1 : -1, g = d ? m ? v * .34 : A * .464 : i >= 2 ? v * .72 : .464, b = 1.21 - p.z, k = p.x + g, w = d && this.revision >= 796 && this.teams.length ? this.teams[(d - 1) % this.teams.length] : 0, B = d ? Tc(m, d, this.volley) : e, x = d === 0 && this.rail.on && this.rail.shootLock(this), D = x ? 0 : d === 0 ? n.pellets * this.rounds : this.squadRounds, E = d && u ? u : this.target(k, d === 0 && e === "seeker" ? 10 : this.kit.ranger ? h + .8 : d === 0 ? h : 1.88);
				p.yaw = E ? clamp(Math.atan2(E.x - k, maxFn2(3, E.d - b)), -.62, .62) : 0;
				let y = 1.199 + (d === 0 ? .276 : m >= 3 ? .18 : 0), Q = !d && this.ammoLights.length > D ? Math.floor(this.volley / Math.max(1, Math.ceil(.094 / this.reload))) : 0;
				for (let T = 0; T < D; T++) {
					let M = T - (D - 1) * .5, S = M * (e === "scatter" ? .58 / maxFn2(3, D) : e === "prism" ? .097 / D : .113 / D), R = M * (e === "scatter" ? .058 : .12), I = d && T ? "rifle" : w === 4 && B === "rifle" ? "rail" : B, X = !d && i >= 2 && D > 1 && T % 2 ? -g : g, te = d ? this.rules === 770 && this.rail.on ? this.rail.mode === 0 ? 16757547 : this.rail.mode === 1 ? 5818111 : 5701599 : I === "rifle" ? yc[w] || Nt[m][3] : weaponAudioProfiles[I].tint : undefined, ne = absFn4(X + R), Z = d ? 0 : ne < .45 ? 1 : ne < 1.04 ? 2 : 3;
					this.launch(p.x + X + R, b, y, I, d ? l : a * o, d ? 3 : 0, S + (this.rng() - .5) * .015, E, te, Z, T + Q);
				}
				this.stats.main += D;
				let j = d === 0 ? this.reload : .42 / (this.rules === 790 ? 1 + minFn3(.48, this.armyRank * .002) : 1) / (this.revision >= 796 ? this.fireSpeed : this.kit.gunner ? 1.25 : 1) / (this.overdrive ? 1.45 : 1) * (.985 + p.seed * .03);
				if (p.cool += j, p.flash = d ? .056 : Math.min(.056, j * .53), p.kick = 1, d === 0) {
					this.volley++;
					D && (this.firedGap = j, this.firedSlots = D);
					let T = {
						k: "fire",
						x: k,
						d: b,
						y,
						n: x ? 1 : D,
						color: n.tint,
						text: e,
						at: this.elapsed,
						gap: j,
						ammoMix: this.ammoMix
					};
					if (this.events.push(T), x) continue;
					if (this.powers.volley(this, E), this.modules.length && (T.linked = this.revision >= 796 ? this.fireLinks(this.x, b, y, a * o / n.scale, j, E) : this.linkedShot(k, b, y, a * o / n.scale, E)), this.levels.gun >= 2 && this.volley % 3 === 0) {
						let M = 1 + this.skill("burst"), S = 2 * minFn3(4, M);
						for (let R = 0; R < S; R++) {
							let I = (R - (S - 1) * .5) / S;
							this.launch(k + .95 * I, b, y, "seeker", this.power * o * (.76 + .21 * M), 1, I * .47, E);
						}
					}
					if (this.levels.gun >= 3 && this.volley % 5 === 0 && this.launch(k, b, y, "rail", a * o * 2.22, 1, 0, E, 8453887), this.armyRank >= 3 && this.soldiers && this.volley % 4 === 0 && E) {
						let M = minFn3(3, 1 + Math.floor(this.armyRank / 5));
						for (let S of [-1, 1]) for (let R = 0; R < M; R++) this.launch(this.x + S * (1.23 + .42 * R), 1.1, 1.59, "seeker", l * 2.3, 1, S * .126, E, 16766520);
					}
					if (this.synergies.volt >= 2 && this.volley % 3 === 1 && E) {
						let M = 6 * this.power * this.mastery.strength.gun * this.synergies.volt;
						this.line("zap", k, b, y, E, 12098303, 2);
						this.hit(E, M);
						this.chain(E, M, 5);
					}
					if (this.synergies.frost >= 2 && this.volley % 4 === 0) for (let M of this.enemies) absFn4(M.x - k) < 3.2 && M.d < 26 && (M.cold = this.revision >= 796 ? maxFn2(M.cold, 1.32) : 1.32);
				}
			}
		}
		airdrop() {
			this.airTime = 0;
		}
		castSide(e, s, i) {
			let r = .227;
			switch (e) {
				case "orbit":
					for (let n of [-1, 1]) this.launch(this.x + n * .98, .41, 1.99, "seeker", i * 1.38, 1, 0, s, 7404031);
					break;
				case "plasma":
					this.launch(this.x - .34, .16, 1.81, "plasma", i * 9, 1, 0, s, 16747300);
					r = .789;
					break;
				case "tesla":
					s && (this.line("zap", this.x, .48, 1.89, s, 11827711, 2.5), this.hit(s, i * 6), this.chain(s, i * 3, 5));
					r = .569;
					break;
				case "disk":
					for (let n of [
						-1,
						0,
						1
					]) this.launch(this.x, .54, 1.61, "disk", i * 3, 1, n * .176, s, 6681599);
					r = .494;
					break;
				case "drill":
					this.launch(this.x + .68, .31, 1.91, "rail", i * 9.38, 1, 0, s, 16475647);
					r = .594;
					break;
			}
			return r;
		}
		summonPulse(e) {
			return clamp(1 - (this.elapsed - (this.petCasts[e] ?? -5)) / .225, 0, 1);
		}
		mobilize() {
			return this.revision !== 794 || this.end ? false : (this.revision = 795, this.petTeam.reverse(), this.petReady = 0, this.guestTime = 0, true);
		}
		companionRound(e, s, i, r, n, a, o, l, h) {
			if (this.launch(e, s, i, r, n, a, o, l, h), this.revision !== 795) return;
			let f = this.shots[this.shots.length - 1], c = maxFn2(.15, l.d - s), u = maxFn2(3 * simStepAlias, Math.hypot(l.x - e, c, l.y - i) / (f.vd + l.speed * .46));
			f.vd = maxFn2(.15, c - l.speed * u) / u;
			f.vx = (l.x - e + o * 1.28) / u + l.dx * .72;
			f.vy = (l.y - i) / u;
		}
		castPet(e, s, i, r) {
			this.petCasts[e] = this.elapsed;
			let n = .5;
			switch (e) {
				case "wolf":
					this.line("beam", s.x, s.d, .68, i, 16751909, 1.5);
					this.hit(i, r * 9);
					this.shock(i.x, i.d, 2.56, r * 5, i);
					this.fx("shock", i.x, i.d, .3, 2.14, 16749101);
					n = .602;
					break;
				case "chopper":
					for (let a = -1; a <= 1; a++) this.companionRound(s.x + .51 * a, s.d + .5, s.y, "seeker", r * 1.21, 2, a * .084, i, 11397943);
					n = .18;
					break;
				case "titan":
					this.line("zap", s.x, s.d, 1.68, i, 10322175, 3);
					this.shock(i.x, i.d, 4.6, r * 16);
					this.fx("shock", i.x, i.d, .16, 4.6, 13339391);
					n = 1.116;
					break;
				case "warden":
					this.companionRound(s.x, s.d + .26, 1.1, "glacier", r * 5, 2, 0, i, 5299967);
					n = .38;
					break;
				case "dragon":
					this.companionRound(s.x, s.d, s.y, "plasma", r * 3.68, 2, 0, i, 16737313);
					n = .241;
					break;
				case "wisp":
					for (let a = -1; a <= 1; a++) this.companionRound(s.x + a, s.d, s.y, "seeker", r * 1.73, 2, a * .165, i, 8126338);
					n = .235;
					break;
			}
			return n;
		}
		drones() {
			this.guestTime = maxFn2(0, this.guestTime - simStepAlias);
			this.wingTime = maxFn2(0, this.wingTime - simStepAlias);
			this.sideTime -= simStepAlias;
			this.petTime -= simStepAlias;
			this.swarmTime -= simStepAlias;
			this.sideKick *= Math.exp(-simStepAlias * 11);
			this.petKick *= Math.exp(-simStepAlias * 7);
			let { side: e, pet: s } = this.load, i = (1 + .13 * (this.power - 1)) * (1 + .034 * (this.rounds - 1));
			if (this.mechTime -= simStepAlias, this.airTime -= simStepAlias, this.mechFlash = maxFn2(0, this.mechFlash - simStepAlias), this.mech && this.mechTime <= 0) {
				let c = this.target(this.x, 9);
				if (c) {
					this.mechTime = maxFn2(.55, (1.41 - .053 * this.mech) / (1 + .25 * this.skill("quench") + this.haste("swiftMech")));
					this.mechFlash = .42;
					let u = 3.6 + minFn3(3, .41 * this.skill("pulse")), d = i * this.secondaryBonus("mech") * (7 + 9 * this.mech + 15 * this.shell) * (1 + .65 * this.skill("pulse")) * this.slotPower("suit");
					this.stats.mech++;
					let m = vt(this, "mech") ? (this.stats.mech & 1 ? 1 : -1) * 1.17 : 0;
					if (this.line("beam", this.x + m, .42, 1.85, c, 16759085, 2.4), this.fx("shock", c.x, c.d, .3, u, 16749848), this.powers.smash(this, c, u, d), this.shock(c.x, c.d, u, d), this.mech >= 3) for (let A of [-1, 1]) this.shock(c.x + A * 3.55, c.d, 2.94, .57 * d), this.fx("shock", c.x + A * 3.55, c.d, .35, 2.94, 16761924);
					this.skill("smash") && this.shock(c.x, c.d, u + 1.4, d * .54 * this.skill("smash"));
				}
			}
			let r = this.levels.support && this.airTime <= 0 ? this.target(this.x, 12) : undefined;
			if (r) {
				this.airTime = this.airInterval;
				let c = this.boss && (this.enemies.find((v) => v.kind === "node" && v.hp > 0 && absFn4(v.x - this.x) < 3.7) || this.boss), u = clamp((c || r).x, -3.7, 3.7), d = 2.7 + minFn3(.98, this.levels.support * .115) + (this.levels.support >= 3 && this.focus === "support" ? .78 : 0), p = this.levels.support >= 3 && this.focus === "support", m = i * this.secondaryBonus("support") * (p ? 1.32 + minFn3(1.09, .21 * this.mastery.signature("support")) : 1);
				p && this.stats.air % 3 === 2 && this.addArmor(1);
				let A = minFn3(1, this.supply / 7);
				this.stats.air++;
				this.powers.air(this);
				this.levels.support >= 3 && this.intercept(1 / 0, (v) => absFn4(v.x - u) > d || v.d < 3);
				this.fx("support", u, 0, 1, 1, 8518399, "自动空袭", "automatic");
				for (let v of this.enemies) v.d > 0 && v.d < 26 && v.hp > 0 && v.kind !== "block" && absFn4(v.x - u) <= d && (this.skill("blackout") && (v.cold = maxFn2(v.cold, 1.28 + .28 * this.skill("blackout"))), this.fx("shock", v.x, v.d, .24, 1.32, 16761139), this.hit(v, m * (9 + 10 * this.levels.support + 7 * this.supply) + (v.kind === "node" ? v.max * (p ? .225 : .14) * A : 0), false));
				this.boss && absFn4(this.boss.x - u) <= d && this.hit(this.boss, m * (63 + 52 * this.levels.support + 44 * this.supply) + this.boss.max * (p ? .091 : .057) * A);
			}
			if (!this.live) return;
			let n = this.revision >= 796 && this.sideTeam.length && this.elapsed >= this.sideReady;
			if (e && (this.sideTime <= 0 || n)) {
				let c = this.target(this.x, 9), u = i * 1.23 * this.secondaryBonus("side") * this.slotPower("side") * (.51 + .61 * this.levels.side + .77 * this.mount) * (1 + .75 * this.skill("heavy") + .18 * maxFn2(0, this.skill("cycle") - 5)), d = this.sideTime <= 0;
				d && (this.sideKick = 1);
				let p = d ? this.castSide(e, c, this.revision >= 796 ? u * rewardGrowth(this.rank(e)) : u) : 0;
				if (n) {
					this.sideReady = 1 / 0;
					for (let m of this.sideTeam) {
						if (!this.live) break;
						if (this.elapsed < this.assistAt[m]) {
							this.sideReady = minFn3(this.sideReady, this.assistAt[m]);
							continue;
						}
						let A = c && c.hp > 0 ? c : this.target(this.x, 9);
						if (!A && m === "tesla") {
							this.sideReady = minFn3(this.sideReady, this.elapsed + .08);
							continue;
						}
						this.wing = m;
						this.wingTime = .36;
						let v = this.rank(m);
						this.castSide(m, A, u * .72 * rewardGrowth(v));
						this.assistAt[m] = this.elapsed + bossHpGrowth(v, false) * this.shellTime / (1 + Math.min(.52, this.haste("swiftSide")));
						this.sideReady = minFn3(this.sideReady, this.assistAt[m]);
					}
				} else if (this.revision < 796 && this.sideTeam.length && this.elapsed >= this.sideReady) {
					let m = this.sideTeam[this.sideTurn++ % this.sideTeam.length];
					this.wing = m;
					this.wingTime = .45;
					this.castSide(m, c, u * (.56 + .12 * Math.sqrt(this.rank(m))));
					this.sideReady = this.elapsed + 1.28 / Math.sqrt(this.sideTeam.length);
				}
				if (d) {
					if (this.levels.side >= 3) for (let m of [-1, 1]) this.launch(this.x + m * .54, .68, 1.4, "disk", u * 1.86, 1, m * .14, c, 9551615);
					if (this.levels.side) {
						let m = 1 + this.skill("twin");
						for (let A = 0; A < minFn3(4, m); A++) for (let v of [-1, 1]) this.launch(this.x + v * (.84 + A * .224), .8, 1.92, "seeker", u * (.88 + .18 * m), 1, v * .123, c, 16614766);
					}
					this.sideTime = p * (this.revision >= 796 ? this.shellTime : this.kit.sapper ? .74 : 1) / minFn3(3, 1 + .35 * this.skill("cycle") + this.haste("swiftSide"));
					this.stats.side++;
					this.powers.side(this, c);
					this.fx("muzzle", this.x, .37, 1.87, 1, colorBright, e);
				}
			}
			if ((this.escorts || this.synergies.swarm >= 2) && this.swarmTime <= 0) {
				this.swarmTime = maxFn2(.17, .36 / (1 + .32 * this.skill("clockwork")));
				let c = this.escorts + (this.synergies.swarm >= 2 ? 2 : 0), u = this.target(this.x, 11);
				for (let d = 0; d < c; d++) this.launch(this.x + (d % 2 ? -1 : 1) * (1.54 + .38 * (d >> 1)), 1.38, 2.69, "seeker", i * (3.92 + 1.12 * this.levels.pet), 2, 0, u, 11468626);
				this.stats.pet += c;
				this.stats.wingmen += c;
			}
			let a = this.revision >= 795 && this.petTeam.length && this.elapsed >= this.petReady;
			if (!s || this.petTime > 0 && !a || this.revision >= 795 && !this.live) return;
			let o = this.petTime <= 0, l = this.petPosition(), h = this.revision === 795 ? this.petTarget(s, l) : this.target(this.x, 11);
			if (!h && (!a || this.revision !== 795)) return;
			o && h && (this.powers.pet(this, h), this.petAim = {
				x: h.x,
				d: h.d
			}, this.petKick = 1, this.stats.pet++);
			let f = i * 1.36 * this.secondaryBonus("pet") * this.slotPower("pet") * (.49 + .72 * this.levels.pet + .8 * this.companion) * (1 + .65 * this.skill("bond") + .12 * this.skill("nest"));
			if (o && h && (this.petTime = this.castPet(s, l, h, this.revision >= 795 ? f * rewardGrowth(this.rank(s)) : f)), a) {
				this.petReady = 1 / 0;
				for (let c of this.petTeam) {
					if (!this.live) break;
					if (this.elapsed < this.assistAt[c]) {
						this.petReady = minFn3(this.petReady, this.assistAt[c]);
						continue;
					}
					let u = this.petPosition(true, c), d = this.rank(c), p = this.revision === 795 ? this.petTarget(c, u) : h && h.hp > 0 ? h : this.target(this.x, 11);
					if (!p) {
						if (this.petReady = minFn3(this.petReady, this.elapsed + .058), this.revision === 795) continue;
						break;
					}
					this.guest = c;
					this.guestTime = .42;
					let m = this.castPet(c, u, p, f * .8 * rewardGrowth(d)), A = this.revision === 795 ? .64 + .48 * m : 1;
					this.revision === 795 && this.stats.pet++;
					this.assistAt[c] = this.elapsed + A * bossHpGrowth(d, true) / (1 + Math.min(.52, this.haste("swiftPet")));
					this.petReady = minFn3(this.petReady, this.assistAt[c]);
					this.fx("pet", u.x, u.d, u.y, 1, colorAccent, c);
				}
			} else if (this.revision < 795 && this.petTeam.length && this.elapsed >= this.petReady && this.live) {
				let c = this.petTeam[this.petTurn++ % this.petTeam.length], u = h && h.hp > 0 ? h : this.target(this.x, 11);
				if (u) {
					this.guest = c;
					this.guestTime = .81;
					let d = this.petPosition(true);
					this.castPet(c, d, u, f * (.67 + .13 * Math.sqrt(this.rank(c))));
					this.petReady = this.elapsed + 1.54 / Math.sqrt(this.petTeam.length);
					this.fx("pet", d.x, d.d, d.y, 1, colorAccent, c);
				}
			}
			!o || !h || (this.petTime /= minFn3(2.5, 1 + .17 * this.skill("bond") + this.haste("swiftPet")), this.levels.pet >= 3 && h.hp > 0 && this.chain(h, f * 2.36, 3), this.skill("echo") && (this.shock(h.x, h.d, 2.26, f * 1.24 * this.skill("echo")), this.fx("shock", h.x, h.d, .25, 2.26, 10485607)), this.fx("pet", l.x, l.d, l.y, 1, colorAccent, s));
		}
		petTarget(e, s) {
			let i = e === "titan" || e === "wolf" ? 0 : s.d + .96;
			return this.target(s.x, 12, i);
		}
		petPosition(e = false, s = this.guest, i = false) {
			let r = e ? s : this.load.pet, n = r === "chopper" || r === "wisp" || r === "dragon", a = this.x * .17;
			if (this.revision === 795 || i && this.revision < 795) {
				let h = e ? 1 + this.petTeam.indexOf(r) : 0, f = h >> 1, c = h % 2 ? -1 : 1, u = clamp((c * this.x - .48) / 2.86, 0, 1), d = u * u * (3 - 2 * u), p = c * (4.29 + .095 * f - f * 2.83 * d) + .063 * sinFn4(this.elapsed * 1.8 + h), m = 2.68 + f * 2.68 + (4.67 - 1.99 * f) * d - (n ? 1.18 : 0) + .068 * cosFn2(this.elapsed * 2.1 + h);
				return {
					x: p,
					d: m,
					y: n ? 1.63 + .13 * sinFn4(this.elapsed * 3.17 + h) : 0
				};
			}
			if (this.revision >= 796) {
				let h = e ? 1 + this.petTeam.indexOf(r) : 0, f = h >> 1, c = h % 2 ? -1 : 1;
				return {
					x: clamp(this.x * .65 + c * (2.72 + f * .52) + sinFn4(this.elapsed * 1.8 + h) * .105, -4.86, 4.86),
					d: 2.36 + f * 3.04 - (n ? 1.64 : 0) + cosFn2(this.elapsed * 2.8 + h) * .13,
					y: n ? 2.21 + sinFn4(this.elapsed * 3.1 + h) * .17 : 0
				};
			}
			let o = clamp(this.x * .46 + (e ? -3.46 : 3.46) - a + sinFn4(this.elapsed * 1.72) * .32, -5.8, 5.8), l = n ? 3.63 + sinFn4(this.elapsed * 3.1) * .21 : 0;
			return {
				x: o,
				d: (n ? 2.21 : 3.66) + cosFn2(this.elapsed * 2.85) * .26,
				y: l
			};
		}
		fly() {
			let e = this.shots, s = e.length;
			if (!s) return;
			let i = this.warning?.weapon, r = i && pierceShot(i, this.x), n = 0, a = this.enemies, o = a.length, l = this.boss, h = this.contacts, f = this.engagement, c = this.fireLine;
			h.rebuild(a, l, f, !!this.kit.ranger);
			let u = weaponSoundIndex.seeker, d = h.closest, p = h.high, m = Math.max(h.last + .32, l?.d ?? -1 / 0);
			for (let A = 0; A < s; A++) {
				let v = e[A], g = v.d, b = g + v.vd * simStepAlias, k = v.x;
				if (b > c) {
					this.inactive.push(v);
					continue;
				}
				if ((b < d || b > p) && (!r || v.src !== 0 || g >= r.d + r.r) && v.style !== u) {
					let x = k + v.vx * simStepAlias;
					if (absFn4(x) > 10) {
						this.inactive.push(v);
						continue;
					}
					v.x = x;
					v.d = b;
					v.py = v.y;
					v.vy !== 0 ? v.y = clamp(v.y + v.vy * simStepAlias, .25, 3.5) : (v.y < .25 || v.y > 3.5) && (v.y = clamp(v.y, .25, 3.5));
					n !== A && (e[n] = v);
					n++;
					continue;
				}
				let w = r && v.src === 0 && g < r.d + r.r;
				if (w) {
					let x = maxFn2(.019, (r.d - g) / v.vd);
					v.vx = clamp((r.x - k) / x, -v.vd * .78, v.vd * .78);
					v.vy = clamp((r.y - v.y) / x, -v.vd * .48, v.vd * .48);
				} else if (g <= m && v.style === u) {
					let x = h.seek(k, g, l);
					if (x) {
						let D = maxFn2(.044, (x.d - g) / (v.vd + x.speed));
						v.vx += clamp((x.x - k) / D - v.vx, -4.86, 4.86);
						v.vy += clamp((x.y - v.y) / D - v.vy, -1.68, 1.68);
					}
				}
				let B = k + v.vx * simStepAlias;
				if (absFn4(B) > 10) {
					this.inactive.push(v);
					continue;
				}
				if (v.x = B, v.d = b, v.py = v.y, v.y = clamp(v.y + v.vy * simStepAlias, .25, 3.5), w && critRoll(this, i, r, v, g)) {
					this.inactive.push(v);
					continue;
				}
				if (this.chest || b < d || b > p) {
					e[n++] = v;
					continue;
				}
				for (let x = h.firstHit(B, b); x !== 0; x = h.next(x)) {
					let D = h.id(x), E = D < o ? a[D] : l, y = E.r + v.r;
					if (!(E.hp <= 0 || E.d - y > b || E.d + y < g || absFn4(E.x - B) > y || v.hits.length && v.hits.includes(E.id))) {
						if (E.kind === "boss" && this.bossGuard > 0) {
							v.pass = 0;
							break;
						}
						if (this.strike(v, E), --v.pass <= 0 || (v.hits.push(E.id), !this.live)) break;
					}
				}
				if (v.pass > 0 ? e[n++] = v : this.inactive.push(v), this.end) break;
			}
			e.length = n;
		}
		fireThreat(e, s) {
			let i = clamp(this.x, -5.52, 5.52);
			for (let r = 0; r < s; r++) {
				let n = i + (r - (s - 1) * .5) * (s > 3 ? 2.64 : 3.23);
				if (absFn4(n) > 6.48) continue;
				let a = (e.elite ? 1.45 : 1.42) - this.info.tier * .096 + this.route.pace.warning;
				this.hazards.push({
					origin: spreadShot(e, a, n - i),
					x: e.x,
					d: e.d,
					vx: (n - e.x) / a,
					spd: e.d / a,
					wait: .34,
					rad: e.elite ? .65 : .51,
					power: 3 + this.info.tier + (e.elite ? 2 : 0)
				});
			}
			this.fx("warn", e.x, e.d, e.y, s, 16728642);
		}
		separation(e, s, i) {
			return maxFn2(absFn4(this.x - i), absFn4(e + (this.x - e) * s - i));
		}
		intercept(e = 1 / 0, s, i = false) {
			let r = this.hazards;
			this.contactIndex >= 0 && this.rules === 790 && (r = this.hazards = r.slice(0, this.contactCount).concat(r.slice(this.contactIndex + 1)), this.contactIndex = -1);
			let n = i && this.warning && !this.warning.fatal, a;
			if (s ? this.hazards = r.filter((o) => s(o) ? true : (a ??= o, false)) : e === 1 / 0 ? (a = r[0], this.hazards = []) : e > 0 && (a = r.splice(0, e)[0]), n) {
				let o = this.warning;
				o.art && this.arts.finish(this);
				o.weapon && this.recoverWeapon(o.weapon);
				this.warning = this.revision >= 792 && this.round >= 10 && this.boss ? o.next : undefined;
				this.warning && this.fx("alarm", this.x, 0, 2, 1, 16738359, this.warning.label || "换位");
			}
			if (a || n) {
				let o = a && a.spd > 0 ? reloadWeapon(a) : undefined;
				this.fx("shock", o?.x ?? a?.x ?? this.x, Math.max(.35, o?.d ?? a?.d ?? 3), o?.y ?? .76, 1.08, 8649471, "", "intercept");
			}
		}
		recoverWeapon(e) {
			if (this.boss && isBossA(e.id)) {
				let s = this.boss;
				this.retreat = {
					at: this.t,
					x: s.x,
					d: s.d,
					y: s.y
				};
			}
			this.bossWait = e.up ? e.up.step + 1 === e.up.total ? 1.18 : .72 : this.half ? .56 : .79;
		}
		resolveWeapon(e, s) {
			let i = e.weapon, r = chainLightning(this, e, s);
			if (r) if (this.warning = undefined, this.recoverWeapon(i), r === "hit") {
				let n = this.hp, a = this.armor, o = this.stats.damage, l = this.commander + " · " + i.name;
				this.hurt(e.power, l, true, false, true, true, i.name, "zoneHit");
				this.stats.damage > o && (this.lastImpact = {
					boss: this.commander,
					move: i.name,
					tip: dropLoot(i),
					loss: this.stats.damage - o,
					prior: n,
					shield: a
				}, this.fx("shock", this.x, .31, .76, 1.46, 16742467));
			} else this.fractures = 0, this.charge(r === "break" ? 16 : 9), r === "break" ? (this.overdrive = maxFn2(this.overdrive, 1.24), this.boss && this.fx("crack", this.boss.x, this.boss.d, this.boss.y, 1.54, 6946789, "反制成功")) : this.fx("bullet", this.x, 0, .8, 1, colorAccent, "", "dodge");
		}
		hazardsStep(e = this.x) {
			let s = this.hazards, i = 0;
			for (let n = 0; n < s.length; n++) {
				let a = s[n];
				if (a.wait > 0) homingShot(this, a), a.wait -= simStepAlias;
				else {
					if (a.spd > 0 && a.d <= a.spd * simStepAlias) {
						let o = enemyFutureX(a), l = this.separation(e, a.d / (a.spd * simStepAlias), o), h = l < enemyOuterRadius(a), f = this.stats.damage;
						if (h ? (this.contactIndex = n, this.contactCount = i, this.hurt(a.power, "遭到敌方能量弹冲击", false, false, false, false, "能量弹", "energy"), this.contactIndex = -1) : l < a.rad + 1 && this.graze(), this.fx("shock", o, 0, .08, h ? 1.34 : .54, this.stats.damage > f ? 16728099 : 9101311), !this.live || this.hazards !== s) return;
						continue;
					}
					a.x += a.vx * simStepAlias;
					a.d -= a.spd * simStepAlias;
				}
				s[i++] = a;
			}
			s.length = i;
			let r = this.warning;
			if (r?.weapon) {
				this.resolveWeapon(r, e);
				return;
			}
			if (r && (r.tracking || r.hold || r.star !== undefined) && spawnPickup(r, this.x, simStepAlias), !(r?.art && (this.arts.step(this, r), r !== this.warning))) {
				if (r && r.ttl < .48 && !r.late) {
					for (let n of r.spots) if (absFn4(this.x - n) < r.radius) {
						r.late = true;
						break;
					}
				}
				if (r && (r.ttl -= simStepAlias) <= 0) {
					let n = clamp(1 + r.ttl / simStepAlias, 0, 1), a = 100;
					for (let h of r.spots) a = minFn3(a, this.separation(e, n, h)), this.fx("shock", h, 0, .14, r.radius * 1.69, 16729126), this.fx("shock", h, 4, .14, r.radius * 1.41, 16749864);
					let o = !!r.hold && (r.charge || 0) + 1e-6 < r.hold, l = r.star !== undefined && !r.touched;
					if (a < r.radius) if (this.dodgeChain = 0, r.fatal) this.stats.damage += this.hp, this.hp = 0, this.hits++, this.end = "lost", this.reason = this.commander + " · " + (r.pursuit || getBoss(this.round).finisher) + " · 未离开红区", this.fx("finish", this.x, 0, 0, 0, 16728625, this.reason, "down");
					else {
						let h = r.weather !== undefined ? r.label : r.pursuit || r.flank || (r.style !== undefined ? getBoss(this.round).skill : r.label || (r.heavy ? "破甲重击" : "空袭")), f = r.style !== undefined ? this.commander + " · " + h : h + " · 未离开红区", c = this.stats.damage;
						this.hurt(r.power, f, true, !!r.flank, !!r.heavy, r.style !== undefined, h, "zoneHit");
						r.flank && (this.stats.lineDamage += this.stats.damage - c);
					}
					else if ((o || l) && this.live) {
						this.dodgeChain = 0;
						let h = l ? "漏星追击" : "蓄盾追击", f = laneDanger(this.x, r.power, r.fatal ? 3.35 : 1.85);
						this.warning = {
							...f,
							pursuit: h,
							style: r.style,
							heavy: r.heavy,
							fatal: r.fatal,
							next: r.next
						};
						this.boss && (this.bossWait += f.time);
						this.fx("alarm", this.x, 0, 2, 1, 16738359, h);
						return;
					} else if (r.late || this.fx("bullet", this.x, 0, .8, 1, colorAccent, "", "dodge"), r.heavy && this.late.arm(3, this.t), r.late ? (this.perfectDodges++, this.dodgeChain++, this.reflexTime = .17, this.charge(10), this.score += 240, this.dodgeChain % 3 === 0 && (this.overdrive = maxFn2(this.overdrive, 3.6)), this.fx("perfect", this.x, 0, 1.12, this.dodgeChain, 5701578, this.dodgeChain % 3 ? "极限闪避" : "三连闪避 · 超频", "evade")) : this.dodgeChain = 0, this.fractures && (this.fractures = 0, this.fx("graze", this.x, 0, 1.5, 1, colorAccent, "闪避 · 破甲解除", "counter")), a < r.radius + .66 && this.graze(), r.heavy && this.forms.life && this.hp < this.maxHP && this.heal((this.maxHP - this.hp) * .06), this.boss) {
						this.charge(16);
						let h = this.enemies.filter((c) => c.kind === "node" && c.hp > 0), f = h.length ? h : [this.boss];
						for (let c of f) this.line("beam", r.spots[0], 0, .56, c, 6750207, 3), this.hit(c, c.max * (c.kind === "node" ? .18 : .037) * (1 + minFn3(.54, this.levels.life * .062)), false);
						this.duel.invite(this, r);
						this.fx("graze", this.x, 0, 1.9, 1, colorAccent, "闪避反击", "counter");
					}
					r.art ? this.arts.finish(this, r.art) : this.late.tier && this.boss && !r.next && r.style !== undefined && (this.bossWait = maxFn2(this.bossWait, 1.62));
					this.warning = this.live ? r.next : undefined;
					this.warning && this.fx("alarm", this.x, 0, 2, 1, 16738359, this.warning.label || "换位");
				}
			}
		}
		bots() {
			for (let e of this.enemies) {
				if (e.px = e.x, e.pd = e.d, e.age += simStepAlias, e.hit = maxFn2(0, e.hit - simStepAlias), e.cold = maxFn2(0, e.cold - simStepAlias), e.burn > 0 && (e.burn -= simStepAlias, this.hit(e, simStepAlias * this.power * 3.56, false)), e.kind === "node" || e.hp <= 0) continue;
				if (e.trait === 23 || e.trait === 24) {
					if (e.age < $s) {
						let r = clamp((e.age - Pr) / ($s - Pr), 0, 1);
						e.x = e.phase * 7.68 + (e.base - e.phase * 7.68) * r;
						e.y = -2.85 + (e.trait === 24 ? 4.21 : 3.69) * r + sinFn4(r * Math.PI) * 4.2;
						e.dx = 0;
						continue;
					}
					e.y = Bf[e.kind];
					e.x = e.base;
					e.dx = 0;
					e.trait === 24 ? (e.mark = clamp((e.age - $s) / 4.9, 0, 1), e.mark >= 1 && (e.hp = 0, this.rail.lost++, this.fx("alarm", e.x, e.d, 1, 1, 16752948, "电芯被盗"))) : e.d -= e.speed * simStepAlias * (e.cold > 0 ? .66 : 1);
					continue;
				}
				if (e.trait === 21 || e.trait === 22) {
					e.d = 12.3 + 13.7 * (1 - clamp(e.age / 1.32, 0, 1)) ** 2 + .8 * sinFn4(e.age * 2.1 + e.phase);
					e.x = e.base + .72 * sinFn4(e.age * 1.58 + e.phase);
					e.dx = (e.x - e.px) / simStepAlias;
					e.trait === 22 && e.age > 6.5 && (e.hp = 0);
					continue;
				}
				if (e.officer >= 4) {
					this.shadow(e);
					continue;
				}
				if (e.officer) {
					this.lieutenant(e);
					continue;
				}
				if (e.drop && e.age < Yn) {
					e.d -= simStepAlias * 3.4;
					continue;
				}
				e.drop && e.speed < 5.4 && e.d < 12.4 && (e.speed = 7.42);
				let s = e.cold > 0 ? .66 : 1;
				e.trait === 5 && e.d < 15 && e.pd >= 15 - simStepAlias * e.speed && e.speed < 17 && (e.speed *= 1.65, this.fx("warn", e.x, e.d, 1, 1, 16763425));
				e.d -= e.speed * simStepAlias * s;
				let i = e.trait;
				if (i >= 11 && (i === 11 && (e.x = clamp(e.base * cosFn2(e.age * 1.38), -5.7, 5.7), e.y = 1.84 + .52 * sinFn4(e.age * 4)), i === 12 && (e.x = clamp(e.base + sinFn4(e.age * 2.4) * 1.8, -5.67, 5.67)), i === 13 && e.d < 20 && e.age < 2.32 && (e.d += e.speed * simStepAlias * s * .87), i === 14 && (e.d -= e.speed * simStepAlias * s * .7 * sinFn4(e.age * 5), e.x = clamp(e.base + 1.98 * sinFn4(e.age * 2.95), -5.6, 5.6)), i === 15 && e.d < 19 && e.d > 8 && (e.x += clamp(-e.x, -4 * simStepAlias, 4 * simStepAlias), e.d -= e.speed * simStepAlias * .57 * s), i === 16 && (e.x = clamp(e.base + cosFn2(e.age * 2.3) * .78, -5.6, 5.6)), i === 17 && (e.x = clamp(e.base + 2.25 * sinFn4(e.age * 2.7), -5.6, 5.6), e.y = 1.6 + .52 * cosFn2(e.age * 2.7)), i === 18 && e.d < 12.4 && e.nextPulse > 0 && (this.fireThreat(e, 1), e.nextPulse = 0), i === 19 && (e.x = clamp(e.base * cosFn2(e.age * 2.32), -5.78, 5.78), e.y = 1.83 + .51 * sinFn4(e.age * 6.4)), i === 20 && e.d < 22 && e.nextPulse > 0 && (this.spawnPair(e, "skitter"), e.nextPulse = 0)), e.move === 1 && (e.x = clamp(e.base + 1.07 * sinFn4(e.age * 2.35 + e.phase), -5.84, 5.84)), e.move === 2 && !(e.trait === 5 && e.d < 15) && (e.x = clamp(e.base + .62 * sinFn4(e.age * 3.32 + e.phase), -5.84, 5.84)), e.move === 3 && (e.y = 2.18 + .46 * sinFn4(e.age * 3.99 + e.phase), e.x = clamp(e.base + 1.35 * sinFn4(e.age * 2.1 + e.phase), -5.88, 5.88)), e.move === 4 && (e.x = sinFn4(e.age * 1.37 + e.phase) * 2.76), e.move === 5 && e.d > 8 && (e.x += clamp(this.x - e.x, -2.6 * simStepAlias, 2.6 * simStepAlias)), e.dx = (e.x - e.px) / simStepAlias, e.fire) {
					if (this.round >= 6 && (this.warning?.style !== undefined || this.hazards.length >= 8)) {
						e.fire = 0;
						continue;
					}
					let r = this.route.pace.mode === "summit", n = e.elite && (r || this.route.pace.mode === "surge" || this.round >= 5 && this.route.pace.mode !== "reward" && this.t > 45);
					e.d < (n ? 28.8 : r ? 25.4 : this.round >= 5 && this.route.pace.mode === "build" && this.t > 50 ? 25.8 : 21.4) && (e.fire = 0, this.fireThreat(e, n && r ? 5 : this.round >= 2 && (e.elite || e.trait === 4 || e.trait === 13) ? 3 : 1));
				}
				if (e.trait === 3 && e.d < 24 && e.d > 4 && e.age >= e.nextPulse) {
					e.nextPulse = e.age + 1.18;
					let r = 0;
					for (let n of this.enemies) if (n.hp > 0 && n.hp < n.max && absFn4(n.x - e.x) < 5 && absFn4(n.d - e.d) < 7 && n !== e && (n.hp = minFn3(n.max, n.hp + n.max * .26), this.line("beam", e.x, e.d, e.y, n, 6881196), ++r === 3)) break;
				}
				e.trait === 7 && e.d < 24 && e.d > 6 && e.age >= e.nextPulse && (e.nextPulse = e.age + 1.76, this.spawnPair(e, "drone"));
			}
		}
		spawnPair(e, s) {
			if (!(this.enemies.length > 88)) for (let i of [-1, 1]) this.enemies.push(this.bot({
				kind: s,
				x: clamp(e.x + i * .96, -5.7, 5.7),
				d: this.rules === 790 ? maxFn2(this.fireLine + 5.5, e.d + 3) : maxFn2(7, e.d),
				hp: maxFn2(1, Math.round(e.max * .16)),
				pattern: s === "drone" ? 3 : 2,
				speed: 12.45,
				t: 0,
				phase: e.phase + i,
				aggressive: false
			}));
		}
		cross(e = this.x) {
			let s = 0;
			for (let i of this.enemies) if (!(i.hp <= 0)) {
				if (i.pd > 0 && i.d <= 0 && i.kind !== "cache") {
					let r = i.pd / (i.pd - i.d), n = i.px + (i.x - i.px) * r, a = maxFn2(absFn4(this.x - i.x), this.separation(e, r, n)), o = i.r + enemyRadius;
					if (a < o) {
						let l = this.round === 5 && (i.kind === "tank" || i.kind === "guard" || i.elite);
						this.hurt((i.kind === "block" ? 5 : i.elite ? 7 : i.kind === "tank" ? 4 : 2) + this.info.tier, i.kind === "block" ? "撞上了红色路障" : "机械军团突破防线", false, false, l, false, i.kind === "block" ? "路障" : "敌军冲撞", i.kind === "block" ? "barrier" : "collision");
						this.fx("shock", i.x, 0, .22, 1.41, 16736038);
						continue;
					}
					i.kind === "block" && a < o + .66 && this.graze();
					i.kind !== "block" && this.t < this.route.bossAt && (this.stats.leaks++, this.defense.leak(i.x, i.elite, this.t) && this.fx("warn", i.x, 0, .4, 1, 16745034));
				}
				i.d > -5.56 && (this.enemies[s++] = i);
			}
			this.enemies.length = s;
			for (let i of this.defense.sides) {
				if (!this.live) break;
				let r = this.defense.tick(i, this.x, this.t);
				r > 0 ? (this.stats.rescues++, this.fx("guard", this.x, 0, .54, 1, colorAccent, "回防")) : r < 0 && (this.stats.failures++, i.counter = maxFn2(i.counter, -r));
			}
			if (this.live && !this.warning && !this.incident && !(this.physical && this.boss)) for (let i of this.defense.sides) {
				if (!i.counter) continue;
				let r = i.name + "路反击", n = 1.8;
				this.warning = {
					spots: [-i.sign * 2.94],
					radius: 3.54,
					time: n,
					ttl: n,
					safe: i.sign * 3.14,
					power: i.counter,
					flank: r
				};
				i.counter = 0;
				this.fx("alarm", this.x, 0, 2, 1, 16738359, r);
				break;
			}
		}
		collectStep() {
			this.coreWait && this.passed && !this.gate && this.t - this.route.gates[this.passed - 1].time < .25 && (this.coreX = 3.92 * this.coreWait, this.coreWait = 0, this.coreDrop = 2.21, this.coreReady = this.t + 21, this.stats.coreDrops++);
			this.coreDrop && (this.coreDrop = maxFn2(0, this.coreDrop - simStepAlias), this.coreDrop <= .52 && absFn4(this.coreX - this.x) < 1.36 && (this.late.arm(6, this.t), this.coreCount++, this.stats.cores++, this.coreDrop = 0, this.round > 30 && (this.overdrive = maxFn2(3, this.overdrive)), this.charge(12), this.powers.collect(this), this.fx("loot", this.x, 0, 1.56, 1, colorBright, "星核反攻")));
		}
		shadow(e) {
			let s = e.officer === 4 ? -1 : 1;
			e.x = s * (3.63 + 1.1 * cosFn2(e.age * 1.31 + e.phase));
			e.d = 12.8 + 1.12 * sinFn4(e.age * 1.63 + e.phase);
			e.y = 1.38 + .23 * cosFn2(e.age * 3);
			e.dx = (e.x - e.px) / simStepAlias;
			!this.warning && this.bossGuard <= 0 && (e.nextPulse -= simStepAlias);
		}
		echoAttack() {
			for (let e of this.enemies) {
				if (e.officer < 4 || e.hp <= 0 || e.nextPulse > 0) continue;
				if (this.physical) {
					if (this.bossWait > 0 || this.retreat) return false;
					let n = this.late.tier >= 7 ? this.enemies.find((o) => o !== e && o.officer >= 4 && o.hp > 0) : undefined, a = this.warning = killEnemy(this, e, n);
					return this.bossWait = a.time, this.fx("alarm", e.x, e.d, e.y, 1, 12950271, a.pursuit), true;
				}
				let s = 6 + (this.seed + this.round * 5 + e.officer * 3) % 9, i = applyGate(s, 0, this.x, true);
				for (let n = i; n; n = n.next) n.pursuit = "残影 · " + getBoss(s).skill;
				let r = this.late.tier >= 7 && this.enemies.find((n) => n !== e && n.officer >= 4 && n.hp > 0);
				if (r) {
					let n = 6 + (this.seed + this.round * 5 + r.officer * 3) % 9, a = applyGate(n, 0, i.safe ?? this.x, true);
					i.next = a;
					a.next = undefined;
					i.step = 1;
					a.step = 2;
					i.total = a.total = 2;
					a.pursuit = "残影 · " + getBoss(n).skill;
					r.nextPulse = 8;
				}
				return this.warning = i, this.hazards.length = 0, this.bossWait = chainTime(i) + .75, e.nextPulse = 8, this.fx("alarm", this.x, 0, 1.6, 1, 16746586, i.pursuit), true;
			}
			return false;
		}
		bossStep() {
			let e = getBoss(this.round), s = e?.motif ?? -1;
			if (this.t < this.route.bossAt || this.rail.on && !this.rail.ready) {
				if (this.incident) return;
				let h = this.route.fronts?.[this.front];
				if (h && this.t >= h.time && (this.front++, !this.warning && this.t - h.time < .3 && !this.rail.guard && !this.enemies.some((f) => f.trait === 24))) {
					Hn(this, h);
					return;
				}
				if (e && this.t >= this.omenAt && this.t < this.route.bossAt - 9 && !this.warning) {
					let f = this.round >= 9 && this.omens % 3 === 1 ? this.duel.followup(this, 1) : applyGate(this.round, this.omens, this.x, false), c = this.route.incidents[this.incidentIndex];
					if (c && this.omens && c.time < this.t + chainTime(f) + .18) {
						this.omenAt = c.end + (c.left || 0) * 2.25 + .31;
						return;
					}
					if (this.omens++, this.t + chainTime(f) >= this.route.bossAt - .9) {
						this.omenAt = 1 / 0;
						return;
					}
					this.warning = f;
					let u = this.route.pace.mode === "reward", d = this.round < 9 ? 25.8 : this.round < 15 ? 22.6 : this.round < 21 ? 19.8 : 17.9;
					this.omenAt = this.t + maxFn2(d + (u ? 6 : 0), chainTime(f) + 7);
					this.hazards.length = 0;
					this.fx("alarm", this.x, 0, 2, 1, 16738359, f.pursuit || e.skill);
					return;
				}
				for (; this.route.raids[this.raid] < this.t - .36;) this.raid++;
				if (!this.warning && this.t >= this.route.raids[this.raid] && (s < 0 || this.omenAt - this.t > 1.9) && (this.route.incidents[this.incidentIndex]?.time ?? 1 / 0) > this.t + 1.64) {
					this.raid++;
					let f = this.t >= this.route.pressureAt, c = clamp(this.x, -5.1, 5.1), u = [c], d = f ? maxFn2(1.12, 1.29 - .028 * this.round) + this.route.pace.warning : 1.62 - .045 * this.round + this.route.pace.warning;
					f && this.raid % 2 === 0 && u.push(c > 0 ? -3.72 : 3.72);
					this.round >= 6 && this.route.pace.mode !== "reward" && this.raid % 3 === 0 && u.splice(0, u.length, -4, 0, 4);
					let p = this.route.pace.mode, m = p === "summit" ? 6 : p === "surge" ? 5 : 4, A = f && (p !== "reward" || this.round >= 7 && this.raid % 2 === 1), v = u.length > 2 ? 1.13 : A ? 1.58 + minFn3(.2, this.round * .014) : 1.34;
					this.warning = {
						spots: u,
						time: d,
						ttl: d,
						radius: v,
						power: m,
						heavy: A,
						safe: bestLaneSpot(u, v, this.x)
					};
					this.fx("alarm", this.x, 0, 2, 1, 16738359, A ? "破甲重击" : "空袭预警");
				}
				return;
			}
			let i = this.info.boss, r = this.info.tier;
			if (!this.boss) {
				let h = this.route.pace.boss * (this.round === 5 ? 49 : this.round >= 9 ? 1.26 * dl(this.round) : 1), f = _s(this) ? Math.floor([
					26600,
					41700,
					58600
				][this.round - 6] * this.rail.strength * 2.44) : Math.ceil(6850 * Pi(this.round) * (1 + minFn3(1.6, .085 * (this.round - 1))) * h * (this.round >= 8 ? 1.13 : 1));
				if (this.physical) {
					this.hazards = [];
					this.enemies = [];
					this.warning = undefined;
					this.fractures = 0;
					for (let c of this.defense.sides) c.counter = 0, c.until = 0;
				} else this.revision >= 792 && this.round >= 10 && (this.enemies = this.enemies.filter((c) => c.kind !== "block" ? true : (this.fx("shock", c.x, c.d, .31, 1.16, 10086399), false)));
				this.boss = this.bot({
					kind: "boss",
					x: 0,
					t: 0,
					d: 35,
					hp: f,
					speed: 0,
					pattern: 0,
					phase: 0,
					aggressive: false
				});
				this.route.invader >= 0 && (this.boss.trait = this.route.invader + 11);
				this.bossGuard = .54;
				this.bossWait = this.rail.on && this.round === 8 ? 6.5 : e ? .88 : 1.43 + this.route.pace.delay;
				this.bossPhase = 0;
				this.half = false;
				this.nodes = _s(this) && this.round === 8 || s === 2 || s === 3 ? 3 : 2;
				this.breach = 0;
				for (let c of this.nodes === 3 ? [
					-1,
					0,
					1
				] : [-1, 1]) this.enemies.push(this.bot({
					kind: "node",
					x: c * 2.77,
					d: 36,
					hp: Math.round(f * (this.nodes === 3 ? .141 : .194) * (this.late.bonus ? .7 : 1)),
					t: 0,
					speed: 0,
					pattern: 0,
					phase: c,
					aggressive: false
				}));
				this.fx("boss", 0, 17, 3, 1, 16745511, this.commander + (this.late.bonus ? " · 削盾" : ""));
			}
			let n = this.boss;
			n.age += simStepAlias;
			n.hit = maxFn2(0, n.hit - simStepAlias);
			n.pd = n.d;
			n.px = n.x;
			n.cold = maxFn2(0, n.cold - simStepAlias);
			this.bossGuard = maxFn2(0, this.bossGuard - simStepAlias);
			this.bossWait -= simStepAlias;
			this.breach = maxFn2(0, this.breach - simStepAlias);
			this.charge(simStepAlias * 3.7);
			let a = n.age * (.844 + i * .075);
			if (n.d = 15.5 + 19.5 * (1 - clamp(n.age / .94, 0, 1)) ** 3 + .88 * sinFn4(a * 1.5), n.y = i === 2 ? 3 + .44 * sinFn4(a * 2) : i === 4 ? 2.6 + .32 * cosFn2(a * 3) : 2.1, n.x = i === 3 ? 3.2 * Math.tanh(2 * sinFn4(a)) : i === 1 ? 2.9 * sinFn4(a * .68) : 3.1 * sinFn4(a), this.round >= 9 && this.duel.move(n, !!this.nodes, this.half), this.physical) {
				let h = this.retreat;
				if (h) {
					let f = clamp((this.t - h.at) / .64, 0, 1), c = f * f * (3 - 2 * f);
					n.x = h.x + (n.x - h.x) * c;
					n.d = h.d + (n.d - h.d) * c;
					n.y = h.y + (n.y - h.y) * c;
					f === 1 && (this.retreat = undefined);
				}
				this.warning?.weapon && spawnProjectile(n, this.warning.weapon);
			}
			if (this.nodes) {
				this.round < 9 && (n.x *= .435);
				for (let h of this.enemies) h.kind === "node" && (h.x = n.x + h.phase * (2.73 + .23 * sinFn4(n.age * 2.28)), h.d = n.d - 2.41 + .16 * sinFn4(n.age * 1.76 + h.phase), h.y = n.y * .73 + .34 + .21 * sinFn4(n.age * 4.3 + h.phase), s === 2 && (h.x = 3.49 * sinFn4(a + h.phase * 1.42), h.d = n.d - 4.8 + h.phase * 2.13), s === 3 && (h.x = n.x + h.phase * 3.42, h.d = n.d - 2.22, h.y = 1.24), s === 4 && (h.x = h.phase * (3.19 + 1.07 * cosFn2(a)), h.y = 2.15), h.dx = (h.x - h.px) / simStepAlias);
			}
			if (n.dx = (n.x - n.px) / simStepAlias, this.round >= 9 && (this.duel.step(this, n), !this.live || this.duel.active)) return;
			if (this.late.tier) {
				if (this.late.aim(this, n), !this.live) return;
				let h = hullBonus(this);
				if (this.half && this.late.tier >= 3 && !this.warning && this.bossGuard <= 0 && this.bossPhase && (!h || this.bossPhase % bossSkillIndex(h) === 0) && this.echoAttack()) return;
			}
			if (this.physical) {
				if (this.warning || this.bossWait > 0 || this.bossGuard > 0 || this.retreat) return;
				let h = this.warning = hitEnemy(this, n, this.bossPhase++);
				this.bossWait = h.time;
				this.late.weak = undefined;
				this.fx("alarm", n.x, n.d, n.y, 1, 16757622, h.pursuit);
				return;
			}
			if (this.revision === 792 && this.round >= 10 && this.arts.cast(this) || this.bossWait > 0 || this.bossGuard > 0 || this.warning || this.rail.flight > 0) return;
			let o = this.bossPhase++, l = this.route.invader;
			if (l >= 0 && o % 4 === 0) {
				let h = (o + this.round) % 2 ? 1 : -1;
				this.enemies.push(this.bot({
					kind: "guard",
					trait: 11 + l,
					x: h * 3.8,
					d: n.d + 1,
					hp: Math.ceil(n.max * .009),
					pattern: 0,
					speed: 6.22,
					t: 0,
					phase: h,
					aggressive: l === 7
				}));
			}
			if (e && o % 2 === 0) {
				let h = this.round >= 15 && o % 6 === 0, f = this.warning = applyGate(this.round, o / 2, this.x, true, h);
				if (this.bossWait = chainTime(f) + .77, (h || this.round >= 9) && (this.hazards = []), s === 5 && !h) for (let c of [
					-3.6,
					-1.8,
					1.8,
					3.6
				]) this.enemies.push(this.bot({
					kind: "drone",
					x: c,
					d: n.d + 3,
					hp: Math.round(n.max * .005),
					t: 0,
					speed: 6.6,
					pattern: 3,
					phase: c,
					aggressive: false
				}));
				this.fx("alarm", this.x, 0, 2, 1, 16734496, h ? e.finisher : e.skill);
				return;
			}
			if (this.round >= 9 && o % 2 === 1) {
				let h = this.warning = this.duel.followup(this, o);
				if (this.hazards.length = 0, this.bossWait = chainTime(h) + (this.half ? .51 : .84), this.half || this.round >= 12) for (let f of [-1, 1]) {
					let c = f * (this.duel.profile.motion % 2 ? 4.53 : 3.79);
					this.enemies.push(this.bot({
						kind: f > 0 ? "drone" : "skitter",
						x: c,
						d: n.d + 4,
						hp: Math.ceil(n.max * .004),
						t: 0,
						speed: 5.12,
						pattern: 3,
						phase: f,
						aggressive: false
					}));
				}
				this.fx("alarm", this.x, 0, 2, 1, 16740420, h.pursuit);
				return;
			}
			if (o % 2 === 1) {
				if (this.fireThreat(n, this.round === 1 ? this.half ? 3 : 1 : i === 2 || this.half ? 5 : 3), i === 2 || i === 4 || r > 1 || this.half) for (let h of [-1, 1]) this.enemies.push(this.bot({
					kind: i === 2 ? "drone" : "skitter",
					x: h * 3.72,
					d: n.d,
					hp: Math.round(14 * Pi(this.round)),
					speed: 7.31,
					pattern: 1,
					t: 0,
					phase: h,
					aggressive: false
				}));
			} else {
				let h = clamp(this.x, -4.63, 4.63), f = this.route.invader, c = f >= 0 && o % 4 === 2 ? f % 3 === 0 ? [-4.2, .73] : f % 3 === 1 ? [4.1, -.96] : [
					-4,
					0,
					4
				] : i === 1 && o % 4 === 2 ? [-3.76, 3.76] : i === 3 && o % 4 === 2 ? [
					-4,
					0,
					4
				] : this.half ? [h, h >= 0 ? -3.17 : 3.17] : [h], u = maxFn2(1.04, 1.36 - r * .067 - (this.half ? .16 : 0) + this.route.pace.warning), d = this.round >= 2;
				this.warning = {
					spots: c,
					time: u,
					ttl: u,
					radius: c.length > 2 ? 1.2 : 1.64 + i * .068,
					safe: bestLaneSpot(c, c.length > 2 ? 1.2 : 1.64 + i * .068, this.x),
					power: 5 + r + Number(this.half),
					heavy: d
				};
				this.fx("alarm", h, 0, 3, 1, 16728642, d ? "破甲重击" : "离开红区");
			}
			this.bossWait = (this.half ? 1.84 : 2.18) - r * .067 + this.route.pace.delay - (this.round >= 3 ? minFn3(.25, .08 + .011 * this.round) : 0);
		}
		support() {
			return this.energy < 100 || this.surgeCD > 0 || !this.live ? false : (this.rail.mode === 5 && (this.rail.cool = 0), this.fractures = 0, this.casts++, this.energy = 0, this.surgeCD = this.supportCooldown, this.burstTimer = 1.13, this.overdrive = maxFn2(this.overdrive, 3.32 + this.skill("boost")), this.invincible = Math.max(this.invincible, 1.32), this.skill("resupply") && this.addArmor(this.skill("resupply")), this.levels.support >= 5 && this.warning?.heavy && this.warning.spots.some((e) => absFn4(e - this.x) < this.warning.radius) && (this.addArmor(1), this.fx("guard", this.x, 0, 1, 1, colorAccent, "拦截重击 · 补盾")), this.intercept(1 / 0, undefined, true), this.hiddenGear & 2 && this.addArmor(1), this.late.arm(5, this.t), this.powers.support(this), this.fx("support", this.x, 0, 1, 1, 5565183, "火力支援", "engage"), true);
		}
		surgeStep() {
			if (this.burstTimer <= 0) return;
			let e = (1.13 - this.burstTimer) * 32;
			this.burstTimer -= simStepAlias;
			let s = (1.13 - this.burstTimer) * 32;
			for (let i of this.enemies) if (!(i.d < 0 || i.hp <= 0 || i.pd < e || i.d > s)) {
				if (i.kind === "block") {
					i.hp = 0;
					this.fx("shock", i.x, i.d, .18, 2, colorAccent);
					continue;
				}
				this.hit(i, this.mastery.strength.support * this.power * (46 + 19 * this.levels.support) + (i.kind === "node" ? i.max * .23 : 0), false);
				this.stats.shock++;
			}
			this.boss && this.boss.pd >= e && this.boss.d <= s && (this.hit(this.boss, (110 + 35 * this.levels.support) * this.mastery.strength.support * this.power + this.boss.max * .059), this.stats.shock++);
		}
		advance() {
			this.fusion.reset();
			this.coreCount = this.coreWait = this.coreDrop = this.coreReady = 0;
			let e = this.defense.count;
			this.purist.afterChest(this);
			this.revision >= 794 && this.round >= 34 && this.hullWins[motionIndex(this.round, this.duel.profile.motion)]++;
			this.round++;
			this.rail.on && (this.heal(45), this.steer.stop(), this.steer.x = this.steer.prev = this.steer.target = 0);
			this.fractures = 0;
			this.revived = false;
			this.formationPulse = 0;
			this.defense = new Si(this.round);
			this.defense.count = e;
			this.level = us(this.round);
			this.info = stageInfo(this.level);
			this.t = 0;
			this.passed = 0;
			this.kills = 0;
			this.next = 0;
			this.half = false;
			this.boss = undefined;
			this.warning = undefined;
			this.gate = undefined;
			this.firedGap = this.firedSlots = 0;
			this.enemies = [];
			this.shots = [];
			this.hazards = [];
			this.history = [];
			this.events = [];
			this.chest = undefined;
			this.nodes = 0;
			this.bossGuard = 0;
			this.breach = 0;
			this.bossPhase = 0;
			this.overdrive = 0;
			this.burstTimer = 0;
			this.raid = 0;
			this.trialHits = 0;
			this.incidentIndex = 0;
			this.incident = undefined;
			this.omens = 0;
			this.crownTime = 0;
			this.omenAt = 5.1;
			this.reflexTime = 0;
			this.rescued = false;
			this.pulseTime = 0;
			this.sideTime = this.petTime = this.swarmTime = this.petKick = this.sideKick = 0;
			this.petAim = undefined;
			this.revision >= 795 && (this.assistAt = {}, this.petReady = this.guestTime = 0, this.revision >= 796 && (this.sideReady = this.wingTime = 0));
			this.mechTime = .68;
			this.airTime = maxFn2(.58, 2.93 - this.skill("wing") * .41);
			this.invincible = 1.1;
			this.mechFlash = 0;
			(this.levels.troop >= 3 || this.skill("reserve")) && this.recruit((this.levels.troop >= 3 ? 6 : 0) + this.skill("reserve") * 5);
			this.squads.forEach((i, r) => {
				i.cool = .015 * (r % 7);
			});
			this.route = this.nextPlan();
			let s = this.route.pace.mode === "reward";
			s && (this.surgeCD = 0);
			this.energy = s ? 100 : maxFn2(this.energy, 30);
			this.heal(12 + 18 * this.skill("mend") + (s ? Math.ceil(this.maxHP * .16) : 0));
			this.addArmor(this.skill("aegis"));
			s && (this.overdrive = 6);
			this.rerolls = 0;
			this.rng = seededRng(this.seed ^ Math.imul(this.round, 146699));
			this.late.reset(this);
			this.powers.reset(this);
			this.spawn();
		}
		deal(e = []) {
			let s = this.rules === 770 && this.rail.on ? df(this) : Oc(this.seed, this.round, this.marks, this.rerolls, e, this.deck, this.trail, this.hp < this.maxHP * .48, this.skills, this);
			return this.rules === 790 ? this.purist.cards(this, s) : s;
		}
		replaceOffer() {
			return this.choosing ? this.rules === 770 && this.rail.on ? (this.rerolls++, this.cards = this.deal(), true) : (this.rerolls++, this.cards = this.deal(this.cards), true) : false;
		}
		chooseCard(e, s = false) {
			if (!this.choosing || !this.cards.includes(e) || e === "flankLine" && (this.soldiers < 2 || this.skills.flankLine)) return false;
			s === 795 ? this.mobilize() : s && (this.revision === 794 || this.revision === 796) && (this.revision === 794 && this.petTeam.reverse(), this.revision = s === 797 ? 797 : 796);
			let i = Vn(this)[this.cards.indexOf(e)];
			i !== undefined && this.late.levels[i]++;
			this.prior = this.earned;
			this.cards = [];
			let r = talentByKey[e], n = r.path, a = this.armyRank, o = this.rankXP, l = this.soldiers, h = pa(this, r);
			if (r.basic && r.stat && r.amount && (this.cardTotals[e] = (this.cardTotals[e] ?? this.skill(e) * r.amount) + h.amount), h.haste && (this.speedBonus[e] = (this.speedBonus[e] ?? this.skill(e) * 25) + h.haste), this.rules === 790 && this.purist.select(this, n), this.lastPick = n, this.skills[e] = this.skill(e) + 1, r.item && this.attachKit(moduleById[r.item]), this.invest(n, 4, r.branch), r.basic) {
				let d = r.stat, p = h.amount;
				if (d === "men") this.recruit(p);
				else if (d === "hp") this.heal(p);
				else if (d === "armor") this.addArmor(p);
				else if (d) {
					let m = this[d];
					this[d] = minFn3(statCapFor(this, d), m + p);
					d === "maxHP" && this.heal(this[d] - m);
					d === "squadRank" && this.recruit(2);
				}
				r.item === "plate" && this.addArmor(2);
				(r.item === "aegis" || e === "bulkLife") && this.addArmor(1);
				e === "chargeAir" && (this.energy = 100, this.surgeCD = 0);
			} else if (!r.branch) {
				if (n === "troop" && this.recruit(e === "rally" ? 12 : e === "banner" ? 7 : 5), n === "gun" && !r.tiers && (this.force += Aa(this)), n === "life") {
					let d = e === "heart" ? 65 : Dr(this);
					this.maxHP += d;
					this.heal(d + 14 + (e === "patch" ? 45 : 0));
					e === "patch" && this.addArmor(1);
				}
				e === "aegis" && this.addArmor(2);
				(e === "resupply" || n === "mech") && this.addArmor(1);
				n === "support" && e !== "refuel" && (this.charge(25), this.supply++);
				e === "refuel" && (this.surgeCD = maxFn2(0, this.surgeCD - 2));
				n === "pet" && this.companion++;
				n === "mech" && this.shell++;
				n === "side" && this.mount++;
			}
			this.recalc();
			this.advance();
			let f = r.stat || (r.item ? moduleById[r.item].slot : e), c = n === "troop" ? this.armyRank - a : 0, u = e === "refuel" ? "手动支援冷却 " + this.supportCooldown + " 秒" : h.name + (h.haste ? " +" + h.haste + "%" : "") + (r.basic || r.branch ? "" : " Lv." + this.skill(e));
			return n === "troop" && (c ? u += " · 全军 +" + c + " 阶" : l === statCaps.men && this.rankXP > o && (u += " · 训练 " + this.rankXP + "/12")), i !== undefined && (u += " · " + Ys(i, this.late.levels[i])), this.signal(n, f, r.name, 4, u, true, c, r.item), true;
		}
		snapshot() {
			let e = this.rail;
			return {
				cardTotals: { ...this.cardTotals },
				speedBonus: { ...this.speedBonus },
				sectorCredits: this.sector.credits,
				express: e.save(),
				seed: this.seed,
				saveId: this.saveId,
				scoreTicket: this.scoreTicket,
				hullWins: this.revision >= 794 ? this.hullWins.slice() : undefined,
				version: this.revision === 795 ? 21 : this.revision >= 797 ? 20 : this.revision >= 796 ? 19 : this.revision >= 794 ? 18 : this.revision >= 793 ? 17 : this.revision >= 792 ? 16 : this.revision >= 791 ? 15 : this.rules === 790 ? 14 : 13,
				pureState: this.rules === 790 ? this.purist.record() : undefined,
				chipLevels: this.late.levels.slice(),
				tasksWon: this.late.completed,
				hiddenGear: this.hiddenGear,
				trialHits: this.trialHits,
				perfectDodges: this.perfectDodges,
				dodgeChain: this.dodgeChain,
				surgeCD: this.surgeCD,
				lastPick: this.lastPick,
				kit: { ...this.kit },
				petTurn: this.petTurn,
				sideTurn: this.sideTurn,
				distance: this.distance,
				lane: this.x,
				modules: this.modules.map((s) => ({ ...s })),
				loneMarks: this.loneMarks,
				coreCount: this.coreCount,
				debt: this.debt,
				excessHeal: this.excessHeal,
				shieldsSpent: this.shieldsSpent,
				roadBounties: this.defense.rewards,
				pendingKills: this.defense.count,
				forms: { ...this.forms },
				marks: { ...this.marks },
				trail: this.trail.slice(),
				deck: this.deck.slice(),
				setup: this.setup,
				round: this.round,
				levels: { ...this.levels },
				skills: { ...this.skills },
				load: { ...this.load },
				gearLevel: { ...this.gearLevel },
				known: [...this.known],
				soldiers: this.soldiers,
				hp: this.hp,
				maxHP: this.maxHP,
				reach: this.reach,
				effect: this.effect,
				squadPower: this.squadPower,
				squadRounds: this.squadRounds,
				supply: this.supply,
				companion: this.companion,
				mount: this.mount,
				shell: this.shell,
				armor: this.armor,
				energy: this.energy,
				force: this.force,
				rate: this.rate,
				rounds: this.rounds,
				rankXP: this.rankXP,
				armyRank: this.armyRank,
				elapsed: this.elapsed,
				score: this.score,
				combo: this.combo,
				chainTime: this.chainTime,
				bestCombo: this.bestCombo,
				perfect: this.perfect,
				repairs: this.repairs,
				totalKills: this.totalKills,
				casts: this.casts,
				prior: this.prior,
				credited: this.credited,
				spent: this.spent,
				cards: this.cards.slice(),
				rerolls: this.rerolls,
				kills: this.kills,
				passed: this.passed,
				stats: { ...this.stats },
				supplies: this.supplies,
				volley: this.volley
			};
		}
		static restore(e) {
			let s = new t(e.seed, e.setup, e.version === 21 ? 795 : e.version >= 20 ? 797 : e.version >= 19 ? 796 : e.version >= 18 ? 794 : e.version >= 17 ? 793 : e.version >= 16 ? 792 : e.version >= 15 ? 791 : e.version >= 14 ? 790 : 770), { known: i, soldiers: r, setup: n, lane: a, modules: o, chipLevels: l, tasksWon: h, express: f, pureState: c, hullWins: u, ...d } = e;
			if (s.revision >= 794 && u?.length === 12 && (s.hullWins = u.slice()), s.rules === 790 && s.purist.restore(c, e.round, s.revision === 790), s.sector.credits = e.sectorCredits || 0, f && Object.assign(s.rail, f, { points: f.points.slice() }), delete d.focus, Object.assign(s, d, {
				cardTotals: { ...e.cardTotals },
				speedBonus: { ...e.speedBonus },
				known: new Set(i),
				load: { ...e.load },
				skills: { ...e.skills },
				levels: {
					...emptyBuildLevels(),
					...e.levels
				},
				stats: {
					...s.stats,
					...e.stats
				},
				cards: e.cards.slice(),
				gearLevel: { ...e.gearLevel }
			}), s.forms = { ...e.forms }, s.deck = (e.deck || Array.from(new Set([...Object.keys(s.skills), ...e.cards]))).slice(), s.defense = new Si(s.round), s.defense.count = e.pendingKills ?? 0, s.defense.rewards = e.roadBounties ?? Math.floor(e.kills / (e.round === 1 ? 45 : 180)), s.stats.evolutions ??= 0, s.stats.fusions ??= 0, s.stats.fieldHits ??= 0, s.stats.damage ??= 0, s.stats.linksFound ??= 0, s.marks = {
				...emptyBuildLevels(),
				...e.marks
			}, s.trail = (e.trail || []).slice(), !e.version) {
				s.maxHP = 100 + n.base.life * 12;
				s.hp = Math.ceil(s.maxHP * e.hp / (5 + n.base.life));
				for (let p of Object.keys(s.levels)) s.marks[p] = s.levels[p] * (s.levels[p] + 1) / 2;
			}
			Array.isArray(l) && (s.late.levels = s.late.levels.map((p, m) => Number.isSafeInteger(l[m]) ? clamp(l[m], 0, s.round) : 0));
			s.late.completed = Number.isSafeInteger(h) ? maxFn2(0, h) : 0;
			s.mastery.update(s.marks);
			s.late.reset(s);
			s.powers.reset(s);
			s.level = us(s.round);
			s.info = stageInfo(s.level);
			s.modules = (o || []).map((p) => ({ ...p }));
			s.kit = { ...e.kit };
			for (let p of slotKeys) p !== "gun" && s.load[p] && (s.kit[s.load[p]] ||= maxFn2(1, s.gearLevel[p]));
			return s.sideTeam = s.lineup("side").filter((p) => p !== s.load.side).reverse(), s.petTeam = s.lineup("pet").filter((p) => p !== s.load.pet), s.revision < 795 && s.petTeam.reverse(), s.distance = e.distance ?? s.elapsed * 8, s.steer.command(a ?? 0), s.steer.x = s.steer.prev = s.steer.target, s.setMen(r + 1, true), s.squads.forEach((p, m) => p.cool = .015 * (m % 7)), s.rng = seededRng(s.seed ^ Math.imul(s.round, 146699)), s.invincible = 1.1, s.sideTime = s.petTime = s.swarmTime = 0, s.mechTime = .68, s.airTime = maxFn2(.58, 2.93 - s.skill("wing") * .41), s.route = s.nextPlan(), !s.choosing && s.route.pace.mode === "reward" && (s.overdrive = 6), s.recalc(), s.gate = undefined, s.enemies = [], s.events = [], s.next = 0, s.choosing || s.spawn(), s;
		}
		step() {
			if (!(this.end || this.choosing)) {
				if (this.warning?.wind && _c(this), this.steer.step(simStepAlias), this.elapsed += simStepAlias, this.rail.approach(this)) {
					for (let e = 0; e < this.men; e++) moveEnemy(this.squads[e], e, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1);
					return;
				}
				if (this.distance += simStepAlias * this.route.scroll, this.reflexTime = maxFn2(0, this.reflexTime - simStepAlias), this.crownTime = maxFn2(0, this.crownTime - simStepAlias), this.chest) {
					let e = this.chest;
					this.enemies.length = 0;
					this.powers.fields.length = 0;
					this.guestTime = maxFn2(0, this.guestTime - simStepAlias);
					this.wingTime = maxFn2(0, this.wingTime - simStepAlias);
					this.petAim = undefined;
					this.petKick *= Math.exp(-simStepAlias * 7);
					this.sideKick *= Math.exp(-simStepAlias * 11);
					this.mechFlash = maxFn2(0, this.mechFlash - simStepAlias);
					this.surgeCD = maxFn2(0, this.surgeCD - simStepAlias);
					this.pulseTime = maxFn2(0, this.pulseTime - simStepAlias);
					this.formationPulse = maxFn2(0, this.formationPulse - simStepAlias);
					this.shots.length && this.fly();
					for (let r = 0; r < this.men; r++) moveEnemy(this.squads[r], r, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1);
					e.age += simStepAlias;
					e.d = maxFn2(0, e.d - simStepAlias * this.route.scroll);
					let s = clamp(e.age / .76, 0, 1), i = clamp(1 - e.d / 7, 0, 1);
					e.y = .13 + 2.1 * (1 - s) + sinFn4(s * Math.PI) * 1.75 + .12 * sinFn4(6 * e.age) + i * .7;
					e.x += clamp(this.x - e.x, -40 * simStepAlias * i, 40 * simStepAlias * i);
					e.d < 1.24 && absFn4(e.x - this.x) < .86 && (this.chest = undefined, this.cards = this.deal());
					return;
				}
				this.pulseTime > 0 && (!this.warning || this.pulseTime < 1 || this.elapsed >= this.pulseDeadline) && (this.pulseTime = maxFn2(0, this.pulseTime - simStepAlias));
				this.formationPulse = maxFn2(0, this.formationPulse - simStepAlias);
				this.t += simStepAlias;
				this.invincible = maxFn2(0, this.invincible - simStepAlias);
				this.overdrive = maxFn2(0, this.overdrive - simStepAlias);
				this.surgeCD > 0 && (this.surgeCD = this.surgeCD <= simStepAlias + 1e-8 ? 0 : this.surgeCD - simStepAlias, !this.surgeCD && this.energy === 100 && this.fx("charge", this.x, 0, 2, 1, colorBright, "支援就绪"));
				this.chainTime = maxFn2(0, this.chainTime - simStepAlias);
				this.chainTime || (this.combo = 0);
				this.spawn();
				this.gateStep();
				this.round >= 11 && this.collectStep();
				this.bots();
				this.bossStep();
				this.hazardsStep(this.steer.prev);
				this.live && ((this.rail.on || this.rail.mode >= 0) && (this.rail.tick(this), this.rail.dive(this), !this.live) || (this.surgeStep(), this.live && (this.score >= jt[0] && this.late.step(this), this.powers.tick(this), this.live && (this.rules === 790 && this.purist.active && (this.purist.tick(this, simStepAlias), !this.live) || (this.squadStep(), this.live && (this.drones(), this.live && this.fly(), this.live && this.cross(this.steer.prev)))))));
			}
		}
	};
	var xl = 12, runTicks = (t) => Math.round(t.elapsed * 120);
	function runSummary(t) {
		let e = [
			runTicks(t),
			t.score,
			t.totalKills,
			t.cleared,
			Math.floor(t.distance),
			t.hp,
			t.force,
			t.soldiers,
			t.armyRank,
			t.rounds,
			t.casts,
			t.passed,
			t.cards.join(",")
		].join("/"), s = t.purist;
		return t.revision >= 791 ? e + "/" + t.revision + "/" + [
			s.path,
			s.picks,
			s.casts,
			+!!s.active
		].join(",") + (t.revision >= 794 && t.round >= 34 ? "/" + t.hullWins.join(",") : "") : t.rules === 790 ? e + "/790/" + [
			s.path,
			s.picks,
			s.casts
		].join(",") : e;
	}
	var Mf = "gatefront.endless.3";
	function Ef() {
		return {
			...Dn(),
			saves: [],
			credits: 0,
			earned: 0,
			runs: 0,
			seconds: 0,
			scoreRush: 0,
			deepest: 0,
			known: ["rifle"],
			music: true,
			musicGain: .3,
			unmute: 3,
			sfx: true,
			gunGain: .75,
			hitGain: .85,
			view: .75,
			sensitivity: 1,
			tracking: 1,
			fx: 1,
			quality: 1,
			autoQuality: true,
			assist: true
		};
	}
	var safeCount = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 0 ? t : 0;
	function Cf(t) {
		return !!t && vr.every((e) => Number.isInteger(t[e.key]) && t[e.key] >= 0 && t[e.key] <= e.prices.length);
	}
	function uA(t) {
		return !!t && !!t.setup && Cf(t.setup.base) && !!t.levels && buildSlots.every((e) => e === "life" && !t.version || t.levels[e] === safeCount(t.levels[e])) && !!t.load && !!t.gearLevel && t.load.gun && slotKeys.every((e) => (!t.load[e] || moduleById[t.load[e]]?.slot === e) && t.gearLevel[e] === safeCount(t.gearLevel[e])) && (t.pendingKills === undefined || t.pendingKills === safeCount(t.pendingKills) && t.pendingKills < 120) && (t.distance === undefined || Number.isFinite(t.distance) && t.distance >= 0 && Number.isFinite(t.lane)) && (t.surgeCD === undefined || Number.isFinite(t.surgeCD) && t.surgeCD >= 0 && t.surgeCD <= 16) && (!t.lastPick || buildSlots.includes(t.lastPick)) && (t.kit === undefined || !!t.kit && Object.entries(t.kit).every(([e, s]) => slotKeys.includes(moduleById[e]?.slot) && moduleById[e].slot !== "gun" && s > 0 && s === safeCount(s))) && (t.modules === undefined || Array.isArray(t.modules) && t.modules.length <= 8 && t.modules.every((e) => e && moduleById[e.id]?.slot === "gun" && e.rank > 0 && safeCount(e.rank) === e.rank && safeCount(e.next) === e.next)) && (t.deck === undefined || Array.isArray(t.deck) && t.deck.length <= Object.keys(talentByKey).length && t.deck.every((e) => !!talentByKey[e])) && (t.forms === undefined || !!t.forms && buildSlots.every((e) => t.forms[e] === undefined || t.forms[e] === 1 || t.forms[e] === 2)) && !!t.skills && !!t.stats && Array.isArray(t.known) && Number.isInteger(t.round) && t.round >= 1 && t.soldiers <= 24 && [
			t.soldiers,
			t.credited,
			t.prior,
			t.rerolls,
			t.seed,
			t.hp,
			t.force,
			t.armor,
			t.rate,
			t.rounds,
			t.kills,
			t.passed,
			t.score
		].every((e) => e === safeCount(e)) && t.hp > 0 && t.rounds > 0 && t.rounds <= (t.version >= 14 ? 16 : 6) && Array.isArray(t.cards) && (t.cards.length === 0 || t.cards.length === 3 && t.cards.every((e) => !!talentByKey[e]));
	}
	function Pf(t, e = false) {
		let s = Ef();
		if (!t) return s;
		try {
			let i = JSON.parse(t);
			for (let r of [
				"quality",
				"musicGain",
				"gunGain",
				"hitGain",
				"view",
				"sensitivity",
				"tracking",
				"fx"
			]) Number.isFinite(i[r]) && (s[r] = i[r]);
			for (let r of [
				"sfx",
				"assist",
				"music"
			]) typeof i[r] == "boolean" && (s[r] = i[r]);
			if (s.musicGain = clamp(s.musicGain, 0, 1), [
				1,
				2,
				3
			].includes(i.unmute) && (s.unmute = i.unmute), s.gunGain = clamp(s.gunGain, 0, 1), s.hitGain = clamp(s.hitGain, 0, 1), s.view = clamp(s.view, 0, 1), s.quality = Math.round(clamp(s.quality, 0, 2)), s.tracking = clamp(s.tracking, 0, 1.4), s.autoQuality = typeof i.autoQuality == "boolean" ? i.autoQuality : s.quality === 1, s.sensitivity = clamp(s.sensitivity, .5, 1.8), s.fx = clamp(s.fx, 0, 1.3), s.scoreRush = safeCount(i.scoreRush), s.deepest = safeCount(i.deepest), Array.isArray(i.known) && (s.known = i.known.filter((r) => !!moduleById[r])), !e) {
				for (let n of [
					"credits",
					"earned",
					"runs",
					"seconds"
				]) s[n] = safeCount(i[n]);
				Cf(i.base) && (s.base = { ...i.base });
				let r = Array.isArray(i.saves) ? i.saves : i.run ? [i.run] : [];
				for (let n of r) uA(n) && (n.saveId || (n.saveId = "old-" + n.seed), s.saves.push(n));
			}
		} catch {
			return s;
		}
		return s;
	}
	function Qf() {
		try {
			let t = __dyStore.getItem(Mf);
			return t ? Pf(t) : Pf(__dyStore.getItem("gatefront.profile.1"), true);
		} catch {
			return Ef();
		}
	}
	function saveProfile(t) {
		try {
			return __dyStore.setItem(Mf, JSON.stringify(t)), true;
		} catch {
			return false;
		}
	}
	function Df(t, e) {
		let s = vr.find((r) => r.key === e);
		if (!s) return false;
		let i = s.prices[t.base[s.key]];
		return !i || t.credits < i ? false : (t.credits -= i, t.base[s.key]++, true);
	}
	function Tf(t, e) {
		let s = Tn(e.rerolls, e.coreCount);
		return !e.choosing || t.credits < s || !e.replaceOffer() ? false : (t.credits -= s, e.spent += s, ma(t, e), true);
	}
	function Sf(t, e) {
		let s = Math.max(0, e.earned - e.credited);
		t.credits += s;
		t.earned += s;
		e.credited += s;
		t.scoreRush = Math.max(t.scoreRush, e.score);
		t.deepest = Math.max(t.deepest, e.cleared);
		for (let i of e.known) t.known.includes(i) || t.known.push(i);
		return s;
	}
	function ma(t, e) {
		!e.choosing && (e.t !== 0 || e.round === 1) || (Sf(t, e), e.saveId || (e.saveId = Date.now().toString(36) + "-" + e.seed), t.saves = [e.snapshot(), ...t.saves.filter((s) => s.saveId !== e.saveId)]);
	}
	function Rf(t, e) {
		if (e.settled) return false;
		e.settled = true;
		let s = e.score > t.scoreRush || e.cleared > t.deepest;
		return Sf(t, e), t.seconds += Math.round(e.elapsed), t.runs++, e.saveId && (t.saves = t.saves.filter((i) => i.saveId !== e.saveId)), s;
	}
	function* dA(t) {
		let e = t.paused;
		if (!e) return bt.restore(t);
		if (e.version !== 1 || !Array.isArray(e.inputs) || e.inputs.length % 3) throw Error("invalid pause");
		let s = t.version === 21 && e.inputs.some((l, h) => h % 3 === 1 && l === 5), i = s ? 18 : t.version;
		if (e.origin && t.version >= 19 && e.origin.version !== i) throw Error("pause mismatch");
		let r = e.origin ? bt.restore(e.origin) : new bt(t.seed, t.setup, i === 21 ? 795 : i >= 20 ? 797 : i >= 19 ? 796 : i >= 18 ? 794 : i >= 17 ? 793 : i >= 16 ? 792 : i >= 15 ? 791 : i >= 14 ? 790 : 770), n = Math.round(t.elapsed * 120), a = runTicks(r);
		if (!Number.isSafeInteger(n) || n < a || n - a > 120 * 3600 || r.seed !== t.seed || r.round !== t.round) throw Error("invalid interval");
		let o = 0;
		for (let l = a; l <= n; l++) {
			if (r.end || r.choosing) throw Error("unexpected boundary");
			for (; o < e.inputs.length && e.inputs[o] === l;) {
				let h = e.inputs[o + 1], f = e.inputs[o + 2];
				if (!Number.isFinite(f)) throw Error("invalid target");
				if (h === 0) r.steer.command(f);
				else if (h === 1) r.steer.steer(f);
				else if (h === 2) r.steer.stop();
				else if (h === 3) {
					if (!r.support()) throw Error("unavailable support");
				} else if (h === 4) r.assist = !!f;
				else if (h === 5 && s && f === 795) {
					if (!r.mobilize()) throw Error("invalid summon transition");
				} else throw Error("invalid control");
				o += 3;
			}
			l < n && r.step();
			r.events.length = 0;
			l < n && (l - a + 1) % 64 === 0 && (yield (l - a + 1) / (n - a));
		}
		if (o !== e.inputs.length || runSummary(r) !== e.state || Math.abs(r.x - t.lane) > 1e-5) throw Error("pause mismatch");
		return r.saveId = t.saveId, r;
	}
	async function zf(t, e) {
		let s = dA(t), i = globalThis.scheduler, r, n = () => {
			if (i?.yield) return i.yield();
			if (typeof MessageChannel > "u") return new Promise((h) => setTimeout(h, 0));
			let l = r ?? (r = new MessageChannel());
			return new Promise((h) => {
				l.port1.onmessage = () => h();
				l.port2.postMessage(0);
			});
		}, a = performance.now(), o = a;
		try {
			for (;;) {
				let l = s.next();
				if (l.done) return l.value;
				let h = performance.now();
				h - a < 8 || (h - o > 80 && (e(Math.floor(100 * l.value)), o = h), await n(), a = performance.now());
			}
		} finally {
			r?.port1.close();
			r?.port2.close();
		}
	}
	var va = class {
		constructor() {
			this.inputs = [];
		}
		take(e) {
			let s = this.parked;
			if (this.parked = undefined, !e?.paused || s?.slot !== e) return;
			let i = s.g;
			if (!(e.paused.state !== runSummary(i) || e.lane !== i.x || i.seed !== e.seed || i.saveId !== e.saveId)) return i.events.length = 0, i.scoreTicket = "", i;
		}
		start(e, s) {
			this.origin = s?.paused ? s.paused.origin : e.round > 1 ? {
				...e.snapshot(),
				scoreTicket: ""
			} : undefined;
			this.inputs = s?.paused?.inputs.slice() || [];
		}
		add(e, s, i) {
			if (e.end || e.choosing) return;
			let r = runTicks(e), n = this.inputs, a = n.length;
			a >= 3 && n[a - 3] === r && n[a - 2] === s && s !== 3 ? n[a - 1] = i : n.push(r, s, i);
		}
		save(e, s, i) {
			let r = e.saves, n = s.saveId || Date.now().toString(36) + "-" + s.seed, a = {
				version: 1,
				origin: this.origin,
				inputs: this.inputs.slice(),
				state: runSummary(s),
				evidence: i
			}, o = {
				...s.snapshot(),
				scoreTicket: "",
				saveId: n,
				paused: a
			};
			return e.saves = [o, ...r.filter((l) => l.saveId !== n)], saveProfile(e) ? (s.saveId = n, this.parked = {
				slot: o,
				g: s
			}, true) : (e.saves = r, false);
		}
	};
	var If = [
		1,
		.88,
		.76,
		.66
	];
	function zi() {
		return typeof navigator < "u" && navigator.maxTouchPoints > 0 && (/iPhone|iPad|iPod|Android/.test(navigator.userAgent) || navigator.platform === "MacIntel" || matchMedia("(pointer:coarse)").matches) || Math.min(innerWidth, innerHeight) <= 550 && devicePixelRatio >= 1.6;
	}
	var AA = [
		66e4,
		21e5,
		37e5
	], pA = [
		1.35,
		2.4,
		3
	], Lf = [
		1,
		.91,
		.8,
		.7
	];
	function wa(t, e, s, i, r, n) {
		let a = Math.max(1, t * e);
		if (r) {
			let h = Math.min(Math.sqrt(AA[i] / a), pA[i]), f = Math.min(h, Math.max(1, s)), c = Math.min(f, h * Lf[3]);
			return Math.max(c, f * n);
		}
		let o = [
			92e4,
			205e4,
			41e5
		][i];
		return Math.min(Math.sqrt(o / a), i === 0 ? 1.15 : i === 1 ? 1.6 : 2.1, Math.max(1, s) * (i === 2 ? 1.16 : 1)) * n;
	}
	function Ff(t, e, s, i, r) {
		return r ? Math.min(i === 0 ? 1.8 : 3, s || 1, Math.sqrt(34e5 / Math.max(1, t * e))) : Math.min(2, s || 1, 2270 / t, 1600 / e);
	}
	var ba = class {
		constructor(e = false) {
			this.mobile = e;
			this.step = 0;
			this.elapsed = 0;
			this.lag = 0;
			this.easy = 0;
			this.frames = 0;
			this.settling = .38;
			this.previousDrop = 0;
		}
		get scale() {
			return (this.mobile ? Lf : If)[this.step];
		}
		reset() {
			this.step = 0;
			this.settling = .38;
			this.easy = 0;
			this.previousDrop = 0;
			this.clear();
		}
		clear() {
			this.elapsed = 0;
			this.lag = 0;
			this.frames = 0;
		}
		sample(e, s) {
			if (e <= 0) return false;
			if (e = Math.min(e, .105), this.settling > 0) return this.settling -= e, false;
			if (this.elapsed += e, this.frames++, (s || e > (this.mobile ? .046 : .0215)) && this.lag++, this.elapsed < .72) return false;
			let i = this.lag / this.frames, r = this.elapsed / this.frames;
			if (this.easy = i < .042 && r < (this.mobile ? .035 : .0177) ? this.easy + 1 : 0, this.clear(), i > .19 && this.step < If.length - 1) this.step++, this.previousDrop = this.mobile ? Math.min(6, this.previousDrop + 1) : Math.min(20, this.previousDrop + 3);
			else if (this.step && this.easy >= (this.mobile ? 4 : 9) + this.previousDrop) this.step--, this.mobile && (this.previousDrop = Math.max(0, this.previousDrop - 1));
			else return false;
			return this.settling = .84, this.easy = 0, true;
		}
	}, ga = class {
		constructor() {
			this.held = 0;
			this.slow = false;
		}
		reset() {
			this.held = 0;
			this.slow = false;
		}
		advance(e) {
			let s = Math.max(0, Math.min(e, .104));
			if (s > 1 / 24 && !this.slow) {
				this.slow = true;
				let r = Math.min(s - 1 / 30, .104 - this.held);
				return this.held += r, s - r;
			}
			this.slow = s > 1 / 29;
			let i = Math.min(this.held, s * .16, .004, Math.max(0, .104 - s));
			return this.held -= i, s + i;
		}
	}, ka = class {
		constructor(e, s, i = () => false) {
			this.update = e;
			this.active = s;
			this.conserve = i;
			this.running = false;
			this.backup = false;
			this.timer = 0;
			this.raf = 0;
			this.lastUpdate = 0;
			this.signal = 0;
			this.good = 0;
			this.native = 0;
			this.timed = 0;
			this.maxGap = 0;
			this.frameTime = 0;
			this.usingTimer = false;
			this.refresh = (e) => {
				if (!this.running || document.hidden || !this.active()) {
					this.stop();
					return;
				}
				let s = performance.now(), i = s - this.signal;
				this.signal = s;
				this.native++;
				this.maxGap = Math.max(i, this.maxGap);
				this.backup && (this.good = i < 37 ? this.good + 1 : 0, this.good >= 2 && (this.backup = false));
				let r = e > 0 && e <= s && s - e < 32 ? e : s;
				!(this.conserve() && !this.backup && r - this.frameTime < 12.3) && (!this.backup || s - this.lastUpdate > 6) && this.advance(s, r);
				this.running && (this.raf = requestAnimationFrame(this.refresh));
			};
			this.watch = () => {
				if (!this.running || document.hidden || !this.active()) {
					this.stop();
					return;
				}
				let e = performance.now(), s = this.conserve() ? 52 : 42;
				if (e - this.signal >= s - 2 && (this.backup = true, this.good = 0), this.backup && e - this.lastUpdate >= 12.9 && (this.timed++, this.advance(e)), !this.running) return;
				let i = this.backup ? 15.3 - (performance.now() - this.lastUpdate) : s - (performance.now() - this.signal);
				this.timer = window.setTimeout(this.watch, Math.max(3, Math.floor(i)));
			};
		}
		start() {
			this.running || document.hidden || !this.active() || (this.frameTime = this.lastUpdate = this.signal = performance.now(), this.backup = false, this.running = true, this.good = 0, this.raf = requestAnimationFrame(this.refresh), this.timer = window.setTimeout(this.watch, 42));
		}
		stop() {
			this.running = false;
			cancelAnimationFrame(this.raf);
			clearTimeout(this.timer);
		}
		advance(e, s = e) {
			this.lastUpdate = e;
			this.frameTime = Math.max(this.frameTime, s);
			this.usingTimer = this.backup;
			this.update(e);
			this.active() || this.stop();
		}
	};
{{RENDERER_HOST}}
	var Uf = `蓝隼步枪|Blue Falcon
裂光霰枪|Scatterlight
蜂巢机炮|Hive
贯星磁轨|Star Rail
雷暴电枪|Storm
陨星重炮|Meteor
棱镜双铳|Prism Twins
群星脉冲|Starpulse
冰河光束|Glacier
突击兵|Striker
猎隼兵|Falcon Scout
救援兵|Medic
机械师|Engineer
重甲卫队|Heavy Guard
熔火弹|Ember
霜裂弹|Frost
电链弹|Arc
分裂弹|Splitter
相位弹|Phase
超载弹|Overload
浮游双炮|Twin Drones
熔岩肩炮|Magma
电磁线圈|Coil
霜环飞盘|Frost Disc
脉冲钻头|Pulse Drill
战术重甲|Heavy Plate
再生护盾|Regen Shield
迅捷甲|Swift Suit
蜂群装甲|Swarm Suit
反应装甲|Shock Plate
机械战犬|Hound
猎鹰武装机|Hawk
泰坦机甲|Titan
霜盾卫士|Frost Warden
焰翼飞龙|Fire Drake
星云机群|Nebula Wing
稳定连射|Steady fire
每枪扇形散射|Fan shots
密集高速连射|Rapid bursts
直线贯穿整列|Pierce a column
击中后弹射|Chain on hit
落点范围爆炸|Area blast
双束交叉扫射|Crossing beams
追踪移动目标|Track targets
穿透并冻结|Pierce and freeze
士兵射速 +25%|Squad rate +25%
集火精英目标|Focus elites
每两门自动补员|Reinforce every 2 gates
副武器冷却缩短|Shorter side cooldown
每次少损失至多 2 人|Save up to 2 troops per hit
点燃并溅射|Burn and splash
减速并易伤|Slow and weaken
触发连锁电击|Chain lightning
概率迸出碎片|Shards on hit
额外穿透敌人|Extra piercing
概率双倍暴击|Chance of double damage
双翼自动射击|Auto-fire on flanks
抛射熔岩球|Launch magma orbs
定时释放连锁|Chain attacks
横向冰刃扫荡|Frost sweep
贯穿高血目标|Pierce strong targets
获得两层护甲|Armor +2
每两门恢复 1 盾|Shield +1 every 2 gates
闪避时产生电击|Shock on dodge
受击召来援军|Call backup on hit
受击释放冲击波|Blast on hit
扑击前排目标|Leap at front line
空中扫射|Aerial attack
重拳震击|Slam shockwave
减速并补充护盾|Slow and shield
持续喷射火焰|Continuous flame
三架空中僚机|3 wingmen
子弹 +1|Shots +1
射速 +30%|Fire rate +30%
射程 +4|Range +4
威力 +45%|Power +45%
增援 8 人|Squad +8
士兵弹量 +1|Squad shots +1
士兵威力 +50%|Squad power +50%
全军升一阶|Rank up
召唤战犬|Call Hound
召唤飞龙|Call Drake
伙伴火力 +2|Ally power +2
伙伴出击加快|Ally haste
加装双炮|Twin drones
加装肩炮|Magma mount
副武火力 +2|Side power +2
副武开火加快|Side haste
穿上重甲|Heavy plate
装上再生盾|Regen shield
机甲威力 +2|Mech power +2
机甲加速|Mech haste
呼叫轰炸机|Call bomber
空袭威力 +2|Air power +2
轰炸机加速|Rapid sorties
支援就绪|Support ready
生命上限 +40|Max HP +40
急救 +70|Heal +70
护甲 +3|Armor +3
补给背包|Supply pack
孤胆超载|Lone ace
追光连击|Light chase
贯穿核心|Pierce core
集结号令|Rally
王牌军团|Ace squad
补员运输|Rescue convoy
震荡引擎|Shock engine
反应壁垒|Barrier
裂地重击|Ground slam
编队召唤|Air escort
同调契约|Pact
共鸣脉冲|Resonance
双翼齐射|Wing volley
高速回路|Fast circuit
聚能矩阵|Matrix
密集空袭|Carpet strike
超频续航|Long drive
空投护盾|Air shield
定星射线|Star ray
扇形脉冲|Fan pulse
交错棱镜|Prism cross
急停回击|Brake burst
余火印记|Cinders
决斗时刻|Duel
侧向追猎|Flank hunt
电弧跳弹|Arc shot
疾速节拍|Hot streak
楔阵突击|Spearhead
后备梯队|Reserves
精准征召|Recruit
全线齐射|Full volley
战地重组|Regroup
行军雷鼓|War drums
斥候标记|Scout mark
协同供能|Shared power
钢铁队列|Steel line
过载铁拳|Rush fist
碎甲反击|Armor riposte
装甲锻炉|Armor forge
磁力陷阱|Magnet trap
冲压引擎|Ram jet
冷却液|Coolant
急速散热|Rapid vent
地震余波|Aftershock
镇场巨像|Colossus
猎犬突袭|Hound rush
雏龙吐息|Drake breath
霜羽之巢|Frost nest
生命回响|Life echo
机械蜂巢|Mech hive
集结哨|Rally whistle
合围捕猎|Pack hunt
破冰利齿|Ice fang
涅槃火羽|Phoenix feather
回旋月刃|Lunar blade
分叉闪电|Forked bolt
交叉锁定|Cross lock
灼热信标|Heat beacon
能量回收|Recovery
螺旋凿击|Spiral
护航拦截|Interception
镜像接力|Mirror relay
极光飞轮|Polar wheel
同步轰炸|Sync strike
能量中继|Power relay
空中医疗|Air medic
巡航扫击|Flyby
脉冲封锁|Frost raid
快速返航|Quick return
援军信号|Reinforcement
雷暴云团|Storm cloud
应急调度|Emergency
巨人之心|Giant heart
急救储备|Med pack
生命汲取|Leech
钢筋铁骨|Iron body
细胞再生|Regenerate
荆棘血脉|Thorns
背水一战|Last stand
极限呼吸|Deep breath
自愈中枢|Recovery core
坚韧意志|Resilience
脉动之力|Pulse
完美修复|Perfect repair
三叉星芒|Trident
冰火双相|Ice and fire
折返弹道|Rebound
不灭军团|Lasting ranks
镜像列兵|Phantom squad
凯旋战旗|Victory flag
镜面壁垒|Mirror wall
火箭重拳|Rocket fist
黑洞装甲|Gravity armor
雏龙孵化|Hatchling
狼群印记|Wolf mark
不死鸟|Phoenix
月刃回旋|Moon arc
卫星拦截|Satellite
螺旋双钻|Twin drill
天基光柱|Sky beam
补给降落伞|Parachute
风暴编队|Storm wing
生命熔炉|Life forge
逆鳞之心|Dragon heart
溢出护盾|Overflow
折光游侠|Prism ranger
陨星猎手|Meteor hunter
疾风先锋|Gale vanguard
寒铁卫队|Frost guard
雷铸巨像|Thunder titan
引力重装|Gravity suit
焰翼龙群|Drake flock
追月狼群|Moon pack
环月卫星|Lunar orbit
猎隼阵列|Falcon array
星标指挥|Star command
风暴航队|Storm fleet
翠心守卫|Jade guard
赤心斗士|Crimson heart
每次开火多射一发。|One extra shot per volley
主枪开火更快。|Fire faster
能更早打到远处的敌人。|Engage enemies sooner
提高每颗主弹的伤害。|More power per shot
士兵跟随你自动射击，满编后转为训练。|New troops fire automatically. Excess troops train the squad
每名士兵每轮多射一发。|Each soldier fires one extra shot
所有士兵的子弹都更强。|More damage per squad shot
提升整队战斗力，补充 2 名士兵。|Promote all troops and add 2 soldiers
战犬扑向前排，撞伤附近的敌人。|A hound leaps at the front line
飞龙在身旁自动喷射火球。|A drake casts fireballs
所有伙伴的火力提高两级。|All allies gain 2 power
主要伙伴的攻击频率提高 25%。|Lead ally attacks 25% faster
身旁两门小炮自动追击敌人。|Twin drones track targets
自动发射熔岩球，炸开一片敌人。|Magma orbs deal area damage
所有副武器的火力提高两级。|All sidearms gain 2 power
主要副武器的攻击频率提高 25%。|Lead sidearm attacks 25% faster
机甲定时砸击敌人，立即获得 2 层护甲。|Periodic slams and 2 armor
获得机甲和 1 层护甲，每过两门再补 1 层。|Armor +1 now and every 2 gates
砸击威力提高两级。|Slam power +2
机甲砸击频率提高 25%。|Slam frequency +25%
轰炸机定时出击，自动轰炸前方。|Automatic air raids
自动轰炸威力提高两级。|Air raid power +2
自动轰炸频率加成 +25%，最短间隔 3.9 秒。|Raid frequency +25%, minimum 3.9s
手动支援立刻就绪，轰炸机自动出击。|Ready support now and call a bomber
最大生命和当前生命都增加 40。|Max and current HP +40
立即回复最多 70 点生命。|Restore up to 70 HP
获得 3 层护甲，抵挡普通伤害。|Block 3 ordinary hits
生命上限和当前生命 +20，再补 1 层护甲。|HP +20 and armor +1
队长每发威力额外提升 55%，不需要士兵。|Captain damage +55% even when solo
每三轮再发一组追踪弹。满 4 组后继续提高威力。|Homing volley every 3 rounds, up to 4 sets
主弹多穿透 1 个目标，队长对精英与首领额外增伤 35%。|Pierce +1 and deal 35% more to elites and bosses
增援 12 名士兵，立即获得 1 次全军晋阶。|Recruit 12 troops and rank up
士兵威力额外提升 45%，增援 7 人。|Squad damage +45%, troops +7
增援 5 人。每过两道门补充 2 名士兵。|Add 5 troops and 2 more every 2 gates
机甲冲击波额外增伤 65%，冲击范围扩大。|Mech blast damage +65% and larger radius
额外获得 2 盾。每个宝箱额外回复 1 盾。|Armor +2 now and +1 per chest
冲击波命中时追加一次区域打击，威力随等级提升。|Slams add a second shockwave
增加 1 架随行僚机。满 4 架后继续提升火力。|Add a wingman, up to 4, then gain power
伙伴攻击额外增伤 65%，出击间隔缩短。|Ally damage +65% and faster attacks
伙伴出手时，在目标处追加一次范围冲击。|Add area damage to allied attacks
每次副武器攻击再追加两束追踪弹，最多四对。|Add 2 homing shots per salvo, up to 4 pairs
副武器攻击频率提升 35%，最高三倍，此后继续增加威力。|Side rate +35% up to 3x, then power
副武器额外增伤 75%，主武器不受影响。|Sidearm damage +75%
加快自动空袭，最短间隔 3.9 秒。首次空袭提前。|Earlier, faster raids, minimum 3.9s
主动支援的超频延长 1 秒，支援充能速度提升。|Overdrive +1s and faster charging
主动支援额外补 1 盾，立刻获得 1 盾。|Armor +1 now and on calling support
每 4 轮向目标打出一道长直光痕。|Long ray every 4 volleys
每 6 轮向前方展开五道扇形弹流。|5 streams every 6 volleys
每 7 轮让两道光线在目标处交叉。|Cross beams every 7 volleys
快速横移后停步，向落点前方释放冰环。|Brake after a dash to freeze nearby enemies
每 5 轮在命中区域留下持续燃烧的火圈。|Fire pool every 5 volleys
主武器对首领和护盾核心额外增伤 45%。|Primary damage to bosses and cores +45%
每 8 轮从道路两侧分别追击敌人。|Flank fire every 8 volleys
每 9 轮在三个邻近目标间引发连锁放电。|Chain 3 targets every 9 volleys
每 20 次击破进入短暂超频。|Overdrive every 20 kills
每 4 秒从两翼向前排中线发起夹击。|Pincer attack every 4s
每个宝箱增援 5 名士兵，满编时计入训练。|Add 5 troops per chest, then train
精准过门额外招募 3 名士兵。|Perfect gate adds 3 troops
每 6 轮由士兵向前方发出三列光矢。|3 lanes of light every 6 volleys
首次损失时补回 4 名，每个宝箱重置。|Replace 4 lost troops once per chest
每次晋阶对前方敌人释放一道横向冲击。|Shockwave on rank up
每 5 秒冻结一群敌人，优先选择精英。|Freeze enemies every 5s, prioritizing elites
每次过门，随行人数越多，额外充能越多。|Squad size adds energy at gates
普通碰撞每次少损失 1 名士兵，至少损失 1 名。|Lose one fewer troop per hit, minimum 1
机甲每次震荡对中心目标追加单点打击。|Extra impact at the center of each slam
消耗护甲时前方产生扇形冲击。|Shockwave on armor loss
每精准通过 3 道门回复 1 层护甲。|Armor +1 every 3 perfect gates
每 4 秒展开一片持续减速的磁场。|Slow field every 4s
快速横移后停步，向前方冲出一道重锤波。|Brake after a dash to slam
冲击波会冻结附近目标，使其减速并易伤。|Shockwaves freeze and weaken nearby targets
提高机甲震荡频率，最短间隔 0.55 秒。|Faster slams, minimum 0.55s
每 3 次震荡沿战线留下三段裂地冲击。|3 fissures every 3 slams
首领登场后向核心释放一次大范围重击。|Blast cores when the boss arrives
每 4 秒追加一次沿地面追击的兽影。|Extra hound every 4s
伙伴每 5 次出击向扇形区域喷射火焰。|Flame fan every 5 attacks
伙伴每 4 次出击在目标身边留下冰域。|Frost zone every 4 attacks
每击破 80 个目标，队长回复 8 点生命。|HP +8 per 80 kills
僚机攻击间隔缩短，至少有一架护航。|At least 1 wingman and faster attacks
每次过门，伙伴立即再次出击并对前方放电。|Allies strike again at each gate
每 6 秒两只兽影交叉冲击最近的目标。|Pincer attack every 6s
所有攻击对冻结目标额外增伤 30%。|Damage to frozen targets +30%
每次主动支援后，伙伴召来两处火雨。|2 fire showers on calling support
副武器每 4 次开火生成一圈旋转月刃。|Blade ring every 4 salvos
副武器每 5 次开火向两翼释放电弧。|Flank arcs every 5 salvos
每 3 秒从道路两侧发出交叉追击光束。|Crossing beams every 3s
每 4 秒在前排布置持续灼烧的信标。|Fire beacon every 4s
每次副武器开火回复少量支援能量。|Sidearm attacks restore energy
副武器每 6 次开火纵向贯穿一列敌人。|Pierce a column every 6 salvos
每隔 5 秒拦截一颗来袭能量弹。|Intercept 1 incoming shot every 5s
每次精准过门，由两翼各发射一道穿透光束。|Twin beams on a perfect gate
每 6 秒放出一对冻结敌人的旋转光轮。|2 frost wheels every 6s
每次主动支援额外打击三处敌阵。|3 extra hits on calling support
每次精准过门额外充能 15%。|Energy +15% on a perfect gate
首次支援回复 14 点生命，每个宝箱重置。|Heal 14 on first support per chest
每 5 秒从左至右扫过敌方前排。|Sweep the front line every 5s
自动空袭会冻结轰炸范围内的敌人。|Air raids freeze their targets
手动支援每级缩短 2 秒冷却，最低 10 秒。|Manual cooldown −2s per level, minimum 10s
每击破 35 个目标，召来一次定点空袭。|Targeted raid every 35 kills
每 6 秒在敌阵上空制造持续放电区。|Storm field every 6s
每次护甲或生命受损时充能 24%。|Energy +24% on losing armor or HP
生命上限再加 45，并回复等量生命。|Max and current HP +45
额外回复 45 点生命，补 1 层护甲。|HP +45, armor +1
每击破 30 个目标回复 4 点生命。|HP +4 every 30 kills
受到的生命伤害减少 10%，可叠至 40%。|Take 10% less damage, up to 40%
每过两道门恢复 6 点生命。|HP +6 every 2 gates
生命受损时向前释放反击震荡。|Shockwave on taking damage
生命不足一半，主武器威力提高 40%。|Primary power +40% below half HP
擦身躲避攻击时回复 4 点生命。|HP +4 on a near miss
首次低于三成血自动回复 24 点，每个宝箱重置。|Heal 24 below 30% HP once per chest
每个宝箱额外回复 18 点生命。|HP +18 per chest
每 5 轮射出按生命上限增强的光束。|HP-powered beam every 5 volleys
精准过门额外回复 4 点生命。|HP +4 on perfect gates
主武器展开双翼，每 4 轮追加两束贯穿光。|2 piercing beams every 4 volleys
每 5 轮交替留下冰场或火池。|Ice and fire alternate every 5 volleys
横移后停步，两翼向落点前方交叉扫射。|Stop moving to trigger crossfire
受击时士兵损失减半，零头累计。|Lose half as many troops on hit
每 6 轮，两列士兵的幻影突向前方。|2 phantom ranks every 6 volleys
每次晋阶补 1 层护甲，震开前排。|Armor +1 and blast on rank up
消耗护甲时清空敌弹，向前反射冲击。|Clear incoming shots and reflect when armor breaks
每次机甲震荡向前打出一记贯穿重拳。|Piercing punch on every mech slam
每 6 秒产生一个黑洞，减速并碾压敌群。|Gravity field every 6s
伙伴每 6 次攻击，召来一轮龙焰。|Dragon flame every 6 attacks
每逢击破奖励，伙伴召来兽群夹击。|Wolf attack on a bounty
首次濒死复苏，回复 15% 生命，每个宝箱重置。|Revive with 15% HP once per chest
副武器每 5 次攻击掷出回旋刃。|Returning blade every 5 attacks
每 5 秒拦下 1 枚来弹并反击。|Intercept 1 shot and counter every 5s
副武器每 6 次攻击打出双轨螺旋。|Double spiral every 6 attacks
自动空袭落下时追加轨道光柱。|Add a beam to every air raid
每次主动支援恢复 12 生命。|Heal 12 on calling support
每 6 秒两架战机交叉扫射。|Crossing jets every 6s
每次击破奖励，生命上限与当前生命 +3。|Max and current HP +3 on a bounty
损失生命时按最大生命向两侧反击。|HP-powered counterattack on both flanks
每累计溢出 36 点治疗，转化为 1 层护甲。|Every 36 excess healing becomes 1 armor
肩部展开晶翼，三束折射光横切敌阵。|Crystal wings fire 3 crossing beams
背部升起熔核，连续标记两处落星。|Mark 2 meteor impacts
全队亮起青色翼旗，左右两路先锋斜线冲锋。|Charge from both flanks
前排换装冰蓝盾徽，沿路展开减速冰墙。|Ice wall slows advancing enemies
双肩树起导电角，落雷后向两侧分叉。|Lightning forks on impact
背部磁环旋转，目标脚下形成持续减速力场。|Gravity field under your target
召来一只火翼兽，周期喷吐三道扇形火焰。|Drake breath in 3 directions
青绿狼灵沿两条路线朝目标飞扑。|Two wolves attack in parallel
双侧装配环刃，向前投放一组持续旋切的月轮。|Spinning blades travel forward
两翼展开定向浮游炮，锁定精英交叉集火。|Twin drones focus elites
蓝色侦察机在上空巡航，依次轰击三处地标。|Scout marks 3 strikes
两艘绿色飞行器掠过，一道电幕横扫前排。|Twin aircraft sweep with lightning
双肩长出护翼，生命脉冲扩大并回复生命。|Wider healing pulse
脊背展开赤色晶刺，损失生命会强化反震。|Damage taken fuels shockwaves
手动支援冷却缩短至 12 秒。|Cooldown 12s
手动支援冷却缩短至 10 秒。|Cooldown 10s
改为每 3 轮，三束光交叉穿阵。|3 beams every 3 volleys
每 2 轮展开五束贯穿光，枪口长出晶冠。|5 beams every 2 volleys
每 4 轮同时落下冰场和火池。|Both fields every 4 volleys
每 3 轮冰火交叠，追加一道爆裂光柱。|Both fields and a blast every 3 volleys
交叉射线冻结目标，再扫一次。|Freeze and fire twice
停步打出三重交叉，追加贯穿中线。|Triple crossfire and a central beam
士兵损失仅剩四分之一，零头累计。|Lose 75% fewer troops
本局全军永不减员，惩罚门也不能带走士兵。|No more troop losses this run, even at penalty gates
每 5 轮，增至四列并抛出冰环。|4 ranks and ice every 5 volleys
每 4 轮，全线六列幻影突击，穿过敌阵。|6 ranks every 4 volleys
晋阶再补 10 生命，震荡扩大。|HP +10 and larger blast
晋阶再进入 2 秒超频，追加三列冲击。|Overdrive for 2s and 3 waves
反射两次，并回复 8 生命。|Reflect twice and heal 8
反射三次，每两次挡伤补 1 层护甲。|Reflect 3 times, gain armor every 2 blocks
双拳交替夹击，震裂目标身后。|Alternate fists and split the ground
双拳击穿战场，落点再引爆三次。|3 blasts on impact
间隔 5 秒，黑洞消失时爆破。|Explode every 5s
每 4 秒双黑洞对撞，贯通整条战线。|Twin fields collide every 4s
每 5 次攻击，双龙从两翼吐息。|Twin dragons every 5 attacks
每 4 次攻击，三片龙焰持续灼烧。|3 flame fields every 4 attacks
再出现两头追击兽，冻结前排。|2 hunters freeze the front line
狼群三连击，额外回复 15 生命。|Triple attack and heal 15
复苏回复 25%，展开火翼清弹。|Twin blades every 4 attacks
复苏回复 40%，并获得 3 层护甲。|Triple blades every 3 attacks
每 4 次攻击，左右双刃追击。|Intercept 2 and reflect every 4s
每 3 次攻击，三刃回旋后横扫敌阵。|Intercept 3 and add a storm every 3s
每 4 秒拦下 2 枚，反射电弧。|Pierce the center every 5 attacks
每 3 秒拦下 3 枚，追加一轮电暴。|Drills merge every 4 attacks
每 5 次攻击再穿透中心一列。|Add two more beams
每 4 次攻击，双钻会合并引爆。|3 beams form a wall of fire
左右各追加一道光柱。|Armor +1 and 20% energy
三道光柱连成一道灼烧火墙。|Double supplies and launch a raid
再补 1 层护甲和 20% 能量。|Freeze and sweep every 5s
双倍补给，并立刻触发一次空袭。|Clear shots every 4s
每 5 秒再补一道横扫，冻结前排。|+4 HP with a pulse
每 4 秒编队往返突击，清空敌弹。|+5 HP and heal 1% more
每次改为 +4，释放生命震荡。|Double counter, stronger at low HP
每次改为 +5，额外回复 1% 最大生命。|Triple counter and clear shots
每次再反击一轮，血量越低威力越强。|Only 24 excess needed
三轮反击，并清除身前的敌弹。|Only 16 needed, add a pulse
三相日轮|Prism Ray
分裂成三束折光，扫过敌阵。追加贯穿光。|3 beams + pierce
银翼突阵|Prism Ranks
分裂成三束折光，扫过敌阵。召来两翼突击。|3 beams + pincer
钻石外壳|Prism Armor
分裂成三束折光，扫过敌阵。近处再震荡。|3 beams + shockwave
霜牙分身|Prism Familiar
分裂成三束折光，扫过敌阵。附带冰域。|3 beams + ice field
双星折跃|Prism Blade
分裂成三束折光，扫过敌阵。双刃追击。|3 beams + twin blades
极昼航线|Prism Fleet
分裂成三束折光，扫过敌阵。补充支援能量。|3 beams + energy
光合作用|Prism Heart
分裂成三束折光，扫过敌阵。回复生命并反震。|3 beams + heal and counter
坍缩之眼|Gravity Ray
展开漩涡减速敌群，再向内爆破。追加贯穿光。|Gravity blast + pierce
重力围城|Gravity Ranks
展开漩涡减速敌群，再向内爆破。召来两翼突击。|Gravity blast + pincer
深渊磁极|Gravity Armor
展开漩涡减速敌群，再向内爆破。近处再震荡。|Gravity blast + shockwave
虚空蛛巢|Gravity Familiar
展开漩涡减速敌群，再向内爆破。附带冰域。|Gravity blast + ice field
漩涡飞轮|Gravity Blade
展开漩涡减速敌群，再向内爆破。双刃追击。|Gravity blast + twin blades
黑潮空投|Gravity Fleet
展开漩涡减速敌群，再向内爆破。补充支援能量。|Gravity blast + energy
引力虹吸|Gravity Heart
展开漩涡减速敌群，再向内爆破。回复生命并反震。|Gravity blast + heal and counter
天穹电轨|Thunder Ray
落下三列雷暴，向两翼放电。追加贯穿光。|Triple storm + pierce
雷矛哨兵|Thunder Ranks
落下三列雷暴，向两翼放电。召来两翼突击。|Triple storm + pincer
雷鸣之锤|Thunder Armor
落下三列雷暴，向两翼放电。近处再震荡。|Triple storm + shockwave
云端雷兽|Thunder Familiar
落下三列雷暴，向两翼放电。附带冰域。|Triple storm + ice field
九霄电环|Thunder Blade
落下三列雷暴，向两翼放电。双刃追击。|Triple storm + twin blades
暴雨中队|Thunder Fleet
落下三列雷暴，向两翼放电。补充支援能量。|Triple storm + energy
雷霆心跳|Thunder Heart
落下三列雷暴，向两翼放电。回复生命并反震。|Triple storm + heal and counter
极光十字|Ice Ray
竖起两道交错冰墙，冻结横队。追加贯穿光。|Ice walls + pierce
冰甲方阵|Ice Ranks
竖起两道交错冰墙，冻结横队。召来两翼突击。|Ice walls + pincer
冻原要塞|Ice Armor
竖起两道交错冰墙，冻结横队。近处再震荡。|Ice walls + shockwave
寒羽归巢|Ice Familiar
竖起两道交错冰墙，冻结横队。附带冰域。|Ice walls + ice field
冰海回轮|Ice Blade
竖起两道交错冰墙，冻结横队。双刃追击。|Ice walls + twin blades
白夜轰鸣|Ice Fleet
竖起两道交错冰墙，冻结横队。补充支援能量。|Ice walls + energy
霜愈之种|Ice Heart
竖起两道交错冰墙，冻结横队。回复生命并反震。|Ice walls + heal and counter
流火天幕|Meteor Ray
落下五颗燃烧的流星。追加贯穿光。|5 meteors + pierce
陨铁先锋|Meteor Ranks
落下五颗燃烧的流星。召来两翼突击。|5 meteors + pincer
焚星炉心|Meteor Armor
落下五颗燃烧的流星。近处再震荡。|5 meteors + shockwave
烈阳幼龙|Meteor Familiar
落下五颗燃烧的流星。附带冰域。|5 meteors + ice field
星落连弩|Meteor Blade
落下五颗燃烧的流星。双刃追击。|5 meteors + twin blades
晨星舰队|Meteor Fleet
落下五颗燃烧的流星。补充支援能量。|5 meteors + energy
余烬新生|Meteor Heart
落下五颗燃烧的流星。回复生命并反震。|5 meteors + heal and counter
穿山光弩|Pack Ray
左右兽影夹击后由中心突围。追加贯穿光。|Pack attack + pierce
暗影骑兵|Pack Ranks
左右兽影夹击后由中心突围。召来两翼突击。|Pack attack + pincer
断谷巨臂|Pack Armor
左右兽影夹击后由中心突围。近处再震荡。|Pack attack + shockwave
长牙兽王|Pack Familiar
左右兽影夹击后由中心突围。附带冰域。|Pack attack + ice field
追魂飞梭|Pack Blade
左右兽影夹击后由中心突围。双刃追击。|Pack attack + twin blades
低空掠影|Pack Fleet
左右兽影夹击后由中心突围。补充支援能量。|Pack attack + energy
血色潮汐|Pack Heart
左右兽影夹击后由中心突围。回复生命并反震。|Pack attack + heal and counter
日食之眼|Eclipse Ray
三片月刃持续切割，再放出光环。追加贯穿光。|3 blades + pierce
弧月战团|Eclipse Ranks
三片月刃持续切割，再放出光环。召来两翼突击。|3 blades + pincer
断月甲胄|Eclipse Armor
三片月刃持续切割，再放出光环。近处再震荡。|3 blades + shockwave
啸月之灵|Eclipse Familiar
三片月刃持续切割，再放出光环。附带冰域。|3 blades + ice field
星环潮汐|Eclipse Blade
三片月刃持续切割，再放出光环。双刃追击。|3 blades + twin blades
日冕飞阵|Eclipse Fleet
三片月刃持续切割，再放出光环。补充支援能量。|3 blades + energy
月相赐福|Eclipse Heart
三片月刃持续切割，再放出光环。回复生命并反震。|3 blades + heal and counter
谐振晶炮|Pulse Ray
三道波纹依次扫过近中远处。追加贯穿光。|3 waves + pierce
震荡前线|Pulse Ranks
三道波纹依次扫过近中远处。召来两翼突击。|3 waves + pincer
共鸣地核|Pulse Armor
三道波纹依次扫过近中远处。近处再震荡。|3 waves + shockwave
堵路巨犀|Pulse Familiar
三道波纹依次扫过近中远处。附带冰域。|3 waves + ice field
脉冲双环|Pulse Blade
三道波纹依次扫过近中远处。双刃追击。|3 waves + twin blades
破云音爆|Pulse Fleet
三道波纹依次扫过近中远处。补充支援能量。|3 waves + energy
动脉波动|Pulse Heart
三道波纹依次扫过近中远处。回复生命并反震。|3 waves + heal and counter
万象镜面|Mirror Ray
两翼射线反射成菱形包围圈。追加贯穿光。|Mirror cage + pierce
镜中铁骑|Mirror Ranks
两翼射线反射成菱形包围圈。召来两翼突击。|Mirror cage + pincer
反物质盾|Mirror Armor
两翼射线反射成菱形包围圈。近处再震荡。|Mirror cage + shockwave
双生灵兽|Mirror Familiar
两翼射线反射成菱形包围圈。附带冰域。|Mirror cage + ice field
四极影刃|Mirror Blade
两翼射线反射成菱形包围圈。双刃追击。|Mirror cage + twin blades
极光投影|Mirror Fleet
两翼射线反射成菱形包围圈。补充支援能量。|Mirror cage + energy
镜湖重生|Mirror Heart
两翼射线反射成菱形包围圈。回复生命并反震。|Mirror cage + heal and counter
超新星核|Nova Ray
中心光柱引爆两翼，再落下星雨。追加贯穿光。|Star shower + pierce
破晓军魂|Nova Ranks
中心光柱引爆两翼，再落下星雨。召来两翼突击。|Star shower + pincer
创世巨神|Nova Armor
中心光柱引爆两翼，再落下星雨。近处再震荡。|Star shower + shockwave
星界凤凰|Nova Familiar
中心光柱引爆两翼，再落下星雨。附带冰域。|Star shower + ice field
终焉之轮|Nova Blade
中心光柱引爆两翼，再落下星雨。双刃追击。|Star shower + twin blades
黎明天网|Nova Fleet
中心光柱引爆两翼，再落下星雨。补充支援能量。|Star shower + energy
世界之心|Nova Heart
中心光柱引爆两翼，再落下星雨。回复生命并反震。|Star shower + heal and counter
苍港高架|Harbor Run
赤岩矿区|Red Quarry
极地前哨|Polar Base
霓虹街区|Neon City
浮空群岛|Sky Isles
余烬熔炉|Foundry
沙海日落|Sunset Dunes
永夜冻原|Dark Tundra
风暴海堤|Storm Wall
天穹轨道|High Orbit
日冕天桥|Corona
陨火领主|Meteor Lord
暗羽猎手|Shade Hunter
环海机械蛇|Sea Serpent
裂谷装甲列车|Canyon Express
双生镜像|Mirror Twins
蜂群母舰|Hive Carrier
逐影猎兽|Shade Beast
极寒哨兵|Frost Sentry
天雷巨像|Thunder Titan
日蚀主脑|Eclipse Mind
沙漏先知|Time Keeper
赤潮舰长|Crimson Tide
碎星织女|Star Weaver
磁极卫士|Magnet Guard
黑曜主教|Obsidian
熔钟守望者|Molten Clock
岚翼祭司|Wind Priest
白夜幽灵|Pale Ghost
山岳巨匠|Mountain King
潮音鲸王|Whale King
烬羽女皇|Ember Queen
虚空摆渡者|Void Pilot
夜幕司令|Night Marshal
极光仲裁者|Aurora
终焉指挥官|Final Commander
熔星坠落|Starfall
暗箭穿廊|Dark arrows
蛇形绞杀|Serpent
双轨冲撞|Twin rails
镜像交锋|Mirror dash
蜂群俯冲|Drone dive
背袭突进|Ambush
霜环封路|Frost ring
落雷连锁|Lightning
日蚀扫线|Sun sweep
流沙回旋|Quicksand
潮汐对撞|Tide clash
星线穿梭|Stars
极性翻转|Reverse
棱镜折射|Prism
钟摆撞击|Pendulum
旋风卷袭|Gale
残影追猎|Specter
岩柱合围|Pillars
深海回响|Echo
燃羽交织|Feathers
裂隙换岸|Rift
暗幕追星|Night chase
虹桥断层|Sky gap
断空三奏|Triple strike
护送浮艇|Escort
封锁清剿|Siege
蓄能弹射|Launch
三点校准|Calibration
风眼穿梭|Eye of storm
折返猎杀|Flank hunt
核心运输|Courier
节拍脉冲|Pulse
环形封印|Seals
引力回收|Gravity
连斩突围|Combo
双向运载|Delivery
星火共振|Resonance
无人区|Outlands
极光追击|Aurora
陨火落点|Meteor|隕石|운석|Meteoro|Meteoro|Météore|Meteor|Meteor
山谷横风|Crosswind|横風|횡풍|Viento|Vento|Vent|Querwind|Angin
穿云箭雨|Arrow rain|矢の雨|화살비|Flechas|Flechas|Flèches|Pfeilhagel|Hujan panah
雷轨交错|Rail storm
冰面滑移|Ice drift
逆向磁暴|Reverse pull
熔岩潮汐|Lava tide
裂隙折返|Rift return
碎星追猎|Star chase
交替脉冲|Pulse
星门回响|Echo gate
点名齐射|Focus volley|集中射撃|집중 사격|Salva|Rajada|Salve|Salve|Tembakan
双拳合体|Twin fists|双拳合体|쌍권 합체|Puños dobles|Punhos duplos|Double poing|Doppelfaust|Tinju ganda
云鳐骑兵|Sky riders|空の騎兵|하늘 기병|Jinetes|Cavaleiros|Cavaliers|Himmelsreiter|Penunggang
先锋冲锋|Vanguard|先鋒突撃|선봉 돌격|Vanguardia|Vanguarda|Avant-garde|Vorhut|Pelopor
蜂群无人机|Drone swarm|ドローン群|드론 군단|Enjambre|Enxame|Essaim|Drohnen|Kawanan
空袭接力|Air relay|航空連携|공습 연계|Relevo aéreo|Revezamento|Relais aérien|Luftstaffel|Estafet udara
生命潮汐|Life tide|生命の波|생명의 파도|Marea vital|Maré vital|Marée vitale|Lebenswelle|Gelombang HP
对准敌人，移开后全队继续集火|Aim, then move. Your squad stays locked.|照準後も部隊が集中攻撃|조준 후 이동해도 집중 사격|El grupo mantiene el blanco|A tropa mantém a mira|Votre équipe garde la cible|Trupp behält das Ziel|Tim tetap mengunci target
移动后停稳，双拳自动夹击|Stop after moving to punch|移動後に停止で攻撃|이동 후 멈추면 공격|Frena para golpear|Pare para atacar|Arrêtez-vous pour frapper|Anhalten zum Schlagen|Berhenti untuk meninju
穿过中线，云鳐从侧翼俯冲|Cross center to dive|中央を越えて急降下|중앙 통과 시 급강하|Cruza el centro para atacar|Cruze o centro para atacar|Traversez le centre|Mitte überqueren|Lintasi tengah
先锋自动向前冲锋，撞穿敌阵|Vanguard charges automatically
无人机包抄并追击强敌|Drones flank strong enemies
自动轰炸两侧，支援后追加一轮|Flank raids repeat after support
周期回血并冲击近敌，满血补盾|Heal and blast. At full HP gain armor.
战斗操作|Controls|操作|조작|Controles|Controles|Commandes|Steuerung|Kontrol
战斗详情与成长记录|Run details|詳細|상세|Detalles|Detalhes|Détails|Details|Rincian
下一关|Next|次へ|다음|Siguiente|Próxima|Suite|Weiter|Berikut
结束本局并结算|End this run|終了して精算|종료 및 정산|Finalizar|Encerrar|Terminer|Beenden|Akhiri
保存并返回|Save & exit|保存して戻る|저장 후 뒤로|Guardar y salir|Salvar e sair|Sauver et quitter|Speichern|Simpan
当前分数|Score|現在の点数|현재 점수|Puntos|Pontos|Score|Punkte|Skor
战绩和试玩链接已复制|Score and link copied
已请求保存，手机也可长按图片存储|Saved. On mobile, hold the image to save it.
可长按保存|Hold image to save
正在生成高清战报…|Preparing image…
图片生成失败，仍可复制文字和链接。|Image unavailable. Copy your score instead.
挑战这项纪录|Beat this score
本局战斗分|Run score
个人最高战斗分|Best score
历史最高|Best
本局|Run
前方|Ahead
打开首领宝箱|Open chest
过门|Gate
初始|Initial
补员|Reinforce
增援|Reinforce
弹效升一级|Ammo +1
新增|New
新装备|New gear
即时|Instant
基础强化|Basic|基本|기본|Básica|Básica|Base|Basis|Dasar
进化路线|Evolution|進化|진화|Evolución|Evolução|Évolution|Entwicklung|Evolusi
专属技|Signature
满级|Max
连携|Combo
强化门|Gate
已有装备升至|Upgrade to
保留原有装备，叠加新效果|Stacks with existing gear
立即加入|Active now
满编后继续晋阶|Train when full
附加火力|Bonus power
逆转成功|Recovered
对准射击可逆转|Aim to reverse
弹药|Ammo
队员|Troops
生命上限和当前生命|Current & max HP
同款强化|Upgrade
军团增伤|Squad power
全部伙伴增伤|Ally power
机甲增伤并补盾|Power & shield
副武器全体增伤|Sidearm power
地面|Ground
阶段|Stage
等级|Level
战场起始分辨率|Initial resolution
优先保持流畅，负载降低后自动提高清晰度。|Resolution adapts to frame rate.
减少远景和粒子，降低设备负载。|Less detail for better performance.
优先保持角色和门牌清晰，持续高负载时自动调节。|Balanced detail and performance.
优先使用屏幕原生清晰度，设备负载更高。|Prioritize native resolution.
精细档优先保留细节与高刷新率，适合高性能设备。|High detail for faster devices.
流畅档减少远景、阴影和粒子，保留全部敌人及预警。|Less scenery. All enemies and warnings remain.
标准档在手机上以流畅为先，负载升高时自动降低渲染分辨率。|Adaptive resolution for smoother play.
听不到提示音时，请调高媒体音量。iPhone 可关闭静音模式后用 Safari 打开。|Check media volume and silent mode.
请先开启战斗音效或背景音乐。|Enable music or sound effects first.
精准过门、击破敌人和击败首领都能获得积分。积分也可用于换一批突破卡。|Perfect gates, kills and bosses earn credits. Spend them on upgrades or rerolls.
拾取首领宝箱时自动存档，选完卡也能从原处继续。|Progress is saved on collecting a chest and choosing a card.
宝箱存档与成绩|Checkpoints and scores
永久生效|Permanent
从下一局开始生效|From the next run
已结算|Completed
累计获得|Total
累计积分|Total credits
最高分|Best
战斗分|Score
首领纪录|Boss record
总榜|All time
本周|This week
局|runs
阶段奖励|Stage rewards
名士兵|troops
上限|Cap
回复|Heal
训练|Training
单人作战|Solo
发|shots
级|Lv.
阶|Tier
分钟|min
站位|Position
战场画质|Graphics
手动支援冷却|Support cooldown
手动冷却|Cooldown
自动空袭间隔|Auto raid
剩|Left
已获得的能力与连携|Skills and combos
已行进|Distance
入账|Earned
待入账|Pending
成长|Growth
选完沿原路继续前进　·　装备和战技全部保留|Keep moving with all upgrades.
同系满 3 点自动觉醒 · 宝箱卡 +2|3 points to awaken. Chest cards give 2.
本局专精|Specialty
本局唯一|Unique
专精满级|Max skill
专精不变|Skill kept
其他方向|Other
选卡后向右登车，守住电芯|Move right to board and save cells
下一战 · 接通道岔，牵引撞盾|Next, link the switches and ram the shields
觉醒技能保留|Skill retained
守住 4 枚 · 提防跳帮|Save 4 · Guard flanks|4個守る・両側注意|4개 수비 · 측면 주의|Salva 4 celdas|Salve 4 células|Sauvez 4 cellules|4 Zellen retten|Amankan 4 sel
多守一枚 · 撞击更强|More cells, stronger ram
拦截左翼精英|Intercept left
护送列车 · 消灭援军|Escort the train
击退守车首领|Defeat the boss
击退车顶首领|Defeat the boss
铁轨接通 · 清理前方|Linked. Clear the way.
停稳 · 拉紧牵引索|Hold to charge
撞掉一层 · 准备换边|Shield hit. Switch sides
列车撞击|Train impact
外壳破碎 · 集火首领|Exposed. Attack!
普通攻击无法破盾|Ram the shields
先过门强化，随后拆锁|Gate first
保持瞄准|Hold aim
已避开红区|Safe
守住位置|Hold
避开|Dodge
转入车顶|Boarding
前方有交错空袭，留一次支援应急|Keep support for air raids
红区|Danger
向右|Move right
向左|Move left
中路|Center
左内|Inner left
右内|Inner right
左外|Outer left
右外|Outer right
最左|Far left
最右|Far right
破甲重击|Heavy hit
破甲|Shatter
启动|Activate
能量|Energy
弹道|Volley
单发威力|Power
本局试玩|Practice
过载|Overload
自动冷却|Cooldown
双拳出击|Punch
穿过中线，骑兵出击|Cross center
锁定集火|Focus
瞄准|Aim
保留|Keep
触发|Activations
闪避|Dodge
命中 · 队员归位|Squad returns
横移迎击两翼|Defend both sides
优先击破重装|Focus heavies
双子猎手|Twin Hunters
蜂群突袭|Drone rush
装甲车队|Armored convoy
铁壁督军|Iron Marshal
裂巢母舰|Hive ship
遭遇|Encounter
道岔|Switch|分岐|분기|Desvío|Desvio|Aiguille|Weiche|Wesel
普通|Normal
修复|Repair
精英|Elite
同系|Same class
连击|Combo
连过|Chain
增伤|Power
火力全开|Full power
躲重装|Dodge heavies
点击右下角，请求火力支援|Tap the plane for support
按空格，请求火力支援|Space for support
开场贯穿|Pierce
自动射击|Auto-fire
保持|Hold
蓄力|Charge
弱点|Weak spot
拾取|Collect
保护中|Protected
撤退反击|Counter
横移|Move
蓄盾|Charge shield
躲避|Dodge
追击|Pursuit
换位|Switch sides
先引开，等锁定|Bait then dodge
已接星|Star collected
漏接金星|Star missed
接星|Collect star
下拍|Next
快速|Fast
额外|Bonus
回盾|Shield
削盾|Break shield
星核|Star core
引爆|Detonate
首次|First
已满|Full
战斗|Fight
前进|Advance
来袭|Incoming
突击|Rush
秒后|s
每|Every
充能|Charge
属性|Stats
立即|Now
设置中|Settings
阵亡|Defeated
共承受|Taken
伤害|Damage
获得积分|Credits
击破奖励|Bounty
漏敌|Escapes
失守|Lost
损失|Lost
本地试玩|Practice|練習|연습|Práctica|Treino|Entraînement|Übung|Latihan
战斗记录与存档|Saves
护甲抵挡|Blocked
钢翼督战官|Steel Marshal
合金卫城|Alloy Citadel
赤轨双锋|Twin Engines
侧翼扫荡|Flank sweep
双壁合围|Closing walls
折返扫射|Return sweep
标准弹|Standard
新兵|Recruit
斥候|Scout
先锋|Vanguard
雷卫|Storm Guard
星卫|Star Guard
霜骑|Ice Rider
天穹|Sky
当前|Current
上阵|Deploy
单人出发|Solo
战斗结束|Run over
行动中|In progress
记录|History
次|×
人|units
名|rank
队长|Captain
剩余|Left
未收集|Locked
已实战|Owned
实战中获得，拖动可预览|Drag to rotate
拖动旋转|Rotate
是否|Confirm
触碰两侧光印|Touch both beacons
跟随移动浮艇|Follow the ship
留在光圈中清怪|Fight inside the circle
原地充能，再冲向外圈|Charge, then dash out
依次停在三个标记|Hold on 3 markers
跟随变速风眼|Follow the eye
每击破 4 个换边|Switch after 4 kills
取芯后送到中线|Carry core to center
亮起时接住光点|Catch lit targets
先守中路，再向两翼展开|Center then flanks
追上移动的两枚磁核|Catch 2 moving cores
连续击破，不要断连|Keep the combo going
接货，横穿，再返回|Cross and return
清怪蓄能，停稳释放|Kill then hold
守住两条外侧通道|Hold both edges
在移动光圈中清怪|Fight in the moving circle
无尽|ENDLESS
公路|ROAD
无尽公路|Endless Road
无尽远征|Endless Run|無限遠征|무한 원정|Expedición|Expedição|Expédition|Endloslauf|Ekspedisi
无尽战线|Endless|無限戦線|무한 전선|Sin fin|Sem fim|Sans fin|Endlos|Tanpa akhir
从第一关开始，成长全程保留|Start from 1. Keep all upgrades.|第1区から強化を引き継いで進む|1구역부터 모든 강화 유지|Empieza en 1 y conserva tus mejoras|Comece no 1 e mantenha as melhorias|Départ au 1, bonus conservés|Ab 1 mit allen Upgrades weiterspielen|Mulai dari 1, simpan peningkatan
第五关 · 突破重装防线|Stage 5 · Break the armor|第5区・装甲突破|5구역 · 장갑 돌파|Fase 5 · Rompe la defensa|Fase 5 · Rompa a defesa|Zone 5 · Brisez la défense|Abschnitt 5 · Panzerwall|Area 5 · Tembus pertahanan
先破左侧护锁车，再靠右拆锁|Clear guards on the left, unlock on the right|左の護衛を倒し右の錠を壊す|왼쪽 호위차 격파 후 오른쪽 잠금 해제|Derrota a la escolta izquierda y abre a la derecha|Vença a escolta à esquerda e abra à direita|Éliminez la garde à gauche, ouvrez à droite|Links Eskorte besiegen, rechts entriegeln|Kalahkan penjaga kiri, buka kunci kanan
登上红色列车，守住至少四枚电芯|Board the red train. Save four cells.|赤い列車に乗り電池を4つ守る|열차에 올라 전지 4개 지키기|Sube al tren rojo y salva 4 baterías|Suba no trem e salve 4 baterias|Montez à bord et sauvez 4 cellules|Einsteigen und 4 Zellen retten|Naik kereta dan amankan 4 sel
接通三处道岔，再拉车撞盾|Link three switches, then ram the shields|分岐器3つをつなぎ盾に突撃|분기기 3개 연결 후 방패 돌파|Activa 3 desvíos y rompe los escudos|Ative 3 desvios e rompa os escudos|Activez 3 aiguillages puis brisez les boucliers|3 Weichen stellen, Schilde rammen|Aktifkan 3 wesel lalu tabrak perisai
进入无尽远征，继续向前|New contracts every sector|区間ごとに新しい任務|구역마다 새로운 임무|Misiones por sector|Missões por setor|Missions par zone|Neue Aufträge je Gebiet|Misi baru tiap area
左右移动，自动攻击，过门强化|Move sideways. Auto-fire. Pick a gate.|左右に移動・自動攻撃・ゲートで強化|좌우 이동 · 자동 공격 · 게이트 강화|Deslízate, ataca y elige un portal|Deslize e escolha um portal|Glissez et choisissez une porte|Ausweichen und Tore wählen|Geser dan pilih gerbang
01 完整开局　·　05–09 本地跳关试玩|01 Full run · 05+ Practice|01 最初から・05以降は練習|01 처음부터 · 05+ 연습|01 Inicio · 05+ Práctica|01 Início · 05+ Treino|01 Début · 05+ Entraînement|01 Start · 05+ Übung|01 Awal · 05+ Latihan
开始游戏|Play|スタート|게임 시작|Jugar|Jogar|Jouer|Spielen|Main
从第|Start at|開始|시작|Jugar|Iniciar|Départ|Start|Mulai
关出发| |区|구역| | | | |
玩法|Guide|遊び方|가이드|Guía|Guia|Guide|Hilfe|Panduan
试玩指南|Field guide|ガイド|플레이 안내|Guía|Guia|Guide|Anleitung|Panduan
玩法说明|How to play|遊び方|게임 방법|Cómo jugar|Como jogar|Règles|Spielregeln|Cara main
战斗记录|History|戦績|기록|Historial|Histórico|Historique|Verlauf|Riwayat
继续上局|Continue|再開|이어하기|Continuar|Continuar|Reprendre|Weiter|Lanjut
基地强化|Base|基地強化|기지 강화|Base|Base|Base|Basis|Markas
本地试玩 · 不计排名|Offline demo|ローカル体験版|로컬 체험판|Prueba local|Teste local|Démo locale|Lokale Demo|Demo lokal
设置|Settings|設定|설정|Ajustes|Ajustes|Options|Optionen|Setelan
作战设置|Settings|戦闘設定|전투 설정|Ajustes|Configuração|Paramètres|Optionen|Pengaturan
横移灵敏度|Sensitivity|操作感度|이동 감도|Sensibilidad|Sensibilidade|Sensibilité|Empfindlichkeit|Sensitivitas
镜头跟随|Camera tracking|カメラ追従|카메라 추적|Cámara|Câmera|Suivi caméra|Kamera|Kamera
特效与震动|Effects & shake|演出と振動|효과 및 진동|Efectos y vibración|Efeitos e vibração|Effets et vibrations|Effekte und Beben|Efek dan getar
画面质量|Graphics|画質|화질|Gráficos|Gráficos|Graphismes|Grafik|Grafik
自动|Auto|自動|자동|Auto|Auto|Auto|Auto|Otomatis
流畅|Fast|軽量|성능|Fluido|Rápido|Fluidité|Schnell|Lancar
标准|Normal|標準|표준|Normal|Normal|Normal|Normal|Normal
精细|High|高品質|고화질|Alto|Alta|Élevé|Hoch|Tinggi
自动瞄准辅助|Aim assist|照準補助|조준 보조|Ayuda de mira|Mira assistida|Aide à la visée|Zielhilfe|Bantuan bidik
战斗音效|Sound effects|効果音|효과음|Efectos de sonido|Efeitos sonoros|Effets sonores|Soundeffekte|Efek suara
背景音乐|Music|音楽|음악|Música|Música|Musique|Musik|Musik
声音测试|Audio test|試聴|소리 확인|Probar audio|Testar áudio|Test audio|Tontest|Uji suara
恢复并试听|Test audio|再生|재생|Escuchar|Ouvir|Écouter|Abspielen|Putar
声音|Sound|音声|소리|Sonido|Som|Son|Ton|Suara
开|On|オン|켜기|Sí|Sim|Oui|An|Aktif
关|Off|オフ|끄기|No|Não|Non|Aus|Mati
暂停|Pause|一時停止|일시정지|Pausa|Pausa|Pause|Pause|Jeda
作战暂停|Paused|一時停止|일시정지|En pausa|Pausado|En pause|Pause|Dijeda
继续战斗|Resume|再開|계속|Continuar|Continuar|Reprendre|Weiter|Lanjut
继续前进|Continue|続ける|계속|Continuar|Continuar|Continuer|Weiter|Lanjut
提前结算|End run|終了|종료|Finalizar|Encerrar|Terminer|Beenden|Akhiri
主动结算|Run ended|途中終了|직접 종료|Fin|Encerrado|Fin|Beendet|Selesai
本局结算|Results|リザルト|결과|Resultados|Resultados|Résultats|Ergebnis|Hasil
行动结束|Run over|戦闘終了|전투 종료|Fin de partida|Fim de jogo|Fin de partie|Lauf beendet|Selesai
本局成长|Upgrades|今回の強化|이번 성장|Mejoras|Melhorias|Bonus|Upgrades|Peningkatan
保存返回|Save & back|保存して戻る|저장 후 뒤로|Guardar|Salvar|Enregistrer|Speichern|Simpan
返回|Back|戻る|뒤로|Volver|Voltar|Retour|Zurück|Kembali
关闭|Close|閉じる|닫기|Cerrar|Fechar|Fermer|Schließen|Tutup
试玩首页|Home|ホーム|홈|Inicio|Início|Accueil|Start|Beranda
返回首页|Home|ホーム|홈|Inicio|Início|Accueil|Start|Beranda
再来一局|Retry|再挑戦|다시 도전|Otra vez|De novo|Rejouer|Nochmal|Ulangi
装备图鉴|Gear|装備図鑑|장비 도감|Equipo|Itens|Arsenal|Ausrüstung|Peralatan
本局战绩|Result|今回の戦績|전투 결과|Resultado|Resultado|Résultat|Ergebnis|Hasil
保存战绩图片 / 分享|Save or share|戦績を保存・共有|저장 및 공유|Guardar o compartir|Salvar / compartilhar|Sauver / partager|Speichern / Teilen|Simpan / bagikan
排行榜|Rankings|ランキング|순위|Clasificación|Ranking|Classement|Rangliste|Peringkat
本机排行|Scores|端末順位|기기 순위|Récords|Placar|Scores|Rekorde|Skor
全球排行榜|Global ranking|世界ランキング|전체 순위|Ranking mundial|Ranking global|Classement mondial|Weltrangliste|Peringkat global
本周排行榜|Weekly ranking|週間ランキング|주간 순위|Ranking semanal|Ranking semanal|Classement hebdo|Wochenrangliste|Peringkat mingguan
输入昵称|Enter name|名前を入力|닉네임 입력|Apodo|Apelido|Pseudo|Spielername|Nama
修改昵称|Edit name|名前を変更|닉네임 수정|Editar nombre|Editar nome|Modifier le nom|Name ändern|Ubah nama
玩家档案|Player|プロフィール|프로필|Jugador|Perfil|Profil|Profil|Pemain
保存|Save|保存|저장|Guardar|Salvar|Enregistrer|Speichern|Simpan
保存图片|Save image|画像を保存|이미지 저장|Guardar imagen|Salvar imagem|Enregistrer|Bild speichern|Simpan gambar
系统分享|Share|共有|공유|Compartir|Compartilhar|Partager|Teilen|Bagikan
复制战绩和链接|Copy score & link|戦績とリンクをコピー|점수와 링크 복사|Copiar enlace|Copiar link|Copier le lien|Link kopieren|Salin tautan
返回游戏|Back to game|ゲームに戻る|게임으로|Volver al juego|Voltar ao jogo|Retour au jeu|Zum Spiel|Kembali
访客战绩|Guest|ゲスト|게스트|Invitado|Visitante|Invité|Gast|Tamu
本局分数|Score|スコア|점수|Puntos|Pontos|Score|Punkte|Skor
最高战斗分|Best score|最高点|최고 점수|Récord|Recorde|Record|Rekord|Skor terbaik
刷新纪录|New best|新記録|신기록|Nuevo récord|Novo recorde|Record|Rekord|Rekor baru
精准过门|Perfect gates|正確な通過|정밀 통과|Portales perfectos|Portais perfeitos|Portes parfaites|Perfekte Tore|Gerbang sempurna
击破|Kills|撃破|처치|Bajas|Abates|K.-O.|Treffer|Kalahkan
首领|Boss|ボス|보스|Jefe|Chefe|Boss|Boss|Bos
最高连击|Best combo|最大コンボ|최고 콤보|Mejor combo|Maior combo|Meilleur combo|Beste Serie|Kombo terbaik
极限闪避|Close dodges|回避成功|아슬한 회피|Esquivas|Esquivas|Esquives|Ausweichen|Hindaran
积分|Credits|ポイント|포인트|Créditos|Créditos|Crédits|Credits|Kredit
升级|Upgrade|強化|강화|Mejorar|Melhorar|Améliorer|Verbessern|Tingkatkan
已满级|Max|最大|최대|Máx.|Máx.|Max|Max|Maks
起始弹量|Starting shots|初期弾数|시작 탄 수|Disparos iniciales|Tiros iniciais|Tirs initiaux|Startschüsse|Peluru awal
队长生命|Captain HP|隊長の体力|대장 체력|Vida inicial|Vida inicial|PV de départ|Start-LP|HP awal
基础火力|Base power|基礎威力|기본 위력|Potencia base|Poder base|Puissance|Basiskraft|Daya awal
初始装甲|Starting armor|初期装甲|시작 장갑|Armadura inicial|Armadura inicial|Armure initiale|Startpanzerung|Armor awal
支援储能|Support energy|支援エネルギー|지원 에너지|Energía|Energia|Énergie|Energie|Energi
主武器|Primary|主武器|주무기|Principal|Principal|Principale|Primär|Utama
主枪|Primary|主武器|주무기|Principal|Principal|Principale|Primär|Utama
副武器|Sidearm|副武器|보조 무기|Secundaria|Secundária|Secondaire|Sekundär|Sekunder
副武|Sidearm|副武器|보조 무기|Secundaria|Secundária|Secondaire|Sekundär|Sekunder
士兵|Squad|部隊|분대|Escuadrón|Tropa|Escouade|Trupp|Pasukan
机甲|Mech|メカ|기갑|Meca|Meca|Méca|Mech|Mecha
召唤物|Allies|召喚|소환|Aliados|Aliados|Alliés|Begleiter|Sekutu
召唤|Summon|召喚|소환|Invocar|Invocar|Invocation|Rufen|Panggil
空中支援|Air support|航空支援|공중 지원|Apoyo aéreo|Apoio aéreo|Appui aérien|Lufthilfe|Bantuan udara
火力支援|Support|支援|지원|Apoyo|Apoio|Appui|Hilfe|Bantuan
支援|Support|支援|지원|Apoyo|Apoio|Appui|Hilfe|Bantuan
生命|HP|体力|체력|Vida|Vida|PV|LP|HP
生命上限|Max HP|最大体力|최대 체력|Vida máx.|Vida máx.|PV max|Max. LP|HP maks
恢复生命|Heal|回復|회복|Curar|Curar|Soin|Heilen|Pulih
子弹|Shots|弾数|탄 수|Tiros|Tiros|Tirs|Schüsse|Peluru
威力|Power|威力|위력|Potencia|Poder|Force|Stärke|Daya
射速|Fire rate|連射速度|연사 속도|Cadencia|Cadência|Cadence|Feuerrate|Laju
射程|Range|射程|사거리|Alcance|Alcance|Portée|Reichweite|Jarak
弹射|Bounce|跳弾|도탄|Rebote|Ricochete|Rebond|Abprall|Pantul
护甲|Armor|装甲|장갑|Armadura|Armadura|Armure|Panzerung|Armor
装甲|Armor|装甲|장갑|Armadura|Armadura|Armure|Panzerung|Armor
军团威力|Squad power|部隊威力|분대 위력|Poder del grupo|Poder da tropa|Force équipe|Truppstärke|Daya pasukan
士兵弹量|Squad shots|部隊弾数|분대 탄 수|Tiros del grupo|Tiros da tropa|Tirs équipe|Truppschüsse|Peluru tim
全军晋阶|Rank up|昇格|승급|Ascenso|Promoção|Promotion|Aufstieg|Naik pangkat
强化|Boost|強化|강화|Mejora|Melhoria|Bonus|Bonus|Perkuat
装备|Gear|装備|장비|Equipo|Itens|Arme|Ausrüstung|Peralatan
护盾|Shield|シールド|보호막|Escudo|Escudo|Bouclier|Schild|Perisai
核心|Core|コア|코어|Núcleo|Núcleo|Noyau|Kern|Inti
补给|Supply|補給|보급|Suministro|Suprimento|Ravitaillement|Vorrat|Pasokan
就绪|Ready|準備完了|준비|Listo|Pronto|Prêt|Bereit|Siap
我|ME|自分|나|YO|EU|MOI|ICH|AKU
重装|Heavy|重装|중장|Pesado|Pesado|Lourd|Schwer|Berat
超频|Overdrive|加速|가속|Impulso|Impulso|Turbo|Turbo|Turbo
战技|Skill|スキル|기술|Técnica|Técnica|Technique|Fähigkeit|Skill
觉醒|Awaken|覚醒|각성|Despertar|Despertar|Éveil|Erwachen|Bangkit
同系满 3 点，自动觉醒|3 points to awaken|同系3点で覚醒|같은 계열 3점으로 각성|3 puntos para despertar|Desperte com 3 pontos|Éveil à 3 points|3 Punkte für Erwachen|3 poin untuk bangkit
强化门 +1　·　宝箱卡 +2　·　本局唯一|Gate +1 · Card +2 · One skill|門 +1・カード +2・一つ限定|문 +1 · 카드 +2 · 한 개|Portal +1 · Carta +2|Portal +1 · Carta +2|Porte +1 · Carte +2|Tor +1 · Karte +2|Gerbang +1 · Kartu +2
首领宝箱|Boss chest|ボスの宝箱|보스 상자|Cofre del jefe|Baú do chefe|Coffre du boss|Boss-Truhe|Peti bos
选择一项强化|Choose an upgrade|強化を1つ選択|강화 하나 선택|Elige una mejora|Escolha uma melhoria|Choisir un bonus|Upgrade wählen|Pilih satu
选择|Pick|選択|선택|Elegir|Escolher|Choisir|Wählen|Pilih
获得|Get|獲得|획득|Obtener|Obter|Obtenir|Holen|Ambil
进化|Evolve|進化|진화|Evolución|Evoluir|Évolution|Entwickeln|Evolusi
融合|Fusion|融合|융합|Fusión|Fusão|Fusion|Fusion|Gabung
定型|Equip|装備|장착|Equipar|Equipar|Équiper|Anlegen|Pakai
增幅|Amplify|増幅|증폭|Amplificar|Ampliar|Amplifier|Verstärken|Perkuat
升级卡|Upgrade|強化|강화|Mejora|Melhoria|Bonus|Bonus|Tingkatkan
换一批|Reroll|再抽選|다시 뽑기|Cambiar|Trocar|Relancer|Neu ziehen|Acak
刷新|Reroll|更新|갱신|Renovar|Trocar|Relancer|Neu|Acak
保存后返回|Save & exit|保存して戻る|저장 후 종료|Guardar y salir|Salvar e sair|Sauver et quitter|Speichern|Simpan
破阵|Breach|突破|돌파|Ruptura|Ruptura|Percée|Durchbruch|Terobos
同系连过 3 门 · 躲重装|3 gates in one line · Dodge heavies|同系の門を3回・重装を回避|같은 문 3개 · 중장 회피|3 del mismo tipo · Esquiva|3 do mesmo tipo · Desvie|3 mêmes portes · Esquivez|3 gleiche Tore · Ausweichen|3 jenis sama · Hindari
破阵满级 · 火力全开|Breach at max power|突破力最大|돌파 최대|Potencia máxima|Potência máxima|Force maximale|Maximale Kraft|Daya maksimal
车锁|Locks|錠|잠금|Cierres|Travas|Verrous|Riegel|Kunci
护锁车|Escort|護衛車|호위차|Escolta|Escolta|Garde|Wache|Penjaga
← 对准左侧护锁车|← Line up with escort|← 左の護衛に合わせる|← 호위차 조준|← Apunta a la escolta|← Mire na escolta|← Visez la garde|← Wache anvisieren|← Bidik penjaga
稳住破盾|Hold to break|停止して解除|멈춰서 해제|Mantén posición|Mantenha|Tenez|Halten|Tahan
集火护锁车|Focus the escort|護衛を倒せ|호위차 집중|Ataca la escolta|Ataque a escolta|Visez la garde|Wache besiegen|Serang penjaga
下一辆护锁车|Next escort
下辆护锁车|Escort in|次の護衛|다음 호위차|Escolta en|Escolta em|Garde à|Wache in|Penjaga
右移对准金锁 →|Shoot lock →|右の錠を狙え →|오른쪽 잠금 →|Cierre →|Trava →|Verrou →|Riegel →|Kunci →
先过门强化|Take a gate|門を通過|문 통과|Cruza el portal|Passe pelo portal|Passez la porte|Tor wählen|Pilih gerbang
保持右侧 · 正在拆锁|Hold right|右を維持|오른쪽 유지|Mantén derecha|Fique à direita|Restez à droite|Rechts halten|Tahan kanan
列车已接管|Captured|奪取成功|탈취 성공|Capturado|Capturado|Train pris|Erobert|Direbut
向右拖过接驳桥 →|Board on right →|右に乗り移る →|오른쪽 탑승 →|Sube a la derecha →|Embarque à direita →|Montez à droite →|Rechts einsteigen →|Naik di kanan →
登车|Board|乗車|탑승|Sube|Embarque|Montez|Einsteigen|Naik
登车中|Boarding|乗車中|탑승 중|Subiendo|Embarcando|En route|Einstieg|Naik
全队跟上 · 转入车顶|Move to roof|屋根へ|지붕으로|Al techo|Para o teto|Sur le toit|Zum Dach|Ke atap
向右移动登车，战斗才会开始|Move right to board|右に移動して開始|오른쪽으로 이동|Ve a la derecha|Vá à direita|Allez à droite|Nach rechts|Geser kanan
电芯|Cells|電池|전지|Celdas|Células|Cellules|Zellen|Sel
窃能者|Thief|強奪兵|도둑|Ladrón|Ladrão|Voleur|Dieb|Pencuri
右移保护电芯 →|Save right →|右を守る →|오른쪽 방어 →|Defiende →|Defenda →|Défendez →|Rechts sichern →|Jaga kanan →
← 左移保护电芯|← Save left|← 左を守る|← 왼쪽 방어|← Defiende|← Defenda|← Défendez|← Links sichern|← Jaga kiri
守住位置 · 击破窃能者|Hold on thief|強奪兵を倒せ|도둑 처치|Ataca al ladrón|Ataque o ladrão|Visez le voleur|Dieb besiegen|Hajar pencuri
下一站|Next|次|다음|Siguiente|Próximo|Suite|Nächste|Berikut
稳住接通道岔|Hold switch|停止して接続|멈춰 연결|Mantén|Mantenha|Tenez|Halten|Tahan
← 左侧接通|← Left switch|← 左へ|← 왼쪽|← Izquierda|← Esquerda|← Gauche|← Links|← Kiri
向右接通 →|Right switch →|右へ →|오른쪽 →|Derecha →|Direita →|Droite →|Rechts →|Kanan →
回中间接通|Hold center|中央で停止|중앙 유지|Al centro|Centro|Au centre|Mitte halten|Tahan tengah
撞盾|Ram|突撃|충돌|Choque|Choque|Impact|Rammen|Tabrak
拉紧|Pull|引く|당겨|Tira|Puxe|Tirez|Ziehen|Tarik
稳住|Hold|停止|유지|Mantén|Segure|Tenez|Halten|Tahan
冲到这里|Rush here|ここへ|여기로|Aquí|Aqui|Ici|Hierher|Ke sini
先停在左内圈|Hold inner left|左内側で停止|왼쪽 안쪽 유지|Izq. interior|Esq. interna|Intérieur gauche|Innen links|Kiri dalam
← 左侧拉紧|← Pull left|← 左へ|← 왼쪽|← Izquierda|← Esquerda|← Gauche|← Links|← Kiri
右侧拉紧 →|Pull right →|右へ →|오른쪽 →|Derecha →|Direita →|Droite →|Rechts →|Kanan →
中间稳住|Hold center|中央で停止|중앙 유지|Centro|Centro|Au centre|Mitte halten|Tahan tengah
← 冲向左边|← Dash left|← 左へ急げ|← 왼쪽 돌진|← Izquierda|← Esquerda|← Gauche|← Links|← Kiri
冲向右边 →|Dash right →|右へ急げ →|오른쪽 돌진 →|Derecha →|Direita →|Droite →|Rechts →|Kanan →
突围|Breakout|突破|돌파|Escapa|Ruptura|Percée|Ausbruch|Terobos
守住|Hold|防衛|방어|Resiste|Resista|Tenez|Halten|Tahan
清剿援军|Clear reinforcements|増援を倒す|지원군 격파|Elimina refuerzos|Derrote reforços|Détruisez les renforts|Verstärkung besiegen|Kalahkan bantuan
横风向右 →|Gust →|横風 →|횡풍 →|Viento →|Vento →|Vent →|Wind →|Angin →
← 横风向左|← Gust|← 横風|← 횡풍|← Viento|← Vento|← Vent|← Wind|← Angin
向右躲 →|Dodge →|右に回避 →|회피 →|Esquiva →|Desvie →|Esquive →|Ausweichen →|Hindari →
← 向左躲|← Dodge|← 左に回避|← 회피|← Esquiva|← Desvie|← Esquive|← Ausweichen|← Hindari
已避开|Safe|安全|안전|A salvo|Seguro|À l’abri|Sicher|Aman
来弹|Incoming|着弾|탄환|Alerta|Alerta|Alerte|Alarm|Awas
必杀|Lethal|必殺|즉사|Letal|Letal|Fatal|Tödlich|Fatal
左门|Left|左|왼쪽|Izq.|Esq.|Gauche|Links|Kiri
右门|Right|右|오른쪽|Der.|Dir.|Droite|Rechts|Kanan
分|pts|点|점|pts|pts|pts|Pkt.|poin
秒|s|秒|초|s|s|s|s|d
左|Left|左|왼쪽|Izq.|Esq.|Gauche|Links|Kiri
右|Right|右|오른쪽|Der.|Dir.|Droite|Rechts|Kanan
已锁定|Locked|ロック|고정|Fijado|Travado|Verrouillé|Erfasst|Terkunci
补给空投|Supply drop|空中補給|보급 투하|Suministros|Suprimentos|Parachutage|Abwurf|Bantuan
补给接力|Relay|補給リレー|보급 릴레이|Relevo|Revezamento|Relais|Staffel|Estafet
向右接取 →|Collect →|右へ →|획득 →|Recoge →|Pegue →|Prenez →|Nehmen →|Ambil →
← 向左接取|← Collect|← 左へ|← 획득|← Recoge|← Pegue|← Prenez|← Nehmen|← Ambil
保持站位|Hold|停止|유지|Mantén|Mantenha|Tenez|Halten|Tahan
← 左移破盾|← Break shield|← 盾を破る|← 방패 파괴|← Rompe|← Rompa|← Brisez|← Schildbruch|← Hancurkan
右移破盾 →|Break shield →|盾を破る →|방패 파괴 →|Rompe →|Rompa →|Brisez →|Schildbruch →|Hancurkan →
01 完整开局　·　05+ 本地跳关试玩|01 Full run · 05+ Practice|01 最初から・05以降は練習|01 처음부터 · 05+ 연습|01 Inicio · 05+ Práctica|01 Início · 05+ Treino|01 Début · 05+ Entraînement|01 Start · 05+ Übung|01 Awal · 05+ Latihan
左右移动选门　·　自动射击|Move to a gate · Auto-fire|左右で門を選ぶ・自動射撃|좌우로 문 선택 · 자동 공격|Elige un portal · Auto|Escolha o portal · Auto|Choisis une porte · Auto|Tor wählen · Autofeuer|Pilih gerbang · Otomatis
左路|Left|左|왼쪽|Izq.|Esq.|Gauche|Links|Kiri
右路|Right|右|오른쪽|Der.|Dir.|Droite|Rechts|Kanan
同系满 3 点自动觉醒　门 +1 / 卡 +2|Awaken at 3 points · Gate +1 / Card +2|3点で覚醒・門 +1 / カード +2|3점 각성 · 문 +1 / 카드 +2|Despierta con 3 puntos · Portal +1 / Carta +2|3 pontos · Portal +1 / Carta +2|Éveil à 3 points · Porte +1 / Carte +2|3 Punkte · Tor +1 / Karte +2|3 poin · Gerbang +1 / Kartu +2
连续三道门选择同系强化，叠加破阵。改选其他路线不会扣掉已获得的层数。|Take three matching gates in a row to gain a breach stack. Switching paths keeps completed stacks.|同系の門を3連続で通ると突破力が上がる。獲得済みの段階は残る。|같은 계열 문을 3번 연속 통과하면 돌파가 올라갑니다. 쌓은 단계는 유지됩니다.|Tres portales iguales seguidos mejoran la ruptura. Conservas los niveles al cambiar.|Três portais iguais seguidos dão ruptura. Os níveis ficam mesmo ao trocar.|Trois portes identiques de suite augmentent la percée. Les niveaux acquis restent.|Drei gleiche Tore in Folge stärken den Durchbruch. Erreichte Stufen bleiben.|Pilih 3 gerbang sejenis berturut-turut. Tingkat yang didapat tetap ada.
左移对准护锁车，破盾并击败精英，再靠右拆锁。全程六组。|Hold left to break the escort shield. Defeat it, then move right to open the lock. Repeat six times.|左で護衛の盾を破り、倒して右で解錠。全部で6回。|왼쪽에서 호위차의 방패를 깨고 처치한 뒤 오른쪽 잠금을 해제합니다. 총 6회.|Rompe el escudo de la izquierda y derrota al guardia. Abre a la derecha. Seis veces.|Vença a guarda à esquerda e abra a trava à direita. Repita 6 vezes.|Brisez le bouclier à gauche et battez la garde. Ouvrez à droite. Six fois.|Links den Schild und die Eskorte besiegen, dann rechts öffnen. Sechsmal.|Kalahkan pengawal di kiri lalu buka kunci kanan. Ulangi 6 kali.
向右过桥，守住六枚电芯中的四枚。错过可以追回。|Board on the right. Save four of six cells. Lost cells can be recovered.|右から乗車し、電池6個のうち4個を守る。取り戻しも可能。|오른쪽으로 탑승하고 전지 6개 중 4개를 지키세요. 회수도 가능합니다.|Sube por la derecha y salva 4 de 6 celdas. Puedes recuperarlas.|Suba pela direita e salve 4 de 6 células. Pode recuperá-las.|Montez à droite. Sauvez 4 cellules sur 6. Un rattrapage est possible.|Rechts aufsteigen, 4 von 6 Zellen retten. Verlorene Zellen sind zurückholbar.|Naik di kanan. Lindungi 4 dari 6 sel. Sel yang hilang bisa direbut kembali.
先接通左、右、中三个道岔。拉车撞盾三次，按光圈提示停稳或换边。|Link left, right, then center. Ram three shields. Stop at each glowing ring before crossing.|左、右、中央の順で接続。光る輪で止まり、3回突撃する。|왼쪽, 오른쪽, 중앙 순으로 연결하고 빛나는 원에서 멈춘 뒤 방패를 3번 들이받으세요.|Activa izquierda, derecha y centro. Para en los aros y embiste 3 veces.|Ative esquerda, direita e centro. Pare nos aros e ataque 3 vezes.|Activez gauche, droite et centre. Arrêtez-vous dans les cercles et foncez 3 fois.|Links, rechts, Mitte verbinden. Im Ring halten und dreimal rammen.|Hubungkan kiri, kanan, tengah. Berhenti di lingkaran lalu tabrak 3 kali.
完成任务和 19 道门后，还要守住 30 秒并击破 90 名援军。|Finish the mission and 19 gates. Survive 30 seconds and defeat 90 reinforcements.|任務と19の門の後、30秒守り90体撃破。|임무와 문 19개 후 30초 동안 버티고 90명 처치.|Tras 19 portales y la misión, resiste 30 s y derrota a 90.|Após a missão e 19 portais, resista 30 s e derrote 90.|Après la mission et 19 portes, tenez 30 s et éliminez 90 ennemis.|Nach Auftrag und 19 Toren noch 30 s halten und 90 Gegner besiegen.|Setelah misi dan 19 gerbang, bertahan 30 d dan kalahkan 90 musuh.
列车关同系满 3 点自动觉醒。门 +1，卡 +2，5 和 7 点强化，选卡后技能保留。|Train stages grant one skill at 3 points. Gates +1, cards +2. Upgrade at 5 and 7 points. The skill persists.|列車区間は同系3点で覚醒。門+1、カード+2、5点と7点で強化。|열차 구간은 같은 계열 3점에서 각성. 문 +1, 카드 +2. 5점과 7점에서 강화.|Tren: 3 puntos despiertan una habilidad. Portal +1, carta +2. Mejora a 5 y 7.|No trem, 3 pontos despertam a habilidade. Portal +1, carta +2. Melhora em 5 e 7.|Éveil à 3 points dans le train. Porte +1, carte +2. Bonus à 5 et 7.|Im Zug Fähigkeit ab 3 Punkten. Tor +1, Karte +2. Stärker bei 5 und 7.|Di kereta, 3 poin membuka skill. Gerbang +1, kartu +2. Naik di 5 dan 7.
从第 9 关起完成沿途悬赏，每三次额外获得星核和支援。跳关试玩成绩不入榜。|From stage 9, every 3 contracts grant a core and support. Practice runs are unranked.|第9区から任務3回でコアと支援。練習はランキング対象外。|9구역부터 임무 3회마다 코어와 지원. 연습은 순위 제외.|Desde la fase 9, cada 3 contratos dan núcleo y apoyo. La práctica no puntúa.|Da fase 9 em diante, 3 contratos dão núcleo e apoio. Treino sem ranking.|Dès la zone 9, 3 contrats donnent un noyau et un appui. Entraînement hors classement.|Ab 9 geben 3 Aufträge Kern und Hilfe. Übung zählt nicht.|Mulai area 9, 3 kontrak memberi inti dan bantuan. Latihan tidak masuk peringkat.
夺车|Hijack|列車奪取|열차 탈취|Asalto|Assalto|Assaut|Übernahme|Rebut
等待首次成绩|No scores yet|まだ記録なし|기록 없음|Sin resultados|Sem placar|Aucun score|Keine Punkte|Belum ada skor
分享|Share|共有|공유|Compartir|Compartilhar|Partager|Teilen|Bagikan
分享本局战绩|Share your run|戦績を共有|결과 공유|Compartir|Compartilhar|Partager|Teilen|Bagikan
巅峰冠军|Champion|優勝|우승|Campeón|Campeão|Champion|Sieger|Juara
荣耀亚军|Runner-up
勇毅季军|Third place
行进|Distance
击破首领|Bosses
专精|Mastery
触碰|Touch
夺取列车|Train heist
车顶攻防|Rooftop
破盾决战|Rail assault
空袭|Air raid
首次选定主枪，之后同款强化、异款融合|Same gear upgrades. Different gear combines.
红色路障，绕开或使用支援摧毁|Dodge the barrier or call support
自动觉醒|Awakening
连胜|Streak
三连射|Triple shot
双连射|Double shot
扇形散射|Fan
贯穿弹|Pierce
连锁电弧|Chain
范围爆炸|Blast
交叉双束|Crossfire
追踪弹|Homing
冰冻穿透|Frost pierce
追加|Extra
弹效|Ammo
弹药效果|Ammo
弹种|Ammo
弹|Ammo
兵种|Unit
小队|Squad
伙伴|Ally
烈焰|Fire
冰霜|Frost
电弧|Arc
伙伴火力|Ally power
双重悬赏|Double contract
组合任务|Combo mission
芯片|Chip
极限远征|Endurance
先碰金星|Touch star
保持蓄盾|Hold shield
自动瞄准|Aim assist
装甲车|Armored van
星轨|Star rail
方向|Lane
充满|Full
破盾|Break shield
道岔接通|Connected
已到位|Ready
落点|Impact
瞄准辅助|Aim assist
同系每过 3 门|Match 3 gates
连续同系 3 门|Match 3 gates
同系连过 3 门|Match 3 gates
本技基础威力|Base power
选一种进化，或拿另一项强化|Choose an evolution or upgrade
选强化 · 同时获得芯片|Choose an upgrade + chip
维持|Maintain
基础|Basic
加入|Join
载入|Load
调整|Adjust
重击|Smash
撞击|Ram
机甲冲击|Mech slam
医疗|Medic
兵力|Troops
空投|Supply
补满队伍，多余士兵计入训练|Fill the squad, train with extras
立即结束冷却，能量回满|Reset cooldown and refill energy
已有装备|Owned gear
秒后可用|s until ready
增援 5 人|Squad +5
登车成功|On board
沿途|Ahead
军阶|Rank
破甲解除|Armor restored
主动|Active
觉醒中|Awakening
警告|Warning
精准|Perfect
靠近自动拾取|Move close to collect
攻击|Attack
连锁|Chain
射击|Shoot
过关|Clear
移动|Move
信号|Signal
兑付|Redeem
首领击破|Boss down
控制|Control
补甲|Repair
复苏|Revive
回血|Heal
回左路|Back left
回右路|Back right
漏敌会积压|Enemies are slipping through
击破同侧敌人可减压|Clear enemies on the same side
单人|Solo
积分不足|Not enough credits
支援充满|Support ready
空袭预警|Air raid
左右移动|Move sideways
点击|Tap
关卡|Stage
无尽|Endless
阻挡|Block
冲锋|Charge
标记|Mark
支援冷却|Support cooldown
车头易主|Captured
下一战|Next
资料|Info
阵容|Squad
按空格|Space
额外获得|Bonus
冲刺|Sprint
横扫|Sweep
冰冻|Freezing
终阶|Final tier
召唤强化|Ally power
装备强化|Gear upgrade
支援物资|Support box
满编|Full
连续|Chain
第|No.
首领护盾解除中|Shield dropping
每 5 轮追加贯穿光束|Piercing ray every 5 volleys
拾取宝箱后增援 6 人，两翼定期冲锋|6 troops per chest plus wing charges
每次震荡向左右扩散冲击|Slams hit both flanks
伙伴出击附带连锁电弧|Allies fire chain lightning
副武器追加双向飞盘|Extra discs on both sides
局部轰炸拦截远处敌弹，载荷可强化破核伤害|Intercept shots and damage cores
生命脉冲回血并追加破核伤害，进化后闪避重击可恢复已损生命的 6%|Heal on pulse. Dodge heavy hits to restore 6% lost HP.
七曜棱镜|Solar Prism
恒星风暴|Solar Storm
千骑破阵|Rider Charge
永冻堡垒|Ice Citadel
天罚雷神|Storm Titan
双星引擎|Twin Star Engine
赤焰双生|Twin Flames
群狼夜行|Night Hunt
月蚀星环|Eclipse Ring
天网封锁|Sky Net
北斗天阵|Star Array
极光舰队|Aurora Fleet
常青之盾|Verdant Shield
不屈之心|Defiant Heart
聚光棱芯|Prism Core
贯日长虹|Solar Ray
多束会合，沿瞄准线持续贯穿|Sustained piercing beam
远征军旗|Banner
双翼军团|Twin Wings
左右先锋自主冲锋，向中路合击|Flanks rush the center
重装引擎|Steel Drive
撼地巨神|Titan
双拳震荡后在脚下叠出冲击环|Shock ring after punches
万兽之契|Beast Pact
吞星巨兽|Star Eater
伙伴合击，巨兽踏入敌阵并喷出火焰|Blazing joint strike
飞轮匣|Disc Case
月蚀列阵|Eclipse
双翼自瞄旋刃停留在目标处绞击|Homing blades
信标矩阵|Beacon
天幕舰队|Sky Fleet
两翼战机扫过敌阵，中心追加落星|Twin jets and falling stars
血潮之心|Life Core
不灭脉冲|Pulse
生命高于 68% 时震荡增强，每击破 24 人回血|Stronger above 68% HP, heal per 24 kills
弧闪|Arc
定星|Lock
跃迁|Jump
回天|Return
霜猎|Hunt
天火|Comet
回响|Echo
棱盾|Wall
星潮|Tide
跨越中线放出双刃|Cross center to cast blades
稳住 1 秒贯穿强敌|Hold 1s to pierce
精准过门引发震波|Perfect gate pulse
闪避重击反射雷电|Dodge to counter
击破精英冻结敌群|Freeze on elite kill
手动支援追加陨火|Support drops comets
收集物资引发涡流|Loot triggers a vortex
护甲挡伤反射光刃|Armor loss casts a wall
连击百次触发风暴|Combo calls a storm
跨越左右两侧时交叉斩击|Cross the lane for twin slashes
停稳瞄准约一秒，射出长束光矛|Hold still for a piercing ray
精准过门在前方释放两段冲击|Perfect gates send out shockwaves
躲开破甲重击后向强敌反击|Dodge heavy hits for lightning
击破精英或护盾核心，冻结前方敌群|Elite kills freeze and pierce
手动呼叫支援时，追加两轮陨火|Support adds two meteor waves
取得空投、补给箱或星核时牵制前方敌人|Supply drops and cores trigger a vortex
护甲消耗时产生反击光墙|Armor loss creates a counter wall
每达成 100 连击触发雷暴|Each 100-hit combo calls lightning
王牌芯片 · 首领弱点|Boss weak points
追光航线 · 追猎芯片|Hunt chips
首领残影 · 双芯连携|Echoes and combos
破译阵列 · 战场回收|Cipher and recovery
双影夹击 · 反应装甲|Twin echoes
折返突围 · 连击风暴|Combo storms
天顶共鸣 · 双重奥义|Double skill
回环 · 闪避返能|Dodge recharge
伴星 · 精英触发援护|Elite assist
星轨 · 三芯连携|Triple link
远征 · 完成悬赏刷新支援|Contract recharge
极昼 · 弱点回响|Faster weak points
极光 · 合击后再充能|Combo recharge
火雨将至，寻找绿色通道|Find the green lane|緑の通路へ|초록 통로로|Busca el paso verde|Ache a faixa verde|Voie verte|Grüne Spur suchen|Cari jalur hijau
步兵推进，后半段有快袭与重装|Fast enemies and armor ahead
正面壁盾减伤，横移至侧面集火|Flank shielded enemies
飞行编队横扫，能量弹交错落下|Dodge incoming air strikes
紫色裂巢倒下后放出两只幼体|Purple pods release two enemies
绿色修复机治疗同排敌人|Focus green repair drones|緑の修理機を狙う|초록 수리기 격파|Ataca al reparador|Ataque o reparador|Visez le réparateur|Reparaturdrohne treffen|Bidik drone hijau
远处的轰炸机会发射扇形弹幕|Bombers fire in a fan
黄色冲锋兽在中段突然加速|Yellow units accelerate
猎手追随横移，抵近后锁定方向|Hunters track your movement
壁盾与治疗协作，轰炸机从侧面切入|Flanking bombers and shielded units
中继机持续投放增援，优先击破|Destroy carriers to stop reinforcements
解锁|Unlock
已解锁|Unlocked
首次进化|Evolution
共鸣|Resonance
传说装备|Legendary gear
终极形态|Final form
神话技|Mythic skill
星核裂隙|Star rift
二次觉醒|Second awakening
超限|Overdrive
伙伴和装备能叠加，重复获得就升级|Duplicate gear upgrades. Allies stack.|仲間と装備は重ねて強化|장비와 동료 중첩 가능|El equipo se acumula|Equipamentos acumulam|Équipement cumulable|Ausrüstung stapelbar|Efek dapat ditumpuk
反攻时刻　超频 6 秒 · 支援已就绪|Counterattack · 6s overdrive
前方出现破甲重击　护甲只能减伤|Heavy hits pierce armor
交错重击　躲过第一处，再看下一处|Dodge the first strike, then the next
首领扫荡　横移进入绿色通道|Enter the green lane
对准红门持续射击，减号可变加号，除号可变乘号|Stay aligned to reverse a red gate
横移对准橙色护盾核心|Line up with orange cores
开场贯穿　射速提高|Piercing shots at high speed
超频中　射速提高|Overdrive · Faster fire
上限和当前生命|Max and current HP
对准射击|Aim
护甲格挡|Block
下一目标|Next goal
新纪录|New best
补给回收|Supply
附加|Bonus
每击破|Kills
个敌人，超频并获得 1 积分|for overdrive and 1 credit
路坚守|Hold
或清掉该侧|or clear this flank
名敌兵|enemies
路漏敌较多|Overrun
击破该侧敌人减压|Defend this side
战斗纪念|Run record
先碰|Collect
前方中段会出现破甲重击，记得躲开红区|Dodge the red lanes. Heavy strikes pierce armor.
前方有连续空袭和首领增援|Raids and reinforcements ahead
前方精英集结，留意连续预警|Elite wave. Watch for chained attacks.
反攻奖励　额外回复 16% 生命 · 支援充满 · 超频 6 秒|Heal 16%, full support and 6s overdrive
隐藏装备|Secret gear
门中精准通过 3 道|gates, 3 perfect
拆锁|Locks|錠|잠금|Cierres|Travas|Verrous|Riegel|Kunci
对准护锁车 →|Escort →|護衛へ →|호위차 →|Escolta →|Escolta →|Garde →|Wache →|Penjaga →
跳关试玩不计排名|Unranked practice|練習は順位対象外|연습은 순위 제외|Práctica sin ranking|Treino sem ranking|Entraînement non classé|Übung ohne Rang|Latihan tanpa peringkat
点|pts
层|×
下一|Next
免费|Free|無料|무료|Gratis|Grátis|Gratuit|Gratis|Gratis
追加月刃|Moon blade
万解锁|× 10k · Unlock
主力|Primary
军团失守|Squad lost
机械军团突破防线|Enemy breakthrough
左翼护锁车 · 对准破盾|Focus the escort on the left
干扰解除 · 右移拆锁|Go right and open the lock
列车到手 · 护送突围|Train captured. Escort it.
最后防线 · 清剿援军|Hold and clear the wave
清剿|Clear
占领|Capture
进度|Progress
阵线|Line
受到|Taken
改装|Mod
生命不足|Low HP
打击|Strike
护甲只能减伤|Armor only reduces damage
沿路|Road
能源|Energy
锁定|Lock
加速|Boost
弹量|Shots
受击|Hit
未离开红区|Caught in danger
蓄盾追击|Shield counter
漏星追击|Missed star
能量弹|Bolt
遭到敌方能量弹冲击|Hit by enemy bolt
撞上了红色路障|Hit a barrier
未逆转|Not reversed
红门逆转|Reversal
侧翼|Flank
闪避重击|Dodge
首次支援|First support
追加任务|Bonus task
其他|Other
瞄准后|After aiming
多一层|Armor +1
队员归位|Squad back
返航|Return
路障|Barrier
冲撞|Rush
星核反攻|Core
星核 · 免费刷新|Free reroll
个人最高|Personal best
拾取宝箱|Open chest
反攻|Counter
回复生命|Heal
开启|Enable
上场|Deploy
备用|Reserve
当前战力|Power
对重装增伤|Heavy damage
即时生效|Instant
冷却|Cooldown
持续|Duration
等待宝箱进化|Evolve at chest
过门与技能|Gate and skill
列车关|Train
装上|Equip
分数|Score
攻击力|Power`;
	var Hf = `超频 +1积分|Boost +1 pt|加速 +1点|가속 +1점|Turbo +1 pt|Turbo +1 pt|Turbo +1 pt|Turbo +1 P.|Turbo +1
雁翼夹击|Wing pincer|雁行挟撃|쐐기 협공|Ataque en V|Ataque em V|Assaut en V|Keilangriff|Formasi V
阵形战技|Formation|陣形|진형|Formación|Formação|Formation|Formation|Formasi
横排展开为双翼，向同一目标交叉射击。|Fan out in a V and focus fire on one target.|V字に開いて一体に集中攻撃。|V자로 펼쳐 한 적을 집중 공격.|Forma una V y concentra el fuego.|Forme um V e foque um alvo.|Formez un V et visez la même cible.|Im Keil auf ein Ziel feuern.|Bentuk V dan fokus pada satu musuh.
横排 → 双翼　士兵伤害 +22%|V formation · Squad +22%|V字陣 · 部隊 +22%|V진형 · 분대 +22%|En V · Tropa +22%|Em V · Tropa +22%|En V · Troupe +22%|Keil · Trupp +22%|Pola V · Regu +22%
贯星齐射|Star volley|星貫射|별 일제사|Salva|Rajada|Salve|Sternsalve|Salvo
军团合围|Encircle|包囲陣|포위|Cerco|Cerco|Étau|Zange|Kepung
震地回响|Aftershock|地響き|여진|Réplica|Tremor|Séisme|Nachbeben|Gempa
协同狩猎|Pack hunt|群れ狩り|협동 사냥|Caza|Caçada|Meute|Treibjagd|Berburu
回旋交火|Crossfire|交差射撃|교차 사격|Cruce|Fogo duplo|Croisé|Kreuzfeuer|Silang
连续空投|Air relay|連続空爆|연속 공습|Relevo|Reforço|Relais|Luftstaffel|Serbuan
生机脉冲|Life pulse|生命波|생명 파동|Pulso|Pulso|Pouls|Lebenspuls|Denyut
支援空投造成震荡并充能。双修成型后，空袭留下由生命驱动的拦截带。|A supply pulse recharges energy. A focused pair adds an HP-powered barrier to airstrikes.
优先连携|Main combo|優先連携|주 연계|Combo|Combo|Combo|Hauptkombi|Kombo
蓄满齐射后，贯穿整列敌人|A charged volley pierces the entire column
步兵分两翼包围同一目标|Flank one target from both sides
移动蓄势，砸击追加地裂|Moving charges an extra quake on impact
伙伴追猎，扑向另一侧强敌|Allies leap across to hunt priority targets
交叉扫射后，飞刃沿原路返回|Blades double back after a crossfire burst
自动空袭后，另一侧追加轰炸|A second airstrike follows on the far side
健康时扩大震波，受伤后汲取生命|Wide pulse when healthy, healing when hurt
战地岔路|Fork ahead|分岐路|갈림길|Bifurcación|Bifurcação|Bifurcation|Abzweig|Persimpangan
← 增幅挑战　救援补给 →|← Boost trial · Resupply →|← 強化試練 · 補給 →|← 강화 도전 · 보급 →|← Potencia · Suministros →|← Potência · Suprimento →|← Défi · Secours →|← Angriff · Versorgung →|← Daya · Bantuan →
精准补给|Precision repair
回血补甲|Repair
累计强化|Total bonus
第六段起，专精士兵或主修副武器时，精准通过三道主副修强化门可回血补甲。|From stage six, focused squads and sidearm leads earn a repair for three centered matching gates.
强敌增伤|Elite DMG|強敵特効|강적 피해|Poder|Poder|Dégâts|Schaden|Serang
回复补盾|Recover|回復|회복|Curar|Curar|Soins|Heilen|Pulih
反制|Counter|反撃|반격|Contra|Contra|Riposte|Konter|Balas
触碰破甲|Touch to break|触れて破壊|닿아 파괴|Toca el sello|Toque o selo|Touchez|Berühren|Sentuh
停稳破甲|Hold to break|止まって破壊|멈춰 파괴|Mantén|Espere|Restez|Halten|Tahan
跟随破甲|Follow to break|追って破壊|따라가 파괴|Sigue|Siga|Suivez|Folgen|Ikuti
破甲 · 集火首领|Exposed · Focus fire|弱点露出 · 集中攻撃|노출 · 집중 공격|¡Al jefe!|Ataque o chefe|Feu ciblé|Feuer frei|Fokus bos
破甲 · 超频|Exposed · Boost
命中 · 拳套回收|Hit · Returning
猎标 · 本段对强敌 +25%|Marked · Elite damage +25%
补给 · 回血补甲，支援就绪|Repair · HP, armor & air ready
贯星靶场|Star range
对准靶心连续开火|Line up and keep firing
分翼夺旗|Two flags
左右夺旗，最后回中|Right, left, then center
蓄势震击|Quake charge
横移后在亮圈停稳|Stop in the bright ring
跃迁追捕|Blink hunt
追上巡游的机械兽|Follow the roaming beast
旋刃交接|Disc relay
跟随折返的飞刃|Track the returning blade
坐标引导|Target relay
依次点亮三处坐标|Light three beacons
脉冲回收|Pulse catch
接住向内收缩的光环|Catch both rings
救援护航|Escort
护送青色补给机|Escort the blue supply ship
遗失物资|Lost cargo
收回散落的物资|Collect the supplies
补给接力|Delivery
向另一侧转运补给|Carry supplies across
金色双箭头是主修，青色单箭头是副修|Gold chevrons lead · Cyan supports|金は主力、青は補助|금색 주력 · 청색 보조|Dorado principal · Azul secundario|Dourado principal · Azul secundário|Or principal · Cyan soutien|Gold Hauptpfad · Türkis Zusatz|Emas utama · Biru pendukung
专精加成|Mastery|熟練度|숙련도|Dominio|Maestria|Maîtrise|Meisterschaft|Keahlian
专精随同系投入增长。金色双箭头标出主修，青色单箭头标出副修。|Concentrate on one or two families. Gold chevrons mark your primary, cyan your secondary.
拾取雁翼夹击后才会变阵。人数不足时保持横排。|Only Wing pincer changes your formation. It takes at least two troops.
躲开首领招式后，按顺序接住青色光印。错过只会失去破甲机会。|After dodging, collect the teal seals to expose the boss. Missing a seal deals no damage.
精英|Elite
反制破甲|Break armor
重连中 · 操作暂存|Reconnecting · Saved
已连接 · 分段核验|Connected · Checking
刷新个人最高分|Personal best!
仅本机成绩 · 本局不上榜|Local score only|端末のみ|로컬 점수|Solo local|Só local|Local|Nur lokal|Lokal
维护中 · 操作暂存本机|Saved locally|端末に記録中|임시 저장|Guardado|Salvo|Enregistré|Gespeichert|Disimpan
镜像接力|Mirror relay
护送浮艇|Escort flight
封锁清剿|Blockade
蓄能弹射|Catapult
三点校准|Triangulate
风眼穿梭|Wind chase
折返猎杀|Bounce hunt
核心运输|Core haul
节拍脉冲|Sync pulse
环形封印|Seal ring
引力回收|Gravity well
连斩突围|Burst chain
双向运载|Round trip
星火共振|Starfire
无人区|Frontier
极光追击|Aurora
陨坑余火|Crater flare
燕尾穿心|Split tail
蛇环收束|Coil crush
双轨变道|Switchback
光镜反折|Reflection
蜂巢封口|Hive seal
猎影回身|Pursuit
冰川断面|Ice fault
雷索换极|Bolt shift
日轮逆行|Solar reversal
沙时回卷|Time sands
暗涌回潮|Undertow
织网倒刺|Barbed web
磁极过载|Overload
双棱分光|Split prism
钟摆回响|Pendulum
岚眼折跃|Eye of storm
幻影反扑|Phantom
碎岩通路|Rock corridor
声呐回波|Sonar
焰羽风切|Fire feather
裂隙合流|Rift merger
星隐残光|Starfall
虹桥重连|Rainbow bridge
破晓协奏|Dawn chorus
星阵|Star sigil
暗羽|Dusk
双轨|Rail
逐影|Shade
星丝|Star
岩壁|Rock
岚翼|Gale
赤潮|Tide
雷鸣|Volt
磁环|Flux
日蚀|Sol
棱光|Prism
烬羽|Ash
极冰|Ice
潮音|Echo
陨火|Fire
逆序|Reverse
追影|Hunt
使·|Agent ·
王·|Lord ·
主·|Prime ·
追影扑杀|Shadow leap
冰心圣域|Ice sanctuary
双极雷跃|Polar surge
逐日横扫|Solar sweep
逆时沙暴|Reverse storm
潮眼逆流|Undertow
星桥裂变|Star fracture
磁场倒置|Polarity shift
折光迷宫|Prism maze
三响摆锤|Three strikes
回旋风墙|Vortex wall
双重残像|Double echo
裂谷震波|Rift blast
深渊合鸣|Abyss echo
焚空折翼|Firestorm
渡界折返|Rift turn
星落无声|Silent star
极光折线|Polar zigzag
终焉四重奏|Final quartet
先引诱，锁定后撤离|Bait, then leave the lock
进中路，留在绿区蓄盾|Charge shield in the center
先左内，再右内|Inner left, then inner right
从左经中路移到右边|Left to center to right
诱导落沙，再撤至右侧|Bait sand, then move right
靠外，回中蓄盾，再散开|Edge, hold center, edge
右内起步，到左边接星再撤回右内|Right, catch left star, right
从最右横穿到最左|Right edge to left edge
双缝择一，转左内再回中|Gap, inner left, center
先中再左，回撤半格|Center, left edge, inner left
从右到左蓄盾，再转右内|Right, left shield, inner right
左侧引诱，锁定后转右内|Bait left, move inner right
中间起步，钻缝再靠右|Center, gap, right
右路蓄盾，回中蓄盾，再靠左|Hold right, hold center, left
左内穿到右侧，回中蓄盾|Inner left, right, hold center
先靠边，再左进右出|Edge, left, right
右内引诱，锁定后左侧蓄盾|Bait right, hold left
左侧蓄盾，向右推进再回撤|Hold left, push right, return
从左回中蓄盾，右进左退|Left, hold center, right, left
接星再撤|Get star then dodge
右移蓄盾|Hold right
左移蓄盾|Hold left
稳住|Hold
向左躲|Left
向右躲|Right
独行护甲|Solo
接触破甲|Break
已锁定|Locked
盾已满 · 保持|Stay here
引开追踪|Bait
穿双缝|Gap
两边择一|Either side`;
