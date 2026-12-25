	/* ===== 模块 gpu/05-render-b.js：渲染：场景/材质/特效 ===== */
	var colorWarm = 16764495, colorMid = 7012307, colorCool = 6678271, colorDark = 13404671, colorLight = 16750140, sidesLR6 = [-1, 1], tM = [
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
	], fu = class {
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
			let t = e.focus, n = 0;
			this.partner = undefined;
			for (let s of this.active) {
				let r = s.a === t ? s.b : s.b === t ? s.a : undefined;
				r && e.marks[r] > n && (n = e.marks[r], this.partner = s);
			}
		}
		crown(e, t, n = false) {
			let s = e.focus, r = e.round - 1, a = t.x, o = t.d, c = parseInt(Rr[s].color.slice(1), 16);
			if (s === "troop" && !e.soldiers) return;
			let l = r >= 15, h = r >= 100 ? 1 + .16 * (1 + Math.floor((r - 100) / 10)) : 1, f = this.punch(e) * e.mastery.strength[s] * (42 + 8 * e.levels[s]) * h * (n ? .52 : 1);
			switch (this.weight = 3, l && (e.crownTime = 1.22, e.crownX = a, e.crownD = o), n || this.say(e, ng[s][l ? 1 : 0], Rr[s].color, 1.27), s) {
				case "gun":
					for (let u of sidesLR6) this.line("ray", e.x + u, 2.95, a, o, .45, f, c);
					if (l) for (let u = 0; u < 4; u++) this.line("ray", e.x, 3, a, 28, 1.05, f * .85, c, u * .12);
					break;
				case "troop":
					this.wing(a, o, f, c);
					l && (this.wing(-a, o + 3, f, colorCool, "rush", .26), this.line("rush", 0, 3, 0, 27, 1.3, f, c, .43));
					break;
				case "mech":
					for (let u of sidesLR6) this.zone("quake", a + u * 1.5, o, 3.34, f, c);
					l && this.zone("quake", e.x, 6.5, 6.36, f, c, .21, .64, 3);
					break;
				case "pet":
					this.zone("fall", a, o, 4.56, f, c);
					l && (this.zone("flame", a, o, 5.08, f * .74, colorLight, .15, 1, 4), this.fork(a, o + 3, 3, f, c));
					break;
				case "side":
					for (let u of sidesLR6) this.zone("moon", a + u * 1.56, o, 2.62, f * .56, c, 0, .99, 4);
					l && this.wing(-a, o, f, c, "ray", .12);
					break;
				case "support":
					this.line("sweep", -6, o, 6, o, 1.89, f, c);
					l && (this.line("sweep", 6, o + 4, -6, o + 4, 1.83, f, colorCool, .16), this.zone("fall", a, o, 4, f * 2, c, .27));
					break;
				case "life": {
					let u = e.hp > e.maxHP * .68;
					this.zone("quake", a, o, l ? 7.4 : 4.85, f + e.maxHP * (u ? 1.82 : .7), c, 0, .61, l ? 3 : 1);
					break;
				}
			}
			r >= 20 && !n && this.zone(s === "life" ? "quake" : s === "pet" ? "flame" : "storm", a, o, 6.75, f * 1.28, c, .37, .78, 3);
			r >= 100 && !n && this.line("ray", e.x, 3, a, 30, 2.1, f * 2, colorWarm, .37);
			this.weight = 0;
		}
		salvo(e, t, n) {
			let s = maxFn3(1, e.skill(t.key)), r = t.chapter, a = t.path, o = parseInt(Rr[a].color.slice(1), 16), c = n.x, l = clamp(n.d, 6, 24), h = (1 + .18 * (s - 1)) * (.77 + .085 * Math.sqrt(e.marks[a])) * this.core(e) * 38 * e.mastery.strength[a];
			switch (this.weight = 3, e.stats.specials++, r) {
				case 0:
					this.fork(e.x, l, 3, h, o);
					this.line("sweep", -6, l, 6, l, .75, h, o, .14);
					break;
				case 1:
					this.zone("vortex", c, l, 4, h * .5, o, 0, .83, 3);
					this.zone("quake", c, l, 5, h, o, .74);
					break;
				case 2:
					for (let f = -1; f <= 1; f++) this.zone("storm", c + 3 * f, l, 2.74, h * .55, o, (f + 1) * .11, .82, 3);
					this.wing(c, l, h * .77, colorWarm, "bolt", .2);
					break;
				case 3:
					for (let f of sidesLR6) this.line("wall", 6 * f, l - 3, -6 * f, l + 3, 1.64, h, o, f > 0 ? 0 : .28);
					break;
				case 4:
					for (let f = 0; f < 5; f++) {
						let u = clamp(c + 4 * Math.sin(f * 2.7), -5.4, 5.4), d = l + 3 * Math.sin(f * 1.43);
						this.zone("fall", u, d, 2.5, h * .84, colorLight, .1 * f);
						this.zone("flame", u, d, 2.12, h * .22, o, .1 * f + .09, .63, 3);
					}
					break;
				case 5:
					this.wing(c, l, h, o);
					this.line("rush", c, 3, c, 26, 1.84, h * 1.27, colorWarm, .2);
					break;
				case 6:
					for (let f = -1; f <= 1; f++) this.zone("moon", c + f * 3, l, 2.81, h * .54, o, hu(f) * .16, .72, 3);
					this.zone("quake", c, l, 4, h, colorWarm, .62);
					break;
				case 7:
					for (let f = 0; f < 3; f++) this.line("sweep", -6.5, l + (f - 1) * 4, 6.5, l + (f - 1) * 4, 2.41, h * 1.33, o, f * .17);
					break;
				case 8:
					for (let f of sidesLR6) this.line("ray", e.x, 2.7, 5.6 * f, l, .84, h, o), this.line("ray", 5.6 * f, l, 0, 26, 1.03, h, o, .16);
					this.line("ray", c, 3, c, 27, .88, h * 1.4, colorWarm, .32);
					break;
				case 9:
					this.zone("fall", c, l, 4, h, 16772488);
					this.wing(c, l, h, o, "ray", .08);
					for (let f = -1; f <= 1; f++) this.zone("storm", f * 4, l, 2.87, h * .49, o, .23, .86, 3);
			}
			switch (a) {
				case "gun":
					this.line("ray", e.x, 2, c, 22, .58, h, o, .18);
					break;
				case "troop":
					this.wing(c, l, h * .68, o, "rush", .09);
					break;
				case "pet":
					this.zone("frost", c, l, 3.87, h * .7, o, .08);
					break;
				case "mech":
					this.zone("quake", e.x, 6, 5.7, h * 1.3, o);
					break;
				case "side":
					for (let f of sidesLR6) this.zone("moon", c + f * 1.6, l, 2.21, h * .56, o, .12);
					break;
				case "support":
					e.charge(9);
					break;
				case "life":
					e.heal(6);
					this.zone("quake", c, l, 3.4, h + e.maxHP * .24, o, .11);
					break;
			}
			s >= 2 && this.line("bolt", -6, l, 6, l, 1.26, h * .94, o, .46);
			s >= 3 && this.zone("quake", c, l, 4, h * 1.12, colorWarm, .67);
			this.weight = 0;
			!e.warning && e.t >= this.noticeUntil && this.say(e, t.name, Rr[a].color, 1.19);
		}
		core(e) {
			let t = e.round - 1;
			return this.punch(e) + .31 * t * t + .041 * t * t * t;
		}
		spill(e) {
			this.zone("quake", e.x, 9, 5.1, e.maxHP * .39 + this.core(e) * 8, colorMid);
		}
		onBounty(e) {
			let t = e.skill("marrow"), n = e.skill("packmark");
			if (t) {
				let s = 2 + t;
				e.maxHP += s;
				e.heal(s + (t === 3 ? Math.ceil(e.maxHP * .01) : 0));
				t >= 2 && this.spill(e);
			}
			if (n) {
				for (let s = 0; s < n; s++) this.wing(e.x, 12 + s * 3, this.core(e) * 29, colorMid, "rush", s * .123);
				n >= 2 && this.zone("frost", e.x, 10, 5, this.core(e) * 21, colorCool);
				n >= 3 && e.heal(15);
			}
		}
		air(e) {
			let t = e.mastery;
			if (e.round >= 6 && t.link?.id === "rain" && t.pair > .32 && !e.boss) {
				let l = Math.min(1.48, e.maxHP / (180 + e.round * 49)), h = this.core(e) * (16 + 21 * l) * (1 + t.pair);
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
					damage: h
				});
				e.fx("pulse", 0, 8.76, 1.03, 2, 4980690, "life");
			}
			let n = this.aimed(e, true);
			n && this.special(e, "support", n);
			let s = e.skill("orbital");
			if (!s) return;
			let r = this.aimed(e, true), a = r?.x ?? e.x, o = r?.d ?? 14, c = this.core(e) * 26;
			if (this.zone("fall", a, o, 3, c * 1.5, colorWarm), s >= 2) for (let l of sidesLR6) this.zone("fall", a + 3.36 * l, o, 2.77, c, colorCool, .18);
			if (s === 3) for (let l = -1; l <= 1; l++) this.zone("flame", a + l * 3.36, o, 2.55, c * .5, colorLight, .35, .93, 4);
		}
		timedGifts(e, t) {
			let n = e.t, s = this.core(e), r = t.x, a = t.d, o = e.skill("well"), c = e.skill("cyclone"), l = e.skill("saturn");
			l && e.hazards.length && n >= (this.timers.saturn || 0) && (this.timers.saturn = n + 6 - l, e.intercept(l), this.line(l === 1 ? "ray" : "bolt", e.x, 2, r, a, 1.48, s * 19 * l, colorWarm), l === 3 && this.zone("storm", r, a, 4, s * 16, colorCool, 0, .83, 3));
			o && n >= (this.timers.well || 0) && (this.timers.well = n + 7 - o, this.zone("vortex", r, a, 3.64, s * 9, colorDark, 0, 1.12, 5), o >= 2 && this.zone("quake", r, a, 4.3, s * 28, colorDark, 1), o === 3 && (this.zone("vortex", -r, a, 3.7, s * 9, colorCool, 0, 1.12, 5), this.line("sweep", -6, a, 6, a, 1.7, s * 39, colorCool, 1)));
			c && n >= (this.timers.cyclone || 0) && (this.timers.cyclone = n + 7 - c, this.wing(r, a, s * 22, colorCool, "rush"), c >= 2 && this.line("wall", -6, a, 6, a, 1.8, s * 22, colorCool, .17), c === 3 && (e.intercept(), this.wing(r, a + 3, s * 25, colorWarm, "rush", .29)));
		}
		changed(e) {
			this.active = Pp(e.levels);
			this.priority(e);
			for (let t of buildSlots) e.levels[t] >= 3 && !this.evolved.includes(t) && (this.evolved.push(t), this.timers[t] = e.t + .24);
		}
		reset(e) {
			this.signatureAt = emptyBuildLevels();
			this.lastImpact = e.x;
			this.nextCrown = 2;
			this.fields = [];
			this.notice = "";
			this.noticeUntil = 0;
			this.active = Pp(e.levels);
			this.priority(e);
			this.rotation = 0;
			this.nextCombo = 1.9;
			this.checkAt = 0;
			this.lock = 0;
			this.timers = {};
			this.reserve = this.medical = this.dashing = this.grounded = false;
			this.dashReady = this.petShots = 0;
			this.evolved = buildSlots.filter((t) => e.levels[t] >= 3);
			this.arsenal = Object.keys(e.skills).map((t) => talentByKey[t]).filter((t) => t.chapter !== undefined).reverse();
			this.pendingCore = false;
			this.artIndex = 0;
			this.nextArt = 1.15;
			this.periodic = tM.filter(([t]) => e.skill(t));
			this.periodic.forEach(([t, n], s) => this.timers[t] = .54 + n * .14 + s * .18);
			this.evolved.forEach((t, n) => this.timers[t] = 1.04 + n * .46);
		}
		say(e, t, n, s) {
			this.notice = t;
			this.noticeColor = n;
			this.noticeUntil = e.t + s;
		}
		zone(e, t, n, s, r, a, o = 0, c = .48, l = 1) {
			this.fields.push({
				weight: this.weight,
				kind: e,
				x: t,
				d: n,
				tx: t,
				td: n,
				r: s,
				color: a,
				t: -o,
				duration: c,
				next: 0,
				hits: l,
				damage: r
			});
		}
		line(e, t, n, s, r, a, o, c, l = 0) {
			this.fields.push({
				weight: this.weight,
				kind: e,
				x: t,
				d: n,
				tx: s,
				td: r,
				r: a,
				color: c,
				t: -l,
				duration: e === "ray" ? this.weight > 0 ? .48 : .31 : this.weight > 0 ? .55 : .43,
				next: 0,
				hits: 1,
				damage: o
			});
		}
		fork(e, t, n, s, r, a = 0) {
			for (let o = 0; o < n; o++) {
				let c = (o / (n - 1) - .5) * 2;
				this.line("ray", e, 3, clamp(e + c * 6.2, -6.4, 6.4), maxFn3(14, t + 3), .38, s, r, a + o * .023);
			}
		}
		wing(e, t, n, s, r = "rush", a = 0) {
			for (let o of sidesLR6) this.line(r, o * 5.8, 3.2, e, t, .86, n, s, a);
		}
		tactical(e, t, n, s, r) {
			let a = t.x, o = clamp(t.d, 6, 23), c = o0[n], l = this.core(e) * (98 + Math.sqrt(s) * 26) * (r ? 1.35 : 1);
			switch (this.weight = 3, n) {
				case 0:
					this.wing(a, o, l * .65, c, "rush");
					break;
				case 1:
					this.line("ray", e.x, 2, a, Math.min(o + 5, 28), .99, l * 1.4, c);
					break;
				case 2:
					this.zone("quake", a, o, 4.1, l * .68, c, .04, .58, 2);
					break;
				case 3:
					this.line("bolt", e.x, 2.6, a, o, 1.31, l, c);
					e.charge(8);
					break;
				case 4:
					this.zone("frost", a, o, 4.33, l, c);
					break;
				case 5:
					this.zone("flame", a, o, 4.2, l * .86, c, .04, .76, 2);
					break;
				case 6:
					this.zone("vortex", a, o, 4.6, l * .49, c, 0, .88, 3);
					break;
				case 7:
					this.line("wall", -5.2, o, 5.2, o, 1.83, l, c);
					break;
				case 8:
					this.zone("storm", a, o, 4.9, l * .55, c, .02, .78, 3);
					break;
			}
			s >= 3 && this.zone("moon", a, o, 3.6, l * .39, c, .21);
			r && e.late.tier >= 5 && e.charge(9);
			r && e.late.tier >= 7 && this.line("sweep", -6, o, 6, o, 2.2, l * .88, colorWarm, .15);
			this.weight = 0;
			let h = r ? e.late.tier >= 7 ? "天顶 · " : "联动 · " : "";
			this.say(e, h + cu(n, s), "#" + c.toString(16), 1.25);
		}
		special(e, t, n) {
			let s = e.mastery, r = s.signature(t);
			if (!r || e.round < 3 || e.t < this.signatureAt[t] || e.bossGuard > 0 || !e.live || n.hp <= 0 || t === "troop" && !e.soldiers) return;
			let a = s.main === t, o = n.x, c = clamp(n.d, 3.1, 27), l = og[t], h = r >= 3, f = this.core(e) * (4 + 3.2 * r) * s.strength[t] * (a ? 1 : .55), u = (a ? 1 : 1.78) * (1.2 - .069 * r);
			switch (this.signatureAt[t] = e.t + u * {
				gun: 1.06,
				troop: 2.09,
				mech: 1.34,
				pet: 1.55,
				side: 1.45,
				support: 2.54,
				life: 2
			}[t], this.weight = a ? h ? 2 : 1 : 0, t) {
				case "gun":
					this.line("ray", e.x, 2.52, o, Math.min(e.engagement, c + 4), .48 + .082 * r, f * .63, e.gun.tint);
					h && this.line("ray", e.x, 2.4, o, c, .44, f * .24, 16773074, .095);
					break;
				case "troop":
					this.wing(o, c, f * (.28 + .008 * e.soldiers), l);
					h && this.line("rush", -o, 3.1, o, c + 3, .82, f * .4, 16766816, .24);
					break;
				case "mech":
					this.line("rush", e.x, 3, o, c + 3, 1.06, f, l);
					this.zone("quake", o, c + 2, 2 + .41 * r, f, l, .16);
					h && this.zone("quake", o * .6, c + 6, 3.5, f * .78, colorWarm, .3);
					break;
				case "pet": {
					let d = e.target(o < 0 ? 4 : -4, 4) ?? n, m = e.petPosition();
					this.line("rush", m.x, m.d, o, c, 1.4, f * 1.34, l);
					this.line("rush", o, c, d.x, d.d + 1, 1.8, f * 1.46, l, .16);
					h && this.zone("flame", d.x, d.d, 3.2, f * .5, colorLight, .28, .64, 2);
					break;
				}
				case "side":
					for (let d of sidesLR6) this.line("bolt", d * 5.26, 3.4, -d * 3.2, c + 2, 1.03, f * .74, l);
					this.zone("moon", o, c, h ? 4.1 : 2.81, f, l, .19, .63, 2);
					h && this.line("sweep", -5.32, c, 5.32, c, 1.45, f, l, .36);
					break;
				case "support":
					this.line("sweep", o < 0 ? 6 : -6, c, 0, c, 3.37, f * 3.3, l, .26);
					this.zone("fall", o, c, 4.79, f * 4.66, 16761438, .5);
					h && this.zone("storm", -o, c + 3, 4.34, f * 2.12, l, .71, .68, 2);
					break;
				case "life": {
					let d = e.hp >= e.maxHP * .65, m = f * (2.37 + Math.min(2.4, e.maxHP / (240 + e.round * 32))) + e.maxHP * .36;
					this.zone("quake", o, c, d ? 5.3 : 3.93, m, l, .05, .62, 2);
					h && this.zone("vortex", e.x, 6.5, 4.61, m * .44, l, .26, .74, 2);
					d || e.heal(Math.min(28, Math.ceil(e.maxHP * .018)));
					break;
				}
			}
			a && !e.warning && e.fx("pulse", o, c, 1, r, l, t);
			this.weight = 0;
		}
		punch(e) {
			return (.77 + (e.power - 1) * .24) * (1 + e.rounds * .093) * (1 + (e.round - 1) * .2);
		}
		aimed(e, t = false) {
			if (t) {
				let n = e.enemies.find((r) => r.kind === "node" && r.hp > 0);
				if (n) return n;
				if (e.boss) return e.boss;
				let s = e.enemies.find((r) => r.elite && r.hp > 0 && r.d < 24);
				if (s) return s;
			}
			return e.target(e.x, 12);
		}
		detonate(e, t) {
			let n = t.kind === "frost" || t.kind === "wall" || t.kind === "vortex", s = (r) => {
				r.hp <= 0 || r.kind === "block" || r.d < 0 || !eM(t, r) || (n && (r.cold = maxFn3(r.cold, 1.26)), t.kind === "flame" && (r.burn = maxFn3(r.burn, 1.47)), t.kind === "storm" && (r.cold = maxFn3(r.cold, .31)), e.hit(r, t.damage, false), e.stats.fieldHits++);
			};
			for (let r of e.enemies) s(r);
			e.boss && s(e.boss);
		}
		tick(e) {
			if (e.t >= this.checkAt && (this.checkAt = e.t + .053, this.check(e)), !this.fields.length) return;
			let t = 0;
			for (let n = 0; n < this.fields.length && e.live; n++) {
				let s = this.fields[n];
				s.t += simStep;
				s.t >= s.next && s.next < s.duration - 1e-4 && (s.next += s.duration / s.hits, this.detonate(e, s));
				s.t < s.duration && (this.fields[t++] = s);
			}
			this.fields.length = t;
		}
		check(e) {
			let t = e.t;
			if (hu(e.steer.v) > 14 && (this.dashing = true), this.dashing && hu(e.steer.v) < 2.1 && (this.dashing = false, t >= this.dashReady)) {
				e.skill("brake") && this.zone("frost", e.x, 5, 3.55, this.punch(e) * 15 * e.skill("brake"), colorCool);
				e.skill("ram") && this.line("rush", e.x, 2, e.x, 18, 1.42, this.punch(e) * 19 * e.skill("ram"), colorDark);
				let s = e.skill("skate");
				if (s) {
					for (let r = 0; r < s; r++) this.wing(e.x, 9 + r * 4, this.core(e) * 17, colorCool, "ray", r * .14);
					s > 1 && this.zone("frost", e.x, 9, 3.4, this.core(e) * 13, colorCool);
					s === 3 && this.line("ray", e.x, 2, e.x, 26, 1.36, this.core(e) * 32, colorMid, .2);
				}
				this.dashReady = t + 1.05;
			}
			if (this.timers.escort <= t && e.hazards.length && (e.intercept(e.skill("escort")), this.timers.escort = t + 5), t < this.lock || e.bossGuard > .01) return;
			let n = this.aimed(e, true);
			if (!(!n || n.d > 29)) {
				if (e.t >= this.signatureAt.life && e.mastery.signature("life") && this.special(e, "life", n), this.pendingCore) {
					this.pendingCore = false;
					let s = talentByKey["relic" + e.route.invader + "_" + buildSlots.indexOf(e.focus)];
					this.salvo(e, s, n);
					this.lock = t + .22;
					return;
				}
				if (e.round > 10 && t >= this.nextCrown) {
					this.crown(e, n);
					this.nextCrown = t + (e.round > 50 && !this.partner ? 3.35 : e.round > 15 ? 4.8 : 6.2);
					this.lock = t + .23;
					return;
				}
				if (this.timedGifts(e, n), this.arsenal.length && t >= this.nextArt) {
					this.salvo(e, this.arsenal[this.artIndex++ % this.arsenal.length], n);
					this.nextArt = t + maxFn3(1.32, 4.4 / Math.sqrt(this.arsenal.length));
					this.lock = t + .18;
					return;
				}
				if (e.boss && e.skill("anchor") && !this.grounded && (this.grounded = true, this.zone("quake", n.x, n.d, 5.6, this.punch(e) * 72 * e.skill("anchor"), colorWarm)), this.active.length && t >= this.nextCombo) {
					let s = this.rotation++, r = !!this.partner && (e.mastery.link ? s % 4 !== 3 : s % 2 === 0), a = r ? this.partner : this.active[(this.partner ? s >> 1 : s) % this.active.length];
					(a.a !== "troop" && a.b !== "troop" || e.soldiers) && this.fuse(e, a, n);
					r && e.round > 50 && this.crown(e, n, true);
					this.nextCombo = t + (e.mastery.link ? 3.86 - 1.31 * e.mastery.pair : maxFn3(3.88, 4.98 - .21 * this.active.length));
					this.lock = t + .32;
					return;
				}
				for (let s of this.evolved) if (this.timers[s] <= t) {
					if (s === "troop" && !e.soldiers) continue;
					this.evolve(e, s, n);
					let r = e.round <= 3 ? 1 : e.mastery.main === s ? .72 : e.mastery.sub === s ? .86 : e.round < 9 ? 1 : 1.85;
					this.timers[s] = t + (e.levels[s] >= 8 ? 2.86 : e.levels[s] >= 5 ? 3.26 : 3.88) * r;
					this.lock = t + .23;
					return;
				}
				for (let [s, r] of this.periodic) if (s !== "escort" && this.timers[s] <= t) {
					if (s === "wedge" && !e.soldiers) continue;
					this.proc(e, s, n);
					this.timers[s] = t + r;
					this.lock = t + .13;
					return;
				}
			}
		}
		proc(e, t, n) {
			let s = n.x, r = n.d, a = this.punch(e) * e.skill(t) * 12;
			switch (t) {
				case "wedge":
					this.wing(s, r, a, colorMid);
					break;
				case "watch":
					this.zone("frost", s, r, 3.5, a, colorCool);
					break;
				case "magnet":
					this.zone("vortex", s, r, 3.33, a * .62, colorDark, 0, 1.4, 4);
					break;
				case "hound":
					this.line("rush", e.x, 2.88, s, r, 1.11, a * 1.66, colorMid);
					break;
				case "pounce":
					this.wing(s, r, a * 1.45, colorMid);
					break;
				case "converge":
					this.wing(s, r, a, colorCool, "ray");
					break;
				case "mine":
					this.zone("flame", s, r, 2.68, a * .52, colorLight, 0, 1.2, 4);
					break;
				case "arcdisc":
					for (let o of sidesLR6) this.zone("vortex", s + 1.55 * o, r, 2.48, a * .46, colorCool, 0, .89, 3);
					break;
				case "strafe":
					this.line("sweep", -6.1, r, 6.1, r, 1.6, a * 1.48, colorMid);
					break;
				case "thunder":
					this.zone("storm", s, r, 3.92, a * .58, colorDark, 0, 1.12, 4);
					break;
			}
		}
		volley(e, t) {
			let n = e.volley, s = this.punch(e), r = t?.x ?? e.x, a = t?.d ?? 14;
			t && n % 5 === 0 && this.special(e, "gun", t);
			t && n % 3 === 0 && e.soldiers && this.special(e, "troop", t);
			let o = talentTier(e, "gun");
			if (t && o >= 1 && n % (o >= 4 ? 5 : o >= 2 ? 7 : 9) === 0) {
				let f = e.gun.tint, u = s * (5 + o * 2.45), d = Math.min(e.engagement, a + 5);
				switch (e.load.gun) {
					case "rail":
					case "glacier":
						this.line(e.load.gun === "rail" ? "ray" : "wall", e.x, 2.7, r, d, 1.01, u, f);
						o >= 4 && this.zone("frost", r, a, 2.37, u * .57, f, .17);
						break;
					case "scatter":
					case "gatling":
						this.fork(e.x, a, o >= 4 ? 5 : 3, u * .41, f);
						break;
					case "arc":
					case "prism":
						for (let m of sidesLR6) this.line(e.load.gun === "arc" ? "bolt" : "ray", e.x + m, 2.75, r - m * 1.6, d, .69, u * .77, f);
						o >= 4 && this.line("sweep", r - 3.6, a, r + 3.6, a, .85, u * .58, f, .15);
						break;
					case "nova":
					case "seeker":
						this.zone(e.load.gun === "nova" ? "flame" : "vortex", r, a, 2.3 + o * .26, u * .57, f, .06, .69, 2);
						break;
					default: this.line("ray", e.x, 3, r, d, .79, u, f);
				}
				o >= 5 && this.zone("fall", r, a, 2.2, u * .66, f, .24);
			}
			let c = e.skill("trident"), l = e.skill("polarity"), h = e.skill("echoRanks");
			if (c && n % (5 - c) === 0) {
				let f = this.core(e) * 9.5;
				this.weight = 1;
				c === 2 ? (this.wing(r, a, f, colorMid, "ray"), this.line("ray", e.x, 2, r, a + 3, .76, f, colorWarm)) : this.fork(e.x, a, c === 3 ? 5 : 2, f, colorWarm);
				this.weight = 0;
			}
			if (l && n % (6 - l) === 0 && ((l >= 2 || n % 10 === 0) && this.zone("frost", r, a, 2.9, this.core(e) * 9.6, colorCool), (l >= 2 || n % 10 !== 0) && this.zone("flame", r, a, 2.9, this.core(e) * 7, colorLight, .1, .6, 3), l === 3 && this.zone("fall", r, a, 3.8, this.core(e) * 19, colorWarm, .22)), h && e.soldiers && n % (7 - h) === 0) {
				for (let f = 0; f < h * 2; f++) {
					let u = 10 * (f + .5) / (h * 2) - 5;
					this.line("rush", u, 2.93, u, 24, .88, this.core(e) * 16, colorCool, .047 * f);
				}
				h >= 2 && this.zone("frost", r, a, 3.81, this.core(e) * 10, colorMid);
			}
			if (e.skill("stream") && n % 5 === 0 && this.line("ray", e.x, 2.6, r, a + 2, .61, e.maxHP * .21 * e.skill("stream"), 4718537), e.skill("pin") && n % 4 === 0 && this.line("ray", e.x, 2.36, r, a + 4, .43, s * 12 * e.skill("pin"), colorWarm), e.skill("scatterfire") && n % 6 === 0 && this.fork(e.x, a, 5, s * 5 * e.skill("scatterfire"), colorWarm), e.skill("crossfire") && n % 7 === 0 && this.wing(r, a, s * 10 * e.skill("crossfire"), colorDark, "ray"), e.skill("ember") && n % 5 === 0 && this.zone("flame", r, a, 2.26, s * 3 * e.skill("ember"), colorLight, 0, .84, 3), e.skill("flank") && n % 8 === 0 && this.wing(r, a, s * 13 * e.skill("flank"), colorMid), e.skill("snare") && t && n % 9 === 0 && e.chain(t, s * 15 * e.skill("snare"), 3), e.skill("volley") && e.soldiers && n % 6 === 0) for (let f of [
				-1,
				0,
				1
			]) this.line("ray", f * 3.44, 2.6, f * 3.44, 23, .87, s * 13 * e.skill("volley"), colorMid);
		}
		onGate(e, t) {
			if (e.skill("renew") && e.passed % 2 === 0 && e.heal(6 * e.skill("renew")), t && (e.skill("rest") && e.heal(4 * e.skill("rest")), e.skill("cadet") && e.recruit(3 * e.skill("cadet")), e.skill("relay") && e.charge(15 * e.skill("relay")), e.skill("forge") && e.perfect % 3 === 0 && e.addArmor(e.skill("forge")), e.skill("mirror"))) for (let n of sidesLR6) this.line("ray", n * 3, 2.6, n * 3, 26, 1.13, this.punch(e) * 26 * e.skill("mirror"), colorCool);
			e.skill("battery") && e.charge(e.soldiers * .81 * e.skill("battery"));
			e.skill("whistle") && (e.petTime = 0, this.line("bolt", -6, 9, 6, 9, 2.93, this.punch(e) * 28 * e.skill("whistle"), colorMid));
		}
		onRank(e) {
			let t = e.skill("standard");
			if (t && (e.addArmor(1), this.zone("quake", e.x, 7, 3.66 + t, this.core(e) * 24, colorCool), t >= 2 && e.heal(10), t === 3)) {
				e.overdrive = maxFn3(e.overdrive, 2);
				for (let n of [
					-4,
					0,
					4
				]) this.line("rush", n, 3, n, 25, 1.2, this.core(e) * 23, colorCool);
			}
			e.skill("march") && this.line("sweep", -6.4, 8, 6.4, 8, 2.47, this.punch(e) * 33 * e.skill("march"), colorWarm);
		}
		onHit(e, t, n) {
			let s = e.skill("mirrorplate"), r = e.skill("ironblood");
			if (t && s) {
				e.intercept();
				for (let a = 0; a < s; a++) this.line("sweep", -6, 6 + 4 * a, 6, 6 + 4 * a, 2.33, this.core(e) * 22, colorCool, a * .14);
				s >= 2 && e.heal(8);
				s === 3 && e.shieldsSpent % 2 === 0 && e.addArmor(1);
			}
			if (!t && r) {
				for (let a = 0; a < r; a++) this.wing(e.x, 8 + a * 4, (this.core(e) * 18 + e.maxHP * .38) * (r >= 2 ? 2 - e.hp / e.maxHP : 1), colorLight, "bolt", .12 * a);
				if (r === 3) if (e.rules === 790) e.intercept(1 / 0, (a) => a.d >= 10);
				else for (let a = e.hazards.length - 1; a >= 0; a--) e.hazards[a].d < 10 && e.hazards.splice(a, 1);
			}
			e.skill("response") && e.charge(e.skill("response") * 24);
			t && e.skill("riposte") && this.fork(e.x, 14, 5, this.punch(e) * 27 * e.skill("riposte"), colorDark);
			n && !this.reserve && e.skill("laststand") && (this.reserve = true, e.recruit(e.skill("laststand") * 4));
		}
		kill(e, t, n) {
			e.round > 10 && e.kills % 24 === 0 && e.focus === "life" && e.heal(Math.ceil(e.maxHP * .014));
			e.hiddenGear & 4 && e.kills % 50 === 0 && this.zone("fall", t, n, 3.44, this.punch(e) * 47, colorLight, .08);
			e.skill("tempo") && e.kills % 20 === 0 && (e.overdrive = maxFn3(e.overdrive, 1.25 + .25 * e.skill("tempo")));
			e.skill("feast") && e.kills % 80 === 0 && e.heal(8 * e.skill("feast"));
			e.skill("sap") && e.kills % 30 === 0 && e.heal(4 * e.skill("sap"));
			e.skill("flare") && e.kills % 35 === 0 && this.zone("fall", t, n, 3.73, this.punch(e) * 40 * e.skill("flare"), colorWarm, .085);
		}
		smash(e, t, n, s) {
			Math.abs(e.x - this.lastImpact) > 1.18 && (this.special(e, "mech", t), this.lastImpact = e.x);
			let r = talentTier(e, "mech");
			if (r >= 2 && e.stats.mech % 2 === 0) {
				let o = e.stats.mech % 4 ? 1 : -1;
				this.line("rush", e.x + o * 1.23, 2.52, t.x, t.d + 1.2, .86, s * .37, sectorPalette[r]);
				r >= 3 && this.zone("quake", t.x, t.d + 2.8, 3.18, s * .42, sectorPalette[r], .18);
				r >= 4 && this.line("rush", e.x - o * 1.23, 2.52, t.x, t.d + 2, .99, s * .36, sectorPalette[r], .09);
				r >= 5 && this.zone("vortex", t.x, t.d, 3.52, s * .27, sectorPalette[r], .23, .78, 2);
			}
			let a = e.skill("piston");
			if (a) {
				let o = s * .68 + this.core(e) * 23;
				if (this.line("rush", e.x - .94, 2, t.x, t.d + 2, 1.4, o, colorDark), a >= 2 && this.line("rush", e.x + .94, 2, t.x, t.d + 4, 1.5, o, colorWarm, .1), a === 3) for (let c = 0; c < 3; c++) this.zone("quake", t.x, t.d + c * 1.6, 2.76, o * .49, colorWarm, .22 + .12 * c);
			}
			if (e.skill("impact") && e.hit(t, s * .79 * e.skill("impact"), false), e.skill("cryo") && this.zone("frost", t.x, t.d, n, s * .3 * e.skill("cryo"), colorCool), e.skill("seismic") && e.stats.mech % 3 === 0) for (let o = 0; o < 3; o++) this.zone("quake", t.x, maxFn3(3, t.d + (o - 1) * 3), 2.32, s * .62 * e.skill("seismic"), colorDark, o * .08);
		}
		pet(e, t) {
			this.petShots++;
			this.special(e, "pet", t);
			let n = talentTier(e, "pet");
			if (n && this.petShots % (n >= 4 ? 4 : 6) === 0) {
				let a = e.petPosition(), o = t.x, c = t.d, l = this.punch(e) * (6 + n * 2.7), h = sectorPalette[n];
				switch (e.load.pet) {
					case "wolf":
						this.line("rush", a.x, a.d, o, c + 2, .97, l, h);
						break;
					case "dragon":
						this.zone("flame", o, c, 2.67, l * .48, colorLight, 0, .78, 2);
						break;
					case "warden":
						this.line("wall", o - 3, c, o + 3, c, 1.21, l, colorCool);
						break;
					case "titan":
						this.zone("quake", o, c + 2, 3.22, l, colorDark, .13);
						break;
					case "chopper":
						this.line("sweep", -5.56, c, 5.56, c, .93, l, colorMid);
						break;
					case "wisp":
						this.line("bolt", a.x, a.d, o, c + 2, .81, l, colorCool);
						break;
				}
				n >= 2 && this.line("bolt", a.x, a.d, o, c, .67, l * .58, h, .08);
				n >= 3 && this.wing(o, c, l * .42, h, e.load.pet === "wolf" ? "rush" : "ray", .18);
				n >= 5 && this.zone("storm", o, c, 3.6, l * .35, h, .33, .62, 3);
			}
			let s = e.skill("hatch");
			if (s && this.petShots % (7 - s) === 0 && (this.fork(e.x, t.d, 3, this.core(e) * 16, colorLight), s >= 2 && this.wing(t.x, t.d, this.core(e) * 23, colorLight, "bolt"), s === 3)) for (let a of [
				-3.5,
				0,
				3.5
			]) this.zone("flame", t.x + a, t.d, 2.4, this.core(e) * 8, colorLight, .2, .88, 3);
			let r = this.punch(e);
			e.skill("brood") && this.petShots % 5 === 0 && this.fork(t.x, t.d, 3, r * 14 * e.skill("brood"), colorLight);
			e.skill("tundra") && this.petShots % 4 === 0 && this.zone("frost", t.x, t.d, 3, r * 8 * e.skill("tundra"), colorCool, 0, .79, 2);
		}
		side(e, t) {
			t && this.special(e, "side", t);
			let n = e.stats.side, s = t?.x ?? e.x, r = t?.d ?? 12, a = this.punch(e), o = talentTier(e, "side");
			if (o && t && n % (o >= 4 ? 5 : 7) === 0) {
				let h = a * (4 + o * 2);
				for (let f of sidesLR6) this.line("ray", e.x + f * 1.9, 2.7, s - f * 1.64, r + 2, .64, h * .56, sectorPalette[o]);
				o >= 3 && this.zone("moon", s, r, 2.3, h * .32, sectorPalette[o], .1, .72, 3);
				o >= 5 && this.line("sweep", -5, r, 5, r, 1.1, h * .7, sectorPalette[o], .38);
			}
			let c = e.skill("eclipse"), l = e.skill("auger");
			if (t && c && n % (6 - c) === 0) {
				for (let h = 0; h < c; h++) this.zone("moon", s + (h - (c - 1) / 2) * 3, r, 2.49, this.core(e) * 8, colorWarm, h * .066, .57, 3);
				c === 3 && this.line("sweep", -6, r, 6, r, 1.2, this.core(e) * 14, colorWarm, .34);
			}
			if (t && l && n % (7 - l) === 0) {
				for (let h of sidesLR6) this.line("ray", e.x + h * 1.8, 2, s - h * 2, 26, .97, this.core(e) * 21, colorDark);
				l >= 2 && this.line("ray", e.x, 2, s, 26, .9, this.core(e) * 19, colorCool, .08);
				l === 3 && this.zone("quake", s, r, 3.4, this.core(e) * 22, colorDark, .21);
			}
			e.skill("salvage") && e.charge(.72 * e.skill("salvage"));
			e.skill("moon") && n % 4 === 0 && this.zone("moon", s, r, 2.82, a * 5 * e.skill("moon"), colorCool, 0, .83, 3);
			e.skill("prongs") && n % 5 === 0 && this.wing(s, r, a * 13 * e.skill("prongs"), colorDark, "bolt");
			e.skill("sunder") && n % 6 === 0 && this.line("ray", s, 3, s, 25, 1.03, a * 24 * e.skill("sunder"), colorWarm);
		}
		support(e) {
			let t = e.skill("reserves");
			t && (e.heal(t === 3 ? 24 : 12), t > 1 && (e.addArmor(t - 1), e.charge(20 * (t - 1))), t === 3 && e.airdrop());
			let n = this.punch(e);
			if (e.skill("salvo")) for (let s = -1; s <= 1; s++) this.zone("fall", s * 4, 14, 3.4, n * 29 * e.skill("salvo"), colorWarm, (s + 1) * .18);
			if (e.skill("phoenix")) for (let s of sidesLR6) this.zone("flame", 3 * s, 11, 4.22, n * 14 * e.skill("phoenix"), colorLight, .24, .94, 3);
			!this.medical && e.skill("medevac") && (this.medical = true, e.heal(14 * e.skill("medevac")));
		}
		evolve(e, t, n) {
			let s = e.levels[t], r = e.forms[t] || 1, a = s >= 8;
			this.weight = a ? 2 : 1;
			let o = t === "life" ? Math.sqrt(e.maxHP / 150) : 1, c = n.x, l = n.d, h = e.mastery.strength[t] * ((21 + s * 6) * this.punch(e) + (t === "life" ? o * 25 + s * 8 : t === "gun" || t === "troop" ? 0 : s * 1.22) * this.core(e)), f = Ip(e.forms, t)?.color, u = f ? parseInt(f.slice(1), 16) : [
				colorWarm,
				colorMid,
				colorDark,
				11730792,
				colorCool,
				8892415,
				5635993
			][buildSlots.indexOf(t)];
			if (e.stats.evolutions++, t === "life" && (n.kind === "boss" || n.kind === "node")) {
				let d = Math.min(1, e.maxHP / (160 + e.round * 54)) * Math.min(1, (s - 2) * .32);
				e.hit(n, n.max * (n.kind === "node" ? .15 : .058) * d, false);
			}
			if (s < 5 || !e.forms[t]) switch (t) {
				case "life":
					this.zone("quake", c, l, 3.4, e.maxHP * .33 + h * .57, u);
					e.heal(2);
					break;
				case "gun":
					this.line("ray", e.x, 2.66, c, l + 4, .7, h, u);
					break;
				case "troop":
					this.wing(c, l, h * .83, u);
					break;
				case "mech":
					this.zone("quake", c, l, 3.77, h, u);
					break;
				case "pet":
					this.line("bolt", c - 3, l - 2, c + 3, l + 2, 1, h, u);
					break;
				case "side":
					for (let d of sidesLR6) this.zone("moon", c + d * 1.4, l, 2.2, h * .36, u, 0, .76, 3);
					break;
				case "support":
					this.zone("storm", c, l, 3.1, h * .51, u, 0, 1.03, 3);
					break;
			}
			else switch (t) {
				case "life":
					if (r === 1) this.zone("quake", c, l, 4.42, e.maxHP * .45 + h * .77, u), e.heal(4), a && (this.zone("quake", c, l + 2, 4.5, e.maxHP * .38 + h, u, .21), e.addArmor(1));
					else for (let d = 0; d < (a ? 3 : 1); d++) this.zone("quake", c, l, 3.61, (e.maxHP * .36 + h * .75) * (2 - e.hp / e.maxHP), u, d * .14);
					break;
				case "gun":
					if (r === 1) {
						for (let d = a ? -3 : -1; d <= (a ? 3 : 1); d++) this.line("ray", e.x + d * .22, 2.75, clamp(c + d * 1.94, -6.25, 6.25), l + 3, .61, h * .96, u, .03 * hu(d));
						a && this.line("sweep", -6, l, 6, l, 1.53, h, u, .17);
					} else for (let d = 0; d < (a ? 5 : 2); d++) {
						let m = clamp(c + Math.sin(d * 2.6) * 3.4, -5.5, 5.5), g = maxFn3(4, l - d * 1.58);
						this.zone("fall", m, g, 2.7, h, u, .096 * d);
						a && this.zone("flame", m, g, 2.7, h * .22, colorLight, .1 + d * .096, .94, 3);
					}
					break;
				case "troop":
					if (r === 1) this.wing(c, l, h, u), a && (this.wing(c, l + 5, h, u, "rush", .13), this.line("rush", e.x, 3, c, 24, 1.69, h * 1.21, colorWarm, .23));
					else for (let d = 0; d < (a ? 3 : 1); d++) this.line("wall", -6.2, l + 3 * d, 6.2, l + 3 * d, 1.95, h, u, d * .16);
					break;
				case "mech":
					if (r === 1) for (let d = 0; d < (a ? 3 : 1); d++) {
						let m = clamp(c + (d === 1 ? 3.4 : d === 2 ? -3.4 : 0), -5.8, 5.8);
						this.zone("storm", m, l, 2.4, h * .7, u, .14 * d, .53, 3);
						this.line("bolt", m - 3.5, l, m + 3.5, l, 1.23, h * .69, u, .14 * d);
					}
					else if (a) {
						this.line("ray", -3.2, l, 3.2, l, 1.4, h, colorCool);
						for (let d of sidesLR6) this.zone("vortex", 3 * d, l, 3.73, h * .6, u, 0, 1.47, 5);
					} else this.zone("vortex", c, l, 4.15, h * .5, u, 0, 1.28, 4);
					break;
				case "pet":
					if (r === 1) this.fork(clamp(e.x - 2, -5, 5), l, 3, h, colorLight), a && (this.fork(clamp(e.x + 2, -5, 5), l, 3, h, colorWarm, .15), this.zone("flame", c, l, 3.26, h * .54, u, .14, 1, 4));
					else if (this.wing(c, l, h, u), a) {
						for (let d of sidesLR6) this.line("rush", c, l, 4.8 * d, l + 6, 1.26, h, u, .19);
						this.zone("quake", c, l + 3, 3.66, h, u, .26);
					}
					break;
				case "side":
					if (r === 1) {
						if (this.zone("moon", c, l, 3.46, h * .55, u, 0, 1.14, 4), a) for (let d of sidesLR6) this.zone("vortex", clamp(c + 3.28 * d, -5.5, 5.5), l, 2.93, h * .53, u, .14, .95, 3);
					} else this.wing(c, l, h, u, "ray"), a && (this.wing(c, l + 3, h, u, "ray", .18), this.line("ray", c, 3, c, 28, .94, h, 16767045, .26));
					break;
				case "support":
					if (r === 1) for (let d = 0; d < (a ? 7 : 3); d++) {
						let m = d ? 4.52 * Math.sin(d * 1.98) : 0;
						this.zone("fall", clamp(c + m, -5.6, 5.6), maxFn3(4, l + Math.sin(d * 2.51) * 3.5), 2.55, h, u, d * .084);
					}
					else for (let d = 0; d < (a ? 3 : 1); d++) {
						let m = l + d * 2.8;
						this.line("sweep", -6.23, m, 6.23, m, 1.82, h, u, d * .17);
						a && this.zone("storm", c, m, 3.37, h * .34, colorDark, d * .17, .71, 3);
					}
					break;
			}
			this.weight = 0;
			e.t >= this.noticeUntil && t === e.focus && this.say(e, Xf(e.levels, e.forms, t), f || "#ffe494", 1.03);
		}
		fuse(e, t, n) {
			let s = n.x, r = n.d, a = parseInt(t.color.slice(1), 16), o = (20 + 5 * (e.levels[t.a] + e.levels[t.b])) * this.punch(e) * (e.mastery.link === t ? 1 + e.mastery.pair * (e.mastery.strength[t.a] + e.mastery.strength[t.b]) : 1);
			switch (this.weight = 3, e.stats.fusions++, t.id) {
				case "vein":
					this.fork(e.x, r, 3, o + e.maxHP * .13, a);
					break;
				case "marching":
					this.zone("quake", s, r, 3.2, o, a);
					e.heal(3);
					e.recruit(2);
					break;
				case "briar":
					this.zone("quake", s, r, 4.7, o, a);
					this.line("bolt", s - 3, r, s + 3, r, .85, o, a);
					e.addArmor(1);
					break;
				case "leech":
					this.wing(s, r, o, a);
					e.heal(5);
					break;
				case "petal":
					this.zone("moon", s, r, 3.7, o * .51, a, 0, .92, 4);
					e.heal(3);
					break;
				case "rain":
					this.zone("fall", s, r, 4, o, a);
					e.charge(22);
					break;
				case "salute":
					this.fork(e.x, r, 5, o * .66, a);
					this.wing(s, r, o, colorMid, "rush", .12);
					break;
				case "railcut":
					this.line("ray", s, 3, s, 25, .84, o, a);
					for (let c = 0; c < 3; c++) this.zone("quake", s, maxFn3(4, r + (c - 1) * 3.2), 2.62, o, colorDark, .08 * c);
					break;
				case "comet":
					this.line("rush", e.x, 3, s, r, 1.15, o, a);
					this.fork(s, r + 6, 5, o * .52, colorWarm, .16);
					break;
				case "iris":
					for (let c of [
						-5.6,
						-2.8,
						2.8,
						5.6
					]) this.line("ray", c, 3, s, r, .7, o * .6, a);
					this.line("ray", s, 3, s, 24, .85, o, colorDark, .21);
					this.line("ray", -6, r, 6, r, .86, o, colorDark, .21);
					break;
				case "beacon":
					this.line("ray", e.x, 3, s, r, 1, o * .57, a);
					this.zone("fall", s, r, 3.43, o * 1.5, colorWarm, .12);
					this.zone("fall", s, maxFn3(4, r - 2), 3.1, o * 1.34, colorLight, .28);
					break;
				case "fort":
					this.line("wall", -6, r, 6, r, 2, o, a);
					this.zone("quake", s, r, 4.14, 1.6 * o, colorWarm, .22);
					break;
				case "hunt":
					this.wing(s, r, o, a);
					this.line("rush", 0, 3, s, r + 6, 1.46, o, colorMid, .17);
					break;
				case "cross":
					this.wing(s, r, o, a, "ray");
					this.wing(s, r + 4, o * .85, colorWarm, "ray", .17);
					e.intercept(1);
					break;
				case "drop":
					for (let c of sidesLR6) this.zone("fall", s + c * 2, r, 3.18, 1.22 * o, a, c > 0 ? .21 : 0);
					e.recruit(2);
					break;
				case "frost":
					this.line("rush", e.x, 3, s, r, 1.22, o, colorMid);
					this.zone("frost", s, r, 4, o * .65, a, .118, .91, 4);
					break;
				case "forgebeam":
					this.zone("flame", s, r, 2.96, o * .52, colorLight, 0, 1.17, 4);
					for (let c of sidesLR6) this.line("ray", s + c * .84, 3, s + c * .84, 25, .95, o, a, .13);
					break;
				case "dome":
					this.zone("storm", s, r, 4.6, o * .68, a, 0, .99, 4);
					e.intercept();
					e.addArmor(1);
					break;
				case "pack":
					this.zone("moon", s, r, 3.32, o * .47, a, 0, .79, 4);
					this.wing(s, r, o, colorCool, "rush", .2);
					break;
				case "sunbird":
					this.zone("fall", s, r, 3.82, o, a);
					this.fork(s, r + 2, 5, o, colorLight, .15);
					break;
				case "orbitfall":
					this.line("sweep", -6, r, 6, r, 1.83, o, a);
					for (let c of sidesLR6) this.zone("vortex", 4 * c, r, 3.24, o * .64, colorDark, .12, .87, 3);
					break;
			}
			this.weight = 0;
			this.say(e, "连携 · " + t.name, t.color, 1.59);
			e.fx("fusion", e.x, 2, 1, 1, a, t.name);
		}
	};
	var uvRect = new Ft(0, 0, 1, 1), mc = new ot(-1e3, 0), l0 = [
		new Ft(),
		new Ft(),
		new Ft()
	], xc = Array.from({ length: 5 }, () => new Ft(-1, -1, 0, 0)), Dr = new z(), Lr = { value: 0 }, ug = `
 uniform vec4 pilotArea;
 uniform vec4 threatArea[5];
 uniform float unclippedAbove;
 uniform vec2 safeLine;
 uniform vec4 warningArea[3];
 float readability(bool shot){
  vec2 p=gl_FragCoord.xy;
  if(p.y>unclippedAbove)return 1.;
  float value=smoothstep(.78,1.18,length((p-pilotArea.xy)/pilotArea.zw));
  if(safeLine.y>0.){
   if(!shot)value*=mix(.08,1.,smoothstep(safeLine.y,safeLine.y*1.6,abs(p.y-safeLine.x)));
   for(int j=0;j<5;j++){
    vec4 a=threatArea[j];
    if(a.z<=0.)break;
    vec2 d=p-a.xy;
    value*=shot?mix(.23,1.,smoothstep(a.z*.58,a.w*.48,dot(d,d))):smoothstep(a.z,a.w,dot(d,d));
   }
   if(!shot)for(int i=0;i<3;i++){
    vec4 a=warningArea[i];
    vec2 d=abs(p-a.xy)-a.zw;
    value*=.08+.92*smoothstep(0.,11.,max(d.x,d.y));
   }
  }
  return value;
 }`;
	function du(i, e = false) {
		if (i instanceof wt) {
			Object.assign(i.uniforms, {
				pilotArea: { value: uvRect },
				unclippedAbove: Lr,
				safeLine: { value: mc },
				warningArea: { value: l0 },
				threatArea: { value: xc }
			});
			let t = i.fragmentShader.lastIndexOf("}");
			i.fragmentShader = ug + i.fragmentShader.slice(0, t) + `
 gl_FragColor.a*=readability(` + (e ? "current.x>=6." : "false") + `);
}`;
		} else i.onBeforeCompile = (t) => {
			Object.assign(t.uniforms, {
				pilotArea: { value: uvRect },
				unclippedAbove: Lr,
				safeLine: { value: mc },
				warningArea: { value: l0 },
				threatArea: { value: xc }
			});
			t.fragmentShader = ug + t.fragmentShader.replace("#include <opaque_fragment>", `
       float visibleFx=readability(false);
       if(visibleFx<.15) discard;
       #include <opaque_fragment>
       gl_FragColor.a*=visibleFx;
     `);
		};
		return i;
	}
	function dg() {
		let i = Nn();
		return i.uniforms = {
			...i.uniforms,
			threatArea: { value: xc },
			safeLine: { value: mc },
			unclippedAbove: Lr
		}, i.fragmentShader = `uniform vec4 threatArea[5]; uniform vec2 safeLine; uniform float unclippedAbove;
` + i.fragmentShader.replace("void main(){", `void main(){
   if(safeLine.y>0.&&gl_FragCoord.y<=unclippedAbove){
     for(int j=0;j<5;j++){
       vec4 a=threatArea[j];
    if(a.z<=0.)break;
       vec2 d=gl_FragCoord.xy-a.xy;
       if(dot(d,d)<a.z*.94)discard;
     }
   }
 `), i;
	}
	function pg() {
		let i = Nn();
		return i.uniforms = {
			...i.uniforms,
			pilotArea: { value: uvRect }
		}, i.fragmentShader = `uniform vec4 pilotArea;
` + i.fragmentShader.replace("void main(){", `void main(){
   vec2 xy=(gl_FragCoord.xy-pilotArea.xy)/pilotArea.zw;
   if(dot(xy,xy)<1.16)discard;
 `), i;
	}
	function mg(i) {
		i.onBeforeCompile = (e) => {
			e.uniforms.pilotArea = { value: uvRect };
			e.fragmentShader = `uniform vec4 pilotArea;
` + e.fragmentShader.replace("#include <opaque_fragment>", `
     float free=smoothstep(.79,1.18,length((gl_FragCoord.xy-pilotArea.xy)/pilotArea.zw));
     diffuseColor.a*=free;
     #include <opaque_fragment>
   `);
		};
	}
	function xg(i, e, t) {
		let n = t.width, s = t.height, r = (m, g, x) => (Dr.set(m, g, -x).project(e), Dr.x = (Dr.x + 1) * n * .5, Dr.y = (Dr.y + 1) * s * .5, Dr), a = r(i.x, .05, 0).x, o = Dr.y, c = r(i.x, i.mech ? 3.72 : 3.24, 0).y, l = Math.abs(r(i.x + 1, .06, 0).x - a);
		uvRect.set(a, (o + c) * .5, Math.max(1, l * (i.mech ? 1.85 : 1.39)), Math.max(1, (c - o) * .72));
		let h = !!i.warning || !!i.hazards.length || i.enemies.some((m) => m.kind === "block" && m.d < 11 && m.d > 0);
		mc.set(o, h ? Math.max(s * .032, 8) : 0);
		Lr.value = Math.max(uvRect.y + uvRect.w * 1.2, o + mc.y * 1.7);
		let f = 0, u = (m, g, x, p) => {
			let y = r(m, x, g), v = y.x, b = y.y, _ = Math.max(s * .014, Math.abs(r(m + p, x, g).x - v));
			xc[f++].set(v, b, _ * _ * .75, _ * _ * 3.78);
			Lr.value = maxFn5(Lr.value, b + _ * 2);
		}, d = i.warning?.weapon;
		if (d) for (let m of d.parts) {
			if (f >= 5) break;
			if (!m.gone && !m.decoy) {
				let g = To(d, m);
				u(g.x, Js(g.d, g.x, i.x, da(m)), g.y, m.r + .19);
			}
		}
		for (let m of i.hazards) {
			if (f >= 5) break;
			if (m.spd <= 0) continue;
			let g = So(m);
			u(g.x, Js(g.d, g.x, i.x, enemyOuterRadius(m)), g.y, m.rad + .09);
		}
		for (; f < 5;) xc[f++].set(-999, -999, 0, 1);
		for (let m = 0; m < 3; m++) {
			let g = l0[m], x = i.warning?.spots[m];
			if (x === undefined) {
				g.set(-999, -999, 1, 1);
				continue;
			}
			let p = r(x, 0, 0).x, y = r(x, 0, 9).x, v = Dr.y;
			g.set((p + y) * .5, (v + o) * .5, Math.abs(p - y) * .5 + l * (i.warning.radius + .1), Math.abs(v - o) * .5);
			Lr.value = maxFn5(Lr.value, g.y + g.w + 12);
		}
	}
	var { cos: cosFn6, sin: sinFn6, max: maxFn5, min: uu } = Math;
	function gg(i, e, t, n) {
		let s = i.powers.fields, r = n < .55 || !!i.warning || i.hazards.length > 1, a = i.warning ? 3 : i.hazards.length ? 5 : r ? 8 : 16, o = clamp(n, .18, 1) * (i.warning ? .24 : i.hazards.length ? .32 : r ? .58 : .85);
		for (let c = 3; c >= 0 && a > 0; c--) for (let l = s.length - 1; l >= 0 && a > 0; l--) {
			let h = s[l], f = h.t / h.duration;
			if (h.weight !== c || f < 0 || f >= 1) continue;
			a--;
			let u = h.weight >= 2 ? 12645631 : 6670847, d = o * (1 - f * f) * (h.weight >= 2 ? 1 : .7), m = h.x, g = maxFn5(3.4, h.d), x = -g, p = h.tx, y = -maxFn5(3.4, h.td), v = uu(.27, .094 + h.r * .052) * (h.weight && !r ? 1.44 : 1), b = h.r * (.74 + .26 * sinFn6(uu(1, f * 4) * 1.571));
			if (fg(h.kind)) {
				let w = uu(1, f * 3.8 + .23), A = h.kind === "rush" || h.kind === "sweep", T = A ? w : 1, M = A ? maxFn5(0, w - .62) : 0, k = m + (p - m) * M, I = x + (y - x) * M, B = h.kind === "bolt" ? 9 : 1;
				for (let D = 1; D <= B; D++) {
					let L = M + (T - M) * D / B, F = D === B ? 0 : sinFn6(765 * D + l * 7 + Math.floor(12 * f)) * .62, q = m + (p - m) * L + F, U = x + (y - x) * L + F * .6;
					t.push(q, 1.14, U, k, 1.03, I, v * (h.kind === "sweep" ? 2 : 1), u, d);
					k = q;
					I = U;
				}
				if (h.weight && !r && h.kind === "ray") {
					let D = uu(1, f * 2.2 + .11), L = m + (p - m) * D, F = x + (y - x) * D;
					t.push(L, 1.16, F, L + (m - p) * .3, 1.14, F + (x - y) * .3, .092, 16777215, d);
					e.at("spark", L, 1.2, F, .136, .196, .151, f * 9, .39, f * 12, u);
				}
				if (h.kind === "wall") {
					for (let D = 0; D < 8; D++) e.at("spark", m + (p - m) * D / 7, .66, x, .46, 1.69 * sinFn6(Math.PI * f), .51, 0, .12, -.23, u);
					t.push(p, .21, y, m, .21, x, .21, u, d);
				}
				if (h.kind === "rush" || h.kind === "sweep") for (let D of [-1, 1]) t.push(k, 1.23, I, k + D * .95, .42, I + .87, v, u, d);
				else if (h.kind === "ray" && !r) for (let D of [-1, 1]) t.push(p + D * .14, 1.01, y, m + D * .14, .99, x, v * .58, u, d * .62);
				continue;
			}
			let _ = h.kind === "vortex" || h.kind === "moon", S = r ? 8 : 14;
			for (let w = 0; w < S; w++) {
				let A = w / S * 6.283 + f * (_ ? 7 : 1.4), T = A + (_ ? .68 : .96) * 6.283 / S, M = _ ? .48 + .47 * cosFn6(2 * A + f * 11) : .13;
				t.push(m + b * cosFn6(T), M, x + b * sinFn6(T), m + b * cosFn6(A), M, x + b * sinFn6(A), .089 + (_ ? .063 : 0), u, d);
			}
			if (h.kind === "fall" || h.kind === "storm") {
				let w = h.kind === "fall" ? 1 : 3;
				for (let A = 0; A < w; A++) {
					let T = 2.094 * A + f * 8, M = m + (w > 1 ? cosFn6(T) * b * .57 : 0), k = x + (w > 1 ? sinFn6(T) * b * .57 : 0), I = h.kind === "storm" ? 4.1 : maxFn5(0, 6.4 * (1 - f * 2.8));
					if (h.kind === "fall" && h.weight && !r) {
						let B = maxFn5(.08, I * .84), D = .33 * (1 - f);
						e.at("spark", M, B, k, D, D * 1.7, D, f * 13, .21, f * 5, u);
						t.push(M, B, k, M - 1.37, B + 3.15, k - 1.2, .34, u, d);
						t.push(M, B + .17, k, M - .77, B + 2.05, k - .7, .132, 16774567, d);
					}
					I > 0 && t.push(M, .21, k, M + (w > 1 ? sinFn6(f * 31) : .21), I, k - .61, .17, u, d);
				}
			} else if (_) for (let w = 0; w < 3; w++) {
				let A = f * 9.4 + w * 2.094;
				if (h.weight && !r) {
					let T = m + b * cosFn6(A), M = x + b * sinFn6(A);
					e.at("spark", T, .92, M, .125, .38, .31, A, .74, A, u);
					t.push(T, .91, M, m + cosFn6(A - .57) * b, .7, x + sinFn6(A - .57) * b, .16, u, d);
				}
				t.push(m + b * cosFn6(A), 1.1, x + b * sinFn6(A), m + b * .42 * cosFn6(A - .9), .46, x + b * .42 * sinFn6(A - .9), .19, u, d);
			}
			else {
				let w = h.kind === "quake" ? 6 : 4;
				for (let A = 0; A < w; A++) {
					let T = 6.283 * A / w, M = m + b * .59 * cosFn6(T), k = x + b * .59 * sinFn6(T);
					if (h.kind === "quake") t.push(M, .17, k, m, .22, x, .186, u, d);
					else {
						let I = h.kind === "flame" ? 1.21 + .72 * sinFn6(21 * f + A) : 1.7;
						t.push(M, .37, k, M + .24, I, k + .35, .22, u, d);
					}
				}
			}
		}
	}
	var h0 = [-1, 1], c0 = [
		Be,
		0,
		0
	];
	function iM(i, e) {
		let t = new W(true, e ? .068 : .022), n = i === 1 ? 1596626 : wn[i][2], s = i === 1 ? 8254975 : wn[i][3], r = i === 4 || i === 6 || i === 8, o = i === 7 ? 16104780 : i === 2 || i === 6 || i === 7 ? Oe : i === 5 ? qe : i >= 3 ? n : Oe, c = i === 7 ? 3354976 : i === 8 ? 1579070 : n;
		t.box([
			0,
			.76,
			0
		], [
			.49,
			.34,
			.41
		], se, .15).box([
			0,
			.97,
			0
		], [
			.59,
			.45,
			.51
		], n, .15).box([
			0,
			.64,
			.18
		], [
			.48,
			.16,
			.18
		], ue).box([
			0,
			1.15,
			0
		], [
			.61,
			.16,
			.53
		], ue, .1).box([
			0,
			1.365,
			-.065
		], [
			.687,
			.41,
			.624
		], se, .23).box([
			0,
			1.43,
			-.32
		], [
			.69,
			.17,
			.21
		], ue).box([
			0,
			1.458,
			-.4
		], [
			.56,
			.069,
			.08
		], s, 0, [
			0,
			0,
			0
		], 2.1).box([
			0,
			1.552,
			-.044
		], [
			r ? .813 : .75,
			.254,
			.717
		], c, .23).box([
			0,
			1.67,
			-.05
		], [
			.565,
			.067,
			.564
		], c, .1).box([
			0,
			1.393,
			.256
		], [
			.589,
			.204,
			.169
		], ue, .12).box([
			0,
			1.417,
			.344
		], [
			.41,
			.049,
			.048
		], s, 0, [
			0,
			0,
			0
		], 1.7).box([
			0,
			.946,
			.309
		], [
			.53,
			.481,
			.269
		], ue, .11).box([
			0,
			.98,
			.445
		], [
			.46,
			.357,
			.064
		], ee).box([
			0,
			.779,
			.461
		], [
			.259,
			.042,
			.049
		], s, 0, [
			0,
			0,
			0
		], 1.8);
		i === 1 ? t.box([
			0,
			1.666,
			-.005
		], [
			.164,
			.101,
			.69
		], 16760601).bar([
			-.25,
			1.12,
			.38
		], [
			-.349,
			1.75,
			.41
		], .027, ee, .019, 5).box([
			-.349,
			1.75,
			.41
		], [
			.058,
			.085,
			.066
		], s) : i === 2 || i === 4 ? t.box([
			0,
			1.703,
			-.04
		], [
			.238,
			.047,
			.57
		], ue).box([
			0,
			1.736,
			-.05
		], [
			.12,
			.028,
			.46
		], s, 0, [
			0,
			0,
			0
		], 1.8) : (t.fin([
			[
				-.155,
				1.662,
				.216
			],
			[
				0,
				1.81,
				-.262
			],
			[
				.155,
				1.662,
				.216
			],
			[
				0,
				1.74,
				.35
			]
		], s, [
			0,
			.043,
			0
		], 1.35), i >= 7 && t.tube([
			0,
			1.76,
			.02
		], .155, .31, o, [
			0,
			0,
			0
		], .022, 5, 1.21));
		for (let l of h0) {
			let h = l * .397;
			if (t.box([
				h,
				1.002,
				-.013
			], [
				.233,
				.367,
				.449
			], ee, .11, [
				.08,
				0,
				-l * .16
			]).box([
				h,
				1.135,
				-.022
			], [
				r ? .339 : .277,
				.23,
				.514
			], o, .14, [
				.05,
				0,
				-l * .15
			]).box([
				h,
				1.09,
				.25
			], [
				.169,
				.089,
				.064
			], s, 0, [
				0,
				0,
				0
			], 1.6).box([
				h,
				.91,
				-.216
			], [
				.21,
				.235,
				.331
			], ue, .11).box([
				l * .321,
				1.345,
				.041
			], [
				.155,
				.22,
				.316
			], o, .1), i >= 2 || l > 0) {
				let f = i >= 4 ? -.56 : -.47;
				t.box([
					l * .402,
					1.05,
					f
				], [
					.196,
					.24,
					i >= 4 ? 1.27 : .91
				], se).box([
					l * .402,
					1.164,
					f
				], [
					.122,
					.071,
					.656
				], s, 0, [
					0,
					0,
					0
				], 1.45).box([
					l * .402,
					1.05,
					f - .428
				], [
					.207,
					.272,
					.177
				], o);
			}
			if (i === 2 || i === 4 || i >= 6) {
				let f = i === 4 ? 1.65 : 1.47;
				t.box([
					h,
					f - .17,
					.295
				], [
					.196,
					.42,
					.313
				], ue, .08, [
					.21,
					0,
					0
				]).box([
					h,
					f,
					.31
				], [
					.205,
					.184,
					.25
				], o, .08, [
					.21,
					0,
					0
				]).box([
					h,
					f - .021,
					.45
				], [
					.122,
					.09,
					.048
				], s, 0, [
					.21,
					0,
					0
				], 2);
			}
			if (i === 3 || i === 5 || i >= 6) {
				let f = i === 3 ? 1.83 : i === 6 ? 1.88 : 1.96;
				t.fin([
					[
						l * .138,
						1.49,
						.27
					],
					[
						l * .35,
						1.53,
						.27
					],
					[
						l * .532,
						f,
						.29
					],
					[
						l * .24,
						f - .14,
						.27
					]
				], o, [
					0,
					0,
					.087
				], 1.05).bar([
					l * .23,
					1.59,
					.372
				], [
					l * .49,
					f - .03,
					.38
				], .049, s, .012, 4, 1.78);
				i >= 6 && t.fin([
					[
						l * .164,
						1.21,
						.31
					],
					[
						l * .57,
						1.54,
						.33
					],
					[
						l * .49,
						1.21,
						.34
					]
				], s, [
					0,
					0,
					.071
				], 1.33);
			}
			i >= 4 && (t.box([
				l * .281,
				.932,
				.412
			], [
				.113,
				.406,
				.199
			], o, .085).box([
				l * .281,
				.725,
				.412
			], [
				.087,
				.116,
				.139
			], s, 0, [
				0,
				0,
				0
			], 2.04), (i === 5 || i === 7) && t.fin([
				[
					l * .043,
					.73,
					.44
				],
				[
					l * .29,
					.81,
					.43
				],
				[
					l * .394,
					.34,
					.77
				],
				[
					l * .13,
					.48,
					.72
				]
			], i === 7 ? 6436010 : 12726100, [
				0,
				.035,
				0
			]));
		}
		return i >= 3 && t.tube([
			0,
			1.009,
			.488
		], .154, .074, o, c0, .144, 6), t;
	}
	function nM(i, e) {
		let t = sectorPalette[e], n = e >= 4 ? 15707432 : 9415880, s = new W(true), r = new W(true), a = new W(true), o = new W(true), c = new W(true);
		for (let l of h0) {
			let h = l * (.58 + .074 * e), f = .74 + .19 * e;
			(e > 1 || l === 1) && (s.bar([
				l * .27,
				-.22,
				.341
			], [
				h,
				.016,
				.17
			], .112, se, .139, 6), s.box([
				h,
				.03,
				-.4
			], [
				.213,
				.282,
				f
			], ue, .118).box([
				h,
				.126,
				-.334
			], [
				.224,
				.16,
				f * .87
			], n, .104).box([
				h,
				-.012,
				.282
			], [
				.25,
				.23,
				.184
			], ee, .12), r.box([
				h,
				.213,
				-.36
			], [
				.124,
				.055,
				f * .85
			], ae, 0, [
				0,
				0,
				0
			], 1.8).box([
				h,
				.039,
				.38
			], [
				.17,
				.1,
				.071
			], ae, 0, [
				0,
				0,
				0
			], 2), e > 2 && (s.fin([
				[
					h,
					.04,
					-.72
				],
				[
					h + l * .33,
					.25,
					.17
				],
				[
					h,
					.05,
					.31
				]
			], t, [
				0,
				.09,
				0
			]), r.bar([
				h,
				.13,
				-.67
			], [
				h + l * .336,
				.32,
				.16
			], .055, ae, .026, 6, 2.6)), e > 3 && r.box([
				h + l * .144,
				.196,
				-.39
			], [
				.055,
				.086,
				f * .73
			], ae, 0, [
				0,
				0,
				0
			], 2), e > 4 && s.hoop([
				h,
				.046,
				-1.18
			], .219, .049, te, [
				0,
				0,
				0
			], 1.4, 9));
			let u = .782 * l;
			if (a.box([
				u,
				1.21,
				.233
			], [
				.478,
				.418,
				.732
			], t, .12, [
				.08,
				0,
				-l * .22
			]).box([
				u,
				1.101,
				.609
			], [
				.389,
				.221,
				.104
			], ue, .09).box([
				u,
				1.123,
				.663
			], [
				.31,
				.069,
				.046
			], Le, 0, [
				0,
				0,
				0
			], 1.94), e >= 2 && a.box([
				u * 1.19,
				.764,
				.183
			], [
				.352,
				.6,
				.71
			], se, .16, [
				-.34,
				0,
				l * .12
			]).box([
				u * 1.19,
				.689,
				.452
			], [
				.382,
				.35,
				.36
			], t, .126).box([
				u * 1.19,
				.623,
				.647
			], [
				.25,
				.074,
				.05
			], ae), e >= 3 && a.fin([
				[
					l * .533,
					1.326,
					.332
				],
				[
					l * .91,
					1.25,
					.305
				],
				[
					l * 1.198,
					1.88,
					.297
				],
				[
					l * .735,
					1.69,
					.287
				]
			], n, [
				0,
				0,
				.103
			]).bar([
				l * .61,
				1.37,
				.46
			], [
				l * 1.14,
				1.82,
				.445
			], .12, t, .028, 6, 1.4), e >= 4 && a.tube([
				l * .626,
				.764,
				.63
			], .152, .441, ee, [
				.22,
				0,
				0
			], .183, 8).tube([
				l * .626,
				.525,
				.58
			], .113, .148, Le, [
				.22,
				0,
				0
			], .071, 8, 2.15), o.box([
				.336 * l,
				.11,
				.1
			], [
				.192,
				.33,
				.64
			], t, .12, [
				0,
				0,
				-l * .24
			]).box([
				.335 * l,
				.125,
				.46
			], [
				.121,
				.149,
				.117
			], Le, 0, [
				0,
				0,
				0
			], 1.86), e >= 2 && o.bar([
				.221 * l,
				.16,
				-.42
			], [
				.42 * l,
				.642,
				-.112
			], .099, n, .008, 5, 1.4), e >= 3) {
				let d = .81 + e * .069;
				o.fin([
					[
						.2 * l,
						.144,
						-.21
					],
					[
						d * l,
						.633,
						.703
					],
					[
						.77 * l,
						.277,
						.668
					],
					[
						.319 * l,
						.098,
						.383
					]
				], t, [
					0,
					.095,
					0
				], 1.21).bar([
					l * .31,
					.268,
					-.108
				], [
					l * d,
					.735,
					.693
				], .067, n, .008, 5, 1.64);
			}
			e >= 4 && o.fin([
				[
					l * .15,
					.015,
					.253
				],
				[
					l * .85,
					.23,
					1.28
				],
				[
					l * .38,
					-.086,
					.84
				]
			], n, [
				0,
				.083,
				0
			]);
			c.box([
				l * .192,
				0,
				-.08
			], [
				.104,
				.228,
				.714
			], t, .12);
			e > 1 && c.fin([
				[
					l * .1,
					0,
					-.24
				],
				[
					l * (.32 + e * .042),
					.12,
					.58
				],
				[
					l * .12,
					.02,
					.34
				]
			], n, [
				0,
				.07,
				0
			]);
		}
		e > 2 && a.tube([
			0,
			1.03,
			.746
		], .236, .109, t, c0, .242, 8, 1.31).tube([
			0,
			1.03,
			.824
		], .139, .08, Le, c0, .118, 6, 2.1);
		e === 5 && (a.hoop([
			0,
			1.043,
			.815
		], .309, .052, ae, [
			0,
			0,
			0
		], 1.52, 10), o.hoop([
			0,
			.47,
			.214
		], .479, .068, te, [
			Be,
			0,
			0
		], 1.8, 10));
		e > 2 && c.hoop([
			0,
			0,
			.32
		], .362, .041, t, [
			0,
			0,
			0
		], 1.6, 10);
		i.define("rigGun" + e, s.done(), 1, true, false, false);
		i.define("rigTint" + e, r.done(), 1, true, false, false);
		i.define("rigMech" + e, a.done(), 1, true, false, false);
		i.define("rigPet" + e, o.done(), 6, true, false, false);
		i.define("rigSide" + e, c.done(), 2, true, false, false);
	}
	function sM(i, e) {
		let t = new W(true), n = sectorPalette[i], s = i === 5 ? 2893150 : i === 4 ? 7870016 : i === 3 ? 3745906 : 1132167, r = 1.58 + .097 * i;
		t.fin([
			[
				.06 * e,
				.03,
				-.48
			],
			[
				e * .74,
				.21,
				-.83
			],
			[
				r * e,
				.48,
				-.26
			],
			[
				e * .87,
				.3,
				.48
			],
			[
				e * .31,
				.1,
				.33
			]
		], s, [
			0,
			.105,
			0
		]).bar([
			.08 * e,
			.117,
			-.48
		], [
			e * .74,
			.314,
			-.825
		], .104, n, .087, 6).bar([
			e * .74,
			.314,
			-.825
		], [
			e * r,
			.609,
			-.26
		], .095, n, .018, 6, 1.42);
		for (let a = 0; a < i; a++) {
			let o = r - .302 * a, c = .46 + .11 * a, l = .47 - a * .064;
			t.fin([
				[
					e * (o - .43),
					l,
					-.31
				],
				[
					e * o,
					l + .124,
					-.234
				],
				[
					e * (o - .16),
					l,
					c
				],
				[
					e * (o - .365),
					l - .128,
					c * .58
				]
			], a % 2 ? s : n, [
				0,
				.064,
				0
			]).bar([
				e * (o - .024),
				l + .196,
				-.2
			], [
				e * (o - .16),
				l + .071,
				c
			], .04, a % 2 ? n : Le, .009, 5, 1.54);
		}
		return t.done();
	}
	function bg(i, e = false) {
		for (let t = 1; t < wn.length; t++) i.define("corps" + t, iM(t, e).done(), 24, true, true, false);
		i.define("corpsStripe", new W(true).box([
			0,
			1.804,
			.03
		], [
			.115,
			.06,
			.66
		], ae, 0, [
			0,
			0,
			0
		], 1.83).box([
			0,
			1.714,
			.385
		], [
			.315,
			.094,
			.073
		], ae, 0, [
			0,
			0,
			0
		], 1.68).done(), 24, true, false, false);
		i.define("corpsMark", new W(true).box([
			0,
			1.02,
			.558
		], [
			.183,
			.167,
			.06
		], ae, 0, [
			0,
			0,
			.785
		], 2.08).done(), 24, true, false, false);
		for (let t = 1; t < sectorPalette.length; t++) if (nM(i, t), t >= 2) for (let n of h0) i.define((n > 0 ? "plumeR" : "plumeL") + t, sM(t, n), 2, true, false, false);
	}
	var sidesLR3 = [-1, 1], { sin: sinFn5, cos: cosFn7 } = Math;
	function vg(i) {
		let e = (d, m, g = 4) => i.define(d, m.done(), g, true, false, false), t = new W().box([
			0,
			0,
			0
		], [
			.164,
			.32,
			.195
		], ee, .17).fin([
			[
				-.05,
				-.06,
				.08
			],
			[
				.22,
				.04,
				.01
			],
			[
				.78,
				.64,
				.16
			],
			[
				.31,
				.49,
				.103
			]
		], rn, [
			0,
			.077,
			0
		], 1.66).fin([
			[
				.08,
				.08,
				.117
			],
			[
				.31,
				.223,
				.125
			],
			[
				.786,
				.709,
				.184
			]
		], Le, [
			0,
			.026,
			0
		], 1.74).bar([
			.146,
			.128,
			.041
		], [
			.614,
			.579,
			.161
		], .042, ae, .017, 6);
		e("crystalR", t, 5);
		let n = t.done().scale(-1, 1, 1), s = n.index.array;
		for (let d = 0; d < s.length; d += 3) {
			let m = s[d];
			s[d] = s[d + 1];
			s[d + 1] = m;
		}
		i.define("crystalL", n, 5, true, false, false);
		let r = new W().box([
			0,
			0,
			0
		], [
			.41,
			.36,
			.46
		], ue, .17).tube([
			0,
			.124,
			0
		], .247, .34, qe, [
			0,
			0,
			0
		], .135, 7, 1.51).hoop([
			0,
			.16,
			0
		], .266, .038, te, [
			Be,
			0,
			0
		], 1.86).ball([
			0,
			.31,
			0
		], [
			.127,
			.21,
			.127
		], 16768347, [
			0,
			0,
			0
		], 2.02);
		e("sunCore", r, 6);
		let a = new W().box([
			0,
			0,
			0
		], [
			.263,
			.373,
			.254
		], ee, .12);
		for (let d of sidesLR3) a.bar([
			d * .046,
			.08,
			0
		], [
			d * .091,
			.46,
			0
		], .036, ji, .025, 6, 2.21);
		a.ball([
			0,
			.342,
			0
		], [
			.073,
			.091,
			.078
		], ae, [
			0,
			0,
			0
		], 2);
		e("fork", a, 6);
		let o = new W().hoop([
			0,
			0,
			0
		], .377, .035, rn, [
			0,
			0,
			0
		], 2.22);
		for (let d = 0; d < 3; d++) {
			let m = d * 2.094;
			o.box([
				.388 * cosFn7(m),
				.388 * sinFn5(m),
				0
			], [
				.126,
				.282,
				.122
			], ae, .16, [
				0,
				0,
				m
			]).box([
				.408 * cosFn7(m),
				.408 * sinFn5(m),
				.061
			], [
				.068,
				.136,
				.046
			], Le, .1, [
				0,
				0,
				m
			], 1.94);
		}
		e("halo", o, 9);
		let c = new W().bar([
			0,
			0,
			0
		], [
			0,
			.656,
			0
		], .023, ae).fin([
			[
				0,
				.644,
				0
			],
			[
				.408,
				.537,
				.173
			],
			[
				.161,
				.404,
				.249
			],
			[
				.36,
				.29,
				.168
			],
			[
				0,
				.34,
				0
			]
		], f0, [
			0,
			0,
			.034
		], 1.52).box([
			0,
			.676,
			0
		], [
			.062,
			.062,
			.062
		], te, .16);
		e("pennant", c, 10);
		let l = new W().box([
			0,
			0,
			0
		], [
			.63,
			.54,
			.133
		], 2247564, .145).box([
			0,
			.204,
			.09
		], [
			.61,
			.08,
			.055
		], Le, .07, [
			0,
			0,
			0
		], 1.5).box([
			0,
			0,
			.088
		], [
			.12,
			.476,
			.055
		], Le, .12, [
			0,
			0,
			0
		], 1.4);
		for (let d of sidesLR3) l.bar([
			d * .285,
			-.16,
			.079
		], [
			0,
			-.372,
			.088
		], .058, ae, .052, 5);
		e("iceguard", l, 24);
		let h = new W().hoop([
			0,
			0,
			0
		], .289, .047, 9223679, [
			Be,
			0,
			0
		], 1.75).tube([
			0,
			0,
			0
		], .153, .171, ee, [
			0,
			0,
			0
		], .18, 8).tube([
			0,
			.111,
			0
		], .087, .116, Le, [
			0,
			0,
			0
		], .019, 7, 1.97);
		for (let d of sidesLR3) h.fin([
			[
				d * .073,
				.043,
				-.09 * d
			],
			[
				d * .52,
				.02,
				-.192 * d
			],
			[
				d * .287,
				.03,
				.081 * d
			]
		], Le, [
			0,
			.064,
			0
		], 1.62);
		e("crescent", h, 6);
		let f = new W().box([
			0,
			0,
			0
		], [
			.293,
			.346,
			.824
		], ee, .17).box([
			0,
			.13,
			-.062
		], [
			.141,
			.13,
			.779
		], qe, .139).box([
			0,
			.015,
			.434
		], [
			.183,
			.171,
			.145
		], te, .117, [
			0,
			0,
			0
		], 1.95);
		for (let d of sidesLR3) f.fin([
			[
				.091 * d,
				0,
				-.33
			],
			[
				.359 * d,
				.14,
				.45
			],
			[
				.116 * d,
				0,
				.243
			]
		], ae, [
			0,
			.062,
			0
		]);
		e("kite", f, 8);
		let u = new W().box([
			0,
			0,
			0
		], [
			.34,
			.212,
			1.37
		], ue, .138).box([
			0,
			.122,
			-.238
		], [
			.246,
			.178,
			.462
		], rn, .186);
		for (let d of sidesLR3) u.fin([
			[
				.071 * d,
				0,
				-.56
			],
			[
				1.08 * d,
				.16,
				.36
			],
			[
				.85 * d,
				.095,
				.521
			],
			[
				.137 * d,
				0,
				.286
			]
		], ae, [
			0,
			.058,
			0
		]).bar([
			.117 * d,
			.044,
			-.469
		], [
			1.064 * d,
			.2,
			.394
		], .059, 6858492, .036, 6, 1.89).box([
			d * .154,
			0,
			.667
		], [
			.121,
			.112,
			.144
		], Le, .12, [
			0,
			0,
			0
		], 2.4);
		e("flyingWing", u, 9);
		e("talon", new W().bar([
			0,
			0,
			.24
		], [
			0,
			.05,
			-.6
		], .141, ee, .029, 6).hoop([
			0,
			.026,
			-.05
		], .17, .046, Nl, [
			Be,
			0,
			0
		], 2.11), 6);
	}
	var f0 = 7798757;
	function masteryLevel(i, e) {
		let t = i.mastery, n = Dp(i.levels, i.forms, e);
		return i.round < 5 || t.main === e ? n : t.sub === e ? Math.min(3, n) : 0;
	}
	function yg(i, e, t) {
		let n = e.mastery, s = n.main, r = n.signature(s);
		if (r < 1 || e.round < 3) return;
		let a = 1 + .078 * (r - 1), o = r >= 3;
		for (let c of sidesLR3) {
			let l = c * .72;
			s === "gun" ? (i.child("crownBarrel", l, 1.32 + .06 * e.squads[0].kick, -.72, .05 * c, -.039, 0, 1.8 * a), o && i.child("sunCore", l, 1.37, .186, t * c, -.27, c * .21, 1.05)) : s === "troop" && e.soldiers ? (i.child("pennant", l, 1.09, .46, .24 * sinFn5(t * 4.7), .12, -c * .42, 1.42 * a), i.child("iceguard", l, .91, .618, 0, -.25, c * .22, a)) : s === "mech" ? (i.child("fork", l, 1.37, .11, 0, .17, -c * .55, 1.55 * a), i.child("halo", l * 1.32, 1.13, .41, 0, -.5, t * 1.5 * c, 1.18 * a, 15045119)) : s === "pet" ? (i.child("talon", l * 1.35, 1.45 + .08 * cosFn7(t * 3), .69, t * c, .73 * c, 0, 1.82 * a), o && i.child("talon", l * 1.1, 1.08, .53, -t * c, .49, 0, 1.25)) : s === "support" ? i.child("flyingWing", l * 1.21, 1.46, .35, .26 * c, -.38, .51 * c, .88 * a) : s === "side" ? (i.child("crescent", l * 1.52, 1.61 + .055 * sinFn5(t * 4.2), .26, c * t * 4, 0, -c * .41, 1.43 * a), o && i.child("kite", l * 1.49, 1.25, .31, 0, 0, c * .2, 1.16)) : s === "life" && i.child("heart", l * 1.14, 1.26 + .04 * sinFn5(t * 5), .59, 0, -.38, c * .25, .96 * a);
		}
	}
	function u0(i, e, t, n, s) {
		if (t) {
			let c = Dp(e.levels, e.forms, "troop");
			c === 1 && (t === 1 || t === 4) && i.child("pennant", .27, 1.11 + s, .26, 0, .22, 0, .69);
			(c === 2 || c === 4) && (t % 3 === 1 && i.child("pennant", .37, 1.23 + s, .38, .18 * sinFn5(n * 5 + t), .21, .1, c === 4 ? 1.54 : 1.13), c === 4 && t <= 4 && i.child("crescent", -.426, .99 + s, .191, n * 3, 0, .18, .6));
			(c === 3 || c === 5) && i.child("iceguard", 0, .95 + s, .419, 0, -.29, 0, c === 5 ? 1.05 : .75);
			c === 5 && t <= 4 && i.child("halo", 0, 1.31 + s, .53, 0, -.55, n * 2, .67);
			return;
		}
		let r = masteryLevel(e, "gun"), a = masteryLevel(e, "mech"), o = masteryLevel(e, "support");
		if (o > 1 && (i.child("halo", 0, 1.26 + s, .614, 0, -.64, n * 1.8, o > 3 ? 1.19 : .76), o > 3)) for (let c of sidesLR3) i.child(o === 4 ? "flyingWing" : "talon", c * .62, 1.1 + s, .17, c * .06, 0, c * .27, o === 4 ? .4 : .79);
		for (let c of sidesLR3) {
			if (r === 1 && i.child("crystal" + (c > 0 ? "R" : "L"), .38 * c, 1.11 + s, .18, 0, .18, .11 * c, .46), r === 2 || r === 4) for (let l = 0; l < (r === 4 ? 3 : 1); l++) i.child(c > 0 ? "crystalR" : "crystalL", (.41 + .066 * l) * c, 1.11 + s, .247 + l * .086, 0, .2, c * (.095 * sinFn5(n * 4) - l * .37), 1.04 - .145 * l);
			(r === 3 || r === 5) && (i.child("sunCore", .52 * c, 1.2 + s, .277, n * c, -.31, -.34 * c, r === 5 ? 1.14 : .88), r === 5 && i.child("sunCore", .79 * c, .986 + s, .268, -n * c, -.21, -.81 * c, .68));
			a === 1 && i.child("fork", .715 * c, 1.37 + s, .024, 0, 0, -.25 * c, .57);
			(a === 2 || a === 4) && (i.child("fork", .79 * c, 1.31 + s, .138, 0, 0, -.34 * c, 1.26), a === 4 && i.child("fork", .996 * c, 1.18 + s, .014, 0, 0, -.79 * c, .99));
			(a === 3 || a === 5) && i.child("halo", .858 * c, 1.16 + s, .336, 0, -.58, n * 2.6 * c, .88);
			a === 5 && i.child("halo", .933 * c, 1.21 + s, .338, 0, -.49, -n * 1.67 * c, 1.39);
		}
	}
	function _g(i, e, t) {
		let n = masteryLevel(e, "side"), s = masteryLevel(e, "pet"), r = masteryLevel(e, "support");
		for (let a of sidesLR3) {
			if (n) {
				let o = n === 2 || n === 4, c = e.x + a * (1.72 + .12 * sinFn5(t * 3.46));
				i.at(o ? "crescent" : "kite", c, 1.62 + .17 * cosFn7(t * 3 + a), -.74, n === 1 ? .61 : 1, n === 1 ? .61 : 1, n === 1 ? .61 : 1, o ? t * 4 : a * .13, .12, .21 * a);
				n > 3 && i.at(o ? "crescent" : "kite", e.x + a * 2.32, 1.75 + .13 * sinFn5(t * 3), -1.23, .88, .88, .88, o ? -t * 5 : a * .21, .14, -.24 * a);
			}
			if (s === 1 && i.at("talon", e.x + a * 1.94, 2.21 + .22 * cosFn7(t * 3 + a), -2.56, .68, .68, .68, t), r) {
				let o = r === 2 || r === 4 || r === 1, c = clamp(e.x * .17 + a * (4.8 + .43 * sinFn5(t * 1.8)), -5.6, 5.6), l = r === 1 ? .46 : o ? .76 : .87;
				(r !== 1 || a === 1) && i.at(o ? "flyingWing" : "drone-ally", c, 3.8 + .25 * sinFn5(t * 2), -5.3 + cosFn7(t * 2), l, l, l, a * .2, .06, .19 * a, o ? 16777215 : f0);
				r > 3 && i.at(o ? "flyingWing" : "drone-ally", c * .792, 3.68, -6.1, .441, .441, .441, a * .11, .12, -a * .18, o ? 16777215 : f0);
			}
		}
		if (s > 1) {
			let a = s === 2 || s === 4, o = s > 3 ? a ? 2 : 3 : a ? 1 : 2;
			for (let c = 0; c < o; c++) {
				let l = c % 2 === 0 ? -1 : 1, h = clamp(e.x * .19 + l * (c === 2 ? 4.56 : 2.34), -5.6, 5.6), f = -3.86 - c * .749, u = a ? 2.92 + .24 * sinFn5(t * 4 + c) : .088 + .083 * Math.abs(cosFn7(t * 7));
				if (i.origin(h, u, f, a ? .68 : .79, .13 * l, 0, a ? .16 * sinFn5(t * 3) : 0), i.child(a ? "dragon" : "wolf", 0, 0, 0), a) for (let d of sidesLR3) i.child(d === 1 ? "wing" : "wingL", .086 * d, .076, 0, 0, 0, d * (sinFn5(t * 6 + c) * .616 - .052));
				else for (let d of sidesLR3) for (let m of [-.342, .327]) i.child("wolfLeg", d * .264, .676, m, 0, .691 * sinFn5(t * 18 + c + (d * m > 0 ? Math.PI : 0)));
			}
		}
	}
	var { sin: sinFn8, cos: m0, max: Mg, abs: wg, min: rM } = Math, Br = [-1, 1], aM = [
		16761105,
		6610175,
		4456410,
		16748067,
		12817407,
		16738595,
		4325238
	], colorH = 529707, colorE = 1319743, oM = 3822191, x0 = 14807807, colorI = 1201863, gc = 402794, colorC = 16757255, pu = 7010047, p0 = [
		Be,
		0,
		0
	], d0 = [
		0,
		0,
		Be
	];
	function Sg(i, e, t, n) {
		let s = t ? 16 : 9;
		i.ball([
			0,
			e,
			0
		], [
			.475,
			.407,
			.469
		], colorI, [
			0,
			0,
			0
		], 1, s).tube([
			0,
			e - .103,
			0
		], .437, .167, colorH, [
			0,
			0,
			0
		], .488, t ? 18 : 10).tube([
			0,
			e - .022,
			0
		], .486, .065, gc, [
			0,
			0,
			0
		], .483, t ? 18 : 10).box([
			0,
			e - .106,
			.467
		], [
			.432,
			.067,
			.057
		], pu, .1, [
			0,
			0,
			0
		], 1.52);
		let r = t ? 12 : 6;
		for (let a = 0; a < r; a++) {
			let o = (a + .5) * Math.PI / r;
			i.box([
				0,
				e + .405 * sinFn8(o),
				.47 * m0(o)
			], [
				t ? .183 : .169,
				.034,
				1.54 / r
			], n, 0, [
				Be - o,
				0,
				0
			]);
		}
		for (let a of Br) i.tube([
			a * .446,
			e - .091,
			0
		], .153, .139, colorC, d0, .159, t ? 10 : 6), t && i.tube([
			a * .519,
			e - .091,
			0
		], .105, .045, colorE, d0, .106, 10).tube([
			a * .547,
			e - .091,
			0
		], .065, .045, pu, d0, .066, 8, 1.24).box([
			a * .283,
			e + .15,
			.33
		], [
			.112,
			.16,
			.134
		], gc, .14, [
			.27,
			.66 * a,
			0
		]).tube([
			a * .269,
			e + .146,
			.393
		], .043, .042, 13952762, p0, .042, 7).box([
			a * .146,
			e + .351,
			.15
		], [
			.036,
			.046,
			.293
		], colorE, .06, [
			.39,
			0,
			-a * .29
		]);
	}
	function lM() {
		let i = new W();
		i.box([
			0,
			.647,
			0
		], [
			.57,
			.34,
			.409
		], colorH, .22).box([
			0,
			.789,
			0
		], [
			.657,
			.123,
			.448
		], colorC, .14).box([
			0,
			.965,
			0
		], [
			.706,
			.463,
			.48
		], colorI, .22).box([
			0,
			1.204,
			0
		], [
			.602,
			.178,
			.582
		], 11669281, .2).box([
			0,
			.977,
			.266
		], [
			.475,
			.426,
			.231
		], colorH, .13).box([
			0,
			1.033,
			.368
		], [
			.359,
			.275,
			.109
		], gc, .13).box([
			0,
			1.092,
			.433
		], [
			.244,
			.059,
			.044
		], colorC).box([
			0,
			.977,
			.433
		], [
			.244,
			.051,
			.044
		], pu, 0, [
			0,
			0,
			0
		], 1.65);
		for (let e of Br) i.ball([
			e * .376,
			1.074,
			.01
		], [
			.219,
			.218,
			.256
		], gc).box([
			e * .409,
			1.124,
			.026
		], [
			.334,
			.211,
			.519
		], colorI, .24).box([
			e * .493,
			1.134,
			.026
		], [
			.089,
			.227,
			.525
		], colorC, .21).box([
			e * .451,
			.911,
			-.077
		], [
			.219,
			.347,
			.233
		], colorE, .17, [
			.41,
			0,
			0
		]).box([
			e * .461,
			.842,
			-.201
		], [
			.243,
			.242,
			.281
		], oM, .18, [
			.42,
			0,
			0
		]).box([
			e * .316,
			.656,
			0
		], [
			.177,
			.288,
			.393
		], colorI, .194).box([
			e * .338,
			.727,
			.144
		], [
			.155,
			.083,
			.12
		], colorC, .163);
		return Sg(i, 1.585, true, colorC), i.done();
	}
	function cM() {
		let i = new W(), e = (t, n, s) => [
			t,
			n,
			s
		];
		return i.fin([
			e(.15, 0, 0),
			e(-.16, .084, -.03),
			e(-.681, .15, .34),
			e(-.64, -.042, .52)
		], 15472416, [
			0,
			0,
			.037
		]).fin([
			e(-.68, .15, .337),
			e(-1.114, .075, .68),
			e(-1.63, .019, .944),
			e(-1.023, -.14, .814),
			e(-.64, -.044, .518)
		], 16724001, [
			0,
			0,
			.036
		]).fin([
			e(-.69, .14, .341),
			e(-1.63, .027, .952),
			e(-1.06, .02, .72)
		], 16742726, [
			0,
			0,
			.026
		]).fin([
			e(-.27, .02, .17),
			e(-.65, .027, .352),
			e(-1.12, -.29, .86),
			e(-.76, -.196, .74)
		], 13503262, [
			0,
			0,
			.021
		]), i.done();
	}
	function hM() {
		let i = new W(true);
		i.box([
			0,
			.73,
			0
		], [
			.588,
			.513,
			.542
		], gc, .168).box([
			0,
			.76,
			.284
		], [
			.432,
			.319,
			.135
		], colorH, .17).box([
			0,
			.756,
			.36
		], [
			.272,
			.091,
			.048
		], pu).box([
			0,
			.504,
			0
		], [
			.532,
			.097,
			.516
		], colorC);
		for (let e of Br) i.box([
			.394 * e,
			.729,
			.016
		], [
			.231,
			.422,
			.44
		], colorI, .21).box([
			.418 * e,
			.789,
			.012
		], [
			.224,
			.21,
			.47
		], colorC, .13).box([
			.418 * e,
			.574,
			.012
		], [
			.197,
			.227,
			.29
		], colorE);
		return Sg(i, 1.217, false, x0), i.done();
	}
	function fM() {
		return new W(true).box([
			0,
			-.173,
			0
		], [
			.212,
			.327,
			.232
		], colorE, .098).box([
			0,
			-.367,
			-.061
		], [
			.258,
			.256,
			.384
		], colorI, .14).box([
			0,
			-.373,
			.142
		], [
			.213,
			.085,
			.043
		], colorC).box([
			0,
			-.488,
			-.052
		], [
			.241,
			.103,
			.375
		], colorH, .151).done();
	}
	function uM(i) {
		let e = new W(true);
		for (let t of Br) i >= 2 && e.box([
			t * .43,
			1.035,
			.222
		], [
			.167,
			.16,
			.39
		], x0, .14, [
			-.44,
			0,
			t * .32
		]), i >= 3 && e.fin([
			[
				.38 * t,
				1.036,
				.13
			],
			[
				.379 * t,
				1.244,
				.089
			],
			[
				.68 * t,
				1.424,
				.226
			],
			[
				.55 * t,
				1.092,
				.29
			]
		], 13494271, [
			0,
			0,
			.071
		]), i >= 4 && e.fin([
			[
				.435 * t,
				.68,
				.09
			],
			[
				.48 * t,
				.958,
				.04
			],
			[
				.789 * t,
				.98,
				.413
			],
			[
				.57 * t,
				.646,
				.39
			]
		], 11327229, [
			0,
			0,
			.085
		]);
		return e.box([
			0,
			1.522,
			.196
		], [
			.204,
			.117,
			.395
		], 16777215, .15, [
			.58,
			0,
			0
		]).box([
			0,
			1.339,
			.411
		], [
			.209,
			.242,
			.111
		], 16777215, .08, [
			.49,
			0,
			0
		]), e.done();
	}
	function dM() {
		let i = new W(true);
		i.ball([
			0,
			.756,
			0
		], [
			.743,
			.471,
			.726
		], 11471642).ball([
			0,
			.97,
			-.073
		], [
			.701,
			.394,
			.634
		], 15211554).box([
			0,
			.78,
			.52
		], [
			1.124,
			.596,
			.54
		], 7407899, .231).box([
			0,
			.83,
			.693
		], [
			1.094,
			.402,
			.248
		], colorH, .228).box([
			0,
			1.087,
			.561
		], [
			1.072,
			.21,
			.373
		], 16726565, .161, [
			-.132,
			0,
			0
		]).box([
			0,
			1.284,
			-.062
		], [
			.174,
			.091,
			.67
		], 16741712, .13);
		for (let e of Br) i.box([
			e * .258,
			.829,
			.828
		], [
			.368,
			.102,
			.071
		], 8584959, 0, [
			0,
			0,
			e * .252
		], 1.84).box([
			e * .66,
			.872,
			-.034
		], [
			.274,
			.26,
			.903
		], 16594720, .17, [
			0,
			-e * .19,
			e * .18
		]).tube([
			e * .588,
			.758,
			.5
		], .115, .243, 3552329, p0, .122, 8).tube([
			e * .59,
			.773,
			.65
		], .062, .059, 16758547, p0, .069, 7, 1.42);
		return i.done();
	}
	function pM() {
		let i = new W(true);
		return i.bar([
			0,
			0,
			0
		], [
			.411,
			-.052,
			.083
		], .149, colorE, .112, 6).ball([
			.42,
			-.051,
			.087
		], [
			.202,
			.208,
			.22
		], 14950427, [
			0,
			0,
			0
		], 1, 6).bar([
			.46,
			-.128,
			.114
		], [
			.59,
			-.571,
			.204
		], .131, colorE, .085, 6).box([
			.586,
			-.552,
			.22
		], [
			.211,
			.19,
			.317
		], 8984093, .083), i.done();
	}
	function Tg(i) {
		let e = (t, n, s) => i.define(t, n, s, true, false, false);
		e("captain", lM(), 1);
		e("redSilk", cM(), 1);
		e("runner", hM(), 24);
		e("ankle", fM(), 52);
		for (let t = 1; t <= 4; t++) e("badge" + t, uM(t), 24);
		e("crawler", dM(), 80);
		e("walker", pM(), 320);
	}
	function Ag(i, e, t, n, s, r, a) {
		i.origin(e, .057 * wg(sinFn8(n)), t, r, s * .078, .024 * sinFn8(n), .038 * m0(n));
		i.child("crawler", 0, 0, 0, 0, 0, 0, 1, a);
		for (let o of Br) for (let c of Br) {
			let l = sinFn8(n) * o * c;
			i.child("walker", o * .514, .61 + .09 * Mg(0, l), c * .336 - .25 * l, o === 1 ? -.386 * c : Math.PI - .386 * c, .18 * l, 0);
		}
	}
	function Eg(i, e, t, n, s, r, a) {
		let o = e.squads[t], c = t === 0, l = wg(sinFn8(r)) * .078, f = e.invincible > 0 && e.invincible < .87 && sinFn8(s * 44) > 0 ? 16751241 : 16777215, u = e.rail.mode, d = e.rail.power, m = l + .058;
		if (c) i.child("captain", 0, m, -.062, 0, -.064 + o.kick * .041, 0, 1, f), i.child("redSilk", -.106, 1.276 + m, .257, .179 * sinFn8(s * 7) - e.steer.bank * .37, -.126 + .112 * sinFn8(s * 14), .074 * m0(s * 7.3), 1.074), i.child(e.load.gun, .548, 1.13 + m, -.178 + o.kick * .26, -.061, .216 + .18 * o.kick, .027, 1.42);
		else {
			i.child("runner", 0, m, -.025 + o.kick * .04, 0, -.068 + o.kick * .051, 0, 1, f);
			let g = rM(4, n + (u >= 0 ? d : 0));
			g && i.child("badge" + g, 0, m, -.025, 0, -.068, 0, 1, u < 0 ? n < 2 ? x0 : wn[n][3] : aM[u]);
			!a && g >= 2 && i.child("squadKit", t % 2 ? -.705 : 0, m + .31, -.43 + o.kick * .112, 0, 0, 0, .92);
		}
		for (let g of Br) {
			let x = sinFn8(r) * g * .847;
			i.child("ankle", .157 * g, .531 + m + Mg(0, x) * .032, -.008, 0, x - .147, 0, c ? 1.12 : .96);
		}
	}
	var { sin: sinFn, cos: cosFn4, abs: absFn5, max: Lg } = Math, sidesLR = [-1, 1], upAxis = [
		Be,
		0,
		0
	], mM = [
		Le,
		6029311,
		14523903,
		5767057,
		te,
		qe
	], b0 = [
		1137862,
		555721,
		3165900,
		35765,
		224173,
		1520750
	];
	function kg(i, e = false) {
		let t = new W(!e), n = b0[i], s = e ? te : [
			ae,
			Le,
			ae,
			6553500,
			te,
			qe
		][i];
		t.box([
			0,
			0,
			0
		], [
			.631,
			.49,
			.62
		], se, .29).box([
			0,
			-.108,
			-.103
		], [
			.553,
			.316,
			.523
		], n, .2).box([
			0,
			.025,
			-.196
		], [
			.667,
			.289,
			.398
		], ue, .22).box([
			0,
			.037,
			-.278
		], [
			.61,
			.202,
			.259
		], 1066598, .26).box([
			0,
			-.104,
			-.329
		], [
			.34,
			.154,
			.129
		], se, .17).box([
			0,
			.028,
			-.351
		], [
			.513,
			.073,
			.131
		], rn, .104, [
			0,
			0,
			0
		], 1.29).box([
			0,
			.062,
			-.336
		], [
			.567,
			.105,
			.16
		], Le, .18, [
			0,
			0,
			0
		], 2.68).box([
			0,
			.177,
			.022
		], [
			.735,
			.298,
			.715
		], n, .235).box([
			0,
			.324,
			.017
		], [
			.447,
			.04,
			.48
		], n, .144).box([
			0,
			.316,
			-.168
		], [
			.552,
			.032,
			.13
		], e ? zn : n, .18, [
			-.148,
			0,
			0
		]).box([
			0,
			.12,
			-.135
		], [
			.754,
			.084,
			.646
		], zn, .21, [
			-.08,
			0,
			0
		]).box([
			0,
			.202,
			.014
		], [
			e ? .139 : .077,
			.303,
			.729
		], s, .109).box([
			0,
			.051,
			.339
		], [
			.446,
			.089,
			.064
		], ue, .082).box([
			0,
			.064,
			.377
		], [
			.269,
			.031,
			.031
		], 51967, .1, [
			0,
			0,
			0
		], 2.65).box([
			0,
			-.015,
			.273
		], [
			.524,
			.194,
			.11
		], ue, .24).box([
			0,
			.007,
			.331
		], [
			.298,
			.044,
			.018
		], ee, .04).box([
			0,
			.078,
			.343
		], [
			.315,
			.128,
			.043
		], n, .122).box([
			0,
			.083,
			.366
		], [
			.238,
			.045,
			.022
		], se, .036).box([
			0,
			.088,
			.381
		], [
			.095,
			.017,
			.016
		], s, .026, [
			0,
			0,
			0
		], 1.5).box([
			0,
			-.122,
			.267
		], [
			.439,
			.079,
			.108
		], n, .17);
		for (let r of sidesLR) if (t.tube([
			r * .349,
			-.006,
			.046
		], .135, .085, se, [
			0,
			0,
			Be
		], .135, 10).tube([
			r * .398,
			-.006,
			.046
		], .094, .034, s, [
			0,
			0,
			Be
		], .092, 10).box([
			r * .32,
			.141,
			.235
		], [
			.086,
			.081,
			.113
		], Le, .17, [
			0,
			0,
			0
		], 1.58), t.box([
			r * .219,
			.064,
			.32
		], [
			.049,
			.149,
			.05
		], se, .086, [
			-.18,
			0,
			r * .27
		]), t.box([
			r * .17,
			.23,
			-.316
		], [
			.081,
			.119,
			.046
		], n, .12, [
			-.131,
			0,
			r * .14
		]), t.box([
			r * .262,
			.214,
			.334
		], [
			.105,
			.069,
			.058
		], ee, .14).box([
			r * .255,
			.218,
			.372
		], [
			.059,
			.028,
			.015
		], Le, 0, [
			0,
			0,
			0
		], 2.4).box([
			r * .158,
			.331,
			.048
		], [
			.022,
			.012,
			.246
		], ue).box([
			r * .28,
			.281,
			.132
		], [
			.07,
			.029,
			.099
		], n, .075, [
			0,
			0,
			-r * .42
		]), e) {
			t.box([
				r * .167,
				.216,
				.321
			], [
				.048,
				.177,
				.111
			], te, .14, [
				-.13,
				0,
				r * .35
			]).box([
				r * .109,
				.353,
				.01
			], [
				.012,
				.006,
				.467
			], te).box([
				r * .407,
				-.002,
				.046
			], [
				.053,
				.09,
				.128
			], se, .225).box([
				r * .405,
				.107,
				.045
			], [
				.104,
				.049,
				.227
			], te, .162).box([
				r * .31,
				-.067,
				-.111
			], [
				.099,
				.231,
				.208
			], te, .109, [
				.42,
				0,
				r * .03
			]);
			for (let a = 0; a < 3; a++) t.box([
				r * .253,
				.313,
				-.045 + a * .061
			], [
				.089,
				.024,
				.029
			], ee, .052, [
				0,
				-r * .241,
				-r * .42
			]);
		}
		if ((i === 2 || e) && t.box([
			-.296,
			.263,
			.215
		], [
			.073,
			.353,
			.073
		], se, .12, [
			.146,
			0,
			0
		]).box([
			-.296,
			.444,
			.24
		], [
			.06,
			.079,
			.06
		], e ? te : Le, .14, [
			0,
			0,
			0
		], 1.52), i === 3 && t.box([
			0,
			.334,
			-.14
		], [
			.24,
			.031,
			.08
		], 2678649).box([
			0,
			.334,
			-.14
		], [
			.074,
			.032,
			.224
		], 2678649), i === 5 && t.box([
			0,
			.335,
			.01
		], [
			.591,
			.071,
			.417
		], Oe, .175), i === 1 && !e) for (let r of sidesLR) t.box([
			r * .257,
			.242,
			.04
		], [
			.114,
			.108,
			.561
		], qe, .103, [
			0,
			0,
			.18 * r
		]);
		if (i === 2 && !e && t.box([
			.306,
			.185,
			.232
		], [
			.11,
			.112,
			.34
		], 2301767, .125, [
			0,
			.15,
			0
		]), i === 4 && !e) for (let r of sidesLR) t.tube([
			r * .267,
			.319,
			.074
		], .055, .164, te, upAxis, .061, 8);
		return t.done();
	}
	function Rg(i, e = false) {
		let t = new W(!e), n = b0[i], s = e ? te : [
			Le,
			ae,
			5898239,
			3407735,
			te,
			15826208
		][i];
		t.box([
			0,
			.085,
			0
		], [
			.505,
			.226,
			.394
		], ue, .1).box([
			0,
			.329,
			0
		], [
			.574,
			.446,
			.418
		], ee, .21).box([
			0,
			.353,
			-.13
		], [
			.594,
			.348,
			.248
		], n, .16).box([
			0,
			.49,
			-.011
		], [
			.519,
			.146,
			.517
		], e ? Xt : se, .29).box([
			0,
			.315,
			.191
		], [
			.524,
			.404,
			.208
		], se, .13).box([
			0,
			.305,
			.25
		], [
			.412,
			.292,
			.17
		], zn, .15).box([
			0,
			.11,
			.239
		], [
			.426,
			.095,
			.111
		], Oe, .15).box([
			0,
			.313,
			.344
		], [
			.241,
			.09,
			.012
		], ue, .04).box([
			0,
			.313,
			.355
		], [
			.161,
			.049,
			.022
		], s, .05, [
			0,
			0,
			0
		], 2.3);
		for (let r of sidesLR) t.box([
			r * .358,
			.378,
			-.02
		], [
			.267,
			.284,
			.318
		], n, .26, [
			.11,
			0,
			-r * .16
		]).box([
			r * .374,
			.443,
			-.012
		], [
			.258,
			.083,
			.328
		], s, .11, [
			.11,
			0,
			-r * .16
		]).box([
			r * .356,
			.278,
			-.173
		], [
			.218,
			.22,
			.381
		], se, .23, [
			-.42,
			0,
			r * .1
		]).box([
			r * .337,
			.291,
			-.32
		], [
			.236,
			.193,
			.235
		], n, .22, [
			-.3,
			0,
			0
		]).box([
			r * .291,
			.331,
			-.437
		], [
			.177,
			.191,
			.227
		], ue, .17).box([
			r * .282,
			.151,
			.11
		], [
			.123,
			.162,
			.185
		], ee, .11), t.box([
			.137 * r,
			.358,
			-.26
		], [
			.241,
			.049,
			.018
		], s, .072, [
			0,
			0,
			-r * .267
		]), (i === 4 || i === 5) && t.tube([
			r * .225,
			.297,
			.285
		], .067, .37, i === 4 ? qe : Oe, [
			0,
			0,
			0
		], .064, 7), t.box([
			.173 * r,
			.348,
			.339
		], [
			.052,
			.196,
			.063
		], Oe, .15).box([
			.237 * r,
			.241,
			.326
		], [
			.08,
			.174,
			.042
		], se, .11).box([
			.424 * r,
			.346,
			.121
		], [
			.141,
			.064,
			.09
		], ue, .109), e && t.box([
			r * .099,
			.456,
			.321
		], [
			.235,
			.055,
			.032
		], te, 0, [
			.11,
			0,
			r * .44
		]).box([
			r * .026,
			.117,
			.277
		], [
			.097,
			.083,
			.06
		], te, .124).bar([
			r * .246,
			.212,
			.27
		], [
			r * .246,
			.439,
			.319
		], .045, ee, .045).box([
			r * .462,
			.411,
			.009
		], [
			.122,
			.201,
			.329
		], zn, .16, [
			.058,
			0,
			-r * .15
		]).box([
			r * .396,
			.55,
			.027
		], [
			.194,
			.05,
			.21
		], te, .09);
		return i === 3 && t.box([
			0,
			.31,
			.364
		], [
			.055,
			.216,
			.023
		], ae).box([
			0,
			.31,
			.35
		], [
			.221,
			.055,
			.034
		], ae), t.done();
	}
	function Cg(i = false) {
		let e = new W(true), t = i ? xi : zn;
		return e.box([
			0,
			-.094,
			.005
		], [
			.214,
			.229,
			.232
		], se, .146).box([
			0,
			-.261,
			-.047
		], [
			.258,
			.209,
			.375
		], ue, .154).box([
			0,
			-.257,
			-.088
		], [
			.266,
			.106,
			.339
		], t, .149).box([
			0,
			-.089,
			-.089
		], [
			.23,
			.182,
			.172
		], i ? Xt : la, .18).box([
			0,
			-.226,
			.105
		], [
			.191,
			.067,
			.05
		], i ? qe : Le, 0, [
			0,
			0,
			0
		], 1.8), e.done();
	}
	function xM(i, e = false) {
		let t = new W(), n = weaponAudioProfiles[i].tint, s = i === "nova" || i === "gatling", r = i === "rail" || i === "glacier" ? 1.29 : .88;
		t.box([
			0,
			0,
			-.23
		], [
			s ? .348 : .222,
			s ? .325 : .234,
			r * .68
		], se, .14).box([
			0,
			.09,
			-.224
		], [
			.213,
			.127,
			r * .602
		], Oe, .116).box([
			0,
			.125,
			-.218
		], [
			.105,
			.076,
			r * .51
		], n, .127, [
			0,
			0,
			0
		], 1.67);
		t.box([
			0,
			.058,
			.116
		], [
			.252,
			.232,
			.207
		], ue, .148).box([
			0,
			.056,
			.211
		], [
			.185,
			.136,
			.047
		], ee, .11).box([
			0,
			.073,
			.238
		], [
			.133,
			.032,
			.02
		], n, .01, [
			0,
			0,
			0
		], 1.63).box([
			0,
			.174,
			.086
		], [
			.134,
			.097,
			.294
		], ee, .148);
		for (let a of sidesLR) {
			let o = s ? .181 : .112;
			t.box([
				o * a,
				.009,
				-.238
			], [
				.026,
				.129,
				.373
			], ee, .11).box([
				o * a,
				.004,
				-.055
			], [
				.033,
				.173,
				.09
			], Oe, .094);
			for (let c = 0; c < 3; c++) t.box([
				(o + .017) * a,
				.008,
				-.18 - c * .073
			], [
				.024,
				.081,
				.032
			], n, .06, [
				.29,
				0,
				0
			], 1.71);
		}
		if (e) {
			t.box([
				0,
				-.223,
				.012
			], [
				.129,
				.388,
				.132
			], ue, .086, [
				-.22,
				0,
				0
			]).box([
				0,
				-.384,
				.057
			], [
				.158,
				.096,
				.171
			], ee, .09).box([
				0,
				-.166,
				-.238
			], [
				.163,
				.186,
				.157
			], ee, .1, [
				.193,
				0,
				0
			]).box([
				0,
				-.282,
				-.267
			], [
				.186,
				.117,
				.201
			], n, .115, [
				.193,
				0,
				0
			]).box([
				0,
				.076,
				.31
			], [
				.132,
				.12,
				.243
			], Oe, .085).box([
				0,
				.01,
				.491
			], [
				.188,
				.224,
				.198
			], se, .089);
			for (let a of sidesLR) t.box([
				a * .131,
				-.045,
				-.111
			], [
				.024,
				.091,
				.19
			], n, .12, [
				0,
				0,
				0
			], 1.36);
			(i === "rifle" || i === "rail" || i === "glacier") && t.tube([
				0,
				.281,
				-.21
			], .086, .32, se, upAxis, .083).tube([
				0,
				.281,
				-.392
			], .085, .052, n, upAxis, .07, 10, 1.86);
		}
		if (i === "gatling") {
			for (let a = 0; a < 5; a++) {
				let o = a * 1.2566;
				t.tube([
					.123 * sinFn(o),
					.123 * cosFn4(o),
					-.723
				], .067, .612, ee, upAxis, .057, 7).tube([
					.123 * sinFn(o),
					.123 * cosFn4(o),
					-1.038
				], .036, .062, n, upAxis, .036, 6, 2);
			}
			t.tube([
				0,
				0,
				-.87
			], .196, .112, Oe, upAxis, .191, 10).tube([
				0,
				0,
				-.592
			], .204, .057, n, upAxis, .204, 10);
		} else if (i === "rail" || i === "prism" || i === "glacier") {
			for (let a of sidesLR) t.box([
				a * .087,
				.048,
				-.61
			], [
				.086,
				.147,
				r
			], ee, .111).box([
				a * .064,
				.055,
				-.757
			], [
				.036,
				.1,
				r * .744
			], n, .076, [
				0,
				0,
				0
			], 3);
			t.box([
				0,
				0,
				-.761
			], [
				.231,
				.142,
				.16
			], rn, .162);
		} else if (i === "arc" || i === "seeker") {
			for (let a = 0; a < 4; a++) t.hoop([
				0,
				.077,
				-.337 - a * .123
			], .173 - a * .013, .043, a % 2 ? n : ae, [
				0,
				0,
				0
			], 1.4, 9);
			t.ball([
				0,
				.053,
				-.737
			], [
				.12,
				.125,
				.232
			], n, [
				0,
				0,
				0
			], 2.08);
		} else {
			let a = s ? .189 : i === "scatter" ? .156 : .104;
			t.tube([
				0,
				.024,
				-.63
			], a, .564, ee, upAxis, a, 8).tube([
				0,
				.024,
				-.85
			], a * 1.33, .152, i === "scatter" ? qe : Oe, upAxis, a * 1.33, 8).tube([
				0,
				.024,
				-.925
			], a * .9, .048, n, upAxis, a * .9, 8, 2.3);
			i === "scatter" && t.box([
				0,
				.147,
				-.388
			], [
				.336,
				.127,
				.706
			], qe, .18);
			i === "rifle" && t.box([
				0,
				.122,
				-.533
			], [
				.176,
				.123,
				.565
			], ee, .158).box([
				0,
				.201,
				-.281
			], [
				.112,
				.077,
				.142
			], te, .1);
			s && t.hoop([
				0,
				0,
				-.618
			], .216, .043, n);
		}
		return t.done();
	}
	function gM() {
		let i = new W();
		return i.fin([
			[
				-.22,
				.037,
				0
			],
			[
				.135,
				.04,
				0
			],
			[
				-.137,
				.014,
				.496
			],
			[
				-.57,
				.144,
				.744
			],
			[
				-.338,
				.074,
				.413
			]
		], 16065821, [
			0,
			.044,
			0
		]), i.fin([
			[
				-.449,
				.117,
				.572
			],
			[
				-.138,
				.018,
				.496
			],
			[
				-.383,
				.217,
				.906
			],
			[
				-.914,
				.102,
				1.103
			],
			[
				-.621,
				.143,
				.862
			]
		], 16727574, [
			0,
			.033,
			0
		]), i.fin([
			[
				-.219,
				.018,
				0
			],
			[
				-.109,
				.04,
				.046
			],
			[
				-.388,
				.08,
				.537
			],
			[
				-.646,
				-.003,
				.507
			]
		], 13443893, [
			0,
			.022,
			0
		]), i.bar([
			-.082,
			.096,
			.042
		], [
			-.493,
			.173,
			.792
		], .028, 16740897, .008, 5), i.done();
	}
	function bM(i, e) {
		let t = new W();
		if (i === "dash") for (let n of sidesLR) t.fin([
			[
				.21 * n,
				0,
				.3
			],
			[
				.605 * n,
				.29,
				.5
			],
			[
				.24 * n,
				.3,
				.39
			]
		], e, [
			0,
			.076,
			0
		]);
		else for (let n of sidesLR) t.box([
			n * .425,
			.411,
			.036
		], [
			i === "plate" ? .366 : .288,
			.264,
			.39
		], i === "plate" ? Oe : e, .185, [
			.1,
			0,
			n * -.21
		]).box([
			n * .46,
			.4,
			.229
		], [
			.226,
			.169,
			.074
		], se, .12).box([
			n * .483,
			.529,
			.014
		], [
			.118,
			.042,
			.381
		], ee, .11).box([
			n * .411,
			.435,
			.232
		], [
			.148,
			.11,
			.049
		], e, .13, [
			0,
			0,
			0
		], 2.1);
		return t.tube([
			0,
			.321,
			.384
		], .152, .13, se, upAxis, .166, 8).tube([
			0,
			.321,
			.453
		], .107, .05, e, upAxis, .103, 8, 1.9), t.done();
	}
	function vM(i, e) {
		let t = new W();
		return t.box([
			0,
			0,
			0
		], [
			.363,
			.346,
			.536
		], se, .162), t.box([
			0,
			.086,
			-.024
		], [
			.385,
			.19,
			.499
		], ae, .121), t.box([
			0,
			.11,
			0
		], [
			.396,
			.135,
			.173
		], e, .109, [
			0,
			0,
			0
		], 1.5), i === "tesla" || i === "disk" ? (t.hoop([
			0,
			.113,
			-.28
		], .225, .062, e, i === "disk" ? [
			Be,
			0,
			0
		] : [
			0,
			0,
			0
		], 2), t.ball([
			0,
			.109,
			-.279
		], [
			.122,
			.124,
			.194
		], e, [
			0,
			0,
			0
		], 1.72)) : t.tube([
			0,
			0,
			-.331
		], .144, .412, ee, upAxis, .134, 8).tube([
			0,
			0,
			-.557
		], .106, .069, e, upAxis, .079, 8, 2).box([
			0,
			0,
			.266
		], [
			.255,
			.132,
			.042
		], e, .19, [
			0,
			0,
			0
		], 1.76), t.done();
	}
	function yM(i) {
		let e = new W(i !== "elite"), t = i === "guard" ? 10890562 : i === "elite" ? 13976597 : xi;
		if (i === "skitter") {
			e.box([
				0,
				.261,
				-.096
			], [
				.792,
				.389,
				.865
			], Xt, .25).box([
				0,
				.329,
				.291
			], [
				.54,
				.331,
				.329
			], se, .23).box([
				0,
				.363,
				.433
			], [
				.416,
				.122,
				.102
			], te, .114, [
				0,
				0,
				0
			], 3.8).box([
				0,
				.468,
				-.036
			], [
				.41,
				.092,
				.483
			], qe, .24);
			for (let s of sidesLR) for (let r = -1; r < 2; r++) e.bar([
				.31 * s,
				.28,
				r * .21
			], [
				.513 * s,
				.35,
				r * .34
			], .065, se).bar([
				.513 * s,
				.35,
				r * .34
			], [
				.674 * s,
				0,
				r * .4
			], .088, 16737060, .041);
			return e.done();
		}
		if (i === "drone") {
			e.ball([
				0,
				0,
				0
			], [
				.414,
				.331,
				.442
			], Xt).box([
				0,
				.041,
				.306
			], [
				.583,
				.271,
				.223
			], ue, .211).box([
				0,
				.033,
				.429
			], [
				.434,
				.096,
				.064
			], 16763429, .1, [
				0,
				0,
				0
			], 3.56);
			for (let s of sidesLR) e.fin([
				[
					.158 * s,
					.031,
					.221
				],
				[
					.961 * s,
					.081,
					-.197
				],
				[
					.912 * s,
					.037,
					-.316
				],
				[
					.13 * s,
					.05,
					-.27
				]
			], se, [
				0,
				.123,
				0
			]).tube([
				.674 * s,
				.041,
				-.022
			], .214, .316, qe, [
				0,
				0,
				0
			], .19, 8).tube([
				.674 * s,
				-.141,
				-.022
			], .164, .092, te, [
				0,
				0,
				0
			], .109, 8, 2.5);
			return e.done();
		}
		let n = i === "tank" || i === "elite";
		e.box([
			0,
			.095,
			0
		], [
			.48,
			.27,
			.438
		], se, .15).box([
			0,
			.352,
			0
		], [
			.683,
			.474,
			.477
		], t, .195).box([
			0,
			.352,
			.197
		], [
			.49,
			.298,
			.163
		], ue, .178).tube([
			0,
			.397,
			.293
		], .117, .069, qe, upAxis, .104, 8, 3).box([
			0,
			.701,
			-.016
		], [
			.662,
			.543,
			.58
		], ue, .25).box([
			0,
			.846,
			-.025
		], [
			.748,
			.397,
			.612
		], i === "tank" ? ee : Xt, .217).box([
			0,
			.736,
			.281
		], [
			.624,
			.19,
			.114
		], ue, .18).box([
			0,
			.548,
			.236
		], [
			.397,
			.151,
			.147
		], t, .123).box([
			0,
			.972,
			-.052
		], [
			.103,
			.16,
			.576
		], qe, .12).box([
			0,
			.683,
			.354
		], [
			.26,
			.053,
			.046
		], xi, .139).box([
			0,
			.944,
			.29
		], [
			.197,
			.111,
			.05
		], se, .164);
		for (let s of sidesLR) e.box([
			.159 * s,
			.73,
			.343
		], [
			.257,
			.087,
			.07
		], te, .12, [
			0,
			0,
			s * .194
		], 4).box([
			.355 * s,
			.715,
			-.009
		], [
			.104,
			.344,
			.431
		], t, .163).box([
			.422 * s,
			.461,
			.013
		], [
			.25,
			.279,
			.297
		], Xt, .18, [
			.21,
			0,
			s * .12
		]).box([
			.445 * s,
			.23,
			.12
		], [
			.193,
			.362,
			.211
		], ue, .155, [
			-.147,
			0,
			.141 * s
		]).box([
			.457 * s,
			.158,
			.291
		], [
			.274,
			.242,
			.298
		], t, .17), e.box([
			.32 * s,
			.865,
			.166
		], [
			.176,
			.249,
			.228
		], xi, .125, [
			.074,
			0,
			.307 * s
		]).box([
			.143 * s,
			.519,
			.289
		], [
			.267,
			.049,
			.052
		], qe, .07, [
			0,
			0,
			-s * .24
		]).box([
			.167 * s,
			.982,
			.023
		], [
			.036,
			.135,
			.465
		], se, .099), n && e.box([
			s * .516,
			.494,
			.036
		], [
			.393,
			.516,
			.748
		], ee, .136, [
			-.17,
			0,
			s * .156
		]).box([
			s * .54,
			.502,
			.178
		], [
			.391,
			.376,
			.622
		], Xt, .149).box([
			s * .547,
			.55,
			.492
		], [
			.208,
			.12,
			.044
		], te, .12, [
			0,
			0,
			0
		], 1.94).tube([
			s * .236,
			.655,
			-.297
		], .091, .806, qe);
		if (i === "guard" && e.box([
			-.314,
			.343,
			.573
		], [
			.94,
			1.16,
			.165
		], se, .08, [
			.07,
			-.14,
			.02
		]).box([
			-.314,
			.342,
			.648
		], [
			.811,
			.97,
			.132
		], Xt, .08, [
			.07,
			-.14,
			.02
		]).box([
			-.314,
			.58,
			.746
		], [
			.67,
			.092,
			.052
		], te, .03, [
			0,
			0,
			0
		], 2.2), i === "elite") {
			for (let s of sidesLR) e.bar([
				s * .244,
				.892,
				.101
			], [
				s * .448,
				1.324,
				-.027
			], .134, te, .016, 8);
			e.box([
				0,
				.836,
				.34
			], [
				.227,
				.292,
				.088
			], qe, .135);
		}
		return e.done();
	}
	function _M() {
		let i = new W();
		i.box([
			0,
			.38,
			0
		], [
			1.65,
			.774,
			.782
		], se, .118).box([
			0,
			.494,
			.382
		], [
			1.56,
			.53,
			.072
		], Xt, .076).box([
			0,
			.825,
			0
		], [
			1.681,
			.125,
			.774
		], qe, .075);
		for (let e = -2; e <= 2; e++) i.box([
			e * .28,
			.477,
			.426
		], [
			.143,
			.481,
			.03
		], ae, .024, [
			0,
			0,
			-.42
		]);
		for (let e of sidesLR) i.box([
			.67 * e,
			.914,
			0
		], [
			.279,
			.148,
			.492
		], 16718602, .14, [
			0,
			0,
			0
		], 3);
		return i.done();
	}
	function MM() {
		let i = new W();
		i.box([
			0,
			.648,
			0
		], [
			1.42,
			1.286,
			1.16
		], te, .088).box([
			0,
			.653,
			0
		], [
			1.46,
			1.027,
			1.192
		], 15111180, .08).box([
			0,
			1.122,
			0
		], [
			1.5,
			.18,
			1.24
		], te, .1).box([
			0,
			.662,
			.6
		], [
			.733,
			.7,
			.053
		], se, .173).box([
			0,
			.662,
			.639
		], [
			.19,
			.519,
			.041
		], Le, 0, [
			0,
			0,
			0
		], 2).box([
			0,
			.662,
			.639
		], [
			.523,
			.187,
			.04
		], Le, 0, [
			0,
			0,
			0
		], 2);
		for (let e of sidesLR) i.box([
			.543 * e,
			.669,
			0
		], [
			.132,
			1.371,
			1.224
		], se, .066);
		return i.done();
	}
	function wM() {
		let i = new W();
		i.box([
			0,
			.59,
			0
		], [
			2.35,
			1.12,
			1.58
		], 7810835, .13).box([
			0,
			.62,
			0
		], [
			2.39,
			.72,
			1.62
		], 12407829, .09).box([
			0,
			.12,
			0
		], [
			2.46,
			.24,
			1.69
		], te, .07).box([
			0,
			1.28,
			0
		], [
			2.42,
			.58,
			1.67
		], te, .15).box([
			0,
			1.51,
			0
		], [
			2.1,
			.35,
			1.36
		], 16751905, .15).box([
			0,
			1.082,
			0
		], [
			2.5,
			.123,
			1.73
		], 16772982, .05, [
			0,
			0,
			0
		], 2);
		for (let e of sidesLR) i.box([
			e * .865,
			.86,
			0
		], [
			.265,
			1.74,
			1.77
		], se, .095).box([
			e * .865,
			.88,
			0
		], [
			.125,
			1.755,
			1.79
		], te, .04).box([
			e * .865,
			.61,
			.909
		], [
			.098,
			.098,
			.05
		], ae);
		return i.box([
			0,
			1,
			.88
		], [
			.72,
			.69,
			.17
		], se, .1).box([
			0,
			1,
			.994
		], [
			.41,
			.41,
			.08
		], te, .04, [
			0,
			0,
			.785
		]).box([
			0,
			1,
			1.052
		], [
			.235,
			.235,
			.06
		], 16777134, .03, [
			0,
			0,
			.785
		], 2), i.done();
	}
	function SM(i) {
		let e = new W(), t = [
			qe,
			Xt,
			9710835,
			16728096,
			9913616
		][i], n = [
			16767769,
			16725537,
			15815935,
			qe,
			16202484
		][i];
		e.box([
			0,
			2.07,
			0
		], [
			3.96,
			2.641,
			2.811
		], ue, .21).box([
			0,
			2.642,
			-.328
		], [
			4.275,
			2,
			2.39
		], t, .172).box([
			0,
			3.199,
			.28
		], [
			3.567,
			1.375,
			2.281
		], ee, .211).box([
			0,
			3.74,
			.221
		], [
			2.711,
			.641,
			1.811
		], t, .161).tube([
			0,
			2.121,
			1.338
		], 1.162, .457, ee, upAxis, 1.08, 12).tube([
			0,
			2.121,
			1.564
		], .934, .238, ue, upAxis, .91, 12).hoop([
			0,
			2.121,
			1.705
		], .771, .082, n, [
			0,
			0,
			0
		], 2.32).tube([
			0,
			2.121,
			1.763
		], .634, .247, t, upAxis, .48, 10).ball([
			0,
			2.121,
			1.896
		], [
			.461,
			.453,
			.264
		], n, [
			0,
			0,
			0
		], 3.92);
		for (let s of sidesLR) {
			e.box([
				s * 1.18,
				3.25,
				1.314
			], [
				1.15,
				.236,
				.237
			], ue, .121, [
				0,
				0,
				.233 * s
			]).box([
				s * 1.18,
				3.25,
				1.449
			], [
				.88,
				.131,
				.048
			], n, .12, [
				0,
				0,
				.233 * s
			], 3.18).box([
				s * 1.541,
				1.867,
				1.176
			], [
				.973,
				1.321,
				.69
			], t, .173, [
				0,
				0,
				.235 * s
			]).box([
				s * 1.632,
				1.88,
				1.61
			], [
				.731,
				.875,
				.437
			], se, .083, [
				0,
				0,
				.235 * s
			]);
			for (let r = -1; r < 2; r++) e.box([
				s * (1.62 - r * .041),
				1.894 + r * .18,
				1.852
			], [
				.493,
				.065,
				.045
			], n, 0, [
				0,
				0,
				.235 * s
			], 1.526);
			e.box([
				s * 1.66,
				3.21,
				.359
			], [
				.49,
				.669,
				1.71
			], se, .112, [
				0,
				0,
				s * .203
			]).box([
				s * 1.36,
				3.6,
				.938
			], [
				.578,
				.477,
				.607
			], t, .139, [
				.089,
				.21 * s,
				0
			]).box([
				s * 1.32,
				3.65,
				1.227
			], [
				.314,
				.177,
				.17
			], te, .158).bar([
				s * 1.8,
				1.377,
				.583
			], [
				s * 2.65,
				2.07,
				.91
			], .212, ee, .247);
			for (let r = 0; r < 5; r++) {
				let a = s * (.225 + r * .28);
				e.box([
					a,
					3.818,
					.032
				], [
					.173,
					.508,
					1.16
				], se, .114, [
					.28,
					0,
					0
				]).box([
					a,
					4.097,
					.03
				], [
					.059,
					.096,
					.78
				], n, .115, [
					.28,
					0,
					0
				], 2.13);
			}
			for (let r = 0; r < 8; r++) {
				let a = r * Math.PI / 8 + .155;
				e.box([
					s * 1.114 * sinFn(a),
					2.121 + 1.114 * cosFn4(a),
					1.638
				], [
					.289,
					.217,
					.21
				], r % 2 ? te : Oe, .175, [
					0,
					0,
					-s * a
				]).tube([
					s * .923 * sinFn(a),
					2.121 + .923 * cosFn4(a),
					1.791
				], .048, .072, ae, upAxis, .049, 6);
			}
			if (i === 0 || i === 3) {
				e.box([
					s * 2.134,
					2.72,
					-.519
				], [
					1.132,
					1.58,
					2.586
				], ee, .133).box([
					s * 2.134,
					3.482,
					-.69
				], [
					1.22,
					.574,
					1.823
				], t, .12).bar([
					s * .91,
					3.77,
					0
				], [
					s * 1.65,
					4.91,
					-.644
				], .352, te, .052, 6);
				for (let r = -1; r < 2; r++) {
					let a = 2.223 + r * .169, o = r * 1.46;
					e.bar([
						s * 1.586,
						1.61,
						o * .61
					], [
						a * s,
						2.382,
						o
					], .338, se, .45).bar([
						a * s,
						2.382,
						o
					], [
						s * (a + 1.078),
						.344,
						o * 1.449
					], .416, t, .158).ball([
						a * s,
						2.382,
						o
					], [
						.515,
						.517,
						.52
					], t).tube([
						s * (a + 1.078),
						.236,
						o * 1.449
					], .267, .59, ue, [
						0,
						0,
						0
					], .16);
				}
			} else if (i === 1) {
				e.box([
					s * 1.057,
					.814,
					-.438
				], [
					1.334,
					1.765,
					2.492
				], se, .152).box([
					s * 1.057,
					.56,
					.744
				], [
					1.366,
					1.015,
					1.657
				], t, .133).box([
					s * 2.221,
					2.682,
					0
				], [
					1.435,
					1.763,
					2.695
				], t, .165).tube([
					s * 2.221,
					2.819,
					1.194
				], .64, .762, ee, upAxis, .632, 10).tube([
					s * 2.221,
					2.819,
					1.589
				], .496, .144, ue, upAxis, .496, 10);
				for (let r = 0; r < 5; r++) e.tube([
					s * 2.221 + .288 * sinFn(r * 1.2566),
					2.819 + .288 * cosFn4(r * 1.2566),
					1.694
				], .111, .148, n, upAxis, .11, 8, 2);
			} else e.fin([
				[
					s * .822,
					2.5,
					.481
				],
				[
					s * 4.33,
					2.717,
					-.254
				],
				[
					s * 4.953,
					3.766,
					-1.72
				],
				[
					s * 1.28,
					2.794,
					-.94
				]
			], t, [
				0,
				.582,
				0
			]).tube([
				s * 3.471,
				2.14,
				-.49
			], .893, 1.033, ee, [
				0,
				0,
				0
			], .947).tube([
				s * 3.471,
				1.56,
				-.49
			], .721, .213, n, [
				0,
				0,
				0
			], .739, 8, 2).hoop([
				s * 3.471,
				2.951,
				-.49
			], .983, .137, n, [
				Be,
				0,
				0
			], 2).bar([
				s * 1.932,
				2.799,
				-.324
			], [
				s * 2.561,
				4.561,
				-1.301
			], .227, t, .064);
			if (i === 4) for (let r = 0; r < 4; r++) {
				let a = r * .529 + .48;
				e.bar([
					0,
					2.41,
					0
				], [
					s * 3 * sinFn(a),
					2.41 + 3 * cosFn4(a),
					0
				], .228, se).ball([
					s * 3 * sinFn(a),
					2.41 + 3 * cosFn4(a),
					0
				], [
					.451,
					.451,
					.451
				], 16726253, [
					0,
					0,
					0
				], 1.6);
			}
		}
		if (i === 3) for (let s = -1; s <= 1; s++) e.bar([
			.59 * s,
			3.96,
			0
		], [
			.923 * s,
			5.26,
			-.223
		], .497, qe, .01, 5);
		return e.done();
	}
	function TM() {
		let i = new W();
		i.box([
			0,
			0,
			0
		], [
			1.125,
			1.272,
			1.932
		], Xt, .19).box([
			0,
			0,
			.413
		], [
			1.27,
			1.352,
			.36
		], ee, .089);
		for (let e of sidesLR) i.fin([
			[
				.21 * e,
				.23,
				.521
			],
			[
				.751 * e,
				.173,
				.482
			],
			[
				.91 * e,
				.19,
				1.223
			],
			[
				.365 * e,
				.165,
				2.29
			],
			[
				.284 * e,
				.136,
				1.119
			]
		], qe, [
			0,
			-.66,
			0
		]);
		return i.tube([
			0,
			.022,
			.94
		], .368, .291, ue, upAxis, .352).tube([
			0,
			.022,
			1.142
		], .266, .179, te, upAxis, .22, 8, 2.5), i.done();
	}
	function AM() {
		let i = new W();
		i.box([
			0,
			0,
			.021
		], [
			1.52,
			1.741,
			1.33
		], se, .173).box([
			0,
			0,
			.562
		], [
			1.535,
			1.492,
			.485
		], xi, .152).tube([
			0,
			0,
			.81
		], .729, .306, ue, upAxis, .728, 12).hoop([
			0,
			0,
			.975
		], .659, .065, te, [
			0,
			0,
			0
		], 2).tube([
			0,
			0,
			.984
		], .512, .091, qe, upAxis, .441, 12).ball([
			0,
			0,
			1.034
		], [
			.388,
			.391,
			.146
		], te, [
			0,
			0,
			0
		], 2.34);
		for (let e of sidesLR) i.box([
			e * .786,
			0,
			.271
		], [
			.263,
			1.298,
			.996
		], Xt, .148), i.box([
			e * .874,
			0,
			.697
		], [
			.148,
			.83,
			.177
		], te, .072, [
			0,
			0,
			0
		], 1.92), i.box([
			0,
			e * .679,
			.351
		], [
			1.23,
			.27,
			.91
		], ee, .143), i.box([
			0,
			e * .829,
			.421
		], [
			.774,
			.11,
			.639
		], Xt, .11);
		return i.done();
	}
	function EM() {
		let i = new W();
		i.box([
			0,
			.08,
			.058
		], [
			.837,
			.691,
			3.592
		], Oe, .217).bar([
			0,
			.063,
			-1.37
		], [
			0,
			.073,
			-3.24
		], .42, ae, .042, 8).ball([
			0,
			.423,
			-.95
		], [
			.331,
			.255,
			.873
		], 282747).tube([
			0,
			.15,
			1.561
		], .474, .803, ee, upAxis, .43, 10).tube([
			0,
			.15,
			1.988
		], .361, .117, Le, upAxis, .37, 10, 2.96);
		for (let e of sidesLR) i.fin([
			[
				.226 * e,
				.12,
				-1.69
			],
			[
				3.716 * e,
				.07,
				1.029
			],
			[
				3.583 * e,
				.13,
				1.417
			],
			[
				.196 * e,
				.19,
				1.118
			]
		], la, [
			0,
			.182,
			0
		]).fin([
			[
				1.338 * e,
				.32,
				-.704
			],
			[
				3.03 * e,
				.286,
				.589
			],
			[
				2.612 * e,
				.308,
				.821
			],
			[
				1.121 * e,
				.338,
				-.484
			]
		], ae, [
			0,
			.031,
			0
		]).fin([
			[
				2.776 * e,
				.32,
				.325
			],
			[
				3.623 * e,
				.282,
				1.008
			],
			[
				3.583 * e,
				.33,
				1.419
			],
			[
				3.064 * e,
				.33,
				1.344
			]
		], te, [
			0,
			.043,
			0
		]).tube([
			e * .578,
			.18,
			.702
		], .301, 2.653, ee, upAxis, .237, 8).tube([
			e * .578,
			.19,
			2.048
		], .223, .178, Le, upAxis, .261, 8, 2.41).box([
			e * .728,
			.572,
			1.392
		], [
			.107,
			.72,
			1.004
		], la, .096, [
			.4,
			0,
			-e * .418
		]).bar([
			e * .752,
			.72,
			1.213
		], [
			e * .878,
			.93,
			1.964
		], .059, te, .069).tube([
			e * 1.651,
			.052,
			.455
		], .148, 1.591, ae, upAxis, .197, 8);
		return i.done();
	}
	function kM(i = false) {
		let e = new W(i);
		for (let t of sidesLR) e.box([
			t * .69,
			0,
			0
		], [
			1.29,
			.042,
			.118
		], se, .148).box([
			t * 1.152,
			0,
			0
		], [
			.221,
			.057,
			.141
		], te, .15);
		return e.tube([
			0,
			0,
			0
		], .108, .142, ae).done();
	}
	function RM(i) {
		let e = new W(), t = i === "titan" ? ji : rn;
		return i === "wolf" ? e.bar([
			0,
			0,
			0
		], [
			0,
			-.288,
			-.09
		], .146, se, .111).bar([
			0,
			-.282,
			-.09
		], [
			0,
			-.58,
			0
		], .115, ee, .094).box([
			0,
			-.594,
			-.019
		], [
			.23,
			.16,
			.307
		], qe, .121).tube([
			0,
			-.281,
			-.084
		], .107, .245, te, [
			0,
			0,
			Be
		], .107, 8) : e.box([
			0,
			-.323,
			0
		], [
			.484,
			.711,
			.51
		], se, .123, [
			-.094,
			0,
			0
		]).box([
			0,
			-.614,
			.024
		], [
			.552,
			.366,
			.589
		], t, .154).box([
			0,
			-.778,
			-.136
		], [
			.541,
			.286,
			.721
		], Oe, .149).box([
			0,
			-.824,
			-.115
		], [
			.561,
			.192,
			.794
		], ue, .12).box([
			0,
			-.625,
			.317
		], [
			.316,
			.081,
			.034
		], Le, .11, [
			0,
			0,
			0
		], 2.1), e.done();
	}
	function Pg() {
		let i = new W();
		return i.fin([
			[
				0,
				.02,
				-.386
			],
			[
				.682,
				.136,
				-.751
			],
			[
				1.816,
				.458,
				-.113
			],
			[
				1.41,
				.313,
				.579
			],
			[
				.625,
				.016,
				.831
			]
		], Xt, [
			0,
			.099,
			0
		]).bar([
			0,
			.067,
			-.387
		], [
			1.816,
			.472,
			-.103
		], .118, te, .039).bar([
			.064,
			.179,
			-.222
		], [
			1.54,
			.404,
			.457
		], .058, qe, .068).fin([
			[
				.562,
				.276,
				-.487
			],
			[
				1.562,
				.495,
				-.126
			],
			[
				.832,
				.253,
				.279
			]
		], te, [
			0,
			.022,
			0
		]).bar([
			.361,
			.151,
			-.087
		], [
			.84,
			.217,
			.691
		], .063, 8068658, .027, 6).bar([
			.532,
			.267,
			-.399
		], [
			1.713,
			.551,
			-.152
		], .027, 16774038, .014, 6, 1.76).fin([
			[
				.684,
				.079,
				.363
			],
			[
				1.214,
				.323,
				.502
			],
			[
				.975,
				.103,
				1.11
			]
		], qe, [
			0,
			.051,
			0
		]).fin([
			[
				.134,
				.024,
				.193
			],
			[
				.631,
				.086,
				.537
			],
			[
				.528,
				-.081,
				1.02
			]
		], Xt, [
			0,
			.044,
			0
		]), i.done();
	}
	function Ig(i, e = false) {
		let t = new W(e, .059);
		if (i === "wolf") {
			t.box([
				0,
				.553,
				0
			], [
				.544,
				.561,
				1.024
			], se, .2).box([
				0,
				.758,
				0
			], [
				.631,
				.336,
				.71
			], qe, .111).box([
				0,
				.824,
				-.651
			], [
				.612,
				.641,
				.613
			], Oe, .19, [
				-.117,
				0,
				0
			]).box([
				0,
				.732,
				-.957
			], [
				.47,
				.314,
				.361
			], se, .16).box([
				0,
				.951,
				-.917
			], [
				.641,
				.126,
				.116
			], qe, .111, [
				0,
				0,
				0
			], 2).bar([
				0,
				.6,
				.41
			], [
				0,
				1.051,
				.976
			], .084, te, .051);
			for (let n of sidesLR) {
				t.bar([
					n * .214,
					1.05,
					-.586
				], [
					n * .244,
					1.409,
					-.396
				], .141, qe, .023, 5).box([
					n * .306,
					.685,
					.017
				], [
					.112,
					.149,
					.453
				], te, .161);
				t.box([
					n * .263,
					.562,
					-.264
				], [
					.191,
					.338,
					.362
				], Oe, .121).tube([
					n * .311,
					.977,
					-.665
				], .124, .083, ee, [
					0,
					0,
					Be
				], .11, 10).tube([
					n * .357,
					.977,
					-.665
				], .078, .018, Le, [
					0,
					0,
					Be
				], .068, 9, 2.12).box([
					n * .322,
					.783,
					.26
				], [
					.081,
					.116,
					.336
				], se, .122, [
					-.16,
					0,
					0
				]).box([
					n * .359,
					.792,
					.289
				], [
					.025,
					.049,
					.18
				], Le, .141, [
					0,
					0,
					0
				], 1.7).box([
					n * .166,
					.654,
					-1.09
				], [
					.056,
					.127,
					.041
				], ae, .082, [
					.2,
					0,
					0
				]).bar([
					n * .145,
					.821,
					.303
				], [
					n * .163,
					.933,
					.52
				], .087, ee, .075, 7);
				for (let s = 0; s < 3; s++) t.box([
					n * .139,
					.926,
					-.19 + s * .151
				], [
					.162,
					.041,
					.048
				], se, .13);
			}
		} else if (i === "titan" || i === "warden") {
			let n = i === "titan" ? ji : rn;
			t.tube([
				0,
				1.42,
				-.487
			], .316, .151, ue, upAxis, .321, 12).hoop([
				0,
				1.421,
				-.572
			], .231, .046, n, [
				0,
				0,
				0
			], 1.78).tube([
				0,
				1.421,
				-.592
			], .158, .086, Le, upAxis, .116, 6, 2.2).box([
				0,
				1.97,
				-.38
			], [
				.77,
				.214,
				.093
			], ue, .17).box([
				0,
				1.95,
				-.441
			], [
				.628,
				.097,
				.061
			], Le, .14, [
				0,
				0,
				0
			], 1.85).box([
				0,
				2.309,
				.013
			], [
				.24,
				.165,
				.756
			], i === "titan" ? te : ae, .184).box([
				0,
				1.561,
				.751
			], [
				.156,
				.514,
				.097
			], ee, .121);
			for (let s = 0; s < 4; s++) t.box([
				0,
				1.323 + s * .116,
				.814
			], [
				.164,
				.045,
				.04
			], s === 3 ? Le : ue, .115);
			t.box([
				0,
				1.266,
				0
			], [
				1.212,
				1.14,
				.826
			], ee, .217).box([
				0,
				1.979,
				0
			], [
				.893,
				.764,
				.71
			], n, .14).box([
				0,
				1.91,
				-.33
			], [
				.71,
				.166,
				.108
			], Le, .1, [
				0,
				0,
				0
			], 2.23).box([
				0,
				1.488,
				.471
			], [
				.813,
				.873,
				.425
			], se, .125);
			for (let s of sidesLR) if (t.box([
				s * .227,
				1.469,
				.714
			], [
				.145,
				.586,
				.114
			], n, .148, [
				0,
				0,
				0
			], 2).box([
				s * .361,
				1.347,
				-.375
			], [
				.356,
				.731,
				.182
			], n, .124, [
				0,
				0,
				s * .14
			]).box([
				s * .389,
				1.981,
				0
			], [
				.181,
				.451,
				.418
			], Oe, .147).bar([
				s * .263,
				2.274,
				0
			], [
				s * .452,
				2.566,
				-.14
			], .126, te, .035, 7).tube([
				s * .482,
				1.316,
				.373
			], .171, 1.032, ee, [
				0,
				0,
				0
			], .214, 8).tube([
				s * .482,
				1.784,
				.373
			], .171, .247, n, [
				0,
				0,
				0
			], .19, 8).tube([
				s * .482,
				.811,
				.373
			], .156, .212, Le, [
				0,
				0,
				0
			], .18, 8, 2.38).box([
				s * .705,
				1.624,
				0
			], [
				.665,
				.794,
				.89
			], n, .139, [
				.23,
				0,
				0
			]).box([
				s * .769,
				1.193,
				-.176
			], [
				.491,
				.694,
				.561
			], se, .147).box([
				s * .775,
				.936,
				-.412
			], [
				.53,
				.55,
				.557
			], Oe, .176).box([
				s * .744,
				1.711,
				.456
			], [
				.399,
				.078,
				.076
			], te, .17).box([
				s * .782,
				1.616,
				.453
			], [
				.377,
				.046,
				.086
			], ue, .16).box([
				s * .791,
				1.826,
				-.389
			], [
				.404,
				.125,
				.141
			], ae, .152, [
				.23,
				0,
				0
			]).box([
				s * .791,
				1.677,
				-.422
			], [
				.383,
				.068,
				.119
			], ue, .161, [
				.23,
				0,
				0
			]).tube([
				s * 1.024,
				1.644,
				0
			], .258, .143, se, [
				0,
				0,
				Be
			], .255, 9).tube([
				s * 1.116,
				1.644,
				0
			], .148, .103, Le, [
				0,
				0,
				Be
			], .135, 8, 1.55), i === "warden") t.fin([
				[
					s * .525,
					2,
					.11
				],
				[
					s * .912,
					2.41,
					.39
				],
				[
					s * .956,
					1.7,
					.49
				]
			], Le, [
				0,
				0,
				.122
			], 1.35);
			else for (let r = 0; r < 3; r++) t.box([
				s * (.611 + r * .168),
				.948,
				-.69
			], [
				.137,
				.302,
				.111
			], se, .15);
		} else if (i === "dragon") {
			t.ball([
				0,
				.05,
				0
			], [
				.433,
				.438,
				1.082
			], qe).box([
				0,
				.067,
				-.924
			], [
				.501,
				.647,
				.781
			], Xt, .17).bar([
				0,
				.13,
				.561
			], [
				0,
				-.26,
				1.697
			], .233, qe, .011).box([
				0,
				-.05,
				-1.268
			], [
				.423,
				.251,
				.42
			], 16742438, .209).box([
				0,
				-.181,
				-1.244
			], [
				.399,
				.09,
				.416
			], 4786472, .11).box([
				0,
				-.256,
				-1.261
			], [
				.384,
				.121,
				.398
			], te, .188).bar([
				0,
				-.24,
				1.628
			], [
				0,
				-.085,
				1.955
			], .081, 16772453, .008, 5, 1.81).ball([
				0,
				-.145,
				-.389
			], [
				.371,
				.297,
				.678
			], 16764771);
			for (let n = 0; n < 7; n++) {
				let s = n * .287 - .426, r = .44 - n * n * .019, a = .128 - n * .012;
				t.bar([
					0,
					r,
					s
				], [
					0,
					r + .249,
					s + .193
				], a, 9048612, .015, 5).bar([
					0,
					r + .136,
					s + .099
				], [
					0,
					r + .328,
					s + .179
				], a * .66, 16766522, .005, 5, 1.57);
			}
			for (let n of sidesLR) t.bar([
				n * .155,
				.28,
				-.97
			], [
				n * .291,
				.66,
				-.581
			], .124, te, .033).ball([
				n * .235,
				.12,
				-1.18
			], [
				.102,
				.112,
				.092
			], te, [
				0,
				0,
				0
			], 2).bar([
				n * .179,
				-.181,
				-.025
			], [
				n * .256,
				-.476,
				-.334
			], .087, ee, .035, 7).bar([
				n * .177,
				-.064,
				.388
			], [
				n * .301,
				-.446,
				.452
			], .105, se, .074).box([
				n * .174,
				-.156,
				-1.43
			], [
				.052,
				.162,
				.051
			], ae, .125, [
				.23,
				0,
				0
			]).box([
				n * .112,
				.074,
				-1.401
			], [
				.067,
				.045,
				.093
			], ue, .083).ball([
				n * .268,
				.131,
				-1.232
			], [
				.049,
				.071,
				.047
			], ue).box([
				n * .239,
				.202,
				-1.167
			], [
				.121,
				.074,
				.299
			], 10952214, .168, [
				-.3,
				0,
				0
			]).bar([
				n * .287,
				.062,
				-.589
			], [
				n * .578,
				.234,
				-.108
			], .129, te, .061, 6).bar([
				n * .41,
				.22,
				-.316
			], [
				n * .787,
				.441,
				-.027
			], .064, 16773004, .003, 6, 1.64).fin([
				[
					n * .218,
					.267,
					-.91
				],
				[
					n * .437,
					.396,
					-.463
				],
				[
					n * .213,
					.039,
					-.693
				]
			], qe, [
				0,
				.075,
				0
			]);
		} else {
			let n = i === "chopper";
			t.box([
				0,
				0,
				0
			], [
				.828,
				.763,
				1.628
			], n ? 1747325 : zn, .223).box([
				0,
				.057,
				-.451
			], [
				.821,
				.54,
				1.032
			], ue, .24).box([
				0,
				.148,
				-.583
			], [
				.79,
				.297,
				.796
			], rn, .198).box([
				0,
				0,
				.823
			], [
				.58,
				.353,
				.098
			], Le, .185, [
				0,
				0,
				0
			], 2);
			n && t.bar([
				0,
				.141,
				.591
			], [
				0,
				.369,
				2.122
			], .223, 1356156, .113).box([
				0,
				.53,
				2.026
			], [
				.143,
				.731,
				.291
			], te, .09, [
				.373,
				0,
				0
			]);
			for (let s of sidesLR) t.box([
				s * .656,
				0,
				.046
			], [
				.897,
				.119,
				.407
			], se, .104).tube([
				s * .96,
				0,
				.028
			], .257, .374, ae, [
				0,
				0,
				0
			], .267, 8).tube([
				s * .96,
				-.221,
				.028
			], .179, .15, Nl, [
				0,
				0,
				0
			], .146, 8, 2).tube([
				s * .96,
				.181,
				.028
			], .174, .073, ee, [
				0,
				0,
				0
			], .142, 8).hoop([
				s * .96,
				.115,
				.028
			], .276, .019, n ? te : Nl, upAxis, 1.5).box([
				s * .368,
				.295,
				.101
			], [
				.083,
				.087,
				.736
			], ae, .115).box([
				s * .368,
				.353,
				.18
			], [
				.08,
				.031,
				.289
			], ue, .082).box([
				s * .257,
				.204,
				.718
			], [
				.131,
				.118,
				.25
			], se, .161).box([
				s * .254,
				.202,
				.841
			], [
				.095,
				.076,
				.042
			], n ? 16736792 : Le, .122, [
				0,
				0,
				0
			], 2.25).bar([
				s * .183,
				-.258,
				.382
			], [
				s * .32,
				-.439,
				-.133
			], .051, Oe, .038, 6).bar([
				s * .32,
				-.432,
				-.392
			], [
				s * .32,
				-.429,
				.239
			], .046, se, .055, 7);
		}
		return t.done();
	}
	var piConst = Math.PI;
	function CM() {
		let i = new W();
		i.box([
			0,
			.97,
			.349
		], [
			.715,
			.687,
			.351
		], se, .145).tube([
			0,
			1.052,
			.554
		], .228, .189, ee, upAxis, .214, 12).hoop([
			0,
			1.052,
			.67
		], .179, .04, te, [
			0,
			0,
			0
		], 2.6).tube([
			0,
			1.052,
			.67
		], .117, .1, Le, upAxis, .096, 8, 3.3);
		for (let e of sidesLR) i.box([
			e * .665,
			1.067,
			0
		], [
			.49,
			.534,
			.747
		], se, .143, [
			.14,
			0,
			e * .05
		]).box([
			e * .697,
			1.279,
			.013
		], [
			.548,
			.326,
			.796
		], te, .16, [
			.13,
			0,
			-.19 * e
		]).box([
			e * .681,
			1.221,
			.402
		], [
			.421,
			.126,
			.088
		], ee, .092).box([
			e * .676,
			1.235,
			.457
		], [
			.268,
			.059,
			.025
		], Le, .062, [
			0,
			0,
			0
		], 2.48).box([
			e * .726,
			.799,
			-.226
		], [
			.353,
			.52,
			.392
		], ee, .16, [
			.43,
			0,
			0
		]).tube([
			e * .495,
			.877,
			.465
		], .143, .586, se, [
			0,
			0,
			0
		], .17, 8).tube([
			e * .495,
			.571,
			.465
		], .139, .133, Le, [
			0,
			0,
			0
		], .09, 7, 2.82).box([
			e * .417,
			1.401,
			.425
		], [
			.092,
			.625,
			.143
		], qe, .094, [
			.22,
			0,
			-e * .47
		]).box([
			e * .685,
			1.48,
			.041
		], [
			.304,
			.055,
			.31
		], ae, .086).box([
			e * .211,
			.277,
			.003
		], [
			.27,
			.45,
			.382
		], ee, .107);
		return i.done();
	}
	function Dg(i) {
		let e = i === -1, t = e ? xi : b0[i], n = e ? qe : [
			ae,
			Le,
			ae,
			6553500,
			te,
			qe
		][i], s = new W(true);
		s.box([
			0,
			.265,
			0
		], [
			.58,
			.548,
			.453
		], t, .12).box([
			0,
			.717,
			0
		], [
			.64,
			.46,
			.59
		], ue, .15).box([
			0,
			.84,
			.026
		], [
			.738,
			.278,
			.663
		], t, .17).box([
			0,
			.961,
			0
		], [
			.106,
			.068,
			.66
		], n).box([
			0,
			.727,
			.296
		], [
			.52,
			.093,
			.042
		], e ? qe : Le, 0, [
			0,
			0,
			0
		], 1.73).box([
			0,
			.228,
			.23
		], [
			.386,
			.309,
			.16
		], ee).box([
			0,
			.274,
			.318
		], [
			.27,
			.085,
			.032
		], n).box([
			.377,
			.431,
			e ? .395 : -.395
		], [
			.202,
			.21,
			1.13
		], se);
		for (let r of sidesLR) s.box([
			.337 * r,
			.346,
			0
		], [
			.193,
			.293,
			.37
		], t).box([
			.32 * r,
			.429,
			.092
		], [
			.19,
			.088,
			.32
		], n);
		return s.done();
	}
	function PM(i, e, t) {
		let n = sinFn(e) * .76;
		for (let s of sidesLR) i.child("stride", .154 * s, .62 + .055 * absFn5(n), 0, t ? piConst : 0, s * n, 0, 1, t ? 16748641 : 11459583);
	}
	function Bg(i, e = false) {
		Tg(i);
		tg(i);
		vg(i);
		bg(i, e);
		$x(i);
		let t = (a, o, c = 48) => i.define(a, o, c, true, true, true);
		t("column-1", Dg(-1), 92);
		let n = new W(true).box([
			.35,
			.45,
			-.27
		], [
			.215,
			.26,
			.963
		], se).box([
			.35,
			.49,
			-.49
		], [
			.22,
			.14,
			.75
		], te).box([
			.35,
			.526,
			-.86
		], [
			.164,
			.123,
			.447
		], ee).box([
			.35,
			.55,
			-1.069
		], [
			.114,
			.108,
			.096
		], Le, 0, [
			0,
			0,
			0
		], 1.48);
		t("squadKit", n.done(), 24);
		t("scout", new W(true).box([
			0,
			0,
			0
		], [
			.57,
			.41,
			.72
		], se).box([
			0,
			.054,
			.1
		], [
			.45,
			.22,
			.62
		], la).box([
			0,
			.036,
			.417
		], [
			.27,
			.089,
			.118
		], Le, 0, [
			0,
			0,
			0
		], 1.84).box([
			0,
			0,
			0
		], [
			1.225,
			.08,
			.34
		], te).done(), 8);
		t("stride", new W().box([
			0,
			-.263,
			0
		], [
			.194,
			.522,
			.208
		], ee).box([
			0,
			-.531,
			-.056
		], [
			.222,
			.188,
			.318
		], ue).done(), 246);
		for (let a = 0; a < 6; a++) t("column" + a, Dg(a), 24), t("helm" + a, kg(a)), t("body" + a, Rg(a)), t("leader" + a, kg(a, true), 1), t("suit" + a, Rg(a, true), 1);
		t("foot", Cg(), 100);
		t("foot-bad", Cg(true), 168);
		t("thigh", new W().box([
			0,
			-.164,
			0
		], [
			.219,
			.334,
			.261
		], ee, .166).done(), 280);
		t("scarf", gM(), 1);
		t("frame", CM(), 1);
		t("pilotBand", new W().box([
			0,
			1.657,
			.025
		], [
			.153,
			.118,
			.726
		], te, .12).box([
			0,
			1.561,
			.339
		], [
			.142,
			.326,
			.073
		], te, .105).done(), 1);
		for (let a of slotCatalog.gun) t(a.id, xM(a.id, true));
		for (let a of slotCatalog.suit) t(a.id, bM(a.id, parseInt(tagInfo[a.tag][1].slice(1), 16)));
		for (let a of slotCatalog.side) t(a.id, vM(a.id, parseInt(tagInfo[a.tag][1].slice(1), 16)), 2);
		let s = dg(), r = (a, o, c) => i.define(a, o, c, s, false, false);
		for (let a of slotCatalog.pet) r(a.id, Ig(a.id, e), 5);
		r("rotor", kM(e), 12);
		r("wing", Pg(), 4);
		r("wingL", Pg().scale(-1, 1, -1), 4);
		for (let a of [
			"wolf",
			"titan",
			"warden"
		]) r(a + "Leg", RM(a), 16);
		for (let a of [
			"grunt",
			"guard",
			"tank",
			"skitter",
			"drone",
			"elite"
		]) t(a, yM(a), 90);
		t("treasure", wM(), 1);
		t("cache", MM(), 5);
		t("block", _M(), 8);
		for (let a = 0; a < 5; a++) t("king" + a, SM(a), 3);
		t("claw", TM(), 2);
		t("node", AM(), 3);
		i.define("jet", EM(), 6, pg(), false, false);
		t("powerRing", new W().hoop([
			0,
			0,
			0
		], .917, .069, 16762655, [
			0,
			0,
			0
		], 2).done(), 1);
		t("glow", new W().ball([
			0,
			0,
			0
		], [
			1,
			1,
			1
		], ae, [
			0,
			0,
			0
		], 1, 6).done(), 300);
		t("drone-ally", Ig("wisp", e), 12);
	}
	function g0(i, e, t, n = false) {
		for (let s of sidesLR) {
			let r = e + (s === 1 ? piConst : 0), a = (sinFn(r) * .71 + .143) * t, o = (.13 + Lg(0, cosFn4(r)) * .821) * t, c = n ? -1 : 1, l = -.019, h = .628 + (.019 + .031 * absFn5(sinFn(e))) * t, f = h - .31 * cosFn4(a), u = l - .31 * sinFn(a) * c;
			i.child("thigh", .149 * s, h, l, 0, a * c, 0);
			i.child(n ? "foot-bad" : "foot", .149 * s, f, u, n ? piConst : 0, a - o, 0);
		}
	}
	function Fg(i, e, t, n, s = 0, r = 0, a = false) {
		let o = e.load.gun, c = e.load.troop ? moduleById[e.load.troop].index + 1 : 0, l = e.steer.bank, h = ic(e.armyRank), f = talentTier(e, "gun"), u = talentTier(e, "mech"), d = talentTier(e, "pet"), m = talentTier(e, "side"), g = J2(e) || !!e.boss || e.hazards.length > 0, x = e.soldiers >= 12, p = qf(e.armyRank, h, e.soldiers), y = e.crownTime > 0 && !e.warning ? e.focus : undefined, v = Math.sin(Math.PI * e.crownTime / 1.22);
		if (y === "pet" && !e.load.pet) {
			i.origin(e.crownX, 1.8 + v * 2, -e.crownD, 1.18 + v * .9, 0, v * .19, 0);
			i.child("dragon", 0, 0, 0);
			for (let b of sidesLR) i.child(b === 1 ? "wing" : "wingL", .086 * b, .076, 0, 0, 0, b * (sinFn(t * 8) * .58 - .05));
		}
		if (y === "troop" || y === "support") for (let b of sidesLR) {
			let _ = b * (2.6 + 1.8 * v), S = -2 - 18 * (1 - e.crownTime / 1.22);
			y === "troop" ? i.at("column-1", _, .23, S, .94, .94, .94, -b * .27, 0, b * .13, 8060927) : i.at("jet", _, 3.4, S, .7, .7, .7, -b * .18, 0, b * .14);
		}
		for (let b = e.men - 1; b >= 0; b--) {
			let _ = !s && (b === 0 || e.rail.on && e.rules === 770 || !e.armyRank), S = e.squads[b], w = b === 0, A = (_ ? b ? e.wingLine ? .824 : .929 : e.mech ? 1.106 : 1.281 : 1) * (w ? e.mech ? 1.51 + (y === "mech" ? .32 * v : 0) : 1.294 : x ? g ? .62 : .68 : .789) * (1 - .36 * S.rise) * (1 + s * (w ? .224 + r * .646 : .14 + r * .6)), T = (w ? e.x : lerp(S.px, S.x, n)) * (1 + s * (.58 + 1.08 * r)), M = lerp(S.pz, S.z, n) * (1 - s * 2.43) + s * .61, k = .018 + S.rise * .096, I = t * 16.68 + S.seed * 6.283, B = absFn5(sinFn(I)), D = -.111 * l, L = b % 2 ? -1 : 1, F = (-S.yaw * .82 - l * .198 - .083 * L) * (1 - s) + (w ? -piConst + .32 : b === 1 ? -piConst + .54 : piConst - .51) * s, q = e.invincible > 0 && e.invincible < .87 && sinFn(t * 44) > 0, U = q ? 16757422 : w ? 16777215 : e.armyRank >= 3 ? 11903738 : e.armyRank >= 2 ? 11389695 : 12835047;
			i.origin(T, k, M, A, F, 0, D);
			let J = w || !e.teams.length ? c : e.teams[(b - 1) % e.teams.length], ie = !w && b <= p ? h + 1 : h, fe = a && !w && !s, ce = !w && ie > 0;
			if (_) {
				Eg(i, e, b, ie, t, I, g);
				w && e.mech && i.child("frame", 0, -.033, -.075, 0, 0, 0, .83);
				w && e.load.suit && i.child(e.load.suit, 0, .58, 0, 0, -.118, 0, .87);
				w && f && (i.child("rigGun" + f, .083, 1.22, -.39, 0, .08 * S.kick, 0, .94), i.child("rigTint" + f, .083, 1.22, -.39, 0, .08 * S.kick, 0, .94, weaponAudioProfiles[o].tint));
				w && u && e.mech && i.child("rigMech" + u, 0, 0, 0, 0, 0, 0, e.mastery.main === "mech" ? .99 : .76);
				w && !g && (u0(i, e, b, t, 0), t0(i, e, 0, t), yg(i, e, t));
				S.flash > 0 && i.child("glow", .492 * L, 1.32, w ? -1.635 : -1.202, 0, 0, 0, S.flash * 2.3, w ? weaponAudioProfiles[o].tint : wn[ie][3]);
				continue;
			}
			fe ? PM(i, I, false) : g0(i, I, 1 - s * .91);
			let Ne = .627 + B * .058 * (1 - s) + .018 * s * sinFn(t * 3 + b);
			if (ce ? (i.child("corps" + ie, 0, Ne - .62, -S.kick * .046, 0, S.kick * .036, 0, 1, q ? 16757422 : x ? g ? 7969461 : 10271967 : 16777215), !g && (!x || b <= 6) && i.child("corpsMark", 0, Ne - .62, 0, 0, 0, 0, .96, mM[J]), b <= p && !g && i.child("corpsStripe", 0, Ne - .62, 0, 0, 0, 0, 1, wn[ie][3])) : fe ? i.child("column" + J, 0, Ne, -.02 + S.kick * .054, 0, -.06 + .09 * S.kick, 0, 1, U) : (i.child(w ? "suit" + J : "body" + J, 0, Ne, 0, 0, -.118 + .022 * S.kick, 0, 1, U), i.child(w ? "leader" + J : "helm" + J, 0, Ne + .781, -.106, -.052 * l + s * .117 * sinFn(t * 1.7 + b), -.039 + .028 * S.kick + s * .168, .022 * sinFn(I * .5), 1, U)), e.load.suit && w && i.child(e.load.suit, 0, Ne, 0, 0, -.118), w && (i.child("pilotBand", 0, Ne - .623, -.087), e.mech && (i.child("frame", 0, Ne - .62, 0), u && i.child("rigMech" + u, 0, Ne - .62, .04 + .05 * e.mechFlash, 0, 0, 0, g ? .9 : 1)), f)) {
				let H = Ne + .605 + .14 * S.kick, Z = -.39 + .11 * S.kick, he = g ? .86 : e.mech ? 1.15 : 1;
				i.child("rigGun" + f, 0, H, Z, 0, .08 * S.kick, 0, he);
				i.child("rigTint" + f, 0, H, Z, 0, .08 * S.kick, 0, he, weaponAudioProfiles[o].tint);
			}
			if (g || u0(i, e, b, t, Ne - .62), w) t0(i, e, Ne - .62, t);
			else if (!fe && !ce && e.squadRounds > 1) for (let H = 0; H < e.squadRounds; H++) i.child("pinlight", .085 * H - .11, .946, .353, 0, 0, 0, .6);
			if ((e.rules === 790 || !e.rail.on) && !w && e.skill("oath") > 0) {
				let H = e.skill("oath");
				(H === 3 || e.formationPulse > 0) && i.child(fe ? "columnHalo" : "unitHalo", 0, Ne + 1.29, .01, 0, 0, 0, .97 + e.formationPulse * .56);
				i.child("phoenixWing", .04, Ne + .54, .353, 0, 0, .15, .62 + .13 * H);
				H > 1 && i.child("phoenixWing", -.04, Ne + .54, .353, Math.PI, 0, .15, .62 + .13 * H);
			}
			w && i.child("scarf", -.035, Ne + .537, .141, .168 * sinFn(t * 8) - .476 * l, -.05 + .11 * sinFn(t * 14));
			let ut = w ? o : "rifle", Ae = b === 1 ? -1 : 1, j = w ? 1.34 : 1.19 * Ae;
			if (!ce && !fe && !w && !s && b > 4 ? i.child("squadKit", L < 0 ? -.65 : 0, Ne, .05 + S.kick * .17) : !ce && !fe && i.child(ut, lerp(.446 * L, .193 * Ae, s), Ne + .495 - .121 * s, -.156 + S.kick * (w ? .29 : .144) - .375 * s, j * s, .102 + (w ? .208 : .105) * S.kick + .13 * s, .054 * L, lerp(w ? 1.41 : 1.06, w ? 1.012 : .929, s)), S.flash > 0 && s < .45) {
				let H = w ? -1.635 : -1.202;
				i.child("glow", .492 * L, Ne + .744, H, 0, 0, 0, S.flash * 2.3, w ? weaponAudioProfiles[o].tint : wn[ie][3]);
			}
		}
		if (!g && e.petTeam.length < 3 && _g(i, e, t), e.load.side) {
			let { side: b } = e.load;
			for (let _ of sidesLR) {
				let S = b === "orbit", w = e.x + (S ? .964 : .63) * _;
				if (!S && _ === 1) continue;
				let A = S ? 2.02 + sinFn(t * 4 + _) * .136 : 1.724;
				i.at(b, w, A, -.32 + e.sideKick * .114, 1.044, 1.044, 1.044, -l * .16, .085 * e.sideKick, .076 * _);
				m && !g && i.at("rigSide" + m, w + _ * .38, A + .16, -.23 + e.sideKick * .11, 1, 1, 1, -l * .16, .085 * e.sideKick, .076 * _);
			}
		}
		if (e.wingTime > 0 && !e.warning) {
			let b = .73 * Math.min(1, e.wingTime * 7);
			i.at(e.wing, e.x + 1.35, 1.87, -1.12, b, b, b, 0, .13, .09);
		}
		for (let b = 0; e.load.pet && b <= e.petTeam.length; b++) {
			let _ = b ? e.petTeam[b - 1] : e.load.pet, S = e.petPosition(!!b, _, true), w = S.x, A = e.summonPulse(_), T = _ === "wolf" || _ === "titan" ? sinFn(A * Math.PI) * .32 : _ === "dragon" ? sinFn(t * 6) * .132 : 0, M = e.petAim ? -clamp(Math.atan2(e.petAim.x - w, Lg(5, e.petAim.d - S.d)), -.67, .67) : 0, k = _ === "wisp" ? 3 : 1, I = e.petTeam.length > 2, B = (k === 3 ? .46 : _ === "dragon" ? .82 : 1) * (b ? .71 + .063 * A : .91 + d * .012) * (g ? I ? .69 : .77 : I ? .85 : 1);
			if (A > .18 && !g) {
				let D = (k === 3 ? .48 : .68) * A;
				i.at("light", w, S.y + (_ === "titan" ? 1.26 : S.y ? .17 : .65), -S.d - .51, D, D, 1, 0, -.55, 0, _ === "dragon" || _ === "wolf" ? 16757060 : 7923967);
			}
			for (let D = 0; D < k; D++) {
				if (i.origin(w + (D - (k - 1) * .5) * B * 1.75, S.y + T + .081 * absFn5(sinFn(t * 8)), -S.d - (_ === "wolf" ? T * 2 : 0), B, M, .081 * A, _ === "dragon" ? sinFn(t * 7) * .28 : l * .096), i.child(_, 0, 0, 0, 0, 0, 0, 1, g ? 9353692 : 16777215), d && !g && (!b || A > .1)) {
					let L = _ === "titan" || _ === "warden", F = L ? 1.86 : _ === "wolf" ? .86 : _ === "dragon" ? .256 : .39;
					i.child("rigPet" + d, 0, F, L ? .38 : .02, 0, .074 * A, 0, L ? 1.25 : _ === "dragon" ? .93 : 1);
				}
				if (_ === "wolf") for (let L of sidesLR) for (let F of [-.342, .327]) i.child("wolfLeg", L * .264, .676, F, 0, .691 * sinFn(t * 18 + (L * F > 0 ? piConst : 0)));
				if (_ === "warden" || _ === "titan") for (let L of sidesLR) i.child(_ + "Leg", .324 * L, .908, 0, 0, L * .61 * sinFn(t * 14.81));
				if (_ === "dragon") for (let L of sidesLR) {
					let F = d >= 2 && !g ? (L === 1 ? "plumeR" : "plumeL") + d : L === 1 ? "wing" : "wingL";
					i.child(F, .086 * L, .076, 0, 0, 0, L * (sinFn(t * 5.811) * .598 - .052));
				}
				if (_ === "chopper" || _ === "wisp") for (let L of sidesLR) i.child("rotor", L * .958, .23, 0, t * 41 * L, 0, 0, .639);
			}
		}
		if (!g && e.petTeam.length < 3) for (let b = 0; b < e.escorts; b++) {
			let _ = b % 2 ? -1 : 1, S = b >> 1;
			i.at(a ? "scout" : "drone-ally", e.x + _ * (1.78 + .84 * S), 2.24 + .36 * S + .13 * sinFn(t * 4 + b), -1.66 - .43 * S, .46, .46, .46, .16 * _, .15 * e.petKick, l * .081);
		}
		if (!g && e.petTeam.length < 3 && e.synergies.swarm >= 2) for (let b of sidesLR) i.at(a ? "scout" : "drone-ally", e.x + 1.66 * b, 2.85 + sinFn(t * 3 + b) * .26, -1.28, .432, .432, .432, .21 * b, 0, l * .16);
	}
	function v0(i, e, t, n, s, r = false) {
		let a = e.hit > 0 ? Math.sin(Math.PI * e.hit / .081) : 0, o = e.kind, c = t * 15.27 + e.phase, l = lerp(e.px, e.x, n), h = lerp(e.pd, e.d, n) + a * (e.elite ? .088 : .157), f = e.cold ? 10148841 : e.burn ? 16758639 : 16777215;
		if (o === "node") {
			i.at("node", l, e.y, -h, 1.03, 1.03, 1.03, 0, 0, .061 * sinFn(t * 5));
			return;
		}
		if (o === "boss") {
			let m = s === 2 || s === 4, g = m ? e.y - 2.04 : .14 * sinFn(t * 2.91);
			if (i.origin(l, g, -h, 1, -l * .038, .015 * sinFn(t * 3.1) + a * .034, .022 * sinFn(t * 2.6)), i.child("king" + s, 0, 0, 0, 0, 0, 0, 1, f), e.trait >= 11) {
				let x = [
					"manta",
					"emerald",
					"teslaTower",
					"iceWheel",
					"rammer",
					"stinger",
					"sunShield",
					"cruiser",
					"butterfly",
					"colossus"
				][e.trait - 11];
				for (let p of sidesLR) i.child(x, p * 2.46, 3.31 + .25 * sinFn(t * 3 + p), -.34, .63 * p, .18, p * .18, 1.31);
				i.child("sunShield", 0, 2.34, -1.1, 0, 0, t * .91, 4.02);
			}
			if (s === 0 || s === 3) for (let x of sidesLR) i.child("claw", x * 2.561, 1.824 + .35 * sinFn(t * 5 + x), 1.48 + .36 * cosFn4(t * 4 + x), x * .202, .213 * sinFn(t * 5 + x), x * .23);
			i.child("powerRing", 0, 2.121, 1.708, 0, 0, t * 2.35, .853 + .145 * sinFn(t * 5));
			return;
		}
		if (o === "cache") {
			i.at("cache", l, .16 + sinFn(t * 3) * .089, -h, 1, 1, 1, .16 * sinFn(t * 2.9));
			return;
		}
		if (o === "block") {
			i.at("block", l, 0, -h);
			return;
		}
		if ((o === "grunt" || o === "skitter") && e.trait < 8) {
			e.trait && e0(i, e, l, 0, h, t);
			Ag(i, l, -h, c, e.dx, o === "skitter" ? .76 : 1, f);
			return;
		}
		if (e.trait === 23 || e.trait === 24) {
			let m = e.trait === 24, g = e.age < 1.18, x = Math.max(0, (e.age - .55) / .63), p = m ? 1.59 : 1;
			i.origin(l, e.y - (m ? 1.36 : .84), -h, p, g ? -e.phase * .79 * (1 - x) : 0, g ? -.41 : 0, g ? e.phase * (1 - x) * 1.2 : 0);
			g0(i, c, 1, true);
			i.child(m ? "elite" : "grunt", 0, .65, 0, 0, 0, 0, 1, f);
			!g && m && (i.at("ring", e.base, .16, -h, 1.43, 1, 1.43, 0, 0, 0, 16738868), i.at("spark", e.base, 3.22, -h, .37, .65, .37, 0, t * 3, 0, 6810879));
			return;
		}
		if (e.trait >= 8) {
			Qx(i, e, l, h, t, f);
			return;
		}
		let u = o === "elite" ? 1.79 : o === "tank" ? 1.31 : o === "skitter" ? .894 : 1, d = o === "drone" ? e.y : o === "skitter" ? .094 * absFn5(sinFn(c)) : 0;
		e.trait && e0(i, e, l, d, h, t);
		i.origin(l, d, -h, u, .135 * e.dx, .018 * sinFn(c), .041 * sinFn(c));
		o === "skitter" || o === "drone" ? i.child(o, 0, 0, 0, 0, 0, 0, 1, f) : (g0(i, c, 1, true), i.child(o, 0, .624 + .068 * absFn5(sinFn(c)), 0, 0, .11 - .181 * e.hit, 0, 1, f));
	}
	var IM = new Ct(1, 1);
	function mu(i) {
		let e = i ? "#ff8039" : "#ffda32", t = makeCanvas(192, 120, (s) => {
			s.beginPath();
			s.lineJoin = "round";
			s.moveTo(9, 8);
			s.lineTo(183, 8);
			s.lineTo(170, 83);
			s.lineTo(120, 83);
			s.lineTo(96, 112);
			s.lineTo(72, 83);
			s.lineTo(22, 83);
			s.closePath();
			let r = s.createLinearGradient(0, 7, 0, 95);
			r.addColorStop(0, i ? "#fffabc" : "#fff2aa");
			r.addColorStop(.22, e);
			r.addColorStop(1, i ? "#f9981e" : "#ffae12");
			s.fillStyle = r;
			s.lineWidth = 10;
			s.strokeStyle = "#061328";
			s.stroke();
			s.fill();
			s.fillStyle = "#fff9";
			s.fillRect(18, 13, 155, 4);
			s.textAlign = "center";
			s.textBaseline = "middle";
			s.font = "1000 54px \"Microsoft YaHei\",\"PingFang SC\",sans-serif";
			s.lineWidth = 1.5;
			s.fillStyle = s.strokeStyle = "#081932";
			s.fillText(translate("我"), 96, 46, 137);
			s.strokeText(translate("我"), 96, 46, 137);
		}), n = makeCanvas(160, 160, (s) => {
			function r(a, o, c = 0) {
				s.beginPath();
				s.arc(80, 80, a, 0, Math.PI * 2);
				c ? (s.strokeStyle = o, s.lineWidth = c, s.stroke()) : (s.fillStyle = o, s.fill());
			}
			r(63, "#071121", 24);
			r(63, e, 13);
			r(53, i ? "#fb130a87" : "#ffb91133");
			r(18, "#02132c");
			r(12, "white");
		});
		return {
			label: t,
			ring: n
		};
	}
	var xu = class {
		constructor(e) {
			this.root = e;
			this.language = currentLang;
			this.normal = mu(false);
			this.alert = mu(true);
			this.marks = [];
			this.index = 0;
			this.avoid = new Pf();
		}
		prime(e) {
			this.index = 0;
			for (let t of [
				this.normal.ring,
				this.normal.label,
				this.alert.ring,
				this.alert.label
			]) this.mark(e, 0, 0, 0, 1, 1, 16777215, 5, t);
		}
		mark(e, t, n, s, r, a, o, c, l) {
			let h = this.marks[this.index++];
			return h || (h = new Mt(IM, new zt({
				transparent: true,
				depthTest: false,
				depthWrite: false,
				toneMapped: false,
				fog: false,
				side: Bi,
				forceSinglePass: true
			})), h.frustumCulled = false, this.root.add(h), this.marks.push(h)), h.visible = true, h.renderOrder = 500 + c, h.position.set(t, n, s), h.quaternion.copy(e.quaternion), h.scale.set(r, a, 1), h.material.color.setHex(o), !!h.material.map != !!l && (h.material.needsUpdate = true), h.material.map = l || null, h;
		}
		draw(e, t) {
			this.language !== currentLang && (this.normal.label.dispose(), this.normal.ring.dispose(), this.alert.label.dispose(), this.alert.ring.dispose(), this.normal = mu(false), this.alert = mu(true), this.language = currentLang);
			let n = this.avoid;
			n.scan(e);
			this.index = 0;
			let s = t.position, r = Math.hypot(s.x - e.x, s.y, s.z), a = clamp(Math.min(innerHeight / 800, innerWidth / 708), .75, 1.74), o = r * 2 * Math.tan(t.fov * Math.PI / 360) / innerHeight * a, c = F2(e) || n.first && (n.first.eta >= e.invincible || n.first.kind === "zone" && e.warning?.fatal), l = c ? this.alert : this.normal, h = (e.mech ? 4.19 : 4.02) + clamp(1 - innerWidth / innerHeight, 0, .7) * .83, f = Math.max(enemyRadius * 160 / 63, o * 17.5);
			(c || e.warning || e.hazards.length || !e.rail.on && (e.soldiers > 0 || e.modules.length)) && (this.mark(t, e.x, .049, 0, f, f, 16777215, 6, l.ring), !e.warning?.weapon && !e.hazards.length && this.mark(t, e.x, e.rail.on ? Math.max(4.16, h) : h, 0, 43 * o, 26.8 * o, 16777215, 7, l.label));
			for (let u = this.index; u < this.marks.length; u++) this.marks[u].visible = false;
		}
	};
	var DM = Math.PI, Ug = (i) => i * DM / 180, gu = class {
		constructor() {
			this.vw = 0;
			this.vh = 0;
			this.camera = {
				position: {
					x: 0,
					y: 0,
					z: 10
				},
				rotation: {
					x: 0,
					y: 0,
					z: 0
				},
				fov: 48,
				aspect: 1
			};
			this.sy = 0;
			this.cy = 1;
			this.sx = 0;
			this.ax = 1;
			this.sz = 0;
			this.cz = 1;
			this.focal = 1;
			this.cx = {
				x: 0,
				v: 0
			};
			this.side = 0;
			this.bank = 0;
			this.zoom = 0;
			this.outboard = 0;
			this.boom = 0;
			this.boss = 0;
			this.intro = 1;
			this.accel = 0;
			this.jolt = 0;
			this.pull = 0;
			this.heading = 0;
			this.forward = 0;
			this.offset = 0;
			this.time = 0;
		}
		viewport(e, t) {
			this.vw = e;
			this.vh = t;
		}
		get width() {
			return this.vw || innerWidth;
		}
		get height() {
			return this.vh || innerHeight;
		}
		project(e, t, n) {
			let s = this.camera.position, r = e - s.x, a = t - s.y, o = -n - s.z, c = r * this.cy - o * this.sy, l = r * this.sy + o * this.cy, h = a * this.ax + l * this.sx, f = a * this.sx - l * this.ax, u = this.focal / Math.max(.01, f);
			return {
				x: this.width * .5 + (this.cz * c + this.sz * h) * u,
				y: this.height * .5 + (this.sz * c - this.cz * h) * u,
				visible: f > .19 && f < 315
			};
		}
		screenSpan() {
			return Math.abs(this.project(5.65, 0, 0).x - this.project(-5.65, 0, 0).x);
		}
		tapX(e, t) {
			let n = this.project(0, 0, t).x, s = this.project(3.15, 0, t).x - n;
			return clamp((e - n) / Math.max(2, s) * 3.15, -5.65, 5.65);
		}
		reset(e = false) {
			this.cx = {
				x: 0,
				v: 0
			};
			this.side = 0;
			this.bank = 0;
			this.boom = 0;
			this.boss = 0;
			this.accel = 0;
			this.outboard = 0;
			this.jolt = 0;
			this.pull = 0;
			this.zoom = 0;
			this.intro = e ? 1 : 0;
			this.offset = 0;
			this.forward = 0;
		}
		kick(e, t = 0) {
			this.jolt = Math.min(.33, this.jolt + e);
			this.pull = Math.min(3.1, this.pull + t);
		}
		update(e, t, n, s = false) {
			this.time += n;
			let r = e.x, a = this.width / this.height, o = clamp((1.04 - a) / .642, 0, 1), c = t.tracking, l = s ? 1 : 0;
			this.intro = dampLerp(this.intro, l, 7.64, n);
			let h = this.intro, f = !!e.boss && !e.end;
			this.boss = dampLerp(this.boss, f ? 1 : 0, 3.35, n);
			this.boom = dampLerp(this.boom, e.end === "won" ? 1 : 0, 3.7, n);
			this.accel = dampLerp(this.accel, e.overdrive ? 1 : 0, 5.25, n);
			this.bank = dampLerp(this.bank, e.steer.bank, 9.1, n);
			this.zoom = dampLerp(this.zoom, clamp((e.men - 1) / 19, 0, 1), 4.26, n);
			this.outboard = dampLerp(this.outboard, e.wingLine && e.men >= 20 ? 1 : 0, 4.76, n);
			this.side = dampLerp(this.side, r, 29, n);
			fp(this.cx, this.side + e.steer.v * .031, 22.2, n);
			let u = 1 - h, d = c * u, m = e.boss ? Math.sin(Math.PI * clamp(e.boss.age / 1.46, 0, 1)) ** 2 * d : 0, g = clamp((a - 1.18) / .6, 0, 1), x = this.width >= 960 ? clamp((a - 1.04) / .3, 0, 1) : 0, p = (t.view ?? .75) * x * x * (3 - 2 * x) * u, y = s ? 0 : ba(e), v = e.round === 7 && e.rail?.on ? Math.sin(Math.PI * e.rail.deck) : 0, b = 2.8 * p + 1.1 * v * d + lerp(47.8, 60.2, o) + (e.rail?.on && !s ? 4.2 * o : 0) - m * 1.12 + this.zoom * 3.9 + this.boss * 2.1 + (.71 * this.accel + this.pull * .4) * d - h * 1.72, _ = .5 / Math.tan(Ug(b * .5)), S = e.rail?.on && !s, w = S ? y * (1 - e.rail.deck) : 0, A = p * (.075 - .031 * this.zoom) + (S ? .65 + .024 * o - .014 * this.boss : lerp(.666 + .012 * o - .044 * this.zoom - .012 * this.boss + .044 * this.boom + .017 * m, .686 - .124 * this.zoom, h)), T = Ug(p * (S ? 11.5 : 13.8) + (S ? 28.4 + o * 6.9 + e.rail.deck * 1.72 - m * .95 : lerp(30.6 + 13.8 * o - .86 * g + .48 * this.zoom + .51 * this.boss - .93 * m, 28.62 + 15.75 * o - 1.28 * g, h)));
			this.heading = T - Math.atan((A - .5) / _);
			let M = lerp(1.057, .874 - .084 * this.zoom, o) + (s ? .042 : 0), k = lerp(15.68 + this.zoom * 1.68, 10.63, h) + this.boss * 1.14 - this.boom * 1.23, I = p * (S ? 5.7 : 6.95) + (S ? Math.max(17.24 + this.boss, 14.26 * _ / (a * .9)) + w * 4.1 : Math.max(k, 13.27 * _ / (a * M))) * (1 + .091 * this.outboard * o * u), B = clamp(1.05 - o * .762, .27, 1), D = .022 * this.jolt * t.fx, L = .27 * m * B + h * 1.15 * Math.sin(this.time * .56) + this.cx.x * (.21 - .095 * p) * d * B, F = Math.cos(T) * I, q = .009 * Math.sin(this.time * 6.07) * d, U = this.camera.position, J = this.camera.rotation, ie = S && e.round === 6 ? o * (1 - y) : 0;
			U.x = -1.45 * ie + w * 2.73 + L + Math.sin(this.time * 136) * D;
			U.y = Math.sin(T) * I + q + Math.cos(this.time * 139) * D;
			U.z = F + this.pull * .056 * c;
			J.x = -this.heading + this.jolt * .003 * Math.cos(this.time * 102) * t.fx;
			J.y = -Math.atan2(2.11 * ie, F) + this.cx.x * (.003 - .002 * p) * d * B + m * .012 * B + h * .071 * Math.sin(this.time * .56);
			J.z = S ? -this.bank * .009 * d * B + this.jolt * .004 * Math.sin(this.time * 89) * t.fx : 0;
			this.sy = Math.sin(J.y);
			this.cy = Math.cos(J.y);
			this.sx = Math.sin(J.x);
			this.ax = Math.cos(J.x);
			this.sz = Math.sin(J.z);
			this.cz = Math.cos(J.z);
			this.focal = this.height * _;
			this.camera.aspect = a;
			this.camera.fov = b;
			this.jolt *= Math.exp(-16.42 * n);
			this.pull *= Math.exp(-6.65 * n);
		}
	};
	var growthCurve = (i) => i > 1 ? (i - 1) / (i + 3) : 0, y0 = (i) => i ? 1.25 + .3 * growthCurve(i) : 1, _0 = (i) => 1.21 + .23 * growthCurve(i), M0 = (i) => i ? .74 - .18 * growthCurve(i) : 1, w0 = (i, e) => Math.max(Math.ceil(.147 / e), Math.min(5 - Math.min(2, i - 1), Math.ceil(.82 / e))), S0 = (i) => .76 + .77 * growthCurve(i) + .09 * Math.sqrt(Math.min(64, i - 1)), qo = (i) => 1 + .44 * growthCurve(i), T0 = (i, e) => (e ? 1.42 : 1.14) * (1 - .35 * growthCurve(i)), A0 = (i) => 1.17 + .22 * Math.min(6, i - 1), E0 = (i) => 1.42 + .15 * Math.min(6, i - 1), bu = (i) => Math.min(5, 1 + i), k0 = (i) => 1 + Math.min(5, i), R0 = (i) => Math.min(.44, .15 + .04 * i), C0 = (i) => Math.min(.32, .085 + .027 * i), P0 = (i) => Math.min(.85, .47 + .07 * i), I0 = (i) => Math.min(.52, .2 + .05 * i), D0 = (i) => i ? 2 + Math.min(3, i - 1) : 0, L0 = (i) => 2 + Math.ceil(Math.sqrt(i)), B0 = (i) => 1 + +(i >= 3) + +(i >= 8), F0 = (i) => 2 + Math.min(i - 1, 4), Ng = [
		0,
		16759619,
		10149887,
		7533226,
		12684543,
		16749415
	], formatPercent = (i) => Math.round(100 * i) + "%";
	function gearRank(i, e) {
		return moduleById[e]?.slot !== "gun" ? i.rank(e) : e !== i.load.gun ? i.modules.find((t) => t.id === e)?.rank ?? 0 : i.gunChosen ? Math.max(1, i.gearLevel.gun - 1 - i.modules.reduce((t, n) => t + n.rank, 0)) : 0;
	}
	function LM(i, e, t) {
		let n = e.id;
		if (i.revision < 796 && (!i.choosing || i.revision !== 794)) return e.note;
		if (e.slot === "gun") return !i.gunChosen || i.load.gun === n ? t > 1 ? "主枪伤害 +" + formatPercent(.32 * growthCurve(t)) : e.note : "每 " + w0(t, i.reload) + " 轮" + Tf[n] + " · " + formatPercent(S0(t)) + " 威力";
		switch (n) {
			case "fire": return "燃烧 " + A0(t).toFixed(2) + " 秒 · " + formatPercent(C0(t)) + " 爆破";
			case "ice": return "减速 " + E0(t).toFixed(2) + " 秒 · 易伤";
			case "spark": return formatPercent(R0(t)) + " 连锁 " + bu(t) + " 次";
			case "split": return formatPercent(P0(t)) + " 分裂 · 伤害 " + formatPercent(.28 + .06 * Math.min(5, t));
			case "through": return "额外贯穿 " + k0(t) + " 个目标";
			case "core": return formatPercent(I0(t)) + " 暴击 · " + (2 + .4 * growthCurve(t)).toFixed(2) + " 倍";
			case "gunner": return "全军射速 +" + formatPercent(y0(t) - 1);
			case "ranger": return "集火精英 · 增伤 " + formatPercent(_0(t) - 1);
			case "medic": return "每两门补 " + L0(t) + " 人，满编转训练";
			case "sapper": return "副武冷却 −" + formatPercent(1 - M0(t)) + " · 穿甲弹";
			case "veteran": return "每次少损失至多 " + D0(t) + " 人";
			case "plate": return t > 1 ? "获得 2 盾 · 带盾重击减伤 +" + formatPercent(.14 * growthCurve(t)) : e.note;
			case "aegis": return "每两门回复 " + B0(t) + " 盾";
			case "dash": return "闪避反击 · " + (24 + 6 * t) + " 伤害";
			case "hive": return "挡伤补 " + F0(t) + " 人，无兵时充能";
			case "reactor": return t > 1 ? "挡伤反击 · 伤害 +" + formatPercent(.5 * growthCurve(t)) : "挡伤释放冲击波";
		}
		return e.slot === "pet" || e.slot === "side" ? e.note + " · " + formatPercent(qo(t)) + " 威力" : e.note;
	}
	function zg(i, e, t) {
		if (i.revision >= 796 && t > 0) {
			let n = e.id;
			if (e.slot === "ammo") {
				if (n === "through" && t >= 5) return "贯穿已满 · 弹伤↑";
				if (n === "ice" && t >= 7) return "减速已满 · 弹伤↑";
				if (n === "fire" && t >= 9) return "燃烧已满 · 弹伤↑";
				if (n === "spark" && t >= 8) return "电链已满 · 弹伤↑";
				if (n === "split" && t >= 6) return "分裂已满 · 弹伤↑";
				if (n === "core" && t >= 7) return "暴击倍率↑ · 弹伤↑";
			}
			if (e.slot === "troop" && i.soldiers === 24) return "满编 · 训练 +5";
			if (e.slot === "suit" && i.armor >= 6) return "护甲已满 · 机甲增伤";
			if (e.slot === "pet") return "伙伴增伤 · 出击强化";
			if (e.slot === "side") return "副武增伤 · 火力强化";
		}
		return LM(i, e, t + 1);
	}
