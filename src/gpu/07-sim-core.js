	/* ===== 模块 gpu/07-sim-core.js：战斗模拟核心（与main同源） ===== */
	// GPU Worker内战斗模拟核心（与main同源代码，改一处须同步另一处）
	var { sin: sinFn2, cos: cosFn3, min: minFn, max: maxFn, abs: absFn } = Math, q0 = {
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
	}, mb = {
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
	}, colorAccent = 6483967, colorBright2 = 16761134, simStepAlias = simStep, zu = class i {
		constructor(e, t = jf(), n = 797) {
			this.revision = n;
			this.fusion = new yu();
			this.mastery = new ou();
			this.duel = new Du();
			this.arts = new Fu();
			this.hullWins = Array(12).fill(0);
			this.rail = new $f();
			this.sector = new Ru();
			this.steer = new Rf();
			this.contacts = new Cu();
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
			this.load = i2();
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
			this.defense = new jo(1);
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
			this.late = new lu();
			this.powers = new fu();
			this.forms = {};
			this.deck = [];
			this.cards = [];
			this.rerolls = 0;
			this.spent = 0;
			this.credited = 0;
			this.prior = 0;
			this.purist = new Eu();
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
			this.setup = { base: { ...t.base } };
			this.level = 0;
			this.info = stageInfo(0);
			this.rng = seededRng(e ^ 394);
			let s = t.base;
			this.maxHP = this.hp = 100 + 12 * s.life;
			this.rate = 100;
			this.force = 100 + 8 * s.force;
			this.rounds = 1 + s.rounds;
			this.armor = s.armor;
			this.energy = 15 + s.charge * 12;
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
			return Object.keys(this.kit).filter((t) => moduleById[t].slot === e);
		}
		action(e) {
			return e.slot === "gun" ? this.gunAction(e.id) : this.kit[e.id] ? "强化" : this.load[e.slot] ? e.slot === "ammo" ? "叠加" : e.slot === "troop" ? "合编" : e.slot === "suit" ? "加装" : "协同" : e.slot === "troop" ? "招募" : e.slot === "pet" ? "召唤" : e.slot === "ammo" ? "附加" : "装备";
		}
		attachKit(e) {
			let { id: t, slot: n } = e, s = !this.kit[t];
			this.kit[t] = (this.kit[t] || 0) + 1;
			this.gearLevel[n]++;
			this.load[n] ? s && n === "side" ? (this.sideTeam.unshift(t), this.sideReady = this.sideTurn = 0) : s && n === "pet" && (this.revision >= 795 ? this.petTeam.push(t) : this.petTeam.unshift(t), this.petReady = this.petTurn = 0) : this.load[n] = t;
			this.known.add(t);
			this.revision >= 796 && n === "side" && (this.assistAt[t] = 0, this.sideReady = 0);
			this.revision >= 795 && n === "pet" && (this.assistAt[t] = 0, this.petReady = 0);
		}
		get squadRank() {
			return this.armyRank;
		}
		set squadRank(e) {
			this.armyRank = e;
		}
		get focus() {
			return U0(this.marks);
		}
		get trial() {
			return rg(this.seed, this.round);
		}
		get commander() {
			return getBoss(this.round)?.name || this.info.bossName;
		}
		get rules() {
			return this.revision === 770 ? 770 : 790;
		}
		unlock(e) {
			if (e === "gun" || e === "life" || e === "support") return;
			let t = e === "mech" ? "suit" : e;
			this.load[t] || this.attachKit(moduleById[rx()[t]]);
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
			let e = rb(this.seed, this.level, this.round);
			if (this.rail.on = this.round >= 6 && this.round <= 8, this.rail.on) {
				px(this);
				this.rail.stage(this);
				this.omenAt = 1 / 0;
				this.rail.strength = [
					4.1,
					5.8,
					7.3
				][this.round - 6];
				let t = mx(e, this.round, this.seed, this.rail.strength), n = t.lockStops[0] + .21;
				return this.rail.nextLock = this.rail.relayAt = n, Up(t, this.round, this.seed), this.rules === 790 ? V0(t, this.round) : t;
			}
			if (this.round >= 9) {
				this.rail.stage(this);
				this.sector.set(this, e);
				Up(e, this.round, this.seed);
				let t = s0(this.round);
				for (let n of e.queue) n.kind === "block" || n.kind === "cache" || (n.hp = Math.ceil(n.hp * (1 + (t - 1) * (n.kind === "elite" ? 1.05 : n.kind === "tank" ? .89 : .62))));
			}
			return this.rules === 790 ? V0(e, this.round) : e;
		}
		get x() {
			return this.steer.x;
		}
		get men() {
			return this.squads.length;
		}
		get soldiers() {
			return maxFn(0, this.men - 1);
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
			return maxFn(this.credited, this.prior + ox(this));
		}
		get previousZone() {
			return this.roadBlend === 1 ? this.info.zone : stageInfo(nc(this.round - 1)).zone;
		}
		get roadBlend() {
			return railActive(this) || this.round === 1 ? 1 : clamp((this.t - 1.75) / 15, 0, 1);
		}
		get roadName() {
			return railActive(this) ? dx[this.round - 6] : this.roadBlend < .22 && this.round !== 9 ? stageInfo(nc(this.round - 1)).map.name : this.info.map.name;
		}
		get live() {
			return !this.end && !this.clearedRound;
		}
		get gunChosen() {
			return this.gearLevel.gun > 1 || this.load.gun !== "rifle";
		}
		gunAction(e) {
			return this.gunChosen ? e === this.load.gun ? "强化" : this.modules.some((t) => t.id === e) ? "增幅" : "融合" : "定型";
		}
		get gun() {
			return weaponAudioProfiles[this.load.gun];
		}
		get leader() {
			return 0;
		}
		get engagement() {
			return minFn(bossCountCap(this), (this.load.gun === "rail" || this.load.gun === "glacier" ? 18 : this.load.gun === "scatter" ? 13 : 15) + 2 + this.reach + (this.boss ? 5 : 0));
		}
		get supportCooldown() {
			return nx(this.skill("refuel"));
		}
		get airInterval() {
			return maxFn(3.9, 7.4 / (1 + .07 * this.levels.support + .18 * this.skill("wing") + this.haste("fastAir")));
		}
		get raidCost() {
			let e = this.route.pace.mode;
			return this.round >= 20 && (e === "surge" || e === "summit") ? this.round >= 50 && e === "summit" ? 4 : 3 : this.round >= 6 ? 2 : 1;
		}
		get fireLine() {
			return this.engagement + 1.08;
		}
		get reload() {
			return Z2(this, this.gun.gap, this.rate, !!this.overdrive);
		}
		get power() {
			return this.force * .01;
		}
		get progress() {
			return minFn(1, this.t / this.route.bossAt);
		}
		get damageFactor() {
			return 1 + minFn(4, Math.floor(this.combo / 10)) * .25;
		}
		get escorts() {
			return minFn(4, Math.floor(this.levels.pet / 2) + this.skill("nest") + +(this.skill("clockwork") > 0));
		}
		get mech() {
			return this.levels.mech;
		}
		secondaryBonus(e) {
			let t = this.marks[e], n = 1 + .024 * minFn(25, t) + .036 * Math.sqrt(maxFn(0, t - 25));
			return this.mastery.strength[e] * n * (this.boss && e !== "support" ? 1 + minFn(.84, .053 * maxFn(0, t - 3)) : 1);
		}
		haste(e) {
			return .01 * (this.speedBonus[e] ?? this.skill(e) * 25);
		}
		skill(e) {
			return this.skills[e] || 0;
		}
		heal(e) {
			let t = this.hp, n = this.skill("reservoir");
			if (n && this.hp + e > this.maxHP) {
				this.excessHeal += Math.ceil(this.hp + e - this.maxHP);
				let s = n === 3 ? 16 : n === 2 ? 24 : 36;
				this.excessHeal >= s && (this.addArmor(Math.floor(this.excessHeal / s)), this.excessHeal %= s, n === 3 && this.powers.spill(this));
			}
			this.hp = minFn(this.maxHP, this.hp + Math.ceil(e));
			this.hp > t && this.fx("heal", this.x, 0, .88, this.hp - t, 4784020);
		}
		predictLevel(e, t) {
			return maxFn(this.levels[e], Bp(this.marks[e] + t));
		}
		invest(e, t, n) {
			this.rules === 770 && this.rail.on && this.rail.reward(this, e, t === 4 ? 2 : 1);
			let s = this.levels[e], r = this.powers.active.length;
			this.marks[e] += t;
			this.trail.push(e);
			this.round === 5 && t === 1 && (this.assaultChain = this.assaultLine === e ? this.assaultChain + 1 : 1, this.assaultLine = e, this.assaultChain === 3 && this.breachRank < 4 && (this.assaultChain = 0, this.breachRank++, this.overdrive = maxFn(this.overdrive, 2.6), e === "troop" && (this.recruit(4), this.addArmor(1)), this.fx("rank", this.x, 1, 1.6, 1, 6750193, "破阵 " + this.breachRank + "/4 · 对重装增伤")));
			this.trail.length > 16 && this.trail.shift();
			let a = this.levels[e] = maxFn(s, Bp(this.marks[e]));
			return this.mastery.update(this.marks), s || this.unlock(e), n && !this.forms[e] && (this.forms[e] = n), this.powers.changed(this), r < this.powers.active.length && (this.stats.linksFound += this.powers.active.length - r), a > s;
		}
		signal(e, t, n, s = 1, r = "", a = false, o = 0, c = "") {
			this.pulseRise = o;
			this.pulseItem = c;
			this.pulseDeadline = this.elapsed + 3.5;
			let l = moduleById[c];
			this.pulseTint = o > 0 ? 16764738 : t === "ammo" ? zl[c] : e === "gun" ? weaponAudioProfiles[c]?.tint ?? this.gun.tint : t === "armor" ? 6482431 : l && l.tag !== "none" ? parseInt(tagInfo[l.tag][1].slice(1), 16) : parseInt(Rr[e].color.slice(1), 16);
			this.pulseType = e;
			this.pulseField = t;
			this.pulseTime = 1.18;
			this.pulseSide = this.x < 0 ? -1 : 1;
			this.events.push({
				k: "growth",
				x: this.x,
				d: 0,
				y: 1.44,
				n: s,
				color: this.pulseTint,
				text: n,
				caption: r || n,
				peak: a || o > 0
			});
			e === "gun" && (this.squads[0].cool = 0);
			e === "side" && (this.sideTime = 0);
			e === "pet" && (this.petTime = 0);
			e === "mech" && (this.mechTime = .09);
			e === "support" && this.levels.support === 1 && (this.airTime = minFn(this.airTime, 1.1));
		}
		recruit(e, t = false) {
			if (!this.levels.troop || e <= 0) return;
			this.rankXP += e;
			let n = Math.floor(this.rankXP / 12);
			this.rankXP %= 12;
			this.armyRank += n;
			this.setMen(1 + minFn(statCaps.men, this.soldiers + e), t);
			n && !t && this.powers.onRank(this);
			n && !t && this.fx("growth", this.x, 0, 1.8, n, 5502207, "squadRank");
		}
		forecast(e) {
			let t = e.field === "men" ? this.soldiers : this[e.field], n = e.op === "+" ? t + e.n : e.op === "×" ? t * e.n : 0, s = e.field === "men" ? maxFn(0, n - t) : 0;
			return {
				before: t,
				after: e.field === "men" && this.skill("oath") >= 3 && isPenaltyEffect(e) ? t : e.field === "hp" ? minFn(this.maxHP, t + e.n) : s2(t, e, statCapFor(this, e.field)),
				gain: s,
				rise: Math.floor((this.rankXP + s) / 12)
			};
		}
		gateText(e) {
			return "slot" in e ? e.name : ha(e);
		}
		choose(e) {
			return this.x < 0 ? e.left : e.right;
		}
		fx(e, t, n, s, r = 1, a = colorAccent, o = "", c) {
			this.events.push({
				k: e,
				x: t,
				d: n,
				y: s,
				n: r,
				color: a,
				text: o,
				reaction: c
			});
		}
		line(e, t, n, s, r, a, o = 1) {
			if (e === "zap" && a === 12157439 && this.shots.length > 280) {
				this.zapTick !== this.elapsed && (this.zapTick = this.elapsed, this.zapLink.fill(undefined));
				let c = r.id & 127, l = this.zapLink[c];
				if (l && l.x === t && l.d === n && l.y === s && l.tx === r.x && l.td === r.d && l.ty === r.y) return;
				this.zapLink[c] = {
					k: e,
					x: t,
					d: n,
					y: s,
					n: o,
					color: a,
					text: "",
					tx: r.x,
					td: r.d,
					ty: r.y
				};
				this.events.push(this.zapLink[c]);
				return;
			}
			this.events.push({
				k: e,
				x: t,
				d: n,
				y: s,
				n: o,
				color: a,
				text: "",
				tx: r.x,
				td: r.d,
				ty: r.y
			});
		}
		setMen(e, t = false) {
			e = clamp(Math.floor(e), 1, statCaps.men + 1);
			let n = this.men;
			for (; this.men < e;) {
				let s = this.men, r = Cf(s, this.x, this.t);
				this.squads.push(r);
				yo(r, s, e, this.x, 0, simStepAlias, true, this.wingLine ? 0 : -1);
				!t && s - n < 18 && this.fx("deploy", r.x, -r.z, .15, 1, colorAccent);
			}
			if (!t && e > n && (this.stats.reinforced += e - n), e < n) {
				for (let s = e; s < minFn(n, e + 10); s++) {
					let r = this.squads[s];
					this.fx("deploy", r.x, -r.z, .12, -1, 16737052);
				}
				this.squads.length = e;
			}
			t && this.squads.forEach((s, r) => yo(s, r, e, this.x, 0, simStepAlias, true, this.wingLine ? 0 : -1));
		}
		charge(e) {
			let t = this.energy;
			this.energy = minFn(100, this.energy + e * (1 + .051 * this.levels.support + .09 * this.skill("boost") + .03 * this.supply));
			t < 100 && this.energy === 100 && !this.surgeCD && this.fx("charge", this.x, 0, 2, 1, colorBright2, "支援就绪");
		}
		addArmor(e) {
			this.armor = minFn(6, this.armor + e);
		}
		slotPower(e) {
			let t = maxFn(0, this.gearLevel[e] - 1);
			return e === "ammo" ? 1 + .075 * Math.sqrt(t) : e === "pet" || e === "side" || e === "suit" ? 1 + .15 * minFn(4, t) + .082 * Math.sqrt(maxFn(0, t - 4)) : 1 + .26 * minFn(4, t) + .15 * Math.sqrt(maxFn(0, t - 4));
		}
		recalc(e) {
			this.fusion.refresh(this, e);
			this.teams = this.lineup("troop").map((s) => moduleById[s].index + 1);
			let t = this.lineup("ammo");
			this.ammoLights = t.map((s) => zl[s]);
			this.revision >= 796 && (this.gunCopies = gearRank(this, this.load.gun), this.fireSpeed = y0(this.rank("gunner")), this.eliteDamage = _0(this.rank("ranger")), this.critScale = 2 + .4 * growthCurve(this.rank("core")), this.shellTime = M0(this.rank("sapper")), this.ammoBoost = 1 + .042 * t.reduce((s, r) => s + growthCurve(this.rank(r)), 0));
			this.ammoMix = 0;
			for (let s of t) this.ammoMix |= minFn(3, this.kit[s]) << 2 * moduleById[s].index;
			let n = {
				heat: 0,
				volt: 0,
				frost: 0,
				swarm: 0,
				none: 0
			};
			for (let s of slotKeys) {
				let r = new Set();
				if (this.load[s] && r.add(moduleById[this.load[s]].tag), s === "gun" && this.revision >= 796) for (let a of this.modules) r.add(moduleById[a.id].tag);
				for (let a of this.lineup(s)) r.add(moduleById[a].tag);
				for (let a of r) n[a]++;
			}
			for (let s of [
				"heat",
				"volt",
				"frost",
				"swarm"
			]) this.synergies[s] < 2 && n[s] >= 2 && this.fx("rank", this.x, 0, 2.8, n[s], parseInt(tagInfo[s][1].slice(1), 16), tagInfo[s][0] + "联动");
			this.synergies = n;
		}
		spawn() {
			if (this.rail.on && this.round === 7 && this.rail.deck < 1) return;
			let e = this.route.queue;
			for (this.round >= 6 && this.t < this.route.bossAt && this.encounters(); this.next < e.length && e[this.next].t <= this.t;) {
				let n = e[this.next++];
				if (this.boss && (this.physical || this.revision >= 792 && this.round >= 10 && n.kind === "block") || n.drop && this.enemies.length >= 76 && n.kind !== "elite") continue;
				let s = this.bot(n);
				(n.trait === 23 || n.trait === 24) && (s.x = s.px = n.phase * 7.68, s.y = -2.85);
				this.enemies.push(s);
			}
			let t = this.route.gates[this.passed];
			if (!this.gate && t && t.time - this.t < 3.35) {
				let n = db(this, this.rules === 770 && this.rail.on ? xx(this) : Vg(this)), [s, r] = this.rules === 790 ? fb(this, this.purist.pair(this, n)) : n;
				this.gate = {
					time: t.time,
					d: (t.time - this.t) * this.route.scroll,
					left: s,
					right: r,
					broken: [false, false],
					power: [0, 0],
					amber: this.info.tier > 0 && this.passed % 5 === 4
				};
			}
		}
		encounters() {
			let e = this.t, t = this.incident;
			if (t) {
				if (t.kind >= 11) {
					this.sector.step(this, t);
					return;
				}
				if (t.kind >= 7) {
					this.late.task(this, t);
					return;
				}
				if ((t.kind === 3 || t.kind === 6) && t.end - e <= 1.45 && e <= t.end && absFn(this.x - t.x) < uc) if (this.late.arm(6, e), this.charge(32), this.overdrive = maxFn(this.overdrive, 2.2), t.left) this.incident = {
					...t,
					x: -t.x,
					left: t.left - 1,
					time: e,
					end: e + 2.25
				}, this.fx("loot", t.x, 1, 1, 1, colorBright2, "接力成功 · 换边");
				else {
					let o = t.kind === 6;
					this.heal(Math.ceil(this.maxHP * (o ? .18 : .12)));
					this.charge(16);
					o && this.addArmor(2);
					this.overdrive = maxFn(this.overdrive, o ? 5.5 : 3);
					this.fx("loot", t.x, 1, 1, 1, colorBright2, o ? "接力完成 · 护甲 + 超频" : "空投回收 · 超频");
					this.incident = undefined;
				}
				else e >= t.end && (this.incident = undefined);
				return;
			}
			let n = this.route.incidents[this.incidentIndex];
			if (!n || e < n.time) return;
			if (e > n.end - (n.kind === 6 ? 1.4 : 2.85)) {
				this.incidentIndex++;
				return;
			}
			if (this.warning) return;
			if (this.incidentIndex++, n.kind >= 11) {
				this.incident = n;
				this.sector.start(this, n);
				this.fx("rank", n.x, 5, .96, 1, 5500671, this.sector.title);
				return;
			}
			this.incident = this.late.incident(this, n);
			let s = this.incident.kind;
			if (this.fx("rank", n.x, 14, 1, 1, s === 3 ? colorBright2 : 16748866, "遭遇 · " + (s >= 7 ? hg[s - 7] : Kp[s])), s >= 3) return;
			let r = this.rail.on ? Math.round((s === 2 ? 1030 : 1830) * (1 + .33 * (this.round - 6) + this.progress)) : Math.ceil(Po(this.round) * this.route.pace.unit * (s === 2 ? 735 : 1410));
			for (let a = 0; a < (s === 2 ? 2 : 1); a++) {
				let o = this.bot({
					kind: "elite",
					x: a ? -n.x : n.x,
					d: 23 - a * 1.5,
					t: 0,
					speed: 0,
					hp: r,
					trait: s === 0 ? 20 : s === 1 ? 18 : 17,
					phase: a ? Math.PI : 0,
					pattern: 0,
					aggressive: false
				});
				o.officer = s + 1;
				o.nextPulse = s === 1 ? 1.14 : 2.18 + a * .71;
				this.enemies.push(o);
			}
		}
		lieutenant(e) {
			let t = e.officer, n = e.age * (t === 3 ? 1.88 : 1.28) + e.phase, s = 1 - clamp(e.age / 1.06, 0, 1);
			if (e.d = 13.7 + 8.8 * s ** 2 + 1.1 * cosFn3(n), e.y = t === 2 ? 2.12 + sinFn2(n) * .46 : 1.34, e.x = t === 2 ? e.base * cosFn3(e.age * .91) : e.base + sinFn2(n) * (t === 1 ? .47 : 1.18), e.dx = (e.x - e.px) / simStepAlias, e.age >= .53 && e.mark < gateChance && absFn(this.x - e.x) < 1.76 && (e.mark += simStepAlias, e.mark >= gateChance && (e.mark = gateChance, this.charge(12), this.fx("shock", e.x, e.d, e.y, 2.46, colorAccent), this.hit(e, e.max * .19, false))), !(e.hp <= 0)) {
				if (!this.incident || this.t >= this.incident.end) {
					if (!this.warning) {
						let r = [clamp(this.x, -4.55, 4.55)], a = 1.85, o = 1.74;
						this.hazards.length = 0;
						this.warning = {
							spots: r,
							radius: a,
							time: o,
							ttl: o,
							heavy: true,
							power: 5,
							safe: bestLaneSpot(r, a, this.x),
							label: "撤退反击"
						};
						this.fx("alarm", this.x, 0, 2, 1, 16742213, "撤退反击");
					}
					e.hp = 0;
					return;
				}
				e.age >= e.nextPulse && (e.nextPulse += t === 2 ? 1.43 : 2.6, t === 2 ? this.spawnPair(e, "drone") : this.hazards.length < 5 && this.fireThreat(e, t === 1 ? 3 : 1));
			}
		}
		railEnemy(e, t, n, s) {
			!e && this.rules === 790 && (n += Math.max(5, this.engagement + 6 - 20), s = Math.ceil(s * 2.1));
			let r = this.bot({
				trait: e,
				x: t,
				d: n,
				hp: s,
				t: this.t,
				kind: e ? "elite" : "grunt",
				speed: e ? 0 : 5.4,
				pattern: 0,
				phase: Math.sign(t),
				aggressive: false
			});
			e >= 23 && (r.x = r.px = r.phase * 7.68, r.y = -2.85);
			this.enemies.push(r);
		}
		bot(e) {
			let t = e.kind === "elite" || e.kind === "boss";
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
				y: mb[e.kind],
				speed: e.speed,
				age: 0,
				max: e.hp,
				hp: e.hp,
				r: q0[e.kind],
				hit: 0,
				move: e.pattern,
				burn: 0,
				cold: 0,
				fire: e.aggressive ? 1 : 0,
				phase: e.phase,
				elite: t
			};
		}
		upgrade(e) {
			this.history.push(ap(e));
			let t = slotGroup(e);
			this.rules === 790 && this.purist.select(this, t, !isPenaltyEffect(e));
			let n = "slot" in e ? _u(this, e) : undefined, s = "slot" in e ? this.action(e) : "", r = this.armyRank, a = this.soldiers;
			"slot" in e && e.slot !== "gun" && this.attachKit(e);
			let c = !isPenaltyEffect(e) && this.invest(t, 1) && (this.levels[t] === 3 || this.levels[t] === 8 && this.forms[t]) ? Xf(this.levels, this.forms, t) : "";
			if ("slot" in e) {
				let l = this.load[e.slot] === e.id, h;
				if (e.slot === "gun") {
					if (!this.gunChosen) this.load.gun = e.id;
					else if (!l) {
						let u = this.modules.find((d) => d.id === e.id);
						u ? (u.rank++, u.next = this.volley) : this.modules.push({
							id: e.id,
							rank: 1,
							next: this.volley
						});
					}
					this.gearLevel.gun++;
					h = s + "·" + e.name + (this.revision >= 796 ? " Lv." + gearRank(this, e.id) : "  主枪 " + this.gearLevel.gun + " 阶");
				} else e.slot === "troop" && this.recruit(5), e.slot === "suit" && this.addArmor(e.id === "plate" ? 2 : 1), h = s + "·" + e.name + " Lv." + this.rank(e.id) + (e.slot === "troop" ? a === statCaps.men ? " · 训练 +5" : "  +" + (this.soldiers - a) + " 人" : "");
				this.known.add(e.id);
				let f = this.armyRank - r;
				f && (h += " · 晋阶 +" + f);
				this.signal(t, e.slot, e.id, 1, n || (c ? h + " · " + c : h), !!n || !!c, f, e.id);
			} else {
				let { before: l, after: h, gain: f, rise: u } = this.forecast(e);
				if (e.field === "men" ? f ? this.recruit(f) : this.setMen(h + 1) : e.field === "hp" ? this.heal(e.n) : (this[e.field] = h, e.field === "maxHP" && this.heal(h - l), e.field === "supply" && this.charge(34), e.field === "squadRank" && this.recruit(2)), isPenaltyEffect(e) && e.field === "men" && this.skill("oath") >= 3) this.formationPulse = .56, this.fx("guard", this.x, 0, .67, 1, colorBright2, "不灭军团");
				else if (isPenaltyEffect(e)) this.fx("loss", this.x, 0, .93, 1, 16734010, ap(e), "penalty");
				else {
					let d = e.field, m = h - l, g = this.armyRank - r, x = d === "men" && l === statCaps.men && f ? (e.op === "×" ? "满编 ×" + e.n : "训练 +" + f) + (g ? " · 全军 +" + g + " 阶" : " · " + this.rankXP + "/12") : d === "squadRank" ? "全军晋阶 +" + g + " · " + this.armyRank + " 阶" : d === "men" && e.op === "×" ? "士兵 ×" + e.n + "  ·  " + h + " 人" : d === "hp" ? "生命 +" + m : bo[d] + " +" + m + ([
						"rate",
						"force",
						"squadPower"
					].includes(d) ? "%" : "");
					this.signal(t, d, d, f || m, c ? x + " · " + c : x, !!c || u > 0 || d === "squadRank", g);
				}
			}
			this.recalc("slot" in e ? e.id : undefined);
		}
		gateStep() {
			let e = this.gate;
			if (!e) return;
			e.d = maxFn(0, e.time - this.t) * this.route.scroll;
			let t = this.x < 0 ? 0 : 1, n = t ? "right" : "left", s = absFn(absFn(this.x) - 3.14);
			if (isPenaltyEffect(e[n]) && s <= 1.66 && e.d < 26.68) {
				let a = 1.12 + this.info.tier * .096;
				e.power[t] = minFn(1, e.power[t] + simStepAlias / a);
				e.power[t] === 1 && (e.broken[t] = true, e[n] = n2(e[n]), this.repairs++, this.fx("repair", t ? 3.15 : -3.15, e.d, 1.8, 1, 16765505, "红门逆转"));
			}
			if (e.d > 1e-6) return;
			if (this.upgrade(e[n]), this.passed++, !isPenaltyEffect(e[n]) && this.round === 1 && this.passed <= 3 && (this.overdrive = maxFn(this.overdrive, this.passed === 1 ? 5.4 : 3.7), this.charge(9)), s < .89) {
				this.score += 100;
				this.perfect++;
				this.charge(7);
				this.late.arm(2, this.t);
				!this.levels.troop && this.levels.gun >= 5 && ++this.loneMarks >= (this.levels.gun >= 8 ? 4 : 6) && (this.loneMarks = 0, this.addArmor(1), this.fx("guard", this.x, 0, .61, 1, colorAccent, "独行护甲"));
				let a = this.mastery, o = slotGroup(e[n]);
				this.round >= 6 && !isPenaltyEffect(e[n]) && a.concentration > .68 && a.rank[a.main] >= 3 && (o === a.main || o === a.sub) && (this.soldiers && (a.main === "troop" || a.sub === "troop") || a.main === "side") && ++this.precisionKits >= 3 && (this.precisionKits = 0, this.heal(Math.ceil(Math.min(54, .085 * this.maxHP + 4))), this.addArmor(1), this.fx("guard", this.x, 0, 1, 1, 7143392, "精准补给"));
				this.fx("perfect", this.x, 0, 1.4, 1, colorBright2, "精准 +100");
			}
			this.powers.onGate(this, s < .89);
			let r = this.trial;
			s < .89 && (this.hiddenGear & 1 && this.heal(3), r >= 0 && this.passed >= 4 && this.passed <= 8 && ++this.trialHits === 3 && (this.hiddenGear |= 1 << r, this.coreCount += 2, this.charge(24), this.fx("rank", this.x, 0, 1.2, 1, colorBright2, sg[r] + " · 免费换牌")));
			this.round > 30 && this.passed % 5 === 0 && !this.coreDrop && (this.coreX = this.x < 0 ? 3.92 : -3.92, this.coreDrop = 2.16, this.stats.coreDrops++);
			e.amber && (this.rules === 770 && (this.force = minFn(statCaps.force, this.force + 20)), this.charge(12));
			this.passed % 2 === 0 && this.levels.troop && this.recruit(2 * this.skill("rescue") + (this.kit.medic ? L0(this.kit.medic) : 0));
			this.kit.aegis && this.passed % 2 === 0 && this.addArmor(this.revision >= 796 ? B0(this.kit.aegis) : 1);
			this.kit.warden && this.passed % 3 === 0 && this.addArmor(1);
			this.gate = undefined;
		}
		hurt(e, t, n = false, s = false, r = false, a = false, o = "受击", c = "collision") {
			if (this.invincible > 0 || !this.live) return;
			this.invincible = maxFn(this.invincible, .74);
			this.combo = 0;
			this.dodgeChain = 0;
			this.chainTime = 0;
			this.hits++;
			this.charge(5);
			let l = this.armor > 0;
			if (l) {
				if (this.late.arm(7, this.t), this.shieldsSpent++, this.armor = maxFn(0, this.armor - (n && !s ? this.raidCost : 1)), this.stats.armor++, r || this.fx("guard", this.x, 0, .94, 2, colorAccent, "护甲抵挡", this.armor ? "guarded" : "depleted"), this.powers.onHit(this, true, false), this.kit.hive) {
					let v = this.revision >= 796 ? F0(this.kit.hive) : 2;
					this.levels.troop ? this.recruit(v) : this.charge(9 * v);
				}
				if (this.kit.reactor && this.shock(this.x, 1.7, 10, (37 + 9 * this.gearLevel.suit) * (this.revision >= 796 ? 1 + .5 * growthCurve(this.kit.reactor) : 1)), !r) return;
			}
			let h = !n && this.soldiers > 0, f = Math.round((9 + e * 4.03) * (1 + minFn(.75, (this.round - 1) * .075) + maxFn(0, this.round - 11) * .108));
			if (!s && this.round <= 2 && (f = Math.round(f * (this.round === 1 ? .84 : .9))), h) {
				let v = minFn(this.soldiers, maxFn(1, e - (this.revision >= 796 ? D0(this.rank("veteran")) : this.kit.veteran ? 2 : 0) - this.skill("bastion"))), b = this.skill("oath"), _ = this.revision >= 791 && this.purist.active === "troop" ? 2 : 1, S = b >= 3 ? 0 : this.debt + v / (b === 2 ? 4 : b === 1 ? 2 : 1) / _, w = Math.floor(S);
				this.debt = S - w;
				w < v && (this.stats.protected += v - w, this.formationPulse = .56);
				this.lost += w;
				this.setMen(this.men - w);
				f = Math.ceil(f * .52);
			}
			if (r) {
				let v = this.round === 2 ? .156 : .201 + .013 * minFn(1, (this.round - 3) / 7) + .025 * minFn(1, this.round / 35), b = 18 + 3 * minFn(6, this.round - 3);
				f = Math.ceil(maxFn(b, this.maxHP * v) * (l ? .7 - (this.revision >= 796 ? .14 * growthCurve(this.rank("plate")) : 0) : 1) * (1 + .64 * this.fractures));
				this.fractures = minFn(5, this.fractures + 1);
			}
			let u = maxFn(1, Math.round(f * (1 - minFn(.46, minFn(.4, this.skill("rind") * .1) + minFn(.21, maxFn(0, this.levels.life - 1) * .05))))), d = this.round >= 6 && r, m = a ? this.round === 6 ? .233 : this.round < 9 ? .27 : .331 : this.round < 8 ? .17 : .215, g = d ? Math.ceil(this.maxHP * m * (l ? .84 - (this.revision >= 796 ? .14 * growthCurve(this.rank("plate")) : 0) : 1) * (1 + .38 * maxFn(0, this.fractures - 1))) : 0, x = minFn(maxFn(g, u), Math.ceil(this.maxHP * .8)), p = railActive(this) ? minFn(this.hp, maxFn(1, Math.ceil(x * .91))) : minFn(this.hp, x);
			this.hp -= p;
			this.stats.damage += p;
			let y = {
				k: "loss",
				x: this.x,
				d: 0,
				y: .93,
				n: p,
				color: 16734010,
				caption: o,
				text: "−" + p + (r ? " 破甲 ×" + this.fractures : ""),
				reaction: r ? l ? "pierced" : "heavy" : c,
				low: this.hp <= this.maxHP * .3 && this.hp + p > this.maxHP * .3
			};
			if (this.events.push(y), !this.hp && !this.revived && this.skill("glowwing")) {
				y.reaction = "revive";
				this.revived = true;
				this.stats.revivals++;
				let v = this.skill("glowwing");
				this.heal(this.maxHP * [
					0,
					.15,
					.25,
					.4
				][v]);
				v >= 2 && this.intercept(1 / 0, undefined, true);
				v >= 3 && this.addArmor(3);
				this.invincible = 1.64;
				this.signal("pet", "glowwing", "不死鸟");
			}
			if (!this.hp) {
				y.reaction = "down";
				this.end = "lost";
				this.reason = t;
				this.fx("finish", this.x, 0, 0, 0, 16728625, t);
				return;
			}
			l || this.powers.onHit(this, false, h);
			this.skill("thorn") && this.shock(this.x, 4, 6.8, this.maxHP * .4 * this.skill("thorn"));
			!this.rescued && this.skill("reflex") && this.hp < this.maxHP * .3 && (this.rescued = true, this.heal(24 * this.skill("reflex")));
		}
		graze() {
			this.stats.shards++;
			this.charge(6);
			this.skill("breath") && this.heal(4 * this.skill("breath"));
			this.score += 140;
			this.fx("graze", this.x, 0, 1.5, 1, colorBright2, "擦身 +140", "graze");
			this.kit.dash && this.shock(this.x, 6, 8, 24 + 6 * this.rank("dash"));
		}
		shock(e, t, n, s, r, a = false) {
			let o = n * n;
			this.stats.explosions++;
			for (let c of this.enemies) c.hp <= 0 || c === r || c.kind === "block" || (c.x - e) ** 2 + (c.d - t) ** 2 <= o && this.hit(c, s, a);
			this.boss && this.boss !== r && absFn(this.boss.d - t) < n + 1 && absFn(this.boss.x - e) < n + 1.4 && this.hit(this.boss, s);
		}
		hit(e, t, n = true, s, r = false, a = false) {
			if (e.hp <= 0 || e.kind === "block" || e.pd <= 0 || !this.live) return;
			if (this.rail.on) {
				if (this.round === 8 && this.nodes && (e.kind === "node" || e.kind === "boss") && !this.rail.ram || e.trait === 21 && (this.rail.unlock < 1 || absFn(this.x - e.x) > 1.75) || e.trait === 23 && e.age < rc + .15 || e.trait === 24 && e.age < ac) return;
				if (e.trait === 24) {
					if (absFn(e.base - this.x) > 1.95) return;
					t *= 1.65;
				}
			}
			if ((e.kind === "boss" || e.kind === "node") && (this.bossGuard > 0 || this.warning?.weapon?.ward || this.warning?.art && !this.warning.art.open)) return;
			if (e.kind === "boss" && this.nodes) {
				let c;
				for (let l of this.enemies) l.kind === "node" && l.hp > 0 && (!c || absFn(l.x - this.x) < absFn(c.x - this.x)) && (c = l);
				if (c) {
					this.hit(c, .256 * t, false, s, r);
					return;
				}
			}
			if (e.officer >= 4) {
				if (this.bossGuard > 0) return;
				t *= absFn(this.x - e.x) < 1.82 ? 1.72 : .46;
			} else if (e.officer) {
				if (e.mark < gateChance) return;
				t *= 1.72;
			}
			if (e.drop && e.age < Sa && (t *= .048), e.trait === 1 && absFn(e.x - this.x) < 1.7 && (t *= .49), e.trait >= 11 && e.d > 21.5 && (t *= .09), e.trait === 12 && absFn(this.x - e.x) < 1.2 && e.cold === 0 && (t *= .42), e.trait === 17 && e.age < .8 && (t *= .55), e.kind === "node" && (t *= absFn(this.x - e.x) < 1.82 ? 1.47 : .36), this.round === 5 && e.kind !== "cache") {
				let c = [
					1,
					1.39,
					2.14,
					3.67,
					14.2
				][this.breachRank];
				t *= c;
			}
			if (this.sector.fork.reward === 1 && (e.elite || e.kind === "node") && (t *= 1.25), e.kind === "boss" && this.breach > 0 && (t *= 1.25), e.brittle && e.brittle > this.elapsed && (t *= 1.2), e.cold > 0 && (t *= (this.synergies.frost >= 2 ? 1.33 : 1.17) * (1 + .3 * this.skill("fang"))), e.elite && this.kit.ranger && this.soldiers && (t *= this.eliteDamage), e.kind === "boss" && this.round >= 9) {
				let c = this.revision >= 791 && this.purist.active, l = c === "gun" && s?.src === 0 || c === "troop" && s?.src === 3, h = this.duel.absorb(this.round, t, e.max, l ? this.purist.multiplier : 1);
				t = a ? maxFn(h, minFn(t, e.max * .032)) : h;
			}
			if (e.hp = Math.max(0, e.hp - t), t > 0 && (e.hit < .012 || r && e.hit < .033)) {
				let c = e.kind === "node" || e.cold > 0, l = c ? "glass" : e.elite ? "heavy" : e.kind === "guard" || e.kind === "tank" ? "armor" : "metal";
				this.events.push({
					k: "hit",
					targetKind: e.kind,
					x: e.x,
					d: e.d,
					y: e.y,
					n: e.r,
					color: r ? 16768085 : c ? 7860223 : s?.tint ?? 16757844,
					text: s?.gun || "",
					critical: r,
					surface: l,
					at: this.elapsed,
					owner: s?.src
				});
				e.hit = .081;
			}
			if (e.kind === "boss" && !this.half && e.hp <= e.max * .5) {
				if (e.hp = e.max * .5, this.half = true, this.bossGuard = .813, this.bossWait = .74, this.round === 1 && (this.warning = undefined), this.warning && (this.bossWait = js(this.warning) + .84), this.hazards = [], this.fx("crack", e.x, e.d, e.y, 2.43, 16755538, "装甲崩解"), this.fx("shock", e.x, e.d, 1, 5, 16737300, "装甲崩解"), this.warning || this.fx("alarm", e.x, e.d, e.y, 1, 16740944, "狂暴阶段"), this.round >= 6) {
					let c = this.route.pace.mode === "reward" ? 2 : this.round < 12 ? 4 : 6, l = this.late.tier >= 5 ? 2 : this.late.tier >= 3 ? 1 : 0;
					for (let h = 0; h < l; h++) {
						let f = l === 1 && this.x < 0 ? 1 : h === 0 ? -1 : 1, u = this.bot({
							kind: "elite",
							x: f * 4,
							d: 14,
							hp: Math.ceil(e.max * (l === 1 ? .079 : .052)),
							pattern: 0,
							phase: h * Math.PI,
							speed: 0,
							t: 0,
							aggressive: false
						});
						u.officer = f === 1 ? 5 : 4;
						u.mark = gateChance;
						u.nextPulse = 2.1 + 1.25 * h;
						this.enemies.push(u);
					}
					for (let h = 0; !this.physical && h < c - l; h++) {
						let f = h % 2 ? 1 : -1, u = h >> 1;
						this.enemies.push(this.bot({
							kind: u === 1 ? "drone" : "guard",
							trait: u === 0 ? 1 : u === 1 ? 10 : 9,
							x: f * (4.54 - 1.31 * u),
							d: 19 + u * 2.9,
							hp: Math.ceil(e.max * (u ? .008 : .016)),
							pattern: u === 1 ? 3 : 1,
							speed: 4.58,
							t: 0,
							phase: f + u,
							aggressive: !this.warning && u === 0,
							drop: true
						}));
					}
					this.warning?.fatal && (this.bossGuard = maxFn(this.bossGuard, js(this.warning)));
				}
				if (!this.physical && this.round % 5 === 0) for (let c of [-1, 1]) {
					let l = this.round % 10 === 0;
					this.enemies.push(this.bot({
						kind: l ? "tank" : "drone",
						trait: l ? 7 : 3,
						x: c * 4.15,
						d: 19,
						hp: Math.round(e.max * .036),
						pattern: l ? 0 : 3,
						speed: l ? 3.75 : 4.15,
						t: 0,
						phase: c,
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
				let c = (this.seed + this.supplies) % 3, l = this.armor === 6 ? "护甲已满" : "护甲 +1";
				if (this.hp < this.maxHP * .76) {
					let h = this.hp;
					this.heal(14);
					l = "生命 +" + (this.hp - h);
				} else if (c === 0 && this.levels.troop) {
					let h = this.soldiers;
					this.recruit(4);
					l = h === 24 ? "训练 +4" : "增援 +" + (this.soldiers - h);
				} else c === 1 ? (this.overdrive = maxFn(this.overdrive, 3), l = "超频 3 秒") : this.addArmor(1);
				this.fx("loot", e.x, e.d, 1, 2, 16763944, l);
				return;
			}
			e.trait >= 11 && !this.boss && this.t >= this.coreReady && !this.coreWait && !this.coreDrop && this.t < this.route.bossAt - 7 && (this.coreWait = e.x < 0 ? -1 : 1);
			this.combo++;
			this.bestCombo = maxFn(this.bestCombo, this.combo);
			this.chainTime = 2.95;
			this.kills++;
			this.totalKills++;
			!this.boss && this.t < this.route.bossAt && this.defense.kill(e.x, e.elite, this.t) && (this.stats.bounties++, this.powers.onBounty(this), this.overdrive = maxFn(this.overdrive, this.defense.boostUntil - this.t), this.fx("loot", e.x, e.d, 1, 1, colorBright2, "击破奖励", "rapid"));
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
				owner: s?.src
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
				this.fx("clear", e.x, e.d, e.y, this.round, colorBright2, "首领击破");
				return;
			}
			if (e.officer >= 4) {
				this.fx("graze", e.x, e.d, e.y, 1, colorAccent, "残影击破 · 反噬");
				this.charge(20);
				this.stats.guardians++;
				this.boss && this.hit(this.boss, this.boss.max * .055, false);
				return;
			}
			e.officer && (this.overdrive = maxFn(4, this.overdrive), this.charge(25), this.enemies.some((c) => c.officer && c.hp > 0) ? this.fx("rank", e.x, e.d, e.y, 1, colorBright2, "双子猎手 · 还剩一名") : (this.incident = undefined, this.fx("graze", e.x, e.d, e.y, 1, colorBright2, Kp[e.officer - 1] + "击破 · 超频")));
			e.elite && (this.stats.guardians++, this.overdrive = maxFn(this.overdrive, 2.6), this.fx("gain", e.x, e.d, e.y, 1, colorBright2, "重装目标击破"));
			n && this.synergies.heat >= 2 && e.d < 35 && (this.shock(e.x, e.d, 2.36, 1.25 * this.power * this.synergies.heat, e), this.fx("shock", e.x, e.d, .5, 2.22, 16737329));
		}
		chain(e, t, n) {
			let s = e, r = this.arcs;
			r.length = 1;
			r[0] = e.id;
			for (let a = 0; a < n; a++) {
				let o, c = 21;
				for (let l of this.enemies) {
					if (l.hp <= 0 || l.kind === "block" || l.officer && l.mark < gateChance) continue;
					let h = l.x - s.x, f = l.d - s.d, u = h * h + f * f;
					u < c && !r.includes(l.id) && (c = u, o = l);
				}
				if (!o) break;
				r.push(o.id);
				this.stats.chain++;
				this.line("zap", s.x, s.d, s.y, o, 12157439);
				this.hit(o, t);
				s = o;
			}
		}
		strike(e, t) {
			e.src === 0 && this.stats.primaryHits++;
			let n = this.kit;
			if (n.fire && (t.burn = maxFn(t.burn, A0(n.fire))), n.ice || e.gun === "glacier") {
				let o = E0(n.ice || 1);
				t.cold = this.revision >= 796 ? maxFn(t.cold, o + (n.ice && e.gun === "glacier" ? .48 : 0)) : o;
			}
			let s = n.core && this.rng() < I0(n.core), r = e.damage * (s ? this.critScale : 1) * (t.elite && e.src === 3 ? this.round >= 15 ? .5 : this.round >= 6 ? .395 : .76 : t.elite && e.src === 0 ? 1 / (1 + .055 * maxFn(0, this.rounds - 3)) : 1) * (e.src === 0 && t.elite ? 1 + .35 * this.skill("pierce") : 1) * (e.src === 0 && (t.kind === "boss" || t.kind === "node") ? 1 + .45 * this.skill("duelist") : 1), a = t.hp;
			if (this.hit(t, r, true, e, !!s && e.src === 0), this.revision >= 797 && e.src === 0 && t.hp < a && this.fusion.strike(this, t, e), e.src === 0 && this.effect && this.live && this.chain(t, e.damage * (.24 + .042 * this.effect), minFn(statCapFor(this, "effect"), this.effect)), !!this.live) {
				if (e.gun === "arc" || n.spark && this.rng() < R0(n.spark)) {
					let o = this.revision >= 796 && e.gun === "arc" && n.spark;
					this.chain(t, e.damage * (o ? .85 : e.gun === "arc" ? .62 : .36), o ? 3 + bu(n.spark) : e.gun === "arc" ? 3 : bu(n.spark));
				}
				if (n.split && (e.src !== 3 || this.revision >= 796) && this.rng() < P0(n.split) && (this.shock(t.x, t.d, 1.82, e.damage * (.28 + .06 * minFn(5, n.split)), t), this.rng() < .42 && this.fx("hit", t.x, t.d, t.y, .85, 12451650)), e.gun === "nova" || e.gun === "plasma" || n.fire && this.rng() < C0(n.fire)) {
					let o = (e.gun === "plasma" ? 3.86 : e.gun === "nova" ? 2.83 : 1.8) + (this.revision >= 796 && n.fire && (e.gun === "plasma" || e.gun === "nova") ? .65 : 0);
					this.shock(t.x, t.d, o, e.damage * .67, t);
					(t.hp <= 0 || e.src !== 0 || t.hit > .04 && this.rng() < .14) && this.fx("shock", t.x, t.d, .66, o, 16743457);
				}
			}
		}
		target(e, t, n = 0) {
			let s, r = 1 / 0, a = this.engagement + 1.72;
			for (let c of this.enemies) {
				if (c.hp <= 0 || c.d < n - .32 || c.d > a || c.kind === "block" || c.officer && c.mark < gateChance || c.trait === 21 && this.x > -.98 || c.trait === 24 && absFn(c.base - this.x) > 1.95 || (c.trait === 23 || c.trait === 24) && c.age < rc) continue;
				let l = absFn(e - c.x);
				if (l > t + c.r) continue;
				let h = l * 1.52 + c.d * .48 - (c.trait === 24 || c.trait === 21 ? 10 : c.kind === "node" ? 4 : c.elite ? 1 : 0) - (this.kit.ranger && c.elite ? 4 : 0);
				h < r && (s = c, r = h);
			}
			let o = this.boss;
			return o && o.d <= a && o.d >= n && (!s || s.d > o.d) && absFn(e - o.x) < o.r + t && (s = o), s;
		}
		launch(e, t, n, s, r, a, o = 0, c, l, h = 0, f = 0) {
			let u = weaponAudioProfiles[s] || weaponAudioProfiles.rifle, d = this.load.ammo;
			this.revision >= 796 && (r *= this.ammoBoost);
			let m = u.speed, g = c ? maxFn(.09, (c.d - t) / (m + c.speed)) : .4, x = c ? c.x + c.dx * g * .5 : e, p = c ? clamp((x - e) / g, -m * .52, m * .52) : 0, y = c ? clamp((c.y - n) / g, -m * .24, m * .24) : 0, v = s === "nova" || s === "plasma" ? .2 : a === 0 ? .068 : .12, b = l || u.tint, _ = +(a === 0 && this.round === 1 && this.passed < 3) + (s === "rail" || s === "glacier" ? 6 : s === "disk" ? 4 : 1) + (this.kit.through ? k0(this.kit.through) : 0) + (a === 0 ? minFn(6, this.skill("pierce") + +(this.levels.gun >= 3)) : 0), S = this.inactive.pop(), w = op[s], A = f % 60;
			S ? (S.coat = A, S.strand = h, S.seq = this.idShots++, S.x = e, S.d = t, S.y = S.py = n, S.vx = p + o * m, S.vd = m, S.vy = y, S.style = w, S.damage = r, S.r = v, S.ammo = d, S.gun = s, S.tint = b, S.pass = _, S.special = a === 1 || a === 2 || a === 4, S.src = a, S.hits.length && (S.hits.length = 0), this.shots.push(S)) : this.shots.push({
				coat: A,
				strand: h,
				x: e,
				d: t,
				y: n,
				vx: p + o * m,
				vd: m,
				vy: y,
				py: n,
				style: w,
				r: v,
				pass: _,
				seq: this.idShots++,
				damage: r,
				ammo: d,
				gun: s,
				tint: b,
				hits: [],
				special: a === 1 || a === 2 || a === 4,
				src: a
			});
			this.stats.shots++;
		}
		fireLinks(e, t, n, s, r, a) {
			let o;
			for (let c = 0; c < this.modules.length; c++) {
				let l = this.modules[c];
				if (l.next > this.volley) continue;
				let { id: h, rank: f } = l, u = weaponAudioProfiles[h];
				l.next = this.volley + w0(f, r);
				let d = h === "gatling" ? 3 : h === "rifle" ? 2 : u.pellets, m = (c % 2 ? 1 : -1) * (1.17 + .31 * (c >> 1)), g = s * S0(f) * u.scale / (d > u.pellets ? 1.5 : 1);
				for (let x = 0; x < d; x++) {
					let p = x - (d - 1) * .5, y = h === "scatter" ? p * .117 : h === "prism" ? -p * .162 : p * .026;
					this.launch(e + m + p * (h === "prism" ? 1.32 : .22), t + (h === "gatling" ? .49 * x : 0), n + .24 + .1 * (c >> 1), h, g, 4, y, a, u.tint, 0, c + x);
				}
				(!o || c === this.volley % this.modules.length) && (o = h);
			}
			return o;
		}
		linkedShot(e, t, n, s, r) {
			let a;
			for (let u of this.modules) u.next <= this.volley && (!a || u.next < a.next) && (a = u);
			if (!a) return;
			let { id: o, rank: c } = a, l = weaponAudioProfiles[o];
			a.next = this.volley + Math.max(5, 8 - Math.min(3, c - 1));
			let h = o === "gatling" ? 3 : o === "rifle" ? 2 : l.pellets, f = s * (.55 + .17 * Math.sqrt(c - 1)) * l.scale / (h > l.pellets ? 1.5 : 1);
			for (let u = 0; u < h; u++) {
				let d = u - (h - 1) * .5, m = o === "prism" ? d * 1.5 : d * .14;
				this.launch(e + m, t + (o === "gatling" ? u * .56 : 0), n + .16, o, f, 4, o === "scatter" ? d * .154 : o === "prism" ? -d * .15 : d * .025, r, l.tint);
			}
			return o;
		}
		captainPower() {
			let e = this.revision >= 791 && this.purist.active === "gun" ? this.purist.multiplier : 1;
			return 4.1 * this.mastery.strength.gun * (1 + .082 * this.levels.gun + .127 * minFn(8, maxFn(0, this.levels.gun - 2)) + .046 * Math.sqrt(maxFn(0, this.levels.gun - 10))) * (1 + .55 * this.skill("focus")) * (1 + .075 * minFn(4, this.gearLevel.gun - 1) + .06 * Math.sqrt(maxFn(0, this.gearLevel.gun - 5))) * (this.hp < this.maxHP * .5 ? 1 + .4 * this.skill("courage") : 1) * e * (1 + .32 * growthCurve(this.gunCopies));
		}
		primaryDamage() {
			return this.power * this.gun.scale * this.slotPower("ammo") * this.captainPower() * this.ammoBoost;
		}
		squadStep() {
			let { gun: e } = this.load, t = ic(this.armyRank), n = talentTier(this, "gun"), s = qf(this.armyRank, t, this.soldiers), r = this.gun, a = 0, o = 0, c = 0, l = this.assist ? 3.25 : .72, h = this.wingLine, f = this.revision >= 791 && this.purist.active === "troop" ? this.purist.multiplier : this.purist.wings > 0 ? 1.3 : 1, u = this.rail.mode === 0 ? this.rail.find(this) : undefined;
			for (let d = 0; d < this.men; d++) {
				let m = this.squads[d];
				if (yo(m, d, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1), m.cool -= simStepAlias, m.cool > 0) continue;
				d === 0 && (a = this.power * r.scale * this.slotPower("ammo"), o = this.captainPower());
				h && d && !u && (u = this.target(this.x, 5.7));
				!c && this.soldiers && (c = f * this.mastery.strength.troop * this.squadPower * .01 * (h ? 1.22 : 1) * (1.01 + .103 * this.levels.troop + .09 * maxFn(0, this.levels.troop - 2) + .088 * this.gearLevel.troop) * (1 + .45 * this.skill("banner")) * (1 + .083 * minFn(20, this.armyRank) + .048 * minFn(60, maxFn(0, this.armyRank - 20)) + .19 * Math.pow(maxFn(0, this.armyRank - 80), .75)));
				let g = d && d <= s ? t + 1 : t, x = d % 2 ? -1 : 1, p = this.volley + d & 1 ? 1 : -1, y = d ? g ? p * .34 : x * .464 : n >= 2 ? p * .72 : .464, v = 1.21 - m.z, b = m.x + y, _ = d && this.revision >= 796 && this.teams.length ? this.teams[(d - 1) % this.teams.length] : 0, S = d ? $2(g, d, this.volley) : e, w = d === 0 && this.rail.on && this.rail.shootLock(this), A = w ? 0 : d === 0 ? r.pellets * this.rounds : this.squadRounds, T = d && u ? u : this.target(b, d === 0 && e === "seeker" ? 10 : this.kit.ranger ? l + .8 : d === 0 ? l : 1.88);
				m.yaw = T ? clamp(Math.atan2(T.x - b, maxFn(3, T.d - v)), -.62, .62) : 0;
				let M = 1.199 + (d === 0 ? .276 : g >= 3 ? .18 : 0), k = !d && this.ammoLights.length > A ? Math.floor(this.volley / Math.max(1, Math.ceil(.094 / this.reload))) : 0;
				for (let B = 0; B < A; B++) {
					let D = B - (A - 1) * .5, L = D * (e === "scatter" ? .58 / maxFn(3, A) : e === "prism" ? .097 / A : .113 / A), F = D * (e === "scatter" ? .058 : .12), q = d && B ? "rifle" : _ === 4 && S === "rifle" ? "rail" : S, J = !d && n >= 2 && A > 1 && B % 2 ? -y : y, ie = d ? this.rules === 770 && this.rail.on ? this.rail.mode === 0 ? 16757547 : this.rail.mode === 1 ? 5818111 : 5701599 : q === "rifle" ? Ng[_] || wn[g][3] : weaponAudioProfiles[q].tint : undefined, fe = absFn(J + F), ce = d ? 0 : fe < .45 ? 1 : fe < 1.04 ? 2 : 3;
					this.launch(m.x + J + F, v, M, q, d ? c : a * o, d ? 3 : 0, L + (this.rng() - .5) * .015, T, ie, ce, B + k);
				}
				this.stats.main += A;
				let I = d === 0 ? this.reload : .42 / (this.rules === 790 ? 1 + minFn(.48, this.armyRank * .002) : 1) / (this.revision >= 796 ? this.fireSpeed : this.kit.gunner ? 1.25 : 1) / (this.overdrive ? 1.45 : 1) * (.985 + m.seed * .03);
				if (m.cool += I, m.flash = d ? .056 : Math.min(.056, I * .53), m.kick = 1, d === 0) {
					this.volley++;
					A && (this.firedGap = I, this.firedSlots = A);
					let B = {
						k: "fire",
						x: b,
						d: v,
						y: M,
						n: w ? 1 : A,
						color: r.tint,
						text: e,
						at: this.elapsed,
						gap: I,
						ammoMix: this.ammoMix
					};
					if (this.events.push(B), w) continue;
					if (this.powers.volley(this, T), this.modules.length && (B.linked = this.revision >= 796 ? this.fireLinks(this.x, v, M, a * o / r.scale, I, T) : this.linkedShot(b, v, M, a * o / r.scale, T)), this.levels.gun >= 2 && this.volley % 3 === 0) {
						let D = 1 + this.skill("burst"), L = 2 * minFn(4, D);
						for (let F = 0; F < L; F++) {
							let q = (F - (L - 1) * .5) / L;
							this.launch(b + .95 * q, v, M, "seeker", this.power * o * (.76 + .21 * D), 1, q * .47, T);
						}
					}
					if (this.levels.gun >= 3 && this.volley % 5 === 0 && this.launch(b, v, M, "rail", a * o * 2.22, 1, 0, T, 8453887), this.armyRank >= 3 && this.soldiers && this.volley % 4 === 0 && T) {
						let D = minFn(3, 1 + Math.floor(this.armyRank / 5));
						for (let L of [-1, 1]) for (let F = 0; F < D; F++) this.launch(this.x + L * (1.23 + .42 * F), 1.1, 1.59, "seeker", c * 2.3, 1, L * .126, T, 16766520);
					}
					if (this.synergies.volt >= 2 && this.volley % 3 === 1 && T) {
						let D = 6 * this.power * this.mastery.strength.gun * this.synergies.volt;
						this.line("zap", b, v, M, T, 12098303, 2);
						this.hit(T, D);
						this.chain(T, D, 5);
					}
					if (this.synergies.frost >= 2 && this.volley % 4 === 0) for (let D of this.enemies) absFn(D.x - b) < 3.2 && D.d < 26 && (D.cold = this.revision >= 796 ? maxFn(D.cold, 1.32) : 1.32);
				}
			}
		}
		airdrop() {
			this.airTime = 0;
		}
		castSide(e, t, n) {
			let s = .227;
			switch (e) {
				case "orbit":
					for (let r of [-1, 1]) this.launch(this.x + r * .98, .41, 1.99, "seeker", n * 1.38, 1, 0, t, 7404031);
					break;
				case "plasma":
					this.launch(this.x - .34, .16, 1.81, "plasma", n * 9, 1, 0, t, 16747300);
					s = .789;
					break;
				case "tesla":
					t && (this.line("zap", this.x, .48, 1.89, t, 11827711, 2.5), this.hit(t, n * 6), this.chain(t, n * 3, 5));
					s = .569;
					break;
				case "disk":
					for (let r of [
						-1,
						0,
						1
					]) this.launch(this.x, .54, 1.61, "disk", n * 3, 1, r * .176, t, 6681599);
					s = .494;
					break;
				case "drill":
					this.launch(this.x + .68, .31, 1.91, "rail", n * 9.38, 1, 0, t, 16475647);
					s = .594;
					break;
			}
			return s;
		}
		summonPulse(e) {
			return clamp(1 - (this.elapsed - (this.petCasts[e] ?? -5)) / .225, 0, 1);
		}
		mobilize() {
			return this.revision !== 794 || this.end ? false : (this.revision = 795, this.petTeam.reverse(), this.petReady = 0, this.guestTime = 0, true);
		}
		companionRound(e, t, n, s, r, a, o, c, l) {
			if (this.launch(e, t, n, s, r, a, o, c, l), this.revision !== 795) return;
			let h = this.shots[this.shots.length - 1], f = maxFn(.15, c.d - t), u = maxFn(3 * simStepAlias, Math.hypot(c.x - e, f, c.y - n) / (h.vd + c.speed * .46));
			h.vd = maxFn(.15, f - c.speed * u) / u;
			h.vx = (c.x - e + o * 1.28) / u + c.dx * .72;
			h.vy = (c.y - n) / u;
		}
		castPet(e, t, n, s) {
			this.petCasts[e] = this.elapsed;
			let r = .5;
			switch (e) {
				case "wolf":
					this.line("beam", t.x, t.d, .68, n, 16751909, 1.5);
					this.hit(n, s * 9);
					this.shock(n.x, n.d, 2.56, s * 5, n);
					this.fx("shock", n.x, n.d, .3, 2.14, 16749101);
					r = .602;
					break;
				case "chopper":
					for (let a = -1; a <= 1; a++) this.companionRound(t.x + .51 * a, t.d + .5, t.y, "seeker", s * 1.21, 2, a * .084, n, 11397943);
					r = .18;
					break;
				case "titan":
					this.line("zap", t.x, t.d, 1.68, n, 10322175, 3);
					this.shock(n.x, n.d, 4.6, s * 16);
					this.fx("shock", n.x, n.d, .16, 4.6, 13339391);
					r = 1.116;
					break;
				case "warden":
					this.companionRound(t.x, t.d + .26, 1.1, "glacier", s * 5, 2, 0, n, 5299967);
					r = .38;
					break;
				case "dragon":
					this.companionRound(t.x, t.d, t.y, "plasma", s * 3.68, 2, 0, n, 16737313);
					r = .241;
					break;
				case "wisp":
					for (let a = -1; a <= 1; a++) this.companionRound(t.x + a, t.d, t.y, "seeker", s * 1.73, 2, a * .165, n, 8126338);
					r = .235;
					break;
			}
			return r;
		}
		drones() {
			this.guestTime = maxFn(0, this.guestTime - simStepAlias);
			this.wingTime = maxFn(0, this.wingTime - simStepAlias);
			this.sideTime -= simStepAlias;
			this.petTime -= simStepAlias;
			this.swarmTime -= simStepAlias;
			this.sideKick *= Math.exp(-simStepAlias * 11);
			this.petKick *= Math.exp(-simStepAlias * 7);
			let { side: e, pet: t } = this.load, n = (1 + .13 * (this.power - 1)) * (1 + .034 * (this.rounds - 1));
			if (this.mechTime -= simStepAlias, this.airTime -= simStepAlias, this.mechFlash = maxFn(0, this.mechFlash - simStepAlias), this.mech && this.mechTime <= 0) {
				let f = this.target(this.x, 9);
				if (f) {
					this.mechTime = maxFn(.55, (1.41 - .053 * this.mech) / (1 + .25 * this.skill("quench") + this.haste("swiftMech")));
					this.mechFlash = .42;
					let u = 3.6 + minFn(3, .41 * this.skill("pulse")), d = n * this.secondaryBonus("mech") * (7 + 9 * this.mech + 15 * this.shell) * (1 + .65 * this.skill("pulse")) * this.slotPower("suit");
					this.stats.mech++;
					let g = talentTier(this, "mech") ? (this.stats.mech & 1 ? 1 : -1) * 1.17 : 0;
					if (this.line("beam", this.x + g, .42, 1.85, f, 16759085, 2.4), this.fx("shock", f.x, f.d, .3, u, 16749848), this.powers.smash(this, f, u, d), this.shock(f.x, f.d, u, d), this.mech >= 3) for (let x of [-1, 1]) this.shock(f.x + x * 3.55, f.d, 2.94, .57 * d), this.fx("shock", f.x + x * 3.55, f.d, .35, 2.94, 16761924);
					this.skill("smash") && this.shock(f.x, f.d, u + 1.4, d * .54 * this.skill("smash"));
				}
			}
			let s = this.levels.support && this.airTime <= 0 ? this.target(this.x, 12) : undefined;
			if (s) {
				this.airTime = this.airInterval;
				let f = this.boss && (this.enemies.find((p) => p.kind === "node" && p.hp > 0 && absFn(p.x - this.x) < 3.7) || this.boss), u = clamp((f || s).x, -3.7, 3.7), d = 2.7 + minFn(.98, this.levels.support * .115) + (this.levels.support >= 3 && this.focus === "support" ? .78 : 0), m = this.levels.support >= 3 && this.focus === "support", g = n * this.secondaryBonus("support") * (m ? 1.32 + minFn(1.09, .21 * this.mastery.signature("support")) : 1);
				m && this.stats.air % 3 === 2 && this.addArmor(1);
				let x = minFn(1, this.supply / 7);
				this.stats.air++;
				this.powers.air(this);
				this.levels.support >= 3 && this.intercept(1 / 0, (p) => absFn(p.x - u) > d || p.d < 3);
				this.fx("support", u, 0, 1, 1, 8518399, "自动空袭", "automatic");
				for (let p of this.enemies) p.d > 0 && p.d < 26 && p.hp > 0 && p.kind !== "block" && absFn(p.x - u) <= d && (this.skill("blackout") && (p.cold = maxFn(p.cold, 1.28 + .28 * this.skill("blackout"))), this.fx("shock", p.x, p.d, .24, 1.32, 16761139), this.hit(p, g * (9 + 10 * this.levels.support + 7 * this.supply) + (p.kind === "node" ? p.max * (m ? .225 : .14) * x : 0), false));
				this.boss && absFn(this.boss.x - u) <= d && this.hit(this.boss, g * (63 + 52 * this.levels.support + 44 * this.supply) + this.boss.max * (m ? .091 : .057) * x);
			}
			if (!this.live) return;
			let r = this.revision >= 796 && this.sideTeam.length && this.elapsed >= this.sideReady;
			if (e && (this.sideTime <= 0 || r)) {
				let f = this.target(this.x, 9), u = n * 1.23 * this.secondaryBonus("side") * this.slotPower("side") * (.51 + .61 * this.levels.side + .77 * this.mount) * (1 + .75 * this.skill("heavy") + .18 * maxFn(0, this.skill("cycle") - 5)), d = this.sideTime <= 0;
				d && (this.sideKick = 1);
				let m = d ? this.castSide(e, f, this.revision >= 796 ? u * qo(this.rank(e)) : u) : 0;
				if (r) {
					this.sideReady = 1 / 0;
					for (let g of this.sideTeam) {
						if (!this.live) break;
						if (this.elapsed < this.assistAt[g]) {
							this.sideReady = minFn(this.sideReady, this.assistAt[g]);
							continue;
						}
						let x = f && f.hp > 0 ? f : this.target(this.x, 9);
						if (!x && g === "tesla") {
							this.sideReady = minFn(this.sideReady, this.elapsed + .08);
							continue;
						}
						this.wing = g;
						this.wingTime = .36;
						let p = this.rank(g);
						this.castSide(g, x, u * .72 * qo(p));
						this.assistAt[g] = this.elapsed + T0(p, false) * this.shellTime / (1 + Math.min(.52, this.haste("swiftSide")));
						this.sideReady = minFn(this.sideReady, this.assistAt[g]);
					}
				} else if (this.revision < 796 && this.sideTeam.length && this.elapsed >= this.sideReady) {
					let g = this.sideTeam[this.sideTurn++ % this.sideTeam.length];
					this.wing = g;
					this.wingTime = .45;
					this.castSide(g, f, u * (.56 + .12 * Math.sqrt(this.rank(g))));
					this.sideReady = this.elapsed + 1.28 / Math.sqrt(this.sideTeam.length);
				}
				if (d) {
					if (this.levels.side >= 3) for (let g of [-1, 1]) this.launch(this.x + g * .54, .68, 1.4, "disk", u * 1.86, 1, g * .14, f, 9551615);
					if (this.levels.side) {
						let g = 1 + this.skill("twin");
						for (let x = 0; x < minFn(4, g); x++) for (let p of [-1, 1]) this.launch(this.x + p * (.84 + x * .224), .8, 1.92, "seeker", u * (.88 + .18 * g), 1, p * .123, f, 16614766);
					}
					this.sideTime = m * (this.revision >= 796 ? this.shellTime : this.kit.sapper ? .74 : 1) / minFn(3, 1 + .35 * this.skill("cycle") + this.haste("swiftSide"));
					this.stats.side++;
					this.powers.side(this, f);
					this.fx("muzzle", this.x, .37, 1.87, 1, colorBright2, e);
				}
			}
			if ((this.escorts || this.synergies.swarm >= 2) && this.swarmTime <= 0) {
				this.swarmTime = maxFn(.17, .36 / (1 + .32 * this.skill("clockwork")));
				let f = this.escorts + (this.synergies.swarm >= 2 ? 2 : 0), u = this.target(this.x, 11);
				for (let d = 0; d < f; d++) this.launch(this.x + (d % 2 ? -1 : 1) * (1.54 + .38 * (d >> 1)), 1.38, 2.69, "seeker", n * (3.92 + 1.12 * this.levels.pet), 2, 0, u, 11468626);
				this.stats.pet += f;
				this.stats.wingmen += f;
			}
			let a = this.revision >= 795 && this.petTeam.length && this.elapsed >= this.petReady;
			if (!t || this.petTime > 0 && !a || this.revision >= 795 && !this.live) return;
			let o = this.petTime <= 0, c = this.petPosition(), l = this.revision === 795 ? this.petTarget(t, c) : this.target(this.x, 11);
			if (!l && (!a || this.revision !== 795)) return;
			o && l && (this.powers.pet(this, l), this.petAim = {
				x: l.x,
				d: l.d
			}, this.petKick = 1, this.stats.pet++);
			let h = n * 1.36 * this.secondaryBonus("pet") * this.slotPower("pet") * (.49 + .72 * this.levels.pet + .8 * this.companion) * (1 + .65 * this.skill("bond") + .12 * this.skill("nest"));
			if (o && l && (this.petTime = this.castPet(t, c, l, this.revision >= 795 ? h * qo(this.rank(t)) : h)), a) {
				this.petReady = 1 / 0;
				for (let f of this.petTeam) {
					if (!this.live) break;
					if (this.elapsed < this.assistAt[f]) {
						this.petReady = minFn(this.petReady, this.assistAt[f]);
						continue;
					}
					let u = this.petPosition(true, f), d = this.rank(f), m = this.revision === 795 ? this.petTarget(f, u) : l && l.hp > 0 ? l : this.target(this.x, 11);
					if (!m) {
						if (this.petReady = minFn(this.petReady, this.elapsed + .058), this.revision === 795) continue;
						break;
					}
					this.guest = f;
					this.guestTime = .42;
					let g = this.castPet(f, u, m, h * .8 * qo(d)), x = this.revision === 795 ? .64 + .48 * g : 1;
					this.revision === 795 && this.stats.pet++;
					this.assistAt[f] = this.elapsed + x * T0(d, true) / (1 + Math.min(.52, this.haste("swiftPet")));
					this.petReady = minFn(this.petReady, this.assistAt[f]);
					this.fx("pet", u.x, u.d, u.y, 1, colorAccent, f);
				}
			} else if (this.revision < 795 && this.petTeam.length && this.elapsed >= this.petReady && this.live) {
				let f = this.petTeam[this.petTurn++ % this.petTeam.length], u = l && l.hp > 0 ? l : this.target(this.x, 11);
				if (u) {
					this.guest = f;
					this.guestTime = .81;
					let d = this.petPosition(true);
					this.castPet(f, d, u, h * (.67 + .13 * Math.sqrt(this.rank(f))));
					this.petReady = this.elapsed + 1.54 / Math.sqrt(this.petTeam.length);
					this.fx("pet", d.x, d.d, d.y, 1, colorAccent, f);
				}
			}
			!o || !l || (this.petTime /= minFn(2.5, 1 + .17 * this.skill("bond") + this.haste("swiftPet")), this.levels.pet >= 3 && l.hp > 0 && this.chain(l, h * 2.36, 3), this.skill("echo") && (this.shock(l.x, l.d, 2.26, h * 1.24 * this.skill("echo")), this.fx("shock", l.x, l.d, .25, 2.26, 10485607)), this.fx("pet", c.x, c.d, c.y, 1, colorAccent, t));
		}
		petTarget(e, t) {
			let n = e === "titan" || e === "wolf" ? 0 : t.d + .96;
			return this.target(t.x, 12, n);
		}
		petPosition(e = false, t = this.guest, n = false) {
			let s = e ? t : this.load.pet, r = s === "chopper" || s === "wisp" || s === "dragon", a = this.x * .17;
			if (this.revision === 795 || n && this.revision < 795) {
				let l = e ? 1 + this.petTeam.indexOf(s) : 0, h = l >> 1, f = l % 2 ? -1 : 1, u = clamp((f * this.x - .48) / 2.86, 0, 1), d = u * u * (3 - 2 * u), m = f * (4.29 + .095 * h - h * 2.83 * d) + .063 * sinFn2(this.elapsed * 1.8 + l), g = 2.68 + h * 2.68 + (4.67 - 1.99 * h) * d - (r ? 1.18 : 0) + .068 * cosFn3(this.elapsed * 2.1 + l);
				return {
					x: m,
					d: g,
					y: r ? 1.63 + .13 * sinFn2(this.elapsed * 3.17 + l) : 0
				};
			}
			if (this.revision >= 796) {
				let l = e ? 1 + this.petTeam.indexOf(s) : 0, h = l >> 1, f = l % 2 ? -1 : 1;
				return {
					x: clamp(this.x * .65 + f * (2.72 + h * .52) + sinFn2(this.elapsed * 1.8 + l) * .105, -4.86, 4.86),
					d: 2.36 + h * 3.04 - (r ? 1.64 : 0) + cosFn3(this.elapsed * 2.8 + l) * .13,
					y: r ? 2.21 + sinFn2(this.elapsed * 3.1 + l) * .17 : 0
				};
			}
			let o = clamp(this.x * .46 + (e ? -3.46 : 3.46) - a + sinFn2(this.elapsed * 1.72) * .32, -5.8, 5.8), c = r ? 3.63 + sinFn2(this.elapsed * 3.1) * .21 : 0;
			return {
				x: o,
				d: (r ? 2.21 : 3.66) + cosFn3(this.elapsed * 2.85) * .26,
				y: c
			};
		}
		fly() {
			let e = this.shots, t = e.length;
			if (!t) return;
			let n = this.warning?.weapon, s = n && P2(n, this.x), r = 0, a = this.enemies, o = a.length, c = this.boss, l = this.contacts, h = this.engagement, f = this.fireLine;
			l.rebuild(a, c, h, !!this.kit.ranger);
			let u = op.seeker, d = l.closest, m = l.high, g = Math.max(l.last + .32, c?.d ?? -1 / 0);
			for (let x = 0; x < t; x++) {
				let p = e[x], y = p.d, v = y + p.vd * simStepAlias, b = p.x;
				if (v > f) {
					this.inactive.push(p);
					continue;
				}
				if ((v < d || v > m) && (!s || p.src !== 0 || y >= s.d + s.r) && p.style !== u) {
					let w = b + p.vx * simStepAlias;
					if (absFn(w) > 10) {
						this.inactive.push(p);
						continue;
					}
					p.x = w;
					p.d = v;
					p.py = p.y;
					p.vy !== 0 ? p.y = clamp(p.y + p.vy * simStepAlias, .25, 3.5) : (p.y < .25 || p.y > 3.5) && (p.y = clamp(p.y, .25, 3.5));
					r !== x && (e[r] = p);
					r++;
					continue;
				}
				let _ = s && p.src === 0 && y < s.d + s.r;
				if (_) {
					let w = maxFn(.019, (s.d - y) / p.vd);
					p.vx = clamp((s.x - b) / w, -p.vd * .78, p.vd * .78);
					p.vy = clamp((s.y - p.y) / w, -p.vd * .48, p.vd * .48);
				} else if (y <= g && p.style === u) {
					let w = l.seek(b, y, c);
					if (w) {
						let A = maxFn(.044, (w.d - y) / (p.vd + w.speed));
						p.vx += clamp((w.x - b) / A - p.vx, -4.86, 4.86);
						p.vy += clamp((w.y - p.y) / A - p.vy, -1.68, 1.68);
					}
				}
				let S = b + p.vx * simStepAlias;
				if (absFn(S) > 10) {
					this.inactive.push(p);
					continue;
				}
				if (p.x = S, p.d = v, p.py = p.y, p.y = clamp(p.y + p.vy * simStepAlias, .25, 3.5), _ && I2(this, n, s, p, y)) {
					this.inactive.push(p);
					continue;
				}
				if (this.chest || v < d || v > m) {
					e[r++] = p;
					continue;
				}
				for (let w = l.firstHit(S, v); w !== 0; w = l.next(w)) {
					let A = l.id(w), T = A < o ? a[A] : c, M = T.r + p.r;
					if (!(T.hp <= 0 || T.d - M > v || T.d + M < y || absFn(T.x - S) > M || p.hits.length && p.hits.includes(T.id))) {
						if (T.kind === "boss" && this.bossGuard > 0) {
							p.pass = 0;
							break;
						}
						if (this.strike(p, T), --p.pass <= 0 || (p.hits.push(T.id), !this.live)) break;
					}
				}
				if (p.pass > 0 ? e[r++] = p : this.inactive.push(p), this.end) break;
			}
			e.length = r;
		}
		fireThreat(e, t) {
			let n = clamp(this.x, -5.52, 5.52);
			for (let s = 0; s < t; s++) {
				let r = n + (s - (t - 1) * .5) * (t > 3 ? 2.64 : 3.23);
				if (absFn(r) > 6.48) continue;
				let a = (e.elite ? 1.45 : 1.42) - this.info.tier * .096 + this.route.pace.warning;
				this.hazards.push({
					origin: L2(e, a, r - n),
					x: e.x,
					d: e.d,
					vx: (r - e.x) / a,
					spd: e.d / a,
					wait: .34,
					rad: e.elite ? .65 : .51,
					power: 3 + this.info.tier + (e.elite ? 2 : 0)
				});
			}
			this.fx("warn", e.x, e.d, e.y, t, 16728642);
		}
		separation(e, t, n) {
			return maxFn(absFn(this.x - n), absFn(e + (this.x - e) * t - n));
		}
		intercept(e = 1 / 0, t, n = false) {
			let s = this.hazards;
			this.contactIndex >= 0 && this.rules === 790 && (s = this.hazards = s.slice(0, this.contactCount).concat(s.slice(this.contactIndex + 1)), this.contactIndex = -1);
			let r = n && this.warning && !this.warning.fatal, a;
			if (t ? this.hazards = s.filter((o) => t(o) ? true : (a ??= o, false)) : e === 1 / 0 ? (a = s[0], this.hazards = []) : e > 0 && (a = s.splice(0, e)[0]), r) {
				let o = this.warning;
				o.art && this.arts.finish(this);
				o.weapon && this.recoverWeapon(o.weapon);
				this.warning = this.revision >= 792 && this.round >= 10 && this.boss ? o.next : undefined;
				this.warning && this.fx("alarm", this.x, 0, 2, 1, 16738359, this.warning.label || "换位");
			}
			if (a || r) {
				let o = a && a.spd > 0 ? So(a) : undefined;
				this.fx("shock", o?.x ?? a?.x ?? this.x, Math.max(.35, o?.d ?? a?.d ?? 3), o?.y ?? .76, 1.08, 8649471, "", "intercept");
			}
		}
		recoverWeapon(e) {
			if (this.boss && isBossA(e.id)) {
				let t = this.boss;
				this.retreat = {
					at: this.t,
					x: t.x,
					d: t.d,
					y: t.y
				};
			}
			this.bossWait = e.up ? e.up.step + 1 === e.up.total ? 1.18 : .72 : this.half ? .56 : .79;
		}
		resolveWeapon(e, t) {
			let n = e.weapon, s = C2(this, e, t);
			if (s) if (this.warning = undefined, this.recoverWeapon(n), s === "hit") {
				let r = this.hp, a = this.armor, o = this.stats.damage, c = this.commander + " · " + n.name;
				this.hurt(e.power, c, true, false, true, true, n.name, "zoneHit");
				this.stats.damage > o && (this.lastImpact = {
					boss: this.commander,
					move: n.name,
					tip: k2(n),
					loss: this.stats.damage - o,
					prior: r,
					shield: a
				}, this.fx("shock", this.x, .31, .76, 1.46, 16742467));
			} else this.fractures = 0, this.charge(s === "break" ? 16 : 9), s === "break" ? (this.overdrive = maxFn(this.overdrive, 1.24), this.boss && this.fx("crack", this.boss.x, this.boss.d, this.boss.y, 1.54, 6946789, "反制成功")) : this.fx("bullet", this.x, 0, .8, 1, colorAccent, "", "dodge");
		}
		hazardsStep(e = this.x) {
			let t = this.hazards, n = 0;
			for (let r = 0; r < t.length; r++) {
				let a = t[r];
				if (a.wait > 0) B2(this, a), a.wait -= simStepAlias;
				else {
					if (a.spd > 0 && a.d <= a.spd * simStepAlias) {
						let o = _o(a), c = this.separation(e, a.d / (a.spd * simStepAlias), o), l = c < enemyOuterRadius(a), h = this.stats.damage;
						if (l ? (this.contactIndex = r, this.contactCount = n, this.hurt(a.power, "遭到敌方能量弹冲击", false, false, false, false, "能量弹", "energy"), this.contactIndex = -1) : c < a.rad + 1 && this.graze(), this.fx("shock", o, 0, .08, l ? 1.34 : .54, this.stats.damage > h ? 16728099 : 9101311), !this.live || this.hazards !== t) return;
						continue;
					}
					a.x += a.vx * simStepAlias;
					a.d -= a.spd * simStepAlias;
				}
				t[n++] = a;
			}
			t.length = n;
			let s = this.warning;
			if (s?.weapon) {
				this.resolveWeapon(s, e);
				return;
			}
			if (s && (s.tracking || s.hold || s.star !== undefined) && g2(s, this.x, simStepAlias), !(s?.art && (this.arts.step(this, s), s !== this.warning))) {
				if (s && s.ttl < .48 && !s.late) {
					for (let r of s.spots) if (absFn(this.x - r) < s.radius) {
						s.late = true;
						break;
					}
				}
				if (s && (s.ttl -= simStepAlias) <= 0) {
					let r = clamp(1 + s.ttl / simStepAlias, 0, 1), a = 100;
					for (let l of s.spots) a = minFn(a, this.separation(e, r, l)), this.fx("shock", l, 0, .14, s.radius * 1.69, 16729126), this.fx("shock", l, 4, .14, s.radius * 1.41, 16749864);
					let o = !!s.hold && (s.charge || 0) + 1e-6 < s.hold, c = s.star !== undefined && !s.touched;
					if (a < s.radius) if (this.dodgeChain = 0, s.fatal) this.stats.damage += this.hp, this.hp = 0, this.hits++, this.end = "lost", this.reason = this.commander + " · " + (s.pursuit || getBoss(this.round).finisher) + " · 未离开红区", this.fx("finish", this.x, 0, 0, 0, 16728625, this.reason, "down");
					else {
						let l = s.weather !== undefined ? s.label : s.pursuit || s.flank || (s.style !== undefined ? getBoss(this.round).skill : s.label || (s.heavy ? "破甲重击" : "空袭")), h = s.style !== undefined ? this.commander + " · " + l : l + " · 未离开红区", f = this.stats.damage;
						this.hurt(s.power, h, true, !!s.flank, !!s.heavy, s.style !== undefined, l, "zoneHit");
						s.flank && (this.stats.lineDamage += this.stats.damage - f);
					}
					else if ((o || c) && this.live) {
						this.dodgeChain = 0;
						let l = c ? "漏星追击" : "蓄盾追击", h = d2(this.x, s.power, s.fatal ? 3.35 : 1.85);
						this.warning = {
							...h,
							pursuit: l,
							style: s.style,
							heavy: s.heavy,
							fatal: s.fatal,
							next: s.next
						};
						this.boss && (this.bossWait += h.time);
						this.fx("alarm", this.x, 0, 2, 1, 16738359, l);
						return;
					} else if (s.late || this.fx("bullet", this.x, 0, .8, 1, colorAccent, "", "dodge"), s.heavy && this.late.arm(3, this.t), s.late ? (this.perfectDodges++, this.dodgeChain++, this.reflexTime = .17, this.charge(10), this.score += 240, this.dodgeChain % 3 === 0 && (this.overdrive = maxFn(this.overdrive, 3.6)), this.fx("perfect", this.x, 0, 1.12, this.dodgeChain, 5701578, this.dodgeChain % 3 ? "极限闪避" : "三连闪避 · 超频", "evade")) : this.dodgeChain = 0, this.fractures && (this.fractures = 0, this.fx("graze", this.x, 0, 1.5, 1, colorAccent, "闪避 · 破甲解除", "counter")), a < s.radius + .66 && this.graze(), s.heavy && this.forms.life && this.hp < this.maxHP && this.heal((this.maxHP - this.hp) * .06), this.boss) {
						this.charge(16);
						let l = this.enemies.filter((f) => f.kind === "node" && f.hp > 0), h = l.length ? l : [this.boss];
						for (let f of h) this.line("beam", s.spots[0], 0, .56, f, 6750207, 3), this.hit(f, f.max * (f.kind === "node" ? .18 : .037) * (1 + minFn(.54, this.levels.life * .062)), false);
						this.duel.invite(this, s);
						this.fx("graze", this.x, 0, 1.9, 1, colorAccent, "闪避反击", "counter");
					}
					s.art ? this.arts.finish(this, s.art) : this.late.tier && this.boss && !s.next && s.style !== undefined && (this.bossWait = maxFn(this.bossWait, 1.62));
					this.warning = this.live ? s.next : undefined;
					this.warning && this.fx("alarm", this.x, 0, 2, 1, 16738359, this.warning.label || "换位");
				}
			}
		}
		bots() {
			for (let e of this.enemies) {
				if (e.px = e.x, e.pd = e.d, e.age += simStepAlias, e.hit = maxFn(0, e.hit - simStepAlias), e.cold = maxFn(0, e.cold - simStepAlias), e.burn > 0 && (e.burn -= simStepAlias, this.hit(e, simStepAlias * this.power * 3.56, false)), e.kind === "node" || e.hp <= 0) continue;
				if (e.trait === 23 || e.trait === 24) {
					if (e.age < ac) {
						let s = clamp((e.age - rc) / (ac - rc), 0, 1);
						e.x = e.phase * 7.68 + (e.base - e.phase * 7.68) * s;
						e.y = -2.85 + (e.trait === 24 ? 4.21 : 3.69) * s + sinFn2(s * Math.PI) * 4.2;
						e.dx = 0;
						continue;
					}
					e.y = mb[e.kind];
					e.x = e.base;
					e.dx = 0;
					e.trait === 24 ? (e.mark = clamp((e.age - ac) / 4.9, 0, 1), e.mark >= 1 && (e.hp = 0, this.rail.lost++, this.fx("alarm", e.x, e.d, 1, 1, 16752948, "电芯被盗"))) : e.d -= e.speed * simStepAlias * (e.cold > 0 ? .66 : 1);
					continue;
				}
				if (e.trait === 21 || e.trait === 22) {
					e.d = 12.3 + 13.7 * (1 - clamp(e.age / 1.32, 0, 1)) ** 2 + .8 * sinFn2(e.age * 2.1 + e.phase);
					e.x = e.base + .72 * sinFn2(e.age * 1.58 + e.phase);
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
				if (e.drop && e.age < Sa) {
					e.d -= simStepAlias * 3.4;
					continue;
				}
				e.drop && e.speed < 5.4 && e.d < 12.4 && (e.speed = 7.42);
				let t = e.cold > 0 ? .66 : 1;
				e.trait === 5 && e.d < 15 && e.pd >= 15 - simStepAlias * e.speed && e.speed < 17 && (e.speed *= 1.65, this.fx("warn", e.x, e.d, 1, 1, 16763425));
				e.d -= e.speed * simStepAlias * t;
				let n = e.trait;
				if (n >= 11 && (n === 11 && (e.x = clamp(e.base * cosFn3(e.age * 1.38), -5.7, 5.7), e.y = 1.84 + .52 * sinFn2(e.age * 4)), n === 12 && (e.x = clamp(e.base + sinFn2(e.age * 2.4) * 1.8, -5.67, 5.67)), n === 13 && e.d < 20 && e.age < 2.32 && (e.d += e.speed * simStepAlias * t * .87), n === 14 && (e.d -= e.speed * simStepAlias * t * .7 * sinFn2(e.age * 5), e.x = clamp(e.base + 1.98 * sinFn2(e.age * 2.95), -5.6, 5.6)), n === 15 && e.d < 19 && e.d > 8 && (e.x += clamp(-e.x, -4 * simStepAlias, 4 * simStepAlias), e.d -= e.speed * simStepAlias * .57 * t), n === 16 && (e.x = clamp(e.base + cosFn3(e.age * 2.3) * .78, -5.6, 5.6)), n === 17 && (e.x = clamp(e.base + 2.25 * sinFn2(e.age * 2.7), -5.6, 5.6), e.y = 1.6 + .52 * cosFn3(e.age * 2.7)), n === 18 && e.d < 12.4 && e.nextPulse > 0 && (this.fireThreat(e, 1), e.nextPulse = 0), n === 19 && (e.x = clamp(e.base * cosFn3(e.age * 2.32), -5.78, 5.78), e.y = 1.83 + .51 * sinFn2(e.age * 6.4)), n === 20 && e.d < 22 && e.nextPulse > 0 && (this.spawnPair(e, "skitter"), e.nextPulse = 0)), e.move === 1 && (e.x = clamp(e.base + 1.07 * sinFn2(e.age * 2.35 + e.phase), -5.84, 5.84)), e.move === 2 && !(e.trait === 5 && e.d < 15) && (e.x = clamp(e.base + .62 * sinFn2(e.age * 3.32 + e.phase), -5.84, 5.84)), e.move === 3 && (e.y = 2.18 + .46 * sinFn2(e.age * 3.99 + e.phase), e.x = clamp(e.base + 1.35 * sinFn2(e.age * 2.1 + e.phase), -5.88, 5.88)), e.move === 4 && (e.x = sinFn2(e.age * 1.37 + e.phase) * 2.76), e.move === 5 && e.d > 8 && (e.x += clamp(this.x - e.x, -2.6 * simStepAlias, 2.6 * simStepAlias)), e.dx = (e.x - e.px) / simStepAlias, e.fire) {
					if (this.round >= 6 && (this.warning?.style !== undefined || this.hazards.length >= 8)) {
						e.fire = 0;
						continue;
					}
					let s = this.route.pace.mode === "summit", r = e.elite && (s || this.route.pace.mode === "surge" || this.round >= 5 && this.route.pace.mode !== "reward" && this.t > 45);
					e.d < (r ? 28.8 : s ? 25.4 : this.round >= 5 && this.route.pace.mode === "build" && this.t > 50 ? 25.8 : 21.4) && (e.fire = 0, this.fireThreat(e, r && s ? 5 : this.round >= 2 && (e.elite || e.trait === 4 || e.trait === 13) ? 3 : 1));
				}
				if (e.trait === 3 && e.d < 24 && e.d > 4 && e.age >= e.nextPulse) {
					e.nextPulse = e.age + 1.18;
					let s = 0;
					for (let r of this.enemies) if (r.hp > 0 && r.hp < r.max && absFn(r.x - e.x) < 5 && absFn(r.d - e.d) < 7 && r !== e && (r.hp = minFn(r.max, r.hp + r.max * .26), this.line("beam", e.x, e.d, e.y, r, 6881196), ++s === 3)) break;
				}
				e.trait === 7 && e.d < 24 && e.d > 6 && e.age >= e.nextPulse && (e.nextPulse = e.age + 1.76, this.spawnPair(e, "drone"));
			}
		}
		spawnPair(e, t) {
			if (!(this.enemies.length > 88)) for (let n of [-1, 1]) this.enemies.push(this.bot({
				kind: t,
				x: clamp(e.x + n * .96, -5.7, 5.7),
				d: this.rules === 790 ? maxFn(this.fireLine + 5.5, e.d + 3) : maxFn(7, e.d),
				hp: maxFn(1, Math.round(e.max * .16)),
				pattern: t === "drone" ? 3 : 2,
				speed: 12.45,
				t: 0,
				phase: e.phase + n,
				aggressive: false
			}));
		}
		cross(e = this.x) {
			let t = 0;
			for (let n of this.enemies) if (!(n.hp <= 0)) {
				if (n.pd > 0 && n.d <= 0 && n.kind !== "cache") {
					let s = n.pd / (n.pd - n.d), r = n.px + (n.x - n.px) * s, a = maxFn(absFn(this.x - n.x), this.separation(e, s, r)), o = n.r + enemyRadius;
					if (a < o) {
						let c = this.round === 5 && (n.kind === "tank" || n.kind === "guard" || n.elite);
						this.hurt((n.kind === "block" ? 5 : n.elite ? 7 : n.kind === "tank" ? 4 : 2) + this.info.tier, n.kind === "block" ? "撞上了红色路障" : "机械军团突破防线", false, false, c, false, n.kind === "block" ? "路障" : "敌军冲撞", n.kind === "block" ? "barrier" : "collision");
						this.fx("shock", n.x, 0, .22, 1.41, 16736038);
						continue;
					}
					n.kind === "block" && a < o + .66 && this.graze();
					n.kind !== "block" && this.t < this.route.bossAt && (this.stats.leaks++, this.defense.leak(n.x, n.elite, this.t) && this.fx("warn", n.x, 0, .4, 1, 16745034));
				}
				n.d > -5.56 && (this.enemies[t++] = n);
			}
			this.enemies.length = t;
			for (let n of this.defense.sides) {
				if (!this.live) break;
				let s = this.defense.tick(n, this.x, this.t);
				s > 0 ? (this.stats.rescues++, this.fx("guard", this.x, 0, .54, 1, colorAccent, "回防")) : s < 0 && (this.stats.failures++, n.counter = maxFn(n.counter, -s));
			}
			if (this.live && !this.warning && !this.incident && !(this.physical && this.boss)) for (let n of this.defense.sides) {
				if (!n.counter) continue;
				let s = n.name + "路反击", r = 1.8;
				this.warning = {
					spots: [-n.sign * 2.94],
					radius: 3.54,
					time: r,
					ttl: r,
					safe: n.sign * 3.14,
					power: n.counter,
					flank: s
				};
				n.counter = 0;
				this.fx("alarm", this.x, 0, 2, 1, 16738359, s);
				break;
			}
		}
		collectStep() {
			this.coreWait && this.passed && !this.gate && this.t - this.route.gates[this.passed - 1].time < .25 && (this.coreX = 3.92 * this.coreWait, this.coreWait = 0, this.coreDrop = 2.21, this.coreReady = this.t + 21, this.stats.coreDrops++);
			this.coreDrop && (this.coreDrop = maxFn(0, this.coreDrop - simStepAlias), this.coreDrop <= .52 && absFn(this.coreX - this.x) < 1.36 && (this.late.arm(6, this.t), this.coreCount++, this.stats.cores++, this.coreDrop = 0, this.round > 30 && (this.overdrive = maxFn(3, this.overdrive)), this.charge(12), this.powers.collect(this), this.fx("loot", this.x, 0, 1.56, 1, colorBright2, "星核反攻")));
		}
		shadow(e) {
			let t = e.officer === 4 ? -1 : 1;
			e.x = t * (3.63 + 1.1 * cosFn3(e.age * 1.31 + e.phase));
			e.d = 12.8 + 1.12 * sinFn2(e.age * 1.63 + e.phase);
			e.y = 1.38 + .23 * cosFn3(e.age * 3);
			e.dx = (e.x - e.px) / simStepAlias;
			!this.warning && this.bossGuard <= 0 && (e.nextPulse -= simStepAlias);
		}
		echoAttack() {
			for (let e of this.enemies) {
				if (e.officer < 4 || e.hp <= 0 || e.nextPulse > 0) continue;
				if (this.physical) {
					if (this.bossWait > 0 || this.retreat) return false;
					let r = this.late.tier >= 7 ? this.enemies.find((o) => o !== e && o.officer >= 4 && o.hp > 0) : undefined, a = this.warning = E2(this, e, r);
					return this.bossWait = a.time, this.fx("alarm", e.x, e.d, e.y, 1, 12950271, a.pursuit), true;
				}
				let t = 6 + (this.seed + this.round * 5 + e.officer * 3) % 9, n = Vl(t, 0, this.x, true);
				for (let r = n; r; r = r.next) r.pursuit = "残影 · " + getBoss(t).skill;
				let s = this.late.tier >= 7 && this.enemies.find((r) => r !== e && r.officer >= 4 && r.hp > 0);
				if (s) {
					let r = 6 + (this.seed + this.round * 5 + s.officer * 3) % 9, a = Vl(r, 0, n.safe ?? this.x, true);
					n.next = a;
					a.next = undefined;
					n.step = 1;
					a.step = 2;
					n.total = a.total = 2;
					a.pursuit = "残影 · " + getBoss(r).skill;
					s.nextPulse = 8;
				}
				return this.warning = n, this.hazards.length = 0, this.bossWait = js(n) + .75, e.nextPulse = 8, this.fx("alarm", this.x, 0, 1.6, 1, 16746586, n.pursuit), true;
			}
			return false;
		}
		bossStep() {
			let e = getBoss(this.round), t = e?.motif ?? -1;
			if (this.t < this.route.bossAt || this.rail.on && !this.rail.ready) {
				if (this.incident) return;
				let l = this.route.fronts?.[this.front];
				if (l && this.t >= l.time && (this.front++, !this.warning && this.t - l.time < .3 && !this.rail.guard && !this.enemies.some((h) => h.trait === 24))) {
					Yf(this, l);
					return;
				}
				if (e && this.t >= this.omenAt && this.t < this.route.bossAt - 9 && !this.warning) {
					let h = this.round >= 9 && this.omens % 3 === 1 ? this.duel.followup(this, 1) : Vl(this.round, this.omens, this.x, false), f = this.route.incidents[this.incidentIndex];
					if (f && this.omens && f.time < this.t + js(h) + .18) {
						this.omenAt = f.end + (f.left || 0) * 2.25 + .31;
						return;
					}
					if (this.omens++, this.t + js(h) >= this.route.bossAt - .9) {
						this.omenAt = 1 / 0;
						return;
					}
					this.warning = h;
					let u = this.route.pace.mode === "reward", d = this.round < 9 ? 25.8 : this.round < 15 ? 22.6 : this.round < 21 ? 19.8 : 17.9;
					this.omenAt = this.t + maxFn(d + (u ? 6 : 0), js(h) + 7);
					this.hazards.length = 0;
					this.fx("alarm", this.x, 0, 2, 1, 16738359, h.pursuit || e.skill);
					return;
				}
				for (; this.route.raids[this.raid] < this.t - .36;) this.raid++;
				if (!this.warning && this.t >= this.route.raids[this.raid] && (t < 0 || this.omenAt - this.t > 1.9) && (this.route.incidents[this.incidentIndex]?.time ?? 1 / 0) > this.t + 1.64) {
					this.raid++;
					let h = this.t >= this.route.pressureAt, f = clamp(this.x, -5.1, 5.1), u = [f], d = h ? maxFn(1.12, 1.29 - .028 * this.round) + this.route.pace.warning : 1.62 - .045 * this.round + this.route.pace.warning;
					h && this.raid % 2 === 0 && u.push(f > 0 ? -3.72 : 3.72);
					this.round >= 6 && this.route.pace.mode !== "reward" && this.raid % 3 === 0 && u.splice(0, u.length, -4, 0, 4);
					let m = this.route.pace.mode, g = m === "summit" ? 6 : m === "surge" ? 5 : 4, x = h && (m !== "reward" || this.round >= 7 && this.raid % 2 === 1), p = u.length > 2 ? 1.13 : x ? 1.58 + minFn(.2, this.round * .014) : 1.34;
					this.warning = {
						spots: u,
						time: d,
						ttl: d,
						radius: p,
						power: g,
						heavy: x,
						safe: bestLaneSpot(u, p, this.x)
					};
					this.fx("alarm", this.x, 0, 2, 1, 16738359, x ? "破甲重击" : "空袭预警");
				}
				return;
			}
			let n = this.info.boss, s = this.info.tier;
			if (!this.boss) {
				let l = this.route.pace.boss * (this.round === 5 ? 49 : this.round >= 9 ? 1.26 * s0(this.round) : 1), h = railActive(this) ? Math.floor([
					26600,
					41700,
					58600
				][this.round - 6] * this.rail.strength * 2.44) : Math.ceil(6850 * Po(this.round) * (1 + minFn(1.6, .085 * (this.round - 1))) * l * (this.round >= 8 ? 1.13 : 1));
				if (this.physical) {
					this.hazards = [];
					this.enemies = [];
					this.warning = undefined;
					this.fractures = 0;
					for (let f of this.defense.sides) f.counter = 0, f.until = 0;
				} else this.revision >= 792 && this.round >= 10 && (this.enemies = this.enemies.filter((f) => f.kind !== "block" ? true : (this.fx("shock", f.x, f.d, .31, 1.16, 10086399), false)));
				this.boss = this.bot({
					kind: "boss",
					x: 0,
					t: 0,
					d: 35,
					hp: h,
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
				this.nodes = railActive(this) && this.round === 8 || t === 2 || t === 3 ? 3 : 2;
				this.breach = 0;
				for (let f of this.nodes === 3 ? [
					-1,
					0,
					1
				] : [-1, 1]) this.enemies.push(this.bot({
					kind: "node",
					x: f * 2.77,
					d: 36,
					hp: Math.round(h * (this.nodes === 3 ? .141 : .194) * (this.late.bonus ? .7 : 1)),
					t: 0,
					speed: 0,
					pattern: 0,
					phase: f,
					aggressive: false
				}));
				this.fx("boss", 0, 17, 3, 1, 16745511, this.commander + (this.late.bonus ? " · 削盾" : ""));
			}
			let r = this.boss;
			r.age += simStepAlias;
			r.hit = maxFn(0, r.hit - simStepAlias);
			r.pd = r.d;
			r.px = r.x;
			r.cold = maxFn(0, r.cold - simStepAlias);
			this.bossGuard = maxFn(0, this.bossGuard - simStepAlias);
			this.bossWait -= simStepAlias;
			this.breach = maxFn(0, this.breach - simStepAlias);
			this.charge(simStepAlias * 3.7);
			let a = r.age * (.844 + n * .075);
			if (r.d = 15.5 + 19.5 * (1 - clamp(r.age / .94, 0, 1)) ** 3 + .88 * sinFn2(a * 1.5), r.y = n === 2 ? 3 + .44 * sinFn2(a * 2) : n === 4 ? 2.6 + .32 * cosFn3(a * 3) : 2.1, r.x = n === 3 ? 3.2 * Math.tanh(2 * sinFn2(a)) : n === 1 ? 2.9 * sinFn2(a * .68) : 3.1 * sinFn2(a), this.round >= 9 && this.duel.move(r, !!this.nodes, this.half), this.physical) {
				let l = this.retreat;
				if (l) {
					let h = clamp((this.t - l.at) / .64, 0, 1), f = h * h * (3 - 2 * h);
					r.x = l.x + (r.x - l.x) * f;
					r.d = l.d + (r.d - l.d) * f;
					r.y = l.y + (r.y - l.y) * f;
					h === 1 && (this.retreat = undefined);
				}
				this.warning?.weapon && R2(r, this.warning.weapon);
			}
			if (this.nodes) {
				this.round < 9 && (r.x *= .435);
				for (let l of this.enemies) l.kind === "node" && (l.x = r.x + l.phase * (2.73 + .23 * sinFn2(r.age * 2.28)), l.d = r.d - 2.41 + .16 * sinFn2(r.age * 1.76 + l.phase), l.y = r.y * .73 + .34 + .21 * sinFn2(r.age * 4.3 + l.phase), t === 2 && (l.x = 3.49 * sinFn2(a + l.phase * 1.42), l.d = r.d - 4.8 + l.phase * 2.13), t === 3 && (l.x = r.x + l.phase * 3.42, l.d = r.d - 2.22, l.y = 1.24), t === 4 && (l.x = l.phase * (3.19 + 1.07 * cosFn3(a)), l.y = 2.15), l.dx = (l.x - l.px) / simStepAlias);
			}
			if (r.dx = (r.x - r.px) / simStepAlias, this.round >= 9 && (this.duel.step(this, r), !this.live || this.duel.active)) return;
			if (this.late.tier) {
				if (this.late.aim(this, r), !this.live) return;
				let l = gp(this);
				if (this.half && this.late.tier >= 3 && !this.warning && this.bossGuard <= 0 && this.bossPhase && (!l || this.bossPhase % pp(l) === 0) && this.echoAttack()) return;
			}
			if (this.physical) {
				if (this.warning || this.bossWait > 0 || this.bossGuard > 0 || this.retreat) return;
				let l = this.warning = bp(this, r, this.bossPhase++);
				this.bossWait = l.time;
				this.late.weak = undefined;
				this.fx("alarm", r.x, r.d, r.y, 1, 16757622, l.pursuit);
				return;
			}
			if (this.revision === 792 && this.round >= 10 && this.arts.cast(this) || this.bossWait > 0 || this.bossGuard > 0 || this.warning || this.rail.flight > 0) return;
			let o = this.bossPhase++, c = this.route.invader;
			if (c >= 0 && o % 4 === 0) {
				let l = (o + this.round) % 2 ? 1 : -1;
				this.enemies.push(this.bot({
					kind: "guard",
					trait: 11 + c,
					x: l * 3.8,
					d: r.d + 1,
					hp: Math.ceil(r.max * .009),
					pattern: 0,
					speed: 6.22,
					t: 0,
					phase: l,
					aggressive: c === 7
				}));
			}
			if (e && o % 2 === 0) {
				let l = this.round >= 15 && o % 6 === 0, h = this.warning = Vl(this.round, o / 2, this.x, true, l);
				if (this.bossWait = js(h) + .77, (l || this.round >= 9) && (this.hazards = []), t === 5 && !l) for (let f of [
					-3.6,
					-1.8,
					1.8,
					3.6
				]) this.enemies.push(this.bot({
					kind: "drone",
					x: f,
					d: r.d + 3,
					hp: Math.round(r.max * .005),
					t: 0,
					speed: 6.6,
					pattern: 3,
					phase: f,
					aggressive: false
				}));
				this.fx("alarm", this.x, 0, 2, 1, 16734496, l ? e.finisher : e.skill);
				return;
			}
			if (this.round >= 9 && o % 2 === 1) {
				let l = this.warning = this.duel.followup(this, o);
				if (this.hazards.length = 0, this.bossWait = js(l) + (this.half ? .51 : .84), this.half || this.round >= 12) for (let h of [-1, 1]) {
					let f = h * (this.duel.profile.motion % 2 ? 4.53 : 3.79);
					this.enemies.push(this.bot({
						kind: h > 0 ? "drone" : "skitter",
						x: f,
						d: r.d + 4,
						hp: Math.ceil(r.max * .004),
						t: 0,
						speed: 5.12,
						pattern: 3,
						phase: h,
						aggressive: false
					}));
				}
				this.fx("alarm", this.x, 0, 2, 1, 16740420, l.pursuit);
				return;
			}
			if (o % 2 === 1) {
				if (this.fireThreat(r, this.round === 1 ? this.half ? 3 : 1 : n === 2 || this.half ? 5 : 3), n === 2 || n === 4 || s > 1 || this.half) for (let l of [-1, 1]) this.enemies.push(this.bot({
					kind: n === 2 ? "drone" : "skitter",
					x: l * 3.72,
					d: r.d,
					hp: Math.round(14 * Po(this.round)),
					speed: 7.31,
					pattern: 1,
					t: 0,
					phase: l,
					aggressive: false
				}));
			} else {
				let l = clamp(this.x, -4.63, 4.63), h = this.route.invader, f = h >= 0 && o % 4 === 2 ? h % 3 === 0 ? [-4.2, .73] : h % 3 === 1 ? [4.1, -.96] : [
					-4,
					0,
					4
				] : n === 1 && o % 4 === 2 ? [-3.76, 3.76] : n === 3 && o % 4 === 2 ? [
					-4,
					0,
					4
				] : this.half ? [l, l >= 0 ? -3.17 : 3.17] : [l], u = maxFn(1.04, 1.36 - s * .067 - (this.half ? .16 : 0) + this.route.pace.warning), d = this.round >= 2;
				this.warning = {
					spots: f,
					time: u,
					ttl: u,
					radius: f.length > 2 ? 1.2 : 1.64 + n * .068,
					safe: bestLaneSpot(f, f.length > 2 ? 1.2 : 1.64 + n * .068, this.x),
					power: 5 + s + Number(this.half),
					heavy: d
				};
				this.fx("alarm", l, 0, 3, 1, 16728642, d ? "破甲重击" : "离开红区");
			}
			this.bossWait = (this.half ? 1.84 : 2.18) - s * .067 + this.route.pace.delay - (this.round >= 3 ? minFn(.25, .08 + .011 * this.round) : 0);
		}
		support() {
			return this.energy < 100 || this.surgeCD > 0 || !this.live ? false : (this.rail.mode === 5 && (this.rail.cool = 0), this.fractures = 0, this.casts++, this.energy = 0, this.surgeCD = this.supportCooldown, this.burstTimer = 1.13, this.overdrive = maxFn(this.overdrive, 3.32 + this.skill("boost")), this.invincible = Math.max(this.invincible, 1.32), this.skill("resupply") && this.addArmor(this.skill("resupply")), this.levels.support >= 5 && this.warning?.heavy && this.warning.spots.some((e) => absFn(e - this.x) < this.warning.radius) && (this.addArmor(1), this.fx("guard", this.x, 0, 1, 1, colorAccent, "拦截重击 · 补盾")), this.intercept(1 / 0, undefined, true), this.hiddenGear & 2 && this.addArmor(1), this.late.arm(5, this.t), this.powers.support(this), this.fx("support", this.x, 0, 1, 1, 5565183, "火力支援", "engage"), true);
		}
		surgeStep() {
			if (this.burstTimer <= 0) return;
			let e = (1.13 - this.burstTimer) * 32;
			this.burstTimer -= simStepAlias;
			let t = (1.13 - this.burstTimer) * 32;
			for (let n of this.enemies) if (!(n.d < 0 || n.hp <= 0 || n.pd < e || n.d > t)) {
				if (n.kind === "block") {
					n.hp = 0;
					this.fx("shock", n.x, n.d, .18, 2, colorAccent);
					continue;
				}
				this.hit(n, this.mastery.strength.support * this.power * (46 + 19 * this.levels.support) + (n.kind === "node" ? n.max * .23 : 0), false);
				this.stats.shock++;
			}
			this.boss && this.boss.pd >= e && this.boss.d <= t && (this.hit(this.boss, (110 + 35 * this.levels.support) * this.mastery.strength.support * this.power + this.boss.max * .059), this.stats.shock++);
		}
		advance() {
			this.fusion.reset();
			this.coreCount = this.coreWait = this.coreDrop = this.coreReady = 0;
			let e = this.defense.count;
			this.purist.afterChest(this);
			this.revision >= 794 && this.round >= 34 && this.hullWins[fa(this.round, this.duel.profile.motion)]++;
			this.round++;
			this.rail.on && (this.heal(45), this.steer.stop(), this.steer.x = this.steer.prev = this.steer.target = 0);
			this.fractures = 0;
			this.revived = false;
			this.formationPulse = 0;
			this.defense = new jo(this.round);
			this.defense.count = e;
			this.level = nc(this.round);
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
			this.airTime = maxFn(.58, 2.93 - this.skill("wing") * .41);
			this.invincible = 1.1;
			this.mechFlash = 0;
			(this.levels.troop >= 3 || this.skill("reserve")) && this.recruit((this.levels.troop >= 3 ? 6 : 0) + this.skill("reserve") * 5);
			this.squads.forEach((n, s) => {
				n.cool = .015 * (s % 7);
			});
			this.route = this.nextPlan();
			let t = this.route.pace.mode === "reward";
			t && (this.surgeCD = 0);
			this.energy = t ? 100 : maxFn(this.energy, 30);
			this.heal(12 + 18 * this.skill("mend") + (t ? Math.ceil(this.maxHP * .16) : 0));
			this.addArmor(this.skill("aegis"));
			t && (this.overdrive = 6);
			this.rerolls = 0;
			this.rng = seededRng(this.seed ^ Math.imul(this.round, 146699));
			this.late.reset(this);
			this.powers.reset(this);
			this.spawn();
		}
		deal(e = []) {
			let t = this.rules === 770 && this.rail.on ? gx(this) : ax(this.seed, this.round, this.marks, this.rerolls, e, this.deck, this.trail, this.hp < this.maxHP * .48, this.skills, this);
			return this.rules === 790 ? this.purist.cards(this, t) : t;
		}
		replaceOffer() {
			return this.choosing ? this.rules === 770 && this.rail.on ? (this.rerolls++, this.cards = this.deal(), true) : (this.rerolls++, this.cards = this.deal(this.cards), true) : false;
		}
		chooseCard(e, t = false) {
			if (!this.choosing || !this.cards.includes(e) || e === "flankLine" && (this.soldiers < 2 || this.skills.flankLine)) return false;
			t === 795 ? this.mobilize() : t && (this.revision === 794 || this.revision === 796) && (this.revision === 794 && this.petTeam.reverse(), this.revision = t === 797 ? 797 : 796);
			let n = cg(this)[this.cards.indexOf(e)];
			n !== undefined && this.late.levels[n]++;
			this.prior = this.earned;
			this.cards = [];
			let s = talentByKey[e], r = s.path, a = this.armyRank, o = this.rankXP, c = this.soldiers, l = pb(this, s);
			if (s.basic && s.stat && s.amount && (this.cardTotals[e] = (this.cardTotals[e] ?? this.skill(e) * s.amount) + l.amount), l.haste && (this.speedBonus[e] = (this.speedBonus[e] ?? this.skill(e) * 25) + l.haste), this.rules === 790 && this.purist.select(this, r), this.lastPick = r, this.skills[e] = this.skill(e) + 1, s.item && this.attachKit(moduleById[s.item]), this.invest(r, 4, s.branch), s.basic) {
				let d = s.stat, m = l.amount;
				if (d === "men") this.recruit(m);
				else if (d === "hp") this.heal(m);
				else if (d === "armor") this.addArmor(m);
				else if (d) {
					let g = this[d];
					this[d] = minFn(statCapFor(this, d), g + m);
					d === "maxHP" && this.heal(this[d] - g);
					d === "squadRank" && this.recruit(2);
				}
				s.item === "plate" && this.addArmor(2);
				(s.item === "aegis" || e === "bulkLife") && this.addArmor(1);
				e === "chargeAir" && (this.energy = 100, this.surgeCD = 0);
			} else if (!s.branch) {
				if (r === "troop" && this.recruit(e === "rally" ? 12 : e === "banner" ? 7 : 5), r === "gun" && !s.tiers && (this.force += cb(this)), r === "life") {
					let d = e === "heart" ? 65 : hb(this);
					this.maxHP += d;
					this.heal(d + 14 + (e === "patch" ? 45 : 0));
					e === "patch" && this.addArmor(1);
				}
				e === "aegis" && this.addArmor(2);
				(e === "resupply" || r === "mech") && this.addArmor(1);
				r === "support" && e !== "refuel" && (this.charge(25), this.supply++);
				e === "refuel" && (this.surgeCD = maxFn(0, this.surgeCD - 2));
				r === "pet" && this.companion++;
				r === "mech" && this.shell++;
				r === "side" && this.mount++;
			}
			this.recalc();
			this.advance();
			let h = s.stat || (s.item ? moduleById[s.item].slot : e), f = r === "troop" ? this.armyRank - a : 0, u = e === "refuel" ? "手动支援冷却 " + this.supportCooldown + " 秒" : l.name + (l.haste ? " +" + l.haste + "%" : "") + (s.basic || s.branch ? "" : " Lv." + this.skill(e));
			return r === "troop" && (f ? u += " · 全军 +" + f + " 阶" : c === statCaps.men && this.rankXP > o && (u += " · 训练 " + this.rankXP + "/12")), n !== undefined && (u += " · " + cu(n, this.late.levels[n])), this.signal(r, h, s.name, 4, u, true, f, s.item), true;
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
				modules: this.modules.map((t) => ({ ...t })),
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
			let t = new i(e.seed, e.setup, e.version === 21 ? 795 : e.version >= 20 ? 797 : e.version >= 19 ? 796 : e.version >= 18 ? 794 : e.version >= 17 ? 793 : e.version >= 16 ? 792 : e.version >= 15 ? 791 : e.version >= 14 ? 790 : 770), { known: n, soldiers: s, setup: r, lane: a, modules: o, chipLevels: c, tasksWon: l, express: h, pureState: f, hullWins: u, ...d } = e;
			if (t.revision >= 794 && u?.length === 12 && (t.hullWins = u.slice()), t.rules === 790 && t.purist.restore(f, e.round, t.revision === 790), t.sector.credits = e.sectorCredits || 0, h && Object.assign(t.rail, h, { points: h.points.slice() }), delete d.focus, Object.assign(t, d, {
				cardTotals: { ...e.cardTotals },
				speedBonus: { ...e.speedBonus },
				known: new Set(n),
				load: { ...e.load },
				skills: { ...e.skills },
				levels: {
					...emptyBuildLevels(),
					...e.levels
				},
				stats: {
					...t.stats,
					...e.stats
				},
				cards: e.cards.slice(),
				gearLevel: { ...e.gearLevel }
			}), t.forms = { ...e.forms }, t.deck = (e.deck || Array.from(new Set([...Object.keys(t.skills), ...e.cards]))).slice(), t.defense = new jo(t.round), t.defense.count = e.pendingKills ?? 0, t.defense.rewards = e.roadBounties ?? Math.floor(e.kills / (e.round === 1 ? 45 : 180)), t.stats.evolutions ??= 0, t.stats.fusions ??= 0, t.stats.fieldHits ??= 0, t.stats.damage ??= 0, t.stats.linksFound ??= 0, t.marks = {
				...emptyBuildLevels(),
				...e.marks
			}, t.trail = (e.trail || []).slice(), !e.version) {
				t.maxHP = 100 + r.base.life * 12;
				t.hp = Math.ceil(t.maxHP * e.hp / (5 + r.base.life));
				for (let m of Object.keys(t.levels)) t.marks[m] = t.levels[m] * (t.levels[m] + 1) / 2;
			}
			Array.isArray(c) && (t.late.levels = t.late.levels.map((m, g) => Number.isSafeInteger(c[g]) ? clamp(c[g], 0, t.round) : 0));
			t.late.completed = Number.isSafeInteger(l) ? maxFn(0, l) : 0;
			t.mastery.update(t.marks);
			t.late.reset(t);
			t.powers.reset(t);
			t.level = nc(t.round);
			t.info = stageInfo(t.level);
			t.modules = (o || []).map((m) => ({ ...m }));
			t.kit = { ...e.kit };
			for (let m of slotKeys) m !== "gun" && t.load[m] && (t.kit[t.load[m]] ||= maxFn(1, t.gearLevel[m]));
			return t.sideTeam = t.lineup("side").filter((m) => m !== t.load.side).reverse(), t.petTeam = t.lineup("pet").filter((m) => m !== t.load.pet), t.revision < 795 && t.petTeam.reverse(), t.distance = e.distance ?? t.elapsed * 8, t.steer.command(a ?? 0), t.steer.x = t.steer.prev = t.steer.target, t.setMen(s + 1, true), t.squads.forEach((m, g) => m.cool = .015 * (g % 7)), t.rng = seededRng(t.seed ^ Math.imul(t.round, 146699)), t.invincible = 1.1, t.sideTime = t.petTime = t.swarmTime = 0, t.mechTime = .68, t.airTime = maxFn(.58, 2.93 - t.skill("wing") * .41), t.route = t.nextPlan(), !t.choosing && t.route.pace.mode === "reward" && (t.overdrive = 6), t.recalc(), t.gate = undefined, t.enemies = [], t.events = [], t.next = 0, t.choosing || t.spawn(), t;
		}
		step() {
			if (!(this.end || this.choosing)) {
				if (this.warning?.wind && cx(this), this.steer.step(simStepAlias), this.elapsed += simStepAlias, this.rail.approach(this)) {
					for (let e = 0; e < this.men; e++) yo(this.squads[e], e, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1);
					return;
				}
				if (this.distance += simStepAlias * this.route.scroll, this.reflexTime = maxFn(0, this.reflexTime - simStepAlias), this.crownTime = maxFn(0, this.crownTime - simStepAlias), this.chest) {
					let e = this.chest;
					this.enemies.length = 0;
					this.powers.fields.length = 0;
					this.guestTime = maxFn(0, this.guestTime - simStepAlias);
					this.wingTime = maxFn(0, this.wingTime - simStepAlias);
					this.petAim = undefined;
					this.petKick *= Math.exp(-simStepAlias * 7);
					this.sideKick *= Math.exp(-simStepAlias * 11);
					this.mechFlash = maxFn(0, this.mechFlash - simStepAlias);
					this.surgeCD = maxFn(0, this.surgeCD - simStepAlias);
					this.pulseTime = maxFn(0, this.pulseTime - simStepAlias);
					this.formationPulse = maxFn(0, this.formationPulse - simStepAlias);
					this.shots.length && this.fly();
					for (let s = 0; s < this.men; s++) yo(this.squads[s], s, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1);
					e.age += simStepAlias;
					e.d = maxFn(0, e.d - simStepAlias * this.route.scroll);
					let t = clamp(e.age / .76, 0, 1), n = clamp(1 - e.d / 7, 0, 1);
					e.y = .13 + 2.1 * (1 - t) + sinFn2(t * Math.PI) * 1.75 + .12 * sinFn2(6 * e.age) + n * .7;
					e.x += clamp(this.x - e.x, -40 * simStepAlias * n, 40 * simStepAlias * n);
					e.d < 1.24 && absFn(e.x - this.x) < .86 && (this.chest = undefined, this.cards = this.deal());
					return;
				}
				this.pulseTime > 0 && (!this.warning || this.pulseTime < 1 || this.elapsed >= this.pulseDeadline) && (this.pulseTime = maxFn(0, this.pulseTime - simStepAlias));
				this.formationPulse = maxFn(0, this.formationPulse - simStepAlias);
				this.t += simStepAlias;
				this.invincible = maxFn(0, this.invincible - simStepAlias);
				this.overdrive = maxFn(0, this.overdrive - simStepAlias);
				this.surgeCD > 0 && (this.surgeCD = this.surgeCD <= simStepAlias + 1e-8 ? 0 : this.surgeCD - simStepAlias, !this.surgeCD && this.energy === 100 && this.fx("charge", this.x, 0, 2, 1, colorBright2, "支援就绪"));
				this.chainTime = maxFn(0, this.chainTime - simStepAlias);
				this.chainTime || (this.combo = 0);
				this.spawn();
				this.gateStep();
				this.round >= 11 && this.collectStep();
				this.bots();
				this.bossStep();
				this.hazardsStep(this.steer.prev);
				this.live && ((this.rail.on || this.rail.mode >= 0) && (this.rail.tick(this), this.rail.dive(this), !this.live) || (this.surgeStep(), this.live && (this.score >= Oo[0] && this.late.step(this), this.powers.tick(this), this.live && (this.rules === 790 && this.purist.active && (this.purist.tick(this, simStepAlias), !this.live) || (this.squadStep(), this.live && (this.drones(), this.live && this.fly(), this.live && this.cross(this.steer.prev)))))));
			}
		}
	};
	function xb() {
		return {
			...jf(),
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
	var yR = new Nf(), gb = [
		"grunt",
		"tank",
		"skitter",
		"drone",
		"guard",
		"elite",
		"cache",
		"block",
		"boss",
		"node"
	];
	var yw = [
		"ray",
		"rush",
		"frost",
		"bolt",
		"flame",
		"fall",
		"moon",
		"quake",
		"storm",
		"wall",
		"vortex",
		"sweep"
	];
	function bb(i, e, t, n, s) {
		s.length = t;
		for (let r = 0; r < t; r++) {
			let a = s[r] = n[r] ?? (n[r] = {
				next: 0,
				hits: 0,
				damage: 0
			});
			a.kind = yw[i[e++]];
			a.weight = i[e++];
			a.color = i[e++];
			a.x = i[e++];
			a.d = i[e++];
			a.tx = i[e++];
			a.td = i[e++];
			a.r = i[e++];
			a.t = i[e++];
			a.duration = i[e++];
		}
	}
