	/* ===== 模块 main/07-music-boot.js：音乐曲目、音效映射、启动入口 ===== */
	var fh = [
		0,
		2,
		4,
		5,
		7,
		9,
		11
	], scaleNotes = [
		0,
		2,
		3,
		5,
		7,
		8,
		10
	], io = [
		0,
		2,
		3,
		5,
		7,
		9,
		10
	], _A = [
		0,
		2,
		4,
		5,
		7,
		9,
		10
	];
	function makeTrack(t, e, s, i, r, n, a, o, l) {
		return {
			key: t,
			bpm: e,
			scale: s,
			lead: i,
			reply: r,
			groove: n,
			roots: a,
			verse: o.split(" "),
			chorus: l.split(" ")
		};
	}
	var ed = [
		[
			"0,8,11",
			"4,12",
			"0,2,6,7,10,14",
			"2,6,11,14"
		],
		[
			"0,3,8,11",
			"6,12",
			"0,3,6,8,11,14",
			"3,7,11,15"
		],
		[
			"0,7,10",
			"8",
			"0,6,10",
			"2,5,8,10,13"
		],
		[
			"0,4,8,12",
			"4,12",
			"2,6,9,12,14",
			"0,3,6,10,13"
		],
		[
			"0,6,9",
			"4,12",
			"0,5,9,12",
			"3,6,11,15"
		],
		[
			"0,3,6,10,14",
			"4,12",
			"0,3,6,8,10,14",
			"2,5,7,11,13,15"
		],
		[
			"0,8,11",
			"4,10,12",
			"0,4,7,11,13",
			"1,4,7,9,12,15"
		],
		[
			"0,5,8,14",
			"8",
			"0,2,5,8,11,14",
			"3,6,10,13"
		]
	].map((t) => t.map((e) => e.split(",").reduce((s, i) => s | 1 << Number(i), 0))), ro = [
		makeTrack(62, 116, fh, "keys", "wire", 0, "04533014", "4-.207-- 6-42..1. 2.4-5--7 4---..23", "9--87.4. 6-4-2.34 5-.420.1 3-21.4--"),
		makeTrack(57, 124, io, "pluck", "brass", 1, "03650346", "0.2.3-40 .32-..0. 6-4.032. 1--.4-..", "7.69-7.4 5--3.2.0 4.7-6.42 3---.2.1"),
		makeTrack(64, 132, scaleNotes, "glass", "strings", 2, "05260356", "7---.49- 5--.2... ..421-0- 6----.45", "9--b..97 8---.4.6 7-.452-- .12-4---"),
		makeTrack(61, 110, io, "wire", "keys", 3, "06350316", ".24-..64 3.2..0.1 .53-4-2. 0--.12.4", ".7.649-- 6-.42.34 .53.72-1 0-.2.6--"),
		makeTrack(60, 101, fh, "reed", "pluck", 4, "31540354", "2---4.57 .9--.87. 5.42.1-- 4---...1", "5-7-9--8 7.4-..21 4--.5.42 1----..0"),
		makeTrack(59, 139, scaleNotes, "brass", "wire", 7, "05063254", "0-04.6.4 5..32-0. .24-2.4. 6--1.4..", "7.74.9.7 5-3.2-.. 3.57.a-9 8--.6.4-"),
		makeTrack(62, 106, io, "pluck", "glass", 4, "03623460", ".024-..3 2--.4.65 6.4-2.31 0---..60", "74-6.9-7 5.43--2. .3.624-1 2---..4."),
		makeTrack(60, 112, scaleNotes, "strings", "glass", 2, "30562540", "5---.32- 4--..6-7 9--7..8- 6----...", "a---9.76 7-4.2-.. 6.42.34- 2---.1-0"),
		makeTrack(58, 130, io, "strings", "wire", 6, "02650364", "0.43.2.0 2-4-7-.. 6-43.2-1 3--.40..", "7-.42.67 9--.7-42 63.47.a- 8--14-.."),
		makeTrack(61, 144, scaleNotes, "wire", "glass", 5, "05643265", "0.4.7-.4 5-3.2.0. .2-46--7 4--.101.", "9.7.46-7 5-47.a-9 6--47.86 5-324---"),
		makeTrack(63, 127, _A, "glass", "reed", 6, "06234530", "4-6.7.9- .876.4.. 2.4-3-6. 5-32..4-", "9--4.7.b a-6-4.21 2-.479-7 3-56.7--"),
		makeTrack(57, 128, scaleNotes, "pluck", "wire", 5, "06050326", "0.02.4.7 6.4..0.1 2.24.6.4 5--.3.21", "7.79.4.6 7-47.9.. 3.5-7-.6 4-1.2.4."),
		makeTrack(60, 136, fh, "strings", "glass", 6, "50432543", ".7-45-2. 4.72.4.5 9--7.4-2 3-54..2.", "9-4.78.9 b-97.4.. 5.3-42.1 4--.7---"),
		makeTrack(62, 146, scaleNotes, "brass", "strings", 7, "03560564", "0--4.2-0 3--.4.57 5-2..04- 6--.1.2.", "7.0.4-79 a--.7-4. 52.07-64 .1.34---")
	];
	function uh(t, e) {
		return t >= 6 && t <= 8 ? t + 5 : e;
	}
	var $A = {
		road: 0,
		push: 5,
		boost: 9,
		boss: 22,
		final: 32
	}, e1 = [
		"snare",
		"tom",
		"rim",
		"clap",
		"rim",
		"tom",
		"rim",
		"hat",
		"snare",
		"clap",
		"hat",
		"snare",
		"clap",
		"tom"
	], t1 = [
		0,
		0,
		4,
		7,
		0,
		4,
		2,
		4
	], s1 = [
		0,
		2,
		4,
		7,
		9,
		7,
		4,
		2
	], i1 = [
		7,
		4,
		2,
		0,
		4,
		2,
		0,
		2
	], r1 = {
		road: 1,
		push: .95,
		boost: .92,
		boss: .88,
		final: .84
	}, n1 = [
		1,
		.86,
		.91,
		.82,
		.94,
		.85,
		.98,
		.84
	];
	function a1(t) {
		if (t.boss) return t.half ? "final" : "boss";
		if (t.overdrive > 0) return "boost";
		if (t.rail?.boarding && t.rail.deck < 1 || t.incident || t.warning || t.route && t.t > t.route.bossAt - 7) return "push";
		let e = 0;
		for (let s of t.enemies || []) if (s && s.hp > 0 && s.d > 0 && s.d < 22 && (s.elite || ++e >= 6)) return "push";
		return "road";
	}
	var no = class {
		constructor(e, s) {
			this.a = e;
			this.kit = new Map();
			this.voices = new Set();
			this.riseAt = -1;
			this.rising = 0;
			this.roomBeat = 0;
			this.roomRoot = 0;
			this.previousLine = false;
			this.introUntil = -1;
			this.fightBar = -1;
			this.fightLine = false;
			this.bossRhythm = 0;
			this.resting = false;
			this.step = 0;
			this.next = 0;
			this.round = 0;
			this.sheet = -1;
			this.bpm = 0;
			this.cue = "road";
			this.until = 0;
			this.duck = 0;
			this.mix = -1;
			this.rhythm = 1;
			this.started = false;
			this.lastFocus = -1;
			this.base = 0;
			this.ended = (e) => this.voices.delete(e.target);
			this.bus = e.createGain();
			window.__erParam(this.bus.gain).value = 0;
			this.focus = e.createGain();
			window.__erParam(this.focus.gain).value = 1;
			this.layer = e.createGain();
			this.layer.connect(this.bus);
			this.bus.connect(this.focus);
			this.focus.connect(s);
		}
		get holding() {
			return this.resting;
		}
		sample(e) {
			let s = this.kit.get(e);
			if (s) return s;
			let i = sparkleArpeggio(this.a, e);
			return i && this.kit.set(e, i), i;
		}
		voice(e, s, i, r, n) {
			let h = AudioLayer.playInstrument(e, s, i, r, n, this.layer, this.rhythm);
			h && (h.onended = this.ended, this.voices.add(h));
		}
		level(e) {
			if (this.mix === e) return;
			this.mix = e;
			let s = this.a.currentTime, i = this.bus.gain;
			window.__erParam(i).cancelScheduledValues(s);
			window.__erParam(i).setValueAtTime(i.value, s);
			window.__erParam(i).linearRampToValueAtTime(e, s + .04);
		}
		stop(e = false) {
			for (let s of this.voices) s.stop(this.a.currentTime);
			this.voices.clear();
			(e || this.resting) && (this.round = this.step = 0, this.rhythm = 1);
			window.__erParam(this.layer.gain).cancelScheduledValues(this.a.currentTime);
			window.__erParam(this.layer.gain).setValueAtTime(1, this.a.currentTime);
			this.resting = false;
			this.fightBar = this.introUntil = this.riseAt = -1;
			this.next = 0;
			this.until = this.duck = 0;
			this.started = false;
			this.lastFocus = -1;
		}
		dissolve(e) {
			let s = this.a.currentTime, i = this.layer.gain, r = this.riseAt < 0 ? 1 : Math.min(1, (s - this.riseAt) / this.rising), n = r < .49 ? .7 * r / .49 : .7 + .3 * (r - .49) / .51;
			window.__erParam(i).cancelScheduledValues(s);
			window.__erParam(i).setValueAtTime(n, s);
			window.__erParam(i).linearRampToValueAtTime(0, s + e);
			this.riseAt = s;
			this.rising = e;
			this.layer = this.a.createGain();
			window.__erParam(this.layer.gain).setValueAtTime(0, s);
			window.__erParam(this.layer.gain).linearRampToValueAtTime(.7, s + e * .49);
			window.__erParam(this.layer.gain).linearRampToValueAtTime(1, s + e);
			this.layer.connect(this.bus);
		}
		breathe(e) {
			let s = this.a.currentTime;
			if (!this.resting) {
				this.round = e.round;
				this.sheet = uh(e.round, e.info?.zone ?? 0);
				let l = Math.floor((e.round - 1) / 10);
				this.roomRoot = (Math.floor(Math.max(0, this.step - 1) / 16) + l % 2 * 4) % 8;
				this.resting = true;
				this.started = true;
				this.next = s + .008;
				this.roomBeat = 0;
				this.dissolve(.72);
				this.lastFocus = -1;
				this.duck = 0;
				let h = this.focus.gain;
				window.__erParam(h).cancelScheduledValues(s);
				window.__erParam(h).setValueAtTime(h.value, s);
				window.__erParam(h).linearRampToValueAtTime(1, s + .34);
			}
			this.next < s - .21 && (this.next = s + .012);
			let i = ro[this.sheet], r = Math.floor((this.round - 1) / 10), n = i.key + [
				0,
				2,
				-2,
				3,
				-1
			][r % 5], a = (l) => n + i.scale[l % 7] + 12 * Math.floor(l / 7), o = 60 / (i.bpm * .72);
			for (; this.next < s + .33;) {
				let l = Math.max(s + .003, this.next), h = this.roomBeat++, f = h % 4, c = Math.floor(h / 4), u = Number(i.roots[(this.roomRoot + Math.floor(c / 2)) % 8]);
				if (f % 2 === 0) {
					let d = f === 0 ? [u, u + 4] : [u + 2, u + 7];
					for (let [p, m] of d.entries()) {
						let A = a(m);
						for (; A > 63;) A -= 12;
						this.voice(p ? "strings" : "pad", l + .037 * p, A, p ? .0088 : .0148, o * 3.38);
					}
				}
				if (f === 1 || f === 3 && c % 2 === 1) {
					let d = (this.previousLine ? i.chorus : i.verse)[c % 4].replace(/[^0-9ab]/g, "");
					if (d.length) {
						let p = a(parseInt(d[(c + f) % d.length], 12));
						p > 76 && (p -= 12);
						this.voice(f === 1 ? i.lead : "keys", l, p, .012, o * 1.77);
					}
				}
				this.next += o;
			}
		}
		tick(e, s = 0) {
			if (e.end) {
				this.started && this.release();
				return;
			}
			if (e.choosing || e.chest) {
				this.breathe(e);
				return;
			}
			let i = this.a.currentTime;
			if (this.next > i + .155 && !e.warning && this.round === e.round) return;
			this.rhythm += (1 - .29 * s - this.rhythm) * .22;
			let r = a1(e), n = e.warning;
			this.bossRhythm = e.boss ? ((e.info?.boss || 0) + e.round) % 4 : 0;
			let a = !!n && (!e.boss || n.ttl < .72 || !!n.weapon && Math.abs(n.weapon.age - n.weapon.arm) < .14);
			this.follow(e.round, e.info?.zone ?? 0, r, a, e.route?.pace?.mode === "reward", e.t || 0);
		}
		release() {
			this.started = this.resting = false;
			this.level(0);
			this.step = this.round = this.next = 0;
		}
		preview(e, s, i) {
			this.rhythm = 1;
			this.follow(e, s, i < 4 ? "road" : i < 7 ? "push" : "boss", false, false, 0);
		}
		follow(e, s, i, r, n, a) {
			let o = this.a.currentTime, l = uh(e, s);
			(this.resting || this.round !== e || this.sheet !== l) && (this.resting ? (this.dissolve(1.28), this.introUntil = o + 1.26, this.resting = false, this.rhythm = 1, this.lastFocus = -1, this.step = 0, this.next = o + .078, this.until = this.duck = 0) : this.stop(true), this.fightBar = -1, this.previousLine = false, this.round = e, this.sheet = l, this.base = ro[l].bpm + Math.floor((e - 1) / 10) % 3 * 2, this.bpm = this.base, this.cue = i, a > 6 && (this.step = Math.floor(a * this.base / 240) * 16));
			this.started = true;
			let h = i === "boss" || i === "final";
			h && this.fightBar < 0 && (this.fightBar = Math.floor(this.step / 16), this.fightLine = this.previousLine);
			r && (this.duck = o + (h ? .12 : .26));
			i !== "road" ? (this.cue = i, this.until = o + 1.6) : o >= this.until && (this.cue = "road");
			let f = o < this.duck ? h ? .65 : .48 : r1[this.cue];
			if (f !== this.lastFocus) {
				let c = this.focus.gain;
				window.__erParam(c).cancelScheduledValues(o);
				window.__erParam(c).setValueAtTime(c.value, o);
				window.__erParam(c).linearRampToValueAtTime(f, o + (f < .6 ? .062 : .35));
				this.lastFocus = f;
			}
			for ((!this.next || this.next < o - .07) && (this.next = o + .014); this.next < o + .165;) {
				let c = this.base + $A[this.cue] - (n && this.cue === "road" ? 5 : 0), u = h ? 1.67 : .72;
				this.bpm += Math.max(-u, Math.min(u, c - this.bpm));
				let d = 15 / this.bpm;
				this.arrange(this.step++, Math.max(o + .003, this.next), d, n);
				this.next += d;
			}
		}
		arrange(e, s, i, r) {
			let n = ro[this.sheet], a = n.scale, o = Math.floor((this.round - 1) / 10), l = n.key + [
				0,
				2,
				-2,
				3,
				-1
			][o % 5], h = Math.floor(e / 16), f = e % 16, c = h % 4, u = Math.floor(h / 4), d = this.cue === "boss" || this.cue === "final", p = this.cue !== "road", m = this.cue === "boost" || this.cue === "final", A = (u + o * 3) % 8, v = !d && !p && (A === 3 || A === 6 || r && c === 3), g = d ? this.fightLine : A === 1 || A === 4 || A === 7;
			this.previousLine = g;
			let b = n.roots, k = Number(b[(h + o % 2 * 4) % 8]), w = (C) => l + a[C % 7] + 12 * Math.floor(C / 7), [B, x, D, E] = ed[n.groove], y = 1 << f, Q = f % 4 === 0, j = s + (n.groove === 4 && f % 4 === 2 ? i * .22 : 0), T = w(k) - 24, M = !d && (this.sheet === 2 || this.sheet === 4 || this.sheet === 7 || this.sheet === 10), S = this.sheet === 11, R = d || S || this.sheet === 3 || this.sheet === 5 || this.sheet === 9 || this.sheet === 13, I = d && c % 2 === 0 ? "snare" : e1[this.sheet];
			if (f === 0) {
				let C = [
					k,
					k + 2,
					k + 4
				];
				!d && (c === 1 || c === 3) && C.push(k + 6);
				for (let [z, K] of C.entries()) {
					let q = w(K);
					for (; q > 63;) q -= 12;
					this.voice(M && c % 2 ? "strings" : "pad", j + z * .014, q, (M ? .021 : v ? .024 : .018) * (z === 3 ? .6 : 1), i * 17.4);
				}
			}
			let W = j < this.introUntil;
			if (d) {
				let C = w(k + [
					0,
					4,
					2,
					4
				][Math.floor(f / 4)]) - 12;
				(f % 4 === 2 || m && f % 4 === 1) && this.voice("pluck", j + .005, C, m ? .033 : .029, i * 1.61);
				(f === 3 + this.bossRhythm || f === 14 || m && f === 11) && this.voice(this.bossRhythm === 2 ? "rim" : "tom", j + .01, 0, .043, .19);
				Q && f !== 0 && this.voice("strings", j, w(k + 2) - 12, .025, i * 2.61);
				f === 15 && c % 2 === 1 && this.voice("snare", j, 0, .053, .16);
			}
			!W && (!v || f === 0 || f === 8) && ((B & y || d && f === 8 || m && f === 12) && this.voice("kick", j, 0, (Q ? .086 : .066) * (v ? .58 : M ? .66 : 1), .31), x & y && !v && (!M || p || c === 1 || c === 3) && this.voice(I, j + .006, 0, (p ? .068 : .054) * (I === "rim" ? .55 : I === "tom" ? .91 : 1), .32), S && f % 4 === 3 && this.voice("rim", j, 0, f % 8 === 7 ? .032 : .021, .085), d && f === 6 && this.voice("tom", j, 0, .056, .25), !v && (!M || p || f === 6 || f === 14) && (f % 4 === 2 || p && Q || m && f % 4 === 3) && this.voice("hat", j + .004, 0, (f % 4 === 2 ? .056 : .032) * n1[(f + c) % 8], .12));
			c === 3 && (f === 14 || m && f === 15) && !v && this.voice("tom", j, 0, p ? .056 : .034, .24);
			let X = D & y && !v && (!M || p || f === 0 || f >= 6 && f <= 10);
			if (!W && (X || v && (f === 0 || f === 9) || d && Q)) {
				let C = f === 0 || f === 8 ? 0 : t1[(f + h + o) % 8], z = C === 0 ? T : w(k + C) - 24;
				this.voice(R ? "drive" : "bass", j, Math.min(61, z), (Q ? .064 : .05) * (M ? .76 : 1), i * (v ? 6.8 : M ? 3.97 : Q ? 2.32 : 1.61));
			}
			let te = (u + o) % 2 === 0 ? n.reply : n.lead;
			if (E & y && (p || v || A === 2 || A === 5 || c === 3)) {
				let C = (u + o) % 2 ? i1 : s1, z = w(k + C[(Math.floor(f / 2) + h) % 8]);
				z > 79 && (z -= 12);
				this.voice(te, j, z, v ? .034 : d ? .021 : .017, i * (v ? 3 : 1.45));
			}
			if (d && (f === 0 || f === 10 || m && f === 6) && this.voice("brass", j, w(k + (f === 0 ? 0 : 4)) - 12, .032, i * (f === 0 ? 4.4 : 2.5)), f % 2 || v && c !== 3) return;
			let ne = f / 2, Z = (g ? n.chorus : n.verse)[c], Se = Z[ne];
			if (Se === "-" || Se === ".") return;
			let ke = 1;
			for (; Z[ne + ke] === "-";) ke++;
			let Qe = g !== !!(o % 2) ? n.reply : n.lead, Je = w(parseInt(Se, 12)), Xe = (Q ? .047 : .04) * (d ? 1.27 : 1) * (ke > 1 ? 1.06 : 1);
			this.voice(Qe, j, Je, Xe, i * (2 * ke + (M ? 1.85 : .46)));
			m && Q && this.voice("wire", j + .009, Je - 12, .018, i * 2.25);
			!p && ke >= 2 && ne < 6 && this.voice(Qe, j + 3 * i, Je, .009, i * 2.4);
		}
	};
	var sfxCueMap = {
		rock: ["meteor", .38],
		dart: ["arrows", .25],
		shock: ["thunder", .27],
		rush: ["surge", .31],
		beam: ["sweep", .27],
		ice: ["frost", .305],
		heavy: ["impact", .285]
	};
	function c1(t) {
		if (t.style === 0) return sfxCueMap.rock;
		if (t.style === 1 || t.weather === 2 || t.weather === 6) return sfxCueMap.dart;
		if (t.wind || t.tracking) return sfxCueMap.beam;
		switch (t.style) {
			case 3:
			case 5:
			case 6:
			case 11:
			case 17:
			case 19: return sfxCueMap.rush;
			case 7:
			case 23: return sfxCueMap.ice;
			case 8:
			case 13:
			case 24: return sfxCueMap.shock;
			case 2:
			case 4:
			case 9:
			case 10:
			case 12:
			case 14:
			case 16:
			case 21:
			case 22:
			case 25:
			case 27: return sfxCueMap.beam;
			default: return sfxCueMap.heavy;
		}
	}
	var f1 = {
		gun: "rail",
		troop: "scatter",
		mech: "titan",
		pet: "drones",
		side: "disc",
		support: "surge",
		life: "recover"
	}, u1 = {
		orbit: "drones",
		drill: "through",
		disk: "disc",
		plasma: "fire",
		tesla: "spark"
	}, sd = {
		guarded: [
			"guarded",
			.83,
			.16
		],
		depleted: [
			"depleted",
			.97,
			.21
		],
		zoneHit: [
			"zoneHit",
			1.22,
			.26
		],
		collision: [
			"collision",
			1.13,
			.23
		],
		barrier: [
			"barrier",
			1.08,
			.22
		],
		energy: [
			"energy",
			1.01,
			.19
		],
		heavy: [
			"heavyHit",
			1.16,
			.26
		],
		pierced: [
			"pierced",
			1.21,
			.28
		],
		revive: [
			"revive",
			1.42,
			.47
		],
		down: [
			"down",
			1.51,
			.76
		],
		penalty: [
			"penalty",
			.52,
			.11
		]
	}, d1 = new Set([
		"wolf",
		"chopper",
		"titan",
		"warden",
		"dragon",
		"wisp"
	]), ao = class {
		constructor(e) {
			this.settings = e;
			this.mobile = false;
			this.lastCue = -1;
			this.lastFusion = -1;
			this.lastAccent = -1;
			this.launchRecovery = 0;
			this.activity = 0;
			this.activityAt = 0;
			this.lastKill = -1;
			this.lastFanfare = -5;
			this.killStreak = 0;
			this.protectedUntil = 0;
			this.autoAt = -1;
			this.clips = new Map();
			this.launches = new AudioEngine();
			this.bins = new Map();
			this.playing = new Set();
			this.rewardDeadline = 0;
			this.offhand = false;
			this.draftTimer = 0;
			this.cardUntil = 0;
			this.active = false;
			this.airAt = 0;
			this.side = 1;
			this.lastIntercept = -1;
			this.lastDodge = -1;
			this.lastWing = -2;
			this.wings = -1;
			this.announced = false;
			this.lastAlly = "";
			this.focusUntil = 0;
			this.dangerUntil = 0;
			this.hurtUntil = 0;
			this.lastFire = -1;
			this.lastShotAt = -1;
			this.grain = 0;
			this.series = 73891;
			this.impact = 0;
			this.lastStrike = -1;
			this.lastSkill = -1;
			this.lastAlert = -1;
			this.lastBreak = -1;
			this.lastHurt = -1;
			this.lastHint = -1;
			this.lastPrize = -1;
			this.lastAlarm = -1;
			this.lastFatal = -1;
			this.ended = (e) => {
				this.playing.delete(e.target);
			};
		}
		openPlayback() {
			try {
				let e = window.navigator;
				if (!/iPhone|iPod|iPad/i.test(e.userAgent) && !(e.platform === "MacIntel" && e.maxTouchPoints > 1)) return;
				let s = e.audioSession;
				s && s.type !== "playback" && (s.type = "playback", this.session = s);
			} catch {}
		}
		releasePlayback() {
			try {
				this.session?.type === "playback" && (this.session.type = "auto");
			} catch {}
			this.session = undefined;
		}
		resetTimers() {
			if (this.focusUntil = this.hurtUntil = this.dangerUntil = 0, this.launchRecovery = this.protectedUntil = this.killStreak = 0, this.autoAt = this.lastKill = -1, this.lastFanfare = -5, this.launchesBus && this.ctx) {
				let e = this.launchesBus.gain;
				window.__erParam(e).cancelScheduledValues(this.ctx.currentTime);
				e.value = 1;
			}
			this.cardUntil = 0;
			this.activity = this.activityAt = 0;
			this.lastFire = this.lastShotAt = this.lastStrike = this.lastSkill = this.lastAlert = this.lastBreak = -1;
			this.lastHurt = this.lastHint = this.lastPrize = this.lastAlarm = this.lastFatal = -1;
			this.airAt = 0;
			this.mark = undefined;
			this.announced = false;
			this.alarmNode = this.attackNode = this.secondary = undefined;
			this.lastCue = this.lastFusion = this.lastAccent = -1;
			this.lastMissile = undefined;
			this.lastIntercept = this.lastDodge = -1;
			this.lastWing = -2;
			this.wings = -1;
			this.lastAlly = "";
		}
		resetContext() {
			let e = this.ctx;
			this.score?.stop(true);
			this.score = undefined;
			this.ctx = undefined;
			this.mix = undefined;
			this.ambience = undefined;
			this.launchesBus = undefined;
			this.shots = this.impacts = undefined;
			this.keys = undefined;
			this.bins.clear();
			this.clips.clear();
			this.launches.clear();
			this.playing.clear();
			this.resetTimers();
			e && e.state !== "closed" && typeof e.close === "function" && e.close().catch(() => {});
		}
		create() {
			let e = window.AudioContext || window.webkitAudioContext;
			if (!e) return;
			this.mobile = Zu(window.navigator);
			let s = this.ctx = new e(), c = AudioLayer.createMasterChain(s, this.settings, this.mobile);
			this.mix = c.mix, this.ambience = c.ambience, this.shots = c.shots, this.impacts = c.impacts, this.launchesBus = c.launchesBus;
			this.score = new no(s, this.mix);
			AudioLayer.init(s);
			this.settings.sfx && this.warm(s);
		}
		warm(e) {
			AudioLayer.warm();
		}
		get running() {
			return !!this.ctx && (!this.ctx.state || this.ctx.state === "running");
		}
		wake(e = true) {
			if (!(this.settings.sfx || this.settings.music) || document.hidden) return;
			e && this.openPlayback();
			this.active = true;
			let s = !this.ctx || this.ctx.state === "closed";
			if (s) try {
				this.resetContext();
				this.create();
			} catch {
				this.resetContext();
			}
			let i = this.ctx;
			if (!i) {
				this.releasePlayback();
				return;
			}
			if (this.running || (typeof i.resume === "function" ? i.resume() : Promise.resolve()).then(() => {
				this.ctx === i && !this.active && this.silence();
			}).catch(() => {}), s || !this.running) {
				AudioLayer.init(i, { preload: true });
			}
		}
		begin(e = false) {
			this.closeDraft();
			this.score?.holding || this.score?.stop(true);
			this.resetTimers();
			this.wake();
			!e && this.active && this.settings.sfx && this.sample("tap", .28);
		}
		closeDraft() {
			this.draftTimer && window.clearInterval(this.draftTimer);
			this.draftTimer = 0;
		}
		endScore() {
			this.closeDraft();
			this.score?.release();
		}
		treasure(e, s = true) {
			if (this.closeDraft(), this.wake(), this.settings.music && (this.settings.musicGain ?? .3) > 0 && !document.hidden) {
				let i = () => {
					if (!e.choosing || document.hidden || !this.active) {
						this.closeDraft();
						return;
					}
					this.running && this.settings.music && (this.score?.level(this.settings.musicGain ?? .3), this.score?.tick(e));
				};
				this.draftTimer = window.setInterval(i, 116);
				i();
			}
			s && this.active && this.settings.sfx && (this.detail("chest", .81), this.focusUntil = (this.ctx?.currentTime || 0) + .36);
		}
		selectCard(e, s = false) {
			if (s || this.closeDraft(), this.wake(), !this.settings.sfx || !this.active || !this.ctx) return;
			let i = e.lastPick, r = i ? [
				"gun",
				"troop",
				"mech",
				"pet",
				"side",
				"life",
				"support"
			].indexOf(i) : 0;
			this.special(s ? "shuffle" : "pick", Math.max(0, r), s ? .43 : .69);
			s || (this.cardUntil = this.ctx.currentTime + .32, this.room(this.ctx.currentTime, .24, .64));
		}
		levels() {
			if (!this.ctx || !this.shots || !this.impacts) return;
			let e = this.ctx.currentTime, s = this.settings.music ? this.settings.musicGain ?? .3 : 0;
			this.score?.level(s);
			s || this.score?.stop();
			this.ambience && (window.__erParam(this.ambience.gain).value = this.settings.sfx ? this.mobile ? .102 : .15 : 0);
			for (let [i, r] of [[this.shots.gain, this.settings.gunGain ?? .75], [this.impacts.gain, this.settings.hitGain ?? .85]]) window.__erParam(i).cancelScheduledValues(e), window.__erParam(i).setValueAtTime(i.value, e), window.__erParam(i).linearRampToValueAtTime(r, e + .018);
		}
		previewMusic(e, s, i) {
			!this.settings.music || !this.settings.musicGain || !this.ctx || !this.running || (this.score?.level(this.settings.musicGain), this.score?.preview(e, s, i));
		}
		audition(e) {
			if (!(this.settings.music || this.settings.sfx) || (this.releasePlayback(), this.resetContext(), this.wake(), !this.ctx)) return;
			if (!e || !this.settings.sfx) {
				this.theme([
					440,
					554.37,
					659.25
				], .14, .084);
				return;
			}
			let s = this.ctx, i = s.currentTime + .033, r = e.reload, n = Math.max(2, Math.min(18, Math.ceil(.715 / r))), a = e.load.gun, o = this.fireLevel(r, a), l = [
				"soft",
				"armor",
				"break",
				"rotor",
				"buckle"
			];
			for (let f = 0; f < n * 2; f++) {
				let c = i + Math.floor(f / n) * 1.18 + f % n * r, u = this.launches.shot(s, a, f % 5, 0, e.rounds, r, 0);
				this.send(u, o, 0, c, false, true);
			}
			let h = [
				.095,
				.342,
				.61,
				1.285,
				1.78
			];
			for (let f = 0; f < l.length; f++) this.send(this.contactClip(l[f], 0), [
				.57,
				.58,
				.72,
				.5,
				.74
			][f], f < 3 ? -.19 : .19, i + h[f], false, false, true);
		}
		silence() {
			this.closeDraft();
			this.score?.stop();
			this.active = false;
			this.pendingReward = undefined;
			this.lastFire = this.lastShotAt = -1;
			this.releasePlayback();
			for (let s of this.playing) s.stop();
			this.playing.clear();
			this.resetTimers();
			let e = this.ctx;
			e && e.state && e.state !== "closed" && e.state !== "suspended" && typeof e.suspend === "function" && e.suspend().then(() => {
				this.ctx === e && this.active && e.state === "suspended" && typeof e.resume === "function" && e.resume().catch(() => {});
			}).catch(() => {});
		}
		play(e, s) {
			e.onended = this.ended;
			this.playing.add(e);
			e.start(s);
		}
		place(e, s) {
			return s ? this.impacts : this.mix;
		}
		contactClip(e, s) {
			return AudioLayer.contactClip(e, s);
		}
		balance(e, s) {
			let i = this.ctx.currentTime;
			this.activity *= Math.exp(-Math.min(8, (i - this.activityAt) * 4.8));
			this.activityAt = i;
			let r = e === "danger" || e === "fatal" || e === "down" || e === "revive" || e === "evade" || e === "zoneHit" || e === "deflect" || e === "collision" || e === "energy" || e === "barrier" || e === "heavyHit" || e === "pierced" || e === "guarded" || e === "depleted", n = r ? s * .85 : s * .93, a = Math.min(1.4, this.activity), o = n / Math.sqrt(1 + a * (r ? .22 : 1.36));
			return this.activity += o * o, o;
		}
		special(e, s, i, r = 0, n = 0, a = false, o = 0) {
			let l = this.ctx;
			if (!this.settings.sfx || !l || !this.mix || !this.active || !this.running && e !== "pick" && e !== "shuffle") return;
			let c = AudioLayer.captainClip(e, s, n);
			return this.send(c.buffer, this.balance(e, i), r, l.currentTime + o, false, false, a, c.rate);
		}
		sample(e, s, i = 0, r = 0, n = 0, a = false) {
			!this.ctx || !this.mix || !this.active || !this.running || this.send(this.contactClip(e, r), this.balance(e, s), i, this.ctx.currentTime + n, false, false, a);
		}
		room(e, s, i = .79) {
			let r = this.launchesBus?.gain;
			!r || e + s < this.launchRecovery || (window.__erParam(r).cancelScheduledValues(e), window.__erParam(r).setValueAtTime(r.value, e), window.__erParam(r).linearRampToValueAtTime(i, e + .014), window.__erParam(r).setValueAtTime(i, e + s), window.__erParam(r).linearRampToValueAtTime(1, e + s + .145), this.launchRecovery = e + s);
		}
		detail(e, s, i = 0, r = 0, n = false, a = false) {
			let o = this.ctx;
			if (!o || !this.mix || !this.active || !this.running) return;
			return this.send(AudioLayer.detailClip(e, a), n ? s : this.balance(e, s), i, r, n);
		}
		send(e, s, i, r, n = false, a = false, o = false, u = 1) {
			let h = AudioLayer.sendClip(this.ctx, this, e, s, i, r, n, a, o, { rate: u });
			return h && (h.onended = this.ended, this.playing.add(h)), h;
		}
		accent(e, s, i, r) {
			let n = this.ctx;
			this.send(AudioLayer.accentClip(e), this.balance(e, i), s, n.currentTime + .008, false, false, r);
		}
		actionSound(e, s) {
			if (e.end || e.choosing || !e.hazards) return;
			if (s - this.lastCue > .46 && s >= this.hurtUntil && !e.warning) {
				for (let a of e.hazards) if (!(a === this.lastMissile || a.wait > 0 || a.spd <= 0 || a.d <= 0 || a.d / a.spd > .75 || Math.abs(a.x + a.vx * a.d / a.spd - e.x) > 1.7)) {
					this.lastMissile = a;
					this.lastCue = s;
					this.room(s, .21, this.mobile ? .52 : .69);
					this.accent("incoming", a.x / 9, .53, false);
					return;
				}
			}
			let i = e.fusion?.cast;
			if (!i || i.at === this.lastFusion || (this.lastFusion = i.at, e.warning || e.elapsed - i.at > .15 || s - this.lastCue < .32 || s - this.lastAccent < .61 || s < this.hurtUntil || s < this.dangerUntil)) return;
			let r = i.combo.recipe.shape, n = r === "ring" ? "shatter" : r === "fork" || r === "relay" ? "fork" : r === "rail" || r === "cross" ? "needle" : r === "fan" ? "release" : "burst";
			this.lastAccent = s;
			this.accent(n, i.x / 15, e.boss ? .34 : .53, true);
		}
		note(e, s, i, r = 0) {
			let n = this.ctx;
			if (!n || !this.active || !this.mix || !this.running) return;
			AudioLayer.note(n, this, e, s, i, r);
		}
		theme(e, s = .088, i = .067) {
			let n = this.ctx;
			if (!n || !this.active || !this.mix || !this.running) return;
			AudioLayer.theme(n, this, e, s, i);
		}
		tap() {
			this.settings.sfx && (this.wake(false), this.sample("tap", .225));
		}
		track(e) {
			e !== this.mark && (this.mark && (this.alarmNode && this.playing.has(this.alarmNode) && this.alarmNode.stop(), this.attackNode && this.playing.has(this.attackNode) && this.attackNode.stop(), this.secondary && this.playing.has(this.secondary) && this.secondary.stop(), this.dangerUntil = 0), this.mark = e, this.announced = this.offhand = false, this.alarmNode = this.attackNode = this.secondary = undefined);
		}
		tick(e) {
			let s = this.ctx;
			if (!s || !this.active || (s.state && s.state !== "running")) return;
			if (this.pendingReward) {
				let l = this.pendingReward;
				this.pendingReward = undefined;
				performance.now() <= this.rewardDeadline && this.event(l, e);
			}
			let i = s.currentTime, r = e.warning;
			if (this.settings.sfx) {
				this.track(r);
				this.actionSound(e, i);
				let l = r?.weapon;
				if (l) {
					if (!this.announced && l.fired) {
						this.announced = true;
						let f = l.parts.some((u) => u.emitter) ? 25 : l.id, c = l.parts.find((u) => !u.gone && !u.port)?.x ?? e.boss?.x ?? 0;
						this.attackNode = this.special("launch", f, i < this.hurtUntil ? .67 : l.ultimate ? 1.03 : .93, c / 15, l.up ? 1 + l.up.rank % 3 : 0);
						this.room(i, .25, this.mobile ? .54 : .76);
					}
					if (!this.offhand && l.up?.paired) {
						let f = l.parts.find((c) => c.port && c.clock > 0 && !c.gone);
						f && (this.offhand = true, this.secondary = this.special("side", l.up.wing, .48, f.port * .28));
					}
				} else if (r && !this.announced && r.ttl > 0) {
					let [f, c] = c1(r);
					if (r.ttl <= c) {
						this.announced = true;
						let u = r.spots[0] || 0;
						for (let d of r.spots) Math.abs(e.x - d) < Math.abs(e.x - u) && (u = d);
						(r.radius === undefined || Math.abs(e.x - u) < r.radius + .36) && (this.attackNode = e.boss && !r.fatal ? this.special("launch", motionForRound(e), .79, u / 15) : this.detail(f, r.fatal ? .67 : .38, u / 15), this.room(i, Math.min(.34, r.ttl), .84));
					}
				}
				let h = e.stats?.wingmen ?? 0;
				h > this.wings && this.wings >= 0 && i - this.lastWing > 2.46 && i - this.lastSkill > .68 && !r && i > this.focusUntil && i > this.dangerUntil && i > this.hurtUntil && i - this.lastStrike > .09 && (this.lastWing = this.lastSkill = i, this.detail("drones", .37));
				this.wings = h;
			}
			let n = this.settings.musicGain ?? .3;
			if (this.settings.music && n) {
				e.end || this.score?.level(n);
				let l = this.settings.sfx && i - this.lastFire < .42 ? this.settings.gunGain ?? .75 : 0, h = this.settings.sfx && i - this.lastStrike < .36 ? this.settings.hitGain ?? .85 : 0;
				this.score?.tick(e, Math.min(1, l * (e.reload < .12 ? 1.3 : .83) + h * .32));
			}
			if (!this.settings.sfx || i < this.airAt) return;
			if (!(!!e.boss || e.enemies?.some((l) => l.elite && l.hp > 0 && l.d < 21)) && !r && !e.chest && !e.choosing && i > this.focusUntil && i > this.hurtUntil && i > this.dangerUntil && i >= this.airAt && e.elapsed > .45) {
				let l = e.rail?.on;
				this.airAt = i + (l ? 3.3 : 4.7) + .48 * Math.sin(e.elapsed);
				this.side = -this.side;
				this.detail(l ? "railWind" : e.round >= 9 ? "highWind" : "coastWind", l ? .74 : .59, this.side * .19, i, true);
			}
		}
		mixFrame(e, s) {
			if (!this.settings.sfx || !this.active || !e.length) return;
			this.track(s.warning);
			let i, r = -1, n = -1, a, o, l = -1, h, f, c, u, d, p, m;
			for (let A of e) {
				let v = 0;
				switch (A.k) {
					case "fire":
						this.event(A, s);
						break;
					case "shock":
						A.reaction === "intercept" && (u = A);
						break;
					case "bullet":
						A.reaction === "dodge" && (d = A);
						break;
					case "clear":
					case "finish":
						(!c || A.k === "finish") && (c = A);
						break;
					case "alarm":
					case "boss":
						(!h || A.k === "alarm") && (h = A);
						break;
					case "guard":
					case "loss":
						if (A.reaction === "penalty") {
							m = A;
							break;
						}
						A.reaction && sd[A.reaction] && (!f || A.k === "loss") && (f = A);
						break;
					case "crack":
					case "hit":
					case "frag": {
						let b = (A.k === "crack" ? 30 : A.k === "frag" ? A.n > 1.5 ? 20 : 13 : (A.critical ? 5 : 0) + (A.surface === "glass" ? 2 : A.surface === "heavy" ? 1 : 0)) + (s.boss && (A.targetKind === "boss" || A.targetKind === "node") ? 10 : 0) + (A.owner === 0 ? 4 : A.owner === 4 ? 3 : A.owner === undefined ? 0 : 1);
						(b > r || b === r && i && A.d < i.d) && (i = A, r = b);
						break;
					}
					case "pulse":
					case "fusion":
					case "pet":
					case "muzzle": {
						let g = A.k === "pulse" && A.text === s.mastery.main ? 8 : A.k === "fusion" ? 7 : A.k === "pulse" ? 6 : A.k === "pet" ? 4 : 2;
						A.text !== this.lastAlly && (g += 2);
						g > n && (a = A, n = g);
						break;
					}
					case "beam":
						A.color === 16759085 && n < 4 && (a = A, n = 4);
						break;
					case "gate":
					case "growth":
						v = A.peak ? 13 : A.text === "squadRank" ? 6 : 10;
						break;
					case "rail":
						v = A.n === 6 || A.n === 8 || A.n === 9 ? 4 : 9;
						break;
					case "support":
						(!p || A.reaction === "engage") && (p = A);
						break;
					case "warn":
						(s.boss || A.n >= 3) && (v = 8);
						break;
					case "loot":
						v = A.reaction === "rapid" ? 2 : 7;
						break;
					case "heal":
						A.n >= 12 && (v = 3);
						break;
					case "charge":
					case "repair":
						v = 5;
						break;
					case "perfect":
						A.reaction === "evade" && (d = A);
						break;
					case "graze":
						!d && A.reaction && (d = A);
						break;
				}
				v > l && v > 0 && (o = A, l = v);
			}
			if (c?.k === "finish") {
				this.event(c, s);
				return;
			}
			if (c && !f) {
				this.event(c, s);
				return;
			}
			f && this.event(f, s);
			h && this.event(h, s);
			u && this.event(u, s);
			p?.reaction === "engage" && this.event(p, s);
			!(f || u) && (d ? this.event(d, s) : h || (m ? this.event(m, s) : o ? this.event(o, s) : p?.reaction === "automatic" && this.event(p, s)), i && this.event(i, s), a && !h && !d && !p && this.event(a, s));
		}
		fireLevel(e, s) {
			return (this.mobile && e < .087 ? .82 : 1) * (s === "nova" ? 1 : .98) * Math.sqrt(Math.min(.39, e)) * (.68 + .32 * Math.min(1, e / .163));
		}
		fire(e, s, i) {
			let r = e.at ?? s.elapsed, n = r - this.lastShotAt;
			if (!n) return;
			let a = this.lastFire < 0 || n <= 0 || n > .36 ? i : clamp(this.lastFire + n, i, Math.max(i + .054, this.lastFire + .021));
			this.lastShotAt = r;
			this.lastFire = a;
			let o = clamp(e.gap ?? s.reload, .026, .69), l = s.force >= 310 || e.n >= 5 || s.gearLevel.gun >= 5 ? 2 : s.force >= 150 || e.n > 1 ? 1 : 0, h = this.settings.music ? this.settings.musicGain ?? .3 : 0, f = this.fireLevel(o, e.text) * (s.boss ? 1 - Math.min(.19, h * .64) : 1), c = o < .105 ? 11 : 5;
			this.series = Math.imul(this.series, 1664525) + 1013904223 >>> 0;
			this.grain = (this.grain + 1 + (this.series >>> 16) % (c - 1)) % c;
			let u = this.launches.shot(this.ctx, e.text, this.grain, l, e.n, o, e.ammoMix || 0, e.linked);
			this.send(u, f, 0, a, false, true);
		}
		event(e, s) {
			let i = this.ctx;
			if (!i || !this.active || !this.settings.sfx) return;
			if (i.state && i.state !== "running") {
				e.k === "growth" && e.peak && (this.pendingReward = e, this.rewardDeadline = performance.now() + 450);
				return;
			}
			let r = i.currentTime, n = e.x / 17, a = r < this.dangerUntil || !!s.warning && s.warning.ttl < .52, o = a || r < this.hurtUntil || r < this.focusUntil;
			switch (e.k) {
				case "fire":
					this.fire(e, s, r);
					return;
				case "finish":
					this.protectedUntil = this.focusUntil = r + .8;
					this.sample("down", 1.32);
					return;
				case "clear":
					this.focusUntil = r + .82;
					s.round && this.special("finish", motionForRound(s), 1);
					this.detail("victory", .78, 0, r + .16);
					return;
				case "boss":
					r - this.lastAlarm > .55 && (this.lastAlarm = r, this.dangerUntil = r + .49, this.special("entry", motionForRound(s), 1.14));
					return;
				case "alarm": {
					this.track(s.warning);
					let l = !!s.warning?.fatal;
					if (l ? r - this.lastFatal < .44 : r - this.lastAlarm < .48) return;
					l && (this.lastFatal = r);
					this.lastAlarm = r;
					this.dangerUntil = r + (l ? .49 : .27);
					let h = s.warning?.weapon;
					if (h) {
						let f = h.parts.some((c) => c.emitter) ? 25 : h.id;
						this.alarmNode = this.special("charge", f, r < this.hurtUntil ? .5 : .71, (s.boss?.x ?? 0) / 16, h.up ? 1 + h.up.rank % 3 : 0);
					} else this.alarmNode = this.detail(l ? "fatal" : "danger", r < this.hurtUntil ? .76 : l ? 1.32 : .95);
					this.room(r, l ? .34 : .2, l ? .56 : .68);
					return;
				}
				case "loss":
				case "guard": {
					let l = e.reaction, h = l && sd[l];
					if (!h) return;
					if (l === "penalty") {
						o || (this.sample("penalty", .48), this.focusUntil = r + .12);
						return;
					}
					if (r - this.lastHurt < .09) return;
					this.lastHurt = r;
					let [f, c, u] = h;
					this.hurtUntil = r + u;
					this.protectedUntil = r + u;
					this.room(r, u, e.k === "guard" ? .71 : .59);
					this.sample(f, c);
					e.low && l !== "revive" && l !== "down" && this.sample("low", .48, 0, 0, .172);
					return;
				}
				case "shock":
					if (e.reaction !== "intercept" || r - this.lastIntercept < .19) return;
					this.lastIntercept = r;
					this.sample("deflect", r < this.hurtUntil ? .67 : 1.03, e.x / 14, 0, r < this.hurtUntil ? .115 : 0);
					this.protectedUntil = Math.max(this.protectedUntil, r + .11);
					return;
				case "bullet":
				case "perfect":
				case "graze": {
					let l = e.reaction === "evade";
					if (!l && e.reaction !== "dodge" && e.reaction !== "graze" && e.reaction !== "counter" || r - this.lastDodge < .29 || r < this.hurtUntil) return;
					this.lastDodge = r;
					this.protectedUntil = r + (l ? .16 : .075);
					this.focusUntil = Math.max(this.focusUntil, r + (l ? .225 : .11));
					l && this.room(r, .155);
					this.detail(l ? "evade" : "slip", l ? a ? .71 : .92 : .68, Math.sign(s.steer?.v || 0) * .2);
					return;
				}
				case "growth":
				case "gate": {
					if (e.peak && r < this.cardUntil || (e.peak && (this.pendingReward = undefined), r - this.lastPrize < .19 || r < this.hurtUntil || r < this.dangerUntil)) return;
					this.lastPrize = r;
					this.lastHint = r;
					this.focusUntil = r + (e.peak ? .36 : .16);
					this.room(r, e.peak ? .26 : .12, .82);
					let l = e.text === "squadRank" || s.pulseType === "troop", h = e.peak ? "evolve" : l ? "promote" : e.text === "hp" || e.text === "maxHP" ? "recover" : s.pulseItem ? "install" : "stepUp";
					this.detail(h, e.peak ? 1.05 : .78);
					return;
				}
				case "crack":
					if (r - this.lastBreak < .21 || r < this.hurtUntil) return;
					this.lastBreak = this.lastStrike = r;
					this.room(r, .13, .72);
					s.boss ? this.special("fracture", motionForRound(s), a ? .69 : 1.01, n, 0, true) : this.sample("rupture", a ? .68 : e.n > 1.9 ? 1.19 : .98, n, 0, 0, true);
					return;
				case "hit":
				case "frag": {
					if (r < this.protectedUntil || r < this.dangerUntil || r - this.lastBreak < .123) return;
					let l = e.k === "frag", h = l && e.n > 1.5, f = e.owner === 0 || e.owner === 4, c = e.targetKind, u = c === "tank" || c === "guard", d = Math.abs(r - this.lastFire) < .029;
					if (s.boss && (c === "node" || c === "boss")) {
						if (!l && r - this.lastStrike < (f ? .132 : .178) + this.impact % 3 * .022) return;
						let k = motionForRound(s), w = l ? "fracture" : c === "node" ? "plate" : "body";
						this.lastStrike = r;
						let B = (l ? .91 : e.critical ? .77 : f ? .59 : .43) * (o ? .66 : 1);
						this.special(w, k, B, e.x / 13, l ? 0 : this.impact++ % 4, true, d ? .012 : 0);
						return;
					}
					let p, m;
					if (l) {
						if (r - this.lastKill < (h ? .151 : f ? .16 : .216)) return;
						this.killStreak = r - this.lastKill < .52 ? this.killStreak + 1 : 1;
						this.lastKill = r;
						p = c === "node" ? "rupture" : h ? "crush" : c === "drone" ? "spinOut" : c === "guard" ? "unseal" : c === "tank" ? "buckle" : this.killStreak >= 3 ? "cascade" : "break";
						m = h ? .91 : u ? .74 : c === "drone" ? .68 : this.killStreak >= 3 ? .49 : .59;
						r - this.lastStrike < .057 && (m *= .81);
					} else {
						if (r - this.lastStrike < (f || e.critical ? .165 : .285) || r - this.lastKill < (f ? .13 : .216)) return;
						p = e.critical ? "crit" : e.surface === "glass" ? "glass" : c === "boss" ? "core" : c === "drone" ? "rotor" : c === "skitter" ? "skitter" : c === "guard" ? "shield" : c === "cache" ? "glass" : !e.surface || e.surface === "metal" ? "soft" : e.surface;
						m = e.critical ? .71 : f ? u || c === "boss" ? .63 : .5 : e.owner === undefined ? .2 : .32;
					}
					let A = o || r - this.lastSkill < .09, v = clamp(1.12 - (e.d || 0) * .016, .74, 1);
					this.lastStrike = r;
					let g = f || h || e.critical ? 1 : e.owner === undefined ? .52 : .69, b = m * v * g * (A ? l ? .65 : .55 : 1);
					this.mobile && f && r >= this.launchRecovery && r >= this.focusUntil && this.room(r, .042, .71);
					this.sample(p, b, e.x / 11, this.impact++ % 4, d ? .009 : 0, true);
					return;
				}
				case "support": {
					let l = e.reaction === "automatic";
					if (l && (o || r - this.autoAt < .85)) return;
					l && (this.autoAt = r);
					this.lastSkill = r;
					this.focusUntil = Math.max(this.focusUntil, r + (l ? .2 : .4));
					l || this.room(r, .26, .83);
					this.detail(l ? "sortie" : "flyover", l ? .69 : a ? .81 : 1.11, 0, r, false, e.x <= 0);
					return;
				}
				case "rail":
					if (o) return;
					if (e.n === 1) {
						this.sample("rumble", .88);
						return;
					}
					if (e.n === 5 || e.n === 7) {
						this.sample("crush", .82, n, 0, 0, true);
						this.lastStrike = r;
						return;
					}
					if (r - this.lastSkill < .41) return;
					this.lastSkill = r;
					e.n === 4 ? (this.detail("unlock", 1.03), this.focusUntil = r + .24) : e.n === 3 ? this.sample("rupture", .74, n, 0, 0, true) : e.n === 2 && s.round <= 8 ? this.detail("latch", .62) : this.detail(e.n === 6 ? "prism" : e.n === 8 ? "slip" : "sweep", .4, n);
					return;
				case "pulse":
				case "pet":
				case "muzzle":
				case "fusion":
				case "beam": {
					let l = e.k === "pulse" || e.k === "fusion", h = e.k === "beam" ? "mech" : e.text, f = e.k === "pulse" ? f1[h] : e.k === "fusion" ? "sweep" : e.k === "beam" ? "titan" : e.k === "pet" ? d1.has(h) ? h : undefined : u1[h];
					if (!f || o || r - this.lastBreak < .17 || r - this.lastKill < .065 && !l || r - this.lastSkill < (l ? .54 : this.lastAlly === h ? 1.13 : .62) || e.k === "muzzle" && !s.enemies?.length && !s.boss) return;
					this.lastSkill = r;
					this.lastAlly = h;
					this.detail(f, l ? .57 : e.k === "muzzle" ? .33 : f === "titan" || f === "dragon" ? .64 : .55, n);
					return;
				}
				case "warn":
					if (o || r - this.lastAlert < 1.08) return;
					this.lastAlert = r;
					this.lastHint = r;
					s.boss ? this.special("launch", motionForRound(s), .72, n) : this.detail("incoming", .72, n);
					return;
				case "loot":
				case "repair":
				case "charge":
				case "heal":
					if (o || r - this.lastHint < .74 || e.k === "heal" && e.n < 12) return;
					if (e.reaction === "rapid") {
						r - this.lastFanfare > 4.6 && (this.lastFanfare = r, this.detail("surplus", .55));
						return;
					}
					this.lastHint = r;
					this.focusUntil = r + .13;
					e.k === "charge" ? this.detail("ready", .53) : e.k === "repair" ? this.detail("unlock", .67) : this.detail(e.k === "heal" ? "recover" : "collect", e.k === "heal" ? .54 : .7);
					return;
			}
		}
	};
	var id = byId("scene");
	function A1() {
		let t = Qf(), e = new Ta(id, t), s = () => {
			h || (setHidden("boot", false), window.__erMark("gfReady"), h = true);
		};
		Object.assign(window, { waitForEngine: e.ready });
		let i = new Oa(e.rig, t), r = new ao(t), n = "home", a = 0, o = performance.now(), l = 0, h = false, f = false, c = new ka(ce, () => n === "play" || n === "ending", () => e.conserve);
		function u() {
			e.resumeSampling();
			c.start();
		}
		let d = Number(new URL(location.href).searchParams.get("route")), p = () => Math.floor(1e4 + Math.random() * 9e4), m = () => new bt(d > 0 && d < 1e9 ? d : p(), t), A = m(), v = () => {}, g = new Set(), b = new ga(), k = 0, w = 0, B = 0;
		function x() {
			if (!k && !w) return;
			window.clearTimeout(k);
			window.clearInterval(w);
			k = w = 0;
			r.silence();
			let G = window.__erQuery("[data-action=listen]");
			G && (G.textContent = translate("试听配乐"));
			let Y = window.__erById("listening");
			Y && (Y.hidden = true);
		}
		function D() {
			if (!t.music || !t.musicGain) return;
			let G = w ? B + 1 : A.round;
			x();
			B = G;
			r.wake();
			let Y = stageInfo(us(G)).zone, ae = performance.now(), le = window.__erQuery("[data-action=listen]");
			le && (le.textContent = translate("下一首"));
			let de = byId("listening");
			de.hidden = false;
			de.textContent = Ml(G);
			let Oe = () => {
				let oe = (performance.now() - ae) * .001;
				if (oe > 11 || document.hidden || S.mode !== "settings" || !de.isConnected) {
					x();
					return;
				}
				r.previewMusic(G, Y, oe);
			};
			w = window.setInterval(Oe, 60);
			Oe();
		}
		let E = new so(t), y = new va();
		function Q(G, Y = 0) {
			y.add(A, G, Y);
			E.run?.input(A, G, Y);
		}
		let j = false, T = true, M = false, S = new Wa(t, E, {
			musicSample: D,
			audition: () => {
				x();
				r.audition(A);
				window.clearTimeout(k);
				k = window.setTimeout(() => {
					n !== "play" && n !== "ending" && r.silence();
					k = 0;
				}, 2550);
			},
			preview: (G) => {
				S.mode !== "settings" && x();
				e.preview(G);
			},
			raster: () => e.mobile ? e.output : undefined,
			start: () => ne(),
			resumeSlot: (G) => ne(G),
			card: (G) => {
				n !== "draft" || !A.chooseCard(G, 795) || (ma(t, A), E.record(A, "pick", G), S.saving = saveProfile(t), y.start(A), Q(4, Number(A.assist)), f ? (n = "play", S.close(), I(), r.wake(), i.resize(), i.update(A), o = performance.now(), a = 0, b.reset(), u()) : Z(), r.selectCard(A));
			},
			reroll: () => {
				n !== "draft" || !Tf(t, A) || (r.selectCard(A, true), E.record(A, "refresh"), S.saving = saveProfile(t), S.open("draft", A));
			},
			saveHome: () => {
				if (n !== "pause") return;
				let G = E.run;
				if (S.saving = y.save(t, A, G?.suspend(A)), !S.saving) {
					S.open("pause", A);
					return;
				}
				G?.transferred();
				S.close();
				te();
			},
			cash: () => {
				n !== "pause" && n !== "draft" || (A.reason = "主动结算", Je(), n = "report", S.open("result", A));
			},
			home: () => te(),
			resume: () => Qe(),
			configure: () => X(),
			tap: () => r.tap()
		});
		window.__ER_MENU_BUTTON = (action, id) => S.pressButton(action, id);
		function R(G) {
			A.steer.command(G);
			Q(0, A.steer.target);
		}
		function I() {
			g.clear();
			v();
			A.steer.stop();
			Q(2);
		}
		function W() {
			let G = t.music || t.sfx;
			byId("soundIcon").setAttribute("href", G ? "#i-audio" : "#i-mute");
			byId("sound").setAttribute("aria-label", G ? "关闭声音" : "打开声音");
			(k && !t.sfx || w && (!t.music || !t.musicGain)) && x();
			G ? r.levels() : r.silence();
		}
		function X() {
			A.assist = t.assist;
			Q(4, Number(A.assist));
			W();
			e.resize();
			n === "home" && i.home();
			n !== "home" && n !== "draft" && (i.resize(), e.draw(A, 0, 1, false), i.draw(A, 0));
		}
		function te() {
			E.leave();
			n = "home";
			c.stop();
			I();
			A = m();
			e.reset();
			e.rig.reset(true);
			e.draw(A, 0, 1, true);
			i.home();
			E.preview();
			r.silence();
			a = 0;
			o = performance.now();
		}
		async function ne(G) {
			if (j) return;
			I();
			S.close();
			let Y = G === undefined ? undefined : t.saves[G], le = y.take(Y);
			j = true;
			r.wake();
			let de = byId("startText");
			try {
				if (Y?.paused && !le) {
					let oe = translate("继续上局");
					byId("entry").inert = true;
					byId("tools").inert = true;
					de.textContent = oe + " 0%";
					try {
						le = await zf(Y, (ot) => {
							de.textContent = oe + " " + ot + "%";
						});
					} catch {
						r.silence();
						S.open("saves");
						S.readError();
						return;
					}
				}
				await e.ready;
			} finally {
				Y?.paused && (byId("entry").inert = false, byId("tools").inert = false);
				j = false;
				de.textContent = translate("开始游戏");
			}
			if (A = le || (Y ? bt.restore(Y) : m()), y.start(A, Y), E.begin(A, !!Y), Y && !A.choosing && A.mobilize() && Q(5, 795), A.assist = t.assist, Q(4, Number(A.assist)), A.choosing) {
				f = false;
				n = "draft";
				S.open("draft", A);
				r.treasure(A);
				return;
			}
			Z();
		}
		function Z() {
			let G = n === "home";
			n = "play";
			S.close();
			I();
			r.begin(A.events.some((Y) => Y.k === "growth" && Y.peak));
			e.reset();
			b.reset();
			(!G || A.rail.on || A.elapsed) && e.rig.reset();
			i.match();
			i.update(A);
			E.race(A);
			e.start(A);
			M = T && G && A.round === 1 && !A.elapsed;
			M && (i.motion = .46);
			T = false;
			a = 0;
			o = performance.now();
			u();
		}
		function Se() {
			f = n === "play";
			n = "draft";
			I();
			r.treasure(A);
			ma(t, A);
			E.record(A, "bank");
			S.saving = saveProfile(t);
			S.open("draft", A);
		}
		function ke() {
			n !== "play" || A.end || (n = "pause", c.stop(), I(), E.run?.sync(A), r.silence(), S.open("pause", A));
		}
		function Qe() {
			n === "pause" && (E.run?.reconnect(), n = "play", r.wake(), o = performance.now(), a = 0, b.reset(), u());
		}
		function Je() {
			n = "ending";
			l = .94;
			I();
			r.endScore();
			S.record = Rf(t, A);
			S.saving = saveProfile(t);
			E.record(A, "end");
		}
		function Xe() {
			n === "home" && S.mode === "closed" && ne();
		}
		function C() {
			n === "pause" ? (S.close(), Qe()) : ke();
		}
		function z() {
			let G = byId("language");
			G.querySelector("select")?.remove();
			window.__erInsertHTML(G, "beforeend", ya());
			translateTree(byId("entry"));
			translateTree(byId("tools"));
			translateTree(byId("match"));
		}
		document.addEventListener("change", (G) => {
			let Y = window.__erSafeEl(G.target);
			Y.tagName !== "SELECT" || !Y.hasAttribute("data-lang") || (Pl(Y.value, true), z(), X(), S.mode === "settings" && S.relabel(), n === "home" && E.refreshLabels());
		});
		z();
		byId("play").onclick = Xe;
		byId("growth").onclick = () => S.open("base");
		byId("map").onclick = () => S.open("guide");
		byId("commander").onclick = () => S.open("alias");
		byId("leaderboard").onclick = () => S.open("saves");
		byId("archives").onclick = () => S.open("saves");
		byId("settings").onclick = () => S.open("settings");
		byId("pause").onclick = C;
		byId("sound").onclick = () => {
			let G = t.sfx || t.music;
			G ? (t.unmute = Number(t.sfx) + 2 * Number(t.music), t.music = t.sfx = false) : (t.sfx = !!(t.unmute & 1), t.music = !!(t.unmute & 2));
			S.saving = saveProfile(t);
			W();
			G || (r.wake(), r.tap(), n === "home" && window.setTimeout(() => {
				n === "home" && !w && !k && r.silence();
			}, 600));
		};
		let K = () => {
			n === "play" && S.mode === "closed" && A.support() && Q(3);
		};
		v = pu(id, byId("skill"), e.rig, () => n === "play" && S.mode === "closed" ? A : undefined, () => t.sensitivity, R, K);
		let q = () => {
			let G = Number(g.has("ArrowRight") || g.has("KeyD")) - Number(g.has("ArrowLeft") || g.has("KeyA"));
			A.steer.steer(G);
			Q(1, G);
		};
		window.addEventListener("keydown", (G) => {
			let Y = G.code;
			if (!G.target?.closest?.("#posterDialog") && !(G.altKey || G.ctrlKey || G.metaKey || G.isComposing) && !(((typeof HTMLInputElement !== "undefined" && G.target instanceof HTMLInputElement) || (typeof HTMLSelectElement !== "undefined" && G.target instanceof HTMLSelectElement) || G.target?.tagName === "INPUT" || G.target?.tagName === "SELECT") && G.code !== "Escape") && !(G.target?.tagName === "A" && G.code === "Enter") && !(G.target?.tagName === "BUTTON" && n === "home" && ["Enter", "Space"].includes(Y))) {
				if (S.mode !== "closed") {
					if (S.mode === "draft" && !G.repeat && [
						"Digit1",
						"Digit2",
						"Digit3",
						"KeyR"
					].includes(Y)) {
						G.preventDefault();
						S.key(Y);
						return;
					}
					Y === "Escape" || Y === "KeyP" && S.mode === "pause" ? (G.preventDefault(), G.repeat || S.back()) : !(G.target?.tagName === "BUTTON" && byId("curtain").contains(G.target)) && (Y === "Space" || Y === "Enter") && S.mode === "pause" && (G.preventDefault(), G.repeat || C());
					return;
				}
				if (Y === "Escape" || Y === "KeyP") {
					G.preventDefault();
					G.repeat || C();
					return;
				}
				if (Y === "Space" || Y === "Enter" && n === "home") {
					if (G.preventDefault(), G.repeat) return;
					n === "home" ? Xe() : K();
					return;
				}
				if ([
					"KeyA",
					"KeyD",
					"ArrowLeft",
					"ArrowRight"
				].includes(Y)) {
					if (G.preventDefault(), G.repeat) return;
					n === "home" && Xe();
					n === "play" && (g.add(Y), q());
				}
			}
		});
		window.addEventListener("keyup", (G) => {
			g.delete(G.code) && q();
		});
		let H = () => {
			document.hidden || !(t.sfx || t.music) || (n === "play" && !r.running && r.wake(), n === "draft" && !r.running && r.treasure(A, false));
		};
		window.addEventListener("touchend", H, {
			capture: true,
			passive: true
		});
		window.addEventListener("pointerup", H, {
			capture: true,
			passive: true
		});
		window.addEventListener("focus", H);
		window.addEventListener("pageshow", H);
		let L = () => {
			I();
			n === "play" && ke();
		};
		window.addEventListener("blur", L);
		window.addEventListener("pagehide", () => {
			L();
			n === "draft" && r.silence();
		});
		document.addEventListener("visibilitychange", () => {
			document.hidden ? (x(), L(), r.silence(), c.stop()) : (E.run?.reconnect(), o = performance.now(), n === "ending" && u(), n === "home" && S.mode === "closed" && E.preview(), H());
		});
		let N = 0;
		function se() {
			e.resize();
			n !== "home" && n !== "draft" && (i.resize(), n !== "play" && (e.draw(A, 0, 1, false), i.draw(A, 0)));
		}
		window.addEventListener("resize", () => {
			window.clearTimeout(N);
			N = window.setTimeout(se, e.mobile ? 95 : 40);
		});
		function ce(G) {
			let Y = Math.max(o, c.frameTime), ae = b.advance((Y - o) * .001);
			if (o = Y, n === "play") {
				if (M) {
					e.draw(A, Math.min(.04, ae), 1, false, c.usingTimer);
					i.draw(A, Math.min(.04, ae));
					M = e.rig.intro > .164;
					M || (b.reset(), e.resumeSampling());
					return;
				}
				for (a += A.reflexTime > 0 && t.fx > 0 ? ae * .64 : ae; a >= simStep && !A.end && !A.choosing;) A.step(), a -= simStep;
				E.run?.update(A);
				E.race(A);
				r.mixFrame(A.events, A);
				for (let le of A.events) le.k === "rail" ? (le.n === 7 || le.n === 5) && e.rig.kick(.09 * t.fx, .42 * t.fx) : (e.effect(le), i.event(le, A));
				A.events.length = 0;
				A.end || r.tick(A);
				e.draw(A, ae, clamp(a / simStep, 0, 1), false, c.usingTimer);
				i.present(A, ae, e.underLoad);
				A.end ? Je() : A.choosing && Se();
				A.choosing && e.prepareNext(A.round);
			} else n === "ending" && (e.draw(A, ae, 1, false), i.draw(A, ae), l -= ae, l <= 0 && (n = "report", S.open("result", A)));
			n === "play" && e.finishFrame(G);
		}
		X();
		e.rig.reset(true);
		e.draw(A, 0, 1, true);
		s();
		let be = () => {
			e.init(A.level);
			playSfx(t);
			document.fonts?.load("900 18px BarlowHUD", "0123456789").catch(() => {});
		};
		document.readyState === "loading" ? (document.addEventListener("gf-code", be, { once: true }), document.addEventListener("DOMContentLoaded", be, { once: true })) : be();
	}
	function startGame() {
		try {
			A1();
		} catch (t) {
			console.error(t);
			var __bootEl = byId("boot"); __bootEl && (__bootEl.innerHTML = "<b>战场加载失败</b><p>请用支持硬件加速的 Chrome 或 Edge 打开。</p>");
		}
	}
	if (window.__erArchiveReady) {
		window.__erArchiveReady.then(() => {
			loadLanguagePreference();
			startGame();
		});
	} else startGame();
})();

