	/* ===== 模块 main/06-online.js：活动窗口、排行榜/回放联网、存档 ===== */
	var IA = Date.parse("2026-12-16T01:52:00+08:00"), Jl = Date.parse("2026-12-16T08:00:00+08:00"), eventStart2 = Date.parse("2026-12-21T21:32:00+08:00"), eventEnd2 = Date.parse("2026-12-22T08:00:00+08:00"), LA = 30 * 864e5, Nv = Jl + LA, Xl = Date.parse("2026-12-16T08:55:47+08:00"), eventStart = Date.parse("2026-12-17T08:00:00+08:00"), FA = (t) => t >= IA && t < Jl ? Jl : t >= Xl && t < eventStart ? eventStart : 0, Yl = [
		"rounds",
		"life",
		"force",
		"armor",
		"charge"
	], qa = (t) => t.startsWith("m1.") || t.startsWith("m2.") || t.startsWith("m3.");
	async function Zl(t, e) {
		let s = "gatefront/dec16/7.5.1/" + t + "/" + e; if (globalThis.crypto && crypto.subtle && crypto.subtle.digest) { let i = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return 1 + new DataView(i).getUint32(0) % 2147483646; } let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return 1 + (h >>> 0) % 2147483646;
	}
	async function Tu(t, e, s) {
		if (!FA(s)) throw Error("Outside maintenance");
		let i = "m3." + s + "." + Yl.map((n) => e[n]).join(""), r = await Zl(t, i);
		return {
			seed: r,
			proof: i + "." + r
		};
	}
	var Yr = Date.parse("2026-12-17T10:20:00+08:00"), isPacketTag = (t) => t.startsWith("p1.") || t.startsWith("p2.") || t.startsWith("p3.") || t.startsWith("p4.") || t.startsWith("p5.") || t.startsWith("p6.") || t.startsWith("p7.") || t.startsWith("p8.") || t.startsWith("p9.");
	async function Su(t, e, s, i = 795) {
		if (s < Yr) throw Error("Visitor challenge not active");
		let r = (i === 795 ? "p9." : i === 797 ? "p8." : i === 796 ? "p7." : i === 794 ? "p6." : i === 793 ? "p5." : i === 792 ? "p4." : i === 791 ? "p3." : i === 790 ? "p2." : "p1.") + s + "." + Yl.map((a) => e[a]).join(""), n = await Zl(t, r);
		return {
			seed: n,
			proof: r + "." + n
		};
	}
	async function Ru(t, e, s) {
		if (!Number.isSafeInteger(s) || s < eventStart2 || s >= eventEnd2) throw Error("Outside recovery window");
		let i = "m4." + s + "." + Yl.map((n) => e[n]).join(""), r = await Zl(t, i);
		return {
			seed: r,
			proof: i + "." + r
		};
	}
	var _l = {
		all: [
			[
				"在**",
				63654584,
				275696,
				113,
				"gun+troop"
			],
			[
				"g**",
				50139960,
				232421,
				90,
				"gun+troop"
			],
			[
				"你**",
				49190847,
				216464,
				90,
				"gun+troop"
			],
			[
				"片**",
				48366319,
				209758,
				86,
				"gun+side"
			],
			[
				"饶**",
				46000173,
				205794,
				84,
				"gun+side"
			],
			[
				"熊**",
				44060199,
				193794,
				79,
				"gun+life"
			],
			[
				"奔**",
				43741200,
				188669,
				77,
				"gun+life"
			],
			[
				"死**",
				43103605,
				189497,
				77,
				"gun"
			],
			[
				"i**",
				41846042,
				192316,
				76,
				"gun"
			],
			[
				"3**",
				41715154,
				180590,
				75,
				"troop+gun"
			],
			[
				"Y**",
				41321179,
				181443,
				76,
				"gun+troop"
			],
			[
				"Y**",
				38856650,
				168378,
				70,
				"troop+gun"
			],
			[
				"牛**",
				34036981,
				148793,
				62,
				"side"
			],
			[
				"冯**",
				33878540,
				146664,
				63,
				"troop+gun"
			],
			[
				"捂**",
				33093545,
				164968,
				61,
				"gun+side"
			],
			[
				"九**",
				32802147,
				145168,
				61,
				"gun+troop"
			],
			[
				"茶**",
				32607720,
				154827,
				62,
				"gun+troop"
			],
			[
				"咩**",
				32240434,
				146659,
				62,
				"gun+side"
			],
			[
				"r**",
				31618864,
				152170,
				64,
				"gun+troop"
			],
			[
				"x**",
				31275087,
				133459,
				57,
				"troop"
			],
			[
				"s**",
				30697517,
				154646,
				61,
				"gun+pet"
			],
			[
				"灵**",
				30194957,
				129433,
				56,
				"gun+troop"
			],
			[
				"瑞**",
				30048061,
				131285,
				54,
				"gun"
			],
			[
				"h**",
				29302739,
				129824,
				53,
				"troop+gun"
			],
			[
				"y**",
				29206410,
				128010,
				55,
				"gun+troop"
			],
			[
				"你**",
				27954152,
				133310,
				52,
				"gun+troop"
			],
			[
				"有**",
				27519044,
				125969,
				52,
				"pet"
			],
			[
				"胡**",
				27485608,
				125508,
				52,
				"gun"
			],
			[
				"炸**",
				27330967,
				125374,
				54,
				"gun+troop"
			],
			[
				"李**",
				27237997,
				125100,
				52,
				"gun"
			],
			[
				"E**",
				26911599,
				126229,
				51,
				"gun+pet"
			],
			[
				"顾**",
				26545865,
				122496,
				50,
				"gun+troop"
			],
			[
				"起**",
				25840315,
				114883,
				48,
				"gun+troop"
			],
			[
				"灬**",
				25602048,
				120605,
				49,
				"gun+troop"
			],
			[
				"T**",
				25383094,
				117532,
				48,
				"gun"
			],
			[
				"L**",
				25178561,
				116944,
				48,
				"gun"
			],
			[
				"大**",
				25067638,
				111489,
				47,
				"gun+troop"
			],
			[
				"z**",
				25034772,
				111318,
				47,
				"troop"
			],
			[
				"要**",
				24656003,
				114828,
				49,
				"gun+pet"
			],
			[
				"无**",
				24365688,
				121143,
				47,
				"gun+troop"
			],
			[
				"1**",
				23752135,
				107383,
				45,
				"troop+gun"
			],
			[
				"强**",
				23711272,
				106049,
				46,
				"gun+troop"
			],
			[
				"急**",
				23499052,
				103572,
				44,
				"gun"
			],
			[
				"大**",
				23303848,
				102483,
				44,
				"troop+pet"
			],
			[
				"你**",
				22966002,
				111644,
				46,
				"gun"
			],
			[
				"仁**",
				22846842,
				111610,
				46,
				"gun+troop"
			],
			[
				"王**",
				22147029,
				118208,
				45,
				"gun+troop"
			],
			[
				"し**",
				22131662,
				113883,
				47,
				"pet+troop"
			],
			[
				"W**",
				22089296,
				104285,
				44,
				"troop+life"
			],
			[
				"菜**",
				22038103,
				101194,
				43,
				"gun+troop"
			]
		],
		week: [
			[
				"瑞**",
				30048061,
				131285,
				54,
				"gun"
			],
			[
				"灬**",
				25602048,
				120605,
				49,
				"gun+troop"
			],
			[
				"T**",
				25383094,
				117532,
				48,
				"gun"
			],
			[
				"z**",
				25034772,
				111318,
				47,
				"troop"
			],
			[
				"x**",
				20295509,
				91719,
				40,
				"troop+pet"
			],
			[
				"伐**",
				19567304,
				85309,
				38,
				"troop+gun"
			],
			[
				"夜**",
				19379150,
				99296,
				41,
				"troop+life"
			],
			[
				"爱**",
				18756801,
				98223,
				39,
				"gun+troop"
			],
			[
				"珠**",
				18123836,
				88678,
				37,
				"gun+troop"
			],
			[
				"哈**",
				17660290,
				87459,
				36,
				"gun+troop"
			],
			[
				"A**",
				17585949,
				88493,
				37,
				"gun+support"
			],
			[
				"鱼**",
				16027272,
				81010,
				33,
				"gun+troop"
			],
			[
				"s**",
				15918041,
				78447,
				33,
				"troop+gun"
			],
			[
				"新**",
				15857118,
				81069,
				33,
				"troop+gun"
			],
			[
				"栗**",
				15390396,
				77027,
				32,
				"gun+side"
			],
			[
				"夕**",
				15346715,
				74190,
				32,
				"troop+gun"
			],
			[
				"1**",
				15311016,
				69950,
				32,
				"troop+pet"
			],
			[
				"鳄**",
				14958184,
				79309,
				32,
				"gun+troop"
			],
			[
				"C**",
				14064889,
				67959,
				30,
				"troop+gun"
			],
			[
				"威**",
				13961130,
				68413,
				30,
				"gun+troop"
			],
			[
				"L**",
				13770453,
				65559,
				29,
				"gun+side"
			],
			[
				"形**",
				13735026,
				67647,
				30,
				"side+pet"
			],
			[
				"g**",
				13639298,
				68317,
				30,
				"side+gun"
			],
			[
				"y**",
				13613258,
				64999,
				29,
				"gun+troop"
			],
			[
				"十**",
				13575866,
				70845,
				29,
				"gun+troop"
			],
			[
				"不**",
				13341755,
				67383,
				29,
				"troop+gun"
			],
			[
				"八**",
				12654371,
				65312,
				27,
				"gun+troop"
			],
			[
				"Q**",
				12601767,
				59380,
				27,
				"troop+gun"
			],
			[
				"恋**",
				12399264,
				58239,
				27,
				"pet+gun"
			],
			[
				"y**",
				11864938,
				65825,
				28,
				"support+gun"
			],
			[
				"L**",
				11864607,
				55987,
				26,
				"troop+gun"
			],
			[
				"M**",
				11776917,
				60756,
				26,
				"gun+side"
			],
			[
				"猫**",
				11764881,
				58237,
				26,
				"gun+troop"
			],
			[
				"A**",
				11709229,
				54562,
				26,
				"troop"
			],
			[
				"x**",
				11687228,
				57452,
				26,
				"troop+gun"
			],
			[
				"秋**",
				11575675,
				58372,
				25,
				"gun+troop"
			],
			[
				"蒸**",
				11530263,
				59244,
				26,
				"gun+troop"
			],
			[
				"J**",
				11393930,
				52810,
				25,
				"troop+gun"
			],
			[
				"欧**",
				11262933,
				55921,
				25,
				"troop+gun"
			],
			[
				"大**",
				10854403,
				53833,
				24,
				"gun+troop"
			],
			[
				"阿**",
				10824169,
				57944,
				25,
				"gun+troop"
			],
			[
				"H**",
				10676511,
				51481,
				24,
				"troop+gun"
			],
			[
				"酒**",
				10675628,
				51214,
				24,
				"gun"
			],
			[
				"w**",
				10656478,
				50689,
				24,
				"gun"
			],
			[
				"s**",
				10570876,
				50738,
				24,
				"gun"
			],
			[
				"W**",
				10317325,
				54517,
				23,
				"gun+troop"
			],
			[
				"饶**",
				10259634,
				54016,
				24,
				"gun+side"
			],
			[
				"云**",
				10127782,
				52643,
				24,
				"gun+life"
			],
			[
				"定**",
				10115389,
				47377,
				23,
				"troop"
			],
			[
				"铃**",
				10079030,
				47100,
				23,
				"troop"
			]
		],
		at: 1797935659e3,
		period: 2973
	};
	var $l = _l, _r = _l.at, Ka = (t) => Math.floor((t + 8 * 36e5 + 3 * 864e5) / 6048e5), Va = (t) => "gatefront.public." + (t ? Ka(Date.now()) : 0);
	function eventWindowEnd() {
		if (typeof location > "u" || location.hostname !== "") return 0;
		let t = Date.now();
		return t >= eventStart2 && t < eventEnd2 ? eventEnd2 : t >= Xl && t < eventStart ? eventStart : 0;
	}
	var zu = Date.now(), Zr;
	async function Lu(t = false) {
		if (Zr) return Zr;
		if (typeof location > "u" || location.hostname !== "" || Date.now() - zu < (t ? 2500 : 24e4)) return;
		zu = Date.now();
		let e = new AbortController(), s = window.setTimeout(() => e.abort(), 2500);
		return Zr = (async () => {
			try {
				let i = await __localFetch("/standings.json", {
					cache: "no-store",
					credentials: "omit",
					redirect: "error",
					signal: e.signal
				});
				if (!i.ok || !i.headers.get("content-type")?.includes("application/json")) return;
				let r = await i.json();
				if (!Number.isSafeInteger(r.at) || r.at <= _r || r.at > Date.now() + 6e4 || Ka(r.at) !== r.period) return;
				for (let n of [r.all, r.week]) {
					if (!Array.isArray(n) || n.length < 1 || n.length > 50) return;
					let a = 1 / 0;
					for (let o of n) {
						if (!Array.isArray(o) || o.length !== 5 || typeof o[0] != "string" || !o.slice(1, 4).every((l) => Number.isSafeInteger(l) && l >= 0) || o[1] > a || !(o[4] === null || typeof o[4] == "string")) return;
						a = o[1];
					}
				}
				$l = r;
				_r = r.at;
			} catch {} finally {
				window.clearTimeout(s);
				Zr = undefined;
			}
		})(), Zr;
	}
	function Iu(t, e = false) {
		try {
			let s = JSON.parse(__dyStore.getItem(e ? Va(false) + ".home" : Va(t)) || "null");
			if (s && Number.isSafeInteger(s.at) && s.at > _r && s.at <= Date.now() && Array.isArray(s.rows) && s.rows.length <= 50 && s.rows.every((i) => typeof i.nickname == "string" && Number.isSafeInteger(i.best) && Number.isSafeInteger(i.rank) && Number.isFinite(i.meters) && Number.isFinite(i.bosses) && (!i.build || typeof i.build == "string"))) return s;
		} catch {}
	}
	function saveRankingSnapshot(t, e, s = false) {
		if (t.length) try {
			let i = t.map(({ rank: r, nickname: n, best: a, meters: o, bosses: l, build: h }) => ({
				rank: r,
				nickname: n,
				best: a,
				meters: o,
				bosses: l,
				build: h
			}));
			__dyStore.setItem(s ? Va(false) + ".home" : Va(e), JSON.stringify({
				at: Date.now(),
				rows: i
			}));
		} catch {}
	}
	function $r(t, e = false, s = false) {
		let i = Iu(t), r = !t && s ? Iu(false, true) : undefined, n = r && r.at > (i?.at || 0) ? r : i;
		if (e && (!n || Date.now() - n.at > 18e4) || !n && t && Ka(Date.now()) !== Ka(_r)) return;
		let a = n?.at || _r, o = new Date(a + 8 * 36e5), l = (u) => String(u).padStart(2, "0"), h = l(o.getUTCMonth() + 1) + "/" + l(o.getUTCDate()) + " " + l(o.getUTCHours()) + ":" + l(o.getUTCMinutes()), f = 0;
		return {
			rows: (n?.rows || (t ? $l.week : $l.all).map(([u, d, p, m, A], v, g) => ((!v || g[v - 1][1] !== d) && (f = v + 1), {
				nickname: u,
				best: d,
				meters: p,
				bosses: m,
				build: A,
				rank: f
			}))).map((u) => ({
				...u,
				build: u.build || "",
				mine: false
			})),
			me: null,
			stamp: h,
			at: a
		};
	}
	var HA = [
		"M1 7L8 2 7 8 15 5 8 14 9 9 1 12Z",
		"M7 0H9V6H15V8H9V15H7V8H1V6H7ZM2 1H5V4H2ZM11 11H14V14H11Z",
		"M1 3L8 7 15 3V6L8 10 1 6ZM1 9L8 13 15 9V12L8 16 1 12Z",
		"M8 0L15 3 13 11 8 16 3 11 1 3ZM4 4L8 12 12 4 8 6Z",
		"M7 0H9V5L14 2 15 4 10 8 15 12 14 14 9 11V16H7V11L2 14 1 12 6 8 1 4 2 2 7 5Z",
		"M9 0Q16 7 13 13L8 16 2 13Q0 9 5 4L6 9Q10 6 9 0Z",
		"M1 9L6 3 14 3 11 6 7 6 4 9 7 12 12 10 15 11 8 16Z",
		"M8 0L15 8 8 16 1 8ZM8 4L5 8 8 12 11 8Z",
		"M8 0L10 5 16 6 12 10 13 16 8 13 3 16 4 10 0 6 6 5Z"
	];
	function NA(t, e) {
		return "<div class=\"bonusChip\" style=\"--tone:#" + Di[t].toString(16) + "\"><span><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"" + HA[t] + "\"/></svg>" + Ys(t, e) + "</span>" + Ci[t][1] + (e === 3 ? " · 追加月刃" : "") + "</div>";
	}
	var eh = [
		"流畅",
		"标准",
		"精细"
	], goButton = (t, e) => "<button class=\"go\" data-action=\"" + t + "\">" + e + glyphIcon("angle") + "</button>", secondButton = (t, e) => "<button class=\"second\" data-action=\"" + t + "\">" + e + "</button>", formatDuration = (t) => Math.floor(t / 60) + " 分 " + pad2(Math.floor(t % 60)) + " 秒", th = (t) => "<span class=\"coin\">" + glyphIcon("star") + formatNumber(t) + " 积分</span>", Wa = class {
		constructor(e, s, i) {
			this.p = e;
			this.rankings = s;
			this.a = i;
			this.mode = "closed";
			this.returnTo = "closed";
			this.record = false;
			this.saving = true;
			this.tab = "gun";
			this.focus = "rifle";
			byId("curtain").addEventListener("click", (r) => {
				let n = window.__erSafeEl(r.target).closest("button");
				if (n && !window.__erIsDisabled(n)) this.pressButton(n.dataset.action, n.id);
			});
			byId("body").addEventListener("input", (r) => {
				let n = window.__erSafeEl(r.target), a = n.dataset.opt;
				if (a && (this.p[a] = +n.value / 100, setText("v-" + a, n.value + "%"), this.configure(), a === "musicGain")) {
					let o = byId("musicListen");
					window.__erSetDisabled(o, !this.p.music || !this.p.musicGain);
				}
			});
		}
		configure() {
			this.saving = saveProfile(this.p);
			this.a.configure();
		}
		key(e) {
			this.mode !== "draft" || !this.activeGame || (e === "KeyR" ? this.action("refresh") : this.activeGame.cards[+e.slice(-1) - 1] && this.action("pick/" + this.activeGame.cards[+e.slice(-1) - 1]));
		}
		pressButton(action, id) {
			if (action === "listen") return this.a.musicSample();
			if (action === "audition") return this.a.audition();
			if (!action?.startsWith("pick/") && action !== "refresh") this.a.tap();
			if (id === "close") return this.back();
			if (action) this.action(action);
		}
		action(e) {
			let [s, i] = e.split("/"), r = Number(i);
			switch (s) {
				case "alias":
					this.open("alias");
					return;
				case "board":
					this.open("board");
					return;
				case "week":
				case "overall":
					this.rankings.week = s === "week";
					this.render();
					return;
				case "reloadBoard":
					this.render();
					return;
				case "settings":
					this.open("settings");
					return;
				case "guide":
					this.open("guide");
					return;
				case "armory":
					this.tab = "gun";
					this.open("armory");
					return;
				case "start":
					this.a.start();
					return;
				case "home":
					this.close();
					this.a.home();
					return;
				case "cash":
					(this.mode === "pause" || this.mode === "draft") && this.open("confirm");
					return;
				case "settle":
					this.mode === "confirm" && this.a.cash();
					return;
				case "suspend":
					this.mode === "pause" && this.a.saveHome();
					return;
				case "back":
					this.back();
					return;
				case "resume":
					this.close();
					this.a.resume();
					return;
				case "slot":
					this.tab = i;
					this.focus = slotCatalog[this.tab][0].id;
					break;
				case "item":
					this.focus = i;
					break;
				case "restore":
					this.p.saves[r] && this.a.resumeSlot(r);
					return;
				case "buy":
					Df(this.p, i) && this.configure();
					break;
				case "book":
					this.open("book");
					return;
				case "pick":
					this.a.card(i);
					return;
				case "refresh":
					this.a.reroll();
					return;
				case "quality":
					this.p.autoQuality = r === -1;
					this.p.quality = this.p.autoQuality ? 1 : r;
					this.configure();
					break;
				case "toggle": {
					let n = i;
					this.p[n] = !this.p[n];
					this.configure();
					break;
				}
			}
			this.render(false);
		}
		back() {
			if (this.mode !== "closed") {
				if (this.mode === "alias" && this.returnTo === "result") {
					this.open("result", this.activeGame);
					return;
				}
				if (this.mode === "alias" && this.returnTo === "board") {
					this.open("board", this.activeGame);
					return;
				}
				if (this.mode === "board" && this.activeGame) {
					this.open("result", this.activeGame);
					return;
				}
				if (this.mode === "confirm" || this.mode === "book") {
					this.open(this.returnTo, this.activeGame);
					return;
				}
				if (this.mode === "pause") {
					this.close();
					this.a.resume();
					return;
				}
				if (this.mode === "armory") {
					this.open("saves");
					return;
				}
				if (this.mode === "guide" && this.returnTo === "settings") {
					this.open("settings");
					return;
				}
				if (this.mode === "settings" && this.activeGame) {
					this.open("pause");
					return;
				}
				this.close();
				this.a.home();
			}
		}
		close() {
			this.mode = "closed";
			this.a.preview();
			this.returnTo = "closed";
			setHidden("curtain", false);
		}
		open(e, s) {
			s ? this.activeGame = s : (e === "saves" || e === "base" || this.mode === "closed") && (this.activeGame = undefined);
			this.returnTo = this.mode;
			e === "armory" && (this.focus = slotCatalog[this.tab][0].id);
			this.mode = e;
			setHidden("curtain", true);
			this.render();
		}
		relabel() {
			this.render(false);
		}
		render(e = true) {
			let s = this.p, i = byId("popup"), r = i.scrollTop, n = this.activeGame, a = {
				alias: [this.rankings.name ? "修改昵称" : "输入昵称", "玩家档案"],
				board: [this.rankings.week ? "本周排行榜" : "全球排行榜", "最高战斗分"],
				book: ["本局成长", "已获得的能力与连携"],
				draft: ["首领宝箱", "已行进 " + formatNumber(Math.floor(n?.distance || 0)) + " m　·　击破首领 ×" + (n?.cleared || 0)],
				saves: ["战斗记录", "本机存档"],
				armory: ["装备图鉴", "实战中获得，拖动可预览"],
				base: ["基地强化", "永久生效　/　已结算 " + s.runs + " 局"],
				settings: ["作战设置", "OPTIONS"],
				guide: ["无尽玩法", "FIELD GUIDE"],
				confirm: ["确认结束本局？", n?.roadName || ""],
				pause: ["作战暂停", formatNumber(Math.floor(n?.distance || 0)) + " m　·　" + n?.roadName],
				result: [n?.reason === "主动结算" ? "本局结算" : "行动结束", "无尽战线　/　" + formatNumber(Math.floor(n?.distance || 0)) + " m"],
				closed: ["", ""]
			};
			i.className = this.mode;
			i.dataset.outcome = this.mode === "result" ? this.record ? "won" : "lost" : "";
			setText("popupTitle", a[this.mode][0]);
			setText("sub", a[this.mode][1]);
			let o = {
				confirm: () => this.confirm(),
				alias: () => this.rankings.alias(),
				board: () => this.rankings.panel(),
				book: () => this.dossier(),
				draft: () => this.draft(),
				armory: () => this.gallery(),
				saves: () => this.saves(),
				base: () => this.base(),
				settings: () => this.options(),
				guide: () => this.guide(),
				pause: () => this.debrief(true),
				result: () => this.debrief(false),
				closed: () => ""
			};
			byId("body").innerHTML = o[this.mode]() + (this.saving ? "" : "<p class=\"saveError\">当前浏览器不能写入存档，请勿关闭本页。进度暂存于本次会话。</p>");
			this.mode === "draft" && this.illustrate();
			translateTree(byId("body"));
			this.mode === "confirm" && i.querySelector("[data-action=back]")?.focus({ preventScroll: true });
			this.mode === "board" && this.rankings.populate();
			this.mode === "result" && n && this.rankings.result(n);
			this.mode === "alias" && this.rankings.edit((l) => {
				l && this.returnTo !== "board" ? (this.rankings.week = false, this.open("board", this.activeGame)) : this.back();
			});
			this.a.preview(this.mode === "armory" ? this.focus : undefined);
			i.scrollTop = e ? 0 : r;
			setHidden("close", this.mode !== "result" && this.mode !== "draft");
		}
		base() {
			let e = this.p;
			return "<div class=\"account\">" + th(e.credits) + "<small>累计获得 " + formatNumber(e.earned) + "　·　从下一局开始生效</small></div><div class=\"research\">" + vr.map((s) => {
				let i = e.base[s.key], r = s.prices[i], n = r && r <= e.credits;
				return "<div class=\"labrow\">" + imgTag(s.icon) + "<div><b>" + s.name + "</b><span>" + s.show(i) + (r ? " <i>→ " + s.show(i + 1) + "</i>" : "") + "</span><div class=\"steps\">" + s.prices.map((a, o) => "<u class=\"" + (o < i ? "lit" : "") + "\"></u>").join("") + "</div></div><button class=\"upgrade\" data-action=\"buy/" + s.key + "\" " + (n ? "" : "disabled") + " aria-label=\"" + s.name + (r ? " 升级 " + r + " 积分" : " 已满级") + "\">" + (r ? glyphIcon("star") + r + " 升级" : "已满级") + "</button></div>";
			}).join("") + "</div><p class=\"fine\">精准过门、击破敌人和击败首领都能获得积分。积分也可用于换一批突破卡。</p><div class=\"bar-actions\">" + goButton("back", "返回首页") + "</div>";
		}
		readError() {
			let e = window.__erCreate("p");
			e.className = "saveError";
			e.textContent = translate("暂时无法读取，存档已保留。");
			byId("body").prepend(e);
		}
		confirm() {
			let e = this.activeGame;
			return "<div class=\"endCheck\"><strong>" + formatNumber(e.score) + "</strong><small>" + formatDuration(e.elapsed) + "　·　" + formatNumber(Math.floor(e.distance)) + " m</small><p>结算后，本局存档将移除，无法继续这场战斗。</p></div><div class=\"bar-actions\">" + secondButton("back", "取消") + secondButton("settle", "确认结算") + "</div>";
		}
		saves() {
			let e = this.p;
			return "<div class=\"brief\"><div><h2>" + formatNumber(e.scoreRush) + "</h2><small>最高战斗分　·　首领纪录 ×" + e.deepest + "</small></div>" + imgTag("pilot0") + "</div><p class=\"lead\">已结算 " + e.runs + " 局　·　累计积分 " + formatNumber(e.earned) + "　·　" + formatDuration(e.seconds) + "</p><div class=\"journeys\">" + (e.saves.map((s, i) => {
				let r = (s.paused ? "从暂停处继续" : s.cards.length ? "打开首领宝箱" : "继续前进") + "　·　" + formatNumber(Math.floor(s.distance ?? s.elapsed * 8)) + " m";
				return "<button data-action=\"restore/" + i + "\">" + imgTag(s.load.gun) + "<span><b>" + r + "</b><small>" + moduleById[s.load.gun].name + " · " + s.rounds + " 发　/　" + s.soldiers + " 名士兵　·　" + formatNumber(s.score) + " 分</small></span>" + glyphIcon("angle") + "</button>";
			}).join("") || "<p class=\"fine\">拾取首领宝箱时自动存档，选完卡也能从原处继续。</p>") + "</div><div class=\"bar-actions\">" + secondButton("armory", "装备图鉴") + goButton("back", "返回") + "</div>";
		}
		dossier() {
			let e = this.activeGame, i = buildSlots.filter((m) => e.marks[m] > 0).sort((m, A) => e.marks[A] - e.marks[m]).map((m) => {
				let A = fs(e.levels, e.forms, m) || buildSlotInfo[m].title, v = !!e.forms[m], g = e.levels[m], b = !v && e.marks[m] >= 11 ? "等待宝箱进化" : g >= 8 ? "持续强化" : g >= 5 ? "8 级 · " + Es(e.forms, m)?.final : g >= 3 ? "继续积累，宝箱可选进化" : "3 级 · " + sl[m], k = v && m !== "life" ? "form-" + m + "-" + e.forms[m] : buildSlotInfo[m].icon;
				return "<div class=\"growthRow\" style=\"--tint:" + buildSlotInfo[m].color + "\">" + imgTag(k) + "<div><b>" + A + " " + g + "级</b><small>" + buildSlotInfo[m].title + "　" + e.marks[m] + " / " + Gc(g) + "　·　" + b + "</small></div></div>";
			}).join(""), r = Ms(e.armyRank), n = wi[r + 1], a = xi(e.armyRank, r, e.soldiers), o = e.soldiers ? "<p>全军 " + e.armyRank + " 阶 · " + Nt[r][0] + " · " + Nt[r][1] + (a ? "　前排 " + a + " 人已换装" : "") + (n ? "　下一形态 " + n + " 阶 " + Nt[r + 1][0] : "") + "</p>" : "", l = Qc.filter((m) => En(e, m) > 0).map((m) => {
				let A = vt(e, m), v = Cc[A + 1];
				return "<p>" + buildSlotInfo[m].title + " · " + $o[m][A] + "　强化 " + En(e, m) + (v ? " / " + v + "　下阶 " + $o[m][A + 1] : " · 终阶") + "</p>";
			}).join(""), h = Qi(e.score), f = h ? "<div class=\"combinations\"><b>王牌芯片　·　途中挑战完成 " + e.late.completed + " 次</b>" + e.late.levels.map((m, A) => m ? "<p style=\"color:#" + Di[A].toString(16) + "\">" + Ys(A, m) + "　" + Ci[A][2] + (m >= 3 ? " · 月刃" : "") + "</p>" : "").join("") + (h >= 3 ? "<p>6 秒内交替触发两种芯片 · 威力 +35%" + (h >= 5 ? " · 充能 +9" : "") + (h >= 7 ? " · 追加横扫" : "") + "</p>" : "") + "<p>" + (h < jt.length ? "下一目标 " + jt[h] / 1e4 + " 万 · " + Kn[h] : "已解锁天顶共鸣") + "</p></div>" : "", c = getBoss(e.round), u = e.powers.active.map((m) => "<p><b style=\"color:" + m.color + "\">" + m.name + "　</b>" + m.desc + "</p>").join(""), d = Object.entries(e.skills).reverse().map(([m, A]) => {
				let v = talentByKey[m], g = wl(e, v, A);
				return "<div class=\"earnedSkill\"><b>" + g.name + "　×" + A + "</b><small>" + g.detail + "</small></div>";
			}).join(""), p = Ei.map((m, A) => e.hiddenGear & 1 << A ? "<p>" + m + " · " + $c[A] + "</p>" : "").join("");
			return f + "<div class=\"combinations\"><b>" + jn(e) + "</b>" + (e.physical ? "<p>" + e.commander + "　" + bossHpScale(e.round, e.duel.profile.motion, 0, hullBonus(e)) + "</p><p>" + bossHpScale(e.round, e.duel.profile.motion, 1, hullBonus(e)) + "</p>" : c ? "<p>" + c.name + " · " + c.skill + (e.round >= 9 ? " / " + e.duel.profile.name : "") + "</p>" + (c.guide ? "<p>必杀 · " + c.finisher + "　" + c.guide + "</p>" : "") : "") + "<p>" + cl(e) + "</p>" + o + l + p + hl.map(([m, A, v]) => "<p>" + (e.round > m ? "✓ " : "首领 ×" + m + "　") + A + " · " + v + "</p>").join("") + "</div><p class=\"lead\">本局已获得 " + Object.keys(e.skills).length + " 种强化，保护士兵 " + e.stats.protected + " 人次，觉醒攻击 " + e.stats.specials + " 次。</p><div class=\"studyRows\">" + (i || "<p class=\"fine\">还没有过门。面对第一道门，直接移动到想要的一侧。</p>") + "</div><p class=\"lead\">弹量 ×" + e.rounds + "　·　有效射程 " + e.engagement.toFixed(1) + "　·　弹射 " + e.effect + " 次<br>士兵弹量 ×" + e.squadRounds + "　·　士兵威力 " + e.squadPower + "%　·　军阶 " + e.armyRank + "</p>" + (e.modules.length ? "<div class=\"combinations\"><b>主枪融合</b>" + e.modules.map((m) => "<p>" + moduleById[m.id].name + " Lv." + m.rank + "　·　追加" + weaponModes[m.id] + "，每 " + Math.max(5, 9 - m.rank) + " 轮蓄满，轮流触发。</p>").join("") + "</div>" : "") + slotKeys.filter((m) => m !== "gun" && e.load[m]).map((m) => "<div class=\"combinations\"><b>" + slotNames[m] + "　装备 " + e.gearLevel[m] + " 阶</b>" + e.lineup(m).map((A) => "<p>" + moduleById[A].name + " Lv." + e.rank(A) + "　·　" + moduleById[A].note + (m === "pet" ? "（在场 · 自动攻击）" : m === "side" && A !== e.load[m] ? "（协同出击）" : "") + "</p>").join("") + "</div>").join("") + "<div class=\"ownedSkills\">" + d + "</div><div class=\"combinations\">" + u + "</div><div class=\"bar-actions\">" + goButton("back", "返回") + "</div>";
		}
		illustrate() {
			if (window.__ER_UI) return;
			let e = imageBank["talents-6"], s = byId("body").querySelectorAll(".painting canvas"), i = () => s.forEach((r) => {
				if (!r.isConnected) return;
				let n = Number(r.dataset.tile), a = e.naturalWidth / 6, o = e.naturalHeight / 6;
				r.getContext("2d").drawImage(e, a * (n % 6) + 3, o * Math.floor(n / 6) + 3, a - 6, o - 6, 0, 0, r.width, r.height);
			});
			e.naturalWidth ? i() : window.__erDecode(e).then(i).catch(() => s.forEach((r) => {
				r.outerHTML = imgTag(r.dataset.icon);
			}));
		}
		draft() {
			let e = this.activeGame, s = Tn(e.rerolls, e.coreCount), i = this.p, r = Qi(e.score), n = Vn(e), a = r ? r === jt.length ? "天顶共鸣 · 芯片连携追加横扫" : jt[r] / 1e4 + " 万解锁 · " + Kn[r] : cl(e), o = e.cards.map((u, d) => {
				let p = n[d], m = p === undefined ? "" : NA(p, 1 + e.late.levels[p]), A = talentByKey[u], v = A.path, g = buildSlotInfo[v], b = e.predictLevel(v, 4), k = e.levels[v], w = A.branch ? mr[v][A.branch - 1] : Es(e.forms, v), B = Lc(e.levels, v).filter(() => b >= 2), x = A.basic || A.branch ? "" : B.length ? "连携 · " + B[0].name + (B.length > 1 ? " 等 " + B.length + " 项" : "") : k < 8 && b >= 8 && w ? "终阶 · " + w.final : k < 3 && b >= 3 ? "进化 · " + sl[v] : "", D = e.skill(u) + 1, E = A.chapter !== undefined, y = u === "flankLine" ? "阵形战技" : A.branch ? "进化路线 " + (A.branch === 1 ? "A" : "B") : A.basic ? A.entry && !e.marks[v] ? "新装备" : "基础强化" : E ? It[A.chapter].name : A.tiers ? "专属技" : "战技", Q = pa(e, A), j = A.tiers?.[D - 1] || A.effect, T = Q.haste ? translate(j).replace("25%", Q.haste + "%") : A.stat && A.amount !== Q.amount ? translate(j).replace(String(A.amount), String(Q.amount)) : j, M = E ? D === 2 ? "追加横向电弧" : D === 3 ? "追加余震" : D >= 4 ? "本技基础威力 +18%" : "" : "", S = A.tiers ? "<span class=\"grades\">" + [
					1,
					2,
					3
				].map((K) => "<i class=\"" + (K <= D ? "active" : "") + "\"></i>").join("") + "</span>" : "", R = Ic(A), I = u === "rally" ? "招募 12 人，全军立即晋阶。" : u === "refuel" ? "更早再次呼叫手动支援，清除红区和来弹。" : T, W = {
					gun: A.tiers ? "" : "威力 +" + Aa(e) + "%",
					troop: u === "rally" || u === "banner" || u === "rescue" ? "" : e.soldiers >= 24 ? "训练 +5" : "增援 5 人",
					mech: "机甲 +1 · 护甲 +1",
					pet: "召唤 +1",
					side: "副武器 +1",
					support: u === "refuel" ? "" : "支援 +1 · 充能 25%",
					life: "上限 +" + (u === "heart" ? 65 : Dr(e)) + " · 回复 " + ((u === "heart" ? 65 : Dr(e)) + 14 + (u === "patch" ? 45 : 0))
				}[v], X = (W ? W + "　" : "") + (k !== b ? g.title + " " + b + "级" : "成长 +4");
				u === "flankLine" && (X = "横排 → 双翼　士兵伤害 +22%");
				u === "refuel" && (X = "手动冷却　" + e.supportCooldown + " 秒 → " + Qn(D) + " 秒");
				let te = A.stat && A.amount !== Q.amount ? translate(A.name).replace(/\d+/, String(Q.amount)) : A.name;
				if (A.branch && w && (X = b >= 8 ? "终阶 · " + w.final : "进化 " + b + " 级　·　8 级解锁" + w.final), A.item) {
					let K = moduleById[A.item];
					X = e.rank(A.item) ? "已有装备升至 Lv." + (e.rank(A.item) + 1) : e.load[K.slot] ? "保留原有装备，叠加新效果" : K.name + " · 立即加入";
					e.rank(A.item) && (te = "强化" + K.name);
				}
				if (A.stat) {
					let K = A.stat, q = K === "men" ? e.soldiers : K === "reach" ? e.engagement : e[K], H = K === "reach" ? Math.min(mt(e), q + Math.min(Q.amount, statCapFor(e, "reach") - e.reach)) : Math.min(K === "hp" ? e.maxHP : statCapFor(e, K), q + Q.amount), L = [
						"force",
						"rate",
						"squadPower"
					].includes(K) ? "%" : "";
					X = fieldNames[K] + "　" + q + L + " → " + H + L;
					K === "men" && q + Q.amount > 24 && (X = "补满队伍，多余士兵计入训练");
					u === "moreTeamRank" && (X = "军阶　" + q + " → " + H);
					u === "chargeAir" && (X = "立即结束冷却，能量回满");
					K === "hp" && H - q < Q.amount && (te = "急救 +" + (H - q));
					H - q < Q.amount && K !== "men" && K !== "hp" && (te = fieldNames[K] + " +" + (H - q) + L);
				}
				let ne = A.tiers && u !== "refuel" && D < 3 && e.round > 2 ? u === "oath" ? "满级 · 士兵永不减员" : "下一级 · " + A.tiers[D] : "", Z = e.rail.perk(v, 2), Se = e.rail.mode < 0 && Z.startsWith("觉醒"), ke = e.mastery.forecast(e.marks, v, 4), Je = ke.bonus[v] - e.mastery.bonus[v] > 0 && e.round >= 3 ? "<em class=\"pathBonus\" style=\"color:" + g.color + "\"><svg class=\"glyph\"><use href=\"#em-" + v + "\"/></svg> " + e.mastery.bonus[v] + "% → " + ke.bonus[v] + "%</em>" : "", Xe = e.purist.active && e.purist.active !== v, C = A.branch ? "进化" : A.basic ? "选择" : A.tiers && D === 3 ? "满级" : D > 1 ? "升级" : E ? "觉醒" : "获得", z = A.branch && w ? w.color : g.color;
				return "<button class=\"choice skillCard " + (E ? "relicCard" : A.tiers ? "signature" : "") + "\" data-action=\"pick/" + u + "\" style=\"--shade:" + z + "\"><header><span>" + g.title + "</span>" + Je + (Xe ? "<small style=\"color:#ffbc86\">放弃纯粹</small>" : "<small>" + y + "</small>") + "</header><div class=\"painting\">" + (u === "flankLine" ? "<i class=\"wingEmblem\"></i>" : "<canvas width=\"206\" height=\"206\" data-tile=\"" + R + "\" data-icon=\"" + A.icon + "\"></canvas>") + S + "</div><div class=\"perkText\"><b>" + te + (A.basic || A.branch ? "" : " <em>" + D + (A.tiers ? " / 3" : " 级") + "</em>") + "</b><p>" + I + "</p><div>" + X + "</div>" + (e.rules === 770 && e.rail.on ? "<small class=\"evolve " + (Se ? "award" : "") + "\">" + Z + (Se ? " · 本局唯一" : "") + "</small>" : m) + ((!e.rail.on || e.rules === 790) && (x || M || ne) ? "<small class=\"evolve\">" + [
					x,
					M,
					ne
				].filter(Boolean).join("　") + "</small>" : "") + "</div><strong>" + C + " " + (d + 1) + glyphIcon("angle") + "</strong></button>";
			}).join(""), l = aa(e.round + 1).mode, h = getBoss(e.round + 1), f = Nn(e.seed, e.round + 1), c = e.revision >= 793 && e.round >= 8 ? "前方 · " + bossHpScale(e.round + 1, bl(e.round + 1), 0, hullBonus(e, e.round + 1, bl(e.round + 1))) : h ? "前方 · " + h.skill + (h.guide ? "　必杀 · " + h.guide : "") : l === "reward" ? "反攻奖励　额外回复 16% 生命 · 支援充满 · 超频 6 秒" : e.round === 1 ? "前方中段会出现破甲重击，记得躲开红区" : e.round === 2 ? "前方有交错空袭，留一次支援应急" : l === "summit" ? "前方有连续空袭和首领增援" : l === "surge" ? "前方精英集结，留意连续预警" : "";
			return "<div class=\"carry\"><div><b>" + (n.length ? "选强化 · 同时获得芯片" : e.cards.some((u) => talentByKey[u].branch) ? "选一种进化，或拿另一项强化" : "选择一项强化") + "</b><small>生命 " + e.hp + "/" + e.maxHP + "　·　" + moduleById[e.load.gun].name + " " + e.gearLevel.gun + " 阶　·　<span style=\"white-space:nowrap\">" + e.soldiers + " 名士兵</span></small></div><div>" + th(i.credits) + "<small>入账 +" + (e.earned - e.prior) + "</small></div></div><div class=\"choices\">" + o + "</div><div class=\"bar-actions\">" + secondButton("home", this.saving ? "保存并返回" : "返回首页") + "<button class=\"go\" data-action=\"refresh\" " + (i.credits < s ? "disabled" : "") + ">" + glyphIcon("star") + (s ? s + " 积分 · 刷新" : "星核 · 免费刷新") + "</button></div><p class=\"fine roadNote\">" + (e.rules === 770 && e.rail.on ? e.rail.mode < 0 ? "同系满 3 点自动觉醒 · 宝箱卡 +2" : "本局专精 · " + ds[e.rail.mode] + "　" + ra[e.rail.mode] : a + (f >= 0 ? "<br>隐藏装备 · 第 4 至 8 门中精准通过 3 道" : "")) + "</p><p class=\"fine\">" + (e.rail.on ? e.round === 6 ? "选卡后向右登车，守住电芯" : e.round === 7 ? "下一战 · 接通道岔，牵引撞盾" : "无尽远征 · 装备和战技保留" : c || (e.round >= 11 ? "星核 " + e.coreCount + " 枚　·　收集两枚可免费刷新一次" : "选完沿原路继续前进　·　装备和战技全部保留")) + "</p><button class=\"tohome\" data-action=\"cash\">结束本局并结算</button>";
		}
		gallery() {
			let e = moduleById[this.focus], s = this.p.known.filter((i) => moduleById[i]).length;
			return "<div class=\"tabs\">" + slotKeys.map((i) => "<button data-action=\"slot/" + i + "\" class=\"" + (i === this.tab ? "active" : "") + "\">" + slotNames[i] + "</button>").join("") + "</div><div class=\"arsenal\"><div class=\"rack\">" + slotCatalog[this.tab].map((i) => "<button data-action=\"item/" + i.id + "\" style=\"--tint:" + tagInfo[i.tag][1] + "\" class=\"part " + (this.focus === i.id ? "active" : "") + "\">" + imgTag(i.id) + "<span>" + i.name + "</span>" + (this.p.known.includes(i.id) ? "<b>✓</b>" : "") + "</button>").join("") + "</div>" + this.spec(e) + "</div><p class=\"fine\">已收集 " + s + " / " + Object.keys(moduleById).length + "　·　装备靠过门或击败首领获得。</p>" + goButton("back", "返回");
		}
		spec(e) {
			let s = tagInfo[e.tag], i = e.slot === "gun" ? weaponAudioProfiles[e.id] : null, r = this.p.known.includes(e.id) ? "已实战" : "未收集", n = i ? [
				[
					"射速",
					1 / i.gap,
					10
				],
				[
					"单发威力",
					i.scale,
					3.6
				],
				[
					"单轮弹数",
					i.pellets,
					3
				]
			] : null;
			return "<section class=\"spec\" style=\"--tint:" + s[1] + "\"><div class=\"specrow\"><span>" + slotNames[e.slot] + " / " + s[0] + "</span><small>" + r + "</small></div><div class=\"showcase\">" + imgTag(e.id) + "<em>↔　拖动旋转</em></div><h2>" + e.name + "</h2><p>" + e.note + "</p>" + (n ? "<div class=\"bars\">" + n.map(([a, o, l]) => "<div><span>" + a + "</span><i><u style=\"width:" + Math.round(o / l * 100) + "%\"></u></i><b>" + Number(o.toFixed(2)) + "</b></div>").join("") + "</div>" : "") + "<p class=\"tagline\">" + (e.tag === "none" ? "稳定连射。主枪每次都升级，同款强化，异款追加攻击。" : s[0] + "联动 · " + s[2]) + "</p></section>";
		}
		options() {
			let e = this.p, s = this.a.raster(), i = !!s, r = s?.quality ?? e.quality, n = s?.automatic ?? false, a = renderPixelScale(innerWidth, innerHeight, devicePixelRatio, r, i, s?.scale ?? 1), o = i ? [
				-1,
				0,
				1,
				2
			] : [
				0,
				1,
				2
			], l = n ? "自动 · 当前" + eh[r] : "战场起始分辨率", h = n ? "优先保持流畅，负载降低后自动提高清晰度。" : "", f = [
				"减少远景和粒子，降低设备负载。",
				"优先保持角色和门牌清晰，持续高负载时自动调节。",
				"优先使用屏幕原生清晰度，设备负载更高。"
			][e.quality], c = [
				[
					"sensitivity",
					"横移灵敏度",
					50,
					180
				],
				[
					"view",
					"横屏视野",
					0,
					100
				],
				[
					"tracking",
					"镜头跟随",
					0,
					140
				],
				[
					"fx",
					"特效与震动",
					0,
					130
				]
			], u = [
				[
					"gunGain",
					"主枪音量",
					0,
					100
				],
				[
					"hitGain",
					"命中与击破",
					0,
					100
				],
				[
					"musicGain",
					"音乐音量",
					0,
					100
				]
			], d = ([A, v, g, b]) => "<label" + (A === "view" ? " class=\"wideView\"" : "") + "><span>" + v + "</span><input type=\"range\" min=\"" + g + "\" max=\"" + b + "\" step=\"5\" value=\"" + Math.round(100 * e[A]) + "\" data-opt=\"" + A + "\"><output id=\"v-" + A + "\">" + Math.round(100 * e[A]) + "%</output></label>", p = "<div class=\"auditions\"><button class=\"second\" data-action=\"audition\" " + (e.sfx ? "" : "disabled") + ">试听战斗</button><button class=\"second\" id=\"musicListen\" data-action=\"listen\" " + (e.music && e.musicGain ? "" : "disabled") + ">试听配乐</button></div><p class=\"listenStage\" id=\"listening\" role=\"status\" hidden></p>", m = [
				["assist", "自动瞄准辅助"],
				["sfx", "战斗音效"],
				["music", "背景音乐"]
			];
			return "<div class=\"config\"><div class=\"viewOptions\"><div class=\"optrow\"><span>Language</span>" + ya() + "</div>" + c.map(d).join("") + "<div class=\"optrow\"><span>画面质量</span><div class=\"quality" + (i ? " mobileQuality" : "") + "\">" + o.map((A) => {
				let v = (n ? -1 : e.quality) === A;
				return "<button data-action=\"quality/" + A + "\" aria-pressed=\"" + v + "\" class=\"" + (v ? "active" : "") + "\">" + (A < 0 ? "自动" : eh[A]) + "</button>";
			}).join("") + "</div></div><p class=\"qualityHint\">" + (i ? l + " " + Math.floor(innerWidth * a) + " × " + Math.floor(innerHeight * a) + "　" + (h || f) : this.p.quality === 2 ? "精细档优先保留细节与高刷新率，适合高性能设备。" : this.p.quality === 0 ? "流畅档减少远景、阴影和粒子，保留全部敌人及预警。" : "标准档在手机上以流畅为先，负载升高时自动降低渲染分辨率。") + "</p></div><div class=\"soundOptions\">" + m.map(([A, v]) => "<button class=\"optrow\" data-action=\"toggle/" + A + "\">" + v + "<strong class=\"switch " + (e[A] ? "on" : "") + "\">" + (e[A] ? "开" : "关") + "</strong></button>").join("") + "<div class=\"mixControls\">" + u.map(d).join("") + "</div>" + p + "<p class=\"qualityHint\">" + (e.music || e.sfx ? "听不到提示音时，请调高媒体音量。iPhone 可关闭静音模式后用 Safari 打开。" : "请先开启战斗音效或背景音乐。") + "</p></div></div><div class=\"bar-actions\">" + secondButton("guide", "玩法说明") + goButton("back", "保存返回") + "</div>";
		}
		guide() {
			return "<div class=\"fieldbook\">" + [
				["走位", "点门、拖动或按 A / D、左右方向键。金色圆心就是你的受击位置。士兵、机甲和召唤物的外沿都不判碰撞。"],
				["闪避", "看脚下箭头，在倒计时结束前离开红区。击败第一个首领后，下一段从中途开始出现破甲重击，护甲只能减伤。连续中招伤害会加重，躲开一次红区或主动支援即可解除。"],
				["第 5 关 · 破阵", "连续三道门选择同系强化，叠加破阵。改选其他路线不会扣掉已获得的层数。"],
				["第 6 关 · 夺车", "左移对准护锁车，破盾并击败精英，再靠右拆锁。全程六组。"],
				["第 7 关 · 登车", "向右过桥，守住六枚电芯中的四枚。错过可以追回。"],
				["第 8 关 · 撞盾", "先接通左、右、中三个道岔。拉车撞盾三次，按光圈提示停稳或换边。"],
				["突围", "完成任务和 19 道门后，还要守住 30 秒并击破 90 名援军。"],
				["专精加成", "专精随同系投入增长。金色双箭头标出主修，青色单箭头标出副修。"],
				["雁翼夹击", "拾取雁翼夹击后才会变阵。人数不足时保持横排。"],
				["精准补给", "第六段起，专精士兵或主修副武器时，精准通过三道主副修强化门可回血补甲。"],
				["反制破甲", "躲开首领招式后，按顺序接住青色光印。错过只会失去破甲机会。"],
				["专精", "前后关共享装备、战技与队伍，列车任务只改变战场目标。"],
				["途中遭遇", "第六段起会有突发事件。瞄准金色标记，保持约半秒击穿小首领护盾。击破后获得超频。补给空投要横移到金圈接取，可以回血并补充支援能量。第 21 段起，连续换边接住全部空投可获得护甲与超频。"],
				["王牌芯片", "达到 600 万分后，每张宝箱卡附送一枚芯片。再次取得同一枚可升阶，三级起多一轮月刃。达到 1,000 万分后，6 秒内交替触发不同芯片可提高 35% 威力，1,500 万额外充能，2,000 万追加横扫。"],
				["首领弱点", "金色准星出现时，横移对准约半秒即可重创弱点。首领半血后可能放出残影，优先击破可打断残影下一次攻击，并反噬首领。达到 2,000 万时，两名存活的残影可以接力出招。红区出现时优先闪避。"],
				["途中挑战", "双路补给左侧超频并重置支援，右侧回血补甲。追光要跟随光点，破译要按顺序停在标记上，折返要连续换边。错过只失去奖励。"],
				["首领先兆", this.activeGame && this.activeGame.revision < 793 ? "第六段起先在路上认识首领招式。绿色双线是当前通道，黄色虚线提示下一拍。追踪时先引开，出现锁定后再躲。蓄盾时留在绿区，直到蓄满且这一拍结束。见到金星先横移触碰，再撤出红区。躲开红区但漏接金星或没蓄满盾，会出现一次锁定当前位置的追击。倒计时结束前再次离开红区就能躲开。第十五段起必杀首拍有 3.35 秒预警，支援、护甲和复活无法抵挡。后续按倒计时逐拍换位。" : "第九关起，首领会用机体武器进攻。橙色箭头标出落点，横移对准金色准星可击碎目标。火力支援能中断当前攻击。"],
				["极限闪避", "最后 0.48 秒内离开危险区可获得 240 分和短暂慢动作，连续三次极限闪避获得超频。"],
				["主枪融合", "首次过主武器门选定主枪，之后每次都升一级。异款会追加它的攻击，重复融合可强化追加攻击。原枪、子弹和已融合的攻击都会保留。"],
				["叠加装备", "不同弹效能同时生效。士兵合编，装甲模块能叠加，副武器轮流追加攻击。不同召唤物同时在场，各自攻击，同种召唤物再次获得时升级。每次获得都提升对应装备栏，重复获得还能升级该件装备。暂停后打开本局成长查看每一项。"],
				["一路强化", "过门后能力立即生效。先遇到士兵和子弹，再出现生命、射程、弹射、伙伴、护甲等。对准红门把减法或除法逆转。"],
				["常驻进阶", "军阶提高会从前排开始换装，同时解锁对应的齐射方式。主武器按武器阶数和对应能力等级中较高者进化。副武器、机甲和伙伴还会计入各自的火力强化。暂停点本局成长可查看下一形态。"],
				["生命与军团", "血量归零时本局结束。装甲先抵挡，普通受击有士兵分担部分伤害。普通红区能用护甲抵挡。击败 5 个首领后红区消耗 2 层护甲。第 20 个首领起强攻波消耗 3 层，第 50 个起逢十消耗 4 层。士兵最多 24 名，每招募 12 人自动升阶。"],
				["自由组合", "你拿过的所有能力都会影响后续选择。正收益门加 1 点成长，首领奖励加 4 点。两个方向各达到 2 级时自动连携，投入 11 点后，从第三个宝箱起可自主选择进化。暂停可以看本局成长。"],
				["清场奖励", "首领到达前，凑满屏幕上方的击破数，获得 1 积分和 1.6 秒超频。开局每 30 个敌人触发一次。"],
				["两路防守", "漏过敌人增加该侧压力，击破同侧敌人能减压。精英算 3 点。压力满后有 4.5 秒，在该侧累计停留 1 秒、击破 3 名小兵或击破 1 名精英，任一种都能解围。"],
				["失守", "失守后会出现 1.8 秒反击预警，移到失守侧的绿色通道可以保住生命和护甲，命中时优先消耗 1 层护甲。该侧保留一半压力，连续失守会加重反击。清空压力即可重置。"],
				["精英与首领", "先清理绿色修复机和投放增援的中继机。绕开路障，避开红色落点。首领露出核心时，横移对准核心。能量满且冷却结束时，按空格或点右下角呼叫支援。"],
				["手动支援", "起始冷却 16 秒。第二个宝箱起可选「快速返航」，逐级降至 14、12、10 秒。支援升到 5 级，在破甲红区内主动拦截可补 1 层护甲。开箱后保留剩余冷却。「支援就绪」和突破强攻后的反攻可立即重置。"],
				["生命进化", "选择生命进化后，每次躲开破甲重击可恢复已损失生命的 6%。生命脉冲还会对首领和护盾核心追加伤害。"],
				["自动空袭", "轰炸机定期攻击一片区域，靠近核心能集中火力。自动空袭和手动支援各有独立计时。支援为主力且达到 3 级后，空袭范围扩大，每三次补一层护甲。"],
				["独行护甲", "从未招募士兵时，主武器方向升到 5 级后每 6 次精准过门补 1 层护甲，8 级起只需 4 次。除必杀外，单次生命伤害最多为生命上限的八成，向上取整。"],
				["星核反攻", "击败 10 个首领后，击破特殊敌人有机会掉出星核。朝金色星核移动接住它，触发本区的觉醒技。在下一位首领前集齐两枚，首领奖励能免费刷新一次。漏接不扣血。"],
				["宝箱成长", "首箱只出现基础强化或直接加入的装备。从第二个宝箱起，优先给已有队友和装备提供强化。三段刻度代表可升至 3 级。第十个宝箱起逐步解锁觉醒技。"],
				["突围与反攻", "前三道门前，主弹多穿透一个敌人。前三次过门可获得短时超频。每十个首领中，第 3、6、10 个迎来强攻。突破后额外回血、充满支援并超频 6 秒。"],
				["在线排名", "首页左上角填昵称即可参与。联网开局后会分段核验，结算时提交完整战绩。暂停、切后台或选卡时自动暂存操作。断线后请保留网站数据，用原浏览器打开游戏自动补传。" + (eventWindowEnd() ? "维护期间暂存操作，恢复后自动核验。如已关页，请在 30 天内用原浏览器重开游戏。" : "") + "总榜和本周榜各保留最高分，周一零点按北京时间重置周榜，只计本周新开的对局。同分并列，可保存和分享战报。访客可直接游玩，积分和基地进度留在本机。"],
				["首领宝箱", "首领倒下后继续前进，靠近金色宝箱会自动拾取。直接点选或按 1、2、3，R 花积分刷新。拾取和选卡时自动保存，从战斗记录可继续。"]
			].map(([e, s], i) => "<div><b>" + pad2(i + 1) + "　" + e + "</b><p>" + s + "</p></div>").join("") + "</div><div class=\"bar-actions\">" + goButton("back", "返回") + "</div>";
		}
		debrief(e) {
			let s = this.activeGame, i = this.p, r = slotKeys.filter((c) => s.load[c]).map((c) => {
				let u = moduleById[s.load[c]], d = s.lineup(c).length;
				return "<div style=\"--tint:" + tagInfo[u.tag][1] + "\">" + imgTag(u.id) + "<b>" + (d > 1 ? slotNames[c] + " ×" + d : u.name) + " " + s.gearLevel[c] + "阶</b></div>";
			}).join(""), n = buildSlots.filter((c) => s.levels[c]).map((c) => "<span style=\"color:" + buildSlotInfo[c].color + "\">" + buildSlotInfo[c].title + " " + s.levels[c] + "级" + (s.levels[c] >= 3 ? " · " + fs(s.levels, s.forms, c) : "") + "</span>"), a = s.purist.active;
			a && n.unshift("<span style=\"color:" + (a === "gun" ? "#ffcd57" : "#76fcff") + "\">纯粹主义者 · " + Mi[a] + " ×" + s.purist.casts + "</span>");
			a && s.revision >= 791 && n.splice(1, 0, "<span>" + zn[a] + "</span>");
			for (let c of s.modules) n.push("<span style=\"color:#ffda72\">融合 · " + moduleById[c.id].name + " Lv." + c.rank + "</span>");
			for (let c of s.powers.active) n.push("<span style=\"color:" + c.color + "\">连携 · " + c.name + "</span>");
			for (let [c, u] of Object.entries(s.skills)) n.push("<span>" + wl(s, talentByKey[c], u).name + " ×" + u + "</span>");
			let o = [
				["击破首领", s.cleared],
				["击破", s.totalKills],
				["最高连击", s.bestCombo],
				["士兵", s.soldiers],
				["精准过门", s.perfect]
			], l = e ? "当前分数" : this.record ? "刷新纪录" : "本局分数", h = "<div class=\"brief\"><div><h2>" + formatNumber(s.score) + "</h2><small>" + l + "　·　" + formatDuration(s.elapsed) + "</small></div>" + imgTag(buildSlotInfo[s.focus].icon) + "</div><div class=\"summary\">" + o.map(([c, u]) => "<span>" + c + "<b>" + u + "</b></span>").join("") + "</div><div class=\"loadout\">" + r + "</div><div class=\"badges\">" + n.slice(0, 10).join("") + "</div>" + (n.length > 10 ? "<details class=\"morePerks\"><summary>其余 " + (n.length - 10) + " 项能力与连携</summary><div class=\"badges\">" + n.slice(10).join("") + "</div></details>" : "") + "<p class=\"lead\">生命 " + s.hp + " / " + s.maxHP + "　·　护甲 " + s.armor + "　·　威力 " + s.force + "%　·　射速 " + s.rate + "%　·　子弹 ×" + s.rounds + "</p>";
			if (!e) {
				let c = "<div class=\"runHero\"><div class=\"runName\"><b id=\"runStanding\">" + (this.rankings.name ? "正在核对个人名次" : "访客战绩") + "</b><span>" + jn(s) + "</span></div><div class=\"runScore\">" + formatNumber(s.score) + "</div><div class=\"runCaption\">" + l + "　·　" + formatDuration(s.elapsed) + "　·　" + formatNumber(Math.floor(s.distance)) + " m</div>" + imgTag(s.forms[s.focus] && s.focus !== "life" ? "form-" + s.focus + "-" + s.forms[s.focus] : buildSlotInfo[s.focus].icon) + "</div>", u = [
					["首领", s.cleared],
					["击破", s.totalKills],
					["最高连击", s.bestCombo],
					["极限闪避", s.perfectDodges]
				], d = s.lastImpact, p = d && s.end === "lost" && s.reason === d.boss + " · " + d.move ? "<div class=\"lastStrike\"><b>" + d.boss + " · " + d.move + "　−" + d.loss + "</b><span>" + d.tip + "</span></div>" : "";
				h = c + p + "<div class=\"runNumbers\">" + u.map(([m, A]) => "<div><b>" + formatNumber(Number(A)) + "</b><small>" + m + "</small></div>").join("") + "</div><div class=\"bar-actions resultTools\"><button id=\"shareResult\" class=\"go\">保存战绩图片 / 分享</button>" + secondButton("board", "排行榜") + "</div><details class=\"runDetails\"><summary>战斗详情与成长记录</summary>" + h.slice(h.indexOf("<div class=\"summary\">"));
			}
			if (e) {
				let c = [
					["生命", s.hp + " / " + s.maxHP],
					["护甲", s.armor],
					["击破", s.totalKills],
					["首领", s.cleared]
				];
				h = "<div class=\"pauseHead\"><div><small>当前分数</small><strong>" + formatNumber(s.score) + "</strong><span>" + formatDuration(s.elapsed) + "</span></div>" + imgTag(s.load.gun) + "</div>" + "<div class=\"runNumbers\">" + c.map(([d, p]) => "<div><b>" + p + "</b><small>" + d + "</small></div>").join("") + "</div><p id=\"syncStatus\" class=\"fine\">" + this.rankings.status() + "</p><div class=\"pauseButtons\">" + goButton("resume", "继续战斗") + secondButton("suspend", "保存并返回首页") + secondButton("book", "本局成长") + secondButton("settings", "设置") + "</div><details class=\"runDetails\"><summary>战斗详情与成长记录</summary>" + h.slice(h.indexOf("<div class=\"summary\">"));
			}
			if (e && s.mastery.total) {
				let c = s.mastery;
				h += "<div class=\"buildRead\"><b>专精加成</b>" + [c.main, c.sub].map((u) => {
					if (!u) return "";
					let d = c.progress(s.marks, u);
					return "<div style=\"--ink:" + buildSlotInfo[u].color + "\"><i class=\"pathMini badge-" + u + "\"></i><strong>" + buildSlotInfo[u].title + "　+" + c.bonus[u] + "%　" + d.n + "/" + d.goal + "</strong><p>" + (c.signature(u) ? On[u] + " · " + tf[u] : buildSlotInfo[u].summary) + "</p></div>";
				}).join("") + (c.link ? "<p>优先连携 · " + c.link.name + "　" + c.link.desc + "</p>" : "") + "</div>";
			}
			e && (h += "<p class=\"lead\">" + translate("射速") + " " + (1 / s.reload).toFixed(1) + " /s　×" + s.rounds * s.gun.pellets + "　" + translate("射程") + " " + s.engagement + " m</p>");
			e && (h += "<p class=\"lead\">手动支援冷却 " + s.supportCooldown + " 秒" + (s.surgeCD ? "（剩 " + (Math.ceil(s.surgeCD * 10) / 10).toFixed(1) + " 秒）" : "") + (s.levels.support ? "　·　自动空袭间隔 " + s.airInterval.toFixed(1) + " 秒" : "") + "</p>");
			let f = e && this.a.raster();
			return f && f.width > 0 && (h += "<p class=\"fine\">战场画质　" + (f.automatic ? "自动 · " : "") + eh[f.quality] + "　·　" + f.mode + "　" + f.width + " × " + f.height + "</p>"), h += "<p class=\"defenseRecord\">击破奖励 +" + s.stats.bounties + " 积分　·　漏敌 " + s.stats.leaks + "　·　守住 " + s.stats.rescues + " 次　·　失守 " + s.stats.failures + " 次（损失 " + s.stats.lineDamage + " 生命）</p>", s.levels.troop && (h += "<p class=\"fine\">" + Sn(s.armyRank) + " " + s.armyRank + " 阶　·　训练 " + s.rankXP + " / 12　·　士兵分担普通伤害，红区直击队长。</p>"), h += "</details><div class=\"account\">" + th(i.credits) + "<small>本局 +" + s.earned + "　刷新 −" + s.spent + (e ? "　待入账 " + (s.earned - s.credited) : "") + "</small></div>", e ? h + "<button class=\"tohome\" data-action=\"cash\">结束本局并结算</button>" : h + "<p class=\"fine\">" + s.reason + "　·　共承受 " + s.stats.damage + " 伤害　·　历史最高 " + formatNumber(i.scoreRush) + " 分，首领纪录 ×" + i.deepest + "</p><div class=\"bar-actions\">" + secondButton("home", "返回首页") + goButton("start", "再来一局") + "</div>";
		}
	};
	var ih = "gatefront.traffic.1";
	var Fu = {
		preview: 5,
		board: 9,
		name: 4,
		replay: 48,
		finish: 12
	}, Hu = (t) => ({
		day: t,
		preview: 0,
		board: 0,
		name: 0,
		replay: 0,
		finish: 0
	}), sh = Hu(-1), DailyQuotaError = class extends Error {
		constructor(s) {
			super("Queued until the next daily allowance");
			this.until = s;
		}
	}, Nu = "gatefront.rate.1", quotaUntil = 0;
	function readQuotaUntil() {
		let t = Date.now();
		try {
			quotaUntil = Math.max(quotaUntil, Number(__dyStore.getItem(Nu)) || 0);
		} catch {}
		return quotaUntil > t && quotaUntil - t <= 871e5 ? quotaUntil : 0;
	}
	var ju = "gatefront.referee.retry.1", quotaUntil2 = 0;
	function readQuotaUntil2() {
		let t = Date.now();
		try {
			quotaUntil2 = Math.max(quotaUntil2, Number(__dyStore.getItem(ju)) || 0);
		} catch {}
		return quotaUntil2 > t && quotaUntil2 - t < 872e5 ? quotaUntil2 : 0;
	}
	function Ja(t) {
		if (t.ok) return;
		let e = t.headers.get("x-gf-state");
		if (e === "replay-daily") {
			let a = Date.now();
			quotaUntil2 = a + 864e5 - a % 864e5 + 3e3 + Math.floor(Math.random() * 3e5);
			try {
				__dyStore.setItem(ju, String(quotaUntil2));
			} catch {}
			throw new DailyQuotaError(quotaUntil2);
		}
		let s = e === "daily", i = Number(t.headers.get("retry-after"));
		if (!s && t.status !== 429 && !(t.status === 503 && i > 0)) return;
		let r = Date.now(), n = s ? 864e5 - r % 864e5 : Math.min(36e5, Math.max(2e4, (i || 90) * 1e3));
		quotaUntil = Math.max(readQuotaUntil(), r + n + 1e3 + Math.floor(Math.random() * 8e3));
		try {
			__dyStore.setItem(Nu, String(quotaUntil));
		} catch {}
		throw new DailyQuotaError(quotaUntil);
	}
	function Uu(t, e = 0) {
		let s = readQuotaUntil();
		if (s) throw new DailyQuotaError(s + e % 3e4);
		let i = Math.floor(Date.now() / 864e5), r = sh.day === i ? sh : Hu(i);
		try {
			let n = JSON.parse(__dyStore.getItem(ih) || "null");
			if (n?.day === i) for (let a of Object.keys(Fu)) Number.isSafeInteger(n[a]) && (r[a] = Math.max(r[a], n[a]));
		} catch {}
		if (r[t] >= Fu[t]) throw new DailyQuotaError((i + 1) * 864e5 + 4e3 + e);
		r[t]++;
		sh = r;
		try {
			__dyStore.setItem(ih, JSON.stringify(r));
		} catch {}
	}
	async function tn(t, e = 0) {
		let s = window.__erLocks();
		if (s) try {
			return await s.request(ih, () => Uu(t, e));
		} catch (i) {
			if (i instanceof DailyQuotaError) throw i;
		}
		Uu(t, e);
	}
	async function Ji(t) {
		let e = "gatefront.lock." + t;
		let __lk = window.__erLocks();
		if (__lk) try {
			return await new Promise((a, o) => {
				__lk.request(e, { ifAvailable: true }, (l) => {
					if (!l) {
						a(undefined);
						return;
					}
					return new Promise((h) => a({
						release: h,
						renew: () => true
					}));
				}).catch(o);
			});
		} catch {}
		let s = Math.random().toString(36).slice(2), i = () => JSON.parse(__dyStore.getItem(e) || "null"), r = () => {
			try {
				let a = i();
				return a?.owner !== s && a?.until > Date.now() && a.until < Date.now() + 91e3 ? false : (__dyStore.setItem(e, JSON.stringify({
					owner: s,
					until: Date.now() + 9e4
				})), i()?.owner === s);
			} catch {
				return true;
			}
		}, n = () => {
			try {
				i()?.owner === s && __dyStore.removeItem(e);
			} catch {}
		};
		return r() ? {
			renew: r,
			release: n
		} : undefined;
	}
	var Xa = "gatefront.replay.1.", rh;
	function nh() {
		return rh || (rh = new Promise((t, e) => {
			if (typeof indexedDB === "undefined" || !indexedDB || typeof indexedDB.open !== "function") { e(Error("indexedDB unavailable")); return; }
			let s = indexedDB.open("gatefront-inputs", 1);
			s.onupgradeneeded = () => s.result.createObjectStore("segments");
			s.onsuccess = () => t(s.result);
			s.onerror = () => e(s.error);
			s.onblocked = () => e(Error("busy"));
		})), rh;
	}
	async function jA(t, e) {
		let s = await nh();
		await new Promise((i, r) => {
			let n = s.transaction("segments", "readwrite");
			n.oncomplete = () => i();
			n.onabort = () => r(n.error);
			n.objectStore("segments").put(e, t);
		});
	}
	function deleteReplaySegments(t) {
		t.length && nh().then((e) => {
			let s = e.transaction("segments", "readwrite");
			for (let i of t) s.objectStore("segments").delete(i);
		}).catch(() => {});
	}
	function replayKeys() {
		try {
			return Array.from({ length: __dyStore.length }, (_, index) => __dyStore.key(index))
				.filter((key) => key?.startsWith(Xa));
		} catch {
			return [];
		}
	}
	function loadReplay(t) {
		try {
			let e = JSON.parse(__dyStore.getItem(t) || "null");
			return !e || typeof e.proof != "string" || !Array.isArray(e.packets) || !Number.isSafeInteger(e.seed) || e.blocks && (!Array.isArray(e.blocks) || e.blocks.some((s) => typeof s != "string" || !s.startsWith(t + "/"))) ? undefined : e;
		} catch {
			return;
		}
	}
	async function ah(t) {
		let e = loadReplay(t);
		if (e) {
			if (e.blocks?.length) {
				let s = await nh(), i = await Promise.all(e.blocks.map((n) => new Promise((a, o) => {
					let l = s.transaction("segments").objectStore("segments").get(n);
					l.onsuccess = () => Array.isArray(l.result) ? a(l.result) : o(Error("missing segment"));
					l.onerror = () => o(l.error);
				}))), r = e.skip || 0;
				if (!Number.isSafeInteger(r) || r < 0 || r >= i[0].length) throw Error("invalid segment offset");
				e.blockSizes = i.map((n) => n.length);
				r && (i[0] = i[0].slice(r));
				e.stored = i.reduce((n, a) => n + a.length, 0);
				e.packets = [].concat(...i, e.packets);
			}
			if (!(!e.packets.length || e.packets.some((s) => typeof s != "string" || !s.startsWith("[")))) return e;
		}
	}
	var ai = class {
		constructor(e) {
			this.blocks = [];
			this.sizes = [];
			this.skipped = 0;
			this.consumed = 0;
			this.written = 0;
			this.owner = "";
			this.revision = "";
			this.busy = false;
			this.retired = false;
			e && (this.owner = e.proof, this.blocks = e.blocks?.slice() || [], this.revision = e.revision || "", this.written = e.stored || 0, this.sizes = e.blockSizes?.slice() || [], this.skipped = e.skip || 0);
		}
		acknowledge(e) {
			this.consumed += e;
		}
		save(e, s, i) {
			if (this.retired) return false;
			let r = this.consumed > 0 || s.proof !== this.owner, n = 0, a = this.skipped, o = this.written;
			if (r) if (this.consumed > 0 && this.sizes.length === this.blocks.length) {
				for (a += this.consumed; n < this.sizes.length && a >= this.sizes[n];) a -= this.sizes[n++];
				o = Math.max(0, this.written - this.consumed);
				o || (a = 0);
			} else n = this.blocks.length, a = o = 0;
			let l = s.packets.slice(o), h = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2), f = {
				...s,
				revision: h,
				packets: i ? l.concat(i) : l,
				blocks: r ? this.blocks.slice(n) : this.blocks,
				skip: a || undefined
			}, c = false;
			try {
				if (__dyStore.setItem(e, JSON.stringify(f)), c = true, this.revision = h, r) {
					let u = this.blocks.slice(0, n);
					this.blocks = f.blocks;
					this.sizes = this.sizes.slice(n);
					this.owner = s.proof;
					this.skipped = a;
					this.written = o;
					this.consumed = 0;
					deleteReplaySegments(u);
				}
			} catch {}
			if (c && !this.busy && l.length >= 140 && this.owner === s.proof && typeof indexedDB < "u") {
				this.busy = true;
				let u = e + "/" + h;
				jA(u, l).then(() => {
					if (this.retired || this.owner !== s.proof) {
						deleteReplaySegments([u]);
						return;
					}
					let d = loadReplay(e);
					if (!d || d.revision !== this.revision || d.packets.length < l.length) {
						deleteReplaySegments([u]);
						return;
					}
					try {
						let p = this.blocks.concat(u);
						__dyStore.setItem(e, JSON.stringify({
							...d,
							blocks: p,
							packets: d.packets.slice(l.length)
						}));
						this.blocks = p;
						this.sizes.push(l.length);
						this.written += l.length;
					} catch {
						deleteReplaySegments([u]);
					}
				}).catch(() => {}).finally(() => {
					this.busy = false;
				});
			}
			return c;
		}
		clear(e) {
			this.retired = true;
			try {
				let s = loadReplay(e);
				s && (s.revision || "") === this.revision && (__dyStore.removeItem(e), deleteReplaySegments(s.blocks || []));
			} catch {}
		}
	};
	var replayVersionTag = (t) => "795." + [
		t.rounds,
		t.life,
		t.force,
		t.armor,
		t.charge
	].join(""), replayError = new Error("Replay validation failed"), GA = /^\["(bank|pick|refresh)"/;
	function Gu(t, e, s = false, i = false, r = false) {
		let n = r ? 2750 : 10800, a = r ? 1 : 4, o = 0, l = 0, h = 0;
		for (let f = 0; f < e; f++) {
			let c = t[f];
			if (h += c.length + 1, c.startsWith("[\"bank\"") && l++, GA.test(c)) {
				o = f + 1;
				continue;
			}
			if (o && (l >= a || f >= n || h > 12e5)) return f === e - 1 && c.startsWith("[\"end\"") && f === o ? e : o;
		}
		return s && o && t[e - 1]?.startsWith("[\"sync\"") ? o : e;
	}
	function Ou(t, e, s) {
		let i = parseInt(t.slice(0, 8), 16) % 6e5;
		return Math.max(0, s + 4e3 + i - e);
	}
	async function oh(t, e, s, i, r, n, a = r.length === 0, o = false) {
		let l = readQuotaUntil();
		if (l) throw new DailyQuotaError(l);
		if (r.length) {
			let c = parseInt(t.slice(0, 8), 16) % 6e5;
			try {
				await tn("replay", c);
			} catch (u) {
				if (!(u instanceof DailyQuotaError) || !o && (!a || !r[r.length - 1].startsWith("[\"end\""))) throw u;
				await tn("finish", c);
			}
		}
		let h = new AbortController(), f = window.setTimeout(() => h.abort(), r.length ? 45e3 : 6500);
		try {
			let c = "[" + JSON.stringify(i) + "," + JSON.stringify(i ? s : {
				...s,
				rules: 795
			}) + (r.length ? "," + r.join(",") : "") + "]", u = await __localFetch("/api/v2/replay", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-Run": t,
					...!i && !r.length ? { "X-Start": replayVersionTag(s) } : {},
					...i.startsWith("m4.") ? { "X-Recovery": "m4" } : {},
					"X-Preview": a ? "1" : "0",
					...a && r.length ? { "X-Next": replayVersionTag(s) } : {},
					"X-Guest": e ? "1" : "0",
					"X-Publish": n ? "1" : "0"
				},
				body: c,
				signal: h.signal,
				credentials: "omit",
				cache: "no-store",
				redirect: "error",
				referrerPolicy: "no-referrer"
			});
			if (Ja(u), !u.headers.get("content-type")?.includes("application/json")) throw Error("unavailable");
			let d = await u.json();
			if (u.status === 422 && d.error === "invalid") throw replayError;
			if (!u.ok || !Number.isSafeInteger(d.seed) || typeof d.state != "string") throw Error("unavailable");
			if (r.length) {
				let p = JSON.parse(r[r.length - 1]);
				if (d.state !== p[p.length - 1] || d.frame !== Number(d.state.split("/")[0])) throw Error("wrong receipt");
				let m = p[0], A = m === "sync" ? "time" : m === "pick" || m === "refresh" ? "save" : m;
				if (A !== d.kind || (A === "save" || A === "bank") && !d.ticket?.startsWith("v1.")) throw Error("unsigned");
				if ((n || m === "end") && (!d.result || !Number.isSafeInteger(d.result.best) || d.saved !== Number(d.state.split("/")[1]) || d.result.best < d.saved)) throw Error("not committed");
			} else if (d.kind !== "ready" || !d.ranked || !d.ticket) throw Error("start not confirmed");
			return d;
		} finally {
			window.clearTimeout(f);
		}
	}
	var replaySeen = new Set(), replayPending = new Set(), nn = false, lh = 0, Ya = (t) => t.startsWith("v1.") || t.startsWith("m4.") || qa(t) || isPacketTag(t), isOffline = () => typeof navigator < "u" && navigator.onLine === false, qu = (t) => Ou(t, Date.now(), Date.now() >= eventStart2 ? eventEnd2 : eventStart), Ku = 14400, Wu = "gatefront.retry.2";
	function Vu() {
		try {
			return Math.max(0, Math.min(9e5, Number(__dyStore.getItem(Wu) || 0) - Date.now()));
		} catch {
			return 0;
		}
	}
	function OA(t) {
		try {
			__dyStore.setItem(Wu, String(Date.now() + t));
		} catch {}
	}
	var on;
	function $a(t, e) {
		if (e?.startsWith("v1.")) try {
			let [s, i, r, n, a] = JSON.parse(e.slice(48));
			!n && a === 795 && Number.isSafeInteger(s) && Number.isSafeInteger(i) && i > 0 && (on = {
				token: t,
				proof: e,
				seed: i,
				issued: s,
				code: replayVersionTag(r)
			});
		} catch {}
	}
	var Za = (t) => Math.floor((t + 8 * 36e5 + 3 * 864e5) / 6048e5), bs;
	function _a(t, e) {
		if (!e || !Number.isSafeInteger(e.period) || !Number.isSafeInteger(e.best) || !Number.isSafeInteger(e.weekly)) return;
		let s = bs?.token === t && bs.period === e.period ? bs.minimum : 0;
		bs = {
			token: t,
			period: e.period,
			minimum: Math.max(s, Math.min(e.best, e.weekly))
		};
	}
	var oi = class t {
		constructor(e, s, i, r) {
			this.token = e;
			this.base = s;
			this.lost = i;
			this.notify = r;
			this.fresh = false;
			this.belowBoth = false;
			this.clock = 0;
			this.keys = [];
			this.history = [];
			this.pending = [];
			this.ready = false;
			this.closed = false;
			this.guest = false;
			this.privateRun = false;
			this.prefetched = false;
			this.signedIn = false;
			this.proof = "";
			this.seed = 0;
			this.state = "";
			this.storageKey = "";
			this.durable = 0;
			this.journal = new ai();
			this.continuing = false;
			this.resuming = false;
			this.nextBackup = 0;
			this.writingFailed = false;
			this.lastSync = -1;
			this.restoring = false;
			this.timer = 0;
			this.failures = 0;
			this.smaller = 0;
			this.progressTick = 0;
			this.progressTarget = 0;
			this.busy = false;
			this.target = 0;
			this.publish = false;
			this.lastWrite = 0;
			this.checkpointAt = 0;
			this.sampled = false;
			this.signedScore = 0;
			this.delayed = false;
			this.synced = 0;
			this.disconnect = () => {
				this.ready = false;
				this.notify?.(this.synced);
			};
			this.reconnect = () => {
				!this.closed && !this.busy && this.target && !this.timer && this.flush();
			};
		}
		beaten(e) {
			if (!this.fresh || this.restoring || this.resuming || this.continuing || this.guest || this.lastWrite || this.writingFailed || !bs || !this.proof.startsWith("v1.") || bs.token !== this.token || bs.minimum <= e || !Number.isSafeInteger(e) || e < 0) return false;
			try {
				let s = JSON.parse(this.proof.slice(48))[0];
				return bs.period === Za(s) && bs.period === Za(Date.now());
			} catch {
				return false;
			}
		}
		get awaitingName() {
			return this.privateRun && !this.closed;
		}
		register() {
			this.signedIn = true;
			this.privateRun && (this.privateRun = false, this.target && this.reconnect());
		}
		get replayPercent() {
			return this.progressTarget > 0 && this.progressTick ? Math.min(99, Math.floor(100 * this.progressTick / this.progressTarget)) : 0;
		}
		get protectedScore() {
			return Math.max(this.signedScore, this.synced);
		}
		get waiting() {
			return !this.closed && !this.privateRun && (!this.ready || this.busy || this.target > 0);
		}
		get connected() {
			return (this.ready || this.privateRun) && !this.closed && !isOffline();
		}
		get backedUp() {
			return this.durable > 0 && !this.writingFailed;
		}
		get rules() {
			return this.proof.startsWith("m4.") ? 795 : qa(this.proof) || this.proof.startsWith("p1.") ? 770 : this.proof.startsWith("p2.") ? 790 : this.proof.startsWith("p3.") ? 791 : this.proof.startsWith("p4.") ? 792 : this.proof.startsWith("p5.") ? 793 : this.proof.startsWith("p6.") ? 794 : this.proof.startsWith("p7.") ? 796 : this.proof.startsWith("p9.") ? 795 : this.proof.startsWith("p8.") ? 797 : 795;
		}
		get localRun() {
			return this.proof.startsWith("m4.") || qa(this.proof) || isPacketTag(this.proof);
		}
		get storageFull() {
			return this.writingFailed;
		}
		async open(e, s = false, i = false) {
			if (this.fresh = !e && !s, this.guest = s, this.proof = e, this.listen(), !e && !s && on && on.token === this.token) {
				let r = on, n = Date.now();
				if (on = undefined, Math.abs(n - r.issued) < 9e4 && Za(r.issued) === Za(n) && replayVersionTag(this.base) === r.code) return this.seed = r.seed, this.proof = r.proof, this.prefetched = true, this.seed;
			}
			if (!e && i && s && Date.now() >= Yr) {
				let r = await Su(this.token, this.base, Date.now());
				return this.privateRun = true, this.delayed = true, this.proof = r.proof, this.seed = r.seed, this.seed;
			}
			if (eventWindowEnd() || isOffline()) {
				if (!e) {
					let r = await (eventWindowEnd() === eventEnd2 ? Ru : Tu)(this.token, this.base, Date.now());
					this.seed = r.seed;
					this.proof = r.proof;
				}
				return this.delayed = true, this.seed || undefined;
			}
			try {
				let r = await oh(this.token, s, this.base, e, [], false);
				return r.reserved && !e && (this.prefetched = true), _a(this.token, r.bounds), this.ready = true, this.proof = r.ticket, this.state = r.state, this.seed = r.seed, this.top = r.top, this.privateRun = !this.signedIn && s && !e && r.visitor === true, this.synced = r.saved || 0, this.resuming = !!e, r.seed;
			} catch (r) {
				if (e && r !== replayError) return;
				this.close(r === replayError);
			}
		}
		bind(e) {
			return this.prefetched && e.seed === this.seed && runTicks(e) === 0 && e.score === 0 && (this.ready = true, this.state = runSummary(e)), !(!this.closed && !this.ready && this.proof && (e.scoreTicket === this.proof || this.localRun && this.seed === e.seed || this.resuming)) && (!this.ready || this.seed !== e.seed || this.state !== runSummary(e)) ? (this.close(true), false) : (this.seed = e.seed, this.clock = runTicks(e), this.game = e, e.scoreTicket = this.proof, this.storageKey = Xa + Date.now() + "-" + e.seed + "-" + Math.random().toString(36).slice(2, 9), Ji(this.storageKey).then((i) => {
				this.closed ? i?.release() : this.lease = i;
			}), replaySeen.add(this.storageKey), this.nextBackup = this.clock + 1200, this.sampled = this.clock >= Ku, this.clock && (this.lastWrite = this.clock), !this.continuing && !this.history.length && e.round > 0 && (e.choosing || e.round > 1 && e.t === 0) && e.scoreTicket.startsWith("v1.") && this.history.push(JSON.stringify([
				"resume",
				runSummary(e),
				e.revision
			])), this.history.length && (this.persist(), !this.continuing && !this.history[0].startsWith("[\"resume\"") && this.request(true)), true);
		}
		suspend(e) {
			if (!(this.closed || e !== this.game || !this.proof)) return this.advance(runTicks(e), true), {
				proof: this.proof,
				packets: this.history.slice(),
				guest: this.guest
			};
		}
		transferred() {
			this.close();
			this.forget();
		}
		continueRoad(e, s, i, r) {
			return !Ya(i.proof) || !Array.isArray(i.packets) || !i.packets.every((n) => typeof n == "string") ? false : (this.proof = i.proof, this.history = i.packets.slice(), this.seed = e, this.state = s, this.guest = i.guest, this.privateRun = !r && isPacketTag(this.proof), this.resuming = true, this.continuing = true, this.ready = !this.privateRun && !isOffline() && !eventWindowEnd(), this.listen(), true);
		}
		listen() {
			window.addEventListener?.("online", this.reconnect);
			window.addEventListener?.("offline", this.disconnect);
		}
		request(e) {
			this.target = this.history.length;
			this.publish = this.publish || e;
			this.timer && this.history[this.target - 1]?.startsWith("[\"end\"") && !this.failures && (window.clearTimeout(this.timer), this.timer = 0);
			this.reconnect();
		}
		later(e) {
			this.closed || this.timer || (this.timer = window.setTimeout(() => {
				this.timer = 0;
				this.reconnect();
			}, e));
		}
		async flush() {
			if (this.busy || !this.target || this.closed || this.privateRun || isOffline()) return;
			let e = !this.restoring && this.history[this.target - 1]?.startsWith("[\"end\""), s = Math.max(e && !this.failures ? 0 : Vu(), readQuotaUntil() - Date.now(), readQuotaUntil2() - Date.now(), eventWindowEnd() - Date.now(), this.restoring || this.delayed || this.localRun ? qu(this.token) : 0);
			if (s > 0) {
				this.later(s);
				return;
			}
			if (this.restoring && (!this.drain?.renew() || !this.lease?.renew())) {
				this.close();
				return;
			}
			let i = Gu(this.history, this.target, !!this.restoreSlot, this.restoring, this.smaller > 0);
			i < this.target && (this.progressTarget = Math.max(this.progressTarget, this.progressTick + this.target));
			let r = this.history[this.target - 1]?.startsWith("[\"end\""), n = this.restoring && i < this.target && this.progressTick > 0 && this.signedScore >= 1e7 && this.checkpointAt - this.lastWrite >= 120 * 1500, a = this.publish && (i === this.target || n), o = !!r && this.progressTick > 0 && this.checkpointAt >= 120 * 3600 && this.target - i <= 5500;
			this.busy = true;
			try {
				let l = await oh(this.token, this.guest, this.base, this.proof, this.history.slice(0, i), a, !this.restoring && this.history[i - 1]?.startsWith("[\"end\""), o);
				if (this.closed) return;
				if (l.seed !== this.seed) throw replayError;
				!this.restoring && l.kind === "end" && $a(this.token, l.next);
				_a(this.token, l.bounds);
				this.failures = 0;
				this.ready = true;
				this.delayed = false;
				this.smaller && this.smaller--;
				l.result && (this.synced = Math.max(this.synced, l.saved || 0), this.lastWrite = l.frame || 1);
				let h = this.target === i;
				h && (this.target = 0, this.publish = false);
				let f = l.kind === "end" || this.restoring && i === this.history.length, c = this.pending.filter((u) => u.offset > i);
				for (let u of this.pending) u.offset <= i && u.ready(u.offset === i ? l : undefined);
				if (this.pending = c, l.ticket) {
					this.journal.acknowledge(i);
					this.progressTick += i;
					h && (this.progressTarget = this.progressTick = 0);
					this.proof = l.ticket;
					this.checkpointAt = l.frame;
					this.signedScore = Number(l.state.split("/")[1]) || 0;
					this.sampled = true;
					this.history.splice(0, i);
					this.target = Math.max(0, this.target - i);
					for (let u of this.pending) u.offset -= i;
					if (this.game && (this.game.scoreTicket = l.ticket), !f && this.history.length) {
						let u;
						this.game?.live && (this.advance(runTicks(this.game), true), u = JSON.stringify(["sync", runSummary(this.game)]));
						this.persist(u);
					} else !f && this.signedScore > this.synced ? this.persist(JSON.stringify(["sync", l.state])) : f || this.forget();
				}
				if (l.kind === "time" && this.restoring && this.restored?.(l), this.notify?.(this.synced), f) {
					if (!l.result) throw Error("missing committed result");
					this.forget();
					this.close();
					return;
				}
				this.target && this.later(this.restoring ? 540 + Math.random() * 720 : 150);
			} catch (l) {
				if (this.closed) return;
				if (this.ready = false, l === replayError) {
					this.storageKey && replayPending.add(this.storageKey);
					this.close(true);
					return;
				}
				if (this.notify?.(this.synced), l instanceof DailyQuotaError) {
					let f = Math.max(1e3, l.until - Date.now());
					this.later(f);
					return;
				}
				this.smaller = 2;
				let h = Math.ceil([
					5e3,
					3e4,
					12e4,
					3e5,
					9e5
				][Math.min(4, this.failures++)] * (1 + Math.random() * .2));
				OA(h);
				this.later(h);
			} finally {
				this.busy = false;
			}
		}
		queue(e, s = false) {
			this.closed || (this.history.push(JSON.stringify(e)), s && this.persist());
		}
		advance(e, s = false) {
			if (!this.closed) for (; e - this.clock >= xl || s && (e > this.clock || this.keys.length > 0);) this.clock = Math.min(e, this.clock + xl), this.queue([
				"move",
				this.clock,
				this.keys
			]), this.keys = [];
		}
		update(e) {
			if (e !== this.game) return;
			let s = runTicks(e);
			this.advance(s);
			s >= this.nextBackup && e.live && (this.nextBackup = s + 1200, this.advance(s, true), s >= Ku && !this.sampled ? (this.sampled = true, this.sync(e)) : this.persist(JSON.stringify(["sync", runSummary(e)])));
		}
		input(e, s, i = 0) {
			if (this.closed || this.game !== e || e.end || e.choosing) return;
			let r = runTicks(e);
			this.advance(r);
			let n = this.keys, a = n.length;
			a >= 3 && n[a - 3] === r && n[a - 2] === s && s !== 3 ? n[a - 1] = i : n.push(r, s, i);
		}
		sync(e) {
			this.closed || this.game !== e || e.end || e.choosing || this.lastSync === runTicks(e) || (this.advance(runTicks(e), true), this.lastSync = this.clock, this.queue(["sync", runSummary(e)], true), !this.target && this.writingFailed && this.request(true));
		}
		submit(e, s, i = null) {
			if (this.closed || this.game !== e) return Promise.resolve(undefined);
			this.advance(runTicks(e), true);
			this.keys = [];
			let r = runSummary(e);
			return s === "end" && (this.game = undefined), s === "end" && !this.busy && !this.target && this.beaten(e.score) ? (this.belowBoth = true, this.forget(), this.close(), Promise.resolve(undefined)) : new Promise((n) => {
				if (this.closed) {
					n(undefined);
					return;
				}
				this.pending.push({
					offset: this.history.length + 1,
					ready: n
				});
				this.queue(s === "pick" || s === "refresh" ? [
					s,
					i,
					r
				] : [s, r], true);
				let a = !this.checkpointAt, o = this.clock - this.checkpointAt >= 120 * 720 || this.history.length >= 10100, l = this.clock === this.checkpointAt && this.pending.length === 1 && this.resuming, h = s === "bank" && e.score >= 1e7 && this.clock - this.lastWrite >= 120 * 1500;
				if (s === "end" || this.writingFailed || a && !this.beaten(e.score) || o || l || h) {
					let f = s === "end" || s === "bank" && (this.writingFailed || h || !this.lastWrite && this.clock >= 86400);
					s === "bank" && a && !this.busy && !this.timer && this.backedUp && !this.privateRun ? (this.target = this.history.length, this.publish = this.publish || f, this.later(1500)) : this.request(f);
				} else !this.busy && !this.target && n(undefined);
			});
		}
		persist(e) {
			if (!this.storageKey || !this.proof) return;
			this.lease?.renew();
			let s = this.journal.save(this.storageKey, {
				proof: this.proof,
				guest: this.guest,
				untilNamed: this.privateRun || undefined,
				seed: this.seed,
				slot: this.game?.saveId || this.restoreSlot,
				packets: this.history
			}, e);
			s ? this.durable = this.history.length + (e ? 1 : 0) : this.privateRun && !isPacketTag(this.proof) && (this.privateRun = false, this.reconnect());
			this.writingFailed === s && (this.writingFailed = !s, this.notify?.(this.synced));
		}
		forget() {
			this.durable = 0;
			this.storageKey && this.journal.clear(this.storageKey);
			this.journal = new ai();
		}
		managed(e, s) {
			this.history.forEach((i, r) => {
				i.startsWith("[\"move\"") || i.startsWith("[\"sync\"") || i.startsWith("[\"resume\"") || this.pending.push({
					offset: r + 1,
					ready: (n) => {
						n && s?.(n, e, i);
					}
				});
			});
		}
		async resumeSlot(e, s) {
			let i = runSummary(e);
			for (let r of replayKeys()) {
				let n = loadReplay(r);
				if (!(!n || !e.saveId || n.slot !== e.saveId || n.seed !== e.seed)) try {
					let a = await ah(r);
					if (!a || !Ya(a.proof)) continue;
					for (let o = a.packets.length - 1; o >= 0; o--) {
						let l = a.packets[o];
						if (!/^\["(bank|refresh|pick)"/.test(l)) continue;
						let h = JSON.parse(l);
						if (h[h.length - 1] === i) return this.seed = a.seed, this.guest = s, this.proof = a.proof, this.privateRun = !!a.untilNamed && s && !this.signedIn, this.history = a.packets.slice(0, o + 1), this.managed(), this.history.push(JSON.stringify([
							"resume",
							i,
							e.revision
						]), JSON.stringify(["sync", i])), this.resuming = true, this.listen(), true;
					}
				} catch {}
			}
			return false;
		}
		static recoverSlots(e, s) {
			if (!e?.length) return;
			let i = e.filter((n) => n.score > s && (n.paused?.evidence || n.scoreTicket?.startsWith("v1.")));
			if (!i.length) return;
			let r = new Set(replayKeys().map((n) => loadReplay(n)?.seed));
			i.sort((n, a) => a.score - n.score);
			for (let n of i) {
				let a = n.paused?.evidence, o = a?.proof || n.scoreTicket;
				if (!(!o || !Ya(o) || r.has(n.seed))) try {
					let l = n.paused?.state;
					if (!a) {
						let [, , , u] = JSON.parse(o.slice(48));
						if (!u || u.seed !== n.seed || u.score !== n.score) continue;
						l = runSummary(bt.restore(u));
					}
					if (!l || Number(l.split("/")[1]) !== n.score) continue;
					let h = a?.packets.slice() || [];
					if (!h.every((u) => typeof u == "string" && u.startsWith("["))) continue;
					let f = Xa + "saved-" + n.seed + "-" + Math.round(n.elapsed * 120);
					if (replayPending.has(f) || __dyStore.getItem(f) !== null) continue;
					new ai().save(f, {
						proof: o,
						seed: n.seed,
						guest: a?.guest ?? false,
						slot: n.saveId,
						packets: h
					}, JSON.stringify(["sync", l])) && r.add(n.seed);
				} catch {}
			}
		}
		static queued() {
			return replayKeys().filter((e) => !replaySeen.has(e) && !replayPending.has(e) && !!loadReplay(e)).length;
		}
		static async restore(e, s, i, r, n = () => false) {
			if (nn || lh) return;
			let a = (d) => {
				lh = window.setTimeout(() => {
					lh = 0;
					t.restore(e, s, i, r, n);
				}, d);
			}, o = (d) => !replaySeen.has(d) && !replayPending.has(d) && (n() || !loadReplay(d)?.untilNamed), h = replayKeys().filter(o).map((d) => {
				let p = loadReplay(d)?.packets, m = 0;
				try {
					if (p?.length) {
						let A = JSON.parse(p[p.length - 1]), v = Number(String(A[A.length - 1]).split("/")[1]);
						Number.isSafeInteger(v) && v > 0 && (m = v);
					}
				} catch {}
				return {
					k: d,
					points: m
				};
			}).sort((d, p) => p.points - d.points).map((d) => d.k);
			if (!h.length) {
				r?.();
				return;
			}
			let f = Math.max(Vu(), qu(e), eventWindowEnd() - Date.now(), readQuotaUntil() - Date.now(), readQuotaUntil2() - Date.now());
			if (f > 0) {
				a(f);
				return;
			}
			if (isOffline()) {
				a(12e3);
				return;
			}
			nn = true;
			let c = await Ji("restore");
			if (!c) {
				nn = false;
				a(6500 + Math.random() * 3e3);
				return;
			}
			let u = false;
			for (let d of h) {
				let p = await Ji(d);
				if (!p) {
					u = true;
					continue;
				}
				let m = false;
				try {
					let A = await ah(d);
					if (!A || !Ya(A.proof) || replaySeen.has(d) || (A.untilNamed || isPacketTag(A.proof)) && !n()) continue;
					if (!/^\["(bank|pick|refresh|sync|end)"/.test(A.packets[A.packets.length - 1])) {
						replayPending.add(d);
						continue;
					}
					let v = new t(e, s, () => {});
					v.restored = (g) => i(g);
					v.proof = A.proof;
					v.seed = A.seed;
					v.guest = A.guest;
					v.restoring = true;
					v.storageKey = d;
					v.history = A.packets;
					v.durable = A.packets.length;
					v.journal = new ai(A);
					replaySeen.add(d);
					v.restoreSlot = A.slot;
					v.managed(A.slot, i);
					v.lease = p;
					v.drain = c;
					v.releaseQueue = () => {
						nn = false;
						replayKeys().some(o) ? a(2200 + Math.round(Math.random() * 3800)) : r?.();
					};
					v.listen();
					m = true;
					v.request(true);
					return;
				} catch {} finally {
					m || p.release();
				}
			}
			c.release();
			nn = false;
			u ? a(12e3 + Math.random() * 5e3) : r?.();
		}
		close(e) {
			if (!this.closed) {
				this.closed = true;
				this.ready = false;
				replaySeen.delete(this.storageKey);
				window.clearTimeout(this.timer);
				window.removeEventListener?.("online", this.reconnect);
				window.removeEventListener?.("offline", this.disconnect);
				for (let s of this.pending) s.ready();
				this.pending.length = this.keys.length = this.history.length = 0;
				this.game = undefined;
				e !== undefined && this.lost(e);
				this.lease?.release();
				this.drain?.release();
				this.releaseQueue?.();
			}
		}
	};
	var qA = "";
	function eo(t) {
		return (t || "").split("+").flatMap((e) => buildSlots.filter((s) => s === e).map((s) => buildSlotInfo[s].title)).join(" × ");
	}
	function Xu(t) {
		let e = buildSlots.slice().sort((s, i) => t.marks[i] - t.marks[s]);
		return t.marks[e[0]] ? e.filter((s, i) => !i || t.marks[s] >= Math.max(3, t.marks[e[0]] * .51)).slice(0, 2).join("+") : "";
	}
	var Ju = [
		[
			"#6affff",
			"#167ae9",
			"战斗纪念"
		],
		[
			"#ffe682",
			"#f09212",
			"巅峰冠军"
		],
		[
			"#eefaff",
			"#77b5f3",
			"荣耀亚军"
		],
		[
			"#ffcd93",
			"#fa6a37",
			"勇毅季军"
		]
	], rankingTitle = (t) => t.combo !== undefined ? "本局战绩" : t.week ? "本周排行榜" : "全球排行榜";
	function KA(t, e) {
		let { place: s, table: i } = t, r = !i && s.rank > 0 && s.rank <= 3 ? s.rank : 0, [n, a, o] = Ju[r], l = window.__erCanvas(1080, 1440);
		l.width = 1080;
		l.height = 1440;
		let h = l.getContext("2d", { alpha: false }), f = (A, v, g, b, k) => {
			h.fillStyle = k;
			h.fillRect(A, v, g, b);
		};
		function c(A, v, g, b, k = "#fff", w = "left", B = 964) {
			h.font = "900 " + b + "px \"Bahnschrift\",\"Arial Black\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif";
			h.textBaseline = "middle";
			h.textAlign = w;
			h.fillStyle = k;
			h.fillText(A === s.nickname || i?.some((x) => x.nickname === A) ? A : translate(A), v, g, B);
		}
		function u(A, v) {
			h.beginPath();
			h.moveTo(A[0], A[1]);
			for (let g = 2; g < A.length; g += 2) h.lineTo(A[g], A[g + 1]);
			h.closePath();
			h.fillStyle = v;
			h.fill();
		}
		function d(A, v, g, b) {
			let k = [];
			for (let w = 0; w < 10; w++) {
				let B = w * Math.PI / 5, x = w % 2 ? .48 * g : g;
				k.push(A + Math.sin(B) * x, v - Math.cos(B) * x);
			}
			u(k, b);
		}
		f(0, 0, 1080, 1440, "#06162d");
		e.naturalWidth && h.drawImage(e, e.naturalWidth * .24, 0, e.naturalWidth * .74, e.naturalHeight, 0, 0, 1080, 822);
		let p = h.createLinearGradient(0, 0, 0, 810);
		p.addColorStop(0, "#04173557");
		p.addColorStop(.37, "#06173300");
		p.addColorStop(.74, "#071832cb");
		p.addColorStop(1, "#06162d");
		h.fillStyle = p;
		h.fillRect(0, 0, 1080, 826);
		let m = h.createLinearGradient(0, 0, 782, 0);
		if (m.addColorStop(0, "#06162dee"), m.addColorStop(1, "#0a244500"), h.fillStyle = m, h.fillRect(0, 0, 1080, 822), f(0, 0, 1080, 15, n), f(0, 1424, 1080, 16, a), h.save(), h.transform(1, -.04, -.14, 1, 0, 0), currentLang.startsWith("zh") ? (c("无尽", 88, 115, 78), c("公路", 248, 115, 78, "#ffd453")) : c("ENDLESS ROAD", 78, 106, 74), h.restore(), c("E N D L E S S R O A D", 74, 181, 28, n), i) f(43, 315, 994, 920, "#041630e8"), c(rankingTitle(t), 80, 388, 62), c("TOP  10", 990, 388, 50, n, "right"), i.slice(0, 10).forEach((A, v) => {
			let g = 491 + v * 73, b = A.rank <= 3 ? Ju[A.rank][0] : "#fff";
			v % 2 === 0 && f(62, g - 34, 956, 68, "#1b41668a");
			c(String(A.rank), 128, g, 43, b, "center");
			c(A.nickname, 201, g, 38, b, "left", 395);
			c(formatNumber(A.best), 986, g, 45, b, "right", 354);
		});
		else {
			h.save();
			h.translate(241, r === 1 ? 447 : 411);
			r === 1 && u([
				-103,
				-124,
				-135,
				-214,
				-52,
				-166,
				0,
				-239,
				52,
				-166,
				133,
				-214,
				103,
				-124
			], n);
			for (let v of [-1, 1]) {
				h.save();
				h.scale(v, 1);
				for (let g = 0; g < 3; g++) {
					let b = g * 37 - 61, k = r === 2 ? 212 - g * 26 : 187 - g * 22;
					u([
						76,
						b,
						k,
						b - (r === 3 ? 30 : 12),
						k - 24,
						b + 21,
						87,
						b + 34
					], g === 1 ? a : n);
				}
				h.restore();
			}
			for (let [v, g] of [
				[1, n],
				[.92, a],
				[.84, "#0a2444"]
			]) h.save(), h.scale(v, v), u([
				-120,
				-111,
				0,
				-143,
				120,
				-111,
				105,
				62,
				0,
				158,
				-105,
				62
			], g), h.restore();
			s.rank ? c(String(s.rank), 0, 1, 133, n, "center", 180) : d(0, -7, 88, n);
			h.restore();
			c(rankingTitle(t) + "   /   " + (r ? o : s.rank ? "第 " + formatNumber(s.rank) + " 名" : "无尽战线"), 73, 649, 44, n);
			c(s.nickname, 70, 759, 85, "#fff", "left", 930);
			c(formatNumber(s.best), 60, 915, 161, "#ffde68", "left", 942);
			c((t.combo !== undefined ? "本局战斗分" : "个人最高战斗分") + (s.rank ? "     ·     第 " + formatNumber(s.rank) + " 名" : ""), 73, 1030, 38, "#b9dfff");
			f(71, 1081, 938, 2, "#4481a6");
			[
				[formatNumber(s.meters), "行进 / m"],
				[formatNumber(s.bosses), "击破首领"],
				t.combo !== undefined ? [formatNumber(t.combo), "最高连击"] : [eo(s.build) || "无尽战线", s.build ? "主力组合" : "挑战模式"]
			].forEach(([v, g], b) => {
				c(v, 217 + b * 323, 1150, 55, "#fff", "center", 302);
				c(g, 217 + b * 323, 1218, 31, "#a4cae5", "center");
			});
			t.kills !== undefined && c("击破 " + formatNumber(t.kills) + "    /    " + (eo(s.build) || "单人作战"), 72, 1290, 32, n);
		}
		return f(0, 1332, 1080, 92, n), c(i ? "挑战前十" : "挑战这项纪录", 70, 1379, 39, "#08192d"), c("无尽公路", 1012, 1379, 45, "#08192d", "right"), l;
	}
	async function to(t) {
		if (document.getElementById("posterDialog")) return;
		let e = window.__erCreate("dialog");
		e.id = "posterDialog";
		e.setAttribute("aria-label", "分享" + rankingTitle(t));
		e.innerHTML = "<div class=\"sheetImage\"></div><div class=\"sheetTools\"><h2>分享" + rankingTitle(t) + "</h2><p role=\"status\">正在生成高清战报…</p><button class=\"go\" disabled>保存图片</button><button class=\"second send\" disabled>系统分享</button><button class=\"second copy\">复制战绩和链接</button><button class=\"sheetBack\">返回游戏</button></div>";
		window.__erSafeEl(document.body).appendChild(e);
		translateTree(e);
		let s = e.querySelector("p"), i = e.querySelector(".go"), r = e.querySelector(".send"), n = t.place, a = translate("无尽公路") + " · " + translate(rankingTitle(t)) + " · " + (t.table ? translate("挑战前十") : n.nickname + " " + formatNumber(n.best) + " " + translate("分") + (n.rank ? " · #" + n.rank : "")) + `
` + qA, o = "";
		e.onclose = () => {
			o && o.startsWith("blob:") && URL.revokeObjectURL?.(o);
			e.remove();
		};
		e.querySelector(".sheetBack").onclick = () => e.close();
		e.querySelector(".copy").onclick = async () => {
			try {
				await navigator.clipboard.writeText(a);
				s.textContent = translate("战绩和试玩链接已复制");
			} catch {
				s.textContent = a;
				s.style.userSelect = "text";
			}
		};
		e.showModal();
		try {
			let l = window.__erQuery("img.poster");
			l.naturalWidth || await window.__erDecode(l).catch(() => {});
			let h = KA(t, l), f = await new Promise((d, p) => h.toBlob((m) => m ? d(m) : p(), "image/png"));
			if (!e.isConnected) return;
			window.__erReleaseCanvas(h);
			let c = new File([f], "EndlessRoad-" + n.best + ".png", { type: "image/png" });
			o = await new Promise((d) => { let r = new FileReader(); r.onload = () => d(r.result); r.onerror = () => d(""); r.readAsDataURL(f); });
			let u = new Image();
			u.src = o;
			u.alt = rankingTitle(t) + "海报";
			e.querySelector(".sheetImage").append(u);
			window.__erSetDisabled(i, false);
			i.onclick = () => {
				let d = window.__erCreate("a");
				d.href = o;
				d.download = c.name;
				e.append(d);
				d.click();
				d.remove();
				s.textContent = translate("已请求保存，手机也可长按图片存储");
			};
			r.hidden = !navigator.share;
			window.__erSetDisabled(r, false);
			r.onclick = async () => {
				try {
					await navigator.share(navigator.canShare?.({ files: [c] }) ? {
						files: [c],
						text: a
					} : { text: a });
				} catch (d) {
					d.name !== "AbortError" && (s.textContent = "系统分享不可用，可保存图片或复制链接");
				}
			};
			s.textContent = translate("1080 × 1440 PNG　·　可长按保存");
		} catch {
			s.textContent = "图片生成失败，仍可复制文字和链接。";
		}
	}
	// 排行榜：本地身份+联网提交，离线时回退本地记录
	var rankingKey = "gatefront.ranking.1", Yu = {
		"zh-CN": ["成绩已存本机 · 取名后自动核验", "取名后自动提交本机战绩，请勿清除浏览器数据。"],
		"zh-TW": ["成績已存本機 · 取名後自動驗證", "取名後自動提交本機戰績，請勿清除瀏覽器資料。"],
		en: ["Saved here · Name to rank", "Your runs sync after naming. Keep your browser data."],
		ja: ["端末に保存済み · 名前で登録", "名前の設定後に自動で同期します。ブラウザのデータを消さないでください。"],
		ko: ["기기에 저장됨 · 이름 등록 후 반영", "이름을 정하면 동기화됩니다. 브라우저 데이터를 유지하세요."],
		es: ["Guardado · Nombre para clasificar", "Se sincroniza al elegir nombre. Conserva los datos del navegador."],
		pt: ["Salvo · Nome para classificar", "Sincronização após escolher nome. Mantenha os dados do navegador."],
		fr: ["Sauvé · Nom pour le classement", "Synchro après choix du nom. Gardez les données du navigateur."],
		de: ["Lokal · Mit Name zur Rangliste", "Abgleich nach Namenswahl. Browserdaten behalten."],
		id: ["Tersimpan · Beri nama", "Skor disinkronkan setelah diberi nama. Simpan data peramban."]
	}, rankingText = (t) => (Yu[currentLang] || Yu.en)[t], rankingOfflineText = "暂时无法连接排行榜，仍可正常游戏。", rankingErrors = {
		name: "请输入 1 至 12 个字符，以字母、汉字或数字开头。",
		taken: "这个昵称已有玩家使用，换一个试试。",
		unknown: "未找到你的昵称，请重新登记。",
		invalid: "本次成绩未通过校验，本地记录已保留。",
		ticket: "无法验证这局游戏，新的对局可继续上榜。"
	};
	async function hh(t, e = false, s = false, i = false) {
		if (eventWindowEnd()) throw Error("实时计分暂停，恢复后自动核验。");
		if (location.protocol === "file:") throw Error("离线版不支持联网排名，请从线上试玩地址进入。");
		await tn(t?.action === "join" ? "name" : e ? "preview" : "board");
		let r = new AbortController(), n = window.setTimeout(() => r.abort(), 6500);
		try {
			let a = await __localFetch(i ? s ? "/api/v2/board?scope=week&both=1" : "/api/v2/board?both=1" : s ? "/api/v2/board?scope=week" : e ? "/api/v2/board?limit=10" : "/api/v2/board", {
				method: t ? "POST" : "GET",
				headers: t ? { "Content-Type": "application/json" } : {},
				body: t ? JSON.stringify(t) : undefined,
				signal: r.signal,
				cache: "no-store",
				credentials: "omit",
				referrerPolicy: "no-referrer",
				redirect: "error"
			});
			if (Ja(a), !a.headers.get("content-type")?.includes("application/json")) throw Error();
			let o = await a.json();
			if (!a.ok) throw Error(rankingErrors[o.error] || rankingOfflineText);
			return o;
		} catch (a) {
			throw a instanceof DailyQuotaError || a instanceof Error && Object.values(rankingErrors).includes(a.message) ? a : Error(rankingOfflineText);
		} finally {
			clearTimeout(n);
		}
	}
	function loadRankingIdentity() {
		try {
			let t = JSON.parse(__dyStore.getItem(rankingKey) || "null");
			if (t && typeof t.nickname == "string" && /^[0-9a-f]{64}$/.test(t.token) && Number.isSafeInteger(t.best)) return t;
		} catch {}
	}
	var errorText = (t) => t instanceof Error ? t.message : rankingOfflineText;
	function VA() {
		let a = new Uint8Array(32); if (globalThis.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (let i = 0; i < 32; i++) a[i] = Math.floor(Math.random() * 256); return Array.from(a, (t) => t.toString(16).padStart(2, "0")).join("");
	}
	function makeEl(t, e, s) {
		let i = window.__erCreate(t);
		return i.textContent = translate(e), s.append(i), i;
	}
	var so = class {
		constructor(e) {
			this.profile = e;
			this.week = false;
			this.targets = [];
			this.previous = 0;
			this.recordAt = 0;
			this.lastRank = 0;
			this.lastBest = 0;
			this.flashUntil = 0;
			this.nextHint = 0;
			this.previewHigh = 0;
			this.nextScore = 0;
			this.targetRank = 0;
			this.noticeUntil = 0;
			this.link = "";
			this.player = loadRankingIdentity();
			this.message = "";
			this.registering = false;
			this.nameIssue = "";
			this.verified = false;
			this.previewUntil = 0;
			this.revision = 0;
			this.scoreChanged = false;
			this.panelCache = new Map();
			this.pendingReads = new Map();
			this.version = 0;
			this.nameTimer = 0;
			this.nameTries = 0;
			this.refreshFails = 0;
			this.boardTimer = 0;
			this.badge();
			this.preview();
		}
		nextTarget(e) {
			this.nextScore = this.targetRank = 0;
			for (let s of this.targets) s.nickname !== this.name && s.best >= e && (this.nextScore = s.best, this.targetRank = s.rank);
		}
		race(e) {
			let s = this.placard ?? (this.placard = byId("chase")), i = e.live && !e.warning && !e.boss, r = this.message || !e.scoreTicket ? "local" : this.run?.awaitingName ? "guest" : this.run?.connected ? "live" : eventWindowEnd() ? "hold" : "retry";
			if (this.link !== r && ((this.link || r !== "live" && r !== "guest") && (s.textContent = r === "guest" ? rankingText(1) : translate(r === "local" ? "仅本机成绩 · 本局不上榜" : r === "hold" ? "维护中 · 操作暂存本机" : r === "retry" ? "重连中 · 操作暂存" : "已连接 · 分段核验"), s.className = r === "live" ? "" : "passed", this.flashUntil = this.noticeUntil = e.elapsed + 3), this.link = r), !this.name || e.elapsed < this.noticeUntil || r !== "live") {
				let a = !i || e.elapsed >= this.noticeUntil;
				s.hidden !== a && (s.hidden = a);
				return;
			}
			if (e.score !== this.previous) {
				let a = this.previous;
				this.previous = e.score;
				let o = "";
				if (this.recordAt > 0 && a <= this.recordAt && e.score > this.recordAt && (o = "刷新个人最高分"), this.nextScore && e.score > this.nextScore) {
					let l = this.targetRank;
					this.nextTarget(e.score);
					e.score > this.previewHigh && (o = "超过第 " + l + " 名的纪录");
				}
				o ? (this.flashUntil = e.elapsed + 2.2, s.textContent = "★ " + translate(o), s.className = "passed", e.fx("rank", e.x, 0, 1.33, 1, 16768343, o), i && s.animate?.([{
					transform: "translateY(-6px)",
					opacity: .3
				}, {
					transform: "translateY(0)",
					opacity: 1
				}], { duration: 240 })) : e.elapsed >= this.nextHint && e.elapsed >= this.flashUntil && this.nextScore && this.nextScore - e.score < 45e3 && this.nextScore >= this.previewHigh && (this.nextHint = e.elapsed + 9, this.flashUntil = e.elapsed + 2.5, s.className = "", s.textContent = "追赶第 " + this.targetRank + " 名　差 " + formatNumber(this.nextScore - e.score + 1) + " 分");
			}
			let n = !i || e.elapsed >= this.flashUntil;
			s.hidden !== n && (s.hidden = n);
		}
		shareRow(e, s, i, r = false) {
			let n = makeEl("button", r ? "分享我的排名" : "分享", i);
			n.className = "shareRank podium" + Math.min(4, e.rank);
			n.setAttribute("aria-label", r ? "分享我的排名" : "分享第 " + e.rank + " 名 " + e.nickname);
			n.onclick = () => {
				to({
					place: e,
					week: s
				});
			};
		}
		result(e) {
			let s = byId("shareResult"), i = byId("runStanding");
			if (!s) return;
			s.onclick = () => {
				to({
					place: {
						nickname: this.name || "无名队长",
						best: e.score,
						meters: Math.floor(e.distance),
						bosses: e.cleared,
						rank: e.score === this.lastBest ? this.lastRank : 0,
						build: Xu(e)
					},
					combo: e.bestCombo,
					kills: e.totalKills
				});
			};
			let r = () => {
				if (this.name || this.player?.pendingName) return;
				let a = s.parentElement;
				if (a.querySelector("#claimResult")) return;
				let o = window.__erCreate("button");
				o.id = "claimResult";
				o.className = "go";
				o.dataset.action = "alias";
				o.textContent = "取名上榜";
				a.classList.add("canClaim");
				s.textContent = "分享战绩";
				s.className = "second";
				a.prepend(o);
			}, n = () => {
				if (i.isConnected) {
					if (this.run?.belowBoth) {
						i.textContent = translate("未超过个人总榜及本周纪录");
						return;
					}
					if (this.message) {
						i.textContent = this.run?.synced ? "已核验 " + formatNumber(this.run.synced) + " 分" : "本局仅存本机";
						return;
					}
					if (!this.name) {
						if (!this.player?.best || !this.verified) {
							i.textContent = e.score ? "本局仅存本机" : "访客战绩";
							return;
						}
						i.textContent = "成绩已核验";
						r();
						return;
					}
					i.textContent = e.score === this.lastBest && this.lastRank ? "全球第 " + this.lastRank + " 名" : this.player?.best ? "个人最高 " + formatNumber(this.player.best) + " 分" : "本局暂无排名";
				}
			};
			if (this.run?.awaitingName) {
				let a = this.run;
				i.textContent = a.storageFull ? translate("暂存失败 · 请勿关页") : rankingText(0);
				r();
				let o = window.__erCreate("p");
				o.className = "fine";
				o.textContent = rankingText(1);
				s.parentElement.after(o);
				this.submitting?.then(() => {
					o.remove();
					this.run === a && this.name && n();
				});
				return;
			}
			if (this.submitting) {
				let a = this.run, o = !!(eventWindowEnd() || readQuotaUntil2() || readQuotaUntil()) && !!a?.backedUp;
				if (i.textContent = o ? "已暂存 · 待核验" : "正在核验成绩", o) {
					r();
					let h = window.__erCreate("p");
					h.className = "fine";
					h.textContent = "如关闭页面，请在 30 天内用同一浏览器重开游戏，保留网站数据。";
					s.parentElement.after(h);
					this.submitting.then(() => h.remove());
				}
				let l = window.setInterval(() => {
					if (!i.isConnected || a !== this.run || this.verified) {
						window.clearInterval(l);
						return;
					}
					let h = a?.replayPercent, f = a?.storageFull ? "暂存失败 · 请勿关页" : h ? "分段核验 " + h + "% · " + (a.backedUp ? "进度已保存" : "请保持页面打开") : a?.backedUp ? readQuotaUntil2() ? "已保存 · 早上 8 点后自动核验" : eventWindowEnd() ? "已暂存 · 待核验" : "待同步 · 记录已保存" : "正在重连核验";
					i.textContent !== f && (i.textContent = f);
				}, 1300);
				this.submitting.then(() => {
					window.clearInterval(l);
					n();
				});
			} else n();
		}
		get name() {
			return this.player?.nickname || "";
		}
		notice() {
			let e = !!eventWindowEnd();
			byId("maintenanceNotice").hidden = !e;
			e && setText("resumeTime", Date.now() >= eventWindowEnd() - 8 * 36e5 ? "今早 8 点后" : "明早 8 点后");
		}
		restoreSaved() {
			let e = this.profile, s = this.player;
			s?.nickname && !this.run && oi.recoverSlots(e.saves, s.best);
			s && oi.restore(s.token, e.base, (i, r, n) => {
				let a = r && e.saves.find((o) => o.saveId === r);
				if (a && !a.paused && !a.scoreTicket && i.ticket && n) {
					let o = JSON.parse(n);
					o[o.length - 1] === runSummary(bt.restore(a)) && (a.scoreTicket = i.ticket, saveProfile(e));
				}
				(i.result || i.kind === "time" && i.saved) && (s.best = Math.max(s.best, i.result?.best || i.saved || 0), this.remember(), this.badge(), i.result && (this.lastRank = i.result.rank, this.lastBest = i.result.best), this.scoreChanged = true);
			}, () => {
				this.scoreChanged && (this.scoreChanged = false, this.updated(true));
				this.notice();
			}, () => !!this.name);
		}
		publishVisitor() {
			this.name && (this.run?.register(), this.restoreSaved());
		}
		syncName() {
			window.clearTimeout(this.nameTimer);
			let e = this.player;
			if (!e?.pendingName || navigator.onLine === false) return;
			let s = (Date.now() >= eventStart2 ? eventEnd2 : eventStart) + 1200 + Math.floor(parseInt(e.token.slice(0, 8), 16) % 6e5 / 5) - Date.now();
			if (s > 0) {
				this.nameTimer = window.setTimeout(() => this.syncName(), s);
				return;
			}
			if (this.registering) return;
			this.registering = true;
			let i = e.pendingName;
			Ji("join").then(async (r) => {
				if (!r) {
					this.nameTimer = window.setTimeout(() => this.syncName(), 12500);
					return;
				}
				try {
					let n = loadRankingIdentity();
					if (n && n.token === e.token && !n.pendingName && n.nickname) {
						e.nickname = n.nickname;
						delete e.pendingName;
						this.badge();
						this.publishVisitor();
						this.updated(true);
						return;
					}
					return await hh({
						action: "join",
						token: e.token,
						nickname: i
					});
				} finally {
					r.release();
				}
			}).then((r) => {
				r && (e.nickname = r.nickname, e.best = Math.max(e.best, r.best), delete e.pendingName, this.nameIssue = "", this.lastBest = r.best, this.lastRank = r.rank, this.remember(), this.badge(), this.publishVisitor(), this.updated(true), document.getElementById("runStanding") && r.rank && setText("runStanding", "全球第 " + r.rank + " 名"));
			}).catch((r) => {
				errorText(r) === rankingErrors.taken || errorText(r) === rankingErrors.name ? (delete e.pendingName, this.nameIssue = errorText(r), document.getElementById("runStanding") && setText("runStanding", "请重新取名上榜"), this.remember(), this.badge(), this.updated()) : this.nameTimer = window.setTimeout(() => this.syncName(), r instanceof DailyQuotaError ? r.until - Date.now() + Math.random() * 9e4 : Math.min(216e5, 6e4 * 4 ** Math.min(5, this.nameTries++)) * (1 + Math.random() * .3));
			}).finally(() => {
				this.registering = false;
			});
		}
		updated(e = false) {
			e && (this.version++, this.panelCache.clear());
			this.previewUntil = 0;
			this.revision++;
			!byId("curtain").hidden && document.getElementById("league") ? this.populate() : byId("entry").hidden || this.preview();
		}
		waitBriefly() {
			if (!(this.run?.awaitingName || !this.submitting || navigator.onLine === false || eventWindowEnd())) return Promise.race([this.submitting, new Promise((e) => window.setTimeout(e, 1400))]);
		}
		status() {
			let e = this.run;
			if (!e || this.message) return this.message || "本局仅保存在本机";
			if (e.storageFull) return "浏览器暂存失败，请保持页面打开，等待联网核验。";
			if (e.awaitingName) return rankingText(1);
			if (readQuotaUntil2() && e.backedUp) return "已暂存 · 北京时间 8 点后用原浏览器打开自动核验";
			if (eventWindowEnd()) return "操作已暂存 · 服务恢复后自动核验，关页后请用原浏览器重开";
			let s = e.synced;
			if (e.replayPercent) return "分段核验 " + e.replayPercent + "% · " + (e.backedUp ? "操作已保存" : "请保持页面打开");
			if (e.protectedScore > s) return translate("已核验 ") + formatNumber(e.protectedScore) + translate(" 分") + " · " + translate("待同步 · 记录已保存");
			let i = s ? "已核验 " + formatNumber(s) + " 分" : "等待首次同步";
			return e.connected ? i + (this.name ? " · 最高分自动上榜" : " · 取名后上榜") : "等待重连 · " + i;
		}
		signal() {
			let e = window.__erById("syncStatus");
			e && (e.textContent = this.status());
			let s = byId("points");
			s.dataset.sync = this.message || !this.run ? "local" : this.run.connected ? "live" : "retry";
		}
		drawPreview(e) {
			let s = byId("leaders"), i = byId("boardNote"), r = e.slice(0, 10);
			this.targets = e;
			s.replaceChildren();
			s.classList.toggle("split", r.length > 5);
			s.classList.toggle("short", r.length <= 3);
			for (let n of r) {
				let a = n.mine || n.nickname === this.name, o = makeEl("span", "", s);
				o.className = "topRow" + (a ? " mine" : "") + (n.rank <= 3 ? " place" + n.rank : "");
				makeEl("i", String(n.rank), o);
				let l = makeEl("b", "", o);
				l.textContent = n.nickname;
				makeEl("strong", formatNumber(n.best), o);
			}
			s.hidden = !r.length;
			i.hidden = !!r.length;
			r.length || (setText("rankStatus", "榜首虚位以待"), setText("rankHint", this.name ? "完成一局，拿下第一名！" : "填写昵称，完成一局即可上榜"));
			this.revision++;
			this.previewUntil = Date.now() + 18e4;
		}
		async readBoard(e, s = false) {
			let i = e ? "week" : "all", r = Date.now(), n = this.version, a = this.panelCache.get(i);
			if (a && r - a.time < (s ? 12e4 : 2e4) && !eventWindowEnd() && (!e || Math.floor((a.time + 288e6) / 6048e5) === Math.floor((r + 288e6) / 6048e5))) return a.data;
			if (s && !eventWindowEnd() && !n) {
				let f = $r(false, true, true);
				if (f && r - f.at < 12e4) return {
					...f,
					cached: true
				};
			}
			let o = "pair:" + n, l = this.pendingReads.get(o);
			if (l) {
				try {
					await l;
				} catch {}
				let f = this.panelCache.get(i);
				if (f && n === this.version) return f.data;
				let c = $r(e, false, s);
				if (c) return c;
				throw Error(rankingOfflineText);
			}
			let h = this.fetchBoard(e, s, n).then((f) => (!f.stamp && n === this.version && this.panelCache.set(i, {
				time: Date.now(),
				data: f
			}), f)).finally(() => this.pendingReads.delete(o));
			return this.pendingReads.set(o, h), h;
		}
		async fetchBoard(e, s, i) {
			this.notice();
			try {
				let r = this.player && (this.name || !s) ? {
					action: "list",
					scope: e ? "week" : "all",
					token: this.player.token,
					next: this.name ? replayVersionTag(this.profile.base) : undefined
				} : undefined, n = await hh(r, s, e, true), { other: a, next: o, ...l } = n;
				if (!Array.isArray(l.rows) || l.rows.some((h) => !h || typeof h.nickname != "string" || !Number.isSafeInteger(h.best) || !Number.isSafeInteger(h.rank))) throw Error(rankingOfflineText);
				return i === this.version && (o && this.player && r?.token === this.player.token && $a(this.player.token, o), r?.token && l.me && a?.me && n.period && _a(r.token, {
					period: n.period,
					best: e ? a.me.best : l.me.best,
					weekly: e ? l.me.best : a.me.best
				}), a && Array.isArray(a.rows) && (this.panelCache.set(e ? "all" : "week", {
					time: Date.now(),
					data: a
				}), saveRankingSnapshot(a.rows, !e), s && this.panelCache.set("all", {
					time: Date.now(),
					data: l
				})), saveRankingSnapshot(l.rows, e, s && !a)), l;
			} catch (r) {
				if (r instanceof DailyQuotaError) {
					let a = this.panelCache.get(e ? "week" : "all");
					if (a) return {
						...a.data,
						cached: true
					};
					let o = $r(e, false, s);
					if (o) return {
						...o,
						cached: true
					};
				}
				this.notice();
				await Lu(!s);
				let n = $r(e, false, s);
				if (!n) throw Error(eventWindowEnd() ? "本周榜将在北京时间 8 点后恢复 · 对局记录暂存本机" : rankingOfflineText);
				return n;
			}
		}
		availability(e, s = false) {
			let i = window.__erQuery("#leaderboard .rankHead em");
			i && (i.textContent = e ? translate("快照") : "TOP 10");
			let r = window.__erQuery("#leaderboard .rankFoot").firstChild;
			if (r && (r.textContent = e ? translate("更新至") + " " + e + " · " + translate(eventWindowEnd() ? "计分维护中" : "排行榜快照") : translate("完整榜单与我的排名")), window.__erQuery(".rankFoot").classList.toggle("maintenance", !!eventWindowEnd()), window.clearTimeout(this.boardTimer), this.boardTimer = 0, s && !eventWindowEnd()) {
				i && (i.textContent = "TOP 10");
				r && (r.textContent = (e ? e + " · " : "") + translate("完整榜单与我的排名"));
				window.__erQuery(".rankFoot").classList.remove("maintenance");
				return;
			}
			if (!e) {
				this.refreshFails = 0;
				return;
			}
			let n = eventWindowEnd() || readQuotaUntil();
			!n && this.refreshFails >= 2 || (this.boardTimer = window.setTimeout(() => {
				this.previewUntil = 0;
				document.hidden || (this.notice(), this.updated());
			}, n ? Math.min(3e5, n - Date.now() + 2e3 + Math.random() * 3e4) : [8e3, 6e4][this.refreshFails++] + Math.random() * 1800));
		}
		preview() {
			setText("rankStatus", "最高分 " + formatNumber(this.profile.scoreRush));
		}
		refreshLabels() {
			this.badge();
			this.preview();
		}
		badge() {
			setText("callsign", this.name || this.player?.pendingName || translate(this.player?.best ? "取名上榜" : "输入昵称"));
			byId("commander").setAttribute("aria-label", this.name ? "修改昵称，当前为" + this.name : "输入昵称");
		}
		identity() {
			if (this.player) return this.player;
			let e = loadRankingIdentity();
			if (e) return this.player = e;
			let s = rankingKey + ".joining", i = "";
			try {
				i = __dyStore.getItem(s) || "";
			} catch {}
			let r = /^[a-f0-9]{64}$/.test(i) ? i : VA();
			return this.player = {
				token: r,
				nickname: "",
				best: 0
			}, this.remember(), this.player;
		}
		remember() {
			try {
				return __dyStore.setItem(rankingKey, JSON.stringify(this.player)), true;
			} catch {
				return false;
			}
		}
		alias() {
			let e = !this.name && this.player?.best;
			return (e ? "<p class=\"pendingScore\">已核验最高分 <strong>" + formatNumber(e) + "</strong>　取名后上榜</p>" : "") + "<form id=\"nameForm\" class=\"nameForm\"><label for=\"nickname\">公开昵称</label><input id=\"nickname\" name=\"nickname\" type=\"text\" maxlength=\"24\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" enterkeyhint=\"done\" placeholder=\"输入昵称\" required><p>1 至 12 个字符，可用中文、字母、数字、空格、点、横线和下划线。</p><p class=\"nameNotice\">联网游玩可先打后取名，取名后公开已核验的最高分。" + (eventWindowEnd() ? "维护期间先暂存操作与昵称，恢复后自动核验。如已关页，请在 30 天内用原浏览器重新打开游戏。" : "") + "无法核验的成绩不上榜。昵称、最高分、里程、击破首领数和主力组合会公开。玩家身份保存在当前浏览器，改名保留最高分。清除网站数据或更换浏览器会丢失身份。</p><div id=\"nameError\" role=\"status\"></div><div class=\"bar-actions\"><button type=\"button\" class=\"second\" data-action=\"back\">" + (this.name ? "取消" : "暂不填写") + "</button><button type=\"submit\" class=\"go\">" + (eventWindowEnd() ? "暂存昵称" : this.name ? "保存昵称" : e ? "确认上榜" : "加入排行榜") + "</button></div></form>";
		}
		edit(e) {
			let s = byId("nickname"), i = byId("nameForm");
			s.placeholder = translate("输入昵称");
			s.value = this.player?.pendingName || this.name;
			this.nameIssue && setText("nameError", this.nameIssue);
			i.onsubmit = async (r) => {
				if (r.preventDefault(), this.registering) return;
				let n = s.value.normalize("NFKC").trim().replace(/ +/g, " ");
				if (!/^[A-Za-z0-9\u00C0-\u024F\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF][A-Za-z0-9\u00C0-\u024F\u0300-\u036F\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF ._-]{0,11}$/.test(n)) {
					setText("nameError", rankingErrors.name);
					return;
				}
				if (n === this.name && !this.player?.pendingName) {
					e(!!this.player?.best);
					return;
				}
				let a = i.querySelector("button[type=submit]");
				this.registering = true;
				window.__erSetDisabled(a, true);
				a.textContent = "保存中…";
				setText("nameError", "");
				try {
					eventWindowEnd() || await this.waitBriefly();
					let o = this.identity();
					if (eventWindowEnd()) {
						let h = o.pendingName;
						if (o.pendingName = n, !this.remember()) throw o.pendingName = h, Error("请允许保存站点数据。");
						this.syncName();
						this.badge();
						i.isConnected && e(false);
						return;
					}
					if (!this.remember()) throw Error("请允许浏览器保存本地数据后再加入排行榜。");
					let l = await hh({
						action: "join",
						token: o.token,
						nickname: n,
						next: replayVersionTag(this.profile.base)
					});
					if (o.nickname = l.nickname, o.best = Math.max(o.best, l.best), delete o.pendingName, this.nameIssue = "", this.lastBest = l.best, this.lastRank = l.rank, this.player = o, this.message = "", this.badge(), this.previewUntil = 0, this.revision++, this.version++, this.panelCache.clear(), !this.remember()) throw Error("昵称已登记，但浏览器无法保存身份。请检查本地存储。");
					try {
						__dyStore.removeItem(rankingKey + ".joining");
					} catch {}
					$a(o.token, l.next);
					l.top?.length && (saveRankingSnapshot(l.top, false, true), this.drawPreview(l.top), this.availability(), this.notice());
					this.publishVisitor();
					i.isConnected && e(l.rank > 0);
				} catch (o) {
					i.isConnected && (setText("nameError", errorText(o)), a.textContent = "重新保存");
				} finally {
					window.__erSetDisabled(a, false);
					this.registering = false;
				}
			};
			s.focus({ preventScroll: true });
		}
		leave() {
			let e = this.run;
			this.run = undefined;
			e && (e.backedUp && (!e.connected || !e.waiting) ? (e.close(), this.restoreSaved()) : this.submitting ? this.submitting.finally(() => e.close()) : e.close());
		}
		async connect(e) {
			if (this.leave(), e && !e.scoreTicket && this.submitting && await this.waitBriefly(), this.message = "", this.lastBest = this.lastRank = 0, this.verified = false, this.submitting = undefined, navigator.onLine === false && !eventWindowEnd() && !e && (this.name || Date.now() < Yr)) {
				this.message = "本局离线，仅保存本地成绩。";
				return;
			}
			let s = this.identity(), i = this.pendingReads.get("pair:" + this.version);
			!e && s.nickname && i && await Promise.race([i.catch(() => {}), new Promise((n) => window.setTimeout(n, 750))]);
			let r = this.run = new oi(s.token, this.profile.base, (n) => {
				this.run === r && (this.message = n ? rankingErrors.invalid : "开局未能联网，本局仅保存在本机。", this.signal());
			}, (n) => {
				this.run === r && (s.best = Math.max(s.best, n), this.signal());
			});
			if (e?.paused) {
				let { state: n, evidence: a } = e.paused;
				if (a && r.continueRoad(e.seed, n, a, !!s.nickname)) return e.seed;
				this.message = "本局仅保存在本机";
				r.close();
				this.run = undefined;
				return;
			}
			if (e && !e.scoreTicket?.startsWith("v1.")) {
				if (await r.resumeSlot(bt.restore(e), !s.nickname)) return e.seed;
				this.message = "旧存档没有完整操作，仅记本地成绩。新开一局可上榜。";
				r.close();
				this.run = undefined;
				return;
			}
			try {
				let n = !s.nickname && !s.pendingName && loadRankingIdentity()?.token === s.token, a = await r.open(e?.scoreTicket || "", !s.nickname, n);
				return r.top?.length && (saveRankingSnapshot(r.top, false, true), this.drawPreview(r.top), this.availability(), this.notice()), a;
			} catch {
				r.close(false);
				return;
			}
		}
		begin(e, s) {
			let i = this.player;
			this.previewHigh = this.recordAt = i?.best || 0;
			this.previous = e.score;
			this.nextHint = this.flashUntil = this.noticeUntil = 0;
			this.link = "";
			byId("chase").hidden = true;
			this.nextTarget(Math.max(e.score, this.recordAt));
			this.run?.bind(e) || (e.scoreTicket = "");
			this.signal();
		}
		record(e, s, i = null) {
			let r = this.run, n = this.player;
			if (!r || !n) return;
			s === "end" && (this.verified = false);
			let a = s === "end" ? undefined : this.profile.saves.find((o) => o.saveId === e.saveId);
			a && (a.scoreTicket = "");
			this.submitting = r.submit(e, s, i).then((o) => {
				if (o && (o.ticket && a && this.profile.saves.includes(a) && (a.scoreTicket = e.scoreTicket = o.ticket, saveProfile(this.profile)), o.result)) {
					let l = o.result;
					n.best = Math.max(n.best, l.best);
					this.run === r && (this.verified = s === "end", this.lastRank = l.rank, this.lastBest = l.best);
					this.badge();
					this.remember();
					o.top?.length && this.run === r ? (this.version++, this.panelCache.clear(), saveRankingSnapshot(o.top, false, true), this.drawPreview(o.top), this.availability(), this.notice(), !byId("curtain").hidden && document.getElementById("league") && this.populate()) : this.updated(true);
				}
			});
		}
		panel() {
			return "<div id=\"league\"><div class=\"boardSwitch\"><button aria-pressed=\"" + !this.week + "\" data-action=\"overall\">总榜</button><button aria-pressed=\"" + this.week + "\" data-action=\"week\">本周</button><button id=\"shareTable\" disabled>分享前十</button></div><div class=\"boardMe\" id=\"boardMe\">正在查询排名…</div><div id=\"boardRows\" aria-live=\"polite\"></div><p class=\"boardTip\">" + (this.week ? "北京时间周一重置 · 只计本周新开对局" : "个人最高分 · 同分并列 · 前 50 名") + "</p><div class=\"bar-actions\"><button class=\"second\" data-action=\"alias\">" + (this.name ? "修改昵称" : "输入昵称") + "</button><button class=\"second\" data-action=\"reloadBoard\">刷新</button><button class=\"go\" data-action=\"back\">返回</button></div></div>";
		}
		async populate() {
			let e = byId("league"), s = byId("boardMe"), i = byId("boardRows"), r = this.week;
			window.clearTimeout(this.boardTimer);
			try {
				await this.waitBriefly();
				let n = this.version, a = await this.readBoard(r);
				if (!e.isConnected || n !== this.version) return;
				if (!Array.isArray(a.rows)) throw Error(rankingOfflineText);
				r || this.drawPreview(a.rows);
				this.availability(a.stamp, a.cached);
				let o = e.querySelector(".boardTip");
				o && a.cached ? o.textContent = translate("排行榜快照") : o && !a.stamp && (o.textContent = r ? "北京时间周一重置 · 只计本周新开对局" : "个人最高分 · 同分并列 · 前 50 名");
				let l = byId("shareTable");
				if (window.__erSetDisabled(l, true), a.rows.length && !a.stamp && !a.cached) {
					let c = byId("shareTable");
					window.__erSetDisabled(c, false);
					c.onclick = () => {
						to({
							place: a.rows[0],
							table: a.rows,
							week: r
						});
					};
				}
				let h = a.me;
				h && !a.cached && this.player && (this.player.nickname = h.nickname, r || (this.player.best = h.best), this.remember(), this.badge());
				s.replaceChildren();
				let f = makeEl("div", "", s);
				if (a.stamp) {
					makeEl("small", a.stamp + " · 排行榜快照", f);
					makeEl("b", a.cached ? this.name && !r && this.lastRank ? "我的排名 · 第 " + formatNumber(this.lastRank) + " 名" : "排行榜快照" : eventWindowEnd() ? "实时计分维护中 · 可继续游戏" : "实时服务暂不可用", f);
					this.player?.pendingName && (makeEl("small", "", f).textContent = translate("待登记") + " · " + this.player.pendingName);
					let c = e.querySelector(".boardTip");
					c && !a.cached && (c.textContent = eventWindowEnd() ? "操作暂存本机 · 恢复后分批核验" : "快照保留前 50 名 · 恢复后自动核验");
				} else {
					if (makeEl("small", "", f).textContent = h ? translate("我的排名") + "  ·  " + h.nickname : translate("访客模式"), makeEl("b", h?.rank ? "第 " + formatNumber(h.rank) + " 名" : h ? "等待首次成绩" : a.pending ? "取名即可上榜" : "输入昵称即可参与", f), !h && a.pending) {
						let d = makeEl("div", "", s);
						makeEl("small", "已核验最高分", d);
						makeEl("b", formatNumber(a.pending), d);
						this.player && !r && (this.player.best = a.pending, this.remember(), this.badge());
					}
					if (h) {
						let d = makeEl("div", "", s);
						makeEl("small", "个人最高分", d);
						makeEl("b", formatNumber(h.best), d);
					}
					h?.rank && (this.shareRow(h, r, s, true), r || (this.lastBest = h.best, this.lastRank = h.rank));
					let c = oi.queued();
					!this.name && c && !eventWindowEnd() && makeEl("p", rankingText(1), s);
					let u = this.nameIssue || this.message || (!this.name && c ? "" : c && Date.now() < (Date.now() >= eventStart2 ? eventEnd2 : eventStart) + 604e3 ? "恢复后十分钟内分批补传，请保留本机记录。" : this.run?.waiting ? "正在核验，断线后自动续传。" : c ? "本机有待核验记录，请保留网站数据。" : "");
					u && makeEl("p", u, s);
				}
				i.replaceChildren();
				a.rows.length || (makeEl("p", "还没有上榜成绩，完成一局来拿首位！", i).className = "boardEmpty");
				for (let c of a.rows) {
					let u = makeEl("div", "", i);
					u.className = "boardRow" + (c.mine ? " mine" : "") + (c.rank <= 3 ? " medal medal" + c.rank : "");
					makeEl("span", String(c.rank), u);
					let d = makeEl("div", "", u);
					makeEl("b", "", d).textContent = c.nickname + (c.mine ? "  ·  " + translate("我") : "");
					makeEl("small", formatNumber(c.meters) + " m　首领 ×" + c.bosses, d);
					let p = eo(c.build);
					p && (makeEl("small", p, d).className = "buildTag");
					let m = makeEl("div", "", u);
					makeEl("strong", formatNumber(c.best), m);
					!a.stamp && c.rank <= 3 && this.shareRow(c, r, m);
				}
			} catch (n) {
				e.isConnected && (s.textContent = errorText(n), i.textContent = eventWindowEnd() ? "请保留网站数据，恢复后用原浏览器打开，自动补传核验。" : "请稍后刷新，暂时无法获取在线成绩。");
			}
		}
	};
	function Zu(t) {
		return !!t && (/Android|iPhone|iPad|iPod|Mobile/i.test(t.userAgent) || t.platform === "MacIntel" && t.maxTouchPoints > 1 || t.maxTouchPoints > 0 && typeof window.matchMedia == "function" && window.matchMedia("(pointer:coarse)").matches);
	}
	function motionForRound(t) {
		return t.round >= 9 && t.round <= 33 ? t.round - 9 : t.round >= 34 ? motionIndex(t.round, t.duel.profile.motion) : 25 + (t.round || 1);
	}
