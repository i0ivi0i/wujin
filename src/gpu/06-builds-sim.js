	/* ===== 模块 gpu/06-builds-sim.js：构筑/天赋与模拟衔接 ===== */
	function makeCombo(i, e, t, n, s, r) {
		return {
			a: i,
			b: e,
			name: t,
			shape: n,
			bonus: s,
			description: r
		};
	}
	var Og = [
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
	], vu = (i) => i >= 6 ? 3 : i >= 3 ? 2 : 1, BM = (i) => 1 + .68 * (i - 1) / (i + 4);
	function FM(i) {
		let e = [];
		for (let t of Og) {
			let n = gearRank(i, t.a), s = gearRank(i, t.b);
			if (!n || !s) continue;
			let r = n + s - 1;
			e.push({
				recipe: t,
				rank: r,
				tier: vu(r)
			});
		}
		return e;
	}
	var Hg = (i, e) => e === i.a || e === i.b;
	function _u(i, e) {
		if (i.revision < 797 || e.slot !== "ammo" && e.slot !== "gun" || e.slot === "gun" && !i.gunChosen) return;
		let t = gearRank(i, e.id), n, s = 0;
		for (let r of Og) {
			if (!Hg(r, e.id)) continue;
			let a = gearRank(i, r.a === e.id ? r.b : r.a);
			if (a) {
				if (!t) return "合成 · " + r.name;
				if (vu(t + a) !== vu(t + a - 1)) {
					n = r;
					s = vu(t + a);
					break;
				}
			}
		}
		return n ? n.name + " → " + s + " 阶" : undefined;
	}
	var yu = class {
		constructor() {
			this.active = [];
			this.index = 0;
			this.ready = 0;
		}
		refresh(e, t) {
			if (e.revision < 797) return;
			let n = this.active.length, s = this.active[this.index]?.recipe;
			this.active = FM(e);
			this.index = Math.max(0, this.active.findIndex((r) => r.recipe === s));
			t && this.active.length > n && (this.index = Math.max(0, this.active.findIndex((r) => Hg(r.recipe, t))), this.ready = Math.min(this.ready, e.elapsed + .22));
		}
		reset() {
			this.cast = undefined;
			this.index = 0;
			this.ready = 0;
		}
		strike(e, t, n) {
			if (!this.active.length || e.elapsed < this.ready || !e.live) return;
			let s = this.active[this.index], { recipe: r, tier: a, rank: o } = s;
			this.index = (this.index + 1) % this.active.length;
			this.ready = e.elapsed + Math.max(.36, .9 - .068 * (this.active.length - 1) - .055 * (a - 1));
			let { x: c, y: l, d: h } = t, f = [], u = 2.65 + .52 * a;
			this.cast = {
				at: e.elapsed,
				x: c,
				y: l,
				d: h,
				r: u,
				combo: s,
				lines: f
			};
			let d = n.damage * BM(o) * (r.bonus === "power" ? 1.8 : 1.18) * Math.sqrt(e.rounds), m = [], g = (_, S = 1) => {
				if (!e.live || _.hp <= 0 || _.kind === "block" || _.d <= 0 || m.includes(_)) return;
				m.push(_);
				let w = _.hp;
				e.hit(_, d * S, false);
				!(_.hp >= w) && (r.bonus === "slow" && (_.cold = Math.max(_.cold, 1.9 + a * .36)), r.bonus === "burn" && (_.burn = Math.max(_.burn, 2.2 + a * .55)), r.bonus === "break" && (_.brittle = e.elapsed + 1.2 + .35 * a));
			};
			g(t);
			let x = e.enemies.length + +!!e.boss, p = (_) => e.enemies[_] || e.boss, y = (_, S, w) => {
				let A = S * S, T;
				for (let M = 0; M < x; M++) {
					let k = p(M);
					if (!k || k.hp <= 0 || k.kind === "block" || k.d <= 0 || m.includes(k) || k === _) continue;
					let I = (_.x - k.x) ** 2 + (_.d - k.d) ** 2;
					I < A && (A = I, T = k);
				}
				return T && (f.push({
					x: _.x,
					y: _.y,
					d: _.d,
					tx: T.x,
					ty: T.y,
					td: T.d
				}), g(T, w)), T;
			};
			if (r.shape === "fork" || r.shape === "relay") {
				let _ = t;
				for (let S = 0; S < a + 2; S++) {
					let w = y(_, 5.2 + a * .86, 1 - .08 * S);
					if (!w) break;
					r.shape === "relay" ? _ = w : r.bonus === "arc" && y(w, 3.6, .55);
				}
				return;
			}
			if (r.shape === "ring") {
				for (let _ = 0; _ < x; _++) {
					let S = p(_);
					S && S !== t && (S.x - c) ** 2 + (S.d - h) ** 2 <= (u + S.r) ** 2 && g(S);
				}
				return;
			}
			let v = (_, S, w) => {
				let A = Math.sin(_), T = Math.cos(_), M = T < 0 ? Math.min(S, Math.max(0, (h - .6) / -T)) : Math.min(S, (e.fireLine + 5 - h) / Math.max(.001, T));
				if (M <= 0) return;
				let k = c + M * A, I = h + M * T;
				f.push({
					x: c,
					y: l,
					d: h,
					tx: k,
					ty: l,
					td: I
				});
				let B = t, D = 0;
				for (let L = 0; L < x; L++) {
					let F = p(L);
					if (!F || F === t || F.hp <= 0 || F.kind === "block" || m.includes(F)) continue;
					let q = F.x - c, U = F.d - h, J = q * A + U * T;
					J < 0 || J > M + F.r || Math.abs(q * T - U * A) > w + F.r || (g(F), J > D && (B = F, D = J));
				}
				r.bonus === "arc" && e.live && y(B, 4.6, .64);
			}, b = Math.atan2(n.vx, n.vd);
			if (r.shape === "rail" && v(b, 12 + 4 * a, .38 + .18 * a), r.shape === "cross") for (let _ of [-1, 1]) v(b + _ * .48, 9 + 1.8 * a, .36);
			if (r.shape === "star") for (let _ = 0; _ < 4; _++) v(Math.PI * _ / 2, 4.4 + 1.1 * a, .42);
			if (r.shape === "fan") for (let _ = -a - 1; _ <= a + 1; _++) v(b + .78 * _ / (a + 1), 6.4 + a, .22);
		}
	};
	var UM = {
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
	function slotGroup(i) {
		return "field" in i ? UM[i.field] : i.slot === "ammo" ? "gun" : i.slot === "suit" ? "mech" : i.slot;
	}
	function pickModule(i, e, t) {
		let n = (a) => a[Math.floor(t() * a.length)], s = (a) => {
			let o = i.load[a], c = a === "gun" ? i.revision >= 796 ? [o, ...i.modules.map((h) => h.id)] : [o] : i.lineup(a), l = slotCatalog[a].filter((h) => !c.includes(h.id) && (h.id !== "sapper" || i.load.side));
			return c.length && (!l.length || t() < .36) ? moduleById[n(c)] : n(l);
		}, r = (a) => n(a.filter((o) => !("field" in o) || o.field === "men" || (o.field === "reach" ? i.engagement < bossCountCap(i) : i[o.field] < statCapFor(i, o.field))));
		return e === "troop" ? i.soldiers ? r([
			makeEffect("men", "+", 4),
			makeEffect("men", i.soldiers < 14 ? "×" : "+", i.soldiers < 14 ? 2 : 6),
			makeEffect("squadPower", "+", 35),
			makeEffect("squadRounds", "+", 1),
			makeEffect("squadRank", "+", 1),
			s("troop")
		]) : makeEffect("men", "+", 3 + Math.floor(t() * 3)) : e === "life" ? i.hp < i.maxHP * .8 && t() < .51 ? makeEffect("hp", "+", Math.min(i.maxHP - i.hp, 34)) : makeEffect("maxHP", "+", Math.max(4, Math.round(n([
			18,
			22,
			26
		]) / (1 + Math.max(0, i.maxHP - 450) / 750)))) : e === "gun" && i.engagement < bossCountCap(i) && t() < .062 ? makeEffect("reach", "+", 3) : e === "gun" ? r([
			makeEffect("rounds", "+", 1),
			makeEffect("force", "+", 25),
			...i.rules === 790 ? [] : [makeEffect("force", "+", 30)],
			makeEffect("rate", "+", 22),
			makeEffect("reach", "+", 3),
			makeEffect("effect", "+", 1),
			s("gun"),
			s("ammo")
		]) : e === "mech" ? i.load.suit ? r([
			makeEffect("shell", "+", 1),
			makeEffect("armor", "+", 2),
			s("suit")
		]) : s("suit") : e === "pet" ? i.load.pet && t() < .5 ? makeEffect("companion", "+", 1) : s("pet") : e === "side" ? i.load.side && t() < .5 ? makeEffect("mount", "+", 1) : s("side") : makeEffect("supply", "+", 1);
	}
	function Vg(i) {
		let e = i.passed, t = seededRng(i.seed ^ Math.imul(i.round, 62071) ^ Math.imul(e + 1, 37561)), n = i.marks, s = i.trail;
		if (i.round === 1 && e === 0) return [makeEffect("men", "+", 3), makeEffect("rounds", "+", 1)];
		if (i.round === 1 && e === 1) return [makeEffect("rate", "+", 22), i.soldiers ? makeEffect("men", "×", 2) : makeEffect("maxHP", "+", 24)];
		if (i.round === 1 && e === 2) return [makeEffect("maxHP", "+", 22), i.soldiers ? makeEffect("squadPower", "+", 40) : makeEffect("force", "+", 30)];
		if (i.round === 1 && e === 3) return [slotCatalog.gun[1 + Math.floor(t() * 4)], i.soldiers ? makeEffect("squadRounds", "+", 1) : makeEffect("reach", "+", 3)];
		if (i.round === 1) {
			let u = i.soldiers > 0, d = i.rounds < statCapFor(i, "rounds") ? makeEffect("rounds", "+", 1) : makeEffect("force", "+", 24), m = i.rate < statCapFor(i, "rate") ? makeEffect("rate", "+", 18) : makeEffect("force", "+", 20), g = u ? makeEffect("squadPower", "+", 30) : makeEffect("men", "+", 4), p = [
				[u ? makeEffect("men", "÷", 2) : i.rounds === 2 ? makeEffect("rounds", "÷", 2) : makeEffect("force", "−", 24), makeEffect("maxHP", "+", 22)],
				[g, m],
				[d, makeEffect("men", "+", 5)],
				[makeEffect("armor", "+", 1), makeEffect("force", "+", 24)],
				[u && i.soldiers < 16 ? makeEffect("men", "×", 2) : g, makeEffect("reach", "+", 3)],
				[makeEffect("maxHP", "+", 20), m],
				[makeEffect("force", "−", 28), u ? makeEffect("squadRank", "+", 1) : makeEffect("armor", "+", 1)],
				[d, g],
				[makeEffect("men", "+", 6), makeEffect("force", "+", 26)],
				[makeEffect("armor", "+", 1), i.hp < i.maxHP ? makeEffect("hp", "+", 32) : makeEffect("maxHP", "+", 20)],
				[u ? makeEffect("squadRounds", "+", 1) : makeEffect("men", "+", 4), m],
				[makeEffect("force", "+", 30), makeEffect("maxHP", "+", 18)]
			][e - 4];
			if (p) {
				for (let y = 0; y < 2; y++) {
					let v = p[y];
					"field" in v && v.field === "armor" && i.armor >= statCaps.armor && (p[y] = makeEffect("rate", "+", 20));
				}
				return t() < .5 ? p : [p[1], p[0]];
			}
		}
		if (i.round === 2 && e < 3) {
			let u = [
				[i.load.pet ? makeEffect("companion", "+", 1) : moduleById.wolf, i.load.side ? makeEffect("mount", "+", 1) : moduleById.orbit],
				[i.load.suit ? makeEffect("shell", "+", 1) : moduleById.plate, makeEffect("supply", "+", 1)],
				[moduleById.fire, moduleById.ice]
			], d = Fp(n);
			d && e < 2 && !u[e].some((x) => slotGroup(x) === d) && (u[e][1] = pickModule(i, d, t));
			let [m, g] = u[e];
			return t() < .5 ? [m, g] : [g, m];
		}
		if (i.round === 5) {
			let u = i.assaultLine || i.lastPick || U0(i.marks), d = buildSlots.filter((p) => p !== u), m = d[Math.floor(t() * d.length)], g = pickModule(i, u, t), x = pickModule(i, m, t);
			return t() < .5 ? [g, x] : [x, g];
		}
		let r = i.mastery, a = i.round >= 3 && r?.rank[r.main] && t() < .22 ? r.main : i.round >= 3 && i.lastPick && t() < .23 ? i.lastPick : Co(t, n, s, []), o = pickModule(i, a, t), c = [a], l = i.hp < i.maxHP * .38 && a !== "life" && t() < .43 ? "life" : r?.sub && a !== r.sub && t() < .27 ? r.sub : Co(t, n, s, c, t() < .47), h = pickModule(i, l, t);
		e % 6 === 4 && (o = i.soldiers >= 3 ? makeEffect("men", "÷", 2) : i.rounds > 1 && i.rounds <= 3 ? makeEffect("rounds", "÷", 2) : makeEffect("force", "−", 32), slotGroup(o) === slotGroup(h) && (h = pickModule(i, Co(t, n, s, [slotGroup(o)]), t)));
		let f = Fp(n);
		return f && slotGroup(o) !== f && slotGroup(h) !== f && (h = pickModule(i, f, t)), !i.gunChosen && !n.troop && ("slot" in o && o.slot === "gun" && slotGroup(h) === "troop" && (h = makeEffect("maxHP", "+", 20)), "slot" in h && h.slot === "gun" && slotGroup(o) === "troop" && (o = makeEffect("maxHP", "+", 20))), "field" in o && "field" in h && o.field === h.field && !isPenaltyEffect(o) && (h = makeEffect("maxHP", "+", 20)), t() < .5 ? [o, h] : [h, o];
	}
	function U0(i) {
		let e = "gun";
		for (let t of buildSlots) i[t] > i[e] && (e = t);
		return e;
	}
	var wu = typeof document < "u", Mu = wu ? JSON.parse(/*{{CANVAS_STRING:quick}}*/ "") : {}, Gg = false;
	function Wg(i) {
		if (!Mu[i] && !Gg && wu && document.readyState !== "loading") {
			let e = document.getElementById("sprites");
			e && (function(){try{Object.assign(Mu, /*{{CANVAS_DATA:sprites}}*/ {})}catch(_){} Gg = true})();
		}
		return Mu[i];
	}
	var Su = {}, N0 = new Set();
	wu && document.addEventListener("DOMContentLoaded", () => {
		for (let i of N0) {
			let e = Wg(i);
			e && (Su[i].src = e, window.__erQueryAll("[data-lazy=\"" + i + "\"]").forEach((t) => {
				t.src = e;
				t.removeAttribute("data-lazy");
			}));
		}
		N0.clear();
	}, { once: true });
	var qg = new Proxy(Su, { get(i, e) {
		if (i[e] || !wu) return i[e];
		let t = new Image();
		return  Wg(e) ? t.src = Mu[e] : N0.add(e), i[e] = t;
	} });
	var pk = new Intl.NumberFormat("en-US");
	var Xg = "\"Microsoft YaHei\",\"PingFang SC\",\"Noto Sans SC\",system-ui,sans-serif", NM = "BarlowHUD,\"Arial Black\",Impact,sans-serif";
	function jg(i, e) {
		if (i.round < 3 || isPenaltyEffect(e)) return 0;
		let t = slotGroup(e);
		return i.mastery.main === t && i.mastery.rank[t] ? 2 : i.mastery.sub === t ? 1 : 0;
	}
	function roundRectPath(i, e, t, n, s, r) {
		i.beginPath();
		i.moveTo(e + r, t);
		i.lineTo(e + n - r, t);
		i.lineTo(e + n, t + r);
		i.lineTo(e + n, t + s - r);
		i.lineTo(e + n - r, t + s);
		i.lineTo(e + r, t + s);
		i.lineTo(e, t + s - r);
		i.lineTo(e, t + r);
		i.closePath();
	}
	function Yg(i, e) {
		return "field" in e && e.field === "men" && (e.op === "+" && i + e.n > statCaps.men || e.op === "×" && i * e.n > statCaps.men);
	}
	function Kg(i, e, t, n, s, r, a, o, c, l = false, h = "", f = 0, u) {
		let d = isPenaltyEffect(e), m = "slot" in e, g = d ? "#ff3d20" : m ? ca(e) : e.field === "hp" || e.field === "maxHP" ? "#8bff86" : t ? "#18fb95" : "#36eaff", x = d ? "#780e17" : m ? "#091628" : t ? "#06483e" : "#073761", p = d ? "#e43922" : m ? "#203550" : t ? "#068574" : "#1974ac", y = r && a ? "#fff394" : g;
		i.save();
		i.canvas.width !== 768 && i.scale(i.canvas.width / 768, i.canvas.height / 416);
		i.clearRect(0, 0, 768, 416);
		i.lineJoin = "round";
		i.lineCap = "round";
		let v = i.createLinearGradient(0, 22, 0, 415);
		v.addColorStop(0, p + "fc");
		v.addColorStop(.62, x + "fa");
		v.addColorStop(1, x + "ed");
		roundRectPath(i, 8, 12, 752, 394, 44);
		i.fillStyle = v;
		i.fill();
		i.lineWidth = 16;
		i.strokeStyle = "#052046cb";
		i.stroke();
		i.lineWidth = 9;
		i.strokeStyle = y;
		i.stroke();
		i.save();
		window.__erClip(i);
		i.fillStyle = "#ffffff18";
		i.beginPath();
		i.moveTo(0, 0);
		i.lineTo(740, 0);
		i.lineTo(480, 100);
		i.lineTo(40, 285);
		i.lineTo(0, 245);
		i.fill();
		i.fillStyle = "#ffffff10";
		for (let A = 0; A < 416; A += 12) i.fillRect(0, A, 768, 2);
		let b = i.createLinearGradient(50, 22, 667, 384);
		b.addColorStop(0, y + "75");
		b.addColorStop(.205, "#fff1");
		b.addColorStop(.3, "#fff0");
		b.addColorStop(1, "#fff0");
		i.fillStyle = b;
		i.fillRect(0, 0, 768, 416);
		for (let A = 0; A < 2; A++) {
			i.save();
			A && (i.translate(768, 0), i.scale(-1, 1));
			i.fillStyle = "#071d38";
			i.fill(new Path2D("M0 0H303L261 42H66L39 74V286L68 313V416H0Z"));
			i.fillStyle = y;
			i.fill(new Path2D("M67 26H269L262 36H73L32 74V157L17 173V78Z"));
			for (let T = 0; T < 4; T++) i.fillRect(86 + T * 24, 11, 13, 10);
			m || (i.fillStyle = "#fff3", i.fill(new Path2D("M92 199L139 232 92 265 92 244 110 232 92 220Z")), i.fillStyle = y + "b5", i.fill(new Path2D("M64 210L94 232 64 254Z")));
			i.restore();
		}
		if (n > 0 && !s && (i.fillStyle = "#672021", i.fillRect(64, 354, 640, 29), i.fillStyle = "#fff68b", i.fillRect(65, 354, 637 * n, 29)), i.restore(), d && n > .035) {
			i.save();
			i.lineWidth = 4;
			i.strokeStyle = "#fff7d1bb";
			i.shadowColor = "#ffdf5a";
			i.shadowBlur = i.canvas.width < 768 ? 0 : 8;
			let A = [
				"M128 252L114 205 145 161 141 105 181 43",
				"M120 179L81 141 78 78",
				"M632 84L646 162 617 185 655 238 615 271",
				"M642 210L689 193 740 217",
				"M588 386L620 331 615 268",
				"M33 270L128 252 198 302"
			];
			for (let T = 0; T < Math.ceil(n * 6); T++) i.stroke(new Path2D(A[T]));
			i.restore();
		}
		i.strokeStyle = r && a ? "#fff" : "#ffffff91";
		i.lineWidth = 4;
		roundRectPath(i, 23, 22, 722, 370, 39);
		i.stroke();
		for (let A of [45, 723]) i.fillStyle = "#fff", i.fillRect(A - 9, 64, 16, 45), i.fillRect(A - 9, 318, 16, 34), i.fillStyle = y, i.fillRect(A - 5, 144, 10, 147);
		let _ = m ? 412 : 336;
		i.fillStyle = "#071832f5";
		roundRectPath(i, 384 - _ * .5, 13, _, 83, 17);
		i.fill();
		i.strokeStyle = y;
		i.lineWidth = 4;
		i.stroke();
		i.textAlign = "center";
		i.textBaseline = "middle";
		function S(A, T, M, k = false, I = "#fff", B = true) {
			A = translate(A);
			i.font = "1000 " + M + "px " + (k ? NM : Xg);
			let D = T === 56 ? _ - 23 : 622;
			i.lineWidth = B ? 13 : 6;
			i.strokeStyle = m ? "#07172c" : "#052444ae";
			i.strokeText(A, 384, T + 4, D);
			k && (i.fillStyle = "#c9e7ff", i.fillText(A, 384, T + 4, D));
			i.fillStyle = I;
			i.fillText(A, 384, T, D);
			k || (i.lineWidth = B ? 4 : 1.6, i.strokeStyle = I, i.strokeText(A, 384, T, D));
		}
		let w = m && u ? gearRank(u, e.id) : 0;
		if (S(m && w ? h + " " + w + "→" + (w + 1) : m ? h ? e.slot === "gun" ? h + " · 主枪 +1" : Sf[e.slot] + " · " + h : Sf[e.slot] : bo[e.field], 56, !m && bo[e.field].length > 3 ? 49 : 55, false, c ? "#ffe165" : g, false), f) {
			i.save();
			i.translate(55, 27);
			i.fillStyle = "#071932";
			roundRectPath(i, -7, -5, 118, 83, 16);
			i.fill();
			for (let A = 0; A < f; A++) i.fillStyle = f === 2 ? "#ffda52" : "#70eeff", i.fill(new Path2D("M9 8H34L58 36 34 64H9L32 36Z")), i.translate(36, 0);
			i.restore();
		}
		if (m) {
			let A = qg[e.id];
			A?.width ? (i.save(), i.shadowColor = "#071322c8", i.shadowBlur = i.canvas.width < 768 ? 0 : 10, i.shadowOffsetY = 12, i.fillStyle = g + "26", roundRectPath(i, 62, 101, 222, 186, 29), i.fill(), i.drawImage(A, 45, 94, 245, 188), i.restore(), i.font = "1000 " + (e.name.length > 4 ? 80 : 93) + "px " + Xg, i.strokeStyle = "#061833", i.lineWidth = 14, i.strokeText(translate(e.name), 503, 197, 406), i.fillStyle = "white", i.fillText(translate(e.name), 503, 193, 406), i.strokeStyle = "#fff", i.lineWidth = 3, i.strokeText(translate(e.name), 503, 193, 406)) : S(e.name, 205, 106);
			i.fillStyle = "#041224ce";
			roundRectPath(i, 69, 284, 630, 91, 22);
			i.fill();
			let T = h === "融合" || h === "增幅" ? "追加" + Tf[e.id] : e.slot === "gun" && o && h !== "定型" ? "同款强化 +1" : h === "强化" ? {
				ammo: "弹效升一级",
				troop: "军团增伤 +5 人",
				pet: "全部伙伴增伤",
				suit: "机甲增伤并补盾",
				side: "副武器全体增伤"
			}[e.slot] : e.note, M = u && u.revision >= 796 && w ? zg(u, e, w) : T, k = u && _u(u, e) || (M.length > 12 ? M.split(" · ")[0] : M);
			S(k, 330, k.length > 8 ? 53 : 61, false, g, false);
			i.fillStyle = tagInfo[e.tag][1];
			i.fillRect(287, 384, 194, 6);
		} else {
			let A = ha(e), T = d ? "对准射击可逆转" : l ? "满编后继续晋阶" : s ? "逆转成功" : c ? "附加充能 +12" : "";
			if (S(A, T ? 204 : 229, A.length < 4 ? 196 : 153, true, "#fff"), !T) {
				i.fillStyle = "#03172780";
				roundRectPath(i, 258, 346, 252, 29, 13);
				i.fill();
				for (let k = 0; k < 8; k++) i.fillStyle = k === 3 || k === 4 ? "#fff" : y + "df", i.fillRect(277 + 27 * k, 353, 20, 15);
			}
			T && S(T, d ? 322 : 342, d ? 44 : 46, false, "#fff89a", false);
		}
		i.restore();
	}
	var zM = () => {
		let i = new W();
		return i.box([
			0,
			.151,
			0
		], [
			.311,
			.315,
			.764
		], se, .076).box([
			0,
			.381,
			0
		], [
			.255,
			.32,
			.498
		], Oe, .062).box([
			0,
			.735,
			0
		], [
			.16,
			.559,
			.296
		], ee, .073).box([
			0,
			.586,
			.21
		], [
			.265,
			.083,
			.15
		], 7010047, .079, [
			0,
			0,
			0
		], 2.57).box([
			0,
			.978,
			0
		], [
			.191,
			.124,
			.333
		], 9894143, .13, [
			0,
			0,
			0
		], 1.8), i.done();
	}, Tu = class {
		constructor(e, t = false) {
			this.compact = t;
			this.root = new Bn();
			this.cards = [];
			e.add(this.root);
			let n = zM(), s = Nn();
			for (let r of [
				-6.23,
				0,
				6.23
			]) {
				let a = new Mt(n, s);
				a.position.x = r;
				a.castShadow = true;
				this.root.add(a);
			}
			for (let r = 0; r < 2; r++) {
				let a = t && devicePixelRatio < 1.75, o = makeCanvas(a ? 480 : t ? 672 : 768, a ? 260 : t ? 364 : 416, () => {}, true);
				o.anisotropy = t ? 1 : 2;
				t && (o.generateMipmaps = false, o.minFilter = qi);
				o.wrapS = o.wrapT = fs;
				let c = new Mt(new Ct(6.07, 3.273), new zt({
					map: o,
					transparent: true,
					depthWrite: false,
					side: Bi,
					toneMapped: false,
					fog: false
				}));
				c.material.forceSinglePass = true;
				mg(c.material);
				c.position.x = r ? 3.119 : -3.119;
				c.renderOrder = 400;
				let l = new Mt(new Ct(6.045, 1.814), new zt({
					color: 2140927,
					transparent: true,
					opacity: .32,
					depthWrite: false,
					blending: Ai
				}));
				l.rotation.x = -Math.PI * .5;
				l.position.set(c.position.x, .026, .62);
				let h = new Mt(new gn(6.074, .084, .098), new zt({
					color: 2285055,
					toneMapped: false
				}));
				h.position.set(c.position.x, .085, .048);
				this.root.add(l, h, c);
				this.cards.push({
					mesh: c,
					ctx: o.image.getContext("2d"),
					last: "",
					base: l,
					beam: h
				});
			}
		}
		invalidate() {
			for (let e of this.cards) e.last = "";
		}
		draw(e, t, n) {
			let s = e.gate;
			if (this.root.visible = !!s, !s) return;
			let r = n ? 11.04 : s.d;
			this.root.position.z = -r;
			let a = !n && r < 10, o = clamp((.9 - innerWidth / innerHeight) * 2, 0, 1);
			for (let c = 0; c < 2; c++) {
				let { mesh: l, ctx: h, base: f, beam: u } = this.cards[c], d = c ? s.right : s.left, m = this.compact ? 10 : 20, g = Math.floor(s.power[c] * m), x = !n && (e.x < 0 ? 0 : 1) === c, p = "slot" in d && e.load[d.slot] === d.id, y = "slot" in d ? e.action(d) : "", v = Yg(e.soldiers, d), b = jg(e, d), _ = [
					currentLang,
					b,
					s.time,
					ha(d),
					"slot" in d ? d.id : d.field,
					g,
					x && a,
					p,
					s.broken[c],
					v,
					s.amber,
					y
				].join(".");
				_ !== this.cards[c].last && (Kg(h, d, !!c, g / m, s.broken[c], x, a, p, s.amber, v, y, b, e), l.material.map.needsUpdate = true, this.cards[c].last = _);
				let S = isPenaltyEffect(d) ? "#ff3a25" : "slot" in d ? ca(d) : c ? "#24ff9c" : "#23ddff";
				f.material.color.set(S);
				u.material.color.set(x && a ? "#fff569" : S);
				f.material.opacity = x ? .49 : .24;
				f.scale.y = x ? 1.18 : .73;
				l.material.depthTest = r < 5.2;
				l.material.opacity = clamp(r / 2.63, .08, 1) * (a && !x ? .83 : 1) * (e.warning && r > 9 ? .83 : 1);
				l.rotation.x = -Math.min(.73, t * .93 + .066);
				let w = n ? 1 : 1 - clamp((e.t - s.time + 3.35) / .288, 0, 1), A = 1 + o * clamp((r - 1.8) * .023, 0, .52) * (n ? .56 : 1);
				l.scale.x = A;
				l.position.x = (c ? 3.119 : -3.119) * A;
				let T = (1 + (n ? .023 : o * .136)) * A * (1 - .96 * w * w * +!n);
				l.scale.y = T;
				l.position.y = 1.716 * T * Math.cos(l.rotation.x) + .038;
				l.position.z = 1.71 * T * Math.sin(l.rotation.x);
				!n && r < 5.2 && (l.position.y += 1.12 * (1 - r / 5.2));
			}
		}
	};
	var OM = `
 attribute vec4 head;
 attribute vec4 tail;
 attribute vec4 pigment;
 attribute vec3 pointDye;
 varying vec2 q;
 varying vec4 tint;
 varying vec3 tipDye;
 varying vec2 current;
 void main(){
  vec4 a=modelViewMatrix*vec4(head.xyz,1.);
  vec4 b=modelViewMatrix*vec4(tail.xyz,1.);
  vec2 tangent=a.xy*(-b.z)-b.xy*(-a.z);
  float len=max(.023,length(tangent));
  tangent/=len;
  float u=position.x+.5;
  // A pulsed round has zero coverage beyond abs(q.y)=.71. Tighten the
  // geometry and its UV interval together, retaining the exact contour.
  float band=tail.w >= 1. ? .72 : 1.;
  vec4 p=mix(b,a,u);
  p.xy+=tangent*((u-.5)*head.w*(tail.w>=8.?(mod(floor(tail.w),2.)>.5?.16:1.3):tail.w>=7.?.23:3.15));
  p.xy+=vec2(-tangent.y,tangent.x)*position.y*head.w*(5.6*band);
  if(tail.w>=24.){ band=1.;p.xy=a.xy+position.xy*(2.*head.w); }
  gl_Position=projectionMatrix*p;
  q=vec2(u,position.y*(2.*band));
  tint=pigment;tipDye=pointDye;
  current=vec2(tail.w,-p.z);
 }`, HM = `
 varying vec2 q;
 varying vec4 tint;
 varying vec3 tipDye;
 varying vec2 current;
 void main(){
  float y=abs(q.y);
  vec3 shell=mix(tint.rgb,tipDye,smoothstep(.68,.92,q.x)*.56);
  if(current.x>=24.){
   // Puncture flash on the near face of the target. One small screen
   // facing plane carries a split rim, flying facets and the white flash.
   float family=floor(current.x)-24.;
   float life=fract(current.x);
   vec2 p=vec2(2.*q.x-1.,q.y);
   vec2 a=abs(p);
   float r=length(p);
   float u=1.-life;
   float spokes=min(a.x*1.35,a.y);
   float slash=abs(a.x-a.y);
   float spire=1.-smoothstep(.024,.088,spokes+.126*r);
   float arc=abs(r-(.21+.58*(1.-u*u)));
   float rim=1.-smoothstep(.024,.095,arc);
   float chips=1.-smoothstep(.018,.086,slash+.066*r);
   float centre=1.-smoothstep(.015,.61*u+.023,r);
   float glow=1.-smoothstep(.018,.95,r);
   if(family<.5){
     rim*=.43;
     spire=max(spire,1.-smoothstep(.078,.19,a.x*.22+a.y*1.65));
   }else if(family<1.5){
     float lobe=max(a.y,.8*a.x+.53*a.y);
     rim=(1.-smoothstep(.018,.094,abs(lobe-(.2+.44*(1.-u*u)))))*.81;
     chips*=.26;centre=max(centre,.67*(1.-smoothstep(.0,.45,r)));
   }else if(family<2.5){
     chips=max(chips,1.-smoothstep(.027,.098,abs(a.x*.57-a.y)+.055*r));
     rim*=.32;
   }else if(family<3.5){
     float branch=abs(fract(3.2*p.x+.12)-.5)*.34;
     spire=max(spire,1.-smoothstep(.009,.06,abs(a.y-branch)));
     rim*=.42;
   }else{
     spire*=.47;rim*=.53;
   }
   float rays=max(spire,chips*.86);
   float bloom=max(centre,rays);
   float amp=(.24*glow*glow+1.13*bloom+.66*rim)*(1.-smoothstep(.64,1.,r));
   gl_FragColor=vec4(mix(tint.rgb,tipDye,clamp(bloom*1.29,0.,1.)),min(1.,amp)*tint.a*u);
  }else if(current.x>=8.){
   // In-flight ammunition. Geometry, the moving emissive tip and its outer
   // falloff share one quad. Continuous streams use world depth for phase.
   float shape=floor((current.x-8.)*.5);
   float continuous=mod(floor(current.x),2.);
   float u=q.x;
   float v=q.y;
   float lane=fract(current.x);
   float z=current.y;
   float bead=1.-smoothstep(.036,.221,abs(fract(z*.166-lane)-.46));
   float along=mix(u,.34+.59*bead,continuous);
   float fade=mix(smoothstep(.0,.32,u)*(1.-smoothstep(.88,1.,u)),1.,continuous);
   float body=.057+.077*along;
   float coreY=y,trim=0.,fringe=0.,halo=.54;
   if(shape<.5){
     // Hot jacket with swept shoulders, white centre, brass seams.
     float ridges=max(0.,1.-abs(along-.785)*6.);
     body+=.070*ridges+.047*bead*continuous;
     trim=.74*ridges*(1.-smoothstep(.012,.052,abs(y-.23*ridges)));
   }else if(shape<1.5){
     // A scalloped propellant tail pinching down at its cool end.
     float churn=abs(fract(z*.8-lane)*2.-1.);
     body=along*(.183+.065*churn)+.011;
     coreY=abs(v+.071*(1.-along)*(.5-churn));
     halo=.66;
     fringe=.48*along*(1.-smoothstep(.02,.09,abs(y-body*1.31)));
   }else if(shape<2.5){
     // Two facets of a long ice crystal, with two shearing side fins.
     float facet=max(0.,1.-abs(along-.695)*2.84);
     body=.038+.091*along;
     float edge=.055+.27*facet;
     trim=(1.-smoothstep(.015,.068,abs(y-edge)))*facet;
     fringe=(1.-smoothstep(0.,.18,y))*.38;
     if(v>0.)fringe+=.48*facet*(1.-smoothstep(.12,.33,y));
   }else if(shape<3.5){
     // Asymmetric angular discharge and a fainter split leader.
     float tick=floor(lane*13.);
     float a=abs(fract(.478*z+.213*tick)-.5);
     float b=abs(fract(1.033*z-.103*tick)-.5);
     float arc=(a-.25)*.674+(b-.25)*.48;
     float wave=mix(smoothstep(0.,.18,u)*(1.-smoothstep(.74,1.,u)),1.,continuous);
     coreY=abs(v-arc*wave);
     body=.078+.037*bead;
     trim=(1.-smoothstep(.009,.061,abs(v-.61*arc-.185)))*wave*smoothstep(.23,.47,a);
     fringe=.60*(1.-smoothstep(.013,.082,y));
     halo=.68;
   }else if(shape<4.5){
     // Paired exhaust from a split warhead. Keep the middle open.
     float wing=.187+.043*(1.-along);
     coreY=abs(y-wing);
     body=.022+.096*along;
     trim=(1.-smoothstep(.045,.14,y))*smoothstep(.69,.97,along);
     halo=.58;
   }else{
     // Rail sabots leave a straight centre line and two discontinuous rails.
     body=.09+.041*along;
     trim=(1.-smoothstep(.009,.054,abs(y-.215-.05*bead)))*(.27+.73*bead);
   }
   float hot=1.-smoothstep(body*.34,body,coreY);
   float edge=1.-smoothstep(body*.89,body+.11,coreY);
   float aura=1.-smoothstep(.0,halo,y);
   float light=max(hot,max(trim,fringe*.6));
   vec3 tintEdge=mix(tint.rgb*.69,tint.rgb,edge);
   vec3 c=mix(tintEdge,tipDye,min(1.,light*(.77+.23*along)+trim*.28));
   float amp=min(1.,aura*aura*.48+edge*.57+hot*.73+trim*.96+fringe*.84);
   amp*=1.-continuous*.18*(1.-bead);
   c=mix(c,tipDye,.74*continuous*bead*edge);
   gl_FragColor=vec4(c,amp*tint.a*fade);
  }else if(current.x>=6.){
   // A dark-edged core, coloured halo and a travelling hot spot are a
   // single draw per trail. Joined tracks must not fade at every seam.
   float u=q.x;
   float linked=step(7.,current.x);
   float rush=fract(current.x);
   float point=1.-smoothstep(.012,.25,abs(fract(.141*current.y-rush)-.55));
   float width=.74+.16*point;
   float hot=1.-smoothstep(.025,.155,y/width);
   float aura=1.-smoothstep(.015,.70,y);
   float fade=mix(smoothstep(.0,.46,u)*(1.-smoothstep(.86,1.,u)),1.,linked);
   vec3 color=mix(tint.rgb,tipDye,hot*(.82+.18*point));
   gl_FragColor=vec4(color,clamp(.58*aura*aura+.73*hot+.16*aura*point,0.,1.)*tint.a*fade);
  }else if(current.x>=1.){
   // The pulse moves down the road independently of the volley interval.
   // A single quad carries the continuous filament, casing and hot tip.
   float u=q.x;
   float phase=abs(fract(.128*current.y-fract(current.x))-.5);
   float pulse=1.-smoothstep(.01,.185,phase);
   float tip=1.-smoothstep(.02,.19,abs(u-.83));
   float shape=floor(current.x);
   float radius=.18+.15*u+.06*pulse+.17*tip;
   if(shape==2.)radius=.32+.19*tip;
   if(shape==3.)radius=.14+.37*tip;
   if(shape==4.)radius=.13+.46*smoothstep(.25,.76,u);
   if(shape==5.)radius=.22+.20*abs(2.*u-1.)+.16*tip;
   float strand=1.-smoothstep(.015,.122+.06*pulse,y);
   float body=1.-smoothstep(.06,.51,y/radius);
   float veil=1.-smoothstep(.1,1.,y/radius);
   float fade=smoothstep(.0,.31,u)*(1.-smoothstep(.84,1.,u));
   float flare=max(0.,1.-abs(u-.84)*12.-y*1.46);
   // Twin rails, a diamond cap, a heavy shell and a split missile wake
   // occupy one ribbon each. There is no coloured layer per coating.
   if(shape==2.)body=max(body,.77*(1.-smoothstep(.025,.072,abs(y-.24))));
   if(shape==3.)body=max(body,tip*(1.-smoothstep(.025,.085,abs(y-.28*tip))));
   if(shape==4.)body*=.64+.36*tip;
   if(shape==5.)strand*=smoothstep(.02,.58,u);
   float shine=.22+.22*pulse+.42*tip;
   vec3 dye=mix(shell,vec3(.99,1.,1.),strand*shine+flare*.42);
   float alpha=clamp(veil*veil*.21+body*.49+strand*(.36+.22*pulse)+flare*.84,0.,1.);
   gl_FragColor=vec4(dye,alpha*fade*tint.a);
  }else{
  float d=length(vec2((q.x-.849)*2.48,q.y));
  float sharp=1.-smoothstep(.064,.251,y/(.34+.66*q.x));
  float lead=1.-smoothstep(.00,.186,d);
  float tail=smoothstep(.03,.66,q.x)*(1.-smoothstep(.81,.9999,q.x));
  float edge=1.-smoothstep(.18,.8,y);
  float glow=clamp(1.-d,0.,1.);
  vec3 col=mix(shell,vec3(1.,.996,.941),clamp(sharp*.91*tail+.86*lead,0.,1.));
  float alpha=clamp(edge*edge*tail*.77+sharp*tail+lead+glow*glow*.9,0.,1.);
  gl_FragColor=vec4(col,alpha*tint.a);
  }
 }`, VM = `
 attribute vec4 head;
 attribute vec4 tail;
 attribute vec4 pigment;
 attribute vec3 pointDye;
 varying vec2 q,current;
 varying vec4 tint,coat;
 varying vec3 tipDye;
 varying vec4 gun;
 void main(){
  vec4 a=modelViewMatrix*vec4(head.xyz,1.);
  vec4 b=modelViewMatrix*vec4(tail.xyz,1.);
  vec2 axis=a.xy*(-b.z)-b.xy*(-a.z);
  axis*=inversesqrt(max(.00001,dot(axis,axis)));
  float mode=floor((tail.w-8.)*.5);
  coat=mod(floor(mode/vec4(1.,2.,4.,8.)),2.);
  gun=mod(floor(mode/vec4(16.,32.,64.,128.)),2.);
  float linked=mod(floor(tail.w),2.);
  float u=position.x+.5;
  vec4 pt=mix(b,a,u);
  pt.xy+=axis*((u-.5)*head.w*mix(1.02,.16,linked));
  pt.xy+=vec2(-axis.y,axis.x)*position.y*head.w*4.32;
  gl_Position=projectionMatrix*pt;
  q=vec2(u,position.y*2.);
  tint=pigment;tipDye=pointDye;
  current=vec2(tail.w,-pt.z);
 }`, GM = `
 varying vec2 q,current;
 varying vec4 tint,coat;
 varying vec3 tipDye;
 varying vec4 gun;
 float ridge(float dist,float size){return 1.-smoothstep(size*.23,size,abs(dist));}
 void main(){
  float u=q.x,y=q.y,a=abs(y);
  float phase=fract(current.x),d=current.y;
  float linked=mod(floor(current.x),2.);
  float heat=coat.x,ice=coat.y,arc=coat.z,fork=coat.w;
  float rail=gun.x,charge=gun.y,mount=gun.z,relay=gun.w;
  float surge=fract(d*.147-phase);
  float pulse=ridge(surge-.56,.203);
  float along=mix(u,.52+.4*pulse,linked);
  float envelope=mix(smoothstep(.0,.43,u)*(1.-smoothstep(.9,1.,u)),1.,linked);
  float taper=mix(.09+.91*u,1.,linked);
  float edge=mix(smoothstep(.04,.38,u)*(1.-smoothstep(.74,.99,u)),1.,linked);
  // Core ignites from the inside. Heat adds a taper, overload adds a
  // bright travelling collar. A phase liner keeps its straight spine.
  float point=max(0.,1.-abs(along-.73)*4.1);
  float r=.043+.048*along+.089*heat*taper+.022*rail+.026*charge*pulse;
  float burn=ridge(a,r);
  float mantle=ridge(a,r+.089);
  vec3 c=mix(tint.rgb*.69,tint.rgb,clamp(1.22*mantle,0.,1.));
  c=mix(c,vec3(1.,.985,.89),burn*(.83+.14*point));
  float alpha=.245*ridge(a,.71)+.67*mantle+.87*burn;
  float spine=.0,foil=.0,band=.0;
  // A pair of offset, faceted crystal fins straddle the molten centre.
  float cusp=max(0.,1.-abs(along-.64)*2.45);
  float vane=1.-smoothstep(.37,.97,along);
  float finWidth=(.103+.259*cusp+.193*vane)*(.8+.2*step(.0,y));
  if(ice>.5){
    float outer=1.-smoothstep(finWidth-.05,finWidth+.01,a);
    float inner=smoothstep(.14+.064*heat,.21+.1*heat,a);
    foil=outer*inner*(.46+.51*cusp);
    spine=max(spine,ridge(a-finWidth+.029,.058)*(.31+.67*cusp));
  }
  // Split rounds have two moving vanes. Their phase liner stays sharp
  // when the two surfaces intersect; the actual flight never changes.
  float twist=fract(d*.165-phase);
  float spin=4.*abs(twist-.5)-1.;
  spin=spin*(1.44-.44*abs(spin));
  if(fork+rail+mount>.5){
    float pitch=mix(.235+.092*rail,.15+.31*abs(spin),max(fork,mount));
    float pivot=mix(.082+.38*(1.-smoothstep(.1,.9,along)),pitch,linked);
    float separation=(.04+mix(pitch,pivot,fork*.64))*mix(.88+.12*point,1.,linked);
    float pin=ridge(a-separation,.036+.056*along);
    float pair=pin*(.62+.38*fork)*(.68+.32*sign(y)*spin)*edge;
    spine=max(spine,pair);
    foil=max(foil,ridge(a-separation,.16)*edge*.62);
    if(rail>.5)spine=max(spine,ridge(a-.251,.047)*(.34+.63*point));
  }
  // A jagged, independently moving filament straddles the carrier. It
  // remains a local surface effect, never a false hit on another target.
  if(arc>.5){
    float clock=floor(phase*9.)*.178;
    float jag=abs(fract(.65*d+clock)-.5)*.55-abs(fract(1.27*d-clock)-.5)*.45;
    float bolt=(.322*spin+jag)*(.63+.37*edge);
    float spark=ridge(y-bolt,.074)*(.78+.22*pulse);
    float forked=ridge(y+.31*spin+.36*jag,.053)*smoothstep(.04,.25,abs(jag));
    spine=max(spine,max(spark,forked)*edge);
    foil=max(foil,ridge(y-bolt,.28)*edge*.78);
  }
  if(charge+relay>.5){
    float station=mix(u-.66,surge-.5,linked);
    float halo=abs(station)*3.76+abs(a-.22)*1.31;
    band=ridge(halo-.19,.078)*(.69+.28*relay);
  }
  float wake=mix(1.,.62+.38*pulse,linked);
  foil*=wake;spine*=wake;
  float side=max(foil*.84,spine);
  vec3 fin=mix(tipDye,vec3(.93,1.,1.),min(1.,spine*spine));
  c=mix(c,fin,min(1.,side*1.34));
  c=mix(c,vec3(1.,.969,.75),band);
  alpha=max(alpha,foil*.78+spine*.9+band);
  float accent=smoothstep(.23,.48,a);
  alpha=min(1.,alpha)*envelope*(1.-smoothstep(.62,.945,a));
  alpha*=1.-.18*linked*(1.-pulse)*accent;
  gl_FragColor=vec4(c,alpha*tint.a);
 }`, Xo = class {
		constructor(e, t = false) {
			this.data = new Al(new Float32Array(800 * 15), 15);
			this.g = new ro();
			this.count = 0;
			this.previous = new Int16Array(60);
			this.data.setUsage(Dl);
			let n = new Ct(1, 1);
			this.g.setIndex(n.getIndex());
			this.g.setAttribute("position", n.getAttribute("position"));
			for (let [a, o] of [
				["head", 0],
				["tail", 4],
				["pigment", 8]
			]) this.g.setAttribute(a, new io(this.data, 4, o));
			this.g.setAttribute("pointDye", new io(this.data, 3, 12));
			let s = new wt({
				vertexShader: t ? VM : OM,
				fragmentShader: t ? GM : HM,
				side: Bi,
				depthWrite: false,
				transparent: true,
				forceSinglePass: true
			}), r = new Mt(this.g, du(s, true));
			r.frustumCulled = false;
			r.renderOrder = 2;
			e.add(r);
		}
		stroke(e, t, n, s, r, a, o, c, l, h, f, u) {
			let d = this.previous[e], m = this.data.array;
			if (d) {
				let g = (d - 1) * 15, x = -m[g + 2] - o, p = s - o;
				if (x < 6.9 && p > .036 && x > p && Math.abs(m[g + 6] + s) < .042 && Math.abs(m[g + 4] - t) < .027 && Math.abs(m[g + 5] - n) < .027 && (m[g + 7] | 0) === (f | 0) && Math.abs(m[g + 11] - h) < .065) {
					let y = p / x;
					if (Math.abs(r + (m[g] - r) * y - t) < .046 && Math.abs(a + (m[g + 1] - a) * y - n) < .036) {
						m[g + 4] = r;
						m[g + 5] = a;
						m[g + 6] = -o;
						return;
					}
				}
			}
			this.count >= 800 || (this.previous[e] = this.count + 1, this.push(t, n, -s, r, a, -o, c, l, h, f, u));
		}
		start() {
			this.count = 0;
			this.previous.fill(0);
		}
		push(e, t, n, s, r, a, o, c, l = 1, h = 0, f = c) {
			if (this.count >= 800) return;
			let u = this.count++ * 15, d = this.data.array;
			d[u] = e;
			d[u + 1] = t;
			d[u + 2] = n;
			d[u + 3] = o;
			d[u + 4] = s;
			d[u + 5] = r;
			d[u + 6] = a;
			d[u + 7] = h;
			d[u + 8] = (c >> 16 & 255) / 255;
			d[u + 9] = (c >> 8 & 255) / 255;
			d[u + 10] = (c & 255) / 255;
			d[u + 11] = l;
			d[u + 12] = (f >> 16 & 255) / 255;
			d[u + 13] = (f >> 8 & 255) / 255;
			d[u + 14] = (f & 255) / 255;
		}
		end() {
			this.g.instanceCount = this.count;
			this.count && (this.data.clearUpdateRanges(), this.data.addUpdateRange(0, this.count * 15), this.data.needsUpdate = true);
		}
	}, WM = `
varying vec2 v;
varying float rim;
void main(){
 vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
 v=uv;
 rim=1.-clamp(dot(normalize(-p.xyz),normalize(normalMatrix*mat3(instanceMatrix)*normal)),0.,1.);
 gl_Position=projectionMatrix*p;
}`, qM = `
varying vec2 v;
varying float rim;
uniform float phase;
uniform float surge;
void main(){
 vec2 p=v*vec2(27.,15.);
 vec2 cell=vec2(1.,1.732);
 vec2 a=mod(p,cell)-cell*.5,b=mod(p-cell*.5,cell)-cell*.5;
 vec2 c=abs(dot(a,a)<dot(b,b)?a:b);
 float f=max(dot(c,vec2(.5,.866)),c.x);
 float hex=smoothstep(.421,.482,f);
 float scan=pow(max(0.,cos(v.y*18.-phase*5.)),22.);
 float vol=(.032+.28*pow(rim,2.)+.19*hex*rim+.13*hex*scan+.07*scan)+.02*surge;
 gl_FragColor=vec4(mix(vec3(.11,.68,1.),vec3(.43,1.,1.),rim),vol);
}`, Zg = () => new wt({
		uniforms: ht,
		vertexShader: WM,
		fragmentShader: qM,
		depthWrite: false,
		transparent: true,
		blending: Ai
	}), XM = `
varying vec2 uv0;
varying float age;
varying vec3 glow;
void main(){
 uv0=uv*2.-1.;
 age=instanceMatrix[0][3];
 glow=instanceColor;
 vec4 center=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
 center.xy+=position.xy*vec2(instanceMatrix[0][0],instanceMatrix[1][1]);
 gl_Position=projectionMatrix*center;
}`, jM = `
varying vec2 uv0;
varying float age;
varying vec3 glow;
void main(){
 vec2 p=uv0;
 float a=atan(p.y,p.x),r=length(p);
 float wave=.54+.145*sin(4.*a+age*2.)+.078*cos(6.*a-age*9.)+.053*sin(a*12.+age*3.);
 float flare=pow(abs(cos(4.*a+.28)),6.);
 float life=1.-age;
 float scallop=r/(.75+wave*.45);
 float soft=(1.-smoothstep(.01,1.,scallop))*life;
 float pulse=1.-smoothstep(.02,.125,abs(r-.65*age));
 float flareRad=(1.-smoothstep(0.,.76,r))*flare;
 vec3 col=mix(glow,vec3(1.,.97,.72),clamp(1.47*soft+flareRad*.53,0.,1.));
 float gain=clamp(soft*.384+flareRad*.588*life+pulse*.247*life,0.,1.);
 gl_FragColor=vec4(col,gain);
}`;
	function Jg() {
		return new wt({
			vertexShader: XM,
			fragmentShader: jM,
			transparent: true,
			depthWrite: false,
			blending: Ai
		});
	}
	function $g(i) {
		let e = new ro(), t = new Ct();
		e.index = t.index;
		e.setAttribute("position", t.getAttribute("position"));
		let n = 496, s = new Float32Array(n * 4);
		for (let c = 0; c < s.length; c++) s[c] = ((Math.imul(c + 223, 1140671485) ^ Math.imul(c + 13, 286221557)) >>> 0) / 4294967296;
		e.setAttribute("seed", new Kr(s, 4));
		let r = {
			phase: ht.phase,
			roadZ: ht.roadZ,
			form: { value: 0 },
			opacity: { value: 1 }
		}, a = new wt({
			uniforms: r,
			depthWrite: false,
			transparent: true,
			blending: Ai,
			vertexShader: `attribute vec4 seed;
  varying vec2 st;
  varying vec4 tone;
  uniform float phase,roadZ,form,opacity;
  void main(){
   float rain=step(.5,form)*(1.-step(1.5,form));
   float snow=step(1.5,form)*(1.-step(2.5,form));
   float ash=step(2.5,form)*(1.-step(3.5,form));
   float dust=step(3.5,form);
   float t=phase*(.086+.141*seed.w+rain*.717);
   vec3 p=vec3((seed.x-.5)*42.+sin(t*1.63+seed.y*50.)*(.7+dust*3.7),mod(seed.y*13.-t*(13.-25.*ash),13.),mod(roadZ*.76+seed.z*54.,54.)-42.);
   float edge=smoothstep(1.5,9.5,abs(p.x));
   float scale=.013+.030*seed.w+.027*snow;
   float a=opacity*(.28+.72*edge)*smoothstep(.02,1.2,p.y)*(1.-smoothstep(8.,13.,p.y));
   a*=.5+.5*sin(seed.z*20.+phase*3.26);
   vec4 base=modelViewMatrix*vec4(p,1.);
   vec2 uv=position.xy;
   uv.x+=uv.y*.86*rain;
   base.xy+=uv*vec2(scale*1.56+ash*.029+dust*.49,scale*1.84+rain*.93+ash*.16);
   st=position.xy*2.;
   tone=vec4(mix(vec3(.696,.906,1.),vec3(1.,.47,.078),min(1.,dust+.98*ash)),a);
   gl_Position=projectionMatrix*base;
  }`,
			fragmentShader: `varying vec2 st;
  varying vec4 tone;
  void main(){gl_FragColor=vec4(tone.rgb,tone.a*(1.-smoothstep(.13,1.,length(st))));}`
		}), o = new Mt(e, a);
		return o.frustumCulled = false, o.renderOrder = 1, i.add(o), (c, l, h) => {
			let f = [
				0,
				4,
				2,
				1,
				0,
				3,
				4,
				2,
				1,
				0
			][c] || 0;
			r.form.value = f;
			r.opacity.value = clamp(l, 0, 1);
			e.instanceCount = Math.floor((f ? 496 : 216) * (h === 0 ? .31 : 1));
			o.visible = l > .04;
		};
	}
	var YM = makeCanvas(128, 128, (i) => {
		let e = i.createRadialGradient(64, 64, 1, 64, 64, 63);
		for (let [t, n] of [
			[0, "#ffffff"],
			[.146, "#fff9"],
			[.4, "#fff4"],
			[1, "#fff0"]
		]) e.addColorStop(t, n);
		i.fillStyle = e;
		i.fillRect(0, 0, 128, 128);
	}), KM = makeCanvas(80, 112, (i) => {
		i.fillStyle = "#fff";
		i.beginPath();
		i.ellipse(40, 77, 24, 23, 0, 0, Math.PI * 2);
		i.fill();
		i.fillRect(18, 31, 44, 38);
		for (let e of [16, 64]) i.beginPath(), i.arc(e, 57, 11, 0, Math.PI * 2), i.fill(), i.fillRect(e - 5, 32, 10, 26);
		i.fillRect(23, 11, 13, 25);
		i.fillRect(44, 12, 13, 25);
	}), ZM = makeCanvas(128, 128, (i) => {
		let e = i.createRadialGradient(64, 64, 0, 64, 64, 64);
		e.addColorStop(0, "#ffffffdb");
		e.addColorStop(.44, "#ffffff8f");
		e.addColorStop(.73, "#ffffff45");
		e.addColorStop(.99, "#fff0");
		i.fillStyle = e;
		i.fillRect(0, 0, 128, 128);
	}), randomFn = Math.random, JM = {
		crack: .37,
		pulse: .29,
		zap: .153,
		beam: .116,
		shock: .4,
		gate: .49,
		support: 1.16,
		deploy: .395,
		guard: .445,
		loot: .632,
		repair: .47,
		frag: .346,
		rank: .63,
		pet: .229,
		boss: 1.12,
		finish: 1.124
	}, Au = class {
		constructor(e, t, n = false) {
			this.canvas = e;
			this.settings = t;
			this.mobile = n;
			this.scene = new Yr();
			this.rig = new CameraRig();
			this.camera = new Di(48, 1, .19, 315);
			this.jetSide = 1;
			this.lastVolley = -1;
			this.lastReach = 0;
			this.oldReach = 0;
			this.rangeAt = -10;
			this.locator = new xu(this.scene);
			this.batch = new wr(this.scene);
			this.salvos = new Vf(this.batch);
			this.arcs = new Xo(this.scene);
			this.alloy = new Xo(this.scene, true);
			this.streaks = new Xo(this.scene);
			this.weather = $g(this.scene);
			this.compact = false;
			this.shadowAt = -1;
			this.particles = [];
			this.resolution = 1;
			this.fullCount = 0;
			this.seconds = 0;
			this.homeScroll = 0;
			this.sp = [];
			this.fx = [];
			this.zone = new Qf(this.scene, n);
			this.doors = new Tu(this.scene, n);
			this.renderer = new vf({
				canvas: e,
				alpha: false,
				preserveDrawingBuffer: true, /* douyin: overlay pause redraw */
				antialias: !n,
				powerPreference: "high-performance"
			});
			this.renderer.debug.onShaderError = (r, a, o, c) => {
				let l = [r.getShaderInfoLog(o), r.getShaderInfoLog(c)].filter(Boolean).join(" ");
				throw new Error("Shader: " + l.slice(0, 480));
			};
			this.renderer.shadowMap.type = Mh;
			this.renderer.outputColorSpace = di;
			Rx(this.batch);
			Bg(this.batch, this.mobile && t.quality <= 1);
			qx(this.batch);
			Ux(this.batch);
			Dx(this.batch);
			Y2(this.batch);
			let s = new Ct();
			s.rotateX(-Math.PI * .5);
			this.batch.define("shadow", s, 320, new zt({
				map: ZM,
				color: 528417,
				transparent: true,
				opacity: .64,
				depthWrite: false
			}), false, false);
			this.batch.define("sundial", s, 36, new zt({
				map: KM,
				color: 330788,
				transparent: true,
				opacity: .55,
				depthWrite: false
			}), false, false);
			this.batch.define("tracer", new gn(), 1500, oa(16777215), false, false);
			this.batch.define("spark", new _l(), 680, oa(16777215), false, false);
			this.batch.define("flare", new vl(1, 1, 7).rotateX(-Math.PI / 2), 85, oa(16777154, .843, true), false, false);
			this.batch.define("debris", new gn(), 360, oa(16777215), true, true);
			this.batch.define("light", new Ct(), 800, new zt({
				map: YM,
				color: 16777215,
				transparent: true,
				depthWrite: false,
				opacity: .792,
				blending: Ai
			}), false, false);
			this.batch.define("captainRing", new no(1.02, 1.218, 52).rotateX(-Be), 1, oa(16767014, .98, false), false, false).renderOrder = 4;
			this.batch.define("ring", new no(.89, 1, 42).rotateX(-Math.PI / 2), 154, oa(16777215, .86, true), false, false);
			this.batch.define("shell", new Zn(1, 24, 15), 4, Zg(), false, false);
			this.batch.define("burst", new Ct(), 150, Jg(), false, false).renderOrder = 3;
			for (let r of [
				"light",
				"burst",
				"ring",
				"flare",
				"spark",
				"debris"
			]) {
				let a = this.batch.bins.get(r).mesh.material;
				Array.isArray(a) || du(a);
			}
			this.batch.define("meteor", new mr(1, 0), 8, new Ml({
				color: 8136729,
				emissive: 6427909,
				flatShading: true
			}), false, false);
			this.resize();
		}
		resize() {
			let e = this.settings.quality;
			this.compact = e === 0 || this.mobile && (e === 1 || this.resolution < 1) || this.resolution < .85;
			let t = renderPixelScale(innerWidth, innerHeight, devicePixelRatio, e, this.mobile, this.resolution);
			(this.canvas.width !== Math.floor(innerWidth * t) || this.canvas.height !== Math.floor(innerHeight * t)) && this.renderer.setDrawingBufferSize(innerWidth, innerHeight, t);
			this.renderer.shadowMap.enabled = !this.compact && e > 0;
			this.renderer.shadowMap.autoUpdate = false;
			this.renderer.shadowMap.needsUpdate = true;
			this.shadowAt = -1;
		}
		prime(e) {
			this.rig.update(e, this.settings, 0, true);
			this.camera.position.set(0, 7, 12);
			this.camera.rotation.x = -.38;
			this.camera.aspect = innerWidth / innerHeight;
			this.camera.updateProjectionMatrix();
			this.zone.update(1, 0, 0, 0, this.compact, 1, 1, this.camera, 0, true, 7);
			let t = this.batch;
			t.start();
			for (let n of t.bins.keys()) {
				let s = n.startsWith("crest") || n === "runner" || n === "captain" || n === "crawler" || n.startsWith("badge") || n === "hookCar" || n.startsWith("corps") || n.startsWith("rigTint") || n.startsWith("column") || n === "stride" || [
					"tracer",
					"spark",
					"debris",
					"light",
					"ring",
					"glow",
					"burst",
					"grunt",
					"tank",
					"drone",
					"skitter",
					"elite",
					"guard"
				].includes(n);
				t.at(n, 0, 1, -3, 1, 1, 1, 0, 0, 0, s ? 16777215 : undefined);
			}
			t.end();
			this.streaks.start();
			this.streaks.push(0, 0, -6, 0, 0, -4, .03, 16776977);
			this.streaks.end();
			this.alloy.start();
			this.alloy.push(0, 0, -6, 0, 0, -4, .03, 16776977, 1, 14);
			this.alloy.end();
			this.doors.draw(e, this.rig.heading, true);
			this.locator.prime(this.camera);
			this.renderer.compile(this.scene, this.camera);
			this.renderer.setScissorTest(true);
			this.renderer.setScissor(0, 0, 1, 1);
			this.renderer.render(this.scene, this.camera);
			this.renderer.setScissorTest(false);
		}
		prepare(e) {
			this.zone.prepare(e, this.compact);
		}
		reset() {
			this.salvos.reset();
			this.lastVolley = -1;
			this.lastReach = 0;
			this.rangeAt = -10;
			this.shadowAt = -1;
			this.particles.push(...this.sp);
			this.sp.length = 0;
			this.fx.length = 0;
		}
		effect(e) {
			if (e.k === "rail") return;
			e.k === "support" && (this.jetSide = (e.x > 0 ? 1 : -1) * (e.text === "自动空袭" ? -1 : 1));
			let t = this.settings.fx * (this.compact ? .52 : 1);
			(e.k === "frag" || e.k === "shock") && ht.pulse.value.set(e.x, -e.d, Math.min(1.55, .49 + Math.abs(e.n) * .4));
			e.k === "loss" && this.rig.kick(.29 * t, 1.29 * t);
			e.k === "growth" && this.rig.kick(.065 * t, .77 * t);
			(e.k === "support" || e.k === "boss") && this.rig.kick(.19 * t, 1.82 * t);
			e.k === "frag" && e.n > 1.8 && this.rig.kick(.15 * t, 1 * t);
			t > 0 && this.salvos.effect(e);
			let n = e.k, s = JM[n];
			s && this.fx.length < (this.compact ? 42 : 112) && this.fx.push({
				...e,
				life: s,
				ttl: s
			});
			let r = n === "frag" ? 1 : n === "hit" ? 2 : n === "gate" ? 3 : n === "deploy" ? 4 : n === "shock" ? 5 : 0;
			if (!r) return;
			let a = r === 1 ? Math.round(8 * e.n) : r === 2 ? e.critical ? 6 : e.surface === "heavy" ? 4 : 2 : r === 3 ? 34 : r === 4 ? 4 : 3, o = this.compact ? 96 : 280;
			for (let c = 0; c < a * t && this.sp.length < o; c++) {
				let l = randomFn() * Math.PI * 2, h = (1.38 + randomFn() * 5.64) * (e.n >= 2 && r === 1 ? 1.68 : 1), f = (r === 2 ? .131 : .287) + randomFn() * (r === 1 ? .73 : .364), u = r === 1 ? c % 3 === 0 ? 3877424 : c % 3 === 1 ? 16731673 : 16766275 : e.color, d = this.particles.pop() || {};
				d.x = e.x + (r === 3 ? (randomFn() - .5) * 5 : 0);
				d.y = r === 3 ? .07 : e.y;
				d.z = -e.d;
				d.vx = h * Math.cos(l);
				d.vy = (randomFn() * .764 + .17) * h * (r === 2 ? .86 : 1.48);
				d.vz = Math.sin(l) * h + (r === 2 ? 4.6 : 2.64);
				d.t = d.dur = f;
				d.c = u;
				d.size = r === 1 ? .063 + randomFn() * .189 : .03 + randomFn() * .089;
				d.k = r;
				this.sp.push(d);
			}
		}
		light(e, t, n, s, r) {
			this.batch.at("light", e, t, n, s, s, 1, 0, -this.rig.heading, 0, r);
		}
		burst(e, t, n, s, r, a) {
			this.batch.at("burst", e, t, n, s, s, 1, 0, 0, 0, r);
			let o = this.batch.bins.get("burst");
			o.used && (o.mesh.instanceMatrix.array[(o.used - 1) * 16 + 3] = a);
		}
		special(e, t) {
			let n = this.batch, s = 0;
			for (let r of this.sp) {
				if (r.t -= e, r.t <= 0) {
					this.particles.push(r);
					continue;
				}
				r.x += r.vx * e;
				r.y += r.vy * e;
				r.z += r.vz * e;
				r.vy -= e * 19;
				r.y < 0 && (r.y = .056, r.vy = Math.abs(r.vy) * .42, r.vx *= .65);
				let a = r.size * clamp(r.t * 5, 0, 1);
				r.k === 1 ? n.at("debris", r.x, r.y, r.z, a * 1.18, a, a * 1.47, r.t * 7.9, r.t * 9.2, r.dur * 14, r.c) : this.streaks.push(r.x, r.y, r.z, r.x - r.vx * .049, r.y - r.vy * .063, r.z - r.vz * .064, a * .83, r.c, Math.min(1, r.t * 4));
				this.sp[s++] = r;
			}
			this.sp.length = s;
			s = 0;
			for (let r of this.fx) {
				if (r.ttl -= e, r.ttl <= 0) continue;
				let a = 1 - r.ttl / r.life, o = !!(t.warning || t.hazards.length), c = r.k === "zap" ? 7523071 : r.k === "beam" ? 11858687 : r.color || 16777215;
				if (!(r.k === "frag" && r.n < 3 || r.k === "shock" && r.n < 2.25 && r.reaction !== "intercept") && !(o && (r.k === "pet" || r.k === "support" || r.k === "pulse" || r.k === "shock" && r.d > 4))) {
					if (r.k === "crack") {
						let l = 1.24 * r.n * Math.sin(a * 1.57);
						this.light(r.x, r.y, -r.d + .66, (1 - a) * 3.2 * r.n, c);
						let h = this.compact ? 6 : 10;
						for (let f = 0; f < h; f++) {
							let u = f * 6.283 / h + a * .37, d = Math.cos(u), m = Math.sin(u), g = r.x + d * l, x = r.y + m * l, p = -r.d + 1.28 * a;
							this.streaks.push(g, x, p, g - d * .78 * (1 - a), x - m * .78 * (1 - a), p - .72, .128 * (1 - a), c, 1 - a);
							t.warning || n.at("debris", g, x, p, .13 * (1 - a), .54 * (1 - a), .15, a * 6, u, u, c);
						}
					} else if (r.k === "pulse") {
						if (!t.warning && r.d > 3) {
							let l = a * Math.PI, h = .53 + Math.sin(.57 * l) * 1.83;
							for (let f = 0; f < 5; f++) {
								let u = 1.257 * f + l * .47;
								this.streaks.push(r.x + h * Math.cos(u), 1.1 + h * .7 * Math.sin(u), -r.d, r.x + (h + .3) * Math.cos(u), 1.1 + (h + .3) * .7 * Math.sin(u), -r.d - .48, .076, c, (1 - a) * .85);
							}
						}
					} else if (r.k === "zap" || r.k === "beam") {
						let l = r.x, h = r.y, f = -r.d, u = r.k === "zap" ? 9 : 1;
						for (let d = 1; d <= u; d++) {
							let m = d / u, g = d === u ? 0 : .588, x = lerp(r.x, r.tx, m) + (randomFn() - .5) * g, p = lerp(r.y, r.ty, m) + (randomFn() - .5) * g, y = -lerp(r.d, r.td, m) + (randomFn() - .5) * g;
							!o && !t.boss && n.segment("tracer", l, h, f, x, p, y, .044 * r.n * (1 - .79 * a), c);
							this.streaks.push(l, h, f, x, p, y, .097 * r.n * (1 - .69 * a), c, o ? .22 : t.boss ? .49 : .81);
							l = x;
							h = p;
							f = y;
						}
					} else if (r.k === "gate" || r.k === "repair" || r.k === "rank") {
						let l = r.k === "rank", h = l ? 2.69 : 1.97, f = r.k === "repair" ? r.x : t.x, u = r.k === "repair" ? -r.d : 0;
						this.light(f, .17, u, (l ? 4.86 : 3.95) * (1 - a), c);
						let d = .43 + Math.sin(a * 1.57) * h;
						for (let m = 0; m < 12; m++) {
							let g = 6.283 * m / 12 + a * 1.94, x = d * (1 - .157 * (m % 2)), p = .068 + (l ? .48 : .195) * Math.sin(a * 3.14);
							this.streaks.push(f + x * Math.sin(g), p, u + x * Math.cos(g), f + x * Math.sin(g - .34), p, u + x * Math.cos(g - .34), .105, c, (1 - a * a) * .835);
							l && m % 2 === 0 && this.streaks.push(f + x * Math.sin(g), p + a * 3.19, u + x * Math.cos(g), f + x * Math.sin(g), p + .86 * a, u + x * Math.cos(g), .064, c, 1 - a);
						}
					} else if (r.k === "deploy") {
						let l = 1 - a;
						this.light(r.x, .174, -r.d, 1.38 * l, c);
						for (let h = 0; h < 2; h++) {
							let f = h * 3.14 + a * 4.82 + r.x, u = .376 * Math.cos(f), d = .376 * Math.sin(f);
							this.streaks.push(r.x + u, .21 + a * 1.89, -r.d + d, r.x + u, .08 + a * .89, -r.d + d, .041, c, l);
						}
					} else if (r.k === "guard") {
						for (let l = 0; l < 4; l++) {
							let h = a * 2.7 + l * 1.571;
							this.streaks.push(r.x + Math.cos(h) * 1.29, 1 + a, -Math.sin(h) * 1.29, r.x + Math.cos(h - .65) * 1.29, .57 + a, -Math.sin(h - .65) * 1.29, .122, 6485759, 1 - a);
						}
						this.light(r.x, 1, .63, 2.6 - 2 * a, c);
					} else if (r.k === "pet") {
						let l = r.text, h = l === "wisp" || l === "chopper" || l === "dragon";
						if (l === "dragon") {
							let f = r.x + .165 * Math.sin(18 * a), u = -r.d - 1.22;
							for (let d = 0; d < 5; d++) {
								let m = (d * .166 + a) % 1;
								this.burst(f + Math.sin(7 * m) * .218, r.y - .04 - m * .5, u - m * 2.6, .57 + m * 1.023, d % 2 ? 3117814 : 10285055, .16 + m * .69);
							}
						} else if (h) for (let f of [-1, 1]) this.streaks.push(r.x + f * .67, r.y, -r.d + .67, r.x + f * .67, r.y - .13, -r.d + 1.37 + a * 1.05, .081, 3997645, .77 * (1 - a));
						else {
							let f = l === "titan" ? 5607423 : 5761791;
							this.light(r.x, r.y + .63, -r.d - .98, 2.1 * (1 - a), f);
						}
					} else if (r.k === "boss") {
						let l = .36 + 3.71 * Math.sin(a * 1.571);
						for (let h of [-1, 1]) this.light(r.x + h * l, 1.5, -r.d, 4.4 * (1 - a), 16730392), this.streaks.push(r.x + h * l, 4.4, -r.d, r.x + h * l, .2, -r.d, .14, 16732172, 1 - a);
					} else if (r.k === "finish") {
						if (r.n > 0) for (let l = 0; l < 6; l++) {
							let h = (a - l * .092) * 2.12;
							if (h < 0 || h > 1) continue;
							let f = r.x + Math.cos(l * 2.436) * 2.86;
							this.burst(f, 1 + l * .51 + h, -r.d - .94 * l, 2.53 + 3.26 * h, l % 2 ? 16738593 : 16771175, h);
						}
					} else if (r.k === "support") {
						if (r.text === "自动空袭" && !t.boss) {
							let h = .92 - a * 43;
							n.at("jet", this.jetSide * (4.64 - 6 * a), 5.67 + a * a * 6.3, h, .78, .78, .78, this.jetSide * .136, .22 * a, this.jetSide * (.25 - a * .25));
							for (let f of [-.61, .61]) {
								let u = this.jetSide * (4.64 - 6 * a) + f;
								this.streaks.push(u, 5.57 + a * a * 6.3, h + 1.61, u + this.jetSide * .83, 5.62 + a * a * 6.3, h + 7.1, .126, 3267322);
							}
						}
						let l = -a * 36;
						n.at("tracer", 0, .306, l, 13, .083, .336, 0, 0, 0, 10092543);
						for (let h = -3; h < 4; h++) this.light(h * 2.02, .45, l, 4.42, 2807039);
					} else {
						let l = t.round >= 6 && r.d > 6 && (t.enemies.length > 8 || t.incident || t.warning || this.fx.length > 14), h = (r.k === "frag" ? r.n * 2.7 : Math.max(.3, r.n)) * (l ? r.k === "shock" ? .31 : .56 : 1), f = h * (1 - (1 - a) ** 2);
						n.at("ring", r.x, .078 + r.y * .2 + a * .28, -r.d, f, 1, f, 0, 0, 0, c);
						r.k === "frag" || r.k === "shock" || r.k === "loot" ? this.burst(r.x, r.y + a * .67, -r.d, h * (1.1 + a * .87), c, a) : this.light(r.x, r.y, -r.d, h * 2.66 * (1 - a) ** 2, c);
					}
					this.fx[s++] = r;
				}
			}
			this.fx.length = s;
		}
		shots(e, t) {
			let n = (1 - t) * simStep, s = this.fullCount || e.shots.length;
			this.salvos.start(e, s, this.compact);
			for (let r of e.shots) {
				let a = r.d - n * r.vd;
				a < .05 || a > 46 || this.salvos.fly(e, r, r.x - n * r.vx, lerp(r.py, r.y, t), a, this.seconds, this.settings.fx, this.streaks, this.alloy);
			}
		}
		hazard(e) {
			let t = this.batch, n = this.seconds;
			if (e.warning) {
				let s = e.warning, r = 1 - s.ttl / s.time;
				if (s.wind) {
					let a = s.wind * (s.weather === 5 && r > .51 ? -1 : 1);
					for (let o = 0; o < 14; o++) {
						let c = a * ((n * 17.8 + o * 3.37) % 17 - 8.5), l = -3.9 - o * 5.67 % 16;
						t.segment("tracer", c, .4 + o % 3 * .24, l, c + a * 1.31, .46 + o % 3 * .24, l + .34, .038, 7535359);
					}
				}
				if (Ff(s)) return;
				for (let a of e.warning.spots) e.warning.style === 8 && t.segment("tracer", a, 9 * (1 - r), -2, a, .18, -2, .14, 14793471);
			}
		}
		draw(e, t, n, s, r = false) {
			this.seconds += t;
			s && (this.homeScroll += t * 2.65);
			let a = this.rig;
			r || a.update(e, this.settings, t, s);
			ht.pulse.value.z *= Math.exp(-t * 11.4);
			ht.surge.value = e.overdrive ? 1 : 0;
			ht.bossHeat.value = a.boss;
			ht.heroX.value = e.x;
			ht.jetZ.value = e.burstTimer ? -(1 - e.burstTimer / 1.13) * 36 : 999;
			e.gate ? (ht.gateA.value.set(ca(e.gate.left)), ht.gateB.value.set(ca(e.gate.right)), ht.gateZ.value = e.gate.d, ht.gateOn.value = 1) : ht.gateOn.value *= Math.exp(-t * 9);
			this.weather(e.roadBlend < .65 ? e.previousZone : e.info.zone, this.settings.fx, this.compact ? 0 : this.settings.quality);
			xg(e, this.camera, this.canvas);
			this.arcs.start();
			this.streaks.start();
			this.alloy.start();
			this.zone.update(e.info.zone, s ? this.homeScroll : e.distance, this.seconds, a.boss, this.compact, e.previousZone, e.roadBlend, this.camera, e.rail.deck, e.rail.on && e.round === 7, e.rail.on ? e.round : 0, railTransition(e), e.rail.arrival, _x(e), e.round, e.t);
			let o = this.batch;
			o.start();
			!s && (e.rail.on || e.rail.mode >= 0) && (e.round === 7 && Nx(e, o, Lo * (1 - e.rail.deck)), e.round === 8 && zx(e, o), Xx(e, o, this.compact));
			this.doors.draw(e, a.heading, s);
			let c = e.volley !== this.lastVolley && this.lastVolley !== -1;
			this.lastVolley = e.volley;
			let l = e.fireLine;
			if (this.lastReach !== l && (this.lastReach > 0 && l > this.lastReach && (this.oldReach = this.lastReach, this.rangeAt = this.seconds), this.lastReach = l), !s && !e.chest && !e.warning && !e.boss && this.settings.fx > 0) {
				let m = clamp((this.seconds - this.rangeAt) / .88, 0, 1), g = m === 1 ? l : this.oldReach + (l - this.oldReach) * (1 - (1 - m) ** 3);
				if ((!e.gate || e.gate.d < g - 6) && !e.hazards.length && e.reach > 0) {
					let x = m < 1 ? 9437183 : e.gun.tint;
					for (let p of [-1, 1]) o.segment("tracer", p * 5.22, .13, -g, p * 6.04, .13, -g, .092, x), o.segment("tracer", p * 6.04, .13, -g, p * 6.04, .13, -g + 1.17, .081, x), m < 1 && this.light(5.64 * p, .21, -g, 1.62 * (1 - m), x);
				}
			}
			let h = 10345727, f = 0, u = clamp((.91 - this.camera.aspect) / .49, 0, 1), d = s ? a.intro : 0;
			for (let m of e.squads) {
				let g = f++, x = (g % 2 ? -1 : 1) * .484, p = m.z, y = m.x;
				if (o.at("shadow", y * (1 + d * (.58 + 1.08 * u)), .018, p * (1 - d * 2.43) + d * .61, 1.68 + d, 1, 1.257 + d * .48), !s) {
					let b = g ? .78 : 2.04;
					o.at("sundial", y + .43 * b, .027, p + .32 * b, 1.36 * b, 1, 2.15 * b, .879);
				}
				let v = g === 0;
				if ((m.flash > 0 || v && c) && !s) {
					let b = e.load.gun, _ = v ? b === "rail" || b === "glacier" ? 8844543 : b === "arc" ? 8568063 : b === "seeker" || b === "prism" ? 6619119 : b === "nova" ? 16747554 : 16763747 : h, S = v ? c ? 1 : Math.min(1, m.flash / Math.min(.056, e.reload * .53)) : m.flash / .056, w = y + x + Math.sin(m.yaw) * 1.1, A = 1.26 + (f === 1 ? .22 : 0), T = p - 1.51;
					if (this.light(w, A, T, (.28 + .82 * S) * (v ? 1.49 : .43), _), v && this.settings.fx > 0) {
						let M = S * Math.min(1, this.settings.fx), k = (e.gun.gap > .32 ? 2.08 : 1.31) * M * (1 + Math.min(.38, e.gearLevel.gun * .055));
						this.streaks.push(w, A, T, w + Math.sin(m.yaw) * k, A + .07, T - k, .165 * M, _);
						for (let I of [-1, 1]) this.streaks.push(w + I * .49 * M, A + .08, T - .51 * M, w, A, T, .102 * M, _, .98, 0, 16776941);
					}
					this.batch.at("flare", w, A, T - .14, .131, .144, .51 * S, -m.yaw);
					f <= (this.compact ? 3 : 8) && this.burst(w, A, T - .27, v ? .47 + S * .87 : .36 + m.flash * 5, _, .19);
				}
			}
			if (Fg(o, e, this.seconds, n, d, u, this.compact), e.late.pulse > 0 && !e.warning && !s && this.settings.fx > 0) {
				let m = 1 - e.late.pulse / .66;
				for (let g = -1; g <= 1; g += 2) {
					let x = e.x + g * (1.45 + .68 * m);
					o.at("spark", x, 1.03 + .72 * m, -.71, .17, .32, .17, 0, m * 4, -g * .4, e.late.tone);
					o.segment("tracer", x, 1.03 + .72 * m, -.71, x + .41 * g, 1.3, -1.64 - 4 * m, .086 * (1 - m), e.late.tone);
				}
			}
			for (let m of e.enemies) {
				if (m.hp <= 0 || m.trait >= 23 && m.age < .55 || !s && m.d < -.25) continue;
				let g = m.r * 3.77;
				if ((m.trait < 23 || m.age >= 1.18) && o.at("shadow", m.x, .13, -m.d, g, 1, g * .872), m.officer >= 4) {
					let x = (e.info.boss + m.officer - 3) % 5, p = m.officer === 4 ? 11760895 : 7060991;
					o.at("king" + x, m.x, .28 + .14 * Math.sin(3 * m.age), -m.d, .48, .48, .48, -.09 * m.x, 0, 0, p);
					o.at("ring", m.x, .09, -m.d, 1.85, 1, 1.85, 0, 0, 0, p);
					e.boss && !e.warning && o.segment("tracer", m.x, m.y, -m.d, e.boss.x, e.boss.y, -e.boss.d, .063, p);
					continue;
				}
				if (m.trait === 21 || m.trait === 22 ? (o.at("hookCar", m.x, .04, -m.d, 1.31, 1.31, 1.31, -m.dx * .047, 0, 0, m.hit > .052 ? 16771532 : 16777215), m.trait === 21 && !e.warning && o.segment("tracer", m.x + 1, 1.69, -m.d, 6.29, 3.54, -4.35 - .62 * Math.sin(e.t * 1.1) - 8.75 * clamp((e.rail.nextLock - e.t) / 2.86, 0, 1), .093, 16733499)) : e.rail.on && e.round === 8 && m.kind === "node" ? Hx(m, o, this.seconds) : v0(o, m, this.seconds, n, e.info.boss, this.compact), m.officer) {
					let x = m.mark < gateChance - 1e-5, p = x ? 16761399 : 7012323;
					o.at("ring", m.x, .14, -m.d, 2.12, 1, 2.12, 0, 0, 0, p);
					x && (o.at("shell", m.x, 1.53, -m.d, 2.57, 2.42, 2.57), o.at("powerRing", m.x, 1.72, -m.d + 1.04, .97, .97, .97, 0, 0, this.seconds * 1.8));
					let y = m.officer === 1 ? "claw" : m.officer === 2 ? "jet" : "sunShield";
					for (let v of [-1, 1]) {
						let b = Math.sin(this.seconds * 2.46), _ = m.x + v * (1.34 + .17 * b), S = m.y + .12 + .28 * b;
						o.at(y, _, S, -m.d, .76, .76, .76, .12, v * .21, v * (.35 + b * .27), p);
					}
				} else if (m.drop && m.age < Sa && !e.warning) {
					let x = 1 - m.age / Sa;
					o.at("ring", m.x, .09, -m.d, .88, 1, .88, 0, 0, 0, 16742715);
					o.at("tracer", m.x, 1.27 + x, -m.d - .28, .075, 2.8 * x, .07, 0, 0, 0, 16759133);
				}
				if (m.kind === "block" && o.at("ring", m.x, .083, -m.d, 1.32, 1, 1.32, 0, 0, 0, 16724770), m.kind === "node" && !(e.rail.on && e.round === 8)) {
					if (e.round >= 6) {
						let p = getBoss(e.round).motif;
						if (p === 2) o.at("ring", m.x, m.y, -m.d, 1.32, 1, 1.32, 0, Be, .4, 3538912), o.at("debris", m.x, m.y, -m.d - .55, 1.88, 1.45, 1.22, 0, 0, m.phase * .37, 2904699);
						else if (p === 3) {
							o.at("debris", m.x, m.y, -m.d - .49, 2.83, 1.94, 1.6, 0, 0, 0, 2700877);
							for (let y of [-1, 1]) o.at("tracer", m.x + y * .94, .39, -m.d, .23, .19, 13, 0, 0, 0, 16764228);
						} else p === 4 && (o.at("king4", m.x, m.y - .87, -m.d, .57, .57, .57, -m.x * .071, 0, 0, 16685823), o.at("shell", m.x, m.y, -m.d, 1.64, 1.97, 1.64), o.at("spark", m.x, m.y + 1.35, -m.d, .7, 1, .7, 0, this.seconds, 0, 16739534));
					}
					o.at("ring", m.x, m.y, -m.d + 1.18, 1.04, 1, 1.04, 0, Be, 0, 16763448);
					this.light(m.x, m.y, -m.d + 1.2, 2.13, 16740125);
					let x = e.boss?.x || 0;
					o.segment("tracer", x, 2.21, -m.d - 1.021, m.x, m.y, -m.d, .116, 16764728);
				}
				m.kind === "cache" && o.at("ring", m.x, .075, -m.d, 1.03, 1, 1.03, 0, 0, 0, 16765973);
				m.hit > .031 && (this.light(m.x, m.y, -m.d + .449, 1.331, m.cold > 0 ? 8908287 : 16755029), this.burst(m.x, m.y, -m.d + .496, 1.491, m.cold > 0 ? 125695 : 16732178, 1 - m.hit / .081));
				m.cold > 0 && o.at("ring", m.x, .12, -m.d, m.r * 1.31, 1, m.r * 1.36, 0, 0, 0, 1436927);
				m.burn > 0 && m.kind !== "boss" && this.light(m.x, m.y + .25, -m.d, 1.3 + .45 * Math.sin(m.age * 12), 16734492);
			}
			if (e.incident?.kind === wa && !e.warning && e.sector.fork.task < 0) for (let m of [-1, 1]) {
				let g = 3.4 * m, x = m > 0 ? 5177312 : 16760375;
				o.at("ring", g, .08, -5.1, 1.6, 1, 1.6, 0, 0, 0, x);
				o.at(m > 0 ? "cache" : "spark", g, .67 + .22 * Math.sin(e.t * 4), -5.1, 1.1, 1.2, 1.1, this.seconds * 1.7, 0, 0, x);
				this.light(g, .82, -5.05, 2, x);
			}
			else if (e.incident && e.incident.kind >= 11 && !e.warning) {
				let m = e.sector.target, g = e.incident.kind - 11, x = e.sector.hot ? 4781823 : 16764465;
				if (o.at("ring", m, .08, -4.35, 1.3, 1, 1.36, 0, 0, 0, x), g === 1 || g === 5 || g === 10 || g === 15 || e.incident.kind === wa && e.sector.fork.task >= 7) o.at("drone-ally", m, 1.04 + .22 * Math.sin(e.t * 4), -5.8, .86, .86, .86, .31 * Math.sin(e.t * 4));
				else if (g === 2 || g === 6 || g === 11 || g === 13) for (let p of [-1, 1]) o.at("tracer", m + p * 1.25, .093, -8, .058, .052, 7, 0, 0, 0, x);
				else o.at("spark", m, 1.03, -5.34, .416, .753, .41, e.t * 3, .19, .19, x), o.at("light", m, 1.21, -5.34, 1.9, 1.9, 1, 0, 0, 0, x);
			}
			if ((e.incident?.kind === 3 || e.incident?.kind === 6) && !e.warning) {
				let { x: m, end: g, time: x } = e.incident, p = clamp((g - e.t - 1.45) / (g - x - 1.45), 0, 1), y = 3.6 + 17 * p;
				o.at("ring", m, .12, -3.6, uc, 1, uc, 0, 0, 0, 16767816);
				o.at("cache", m, .31 + p * 3.5, -y, 1.35, 1.35, 1.35, 0, this.seconds, .1);
				this.light(m, .42 + p * 3.4, -y, 2.43, 16768357);
			}
			if (e.chest) {
				let { x: m, y: g, d: x, age: p } = e.chest, y = 1.68 + .14 * Math.sin(p * 7);
				o.at("shadow", m, .023, -x, 3.56, 1, 2.7);
				o.at("ring", m, .085, -x, y, 1, y, 0, 0, 0, 16764472);
				o.at("treasure", m, g, -x, 1, 1, 1, .13 * Math.sin(p * 3.7));
				this.light(m, g + 1.61, -x - .46, 4.18, 16760858);
				for (let v = 0; v < 10; v++) {
					let b = v * 2.4 + p * .96, _ = g + .19 + (p * 2.41 + v * .37) % 3.21, S = m + Math.cos(b) * 1.46, w = -x + Math.sin(b) * 1.11;
					this.streaks.push(S, _, w, S, _ + .27, w, .065, 16770674, .92);
				}
			}
			if (e.boss) {
				let m = e.boss;
				if (o.at("shadow", m.x, .02, -m.d, 10.8, 1, 7.62), e.rail.on && e.round === 8 ? Ox(m, o, this.seconds) : e.round >= 9 ? Cx(o, e, m, this.seconds, n) : v0(o, m, this.seconds, n, e.info.boss, this.compact), e.round >= 6) {
					if (getBoss(e.round).motif === 5) for (let p of [-1, 1]) o.at("jet", m.x + p * 3.1, m.y + .46, -m.d, .78, .78, .78, 0, 0, p * .26);
					if (e.warning?.style === 6) {
						let p = e.warning.spots[0], y = -4.3 - 9 * e.warning.ttl / e.warning.time;
						for (let v of [-1, 1]) o.segment("tracer", p + v * .72, .68, y, p + v * 1.35, .17, y - 2.76, .104, 16740145);
					}
					let x = e.warning?.art;
					if (x && !x.open) {
						let p = e.warning, y = x.kind, v = this.seconds * 1.74, b = y === "R" || y === "M", _ = y === "M" ? 16746463 : y === "R" ? 12621823 : y === "C" ? 16759351 : 7068671;
						for (let S of [-1, 1]) {
							let w = S * (2.62 + .22 * Math.cos(v)), A = m.x + w, T = m.y + .34 + Math.sin(v) * .32 * S;
							if (o.at("ring", A, T, -m.d + 1.24, .68, 1, .68, 0, Be, v * S, _), o.at("spark", A, T, -m.d + 1.24, .32, .33, .36, 0, v, v * .76, _), o.segment("tracer", m.x, m.y + .2, -m.d + 1.12, A, T, -m.d + 1.24, .042, _), b || y === "C" || y === "P") {
								let M = p.spots[S < 0 || p.spots.length === 1 ? 0 : 1], k = clamp(M, -5.92, 5.92);
								o.segment("tracer", A, T, -m.d + 1.24, k, .12, -5.4, .034, _);
								o.at("ring", k, .15, -5.4, .65, 1, .65, 0, 0, 0, _);
							}
							if (y === "F" || y === "S" || y === "L") {
								let M = y === "F" && !x.locked ? S * 2.72 : p.safe + S * 1.24;
								o.segment("tracer", M, .15, -4.28, M, .15, -10.2, .055, 6422477);
							}
						}
					}
					if (e.warning?.style !== undefined) {
						let p = e.warning.fatal ? 2.4 : 1.46;
						o.at("ring", m.x, m.y + .5, -m.d + 1.05, p, 1, p, 0, Be, this.seconds, e.warning.fatal ? 16728938 : 16758074);
					}
				}
				(!e.rail.on || e.round !== 8) && this.light(m.x, 2.12, -m.d + 2, 2.31, 16677171);
				e.round >= 9 && Lx(e, o, m, this.seconds);
				e.warning?.weapon && K2(o, e, m, e.warning.weapon);
				(e.nodes || e.bossGuard > 0 || e.warning?.weapon?.ward || e.warning?.art && !e.warning.art.open) && !(e.rail.on && e.round === 8) && (o.at("ring", m.x, .141, -m.d, 3.462, 1, 3.462, 0, 0, 0, 5893375), o.at("shell", m.x, 1.772, -m.d, 3.56, 3.65, 2.74));
			}
			if (!s) {
				this.hazard(e);
				this.shots(e, n);
				this.salvos.draw(e, t, this.seconds, this.settings.fx, this.compact, this.streaks);
				ig(e, o, this.arcs, this.seconds, this.settings.fx);
				gg(e, o, this.arcs, this.settings.fx * (this.compact ? .53 : 1));
				let m = e.gate;
				if (m) {
					let g = e.x < 0 ? -1 : 1;
					if (m.power[g > 0 ? 1 : 0] > 0 && isPenaltyEffect(e.choose(m)) && Math.abs(Math.abs(e.x) - 3.14) < 1.66) {
						let p = g * 3.14, y = -m.d - .62, v = p + Math.sin(this.seconds * 51) * 1.024, b = 1.66 + Math.cos(39 * this.seconds) * .78;
						o.segment("tracer", e.x + .16, 1.51, -1.19, v, b, y, .047, 16775068);
						this.light(v, b, y + .32, 1.843, 16757032);
						for (let _ = 0; _ < 11; _++) {
							let S = v + Math.cos(this.seconds * 19 + _ * 1.72) * .68, w = b + Math.sin(this.seconds * 13 + _ * 1.72) * .68;
							o.segment("spark", S, w, y + .39, v + (S - v) * 1.62, b + (w - b) * 1.52, y + .682, .077, 16769132);
						}
					}
				}
				if (e.burstTimer > 0 && !e.warning && !e.hazards.length) {
					let g = 1 - e.burstTimer / 1.13, x = .92 - g * 46, p = this.jetSide * (-5.2 + 6.24 * g), y = 5.7 + g * g * 6.16;
					o.at("jet", p, y, x, .88, .88, .88, -this.jetSide * .121, g * .272, this.jetSide * (-.291 + g * .39));
					for (let v of [-1, 1]) {
						let b = p + v * .63;
						this.light(b, y, x + 1.89, 3, 6551551);
						this.streaks.push(b, y, x + 1.84, b - .67, y - g * 1.064, x + 6.8, .22, 5693439);
						this.streaks.push(b, y, x + 1.84, b - .44, y - g * .739, x + 4.62, .127, 16777215);
						let _ = 11 - g * 38;
						this.streaks.push(p + v * 2.1, y, x + .6, v * 4.01, .11, _, .112, 16768322);
					}
					for (let v = 0; v < 6; v++) {
						let b = (g * 9 + v * .17) % 1, _ = v * 2.1 - 5.31, S = -g * 36 + b * 3;
						this.light(_, .21 + b * .81, S, 3.31 * (1 - b), 16760131);
						o.at("ring", _, .05, S, .24 + b * 1.12, 1, .24 + b * 1.12, 0, 0, 0, 16756016);
					}
				}
				if (o.at("captainRing", e.x, .076, 0), e.mech) {
					for (let g of [-1, 1]) this.light(e.x + g * .751, .83, .702, .75 + .61 * e.mechFlash, 3140351), this.streaks.push(e.x + g * .74, .77, .71, e.x + g * .73, .22, 1.06, .106, 6422015);
					if (e.mechFlash > 0) {
						let g = 1.15 + (1 - e.mechFlash / .42) * 1.15;
						o.at("ring", e.x, .26, 0, g, 1, g, 0, 0, 0, 16759609);
					}
				}
				if (e.invincible > .05 || e.armor > 0 && (e.rules === 790 || !e.rail.on)) {
					let g = 1.28 + .097 * Math.sin(this.seconds * 6.2);
					o.at("ring", e.x, .208, 0, g, 1, g, 0, 0, 0, 3730943);
					o.at("shell", e.x, .955, 0, g * .92, g * 1.021, g * .98);
					for (let x = 0; x < e.armor; x++) {
						let p = this.seconds * .8 + (x - e.armor * .5) * 6.283 / Math.max(3, e.armor);
						this.light(e.x + Math.cos(p) * g, 1 + Math.sin(p * 2) * .22, Math.sin(p) * g, .57, 1236479);
					}
				}
				this.special(t, e);
			}
			o.end();
			this.streaks.end();
			this.arcs.end();
			this.alloy.end();
			this.locator.draw(e, this.camera);
			this.renderer.shadowMap.enabled && this.seconds - this.shadowAt >= 1 / 60 - .001 && (this.shadowAt = this.seconds, this.renderer.shadowMap.needsUpdate = true);
			this.renderer.render(this.scene, this.camera); window.__ER_OVERLAY && window.__ER_OVERLAY(); /* douyin: HUD/UI composite */
		}
	};
	var bc = 10, Qg = 4, $M = {
		gun: 22,
		troop: 20,
		wing: 55
	};
	var QM = {
		gun: 3.8,
		troop: 5
	}, ew = 1.8, Eu = class {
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
			return e ? 1 + $M[e === "troop" && this.wings > 0 ? "wing" : e] / 100 : 1;
		}
		grant(e) {
			this.earned = true;
			this.unlocked = e;
			this.ready = .48;
		}
		afterChest(e) {
			this.advance();
			e.revision >= 791 && e.round === bc && this.route && this.picks >= bc && this.grant(e.elapsed);
		}
		select(e, t, n = true) {
			if (this.path !== "mixed") {
				if (t !== "gun" && t !== "troop" || this.path !== "open" && this.path !== t) {
					this.active && (this.lost = e.elapsed);
					this.path = "mixed";
					this.earned = false;
					this.wings = this.ready = 0;
					this.fired = this.unlocked = -10;
					return;
				}
				n && (this.path = t, !this.earned && (this.picks++, e.revision === 790 && this.picks === Qg && this.grant(e.elapsed)));
			}
		}
		pair(e, t) {
			let n = this.route;
			if (!n || t.some((o) => slotGroup(o) === n)) return t;
			let s = (e.seed + e.passed + e.round) % 2, r = isPenaltyEffect(t[0]) ? 1 : isPenaltyEffect(t[1]) ? 0 : s, a = e.passed + e.round;
			return n === "gun" ? t[r] = e.rate <= statCapFor(e, "rate") - 5 && a % 3 === 1 ? makeEffect("rate", "+", Math.min(18, statCapFor(e, "rate") - e.rate)) : e.rounds < statCapFor(e, "rounds") && a % 3 === 2 ? makeEffect("rounds", "+", 1) : makeEffect("force", "+", 22) : t[r] = e.soldiers < 8 ? makeEffect("men", "+", 4) : a % 3 === 1 && e.squadRounds < statCapFor(e, "squadRounds") ? makeEffect("squadRounds", "+", 1) : a % 3 === 2 ? makeEffect("squadRank", "+", 1) : makeEffect("squadPower", "+", 30), t;
		}
		cards(e, t) {
			let n = this.route;
			return n && !t.some((s) => talentByKey[s].path === n) && (t[0] = n === "gun" ? "moreForce" : e.soldiers < 8 ? "moreTeam" : "moreTeamHit"), t;
		}
		record() {
			return {
				path: this.path,
				picks: this.picks,
				casts: this.casts
			};
		}
		restore(e, t, n) {
			e && (this.path = e.path, this.picks = e.picks, this.casts = e.casts);
			this.earned = !!this.route && (n ? this.picks >= Qg : t > bc && this.picks >= bc);
			this.advance();
			!n && this.active && t === bc + 1 && (this.ready = .48);
		}
		advance() {
			this.wings = 0;
			this.ready = this.active ? 1.15 : 0;
			this.fired = -10;
		}
		tick(e, t) {
			let n = this.active;
			if (!n || (this.wings > 0 && (this.wings = Math.max(0, this.wings - t)), this.ready = Math.max(0, this.ready - t), this.ready > 0)) return;
			if (e.boss && (e.warning?.weapon?.ward || e.warning?.art && !e.warning.art.open)) {
				this.ready = .08;
				return;
			}
			let s = e.target(e.x, 6.1, .25);
			if (e.revision >= 791 && n === "gun" && e.boss) {
				if (e.bossGuard > 0) {
					this.ready = .12;
					return;
				}
				if (e.nodes) {
					let r;
					for (let a of e.enemies) a.kind === "node" && a.hp > 0 && a.d > 0 && a.d <= e.engagement + 1.72 && (!r || Math.abs(a.x - e.x) < Math.abs(r.x - e.x)) && (r = a);
					r && (s = r);
				} else e.boss.d <= e.engagement + 1.72 && (s = e.boss);
			}
			if (!s) {
				this.ready = .12;
				return;
			}
			if (this.fired = e.elapsed, this.casts++, this.ready = QM[n], this.aim = s.x, this.depth = s.d, this.from = e.x, n === "troop") {
				e.soldiers < 24 && e.recruit(Math.min(e.revision >= 791 ? 4 : 2, 24 - e.soldiers));
				this.wings = ew;
				for (let r = 1; r < e.men; r++) e.squads[r].cool = 0;
			} else {
				let r = e.engagement + 1.72, a = e.revision >= 791 ? e.primaryDamage() * e.gun.pellets * e.rounds * .46 / e.reload : 11 * e.power * e.mastery.strength.gun * (1 + .12 * e.levels.gun) * Math.sqrt(e.rounds), o = 1.12, c = (h) => {
					if (!e.live || h.hp <= 0 || h.kind === "block" || h.d < .1 || h.d > r) return;
					let f = this.from + (this.aim - this.from) * Math.min(1, h.d / Math.max(1, this.depth));
					Math.abs(f - h.x) >= o + h.r || (e.revision === 790 ? e.hit(h, a, false) : h.kind === "node" ? e.hit(h, Math.max(a, h.max * .1), false) : h.kind === "boss" ? e.hit(h, Math.max(a, h.max * .032), false, undefined, false, true) : e.hit(h, a, false));
				}, l = e.revision >= 791 && e.nodes > 0;
				for (let h of e.enemies) c(h);
				e.boss && !l && c(e.boss);
			}
		}
	};
	var z0 = [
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
	], { min: vc, max: yc, abs: ku, sin: _c, cos: eb, sign: tb, floor: floorFn } = Math, O0 = [
		"超频",
		"回盾",
		"补给",
		"削盾",
		"星核",
		"引爆"
	], Ru = class {
		constructor() {
			this.fork = new su();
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
		set(e, t) {
			if (this.fork.reward = 0, this.title = this.stageName = "", this.wins = 0, this.progress = this.hold = this.count = 0, e.round < 9) return;
			let n = e.round, s = floorFn((n - 9) / 2), r = z0.length, a = vc(r, s + 1);
			this.band = vc(8, floorFn(e.score / 5e6));
			let o = seededRng(e.seed ^ Math.imul(s + 1, 54301));
			this.primary = s < r ? s : (s * 7 + floorFn(s / r) * 3) % r;
			this.secondary = (this.primary + 1 + floorFn(o() * yc(1, a - 1))) % a;
			this.stageName = z0[this.primary][0];
			let c = [];
			for (let f = 1; f < t.gates.length - 1; f++) {
				let u = t.gates[f].time;
				t.gates[f + 1].time - u < 10 || t.incidents.some((d) => d.time > u - 2 && d.time < u + 10) || c.push(u);
			}
			let l = new Set(), h = vc(c.length, a, 2 + +(n >= 14) + +(n >= 24) + +(this.band >= 4));
			for (let f = 0; f < h; f++) {
				let u = floorFn((f + .26 + .39 * o()) * c.length / h), d = c[u] + .89, m = f === 0 ? this.primary : f === 1 ? this.secondary : (this.primary + 3 * f + n + floorFn(o() * a)) % a;
				for (; l.has(m);) m = (m + 1) % a;
				l.add(m);
				let g = (o() < .5 ? 1 : -1) * (n % 2 ? .9 : 1) * (3.6 + .57 * o()), x = (f + this.band + n + floorFn(o() * O0.length)) % O0.length;
				t.incidents.push({
					kind: 11 + m,
					time: d,
					end: d + 6.58,
					x: g,
					offer: x
				});
				let p = Math.ceil((31 + 1.7 * vc(42, n)) * (1 + n * 1.62 + .32 * n * n + .031 * n * n * n) * t.pace.unit);
				for (let y = 0; y < 3; y++) for (let v = 0; v < 8; v++) {
					let b = tb(g) * (y % 2 ? -1 : 1), _ = v / 7 - .5, S = m % 3 === 0 ? _ * 10.2 : m % 3 === 1 ? b * (1.72 + _ * 6.6) : b * (v % 2 ? 1 : -1) * (2.83 + _ * 4.7);
					t.queue.push({
						kind: y === 1 && v === 3 ? "tank" : m % 4 === 2 ? "drone" : "grunt",
						x: S,
						t: d + .16 + y * 1.71 + v * .072,
						d: 19.2 + ku(_) * 3.52,
						hp: p,
						speed: 8.75 + o() * 1.6,
						pattern: (s + f + y) % 4,
						phase: 6.28 * o(),
						aggressive: false,
						trait: y === 2 && v === 2 ? 9 : 0,
						drop: true
					});
				}
			}
			Yx(e, t, c);
			t.queue.sort((f, u) => f.t - u.t);
			t.incidents.sort((f, u) => f.time - u.time);
		}
		start(e, t) {
			if (t.kind === wa) {
				this.fork.begin();
				this.title = this.fork.title;
				this.target = -3.4;
				this.hot = true;
				return;
			}
			this.title = z0[t.kind - 11][0];
			this.progress = this.count = this.hold = this.chain = 0;
			this.need = 1;
			this.hot = true;
			this.target = t.x;
			this.radius = 1.26;
			this.last = e.t;
			this.startingKills = e.kills;
			this.reward = t.offer ?? 0;
			this.step(e, t);
		}
		step(e, t) {
			if (t.kind === wa) {
				this.fork.step(e, t);
				this.target = this.fork.target;
				this.title = e.incident ? this.fork.title : "";
				this.progress = this.fork.progress;
				return;
			}
			if (e.t >= t.end) {
				e.incident = undefined;
				this.title = "";
				return;
			}
			if (e.warning) return;
			let n = e.t - t.time, s = tb(t.x), r = t.kind - 11, a = e.round < 41 ? 0 : (floorFn((e.round - 41) / 2) + r) % 4, o = a === 1 ? t.x * (.83 + .21 * eb(n * 2.48)) : a === 2 ? s * (2.58 + .98 * _c(n * 1.63)) : t.x;
			this.radius = a === 3 ? 1.03 : 1.26;
			let c = yc(0, e.kills - this.startingKills);
			this.startingKills = e.kills;
			this.hot = true;
			let l = (f, u, d, m = .24) => {
				this.target = f;
				this.need = d;
				ku(e.x - f) < this.radius ? this.hold += simStep / u : this.hold = yc(0, this.hold - simStep * m);
				this.hold >= 1 && this.advance(e);
			}, h = (f, u, d) => {
				this.target = f;
				this.need = d;
				ku(e.x - f) < this.radius && (this.hold += c / u);
				this.hold >= .9999 && this.advance(e);
			};
			switch (r) {
				case 0:
					l(this.count ? -o : o, .39, 2);
					break;
				case 1:
					l(o * eb(.81 * n), 2.55, 1, .045);
					break;
				case 2:
					h(o * .68, 8, 1);
					break;
				case 3:
					l(this.count ? o : 0, this.count ? .21 : 1.14, 2);
					break;
				case 4:
					l((1 - this.count) * o, .38, 3);
					break;
				case 5:
					l(o * _c(n * .72 + .68 * _c(n * 1.6)), 2.29, 1, .03);
					break;
				case 6:
					h(this.count ? -o : o, 4, 2);
					break;
				case 7:
					l(this.count % 2 ? 0 : this.count ? -o : o, this.count % 2 ? .22 : .43, 4);
					break;
				case 8:
					this.hot = n % 1.32 > .46;
					this.target = (floorFn(n / 1.32) % 2 ? 1 : -1) * o;
					this.need = 3;
					this.hot && ku(this.target - e.x) < 1.3 && e.t - this.last > .91 && this.advance(e);
					break;
				case 9:
					l(this.count ? this.count === 1 ? o : -o : 0, this.count ? .24 : 1.2, 3);
					break;
				case 10:
					l((this.count ? -s : s) * (2.75 + _c(2.4 * n) * 1.9), .73, 2, .05);
					break;
				case 11:
					this.target = e.x;
					this.need = 14;
					c > 0 ? (this.count += c, this.last = e.t) : e.t - this.last > 1.7 && (this.count = 0);
					break;
				case 12:
					l(this.count === 1 ? -o : o, .35, 3);
					break;
				case 13:
					this.count ? l(0, .77, 2) : h(o * .6, 5, 2);
					break;
				case 14:
					l(this.count % 2 ? -4.68 * s : 4.68 * s, .36, 4);
					break;
				case 15:
					h(o * _c(n * .97), 7, 1);
					break;
			}
			if (this.progress = vc(1, (this.count + this.hold) / this.need), !(this.count < this.need)) {
				if (e.incident = undefined, this.wins++, this.credits++, e.late.completed++, e.charge(27), e.overdrive = yc(e.overdrive, 3.6), this.reward === 0 && (e.overdrive = yc(e.overdrive, 7.5)), this.reward === 1 && e.addArmor(2), this.reward === 2 && e.heal(Math.ceil(e.maxHP * .156)), this.reward === 3 && (e.late.bonus = true), this.reward === 4 && e.coreCount++, this.reward === 5 && (e.surgeCD = 0), e.late.tier >= 11 && (e.charge(100), e.surgeCD = 0), this.credits % 3 === 0 && (e.charge(100), e.surgeCD = 0, e.coreCount++), e.round >= 41 && t.offer !== undefined && t.end - e.t > 2.3) {
					let f = (r + 3 + floorFn(e.round / 2)) % 3, u = [
						0,
						2,
						3
					][f], d = {
						time: e.t,
						end: t.end,
						kind: 11 + u,
						x: -o
					};
					e.incident = d;
					this.start(e, d);
					this.reward = (e.round + r + 1) % 6;
					e.fx("rank", o, 4, 1, 1, 6750207, "追加任务 · " + this.title);
					return;
				}
				e.fx("rank", e.x, 3, 1, 1, 6488014, this.title + " · " + (this.credits % 3 === 0 ? "连胜 · 星核 + 支援" : O0[this.reward]));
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
	var Cu = class {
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
		insert(e, t, n) {
			if (e.hp <= 0 || e.kind === "block" || e.officer && e.mark < gateChance || e.d < -.31 || e.d - e.r - .201 > n) return;
			let s = e.r + .201, r = e.x - s + 11 | 0, a = e.x + s + 11 | 0, o = Math.max(0, e.d - s + 3 | 0), c = Math.min(51, e.d + s + 4 | 0);
			this.closest = Math.min(this.closest, e.d - s);
			this.high = Math.max(this.high, e.d + s + 1);
			for (let l = o; l <= c; l++) for (let h = r; h <= a; h++) {
				let f = ++this.active, u = (l << 5) + h;
				if (f >= this.links.length) {
					let d = new Uint16Array(f * 2), m = new Int32Array(f * 2);
					d.set(this.index);
					m.set(this.links);
					this.links = m;
					this.index = d;
				}
				this.index[f] = t;
				this.links[f] = this.first[u];
				this.first[u] = f;
			}
		}
		rebuild(e, t, n, s) {
			this.first.fill(0);
			this.active = 0;
			this.seeking = 0;
			this.closest = 1 / 0;
			this.high = -1 / 0;
			this.last = -1 / 0;
			t && this.insert(t, e.length, n + 1.08);
			for (let r = e.length - 1; r >= 0; r--) this.insert(e[r], r, n + 1.08);
			for (let r = 0; r < e.length; r++) {
				let a = e[r];
				if (a.hp <= 0 || a.kind === "block" || a.officer && a.mark < gateChance || a.d > n + 1.72) continue;
				let o = this.seeking++;
				this.targets[o] = a;
				this.last = Math.max(this.last, a.d);
				this.priority[o] = (a.kind === "node" ? 4 : a.elite ? 1 : 0) + (s && a.elite ? 4 : 0);
			}
		}
		firstHit(e, t) {
			return this.first[((t + 3 | 0) << 5) + (e + 11 | 0)];
		}
		next(e) {
			return this.links[e];
		}
		id(e) {
			return this.index[e];
		}
		seek(e, t, n) {
			let s = t - .32, r, a = 1 / 0;
			if (s <= this.last) for (let o = 0; o < this.seeking; o++) {
				let c = this.targets[o];
				if (c.d < s || c.hp <= 0) continue;
				let l = Math.abs(e - c.x);
				if (l > 10 + c.r) continue;
				let h = l * 1.52 + c.d * .48 - this.priority[o];
				h < a && (a = h, r = c);
			}
			return n && n.d >= t && (!r || r.d > n.d) && Math.abs(e - n.x) < 10 + n.r ? n : r;
		}
	};
	var tw = 4.5, iw = 1, nw = 3, Pu = class {
		constructor(e, t) {
			this.sign = e;
			this.name = t;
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
		reset(e, t) {
			this.hold = this.until = this.defeated = this.pressure = 0;
			this.flashUntil = e + 1.35;
			this.message = t;
		}
	}, jo = class {
		constructor(e) {
			this.sides = [new Pu(-1, "左"), new Pu(1, "右")];
			this.count = 0;
			this.rewards = 0;
			this.boostUntil = 0;
			this.quota = e === 1 ? 30 : e < 4 ? 60 : e < 7 ? 90 : 120;
			this.limit = 10 + Math.min(12, Math.floor((e - 1) / 2) * 3);
		}
		side(e) {
			return this.sides[e < 0 ? 0 : 1];
		}
		kill(e, t, n) {
			let s = this.side(e);
			return s.active ? s.defeated += t ? 3 : 1 : (s.pressure = Math.max(0, s.pressure - (t ? 3 : 1)), s.pressure === 0 && (s.streak = 0)), ++this.count < this.quota ? false : (this.count = 0, this.rewards++, this.boostUntil = n + 1.6, true);
		}
		leak(e, t, n) {
			let s = this.side(e);
			return s.active || (s.pressure = Math.min(this.limit, s.pressure + (t ? 3 : 1)), s.pressure < this.limit) ? false : (s.until = n + tw, s.hold = s.defeated = 0, s.flashUntil = 0, true);
		}
		tick(e, t, n) {
			if (!e.active) return 0;
			if (t * e.sign >= .6 && (e.hold += simStep), e.hold >= iw - 1e-8 || e.defeated >= nw) return e.reset(n, "守住"), e.streak = 0, 1;
			if (n >= e.until) {
				let s = 3 + 4 * e.streak;
				return e.reset(n, "失守"), e.streak = Math.min(e.streak + 1, 2), e.pressure = Math.ceil(this.limit * .5), -s;
			}
			return 0;
		}
	};
	function makeWave(i, e, t, n, s, r) {
		return {
			mode: i,
			unit: e,
			speed: t,
			boss: n,
			delay: s,
			warning: r
		};
	}
	var sw = makeWave("opening", .74, .935, .67, .46, .21), rw = makeWave("build", .86, .97, .96, .21, .12), Iu = makeWave("reward", .66, .94, .65, .39, .18), H0 = makeWave("build", 1.08, 1, 1.04, .12, .07), aw = makeWave("surge", 1.46, 1.06, 1.36, -.075, .02), ib = makeWave("surge", 1.54, 1.064, 1.57, -.09, 0), ow = makeWave("approach", 1.06, 1.018, 1.08, 0, 0), lw = makeWave("summit", 1.79, 1.088, 1.97, -.12, 0), cw = [
		Iu,
		H0,
		ib,
		Iu,
		H0,
		ib,
		Iu,
		H0,
		ow,
		lw
	];
	function nb(i) {
		if (i === 1) return sw;
		if (i === 2) return rw;
		if (i === 3) return aw;
		if (i === 6) return makeWave("build", 1.44, 1.026, 1.48, .07, .14);
		if (i === 7) return makeWave("surge", 1.69, 1.046, 1.72, -.03, .1);
		let e = i === 8 ? Iu : cw[(i - 1) % 10];
		if (i < 6) return e;
		let t = Math.min(1, Math.sqrt((i - 6) / 32)), n = e.mode === "surge" || e.mode === "summit", s = e.mode === "reward";
		return {
			...e,
			unit: e.unit * (1 + t * (n ? 1.18 : s ? .76 : 1)),
			boss: e.boss * (1 + t * (n ? 1.04 : s ? .69 : .88)),
			delay: e.delay - .16 * t
		};
	}
	var hw = 3.25, sb = [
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
	], fw = [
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
	function rb(i, e, t) {
		let n = Math.floor(e / 6) % 10, s = seededRng(i ^ Math.imul(t, 91373)), r = fw[n], a = nb(t), o = a.mode, c = o === "opening", l = o === "reward", h = o === "surge" || o === "summit", f = 7.58 + Math.min(2.85, t * .136), u = t <= 10 ? r.length : 20, d = Math.round((u - 1) * clamp((t - 2) / 8, 0, 1)), m = Array.from({ length: u }, (M, k) => ({ time: hw + (k + Math.floor(k * d / (u - 1))) * 5.91 })), g = Math.floor(u / 2), x = t === 1 ? 1 / 0 : t === 2 ? m[g].time : 0, p = [], y = [], v = Po(t), b = tx(t), _ = t >= 128 ? (Math.floor((t - 128) / 2) + i) % 10 : b, S = _ < 1 ? 0 : (t + Math.floor(i / 11)) % _, w = _ >= 0 ? 1 + (t + _ * 3 + i) % 7 : 0;
		for (let M = 0; M < u; M++) {
			let Ae = function(C, _e, Ee, He, Ie, vt = 0, be = false, Ke = 0, dt = 31.2) {
				let at = C === "block" ? 14 : 12.4, P = H ? Math.min(1.25, Ee * .3) : Math.min(3.22, Ee * .69), E = L && M === 0 && Ee < .4 ? 0 : k - (dt - at) / He + P;
				p.push({
					kind: C,
					t: Math.max(E, 0),
					x: clamp(_e * F, -5.72, 5.72),
					d: dt + Math.min(0, E) * He,
					speed: He,
					hp: Math.max(1, Math.round(Ne * Ie * (.96 + .08 * s()))),
					pattern: vt,
					aggressive: be,
					phase: s() * 6.283,
					trait: Ke
				});
			};
			var T = Ae;
			let k = m[M].time, I = M / (u - 1), B = M + 1 < u && m[M + 1].time - k > 8, D = p.length, L = t === 1 && M < 3, F = s() > .5 ? 1 : -1, q = r[(M + Math.floor((t - 1) / 10) + w * (M % 3 + 1)) % r.length], U = t === 2 && M >= g, J = t > 3 && o === "build" && M >= g, ie = h && (M >= 4 && M <= 6 || M >= 10 && M <= 12 || M >= u - 2), fe = l && (M < 4 || M % 5 === 3 || M === u - 2), ce = fe ? [
				1,
				5,
				7,
				2
			][M % 4] : h && (M === 7 || M === 13) ? 8 : q, Ne = v * a.unit * (U ? 1.19 + .26 * (M - g) / (u - g) : J ? 1.17 : 1) * ((c ? 4 : 9) + (c ? 21 : 15) * I + 69 * I ** 2) * (ce === 9 ? 1.14 : 1) * (ie ? 1.14 : fe ? .71 : 1), ut = ((L ? 7.1 : 8.4) + I * 1.87 + Math.min(2.7, .15 * (t - 1))) * a.speed * (U ? 1.046 : 1), j = t === 5 && M >= 11, H = j && M === u - 1, Z = H ? 3 : j && ce !== 8 ? 5 : L ? Math.max(4, 3 + M) : ce === 8 ? 2 : 4 + Number(fe || ie && (M % 2 === 0 || t >= 6)) + +(I > .17) + +(I > .65) + Math.min(3, Math.floor((t - 1) / 3)), he = H ? 5 : j && ce !== 8 ? 6 : L ? 3 + M : ce === 8 ? 4 : 4 + +(M > 3) + +(M > 10) + Math.min(3, Math.floor((t - 1) / 3));
			for (let C = 0; C < Z; C++) for (let _e = 0; _e < he; _e++) {
				let Ee = _e / (he - 1) * 2 - 1, He = 4.95 * Ee, Ie = C * 4.72 / Z, vt = ut, be = "grunt", Ke = 0, dt = 0, at = false;
				if (ce === 0 && (He = Ee * 4.55 + Math.sign(Ee) * .5, Ie += Math.abs(Ee) * .67), ce === 1 && (He = (_e % 2 ? 1 : -1) * (.87 + 1.12 * Math.floor(_e / 2)), Ie += _e * .126), ce === 2 && (He = Ee * 3.88, Ke = 1, Ie += _e * .078), ce === 3 && (be = "skitter", vt += 2.81, Ke = 2, Ie += s() * .46), ce === 4 && C % 3 === 0 && _e % 2 === 0 && (be = "tank"), ce === 5 && (Ie += _e % 2 * .38, Ke = +!C), ce === 6 && C % 2 === 0 && (be = "drone", Ke = 3, Ie += Math.abs(Ee) * .74), ce === 7) {
					if (C === 0 && Math.abs(Ee) < .36) continue;
					C % 2 && (be = "skitter");
				}
				if (ce === 9 && C === 0 && _e % 2 === 1 && (be = "tank"), !L && ce !== 8) {
					let E = _e === he >> 1;
					t >= 2 && (ce === 4 || ce === 1 || ce === 9) && C === 0 && _e % 2 === 0 && (be = "guard", dt = 1, Ke = 0);
					t >= 3 && C === 2 && (ce === 6 || n === 2) && _e % 3 === 0 && (be = "drone", Ke = 3, at = true);
					t >= 4 && ce === 7 && C === 1 && _e % 2 === 0 && (be = "tank", dt = 2, vt *= .83);
					t >= 5 && (M % 3 === 1 || n === 4 || n === 8) && C === 1 && E && (be = "drone", Ke = 3, dt = 3, vt *= .78);
					t >= 6 && (ce === 9 || ce === 6 && n === 5) && C === 0 && _e === he - 1 && (be = "drone", Ke = 3, dt = 4, vt *= .63, at = true);
					t >= 7 && (ce === 3 || n === 6) && C % 2 === 0 && _e % 3 === 1 && (be = "skitter", Ke = 2, dt = 5);
					t >= 8 && ce === 2 && C === 0 && _e % 2 === 1 && (be = "guard", Ke = 5, dt = 6);
					t >= 10 && M % 3 === 0 && C === 1 && E && (be = "tank", dt = 7, vt *= .52, Ke = 0);
					C === 0 && _e === 1 && (M % 2 === 0 || t > 2 || I > .49) && (at = true);
					(t >= 5 || I > .52) && C === Math.floor(Z / 2) && _e === he - 2 && (at = true);
				}
				if (dt || (be === "skitter" && _e % 2 === 0 || be === "grunt" && C % 3 === 1 && _e % 3 === 0 ? dt = 8 : be === "tank" || be === "grunt" && C % 4 === 0 && _e % 3 === 1 ? dt = 9 : (be === "drone" || be === "grunt" && C % 3 === 2 && _e % 3 === 2) && (dt = 10)), _ >= 0 && ce !== 8 && C === 1 && _e === (M % 2 ? he - 2 : 1)) {
					let E = M % 3 === 2 ? S : _;
					dt = 11 + E;
					be = E === 0 || E === 6 || E === 7 || E === 8 ? "drone" : E === 3 || E === 4 ? "skitter" : "tank";
					vt *= E === 2 || E === 7 ? .66 : E === 3 ? .87 : .84;
					at = E === 2 || E === 7 || E === 8;
					Ke = 0;
				}
				L ? (He = Ee * (1.22 + M * .42), Ie = C * (M === 0 ? 3.36 : 4.25) / Z + _e % 2 * .15) : fe ? (He *= .76, at = false) : c ? ((M === 8 || M === 12) && (He = (M === 8 ? -1 : 1) * (3.14 + Ee * 1.86)), at = at && M >= 5 && (M % 2 === 0 || M >= 11) && C === 0) : t === 2 ? at = U ? at || ce !== 8 && M % 3 === 2 && C === 1 && _e === he - 1 : at && M >= 2 && (C === 0 || M % 2 === 0) : l ? at = at && M % 2 === 0 : o === "build" ? at = at && (C === 0 || M % 3 === 1 || J) : ie && ce !== 8 && C === 1 && _e === he - 1 && (at = true);
				o === "summit" && ce !== 8 && M > 1 && C === Z - 1 && _e === 1 && (at = true);
				Ae(be, He, Ie, vt, (be === "tank" ? 2.37 : be === "skitter" ? .61 : be === "drone" ? .89 : be === "guard" ? 1.49 : 1) * (dt >= 11 ? 3.6 : dt === 7 ? 1.8 : L ? .75 : 1), Ke, at, dt, L && M === 0 ? 14 + C * 1.65 : L && M === 1 ? 22 + C % 2 * .86 : 30.5 + C % 2 * .86);
			}
			let Me = c ? M === 9 || M === 14 : l ? M === 6 || M === u - 3 || ce === 9 && !fe : ce === 9 || M === u - 2 || M === 6 || U && (M === g || M === g + 4) || t >= 4 && M % 5 === 2 || ie && M % 3 === 1;
			if (!L && Me && ce !== 8) {
				let C = _ >= 0 && (M % 2 === 0 || M === u - 2);
				Ae("elite", 0, .47, ut * .75, C ? 10.55 : 6.41, C ? 0 : 4, !c && !l || M >= u - 3, C ? 11 + _ : 0);
			}
			(ce === 8 || M === u - 2 || l && M === 2 || c && M === 3) && Ae("cache", 3, .8, f, 1.75);
			let Se = c ? M === 7 || M === 13 : t === 2 ? M === 4 || M === 10 || M === 15 : l ? !fe && M % 5 === 1 : o === "build" ? M % 3 === 1 : M % 3 === 1 || t > 5 && M % 2 === 0;
			if (!L && ce !== 8 && M > 2 && Se) {
				let C = c ? 0 : pickRandom([
					-4.35,
					-2.7,
					0,
					2.7,
					4.35
				], s);
				Ae("block", C, 1.16, f, 999999);
				(t >= 7 && !l && o !== "build" || t >= 6 && ie) && ce !== 3 && Ae("block", C >= 0 ? -3.42 : 3.42, 2.28, f, 999999);
			}
			if (B) {
				let C = p.length;
				for (let _e = D; _e < C; _e++) {
					let Ee = p[_e];
					Ee.kind === "block" || Ee.kind === "cache" || Ee.kind === "elite" || (_e - D) % 4 === 3 || p.push({
						...Ee,
						t: Ee.t + 5.91,
						x: clamp(-Ee.x * .91 + F * .41, -5.65, 5.65),
						pattern: Ee.pattern || ((_e - D) % 3 === 0 ? 1 : 0),
						hp: Math.ceil(Ee.hp * .89),
						aggressive: Ee.aggressive && !l
					});
				}
			}
			let $e = c ? M === 6 || M === 9 || M === 11 || M === 14 : t === 2 ? U ? M === g || M % 2 === 0 || M === u - 2 : M >= 3 && M % 3 === 0 : l ? M >= 4 && !fe && M % 3 === 2 : o === "build" ? M % 2 === 1 || t >= 5 && M % 4 === 2 : h ? M >= 2 && (ie || M % 2 === 1 || t >= 6) : M >= 1 && M % 3 !== 0;
			if (!L && M < u - 1 && (ce !== 8 || U) && $e) {
				y.push(k + .73);
				let C = t === 3 ? M === 5 || M === 6 || M === 9 || M === 11 || M === 12 || M === u - 2 : o === "summit" ? M >= 4 : ie && M % 4 !== 0;
				(h && C || U && M === g + 4 || J && (M % 4 === 2 || M === u - 2 || M % 5 === 3) || o === "approach" && M > g && M % 3 === 1) && y.push(k + 2.94);
				B && t >= 8 && (!l || M % 2 === 0) && y.push(k + 6.94);
			}
		}
		if (t >= 6) for (let M = 0; M < p.length; M++) {
			let k = p[M], I = m[u - 1].time + 2.05;
			if (k.t > I && (k.d += (k.t - I) * k.speed, k.t = I), !(k.kind === "cache" || k.kind === "block") && (k.kind === "elite" && (k.hp = Math.ceil(k.hp * (t < 10 ? 1.7 : 3.15))), k.kind === "elite" || M % 4 < (t < 8 ? 2 : 3))) {
				let B = m[u - 1].time + 1.55 - k.t, D = Math.max(0, Math.min(k.d - (20.4 + (.5 + .5 * Math.sin(k.phase)) * 2.95), B * k.speed));
				k.d -= D;
				k.t += D / k.speed;
			}
		}
		let A = Kx(i, t, v, a, m, p);
		if (t === 5) for (let M of p) {
			if (M.kind === "block" || M.kind === "cache") continue;
			let k = M.t / m[u - 1].time, I = M.kind === "tank" || M.kind === "elite" || M.kind === "guard";
			M.hp = Math.ceil(M.hp * (I ? 1.75 + 12.36 * k : 1.01 + 5.35 * k) * (1 + 4.48 * clamp((k - .58) / .35, 0, 1)));
		}
		return {
			incidents: A,
			pace: a,
			gates: m,
			queue: p.sort((M, k) => M.t - k.t),
			bossAt: m[u - 1].time + 1.55,
			pressureAt: x,
			scroll: f,
			raids: y,
			chapter: b,
			invader: _,
			crew: _ < 0 ? sb[n][0] : xa[_].name + " · " + sb[n][0]
		};
	}
	function V0(i, e) {
		let t = 20 + Math.min(23, 9 + Math.floor(e / 3)), n = -1, s = 0;
		for (let r of i.queue) {
			if (r.kind === "cache" || r.kind === "block" || r.drop || r.speed <= 0 || (r.trait || 0) >= 21) continue;
			e >= 6 && e <= 8 && r.kind !== "elite" && (r.hp = Math.ceil(r.hp * 2.1));
			let a = r.t - n;
			a > 1.85 ? s = Math.min(.91, (a - 1.85) * .54) : s = Math.max(0, s - a * .5);
			n = r.t;
			let o = t + 2.2 + r.speed * (.63 + .12 * Math.cos(r.phase)), c = Math.max(.52, (o - r.d) / r.speed), l = Math.max(0, r.t - c);
			r.d = Math.max(r.d + (r.t - l) * r.speed, e === 1 ? 21.2 : Math.min(o, t + 6));
			r.t = Math.max(0, l - s);
		}
		return i.queue.sort((r, a) => r.t - a.t), i;
	}
	var makeBeat = (i, e, t, n, s) => ({
		name: i,
		beats: e,
		seals: t,
		motion: n,
		trim: s
	}), Mc = [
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
	], uw = new Set(Mc.map((i) => i.beats.replace(/H/g, "h").replace(/L/g, "l").replace(/R/g, "r"))), dw = [
		-4.23,
		-2.11,
		0,
		2.11,
		4.23
	];
	function pw(i) {
		if (i <= 33) return Mc[i - 9];
		let e = getBoss(i), t = "ABCDEabcde01234", n = "ABCDElbhdrvwxyz", s = 17;
		for (let c of e.road) s = Math.imul(s, 31) + c.charCodeAt(0) >>> 0;
		let r = s % 10, a = Array.from(e.road.slice(0, 3), (c, l) => {
			let h = Math.max(0, n.indexOf(c));
			return t[(h + (l === 1 ? 7 : 2) + r) % 15];
		}).join(""), o = Array.from(e.road, (c) => c === "T" ? "T" : n[(n.indexOf(c) + 6) % 15]).join("");
		return makeBeat("星阵 · " + e.skill, uw.has(o) ? o + "O" : o, a, r, Mc[e.motif].trim);
	}
	var Du = class {
		constructor() {
			this.profile = Mc[0];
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
			this.profile = e >= 9 ? pw(e) : Mc[0];
			this.active = this.exposed = this.replies = this.heat = 0;
		}
		absorb(e, t, n, s = 1) {
			if (this.exposed > 0 || e < 9) return t;
			let r = t / n, a = Math.max(0, this.heat - .115), o = r / (1 + a * (31 + a * 345) + Math.max(0, r - .06) * 2.8);
			return this.heat = Math.min(.77, this.heat + o / s), o * n;
		}
		followup(e, t) {
			let n = this.profile, s = x2(n.beats, e.x, getBoss(e.round).motif, t);
			for (let r = s; r; r = r.next) r.pursuit = n.name;
			return s;
		}
		invite(e, t) {
			!e.boss || e.round < 9 || t.style === undefined || t.pursuit || t.next || t.weather !== undefined || (this.index = 0, this.axis = e.half ? -1 : 1, this.elapsed = this.hold = this.progress = 0, this.left = this.active = 1.28 + this.profile.seals.length * .73, e.bossWait = Math.max(e.bossWait, this.left + .22), e.hazards.length = 0, e.late.weak = undefined, this.aim());
		}
		aim() {
			let e = this.profile.seals.charCodeAt(this.index), t = e < 65, n = e >= 97, s = e - (t ? 48 : n ? 97 : 65);
			this.target = this.axis * clamp(dw[s] + (t ? 1.34 * Math.sin(this.elapsed * 2.27) : 0), -4.87, 4.87);
			this.goal = t ? .56 : n ? .39 : .065;
		}
		step(e, t) {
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
			let n = this.target;
			if (this.hold = this.progress = 0, ++this.index < this.profile.seals.length) {
				this.aim();
				e.fx("loot", n, 3, .7, .87, 5308374);
				return;
			}
			this.active = 0;
			this.exposed = 1.74;
			this.heat = 0;
			this.replies++;
			e.charge(16);
			e.overdrive = Math.max(e.overdrive, 1.74);
			let s = e.enemies.find((r) => r.kind === "node" && r.hp > 0) ?? t;
			e.fx("crack", s.x, s.d, s.y, 1.61, 5046223, "反制破甲");
			e.fx("shock", s.x, s.d, s.y, 2.51, 5046223, "反制破甲");
			e.fx("graze", e.x, 3, 1.1, 1, 5570529, "破甲 · 超频");
			e.hit(s, s.max * (s === t ? .075 : .38), false);
		}
		move(e, t, n) {
			let s = e.age * (n ? 1.16 : 1), r = Math.sin(s), a = Math.cos(s), o = 0, c = 0;
			switch (this.profile.motion) {
				case 0:
					o = 3.1 * Math.sin(.82 * s);
					c = 1.46 * a;
					break;
				case 1:
					o = 3.56 * Math.tanh(2 * Math.sin(s * 1.35));
					c = .63 * r;
					break;
				case 2:
					o = 3.94 * r;
					c = 1.88 * Math.sin(2 * s);
					break;
				case 3:
					o = 3.75 * Math.tanh(3.8 * Math.cos(.87 * s));
					c = 1.48 * Math.cos(s * 1.74);
					break;
				case 4:
					o = -3.36 * Math.sin(.74 * s);
					c = 1.37 * Math.abs(r) - .81;
					break;
				case 5:
					o = 2.56 * r + Math.sin(2.86 * s);
					c = 1.37 * a;
					break;
				case 6:
					o = 3.24 * Math.cos(s * .73);
					c = -2.21 * Math.pow(.5 + .5 * r, 4);
					break;
				case 7:
					o = 1.89 * Math.sin(s * .62);
					c = 2 * Math.sin(s * .41);
					break;
				case 8:
					o = 3.11 * Math.sin(1.35 * s) * a;
					c = 1.61 * Math.cos(s * 2.15);
					break;
				default:
					o = 2.64 * a + .83 * Math.cos(s * .47);
					c = 1.92 * r;
			}
			let l = Math.min(1, e.age);
			e.x = o * (t ? .58 : 1) * l;
			e.d += c * l;
		}
	};
	var ab = {
		P: ["追影钉刺", 6],
		S: ["蛇潮移隙", 2],
		C: ["断轨炮台", 3],
		M: ["镜面夹击", 4],
		F: ["蜂巢合闸", 5],
		L: ["双极接力", 13],
		R: ["回溯雷区", 8]
	}, mw = [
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
	], Lu = "PSCMFLR";
	function xw(i, e) {
		let t = getBoss(i), n = i < 12 ? 1 : i < 30 ? 2 : i < 50 ? 3 : i < 80 ? 4 : 5, s = Math.min(5, n + +(e > 0 && i >= 15)), r = e ? t.final : t.road, a = mw[i - 10]?.[e % 2] || "", o = 0;
		for (; a.length < s;) {
			let l = ((r.charCodeAt(o % r.length) || t.motif) + t.motif * 5 + i * 3 + e + o * 11) % Lu.length;
			Lu[l] === a[a.length - 1] && (l = (l + 1) % Lu.length);
			a += Lu[l];
			o++;
		}
		return a.slice(0, s);
	}
	function wc(i, e) {
		i.radius = 2.25;
		let t = i.radius, n = 1.34 + t, s = i.spots;
		s.length = 2;
		s[0] = e - n;
		s[1] = e + n;
		s[0] - t > -5.65 && s.push(s[0] - 2 * t + .04);
		s[1] + t < 5.65 && s.push(s[1] + 2 * t - .04);
		i.safe = e;
	}
	function Bu(i, e) {
		i.safe = bestLaneSpot(i.spots, i.radius, e);
	}
	function gw(i, e, t, n) {
		let s = e > .42 ? -1 : e < -.42 ? 1 : n, r = s * (i === "S" ? 3.55 : 3.86), a = i === "L" ? 2.64 : i === "S" ? 2.34 : i === "F" || i === "P" ? 2.06 : 1.84, o = {
			kind: i,
			from: e,
			to: r,
			origin: t,
			locked: true,
			progress: 0,
			open: false,
			riposte: false
		}, c = {
			art: o,
			spots: [],
			style: ab[i][1],
			pursuit: ab[i][0],
			time: a,
			ttl: a,
			radius: 1.72,
			power: 7,
			heavy: true
		};
		switch (i) {
			case "P":
				c.tracking = .71;
				c.spots = [clamp(e, -4.45, 4.45)];
				c.radius = 2.03;
				Bu(c, e);
				break;
			case "S":
				o.from = -r * .76;
				o.locked = false;
				wc(c, o.from);
				break;
			case "C":
				wc(c, r);
				break;
			case "M": {
				let l = Math.max(.85, Math.abs(e));
				c.spots = [-l, l];
				c.radius = 1.69;
				Bu(c, e);
				break;
			}
			case "F":
				c.spots = [
					-5.45,
					0,
					5.45
				];
				c.radius = 1.57;
				c.safe = -s * 2.72;
				o.locked = false;
				break;
			case "L":
				c.star = -s * 2.6;
				wc(c, r);
				break;
			case "R":
				c.spots = [e];
				Math.abs(t - e) > 1.42 ? c.spots.push(t) : c.spots.push(e > 0 ? -3.41 : 3.41);
				c.radius = 1.71;
				Bu(c, e);
				break;
		}
		return c;
	}
	var Fu = class {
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
			let t = !this.opening, n = e.half && !this.second && e.bossPhase > 0;
			if (!t && e.bossWait > 0 && !n) return false;
			if (this.cursor >= this.sequence.length) {
				if (!t && !n && (!this.second || e.bossPhase < this.rotate)) return false;
				this.sequence = xw(e.round, this.cycle++);
				this.cursor = 0;
				this.counter = false;
				t ? (this.opening = true, this.previous = e.x) : (this.second = true, this.rotate = e.bossPhase + 2);
			}
			let s = (e.round + this.cursor + this.cycle) % 2 ? 1 : -1, r = this.sequence[this.cursor++], a = gw(r, e.x, r === "R" ? this.recorded : this.previous, s);
			return this.previous = e.x, a.step = this.cursor, a.total = this.sequence.length, this.counter && this.cursor === this.sequence.length && (a.art.riposte = true, a.pursuit = "反扑 · " + a.pursuit), e.warning = a, e.hazards.length = 0, e.late.weak = undefined, e.bossWait = a.time + .23, e.fx("alarm", e.x, 0, 2, 1, 16741455, a.pursuit), true;
		}
		finish(e, t) {
			if (e.round >= 20 && t && !t.open && !this.counter) {
				let n = t.kind === "R" ? "M" : "R";
				this.sequence += this.sequence.endsWith(n) ? "P" : n;
				this.counter = true;
			}
			e.bossWait = this.cursor < this.sequence.length ? .21 : .52;
		}
		step(e, t) {
			let n = t.art, s = t.time - t.ttl;
			if (n.kind === "S" && !n.locked) {
				let o = clamp((s - .18) / 1.18, 0, 1);
				wc(t, n.from + (n.to - n.from) * o * o * (3 - 2 * o));
				n.locked = o >= 1;
			}
			if (n.kind === "F" && !n.locked && (t.safe = (e.x < 0 ? -1 : 1) * 2.72, s >= .85 && (n.locked = true, n.to = t.safe, wc(t, n.to))), t.tracking) {
				s > .24 && Math.abs(n.origin - t.spots[0]) > 2.1 && (t.spots[1] = n.origin);
				Bu(t, e.x);
				return;
			}
			if (n.open || !n.locked || t.star !== undefined && !t.touched) return;
			let r = Math.abs(e.x - t.safe) < 1.03 && !t.spots.some((o) => Math.abs(o - e.x) < t.radius), a = n.kind === "C" ? .52 : .32;
			if (n.progress = r ? Math.min(1, n.progress + simStep / a) : 0, !(n.progress < 1)) {
				if (n.open = true, n.kind === "C") {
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
	var bw = [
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
	function lb(i, e) {
		let t = seededRng(i.seed ^ Math.imul(i.round, 1563025) ^ Math.imul(e, 2654435761)), n = i.round < 4 ? (seededRng(i.seed ^ 4749869)() - .5) * .22 * (4 - i.round) / 3 : 0;
		return clamp(t() + n, 0, .99999999);
	}
	function Nu(i) {
		return i.round <= 2 ? 0 : i.round <= 5 ? 1 : i.round <= 10 ? 2 : 3;
	}
	function cb(i) {
		return i.rules === 790 ? [
			18,
			11,
			7,
			5
		][Nu(i)] : 25;
	}
	function hb(i) {
		return i.rules === 790 ? [
			20,
			14,
			10,
			8
		][Nu(i)] : 20;
	}
	function Fr(i, e, t, n, s = false) {
		let r = Nu(i), a = lb(i, n), o = (c, l) => c + Math.floor(a * (l - c + 1));
		if (!r) return Uu(i, e, t, n);
		if (e === "force" || e === "squadPower") {
			let l = e === "squadPower" ? [
				0,
				o(10, 19),
				o(7, 14),
				o(5, 10)
			][r] : [
				0,
				o(8, 15),
				o(5, 10),
				o(3, 7)
			][r];
			return s ? l + Math.ceil(l * .55) : l;
		}
		if (e === "rate") return [
			0,
			o(10, 17),
			o(7, 13),
			o(5, 10)
		][r] + (s ? 4 : 0);
		if (e === "men") return [
			0,
			o(3, 5),
			o(2, 4),
			o(2, 3)
		][r] + (s ? 2 : 0);
		if (e === "maxHP") {
			let c = [
				0,
				o(12, 19),
				o(9, 15),
				o(6, 12)
			][r] * (s ? 2 : 1);
			return Math.max(3, Math.round(c / (1 + Math.max(0, i.maxHP - 500) / 640)));
		}
		return e === "reach" ? Math.min(t, o(1, r === 1 ? 3 : 2) + (s ? 1 : 0)) : e === "armor" && t > 1 ? a < .78 ? 1 : 2 : e === "hp" ? s ? o(42, 66) : o(19, 32) : t;
	}
	function W0(i, e) {
		let t = statCapFor(i, "rate") - i.rate;
		return t <= e + 4 ? t : Math.min(e, t - 5);
	}
	function G0(i, e) {
		let t = seededRng(i.seed ^ Math.imul(i.round, 11987) ^ Math.imul(i.passed + 1, 45991) ^ e), n = [];
		if (i.rounds < statCapFor(i, "rounds") && n.push(makeEffect("rounds", "+", 1)), i.rate <= statCapFor(i, "rate") - 5) {
			let r = makeEffect("rate", "+", W0(i, Fr(i, "rate", 20, e)));
			n.push(r);
			i.round > 2 && n.push(r);
		}
		i.effect < statCapFor(i, "effect") && n.push(makeEffect("effect", "+", 1));
		i.engagement < bossCountCap(i) && i.reach < statCapFor(i, "reach") && n.push(makeEffect("reach", "+", Math.min(bossCountCap(i) - i.engagement, statCapFor(i, "reach") - i.reach, 2)));
		let s = t() < .5 ? slotCatalog.ammo : slotCatalog.gun;
		return n.push(s[Math.floor(t() * s.length)]), n[Math.floor(t() * n.length)];
	}
	function fb(i, e) {
		let t = Nu(i), n = [
			3,
			4,
			5,
			6
		][t], s = seededRng(i.seed ^ Math.imul(8179, i.round))(), r = (i.passed + Math.floor(s * n)) % n === 0, a = false;
		for (let o = 0; o < 2; o++) {
			let c = e[o], l = i.passed * 2 + o + 217;
			if (!("field" in c)) continue;
			let h = c.field;
			if (h === "force") {
				if (i.round > 1 && !r || a) {
					e[o] = G0(i, l);
					continue;
				}
				a = true;
				t && (e[o] = makeEffect(h, c.op, Fr(i, h, 25, l)));
			} else h === "rate" ? e[o] = i.rate > statCapFor(i, "rate") - 5 ? G0(i, l) : makeEffect("rate", "+", W0(i, t ? Fr(i, h, 20, l) : Math.max(5, c.n))) : t && (h === "squadPower" || h === "men" && c.op === "+") ? e[o] = makeEffect(h, "+", Fr(i, h, c.n, l)) : t && h === "men" && i.soldiers >= 12 && c.op === "×" && (e[o] = makeEffect("men", "+", Fr(i, h, 4, l)));
		}
		return e;
	}
	function Uu(i, e, t, n) {
		let s = lb(i, n), r = bw[Math.min(8, i.round - 1)], a = (o, c) => o + Math.floor(s * (c - o + 1));
		if (e === "men" && i.round === 1 && i.passed === 0 && n === 1) return a(1, 6);
		if (e === "rate" && i.round === 1 && i.passed === 1 && n === 3) return a(15, 30);
		if (e === "rounds") return t === 1 && i.round <= 2 && s > .954 ? 2 : t;
		if (e === "reach") {
			let o = i.round === 1 ? 2 : i.round <= 5 ? 1 : 0;
			return a(Math.max(1, t - o), t + o);
		}
		if (e === "men" || e === "rate" || e === "force" || e === "squadPower" || e === "maxHP" || e === "hp") {
			let o = e === "men" ? Math.min(3, t * .59) : e === "rate" ? t * .32 : t * .31, c = Math.min(t - 1, Math.round(o * r));
			return a(t - c, t + c);
		}
		return t;
	}
	function ub(i, e) {
		return e === "men" ? 1 / 0 : e === "hp" ? Math.max(0, i.maxHP - i.hp) : e === "reach" ? Math.min(statCapFor(i, "reach") - i.reach, bossCountCap(i) - i.engagement) : Math.max(0, statCapFor(i, e) - i[e]);
	}
	function ob(i, e, t) {
		if (!("field" in e) || e.op !== "+") return e;
		let n = e.field, s = 1 + i.passed * 2 + t, r = i.rules === 790 ? Fr(i, n, e.n, s) : Uu(i, n, e.n, s), a = Math.min(r, ub(i, n));
		return a > 0 ? a === e.n ? e : makeEffect(n, "+", a) : n === "hp" || n === "maxHP" ? makeEffect("maxHP", "+", 12) : n === "armor" ? makeEffect("shell", "+", 1) : n === "squadRounds" ? makeEffect("squadPower", "+", 19) : i.rules === 790 ? n === "squadRank" || n === "squadPower" ? makeEffect("men", "+", 3) : n === "shell" || n === "mount" || n === "companion" || n === "supply" ? makeEffect("maxHP", "+", 10) : G0(i, s) : makeEffect("force", "+", 18);
	}
	function db(i, e) {
		return [ob(i, e[0], 0), ob(i, e[1], 1)];
	}
	var vw = new Set([
		"swiftPet",
		"swiftMech",
		"swiftSide",
		"fastAir"
	]);
	function pb(i, e) {
		let t = 5333362;
		for (let o = 0; o < e.key.length; o++) t = Math.imul(t ^ e.key.charCodeAt(o), 16777619);
		t ^= Math.imul(i.rerolls + 1, 271363);
		let n = e.stat, s = e.amount || 0;
		n && s > 0 && (i.rules === 790 ? (s = Fr(i, n, s, t, true), n === "rate" && (s = W0(i, s))) : e.key !== "bulkLife" && n !== "rounds" && (s = Uu(i, n, s, t)), s = Math.min(s, ub(i, n)));
		let r = vw.has(e.key) ? (i.rules === 790 ? Fr : Uu)(i, "rate", 25, t ^ 4174100) : 0, a = e.name;
		return n && s !== e.amount && e.key !== "bulkLife" && (a = a.replace(/\d+/, String(s))), {
			amount: s,
			haste: r,
			name: a
		};
	}
