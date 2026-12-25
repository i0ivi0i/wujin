	/* ===== 模块 main/03-boss-sim.js：Boss目录、车道/门/敌人模拟、成长曲线 ===== */
	var bossCatalog = [
		{
			name: "钢翼督战官",
			skill: "侧翼扫荡",
			motif: 25,
			road: "B",
			finisher: "",
			final: "",
			guide: ""
		},
		{
			name: "合金卫城",
			skill: "双壁合围",
			motif: 26,
			road: "C",
			finisher: "",
			final: "",
			guide: ""
		},
		{
			name: "赤轨双锋",
			skill: "折返扫射",
			motif: 27,
			road: "AD",
			finisher: "",
			final: "",
			guide: ""
		}
	], extraBosses = [];
	function registerBoss(t, e, s, i = "", r = "", n = "", a = "") {
		extraBosses.push({
			name: t,
			skill: e,
			motif: s,
			road: i,
			finisher: r,
			final: n,
			guide: a
		});
	}
	registerBoss("陨火领主", "熔星坠落", 0);
	registerBoss("暗羽猎手", "暗箭穿廊", 1);
	registerBoss("环海机械蛇", "蛇形绞杀", 2);
	registerBoss("裂谷装甲列车", "双轨冲撞", 3);
	registerBoss("双生镜像", "镜像交锋", 4);
	registerBoss("蜂群母舰", "蜂群俯冲", 5);
	registerBoss("逐影猎兽", "背袭突进", 6, "T", "追影扑杀", "T", "先引诱，锁定后撤离");
	registerBoss("极寒哨兵", "霜环封路", 7, "H", "冰心圣域", "H", "进中路，留在绿区蓄盾");
	registerBoss("天雷巨像", "落雷连锁", 8, "BD", "双极雷跃", "BD", "先左内，再右内");
	registerBoss("日蚀主脑", "日蚀扫线", 9, "AC", "逐日横扫", "ACE", "从左经中路移到右边");
	registerBoss("沙漏先知", "流沙回旋", 10, "TB", "逆时沙暴", "TE", "诱导落沙，再撤至右侧");
	registerBoss("赤潮舰长", "潮汐对撞", 11, "OC", "潮眼逆流", "OHO", "靠外，回中蓄盾，再散开");
	registerBoss("碎星织女", "星线穿梭", 12, "vD", "星桥裂变", "DvD", "右内起步，到左边接星再撤回右内");
	registerBoss("磁极卫士", "极性翻转", 13, "EC", "磁场倒置", "EA", "从最右横穿到最左");
	registerBoss("黑曜主教", "棱镜折射", 14, "IB", "折光迷宫", "IBC", "双缝择一，转左内再回中");
	registerBoss("熔钟守望者", "钟摆撞击", 15, "CB", "三响摆锤", "CAB", "先中再左，回撤半格");
	registerBoss("岚翼祭司", "旋风卷袭", 16, "EL", "回旋风墙", "ELD", "从右到左蓄盾，再转右内");
	registerBoss("白夜幽灵", "残影追猎", 17, "AT", "双重残像", "ATD", "左侧引诱，锁定后转右内");
	registerBoss("山岳巨匠", "岩柱合围", 18, "CI", "裂谷震波", "CIE", "中间起步，钻缝再靠右");
	registerBoss("潮音鲸王", "深海回响", 19, "RH", "深渊合鸣", "RHA", "右路蓄盾，回中蓄盾，再靠左");
	registerBoss("烬羽女皇", "燃羽交织", 20, "BE", "焚空折翼", "BEH", "左内穿到右侧，回中蓄盾");
	registerBoss("虚空摆渡者", "裂隙换岸", 21, "OA", "渡界折返", "OAE", "先靠边，再左进右出");
	registerBoss("夜幕司令", "暗幕追星", 22, "DT", "星落无声", "DTL", "右内引诱，锁定后左侧蓄盾");
	registerBoss("极光仲裁者", "虹桥断层", 23, "LB", "极光折线", "LBED", "左侧蓄盾，向右推进再回撤");
	registerBoss("终焉指挥官", "断空三奏", 24, "AH", "终焉四重奏", "AHEB", "从左回中蓄盾，右进左退");
	var bossPalette = [
		"#ff9941",
		"#ba9aff",
		"#47efd3",
		"#ffcc46",
		"#ff8bdb",
		"#59dfff",
		"#ff785c",
		"#99edff",
		"#e1baff",
		"#ffce68",
		"#ffbb71",
		"#41efdf",
		"#ffa4e5",
		"#76c3ff",
		"#aaabff",
		"#ff9456",
		"#8df6da",
		"#dedcff",
		"#ffac6c",
		"#92ddff",
		"#ff7f62",
		"#d997ff",
		"#97bbea",
		"#93ffba",
		"#ffda64",
		"#ffac49",
		"#5be7ff",
		"#f9a5ff"
	], laneNames = [
		"最左",
		"左内",
		"中路",
		"右内",
		"最右"
	], laneXs = [
		-4.37,
		-2.26,
		0,
		2.26,
		4.37
	], roadCodes = "ABCDElbhdrvwxyz", bossTitles = [
		"陨火",
		"暗羽",
		"双轨",
		"雷鸣",
		"逐影",
		"岩壁",
		"潮音",
		"极冰",
		"磁环",
		"岚翼",
		"日蚀",
		"棱光",
		"赤潮",
		"星丝",
		"烬羽"
	], bossOrder = [
		0,
		1,
		3,
		8,
		6,
		18,
		19,
		7,
		13,
		16,
		9,
		14,
		11,
		12,
		20
	], roadIndex = (t) => roadCodes.indexOf(t);
	function bossByIndex(t) {
		return t === "H" ? 2 : t === "L" ? 0 : t === "R" ? 4 : roadIndex(t) % 5;
	}
	function bossByStage(t) {
		if (t === "T") return "引开追踪";
		if (t === "O") return "两边择一";
		if (t === "I") return "穿双缝";
		let e = roadIndex(t);
		return laneNames[bossByIndex(t)] + (e < 0 || e >= 5 && e < 10 ? "蓄盾" : e >= 10 ? "接星再撤" : "");
	}
	var roadSet = new Set([...bossCatalog, ...extraBosses].flatMap((t) => [t.road, t.final]).map((t) => t.replace(/H/g, "h").replace(/L/g, "l").replace(/R/g, "r")));
	function bossForStage(t) {
		return roadSet.has(t) ? t + "T" : t;
	}
	function makeBossVariant(t) {
		let e = t - 9 - extraBosses.length, s = 2, i = 36;
		for (; e >= i;) e -= i, s++, i *= 12;
		let r = (e * 71 + 17) % (i * 5), n = [r % 15];
		for (r = Math.floor(r / 15); n.length < s;) {
			let c = r % 12, u = n[n.length - 1] % 5;
			n.push(5 * Math.floor(c / 4) + (u + 1 + c % 4) % 5);
			r = Math.floor(r / 12);
		}
		let a = bossForStage(n.map((c) => roadCodes[c]).join("")), o = bossForStage(n.slice().reverse().map((c) => roadCodes[(Math.floor(c / 5) + 1) % 3 * 5 + 4 - c % 5]).join("")), l = n.map((c) => bossTitles[c]), h = l[0] + l[1] + (s === 2 ? "使" : s === 3 ? "王" : "主") + "·" + t, f = l.join("·") + (a.endsWith("T") ? "·追影" : "");
		return {
			name: h,
			skill: f,
			motif: bossOrder[n[0]],
			road: a,
			finisher: "逆序·" + l.slice().reverse().join("") + (o.endsWith("T") ? "·追影" : ""),
			final: o,
			guide: o.split("").map(bossByStage).join(" → ")
		};
	}
	var cachedBossStage = 0, cachedBoss;
	function getBoss(t) {
		if (!(t < 6)) return t < 9 ? bossCatalog[t - 6] : t === cachedBossStage ? cachedBoss : (cachedBossStage = t, cachedBoss = extraBosses[t - 9] ?? makeBossVariant(t));
	}
	function bestLaneSpot(t, e, s) {
		let i = 0, r = 1 / 0, n = t.slice().sort((o, l) => o - l), a = -5.65;
		for (let o = 0; o <= n.length; o++) {
			let l = o === n.length ? 5.65 : n[o] - e;
			if (l - a > .75) {
				let h = clamp(s, a + Math.min(1.2, (l - a) / 2), l - Math.min(1.2, (l - a) / 2)), f = Math.abs(s - h) + Math.abs(h) * .12 - Math.min(3, l - a) * .28;
				f < r && (i = h, r = f);
			}
			a = Math.max(a, n[o] + e);
		}
		return i;
	}
	function laneDanger(t, e, s) {
		let i = [clamp(t, -5.25, 5.25)], r = 1.75;
		return {
			spots: i,
			radius: r,
			safe: bestLaneSpot(i, r, t),
			power: e,
			ttl: s,
			time: s
		};
	}
	function starCollectible(t) {
		return t.star !== undefined && !t.touched && t.ttl > .78;
	}
	function spawnGatePair(t, e, s, i, r, n) {
		return {
			style: t,
			spots: e,
			radius: s,
			ttl: i,
			time: i,
			heavy: true,
			power: 7,
			fatal: n,
			safe: bestLaneSpot(e, s, r)
		};
	}
	function spawnGate(t, e, s, i) {
		let r = clamp(s, -4.32, 4.32), n = r < 0 ? -1 : 1, a = e % 2 ? 1 : -1, o = (h, f) => spawnGatePair(t, h, f, i ? 1.57 : e === 0 ? 2.15 : 1.68, s, false), l;
		switch (t) {
			case 0:
				l = o(e % 2 ? [r, -n * 3.76] : [r], 1.94);
				break;
			case 1:
				l = o([n * 4.23, n * .74], 1.65);
				l.next = o([-n * 4.23, -n * .74], 1.65);
				break;
			case 2:
				l = o([-4 * a, 0], 1.64);
				(i || e % 2) && (l.next = o([0, 4 * a], 1.64));
				break;
			case 3:
				l = e % 2 ? o([-3.1, 3.1], 2.09) : o([0], 2.66);
				break;
			case 4: {
				let h = Math.max(1.94, Math.abs(r));
				l = o([-h, h], 1.46);
				(i || e % 2) && (l.next = o([0], 1.46));
				break;
			}
			default: l = o([
				-4,
				0,
				4
			], 1.16);
		}
		return l.next && (l.step = 1, l.total = 2, l.next.step = 2, l.next.total = 2, l.next.ttl = l.next.time = 1.45, l.next.safe = bestLaneSpot(l.next.spots, l.next.radius, l.safe)), l;
	}
	function gateEffect(t, e, s, i, r, n) {
		let a = roadIndex(t), o = bossByIndex(t), l = a >= 5 && a < 10 || t === "H" || t === "L" || t === "R", h = a >= 10, f = i && r ? 3.35 : h ? 2.68 : i ? n ? 1.96 : 2.18 : l || t === "T" ? 2.08 : 1.56, c = (d, p) => spawnGatePair(e, d, p, f, s, r), u;
		if (t === "T") u = c([clamp(s, -4.45, 4.45)], 2.17), u.tracking = i && r ? 1.25 : .54;
		else if (h) u = c([laneXs[o]], 1.82), u.star = laneXs[o], u.safe = bestLaneSpot(u.spots, u.radius, u.star);
		else if (t === "I") u = c([
			-5.5,
			0,
			5.5
		], 1.61);
		else if (t === "O") u = c([0], 2.76);
		else {
			let d = o < 2 ? -1 : 1, p = l ? -.14 : 0;
			o === 2 ? u = c([-3.66, 3.66], 2.32 + p) : o === 1 || o === 3 ? u = c([
				5.51 * d,
				-.98 * d,
				-4.65 * d
			], 1.99 + p) : u = c([.62 * d, -3.76 * d], 2.26 + p);
			u.safe = laneXs[o];
			l && (u.hold = r ? .58 : .38, u.charge = 0);
		}
		return u.label = bossByStage(t), u;
	}
	function applyGate(t, e, s, i, r = false) {
		let n = getBoss(t);
		if (!n.road) return spawnGate(n.motif, e, s, i);
		let a = t === 6 ? s >= 0 ? "B" : "D" : t === 7 ? e % 2 ? "O" : "C" : t === 8 ? e % 2 ? "EB" : "AD" : r ? n.final : n.road, o = a.length, l = t < 9 + extraBosses.length, h = n.road.endsWith("T") ? n.road.slice(0, -1) : n.road, f, c;
		for (let u = 0; u < o; u++) {
			let d = a[u], p = l ? n.motif : d === "T" ? 6 : bossOrder[roadIndex(h[r ? h.length - 1 - u : u])], m = gateEffect(d, p, c?.safe ?? s, u === 0, r, i);
			t < 9 && (m.time += t === 6 ? .42 : .21, m.ttl = m.time);
			m.step = u + 1;
			m.total = o;
			c ? c.next = m : f = m;
			c = m;
		}
		if (!l && t >= 45 && e % 2 === 1 && o < 4 && !a.includes("T")) {
			let u = gateEffect("T", 6, f.safe, false, r, i);
			u.next = f.next;
			f.next = u;
			let d = 1;
			for (let p = f; p; p = p.next) p.step = d++, p.total = o + 1;
		}
		return f;
	}
	function gateReward(t, e, s, i) {
		let r, n, a = i > 1 && i % 4 === 3;
		for (let o = 0; o < t.length; o++) {
			let l = t[o], h = roadCodes.indexOf(l), f = a && h >= 0 ? roadCodes[Math.floor(h / 5) * 5 + 4 - h % 5] : a && l === "L" ? "R" : a && l === "R" ? "L" : l, c = gateEffect(f, o === 0 ? s : h >= 0 ? bossOrder[Math.max(0, h)] : s, n?.safe ?? e, o === 0, false, true);
			c.total = t.length;
			c.step = o + 1;
			n ? n.next = c : r = c;
			n = c;
		}
		return r;
	}
	function chainTime(t) {
		let e = t.time;
		for (let s = t.next; s; s = s.next) e += s.time;
		return e;
	}
	function spawnPickup(t, e, s) {
		if (t.tracking && (t.spots[0] = clamp(e, -4.45, 4.45), t.tracking = Math.max(0, t.tracking - s), t.tracking || (t.safe = bestLaneSpot(t.spots, t.radius, e), t.label = "已锁定")), t.star !== undefined && !t.touched && Math.abs(e - t.star) <= .96 && (t.touched = true), t.hold) {
			let i = true;
			for (let r of t.spots) if (Math.abs(r - e) < t.radius) {
				i = false;
				break;
			}
			t.charge = i ? Math.min(t.hold, (t.charge || 0) + s) : 0;
		}
	}
	var roadHalfWidth = 5.65, simStep = 1 / 120;
	function moveSquad(t, e, s, i) {
		let r = t.x - e, n = t.v + s * r, a = Math.exp(-s * i);
		t.x = e + (r + n * i) * a;
		t.v = (t.v - n * s * i) * a;
	}
	var SteerController = class {
		constructor() {
			this.x = 0;
			this.v = 0;
			this.target = 0;
			this.dir = 0;
			this.bank = 0;
			this.keyTime = 0;
			this.prev = 0;
			this.lean = 0;
		}
		command(e) {
			this.target = clamp(e, -roadHalfWidth, roadHalfWidth);
			this.dir = 0;
		}
		steer(e) {
			this.dir !== e && (e === 0 && (this.target = clamp(this.x + this.v * .021, -roadHalfWidth, roadHalfWidth)), this.dir = e, this.keyTime = 0);
		}
		stop() {
			this.dir = 0;
			this.target = this.x;
			this.v = 0;
			this.keyTime = 0;
		}
		step(e) {
			if (this.prev = this.x, this.dir) {
				this.keyTime += e;
				let r = lerp(15, 24, Math.min(1, this.keyTime / .16));
				this.target = clamp(this.x + this.dir * r * .042, -roadHalfWidth, roadHalfWidth);
			}
			let s = this.target - this.x, i = this.x + clamp(s, -1.68, 1.68);
			moveSquad(this, i, Math.abs(s) > .36 ? 50 : 39, e);
			Math.abs(this.x) > roadHalfWidth && (this.x = clamp(this.x, -roadHalfWidth, roadHalfWidth), this.v = 0);
			this.lean = this.bank;
			this.bank += (clamp(this.v / 27, -1, 1) - this.bank) * (1 - Math.exp(-18 * e));
		}
	};
	function steerSquad(t, e, s) {
		return {
			x: e,
			px: e,
			z: 0,
			pz: 0,
			kick: 0,
			flash: 0,
			cool: .008 + t % 7 * .028,
			born: s,
			seed: t * .61803398875 % 1,
			yaw: 0,
			rise: s > 0 ? .42 : 0
		};
	}
	function enemyMotion(t, e, s, i, r = -1) {
		if (!t) return {
			x: s,
			z: 0,
			row: 0
		};
		if (r === 0) {
			let g = t % 2 ? 1 : -1, b = t - 1 >> 1, k = b % 6, w = Math.floor(b / 6), B = 1.03 + k * .625 + w * 1.14, x = 2.76 + k * .623 - w * .19;
			return {
				x: s * .115 + g * (B + .048 * i),
				z: x,
				row: k
			};
		}
		let n = e <= 5 ? e - 1 : e <= 9 ? 4 : e <= 13 ? 5 : e <= 19 ? 6 : 8, a = Math.floor((t - 1) / n), o = (t - 1) % n, l = Math.min(e - 1 - a * n, n), h = e === 3 ? 2.54 : n <= 3 ? 1.24 : n < 6 ? 1.057 : n < 8 ? .991 : .952, f = clamp((Math.abs(s) - 2.39) / 2.88, 0, 1), c = h * (1 - .073 * f), d = 5.85 - (n - 1) * c * .5, p = Math.sign(s) * Math.min(d, Math.abs(s)), m = (o - (l - 1) * .5) * c, A = p + m, v = 3.57 + Math.max(0, 1.6 - Math.abs(A - s)) * .17 + a * .89 + Math.abs(i) * a * .044;
		return {
			x: A,
			z: v,
			row: a
		};
	}
	var rowDampFactors = Array.from({ length: 10 }, (t, e) => 1 - Math.exp(-simStep * (37 / (1 + e * .28)))), dampFast = 1 - Math.exp(-11 * simStep), dampSlow = Math.exp(-18 * simStep);
	function moveEnemy(t, e, s, i, r, n, a = false, o = -1) {
		let l = enemyMotion(e, s, i, r, o);
		t.px = t.x;
		t.pz = t.z;
		let h = a || e === 0 ? 1 : n === simStep ? rowDampFactors[l.row] : 1 - Math.exp(-n * (37 / (1 + l.row * .28)));
		t.x = lerp(t.x, l.x, h);
		t.z = lerp(t.z, l.z, a ? 1 : n === simStep ? dampFast : 1 - Math.exp(-11 * n));
		a && (t.px = t.x, t.pz = t.z);
		t.flash = Math.max(0, t.flash - n);
		t.kick *= n === simStep ? dampSlow : Math.exp(-18 * n);
		t.rise = Math.max(0, t.rise - n);
	}
	var enemyRadius = .412, enemyHitRadius = (t) => t.rad * .69, enemyOuterRadius = (t) => enemyHitRadius(t) + enemyRadius, enemyFutureX = (t) => t.x + t.vx * (t.d / t.spd), ZoneField = class {
		constructor() {
			this.zones = [];
			this.pool = [];
			this.target = 0;
		}
		add(e, s, i, r) {
			if (e + s < -roadHalfWidth || e - s > roadHalfWidth || i < 0) return;
			let n = this.zones.length, a = this.pool[n] ?? (this.pool[n] = {
				x: e,
				r: s,
				eta: i,
				kind: r
			});
			a.x = e;
			a.r = s;
			a.eta = i;
			a.kind = r;
			this.zones.push(a);
		}
		scan(e) {
			if (this.zones.length = 0, this.first = undefined, this.target = e.x, e.end || e.clearedRound) return;
			let s = e.warning;
			if (s) for (let n of s.spots) this.add(n, s.radius, s.ttl, "zone");
			for (let n of e.hazards) {
				if (n.spd <= 0) continue;
				let a = n.d / n.spd;
				a + Math.max(0, n.wait) <= 1.46 && this.add(enemyFutureX(n), enemyOuterRadius(n), a + Math.max(0, n.wait), "shot");
			}
			for (let n of e.enemies) {
				if (n.kind === "node" || n.kind === "cache" || n.hp <= 0 || n.speed <= 0 || n.d <= 0) continue;
				let a = n.d / (n.speed * (n.cold > 0 ? .66 : 1));
				if (a > (n.kind === "block" ? 1.34 : .45)) continue;
				let o = n.x + n.dx * a;
				(n.kind === "block" || Math.abs(e.x - o) < n.r + 1.09) && this.add(o, n.r + enemyRadius, a, n.kind === "block" ? "block" : "bot");
			}
			let i;
			for (let n of this.zones) Math.abs(e.x - n.x) < n.r && (!i || n.eta < i.eta) && (i = n);
			if (s && starCollectible(s)) {
				this.target = s.star;
				this.first = this.zones[0];
				return;
			}
			if (s && s.safe !== undefined && !s.tracking) {
				let n = this.zones.find((a) => a.kind === "zone" && Math.abs(e.x - a.x) < a.r);
				if (n) {
					this.first = n;
					this.target = s.safe;
					return;
				}
			}
			if (s?.tracking && i?.kind === "zone" || (this.first = i, !i)) return;
			let r = 1 / 0;
			for (let n of this.zones) for (let a = -1; a <= 1; a += 2) {
				let o = Math.max(-roadHalfWidth, Math.min(roadHalfWidth, n.x + a * (n.r + .38))), l = false;
				for (let f of this.zones) if ((f.kind === "zone" || f.eta <= i.eta + .48) && Math.abs(o - f.x) < f.r + .07) {
					l = true;
					break;
				}
				if (l) continue;
				let h = Math.abs(o - e.x) + Math.abs(o) * .061;
				h < r && (r = h, this.target = o);
			}
		}
	};
	var formationTable = [
		[
			18,
			15,
			16,
			6,
			1
		],
		[
			14,
			22,
			21,
			5,
			16
		],
		[
			19,
			12,
			16,
			6,
			22
		],
		[
			21,
			18,
			13,
			5,
			15
		],
		[
			12,
			14,
			9,
			22,
			13
		],
		[
			20,
			1,
			21,
			14,
			16
		],
		[
			17,
			22,
			18,
			2,
			16
		],
		[
			23,
			19,
			0,
			15,
			21
		],
		[
			24,
			13,
			14,
			21,
			15
		],
		[
			21,
			4,
			22,
			10,
			14
		],
		[
			15,
			21,
			18,
			4,
			22
		],
		[
			16,
			19,
			23,
			5,
			20
		]
	], bossSkillNames = [
		"熔核裂变",
		"剪翼回旋",
		"双首突咬",
		"重轨冲锋",
		"棱镜换位",
		"蜂群分击",
		"追影跃袭",
		"双核冰封",
		"折线引雷",
		"日冕折返",
		"逆转沙漏",
		"漂流潮汐"
	], bossWeaponNames = [
		"轮刃",
		"焰弹",
		"蜂机",
		"冰棱"
	];
	var bossSkillName = (t) => bossSkillNames[t];
	function bossSkillIndex(t) {
		return t === 1 ? 2 : 3;
	}
	function bossAttack(t, e, s) {
		let i = formationTable[t], r = bossSkillIndex(e), n = Math.floor(s / r), a = s % r, o = (e - 1 + n * 2) % i.length, l = i[o], h = i[(o + 1 + (Math.floor((e - 1) / 5) + n) % 4) % i.length], f = a === 0 ? t : a === 1 ? l : h, c = a === 0 ? l : a === 1 && r === 3 ? h : -1, u = (t * 3 + e + n + a) % 4;
		return {
			id: f,
			step: a,
			total: r,
			next: c,
			wing: u,
			mod: (e - 1 + n + t) % 4
		};
	}
	function bossPattern(t, e, s) {
		let i = bossAttack(t, e, s);
		return {
			rank: e,
			step: i.step,
			total: i.total,
			next: i.next,
			main: i.step === 0,
			mod: i.mod,
			wing: i.wing,
			paired: false,
			port: (e + t + s) % 2 ? 1 : -1,
			target: 0
		};
	}
	function bossPhase(t) {
		let e = [];
		if (t.id === 3 || t.id === 6 || t.id === 17) e.push({
			x: t.at,
			r: t.id === 3 ? 1.94 : 1.31
		});
		else if (t.id === 15) e.push({
			x: t.from,
			r: 1.21
		});
		else for (let s of t.parts) s.decoy || e.push({
			x: s.tx,
			r: s.r + enemyRadius
		});
		return e;
	}
	function bossMove(t, e) {
		let s = t.slice().sort((a, o) => a.x - a.r - (o.x - o.r)), i = -roadHalfWidth, r = 1 / 0, n;
		for (let a = 0; a <= s.length; a++) {
			let o = s[a], l = o ? Math.min(o.x - o.r, roadHalfWidth) : roadHalfWidth;
			if (l - i >= 1.04) {
				let h = clamp(e, i + .52, l - .52), f = Math.abs(h - e) - .15 * Math.min(l - i, 2.5);
				f < r && (n = h, r = f);
			}
			o && (i = Math.max(i, o.x + o.r));
		}
		return n;
	}
	function bossSummon(t) {
		!t.up || t.up.gap !== undefined || t.id !== 22 || t.parts.every((e) => e.gone || t.age >= e.delay - .65) && (t.up.gap = bossMove(bossPhase(t), t.from));
	}
	var bossSpecialIds = new Set([
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		12,
		14,
		15,
		16,
		17,
		18,
		20,
		21
	]);
	function bossTick(t) {
		let e = t.up;
		if (!e || !bossSpecialIds.has(t.id)) return;
		let s = bossPhase(t), i = t.id === 3 || t.id === 6 || t.id === 17 || t.id === 15, r = t.time - (i ? .39 : .16), n = [
			.46,
			.56,
			.5,
			.41
		][e.wing], a = e.rank > 1 || t.id === 3 ? 2 : 1, o = e.port;
		for (let l = 0; l < a; l++) {
			let h = l ? -o : o, f = [
				(2.52 + e.mod * .42) * h,
				h * 4.71,
				h * 1.62,
				-h * 3.69,
				0,
				-h * 5.12
			];
			for (let c of f) {
				if (s.some((k) => Math.abs(k.x - c) < k.r + n - .12)) continue;
				let u = {
					x: c,
					r: n + enemyRadius
				}, d = bossMove([...s, u], t.from);
				if (d === undefined) continue;
				let p = t.mx + h * 2.85, m = t.my + 1.4, A = t.md - .62, v = .84 + l * .26, g = r - .42 + l * .24 - v, b = {
					x: p,
					y: m,
					d: A,
					sx: p,
					sy: m,
					sd: A,
					tx: c,
					clock: 0,
					delay: v,
					life: g,
					r: n,
					hp: 1,
					last: -5,
					index: t.parts.length,
					decoy: false,
					gone: false,
					port: h
				};
				t.parts.push(b);
				e.gap = d;
				e.paired = true;
				s.push(u);
				break;
			}
		}
		!e.paired && s.length > 1 && (e.gap = bossMove(s, t.from));
	}
	function spawnEnemy(t, e) {
		let s = e.clock = clamp((t.age - e.delay) / e.life, 0, 1), i = e.port, r = t.up.wing, n = Math.sin(s * Math.PI), a = Math.sin(s * Math.PI * 2) * n;
		e.x = clamp(e.sx + (e.tx - e.sx) * s + i * (r === 2 ? a * 1.73 : r === 3 ? -n * 1.9 : n * 1.19), -6.24, 6.24);
		e.y = e.sy + (.86 - e.sy) * s + n * (r === 1 ? 2.86 : r === 2 ? .14 : 1.12);
		e.d = e.sd * (1 - s);
	}
	var { abs: absFn, min: minFn, sin: sinFn, cos: cosFn, PI: PI } = Math, motionTable = [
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
		10,
		11,
		4,
		8,
		1,
		10,
		11,
		6,
		0,
		2,
		5,
		9,
		1,
		7,
		8
	], motionIndex = (t, e) => motionTable[t - 9] ?? (e * 5 + t + Math.floor(t / 9) * 3) % 12, motionGroups = [
		[0, 18],
		[
			1,
			14,
			22
		],
		[2, 19],
		[3],
		[4, 12],
		[5, 20],
		[6, 17],
		[7, 23],
		[
			8,
			13,
			24
		],
		[9, 21],
		[10, 15],
		[11, 16]
	], bossFinisherNames = [
		"熔核陨石",
		"暗羽齐射",
		"蛇首突咬",
		"列车冲锋",
		"真假棱镜",
		"蜂群出舱",
		"猎兽飞扑",
		"冰封脉冲",
		"雷塔过载",
		"日冕射线",
		"沙漏时停",
		"潮汐巨浪",
		"星丝织网",
		"磁极牵引",
		"折光飞刃",
		"熔钟摆锤",
		"双翼龙卷",
		"幽影扑袭",
		"碎岩崩落",
		"深海声呐",
		"烬羽回旋",
		"裂隙星环",
		"夜幕追星",
		"极光共振",
		"雷霆协奏"
	], bossColors = [
		16745800,
		14981887,
		4325335,
		16763717,
		16743663,
		16764485,
		16736587,
		9431807,
		12691967,
		16759362,
		16764014,
		5432063,
		16675530,
		6676479,
		11179775,
		16746321,
		6291438,
		11837951,
		16750426,
		7663103,
		16740675,
		12618239,
		9678335,
		7012276,
		16769636
	], isBossA = (t) => t === 3 || t === 6 || t === 17, isBossB = (t) => t === 9 || t === 15, isBossC = (t) => t === 8 || t === 13 || t === 24, isBossD = (t) => t === 7 || t === 11 || t === 19 || t === 23;
	function bossGuide(t) {
		switch (t) {
			case 0:
			case 18: return "集火碎岩或绕开";
			case 1:
			case 14:
			case 20: return "穿过飞刃间隙";
			case 2: return "打断亮节或躲开蛇首";
			case 3: return "避开车头或打掉车钩";
			case 4: return "打亮镜，忽略残像";
			case 5: return "迎击蜂群或侧移";
			case 6:
			case 17: return "锁定后躲开飞扑";
			case 7: return "拾取暖芯抵御冰封";
			case 8: return "靠近电塔导走雷电";
			case 9: return "穿过光束，切勿停留";
			case 10: return "停稳，让沙漏翻转";
			case 11: return "拾取浮标越过浪头";
			case 12: return "击碎两端的线轴";
			case 13: return "反向拉断磁链";
			case 15: return "避开摆锤落点";
			case 16: return "绕开龙卷风";
			case 19: return "声波到来时留在泡内";
			case 21: return "避开出口的星环";
			case 22: return "追星锁定后横移";
			case 23: return "依次接取两枚光芯";
			default: return "依次接通两座雷塔";
		}
	}
	function hullBonus(t, e = t.round, s = t.duel.profile.motion) {
		if (t.revision < 794 || e < 34) return 0;
		let i = motionIndex(e, s);
		return 1 + t.hullWins[i] + +(e === t.round + 1 && t.round >= 34 && i === motionIndex(t.round, t.duel.profile.motion));
	}
	var isFinalBoss = (t) => t.id === 23 || t.id === 24 || t.up?.main && (t.id === 7 || t.id === 8);
	function bossReward(t) {
		if (t.up?.main) {
			if (t.id === 9) return "光束折返 · 快速穿过";
			if (t.id === 10) return t.phase ? "保持静止" : "先触碰金钟，再停稳";
			if (t.id === 7) return "依次拾取两枚暖芯";
			if (t.id === 8) return "依次接通两座雷塔";
			if (t.id === 2) return "打断双首或穿过缺口";
			if (t.id === 11) return "追上漂流浮标";
		}
		return bossGuide(t.id);
	}
	function spawnBoss(t, e, s, i = 0) {
		let r = motionIndex(t, e), n = motionGroups[r];
		if (i) return {
			body: r,
			id: bossAttack(r, i, s).id
		};
		let a = t <= 33 ? t - 9 : n[(t + e) % n.length];
		return {
			body: r,
			id: n[(n.indexOf(a) + s) % n.length]
		};
	}
	function bossHpScale(t, e, s = 0, i = 0) {
		let { id: r, body: n } = spawnBoss(t, e, s, i);
		if (i && !s) {
			let a = bossAttack(n, i, 0), o = a.total === 3 ? " → " + bossFinisherNames[bossAttack(n, i, 2).id] : "";
			return "进化 " + i + " · " + bossSkillName(n) + " → " + bossFinisherNames[a.next] + o;
		}
		return bossFinisherNames[r] + " · " + bossGuide(r);
	}
	function damageEnemy(t, e, s, i, r, n, a, o, l = false) {
		let h = {
			x: e,
			y: s,
			d: i,
			sx: e,
			sy: s,
			sd: i,
			tx: clamp(r, -5.4, 5.4),
			clock: 0,
			delay: a,
			life: t.time - a - .16,
			r: n,
			hp: o,
			last: -5,
			index: t.parts.length,
			decoy: l,
			gone: false
		};
		t.parts.push(h);
	}
	var signOf = (t) => t < 0 ? -1 : 1;
	function hitEnemy(t, e, s, i = hullBonus(t)) {
		let { id: r, body: n } = spawnBoss(t.round, t.duel.profile.motion, s, i), a = i ? bossPattern(n, i, s) : undefined, o = !!a?.main, l = t.round >= 15 && (s % 3 === 1 || t.half), h = absFn(t.x) < .5 ? (s + t.round) % 2 ? 1 : -1 : -signOf(t.x), f = clamp(t.x, -4.66, 4.66), c = h * (3.42 + .22 * (s % 3)), u = isBossA(r) ? 1.34 : isBossB(r) ? 1.15 : isBossC(r) || isBossD(r) || r === 10 ? 1.1 : .91, d = o && (r === 7 || r === 8 || r === 10) ? 4.48 : o && r === 9 ? 5.04 : (r === 23 || r === 24 ? 4.18 : r === 9 || r === 5 || r === 12 ? 3.65 : r === 10 || r === 13 ? 2.94 : 3.26) + (l ? .16 : 0), p = {
			mx: e.x,
			my: e.y,
			md: e.d,
			id: r,
			body: n,
			up: a,
			name: o ? bossSkillName(n) : bossFinisherNames[r],
			tint: bossColors[r],
			cycle: s,
			side: h,
			ultimate: l,
			age: 0,
			arm: u,
			time: d,
			from: f,
			to: c,
			at: f,
			front: 14,
			charge: 0,
			ward: true,
			success: false,
			fired: false,
			phase: 0,
			parts: []
		};
		a && (o && ((r === 7 || r === 8 || r === 11) && (p.to = h * (2.37 + a.mod * .47)), r === 10 && (p.to = h * (2.86 + .21 * a.mod)), r === 9 && a.mod % 2 === 1 && (p.side *= -1, p.at = -p.side * 4.47)), a.target = p.to);
		let m = e.d, A = e.y, v = e.x;
		if (r === 0 || r === 18) {
			let g = o || r === 18 || l ? 3 : 1;
			for (let b = 0; b < g; b++) {
				let k = b === 0 ? 0 : b === 1 ? -1 : 1;
				damageEnemy(p, v + k * (o ? .32 : 2.15), A + .3 + absFn(k), m - 1.66, f + k * 3.54, g === 1 ? 1.04 : .74, u + b * .24, 2);
			}
		} else if (r === 1 || r === 14 || r === 20 || r === 22) {
			let g = r === 22 ? 2 : o || l || r === 20 ? 5 : 3;
			for (let b = 0; b < g; b++) {
				let k = (b % 2 ? 1 : -1) * (o && a.mod % 2 ? -1 : 1), w = b - (g - 1) * .5, B = r === 22 ? f : a && g === 5 ? clamp(f, -.54, .54) + [
					-5.08,
					-2.81,
					0,
					2.81,
					5.08
				][b] : clamp(f, -1.28, 1.28) + w * 2.34;
				damageEnemy(p, v + (r === 20 ? 1.16 : 2.04) * k, A + .2, m - 1.54, B, .36, u + (r === 22 ? .64 * b : .13 * b), 0);
			}
		} else if (r === 2) damageEnemy(p, v - (o ? h * 1.04 : 0), A - .3, m - 2.5, f, 1.07, u, 2), o && damageEnemy(p, v + h * 1.42, A + .18, m - 1.87, f + h * 3.87, .91, u + .36, 1);
		else if (r === 4 || r === 12) {
			let g = (t.seed + s + t.round) % 3, b = r === 4 ? 3 : 2;
			for (let k = 0; k < b; k++) {
				let w = r === 4 ? k - 1 : k ? 1 : -1;
				damageEnemy(p, v + w * 1.96, A, m - 1.6, r === 4 ? f : w * 2.62, .7, 1.96 + k * .08, 1, r === 4 && k !== g);
			}
		} else if (r === 5 || r === 16 || r === 21) {
			let g = r === 5 ? o && a.mod % 2 ? 4 : 5 : r === 16 ? 2 : 3;
			for (let b = 0; b < g; b++) {
				let k = b - (g - 1) * .5, w = r === 5 ? clamp(f, -.58, .58) + (g === 4 ? [
					-4.89,
					-1.58,
					1.58,
					4.89
				] : [
					-5.14,
					-2.96,
					0,
					2.96,
					5.14
				])[b] : r === 16 ? f + k * 3.63 : clamp(f, -1.22, 1.22) + k * 3.23;
				damageEnemy(p, v + k * (r === 5 ? 1.16 : 3.6), A, m - (r === 5 ? 2.38 : 1.04), w, r === 16 ? .87 : .54, u + b * (r === 5 ? .21 : .16), r === 5 ? 1 : 0);
			}
		} else r === 3 ? damageEnemy(p, f, 1.19, m - 2.08, f, .83, .28, 2) : r === 17 || r === 6 && o ? damageEnemy(p, -f, 1, m - 2, -f, 1.21, u, 0, true) : r === 13 ? p.to = h * 4.12 : (r === 9 || r === 15) && (p.at = -h * 4.47);
		return a && bossTick(p), {
			weapon: p,
			spots: [],
			time: d,
			ttl: d,
			power: 6,
			radius: 0,
			heavy: true,
			pursuit: p.name
		};
	}
	function killEnemy(t, e, s) {
		let i = hitEnemy(t, t.boss, t.bossPhase, 0), r = i.weapon;
		r.id = 22;
		r.tint = 13406463;
		r.name = i.pursuit = "残影追弹";
		r.parts = [];
		r.arm = 1.08;
		r.time = i.ttl = i.time = 3.48;
		r.ward = false;
		r.ultimate = false;
		for (let n of s ? [e, s] : [e]) damageEnemy(r, n.x, n.y, n.d - .61, t.x, .47, r.arm + .55 * r.parts.length, 1), r.parts[r.parts.length - 1].emitter = n.id, n.nextPulse = 8;
		return i;
	}
	function dropLoot(t) {
		return t.up?.wingHit ? "避开副炮或击碎弹体" : bossReward(t);
	}
	function collectLoot(t) {
		if (t.up?.paired) {
			let e = t.time - (isBossA(t.id) || t.id === 15 ? .39 : .16);
			for (let s of t.parts) s.port && !s.gone && (e = minFn(e, s.delay + s.life));
			return Math.max(0, e - t.age);
		}
		return t.id === 9 ? Math.max(0, (t.fired ? t.time - .39 : t.arm) - t.age) : isBossA(t.id) || !t.parts.length ? Math.max(0, t.time - .39 - t.age) : Math.max(0, t.time - .16 - t.age);
	}
	var smoothstep = (t) => t * t * (3 - 2 * t);
	function spawnProjectile(t, e) {
		let s = e.id;
		if (e.up?.paired) for (let a of e.parts) a.port && e.age < a.delay && (a.sx = t.x + a.port * 2.85, a.sy = t.y + 1.4, a.sd = t.d - .62);
		if (!isBossA(s)) {
			if (s !== 4 && s !== 12 && s !== 21) for (let a of e.parts) !a.port && !a.emitter && !a.gone && e.age < a.delay && (a.sx += t.x - e.mx, a.sy += t.y - e.my, a.sd += t.d - e.md);
			e.mx = t.x;
			e.my = t.y;
			e.md = t.d;
			return;
		}
		let i = clamp(e.age / .83, 0, 1), r = clamp((e.age - e.arm) / (e.time - e.arm - .39), 0, 1), n = s !== 3 ? sinFn(PI * r) * 4.35 : 0;
		if (t.x = lerp(t.x, e.at, smoothstep(i)), s === 6 && e.up?.main && (t.x += e.side * (1.73 + .34 * e.up.mod) * sinFn(r * PI)), t.d = lerp(t.d, s === 3 ? 3 : 2.84, r * r), t.y = lerp(t.y, s === 3 ? 1.76 : 1.36, i) + n, s === 3) {
			let a = e.parts[0];
			a.x = t.x + e.side * 1.48;
			a.y = 1.25;
			a.d = Math.max(.06, t.d - 3.28);
		}
	}
	function fireWeapon(t, e) {
		let s = t.id, i = e.index, r = t.age, n = e.clock = clamp((r - e.delay) / e.life, 0, 1), a = sinFn(PI * n), o = i % 2 ? 1 : -1, l = s === 4 || s === 12 || s === 21, h = e.sx, f = e.sy, c = e.sd;
		if (l) {
			let p = smoothstep(clamp(r / .62, 0, 1)), m = s === 4 && t.up?.main ? t.up.port * smoothstep(clamp((r - .5) / .91, 0, 1)) * 2 * PI / 3 : 0, A = m ? 3.84 * sinFn((i - 1) * 2 * PI / 3 + m) : s === 4 ? (i - 1) * 3.52 : s === 12 ? o * 3.62 : (i - 1) * 3.14;
			m && (f += 1.4 * cosFn((i - 1) * 2 * PI / 3 + m));
			h = lerp(h, A, p);
			c = lerp(c, 8.44, p);
			f = lerp(f, 1.37 + .28 * cosFn(r * 4 + i), p);
		}
		let u = 0, d = 0;
		(s === 0 || s === 18) && (d = 4.42 * a, t.up?.main && (u = (e.sx - e.tx) * n * (1 - smoothstep(clamp((n - .21) / .39, 0, 1)))));
		(s === 1 || s === 20) && (u = o * a * (s === 20 ? 2.24 : 1.15), d = a * 1.25);
		s === 1 && t.up?.main && (u += o * 2.14 * sinFn(n * PI * 2) * a);
		s === 2 && (u = 1.86 * sinFn(r * 4 + i * PI + (t.up?.mod ?? 0) * .83) * a);
		s === 5 && (u = o * (t.up?.main ? 1.85 : .94) * sinFn(n * PI * 2) * a, d = (t.up?.main && i % 2 ? 2.9 : 1.04) * a);
		s === 14 && (u = o * 2.18 * a);
		s === 16 && (u = o * 1.44 * a);
		s === 21 && (u = o * 1.83 * a);
		s === 4 && e.decoy && (d = 2.63 * a);
		s === 12 && (u = o * .74 * a);
		e.x = clamp(lerp(h, e.tx, n) + u, -6.25, 6.25);
		e.y = lerp(f, .94, n) + d;
		e.d = c * (1 - n);
	}
	function projectileHit(t, e, s, i) {
		return absFn(t - s) < i && absFn(e - s) < i;
	}
	function splashDamage(t, e) {
		let s = e.id;
		if (s === 11 && e.up?.main) {
			let r = smoothstep(clamp(e.age / 1.55, 0, 1));
			e.to = e.up.target + (.5 - r) * 2.37 * e.side * e.up.port;
		}
		let i = absFn(t.x - e.to) < (s === 19 ? 1.57 : 1.23);
		if (s === 19) {
			e.charge = i ? 1 : 0;
			return;
		}
		if (s === 10) {
			if (e.up?.main && !e.phase) {
				i && (e.phase = 1, t.fx("loot", e.to, 1, .74, 1, 16763991));
				return;
			}
			e.charge = absFn(t.steer.v) < .65 ? minFn(1, e.charge + simStep / .46) : 0;
			return;
		}
		s === 13 ? e.charge = clamp((t.x - e.from) / (e.to - e.from - e.side * .82), 0, 1) : isBossC(s) ? e.charge = i ? minFn(1, e.charge + simStep / .29) : 0 : e.charge = i ? 1 : 0;
		!(e.charge < 1) && (t.fx("shock", e.to, 1.3, .63, 1.26, 9043950, "", "intercept"), isFinalBoss(e) && !e.phase ? (e.phase++, e.to = e.up?.main && s === 8 ? -e.side * (2.17 + .43 * e.up.mod) : -e.to, e.charge = 0) : e.success = true);
	}
	function chainLightning(t, e, s) {
		let i = e.weapon, r = i.id;
		if (i.age += simStep, e.ttl = Math.max(0, i.time - i.age), i.age >= i.arm && (i.fired = true, i.ward = false), i.success) return "break";
		let n = i.time - .39, a = clamp((i.age - i.arm) / (n - i.arm), 0, 1);
		if (i.front = 15 * (1 - a), i.up?.paired) {
			for (let l of i.parts) if (!(!l.port || l.gone) && (spawnEnemy(i, l), l.clock >= 1)) {
				if (l.gone = true, projectileHit(s, t.x, l.tx, l.r + enemyRadius)) return i.up.wingHit = true, i.name = bossWeaponNames[i.up.wing] + " · " + i.name, "hit";
				t.fx("bullet", l.tx, 0, .8, 1, 12451071, "", "dodge");
			}
		}
		if (isBossA(r)) return r === 3 && i.parts[0].gone ? "break" : i.age < n ? undefined : projectileHit(s, t.x, i.at, r === 3 ? 1.94 : 1.31) ? "hit" : "evade";
		if (isBossC(r) || isBossD(r) || r === 10) return splashDamage(t, i), i.success ? "break" : i.age < n ? undefined : i.charge >= 1 ? "break" : "hit";
		if (r === 15) return i.at = lerp(i.from, i.side * 4.73, sinFn((1 - a) * PI * .77)), i.age < n ? undefined : projectileHit(s, t.x, i.from, 1.21) ? "hit" : "evade";
		if (r === 9) {
			i.at = i.side * lerp(-4.47, 4.47, smoothstep(i.up?.main ? 1 - absFn(2 * a - 1) : a));
			let l = i.fired && a < 1 && absFn(t.x - i.at) < .67;
			return i.charge = clamp(i.charge + (l ? simStep / .36 : -simStep / .19), 0, 1), i.charge >= 1 ? "hit" : i.age >= n ? "evade" : undefined;
		}
		let o = 0;
		for (let l of i.parts) if (!(l.gone || l.port)) {
			if (l.emitter && i.age < l.delay) {
				let h = t.enemies.find((f) => f.id === l.emitter && f.hp > 0);
				if (!h) {
					l.gone = true;
					l.hp = -1;
					continue;
				}
				l.sx = h.x;
				l.sy = h.y;
				l.sd = h.d - .61;
			}
			if (r === 22 && !l.clock && i.age < l.delay - .65 && (l.tx = clamp(t.x, -4.8, 4.8)), fireWeapon(i, l), l.clock >= 1) {
				if (l.gone = true, !l.decoy && projectileHit(s, t.x, l.x, l.r + enemyRadius)) return "hit";
				l.decoy || t.fx("bullet", l.x, 0, .8, 1, 12451071, "", "dodge");
			} else l.decoy || o++;
		}
		if (i.up && r === 22 && bossSummon(i), !o) return i.parts.some((l) => l.hp < 0) ? "break" : "evade";
	}
	function pierceShot(t, e) {
		if (t.age < (t.id === 4 || t.id === 12 ? .73 : .46)) return;
		let s;
		for (let i of t.parts) i.gone || i.decoy || i.hp <= 0 || i.d < 1 || absFn(i.x - e) > 1.35 || (!s || i.d < s.d) && (s = i);
		return s;
	}
	function critRoll(t, e, s, i, r) {
		return s.gone || s.hp <= 0 || s.d + i.r + s.r < r || s.d - s.r - i.r > i.d || absFn(s.x - i.x) > s.r + i.r || absFn(s.y - i.y) > s.r + i.r ? false : (e.age - s.last < .115 || (s.last = e.age, --s.hp === 0 ? (s.gone = true, s.hp = -1, t.fx("shock", s.x, s.d, s.y, 1.37, 6679551, "", "intercept")) : t.fx("hit", s.x, s.d, s.y, .78, 16769710)), true);
	}
	var { abs: absFn2, max: maxFn, sin: sinFn2, PI: PI2 } = Math, clamp01 = (t) => clamp(t, 0, 1), smoothstep01 = (t) => {
		let e = clamp01(t);
		return e * e * (3 - 2 * e);
	};
	function aimAssist(t, e) {
		let s = e.kind === "boss", i = e.kind === "drone";
		t.x = e.x;
		t.y = s ? e.y + .1 : i ? e.y : e.kind === "skitter" ? .65 : e.y + .18;
		t.d = maxFn(.18, e.d - (s ? 2.22 : i ? .64 : e.elite ? 1.12 : .76));
	}
	function spreadShot(t, e, s) {
		let i = {
			id: t.id,
			x: 0,
			y: 0,
			d: 0,
			duration: e,
			spread: s,
			boss: t.kind === "boss"
		};
		return aimAssist(i, t), i;
	}
	function homingShot(t, e) {
		let s = e.origin;
		if (!s || !s.id) return;
		let i = t.boss?.id === s.id ? t.boss : undefined;
		if (!i) {
			for (let r of t.enemies) if (r.id === s.id) {
				i = r;
				break;
			}
		}
		i && i.hp > 0 && i.d > .6 ? aimAssist(s, i) : s.id = 0;
	}
	function reloadWeapon(t) {
		let e = t.origin, s = enemyFutureX(t), i = t.d / t.spd + maxFn(0, t.wait);
		if (!e) return {
			x: t.x,
			y: .818,
			d: t.d,
			tx: s,
			eta: i,
			vx: t.vx / t.spd,
			vy: 0,
			release: 1
		};
		let r = clamp01(1 - t.wait / .34), n = clamp01(1 - t.d / (t.spd * e.duration)), a = .123 * r * r + .877 * n, o = clamp01(a / .69), l = 1 - (1 - o) ** 3, h = s - e.spread, f = lerp(e.x, h, a) + e.spread * l, c = (h - e.x + e.spread * 3 * (1 - o) ** 2 / .69) / maxFn(.45, e.d);
		return {
			x: f,
			y: lerp(e.y, .74, a),
			d: e.d * (1 - a),
			tx: s,
			eta: i,
			vx: c,
			vy: (.74 - e.y) / maxFn(.45, e.d),
			release: r
		};
	}
	var isEliteA = (t) => t === 0 || t === 18, isEliteB = (t) => t === 1 || t === 14 || t === 20, enemyReach = (t) => t.r + enemyRadius, enemyScale = (t) => t === 3 ? 1.94 : 1.31, enemyActive = (t, e) => t.id !== 22 || !!e.port || t.age >= e.delay - .65;
	function enemyAi(t, e) {
		let s = t.id, i = e.index;
		if (isEliteB(s) && !e.port) {
			let r = (i % 2 ? 1 : -1) * (t.up?.main && t.up.mod % 2 ? -1 : 1), n = t.up?.main || t.ultimate || s === 20 ? 2 : 1, a = i - n;
			return {
				x: e.sx - r * (s === 20 ? 1.16 : 2.04) + a * (n === 2 ? 1.81 : 3.58),
				y: e.sy + (a ? 2.06 + .17 * absFn2(a) : .55),
				d: e.sd - (a ? .55 : 2.34)
			};
		}
		if (isEliteA(s) && !e.port) {
			let r = i === 0 ? 0 : i === 1 ? -1 : 1;
			return {
				x: e.sx + r * (t.up?.main ? 1.67 : .04),
				y: e.sy + (r ? 1.25 : -.81),
				d: e.sd - (r ? 1.27 : 1.76)
			};
		}
		return {
			x: e.sx,
			y: e.sy,
			d: e.sd
		};
	}
	function enemyShoot(t, e) {
		let s = t.id, i = e.clock;
		if (isEliteB(s) && !e.port) {
			let r = enemyAi(t, e), n = smoothstep01(i / .69), a = lerp(r.x, e.tx, n), o = lerp(r.y, .82, i) + .32 * sinFn2(PI2 * i), l = clamp01(i / .69), h = (e.tx - r.x) * 6 * l * (1 - l) / (.69 * r.d);
			return {
				x: a,
				y: o,
				d: r.d * (1 - i),
				vx: h,
				vy: (.82 - r.y + .32 * PI2 * Math.cos(PI2 * i)) / r.d
			};
		}
		if (isEliteA(s) && !e.port) {
			let r = enemyAi(t, e), n = 1 - smoothstep01(i / .23), a = e.x + (r.x - e.sx) * n, o = maxFn(.91 * e.r, e.y + (r.y - e.sy) * n);
			return {
				x: a,
				y: o,
				d: e.d + (r.d - e.sd) * n,
				vx: (e.tx - e.sx) / e.sd,
				vy: (.94 - e.sy + 4.42 * PI2 * Math.cos(PI2 * i)) / e.sd
			};
		}
		return {
			x: e.x,
			y: e.y,
			d: e.d,
			vx: (e.tx - e.sx) / maxFn(1, e.sd),
			vy: (.94 - e.sy) / maxFn(1, e.sd)
		};
	}
	function spawnWave(t, e, s, i) {
		let r = 1.08 + i * .57;
		return t + maxFn(0, 2 * r - t) ** 2 / (4 * r) * smoothstep01((i + .48 - absFn2(e - s)) / .48);
	}
	function waveClear(t) {
		let e = t.warning?.weapon;
		if (e) {
			if (isBossA(e.id) && absFn2(e.at - t.x) < enemyScale(e.id) || isBossB(e.id) && absFn2((e.id === 15 ? e.from : e.at) - t.x) < (e.id === 15 ? 1.21 : .67)) return true;
			for (let s of e.parts) if (!s.gone && !s.decoy && (!isBossA(e.id) || s.port) && enemyActive(e, s) && absFn2(s.tx - t.x) < enemyReach(s)) return true;
		}
		for (let s of t.hazards) if (s.spd > 0 && absFn2(enemyFutureX(s) - t.x) < enemyOuterRadius(s)) return true;
		return false;
	}
	var growthCurve = (t) => t > 1 ? (t - 1) / (t + 3) : 0, hpGrowth = (t) => t ? 1.25 + .3 * growthCurve(t) : 1, dmgGrowth = (t) => 1.21 + .23 * growthCurve(t), speedGrowth = (t) => t ? .74 - .18 * growthCurve(t) : 1, waveSize = (t, e) => Math.max(Math.ceil(.147 / e), Math.min(5 - Math.min(2, t - 1), Math.ceil(.82 / e))), enemyHp = (t) => .76 + .77 * growthCurve(t) + .09 * Math.sqrt(Math.min(64, t - 1)), rewardGrowth = (t) => 1 + .44 * growthCurve(t), bossHpGrowth = (t, e) => (e ? 1.42 : 1.14) * (1 - .35 * growthCurve(t)), lootGrowth = (t) => 1.17 + .22 * Math.min(6, t - 1), scoreGrowth = (t) => 1.42 + .15 * Math.min(6, t - 1), gateCount = (t) => Math.min(5, 1 + t), choiceCount = (t) => 1 + Math.min(5, t), critChance = (t) => Math.min(.44, .15 + .04 * t), dodgeChance = (t) => Math.min(.32, .085 + .027 * t), armorValue = (t) => Math.min(.85, .47 + .07 * t), shieldValue = (t) => Math.min(.52, .2 + .05 * t), supportCount = (t) => t ? 2 + Math.min(3, t - 1) : 0, Xo = (t) => 2 + Math.ceil(Math.sqrt(t)), Yo = (t) => 1 + +(t >= 3) + +(t >= 8), Zo = (t) => 2 + Math.min(t - 1, 4), yc = [
		0,
		16759619,
		10149887,
		7533226,
		12684543,
		16749415
	], formatPercent = (t) => Math.round(100 * t) + "%";
	function Ht(t, e) {
		return moduleById[e]?.slot !== "gun" ? t.rank(e) : e !== t.load.gun ? t.modules.find((s) => s.id === e)?.rank ?? 0 : t.gunChosen ? Math.max(1, t.gearLevel.gun - 1 - t.modules.reduce((s, i) => s + i.rank, 0)) : 0;
	}
	function Sd(t, e, s) {
		let i = e.id;
		if (t.revision < 796 && (!t.choosing || t.revision !== 794)) return e.note;
		if (e.slot === "gun") return !t.gunChosen || t.load.gun === i ? s > 1 ? "主枪伤害 +" + formatPercent(.32 * growthCurve(s)) : e.note : "每 " + waveSize(s, t.reload) + " 轮" + weaponModes[i] + " · " + formatPercent(enemyHp(s)) + " 威力";
		switch (i) {
			case "fire": return "燃烧 " + lootGrowth(s).toFixed(2) + " 秒 · " + formatPercent(dodgeChance(s)) + " 爆破";
			case "ice": return "减速 " + scoreGrowth(s).toFixed(2) + " 秒 · 易伤";
			case "spark": return formatPercent(critChance(s)) + " 连锁 " + gateCount(s) + " 次";
			case "split": return formatPercent(armorValue(s)) + " 分裂 · 伤害 " + formatPercent(.28 + .06 * Math.min(5, s));
			case "through": return "额外贯穿 " + choiceCount(s) + " 个目标";
			case "core": return formatPercent(shieldValue(s)) + " 暴击 · " + (2 + .4 * growthCurve(s)).toFixed(2) + " 倍";
			case "gunner": return "全军射速 +" + formatPercent(hpGrowth(s) - 1);
			case "ranger": return "集火精英 · 增伤 " + formatPercent(dmgGrowth(s) - 1);
			case "medic": return "每两门补 " + Xo(s) + " 人，满编转训练";
			case "sapper": return "副武冷却 −" + formatPercent(1 - speedGrowth(s)) + " · 穿甲弹";
			case "veteran": return "每次少损失至多 " + supportCount(s) + " 人";
			case "plate": return s > 1 ? "获得 2 盾 · 带盾重击减伤 +" + formatPercent(.14 * growthCurve(s)) : e.note;
			case "aegis": return "每两门回复 " + Yo(s) + " 盾";
			case "dash": return "闪避反击 · " + (24 + 6 * s) + " 伤害";
			case "hive": return "挡伤补 " + Zo(s) + " 人，无兵时充能";
			case "reactor": return s > 1 ? "挡伤反击 · 伤害 +" + formatPercent(.5 * growthCurve(s)) : "挡伤释放冲击波";
		}
		return e.slot === "pet" || e.slot === "side" ? e.note + " · " + formatPercent(rewardGrowth(s)) + " 威力" : e.note;
	}
	function _o(t, e, s) {
		if (t.revision >= 796 && s > 0) {
			let i = e.id;
			if (e.slot === "ammo") {
				if (i === "through" && s >= 5) return "贯穿已满 · 弹伤↑";
				if (i === "ice" && s >= 7) return "减速已满 · 弹伤↑";
				if (i === "fire" && s >= 9) return "燃烧已满 · 弹伤↑";
				if (i === "spark" && s >= 8) return "电链已满 · 弹伤↑";
				if (i === "split" && s >= 6) return "分裂已满 · 弹伤↑";
				if (i === "core" && s >= 7) return "暴击倍率↑ · 弹伤↑";
			}
			if (e.slot === "troop" && t.soldiers === 24) return "满编 · 训练 +5";
			if (e.slot === "suit" && t.armor >= 6) return "护甲已满 · 机甲增伤";
			if (e.slot === "pet") return "伙伴增伤 · 出击强化";
			if (e.slot === "side") return "副武增伤 · 火力强化";
		}
		return Sd(t, e, s + 1);
	}
	function Bc(t, e) {
		let s = Ht(t, e.id);
		return t.action(e) + "·" + e.name + (s ? " " + s + "→" + (s + 1) : "") + "　" + _o(t, e, s);
	}
	function makeCombo(t, e, s, i, r, n) {
		return {
			a: t,
			b: e,
			name: s,
			shape: i,
			bonus: r,
			description: n
		};
	}
	var Pc = [
		makeCombo("fire", "ice", "霜火碎甲", "ring", "break", "冲击环破甲，后续攻击增伤"),
		makeCombo("fire", "spark", "雷火接力", "relay", "burn", "雷弧逐个跳跃并点燃敌人"),
		makeCombo("fire", "split", "流星散焰", "fan", "burn", "命中后向前扇射燃烧碎片"),
		makeCombo("fire", "through", "熔穿长矛", "rail", "burn", "沿入射方向点燃整列"),
		makeCombo("fire", "core", "日冕爆心", "ring", "power", "以命中点为中心重击周围敌人"),
		makeCombo("ice", "spark", "霜电锁网", "fork", "slow", "向不同目标分叉放电并减速"),
		makeCombo("ice", "split", "冰棱扇阵", "fan", "slow", "向前扇射多道减速冰棱"),
		makeCombo("ice", "through", "极寒穿流", "rail", "slow", "一线贯穿并减速整列"),
		makeCombo("ice", "core", "脆化十字", "star", "break", "向四周发射破甲冰刃"),
		makeCombo("spark", "split", "分岔闪电", "fork", "arc", "分叉追击，末端再跳跃一次"),
		makeCombo("spark", "through", "磁轨连锁", "rail", "arc", "贯穿整列，末端弹射"),
		makeCombo("spark", "core", "过载雷击", "relay", "power", "高能电弧接力重击"),
		makeCombo("split", "through", "双翼穿梭", "cross", "arc", "斜向双穿，末端弹射"),
		makeCombo("split", "core", "裂星十字", "star", "power", "四向迸射高能贯穿弹"),
		makeCombo("through", "core", "极光重轨", "rail", "power", "沿原弹道追加一次高能贯穿"),
		makeCombo("rail", "prism", "棱镜剪击", "cross", "break", "磁轨分成两道交叉破甲光刃"),
		makeCombo("scatter", "gatling", "蜂巢弹幕", "fan", "power", "在命中点展开重型扇射"),
		makeCombo("arc", "glacier", "冰川雷暴", "relay", "slow", "冰冻电弧逐个跳跃减速"),
		makeCombo("nova", "seeker", "星火追猎", "fork", "burn", "追击周围目标并引燃"),
		makeCombo("rifle", "rail", "双段磁轨", "rail", "break", "追加破甲贯穿，沿途降低防御")
	], Pn = (t) => t >= 6 ? 3 : t >= 3 ? 2 : 1, Rd = (t) => 1 + .68 * (t - 1) / (t + 4);
	function zd(t) {
		let e = [];
		for (let s of Pc) {
			let i = Ht(t, s.a), r = Ht(t, s.b);
			if (!i || !r) continue;
			let n = i + r - 1;
			e.push({
				recipe: s,
				rank: n,
				tier: Pn(n)
			});
		}
		return e;
	}
	var Mc = (t, e) => e === t.a || e === t.b;
	function ki(t, e) {
		if (t.revision < 797 || e.slot !== "ammo" && e.slot !== "gun" || e.slot === "gun" && !t.gunChosen) return;
		let s = Ht(t, e.id), i, r = 0;
		for (let n of Pc) {
			if (!Mc(n, e.id)) continue;
			let a = Ht(t, n.a === e.id ? n.b : n.a);
			if (a) {
				if (!s) return "合成 · " + n.name;
				if (Pn(s + a) !== Pn(s + a - 1)) {
					i = n;
					r = Pn(s + a);
					break;
				}
			}
		}
		return i ? i.name + " → " + r + " 阶" : undefined;
	}
	var Mn = class {
		constructor() {
			this.active = [];
			this.index = 0;
			this.ready = 0;
		}
		refresh(e, s) {
			if (e.revision < 797) return;
			let i = this.active.length, r = this.active[this.index]?.recipe;
			this.active = zd(e);
			this.index = Math.max(0, this.active.findIndex((n) => n.recipe === r));
			s && this.active.length > i && (this.index = Math.max(0, this.active.findIndex((n) => Mc(n.recipe, s))), this.ready = Math.min(this.ready, e.elapsed + .22));
		}
		reset() {
			this.cast = undefined;
			this.index = 0;
			this.ready = 0;
		}
		strike(e, s, i) {
			if (!this.active.length || e.elapsed < this.ready || !e.live) return;
			let r = this.active[this.index], { recipe: n, tier: a, rank: o } = r;
			this.index = (this.index + 1) % this.active.length;
			this.ready = e.elapsed + Math.max(.36, .9 - .068 * (this.active.length - 1) - .055 * (a - 1));
			let { x: l, y: h, d: f } = s, c = [], u = 2.65 + .52 * a;
			this.cast = {
				at: e.elapsed,
				x: l,
				y: h,
				d: f,
				r: u,
				combo: r,
				lines: c
			};
			let d = i.damage * Rd(o) * (n.bonus === "power" ? 1.8 : 1.18) * Math.sqrt(e.rounds), p = [], m = (w, B = 1) => {
				if (!e.live || w.hp <= 0 || w.kind === "block" || w.d <= 0 || p.includes(w)) return;
				p.push(w);
				let x = w.hp;
				e.hit(w, d * B, false);
				!(w.hp >= x) && (n.bonus === "slow" && (w.cold = Math.max(w.cold, 1.9 + a * .36)), n.bonus === "burn" && (w.burn = Math.max(w.burn, 2.2 + a * .55)), n.bonus === "break" && (w.brittle = e.elapsed + 1.2 + .35 * a));
			};
			m(s);
			let A = e.enemies.length + +!!e.boss, v = (w) => e.enemies[w] || e.boss, g = (w, B, x) => {
				let D = B * B, E;
				for (let y = 0; y < A; y++) {
					let Q = v(y);
					if (!Q || Q.hp <= 0 || Q.kind === "block" || Q.d <= 0 || p.includes(Q) || Q === w) continue;
					let j = (w.x - Q.x) ** 2 + (w.d - Q.d) ** 2;
					j < D && (D = j, E = Q);
				}
				return E && (c.push({
					x: w.x,
					y: w.y,
					d: w.d,
					tx: E.x,
					ty: E.y,
					td: E.d
				}), m(E, x)), E;
			};
			if (n.shape === "fork" || n.shape === "relay") {
				let w = s;
				for (let B = 0; B < a + 2; B++) {
					let x = g(w, 5.2 + a * .86, 1 - .08 * B);
					if (!x) break;
					n.shape === "relay" ? w = x : n.bonus === "arc" && g(x, 3.6, .55);
				}
				return;
			}
			if (n.shape === "ring") {
				for (let w = 0; w < A; w++) {
					let B = v(w);
					B && B !== s && (B.x - l) ** 2 + (B.d - f) ** 2 <= (u + B.r) ** 2 && m(B);
				}
				return;
			}
			let b = (w, B, x) => {
				let D = Math.sin(w), E = Math.cos(w), y = E < 0 ? Math.min(B, Math.max(0, (f - .6) / -E)) : Math.min(B, (e.fireLine + 5 - f) / Math.max(.001, E));
				if (y <= 0) return;
				let Q = l + y * D, j = f + y * E;
				c.push({
					x: l,
					y: h,
					d: f,
					tx: Q,
					ty: h,
					td: j
				});
				let T = s, M = 0;
				for (let S = 0; S < A; S++) {
					let R = v(S);
					if (!R || R === s || R.hp <= 0 || R.kind === "block" || p.includes(R)) continue;
					let I = R.x - l, W = R.d - f, X = I * D + W * E;
					X < 0 || X > y + R.r || Math.abs(I * E - W * D) > x + R.r || (m(R), X > M && (T = R, M = X));
				}
				n.bonus === "arc" && e.live && g(T, 4.6, .64);
			}, k = Math.atan2(i.vx, i.vd);
			if (n.shape === "rail" && b(k, 12 + 4 * a, .38 + .18 * a), n.shape === "cross") for (let w of [-1, 1]) b(k + w * .48, 9 + 1.8 * a, .36);
			if (n.shape === "star") for (let w = 0; w < 4; w++) b(Math.PI * w / 2, 4.4 + 1.1 * a, .42);
			if (n.shape === "fan") for (let w = -a - 1; w <= a + 1; w++) b(k + .78 * w / (a + 1), 6.4 + a, .22);
		}
	};
	function statCapFor(t, e) {
		if (t.rules !== 790) return statCaps[e];
		switch (e) {
			case "rounds": return Math.min(16, 4 + Math.ceil(t.round / 4));
			case "rate": return Math.min(820, 220 + Math.floor(t.round / 2) * 24);
			case "reach": return Math.min(23, 9 + Math.floor(t.round / 3));
			case "squadRounds": return Math.min(7, 3 + Math.ceil(t.round / 11));
			case "effect": return Math.min(8, 4 + Math.floor(t.round / 6));
			default: return statCaps[e];
		}
	}
	var mt = (t) => t.rules === 790 ? 44 : 28;
	function Ec(t, e, s, i) {
		let r = e / (s * .01 * (i ? 1.42 : 1));
		return t.rules === 790 && r < .032 ? .021 + .011 * (r / .032) ** 1.55 : r;
	}
	var wi = [
		0,
		1,
		2,
		4,
		8,
		16,
		32,
		64,
		128
	], Nt = [
		[
			"新兵",
			"单列点射",
			1604839,
			8575487
		],
		[
			"斥候",
			"交替齐射",
			572618,
			8585193
		],
		[
			"先锋",
			"穿阵光矛",
			10403289,
			2281471
		],
		[
			"雷卫",
			"跳跃电弧",
			8341976,
			15572991
		],
		[
			"破阵",
			"双翼贯穿",
			15370275,
			16768614
		],
		[
			"炽卫",
			"熔核爆裂",
			13509716,
			16749397
		],
		[
			"霜骑",
			"寒潮穿透",
			32692,
			4651770
		],
		[
			"星卫",
			"巡航追踪",
			12159553,
			16433734
		],
		[
			"天穹",
			"相位合击",
			6896334,
			6619110
		]
	], Cc = [
		1,
		2,
		3,
		5,
		8,
		12
	], sectorPalette = [
		3311848,
		1755069,
		5609185,
		8736977,
		15618625,
		16100133
	], Qc = [
		"gun",
		"side",
		"mech",
		"pet"
	], $o = {
		gun: [
			"标准",
			"聚能",
			"双轨",
			"分光",
			"超载",
			"星核"
		],
		side: [
			"随行",
			"分翼",
			"交叉",
			"回旋",
			"锁阵",
			"天网"
		],
		mech: [
			"外骨骼",
			"护肩",
			"重拳",
			"裂地",
			"磁暴",
			"巨神"
		],
		pet: [
			"幼体",
			"护甲",
			"双翼",
			"共鸣",
			"领主",
			"幻兽"
		]
	};
	function Dc(t) {
		if (t.warning) return true;
		for (let e of t.hazards) if (e.d < 9 && Math.abs(e.x - t.x) < 3.3) return true;
		return false;
	}
	function Ms(t) {
		return t < 1 ? 0 : t < 2 ? 1 : t < 4 ? 2 : t < 8 ? 3 : t < 16 ? 4 : t < 32 ? 5 : t < 64 ? 6 : t < 128 ? 7 : 8;
	}
	function xi(t, e, s) {
		let i = wi[e + 1];
		return !i || !s || t === wi[e] ? 0 : Math.min(s, Math.ceil(s * (t - wi[e]) / (i - wi[e])));
	}
	function En(t, e) {
		let s = e === "gun" ? t.gearLevel.gun : e === "mech" ? t.gearLevel.suit + t.shell : e === "pet" ? t.gearLevel.pet + t.companion : t.gearLevel.side + t.mount;
		return Math.max(t.levels[e], s);
	}
	function vt(t, e) {
		let s = En(t, e);
		return s < 2 ? 0 : s < 3 ? 1 : s < 5 ? 2 : s < 8 ? 3 : s < 12 ? 4 : 5;
	}
	function Tc(t, e, s) {
		if (t < 2) return "rifle";
		let i = e + s & 7;
		return i !== 0 && !(t >= 4 && i === 4) && !(t >= 7 && i === 2) ? "rifle" : t === 8 ? i === 0 ? "arc" : i === 4 ? "glacier" : "nova" : t === 7 ? "seeker" : t === 6 ? "glacier" : t === 5 ? "nova" : t === 3 ? "arc" : "rail";
	}
	function makeTalent(t, e, s, i, r, n) {
		return {
			key: t,
			path: e,
			name: s,
			effect: n[0],
			icon: i,
			art: r,
			tiers: n
		};
	}
	var Sc = [
		makeTalent("trident", "gun", "三叉星芒", "prism", 0, [
			"主武器展开双翼，每 4 轮追加两束贯穿光。",
			"改为每 3 轮，三束光交叉穿阵。",
			"每 2 轮展开五束贯穿光，枪口长出晶冠。"
		]),
		makeTalent("polarity", "gun", "冰火双相", "glacier", 2, [
			"每 5 轮交替留下冰场或火池。",
			"每 4 轮同时落下冰场和火池。",
			"每 3 轮冰火交叠，追加一道爆裂光柱。"
		]),
		makeTalent("skate", "gun", "折返弹道", "rail", 3, [
			"横移后停步，两翼向落点前方交叉扫射。",
			"交叉射线冻结目标，再扫一次。",
			"停步打出三重交叉，追加贯穿中线。"
		]),
		makeTalent("oath", "troop", "不灭军团", "veteran", 5, [
			"受击时士兵损失减半，零头累计。",
			"士兵损失仅剩四分之一，零头累计。",
			"本局全军永不减员，惩罚门也不能带走士兵。"
		]),
		makeTalent("echoRanks", "troop", "镜像列兵", "gunner", 6, [
			"每 6 轮，两列士兵的幻影突向前方。",
			"每 5 轮，增至四列并抛出冰环。",
			"每 4 轮，全线六列幻影突击，穿过敌阵。"
		]),
		makeTalent("standard", "troop", "凯旋战旗", "ranger", 8, [
			"每次晋阶补 1 层护甲，震开前排。",
			"晋阶再补 10 生命，震荡扩大。",
			"晋阶再进入 2 秒超频，追加三列冲击。"
		]),
		makeTalent("mirrorplate", "mech", "镜面壁垒", "plate", 13, [
			"消耗护甲时清空敌弹，向前反射冲击。",
			"反射两次，并回复 8 生命。",
			"反射三次，每两次挡伤补 1 层护甲。"
		]),
		makeTalent("piston", "mech", "火箭重拳", "titan", 10, [
			"每次机甲震荡向前打出一记贯穿重拳。",
			"双拳交替夹击，震裂目标身后。",
			"双拳击穿战场，落点再引爆三次。"
		]),
		makeTalent("well", "mech", "黑洞装甲", "reactor", 12, [
			"每 6 秒产生一个黑洞，减速并碾压敌群。",
			"间隔 5 秒，黑洞消失时爆破。",
			"每 4 秒双黑洞对撞，贯通整条战线。"
		]),
		makeTalent("hatch", "pet", "雏龙孵化", "dragon", 15, [
			"伙伴每 6 次攻击，召来一轮龙焰。",
			"每 5 次攻击，双龙从两翼吐息。",
			"每 4 次攻击，三片龙焰持续灼烧。"
		]),
		makeTalent("packmark", "pet", "狼群印记", "wolf", 16, [
			"每逢击破奖励，伙伴召来兽群夹击。",
			"再出现两头追击兽，冻结前排。",
			"狼群三连击，额外回复 15 生命。"
		]),
		makeTalent("glowwing", "pet", "不死鸟", "warden", 18, [
			"首次濒死复苏，回复 15% 生命，每个宝箱重置。",
			"复苏回复 25%，展开火翼清弹。",
			"复苏回复 40%，并获得 3 层护甲。"
		]),
		makeTalent("eclipse", "side", "月刃回旋", "disk", 21, [
			"副武器每 5 次攻击掷出回旋刃。",
			"每 4 次攻击，左右双刃追击。",
			"每 3 次攻击，三刃回旋后横扫敌阵。"
		]),
		makeTalent("saturn", "side", "卫星拦截", "orbit", 24, [
			"每 5 秒拦下 1 枚来弹并反击。",
			"每 4 秒拦下 2 枚，反射电弧。",
			"每 3 秒拦下 3 枚，追加一轮电暴。"
		]),
		makeTalent("auger", "side", "螺旋双钻", "drill", 23, [
			"副武器每 6 次攻击打出双轨螺旋。",
			"每 5 次攻击再穿透中心一列。",
			"每 4 次攻击，双钻会合并引爆。"
		]),
		makeTalent("orbital", "support", "天基光柱", "npc-jet", 28, [
			"自动空袭落下时追加轨道光柱。",
			"左右各追加一道光柱。",
			"三道光柱连成一道灼烧火墙。"
		]),
		makeTalent("reserves", "support", "补给降落伞", "medic", 26, [
			"每次主动支援恢复 12 生命。",
			"再补 1 层护甲和 20% 能量。",
			"双倍补给，并立刻触发一次空袭。"
		]),
		makeTalent("cyclone", "support", "风暴编队", "chopper", 29, [
			"每 6 秒两架战机交叉扫射。",
			"每 5 秒再补一道横扫，冻结前排。",
			"每 4 秒编队往返突击，清空敌弹。"
		]),
		makeTalent("marrow", "life", "生命熔炉", "medic", 33, [
			"每次击破奖励，生命上限与当前生命 +3。",
			"每次改为 +4，释放生命震荡。",
			"每次改为 +5，额外回复 1% 最大生命。"
		]),
		makeTalent("ironblood", "life", "逆鳞之心", "core", 32, [
			"损失生命时按最大生命向两侧反击。",
			"每次再反击一轮，血量越低威力越强。",
			"三轮反击，并清除身前的敌弹。"
		]),
		makeTalent("reservoir", "life", "溢出护盾", "aegis", 30, [
			"每累计溢出 36 点治疗，转化为 1 层护甲。",
			"只需溢出 24 点治疗。",
			"只需溢出 16 点，转化时再发出脉冲。"
		])
	];
	function makeEvent(t, e, s, i, r) {
		return {
			at: t,
			name: e,
			action: s,
			names: i.split(" "),
			threat: r
		};
	}
	var It = [
		makeEvent(10, "裂光海", "分裂成三束折光，扫过敌阵", "三相日轮 银翼突阵 钻石外壳 霜牙分身 双星折跃 极昼航线 光合作用", "镜鳐绕行，侧翼聚拢"),
		makeEvent(20, "引力井", "展开漩涡减速敌群，再向内爆破", "坍缩之眼 重力围城 深渊磁极 虚空蛛巢 漩涡飞轮 黑潮空投 引力虹吸", "甲虫列阵，横向封锁"),
		makeEvent(32, "雷云塔", "落下三列雷暴，向两翼放电", "天穹电轨 雷矛哨兵 雷鸣之锤 云端雷兽 九霄电环 暴雨中队 雷霆心跳", "雷塔停步，射出散弹"),
		makeEvent(44, "永霜带", "竖起两道交错冰墙，冻结横队", "极光十字 冰甲方阵 冻原要塞 寒羽归巢 冰海回轮 白夜轰鸣 霜愈之种", "冰轮变速，追击空隙"),
		makeEvent(56, "陨石雨", "落下五颗燃烧的流星", "流火天幕 陨铁先锋 焚星炉心 烈阳幼龙 星落连弩 晨星舰队 余烬新生", "彗星兽向中路急冲"),
		makeEvent(68, "无声峡谷", "左右兽影夹击后由中心突围", "穿山光弩 暗影骑兵 断谷巨臂 长牙兽王 追魂飞梭 低空掠影 血色潮汐", "巨蝎抛出两只幼体"),
		makeEvent(80, "日蚀湾", "三片月刃持续切割，再放出光环", "日食之眼 弧月战团 断月甲胄 啸月之灵 星环潮汐 日冕飞阵 月相赐福", "环卫机轮转，护送前锋"),
		makeEvent(92, "脉冲城", "三道波纹依次扫过近中远处", "谐振晶炮 震荡前线 共鸣地核 堵路巨犀 脉冲双环 破云音爆 动脉波动", "脉冲机发射两轮点射"),
		makeEvent(104, "镜像界", "两翼射线反射成菱形包围圈", "万象镜面 镜中铁骑 反物质盾 双生灵兽 四极影刃 极光投影 镜湖重生", "幻影蝶交错换位"),
		makeEvent(116, "终星核", "中心光柱引爆两翼，再落下星雨", "超新星核 破晓军魂 创世巨神 星界凤凰 终焉之轮 黎明天网 世界之心", "星核巨像带队突围")
	], Id = {
		gun: "追加贯穿光",
		troop: "召来两翼突击",
		mech: "近处再震荡",
		pet: "附带冰域",
		side: "双刃追击",
		support: "补充支援能量",
		life: "回复生命并反震"
	}, Rc = (t) => It.flatMap((e, s) => t.map((i, r) => ({
		key: "relic" + s + "_" + r,
		path: i,
		name: e.names[r],
		icon: [
			"prism",
			"ranger",
			"titan",
			"wolf",
			"disk",
			"npc-jet",
			"medic"
		][r],
		art: s === 9 && r === 0 ? 35 : r * 5 + ([
			2,
			0,
			3,
			1,
			4,
			2,
			1,
			4,
			0,
			3
		][s] + r) % 5,
		chapter: s,
		since: e.at,
		effect: e.action + "。" + Id[i] + "。"
	})));
	function zc(t) {
		let e = -1;
		for (let s = 0; s < It.length && t > It[s].at; s++) e = s;
		return e;
	}
	function Ic(t) {
		return t.art !== undefined ? t.art : {
			focus: 4,
			burst: 0,
			pierce: 2,
			flare: 28,
			rally: 6,
			banner: 8,
			rescue: 7,
			pulse: 12,
			aegis: 13,
			smash: 10,
			nest: 17,
			bond: 15,
			echo: 16,
			twin: 20,
			cycle: 24,
			heavy: 23,
			wing: 29,
			boost: 27,
			resupply: 26,
			pin: 2,
			scatterfire: 0,
			crossfire: 3,
			brake: 4,
			ember: 1,
			duelist: 4,
			flank: 0,
			snare: 3,
			tempo: 1,
			wedge: 6,
			reserve: 8,
			cadet: 7,
			volley: 6,
			laststand: 5,
			march: 8,
			watch: 9,
			battery: 8,
			bastion: 5,
			impact: 10,
			riposte: 13,
			forge: 11,
			magnet: 12,
			ram: 14,
			cryo: 13,
			quench: 11,
			seismic: 10,
			anchor: 14,
			hound: 16,
			brood: 15,
			tundra: 18,
			feast: 19,
			clockwork: 17,
			whistle: 19,
			pounce: 16,
			fang: 16,
			phoenix: 18,
			moon: 21,
			prongs: 22,
			converge: 20,
			mine: 20,
			salvage: 24,
			sunder: 23,
			escort: 24,
			mirror: 22,
			arcdisc: 21,
			salvo: 29,
			relay: 25,
			medevac: 26,
			strafe: 25,
			blackout: 27,
			refuel: 25,
			thunder: 27,
			response: 26,
			heart: 30,
			patch: 31,
			sap: 33,
			rind: 32,
			renew: 33,
			thorn: 32,
			courage: 34,
			breath: 30,
			reflex: 31,
			mend: 34,
			stream: 30,
			rest: 33
		}[t.key] ?? 35;
	}
	var Ld = {
		gun: "贯星轨道",
		troop: "先锋连队",
		mech: "地脉装甲",
		pet: "雷纹契约",
		side: "双月飞盘",
		support: "净空机群",
		life: "心脉共振"
	};
	function makeBuild(t, e, s, i, r, n) {
		return {
			title: t,
			icon: e,
			color: s,
			detail: i,
			final: r,
			ultimate: n
		};
	}
	var mr = {
		gun: [makeBuild("折光游侠", "prism", "#45eeff", "肩部展开晶翼，三束折射光横切敌阵。", "七曜棱镜", "折射扩大成七束，中心再分裂出横向光刃。"), makeBuild("陨星猎手", "nova", "#ffb047", "背部升起熔核，连续标记两处落星。", "恒星风暴", "五颗陨星连落，在着陆区留下持续灼烧。")],
		troop: [makeBuild("疾风先锋", "ranger", "#6fffe1", "全队亮起青色翼旗，左右两路先锋斜线冲锋。", "千骑破阵", "增至四路冲锋，随后中央纵队贯穿战场。"), makeBuild("寒铁卫队", "veteran", "#90bcff", "前排换装冰蓝盾徽，沿路展开减速冰墙。", "永冻堡垒", "三重冰墙逐排推进，冻住命中的敌群。")],
		mech: [makeBuild("雷铸巨像", "tesla", "#c699ff", "双肩树起导电角，落雷后向两侧分叉。", "天罚雷神", "连续雷击三处，每次都能沿横向传导。"), makeBuild("引力重装", "reactor", "#6bf4ff", "背部磁环旋转，目标脚下形成持续减速力场。", "双星引擎", "两处力场同时压制，能量桥贯穿两个中心。")],
		pet: [makeBuild("焰翼龙群", "dragon", "#ff994e", "召来一只火翼兽，周期喷吐三道扇形火焰。", "赤焰双生", "另一侧再召来一只火翼兽，交叉吐息并留下火池。"), makeBuild("追月狼群", "wolf", "#baff73", "青绿狼灵沿两条路线朝目标飞扑。", "群狼夜行", "三只狼灵分四路撕开敌阵，再跃向后排。")],
		side: [makeBuild("环月卫星", "disk", "#87e6ff", "双侧装配环刃，向前投放一组持续旋切的月轮。", "月蚀星环", "三轮在敌阵交错旋切，外圈附加冰冻。"), makeBuild("猎隼阵列", "drill", "#ffa065", "两翼展开定向浮游炮，锁定精英交叉集火。", "天网封锁", "增至四翼，交叉集火后再追击纵深目标。")],
		support: [makeBuild("星标指挥", "npc-jet", "#83afff", "蓝色侦察机在上空巡航，依次轰击三处地标。", "北斗天阵", "七个地标接力引爆，照亮整条战线。"), makeBuild("风暴航队", "chopper", "#5affde", "两艘绿色飞行器掠过，一道电幕横扫前排。", "极光舰队", "三道电幕交替横扫，命中后减速并放电。")],
		life: [makeBuild("翠心守卫", "medic", "#58ffae", "双肩长出护翼，生命脉冲扩大并回复生命。", "常青之盾", "双重脉冲清场，每次恢复生命和一层护甲。"), makeBuild("赤心斗士", "core", "#ff9577", "脊背展开赤色晶刺，损失生命会强化反震。", "不屈之心", "三次连续反震，低血量时冲击更强。")]
	}, makeSynergy = (t, e, s, i, r, n, a) => ({
		a: t,
		b: e,
		id: s,
		name: i,
		desc: r,
		icon: n,
		color: a
	}), Cn = [
		makeSynergy("gun", "troop", "salute", "百步齐鸣", "弧形散射与两翼突击交汇。", "scatter", "#ffd25e"),
		makeSynergy("gun", "mech", "railcut", "裂地光轨", "纵向光轨犁开地面，沿线爆发三次震荡。", "rail", "#ffd479"),
		makeSynergy("gun", "pet", "comet", "追星兽群", "兽影飞扑后，星火在目标背后分裂。", "wolf", "#dafe62"),
		makeSynergy("gun", "side", "iris", "万花镜", "四束侧光向焦点汇聚，再沿十字折返。", "prism", "#94f4ff"),
		makeSynergy("gun", "support", "beacon", "天基点名", "锁定精英，先导光束引来连续两次天击。", "nova", "#ffd656"),
		makeSynergy("troop", "mech", "fort", "壁垒推进", "步兵掩护机甲推进，冰墙通过后重拳落地。", "plate", "#88d9ff"),
		makeSynergy("troop", "pet", "hunt", "围猎号角", "狼灵封锁两翼，中央猎群冲向敌阵。", "ranger", "#a2ff9d"),
		makeSynergy("troop", "side", "cross", "交叉防线", "两组交叉光刃横跨战线，拦截一颗来弹。", "orbit", "#80f6ed"),
		makeSynergy("troop", "support", "drop", "空降突击", "空投连续冲击两处落点，同时招募两人。", "chopper", "#61edfa"),
		makeSynergy("mech", "pet", "frost", "霜兽践踏", "兽影引发冰震，随后在原地留下冻结场。", "warden", "#8deaff"),
		makeSynergy("mech", "side", "forgebeam", "磁轨熔断", "双列磁轨穿过持续灼烧的中央熔池。", "drill", "#ffa379"),
		makeSynergy("mech", "support", "dome", "雷暴护航", "雷区落下时拦截能量弹，并给队长补一层盾。", "aegis", "#9cafff"),
		makeSynergy("pet", "side", "pack", "蜂巢追击", "旋刃锁住前排，伙伴从两侧追猎。", "wisp", "#abff78"),
		makeSynergy("pet", "support", "sunbird", "不死鸟", "空中落下火羽，展开扇形烈焰。", "dragon", "#ffae4b"),
		makeSynergy("side", "support", "orbitfall", "月落长空", "横扫航线，在左右两端留下旋转冰轮。", "disk", "#8cbfff"),
		makeSynergy("gun", "life", "vein", "贯心弹幕", "以最大生命增强三道贯穿弹幕。", "rail", "#58ffa6"),
		makeSynergy("troop", "life", "marching", "军团医护", "阵前释放治疗冲击并补员。", "medic", "#6ee9ae"),
		makeSynergy("mech", "life", "briar", "荆棘装甲", "震荡时回复一层护甲。", "plate", "#82ffc0"),
		makeSynergy("pet", "life", "leech", "汲取兽群", "兽群冲锋，为队长汲取生命。", "wolf", "#a6ff78"),
		makeSynergy("side", "life", "petal", "生命飞轮", "飞轮扫过目标，回复少量生命。", "disk", "#67ffc5"),
		makeSynergy("support", "life", "rain", "再生空投", "支援空投造成震荡并充能。双修成型后，空袭留下由生命驱动的拦截带。", "core", "#57ffad")
	];
	function el(t) {
		return Cn.filter((e) => t[e.a] >= 2 && t[e.b] >= 2);
	}
	function Lc(t, e) {
		return t[e] < 2 ? Cn.filter((s) => s.a === e && t[s.b] >= 2 || s.b === e && t[s.a] >= 2) : [];
	}
	var Es = (t, e) => t[e] ? mr[e][t[e] - 1] : undefined;
	function fs(t, e, s) {
		let i = Es(e, s);
		return t[s] >= 5 && i ? t[s] >= 8 ? i.final : i.title : t[s] >= 3 ? Ld[s] : "";
	}
	function Fc(t, e, s) {
		let i = t[s];
		return i < 3 ? 0 : i < 5 || !e[s] ? 1 : e[s] + (i < 8 ? 1 : 3);
	}
	var Qn = (t) => 16 - 2 * Math.min(3, Math.max(0, t)), buildSlots = [
		"gun",
		"troop",
		"mech",
		"pet",
		"side",
		"support",
		"life"
	], buildSlotInfo = {
		gun: {
			title: "主武器",
			icon: "gatling",
			color: "#ffcb44",
			summary: "威力、射速、射程、弹量和弹射都可积累。"
		},
		troop: {
			title: "士兵",
			icon: "gunner",
			color: "#54e8f5",
			summary: "招募士兵，单独提高士兵的弹量、威力和军阶。"
		},
		mech: {
			title: "机甲",
			icon: "titan",
			color: "#c899ff",
			summary: "穿戴外骨骼，定时释放冲击波。"
		},
		pet: {
			title: "召唤物",
			icon: "dragon",
			color: "#9ff686",
			summary: "伙伴自主攻击，成长后增派僚机。"
		},
		side: {
			title: "副武器",
			icon: "orbit",
			color: "#ff925f",
			summary: "侧翼自动开火，追加追踪弹。"
		},
		support: {
			title: "空中支援",
			icon: "npc-jet",
			color: "#6da9ff",
			summary: "呼叫自动空袭，手动支援仍可独立使用。"
		},
		life: {
			title: "生命",
			icon: "medic",
			color: "#66f1a5",
			summary: "提升生命上限、恢复生命，以最大生命驱动脉冲。"
		}
	}, sl = {
		gun: "每 5 轮追加贯穿光束",
		troop: "拾取宝箱后增援 6 人，两翼定期冲锋",
		mech: "每次震荡向左右扩散冲击",
		pet: "伙伴出击附带连锁电弧",
		side: "副武器追加双向飞盘",
		support: "局部轰炸拦截远处敌弹，载荷可强化破核伤害",
		life: "生命脉冲回血并追加破核伤害，进化后闪避重击可恢复已损生命的 6%"
	};
	function makePathNode(t, e, s, i, r) {
		return {
			key: t,
			path: e,
			name: s,
			effect: i,
			icon: r
		};
	}
	var Fd = [
		{
			key: "flankLine",
			path: "troop",
			name: "雁翼夹击",
			effect: "横排展开为双翼，向同一目标交叉射击。",
			icon: "ranger",
			art: 8,
			basic: true,
			since: 5
		},
		makePathNode("focus", "gun", "孤胆超载", "队长每发威力额外提升 55%，不需要士兵。", "rail"),
		makePathNode("burst", "gun", "追光连击", "每三轮再发一组追踪弹。满 4 组后继续提高威力。", "seeker"),
		makePathNode("pierce", "gun", "贯穿核心", "主弹多穿透 1 个目标，队长对精英与首领额外增伤 35%。", "through"),
		makePathNode("rally", "troop", "集结号令", "增援 12 名士兵，立即获得 1 次全军晋阶。", "gunner"),
		makePathNode("banner", "troop", "王牌军团", "士兵威力额外提升 45%，增援 7 人。", "veteran"),
		makePathNode("rescue", "troop", "补员运输", "增援 5 人。每过两道门补充 2 名士兵。", "medic"),
		makePathNode("pulse", "mech", "震荡引擎", "机甲冲击波额外增伤 65%，冲击范围扩大。", "reactor"),
		makePathNode("aegis", "mech", "反应壁垒", "额外获得 2 盾。每个宝箱额外回复 1 盾。", "aegis"),
		makePathNode("smash", "mech", "裂地重击", "冲击波命中时追加一次区域打击，威力随等级提升。", "titan"),
		makePathNode("nest", "pet", "编队召唤", "增加 1 架随行僚机。满 4 架后继续提升火力。", "wisp"),
		makePathNode("bond", "pet", "同调契约", "伙伴攻击额外增伤 65%，出击间隔缩短。", "dragon"),
		makePathNode("echo", "pet", "共鸣脉冲", "伙伴出手时，在目标处追加一次范围冲击。", "wolf"),
		makePathNode("twin", "side", "双翼齐射", "每次副武器攻击再追加两束追踪弹，最多四对。", "orbit"),
		makePathNode("cycle", "side", "高速回路", "副武器攻击频率提升 35%，最高三倍，此后继续增加威力。", "tesla"),
		makePathNode("heavy", "side", "聚能矩阵", "副武器额外增伤 75%，主武器不受影响。", "plasma"),
		makePathNode("wing", "support", "密集空袭", "加快自动空袭，最短间隔 3.9 秒。首次空袭提前。", "npc-jet"),
		makePathNode("boost", "support", "超频续航", "主动支援的超频延长 1 秒，支援充能速度提升。", "core"),
		makePathNode("resupply", "support", "空投护盾", "主动支援额外补 1 盾，立刻获得 1 盾。", "plate"),
		makePathNode("pin", "gun", "定星射线", "每 4 轮向目标打出一道长直光痕。", "rail"),
		makePathNode("scatterfire", "gun", "扇形脉冲", "每 6 轮向前方展开五道扇形弹流。", "scatter"),
		makePathNode("crossfire", "gun", "交错棱镜", "每 7 轮让两道光线在目标处交叉。", "prism"),
		makePathNode("brake", "gun", "急停回击", "快速横移后停步，向落点前方释放冰环。", "ice"),
		makePathNode("ember", "gun", "余火印记", "每 5 轮在命中区域留下持续燃烧的火圈。", "fire"),
		makePathNode("duelist", "gun", "决斗时刻", "主武器对首领和护盾核心额外增伤 45%。", "nova"),
		makePathNode("flank", "gun", "侧向追猎", "每 8 轮从道路两侧分别追击敌人。", "seeker"),
		makePathNode("snare", "gun", "电弧跳弹", "每 9 轮在三个邻近目标间引发连锁放电。", "arc"),
		makePathNode("tempo", "gun", "疾速节拍", "每 20 次击破进入短暂超频。", "gatling"),
		makePathNode("wedge", "troop", "楔阵突击", "每 4 秒从两翼向前排中线发起夹击。", "ranger"),
		makePathNode("reserve", "troop", "后备梯队", "每个宝箱增援 5 名士兵，满编时计入训练。", "gunner"),
		makePathNode("cadet", "troop", "精准征召", "精准过门额外招募 3 名士兵。", "medic"),
		makePathNode("volley", "troop", "全线齐射", "每 6 轮由士兵向前方发出三列光矢。", "rifle"),
		makePathNode("laststand", "troop", "战地重组", "首次损失时补回 4 名，每个宝箱重置。", "plate"),
		makePathNode("march", "troop", "行军雷鼓", "每次晋阶对前方敌人释放一道横向冲击。", "sapper"),
		makePathNode("watch", "troop", "斥候标记", "每 5 秒冻结一群敌人，优先选择精英。", "glacier"),
		makePathNode("battery", "troop", "协同供能", "每次过门，随行人数越多，额外充能越多。", "core"),
		makePathNode("bastion", "troop", "钢铁队列", "普通碰撞每次少损失 1 名士兵，至少损失 1 名。", "veteran"),
		makePathNode("impact", "mech", "过载铁拳", "机甲每次震荡对中心目标追加单点打击。", "titan"),
		makePathNode("riposte", "mech", "碎甲反击", "消耗护甲时前方产生扇形冲击。", "reactor"),
		makePathNode("forge", "mech", "装甲锻炉", "每精准通过 3 道门回复 1 层护甲。", "plate"),
		makePathNode("magnet", "mech", "磁力陷阱", "每 4 秒展开一片持续减速的磁场。", "tesla"),
		makePathNode("ram", "mech", "冲压引擎", "快速横移后停步，向前方冲出一道重锤波。", "dash"),
		makePathNode("cryo", "mech", "冷却液", "冲击波会冻结附近目标，使其减速并易伤。", "warden"),
		makePathNode("quench", "mech", "急速散热", "提高机甲震荡频率，最短间隔 0.55 秒。", "aegis"),
		makePathNode("seismic", "mech", "地震余波", "每 3 次震荡沿战线留下三段裂地冲击。", "nova"),
		makePathNode("anchor", "mech", "镇场巨像", "首领登场后向核心释放一次大范围重击。", "drill"),
		makePathNode("hound", "pet", "猎犬突袭", "每 4 秒追加一次沿地面追击的兽影。", "wolf"),
		makePathNode("brood", "pet", "雏龙吐息", "伙伴每 5 次出击向扇形区域喷射火焰。", "dragon"),
		makePathNode("tundra", "pet", "霜羽之巢", "伙伴每 4 次出击在目标身边留下冰域。", "warden"),
		makePathNode("feast", "pet", "生命回响", "每击破 80 个目标，队长回复 8 点生命。", "medic"),
		makePathNode("clockwork", "pet", "机械蜂巢", "僚机攻击间隔缩短，至少有一架护航。", "wisp"),
		makePathNode("whistle", "pet", "集结哨", "每次过门，伙伴立即再次出击并对前方放电。", "chopper"),
		makePathNode("pounce", "pet", "合围捕猎", "每 6 秒两只兽影交叉冲击最近的目标。", "titan"),
		makePathNode("fang", "pet", "破冰利齿", "所有攻击对冻结目标额外增伤 30%。", "ice"),
		makePathNode("phoenix", "pet", "涅槃火羽", "每次主动支援后，伙伴召来两处火雨。", "fire"),
		makePathNode("moon", "side", "回旋月刃", "副武器每 4 次开火生成一圈旋转月刃。", "disk"),
		makePathNode("prongs", "side", "分叉闪电", "副武器每 5 次开火向两翼释放电弧。", "tesla"),
		makePathNode("converge", "side", "交叉锁定", "每 3 秒从道路两侧发出交叉追击光束。", "prism"),
		makePathNode("mine", "side", "灼热信标", "每 4 秒在前排布置持续灼烧的信标。", "plasma"),
		makePathNode("salvage", "side", "能量回收", "每次副武器开火回复少量支援能量。", "core"),
		makePathNode("sunder", "side", "螺旋凿击", "副武器每 6 次开火纵向贯穿一列敌人。", "drill"),
		makePathNode("escort", "side", "护航拦截", "每隔 5 秒拦截一颗来袭能量弹。", "orbit"),
		makePathNode("mirror", "side", "镜像接力", "每次精准过门，由两翼各发射一道穿透光束。", "through"),
		makePathNode("arcdisc", "side", "极光飞轮", "每 6 秒放出一对冻结敌人的旋转光轮。", "glacier"),
		makePathNode("salvo", "support", "同步轰炸", "每次主动支援额外打击三处敌阵。", "npc-jet"),
		makePathNode("relay", "support", "能量中继", "每次精准过门额外充能 15%。", "core"),
		makePathNode("medevac", "support", "空中医疗", "首次支援回复 14 点生命，每个宝箱重置。", "medic"),
		makePathNode("strafe", "support", "巡航扫击", "每 5 秒从左至右扫过敌方前排。", "chopper"),
		makePathNode("blackout", "support", "脉冲封锁", "自动空袭会冻结轰炸范围内的敌人。", "ice"),
		{
			...makePathNode("refuel", "support", "快速返航", "手动支援每级缩短 2 秒冷却，最低 10 秒。", "dash"),
			since: 2,
			tiers: [
				"手动支援冷却缩短至 14 秒。",
				"手动支援冷却缩短至 12 秒。",
				"手动支援冷却缩短至 10 秒。"
			]
		},
		makePathNode("flare", "support", "援军信号", "每击破 35 个目标，召来一次定点空袭。", "nova"),
		makePathNode("thunder", "support", "雷暴云团", "每 6 秒在敌阵上空制造持续放电区。", "arc"),
		makePathNode("response", "support", "应急调度", "每次护甲或生命受损时充能 24%。", "hive"),
		makePathNode("heart", "life", "巨人之心", "生命上限再加 45，并回复等量生命。", "medic"),
		makePathNode("patch", "life", "急救储备", "额外回复 45 点生命，补 1 层护甲。", "aegis"),
		makePathNode("sap", "life", "生命汲取", "每击破 30 个目标回复 4 点生命。", "wolf"),
		makePathNode("rind", "life", "钢筋铁骨", "受到的生命伤害减少 10%，可叠至 40%。", "plate"),
		makePathNode("renew", "life", "细胞再生", "每过两道门恢复 6 点生命。", "medic"),
		makePathNode("thorn", "life", "荆棘血脉", "生命受损时向前释放反击震荡。", "reactor"),
		makePathNode("courage", "life", "背水一战", "生命不足一半，主武器威力提高 40%。", "core"),
		makePathNode("breath", "life", "极限呼吸", "擦身躲避攻击时回复 4 点生命。", "dash"),
		makePathNode("reflex", "life", "自愈中枢", "首次低于三成血自动回复 24 点，每个宝箱重置。", "hive"),
		makePathNode("mend", "life", "坚韧意志", "每个宝箱额外回复 18 点生命。", "warden"),
		makePathNode("stream", "life", "脉动之力", "每 5 轮射出按生命上限增强的光束。", "rail"),
		makePathNode("rest", "life", "完美修复", "精准过门额外回复 4 点生命。", "medic")
	];
	function makeBasicTalent(t, e, s, i, r, n, a, o, l = false) {
		return {
			key: t,
			path: e,
			name: s,
			effect: i,
			icon: r,
			art: n,
			basic: true,
			stat: a,
			amount: o,
			entry: l
		};
	}
	function yi(t, e, s, i, r) {
		return {
			key: "kit_" + t,
			path: e,
			name: s,
			effect: i,
			icon: t,
			art: r,
			basic: true,
			item: t,
			entry: true
		};
	}
	var Ud = [
		makeBasicTalent("moreShot", "gun", "子弹 +1", "每次开火多射一发。", "split", 0, "rounds", 1),
		makeBasicTalent("moreRate", "gun", "射速 +30%", "主枪开火更快。", "gatling", 3, "rate", 30),
		makeBasicTalent("moreReach", "gun", "射程 +4", "能更早打到远处的敌人。", "rail", 2, "reach", 4),
		makeBasicTalent("moreForce", "gun", "威力 +45%", "提高每颗主弹的伤害。", "nova", 1, "force", 45),
		makeBasicTalent("moreTeam", "troop", "增援 8 人", "士兵跟随你自动射击，满编后转为训练。", "gunner", 6, "men", 8, true),
		makeBasicTalent("moreTeamShot", "troop", "士兵弹量 +1", "每名士兵每轮多射一发。", "ranger", 7, "squadRounds", 1),
		makeBasicTalent("moreTeamHit", "troop", "士兵威力 +50%", "所有士兵的子弹都更强。", "veteran", 8, "squadPower", 50),
		makeBasicTalent("moreTeamRank", "troop", "全军升一阶", "提升整队战斗力，补充 2 名士兵。", "veteran", 9, "squadRank", 1),
		yi("wolf", "pet", "召唤战犬", "战犬扑向前排，撞伤附近的敌人。", 16),
		yi("dragon", "pet", "召唤飞龙", "飞龙在身旁自动喷射火球。", 15),
		makeBasicTalent("morePet", "pet", "伙伴火力 +2", "所有伙伴的火力提高两级。", "chopper", 17, "companion", 2),
		makeBasicTalent("swiftPet", "pet", "伙伴出击加快", "主要伙伴的攻击频率提高 25%。", "wisp", 19, "companion", 1),
		yi("orbit", "side", "加装双炮", "身旁两门小炮自动追击敌人。", 20),
		yi("plasma", "side", "加装肩炮", "自动发射熔岩球，炸开一片敌人。", 23),
		makeBasicTalent("moreSide", "side", "副武火力 +2", "所有副武器的火力提高两级。", "drill", 22, "mount", 2),
		makeBasicTalent("swiftSide", "side", "副武开火加快", "主要副武器的攻击频率提高 25%。", "tesla", 24, "mount", 1),
		yi("plate", "mech", "穿上重甲", "机甲定时砸击敌人，立即获得 2 层护甲。", 10),
		yi("aegis", "mech", "装上再生盾", "获得机甲和 1 层护甲，每过两门再补 1 层。", 13),
		makeBasicTalent("moreMech", "mech", "机甲威力 +2", "砸击威力提高两级。", "titan", 12, "shell", 2),
		makeBasicTalent("swiftMech", "mech", "机甲加速", "机甲砸击频率提高 25%。", "reactor", 11, "shell", 1),
		makeBasicTalent("startAir", "support", "呼叫轰炸机", "轰炸机定时出击，自动轰炸前方。", "npc-jet", 25, "supply", 1, true),
		makeBasicTalent("moreAir", "support", "空袭威力 +2", "自动轰炸威力提高两级。", "npc-jet", 28, "supply", 2),
		makeBasicTalent("fastAir", "support", "轰炸机加速", "自动轰炸频率加成 +25%，最短间隔 3.9 秒。", "chopper", 29, "supply", 1),
		makeBasicTalent("chargeAir", "support", "支援就绪", "手动支援立刻就绪，轰炸机自动出击。", "core", 27, "supply", 1, true),
		makeBasicTalent("moreLife", "life", "生命上限 +40", "最大生命和当前生命都增加 40。", "medic", 30, "maxHP", 40),
		makeBasicTalent("healLife", "life", "急救 +70", "立即回复最多 70 点生命。", "medic", 31, "hp", 70),
		makeBasicTalent("guardLife", "life", "护甲 +3", "获得 3 层护甲，抵挡普通伤害。", "plate", 32, "armor", 3),
		makeBasicTalent("bulkLife", "life", "补给背包", "生命上限和当前生命 +20，再补 1 层护甲。", "aegis", 34, "maxHP", 20)
	], Hc = buildSlots.flatMap((t, e) => mr[t].map((s, i) => ({
		key: "route_" + t + i,
		path: t,
		name: s.title,
		icon: s.icon,
		effect: s.detail,
		art: e === 0 ? i === 0 ? 2 : 1 : [
			2,
			6,
			12,
			15,
			20,
			25,
			30
		][e] + i,
		branch: i + 1
	}))), tl = [
		...Ud,
		...Fd,
		...Sc,
		...Hc,
		...Rc(buildSlots)
	], talentByKey = Object.fromEntries(tl.map((t) => [t.key, t])), emptyBuildLevels = () => ({
		gun: 0,
		troop: 0,
		mech: 0,
		pet: 0,
		side: 0,
		support: 0,
		life: 0
	}), Nc = () => ({
		gun: "rifle",
		troop: "gunner",
		ammo: "fire",
		side: "orbit",
		suit: "plate",
		pet: "dragon"
	}), vr = [
		{
			key: "rounds",
			name: "起始弹量",
			icon: "split",
			prices: [175, 315],
			show: (t) => t + 1 + " 发"
		},
		{
			key: "life",
			name: "队长生命",
			icon: "medic",
			prices: [55, 120],
			show: (t) => 100 + t * 12 + " 点"
		},
		{
			key: "force",
			name: "基础火力",
			icon: "rifle",
			prices: [
				55,
				85,
				150
			],
			show: (t) => 100 + t * 8 + "%"
		},
		{
			key: "armor",
			name: "初始装甲",
			icon: "plate",
			prices: [80, 140],
			show: (t) => t + " 层"
		},
		{
			key: "charge",
			name: "支援储能",
			icon: "npc-jet",
			prices: [55, 105],
			show: (t) => 15 + t * 12 + "%"
		}
	], Hd = () => ({
		rounds: 0,
		life: 0,
		force: 0,
		armor: 0,
		charge: 0
	}), Dn = () => ({ base: Hd() }), jc = [
		1,
		3,
		6,
		10,
		15,
		33,
		56,
		88
	], il = (t) => t < 88 ? jc.findIndex((e) => t < e) : Math.floor((Math.sqrt(1 + 8 * (t - 52)) - 1) / 2), Gc = (t) => jc[t] ?? (t + 1) * (t + 2) / 2 + 52;
	function Bi(t, e, s, i, r = false) {
		let n = buildSlots.filter((l) => !i.includes(l)), a = n.map((l) => {
			let h = s.reduce((c, u, d) => c + (u === l ? .35 + .65 * (d + 1) / s.length : 0), 0), f = (l === "gun" ? 1.42 : l === "troop" || l === "life" ? 1.06 : .72) + .74 * Math.sqrt(Math.min(45, e[l])) + 1.05 * h;
			return {
				k: l,
				w: r ? 1 : f
			};
		}), o = t() * a.reduce((l, h) => l + h.w, 0);
		for (let l of a) if (o -= l.w, o <= 0) return l.k;
		return n[0];
	}
	function rl(t) {
		let e = buildSlots.filter((s) => t[s] > 0);
		return e.length === 1 && t[e[0]] >= 4 ? e[0] : undefined;
	}
	function Nd(t) {
		return t.branch || t.key === "flankLine" ? 1 : t.basic ? t.stat === "force" || t.stat === "maxHP" ? 1 / 0 : 3 : t.tiers ? 3 : t.chapter !== undefined ? 1 / 0 : [
			"fang",
			"feast",
			"brood",
			"relay",
			"anchor",
			"sunder",
			"arcdisc",
			"tundra",
			"whistle",
			"mirror",
			"mark",
			"medevac",
			"forge",
			"blackout",
			"riposte",
			"courage",
			"impact",
			"watch",
			"ram",
			"laststand",
			"brake",
			"boost"
		].includes(t.key) ? 1 : t.key === "rind" ? 4 : 3;
	}
	var Uc = new Set([
		"focus",
		"pierce",
		"oath",
		"rally",
		"banner",
		"rescue",
		"pulse",
		"aegis",
		"nest",
		"bond",
		"twin",
		"cycle",
		"heavy",
		"wing",
		"boost",
		"resupply",
		"heart",
		"patch",
		"renew",
		"rind"
	]);
	function Oc(t, e, s, i, r = [], n = [], a = [], o = false, l = {}, h) {
		let f = seededRng(t ^ Math.imul(e, 39217) ^ Math.imul(i, 193331)), c = It.some((x) => x.at === e) && !i, u = (x) => x === "gun" || x === "life" || (x === "troop" && h ? h.soldiers > 0 : s[x] > 0), d = buildSlots.slice().sort((x, D) => p(D) - p(x));
		function p(x) {
			return (h?.lastPick === x ? 5 : 0) + Math.sqrt(s[x]) + a.slice(-9).reduce((D, E, y) => D + (E === x ? 1 + y * .26 : 0), 0);
		}
		let m = (x) => {
			let D = x.path;
			return x.branch || r.includes(x.key) || (l[x.key] || 0) >= Nd(x) || (x.since || 0) > e ? false : x.key === "flankLine" ? !!h && h.soldiers >= 2 : x.key === "refuel" ? !!h?.casts || s.support > 0 : !u(D) && !x.entry ? false : x.basic ? !(x.stat === "reach" && h && h.engagement >= mt(h) || x.stat === "rate" && h?.rules === 790 && h.rate > statCapFor(h, "rate") - 5 || x.stat && h && x.stat !== "men" && (x.stat === "hp" ? h.hp >= h.maxHP : h[x.stat] >= statCapFor(h, x.stat)) || x.item && h?.rank(x.item) && e < 3) : e === 1 || e === 2 && (!Uc.has(x.key) || !s[D]) || x.key === "fang" && h && !h.rank("ice") && !h.rank("warden") && !h.skill("tundra") && !h.skill("cryo") && h.load.gun !== "glacier" || l.oath >= 3 && ["bastion", "laststand"].includes(x.key) ? false : e > 3 || Uc.has(x.key) || !!x.tiers;
		}, A = tl.filter(m), v = [], g = new Set(), b = (x) => {
			v.push(x);
			x.chapter !== undefined && g.add(x.chapter);
		}, k = d.find((x) => u(x) && s[x] && A.some((D) => D.path === x)), w = h && d.find((x) => u(x) && s[x] >= 11 && !h.forms[x] && (x === k || e % 4 === 0 && !n.includes("route_" + x + "0")) && !n.slice(-6).includes("route_" + x + "0"));
		if (e >= 3 && !i && !c && w) for (let x of Hc) x.path === w && b(x);
		let B = tl.filter((x) => x.tiers).filter((x) => l[x.key] > 0 && l[x.key] < 3 && A.includes(x)).sort((x, D) => n.indexOf(x.key) - n.indexOf(D.key)).find((x) => n.length - n.indexOf(x.key) > 4);
		for (; v.length < 3;) {
			let x = buildSlots.filter((I) => !v.some((W) => W.path === I) && A.some((W) => W.path === I));
			if (!x.length) throw Error("No distinct reward left");
			let D = (I) => I && x.includes(I) ? I : undefined, E = e >= 3, y = x.filter((I) => u(I) && s[I] > 0), Q;
			if (v.length || (Q = D(k)), !Q && v.length === 2 && v[0].branch && (Q = D(k)), !Q && e === 2 && !i && v.length === 2 && h?.casts && A.some((I) => I.key === "refuel") && (Q = D("support")), !Q && B && !c && (Q = D(B.path)), !Q && o && v.length === 2 && f() < .82 && (Q = D("life")), !Q && e === 2 && !i && u("troop") && s.troop && (Q = D("troop")), !Q && e <= 2 && v.length === 1) {
				let I = x.filter((W) => !u(W) && W !== "troop");
				I.length && (Q = I[Math.floor(f() * I.length)]);
			}
			if (!Q && E && v.length < 2 && y.length && f() < .82) {
				let I = buildSlots.filter((W) => !y.includes(W));
				Q = Bi(f, s, a, I);
			}
			if (!Q) {
				let I = x.filter((X) => A.some((te) => te.path === X && !n.includes(te.key))), W = E && v.length === 2 && I.length && f() < .68 ? I : x;
				Q = Bi(f, s, a, buildSlots.filter((X) => !W.includes(X)), e <= 2 || f() < .64);
			}
			let j = A.filter((I) => I.path === Q), T = j.filter((I) => I.chapter === undefined || !g.has(I.chapter)), M = T.length ? T : j, S = M.filter((I) => !n.includes(I.key)), R = c && !v.length ? M.find((I) => I.since === e) : undefined;
			if (!R && B && M.includes(B) && (R = B), !R && e === 2 && !i && h?.casts && Q === "support" && (R = M.find((I) => I.key === "refuel")), !R && !i && e >= 2 && e <= 5 && Q === "troop" && !l.oath && (R = M.find((I) => I.key === "oath")), !R) {
				let I = S.length ? S : M, W = e === 1 || !u(Q) || e === 2 && f() < .65 || e <= 5 && f() < .28, X = I.filter((ne) => !!ne.basic === W), te = X.length ? X : I;
				R = S.length ? te[Math.floor(f() * te.length)] : te.slice().sort((ne, Z) => n.indexOf(ne.key) - n.indexOf(Z.key))[0];
			}
			b(R);
		}
		e === 5 && !i && h && h.soldiers >= 2 && !l.flankLine && !v.some((x) => x.key === "flankLine") && (v[2] = talentByKey.flankLine);
		for (let { key: x } of v) {
			let D = n.indexOf(x);
			D >= 0 && n.splice(D, 1);
			n.push(x);
		}
		return v.map((x) => x.key);
	}
	function Tn(t, e = 0) {
		return e >= 2 && t === 0 ? 0 : Math.min(32, 8 + 4 * (t - +(e >= 2)));
	}
	function Sn(t) {
		return Nt[Ms(t)][0];
	}
	function qc(t) {
		let s = t.round === 1 ? Math.min(t.passed, 16) * 3 + t.defense.rewards + (t.clearedRound ? 16 : 0) : Math.floor(t.passed / 10) + t.defense.rewards + (t.clearedRound ? 8 : 0);
		return Math.max(s, t.t >= 3 ? 1 : 0);
	}
	function Pi(t) {
		let e = t - 1;
		return 1 + 1.82 * e + .365 * e * e + .037 * e * e * e;
	}
	function us(t) {
		let e = t - 1;
		return (t % 20 === 9 ? 240 : 0) + e % 10 * 6 + (Math.floor(e / 10) + e) % 6 + Math.min(3, Math.floor(e / 5)) * 60;
	}
	var jd = {
		men: "troop",
		squadPower: "troop",
		squadRounds: "troop",
		squadRank: "troop",
		force: "gun",
		rate: "gun",
		rounds: "gun",
		reach: "gun",
		effect: "gun",
		maxHP: "life",
		hp: "life",
		armor: "mech",
		supply: "support",
		shell: "mech",
		companion: "pet",
		mount: "side"
	};
	function slotGroup(t) {
		return "field" in t ? jd[t.field] : t.slot === "ammo" ? "gun" : t.slot === "suit" ? "mech" : t.slot;
	}
	function Ws(t, e, s) {
		let i = (a) => a[Math.floor(s() * a.length)], r = (a) => {
			let o = t.load[a], l = a === "gun" ? t.revision >= 796 ? [o, ...t.modules.map((f) => f.id)] : [o] : t.lineup(a), h = slotCatalog[a].filter((f) => !l.includes(f.id) && (f.id !== "sapper" || t.load.side));
			return l.length && (!h.length || s() < .36) ? moduleById[i(l)] : i(h);
		}, n = (a) => i(a.filter((o) => !("field" in o) || o.field === "men" || (o.field === "reach" ? t.engagement < mt(t) : t[o.field] < statCapFor(t, o.field))));
		return e === "troop" ? t.soldiers ? n([
			makeEffect("men", "+", 4),
			makeEffect("men", t.soldiers < 14 ? "×" : "+", t.soldiers < 14 ? 2 : 6),
			makeEffect("squadPower", "+", 35),
			makeEffect("squadRounds", "+", 1),
			makeEffect("squadRank", "+", 1),
			r("troop")
		]) : makeEffect("men", "+", 3 + Math.floor(s() * 3)) : e === "life" ? t.hp < t.maxHP * .8 && s() < .51 ? makeEffect("hp", "+", Math.min(t.maxHP - t.hp, 34)) : makeEffect("maxHP", "+", Math.max(4, Math.round(i([
			18,
			22,
			26
		]) / (1 + Math.max(0, t.maxHP - 450) / 750)))) : e === "gun" && t.engagement < mt(t) && s() < .062 ? makeEffect("reach", "+", 3) : e === "gun" ? n([
			makeEffect("rounds", "+", 1),
			makeEffect("force", "+", 25),
			...t.rules === 790 ? [] : [makeEffect("force", "+", 30)],
			makeEffect("rate", "+", 22),
			makeEffect("reach", "+", 3),
			makeEffect("effect", "+", 1),
			r("gun"),
			r("ammo")
		]) : e === "mech" ? t.load.suit ? n([
			makeEffect("shell", "+", 1),
			makeEffect("armor", "+", 2),
			r("suit")
		]) : r("suit") : e === "pet" ? t.load.pet && s() < .5 ? makeEffect("companion", "+", 1) : r("pet") : e === "side" ? t.load.side && s() < .5 ? makeEffect("mount", "+", 1) : r("side") : makeEffect("supply", "+", 1);
	}
	function Kc(t) {
		let e = t.passed, s = seededRng(t.seed ^ Math.imul(t.round, 62071) ^ Math.imul(e + 1, 37561)), i = t.marks, r = t.trail;
		if (t.round === 1 && e === 0) return [makeEffect("men", "+", 3), makeEffect("rounds", "+", 1)];
		if (t.round === 1 && e === 1) return [makeEffect("rate", "+", 22), t.soldiers ? makeEffect("men", "×", 2) : makeEffect("maxHP", "+", 24)];
		if (t.round === 1 && e === 2) return [makeEffect("maxHP", "+", 22), t.soldiers ? makeEffect("squadPower", "+", 40) : makeEffect("force", "+", 30)];
		if (t.round === 1 && e === 3) return [slotCatalog.gun[1 + Math.floor(s() * 4)], t.soldiers ? makeEffect("squadRounds", "+", 1) : makeEffect("reach", "+", 3)];
		if (t.round === 1) {
			let u = t.soldiers > 0, d = t.rounds < statCapFor(t, "rounds") ? makeEffect("rounds", "+", 1) : makeEffect("force", "+", 24), p = t.rate < statCapFor(t, "rate") ? makeEffect("rate", "+", 18) : makeEffect("force", "+", 20), m = u ? makeEffect("squadPower", "+", 30) : makeEffect("men", "+", 4), v = [
				[u ? makeEffect("men", "÷", 2) : t.rounds === 2 ? makeEffect("rounds", "÷", 2) : makeEffect("force", "−", 24), makeEffect("maxHP", "+", 22)],
				[m, p],
				[d, makeEffect("men", "+", 5)],
				[makeEffect("armor", "+", 1), makeEffect("force", "+", 24)],
				[u && t.soldiers < 16 ? makeEffect("men", "×", 2) : m, makeEffect("reach", "+", 3)],
				[makeEffect("maxHP", "+", 20), p],
				[makeEffect("force", "−", 28), u ? makeEffect("squadRank", "+", 1) : makeEffect("armor", "+", 1)],
				[d, m],
				[makeEffect("men", "+", 6), makeEffect("force", "+", 26)],
				[makeEffect("armor", "+", 1), t.hp < t.maxHP ? makeEffect("hp", "+", 32) : makeEffect("maxHP", "+", 20)],
				[u ? makeEffect("squadRounds", "+", 1) : makeEffect("men", "+", 4), p],
				[makeEffect("force", "+", 30), makeEffect("maxHP", "+", 18)]
			][e - 4];
			if (v) {
				for (let g = 0; g < 2; g++) {
					let b = v[g];
					"field" in b && b.field === "armor" && t.armor >= statCaps.armor && (v[g] = makeEffect("rate", "+", 20));
				}
				return s() < .5 ? v : [v[1], v[0]];
			}
		}
		if (t.round === 2 && e < 3) {
			let u = [
				[t.load.pet ? makeEffect("companion", "+", 1) : moduleById.wolf, t.load.side ? makeEffect("mount", "+", 1) : moduleById.orbit],
				[t.load.suit ? makeEffect("shell", "+", 1) : moduleById.plate, makeEffect("supply", "+", 1)],
				[moduleById.fire, moduleById.ice]
			], d = rl(i);
			d && e < 2 && !u[e].some((A) => slotGroup(A) === d) && (u[e][1] = Ws(t, d, s));
			let [p, m] = u[e];
			return s() < .5 ? [p, m] : [m, p];
		}
		if (t.round === 5) {
			let u = t.assaultLine || t.lastPick || nl(t.marks), d = buildSlots.filter((v) => v !== u), p = d[Math.floor(s() * d.length)], m = Ws(t, u, s), A = Ws(t, p, s);
			return s() < .5 ? [m, A] : [A, m];
		}
		let n = t.mastery, a = t.round >= 3 && n?.rank[n.main] && s() < .22 ? n.main : t.round >= 3 && t.lastPick && s() < .23 ? t.lastPick : Bi(s, i, r, []), o = Ws(t, a, s), l = [a], h = t.hp < t.maxHP * .38 && a !== "life" && s() < .43 ? "life" : n?.sub && a !== n.sub && s() < .27 ? n.sub : Bi(s, i, r, l, s() < .47), f = Ws(t, h, s);
		e % 6 === 4 && (o = t.soldiers >= 3 ? makeEffect("men", "÷", 2) : t.rounds > 1 && t.rounds <= 3 ? makeEffect("rounds", "÷", 2) : makeEffect("force", "−", 32), slotGroup(o) === slotGroup(f) && (f = Ws(t, Bi(s, i, r, [slotGroup(o)]), s)));
		let c = rl(i);
		return c && slotGroup(o) !== c && slotGroup(f) !== c && (f = Ws(t, c, s)), !t.gunChosen && !i.troop && ("slot" in o && o.slot === "gun" && slotGroup(f) === "troop" && (f = makeEffect("maxHP", "+", 20)), "slot" in f && f.slot === "gun" && slotGroup(o) === "troop" && (o = makeEffect("maxHP", "+", 20))), "field" in o && "field" in f && o.field === f.field && !isPenaltyEffect(o) && (f = makeEffect("maxHP", "+", 20)), s() < .5 ? [o, f] : [f, o];
	}
	function nl(t) {
		let e = "gun";
		for (let s of buildSlots) t[s] > t[e] && (e = s);
		return e;
	}
	var Mi = {
		gun: "日冕贯星炮",
		troop: "天翼战阵"
	}, br = 10, Vc = 4, Gd = {
		gun: 22,
		troop: 20,
		wing: 55
	}, zn = {
		gun: "主枪伤害 +22% · 自动贯穿",
		troop: "士兵伤害 +20% · 展翼时 +55% · 减员减半"
	}, al = {
		gun: 3.8,
		troop: 5
	}, In = 1.8, Rn = class {
		constructor() {
			this.path = "open";
			this.picks = 0;
			this.casts = 0;
			this.earned = false;
			this.ready = 0;
			this.wings = 0;
			this.unlocked = -10;
			this.fired = -10;
			this.lost = -10;
			this.from = 0;
			this.aim = 0;
			this.depth = 0;
		}
		get route() {
			return this.path === "gun" || this.path === "troop" ? this.path : undefined;
		}
		get active() {
			return this.earned ? this.route : undefined;
		}
		get multiplier() {
			let e = this.active;
			return e ? 1 + Gd[e === "troop" && this.wings > 0 ? "wing" : e] / 100 : 1;
		}
		grant(e) {
			this.earned = true;
			this.unlocked = e;
			this.ready = .48;
		}
		afterChest(e) {
			this.advance();
			e.revision >= 791 && e.round === br && this.route && this.picks >= br && this.grant(e.elapsed);
		}
		select(e, s, i = true) {
			if (this.path !== "mixed") {
				if (s !== "gun" && s !== "troop" || this.path !== "open" && this.path !== s) {
					this.active && (this.lost = e.elapsed);
					this.path = "mixed";
					this.earned = false;
					this.wings = this.ready = 0;
					this.fired = this.unlocked = -10;
					return;
				}
				i && (this.path = s, !this.earned && (this.picks++, e.revision === 790 && this.picks === Vc && this.grant(e.elapsed)));
			}
		}
		pair(e, s) {
			let i = this.route;
			if (!i || s.some((o) => slotGroup(o) === i)) return s;
			let r = (e.seed + e.passed + e.round) % 2, n = isPenaltyEffect(s[0]) ? 1 : isPenaltyEffect(s[1]) ? 0 : r, a = e.passed + e.round;
			return i === "gun" ? s[n] = e.rate <= statCapFor(e, "rate") - 5 && a % 3 === 1 ? makeEffect("rate", "+", Math.min(18, statCapFor(e, "rate") - e.rate)) : e.rounds < statCapFor(e, "rounds") && a % 3 === 2 ? makeEffect("rounds", "+", 1) : makeEffect("force", "+", 22) : s[n] = e.soldiers < 8 ? makeEffect("men", "+", 4) : a % 3 === 1 && e.squadRounds < statCapFor(e, "squadRounds") ? makeEffect("squadRounds", "+", 1) : a % 3 === 2 ? makeEffect("squadRank", "+", 1) : makeEffect("squadPower", "+", 30), s;
		}
		cards(e, s) {
			let i = this.route;
			return i && !s.some((r) => talentByKey[r].path === i) && (s[0] = i === "gun" ? "moreForce" : e.soldiers < 8 ? "moreTeam" : "moreTeamHit"), s;
		}
		record() {
			return {
				path: this.path,
				picks: this.picks,
				casts: this.casts
			};
		}
		restore(e, s, i) {
			e && (this.path = e.path, this.picks = e.picks, this.casts = e.casts);
			this.earned = !!this.route && (i ? this.picks >= Vc : s > br && this.picks >= br);
			this.advance();
			!i && this.active && s === br + 1 && (this.ready = .48);
		}
		advance() {
			this.wings = 0;
			this.ready = this.active ? 1.15 : 0;
			this.fired = -10;
		}
		tick(e, s) {
			let i = this.active;
			if (!i || (this.wings > 0 && (this.wings = Math.max(0, this.wings - s)), this.ready = Math.max(0, this.ready - s), this.ready > 0)) return;
			if (e.boss && (e.warning?.weapon?.ward || e.warning?.art && !e.warning.art.open)) {
				this.ready = .08;
				return;
			}
			let r = e.target(e.x, 6.1, .25);
			if (e.revision >= 791 && i === "gun" && e.boss) {
				if (e.bossGuard > 0) {
					this.ready = .12;
					return;
				}
				if (e.nodes) {
					let n;
					for (let a of e.enemies) a.kind === "node" && a.hp > 0 && a.d > 0 && a.d <= e.engagement + 1.72 && (!n || Math.abs(a.x - e.x) < Math.abs(n.x - e.x)) && (n = a);
					n && (r = n);
				} else e.boss.d <= e.engagement + 1.72 && (r = e.boss);
			}
			if (!r) {
				this.ready = .12;
				return;
			}
			if (this.fired = e.elapsed, this.casts++, this.ready = al[i], this.aim = r.x, this.depth = r.d, this.from = e.x, i === "troop") {
				e.soldiers < 24 && e.recruit(Math.min(e.revision >= 791 ? 4 : 2, 24 - e.soldiers));
				this.wings = In;
				for (let n = 1; n < e.men; n++) e.squads[n].cool = 0;
			} else {
				let n = e.engagement + 1.72, a = e.revision >= 791 ? e.primaryDamage() * e.gun.pellets * e.rounds * .46 / e.reload : 11 * e.power * e.mastery.strength.gun * (1 + .12 * e.levels.gun) * Math.sqrt(e.rounds), o = 1.12, l = (f) => {
					if (!e.live || f.hp <= 0 || f.kind === "block" || f.d < .1 || f.d > n) return;
					let c = this.from + (this.aim - this.from) * Math.min(1, f.d / Math.max(1, this.depth));
					Math.abs(c - f.x) >= o + f.r || (e.revision === 790 ? e.hit(f, a, false) : f.kind === "node" ? e.hit(f, Math.max(a, f.max * .1), false) : f.kind === "boss" ? e.hit(f, Math.max(a, f.max * .032), false, undefined, false, true) : e.hit(f, a, false));
				}, h = e.revision >= 791 && e.nodes > 0;
				for (let f of e.enemies) l(f);
				e.boss && !h && l(e.boss);
			}
		}
	};
	var Cs = 27, Wc = [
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
	function Jc(t, e, s) {
		if (t.round < 10 || t.round % 2 && t.round < 21) return;
		let i = s.filter((o) => o > 20 && e.bossAt - o > 26 && e.incidents.every((l) => Math.abs(l.time - o) > 8));
		if (!i.length) return;
		let r = seededRng(t.seed ^ Math.imul(t.round, 328091)), n = i[Math.floor(r() * i.length)] + .41, a = (r() < .5 ? -1 : 1) * 3.48;
		e.incidents.push({
			kind: Cs,
			time: n,
			end: n + 7.78,
			x: a,
			offer: 7 + Math.floor(r() * 3)
		});
	}
	var Ln = class {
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
		step(e, s) {
			if (e.t >= s.end) {
				e.incident = undefined;
				return;
			}
			if (e.warning) return;
			if (this.task < 0) {
				let u = e.t - s.time;
				if (u > 2.67) {
					e.incident = undefined;
					return;
				}
				let d = Math.abs(e.x) > 1.87 ? Math.sign(e.x) : 0;
				if (d !== this.side && (this.progress = 0, this.side = d), !d || u < .54 || (this.progress = Math.min(1, this.progress + simStep / .33), this.progress < 1)) return;
				this.task = d < 0 ? buildSlots.indexOf(e.mastery.main) : s.offer;
				this.title = Wc[this.task][0];
				this.tip = Wc[this.task][1];
				this.progress = 0;
				this.last = e.volley;
				this.selected = e.t;
				this.until = e.t + .4;
				e.fx("loot", e.x, 3, .5, .85, 6814463);
			}
			let i = e.t - this.selected, r = 1 + Math.min(.26, Math.floor(e.round / 20) * .046), n = s.x, a = i * r, o = this.count, l = 1, h = .37, f = 1.39;
			switch (this.task) {
				case 0:
					this.target = o ? n : -n;
					l = 2;
					break;
				case 1:
					this.target = o === 2 ? 0 : o ? -4.21 : 4.21;
					l = 3;
					h = .24;
					break;
				case 2:
					this.target = o ? n : -n;
					l = 2;
					h = .45;
					break;
				case 3:
					this.target = n * Math.sin(a * 1.27) * 1.17;
					h = 1.86;
					f = 1.67;
					break;
				case 4:
					this.target = n * Math.cos(a * .92);
					h = 1.66;
					break;
				case 5:
					this.target = o === 1 ? 0 : o ? -n : n;
					l = 3;
					h = .31;
					break;
				case 6:
					this.target = (o ? -1 : 1) * n * (.68 + .38 * Math.cos(a * 1.68));
					l = 2;
					h = .55;
					break;
				case 7:
					this.target = n * .83 * Math.sin(.77 * a);
					h = 1.46;
					f = 1.7;
					break;
				case 8:
					this.target = o ? n : 0;
					l = 2;
					h = .17;
					f = 1.61;
					break;
				default:
					this.target = o ? n : -n;
					l = 2;
					h = .22;
			}
			if (Math.abs(this.target - e.x) < f && e.t >= this.until ? this.task === 0 ? this.charge += (e.volley - this.last) / Math.max(2, Math.round(.5 / e.reload)) : (this.task !== 2 || Math.abs(e.steer.v) < 3.5) && (this.charge += simStep / h) : this.charge = Math.max(0, this.charge - .11 * simStep), this.last = e.volley, this.progress = clamp((o + this.charge) / l, 0, 1), this.charge < 1) return;
			if (this.charge = 0, this.until = e.t + .1, ++this.count < l) {
				e.fx("loot", this.target, 4, .4, 1, 5505001);
				return;
			}
			let c = this.task < 7;
			this.reward = c ? 1 : 2;
			e.incident = undefined;
			e.sector.wins++;
			e.sector.credits++;
			e.late.completed++;
			e.fx("shock", this.target, 5, 1, 2.28, c ? 16763447 : 5636068);
			c ? (e.coreCount++, e.overdrive = Math.max(e.overdrive, 5), e.fx("rank", e.x, 1, 1, 1, 16768594, "猎标 · 本段对强敌 +25%")) : (e.heal(e.maxHP * .21), e.addArmor(2), e.surgeCD = 0, e.charge(100), e.fx("rank", e.x, 1, 1, 1, 7340004, "补给 · 回血补甲，支援就绪"));
		}
	};
	var xr = [
		["镜像接力", "触碰两侧光印"],
		["护送浮艇", "跟随移动浮艇"],
		["封锁清剿", "留在光圈中清怪"],
		["蓄能弹射", "原地充能，再冲向外圈"],
		["三点校准", "依次停在三个标记"],
		["风眼穿梭", "跟随变速风眼"],
		["折返猎杀", "每击破 4 个换边"],
		["核心运输", "取芯后送到中线"],
		["节拍脉冲", "亮起时接住光点"],
		["环形封印", "先守中路，再向两翼展开"],
		["引力回收", "追上移动的两枚磁核"],
		["连斩突围", "连续击破，不要断连"],
		["双向运载", "接货，横穿，再返回"],
		["星火共振", "清怪蓄能，停稳释放"],
		["无人区", "守住两条外侧通道"],
		["极光追击", "在移动光圈中清怪"]
	], { min: gr, max: kr, abs: Fn, sin: wr, cos: Xc, sign: Yc, floor: sinFn3 } = Math, yr = [
		"超频",
		"回盾",
		"补给",
		"削盾",
		"星核",
		"引爆"
	], Un = class {
		constructor() {
			this.fork = new Ln();
			this.title = "";
			this.wins = 0;
			this.credits = 0;
			this.stageName = "";
			this.primary = 0;
			this.secondary = 0;
			this.band = 0;
			this.target = 0;
			this.progress = 0;
			this.count = 0;
			this.need = 1;
			this.hold = 0;
			this.startingKills = 0;
			this.chain = 0;
			this.last = 0;
			this.hot = false;
			this.radius = 1.26;
			this.reward = 0;
		}
		set(e, s) {
			if (this.fork.reward = 0, this.title = this.stageName = "", this.wins = 0, this.progress = this.hold = this.count = 0, e.round < 9) return;
			let i = e.round, r = sinFn3((i - 9) / 2), n = xr.length, a = gr(n, r + 1);
			this.band = gr(8, sinFn3(e.score / 5e6));
			let o = seededRng(e.seed ^ Math.imul(r + 1, 54301));
			this.primary = r < n ? r : (r * 7 + sinFn3(r / n) * 3) % n;
			this.secondary = (this.primary + 1 + sinFn3(o() * kr(1, a - 1))) % a;
			this.stageName = xr[this.primary][0];
			let l = [];
			for (let c = 1; c < s.gates.length - 1; c++) {
				let u = s.gates[c].time;
				s.gates[c + 1].time - u < 10 || s.incidents.some((d) => d.time > u - 2 && d.time < u + 10) || l.push(u);
			}
			let h = new Set(), f = gr(l.length, a, 2 + +(i >= 14) + +(i >= 24) + +(this.band >= 4));
			for (let c = 0; c < f; c++) {
				let u = sinFn3((c + .26 + .39 * o()) * l.length / f), d = l[u] + .89, p = c === 0 ? this.primary : c === 1 ? this.secondary : (this.primary + 3 * c + i + sinFn3(o() * a)) % a;
				for (; h.has(p);) p = (p + 1) % a;
				h.add(p);
				let m = (o() < .5 ? 1 : -1) * (i % 2 ? .9 : 1) * (3.6 + .57 * o()), A = (c + this.band + i + sinFn3(o() * yr.length)) % yr.length;
				s.incidents.push({
					kind: 11 + p,
					time: d,
					end: d + 6.58,
					x: m,
					offer: A
				});
				let v = Math.ceil((31 + 1.7 * gr(42, i)) * (1 + i * 1.62 + .32 * i * i + .031 * i * i * i) * s.pace.unit);
				for (let g = 0; g < 3; g++) for (let b = 0; b < 8; b++) {
					let k = Yc(m) * (g % 2 ? -1 : 1), w = b / 7 - .5, B = p % 3 === 0 ? w * 10.2 : p % 3 === 1 ? k * (1.72 + w * 6.6) : k * (b % 2 ? 1 : -1) * (2.83 + w * 4.7);
					s.queue.push({
						kind: g === 1 && b === 3 ? "tank" : p % 4 === 2 ? "drone" : "grunt",
						x: B,
						t: d + .16 + g * 1.71 + b * .072,
						d: 19.2 + Fn(w) * 3.52,
						hp: v,
						speed: 8.75 + o() * 1.6,
						pattern: (r + c + g) % 4,
						phase: 6.28 * o(),
						aggressive: false,
						trait: g === 2 && b === 2 ? 9 : 0,
						drop: true
					});
				}
			}
			Jc(e, s, l);
			s.queue.sort((c, u) => c.t - u.t);
			s.incidents.sort((c, u) => c.time - u.time);
		}
		start(e, s) {
			if (s.kind === Cs) {
				this.fork.begin();
				this.title = this.fork.title;
				this.target = -3.4;
				this.hot = true;
				return;
			}
			this.title = xr[s.kind - 11][0];
			this.progress = this.count = this.hold = this.chain = 0;
			this.need = 1;
			this.hot = true;
			this.target = s.x;
			this.radius = 1.26;
			this.last = e.t;
			this.startingKills = e.kills;
			this.reward = s.offer ?? 0;
			this.step(e, s);
		}
		step(e, s) {
			if (s.kind === Cs) {
				this.fork.step(e, s);
				this.target = this.fork.target;
				this.title = e.incident ? this.fork.title : "";
				this.progress = this.fork.progress;
				return;
			}
			if (e.t >= s.end) {
				e.incident = undefined;
				this.title = "";
				return;
			}
			if (e.warning) return;
			let i = e.t - s.time, r = Yc(s.x), n = s.kind - 11, a = e.round < 41 ? 0 : (sinFn3((e.round - 41) / 2) + n) % 4, o = a === 1 ? s.x * (.83 + .21 * Xc(i * 2.48)) : a === 2 ? r * (2.58 + .98 * wr(i * 1.63)) : s.x;
			this.radius = a === 3 ? 1.03 : 1.26;
			let l = kr(0, e.kills - this.startingKills);
			this.startingKills = e.kills;
			this.hot = true;
			let h = (c, u, d, p = .24) => {
				this.target = c;
				this.need = d;
				Fn(e.x - c) < this.radius ? this.hold += simStep / u : this.hold = kr(0, this.hold - simStep * p);
				this.hold >= 1 && this.advance(e);
			}, f = (c, u, d) => {
				this.target = c;
				this.need = d;
				Fn(e.x - c) < this.radius && (this.hold += l / u);
				this.hold >= .9999 && this.advance(e);
			};
			switch (n) {
				case 0:
					h(this.count ? -o : o, .39, 2);
					break;
				case 1:
					h(o * Xc(.81 * i), 2.55, 1, .045);
					break;
				case 2:
					f(o * .68, 8, 1);
					break;
				case 3:
					h(this.count ? o : 0, this.count ? .21 : 1.14, 2);
					break;
				case 4:
					h((1 - this.count) * o, .38, 3);
					break;
				case 5:
					h(o * wr(i * .72 + .68 * wr(i * 1.6)), 2.29, 1, .03);
					break;
				case 6:
					f(this.count ? -o : o, 4, 2);
					break;
				case 7:
					h(this.count % 2 ? 0 : this.count ? -o : o, this.count % 2 ? .22 : .43, 4);
					break;
				case 8:
					this.hot = i % 1.32 > .46;
					this.target = (sinFn3(i / 1.32) % 2 ? 1 : -1) * o;
					this.need = 3;
					this.hot && Fn(this.target - e.x) < 1.3 && e.t - this.last > .91 && this.advance(e);
					break;
				case 9:
					h(this.count ? this.count === 1 ? o : -o : 0, this.count ? .24 : 1.2, 3);
					break;
				case 10:
					h((this.count ? -r : r) * (2.75 + wr(2.4 * i) * 1.9), .73, 2, .05);
					break;
				case 11:
					this.target = e.x;
					this.need = 14;
					l > 0 ? (this.count += l, this.last = e.t) : e.t - this.last > 1.7 && (this.count = 0);
					break;
				case 12:
					h(this.count === 1 ? -o : o, .35, 3);
					break;
				case 13:
					this.count ? h(0, .77, 2) : f(o * .6, 5, 2);
					break;
				case 14:
					h(this.count % 2 ? -4.68 * r : 4.68 * r, .36, 4);
					break;
				case 15:
					f(o * wr(i * .97), 7, 1);
					break;
			}
			if (this.progress = gr(1, (this.count + this.hold) / this.need), !(this.count < this.need)) {
				if (e.incident = undefined, this.wins++, this.credits++, e.late.completed++, e.charge(27), e.overdrive = kr(e.overdrive, 3.6), this.reward === 0 && (e.overdrive = kr(e.overdrive, 7.5)), this.reward === 1 && e.addArmor(2), this.reward === 2 && e.heal(Math.ceil(e.maxHP * .156)), this.reward === 3 && (e.late.bonus = true), this.reward === 4 && e.coreCount++, this.reward === 5 && (e.surgeCD = 0), e.late.tier >= 11 && (e.charge(100), e.surgeCD = 0), this.credits % 3 === 0 && (e.charge(100), e.surgeCD = 0, e.coreCount++), e.round >= 41 && s.offer !== undefined && s.end - e.t > 2.3) {
					let c = (n + 3 + sinFn3(e.round / 2)) % 3, u = [
						0,
						2,
						3
					][c], d = {
						time: e.t,
						end: s.end,
						kind: 11 + u,
						x: -o
					};
					e.incident = d;
					this.start(e, d);
					this.reward = (e.round + n + 1) % 6;
					e.fx("rank", o, 4, 1, 1, 6750207, "追加任务 · " + this.title);
					return;
				}
				e.fx("rank", e.x, 3, 1, 1, 6488014, this.title + " · " + (this.credits % 3 === 0 ? "连胜 · 星核 + 支援" : yr[this.reward]));
				this.title = "";
			}
		}
		advance(e) {
			this.count++;
			this.hold = 0;
			this.last = e.t;
			e.fx("loot", this.target, 3, .52, .83, 5694975);
		}
	};
	var Od = [
		"陨火落点",
		"山谷横风",
		"穿云箭雨",
		"雷轨交错",
		"冰面滑移",
		"逆向磁暴",
		"蜂群俯冲",
		"熔岩潮汐",
		"裂隙折返",
		"碎星追猎",
		"交替脉冲",
		"星门回响"
	];
	function ol(t, e, s) {
		if (e < 6) return;
		let i = seededRng(s ^ Math.imul(21787, e)), r = [], n = 0, a = 0, o = Math.min(12, 3 + Math.max(0, Math.floor((e - 7) / 2)));
		for (let l = e >= 9 ? 1 : 0; l < t.gates.length - 1; l++) {
			let h = t.gates[l].time, f = t.gates[l + 1].time - h, c = h + .31 + i() * .34;
			if (c < n || t.incidents.some((A) => A.time - 3 < c && A.end + 3 > c) || t.lockStops?.includes(h)) continue;
			let d = a === 0 ? e === 6 ? 0 : e === 7 ? 1 : e === 8 ? 2 : o - 1 : a < 3 ? (e + a) % 3 : Math.floor(i() * o), p = i() < .5 ? -1 : 1, m = f < 8 ? 1 : e < 9 ? 2 : e >= 18 && l % 2 === 0 ? 3 : 2;
			r.push({
				time: c,
				kind: d,
				flip: p,
				beats: m
			});
			n = c + 12 + i() * 5;
			a++;
		}
		t.fronts = r;
		t.raids = t.raids.filter((l) => r.every((h) => l < h.time - 2 || l > h.time + h.beats * 1.75 + .45));
	}
	function Zc(t, e, s, i, r = 1, n = 0) {
		let a = n % 2 ? -e : e, o = clamp(s, -4.65, 4.65), l = [o], h = 1.54, f = 0, c = 0;
		switch (t) {
			case 0:
				i >= 7 && l.push(o > 0 ? -3.67 : 3.67);
				break;
			case 1:
				f = a;
				l = [a * 4.27, 0];
				h = 1.43;
				break;
			case 2:
				l = n % 2 ? [-2.87, 2.87] : [
					-4.47,
					0,
					4.47
				];
				h = 1.29;
				break;
			case 3:
				l = [
					a * 5.05,
					a * 1.61,
					-a * 1.61
				];
				h = 1.42;
				break;
			case 4:
				f = -a;
				l = [a * .57, -4.38 * a];
				h = 1.64;
				break;
			case 5:
				f = a;
				l = [a * 2.51, -a * 3.36];
				h = 1.93;
				break;
			case 6:
				c = .46;
				l = [o];
				h = 2.32;
				break;
			case 7:
				l = [a * 4.43, a * .54];
				h = 2.06;
				break;
			case 8:
				l = n === 1 ? [o] : [a * 3.25, -a * 2.26];
				h = 1.78;
				break;
			case 9:
				c = .57;
				l = [o];
				h = 2.16;
				break;
			case 10:
				l = n % 2 ? [0] : [-4.13, 4.13];
				h = n % 2 ? 2.69 : 2.29;
				break;
			case 11:
				l = [
					a * 3.79,
					0,
					-a * 3.79
				];
				h = 1.14;
				break;
		}
		let u = (f ? 1.91 : c ? 1.82 : 1.61) - Math.min(.18, (i - 6) * .012), d = bestLaneSpot(l, h, s), p = {
			weather: t,
			wind: f,
			tracking: c,
			style: t === 0 || t === 9 ? 0 : t === 2 || t === 6 ? 1 : t === 3 ? 8 : t === 7 ? 4 : 2,
			spots: l,
			safe: d,
			radius: h,
			heavy: true,
			time: u,
			ttl: u,
			power: 5,
			label: Od[t],
			step: n + 1,
			total: r
		};
		return n + 1 < r && (p.next = Zc(t >= 8 && (i + n) % 2 === 0 ? (t + 3) % 8 : t, e, d, i, r, n + 1)), p;
	}
	function Hn(t, e) {
		let s = t.warning = Zc(e.kind, e.flip, t.x, t.round, e.beats);
		t.hazards.length = 0;
		t.fx("alarm", t.x, 0, 1, 1, 16748601, s.label);
	}
	function _c(t) {
		let e = t.warning;
		if (!e?.wind) return;
		let s = 1 - e.ttl / e.time;
		if (s < .23 || s > .78) return;
		let i = Math.sin((s - .23) * Math.PI / .55), r = e.weather === 5 && s > .51 ? -1 : 1;
		t.steer.target = clamp(t.steer.target + e.wind * r * i * (e.weather === 4 ? 3.45 : 4.8) * simStep, -5.65, 5.65);
	}
	var ll = {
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
	}, hl = [
		[
			3,
			"首次进化",
			"优先展示最常用能力的进化"
		],
		[
			5,
			"共鸣",
			"主力组合优先发动连携，独行时强化专精"
		],
		[
			10,
			"传说装备",
			"按投入最多的能力装备专属遗物"
		],
		[
			15,
			"终极形态",
			"专精解锁独有攻击"
		],
		[
			20,
			"神话技",
			"专精攻击追加一次大范围终结"
		],
		[
			30,
			"星核裂隙",
			"每五道门额外掉落星核，接住时超频"
		],
		[
			50,
			"二次觉醒",
			"主力连携后追加专精攻击，独行则缩短专精间隔"
		],
		[
			100,
			"超限",
			"每十名首领提高专精输出，追加贯穿波"
		]
	], Ei = [
		"余辉护符",
		"雷磁罗盘",
		"星火徽章"
	], $c = [
		"精准过门回 3 点生命",
		"手动支援额外补盾",
		"每 50 击破追加一次落星"
	];
	function Nn(t, e) {
		return e >= 4 && (t + e) % 4 === 0 ? Math.floor((e + t) / 4) % 3 : -1;
	}
	function jn(t) {
		let e = buildSlots.slice().sort((r, n) => t.marks[n] - t.marks[r]), s = e[0];
		return t.marks[s] ? buildSlotInfo[s].title + (t.mastery.sub ? " × " + buildSlotInfo[t.mastery.sub].title : "专精") : "单人作战";
	}
	function cl(t) {
		let e = t.round - 1, s = hl.find((n) => n[0] > e), i = ll[t.focus], r = e >= 15 ? i[1] + " · " + i[2] : e >= 10 ? i[0] + " · " + i[2] : jn(t);
		return s ? r + "　·　首领 ×" + s[0] + " 解锁" + s[1] : r + "　·　超限 +" + (1 + Math.floor((e - 100) / 10));
	}
	var ul = [
		6,
		18,
		44,
		94,
		180,
		320,
		540,
		840,
		1200
	], qd = (t) => ul.find((e) => t < e) ?? 1200 + 240 * (1 + Math.floor((t - 1200) / 240)), On = {
		gun: "贯星齐射",
		troop: "军团合围",
		mech: "震地回响",
		pet: "协同狩猎",
		side: "回旋交火",
		support: "连续空投",
		life: "生机脉冲"
	}, tf = {
		gun: "蓄满齐射后，贯穿整列敌人",
		troop: "步兵分两翼包围同一目标",
		mech: "移动蓄势，砸击追加地裂",
		pet: "伙伴追猎，扑向另一侧强敌",
		side: "交叉扫射后，飞刃沿原路返回",
		support: "自动空袭后，另一侧追加轰炸",
		life: "健康时扩大震波，受伤后汲取生命"
	}, sf = {
		gun: 16762164,
		troop: 4710143,
		mech: 12818431,
		pet: 9106770,
		side: 16742467,
		support: 6529791,
		life: 5436333
	}, fl = (t) => clamp(t, 0, 1), ef = (t) => t * t * (3 - 2 * t), Gn = class t {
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
			let s = "gun", i = "troop", r = 0;
			for (let l of buildSlots) r += e[l], e[l] > e[s] ? (i = s, s = l) : l !== s && (i === s || e[l] > e[i]) && (i = l);
			this.total = r;
			this.main = s;
			let n = e[s], a = e[i], o = (n + a) / Math.max(1, r);
			this.concentration = ef(fl((o - .31) / .39));
			this.sub = a >= 5 && a >= n * .235 && a / r >= .155 ? i : undefined;
			this.link = this.sub && n >= 8 && a >= 6 ? Cn.find((l) => l.a === s && l.b === i || l.a === i && l.b === s) : undefined;
			this.pair = this.link ? this.concentration * fl((a - 4) / 26) * (.63 + .37 * a / n) : 0;
			for (let l of buildSlots) {
				let h = e[l], f = h / Math.max(1, r);
				this.share[l] = f;
				let c = ef(fl((f - .135) / .335)), u = l === s || l === this.sub ? this.concentration : 0, d = Math.log2(1 + Math.max(0, h - 4) / 38), p = Math.min(435, Math.round(58 * d * (.1 + .55 * c + .35 * u)));
				this.bonus[l] = p;
				this.strength[l] = 1 + p * .01;
				this.rank[l] = h < 6 ? 0 : ul.filter((m) => m <= h).length + Math.floor(Math.max(0, h - 1200) / 240);
			}
		}
		progress(e, s) {
			let i = e[s], r = qd(i), n = ul[this.rank[s] - 1] ?? (i >= 1200 ? r - 240 : 0);
			return {
				n: i,
				goal: r,
				ratio: clamp((i - n) / Math.max(1, r - n), 0, 1)
			};
		}
		signature(e) {
			return !this.rank[e] || e !== this.main && e !== this.sub ? 0 : Math.min(5, this.rank[e], 1 + Math.floor(this.bonus[e] / 32));
		}
		forecast(e, s, i) {
			let r = new t();
			return r.update({
				...e,
				[s]: e[s] + i
			}), r;
		}
	}, dl = (t) => 1 + Math.min(.91, Math.max(0, t - 8) * .062) + Math.min(.97, Math.max(0, t - 23) * .018);
	var jt = [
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
	], Kn = [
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
	], Di = [
		5368575,
		16764245,
		4980666,
		14455295,
		9095423,
		16750178,
		7012255,
		16742830,
		16768361
	], Ci = [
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
	function Qi(t) {
		let e = 0;
		for (; e < jt.length && t >= jt[e];) e++;
		return e;
	}
	function Vn(t) {
		let e = Qi(t.score);
		if (!e) return [];
		let s = Math.min(9, 3 + e), i = (t.seed % s + t.round + t.rerolls * 2) % s, r = 1 + (t.round + t.seed + t.rerolls) % (s - 1), n = 1 + (r + Math.floor(s / 2) - 1) % (s - 1);
		return [
			i,
			(i + r) % s,
			(i + n) % s
		];
	}
	function Ys(t, e) {
		return Ci[t][0] + " " + (e === 1 ? "Ⅰ" : e === 2 ? "Ⅱ" : e === 3 ? "Ⅲ" : "Ⅲ+" + (e - 3));
	}
	var Kd = [
		5,
		5.8,
		4,
		4.2,
		6,
		6,
		5,
		7,
		4
	], { min: rf, max: Js, abs: Xs } = Math, Wn = [
		"双路补给",
		"追光充能",
		"破译阵列",
		"折返突围"
	], qn = class {
		constructor() {
			this.tier = 0;
			this.levels = Array(Ci.length).fill(0);
			this.completed = 0;
			this.cooldowns = new Float64Array(Ci.length);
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
			this.tier = Qi(e.score);
			this.nextWeak = this.lock = this.still = this.nextCast = this.side = this.pulse = 0;
			this.count = this.progress = this.goal = 0;
			this.weak = undefined;
			this.last = this.intent = -1;
			this.lastTime = -20;
			this.cooldowns.fill(0);
			this.bonus = false;
			this.link = 0;
		}
		incident(e, s) {
			let i = s.offer;
			return i === undefined || this.tier < (i === 0 ? 1 : 2 * i) ? s : (this.progress = this.count = 0, this.goal = s.x, {
				...s,
				kind: 7 + i,
				time: e.t,
				end: s.time + 6.14,
				left: 0
			});
		}
		task(e, s) {
			let i = e.t - s.time, r = e.x;
			if (e.t >= s.end) {
				e.incident = undefined;
				return;
			}
			let n = Math.sign(s.x), a = false;
			if (s.kind === 7) {
				let l = Xs(r) > 1.83 ? Math.sign(r) : 0;
				this.count !== l && (this.progress = 0);
				this.count = l;
				l && i > .86 && (this.progress += simStep / .58);
				a = this.progress >= 1;
			} else s.kind === 8 ? (this.goal = n * 4.2 * Math.cos(i * .91), Xs(r - this.goal) < 1.61 && (this.progress += simStep / 1.66), a = this.progress >= 1) : s.kind === 9 ? (this.goal = n * (this.count - 1) * 3.88, Xs(r - this.goal) < 1.33 && (this.progress += simStep / .31), this.progress >= 1 && (this.count++, this.progress = 0, e.charge(8), e.fx("shock", this.goal, 4, .1, 1.26, 6483199), a = this.count === 3)) : (this.goal = n * (this.count % 2 ? -4 : 4), Xs(r - this.goal) < 1.4 && (this.count++, e.charge(5)), a = this.count >= 4);
			if (!a) return;
			this.completed++;
			e.incident = undefined;
			let o = "";
			s.kind === 7 && r > 0 ? (e.addArmor(2), e.heal(Math.ceil(e.maxHP * .14)), o = "防护 · 回血补甲") : s.kind === 7 ? (e.overdrive = Js(e.overdrive, 7), e.surgeCD = 0, e.charge(100), o = "突击 · 支援就绪") : s.kind === 8 ? (e.coreCount++, e.overdrive = Js(e.overdrive, 4), e.charge(35), o = "追光 · 星核 +1") : s.kind === 9 ? (this.bonus = true, e.addArmor(1), o = "破译 · 首领护盾削弱") : (e.overdrive = Js(e.overdrive, 6), e.charge(100), this.cooldowns.fill(0), o = "折返 · 芯片重置");
			this.arm(6, e.t);
			this.tier >= 11 && (e.charge(100), e.surgeCD = 0);
			e.fx("rank", e.x, 2, 1, 1, 16768871, o);
		}
		arm(e, s) {
			this.tier >= 8 && e === 3 && (this.cooldowns[0] = s);
			this.tier >= 9 && e === 4 && this.levels[6] && this.cooldowns[6] <= s && (e = 6);
			!(!this.levels[e] || this.cooldowns[e] > s) && (this.intent < 0 || e > this.intent) && (this.intent = e);
		}
		step(e) {
			if (this.tier < jt.length && e.score >= jt[this.tier] && (this.tier = Qi(e.score), e.fx("rank", e.x, 2, 1, 1, 6619119, Kn[this.tier - 1])), this.pulse = Js(0, this.pulse - simStep), this.levels[0] && Xs(e.x) >= 2.06) {
				let a = Math.sign(e.x);
				this.side && this.side !== a && this.arm(0, e.t);
				this.side = a;
			}
			if (this.levels[1] && (this.still = Xs(e.steer.v) < .88 ? this.still + simStep : 0, this.still >= 1 && (this.arm(1, e.t), this.still = 0)), this.intent < 0 || e.t < this.nextCast || e.warning || e.bossGuard > 0 || e.powers.fields.length > 12) return;
			let s = e.boss || e.target(e.x, 12);
			if (!s || s.d > 26) {
				this.nextCast = e.t + .05;
				return;
			}
			let i = this.intent, r = this.levels[i];
			this.intent = -1;
			let n = this.tier >= 3 && this.last >= 0 && this.last !== i && e.t - this.lastTime < 6;
			this.last = i;
			this.lastTime = e.t;
			this.nextCast = e.t + 1.48;
			this.cooldowns[i] = e.t + Kd[i] - .22 * rf(4, r - 1);
			this.pulse = .66;
			this.tone = Di[i];
			e.powers.tactical(e, s, i, r, n);
			this.link = n ? this.link + 1 : 0;
			this.tier >= 10 && this.link >= 2 && (this.link = 0, e.charge(32), e.overdrive = Js(3.1, e.overdrive), e.fx("rank", e.x, 4, 1, 1, 7142655, "星轨 · 三芯共振"), this.tier >= 13 && this.cooldowns.fill(0));
		}
		aim(e, s) {
			if (e.warning || e.duel.active || e.bossGuard > 0 || e.t < this.nextWeak || s.age < 1.25) {
				this.weak = undefined;
				this.lock = 0;
				return;
			}
			let i = e.nodes ? e.enemies.find((r) => r.kind === "node" && r.hp > 0) : e.half && this.tier >= 3 && e.enemies.find((r) => r.officer >= 4 && r.hp > 0) || s;
			if (!i) {
				this.weak = undefined;
				return;
			}
			i !== this.weak && (this.weak = i, this.lock = 0);
			this.markX = i === s ? Js(-4.94, rf(4.94, i.x + ((e.seed + e.round + e.bossPhase) % 2 ? 1.33 : -1.33))) : i.x;
			this.lock = Js(0, this.lock + (Xs(e.x - this.markX) < 1.42 ? 1 : -.66) * simStep);
			!(this.lock < .47) && (this.weak = undefined, this.lock = 0, this.nextWeak = e.t + (this.tier >= 12 ? 2.78 : 3.9), e.charge(13), e.fx("shock", this.markX, i.d, i.y, 1.7, 8978415), e.fx("graze", this.markX, i.d, i.y, 1, 16768882, "弱点击破"), e.hit(i, i.max * (i === s ? .048 : .32), false));
		}
	};
	var { max: xt, abs: Jn } = Math, nf = (t) => t === "ray" || t === "rush" || t === "wall" || t === "sweep" || t === "bolt";
	function Vd(t, e) {
		let s = t.tx - t.x, i = t.td - t.d, r = clamp(((e.x - t.x) * s + (e.d - t.d) * i) / (s * s + i * i || 1), 0, 1);
		return (e.x - t.x - r * s) ** 2 + (e.d - t.d - r * i) ** 2 <= (e.r + t.r) ** 2;
	}
	var colorWarm = 16764495, colorMid = 7012307, colorCool = 6678271, colorDark = 13404671, colorLight = 16750140, sidesLR = [-1, 1], Wd = [
		["wedge", 4],
		["watch", 5],
		["magnet", 4],
		["hound", 4],
		["pounce", 6],
		["converge", 3],
		["mine", 4],
		["escort", 5],
		["arcdisc", 6],
		["strafe", 5],
		["thunder", 6]
	], Xn = class {
		constructor() {
			this.fields = [];
			this.active = [];
			this.notice = "";
			this.noticeUntil = 0;
			this.noticeColor = "#f5cd64";
			this.weight = 0;
			this.rotation = 0;
			this.nextCombo = 1.9;
			this.checkAt = 0;
			this.lock = 0;
			this.timers = {};
			this.periodic = [];
			this.evolved = [];
			this.reserve = false;
			this.medical = false;
			this.dashing = false;
			this.dashReady = 0;
			this.petShots = 0;
			this.grounded = false;
			this.pendingCore = false;
			this.arsenal = [];
			this.nextArt = 1.5;
			this.artIndex = 0;
			this.nextCrown = 2;
			this.signatureAt = emptyBuildLevels();
			this.lastImpact = 0;
		}
		collect(e) {
			this.pendingCore = true;
			this.say(e, e.coreCount === 2 ? "星核 ×2 · 免费刷新" : "星核反攻 ×" + e.coreCount, "#ffe597", 1.5);
		}
		priority(e) {
			if (e.round <= 5) {
				this.partner = undefined;
				return;
			}
			if (e.mastery.link) {
				this.partner = e.mastery.link;
				return;
			}
			let s = e.focus, i = 0;
			this.partner = undefined;
			for (let r of this.active) {
				let n = r.a === s ? r.b : r.b === s ? r.a : undefined;
				n && e.marks[n] > i && (i = e.marks[n], this.partner = r);
			}
		}
		crown(e, s, i = false) {
			let r = e.focus, n = e.round - 1, a = s.x, o = s.d, l = parseInt(buildSlotInfo[r].color.slice(1), 16);
			if (r === "troop" && !e.soldiers) return;
			let h = n >= 15, f = n >= 100 ? 1 + .16 * (1 + Math.floor((n - 100) / 10)) : 1, c = this.punch(e) * e.mastery.strength[r] * (42 + 8 * e.levels[r]) * f * (i ? .52 : 1);
			switch (this.weight = 3, h && (e.crownTime = 1.22, e.crownX = a, e.crownD = o), i || this.say(e, ll[r][h ? 1 : 0], buildSlotInfo[r].color, 1.27), r) {
				case "gun":
					for (let u of sidesLR) this.line("ray", e.x + u, 2.95, a, o, .45, c, l);
					if (h) for (let u = 0; u < 4; u++) this.line("ray", e.x, 3, a, 28, 1.05, c * .85, l, u * .12);
					break;
				case "troop":
					this.wing(a, o, c, l);
					h && (this.wing(-a, o + 3, c, colorCool, "rush", .26), this.line("rush", 0, 3, 0, 27, 1.3, c, l, .43));
					break;
				case "mech":
					for (let u of sidesLR) this.zone("quake", a + u * 1.5, o, 3.34, c, l);
					h && this.zone("quake", e.x, 6.5, 6.36, c, l, .21, .64, 3);
					break;
				case "pet":
					this.zone("fall", a, o, 4.56, c, l);
					h && (this.zone("flame", a, o, 5.08, c * .74, colorLight, .15, 1, 4), this.fork(a, o + 3, 3, c, l));
					break;
				case "side":
					for (let u of sidesLR) this.zone("moon", a + u * 1.56, o, 2.62, c * .56, l, 0, .99, 4);
					h && this.wing(-a, o, c, l, "ray", .12);
					break;
				case "support":
					this.line("sweep", -6, o, 6, o, 1.89, c, l);
					h && (this.line("sweep", 6, o + 4, -6, o + 4, 1.83, c, colorCool, .16), this.zone("fall", a, o, 4, c * 2, l, .27));
					break;
				case "life": {
					let u = e.hp > e.maxHP * .68;
					this.zone("quake", a, o, h ? 7.4 : 4.85, c + e.maxHP * (u ? 1.82 : .7), l, 0, .61, h ? 3 : 1);
					break;
				}
			}
			n >= 20 && !i && this.zone(r === "life" ? "quake" : r === "pet" ? "flame" : "storm", a, o, 6.75, c * 1.28, l, .37, .78, 3);
			n >= 100 && !i && this.line("ray", e.x, 3, a, 30, 2.1, c * 2, colorWarm, .37);
			this.weight = 0;
		}
		salvo(e, s, i) {
			let r = xt(1, e.skill(s.key)), n = s.chapter, a = s.path, o = parseInt(buildSlotInfo[a].color.slice(1), 16), l = i.x, h = clamp(i.d, 6, 24), f = (1 + .18 * (r - 1)) * (.77 + .085 * Math.sqrt(e.marks[a])) * this.core(e) * 38 * e.mastery.strength[a];
			switch (this.weight = 3, e.stats.specials++, n) {
				case 0:
					this.fork(e.x, h, 3, f, o);
					this.line("sweep", -6, h, 6, h, .75, f, o, .14);
					break;
				case 1:
					this.zone("vortex", l, h, 4, f * .5, o, 0, .83, 3);
					this.zone("quake", l, h, 5, f, o, .74);
					break;
				case 2:
					for (let c = -1; c <= 1; c++) this.zone("storm", l + 3 * c, h, 2.74, f * .55, o, (c + 1) * .11, .82, 3);
					this.wing(l, h, f * .77, colorWarm, "bolt", .2);
					break;
				case 3:
					for (let c of sidesLR) this.line("wall", 6 * c, h - 3, -6 * c, h + 3, 1.64, f, o, c > 0 ? 0 : .28);
					break;
				case 4:
					for (let c = 0; c < 5; c++) {
						let u = clamp(l + 4 * Math.sin(c * 2.7), -5.4, 5.4), d = h + 3 * Math.sin(c * 1.43);
						this.zone("fall", u, d, 2.5, f * .84, colorLight, .1 * c);
						this.zone("flame", u, d, 2.12, f * .22, o, .1 * c + .09, .63, 3);
					}
					break;
				case 5:
					this.wing(l, h, f, o);
					this.line("rush", l, 3, l, 26, 1.84, f * 1.27, colorWarm, .2);
					break;
				case 6:
					for (let c = -1; c <= 1; c++) this.zone("moon", l + c * 3, h, 2.81, f * .54, o, Jn(c) * .16, .72, 3);
					this.zone("quake", l, h, 4, f, colorWarm, .62);
					break;
				case 7:
					for (let c = 0; c < 3; c++) this.line("sweep", -6.5, h + (c - 1) * 4, 6.5, h + (c - 1) * 4, 2.41, f * 1.33, o, c * .17);
					break;
				case 8:
					for (let c of sidesLR) this.line("ray", e.x, 2.7, 5.6 * c, h, .84, f, o), this.line("ray", 5.6 * c, h, 0, 26, 1.03, f, o, .16);
					this.line("ray", l, 3, l, 27, .88, f * 1.4, colorWarm, .32);
					break;
				case 9:
					this.zone("fall", l, h, 4, f, 16772488);
					this.wing(l, h, f, o, "ray", .08);
					for (let c = -1; c <= 1; c++) this.zone("storm", c * 4, h, 2.87, f * .49, o, .23, .86, 3);
			}
			switch (a) {
				case "gun":
					this.line("ray", e.x, 2, l, 22, .58, f, o, .18);
					break;
				case "troop":
					this.wing(l, h, f * .68, o, "rush", .09);
					break;
				case "pet":
					this.zone("frost", l, h, 3.87, f * .7, o, .08);
					break;
				case "mech":
					this.zone("quake", e.x, 6, 5.7, f * 1.3, o);
					break;
				case "side":
					for (let c of sidesLR) this.zone("moon", l + c * 1.6, h, 2.21, f * .56, o, .12);
					break;
				case "support":
					e.charge(9);
					break;
				case "life":
					e.heal(6);
					this.zone("quake", l, h, 3.4, f + e.maxHP * .24, o, .11);
					break;
			}
			r >= 2 && this.line("bolt", -6, h, 6, h, 1.26, f * .94, o, .46);
			r >= 3 && this.zone("quake", l, h, 4, f * 1.12, colorWarm, .67);
			this.weight = 0;
			!e.warning && e.t >= this.noticeUntil && this.say(e, s.name, buildSlotInfo[a].color, 1.19);
		}
		core(e) {
			let s = e.round - 1;
			return this.punch(e) + .31 * s * s + .041 * s * s * s;
		}
		spill(e) {
			this.zone("quake", e.x, 9, 5.1, e.maxHP * .39 + this.core(e) * 8, colorMid);
		}
		onBounty(e) {
			let s = e.skill("marrow"), i = e.skill("packmark");
			if (s) {
				let r = 2 + s;
				e.maxHP += r;
				e.heal(r + (s === 3 ? Math.ceil(e.maxHP * .01) : 0));
				s >= 2 && this.spill(e);
			}
			if (i) {
				for (let r = 0; r < i; r++) this.wing(e.x, 12 + r * 3, this.core(e) * 29, colorMid, "rush", r * .123);
				i >= 2 && this.zone("frost", e.x, 10, 5, this.core(e) * 21, colorCool);
				i >= 3 && e.heal(15);
			}
		}
		air(e) {
			let s = e.mastery;
			if (e.round >= 6 && s.link?.id === "rain" && s.pair > .32 && !e.boss) {
				let h = Math.min(1.48, e.maxHP / (180 + e.round * 49)), f = this.core(e) * (16 + 21 * h) * (1 + s.pair);
				this.fields.push({
					weight: 2,
					kind: "wall",
					x: -5.97,
					d: 8.76,
					tx: 5.97,
					td: 8.76,
					r: 1.98,
					color: 4980690,
					t: -.17,
					duration: 2.78,
					next: 0,
					hits: 8,
					damage: f
				});
				e.fx("pulse", 0, 8.76, 1.03, 2, 4980690, "life");
			}
			let i = this.aimed(e, true);
			i && this.special(e, "support", i);
			let r = e.skill("orbital");
			if (!r) return;
			let n = this.aimed(e, true), a = n?.x ?? e.x, o = n?.d ?? 14, l = this.core(e) * 26;
			if (this.zone("fall", a, o, 3, l * 1.5, colorWarm), r >= 2) for (let h of sidesLR) this.zone("fall", a + 3.36 * h, o, 2.77, l, colorCool, .18);
			if (r === 3) for (let h = -1; h <= 1; h++) this.zone("flame", a + h * 3.36, o, 2.55, l * .5, colorLight, .35, .93, 4);
		}
		timedGifts(e, s) {
			let i = e.t, r = this.core(e), n = s.x, a = s.d, o = e.skill("well"), l = e.skill("cyclone"), h = e.skill("saturn");
			h && e.hazards.length && i >= (this.timers.saturn || 0) && (this.timers.saturn = i + 6 - h, e.intercept(h), this.line(h === 1 ? "ray" : "bolt", e.x, 2, n, a, 1.48, r * 19 * h, colorWarm), h === 3 && this.zone("storm", n, a, 4, r * 16, colorCool, 0, .83, 3));
			o && i >= (this.timers.well || 0) && (this.timers.well = i + 7 - o, this.zone("vortex", n, a, 3.64, r * 9, colorDark, 0, 1.12, 5), o >= 2 && this.zone("quake", n, a, 4.3, r * 28, colorDark, 1), o === 3 && (this.zone("vortex", -n, a, 3.7, r * 9, colorCool, 0, 1.12, 5), this.line("sweep", -6, a, 6, a, 1.7, r * 39, colorCool, 1)));
			l && i >= (this.timers.cyclone || 0) && (this.timers.cyclone = i + 7 - l, this.wing(n, a, r * 22, colorCool, "rush"), l >= 2 && this.line("wall", -6, a, 6, a, 1.8, r * 22, colorCool, .17), l === 3 && (e.intercept(), this.wing(n, a + 3, r * 25, colorWarm, "rush", .29)));
		}
		changed(e) {
			this.active = el(e.levels);
			this.priority(e);
			for (let s of buildSlots) e.levels[s] >= 3 && !this.evolved.includes(s) && (this.evolved.push(s), this.timers[s] = e.t + .24);
		}
		reset(e) {
			this.signatureAt = emptyBuildLevels();
			this.lastImpact = e.x;
			this.nextCrown = 2;
			this.fields = [];
			this.notice = "";
			this.noticeUntil = 0;
			this.active = el(e.levels);
			this.priority(e);
			this.rotation = 0;
			this.nextCombo = 1.9;
			this.checkAt = 0;
			this.lock = 0;
			this.timers = {};
			this.reserve = this.medical = this.dashing = this.grounded = false;
			this.dashReady = this.petShots = 0;
			this.evolved = buildSlots.filter((s) => e.levels[s] >= 3);
			this.arsenal = Object.keys(e.skills).map((s) => talentByKey[s]).filter((s) => s.chapter !== undefined).reverse();
			this.pendingCore = false;
			this.artIndex = 0;
			this.nextArt = 1.15;
			this.periodic = Wd.filter(([s]) => e.skill(s));
			this.periodic.forEach(([s, i], r) => this.timers[s] = .54 + i * .14 + r * .18);
			this.evolved.forEach((s, i) => this.timers[s] = 1.04 + i * .46);
		}
		say(e, s, i, r) {
			this.notice = s;
			this.noticeColor = i;
			this.noticeUntil = e.t + r;
		}
		zone(e, s, i, r, n, a, o = 0, l = .48, h = 1) {
			this.fields.push({
				weight: this.weight,
				kind: e,
				x: s,
				d: i,
				tx: s,
				td: i,
				r,
				color: a,
				t: -o,
				duration: l,
				next: 0,
				hits: h,
				damage: n
			});
		}
		line(e, s, i, r, n, a, o, l, h = 0) {
			this.fields.push({
				weight: this.weight,
				kind: e,
				x: s,
				d: i,
				tx: r,
				td: n,
				r: a,
				color: l,
				t: -h,
				duration: e === "ray" ? this.weight > 0 ? .48 : .31 : this.weight > 0 ? .55 : .43,
				next: 0,
				hits: 1,
				damage: o
			});
		}
		fork(e, s, i, r, n, a = 0) {
			for (let o = 0; o < i; o++) {
				let l = (o / (i - 1) - .5) * 2;
				this.line("ray", e, 3, clamp(e + l * 6.2, -6.4, 6.4), xt(14, s + 3), .38, r, n, a + o * .023);
			}
		}
		wing(e, s, i, r, n = "rush", a = 0) {
			for (let o of sidesLR) this.line(n, o * 5.8, 3.2, e, s, .86, i, r, a);
		}
		tactical(e, s, i, r, n) {
			let a = s.x, o = clamp(s.d, 6, 23), l = Di[i], h = this.core(e) * (98 + Math.sqrt(r) * 26) * (n ? 1.35 : 1);
			switch (this.weight = 3, i) {
				case 0:
					this.wing(a, o, h * .65, l, "rush");
					break;
				case 1:
					this.line("ray", e.x, 2, a, Math.min(o + 5, 28), .99, h * 1.4, l);
					break;
				case 2:
					this.zone("quake", a, o, 4.1, h * .68, l, .04, .58, 2);
					break;
				case 3:
					this.line("bolt", e.x, 2.6, a, o, 1.31, h, l);
					e.charge(8);
					break;
				case 4:
					this.zone("frost", a, o, 4.33, h, l);
					break;
				case 5:
					this.zone("flame", a, o, 4.2, h * .86, l, .04, .76, 2);
					break;
				case 6:
					this.zone("vortex", a, o, 4.6, h * .49, l, 0, .88, 3);
					break;
				case 7:
					this.line("wall", -5.2, o, 5.2, o, 1.83, h, l);
					break;
				case 8:
					this.zone("storm", a, o, 4.9, h * .55, l, .02, .78, 3);
					break;
			}
			r >= 3 && this.zone("moon", a, o, 3.6, h * .39, l, .21);
			n && e.late.tier >= 5 && e.charge(9);
			n && e.late.tier >= 7 && this.line("sweep", -6, o, 6, o, 2.2, h * .88, colorWarm, .15);
			this.weight = 0;
			let f = n ? e.late.tier >= 7 ? "天顶 · " : "联动 · " : "";
			this.say(e, f + Ys(i, r), "#" + l.toString(16), 1.25);
		}
		special(e, s, i) {
			let r = e.mastery, n = r.signature(s);
			if (!n || e.round < 3 || e.t < this.signatureAt[s] || e.bossGuard > 0 || !e.live || i.hp <= 0 || s === "troop" && !e.soldiers) return;
			let a = r.main === s, o = i.x, l = clamp(i.d, 3.1, 27), h = sf[s], f = n >= 3, c = this.core(e) * (4 + 3.2 * n) * r.strength[s] * (a ? 1 : .55), u = (a ? 1 : 1.78) * (1.2 - .069 * n);
			switch (this.signatureAt[s] = e.t + u * {
				gun: 1.06,
				troop: 2.09,
				mech: 1.34,
				pet: 1.55,
				side: 1.45,
				support: 2.54,
				life: 2
			}[s], this.weight = a ? f ? 2 : 1 : 0, s) {
				case "gun":
					this.line("ray", e.x, 2.52, o, Math.min(e.engagement, l + 4), .48 + .082 * n, c * .63, e.gun.tint);
					f && this.line("ray", e.x, 2.4, o, l, .44, c * .24, 16773074, .095);
					break;
				case "troop":
					this.wing(o, l, c * (.28 + .008 * e.soldiers), h);
					f && this.line("rush", -o, 3.1, o, l + 3, .82, c * .4, 16766816, .24);
					break;
				case "mech":
					this.line("rush", e.x, 3, o, l + 3, 1.06, c, h);
					this.zone("quake", o, l + 2, 2 + .41 * n, c, h, .16);
					f && this.zone("quake", o * .6, l + 6, 3.5, c * .78, colorWarm, .3);
					break;
				case "pet": {
					let d = e.target(o < 0 ? 4 : -4, 4) ?? i, p = e.petPosition();
					this.line("rush", p.x, p.d, o, l, 1.4, c * 1.34, h);
					this.line("rush", o, l, d.x, d.d + 1, 1.8, c * 1.46, h, .16);
					f && this.zone("flame", d.x, d.d, 3.2, c * .5, colorLight, .28, .64, 2);
					break;
				}
				case "side":
					for (let d of sidesLR) this.line("bolt", d * 5.26, 3.4, -d * 3.2, l + 2, 1.03, c * .74, h);
					this.zone("moon", o, l, f ? 4.1 : 2.81, c, h, .19, .63, 2);
					f && this.line("sweep", -5.32, l, 5.32, l, 1.45, c, h, .36);
					break;
				case "support":
					this.line("sweep", o < 0 ? 6 : -6, l, 0, l, 3.37, c * 3.3, h, .26);
					this.zone("fall", o, l, 4.79, c * 4.66, 16761438, .5);
					f && this.zone("storm", -o, l + 3, 4.34, c * 2.12, h, .71, .68, 2);
					break;
				case "life": {
					let d = e.hp >= e.maxHP * .65, p = c * (2.37 + Math.min(2.4, e.maxHP / (240 + e.round * 32))) + e.maxHP * .36;
					this.zone("quake", o, l, d ? 5.3 : 3.93, p, h, .05, .62, 2);
					f && this.zone("vortex", e.x, 6.5, 4.61, p * .44, h, .26, .74, 2);
					d || e.heal(Math.min(28, Math.ceil(e.maxHP * .018)));
					break;
				}
			}
			a && !e.warning && e.fx("pulse", o, l, 1, n, h, s);
			this.weight = 0;
		}
		punch(e) {
			return (.77 + (e.power - 1) * .24) * (1 + e.rounds * .093) * (1 + (e.round - 1) * .2);
		}
		aimed(e, s = false) {
			if (s) {
				let i = e.enemies.find((n) => n.kind === "node" && n.hp > 0);
				if (i) return i;
				if (e.boss) return e.boss;
				let r = e.enemies.find((n) => n.elite && n.hp > 0 && n.d < 24);
				if (r) return r;
			}
			return e.target(e.x, 12);
		}
		detonate(e, s) {
			let i = s.kind === "frost" || s.kind === "wall" || s.kind === "vortex", r = (n) => {
				n.hp <= 0 || n.kind === "block" || n.d < 0 || !Vd(s, n) || (i && (n.cold = xt(n.cold, 1.26)), s.kind === "flame" && (n.burn = xt(n.burn, 1.47)), s.kind === "storm" && (n.cold = xt(n.cold, .31)), e.hit(n, s.damage, false), e.stats.fieldHits++);
			};
			for (let n of e.enemies) r(n);
			e.boss && r(e.boss);
		}
		tick(e) {
			if (e.t >= this.checkAt && (this.checkAt = e.t + .053, this.check(e)), !this.fields.length) return;
			let s = 0;
			for (let i = 0; i < this.fields.length && e.live; i++) {
				let r = this.fields[i];
				r.t += simStep;
				r.t >= r.next && r.next < r.duration - 1e-4 && (r.next += r.duration / r.hits, this.detonate(e, r));
				r.t < r.duration && (this.fields[s++] = r);
			}
			this.fields.length = s;
		}
		check(e) {
			let s = e.t;
			if (Jn(e.steer.v) > 14 && (this.dashing = true), this.dashing && Jn(e.steer.v) < 2.1 && (this.dashing = false, s >= this.dashReady)) {
				e.skill("brake") && this.zone("frost", e.x, 5, 3.55, this.punch(e) * 15 * e.skill("brake"), colorCool);
				e.skill("ram") && this.line("rush", e.x, 2, e.x, 18, 1.42, this.punch(e) * 19 * e.skill("ram"), colorDark);
				let r = e.skill("skate");
				if (r) {
					for (let n = 0; n < r; n++) this.wing(e.x, 9 + n * 4, this.core(e) * 17, colorCool, "ray", n * .14);
					r > 1 && this.zone("frost", e.x, 9, 3.4, this.core(e) * 13, colorCool);
					r === 3 && this.line("ray", e.x, 2, e.x, 26, 1.36, this.core(e) * 32, colorMid, .2);
				}
				this.dashReady = s + 1.05;
			}
			if (this.timers.escort <= s && e.hazards.length && (e.intercept(e.skill("escort")), this.timers.escort = s + 5), s < this.lock || e.bossGuard > .01) return;
			let i = this.aimed(e, true);
			if (!(!i || i.d > 29)) {
				if (e.t >= this.signatureAt.life && e.mastery.signature("life") && this.special(e, "life", i), this.pendingCore) {
					this.pendingCore = false;
					let r = talentByKey["relic" + e.route.invader + "_" + buildSlots.indexOf(e.focus)];
					this.salvo(e, r, i);
					this.lock = s + .22;
					return;
				}
				if (e.round > 10 && s >= this.nextCrown) {
					this.crown(e, i);
					this.nextCrown = s + (e.round > 50 && !this.partner ? 3.35 : e.round > 15 ? 4.8 : 6.2);
					this.lock = s + .23;
					return;
				}
				if (this.timedGifts(e, i), this.arsenal.length && s >= this.nextArt) {
					this.salvo(e, this.arsenal[this.artIndex++ % this.arsenal.length], i);
					this.nextArt = s + xt(1.32, 4.4 / Math.sqrt(this.arsenal.length));
					this.lock = s + .18;
					return;
				}
				if (e.boss && e.skill("anchor") && !this.grounded && (this.grounded = true, this.zone("quake", i.x, i.d, 5.6, this.punch(e) * 72 * e.skill("anchor"), colorWarm)), this.active.length && s >= this.nextCombo) {
					let r = this.rotation++, n = !!this.partner && (e.mastery.link ? r % 4 !== 3 : r % 2 === 0), a = n ? this.partner : this.active[(this.partner ? r >> 1 : r) % this.active.length];
					(a.a !== "troop" && a.b !== "troop" || e.soldiers) && this.fuse(e, a, i);
					n && e.round > 50 && this.crown(e, i, true);
					this.nextCombo = s + (e.mastery.link ? 3.86 - 1.31 * e.mastery.pair : xt(3.88, 4.98 - .21 * this.active.length));
					this.lock = s + .32;
					return;
				}
				for (let r of this.evolved) if (this.timers[r] <= s) {
					if (r === "troop" && !e.soldiers) continue;
					this.evolve(e, r, i);
					let n = e.round <= 3 ? 1 : e.mastery.main === r ? .72 : e.mastery.sub === r ? .86 : e.round < 9 ? 1 : 1.85;
					this.timers[r] = s + (e.levels[r] >= 8 ? 2.86 : e.levels[r] >= 5 ? 3.26 : 3.88) * n;
					this.lock = s + .23;
					return;
				}
				for (let [r, n] of this.periodic) if (r !== "escort" && this.timers[r] <= s) {
					if (r === "wedge" && !e.soldiers) continue;
					this.proc(e, r, i);
					this.timers[r] = s + n;
					this.lock = s + .13;
					return;
				}
			}
		}
		proc(e, s, i) {
			let r = i.x, n = i.d, a = this.punch(e) * e.skill(s) * 12;
			switch (s) {
				case "wedge":
					this.wing(r, n, a, colorMid);
					break;
				case "watch":
					this.zone("frost", r, n, 3.5, a, colorCool);
					break;
				case "magnet":
					this.zone("vortex", r, n, 3.33, a * .62, colorDark, 0, 1.4, 4);
					break;
				case "hound":
					this.line("rush", e.x, 2.88, r, n, 1.11, a * 1.66, colorMid);
					break;
				case "pounce":
					this.wing(r, n, a * 1.45, colorMid);
					break;
				case "converge":
					this.wing(r, n, a, colorCool, "ray");
					break;
				case "mine":
					this.zone("flame", r, n, 2.68, a * .52, colorLight, 0, 1.2, 4);
					break;
				case "arcdisc":
					for (let o of sidesLR) this.zone("vortex", r + 1.55 * o, n, 2.48, a * .46, colorCool, 0, .89, 3);
					break;
				case "strafe":
					this.line("sweep", -6.1, n, 6.1, n, 1.6, a * 1.48, colorMid);
					break;
				case "thunder":
					this.zone("storm", r, n, 3.92, a * .58, colorDark, 0, 1.12, 4);
					break;
			}
		}
		volley(e, s) {
			let i = e.volley, r = this.punch(e), n = s?.x ?? e.x, a = s?.d ?? 14;
			s && i % 5 === 0 && this.special(e, "gun", s);
			s && i % 3 === 0 && e.soldiers && this.special(e, "troop", s);
			let o = vt(e, "gun");
			if (s && o >= 1 && i % (o >= 4 ? 5 : o >= 2 ? 7 : 9) === 0) {
				let c = e.gun.tint, u = r * (5 + o * 2.45), d = Math.min(e.engagement, a + 5);
				switch (e.load.gun) {
					case "rail":
					case "glacier":
						this.line(e.load.gun === "rail" ? "ray" : "wall", e.x, 2.7, n, d, 1.01, u, c);
						o >= 4 && this.zone("frost", n, a, 2.37, u * .57, c, .17);
						break;
					case "scatter":
					case "gatling":
						this.fork(e.x, a, o >= 4 ? 5 : 3, u * .41, c);
						break;
					case "arc":
					case "prism":
						for (let p of sidesLR) this.line(e.load.gun === "arc" ? "bolt" : "ray", e.x + p, 2.75, n - p * 1.6, d, .69, u * .77, c);
						o >= 4 && this.line("sweep", n - 3.6, a, n + 3.6, a, .85, u * .58, c, .15);
						break;
					case "nova":
					case "seeker":
						this.zone(e.load.gun === "nova" ? "flame" : "vortex", n, a, 2.3 + o * .26, u * .57, c, .06, .69, 2);
						break;
					default: this.line("ray", e.x, 3, n, d, .79, u, c);
				}
				o >= 5 && this.zone("fall", n, a, 2.2, u * .66, c, .24);
			}
			let l = e.skill("trident"), h = e.skill("polarity"), f = e.skill("echoRanks");
			if (l && i % (5 - l) === 0) {
				let c = this.core(e) * 9.5;
				this.weight = 1;
				l === 2 ? (this.wing(n, a, c, colorMid, "ray"), this.line("ray", e.x, 2, n, a + 3, .76, c, colorWarm)) : this.fork(e.x, a, l === 3 ? 5 : 2, c, colorWarm);
				this.weight = 0;
			}
			if (h && i % (6 - h) === 0 && ((h >= 2 || i % 10 === 0) && this.zone("frost", n, a, 2.9, this.core(e) * 9.6, colorCool), (h >= 2 || i % 10 !== 0) && this.zone("flame", n, a, 2.9, this.core(e) * 7, colorLight, .1, .6, 3), h === 3 && this.zone("fall", n, a, 3.8, this.core(e) * 19, colorWarm, .22)), f && e.soldiers && i % (7 - f) === 0) {
				for (let c = 0; c < f * 2; c++) {
					let u = 10 * (c + .5) / (f * 2) - 5;
					this.line("rush", u, 2.93, u, 24, .88, this.core(e) * 16, colorCool, .047 * c);
				}
				f >= 2 && this.zone("frost", n, a, 3.81, this.core(e) * 10, colorMid);
			}
			if (e.skill("stream") && i % 5 === 0 && this.line("ray", e.x, 2.6, n, a + 2, .61, e.maxHP * .21 * e.skill("stream"), 4718537), e.skill("pin") && i % 4 === 0 && this.line("ray", e.x, 2.36, n, a + 4, .43, r * 12 * e.skill("pin"), colorWarm), e.skill("scatterfire") && i % 6 === 0 && this.fork(e.x, a, 5, r * 5 * e.skill("scatterfire"), colorWarm), e.skill("crossfire") && i % 7 === 0 && this.wing(n, a, r * 10 * e.skill("crossfire"), colorDark, "ray"), e.skill("ember") && i % 5 === 0 && this.zone("flame", n, a, 2.26, r * 3 * e.skill("ember"), colorLight, 0, .84, 3), e.skill("flank") && i % 8 === 0 && this.wing(n, a, r * 13 * e.skill("flank"), colorMid), e.skill("snare") && s && i % 9 === 0 && e.chain(s, r * 15 * e.skill("snare"), 3), e.skill("volley") && e.soldiers && i % 6 === 0) for (let c of [
				-1,
				0,
				1
			]) this.line("ray", c * 3.44, 2.6, c * 3.44, 23, .87, r * 13 * e.skill("volley"), colorMid);
		}
		onGate(e, s) {
			if (e.skill("renew") && e.passed % 2 === 0 && e.heal(6 * e.skill("renew")), s && (e.skill("rest") && e.heal(4 * e.skill("rest")), e.skill("cadet") && e.recruit(3 * e.skill("cadet")), e.skill("relay") && e.charge(15 * e.skill("relay")), e.skill("forge") && e.perfect % 3 === 0 && e.addArmor(e.skill("forge")), e.skill("mirror"))) for (let i of sidesLR) this.line("ray", i * 3, 2.6, i * 3, 26, 1.13, this.punch(e) * 26 * e.skill("mirror"), colorCool);
			e.skill("battery") && e.charge(e.soldiers * .81 * e.skill("battery"));
			e.skill("whistle") && (e.petTime = 0, this.line("bolt", -6, 9, 6, 9, 2.93, this.punch(e) * 28 * e.skill("whistle"), colorMid));
		}
		onRank(e) {
			let s = e.skill("standard");
			if (s && (e.addArmor(1), this.zone("quake", e.x, 7, 3.66 + s, this.core(e) * 24, colorCool), s >= 2 && e.heal(10), s === 3)) {
				e.overdrive = xt(e.overdrive, 2);
				for (let i of [
					-4,
					0,
					4
				]) this.line("rush", i, 3, i, 25, 1.2, this.core(e) * 23, colorCool);
			}
			e.skill("march") && this.line("sweep", -6.4, 8, 6.4, 8, 2.47, this.punch(e) * 33 * e.skill("march"), colorWarm);
		}
		onHit(e, s, i) {
			let r = e.skill("mirrorplate"), n = e.skill("ironblood");
			if (s && r) {
				e.intercept();
				for (let a = 0; a < r; a++) this.line("sweep", -6, 6 + 4 * a, 6, 6 + 4 * a, 2.33, this.core(e) * 22, colorCool, a * .14);
				r >= 2 && e.heal(8);
				r === 3 && e.shieldsSpent % 2 === 0 && e.addArmor(1);
			}
			if (!s && n) {
				for (let a = 0; a < n; a++) this.wing(e.x, 8 + a * 4, (this.core(e) * 18 + e.maxHP * .38) * (n >= 2 ? 2 - e.hp / e.maxHP : 1), colorLight, "bolt", .12 * a);
				if (n === 3) if (e.rules === 790) e.intercept(1 / 0, (a) => a.d >= 10);
				else for (let a = e.hazards.length - 1; a >= 0; a--) e.hazards[a].d < 10 && e.hazards.splice(a, 1);
			}
			e.skill("response") && e.charge(e.skill("response") * 24);
			s && e.skill("riposte") && this.fork(e.x, 14, 5, this.punch(e) * 27 * e.skill("riposte"), colorDark);
			i && !this.reserve && e.skill("laststand") && (this.reserve = true, e.recruit(e.skill("laststand") * 4));
		}
		kill(e, s, i) {
			e.round > 10 && e.kills % 24 === 0 && e.focus === "life" && e.heal(Math.ceil(e.maxHP * .014));
			e.hiddenGear & 4 && e.kills % 50 === 0 && this.zone("fall", s, i, 3.44, this.punch(e) * 47, colorLight, .08);
			e.skill("tempo") && e.kills % 20 === 0 && (e.overdrive = xt(e.overdrive, 1.25 + .25 * e.skill("tempo")));
			e.skill("feast") && e.kills % 80 === 0 && e.heal(8 * e.skill("feast"));
			e.skill("sap") && e.kills % 30 === 0 && e.heal(4 * e.skill("sap"));
			e.skill("flare") && e.kills % 35 === 0 && this.zone("fall", s, i, 3.73, this.punch(e) * 40 * e.skill("flare"), colorWarm, .085);
		}
		smash(e, s, i, r) {
			Math.abs(e.x - this.lastImpact) > 1.18 && (this.special(e, "mech", s), this.lastImpact = e.x);
			let n = vt(e, "mech");
			if (n >= 2 && e.stats.mech % 2 === 0) {
				let o = e.stats.mech % 4 ? 1 : -1;
				this.line("rush", e.x + o * 1.23, 2.52, s.x, s.d + 1.2, .86, r * .37, sectorPalette[n]);
				n >= 3 && this.zone("quake", s.x, s.d + 2.8, 3.18, r * .42, sectorPalette[n], .18);
				n >= 4 && this.line("rush", e.x - o * 1.23, 2.52, s.x, s.d + 2, .99, r * .36, sectorPalette[n], .09);
				n >= 5 && this.zone("vortex", s.x, s.d, 3.52, r * .27, sectorPalette[n], .23, .78, 2);
			}
			let a = e.skill("piston");
			if (a) {
				let o = r * .68 + this.core(e) * 23;
				if (this.line("rush", e.x - .94, 2, s.x, s.d + 2, 1.4, o, colorDark), a >= 2 && this.line("rush", e.x + .94, 2, s.x, s.d + 4, 1.5, o, colorWarm, .1), a === 3) for (let l = 0; l < 3; l++) this.zone("quake", s.x, s.d + l * 1.6, 2.76, o * .49, colorWarm, .22 + .12 * l);
			}
			if (e.skill("impact") && e.hit(s, r * .79 * e.skill("impact"), false), e.skill("cryo") && this.zone("frost", s.x, s.d, i, r * .3 * e.skill("cryo"), colorCool), e.skill("seismic") && e.stats.mech % 3 === 0) for (let o = 0; o < 3; o++) this.zone("quake", s.x, xt(3, s.d + (o - 1) * 3), 2.32, r * .62 * e.skill("seismic"), colorDark, o * .08);
		}
		pet(e, s) {
			this.petShots++;
			this.special(e, "pet", s);
			let i = vt(e, "pet");
			if (i && this.petShots % (i >= 4 ? 4 : 6) === 0) {
				let a = e.petPosition(), o = s.x, l = s.d, h = this.punch(e) * (6 + i * 2.7), f = sectorPalette[i];
				switch (e.load.pet) {
					case "wolf":
						this.line("rush", a.x, a.d, o, l + 2, .97, h, f);
						break;
					case "dragon":
						this.zone("flame", o, l, 2.67, h * .48, colorLight, 0, .78, 2);
						break;
					case "warden":
						this.line("wall", o - 3, l, o + 3, l, 1.21, h, colorCool);
						break;
					case "titan":
						this.zone("quake", o, l + 2, 3.22, h, colorDark, .13);
						break;
					case "chopper":
						this.line("sweep", -5.56, l, 5.56, l, .93, h, colorMid);
						break;
					case "wisp":
						this.line("bolt", a.x, a.d, o, l + 2, .81, h, colorCool);
						break;
				}
				i >= 2 && this.line("bolt", a.x, a.d, o, l, .67, h * .58, f, .08);
				i >= 3 && this.wing(o, l, h * .42, f, e.load.pet === "wolf" ? "rush" : "ray", .18);
				i >= 5 && this.zone("storm", o, l, 3.6, h * .35, f, .33, .62, 3);
			}
			let r = e.skill("hatch");
			if (r && this.petShots % (7 - r) === 0 && (this.fork(e.x, s.d, 3, this.core(e) * 16, colorLight), r >= 2 && this.wing(s.x, s.d, this.core(e) * 23, colorLight, "bolt"), r === 3)) for (let a of [
				-3.5,
				0,
				3.5
			]) this.zone("flame", s.x + a, s.d, 2.4, this.core(e) * 8, colorLight, .2, .88, 3);
			let n = this.punch(e);
			e.skill("brood") && this.petShots % 5 === 0 && this.fork(s.x, s.d, 3, n * 14 * e.skill("brood"), colorLight);
			e.skill("tundra") && this.petShots % 4 === 0 && this.zone("frost", s.x, s.d, 3, n * 8 * e.skill("tundra"), colorCool, 0, .79, 2);
		}
		side(e, s) {
			s && this.special(e, "side", s);
			let i = e.stats.side, r = s?.x ?? e.x, n = s?.d ?? 12, a = this.punch(e), o = vt(e, "side");
			if (o && s && i % (o >= 4 ? 5 : 7) === 0) {
				let f = a * (4 + o * 2);
				for (let c of sidesLR) this.line("ray", e.x + c * 1.9, 2.7, r - c * 1.64, n + 2, .64, f * .56, sectorPalette[o]);
				o >= 3 && this.zone("moon", r, n, 2.3, f * .32, sectorPalette[o], .1, .72, 3);
				o >= 5 && this.line("sweep", -5, n, 5, n, 1.1, f * .7, sectorPalette[o], .38);
			}
			let l = e.skill("eclipse"), h = e.skill("auger");
			if (s && l && i % (6 - l) === 0) {
				for (let f = 0; f < l; f++) this.zone("moon", r + (f - (l - 1) / 2) * 3, n, 2.49, this.core(e) * 8, colorWarm, f * .066, .57, 3);
				l === 3 && this.line("sweep", -6, n, 6, n, 1.2, this.core(e) * 14, colorWarm, .34);
			}
			if (s && h && i % (7 - h) === 0) {
				for (let f of sidesLR) this.line("ray", e.x + f * 1.8, 2, r - f * 2, 26, .97, this.core(e) * 21, colorDark);
				h >= 2 && this.line("ray", e.x, 2, r, 26, .9, this.core(e) * 19, colorCool, .08);
				h === 3 && this.zone("quake", r, n, 3.4, this.core(e) * 22, colorDark, .21);
			}
			e.skill("salvage") && e.charge(.72 * e.skill("salvage"));
			e.skill("moon") && i % 4 === 0 && this.zone("moon", r, n, 2.82, a * 5 * e.skill("moon"), colorCool, 0, .83, 3);
			e.skill("prongs") && i % 5 === 0 && this.wing(r, n, a * 13 * e.skill("prongs"), colorDark, "bolt");
			e.skill("sunder") && i % 6 === 0 && this.line("ray", r, 3, r, 25, 1.03, a * 24 * e.skill("sunder"), colorWarm);
		}
		support(e) {
			let s = e.skill("reserves");
			s && (e.heal(s === 3 ? 24 : 12), s > 1 && (e.addArmor(s - 1), e.charge(20 * (s - 1))), s === 3 && e.airdrop());
			let i = this.punch(e);
			if (e.skill("salvo")) for (let r = -1; r <= 1; r++) this.zone("fall", r * 4, 14, 3.4, i * 29 * e.skill("salvo"), colorWarm, (r + 1) * .18);
			if (e.skill("phoenix")) for (let r of sidesLR) this.zone("flame", 3 * r, 11, 4.22, i * 14 * e.skill("phoenix"), colorLight, .24, .94, 3);
			!this.medical && e.skill("medevac") && (this.medical = true, e.heal(14 * e.skill("medevac")));
		}
		evolve(e, s, i) {
			let r = e.levels[s], n = e.forms[s] || 1, a = r >= 8;
			this.weight = a ? 2 : 1;
			let o = s === "life" ? Math.sqrt(e.maxHP / 150) : 1, l = i.x, h = i.d, f = e.mastery.strength[s] * ((21 + r * 6) * this.punch(e) + (s === "life" ? o * 25 + r * 8 : s === "gun" || s === "troop" ? 0 : r * 1.22) * this.core(e)), c = Es(e.forms, s)?.color, u = c ? parseInt(c.slice(1), 16) : [
				colorWarm,
				colorMid,
				colorDark,
				11730792,
				colorCool,
				8892415,
				5635993
			][buildSlots.indexOf(s)];
			if (e.stats.evolutions++, s === "life" && (i.kind === "boss" || i.kind === "node")) {
				let d = Math.min(1, e.maxHP / (160 + e.round * 54)) * Math.min(1, (r - 2) * .32);
				e.hit(i, i.max * (i.kind === "node" ? .15 : .058) * d, false);
			}
			if (r < 5 || !e.forms[s]) switch (s) {
				case "life":
					this.zone("quake", l, h, 3.4, e.maxHP * .33 + f * .57, u);
					e.heal(2);
					break;
				case "gun":
					this.line("ray", e.x, 2.66, l, h + 4, .7, f, u);
					break;
				case "troop":
					this.wing(l, h, f * .83, u);
					break;
				case "mech":
					this.zone("quake", l, h, 3.77, f, u);
					break;
				case "pet":
					this.line("bolt", l - 3, h - 2, l + 3, h + 2, 1, f, u);
					break;
				case "side":
					for (let d of sidesLR) this.zone("moon", l + d * 1.4, h, 2.2, f * .36, u, 0, .76, 3);
					break;
				case "support":
					this.zone("storm", l, h, 3.1, f * .51, u, 0, 1.03, 3);
					break;
			}
			else switch (s) {
				case "life":
					if (n === 1) this.zone("quake", l, h, 4.42, e.maxHP * .45 + f * .77, u), e.heal(4), a && (this.zone("quake", l, h + 2, 4.5, e.maxHP * .38 + f, u, .21), e.addArmor(1));
					else for (let d = 0; d < (a ? 3 : 1); d++) this.zone("quake", l, h, 3.61, (e.maxHP * .36 + f * .75) * (2 - e.hp / e.maxHP), u, d * .14);
					break;
				case "gun":
					if (n === 1) {
						for (let d = a ? -3 : -1; d <= (a ? 3 : 1); d++) this.line("ray", e.x + d * .22, 2.75, clamp(l + d * 1.94, -6.25, 6.25), h + 3, .61, f * .96, u, .03 * Jn(d));
						a && this.line("sweep", -6, h, 6, h, 1.53, f, u, .17);
					} else for (let d = 0; d < (a ? 5 : 2); d++) {
						let p = clamp(l + Math.sin(d * 2.6) * 3.4, -5.5, 5.5), m = xt(4, h - d * 1.58);
						this.zone("fall", p, m, 2.7, f, u, .096 * d);
						a && this.zone("flame", p, m, 2.7, f * .22, colorLight, .1 + d * .096, .94, 3);
					}
					break;
				case "troop":
					if (n === 1) this.wing(l, h, f, u), a && (this.wing(l, h + 5, f, u, "rush", .13), this.line("rush", e.x, 3, l, 24, 1.69, f * 1.21, colorWarm, .23));
					else for (let d = 0; d < (a ? 3 : 1); d++) this.line("wall", -6.2, h + 3 * d, 6.2, h + 3 * d, 1.95, f, u, d * .16);
					break;
				case "mech":
					if (n === 1) for (let d = 0; d < (a ? 3 : 1); d++) {
						let p = clamp(l + (d === 1 ? 3.4 : d === 2 ? -3.4 : 0), -5.8, 5.8);
						this.zone("storm", p, h, 2.4, f * .7, u, .14 * d, .53, 3);
						this.line("bolt", p - 3.5, h, p + 3.5, h, 1.23, f * .69, u, .14 * d);
					}
					else if (a) {
						this.line("ray", -3.2, h, 3.2, h, 1.4, f, colorCool);
						for (let d of sidesLR) this.zone("vortex", 3 * d, h, 3.73, f * .6, u, 0, 1.47, 5);
					} else this.zone("vortex", l, h, 4.15, f * .5, u, 0, 1.28, 4);
					break;
				case "pet":
					if (n === 1) this.fork(clamp(e.x - 2, -5, 5), h, 3, f, colorLight), a && (this.fork(clamp(e.x + 2, -5, 5), h, 3, f, colorWarm, .15), this.zone("flame", l, h, 3.26, f * .54, u, .14, 1, 4));
					else if (this.wing(l, h, f, u), a) {
						for (let d of sidesLR) this.line("rush", l, h, 4.8 * d, h + 6, 1.26, f, u, .19);
						this.zone("quake", l, h + 3, 3.66, f, u, .26);
					}
					break;
				case "side":
					if (n === 1) {
						if (this.zone("moon", l, h, 3.46, f * .55, u, 0, 1.14, 4), a) for (let d of sidesLR) this.zone("vortex", clamp(l + 3.28 * d, -5.5, 5.5), h, 2.93, f * .53, u, .14, .95, 3);
					} else this.wing(l, h, f, u, "ray"), a && (this.wing(l, h + 3, f, u, "ray", .18), this.line("ray", l, 3, l, 28, .94, f, 16767045, .26));
					break;
				case "support":
					if (n === 1) for (let d = 0; d < (a ? 7 : 3); d++) {
						let p = d ? 4.52 * Math.sin(d * 1.98) : 0;
						this.zone("fall", clamp(l + p, -5.6, 5.6), xt(4, h + Math.sin(d * 2.51) * 3.5), 2.55, f, u, d * .084);
					}
					else for (let d = 0; d < (a ? 3 : 1); d++) {
						let p = h + d * 2.8;
						this.line("sweep", -6.23, p, 6.23, p, 1.82, f, u, d * .17);
						a && this.zone("storm", l, p, 3.37, f * .34, colorDark, d * .17, .71, 3);
					}
					break;
			}
			this.weight = 0;
			e.t >= this.noticeUntil && s === e.focus && this.say(e, fs(e.levels, e.forms, s), c || "#ffe494", 1.03);
		}
		fuse(e, s, i) {
			let r = i.x, n = i.d, a = parseInt(s.color.slice(1), 16), o = (20 + 5 * (e.levels[s.a] + e.levels[s.b])) * this.punch(e) * (e.mastery.link === s ? 1 + e.mastery.pair * (e.mastery.strength[s.a] + e.mastery.strength[s.b]) : 1);
			switch (this.weight = 3, e.stats.fusions++, s.id) {
				case "vein":
					this.fork(e.x, n, 3, o + e.maxHP * .13, a);
					break;
				case "marching":
					this.zone("quake", r, n, 3.2, o, a);
					e.heal(3);
					e.recruit(2);
					break;
				case "briar":
					this.zone("quake", r, n, 4.7, o, a);
					this.line("bolt", r - 3, n, r + 3, n, .85, o, a);
					e.addArmor(1);
					break;
				case "leech":
					this.wing(r, n, o, a);
					e.heal(5);
					break;
				case "petal":
					this.zone("moon", r, n, 3.7, o * .51, a, 0, .92, 4);
					e.heal(3);
					break;
				case "rain":
					this.zone("fall", r, n, 4, o, a);
					e.charge(22);
					break;
				case "salute":
					this.fork(e.x, n, 5, o * .66, a);
					this.wing(r, n, o, colorMid, "rush", .12);
					break;
				case "railcut":
					this.line("ray", r, 3, r, 25, .84, o, a);
					for (let l = 0; l < 3; l++) this.zone("quake", r, xt(4, n + (l - 1) * 3.2), 2.62, o, colorDark, .08 * l);
					break;
				case "comet":
					this.line("rush", e.x, 3, r, n, 1.15, o, a);
					this.fork(r, n + 6, 5, o * .52, colorWarm, .16);
					break;
				case "iris":
					for (let l of [
						-5.6,
						-2.8,
						2.8,
						5.6
					]) this.line("ray", l, 3, r, n, .7, o * .6, a);
					this.line("ray", r, 3, r, 24, .85, o, colorDark, .21);
					this.line("ray", -6, n, 6, n, .86, o, colorDark, .21);
					break;
				case "beacon":
					this.line("ray", e.x, 3, r, n, 1, o * .57, a);
					this.zone("fall", r, n, 3.43, o * 1.5, colorWarm, .12);
					this.zone("fall", r, xt(4, n - 2), 3.1, o * 1.34, colorLight, .28);
					break;
				case "fort":
					this.line("wall", -6, n, 6, n, 2, o, a);
					this.zone("quake", r, n, 4.14, 1.6 * o, colorWarm, .22);
					break;
				case "hunt":
					this.wing(r, n, o, a);
					this.line("rush", 0, 3, r, n + 6, 1.46, o, colorMid, .17);
					break;
				case "cross":
					this.wing(r, n, o, a, "ray");
					this.wing(r, n + 4, o * .85, colorWarm, "ray", .17);
					e.intercept(1);
					break;
				case "drop":
					for (let l of sidesLR) this.zone("fall", r + l * 2, n, 3.18, 1.22 * o, a, l > 0 ? .21 : 0);
					e.recruit(2);
					break;
				case "frost":
					this.line("rush", e.x, 3, r, n, 1.22, o, colorMid);
					this.zone("frost", r, n, 4, o * .65, a, .118, .91, 4);
					break;
				case "forgebeam":
					this.zone("flame", r, n, 2.96, o * .52, colorLight, 0, 1.17, 4);
					for (let l of sidesLR) this.line("ray", r + l * .84, 3, r + l * .84, 25, .95, o, a, .13);
					break;
				case "dome":
					this.zone("storm", r, n, 4.6, o * .68, a, 0, .99, 4);
					e.intercept();
					e.addArmor(1);
					break;
				case "pack":
					this.zone("moon", r, n, 3.32, o * .47, a, 0, .79, 4);
					this.wing(r, n, o, colorCool, "rush", .2);
					break;
				case "sunbird":
					this.zone("fall", r, n, 3.82, o, a);
					this.fork(r, n + 2, 5, o, colorLight, .15);
					break;
				case "orbitfall":
					this.line("sweep", -6, n, 6, n, 1.83, o, a);
					for (let l of sidesLR) this.zone("vortex", 4 * l, n, 3.24, o * .64, colorDark, .12, .87, 3);
					break;
			}
			this.weight = 0;
			this.say(e, "连携 · " + s.name, s.color, 1.59);
			e.fx("fusion", e.x, 2, 1, 1, a, s.name);
		}
	};
	var Ti = [
		"铁壁督军",
		"裂巢母舰",
		"双子猎手",
		"补给空投",
		"装甲车队",
		"蜂群突袭",
		"补给接力"
	], lt = .48, Yn = .5, Zs = 1.53;
	function af(t, e, s, i, r, n) {
		let a = [];
		if (e < 6) return a;
		let o = seededRng(t ^ Math.imul(392407, e)), l = i.mode === "reward", h = i.mode === "surge" || i.mode === "summit", f = e < 9 ? 0 : e < 13 ? 1 : e < 20 ? 2 : e < 32 ? 3 : 4, c = [];
		for (let g = 1; g < r.length - 1; g++) r[g + 1].time - r[g].time > 8 && c.push(g);
		let u = Math.min(c.length, e === 6 ? 3 : e < 9 ? 4 : 5 + Math.min(3, f - 1) + Number(h)), d = false, p = Math.floor(o() * 3), m = o() < .5 ? 1 : -1;
		for (let g = 0; g < u; g++) {
			let b = Math.min(c.length - 1, Math.floor((g + .33 + o() * .35) * c.length / u)), k = r[c[b]].time + 2.26, w = g % 2 === 0 ? (p + Math.floor(g / 2) * m + 9) % 3 : 3 + (e + p + Math.floor(g / 2)) % 3;
			e === 6 && (w = [
				0,
				3,
				4
			][g]);
			e === 7 && (w = [
				5,
				1,
				4,
				2
			][g]);
			l && (g === 1 || g === u - 1) && (w = 3);
			e >= 21 && w === 3 && !d && (w = 6, d = true);
			let B = (o() < .5 ? -1 : 1) * (w === 3 || w === 6 ? 3.7 : 3.15), x = w === 6 ? e >= 32 ? 2 : 1 : 0;
			a.push({
				time: k,
				kind: w,
				x: B,
				left: x,
				end: k + (w === 3 ? 4.62 : w === 6 ? 6.14 - 2.25 * x : 6.14)
			});
		}
		if (e >= 15) {
			let g = a.filter((B) => B.kind !== 6), b = seededRng(t ^ Math.imul(8641, e)), k = a.filter((B) => B.kind < 3).length, w = 0;
			for (let B = g.length - 1; B >= 0 && w < 4; B--) {
				let x = Math.floor(b() * (B + 1)), D = g[x];
				if (g[x] = g[B], D.kind < 3) {
					if (k <= 2) continue;
					k--;
				}
				D.offer = w++;
			}
		}
		let A = 0, v = 0;
		for (let g = 0; g < r.length - 1; g++) {
			let b = r[g].time, k = r[g + 1].time - b, w = a[v]?.time === b + 2.26 ? a[v++] : undefined, B = g / (r.length - 1), x = s * i.unit * (30 + 55 * B) * (1 + .15 * f);
			for (let D = 0; D < (k > 8 ? 2 : 1); D++, A++) {
				let E = b + D * 5.91, y = o() < .5 ? -1 : 1, Q = (A + e + p) % 4, j = e >= 9 ? 3 : 2;
				for (let T = 0; T < j; T++) {
					let M = E + [
						1.36,
						2.79,
						4.47
					][T] + o() * .15, S = w && M > w.time - .4 && M < w.end - .12, R = S && e >= 18 && w.kind < 3 && T !== 1, I = S && (w.kind === 4 || w.kind === 5) || R, W = 3 + Math.floor(f * .64) + Number(h) + Number(l) + +!!I * 3, X = T === 1 && (I || A % (l ? 4 : h ? 2 : 3) === 0), te = I ? w.kind === 5 || R && D === 0 ? 3 : 1 : Q;
					for (let ne = 0; ne < W; ne++) {
						let Z = ne / (W - 1), Se = y * (T % 2 ? -1 : 1), ke = te === 0 ? (Z - .5) * 9.6 : te === 1 ? Se * (2.65 + (Z - .5) * 4.55) : te === 2 ? (ne % 2 ? 1 : -1) * (4.88 - Z * 3.1) : Se * (4.5 - Z * 8.6), Qe = X && ne === W >> 1, Je = 18.8 + Math.abs(.5 - Z) * 4.7 + 1.3 * (ne % 2), Xe = Z * (f >= 2 ? .89 : .7), C = M + Xe, z = r[g + 1].time - C - Yn, K = Qe ? 6.6 : 8.8 + o() * 2.6;
						z > 0 && z * K > Je - 14.1 && z * K < Je + 6.1 && (K = (Je - 14.1) / z);
						let q = Qe ? "elite" : te === 3 ? "drone" : te === 2 ? "skitter" : te === 1 && ne % 2 ? "tank" : "grunt", H = Qe ? [
							1,
							3,
							5,
							6,
							7
						][(A + p) % 5] : q === "drone" ? 10 : q === "skitter" ? 8 : q === "tank" ? 9 : 0, L = !l && ne === W >> 1 && (!!I || Qe || f >= 2 && T === 0 && A % 3 === 1);
						n.push({
							kind: q,
							t: C,
							d: Je,
							speed: K,
							x: clamp(ke, -5.33, 5.33),
							hp: Math.ceil(x * (Qe ? 18 : q === "tank" ? 3.3 : 1.55)),
							pattern: te === 3 ? 3 : te === 2 ? 1 : 0,
							phase: o() * 6.28,
							trait: H,
							aggressive: L,
							drop: true
						});
					}
				}
			}
		}
		return a;
	}
	var Zn = class {
		constructor() {
			this.first = new Int32Array(1664);
			this.links = new Int32Array(4096);
			this.index = new Uint16Array(4096);
			this.targets = [];
			this.priority = new Float64Array(128);
			this.seeking = 0;
			this.closest = 1 / 0;
			this.last = -1 / 0;
			this.active = 0;
			this.high = 0;
		}
		insert(e, s, i) {
			if (e.hp <= 0 || e.kind === "block" || e.officer && e.mark < lt || e.d < -.31 || e.d - e.r - .201 > i) return;
			let r = e.r + .201, n = e.x - r + 11 | 0, a = e.x + r + 11 | 0, o = Math.max(0, e.d - r + 3 | 0), l = Math.min(51, e.d + r + 4 | 0);
			this.closest = Math.min(this.closest, e.d - r);
			this.high = Math.max(this.high, e.d + r + 1);
			for (let h = o; h <= l; h++) for (let f = n; f <= a; f++) {
				let c = ++this.active, u = (h << 5) + f;
				if (c >= this.links.length) {
					let d = new Uint16Array(c * 2), p = new Int32Array(c * 2);
					d.set(this.index);
					p.set(this.links);
					this.links = p;
					this.index = d;
				}
				this.index[c] = s;
				this.links[c] = this.first[u];
				this.first[u] = c;
			}
		}
		rebuild(e, s, i, r) {
			this.first.fill(0);
			this.active = 0;
			this.seeking = 0;
			this.closest = 1 / 0;
			this.high = -1 / 0;
			this.last = -1 / 0;
			s && this.insert(s, e.length, i + 1.08);
			for (let n = e.length - 1; n >= 0; n--) this.insert(e[n], n, i + 1.08);
			for (let n = 0; n < e.length; n++) {
				let a = e[n];
				if (a.hp <= 0 || a.kind === "block" || a.officer && a.mark < lt || a.d > i + 1.72) continue;
				let o = this.seeking++;
				this.targets[o] = a;
				this.last = Math.max(this.last, a.d);
				this.priority[o] = (a.kind === "node" ? 4 : a.elite ? 1 : 0) + (r && a.elite ? 4 : 0);
			}
		}
		firstHit(e, s) {
			return this.first[((s + 3 | 0) << 5) + (e + 11 | 0)];
		}
		next(e) {
			return this.links[e];
		}
		id(e) {
			return this.index[e];
		}
		seek(e, s, i) {
			let r = s - .32, n, a = 1 / 0;
			if (r <= this.last) for (let o = 0; o < this.seeking; o++) {
				let l = this.targets[o];
				if (l.d < r || l.hp <= 0) continue;
				let h = Math.abs(e - l.x);
				if (h > 10 + l.r) continue;
				let f = h * 1.52 + l.d * .48 - this.priority[o];
				f < a && (a = f, n = l);
			}
			return i && i.d >= s && (!n || n.d > i.d) && Math.abs(e - i.x) < 10 + i.r ? i : n;
		}
	};
	var Jd = 4.5, $n = 1, ea = 3, _n = class {
		constructor(e, s) {
			this.sign = e;
			this.name = s;
			this.counter = 0;
			this.pressure = 0;
			this.streak = 0;
			this.until = 0;
			this.hold = 0;
			this.defeated = 0;
			this.flashUntil = 0;
			this.message = "";
		}
		get active() {
			return this.until > 0;
		}
		reset(e, s) {
			this.hold = this.until = this.defeated = this.pressure = 0;
			this.flashUntil = e + 1.35;
			this.message = s;
		}
	}, Si = class {
		constructor(e) {
			this.sides = [new _n(-1, "左"), new _n(1, "右")];
			this.count = 0;
			this.rewards = 0;
			this.boostUntil = 0;
			this.quota = e === 1 ? 30 : e < 4 ? 60 : e < 7 ? 90 : 120;
			this.limit = 10 + Math.min(12, Math.floor((e - 1) / 2) * 3);
		}
		side(e) {
			return this.sides[e < 0 ? 0 : 1];
		}
		kill(e, s, i) {
			let r = this.side(e);
			return r.active ? r.defeated += s ? 3 : 1 : (r.pressure = Math.max(0, r.pressure - (s ? 3 : 1)), r.pressure === 0 && (r.streak = 0)), ++this.count < this.quota ? false : (this.count = 0, this.rewards++, this.boostUntil = i + 1.6, true);
		}
		leak(e, s, i) {
			let r = this.side(e);
			return r.active || (r.pressure = Math.min(this.limit, r.pressure + (s ? 3 : 1)), r.pressure < this.limit) ? false : (r.until = i + Jd, r.hold = r.defeated = 0, r.flashUntil = 0, true);
		}
		tick(e, s, i) {
			if (!e.active) return 0;
			if (s * e.sign >= .6 && (e.hold += simStep), e.hold >= $n - 1e-8 || e.defeated >= ea) return e.reset(i, "守住"), e.streak = 0, 1;
			if (i >= e.until) {
				let r = 3 + 4 * e.streak;
				return e.reset(i, "失守"), e.streak = Math.min(e.streak + 1, 2), e.pressure = Math.ceil(this.limit * .5), -r;
			}
			return 0;
		}
	};
