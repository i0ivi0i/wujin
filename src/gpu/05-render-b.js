	/* ===== 模块 gpu/05-render-b.js：渲染：场景/材质/特效 ===== */
	var colorWarm = 16764495, colorMid = 7012307, colorCool = 6678271, colorDark = 13404671, colorLight = 16750140, sidesLR6 = [-1, 1], items116 = [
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
	], GameClass47 = class {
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
		collect(collect) {
			this.pendingCore = true;
			this.say(collect, collect.coreCount === 2 ? "星核 ×2 · 免费刷新" : "星核反攻 ×" + collect.coreCount, "#ffe597", 1.5);
		}
		priority(priority) {
			if (priority.round <= 5) {
				this.partner = undefined;
				return;
			}
			if (priority.mastery.link) {
				this.partner = priority.mastery.link;
				return;
			}
			let focus = priority.focus, priorityConstantValue = 0;
			this.partner = undefined;
			for (let active of this.active) {
				let priorityChosenValue = active.a === focus ? active.b : active.b === focus ? active.a : undefined;
				priorityChosenValue && priority.marks[priorityChosenValue] > priorityConstantValue && (priorityConstantValue = priority.marks[priorityChosenValue], this.partner = active);
			}
		}
		crown(crown, crown2, crown3 = false) {
			let focus = crown.focus, crownDifference = crown.round - 1, crown2XCoord = crown2.x, crown2Distance = crown2.d, parseIntResult = parseInt(dataObject41[focus].color.slice(1), 16);
			if (focus === "troop" && !crown.soldiers) return;
			let crownConditionFlag2 = crownDifference >= 15, crownChosenValue = crownDifference >= 100 ? 1 + .16 * (1 + Math.floor((crownDifference - 100) / 10)) : 1, crownProduct = this.punch(crown) * crown.mastery.strength[focus] * (42 + 8 * crown.levels[focus]) * crownChosenValue * (crown3 ? .52 : 1);
			switch (this.weight = 3, crownConditionFlag2 && (crown.crownTime = 1.22, crown.crownX = crown2XCoord, crown.crownD = crown2Distance), crown3 || this.say(crown, dataObject42[focus][crownConditionFlag2 ? 1 : 0], dataObject41[focus].color, 1.27), focus) {
				case "gun":
					for (let sidesLR62 of sidesLR6) this.line("ray", crown.x + sidesLR62, 2.95, crown2XCoord, crown2Distance, .45, crownProduct, parseIntResult);
					if (crownConditionFlag2) for (let crownNumericValue = 0; crownNumericValue < 4; crownNumericValue++) this.line("ray", crown.x, 3, crown2XCoord, 28, 1.05, crownProduct * .85, parseIntResult, crownNumericValue * .12);
					break;
				case "troop":
					this.wing(crown2XCoord, crown2Distance, crownProduct, parseIntResult);
					crownConditionFlag2 && (this.wing(-crown2XCoord, crown2Distance + 3, crownProduct, colorCool, "rush", .26), this.line("rush", 0, 3, 0, 27, 1.3, crownProduct, parseIntResult, .43));
					break;
				case "mech":
					for (let sidesLR62 of sidesLR6) this.zone("quake", crown2XCoord + sidesLR62 * 1.5, crown2Distance, 3.34, crownProduct, parseIntResult);
					crownConditionFlag2 && this.zone("quake", crown.x, 6.5, 6.36, crownProduct, parseIntResult, .21, .64, 3);
					break;
				case "pet":
					this.zone("fall", crown2XCoord, crown2Distance, 4.56, crownProduct, parseIntResult);
					crownConditionFlag2 && (this.zone("flame", crown2XCoord, crown2Distance, 5.08, crownProduct * .74, colorLight, .15, 1, 4), this.fork(crown2XCoord, crown2Distance + 3, 3, crownProduct, parseIntResult));
					break;
				case "side":
					for (let sidesLR62 of sidesLR6) this.zone("moon", crown2XCoord + sidesLR62 * 1.56, crown2Distance, 2.62, crownProduct * .56, parseIntResult, 0, .99, 4);
					crownConditionFlag2 && this.wing(-crown2XCoord, crown2Distance, crownProduct, parseIntResult, "ray", .12);
					break;
				case "support":
					this.line("sweep", -6, crown2Distance, 6, crown2Distance, 1.89, crownProduct, parseIntResult);
					crownConditionFlag2 && (this.line("sweep", 6, crown2Distance + 4, -6, crown2Distance + 4, 1.83, crownProduct, colorCool, .16), this.zone("fall", crown2XCoord, crown2Distance, 4, crownProduct * 2, parseIntResult, .27));
					break;
				case "life": {
					let crownConditionFlag = crown.hp > crown.maxHP * .68;
					this.zone("quake", crown2XCoord, crown2Distance, crownConditionFlag2 ? 7.4 : 4.85, crownProduct + crown.maxHP * (crownConditionFlag ? 1.82 : .7), parseIntResult, 0, .61, crownConditionFlag2 ? 3 : 1);
					break;
				}
			}
			crownDifference >= 20 && !crown3 && this.zone(focus === "life" ? "quake" : focus === "pet" ? "flame" : "storm", crown2XCoord, crown2Distance, 6.75, crownProduct * 1.28, parseIntResult, .37, .78, 3);
			crownDifference >= 100 && !crown3 && this.line("ray", crown.x, 3, crown2XCoord, 30, 2.1, crownProduct * 2, colorWarm, .37);
			this.weight = 0;
		}
		salvo(salvo, event, salvo2) {
			let maxFn3Result = maxFn3(1, salvo.skill(event.key)), chapter = event.chapter, path = event.path, parseIntResult = parseInt(dataObject41[path].color.slice(1), 16), salvo2XCoord = salvo2.x, clampedValue2 = clamp(salvo2.d, 6, 24), salvoProduct = (1 + .18 * (maxFn3Result - 1)) * (.77 + .085 * Math.sqrt(salvo.marks[path])) * this.core(salvo) * 38 * salvo.mastery.strength[path];
			switch (this.weight = 3, salvo.stats.specials++, chapter) {
				case 0:
					this.fork(salvo.x, clampedValue2, 3, salvoProduct, parseIntResult);
					this.line("sweep", -6, clampedValue2, 6, clampedValue2, .75, salvoProduct, parseIntResult, .14);
					break;
				case 1:
					this.zone("vortex", salvo2XCoord, clampedValue2, 4, salvoProduct * .5, parseIntResult, 0, .83, 3);
					this.zone("quake", salvo2XCoord, clampedValue2, 5, salvoProduct, parseIntResult, .74);
					break;
				case 2:
					for (let salvoComputedValue = -1; salvoComputedValue <= 1; salvoComputedValue++) this.zone("storm", salvo2XCoord + 3 * salvoComputedValue, clampedValue2, 2.74, salvoProduct * .55, parseIntResult, (salvoComputedValue + 1) * .11, .82, 3);
					this.wing(salvo2XCoord, clampedValue2, salvoProduct * .77, colorWarm, "bolt", .2);
					break;
				case 3:
					for (let sidesLR62 of sidesLR6) this.line("wall", 6 * sidesLR62, clampedValue2 - 3, -6 * sidesLR62, clampedValue2 + 3, 1.64, salvoProduct, parseIntResult, sidesLR62 > 0 ? 0 : .28);
					break;
				case 4:
					for (let salvoNumericValue = 0; salvoNumericValue < 5; salvoNumericValue++) {
						let clampedValue = clamp(salvo2XCoord + 4 * Math.sin(salvoNumericValue * 2.7), -5.4, 5.4), salvoTotal = clampedValue2 + 3 * Math.sin(salvoNumericValue * 1.43);
						this.zone("fall", clampedValue, salvoTotal, 2.5, salvoProduct * .84, colorLight, .1 * salvoNumericValue);
						this.zone("flame", clampedValue, salvoTotal, 2.12, salvoProduct * .22, parseIntResult, .1 * salvoNumericValue + .09, .63, 3);
					}
					break;
				case 5:
					this.wing(salvo2XCoord, clampedValue2, salvoProduct, parseIntResult);
					this.line("rush", salvo2XCoord, 3, salvo2XCoord, 26, 1.84, salvoProduct * 1.27, colorWarm, .2);
					break;
				case 6:
					for (let salvoComputedValue = -1; salvoComputedValue <= 1; salvoComputedValue++) this.zone("moon", salvo2XCoord + salvoComputedValue * 3, clampedValue2, 2.81, salvoProduct * .54, parseIntResult, math78(salvoComputedValue) * .16, .72, 3);
					this.zone("quake", salvo2XCoord, clampedValue2, 4, salvoProduct, colorWarm, .62);
					break;
				case 7:
					for (let salvoNumericValue = 0; salvoNumericValue < 3; salvoNumericValue++) this.line("sweep", -6.5, clampedValue2 + (salvoNumericValue - 1) * 4, 6.5, clampedValue2 + (salvoNumericValue - 1) * 4, 2.41, salvoProduct * 1.33, parseIntResult, salvoNumericValue * .17);
					break;
				case 8:
					for (let sidesLR62 of sidesLR6) this.line("ray", salvo.x, 2.7, 5.6 * sidesLR62, clampedValue2, .84, salvoProduct, parseIntResult), this.line("ray", 5.6 * sidesLR62, clampedValue2, 0, 26, 1.03, salvoProduct, parseIntResult, .16);
					this.line("ray", salvo2XCoord, 3, salvo2XCoord, 27, .88, salvoProduct * 1.4, colorWarm, .32);
					break;
				case 9:
					this.zone("fall", salvo2XCoord, clampedValue2, 4, salvoProduct, 16772488);
					this.wing(salvo2XCoord, clampedValue2, salvoProduct, parseIntResult, "ray", .08);
					for (let salvoComputedValue = -1; salvoComputedValue <= 1; salvoComputedValue++) this.zone("storm", salvoComputedValue * 4, clampedValue2, 2.87, salvoProduct * .49, parseIntResult, .23, .86, 3);
			}
			switch (path) {
				case "gun":
					this.line("ray", salvo.x, 2, salvo2XCoord, 22, .58, salvoProduct, parseIntResult, .18);
					break;
				case "troop":
					this.wing(salvo2XCoord, clampedValue2, salvoProduct * .68, parseIntResult, "rush", .09);
					break;
				case "pet":
					this.zone("frost", salvo2XCoord, clampedValue2, 3.87, salvoProduct * .7, parseIntResult, .08);
					break;
				case "mech":
					this.zone("quake", salvo.x, 6, 5.7, salvoProduct * 1.3, parseIntResult);
					break;
				case "side":
					for (let sidesLR62 of sidesLR6) this.zone("moon", salvo2XCoord + sidesLR62 * 1.6, clampedValue2, 2.21, salvoProduct * .56, parseIntResult, .12);
					break;
				case "support":
					salvo.charge(9);
					break;
				case "life":
					salvo.heal(6);
					this.zone("quake", salvo2XCoord, clampedValue2, 3.4, salvoProduct + salvo.maxHP * .24, parseIntResult, .11);
					break;
			}
			maxFn3Result >= 2 && this.line("bolt", -6, clampedValue2, 6, clampedValue2, 1.26, salvoProduct * .94, parseIntResult, .46);
			maxFn3Result >= 3 && this.zone("quake", salvo2XCoord, clampedValue2, 4, salvoProduct * 1.12, colorWarm, .67);
			this.weight = 0;
			!salvo.warning && salvo.t >= this.noticeUntil && this.say(salvo, event.name, dataObject41[path].color, 1.19);
		}
		core(core) {
			let coreDifference = core.round - 1;
			return this.punch(core) + .31 * coreDifference * coreDifference + .041 * coreDifference * coreDifference * coreDifference;
		}
		spill(spill) {
			this.zone("quake", spill.x, 9, 5.1, spill.maxHP * .39 + this.core(spill) * 8, colorMid);
		}
		onBounty(bounty) {
			let skillResult = bounty.skill("marrow"), skillResult2 = bounty.skill("packmark");
			if (skillResult) {
				let bountyTotal = 2 + skillResult;
				bounty.maxHP += bountyTotal;
				bounty.heal(bountyTotal + (skillResult === 3 ? Math.ceil(bounty.maxHP * .01) : 0));
				skillResult >= 2 && this.spill(bounty);
			}
			if (skillResult2) {
				for (let bountyNumericValue = 0; bountyNumericValue < skillResult2; bountyNumericValue++) this.wing(bounty.x, 12 + bountyNumericValue * 3, this.core(bounty) * 29, colorMid, "rush", bountyNumericValue * .123);
				skillResult2 >= 2 && this.zone("frost", bounty.x, 10, 5, this.core(bounty) * 21, colorCool);
				skillResult2 >= 3 && bounty.heal(15);
			}
		}
		air(entry) {
			let mastery = entry.mastery;
			if (entry.round >= 6 && mastery.link?.id === "rain" && mastery.pair > .32 && !entry.boss) {
				let computedValue = Math.min(1.48, entry.maxHP / (180 + entry.round * 49)), product3 = this.core(entry) * (16 + 21 * computedValue) * (1 + mastery.pair);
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
					damage: product3
				});
				entry.fx("pulse", 0, 8.76, 1.03, 2, 4980690, "life");
			}
			let aimedResult = this.aimed(entry, true);
			aimedResult && this.special(entry, "support", aimedResult);
			let skillResult = entry.skill("orbital");
			if (!skillResult) return;
			let aimedResult2 = this.aimed(entry, true), fallbackValue = aimedResult2?.x ?? entry.x, fallbackValue2 = aimedResult2?.d ?? 14, product3 = this.core(entry) * 26;
			if (this.zone("fall", fallbackValue, fallbackValue2, 3, product3 * 1.5, colorWarm), skillResult >= 2) for (let sidesLR62 of sidesLR6) this.zone("fall", fallbackValue + 3.36 * sidesLR62, fallbackValue2, 2.77, product3, colorCool, .18);
			if (skillResult === 3) for (let computedValue = -1; computedValue <= 1; computedValue++) this.zone("flame", fallbackValue + computedValue * 3.36, fallbackValue2, 2.55, product3 * .5, colorLight, .35, .93, 4);
		}
		timedGifts(timedGifts, timedGifts2) {
			let timedGiftsTimeValue = timedGifts.t, coreResult = this.core(timedGifts), timedGifts2XCoord = timedGifts2.x, timedGifts2Distance = timedGifts2.d, skillResult = timedGifts.skill("well"), skillResult2 = timedGifts.skill("cyclone"), skillResult3 = timedGifts.skill("saturn");
			skillResult3 && timedGifts.hazards.length && timedGiftsTimeValue >= (this.timers.saturn || 0) && (this.timers.saturn = timedGiftsTimeValue + 6 - skillResult3, timedGifts.intercept(skillResult3), this.line(skillResult3 === 1 ? "ray" : "bolt", timedGifts.x, 2, timedGifts2XCoord, timedGifts2Distance, 1.48, coreResult * 19 * skillResult3, colorWarm), skillResult3 === 3 && this.zone("storm", timedGifts2XCoord, timedGifts2Distance, 4, coreResult * 16, colorCool, 0, .83, 3));
			skillResult && timedGiftsTimeValue >= (this.timers.well || 0) && (this.timers.well = timedGiftsTimeValue + 7 - skillResult, this.zone("vortex", timedGifts2XCoord, timedGifts2Distance, 3.64, coreResult * 9, colorDark, 0, 1.12, 5), skillResult >= 2 && this.zone("quake", timedGifts2XCoord, timedGifts2Distance, 4.3, coreResult * 28, colorDark, 1), skillResult === 3 && (this.zone("vortex", -timedGifts2XCoord, timedGifts2Distance, 3.7, coreResult * 9, colorCool, 0, 1.12, 5), this.line("sweep", -6, timedGifts2Distance, 6, timedGifts2Distance, 1.7, coreResult * 39, colorCool, 1)));
			skillResult2 && timedGiftsTimeValue >= (this.timers.cyclone || 0) && (this.timers.cyclone = timedGiftsTimeValue + 7 - skillResult2, this.wing(timedGifts2XCoord, timedGifts2Distance, coreResult * 22, colorCool, "rush"), skillResult2 >= 2 && this.line("wall", -6, timedGifts2Distance, 6, timedGifts2Distance, 1.8, coreResult * 22, colorCool, .17), skillResult2 === 3 && (timedGifts.intercept(), this.wing(timedGifts2XCoord, timedGifts2Distance + 3, coreResult * 25, colorWarm, "rush", .29)));
		}
		changed(changed) {
			this.active = itemsHelper9(changed.levels);
			this.priority(changed);
			for (let buildSlot of buildSlots) changed.levels[buildSlot] >= 3 && !this.evolved.includes(buildSlot) && (this.evolved.push(buildSlot), this.timers[buildSlot] = changed.t + .24);
		}
		reset(reset) {
			this.signatureAt = emptyBuildLevels();
			this.lastImpact = reset.x;
			this.nextCrown = 2;
			this.fields = [];
			this.notice = "";
			this.noticeUntil = 0;
			this.active = itemsHelper9(reset.levels);
			this.priority(reset);
			this.rotation = 0;
			this.nextCombo = 1.9;
			this.checkAt = 0;
			this.lock = 0;
			this.timers = {};
			this.reserve = this.medical = this.dashing = this.grounded = false;
			this.dashReady = this.petShots = 0;
			this.evolved = buildSlots.filter((buildSlot) => reset.levels[buildSlot] >= 3);
			this.arsenal = Object.keys(reset.skills).map((resetItem) => talentByKey[resetItem]).filter((resetItem) => resetItem.chapter !== undefined).reverse();
			this.pendingCore = false;
			this.artIndex = 0;
			this.nextArt = 1.15;
			this.periodic = items116.filter(([sourceItems]) => reset.skill(sourceItems));
			this.periodic.forEach(([sourceItems, sourceItems2], resetIndex) => this.timers[sourceItems] = .54 + sourceItems2 * .14 + resetIndex * .18);
			this.evolved.forEach((evolved, resetIndex) => this.timers[evolved] = 1.04 + resetIndex * .46);
		}
		say(entry, timeValue, count, numericValue22) {
			this.notice = timeValue;
			this.noticeColor = count;
			this.noticeUntil = entry.t + numericValue22;
		}
		zone(zone, zone2, zone3, zone4, zone5, zone6, zone7 = 0, zone8 = .48, zone9 = 1) {
			this.fields.push({
				weight: this.weight,
				kind: zone,
				x: zone2,
				d: zone3,
				tx: zone2,
				td: zone3,
				r: zone4,
				color: zone6,
				t: -zone7,
				duration: zone8,
				next: 0,
				hits: zone9,
				damage: zone5
			});
		}
		line(line, line2, line3, line4, line5, line6, line7, line8, line9 = 0) {
			this.fields.push({
				weight: this.weight,
				kind: line,
				x: line2,
				d: line3,
				tx: line4,
				td: line5,
				r: line6,
				color: line8,
				t: -line9,
				duration: line === "ray" ? this.weight > 0 ? .48 : .31 : this.weight > 0 ? .55 : .43,
				next: 0,
				hits: 1,
				damage: line7
			});
		}
		fork(fork, fork2, fork3, fork4, fork5, fork6 = 0) {
			for (let forkNumericValue = 0; forkNumericValue < fork3; forkNumericValue++) {
				let forkProduct = (forkNumericValue / (fork3 - 1) - .5) * 2;
				this.line("ray", fork, 3, clamp(fork + forkProduct * 6.2, -6.4, 6.4), maxFn3(14, fork2 + 3), .38, fork4, fork5, fork6 + forkNumericValue * .023);
			}
		}
		wing(wing, wing2, wing3, wing4, wing5 = "rush", wing6 = 0) {
			for (let sidesLR62 of sidesLR6) this.line(wing5, sidesLR62 * 5.8, 3.2, wing, wing2, .86, wing3, wing4, wing6);
		}
		tactical(tactical, tactical2, tactical3, tactical4, tactical5) {
			let tactical2XCoord = tactical2.x, clampedValue = clamp(tactical2.d, 6, 23), tacticalItem = items112[tactical3], tacticalProduct = this.core(tactical) * (98 + Math.sqrt(tactical4) * 26) * (tactical5 ? 1.35 : 1);
			switch (this.weight = 3, tactical3) {
				case 0:
					this.wing(tactical2XCoord, clampedValue, tacticalProduct * .65, tacticalItem, "rush");
					break;
				case 1:
					this.line("ray", tactical.x, 2, tactical2XCoord, Math.min(clampedValue + 5, 28), .99, tacticalProduct * 1.4, tacticalItem);
					break;
				case 2:
					this.zone("quake", tactical2XCoord, clampedValue, 4.1, tacticalProduct * .68, tacticalItem, .04, .58, 2);
					break;
				case 3:
					this.line("bolt", tactical.x, 2.6, tactical2XCoord, clampedValue, 1.31, tacticalProduct, tacticalItem);
					tactical.charge(8);
					break;
				case 4:
					this.zone("frost", tactical2XCoord, clampedValue, 4.33, tacticalProduct, tacticalItem);
					break;
				case 5:
					this.zone("flame", tactical2XCoord, clampedValue, 4.2, tacticalProduct * .86, tacticalItem, .04, .76, 2);
					break;
				case 6:
					this.zone("vortex", tactical2XCoord, clampedValue, 4.6, tacticalProduct * .49, tacticalItem, 0, .88, 3);
					break;
				case 7:
					this.line("wall", -5.2, clampedValue, 5.2, clampedValue, 1.83, tacticalProduct, tacticalItem);
					break;
				case 8:
					this.zone("storm", tactical2XCoord, clampedValue, 4.9, tacticalProduct * .55, tacticalItem, .02, .78, 3);
					break;
			}
			tactical4 >= 3 && this.zone("moon", tactical2XCoord, clampedValue, 3.6, tacticalProduct * .39, tacticalItem, .21);
			tactical5 && tactical.late.tier >= 5 && tactical.charge(9);
			tactical5 && tactical.late.tier >= 7 && this.line("sweep", -6, clampedValue, 6, clampedValue, 2.2, tacticalProduct * .88, colorWarm, .15);
			this.weight = 0;
			let tacticalChosenValue = tactical5 ? tactical.late.tier >= 7 ? "天顶 · " : "联动 · " : "";
			this.say(tactical, tacticalChosenValue + totalHelper16(tactical3, tactical4), "#" + tacticalItem.toString(16), 1.25);
		}
		special(event, special, special2) {
			let mastery = event.mastery, signatureResult = mastery.signature(special);
			if (!signatureResult || event.round < 3 || event.t < this.signatureAt[special] || event.bossGuard > 0 || !event.live || special2.hp <= 0 || special === "troop" && !event.soldiers) return;
			let specialConditionFlag = mastery.main === special, special2XCoord = special2.x, clampedValue = clamp(special2.d, 3.1, 27), specialItem = dataObject43[special], specialConditionFlag2 = signatureResult >= 3, specialProduct = this.core(event) * (4 + 3.2 * signatureResult) * mastery.strength[special] * (specialConditionFlag ? 1 : .55), specialProduct2 = (specialConditionFlag ? 1 : 1.78) * (1.2 - .069 * signatureResult);
			switch (this.signatureAt[special] = event.t + specialProduct2 * {
				gun: 1.06,
				troop: 2.09,
				mech: 1.34,
				pet: 1.55,
				side: 1.45,
				support: 2.54,
				life: 2
			}[special], this.weight = specialConditionFlag ? specialConditionFlag2 ? 2 : 1 : 0, special) {
				case "gun":
					this.line("ray", event.x, 2.52, special2XCoord, Math.min(event.engagement, clampedValue + 4), .48 + .082 * signatureResult, specialProduct * .63, event.gun.tint);
					specialConditionFlag2 && this.line("ray", event.x, 2.4, special2XCoord, clampedValue, .44, specialProduct * .24, 16773074, .095);
					break;
				case "troop":
					this.wing(special2XCoord, clampedValue, specialProduct * (.28 + .008 * event.soldiers), specialItem);
					specialConditionFlag2 && this.line("rush", -special2XCoord, 3.1, special2XCoord, clampedValue + 3, .82, specialProduct * .4, 16766816, .24);
					break;
				case "mech":
					this.line("rush", event.x, 3, special2XCoord, clampedValue + 3, 1.06, specialProduct, specialItem);
					this.zone("quake", special2XCoord, clampedValue + 2, 2 + .41 * signatureResult, specialProduct, specialItem, .16);
					specialConditionFlag2 && this.zone("quake", special2XCoord * .6, clampedValue + 6, 3.5, specialProduct * .78, colorWarm, .3);
					break;
				case "pet": {
					let specialFallbackValue = event.target(special2XCoord < 0 ? 4 : -4, 4) ?? special2, petPositionResult = event.petPosition();
					this.line("rush", petPositionResult.x, petPositionResult.d, special2XCoord, clampedValue, 1.4, specialProduct * 1.34, specialItem);
					this.line("rush", special2XCoord, clampedValue, specialFallbackValue.x, specialFallbackValue.d + 1, 1.8, specialProduct * 1.46, specialItem, .16);
					specialConditionFlag2 && this.zone("flame", specialFallbackValue.x, specialFallbackValue.d, 3.2, specialProduct * .5, colorLight, .28, .64, 2);
					break;
				}
				case "side":
					for (let sidesLR62 of sidesLR6) this.line("bolt", sidesLR62 * 5.26, 3.4, -sidesLR62 * 3.2, clampedValue + 2, 1.03, specialProduct * .74, specialItem);
					this.zone("moon", special2XCoord, clampedValue, specialConditionFlag2 ? 4.1 : 2.81, specialProduct, specialItem, .19, .63, 2);
					specialConditionFlag2 && this.line("sweep", -5.32, clampedValue, 5.32, clampedValue, 1.45, specialProduct, specialItem, .36);
					break;
				case "support":
					this.line("sweep", special2XCoord < 0 ? 6 : -6, clampedValue, 0, clampedValue, 3.37, specialProduct * 3.3, specialItem, .26);
					this.zone("fall", special2XCoord, clampedValue, 4.79, specialProduct * 4.66, 16761438, .5);
					specialConditionFlag2 && this.zone("storm", -special2XCoord, clampedValue + 3, 4.34, specialProduct * 2.12, specialItem, .71, .68, 2);
					break;
				case "life": {
					let specialConditionFlag = event.hp >= event.maxHP * .65, specialTotal = specialProduct * (2.37 + Math.min(2.4, event.maxHP / (240 + event.round * 32))) + event.maxHP * .36;
					this.zone("quake", special2XCoord, clampedValue, specialConditionFlag ? 5.3 : 3.93, specialTotal, specialItem, .05, .62, 2);
					specialConditionFlag2 && this.zone("vortex", event.x, 6.5, 4.61, specialTotal * .44, specialItem, .26, .74, 2);
					specialConditionFlag || event.heal(Math.min(28, Math.ceil(event.maxHP * .018)));
					break;
				}
			}
			specialConditionFlag && !event.warning && event.fx("pulse", special2XCoord, clampedValue, 1, signatureResult, specialItem, special);
			this.weight = 0;
		}
		punch(punch) {
			return (.77 + (punch.power - 1) * .24) * (1 + punch.rounds * .093) * (1 + (punch.round - 1) * .2);
		}
		aimed(event, aimed = false) {
			if (aimed) {
				let foundItem = event.enemies.find((enemy) => enemy.kind === "node" && enemy.hp > 0);
				if (foundItem) return foundItem;
				if (event.boss) return event.boss;
				let foundItem2 = event.enemies.find((enemy) => enemy.elite && enemy.hp > 0 && enemy.d < 24);
				if (foundItem2) return foundItem2;
			}
			return event.target(event.x, 12);
		}
		detonate(detonate2, detonate3) {
			let detonateFallbackValue = detonate3.kind === "frost" || detonate3.kind === "wall" || detonate3.kind === "vortex", detonateHandler = (detonate) => {
				detonate.hp <= 0 || detonate.kind === "block" || detonate.d < 0 || !conditionFlagHelper2(detonate3, detonate) || (detonateFallbackValue && (detonate.cold = maxFn3(detonate.cold, 1.26)), detonate3.kind === "flame" && (detonate.burn = maxFn3(detonate.burn, 1.47)), detonate3.kind === "storm" && (detonate.cold = maxFn3(detonate.cold, .31)), detonate2.hit(detonate, detonate3.damage, false), detonate2.stats.fieldHits++);
			};
			for (let enemy of detonate2.enemies) detonateHandler(enemy);
			detonate2.boss && detonateHandler(detonate2.boss);
		}
		tick(tick) {
			if (tick.t >= this.checkAt && (this.checkAt = tick.t + .053, this.check(tick)), !this.fields.length) return;
			let tickConstantValue2 = 0;
			for (let tickConstantValue = 0; tickConstantValue < this.fields.length && tick.live; tickConstantValue++) {
				let field = this.fields[tickConstantValue];
				field.t += simStep;
				field.t >= field.next && field.next < field.duration - 1e-4 && (field.next += field.duration / field.hits, this.detonate(tick, field));
				field.t < field.duration && (this.fields[tickConstantValue2++] = field);
			}
			this.fields.length = tickConstantValue2;
		}
		check(check) {
			let checkTimeValue = check.t;
			if (math78(check.steer.v) > 14 && (this.dashing = true), this.dashing && math78(check.steer.v) < 2.1 && (this.dashing = false, checkTimeValue >= this.dashReady)) {
				check.skill("brake") && this.zone("frost", check.x, 5, 3.55, this.punch(check) * 15 * check.skill("brake"), colorCool);
				check.skill("ram") && this.line("rush", check.x, 2, check.x, 18, 1.42, this.punch(check) * 19 * check.skill("ram"), colorDark);
				let skillResult = check.skill("skate");
				if (skillResult) {
					for (let checkNumericValue = 0; checkNumericValue < skillResult; checkNumericValue++) this.wing(check.x, 9 + checkNumericValue * 4, this.core(check) * 17, colorCool, "ray", checkNumericValue * .14);
					skillResult > 1 && this.zone("frost", check.x, 9, 3.4, this.core(check) * 13, colorCool);
					skillResult === 3 && this.line("ray", check.x, 2, check.x, 26, 1.36, this.core(check) * 32, colorMid, .2);
				}
				this.dashReady = checkTimeValue + 1.05;
			}
			if (this.timers.escort <= checkTimeValue && check.hazards.length && (check.intercept(check.skill("escort")), this.timers.escort = checkTimeValue + 5), checkTimeValue < this.lock || check.bossGuard > .01) return;
			let aimedResult = this.aimed(check, true);
			if (!(!aimedResult || aimedResult.d > 29)) {
				if (check.t >= this.signatureAt.life && check.mastery.signature("life") && this.special(check, "life", aimedResult), this.pendingCore) {
					this.pendingCore = false;
					let talentByKey2 = talentByKey["relic" + check.route.invader + "_" + buildSlots.indexOf(check.focus)];
					this.salvo(check, talentByKey2, aimedResult);
					this.lock = checkTimeValue + .22;
					return;
				}
				if (check.round > 10 && checkTimeValue >= this.nextCrown) {
					this.crown(check, aimedResult);
					this.nextCrown = checkTimeValue + (check.round > 50 && !this.partner ? 3.35 : check.round > 15 ? 4.8 : 6.2);
					this.lock = checkTimeValue + .23;
					return;
				}
				if (this.timedGifts(check, aimedResult), this.arsenal.length && checkTimeValue >= this.nextArt) {
					this.salvo(check, this.arsenal[this.artIndex++ % this.arsenal.length], aimedResult);
					this.nextArt = checkTimeValue + maxFn3(1.32, 4.4 / Math.sqrt(this.arsenal.length));
					this.lock = checkTimeValue + .18;
					return;
				}
				if (check.boss && check.skill("anchor") && !this.grounded && (this.grounded = true, this.zone("quake", aimedResult.x, aimedResult.d, 5.6, this.punch(check) * 72 * check.skill("anchor"), colorWarm)), this.active.length && checkTimeValue >= this.nextCombo) {
					let counterValue = this.rotation++, checkFallbackValue = !!this.partner && (check.mastery.link ? counterValue % 4 !== 3 : counterValue % 2 === 0), checkChosenValue = checkFallbackValue ? this.partner : this.active[(this.partner ? counterValue >> 1 : counterValue) % this.active.length];
					(checkChosenValue.a !== "troop" && checkChosenValue.b !== "troop" || check.soldiers) && this.fuse(check, checkChosenValue, aimedResult);
					checkFallbackValue && check.round > 50 && this.crown(check, aimedResult, true);
					this.nextCombo = checkTimeValue + (check.mastery.link ? 3.86 - 1.31 * check.mastery.pair : maxFn3(3.88, 4.98 - .21 * this.active.length));
					this.lock = checkTimeValue + .32;
					return;
				}
				for (let evolved of this.evolved) if (this.timers[evolved] <= checkTimeValue) {
					if (evolved === "troop" && !check.soldiers) continue;
					this.evolve(check, evolved, aimedResult);
					let checkChosenValue = check.round <= 3 ? 1 : check.mastery.main === evolved ? .72 : check.mastery.sub === evolved ? .86 : check.round < 9 ? 1 : 1.85;
					this.timers[evolved] = checkTimeValue + (check.levels[evolved] >= 8 ? 2.86 : check.levels[evolved] >= 5 ? 3.26 : 3.88) * checkChosenValue;
					this.lock = checkTimeValue + .23;
					return;
				}
				for (let [periodic, periodic2] of this.periodic) if (periodic !== "escort" && this.timers[periodic] <= checkTimeValue) {
					if (periodic === "wedge" && !check.soldiers) continue;
					this.proc(check, periodic, aimedResult);
					this.timers[periodic] = checkTimeValue + periodic2;
					this.lock = checkTimeValue + .13;
					return;
				}
			}
		}
		proc(proc, proc2, proc3) {
			let proc3XCoord = proc3.x, proc3Distance = proc3.d, procProduct = this.punch(proc) * proc.skill(proc2) * 12;
			switch (proc2) {
				case "wedge":
					this.wing(proc3XCoord, proc3Distance, procProduct, colorMid);
					break;
				case "watch":
					this.zone("frost", proc3XCoord, proc3Distance, 3.5, procProduct, colorCool);
					break;
				case "magnet":
					this.zone("vortex", proc3XCoord, proc3Distance, 3.33, procProduct * .62, colorDark, 0, 1.4, 4);
					break;
				case "hound":
					this.line("rush", proc.x, 2.88, proc3XCoord, proc3Distance, 1.11, procProduct * 1.66, colorMid);
					break;
				case "pounce":
					this.wing(proc3XCoord, proc3Distance, procProduct * 1.45, colorMid);
					break;
				case "converge":
					this.wing(proc3XCoord, proc3Distance, procProduct, colorCool, "ray");
					break;
				case "mine":
					this.zone("flame", proc3XCoord, proc3Distance, 2.68, procProduct * .52, colorLight, 0, 1.2, 4);
					break;
				case "arcdisc":
					for (let sidesLR62 of sidesLR6) this.zone("vortex", proc3XCoord + 1.55 * sidesLR62, proc3Distance, 2.48, procProduct * .46, colorCool, 0, .89, 3);
					break;
				case "strafe":
					this.line("sweep", -6.1, proc3Distance, 6.1, proc3Distance, 1.6, procProduct * 1.48, colorMid);
					break;
				case "thunder":
					this.zone("storm", proc3XCoord, proc3Distance, 3.92, procProduct * .58, colorDark, 0, 1.12, 4);
					break;
			}
		}
		volley(volley, volley2) {
			let volley3 = volley.volley, punchResult = this.punch(volley), volleyFallbackValue = volley2?.x ?? volley.x, volleyFallbackValue2 = volley2?.d ?? 14;
			volley2 && volley3 % 5 === 0 && this.special(volley, "gun", volley2);
			volley2 && volley3 % 3 === 0 && volley.soldiers && this.special(volley, "troop", volley2);
			let talentTierResult = talentTier(volley, "gun");
			if (volley2 && talentTierResult >= 1 && volley3 % (talentTierResult >= 4 ? 5 : talentTierResult >= 2 ? 7 : 9) === 0) {
				let tint = volley.gun.tint, volleyProduct = punchResult * (5 + talentTierResult * 2.45), volleyComputedValue = Math.min(volley.engagement, volleyFallbackValue2 + 5);
				switch (volley.load.gun) {
					case "rail":
					case "glacier":
						this.line(volley.load.gun === "rail" ? "ray" : "wall", volley.x, 2.7, volleyFallbackValue, volleyComputedValue, 1.01, volleyProduct, tint);
						talentTierResult >= 4 && this.zone("frost", volleyFallbackValue, volleyFallbackValue2, 2.37, volleyProduct * .57, tint, .17);
						break;
					case "scatter":
					case "gatling":
						this.fork(volley.x, volleyFallbackValue2, talentTierResult >= 4 ? 5 : 3, volleyProduct * .41, tint);
						break;
					case "arc":
					case "prism":
						for (let sidesLR62 of sidesLR6) this.line(volley.load.gun === "arc" ? "bolt" : "ray", volley.x + sidesLR62, 2.75, volleyFallbackValue - sidesLR62 * 1.6, volleyComputedValue, .69, volleyProduct * .77, tint);
						talentTierResult >= 4 && this.line("sweep", volleyFallbackValue - 3.6, volleyFallbackValue2, volleyFallbackValue + 3.6, volleyFallbackValue2, .85, volleyProduct * .58, tint, .15);
						break;
					case "nova":
					case "seeker":
						this.zone(volley.load.gun === "nova" ? "flame" : "vortex", volleyFallbackValue, volleyFallbackValue2, 2.3 + talentTierResult * .26, volleyProduct * .57, tint, .06, .69, 2);
						break;
					default: this.line("ray", volley.x, 3, volleyFallbackValue, volleyComputedValue, .79, volleyProduct, tint);
				}
				talentTierResult >= 5 && this.zone("fall", volleyFallbackValue, volleyFallbackValue2, 2.2, volleyProduct * .66, tint, .24);
			}
			let skillResult = volley.skill("trident"), skillResult2 = volley.skill("polarity"), skillResult3 = volley.skill("echoRanks");
			if (skillResult && volley3 % (5 - skillResult) === 0) {
				let volleyProduct = this.core(volley) * 9.5;
				this.weight = 1;
				skillResult === 2 ? (this.wing(volleyFallbackValue, volleyFallbackValue2, volleyProduct, colorMid, "ray"), this.line("ray", volley.x, 2, volleyFallbackValue, volleyFallbackValue2 + 3, .76, volleyProduct, colorWarm)) : this.fork(volley.x, volleyFallbackValue2, skillResult === 3 ? 5 : 2, volleyProduct, colorWarm);
				this.weight = 0;
			}
			if (skillResult2 && volley3 % (6 - skillResult2) === 0 && ((skillResult2 >= 2 || volley3 % 10 === 0) && this.zone("frost", volleyFallbackValue, volleyFallbackValue2, 2.9, this.core(volley) * 9.6, colorCool), (skillResult2 >= 2 || volley3 % 10 !== 0) && this.zone("flame", volleyFallbackValue, volleyFallbackValue2, 2.9, this.core(volley) * 7, colorLight, .1, .6, 3), skillResult2 === 3 && this.zone("fall", volleyFallbackValue, volleyFallbackValue2, 3.8, this.core(volley) * 19, colorWarm, .22)), skillResult3 && volley.soldiers && volley3 % (7 - skillResult3) === 0) {
				for (let volleyNumericValue = 0; volleyNumericValue < skillResult3 * 2; volleyNumericValue++) {
					let volleyDifference = 10 * (volleyNumericValue + .5) / (skillResult3 * 2) - 5;
					this.line("rush", volleyDifference, 2.93, volleyDifference, 24, .88, this.core(volley) * 16, colorCool, .047 * volleyNumericValue);
				}
				skillResult3 >= 2 && this.zone("frost", volleyFallbackValue, volleyFallbackValue2, 3.81, this.core(volley) * 10, colorMid);
			}
			if (volley.skill("stream") && volley3 % 5 === 0 && this.line("ray", volley.x, 2.6, volleyFallbackValue, volleyFallbackValue2 + 2, .61, volley.maxHP * .21 * volley.skill("stream"), 4718537), volley.skill("pin") && volley3 % 4 === 0 && this.line("ray", volley.x, 2.36, volleyFallbackValue, volleyFallbackValue2 + 4, .43, punchResult * 12 * volley.skill("pin"), colorWarm), volley.skill("scatterfire") && volley3 % 6 === 0 && this.fork(volley.x, volleyFallbackValue2, 5, punchResult * 5 * volley.skill("scatterfire"), colorWarm), volley.skill("crossfire") && volley3 % 7 === 0 && this.wing(volleyFallbackValue, volleyFallbackValue2, punchResult * 10 * volley.skill("crossfire"), colorDark, "ray"), volley.skill("ember") && volley3 % 5 === 0 && this.zone("flame", volleyFallbackValue, volleyFallbackValue2, 2.26, punchResult * 3 * volley.skill("ember"), colorLight, 0, .84, 3), volley.skill("flank") && volley3 % 8 === 0 && this.wing(volleyFallbackValue, volleyFallbackValue2, punchResult * 13 * volley.skill("flank"), colorMid), volley.skill("snare") && volley2 && volley3 % 9 === 0 && volley.chain(volley2, punchResult * 15 * volley.skill("snare"), 3), volley.skill("volley") && volley.soldiers && volley3 % 6 === 0) for (let volleyItem of [
				-1,
				0,
				1
			]) this.line("ray", volleyItem * 3.44, 2.6, volleyItem * 3.44, 23, .87, punchResult * 13 * volley.skill("volley"), colorMid);
		}
		onGate(gate, gate2) {
			if (gate.skill("renew") && gate.passed % 2 === 0 && gate.heal(6 * gate.skill("renew")), gate2 && (gate.skill("rest") && gate.heal(4 * gate.skill("rest")), gate.skill("cadet") && gate.recruit(3 * gate.skill("cadet")), gate.skill("relay") && gate.charge(15 * gate.skill("relay")), gate.skill("forge") && gate.perfect % 3 === 0 && gate.addArmor(gate.skill("forge")), gate.skill("mirror"))) for (let sidesLR62 of sidesLR6) this.line("ray", sidesLR62 * 3, 2.6, sidesLR62 * 3, 26, 1.13, this.punch(gate) * 26 * gate.skill("mirror"), colorCool);
			gate.skill("battery") && gate.charge(gate.soldiers * .81 * gate.skill("battery"));
			gate.skill("whistle") && (gate.petTime = 0, this.line("bolt", -6, 9, 6, 9, 2.93, this.punch(gate) * 28 * gate.skill("whistle"), colorMid));
		}
		onRank(rank) {
			let skillResult = rank.skill("standard");
			if (skillResult && (rank.addArmor(1), this.zone("quake", rank.x, 7, 3.66 + skillResult, this.core(rank) * 24, colorCool), skillResult >= 2 && rank.heal(10), skillResult === 3)) {
				rank.overdrive = maxFn3(rank.overdrive, 2);
				for (let rankItem of [
					-4,
					0,
					4
				]) this.line("rush", rankItem, 3, rankItem, 25, 1.2, this.core(rank) * 23, colorCool);
			}
			rank.skill("march") && this.line("sweep", -6.4, 8, 6.4, 8, 2.47, this.punch(rank) * 33 * rank.skill("march"), colorWarm);
		}
		onHit(localValue15, localValue16, localValue17) {
			let skillResult = localValue15.skill("mirrorplate"), skillResult2 = localValue15.skill("ironblood");
			if (localValue16 && skillResult) {
				localValue15.intercept();
				for (let hitNumericValue = 0; hitNumericValue < skillResult; hitNumericValue++) this.line("sweep", -6, 6 + 4 * hitNumericValue, 6, 6 + 4 * hitNumericValue, 2.33, this.core(localValue15) * 22, colorCool, hitNumericValue * .14);
				skillResult >= 2 && localValue15.heal(8);
				skillResult === 3 && localValue15.shieldsSpent % 2 === 0 && localValue15.addArmor(1);
			}
			if (!localValue16 && skillResult2) {
				for (let hitNumericValue = 0; hitNumericValue < skillResult2; hitNumericValue++) this.wing(localValue15.x, 8 + hitNumericValue * 4, (this.core(localValue15) * 18 + localValue15.maxHP * .38) * (skillResult2 >= 2 ? 2 - localValue15.hp / localValue15.maxHP : 1), colorLight, "bolt", .12 * hitNumericValue);
				if (skillResult2 === 3) if (localValue15.rules === 790) localValue15.intercept(1 / 0, (localValue15) => localValue15.d >= 10);
				else for (let hitDifference = localValue15.hazards.length - 1; hitDifference >= 0; hitDifference--) localValue15.hazards[hitDifference].d < 10 && localValue15.hazards.splice(hitDifference, 1);
			}
			localValue15.skill("response") && localValue15.charge(localValue15.skill("response") * 24);
			localValue16 && localValue15.skill("riposte") && this.fork(localValue15.x, 14, 5, this.punch(localValue15) * 27 * localValue15.skill("riposte"), colorDark);
			localValue17 && !this.reserve && localValue15.skill("laststand") && (this.reserve = true, localValue15.recruit(localValue15.skill("laststand") * 4));
		}
		kill(kill, kill2, kill3) {
			kill.round > 10 && kill.kills % 24 === 0 && kill.focus === "life" && kill.heal(Math.ceil(kill.maxHP * .014));
			kill.hiddenGear & 4 && kill.kills % 50 === 0 && this.zone("fall", kill2, kill3, 3.44, this.punch(kill) * 47, colorLight, .08);
			kill.skill("tempo") && kill.kills % 20 === 0 && (kill.overdrive = maxFn3(kill.overdrive, 1.25 + .25 * kill.skill("tempo")));
			kill.skill("feast") && kill.kills % 80 === 0 && kill.heal(8 * kill.skill("feast"));
			kill.skill("sap") && kill.kills % 30 === 0 && kill.heal(4 * kill.skill("sap"));
			kill.skill("flare") && kill.kills % 35 === 0 && this.zone("fall", kill2, kill3, 3.73, this.punch(kill) * 40 * kill.skill("flare"), colorWarm, .085);
		}
		smash(smash, smash2, smash3, smash4) {
			Math.abs(smash.x - this.lastImpact) > 1.18 && (this.special(smash, "mech", smash2), this.lastImpact = smash.x);
			let talentTierResult = talentTier(smash, "mech");
			if (talentTierResult >= 2 && smash.stats.mech % 2 === 0) {
				let smashChosenValue = smash.stats.mech % 4 ? 1 : -1;
				this.line("rush", smash.x + smashChosenValue * 1.23, 2.52, smash2.x, smash2.d + 1.2, .86, smash4 * .37, sectorPalette[talentTierResult]);
				talentTierResult >= 3 && this.zone("quake", smash2.x, smash2.d + 2.8, 3.18, smash4 * .42, sectorPalette[talentTierResult], .18);
				talentTierResult >= 4 && this.line("rush", smash.x - smashChosenValue * 1.23, 2.52, smash2.x, smash2.d + 2, .99, smash4 * .36, sectorPalette[talentTierResult], .09);
				talentTierResult >= 5 && this.zone("vortex", smash2.x, smash2.d, 3.52, smash4 * .27, sectorPalette[talentTierResult], .23, .78, 2);
			}
			let skillResult = smash.skill("piston");
			if (skillResult) {
				let smashTotal = smash4 * .68 + this.core(smash) * 23;
				if (this.line("rush", smash.x - .94, 2, smash2.x, smash2.d + 2, 1.4, smashTotal, colorDark), skillResult >= 2 && this.line("rush", smash.x + .94, 2, smash2.x, smash2.d + 4, 1.5, smashTotal, colorWarm, .1), skillResult === 3) for (let smashNumericValue = 0; smashNumericValue < 3; smashNumericValue++) this.zone("quake", smash2.x, smash2.d + smashNumericValue * 1.6, 2.76, smashTotal * .49, colorWarm, .22 + .12 * smashNumericValue);
			}
			if (smash.skill("impact") && smash.hit(smash2, smash4 * .79 * smash.skill("impact"), false), smash.skill("cryo") && this.zone("frost", smash2.x, smash2.d, smash3, smash4 * .3 * smash.skill("cryo"), colorCool), smash.skill("seismic") && smash.stats.mech % 3 === 0) for (let smashNumericValue = 0; smashNumericValue < 3; smashNumericValue++) this.zone("quake", smash2.x, maxFn3(3, smash2.d + (smashNumericValue - 1) * 3), 2.32, smash4 * .62 * smash.skill("seismic"), colorDark, smashNumericValue * .08);
		}
		pet(entry, timeValue) {
			this.petShots++;
			this.special(entry, "pet", timeValue);
			let talentTierResult = talentTier(entry, "pet");
			if (talentTierResult && this.petShots % (talentTierResult >= 4 ? 4 : 6) === 0) {
				let petPositionResult = entry.petPosition(), xCoord = timeValue.x, distance = timeValue.d, product3 = this.punch(entry) * (6 + talentTierResult * 2.7), sectorPalette2 = sectorPalette[talentTierResult];
				switch (entry.load.pet) {
					case "wolf":
						this.line("rush", petPositionResult.x, petPositionResult.d, xCoord, distance + 2, .97, product3, sectorPalette2);
						break;
					case "dragon":
						this.zone("flame", xCoord, distance, 2.67, product3 * .48, colorLight, 0, .78, 2);
						break;
					case "warden":
						this.line("wall", xCoord - 3, distance, xCoord + 3, distance, 1.21, product3, colorCool);
						break;
					case "titan":
						this.zone("quake", xCoord, distance + 2, 3.22, product3, colorDark, .13);
						break;
					case "chopper":
						this.line("sweep", -5.56, distance, 5.56, distance, .93, product3, colorMid);
						break;
					case "wisp":
						this.line("bolt", petPositionResult.x, petPositionResult.d, xCoord, distance + 2, .81, product3, colorCool);
						break;
				}
				talentTierResult >= 2 && this.line("bolt", petPositionResult.x, petPositionResult.d, xCoord, distance, .67, product3 * .58, sectorPalette2, .08);
				talentTierResult >= 3 && this.wing(xCoord, distance, product3 * .42, sectorPalette2, entry.load.pet === "wolf" ? "rush" : "ray", .18);
				talentTierResult >= 5 && this.zone("storm", xCoord, distance, 3.6, product3 * .35, sectorPalette2, .33, .62, 3);
			}
			let skillResult = entry.skill("hatch");
			if (skillResult && this.petShots % (7 - skillResult) === 0 && (this.fork(entry.x, timeValue.d, 3, this.core(entry) * 16, colorLight), skillResult >= 2 && this.wing(timeValue.x, timeValue.d, this.core(entry) * 23, colorLight, "bolt"), skillResult === 3)) for (let item of [
				-3.5,
				0,
				3.5
			]) this.zone("flame", timeValue.x + item, timeValue.d, 2.4, this.core(entry) * 8, colorLight, .2, .88, 3);
			let punchResult = this.punch(entry);
			entry.skill("brood") && this.petShots % 5 === 0 && this.fork(timeValue.x, timeValue.d, 3, punchResult * 14 * entry.skill("brood"), colorLight);
			entry.skill("tundra") && this.petShots % 4 === 0 && this.zone("frost", timeValue.x, timeValue.d, 3, punchResult * 8 * entry.skill("tundra"), colorCool, 0, .79, 2);
		}
		side(side, side2) {
			side2 && this.special(side, "side", side2);
			let side3 = side.stats.side, sideFallbackValue = side2?.x ?? side.x, sideFallbackValue2 = side2?.d ?? 12, punchResult = this.punch(side), talentTierResult = talentTier(side, "side");
			if (talentTierResult && side2 && side3 % (talentTierResult >= 4 ? 5 : 7) === 0) {
				let sideProduct = punchResult * (4 + talentTierResult * 2);
				for (let sidesLR62 of sidesLR6) this.line("ray", side.x + sidesLR62 * 1.9, 2.7, sideFallbackValue - sidesLR62 * 1.64, sideFallbackValue2 + 2, .64, sideProduct * .56, sectorPalette[talentTierResult]);
				talentTierResult >= 3 && this.zone("moon", sideFallbackValue, sideFallbackValue2, 2.3, sideProduct * .32, sectorPalette[talentTierResult], .1, .72, 3);
				talentTierResult >= 5 && this.line("sweep", -5, sideFallbackValue2, 5, sideFallbackValue2, 1.1, sideProduct * .7, sectorPalette[talentTierResult], .38);
			}
			let skillResult = side.skill("eclipse"), skillResult2 = side.skill("auger");
			if (side2 && skillResult && side3 % (6 - skillResult) === 0) {
				for (let sideNumericValue = 0; sideNumericValue < skillResult; sideNumericValue++) this.zone("moon", sideFallbackValue + (sideNumericValue - (skillResult - 1) / 2) * 3, sideFallbackValue2, 2.49, this.core(side) * 8, colorWarm, sideNumericValue * .066, .57, 3);
				skillResult === 3 && this.line("sweep", -6, sideFallbackValue2, 6, sideFallbackValue2, 1.2, this.core(side) * 14, colorWarm, .34);
			}
			if (side2 && skillResult2 && side3 % (7 - skillResult2) === 0) {
				for (let sidesLR62 of sidesLR6) this.line("ray", side.x + sidesLR62 * 1.8, 2, sideFallbackValue - sidesLR62 * 2, 26, .97, this.core(side) * 21, colorDark);
				skillResult2 >= 2 && this.line("ray", side.x, 2, sideFallbackValue, 26, .9, this.core(side) * 19, colorCool, .08);
				skillResult2 === 3 && this.zone("quake", sideFallbackValue, sideFallbackValue2, 3.4, this.core(side) * 22, colorDark, .21);
			}
			side.skill("salvage") && side.charge(.72 * side.skill("salvage"));
			side.skill("moon") && side3 % 4 === 0 && this.zone("moon", sideFallbackValue, sideFallbackValue2, 2.82, punchResult * 5 * side.skill("moon"), colorCool, 0, .83, 3);
			side.skill("prongs") && side3 % 5 === 0 && this.wing(sideFallbackValue, sideFallbackValue2, punchResult * 13 * side.skill("prongs"), colorDark, "bolt");
			side.skill("sunder") && side3 % 6 === 0 && this.line("ray", sideFallbackValue, 3, sideFallbackValue, 25, 1.03, punchResult * 24 * side.skill("sunder"), colorWarm);
		}
		support(support) {
			let skillResult = support.skill("reserves");
			skillResult && (support.heal(skillResult === 3 ? 24 : 12), skillResult > 1 && (support.addArmor(skillResult - 1), support.charge(20 * (skillResult - 1))), skillResult === 3 && support.airdrop());
			let punchResult = this.punch(support);
			if (support.skill("salvo")) for (let supportComputedValue = -1; supportComputedValue <= 1; supportComputedValue++) this.zone("fall", supportComputedValue * 4, 14, 3.4, punchResult * 29 * support.skill("salvo"), colorWarm, (supportComputedValue + 1) * .18);
			if (support.skill("phoenix")) for (let sidesLR62 of sidesLR6) this.zone("flame", 3 * sidesLR62, 11, 4.22, punchResult * 14 * support.skill("phoenix"), colorLight, .24, .94, 3);
			!this.medical && support.skill("medevac") && (this.medical = true, support.heal(14 * support.skill("medevac")));
		}
		evolve(evolve, evolve2, evolve3) {
			let level = evolve.levels[evolve2], evolveFallbackValue = evolve.forms[evolve2] || 1, evolveConditionFlag = level >= 8;
			this.weight = evolveConditionFlag ? 2 : 1;
			let evolveChosenValue = evolve2 === "life" ? Math.sqrt(evolve.maxHP / 150) : 1, evolve3XCoord = evolve3.x, evolve3Distance = evolve3.d, evolveProduct = evolve.mastery.strength[evolve2] * ((21 + level * 6) * this.punch(evolve) + (evolve2 === "life" ? evolveChosenValue * 25 + level * 8 : evolve2 === "gun" || evolve2 === "troop" ? 0 : level * 1.22) * this.core(evolve)), factor = handler64(evolve.forms, evolve2)?.color, evolveChosenValue2 = factor ? parseInt(factor.slice(1), 16) : [
				colorWarm,
				colorMid,
				colorDark,
				11730792,
				colorCool,
				8892415,
				5635993
			][buildSlots.indexOf(evolve2)];
			if (evolve.stats.evolutions++, evolve2 === "life" && (evolve3.kind === "boss" || evolve3.kind === "node")) {
				let evolveProduct = Math.min(1, evolve.maxHP / (160 + evolve.round * 54)) * Math.min(1, (level - 2) * .32);
				evolve.hit(evolve3, evolve3.max * (evolve3.kind === "node" ? .15 : .058) * evolveProduct, false);
			}
			if (level < 5 || !evolve.forms[evolve2]) switch (evolve2) {
				case "life":
					this.zone("quake", evolve3XCoord, evolve3Distance, 3.4, evolve.maxHP * .33 + evolveProduct * .57, evolveChosenValue2);
					evolve.heal(2);
					break;
				case "gun":
					this.line("ray", evolve.x, 2.66, evolve3XCoord, evolve3Distance + 4, .7, evolveProduct, evolveChosenValue2);
					break;
				case "troop":
					this.wing(evolve3XCoord, evolve3Distance, evolveProduct * .83, evolveChosenValue2);
					break;
				case "mech":
					this.zone("quake", evolve3XCoord, evolve3Distance, 3.77, evolveProduct, evolveChosenValue2);
					break;
				case "pet":
					this.line("bolt", evolve3XCoord - 3, evolve3Distance - 2, evolve3XCoord + 3, evolve3Distance + 2, 1, evolveProduct, evolveChosenValue2);
					break;
				case "side":
					for (let sidesLR62 of sidesLR6) this.zone("moon", evolve3XCoord + sidesLR62 * 1.4, evolve3Distance, 2.2, evolveProduct * .36, evolveChosenValue2, 0, .76, 3);
					break;
				case "support":
					this.zone("storm", evolve3XCoord, evolve3Distance, 3.1, evolveProduct * .51, evolveChosenValue2, 0, 1.03, 3);
					break;
			}
			else switch (evolve2) {
				case "life":
					if (evolveFallbackValue === 1) this.zone("quake", evolve3XCoord, evolve3Distance, 4.42, evolve.maxHP * .45 + evolveProduct * .77, evolveChosenValue2), evolve.heal(4), evolveConditionFlag && (this.zone("quake", evolve3XCoord, evolve3Distance + 2, 4.5, evolve.maxHP * .38 + evolveProduct, evolveChosenValue2, .21), evolve.addArmor(1));
					else for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 3 : 1); evolveNumericValue++) this.zone("quake", evolve3XCoord, evolve3Distance, 3.61, (evolve.maxHP * .36 + evolveProduct * .75) * (2 - evolve.hp / evolve.maxHP), evolveChosenValue2, evolveNumericValue * .14);
					break;
				case "gun":
					if (evolveFallbackValue === 1) {
						for (let evolveChosenValue = evolveConditionFlag ? -3 : -1; evolveChosenValue <= (evolveConditionFlag ? 3 : 1); evolveChosenValue++) this.line("ray", evolve.x + evolveChosenValue * .22, 2.75, clamp(evolve3XCoord + evolveChosenValue * 1.94, -6.25, 6.25), evolve3Distance + 3, .61, evolveProduct * .96, evolveChosenValue2, .03 * math78(evolveChosenValue));
						evolveConditionFlag && this.line("sweep", -6, evolve3Distance, 6, evolve3Distance, 1.53, evolveProduct, evolveChosenValue2, .17);
					} else for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 5 : 2); evolveNumericValue++) {
						let clampedValue = clamp(evolve3XCoord + Math.sin(evolveNumericValue * 2.6) * 3.4, -5.5, 5.5), maxFn3Result = maxFn3(4, evolve3Distance - evolveNumericValue * 1.58);
						this.zone("fall", clampedValue, maxFn3Result, 2.7, evolveProduct, evolveChosenValue2, .096 * evolveNumericValue);
						evolveConditionFlag && this.zone("flame", clampedValue, maxFn3Result, 2.7, evolveProduct * .22, colorLight, .1 + evolveNumericValue * .096, .94, 3);
					}
					break;
				case "troop":
					if (evolveFallbackValue === 1) this.wing(evolve3XCoord, evolve3Distance, evolveProduct, evolveChosenValue2), evolveConditionFlag && (this.wing(evolve3XCoord, evolve3Distance + 5, evolveProduct, evolveChosenValue2, "rush", .13), this.line("rush", evolve.x, 3, evolve3XCoord, 24, 1.69, evolveProduct * 1.21, colorWarm, .23));
					else for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 3 : 1); evolveNumericValue++) this.line("wall", -6.2, evolve3Distance + 3 * evolveNumericValue, 6.2, evolve3Distance + 3 * evolveNumericValue, 1.95, evolveProduct, evolveChosenValue2, evolveNumericValue * .16);
					break;
				case "mech":
					if (evolveFallbackValue === 1) for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 3 : 1); evolveNumericValue++) {
						let clampedValue = clamp(evolve3XCoord + (evolveNumericValue === 1 ? 3.4 : evolveNumericValue === 2 ? -3.4 : 0), -5.8, 5.8);
						this.zone("storm", clampedValue, evolve3Distance, 2.4, evolveProduct * .7, evolveChosenValue2, .14 * evolveNumericValue, .53, 3);
						this.line("bolt", clampedValue - 3.5, evolve3Distance, clampedValue + 3.5, evolve3Distance, 1.23, evolveProduct * .69, evolveChosenValue2, .14 * evolveNumericValue);
					}
					else if (evolveConditionFlag) {
						this.line("ray", -3.2, evolve3Distance, 3.2, evolve3Distance, 1.4, evolveProduct, colorCool);
						for (let sidesLR62 of sidesLR6) this.zone("vortex", 3 * sidesLR62, evolve3Distance, 3.73, evolveProduct * .6, evolveChosenValue2, 0, 1.47, 5);
					} else this.zone("vortex", evolve3XCoord, evolve3Distance, 4.15, evolveProduct * .5, evolveChosenValue2, 0, 1.28, 4);
					break;
				case "pet":
					if (evolveFallbackValue === 1) this.fork(clamp(evolve.x - 2, -5, 5), evolve3Distance, 3, evolveProduct, colorLight), evolveConditionFlag && (this.fork(clamp(evolve.x + 2, -5, 5), evolve3Distance, 3, evolveProduct, colorWarm, .15), this.zone("flame", evolve3XCoord, evolve3Distance, 3.26, evolveProduct * .54, evolveChosenValue2, .14, 1, 4));
					else if (this.wing(evolve3XCoord, evolve3Distance, evolveProduct, evolveChosenValue2), evolveConditionFlag) {
						for (let sidesLR62 of sidesLR6) this.line("rush", evolve3XCoord, evolve3Distance, 4.8 * sidesLR62, evolve3Distance + 6, 1.26, evolveProduct, evolveChosenValue2, .19);
						this.zone("quake", evolve3XCoord, evolve3Distance + 3, 3.66, evolveProduct, evolveChosenValue2, .26);
					}
					break;
				case "side":
					if (evolveFallbackValue === 1) {
						if (this.zone("moon", evolve3XCoord, evolve3Distance, 3.46, evolveProduct * .55, evolveChosenValue2, 0, 1.14, 4), evolveConditionFlag) for (let sidesLR62 of sidesLR6) this.zone("vortex", clamp(evolve3XCoord + 3.28 * sidesLR62, -5.5, 5.5), evolve3Distance, 2.93, evolveProduct * .53, evolveChosenValue2, .14, .95, 3);
					} else this.wing(evolve3XCoord, evolve3Distance, evolveProduct, evolveChosenValue2, "ray"), evolveConditionFlag && (this.wing(evolve3XCoord, evolve3Distance + 3, evolveProduct, evolveChosenValue2, "ray", .18), this.line("ray", evolve3XCoord, 3, evolve3XCoord, 28, .94, evolveProduct, 16767045, .26));
					break;
				case "support":
					if (evolveFallbackValue === 1) for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 7 : 3); evolveNumericValue++) {
						let evolveChosenValue = evolveNumericValue ? 4.52 * Math.sin(evolveNumericValue * 1.98) : 0;
						this.zone("fall", clamp(evolve3XCoord + evolveChosenValue, -5.6, 5.6), maxFn3(4, evolve3Distance + Math.sin(evolveNumericValue * 2.51) * 3.5), 2.55, evolveProduct, evolveChosenValue2, evolveNumericValue * .084);
					}
					else for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 3 : 1); evolveNumericValue++) {
						let evolveTotal = evolve3Distance + evolveNumericValue * 2.8;
						this.line("sweep", -6.23, evolveTotal, 6.23, evolveTotal, 1.82, evolveProduct, evolveChosenValue2, evolveNumericValue * .17);
						evolveConditionFlag && this.zone("storm", evolve3XCoord, evolveTotal, 3.37, evolveProduct * .34, colorDark, evolveNumericValue * .17, .71, 3);
					}
					break;
			}
			this.weight = 0;
			evolve.t >= this.noticeUntil && evolve2 === evolve.focus && this.say(evolve, chosenHelper62(evolve.levels, evolve.forms, evolve2), factor || "#ffe494", 1.03);
		}
		fuse(fuse, fuse2, fuse3) {
			let fuse3XCoord = fuse3.x, fuse3Distance = fuse3.d, parseIntResult = parseInt(fuse2.color.slice(1), 16), fuseProduct = (20 + 5 * (fuse.levels[fuse2.a] + fuse.levels[fuse2.b])) * this.punch(fuse) * (fuse.mastery.link === fuse2 ? 1 + fuse.mastery.pair * (fuse.mastery.strength[fuse2.a] + fuse.mastery.strength[fuse2.b]) : 1);
			switch (this.weight = 3, fuse.stats.fusions++, fuse2.id) {
				case "vein":
					this.fork(fuse.x, fuse3Distance, 3, fuseProduct + fuse.maxHP * .13, parseIntResult);
					break;
				case "marching":
					this.zone("quake", fuse3XCoord, fuse3Distance, 3.2, fuseProduct, parseIntResult);
					fuse.heal(3);
					fuse.recruit(2);
					break;
				case "briar":
					this.zone("quake", fuse3XCoord, fuse3Distance, 4.7, fuseProduct, parseIntResult);
					this.line("bolt", fuse3XCoord - 3, fuse3Distance, fuse3XCoord + 3, fuse3Distance, .85, fuseProduct, parseIntResult);
					fuse.addArmor(1);
					break;
				case "leech":
					this.wing(fuse3XCoord, fuse3Distance, fuseProduct, parseIntResult);
					fuse.heal(5);
					break;
				case "petal":
					this.zone("moon", fuse3XCoord, fuse3Distance, 3.7, fuseProduct * .51, parseIntResult, 0, .92, 4);
					fuse.heal(3);
					break;
				case "rain":
					this.zone("fall", fuse3XCoord, fuse3Distance, 4, fuseProduct, parseIntResult);
					fuse.charge(22);
					break;
				case "salute":
					this.fork(fuse.x, fuse3Distance, 5, fuseProduct * .66, parseIntResult);
					this.wing(fuse3XCoord, fuse3Distance, fuseProduct, colorMid, "rush", .12);
					break;
				case "railcut":
					this.line("ray", fuse3XCoord, 3, fuse3XCoord, 25, .84, fuseProduct, parseIntResult);
					for (let fuseNumericValue = 0; fuseNumericValue < 3; fuseNumericValue++) this.zone("quake", fuse3XCoord, maxFn3(4, fuse3Distance + (fuseNumericValue - 1) * 3.2), 2.62, fuseProduct, colorDark, .08 * fuseNumericValue);
					break;
				case "comet":
					this.line("rush", fuse.x, 3, fuse3XCoord, fuse3Distance, 1.15, fuseProduct, parseIntResult);
					this.fork(fuse3XCoord, fuse3Distance + 6, 5, fuseProduct * .52, colorWarm, .16);
					break;
				case "iris":
					for (let fuseItem of [
						-5.6,
						-2.8,
						2.8,
						5.6
					]) this.line("ray", fuseItem, 3, fuse3XCoord, fuse3Distance, .7, fuseProduct * .6, parseIntResult);
					this.line("ray", fuse3XCoord, 3, fuse3XCoord, 24, .85, fuseProduct, colorDark, .21);
					this.line("ray", -6, fuse3Distance, 6, fuse3Distance, .86, fuseProduct, colorDark, .21);
					break;
				case "beacon":
					this.line("ray", fuse.x, 3, fuse3XCoord, fuse3Distance, 1, fuseProduct * .57, parseIntResult);
					this.zone("fall", fuse3XCoord, fuse3Distance, 3.43, fuseProduct * 1.5, colorWarm, .12);
					this.zone("fall", fuse3XCoord, maxFn3(4, fuse3Distance - 2), 3.1, fuseProduct * 1.34, colorLight, .28);
					break;
				case "fort":
					this.line("wall", -6, fuse3Distance, 6, fuse3Distance, 2, fuseProduct, parseIntResult);
					this.zone("quake", fuse3XCoord, fuse3Distance, 4.14, 1.6 * fuseProduct, colorWarm, .22);
					break;
				case "hunt":
					this.wing(fuse3XCoord, fuse3Distance, fuseProduct, parseIntResult);
					this.line("rush", 0, 3, fuse3XCoord, fuse3Distance + 6, 1.46, fuseProduct, colorMid, .17);
					break;
				case "cross":
					this.wing(fuse3XCoord, fuse3Distance, fuseProduct, parseIntResult, "ray");
					this.wing(fuse3XCoord, fuse3Distance + 4, fuseProduct * .85, colorWarm, "ray", .17);
					fuse.intercept(1);
					break;
				case "drop":
					for (let sidesLR62 of sidesLR6) this.zone("fall", fuse3XCoord + sidesLR62 * 2, fuse3Distance, 3.18, 1.22 * fuseProduct, parseIntResult, sidesLR62 > 0 ? .21 : 0);
					fuse.recruit(2);
					break;
				case "frost":
					this.line("rush", fuse.x, 3, fuse3XCoord, fuse3Distance, 1.22, fuseProduct, colorMid);
					this.zone("frost", fuse3XCoord, fuse3Distance, 4, fuseProduct * .65, parseIntResult, .118, .91, 4);
					break;
				case "forgebeam":
					this.zone("flame", fuse3XCoord, fuse3Distance, 2.96, fuseProduct * .52, colorLight, 0, 1.17, 4);
					for (let sidesLR62 of sidesLR6) this.line("ray", fuse3XCoord + sidesLR62 * .84, 3, fuse3XCoord + sidesLR62 * .84, 25, .95, fuseProduct, parseIntResult, .13);
					break;
				case "dome":
					this.zone("storm", fuse3XCoord, fuse3Distance, 4.6, fuseProduct * .68, parseIntResult, 0, .99, 4);
					fuse.intercept();
					fuse.addArmor(1);
					break;
				case "pack":
					this.zone("moon", fuse3XCoord, fuse3Distance, 3.32, fuseProduct * .47, parseIntResult, 0, .79, 4);
					this.wing(fuse3XCoord, fuse3Distance, fuseProduct, colorCool, "rush", .2);
					break;
				case "sunbird":
					this.zone("fall", fuse3XCoord, fuse3Distance, 3.82, fuseProduct, parseIntResult);
					this.fork(fuse3XCoord, fuse3Distance + 2, 5, fuseProduct, colorLight, .15);
					break;
				case "orbitfall":
					this.line("sweep", -6, fuse3Distance, 6, fuse3Distance, 1.83, fuseProduct, parseIntResult);
					for (let sidesLR62 of sidesLR6) this.zone("vortex", 4 * sidesLR62, fuse3Distance, 3.24, fuseProduct * .64, colorDark, .12, .87, 3);
					break;
			}
			this.weight = 0;
			this.say(fuse, "连携 · " + fuse2.name, fuse2.color, 1.59);
			fuse.fx("fusion", fuse.x, 2, 1, 1, parseIntResult, fuse2.name);
		}
	};
	var uvRect = new threeNamespace16(0, 0, 1, 1), vector2 = new threeNamespace11(-1e3, 0), items117 = [
		new threeNamespace16(),
		new threeNamespace16(),
		new threeNamespace16()
	], items118 = Array.from({ length: 5 }, () => new threeNamespace16(-1, -1, 0, 0)), vector311 = new threeNamespace13(), dataObject44 = { value: 0 }, textValue19 = `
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
	function indexHelper(index, entry = false) {
		if (index instanceof threeNamespace26) {
			Object.assign(index.uniforms, {
				pilotArea: { value: uvRect },
				unclippedAbove: dataObject44,
				safeLine: { value: vector2 },
				warningArea: { value: items117 },
				threatArea: { value: items118 }
			});
			let lastIndexOfResult = index.fragmentShader.lastIndexOf("}");
			index.fragmentShader = textValue19 + index.fragmentShader.slice(0, lastIndexOfResult) + `
 gl_FragColor.a*=readability(` + (entry ? "current.x>=6." : "false") + `);
}`;
		} else index.onBeforeCompile = (event) => {
			Object.assign(event.uniforms, {
				pilotArea: { value: uvRect },
				unclippedAbove: dataObject44,
				safeLine: { value: vector2 },
				warningArea: { value: items117 },
				threatArea: { value: items118 }
			});
			event.fragmentShader = textValue19 + event.fragmentShader.replace("#include <opaque_fragment>", `
       float visibleFx=readability(false);
       if(visibleFx<.15) discard;
       #include <opaque_fragment>
       gl_FragColor.a*=visibleFx;
     `);
		};
		return index;
	}
	function indexHelper2() {
		let index = shaderMaterialHelper2();
		return index.uniforms = {
			...index.uniforms,
			threatArea: { value: items118 },
			safeLine: { value: vector2 },
			unclippedAbove: dataObject44
		}, index.fragmentShader = `uniform vec4 threatArea[5]; uniform vec2 safeLine; uniform float unclippedAbove;
` + index.fragmentShader.replace("void main(){", `void main(){
   if(safeLine.y>0.&&gl_FragCoord.y<=unclippedAbove){
     for(int j=0;j<5;j++){
       vec4 a=threatArea[j];
    if(a.z<=0.)break;
       vec2 d=gl_FragCoord.xy-a.xy;
       if(dot(d,d)<a.z*.94)discard;
     }
   }
 `), index;
	}
	function indexHelper3() {
		let index = shaderMaterialHelper2();
		return index.uniforms = {
			...index.uniforms,
			pilotArea: { value: uvRect }
		}, index.fragmentShader = `uniform vec4 pilotArea;
` + index.fragmentShader.replace("void main(){", `void main(){
   vec2 xy=(gl_FragCoord.xy-pilotArea.xy)/pilotArea.zw;
   if(dot(xy,xy)<1.16)discard;
 `), index;
	}
	function helperFunction95(index) {
		index.onBeforeCompile = (event) => {
			event.uniforms.pilotArea = { value: uvRect };
			event.fragmentShader = `uniform vec4 pilotArea;
` + event.fragmentShader.replace("#include <opaque_fragment>", `
     float free=smoothstep(.79,1.18,length((gl_FragCoord.xy-pilotArea.xy)/pilotArea.zw));
     diffuseColor.a*=free;
     #include <opaque_fragment>
   `);
		};
	}
	function helperFunction96(index, entry, timeValue) {
		let width = timeValue.width, height = timeValue.height, handler37 = (measure, greenChannel, xCoord) => (vector311.set(measure, greenChannel, -xCoord).project(entry), vector311.x = (vector311.x + 1) * width * .5, vector311.y = (vector311.y + 1) * height * .5, vector311), xCoord = handler37(index.x, .05, 0).x, yCoord2 = vector311.y, yCoord = handler37(index.x, index.mech ? 3.72 : 3.24, 0).y, computedValue = Math.abs(handler37(index.x + 1, .06, 0).x - xCoord);
		uvRect.set(xCoord, (yCoord2 + yCoord) * .5, Math.max(1, computedValue * (index.mech ? 1.85 : 1.39)), Math.max(1, (yCoord - yCoord2) * .72));
		let fallbackValue = !!index.warning || !!index.hazards.length || index.enemies.some((enemy) => enemy.kind === "block" && enemy.d < 11 && enemy.d > 0);
		vector2.set(yCoord2, fallbackValue ? Math.max(height * .032, 8) : 0);
		dataObject44.value = Math.max(uvRect.y + uvRect.w * 1.2, yCoord2 + vector2.y * 1.7);
		let numericValue24 = 0, handler38 = (numericValue22, greenChannel, xCoord, numericValue23) => {
			let yCoord = handler37(numericValue22, xCoord, greenChannel), yCoordXCoord = yCoord.x, yCoordYCoord = yCoord.y, computedValue = Math.max(height * .014, Math.abs(handler37(numericValue22 + numericValue23, xCoord, greenChannel).x - yCoordXCoord));
			items118[numericValue24++].set(yCoordXCoord, yCoordYCoord, computedValue * computedValue * .75, computedValue * computedValue * 3.78);
			dataObject44.value = maxFn5(dataObject44.value, yCoordYCoord + computedValue * 2);
		}, distance = index.warning?.weapon;
		if (distance) for (let part of distance.parts) {
			if (numericValue24 >= 5) break;
			if (!part.gone && !part.decoy) {
				let greenChannel = dataObjectHelper25(distance, part);
				handler38(greenChannel.x, totalHelper12(greenChannel.d, greenChannel.x, index.x, handler57(part)), greenChannel.y, part.r + .19);
			}
		}
		for (let hazard of index.hazards) {
			if (numericValue24 >= 5) break;
			if (hazard.spd <= 0) continue;
			let greenChannel = dataObjectHelper23(hazard);
			handler38(greenChannel.x, totalHelper12(greenChannel.d, greenChannel.x, index.x, enemyOuterRadius(hazard)), greenChannel.y, hazard.rad + .09);
		}
		for (; numericValue24 < 5;) items118[numericValue24++].set(-999, -999, 0, 1);
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
			let item = items117[numericValue22], xCoord = index.warning?.spots[numericValue22];
			if (xCoord === undefined) {
				item.set(-999, -999, 1, 1);
				continue;
			}
			let xCoord2 = handler37(xCoord, 0, 0).x, xCoord3 = handler37(xCoord, 0, 9).x, yCoord = vector311.y;
			item.set((xCoord2 + xCoord3) * .5, (yCoord + yCoord2) * .5, Math.abs(xCoord2 - xCoord3) * .5 + computedValue * (index.warning.radius + .1), Math.abs(yCoord - yCoord2) * .5);
			dataObject44.value = maxFn5(dataObject44.value, item.y + item.w + 12);
		}
	}
	var { cos: cosFn6, sin: sinFn6, max: maxFn5, min: math79 } = Math;
	function helperFunction97(index, entry, timeValue, numericValue22) {
		let fields = index.powers.fields, fallbackValue2 = numericValue22 < .55 || !!index.warning || index.hazards.length > 1, chosenValue = index.warning ? 3 : index.hazards.length ? 5 : fallbackValue2 ? 8 : 16, product7 = clamp(numericValue22, .18, 1) * (index.warning ? .24 : index.hazards.length ? .32 : fallbackValue2 ? .58 : .85);
		for (let numericValue22 = 3; numericValue22 >= 0 && chosenValue > 0; numericValue22--) for (let difference = fields.length - 1; difference >= 0 && chosenValue > 0; difference--) {
			let item = fields[difference], ratio2 = item.t / item.duration;
			if (item.weight !== numericValue22 || ratio2 < 0 || ratio2 >= 1) continue;
			chosenValue--;
			let chosenValue5 = item.weight >= 2 ? 12645631 : 6670847, product5 = product7 * (1 - ratio2 * ratio2) * (item.weight >= 2 ? 1 : .7), itemXCoord = item.x, maxFn5Result = maxFn5(3.4, item.d), computedValue = -maxFn5Result, point = item.tx, computedValue2 = -maxFn5(3.4, item.td), product3 = math79(.27, .094 + item.r * .052) * (item.weight && !fallbackValue2 ? 1.44 : 1), product6 = item.r * (.74 + .26 * sinFn6(math79(1, ratio2 * 4) * 1.571));
			if (handler73(item.kind)) {
				let width = math79(1, ratio2 * 3.8 + .23), fallbackValue = item.kind === "rush" || item.kind === "sweep", chosenValue2 = fallbackValue ? width : 1, chosenValue3 = fallbackValue ? maxFn5(0, width - .62) : 0, total5 = itemXCoord + (point - itemXCoord) * chosenValue3, total6 = computedValue + (computedValue2 - computedValue) * chosenValue3, chosenValue4 = item.kind === "bolt" ? 9 : 1;
				for (let numericValue22 = 1; numericValue22 <= chosenValue4; numericValue22++) {
					let total2 = chosenValue3 + (chosenValue2 - chosenValue3) * numericValue22 / chosenValue4, chosenValue = numericValue22 === chosenValue4 ? 0 : sinFn6(765 * numericValue22 + difference * 7 + Math.floor(12 * ratio2)) * .62, total3 = itemXCoord + (point - itemXCoord) * total2 + chosenValue, total4 = computedValue + (computedValue2 - computedValue) * total2 + chosenValue * .6;
					timeValue.push(total3, 1.14, total4, total5, 1.03, total6, product3 * (item.kind === "sweep" ? 2 : 1), chosenValue5, product5);
					total5 = total3;
					total6 = total4;
				}
				if (item.weight && !fallbackValue2 && item.kind === "ray") {
					let localValue15 = math79(1, ratio2 * 2.2 + .11), total2 = itemXCoord + (point - itemXCoord) * localValue15, total3 = computedValue + (computedValue2 - computedValue) * localValue15;
					timeValue.push(total2, 1.16, total3, total2 + (itemXCoord - point) * .3, 1.14, total3 + (computedValue - computedValue2) * .3, .092, 16777215, product5);
					entry.at("spark", total2, 1.2, total3, .136, .196, .151, ratio2 * 9, .39, ratio2 * 12, chosenValue5);
				}
				if (item.kind === "wall") {
					for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) entry.at("spark", itemXCoord + (point - itemXCoord) * numericValue22 / 7, .66, computedValue, .46, 1.69 * sinFn6(Math.PI * ratio2), .51, 0, .12, -.23, chosenValue5);
					timeValue.push(point, .21, computedValue2, itemXCoord, .21, computedValue, .21, chosenValue5, product5);
				}
				if (item.kind === "rush" || item.kind === "sweep") for (let item of [-1, 1]) timeValue.push(total5, 1.23, total6, total5 + item * .95, .42, total6 + .87, product3, chosenValue5, product5);
				else if (item.kind === "ray" && !fallbackValue2) for (let item of [-1, 1]) timeValue.push(point + item * .14, 1.01, computedValue2, itemXCoord + item * .14, .99, computedValue, product3 * .58, chosenValue5, product5 * .62);
				continue;
			}
			let fallbackValue = item.kind === "vortex" || item.kind === "moon", chosenValue2 = fallbackValue2 ? 8 : 14;
			for (let numericValue22 = 0; numericValue22 < chosenValue2; numericValue22++) {
				let total2 = numericValue22 / chosenValue2 * 6.283 + ratio2 * (fallbackValue ? 7 : 1.4), total3 = total2 + (fallbackValue ? .68 : .96) * 6.283 / chosenValue2, chosenValue = fallbackValue ? .48 + .47 * cosFn6(2 * total2 + ratio2 * 11) : .13;
				timeValue.push(itemXCoord + product6 * cosFn6(total3), chosenValue, computedValue + product6 * sinFn6(total3), itemXCoord + product6 * cosFn6(total2), chosenValue, computedValue + product6 * sinFn6(total2), .089 + (fallbackValue ? .063 : 0), chosenValue5, product5);
			}
			if (item.kind === "fall" || item.kind === "storm") {
				let chosenValue2 = item.kind === "fall" ? 1 : 3;
				for (let numericValue22 = 0; numericValue22 < chosenValue2; numericValue22++) {
					let total2 = 2.094 * numericValue22 + ratio2 * 8, total3 = itemXCoord + (chosenValue2 > 1 ? cosFn6(total2) * product6 * .57 : 0), total4 = computedValue + (chosenValue2 > 1 ? sinFn6(total2) * product6 * .57 : 0), chosenValue = item.kind === "storm" ? 4.1 : maxFn5(0, 6.4 * (1 - ratio2 * 2.8));
					if (item.kind === "fall" && item.weight && !fallbackValue2) {
						let maxFn5Result = maxFn5(.08, chosenValue * .84), product3 = .33 * (1 - ratio2);
						entry.at("spark", total3, maxFn5Result, total4, product3, product3 * 1.7, product3, ratio2 * 13, .21, ratio2 * 5, chosenValue5);
						timeValue.push(total3, maxFn5Result, total4, total3 - 1.37, maxFn5Result + 3.15, total4 - 1.2, .34, chosenValue5, product5);
						timeValue.push(total3, maxFn5Result + .17, total4, total3 - .77, maxFn5Result + 2.05, total4 - .7, .132, 16774567, product5);
					}
					chosenValue > 0 && timeValue.push(total3, .21, total4, total3 + (chosenValue2 > 1 ? sinFn6(ratio2 * 31) : .21), chosenValue, total4 - .61, .17, chosenValue5, product5);
				}
			} else if (fallbackValue) for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
				let total4 = ratio2 * 9.4 + numericValue22 * 2.094;
				if (item.weight && !fallbackValue2) {
					let total2 = itemXCoord + product6 * cosFn6(total4), total3 = computedValue + product6 * sinFn6(total4);
					entry.at("spark", total2, .92, total3, .125, .38, .31, total4, .74, total4, chosenValue5);
					timeValue.push(total2, .91, total3, itemXCoord + cosFn6(total4 - .57) * product6, .7, computedValue + sinFn6(total4 - .57) * product6, .16, chosenValue5, product5);
				}
				timeValue.push(itemXCoord + product6 * cosFn6(total4), 1.1, computedValue + product6 * sinFn6(total4), itemXCoord + product6 * .42 * cosFn6(total4 - .9), .46, computedValue + product6 * .42 * sinFn6(total4 - .9), .19, chosenValue5, product5);
			}
			else {
				let chosenValue = item.kind === "quake" ? 6 : 4;
				for (let numericValue22 = 0; numericValue22 < chosenValue; numericValue22++) {
					let ratio = 6.283 * numericValue22 / chosenValue, total2 = itemXCoord + product6 * .59 * cosFn6(ratio), total3 = computedValue + product6 * .59 * sinFn6(ratio);
					if (item.kind === "quake") timeValue.push(total2, .17, total3, itemXCoord, .22, computedValue, .186, chosenValue5, product5);
					else {
						let chosenValue = item.kind === "flame" ? 1.21 + .72 * sinFn6(21 * ratio2 + numericValue22) : 1.7;
						timeValue.push(total2, .37, total3, total2 + .24, chosenValue, total3 + .35, .22, chosenValue5, product5);
					}
				}
			}
		}
	}
	var items119 = [-1, 1], items120 = [
		ratio2,
		0,
		0
	];
	function meshBuilderHelper7(numericValue22, entry) {
		let meshBuilder = new MeshBuilder(true, entry ? .068 : .022), chosenValue = numericValue22 === 1 ? 1596626 : items88[numericValue22][2], chosenValue2 = numericValue22 === 1 ? 8254975 : items88[numericValue22][3], fallbackValue = numericValue22 === 4 || numericValue22 === 6 || numericValue22 === 8, chosenValue3 = numericValue22 === 7 ? 16104780 : numericValue22 === 2 || numericValue22 === 6 || numericValue22 === 7 ? constantValue20 : numericValue22 === 5 ? constantValue26 : numericValue22 >= 3 ? chosenValue : constantValue20, chosenValue4 = numericValue22 === 7 ? 3354976 : numericValue22 === 8 ? 1579070 : chosenValue;
		meshBuilder.box([
			0,
			.76,
			0
		], [
			.49,
			.34,
			.41
		], constantValue19, .15).box([
			0,
			.97,
			0
		], [
			.59,
			.45,
			.51
		], chosenValue, .15).box([
			0,
			.64,
			.18
		], [
			.48,
			.16,
			.18
		], constantValue17).box([
			0,
			1.15,
			0
		], [
			.61,
			.16,
			.53
		], constantValue17, .1).box([
			0,
			1.365,
			-.065
		], [
			.687,
			.41,
			.624
		], constantValue19, .23).box([
			0,
			1.43,
			-.32
		], [
			.69,
			.17,
			.21
		], constantValue17).box([
			0,
			1.458,
			-.4
		], [
			.56,
			.069,
			.08
		], chosenValue2, 0, [
			0,
			0,
			0
		], 2.1).box([
			0,
			1.552,
			-.044
		], [
			fallbackValue ? .813 : .75,
			.254,
			.717
		], chosenValue4, .23).box([
			0,
			1.67,
			-.05
		], [
			.565,
			.067,
			.564
		], chosenValue4, .1).box([
			0,
			1.393,
			.256
		], [
			.589,
			.204,
			.169
		], constantValue17, .12).box([
			0,
			1.417,
			.344
		], [
			.41,
			.049,
			.048
		], chosenValue2, 0, [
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
		], constantValue17, .11).box([
			0,
			.98,
			.445
		], [
			.46,
			.357,
			.064
		], constantValue18).box([
			0,
			.779,
			.461
		], [
			.259,
			.042,
			.049
		], chosenValue2, 0, [
			0,
			0,
			0
		], 1.8);
		numericValue22 === 1 ? meshBuilder.box([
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
		], .027, constantValue18, .019, 5).box([
			-.349,
			1.75,
			.41
		], [
			.058,
			.085,
			.066
		], chosenValue2) : numericValue22 === 2 || numericValue22 === 4 ? meshBuilder.box([
			0,
			1.703,
			-.04
		], [
			.238,
			.047,
			.57
		], constantValue17).box([
			0,
			1.736,
			-.05
		], [
			.12,
			.028,
			.46
		], chosenValue2, 0, [
			0,
			0,
			0
		], 1.8) : (meshBuilder.fin([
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
		], chosenValue2, [
			0,
			.043,
			0
		], 1.35), numericValue22 >= 7 && meshBuilder.tube([
			0,
			1.76,
			.02
		], .155, .31, chosenValue3, [
			0,
			0,
			0
		], .022, 5, 1.21));
		for (let item of items119) {
			let product3 = item * .397;
			if (meshBuilder.box([
				product3,
				1.002,
				-.013
			], [
				.233,
				.367,
				.449
			], constantValue18, .11, [
				.08,
				0,
				-item * .16
			]).box([
				product3,
				1.135,
				-.022
			], [
				fallbackValue ? .339 : .277,
				.23,
				.514
			], chosenValue3, .14, [
				.05,
				0,
				-item * .15
			]).box([
				product3,
				1.09,
				.25
			], [
				.169,
				.089,
				.064
			], chosenValue2, 0, [
				0,
				0,
				0
			], 1.6).box([
				product3,
				.91,
				-.216
			], [
				.21,
				.235,
				.331
			], constantValue17, .11).box([
				item * .321,
				1.345,
				.041
			], [
				.155,
				.22,
				.316
			], chosenValue3, .1), numericValue22 >= 2 || item > 0) {
				let chosenValue = numericValue22 >= 4 ? -.56 : -.47;
				meshBuilder.box([
					item * .402,
					1.05,
					chosenValue
				], [
					.196,
					.24,
					numericValue22 >= 4 ? 1.27 : .91
				], constantValue19).box([
					item * .402,
					1.164,
					chosenValue
				], [
					.122,
					.071,
					.656
				], chosenValue2, 0, [
					0,
					0,
					0
				], 1.45).box([
					item * .402,
					1.05,
					chosenValue - .428
				], [
					.207,
					.272,
					.177
				], chosenValue3);
			}
			if (numericValue22 === 2 || numericValue22 === 4 || numericValue22 >= 6) {
				let chosenValue = numericValue22 === 4 ? 1.65 : 1.47;
				meshBuilder.box([
					product3,
					chosenValue - .17,
					.295
				], [
					.196,
					.42,
					.313
				], constantValue17, .08, [
					.21,
					0,
					0
				]).box([
					product3,
					chosenValue,
					.31
				], [
					.205,
					.184,
					.25
				], chosenValue3, .08, [
					.21,
					0,
					0
				]).box([
					product3,
					chosenValue - .021,
					.45
				], [
					.122,
					.09,
					.048
				], chosenValue2, 0, [
					.21,
					0,
					0
				], 2);
			}
			if (numericValue22 === 3 || numericValue22 === 5 || numericValue22 >= 6) {
				let chosenValue = numericValue22 === 3 ? 1.83 : numericValue22 === 6 ? 1.88 : 1.96;
				meshBuilder.fin([
					[
						item * .138,
						1.49,
						.27
					],
					[
						item * .35,
						1.53,
						.27
					],
					[
						item * .532,
						chosenValue,
						.29
					],
					[
						item * .24,
						chosenValue - .14,
						.27
					]
				], chosenValue3, [
					0,
					0,
					.087
				], 1.05).bar([
					item * .23,
					1.59,
					.372
				], [
					item * .49,
					chosenValue - .03,
					.38
				], .049, chosenValue2, .012, 4, 1.78);
				numericValue22 >= 6 && meshBuilder.fin([
					[
						item * .164,
						1.21,
						.31
					],
					[
						item * .57,
						1.54,
						.33
					],
					[
						item * .49,
						1.21,
						.34
					]
				], chosenValue2, [
					0,
					0,
					.071
				], 1.33);
			}
			numericValue22 >= 4 && (meshBuilder.box([
				item * .281,
				.932,
				.412
			], [
				.113,
				.406,
				.199
			], chosenValue3, .085).box([
				item * .281,
				.725,
				.412
			], [
				.087,
				.116,
				.139
			], chosenValue2, 0, [
				0,
				0,
				0
			], 2.04), (numericValue22 === 5 || numericValue22 === 7) && meshBuilder.fin([
				[
					item * .043,
					.73,
					.44
				],
				[
					item * .29,
					.81,
					.43
				],
				[
					item * .394,
					.34,
					.77
				],
				[
					item * .13,
					.48,
					.72
				]
			], numericValue22 === 7 ? 6436010 : 12726100, [
				0,
				.035,
				0
			]));
		}
		return numericValue22 >= 3 && meshBuilder.tube([
			0,
			1.009,
			.488
		], .154, .074, chosenValue3, items120, .144, 6), meshBuilder;
	}
	function helperFunction98(index, numericValue22) {
		let sectorPalette2 = sectorPalette[numericValue22], chosenValue = numericValue22 >= 4 ? 15707432 : 9415880, meshBuilder = new MeshBuilder(true), meshBuilder2 = new MeshBuilder(true), meshBuilder3 = new MeshBuilder(true), meshBuilder4 = new MeshBuilder(true), meshBuilder5 = new MeshBuilder(true);
		for (let item of items119) {
			let product3 = item * (.58 + .074 * numericValue22), total2 = .74 + .19 * numericValue22;
			(numericValue22 > 1 || item === 1) && (meshBuilder.bar([
				item * .27,
				-.22,
				.341
			], [
				product3,
				.016,
				.17
			], .112, constantValue19, .139, 6), meshBuilder.box([
				product3,
				.03,
				-.4
			], [
				.213,
				.282,
				total2
			], constantValue17, .118).box([
				product3,
				.126,
				-.334
			], [
				.224,
				.16,
				total2 * .87
			], chosenValue, .104).box([
				product3,
				-.012,
				.282
			], [
				.25,
				.23,
				.184
			], constantValue18, .12), meshBuilder2.box([
				product3,
				.213,
				-.36
			], [
				.124,
				.055,
				total2 * .85
			], constantValue21, 0, [
				0,
				0,
				0
			], 1.8).box([
				product3,
				.039,
				.38
			], [
				.17,
				.1,
				.071
			], constantValue21, 0, [
				0,
				0,
				0
			], 2), numericValue22 > 2 && (meshBuilder.fin([
				[
					product3,
					.04,
					-.72
				],
				[
					product3 + item * .33,
					.25,
					.17
				],
				[
					product3,
					.05,
					.31
				]
			], sectorPalette2, [
				0,
				.09,
				0
			]), meshBuilder2.bar([
				product3,
				.13,
				-.67
			], [
				product3 + item * .336,
				.32,
				.16
			], .055, constantValue21, .026, 6, 2.6)), numericValue22 > 3 && meshBuilder2.box([
				product3 + item * .144,
				.196,
				-.39
			], [
				.055,
				.086,
				total2 * .73
			], constantValue21, 0, [
				0,
				0,
				0
			], 2), numericValue22 > 4 && meshBuilder.hoop([
				product3,
				.046,
				-1.18
			], .219, .049, constantValue27, [
				0,
				0,
				0
			], 1.4, 9));
			let product5 = .782 * item;
			if (meshBuilder3.box([
				product5,
				1.21,
				.233
			], [
				.478,
				.418,
				.732
			], sectorPalette2, .12, [
				.08,
				0,
				-item * .22
			]).box([
				product5,
				1.101,
				.609
			], [
				.389,
				.221,
				.104
			], constantValue17, .09).box([
				product5,
				1.123,
				.663
			], [
				.31,
				.069,
				.046
			], constantValue25, 0, [
				0,
				0,
				0
			], 1.94), numericValue22 >= 2 && meshBuilder3.box([
				product5 * 1.19,
				.764,
				.183
			], [
				.352,
				.6,
				.71
			], constantValue19, .16, [
				-.34,
				0,
				item * .12
			]).box([
				product5 * 1.19,
				.689,
				.452
			], [
				.382,
				.35,
				.36
			], sectorPalette2, .126).box([
				product5 * 1.19,
				.623,
				.647
			], [
				.25,
				.074,
				.05
			], constantValue21), numericValue22 >= 3 && meshBuilder3.fin([
				[
					item * .533,
					1.326,
					.332
				],
				[
					item * .91,
					1.25,
					.305
				],
				[
					item * 1.198,
					1.88,
					.297
				],
				[
					item * .735,
					1.69,
					.287
				]
			], chosenValue, [
				0,
				0,
				.103
			]).bar([
				item * .61,
				1.37,
				.46
			], [
				item * 1.14,
				1.82,
				.445
			], .12, sectorPalette2, .028, 6, 1.4), numericValue22 >= 4 && meshBuilder3.tube([
				item * .626,
				.764,
				.63
			], .152, .441, constantValue18, [
				.22,
				0,
				0
			], .183, 8).tube([
				item * .626,
				.525,
				.58
			], .113, .148, constantValue25, [
				.22,
				0,
				0
			], .071, 8, 2.15), meshBuilder4.box([
				.336 * item,
				.11,
				.1
			], [
				.192,
				.33,
				.64
			], sectorPalette2, .12, [
				0,
				0,
				-item * .24
			]).box([
				.335 * item,
				.125,
				.46
			], [
				.121,
				.149,
				.117
			], constantValue25, 0, [
				0,
				0,
				0
			], 1.86), numericValue22 >= 2 && meshBuilder4.bar([
				.221 * item,
				.16,
				-.42
			], [
				.42 * item,
				.642,
				-.112
			], .099, chosenValue, .008, 5, 1.4), numericValue22 >= 3) {
				let total2 = .81 + numericValue22 * .069;
				meshBuilder4.fin([
					[
						.2 * item,
						.144,
						-.21
					],
					[
						total2 * item,
						.633,
						.703
					],
					[
						.77 * item,
						.277,
						.668
					],
					[
						.319 * item,
						.098,
						.383
					]
				], sectorPalette2, [
					0,
					.095,
					0
				], 1.21).bar([
					item * .31,
					.268,
					-.108
				], [
					item * total2,
					.735,
					.693
				], .067, chosenValue, .008, 5, 1.64);
			}
			numericValue22 >= 4 && meshBuilder4.fin([
				[
					item * .15,
					.015,
					.253
				],
				[
					item * .85,
					.23,
					1.28
				],
				[
					item * .38,
					-.086,
					.84
				]
			], chosenValue, [
				0,
				.083,
				0
			]);
			meshBuilder5.box([
				item * .192,
				0,
				-.08
			], [
				.104,
				.228,
				.714
			], sectorPalette2, .12);
			numericValue22 > 1 && meshBuilder5.fin([
				[
					item * .1,
					0,
					-.24
				],
				[
					item * (.32 + numericValue22 * .042),
					.12,
					.58
				],
				[
					item * .12,
					.02,
					.34
				]
			], chosenValue, [
				0,
				.07,
				0
			]);
		}
		numericValue22 > 2 && meshBuilder3.tube([
			0,
			1.03,
			.746
		], .236, .109, sectorPalette2, items120, .242, 8, 1.31).tube([
			0,
			1.03,
			.824
		], .139, .08, constantValue25, items120, .118, 6, 2.1);
		numericValue22 === 5 && (meshBuilder3.hoop([
			0,
			1.043,
			.815
		], .309, .052, constantValue21, [
			0,
			0,
			0
		], 1.52, 10), meshBuilder4.hoop([
			0,
			.47,
			.214
		], .479, .068, constantValue27, [
			ratio2,
			0,
			0
		], 1.8, 10));
		numericValue22 > 2 && meshBuilder5.hoop([
			0,
			0,
			.32
		], .362, .041, sectorPalette2, [
			0,
			0,
			0
		], 1.6, 10);
		index.define("rigGun" + numericValue22, meshBuilder.done(), 1, true, false, false);
		index.define("rigTint" + numericValue22, meshBuilder2.done(), 1, true, false, false);
		index.define("rigMech" + numericValue22, meshBuilder3.done(), 1, true, false, false);
		index.define("rigPet" + numericValue22, meshBuilder4.done(), 6, true, false, false);
		index.define("rigSide" + numericValue22, meshBuilder5.done(), 2, true, false, false);
	}
	function doneHelper33(numericValue23, numericValue24) {
		let meshBuilder = new MeshBuilder(true), sectorPalette2 = sectorPalette[numericValue23], chosenValue = numericValue23 === 5 ? 2893150 : numericValue23 === 4 ? 7870016 : numericValue23 === 3 ? 3745906 : 1132167, total3 = 1.58 + .097 * numericValue23;
		meshBuilder.fin([
			[
				.06 * numericValue24,
				.03,
				-.48
			],
			[
				numericValue24 * .74,
				.21,
				-.83
			],
			[
				total3 * numericValue24,
				.48,
				-.26
			],
			[
				numericValue24 * .87,
				.3,
				.48
			],
			[
				numericValue24 * .31,
				.1,
				.33
			]
		], chosenValue, [
			0,
			.105,
			0
		]).bar([
			.08 * numericValue24,
			.117,
			-.48
		], [
			numericValue24 * .74,
			.314,
			-.825
		], .104, sectorPalette2, .087, 6).bar([
			numericValue24 * .74,
			.314,
			-.825
		], [
			numericValue24 * total3,
			.609,
			-.26
		], .095, sectorPalette2, .018, 6, 1.42);
		for (let numericValue22 = 0; numericValue22 < numericValue23; numericValue22++) {
			let difference = total3 - .302 * numericValue22, total2 = .46 + .11 * numericValue22, difference2 = .47 - numericValue22 * .064;
			meshBuilder.fin([
				[
					numericValue24 * (difference - .43),
					difference2,
					-.31
				],
				[
					numericValue24 * difference,
					difference2 + .124,
					-.234
				],
				[
					numericValue24 * (difference - .16),
					difference2,
					total2
				],
				[
					numericValue24 * (difference - .365),
					difference2 - .128,
					total2 * .58
				]
			], numericValue22 % 2 ? chosenValue : sectorPalette2, [
				0,
				.064,
				0
			]).bar([
				numericValue24 * (difference - .024),
				difference2 + .196,
				-.2
			], [
				numericValue24 * (difference - .16),
				difference2 + .071,
				total2
			], .04, numericValue22 % 2 ? sectorPalette2 : constantValue25, .009, 5, 1.54);
		}
		return meshBuilder.done();
	}
	function helperFunction99(index, entry = false) {
		for (let numericValue22 = 1; numericValue22 < items88.length; numericValue22++) index.define("corps" + numericValue22, meshBuilderHelper7(numericValue22, entry).done(), 24, true, true, false);
		index.define("corpsStripe", new MeshBuilder(true).box([
			0,
			1.804,
			.03
		], [
			.115,
			.06,
			.66
		], constantValue21, 0, [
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
		], constantValue21, 0, [
			0,
			0,
			0
		], 1.68).done(), 24, true, false, false);
		index.define("corpsMark", new MeshBuilder(true).box([
			0,
			1.02,
			.558
		], [
			.183,
			.167,
			.06
		], constantValue21, 0, [
			0,
			0,
			.785
		], 2.08).done(), 24, true, false, false);
		for (let numericValue22 = 1; numericValue22 < sectorPalette.length; numericValue22++) if (helperFunction98(index, numericValue22), numericValue22 >= 2) for (let item of items119) index.define((item > 0 ? "plumeR" : "plumeL") + numericValue22, doneHelper33(numericValue22, item), 2, true, false, false);
	}
	var sidesLR3 = [-1, 1], { sin: sinFn5, cos: cosFn7 } = Math;
	function helperFunction100(index) {
		let handler37 = (distance, measure, greenChannel = 4) => index.define(distance, measure.done(), greenChannel, true, false, false), timeValue = new MeshBuilder().box([
			0,
			0,
			0
		], [
			.164,
			.32,
			.195
		], constantValue18, .17).fin([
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
		], constantValue24, [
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
		], constantValue25, [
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
		], .042, constantValue21, .017, 6);
		handler37("crystalR", timeValue, 5);
		let scaleResult = timeValue.done().scale(-1, 1, 1), array = scaleResult.index.array;
		for (let numericValue22 = 0; numericValue22 < array.length; numericValue22 += 3) {
			let item = array[numericValue22];
			array[numericValue22] = array[numericValue22 + 1];
			array[numericValue22 + 1] = item;
		}
		index.define("crystalL", scaleResult, 5, true, false, false);
		let ballResult = new MeshBuilder().box([
			0,
			0,
			0
		], [
			.41,
			.36,
			.46
		], constantValue17, .17).tube([
			0,
			.124,
			0
		], .247, .34, constantValue26, [
			0,
			0,
			0
		], .135, 7, 1.51).hoop([
			0,
			.16,
			0
		], .266, .038, constantValue27, [
			ratio2,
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
		handler37("sunCore", ballResult, 6);
		let alphaValue = new MeshBuilder().box([
			0,
			0,
			0
		], [
			.263,
			.373,
			.254
		], constantValue18, .12);
		for (let sidesLR32 of sidesLR3) alphaValue.bar([
			sidesLR32 * .046,
			.08,
			0
		], [
			sidesLR32 * .091,
			.46,
			0
		], .036, constantValue31, .025, 6, 2.21);
		alphaValue.ball([
			0,
			.342,
			0
		], [
			.073,
			.091,
			.078
		], constantValue21, [
			0,
			0,
			0
		], 2);
		handler37("fork", alphaValue, 6);
		let hoopResult = new MeshBuilder().hoop([
			0,
			0,
			0
		], .377, .035, constantValue24, [
			0,
			0,
			0
		], 2.22);
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
			let product3 = numericValue22 * 2.094;
			hoopResult.box([
				.388 * cosFn7(product3),
				.388 * sinFn5(product3),
				0
			], [
				.126,
				.282,
				.122
			], constantValue21, .16, [
				0,
				0,
				product3
			]).box([
				.408 * cosFn7(product3),
				.408 * sinFn5(product3),
				.061
			], [
				.068,
				.136,
				.046
			], constantValue25, .1, [
				0,
				0,
				product3
			], 1.94);
		}
		handler37("halo", hoopResult, 9);
		let colorValue = new MeshBuilder().bar([
			0,
			0,
			0
		], [
			0,
			.656,
			0
		], .023, constantValue21).fin([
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
		], constantValue72, [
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
		], constantValue27, .16);
		handler37("pennant", colorValue, 10);
		let lengthValue = new MeshBuilder().box([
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
		], constantValue25, .07, [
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
		], constantValue25, .12, [
			0,
			0,
			0
		], 1.4);
		for (let sidesLR32 of sidesLR3) lengthValue.bar([
			sidesLR32 * .285,
			-.16,
			.079
		], [
			0,
			-.372,
			.088
		], .058, constantValue21, .052, 5);
		handler37("iceguard", lengthValue, 24);
		let tubeResult = new MeshBuilder().hoop([
			0,
			0,
			0
		], .289, .047, 9223679, [
			ratio2,
			0,
			0
		], 1.75).tube([
			0,
			0,
			0
		], .153, .171, constantValue18, [
			0,
			0,
			0
		], .18, 8).tube([
			0,
			.111,
			0
		], .087, .116, constantValue25, [
			0,
			0,
			0
		], .019, 7, 1.97);
		for (let sidesLR32 of sidesLR3) tubeResult.fin([
			[
				sidesLR32 * .073,
				.043,
				-.09 * sidesLR32
			],
			[
				sidesLR32 * .52,
				.02,
				-.192 * sidesLR32
			],
			[
				sidesLR32 * .287,
				.03,
				.081 * sidesLR32
			]
		], constantValue25, [
			0,
			.064,
			0
		], 1.62);
		handler37("crescent", tubeResult, 6);
		let factor = new MeshBuilder().box([
			0,
			0,
			0
		], [
			.293,
			.346,
			.824
		], constantValue18, .17).box([
			0,
			.13,
			-.062
		], [
			.141,
			.13,
			.779
		], constantValue26, .139).box([
			0,
			.015,
			.434
		], [
			.183,
			.171,
			.145
		], constantValue27, .117, [
			0,
			0,
			0
		], 1.95);
		for (let sidesLR32 of sidesLR3) factor.fin([
			[
				.091 * sidesLR32,
				0,
				-.33
			],
			[
				.359 * sidesLR32,
				.14,
				.45
			],
			[
				.116 * sidesLR32,
				0,
				.243
			]
		], constantValue21, [
			0,
			.062,
			0
		]);
		handler37("kite", factor, 8);
		let uCoord = new MeshBuilder().box([
			0,
			0,
			0
		], [
			.34,
			.212,
			1.37
		], constantValue17, .138).box([
			0,
			.122,
			-.238
		], [
			.246,
			.178,
			.462
		], constantValue24, .186);
		for (let sidesLR32 of sidesLR3) uCoord.fin([
			[
				.071 * sidesLR32,
				0,
				-.56
			],
			[
				1.08 * sidesLR32,
				.16,
				.36
			],
			[
				.85 * sidesLR32,
				.095,
				.521
			],
			[
				.137 * sidesLR32,
				0,
				.286
			]
		], constantValue21, [
			0,
			.058,
			0
		]).bar([
			.117 * sidesLR32,
			.044,
			-.469
		], [
			1.064 * sidesLR32,
			.2,
			.394
		], .059, 6858492, .036, 6, 1.89).box([
			sidesLR32 * .154,
			0,
			.667
		], [
			.121,
			.112,
			.144
		], constantValue25, .12, [
			0,
			0,
			0
		], 2.4);
		handler37("flyingWing", uCoord, 9);
		handler37("talon", new MeshBuilder().bar([
			0,
			0,
			.24
		], [
			0,
			.05,
			-.6
		], .141, constantValue18, .029, 6).hoop([
			0,
			.026,
			-.05
		], .17, .046, constantValue32, [
			ratio2,
			0,
			0
		], 2.11), 6);
	}
	var constantValue72 = 7798757;
	function masteryLevel(masteryLevel2, masteryLevel3) {
		let mastery = masteryLevel2.mastery, count = chosenHelper63(masteryLevel2.levels, masteryLevel2.forms, masteryLevel3);
		return masteryLevel2.round < 5 || mastery.main === masteryLevel3 ? count : mastery.sub === masteryLevel3 ? Math.min(3, count) : 0;
	}
	function helperFunction101(index, entry, numericValue22) {
		let mastery = entry.mastery, main = mastery.main, signatureResult = mastery.signature(main);
		if (signatureResult < 1 || entry.round < 3) return;
		let total2 = 1 + .078 * (signatureResult - 1), conditionFlag2 = signatureResult >= 3;
		for (let sidesLR32 of sidesLR3) {
			let product3 = sidesLR32 * .72;
			main === "gun" ? (index.child("crownBarrel", product3, 1.32 + .06 * entry.squads[0].kick, -.72, .05 * sidesLR32, -.039, 0, 1.8 * total2), conditionFlag2 && index.child("sunCore", product3, 1.37, .186, numericValue22 * sidesLR32, -.27, sidesLR32 * .21, 1.05)) : main === "troop" && entry.soldiers ? (index.child("pennant", product3, 1.09, .46, .24 * sinFn5(numericValue22 * 4.7), .12, -sidesLR32 * .42, 1.42 * total2), index.child("iceguard", product3, .91, .618, 0, -.25, sidesLR32 * .22, total2)) : main === "mech" ? (index.child("fork", product3, 1.37, .11, 0, .17, -sidesLR32 * .55, 1.55 * total2), index.child("halo", product3 * 1.32, 1.13, .41, 0, -.5, numericValue22 * 1.5 * sidesLR32, 1.18 * total2, 15045119)) : main === "pet" ? (index.child("talon", product3 * 1.35, 1.45 + .08 * cosFn7(numericValue22 * 3), .69, numericValue22 * sidesLR32, .73 * sidesLR32, 0, 1.82 * total2), conditionFlag2 && index.child("talon", product3 * 1.1, 1.08, .53, -numericValue22 * sidesLR32, .49, 0, 1.25)) : main === "support" ? index.child("flyingWing", product3 * 1.21, 1.46, .35, .26 * sidesLR32, -.38, .51 * sidesLR32, .88 * total2) : main === "side" ? (index.child("crescent", product3 * 1.52, 1.61 + .055 * sinFn5(numericValue22 * 4.2), .26, sidesLR32 * numericValue22 * 4, 0, -sidesLR32 * .41, 1.43 * total2), conditionFlag2 && index.child("kite", product3 * 1.49, 1.25, .31, 0, 0, sidesLR32 * .2, 1.16)) : main === "life" && index.child("heart", product3 * 1.14, 1.26 + .04 * sinFn5(numericValue22 * 5), .59, 0, -.38, sidesLR32 * .25, .96 * total2);
		}
	}
	function helperFunction102(index, entry, numericValue22, numericValue23, numericValue24) {
		if (numericValue22) {
			let colorValue = chosenHelper63(entry.levels, entry.forms, "troop");
			colorValue === 1 && (numericValue22 === 1 || numericValue22 === 4) && index.child("pennant", .27, 1.11 + numericValue24, .26, 0, .22, 0, .69);
			(colorValue === 2 || colorValue === 4) && (numericValue22 % 3 === 1 && index.child("pennant", .37, 1.23 + numericValue24, .38, .18 * sinFn5(numericValue23 * 5 + numericValue22), .21, .1, colorValue === 4 ? 1.54 : 1.13), colorValue === 4 && numericValue22 <= 4 && index.child("crescent", -.426, .99 + numericValue24, .191, numericValue23 * 3, 0, .18, .6));
			(colorValue === 3 || colorValue === 5) && index.child("iceguard", 0, .95 + numericValue24, .419, 0, -.29, 0, colorValue === 5 ? 1.05 : .75);
			colorValue === 5 && numericValue22 <= 4 && index.child("halo", 0, 1.31 + numericValue24, .53, 0, -.55, numericValue23 * 2, .67);
			return;
		}
		let masteryLevelResult = masteryLevel(entry, "gun"), masteryLevelResult2 = masteryLevel(entry, "mech"), masteryLevelResult3 = masteryLevel(entry, "support");
		if (masteryLevelResult3 > 1 && (index.child("halo", 0, 1.26 + numericValue24, .614, 0, -.64, numericValue23 * 1.8, masteryLevelResult3 > 3 ? 1.19 : .76), masteryLevelResult3 > 3)) for (let sidesLR32 of sidesLR3) index.child(masteryLevelResult3 === 4 ? "flyingWing" : "talon", sidesLR32 * .62, 1.1 + numericValue24, .17, sidesLR32 * .06, 0, sidesLR32 * .27, masteryLevelResult3 === 4 ? .4 : .79);
		for (let sidesLR32 of sidesLR3) {
			if (masteryLevelResult === 1 && index.child("crystal" + (sidesLR32 > 0 ? "R" : "L"), .38 * sidesLR32, 1.11 + numericValue24, .18, 0, .18, .11 * sidesLR32, .46), masteryLevelResult === 2 || masteryLevelResult === 4) for (let numericValue22 = 0; numericValue22 < (masteryLevelResult === 4 ? 3 : 1); numericValue22++) index.child(sidesLR32 > 0 ? "crystalR" : "crystalL", (.41 + .066 * numericValue22) * sidesLR32, 1.11 + numericValue24, .247 + numericValue22 * .086, 0, .2, sidesLR32 * (.095 * sinFn5(numericValue23 * 4) - numericValue22 * .37), 1.04 - .145 * numericValue22);
			(masteryLevelResult === 3 || masteryLevelResult === 5) && (index.child("sunCore", .52 * sidesLR32, 1.2 + numericValue24, .277, numericValue23 * sidesLR32, -.31, -.34 * sidesLR32, masteryLevelResult === 5 ? 1.14 : .88), masteryLevelResult === 5 && index.child("sunCore", .79 * sidesLR32, .986 + numericValue24, .268, -numericValue23 * sidesLR32, -.21, -.81 * sidesLR32, .68));
			masteryLevelResult2 === 1 && index.child("fork", .715 * sidesLR32, 1.37 + numericValue24, .024, 0, 0, -.25 * sidesLR32, .57);
			(masteryLevelResult2 === 2 || masteryLevelResult2 === 4) && (index.child("fork", .79 * sidesLR32, 1.31 + numericValue24, .138, 0, 0, -.34 * sidesLR32, 1.26), masteryLevelResult2 === 4 && index.child("fork", .996 * sidesLR32, 1.18 + numericValue24, .014, 0, 0, -.79 * sidesLR32, .99));
			(masteryLevelResult2 === 3 || masteryLevelResult2 === 5) && index.child("halo", .858 * sidesLR32, 1.16 + numericValue24, .336, 0, -.58, numericValue23 * 2.6 * sidesLR32, .88);
			masteryLevelResult2 === 5 && index.child("halo", .933 * sidesLR32, 1.21 + numericValue24, .338, 0, -.49, -numericValue23 * 1.67 * sidesLR32, 1.39);
		}
	}
	function helperFunction103(index, entry, numericValue23) {
		let masteryLevelResult = masteryLevel(entry, "side"), masteryLevelResult2 = masteryLevel(entry, "pet"), masteryLevelResult3 = masteryLevel(entry, "support");
		for (let sidesLR32 of sidesLR3) {
			if (masteryLevelResult) {
				let fallbackValue = masteryLevelResult === 2 || masteryLevelResult === 4, total2 = entry.x + sidesLR32 * (1.72 + .12 * sinFn5(numericValue23 * 3.46));
				index.at(fallbackValue ? "crescent" : "kite", total2, 1.62 + .17 * cosFn7(numericValue23 * 3 + sidesLR32), -.74, masteryLevelResult === 1 ? .61 : 1, masteryLevelResult === 1 ? .61 : 1, masteryLevelResult === 1 ? .61 : 1, fallbackValue ? numericValue23 * 4 : sidesLR32 * .13, .12, .21 * sidesLR32);
				masteryLevelResult > 3 && index.at(fallbackValue ? "crescent" : "kite", entry.x + sidesLR32 * 2.32, 1.75 + .13 * sinFn5(numericValue23 * 3), -1.23, .88, .88, .88, fallbackValue ? -numericValue23 * 5 : sidesLR32 * .21, .14, -.24 * sidesLR32);
			}
			if (masteryLevelResult2 === 1 && index.at("talon", entry.x + sidesLR32 * 1.94, 2.21 + .22 * cosFn7(numericValue23 * 3 + sidesLR32), -2.56, .68, .68, .68, numericValue23), masteryLevelResult3) {
				let fallbackValue = masteryLevelResult3 === 2 || masteryLevelResult3 === 4 || masteryLevelResult3 === 1, clampedValue = clamp(entry.x * .17 + sidesLR32 * (4.8 + .43 * sinFn5(numericValue23 * 1.8)), -5.6, 5.6), chosenValue = masteryLevelResult3 === 1 ? .46 : fallbackValue ? .76 : .87;
				(masteryLevelResult3 !== 1 || sidesLR32 === 1) && index.at(fallbackValue ? "flyingWing" : "drone-ally", clampedValue, 3.8 + .25 * sinFn5(numericValue23 * 2), -5.3 + cosFn7(numericValue23 * 2), chosenValue, chosenValue, chosenValue, sidesLR32 * .2, .06, .19 * sidesLR32, fallbackValue ? 16777215 : constantValue72);
				masteryLevelResult3 > 3 && index.at(fallbackValue ? "flyingWing" : "drone-ally", clampedValue * .792, 3.68, -6.1, .441, .441, .441, sidesLR32 * .11, .12, -sidesLR32 * .18, fallbackValue ? 16777215 : constantValue72);
			}
		}
		if (masteryLevelResult2 > 1) {
			let fallbackValue = masteryLevelResult2 === 2 || masteryLevelResult2 === 4, chosenValue = masteryLevelResult2 > 3 ? fallbackValue ? 2 : 3 : fallbackValue ? 1 : 2;
			for (let numericValue22 = 0; numericValue22 < chosenValue; numericValue22++) {
				let chosenValue = numericValue22 % 2 === 0 ? -1 : 1, clampedValue = clamp(entry.x * .19 + chosenValue * (numericValue22 === 2 ? 4.56 : 2.34), -5.6, 5.6), difference = -3.86 - numericValue22 * .749, chosenValue2 = fallbackValue ? 2.92 + .24 * sinFn5(numericValue23 * 4 + numericValue22) : .088 + .083 * Math.abs(cosFn7(numericValue23 * 7));
				if (index.origin(clampedValue, chosenValue2, difference, fallbackValue ? .68 : .79, .13 * chosenValue, 0, fallbackValue ? .16 * sinFn5(numericValue23 * 3) : 0), index.child(fallbackValue ? "dragon" : "wolf", 0, 0, 0), fallbackValue) for (let sidesLR32 of sidesLR3) index.child(sidesLR32 === 1 ? "wing" : "wingL", .086 * sidesLR32, .076, 0, 0, 0, sidesLR32 * (sinFn5(numericValue23 * 6 + numericValue22) * .616 - .052));
				else for (let sidesLR32 of sidesLR3) for (let item of [-.342, .327]) index.child("wolfLeg", sidesLR32 * .264, .676, item, 0, .691 * sinFn5(numericValue23 * 18 + numericValue22 + (sidesLR32 * item > 0 ? Math.PI : 0)));
			}
		}
	}
	var { sin: sinFn8, cos: math80, max: math81, abs: math82, min: math83 } = Math, items121 = [-1, 1], items122 = [
		16761105,
		6610175,
		4456410,
		16748067,
		12817407,
		16738595,
		4325238
	], colorH = 529707, colorE = 1319743, constantValue73 = 3822191, constantValue74 = 14807807, colorI = 1201863, constantValue75 = 402794, colorC = 16757255, constantValue76 = 7010047, items123 = [
		ratio2,
		0,
		0
	], items124 = [
		0,
		0,
		ratio2
	];
	function helperFunction104(index, numericValue23, timeValue, count) {
		let chosenValue = timeValue ? 16 : 9;
		index.ball([
			0,
			numericValue23,
			0
		], [
			.475,
			.407,
			.469
		], colorI, [
			0,
			0,
			0
		], 1, chosenValue).tube([
			0,
			numericValue23 - .103,
			0
		], .437, .167, colorH, [
			0,
			0,
			0
		], .488, timeValue ? 18 : 10).tube([
			0,
			numericValue23 - .022,
			0
		], .486, .065, constantValue75, [
			0,
			0,
			0
		], .483, timeValue ? 18 : 10).box([
			0,
			numericValue23 - .106,
			.467
		], [
			.432,
			.067,
			.057
		], constantValue76, .1, [
			0,
			0,
			0
		], 1.52);
		let chosenValue2 = timeValue ? 12 : 6;
		for (let numericValue22 = 0; numericValue22 < chosenValue2; numericValue22++) {
			let ratio = (numericValue22 + .5) * Math.PI / chosenValue2;
			index.box([
				0,
				numericValue23 + .405 * sinFn8(ratio),
				.47 * math80(ratio)
			], [
				timeValue ? .183 : .169,
				.034,
				1.54 / chosenValue2
			], count, 0, [
				ratio2 - ratio,
				0,
				0
			]);
		}
		for (let item of items121) index.tube([
			item * .446,
			numericValue23 - .091,
			0
		], .153, .139, colorC, items124, .159, timeValue ? 10 : 6), timeValue && index.tube([
			item * .519,
			numericValue23 - .091,
			0
		], .105, .045, colorE, items124, .106, 10).tube([
			item * .547,
			numericValue23 - .091,
			0
		], .065, .045, constantValue76, items124, .066, 8, 1.24).box([
			item * .283,
			numericValue23 + .15,
			.33
		], [
			.112,
			.16,
			.134
		], constantValue75, .14, [
			.27,
			.66 * item,
			0
		]).tube([
			item * .269,
			numericValue23 + .146,
			.393
		], .043, .042, 13952762, items123, .042, 7).box([
			item * .146,
			numericValue23 + .351,
			.15
		], [
			.036,
			.046,
			.293
		], colorE, .06, [
			.39,
			0,
			-item * .29
		]);
	}
	function doneHelper34() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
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
		], constantValue75, .13).box([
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
		], constantValue76, 0, [
			0,
			0,
			0
		], 1.65);
		for (let item of items121) meshBuilder.ball([
			item * .376,
			1.074,
			.01
		], [
			.219,
			.218,
			.256
		], constantValue75).box([
			item * .409,
			1.124,
			.026
		], [
			.334,
			.211,
			.519
		], colorI, .24).box([
			item * .493,
			1.134,
			.026
		], [
			.089,
			.227,
			.525
		], colorC, .21).box([
			item * .451,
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
			item * .461,
			.842,
			-.201
		], [
			.243,
			.242,
			.281
		], constantValue73, .18, [
			.42,
			0,
			0
		]).box([
			item * .316,
			.656,
			0
		], [
			.177,
			.288,
			.393
		], colorI, .194).box([
			item * .338,
			.727,
			.144
		], [
			.155,
			.083,
			.12
		], colorC, .163);
		return helperFunction104(meshBuilder, 1.585, true, colorC), meshBuilder.done();
	}
	function doneHelper35() {
		let meshBuilder = new MeshBuilder(), handler37 = (timeValue, count, state) => [
			timeValue,
			count,
			state
		];
		return meshBuilder.fin([
			handler37(.15, 0, 0),
			handler37(-.16, .084, -.03),
			handler37(-.681, .15, .34),
			handler37(-.64, -.042, .52)
		], 15472416, [
			0,
			0,
			.037
		]).fin([
			handler37(-.68, .15, .337),
			handler37(-1.114, .075, .68),
			handler37(-1.63, .019, .944),
			handler37(-1.023, -.14, .814),
			handler37(-.64, -.044, .518)
		], 16724001, [
			0,
			0,
			.036
		]).fin([
			handler37(-.69, .14, .341),
			handler37(-1.63, .027, .952),
			handler37(-1.06, .02, .72)
		], 16742726, [
			0,
			0,
			.026
		]).fin([
			handler37(-.27, .02, .17),
			handler37(-.65, .027, .352),
			handler37(-1.12, -.29, .86),
			handler37(-.76, -.196, .74)
		], 13503262, [
			0,
			0,
			.021
		]), meshBuilder.done();
	}
	function doneHelper36() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
			0,
			.73,
			0
		], [
			.588,
			.513,
			.542
		], constantValue75, .168).box([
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
		], constantValue76).box([
			0,
			.504,
			0
		], [
			.532,
			.097,
			.516
		], colorC);
		for (let item of items121) meshBuilder.box([
			.394 * item,
			.729,
			.016
		], [
			.231,
			.422,
			.44
		], colorI, .21).box([
			.418 * item,
			.789,
			.012
		], [
			.224,
			.21,
			.47
		], colorC, .13).box([
			.418 * item,
			.574,
			.012
		], [
			.197,
			.227,
			.29
		], colorE);
		return helperFunction104(meshBuilder, 1.217, false, constantValue74), meshBuilder.done();
	}
	function doneHelper37() {
		return new MeshBuilder(true).box([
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
	function doneHelper38(numericValue22) {
		let meshBuilder = new MeshBuilder(true);
		for (let item of items121) numericValue22 >= 2 && meshBuilder.box([
			item * .43,
			1.035,
			.222
		], [
			.167,
			.16,
			.39
		], constantValue74, .14, [
			-.44,
			0,
			item * .32
		]), numericValue22 >= 3 && meshBuilder.fin([
			[
				.38 * item,
				1.036,
				.13
			],
			[
				.379 * item,
				1.244,
				.089
			],
			[
				.68 * item,
				1.424,
				.226
			],
			[
				.55 * item,
				1.092,
				.29
			]
		], 13494271, [
			0,
			0,
			.071
		]), numericValue22 >= 4 && meshBuilder.fin([
			[
				.435 * item,
				.68,
				.09
			],
			[
				.48 * item,
				.958,
				.04
			],
			[
				.789 * item,
				.98,
				.413
			],
			[
				.57 * item,
				.646,
				.39
			]
		], 11327229, [
			0,
			0,
			.085
		]);
		return meshBuilder.box([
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
		]), meshBuilder.done();
	}
	function doneHelper39() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.ball([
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
		for (let item of items121) meshBuilder.box([
			item * .258,
			.829,
			.828
		], [
			.368,
			.102,
			.071
		], 8584959, 0, [
			0,
			0,
			item * .252
		], 1.84).box([
			item * .66,
			.872,
			-.034
		], [
			.274,
			.26,
			.903
		], 16594720, .17, [
			0,
			-item * .19,
			item * .18
		]).tube([
			item * .588,
			.758,
			.5
		], .115, .243, 3552329, items123, .122, 8).tube([
			item * .59,
			.773,
			.65
		], .062, .059, 16758547, items123, .069, 7, 1.42);
		return meshBuilder.done();
	}
	function doneHelper40() {
		let meshBuilder = new MeshBuilder(true);
		return meshBuilder.bar([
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
		], 8984093, .083), meshBuilder.done();
	}
	function helperFunction105(index) {
		let handler37 = (timeValue, count, state) => index.define(timeValue, count, state, true, false, false);
		handler37("captain", doneHelper34(), 1);
		handler37("redSilk", doneHelper35(), 1);
		handler37("runner", doneHelper36(), 24);
		handler37("ankle", doneHelper37(), 52);
		for (let numericValue22 = 1; numericValue22 <= 4; numericValue22++) handler37("badge" + numericValue22, doneHelper38(numericValue22), 24);
		handler37("crawler", doneHelper39(), 80);
		handler37("walker", doneHelper40(), 320);
	}
	function helperFunction106(index, entry, timeValue, count, numericValue22, radius, alphaValue) {
		index.origin(entry, .057 * math82(sinFn8(count)), timeValue, radius, numericValue22 * .078, .024 * sinFn8(count), .038 * math80(count));
		index.child("crawler", 0, 0, 0, 0, 0, 0, 1, alphaValue);
		for (let item2 of items121) for (let item of items121) {
			let product3 = sinFn8(count) * item2 * item;
			index.child("walker", item2 * .514, .61 + .09 * math81(0, product3), item * .336 - .25 * product3, item2 === 1 ? -.386 * item : Math.PI - .386 * item, .18 * product3, 0);
		}
	}
	function helperFunction107(index, entry, numericValue22, numericValue23, numericValue24, radius, alphaValue) {
		let squad = entry.squads[numericValue22], conditionFlag2 = numericValue22 === 0, product3 = math82(sinFn8(radius)) * .078, chosenValue = entry.invincible > 0 && entry.invincible < .87 && sinFn8(numericValue24 * 44) > 0 ? 16751241 : 16777215, mode = entry.rail.mode, power = entry.rail.power, total2 = product3 + .058;
		if (conditionFlag2) index.child("captain", 0, total2, -.062, 0, -.064 + squad.kick * .041, 0, 1, chosenValue), index.child("redSilk", -.106, 1.276 + total2, .257, .179 * sinFn8(numericValue24 * 7) - entry.steer.bank * .37, -.126 + .112 * sinFn8(numericValue24 * 14), .074 * math80(numericValue24 * 7.3), 1.074), index.child(entry.load.gun, .548, 1.13 + total2, -.178 + squad.kick * .26, -.061, .216 + .18 * squad.kick, .027, 1.42);
		else {
			index.child("runner", 0, total2, -.025 + squad.kick * .04, 0, -.068 + squad.kick * .051, 0, 1, chosenValue);
			let greenChannel = math83(4, numericValue23 + (mode >= 0 ? power : 0));
			greenChannel && index.child("badge" + greenChannel, 0, total2, -.025, 0, -.068, 0, 1, mode < 0 ? numericValue23 < 2 ? constantValue74 : items88[numericValue23][3] : items122[mode]);
			!alphaValue && greenChannel >= 2 && index.child("squadKit", numericValue22 % 2 ? -.705 : 0, total2 + .31, -.43 + squad.kick * .112, 0, 0, 0, .92);
		}
		for (let item of items121) {
			let product3 = sinFn8(radius) * item * .847;
			index.child("ankle", .157 * item, .531 + total2 + math81(0, product3) * .032, -.008, 0, product3 - .147, 0, conditionFlag2 ? 1.12 : .96);
		}
	}
	var { sin: sinFn, cos: cosFn4, abs: absFn5, max: math84 } = Math, sidesLR = [-1, 1], upAxis = [
		ratio2,
		0,
		0
	], items125 = [
		constantValue25,
		6029311,
		14523903,
		5767057,
		constantValue27,
		constantValue26
	], items126 = [
		1137862,
		555721,
		3165900,
		35765,
		224173,
		1520750
	];
	function doneHelper41(numericValue22, entry = false) {
		let meshBuilder = new MeshBuilder(!entry), item = items126[numericValue22], chosenValue = entry ? constantValue27 : [
			constantValue21,
			constantValue25,
			constantValue21,
			6553500,
			constantValue27,
			constantValue26
		][numericValue22];
		meshBuilder.box([
			0,
			0,
			0
		], [
			.631,
			.49,
			.62
		], constantValue19, .29).box([
			0,
			-.108,
			-.103
		], [
			.553,
			.316,
			.523
		], item, .2).box([
			0,
			.025,
			-.196
		], [
			.667,
			.289,
			.398
		], constantValue17, .22).box([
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
		], constantValue19, .17).box([
			0,
			.028,
			-.351
		], [
			.513,
			.073,
			.131
		], constantValue24, .104, [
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
		], constantValue25, .18, [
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
		], item, .235).box([
			0,
			.324,
			.017
		], [
			.447,
			.04,
			.48
		], item, .144).box([
			0,
			.316,
			-.168
		], [
			.552,
			.032,
			.13
		], entry ? constantValue23 : item, .18, [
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
		], constantValue23, .21, [
			-.08,
			0,
			0
		]).box([
			0,
			.202,
			.014
		], [
			entry ? .139 : .077,
			.303,
			.729
		], chosenValue, .109).box([
			0,
			.051,
			.339
		], [
			.446,
			.089,
			.064
		], constantValue17, .082).box([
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
		], constantValue17, .24).box([
			0,
			.007,
			.331
		], [
			.298,
			.044,
			.018
		], constantValue18, .04).box([
			0,
			.078,
			.343
		], [
			.315,
			.128,
			.043
		], item, .122).box([
			0,
			.083,
			.366
		], [
			.238,
			.045,
			.022
		], constantValue19, .036).box([
			0,
			.088,
			.381
		], [
			.095,
			.017,
			.016
		], chosenValue, .026, [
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
		], item, .17);
		for (let sidesLR8 of sidesLR) if (meshBuilder.tube([
			sidesLR8 * .349,
			-.006,
			.046
		], .135, .085, constantValue19, [
			0,
			0,
			ratio2
		], .135, 10).tube([
			sidesLR8 * .398,
			-.006,
			.046
		], .094, .034, chosenValue, [
			0,
			0,
			ratio2
		], .092, 10).box([
			sidesLR8 * .32,
			.141,
			.235
		], [
			.086,
			.081,
			.113
		], constantValue25, .17, [
			0,
			0,
			0
		], 1.58), meshBuilder.box([
			sidesLR8 * .219,
			.064,
			.32
		], [
			.049,
			.149,
			.05
		], constantValue19, .086, [
			-.18,
			0,
			sidesLR8 * .27
		]), meshBuilder.box([
			sidesLR8 * .17,
			.23,
			-.316
		], [
			.081,
			.119,
			.046
		], item, .12, [
			-.131,
			0,
			sidesLR8 * .14
		]), meshBuilder.box([
			sidesLR8 * .262,
			.214,
			.334
		], [
			.105,
			.069,
			.058
		], constantValue18, .14).box([
			sidesLR8 * .255,
			.218,
			.372
		], [
			.059,
			.028,
			.015
		], constantValue25, 0, [
			0,
			0,
			0
		], 2.4).box([
			sidesLR8 * .158,
			.331,
			.048
		], [
			.022,
			.012,
			.246
		], constantValue17).box([
			sidesLR8 * .28,
			.281,
			.132
		], [
			.07,
			.029,
			.099
		], item, .075, [
			0,
			0,
			-sidesLR8 * .42
		]), entry) {
			meshBuilder.box([
				sidesLR8 * .167,
				.216,
				.321
			], [
				.048,
				.177,
				.111
			], constantValue27, .14, [
				-.13,
				0,
				sidesLR8 * .35
			]).box([
				sidesLR8 * .109,
				.353,
				.01
			], [
				.012,
				.006,
				.467
			], constantValue27).box([
				sidesLR8 * .407,
				-.002,
				.046
			], [
				.053,
				.09,
				.128
			], constantValue19, .225).box([
				sidesLR8 * .405,
				.107,
				.045
			], [
				.104,
				.049,
				.227
			], constantValue27, .162).box([
				sidesLR8 * .31,
				-.067,
				-.111
			], [
				.099,
				.231,
				.208
			], constantValue27, .109, [
				.42,
				0,
				sidesLR8 * .03
			]);
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.box([
				sidesLR8 * .253,
				.313,
				-.045 + numericValue22 * .061
			], [
				.089,
				.024,
				.029
			], constantValue18, .052, [
				0,
				-sidesLR8 * .241,
				-sidesLR8 * .42
			]);
		}
		if ((numericValue22 === 2 || entry) && meshBuilder.box([
			-.296,
			.263,
			.215
		], [
			.073,
			.353,
			.073
		], constantValue19, .12, [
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
		], entry ? constantValue27 : constantValue25, .14, [
			0,
			0,
			0
		], 1.52), numericValue22 === 3 && meshBuilder.box([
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
		], 2678649), numericValue22 === 5 && meshBuilder.box([
			0,
			.335,
			.01
		], [
			.591,
			.071,
			.417
		], constantValue20, .175), numericValue22 === 1 && !entry) for (let sidesLR8 of sidesLR) meshBuilder.box([
			sidesLR8 * .257,
			.242,
			.04
		], [
			.114,
			.108,
			.561
		], constantValue26, .103, [
			0,
			0,
			.18 * sidesLR8
		]);
		if (numericValue22 === 2 && !entry && meshBuilder.box([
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
		]), numericValue22 === 4 && !entry) for (let sidesLR8 of sidesLR) meshBuilder.tube([
			sidesLR8 * .267,
			.319,
			.074
		], .055, .164, constantValue27, upAxis, .061, 8);
		return meshBuilder.done();
	}
	function doneHelper42(numericValue22, entry = false) {
		let meshBuilder = new MeshBuilder(!entry), item = items126[numericValue22], chosenValue = entry ? constantValue27 : [
			constantValue25,
			constantValue21,
			5898239,
			3407735,
			constantValue27,
			15826208
		][numericValue22];
		meshBuilder.box([
			0,
			.085,
			0
		], [
			.505,
			.226,
			.394
		], constantValue17, .1).box([
			0,
			.329,
			0
		], [
			.574,
			.446,
			.418
		], constantValue18, .21).box([
			0,
			.353,
			-.13
		], [
			.594,
			.348,
			.248
		], item, .16).box([
			0,
			.49,
			-.011
		], [
			.519,
			.146,
			.517
		], entry ? constantValue28 : constantValue19, .29).box([
			0,
			.315,
			.191
		], [
			.524,
			.404,
			.208
		], constantValue19, .13).box([
			0,
			.305,
			.25
		], [
			.412,
			.292,
			.17
		], constantValue23, .15).box([
			0,
			.11,
			.239
		], [
			.426,
			.095,
			.111
		], constantValue20, .15).box([
			0,
			.313,
			.344
		], [
			.241,
			.09,
			.012
		], constantValue17, .04).box([
			0,
			.313,
			.355
		], [
			.161,
			.049,
			.022
		], chosenValue, .05, [
			0,
			0,
			0
		], 2.3);
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			sidesLR8 * .358,
			.378,
			-.02
		], [
			.267,
			.284,
			.318
		], item, .26, [
			.11,
			0,
			-sidesLR8 * .16
		]).box([
			sidesLR8 * .374,
			.443,
			-.012
		], [
			.258,
			.083,
			.328
		], chosenValue, .11, [
			.11,
			0,
			-sidesLR8 * .16
		]).box([
			sidesLR8 * .356,
			.278,
			-.173
		], [
			.218,
			.22,
			.381
		], constantValue19, .23, [
			-.42,
			0,
			sidesLR8 * .1
		]).box([
			sidesLR8 * .337,
			.291,
			-.32
		], [
			.236,
			.193,
			.235
		], item, .22, [
			-.3,
			0,
			0
		]).box([
			sidesLR8 * .291,
			.331,
			-.437
		], [
			.177,
			.191,
			.227
		], constantValue17, .17).box([
			sidesLR8 * .282,
			.151,
			.11
		], [
			.123,
			.162,
			.185
		], constantValue18, .11), meshBuilder.box([
			.137 * sidesLR8,
			.358,
			-.26
		], [
			.241,
			.049,
			.018
		], chosenValue, .072, [
			0,
			0,
			-sidesLR8 * .267
		]), (numericValue22 === 4 || numericValue22 === 5) && meshBuilder.tube([
			sidesLR8 * .225,
			.297,
			.285
		], .067, .37, numericValue22 === 4 ? constantValue26 : constantValue20, [
			0,
			0,
			0
		], .064, 7), meshBuilder.box([
			.173 * sidesLR8,
			.348,
			.339
		], [
			.052,
			.196,
			.063
		], constantValue20, .15).box([
			.237 * sidesLR8,
			.241,
			.326
		], [
			.08,
			.174,
			.042
		], constantValue19, .11).box([
			.424 * sidesLR8,
			.346,
			.121
		], [
			.141,
			.064,
			.09
		], constantValue17, .109), entry && meshBuilder.box([
			sidesLR8 * .099,
			.456,
			.321
		], [
			.235,
			.055,
			.032
		], constantValue27, 0, [
			.11,
			0,
			sidesLR8 * .44
		]).box([
			sidesLR8 * .026,
			.117,
			.277
		], [
			.097,
			.083,
			.06
		], constantValue27, .124).bar([
			sidesLR8 * .246,
			.212,
			.27
		], [
			sidesLR8 * .246,
			.439,
			.319
		], .045, constantValue18, .045).box([
			sidesLR8 * .462,
			.411,
			.009
		], [
			.122,
			.201,
			.329
		], constantValue23, .16, [
			.058,
			0,
			-sidesLR8 * .15
		]).box([
			sidesLR8 * .396,
			.55,
			.027
		], [
			.194,
			.05,
			.21
		], constantValue27, .09);
		return numericValue22 === 3 && meshBuilder.box([
			0,
			.31,
			.364
		], [
			.055,
			.216,
			.023
		], constantValue21).box([
			0,
			.31,
			.35
		], [
			.221,
			.055,
			.034
		], constantValue21), meshBuilder.done();
	}
	function doneHelper43(index = false) {
		let meshBuilder = new MeshBuilder(true), chosenValue = index ? constantValue29 : constantValue23;
		return meshBuilder.box([
			0,
			-.094,
			.005
		], [
			.214,
			.229,
			.232
		], constantValue19, .146).box([
			0,
			-.261,
			-.047
		], [
			.258,
			.209,
			.375
		], constantValue17, .154).box([
			0,
			-.257,
			-.088
		], [
			.266,
			.106,
			.339
		], chosenValue, .149).box([
			0,
			-.089,
			-.089
		], [
			.23,
			.182,
			.172
		], index ? constantValue28 : constantValue22, .18).box([
			0,
			-.226,
			.105
		], [
			.191,
			.067,
			.05
		], index ? constantValue26 : constantValue25, 0, [
			0,
			0,
			0
		], 1.8), meshBuilder.done();
	}
	function doneHelper44(textValue13, entry = false) {
		let meshBuilder = new MeshBuilder(), tint = weaponAudioProfiles[textValue13].tint, fallbackValue = textValue13 === "nova" || textValue13 === "gatling", chosenValue = textValue13 === "rail" || textValue13 === "glacier" ? 1.29 : .88;
		meshBuilder.box([
			0,
			0,
			-.23
		], [
			fallbackValue ? .348 : .222,
			fallbackValue ? .325 : .234,
			chosenValue * .68
		], constantValue19, .14).box([
			0,
			.09,
			-.224
		], [
			.213,
			.127,
			chosenValue * .602
		], constantValue20, .116).box([
			0,
			.125,
			-.218
		], [
			.105,
			.076,
			chosenValue * .51
		], tint, .127, [
			0,
			0,
			0
		], 1.67);
		meshBuilder.box([
			0,
			.058,
			.116
		], [
			.252,
			.232,
			.207
		], constantValue17, .148).box([
			0,
			.056,
			.211
		], [
			.185,
			.136,
			.047
		], constantValue18, .11).box([
			0,
			.073,
			.238
		], [
			.133,
			.032,
			.02
		], tint, .01, [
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
		], constantValue18, .148);
		for (let sidesLR8 of sidesLR) {
			let chosenValue = fallbackValue ? .181 : .112;
			meshBuilder.box([
				chosenValue * sidesLR8,
				.009,
				-.238
			], [
				.026,
				.129,
				.373
			], constantValue18, .11).box([
				chosenValue * sidesLR8,
				.004,
				-.055
			], [
				.033,
				.173,
				.09
			], constantValue20, .094);
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.box([
				(chosenValue + .017) * sidesLR8,
				.008,
				-.18 - numericValue22 * .073
			], [
				.024,
				.081,
				.032
			], tint, .06, [
				.29,
				0,
				0
			], 1.71);
		}
		if (entry) {
			meshBuilder.box([
				0,
				-.223,
				.012
			], [
				.129,
				.388,
				.132
			], constantValue17, .086, [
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
			], constantValue18, .09).box([
				0,
				-.166,
				-.238
			], [
				.163,
				.186,
				.157
			], constantValue18, .1, [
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
			], tint, .115, [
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
			], constantValue20, .085).box([
				0,
				.01,
				.491
			], [
				.188,
				.224,
				.198
			], constantValue19, .089);
			for (let sidesLR8 of sidesLR) meshBuilder.box([
				sidesLR8 * .131,
				-.045,
				-.111
			], [
				.024,
				.091,
				.19
			], tint, .12, [
				0,
				0,
				0
			], 1.36);
			(textValue13 === "rifle" || textValue13 === "rail" || textValue13 === "glacier") && meshBuilder.tube([
				0,
				.281,
				-.21
			], .086, .32, constantValue19, upAxis, .083).tube([
				0,
				.281,
				-.392
			], .085, .052, tint, upAxis, .07, 10, 1.86);
		}
		if (textValue13 === "gatling") {
			for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) {
				let product3 = numericValue22 * 1.2566;
				meshBuilder.tube([
					.123 * sinFn(product3),
					.123 * cosFn4(product3),
					-.723
				], .067, .612, constantValue18, upAxis, .057, 7).tube([
					.123 * sinFn(product3),
					.123 * cosFn4(product3),
					-1.038
				], .036, .062, tint, upAxis, .036, 6, 2);
			}
			meshBuilder.tube([
				0,
				0,
				-.87
			], .196, .112, constantValue20, upAxis, .191, 10).tube([
				0,
				0,
				-.592
			], .204, .057, tint, upAxis, .204, 10);
		} else if (textValue13 === "rail" || textValue13 === "prism" || textValue13 === "glacier") {
			for (let sidesLR8 of sidesLR) meshBuilder.box([
				sidesLR8 * .087,
				.048,
				-.61
			], [
				.086,
				.147,
				chosenValue
			], constantValue18, .111).box([
				sidesLR8 * .064,
				.055,
				-.757
			], [
				.036,
				.1,
				chosenValue * .744
			], tint, .076, [
				0,
				0,
				0
			], 3);
			meshBuilder.box([
				0,
				0,
				-.761
			], [
				.231,
				.142,
				.16
			], constantValue24, .162);
		} else if (textValue13 === "arc" || textValue13 === "seeker") {
			for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) meshBuilder.hoop([
				0,
				.077,
				-.337 - numericValue22 * .123
			], .173 - numericValue22 * .013, .043, numericValue22 % 2 ? tint : constantValue21, [
				0,
				0,
				0
			], 1.4, 9);
			meshBuilder.ball([
				0,
				.053,
				-.737
			], [
				.12,
				.125,
				.232
			], tint, [
				0,
				0,
				0
			], 2.08);
		} else {
			let chosenValue = fallbackValue ? .189 : textValue13 === "scatter" ? .156 : .104;
			meshBuilder.tube([
				0,
				.024,
				-.63
			], chosenValue, .564, constantValue18, upAxis, chosenValue, 8).tube([
				0,
				.024,
				-.85
			], chosenValue * 1.33, .152, textValue13 === "scatter" ? constantValue26 : constantValue20, upAxis, chosenValue * 1.33, 8).tube([
				0,
				.024,
				-.925
			], chosenValue * .9, .048, tint, upAxis, chosenValue * .9, 8, 2.3);
			textValue13 === "scatter" && meshBuilder.box([
				0,
				.147,
				-.388
			], [
				.336,
				.127,
				.706
			], constantValue26, .18);
			textValue13 === "rifle" && meshBuilder.box([
				0,
				.122,
				-.533
			], [
				.176,
				.123,
				.565
			], constantValue18, .158).box([
				0,
				.201,
				-.281
			], [
				.112,
				.077,
				.142
			], constantValue27, .1);
			fallbackValue && meshBuilder.hoop([
				0,
				0,
				-.618
			], .216, .043, tint);
		}
		return meshBuilder.done();
	}
	function doneHelper45() {
		let meshBuilder = new MeshBuilder();
		return meshBuilder.fin([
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
		]), meshBuilder.fin([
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
		]), meshBuilder.fin([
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
		]), meshBuilder.bar([
			-.082,
			.096,
			.042
		], [
			-.493,
			.173,
			.792
		], .028, 16740897, .008, 5), meshBuilder.done();
	}
	function doneHelper46(textValue13, entry) {
		let meshBuilder = new MeshBuilder();
		if (textValue13 === "dash") for (let sidesLR8 of sidesLR) meshBuilder.fin([
			[
				.21 * sidesLR8,
				0,
				.3
			],
			[
				.605 * sidesLR8,
				.29,
				.5
			],
			[
				.24 * sidesLR8,
				.3,
				.39
			]
		], entry, [
			0,
			.076,
			0
		]);
		else for (let sidesLR8 of sidesLR) meshBuilder.box([
			sidesLR8 * .425,
			.411,
			.036
		], [
			textValue13 === "plate" ? .366 : .288,
			.264,
			.39
		], textValue13 === "plate" ? constantValue20 : entry, .185, [
			.1,
			0,
			sidesLR8 * -.21
		]).box([
			sidesLR8 * .46,
			.4,
			.229
		], [
			.226,
			.169,
			.074
		], constantValue19, .12).box([
			sidesLR8 * .483,
			.529,
			.014
		], [
			.118,
			.042,
			.381
		], constantValue18, .11).box([
			sidesLR8 * .411,
			.435,
			.232
		], [
			.148,
			.11,
			.049
		], entry, .13, [
			0,
			0,
			0
		], 2.1);
		return meshBuilder.tube([
			0,
			.321,
			.384
		], .152, .13, constantValue19, upAxis, .166, 8).tube([
			0,
			.321,
			.453
		], .107, .05, entry, upAxis, .103, 8, 1.9), meshBuilder.done();
	}
	function doneHelper47(textValue13, entry) {
		let meshBuilder = new MeshBuilder();
		return meshBuilder.box([
			0,
			0,
			0
		], [
			.363,
			.346,
			.536
		], constantValue19, .162), meshBuilder.box([
			0,
			.086,
			-.024
		], [
			.385,
			.19,
			.499
		], constantValue21, .121), meshBuilder.box([
			0,
			.11,
			0
		], [
			.396,
			.135,
			.173
		], entry, .109, [
			0,
			0,
			0
		], 1.5), textValue13 === "tesla" || textValue13 === "disk" ? (meshBuilder.hoop([
			0,
			.113,
			-.28
		], .225, .062, entry, textValue13 === "disk" ? [
			ratio2,
			0,
			0
		] : [
			0,
			0,
			0
		], 2), meshBuilder.ball([
			0,
			.109,
			-.279
		], [
			.122,
			.124,
			.194
		], entry, [
			0,
			0,
			0
		], 1.72)) : meshBuilder.tube([
			0,
			0,
			-.331
		], .144, .412, constantValue18, upAxis, .134, 8).tube([
			0,
			0,
			-.557
		], .106, .069, entry, upAxis, .079, 8, 2).box([
			0,
			0,
			.266
		], [
			.255,
			.132,
			.042
		], entry, .19, [
			0,
			0,
			0
		], 1.76), meshBuilder.done();
	}
	function doneHelper48(textValue13) {
		let meshBuilder = new MeshBuilder(textValue13 !== "elite"), chosenValue = textValue13 === "guard" ? 10890562 : textValue13 === "elite" ? 13976597 : constantValue29;
		if (textValue13 === "skitter") {
			meshBuilder.box([
				0,
				.261,
				-.096
			], [
				.792,
				.389,
				.865
			], constantValue28, .25).box([
				0,
				.329,
				.291
			], [
				.54,
				.331,
				.329
			], constantValue19, .23).box([
				0,
				.363,
				.433
			], [
				.416,
				.122,
				.102
			], constantValue27, .114, [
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
			], constantValue26, .24);
			for (let sidesLR8 of sidesLR) for (let computedValue = -1; computedValue < 2; computedValue++) meshBuilder.bar([
				.31 * sidesLR8,
				.28,
				computedValue * .21
			], [
				.513 * sidesLR8,
				.35,
				computedValue * .34
			], .065, constantValue19).bar([
				.513 * sidesLR8,
				.35,
				computedValue * .34
			], [
				.674 * sidesLR8,
				0,
				computedValue * .4
			], .088, 16737060, .041);
			return meshBuilder.done();
		}
		if (textValue13 === "drone") {
			meshBuilder.ball([
				0,
				0,
				0
			], [
				.414,
				.331,
				.442
			], constantValue28).box([
				0,
				.041,
				.306
			], [
				.583,
				.271,
				.223
			], constantValue17, .211).box([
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
			for (let sidesLR8 of sidesLR) meshBuilder.fin([
				[
					.158 * sidesLR8,
					.031,
					.221
				],
				[
					.961 * sidesLR8,
					.081,
					-.197
				],
				[
					.912 * sidesLR8,
					.037,
					-.316
				],
				[
					.13 * sidesLR8,
					.05,
					-.27
				]
			], constantValue19, [
				0,
				.123,
				0
			]).tube([
				.674 * sidesLR8,
				.041,
				-.022
			], .214, .316, constantValue26, [
				0,
				0,
				0
			], .19, 8).tube([
				.674 * sidesLR8,
				-.141,
				-.022
			], .164, .092, constantValue27, [
				0,
				0,
				0
			], .109, 8, 2.5);
			return meshBuilder.done();
		}
		let fallbackValue = textValue13 === "tank" || textValue13 === "elite";
		meshBuilder.box([
			0,
			.095,
			0
		], [
			.48,
			.27,
			.438
		], constantValue19, .15).box([
			0,
			.352,
			0
		], [
			.683,
			.474,
			.477
		], chosenValue, .195).box([
			0,
			.352,
			.197
		], [
			.49,
			.298,
			.163
		], constantValue17, .178).tube([
			0,
			.397,
			.293
		], .117, .069, constantValue26, upAxis, .104, 8, 3).box([
			0,
			.701,
			-.016
		], [
			.662,
			.543,
			.58
		], constantValue17, .25).box([
			0,
			.846,
			-.025
		], [
			.748,
			.397,
			.612
		], textValue13 === "tank" ? constantValue18 : constantValue28, .217).box([
			0,
			.736,
			.281
		], [
			.624,
			.19,
			.114
		], constantValue17, .18).box([
			0,
			.548,
			.236
		], [
			.397,
			.151,
			.147
		], chosenValue, .123).box([
			0,
			.972,
			-.052
		], [
			.103,
			.16,
			.576
		], constantValue26, .12).box([
			0,
			.683,
			.354
		], [
			.26,
			.053,
			.046
		], constantValue29, .139).box([
			0,
			.944,
			.29
		], [
			.197,
			.111,
			.05
		], constantValue19, .164);
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			.159 * sidesLR8,
			.73,
			.343
		], [
			.257,
			.087,
			.07
		], constantValue27, .12, [
			0,
			0,
			sidesLR8 * .194
		], 4).box([
			.355 * sidesLR8,
			.715,
			-.009
		], [
			.104,
			.344,
			.431
		], chosenValue, .163).box([
			.422 * sidesLR8,
			.461,
			.013
		], [
			.25,
			.279,
			.297
		], constantValue28, .18, [
			.21,
			0,
			sidesLR8 * .12
		]).box([
			.445 * sidesLR8,
			.23,
			.12
		], [
			.193,
			.362,
			.211
		], constantValue17, .155, [
			-.147,
			0,
			.141 * sidesLR8
		]).box([
			.457 * sidesLR8,
			.158,
			.291
		], [
			.274,
			.242,
			.298
		], chosenValue, .17), meshBuilder.box([
			.32 * sidesLR8,
			.865,
			.166
		], [
			.176,
			.249,
			.228
		], constantValue29, .125, [
			.074,
			0,
			.307 * sidesLR8
		]).box([
			.143 * sidesLR8,
			.519,
			.289
		], [
			.267,
			.049,
			.052
		], constantValue26, .07, [
			0,
			0,
			-sidesLR8 * .24
		]).box([
			.167 * sidesLR8,
			.982,
			.023
		], [
			.036,
			.135,
			.465
		], constantValue19, .099), fallbackValue && meshBuilder.box([
			sidesLR8 * .516,
			.494,
			.036
		], [
			.393,
			.516,
			.748
		], constantValue18, .136, [
			-.17,
			0,
			sidesLR8 * .156
		]).box([
			sidesLR8 * .54,
			.502,
			.178
		], [
			.391,
			.376,
			.622
		], constantValue28, .149).box([
			sidesLR8 * .547,
			.55,
			.492
		], [
			.208,
			.12,
			.044
		], constantValue27, .12, [
			0,
			0,
			0
		], 1.94).tube([
			sidesLR8 * .236,
			.655,
			-.297
		], .091, .806, constantValue26);
		if (textValue13 === "guard" && meshBuilder.box([
			-.314,
			.343,
			.573
		], [
			.94,
			1.16,
			.165
		], constantValue19, .08, [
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
		], constantValue28, .08, [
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
		], constantValue27, .03, [
			0,
			0,
			0
		], 2.2), textValue13 === "elite") {
			for (let sidesLR8 of sidesLR) meshBuilder.bar([
				sidesLR8 * .244,
				.892,
				.101
			], [
				sidesLR8 * .448,
				1.324,
				-.027
			], .134, constantValue27, .016, 8);
			meshBuilder.box([
				0,
				.836,
				.34
			], [
				.227,
				.292,
				.088
			], constantValue26, .135);
		}
		return meshBuilder.done();
	}
	function doneHelper49() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			.38,
			0
		], [
			1.65,
			.774,
			.782
		], constantValue19, .118).box([
			0,
			.494,
			.382
		], [
			1.56,
			.53,
			.072
		], constantValue28, .076).box([
			0,
			.825,
			0
		], [
			1.681,
			.125,
			.774
		], constantValue26, .075);
		for (let computedValue = -2; computedValue <= 2; computedValue++) meshBuilder.box([
			computedValue * .28,
			.477,
			.426
		], [
			.143,
			.481,
			.03
		], constantValue21, .024, [
			0,
			0,
			-.42
		]);
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			.67 * sidesLR8,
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
		return meshBuilder.done();
	}
	function doneHelper50() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			.648,
			0
		], [
			1.42,
			1.286,
			1.16
		], constantValue27, .088).box([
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
		], constantValue27, .1).box([
			0,
			.662,
			.6
		], [
			.733,
			.7,
			.053
		], constantValue19, .173).box([
			0,
			.662,
			.639
		], [
			.19,
			.519,
			.041
		], constantValue25, 0, [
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
		], constantValue25, 0, [
			0,
			0,
			0
		], 2);
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			.543 * sidesLR8,
			.669,
			0
		], [
			.132,
			1.371,
			1.224
		], constantValue19, .066);
		return meshBuilder.done();
	}
	function doneHelper51() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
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
		], constantValue27, .07).box([
			0,
			1.28,
			0
		], [
			2.42,
			.58,
			1.67
		], constantValue27, .15).box([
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
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			sidesLR8 * .865,
			.86,
			0
		], [
			.265,
			1.74,
			1.77
		], constantValue19, .095).box([
			sidesLR8 * .865,
			.88,
			0
		], [
			.125,
			1.755,
			1.79
		], constantValue27, .04).box([
			sidesLR8 * .865,
			.61,
			.909
		], [
			.098,
			.098,
			.05
		], constantValue21);
		return meshBuilder.box([
			0,
			1,
			.88
		], [
			.72,
			.69,
			.17
		], constantValue19, .1).box([
			0,
			1,
			.994
		], [
			.41,
			.41,
			.08
		], constantValue27, .04, [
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
		], 2), meshBuilder.done();
	}
	function doneHelper52(numericValue22) {
		let meshBuilder = new MeshBuilder(), item = [
			constantValue26,
			constantValue28,
			9710835,
			16728096,
			9913616
		][numericValue22], item2 = [
			16767769,
			16725537,
			15815935,
			constantValue26,
			16202484
		][numericValue22];
		meshBuilder.box([
			0,
			2.07,
			0
		], [
			3.96,
			2.641,
			2.811
		], constantValue17, .21).box([
			0,
			2.642,
			-.328
		], [
			4.275,
			2,
			2.39
		], item, .172).box([
			0,
			3.199,
			.28
		], [
			3.567,
			1.375,
			2.281
		], constantValue18, .211).box([
			0,
			3.74,
			.221
		], [
			2.711,
			.641,
			1.811
		], item, .161).tube([
			0,
			2.121,
			1.338
		], 1.162, .457, constantValue18, upAxis, 1.08, 12).tube([
			0,
			2.121,
			1.564
		], .934, .238, constantValue17, upAxis, .91, 12).hoop([
			0,
			2.121,
			1.705
		], .771, .082, item2, [
			0,
			0,
			0
		], 2.32).tube([
			0,
			2.121,
			1.763
		], .634, .247, item, upAxis, .48, 10).ball([
			0,
			2.121,
			1.896
		], [
			.461,
			.453,
			.264
		], item2, [
			0,
			0,
			0
		], 3.92);
		for (let sidesLR8 of sidesLR) {
			meshBuilder.box([
				sidesLR8 * 1.18,
				3.25,
				1.314
			], [
				1.15,
				.236,
				.237
			], constantValue17, .121, [
				0,
				0,
				.233 * sidesLR8
			]).box([
				sidesLR8 * 1.18,
				3.25,
				1.449
			], [
				.88,
				.131,
				.048
			], item2, .12, [
				0,
				0,
				.233 * sidesLR8
			], 3.18).box([
				sidesLR8 * 1.541,
				1.867,
				1.176
			], [
				.973,
				1.321,
				.69
			], item, .173, [
				0,
				0,
				.235 * sidesLR8
			]).box([
				sidesLR8 * 1.632,
				1.88,
				1.61
			], [
				.731,
				.875,
				.437
			], constantValue19, .083, [
				0,
				0,
				.235 * sidesLR8
			]);
			for (let computedValue = -1; computedValue < 2; computedValue++) meshBuilder.box([
				sidesLR8 * (1.62 - computedValue * .041),
				1.894 + computedValue * .18,
				1.852
			], [
				.493,
				.065,
				.045
			], item2, 0, [
				0,
				0,
				.235 * sidesLR8
			], 1.526);
			meshBuilder.box([
				sidesLR8 * 1.66,
				3.21,
				.359
			], [
				.49,
				.669,
				1.71
			], constantValue19, .112, [
				0,
				0,
				sidesLR8 * .203
			]).box([
				sidesLR8 * 1.36,
				3.6,
				.938
			], [
				.578,
				.477,
				.607
			], item, .139, [
				.089,
				.21 * sidesLR8,
				0
			]).box([
				sidesLR8 * 1.32,
				3.65,
				1.227
			], [
				.314,
				.177,
				.17
			], constantValue27, .158).bar([
				sidesLR8 * 1.8,
				1.377,
				.583
			], [
				sidesLR8 * 2.65,
				2.07,
				.91
			], .212, constantValue18, .247);
			for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) {
				let product3 = sidesLR8 * (.225 + numericValue22 * .28);
				meshBuilder.box([
					product3,
					3.818,
					.032
				], [
					.173,
					.508,
					1.16
				], constantValue19, .114, [
					.28,
					0,
					0
				]).box([
					product3,
					4.097,
					.03
				], [
					.059,
					.096,
					.78
				], item2, .115, [
					.28,
					0,
					0
				], 2.13);
			}
			for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
				let total2 = numericValue22 * Math.PI / 8 + .155;
				meshBuilder.box([
					sidesLR8 * 1.114 * sinFn(total2),
					2.121 + 1.114 * cosFn4(total2),
					1.638
				], [
					.289,
					.217,
					.21
				], numericValue22 % 2 ? constantValue27 : constantValue20, .175, [
					0,
					0,
					-sidesLR8 * total2
				]).tube([
					sidesLR8 * .923 * sinFn(total2),
					2.121 + .923 * cosFn4(total2),
					1.791
				], .048, .072, constantValue21, upAxis, .049, 6);
			}
			if (numericValue22 === 0 || numericValue22 === 3) {
				meshBuilder.box([
					sidesLR8 * 2.134,
					2.72,
					-.519
				], [
					1.132,
					1.58,
					2.586
				], constantValue18, .133).box([
					sidesLR8 * 2.134,
					3.482,
					-.69
				], [
					1.22,
					.574,
					1.823
				], item, .12).bar([
					sidesLR8 * .91,
					3.77,
					0
				], [
					sidesLR8 * 1.65,
					4.91,
					-.644
				], .352, constantValue27, .052, 6);
				for (let computedValue = -1; computedValue < 2; computedValue++) {
					let total2 = 2.223 + computedValue * .169, product3 = computedValue * 1.46;
					meshBuilder.bar([
						sidesLR8 * 1.586,
						1.61,
						product3 * .61
					], [
						total2 * sidesLR8,
						2.382,
						product3
					], .338, constantValue19, .45).bar([
						total2 * sidesLR8,
						2.382,
						product3
					], [
						sidesLR8 * (total2 + 1.078),
						.344,
						product3 * 1.449
					], .416, item, .158).ball([
						total2 * sidesLR8,
						2.382,
						product3
					], [
						.515,
						.517,
						.52
					], item).tube([
						sidesLR8 * (total2 + 1.078),
						.236,
						product3 * 1.449
					], .267, .59, constantValue17, [
						0,
						0,
						0
					], .16);
				}
			} else if (numericValue22 === 1) {
				meshBuilder.box([
					sidesLR8 * 1.057,
					.814,
					-.438
				], [
					1.334,
					1.765,
					2.492
				], constantValue19, .152).box([
					sidesLR8 * 1.057,
					.56,
					.744
				], [
					1.366,
					1.015,
					1.657
				], item, .133).box([
					sidesLR8 * 2.221,
					2.682,
					0
				], [
					1.435,
					1.763,
					2.695
				], item, .165).tube([
					sidesLR8 * 2.221,
					2.819,
					1.194
				], .64, .762, constantValue18, upAxis, .632, 10).tube([
					sidesLR8 * 2.221,
					2.819,
					1.589
				], .496, .144, constantValue17, upAxis, .496, 10);
				for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) meshBuilder.tube([
					sidesLR8 * 2.221 + .288 * sinFn(numericValue22 * 1.2566),
					2.819 + .288 * cosFn4(numericValue22 * 1.2566),
					1.694
				], .111, .148, item2, upAxis, .11, 8, 2);
			} else meshBuilder.fin([
				[
					sidesLR8 * .822,
					2.5,
					.481
				],
				[
					sidesLR8 * 4.33,
					2.717,
					-.254
				],
				[
					sidesLR8 * 4.953,
					3.766,
					-1.72
				],
				[
					sidesLR8 * 1.28,
					2.794,
					-.94
				]
			], item, [
				0,
				.582,
				0
			]).tube([
				sidesLR8 * 3.471,
				2.14,
				-.49
			], .893, 1.033, constantValue18, [
				0,
				0,
				0
			], .947).tube([
				sidesLR8 * 3.471,
				1.56,
				-.49
			], .721, .213, item2, [
				0,
				0,
				0
			], .739, 8, 2).hoop([
				sidesLR8 * 3.471,
				2.951,
				-.49
			], .983, .137, item2, [
				ratio2,
				0,
				0
			], 2).bar([
				sidesLR8 * 1.932,
				2.799,
				-.324
			], [
				sidesLR8 * 2.561,
				4.561,
				-1.301
			], .227, item, .064);
			if (numericValue22 === 4) for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
				let total2 = numericValue22 * .529 + .48;
				meshBuilder.bar([
					0,
					2.41,
					0
				], [
					sidesLR8 * 3 * sinFn(total2),
					2.41 + 3 * cosFn4(total2),
					0
				], .228, constantValue19).ball([
					sidesLR8 * 3 * sinFn(total2),
					2.41 + 3 * cosFn4(total2),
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
		if (numericValue22 === 3) for (let computedValue = -1; computedValue <= 1; computedValue++) meshBuilder.bar([
			.59 * computedValue,
			3.96,
			0
		], [
			.923 * computedValue,
			5.26,
			-.223
		], .497, constantValue26, .01, 5);
		return meshBuilder.done();
	}
	function doneHelper53() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			0,
			0
		], [
			1.125,
			1.272,
			1.932
		], constantValue28, .19).box([
			0,
			0,
			.413
		], [
			1.27,
			1.352,
			.36
		], constantValue18, .089);
		for (let sidesLR8 of sidesLR) meshBuilder.fin([
			[
				.21 * sidesLR8,
				.23,
				.521
			],
			[
				.751 * sidesLR8,
				.173,
				.482
			],
			[
				.91 * sidesLR8,
				.19,
				1.223
			],
			[
				.365 * sidesLR8,
				.165,
				2.29
			],
			[
				.284 * sidesLR8,
				.136,
				1.119
			]
		], constantValue26, [
			0,
			-.66,
			0
		]);
		return meshBuilder.tube([
			0,
			.022,
			.94
		], .368, .291, constantValue17, upAxis, .352).tube([
			0,
			.022,
			1.142
		], .266, .179, constantValue27, upAxis, .22, 8, 2.5), meshBuilder.done();
	}
	function doneHelper54() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			0,
			.021
		], [
			1.52,
			1.741,
			1.33
		], constantValue19, .173).box([
			0,
			0,
			.562
		], [
			1.535,
			1.492,
			.485
		], constantValue29, .152).tube([
			0,
			0,
			.81
		], .729, .306, constantValue17, upAxis, .728, 12).hoop([
			0,
			0,
			.975
		], .659, .065, constantValue27, [
			0,
			0,
			0
		], 2).tube([
			0,
			0,
			.984
		], .512, .091, constantValue26, upAxis, .441, 12).ball([
			0,
			0,
			1.034
		], [
			.388,
			.391,
			.146
		], constantValue27, [
			0,
			0,
			0
		], 2.34);
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			sidesLR8 * .786,
			0,
			.271
		], [
			.263,
			1.298,
			.996
		], constantValue28, .148), meshBuilder.box([
			sidesLR8 * .874,
			0,
			.697
		], [
			.148,
			.83,
			.177
		], constantValue27, .072, [
			0,
			0,
			0
		], 1.92), meshBuilder.box([
			0,
			sidesLR8 * .679,
			.351
		], [
			1.23,
			.27,
			.91
		], constantValue18, .143), meshBuilder.box([
			0,
			sidesLR8 * .829,
			.421
		], [
			.774,
			.11,
			.639
		], constantValue28, .11);
		return meshBuilder.done();
	}
	function doneHelper55() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			.08,
			.058
		], [
			.837,
			.691,
			3.592
		], constantValue20, .217).bar([
			0,
			.063,
			-1.37
		], [
			0,
			.073,
			-3.24
		], .42, constantValue21, .042, 8).ball([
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
		], .474, .803, constantValue18, upAxis, .43, 10).tube([
			0,
			.15,
			1.988
		], .361, .117, constantValue25, upAxis, .37, 10, 2.96);
		for (let sidesLR8 of sidesLR) meshBuilder.fin([
			[
				.226 * sidesLR8,
				.12,
				-1.69
			],
			[
				3.716 * sidesLR8,
				.07,
				1.029
			],
			[
				3.583 * sidesLR8,
				.13,
				1.417
			],
			[
				.196 * sidesLR8,
				.19,
				1.118
			]
		], constantValue22, [
			0,
			.182,
			0
		]).fin([
			[
				1.338 * sidesLR8,
				.32,
				-.704
			],
			[
				3.03 * sidesLR8,
				.286,
				.589
			],
			[
				2.612 * sidesLR8,
				.308,
				.821
			],
			[
				1.121 * sidesLR8,
				.338,
				-.484
			]
		], constantValue21, [
			0,
			.031,
			0
		]).fin([
			[
				2.776 * sidesLR8,
				.32,
				.325
			],
			[
				3.623 * sidesLR8,
				.282,
				1.008
			],
			[
				3.583 * sidesLR8,
				.33,
				1.419
			],
			[
				3.064 * sidesLR8,
				.33,
				1.344
			]
		], constantValue27, [
			0,
			.043,
			0
		]).tube([
			sidesLR8 * .578,
			.18,
			.702
		], .301, 2.653, constantValue18, upAxis, .237, 8).tube([
			sidesLR8 * .578,
			.19,
			2.048
		], .223, .178, constantValue25, upAxis, .261, 8, 2.41).box([
			sidesLR8 * .728,
			.572,
			1.392
		], [
			.107,
			.72,
			1.004
		], constantValue22, .096, [
			.4,
			0,
			-sidesLR8 * .418
		]).bar([
			sidesLR8 * .752,
			.72,
			1.213
		], [
			sidesLR8 * .878,
			.93,
			1.964
		], .059, constantValue27, .069).tube([
			sidesLR8 * 1.651,
			.052,
			.455
		], .148, 1.591, constantValue21, upAxis, .197, 8);
		return meshBuilder.done();
	}
	function doneHelper56(index = false) {
		let meshBuilder = new MeshBuilder(index);
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			sidesLR8 * .69,
			0,
			0
		], [
			1.29,
			.042,
			.118
		], constantValue19, .148).box([
			sidesLR8 * 1.152,
			0,
			0
		], [
			.221,
			.057,
			.141
		], constantValue27, .15);
		return meshBuilder.tube([
			0,
			0,
			0
		], .108, .142, constantValue21).done();
	}
	function doneHelper57(textValue13) {
		let meshBuilder = new MeshBuilder(), chosenValue = textValue13 === "titan" ? constantValue31 : constantValue24;
		return textValue13 === "wolf" ? meshBuilder.bar([
			0,
			0,
			0
		], [
			0,
			-.288,
			-.09
		], .146, constantValue19, .111).bar([
			0,
			-.282,
			-.09
		], [
			0,
			-.58,
			0
		], .115, constantValue18, .094).box([
			0,
			-.594,
			-.019
		], [
			.23,
			.16,
			.307
		], constantValue26, .121).tube([
			0,
			-.281,
			-.084
		], .107, .245, constantValue27, [
			0,
			0,
			ratio2
		], .107, 8) : meshBuilder.box([
			0,
			-.323,
			0
		], [
			.484,
			.711,
			.51
		], constantValue19, .123, [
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
		], chosenValue, .154).box([
			0,
			-.778,
			-.136
		], [
			.541,
			.286,
			.721
		], constantValue20, .149).box([
			0,
			-.824,
			-.115
		], [
			.561,
			.192,
			.794
		], constantValue17, .12).box([
			0,
			-.625,
			.317
		], [
			.316,
			.081,
			.034
		], constantValue25, .11, [
			0,
			0,
			0
		], 2.1), meshBuilder.done();
	}
	function doneHelper58() {
		let meshBuilder = new MeshBuilder();
		return meshBuilder.fin([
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
		], constantValue28, [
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
		], .118, constantValue27, .039).bar([
			.064,
			.179,
			-.222
		], [
			1.54,
			.404,
			.457
		], .058, constantValue26, .068).fin([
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
		], constantValue27, [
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
		], constantValue26, [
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
		], constantValue28, [
			0,
			.044,
			0
		]), meshBuilder.done();
	}
	function doneHelper59(textValue13, entry = false) {
		let meshBuilder = new MeshBuilder(entry, .059);
		if (textValue13 === "wolf") {
			meshBuilder.box([
				0,
				.553,
				0
			], [
				.544,
				.561,
				1.024
			], constantValue19, .2).box([
				0,
				.758,
				0
			], [
				.631,
				.336,
				.71
			], constantValue26, .111).box([
				0,
				.824,
				-.651
			], [
				.612,
				.641,
				.613
			], constantValue20, .19, [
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
			], constantValue19, .16).box([
				0,
				.951,
				-.917
			], [
				.641,
				.126,
				.116
			], constantValue26, .111, [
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
			], .084, constantValue27, .051);
			for (let sidesLR8 of sidesLR) {
				meshBuilder.bar([
					sidesLR8 * .214,
					1.05,
					-.586
				], [
					sidesLR8 * .244,
					1.409,
					-.396
				], .141, constantValue26, .023, 5).box([
					sidesLR8 * .306,
					.685,
					.017
				], [
					.112,
					.149,
					.453
				], constantValue27, .161);
				meshBuilder.box([
					sidesLR8 * .263,
					.562,
					-.264
				], [
					.191,
					.338,
					.362
				], constantValue20, .121).tube([
					sidesLR8 * .311,
					.977,
					-.665
				], .124, .083, constantValue18, [
					0,
					0,
					ratio2
				], .11, 10).tube([
					sidesLR8 * .357,
					.977,
					-.665
				], .078, .018, constantValue25, [
					0,
					0,
					ratio2
				], .068, 9, 2.12).box([
					sidesLR8 * .322,
					.783,
					.26
				], [
					.081,
					.116,
					.336
				], constantValue19, .122, [
					-.16,
					0,
					0
				]).box([
					sidesLR8 * .359,
					.792,
					.289
				], [
					.025,
					.049,
					.18
				], constantValue25, .141, [
					0,
					0,
					0
				], 1.7).box([
					sidesLR8 * .166,
					.654,
					-1.09
				], [
					.056,
					.127,
					.041
				], constantValue21, .082, [
					.2,
					0,
					0
				]).bar([
					sidesLR8 * .145,
					.821,
					.303
				], [
					sidesLR8 * .163,
					.933,
					.52
				], .087, constantValue18, .075, 7);
				for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.box([
					sidesLR8 * .139,
					.926,
					-.19 + numericValue22 * .151
				], [
					.162,
					.041,
					.048
				], constantValue19, .13);
			}
		} else if (textValue13 === "titan" || textValue13 === "warden") {
			let chosenValue = textValue13 === "titan" ? constantValue31 : constantValue24;
			meshBuilder.tube([
				0,
				1.42,
				-.487
			], .316, .151, constantValue17, upAxis, .321, 12).hoop([
				0,
				1.421,
				-.572
			], .231, .046, chosenValue, [
				0,
				0,
				0
			], 1.78).tube([
				0,
				1.421,
				-.592
			], .158, .086, constantValue25, upAxis, .116, 6, 2.2).box([
				0,
				1.97,
				-.38
			], [
				.77,
				.214,
				.093
			], constantValue17, .17).box([
				0,
				1.95,
				-.441
			], [
				.628,
				.097,
				.061
			], constantValue25, .14, [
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
			], textValue13 === "titan" ? constantValue27 : constantValue21, .184).box([
				0,
				1.561,
				.751
			], [
				.156,
				.514,
				.097
			], constantValue18, .121);
			for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) meshBuilder.box([
				0,
				1.323 + numericValue22 * .116,
				.814
			], [
				.164,
				.045,
				.04
			], numericValue22 === 3 ? constantValue25 : constantValue17, .115);
			meshBuilder.box([
				0,
				1.266,
				0
			], [
				1.212,
				1.14,
				.826
			], constantValue18, .217).box([
				0,
				1.979,
				0
			], [
				.893,
				.764,
				.71
			], chosenValue, .14).box([
				0,
				1.91,
				-.33
			], [
				.71,
				.166,
				.108
			], constantValue25, .1, [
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
			], constantValue19, .125);
			for (let sidesLR8 of sidesLR) if (meshBuilder.box([
				sidesLR8 * .227,
				1.469,
				.714
			], [
				.145,
				.586,
				.114
			], chosenValue, .148, [
				0,
				0,
				0
			], 2).box([
				sidesLR8 * .361,
				1.347,
				-.375
			], [
				.356,
				.731,
				.182
			], chosenValue, .124, [
				0,
				0,
				sidesLR8 * .14
			]).box([
				sidesLR8 * .389,
				1.981,
				0
			], [
				.181,
				.451,
				.418
			], constantValue20, .147).bar([
				sidesLR8 * .263,
				2.274,
				0
			], [
				sidesLR8 * .452,
				2.566,
				-.14
			], .126, constantValue27, .035, 7).tube([
				sidesLR8 * .482,
				1.316,
				.373
			], .171, 1.032, constantValue18, [
				0,
				0,
				0
			], .214, 8).tube([
				sidesLR8 * .482,
				1.784,
				.373
			], .171, .247, chosenValue, [
				0,
				0,
				0
			], .19, 8).tube([
				sidesLR8 * .482,
				.811,
				.373
			], .156, .212, constantValue25, [
				0,
				0,
				0
			], .18, 8, 2.38).box([
				sidesLR8 * .705,
				1.624,
				0
			], [
				.665,
				.794,
				.89
			], chosenValue, .139, [
				.23,
				0,
				0
			]).box([
				sidesLR8 * .769,
				1.193,
				-.176
			], [
				.491,
				.694,
				.561
			], constantValue19, .147).box([
				sidesLR8 * .775,
				.936,
				-.412
			], [
				.53,
				.55,
				.557
			], constantValue20, .176).box([
				sidesLR8 * .744,
				1.711,
				.456
			], [
				.399,
				.078,
				.076
			], constantValue27, .17).box([
				sidesLR8 * .782,
				1.616,
				.453
			], [
				.377,
				.046,
				.086
			], constantValue17, .16).box([
				sidesLR8 * .791,
				1.826,
				-.389
			], [
				.404,
				.125,
				.141
			], constantValue21, .152, [
				.23,
				0,
				0
			]).box([
				sidesLR8 * .791,
				1.677,
				-.422
			], [
				.383,
				.068,
				.119
			], constantValue17, .161, [
				.23,
				0,
				0
			]).tube([
				sidesLR8 * 1.024,
				1.644,
				0
			], .258, .143, constantValue19, [
				0,
				0,
				ratio2
			], .255, 9).tube([
				sidesLR8 * 1.116,
				1.644,
				0
			], .148, .103, constantValue25, [
				0,
				0,
				ratio2
			], .135, 8, 1.55), textValue13 === "warden") meshBuilder.fin([
				[
					sidesLR8 * .525,
					2,
					.11
				],
				[
					sidesLR8 * .912,
					2.41,
					.39
				],
				[
					sidesLR8 * .956,
					1.7,
					.49
				]
			], constantValue25, [
				0,
				0,
				.122
			], 1.35);
			else for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.box([
				sidesLR8 * (.611 + numericValue22 * .168),
				.948,
				-.69
			], [
				.137,
				.302,
				.111
			], constantValue19, .15);
		} else if (textValue13 === "dragon") {
			meshBuilder.ball([
				0,
				.05,
				0
			], [
				.433,
				.438,
				1.082
			], constantValue26).box([
				0,
				.067,
				-.924
			], [
				.501,
				.647,
				.781
			], constantValue28, .17).bar([
				0,
				.13,
				.561
			], [
				0,
				-.26,
				1.697
			], .233, constantValue26, .011).box([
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
			], constantValue27, .188).bar([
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
			for (let numericValue22 = 0; numericValue22 < 7; numericValue22++) {
				let difference = numericValue22 * .287 - .426, difference2 = .44 - numericValue22 * numericValue22 * .019, difference3 = .128 - numericValue22 * .012;
				meshBuilder.bar([
					0,
					difference2,
					difference
				], [
					0,
					difference2 + .249,
					difference + .193
				], difference3, 9048612, .015, 5).bar([
					0,
					difference2 + .136,
					difference + .099
				], [
					0,
					difference2 + .328,
					difference + .179
				], difference3 * .66, 16766522, .005, 5, 1.57);
			}
			for (let sidesLR8 of sidesLR) meshBuilder.bar([
				sidesLR8 * .155,
				.28,
				-.97
			], [
				sidesLR8 * .291,
				.66,
				-.581
			], .124, constantValue27, .033).ball([
				sidesLR8 * .235,
				.12,
				-1.18
			], [
				.102,
				.112,
				.092
			], constantValue27, [
				0,
				0,
				0
			], 2).bar([
				sidesLR8 * .179,
				-.181,
				-.025
			], [
				sidesLR8 * .256,
				-.476,
				-.334
			], .087, constantValue18, .035, 7).bar([
				sidesLR8 * .177,
				-.064,
				.388
			], [
				sidesLR8 * .301,
				-.446,
				.452
			], .105, constantValue19, .074).box([
				sidesLR8 * .174,
				-.156,
				-1.43
			], [
				.052,
				.162,
				.051
			], constantValue21, .125, [
				.23,
				0,
				0
			]).box([
				sidesLR8 * .112,
				.074,
				-1.401
			], [
				.067,
				.045,
				.093
			], constantValue17, .083).ball([
				sidesLR8 * .268,
				.131,
				-1.232
			], [
				.049,
				.071,
				.047
			], constantValue17).box([
				sidesLR8 * .239,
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
				sidesLR8 * .287,
				.062,
				-.589
			], [
				sidesLR8 * .578,
				.234,
				-.108
			], .129, constantValue27, .061, 6).bar([
				sidesLR8 * .41,
				.22,
				-.316
			], [
				sidesLR8 * .787,
				.441,
				-.027
			], .064, 16773004, .003, 6, 1.64).fin([
				[
					sidesLR8 * .218,
					.267,
					-.91
				],
				[
					sidesLR8 * .437,
					.396,
					-.463
				],
				[
					sidesLR8 * .213,
					.039,
					-.693
				]
			], constantValue26, [
				0,
				.075,
				0
			]);
		} else {
			let conditionFlag2 = textValue13 === "chopper";
			meshBuilder.box([
				0,
				0,
				0
			], [
				.828,
				.763,
				1.628
			], conditionFlag2 ? 1747325 : constantValue23, .223).box([
				0,
				.057,
				-.451
			], [
				.821,
				.54,
				1.032
			], constantValue17, .24).box([
				0,
				.148,
				-.583
			], [
				.79,
				.297,
				.796
			], constantValue24, .198).box([
				0,
				0,
				.823
			], [
				.58,
				.353,
				.098
			], constantValue25, .185, [
				0,
				0,
				0
			], 2);
			conditionFlag2 && meshBuilder.bar([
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
			], constantValue27, .09, [
				.373,
				0,
				0
			]);
			for (let sidesLR8 of sidesLR) meshBuilder.box([
				sidesLR8 * .656,
				0,
				.046
			], [
				.897,
				.119,
				.407
			], constantValue19, .104).tube([
				sidesLR8 * .96,
				0,
				.028
			], .257, .374, constantValue21, [
				0,
				0,
				0
			], .267, 8).tube([
				sidesLR8 * .96,
				-.221,
				.028
			], .179, .15, constantValue32, [
				0,
				0,
				0
			], .146, 8, 2).tube([
				sidesLR8 * .96,
				.181,
				.028
			], .174, .073, constantValue18, [
				0,
				0,
				0
			], .142, 8).hoop([
				sidesLR8 * .96,
				.115,
				.028
			], .276, .019, conditionFlag2 ? constantValue27 : constantValue32, upAxis, 1.5).box([
				sidesLR8 * .368,
				.295,
				.101
			], [
				.083,
				.087,
				.736
			], constantValue21, .115).box([
				sidesLR8 * .368,
				.353,
				.18
			], [
				.08,
				.031,
				.289
			], constantValue17, .082).box([
				sidesLR8 * .257,
				.204,
				.718
			], [
				.131,
				.118,
				.25
			], constantValue19, .161).box([
				sidesLR8 * .254,
				.202,
				.841
			], [
				.095,
				.076,
				.042
			], conditionFlag2 ? 16736792 : constantValue25, .122, [
				0,
				0,
				0
			], 2.25).bar([
				sidesLR8 * .183,
				-.258,
				.382
			], [
				sidesLR8 * .32,
				-.439,
				-.133
			], .051, constantValue20, .038, 6).bar([
				sidesLR8 * .32,
				-.432,
				-.392
			], [
				sidesLR8 * .32,
				-.429,
				.239
			], .046, constantValue19, .055, 7);
		}
		return meshBuilder.done();
	}
	var piConst = Math.PI;
	function doneHelper60() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			.97,
			.349
		], [
			.715,
			.687,
			.351
		], constantValue19, .145).tube([
			0,
			1.052,
			.554
		], .228, .189, constantValue18, upAxis, .214, 12).hoop([
			0,
			1.052,
			.67
		], .179, .04, constantValue27, [
			0,
			0,
			0
		], 2.6).tube([
			0,
			1.052,
			.67
		], .117, .1, constantValue25, upAxis, .096, 8, 3.3);
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			sidesLR8 * .665,
			1.067,
			0
		], [
			.49,
			.534,
			.747
		], constantValue19, .143, [
			.14,
			0,
			sidesLR8 * .05
		]).box([
			sidesLR8 * .697,
			1.279,
			.013
		], [
			.548,
			.326,
			.796
		], constantValue27, .16, [
			.13,
			0,
			-.19 * sidesLR8
		]).box([
			sidesLR8 * .681,
			1.221,
			.402
		], [
			.421,
			.126,
			.088
		], constantValue18, .092).box([
			sidesLR8 * .676,
			1.235,
			.457
		], [
			.268,
			.059,
			.025
		], constantValue25, .062, [
			0,
			0,
			0
		], 2.48).box([
			sidesLR8 * .726,
			.799,
			-.226
		], [
			.353,
			.52,
			.392
		], constantValue18, .16, [
			.43,
			0,
			0
		]).tube([
			sidesLR8 * .495,
			.877,
			.465
		], .143, .586, constantValue19, [
			0,
			0,
			0
		], .17, 8).tube([
			sidesLR8 * .495,
			.571,
			.465
		], .139, .133, constantValue25, [
			0,
			0,
			0
		], .09, 7, 2.82).box([
			sidesLR8 * .417,
			1.401,
			.425
		], [
			.092,
			.625,
			.143
		], constantValue26, .094, [
			.22,
			0,
			-sidesLR8 * .47
		]).box([
			sidesLR8 * .685,
			1.48,
			.041
		], [
			.304,
			.055,
			.31
		], constantValue21, .086).box([
			sidesLR8 * .211,
			.277,
			.003
		], [
			.27,
			.45,
			.382
		], constantValue18, .107);
		return meshBuilder.done();
	}
	function doneHelper61(index) {
		let conditionFlag2 = index === -1, chosenValue = conditionFlag2 ? constantValue29 : items126[index], chosenValue2 = conditionFlag2 ? constantValue26 : [
			constantValue21,
			constantValue25,
			constantValue21,
			6553500,
			constantValue27,
			constantValue26
		][index], meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
			0,
			.265,
			0
		], [
			.58,
			.548,
			.453
		], chosenValue, .12).box([
			0,
			.717,
			0
		], [
			.64,
			.46,
			.59
		], constantValue17, .15).box([
			0,
			.84,
			.026
		], [
			.738,
			.278,
			.663
		], chosenValue, .17).box([
			0,
			.961,
			0
		], [
			.106,
			.068,
			.66
		], chosenValue2).box([
			0,
			.727,
			.296
		], [
			.52,
			.093,
			.042
		], conditionFlag2 ? constantValue26 : constantValue25, 0, [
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
		], constantValue18).box([
			0,
			.274,
			.318
		], [
			.27,
			.085,
			.032
		], chosenValue2).box([
			.377,
			.431,
			conditionFlag2 ? .395 : -.395
		], [
			.202,
			.21,
			1.13
		], constantValue19);
		for (let sidesLR8 of sidesLR) meshBuilder.box([
			.337 * sidesLR8,
			.346,
			0
		], [
			.193,
			.293,
			.37
		], chosenValue).box([
			.32 * sidesLR8,
			.429,
			.092
		], [
			.19,
			.088,
			.32
		], chosenValue2);
		return meshBuilder.done();
	}
	function helperFunction108(index, entry, timeValue) {
		let product3 = sinFn(entry) * .76;
		for (let sidesLR8 of sidesLR) index.child("stride", .154 * sidesLR8, .62 + .055 * absFn5(product3), 0, timeValue ? piConst : 0, sidesLR8 * product3, 0, 1, timeValue ? 16748641 : 11459583);
	}
	function helperFunction109(index, entry = false) {
		helperFunction105(index);
		helperFunction91(index);
		helperFunction100(index);
		helperFunction99(index, entry);
		helperFunction89(index);
		let handler37 = (alphaValue, options, colorValue = 48) => index.define(alphaValue, options, colorValue, true, true, true);
		handler37("column-1", doneHelper61(-1), 92);
		let count = new MeshBuilder(true).box([
			.35,
			.45,
			-.27
		], [
			.215,
			.26,
			.963
		], constantValue19).box([
			.35,
			.49,
			-.49
		], [
			.22,
			.14,
			.75
		], constantValue27).box([
			.35,
			.526,
			-.86
		], [
			.164,
			.123,
			.447
		], constantValue18).box([
			.35,
			.55,
			-1.069
		], [
			.114,
			.108,
			.096
		], constantValue25, 0, [
			0,
			0,
			0
		], 1.48);
		handler37("squadKit", count.done(), 24);
		handler37("scout", new MeshBuilder(true).box([
			0,
			0,
			0
		], [
			.57,
			.41,
			.72
		], constantValue19).box([
			0,
			.054,
			.1
		], [
			.45,
			.22,
			.62
		], constantValue22).box([
			0,
			.036,
			.417
		], [
			.27,
			.089,
			.118
		], constantValue25, 0, [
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
		], constantValue27).done(), 8);
		handler37("stride", new MeshBuilder().box([
			0,
			-.263,
			0
		], [
			.194,
			.522,
			.208
		], constantValue18).box([
			0,
			-.531,
			-.056
		], [
			.222,
			.188,
			.318
		], constantValue17).done(), 246);
		for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) handler37("column" + numericValue22, doneHelper61(numericValue22), 24), handler37("helm" + numericValue22, doneHelper41(numericValue22)), handler37("body" + numericValue22, doneHelper42(numericValue22)), handler37("leader" + numericValue22, doneHelper41(numericValue22, true), 1), handler37("suit" + numericValue22, doneHelper42(numericValue22, true), 1);
		handler37("foot", doneHelper43(), 100);
		handler37("foot-bad", doneHelper43(true), 168);
		handler37("thigh", new MeshBuilder().box([
			0,
			-.164,
			0
		], [
			.219,
			.334,
			.261
		], constantValue18, .166).done(), 280);
		handler37("scarf", doneHelper45(), 1);
		handler37("frame", doneHelper60(), 1);
		handler37("pilotBand", new MeshBuilder().box([
			0,
			1.657,
			.025
		], [
			.153,
			.118,
			.726
		], constantValue27, .12).box([
			0,
			1.561,
			.339
		], [
			.142,
			.326,
			.073
		], constantValue27, .105).done(), 1);
		for (let item of slotCatalog.gun) handler37(item.id, doneHelper44(item.id, true));
		for (let suit of slotCatalog.suit) handler37(suit.id, doneHelper46(suit.id, parseInt(tagInfo[suit.tag][1].slice(1), 16)));
		for (let side of slotCatalog.side) handler37(side.id, doneHelper47(side.id, parseInt(tagInfo[side.tag][1].slice(1), 16)), 2);
		let state = indexHelper2(), handler38 = (alphaValue, options, colorValue) => index.define(alphaValue, options, colorValue, state, false, false);
		for (let item of slotCatalog.pet) handler38(item.id, doneHelper59(item.id, entry), 5);
		handler38("rotor", doneHelper56(entry), 12);
		handler38("wing", doneHelper58(), 4);
		handler38("wingL", doneHelper58().scale(-1, 1, -1), 4);
		for (let item of [
			"wolf",
			"titan",
			"warden"
		]) handler38(item + "Leg", doneHelper57(item), 16);
		for (let item of [
			"grunt",
			"guard",
			"tank",
			"skitter",
			"drone",
			"elite"
		]) handler37(item, doneHelper48(item), 90);
		handler37("treasure", doneHelper51(), 1);
		handler37("cache", doneHelper50(), 5);
		handler37("block", doneHelper49(), 8);
		for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) handler37("king" + numericValue22, doneHelper52(numericValue22), 3);
		handler37("claw", doneHelper53(), 2);
		handler37("node", doneHelper54(), 3);
		index.define("jet", doneHelper55(), 6, indexHelper3(), false, false);
		handler37("powerRing", new MeshBuilder().hoop([
			0,
			0,
			0
		], .917, .069, 16762655, [
			0,
			0,
			0
		], 2).done(), 1);
		handler37("glow", new MeshBuilder().ball([
			0,
			0,
			0
		], [
			1,
			1,
			1
		], constantValue21, [
			0,
			0,
			0
		], 1, 6).done(), 300);
		handler37("drone-ally", doneHelper59("wisp", entry), 12);
	}
	function helperFunction110(index, numericValue22, numericValue23, count = false) {
		for (let sidesLR8 of sidesLR) {
			let total2 = numericValue22 + (sidesLR8 === 1 ? piConst : 0), product3 = (sinFn(total2) * .71 + .143) * numericValue23, product5 = (.13 + math84(0, cosFn4(total2)) * .821) * numericValue23, chosenValue = count ? -1 : 1, computedValue = -.019, total3 = .628 + (.019 + .031 * absFn5(sinFn(numericValue22))) * numericValue23, difference = total3 - .31 * cosFn4(product3), difference2 = computedValue - .31 * sinFn(product3) * chosenValue;
			index.child("thigh", .149 * sidesLR8, total3, computedValue, 0, product3 * chosenValue, 0);
			index.child(count ? "foot-bad" : "foot", .149 * sidesLR8, difference, difference2, count ? piConst : 0, product3 - product5, 0);
		}
	}
	function helperFunction111(index, entry, numericValue24, count, numericValue22 = 0, numericValue23 = 0, alphaValue = false) {
		let options = entry.load.gun, chosenValue8 = entry.load.troop ? moduleById[entry.load.troop].index + 1 : 0, bank = entry.steer.bank, height = chosenHelper59(entry.armyRank), talentTierResult = talentTier(entry, "gun"), talentTierResult2 = talentTier(entry, "mech"), talentTierResult3 = talentTier(entry, "pet"), talentTierResult4 = talentTier(entry, "side"), fallbackValue5 = flagHelper5(entry) || !!entry.boss || entry.hazards.length > 0, conditionFlag3 = entry.soldiers >= 12, point = chosenHelper60(entry.armyRank, height, entry.soldiers), chosenValue9 = entry.crownTime > 0 && !entry.warning ? entry.focus : undefined, computedValue = Math.sin(Math.PI * entry.crownTime / 1.22);
		if (chosenValue9 === "pet" && !entry.load.pet) {
			index.origin(entry.crownX, 1.8 + computedValue * 2, -entry.crownD, 1.18 + computedValue * .9, 0, computedValue * .19, 0);
			index.child("dragon", 0, 0, 0);
			for (let sidesLR8 of sidesLR) index.child(sidesLR8 === 1 ? "wing" : "wingL", .086 * sidesLR8, .076, 0, 0, 0, sidesLR8 * (sinFn(numericValue24 * 8) * .58 - .05));
		}
		if (chosenValue9 === "troop" || chosenValue9 === "support") for (let sidesLR8 of sidesLR) {
			let product3 = sidesLR8 * (2.6 + 1.8 * computedValue), difference = -2 - 18 * (1 - entry.crownTime / 1.22);
			chosenValue9 === "troop" ? index.at("column-1", product3, .23, difference, .94, .94, .94, -sidesLR8 * .27, 0, sidesLR8 * .13, 8060927) : index.at("jet", product3, 3.4, difference, .7, .7, .7, -sidesLR8 * .18, 0, sidesLR8 * .14);
		}
		for (let difference = entry.men - 1; difference >= 0; difference--) {
			let fallbackValue = !numericValue22 && (difference === 0 || entry.rail.on && entry.rules === 770 || !entry.armyRank), squad = entry.squads[difference], conditionFlag2 = difference === 0, product3 = (fallbackValue ? difference ? entry.wingLine ? .824 : .929 : entry.mech ? 1.106 : 1.281 : 1) * (conditionFlag2 ? entry.mech ? 1.51 + (chosenValue9 === "mech" ? .32 * computedValue : 0) : 1.294 : conditionFlag3 ? fallbackValue5 ? .62 : .68 : .789) * (1 - .36 * squad.rise) * (1 + numericValue22 * (conditionFlag2 ? .224 + numericValue23 * .646 : .14 + numericValue23 * .6)), product5 = (conditionFlag2 ? entry.x : lerp(squad.px, squad.x, count)) * (1 + numericValue22 * (.58 + 1.08 * numericValue23)), total2 = lerp(squad.pz, squad.z, count) * (1 - numericValue22 * 2.43) + numericValue22 * .61, total3 = .018 + squad.rise * .096, total4 = numericValue24 * 16.68 + squad.seed * 6.283, absFn5Result = absFn5(sinFn(total4)), product6 = -.111 * bank, chosenValue2 = difference % 2 ? -1 : 1, total5 = (-squad.yaw * .82 - bank * .198 - .083 * chosenValue2) * (1 - numericValue22) + (conditionFlag2 ? -piConst + .32 : difference === 1 ? -piConst + .54 : piConst - .51) * numericValue22, fallbackValue2 = entry.invincible > 0 && entry.invincible < .87 && sinFn(numericValue24 * 44) > 0, chosenValue = fallbackValue2 ? 16757422 : conditionFlag2 ? 16777215 : entry.armyRank >= 3 ? 11903738 : entry.armyRank >= 2 ? 11389695 : 12835047;
			index.origin(product5, total3, total2, product3, total5, 0, product6);
			let chosenValue3 = conditionFlag2 || !entry.teams.length ? chosenValue8 : entry.teams[(difference - 1) % entry.teams.length], chosenValue4 = !conditionFlag2 && difference <= point ? height + 1 : height, fallbackValue3 = alphaValue && !conditionFlag2 && !numericValue22, fallbackValue4 = !conditionFlag2 && chosenValue4 > 0;
			if (fallbackValue) {
				helperFunction107(index, entry, difference, chosenValue4, numericValue24, total4, fallbackValue5);
				conditionFlag2 && entry.mech && index.child("frame", 0, -.033, -.075, 0, 0, 0, .83);
				conditionFlag2 && entry.load.suit && index.child(entry.load.suit, 0, .58, 0, 0, -.118, 0, .87);
				conditionFlag2 && talentTierResult && (index.child("rigGun" + talentTierResult, .083, 1.22, -.39, 0, .08 * squad.kick, 0, .94), index.child("rigTint" + talentTierResult, .083, 1.22, -.39, 0, .08 * squad.kick, 0, .94, weaponAudioProfiles[options].tint));
				conditionFlag2 && talentTierResult2 && entry.mech && index.child("rigMech" + talentTierResult2, 0, 0, 0, 0, 0, 0, entry.mastery.main === "mech" ? .99 : .76);
				conditionFlag2 && !fallbackValue5 && (helperFunction102(index, entry, difference, numericValue24, 0), helperFunction93(index, entry, 0, numericValue24), helperFunction101(index, entry, numericValue24));
				squad.flash > 0 && index.child("glow", .492 * chosenValue2, 1.32, conditionFlag2 ? -1.635 : -1.202, 0, 0, 0, squad.flash * 2.3, conditionFlag2 ? weaponAudioProfiles[options].tint : items88[chosenValue4][3]);
				continue;
			}
			fallbackValue3 ? helperFunction108(index, total4, false) : helperFunction110(index, total4, 1 - numericValue22 * .91);
			let total6 = .627 + absFn5Result * .058 * (1 - numericValue22) + .018 * numericValue22 * sinFn(numericValue24 * 3 + difference);
			if (fallbackValue4 ? (index.child("corps" + chosenValue4, 0, total6 - .62, -squad.kick * .046, 0, squad.kick * .036, 0, 1, fallbackValue2 ? 16757422 : conditionFlag3 ? fallbackValue5 ? 7969461 : 10271967 : 16777215), !fallbackValue5 && (!conditionFlag3 || difference <= 6) && index.child("corpsMark", 0, total6 - .62, 0, 0, 0, 0, .96, items125[chosenValue3]), difference <= point && !fallbackValue5 && index.child("corpsStripe", 0, total6 - .62, 0, 0, 0, 0, 1, items88[chosenValue4][3])) : fallbackValue3 ? index.child("column" + chosenValue3, 0, total6, -.02 + squad.kick * .054, 0, -.06 + .09 * squad.kick, 0, 1, chosenValue) : (index.child(conditionFlag2 ? "suit" + chosenValue3 : "body" + chosenValue3, 0, total6, 0, 0, -.118 + .022 * squad.kick, 0, 1, chosenValue), index.child(conditionFlag2 ? "leader" + chosenValue3 : "helm" + chosenValue3, 0, total6 + .781, -.106, -.052 * bank + numericValue22 * .117 * sinFn(numericValue24 * 1.7 + difference), -.039 + .028 * squad.kick + numericValue22 * .168, .022 * sinFn(total4 * .5), 1, chosenValue)), entry.load.suit && conditionFlag2 && index.child(entry.load.suit, 0, total6, 0, 0, -.118), conditionFlag2 && (index.child("pilotBand", 0, total6 - .623, -.087), entry.mech && (index.child("frame", 0, total6 - .62, 0), talentTierResult2 && index.child("rigMech" + talentTierResult2, 0, total6 - .62, .04 + .05 * entry.mechFlash, 0, 0, 0, fallbackValue5 ? .9 : 1)), talentTierResult)) {
				let total2 = total6 + .605 + .14 * squad.kick, total3 = -.39 + .11 * squad.kick, chosenValue = fallbackValue5 ? .86 : entry.mech ? 1.15 : 1;
				index.child("rigGun" + talentTierResult, 0, total2, total3, 0, .08 * squad.kick, 0, chosenValue);
				index.child("rigTint" + talentTierResult, 0, total2, total3, 0, .08 * squad.kick, 0, chosenValue, weaponAudioProfiles[options].tint);
			}
			if (fallbackValue5 || helperFunction102(index, entry, difference, numericValue24, total6 - .62), conditionFlag2) helperFunction93(index, entry, total6 - .62, numericValue24);
			else if (!fallbackValue3 && !fallbackValue4 && entry.squadRounds > 1) for (let numericValue22 = 0; numericValue22 < entry.squadRounds; numericValue22++) index.child("pinlight", .085 * numericValue22 - .11, .946, .353, 0, 0, 0, .6);
			if ((entry.rules === 790 || !entry.rail.on) && !conditionFlag2 && entry.skill("oath") > 0) {
				let skillResult = entry.skill("oath");
				(skillResult === 3 || entry.formationPulse > 0) && index.child(fallbackValue3 ? "columnHalo" : "unitHalo", 0, total6 + 1.29, .01, 0, 0, 0, .97 + entry.formationPulse * .56);
				index.child("phoenixWing", .04, total6 + .54, .353, 0, 0, .15, .62 + .13 * skillResult);
				skillResult > 1 && index.child("phoenixWing", -.04, total6 + .54, .353, Math.PI, 0, .15, .62 + .13 * skillResult);
			}
			conditionFlag2 && index.child("scarf", -.035, total6 + .537, .141, .168 * sinFn(numericValue24 * 8) - .476 * bank, -.05 + .11 * sinFn(numericValue24 * 14));
			let chosenValue5 = conditionFlag2 ? options : "rifle", chosenValue6 = difference === 1 ? -1 : 1, chosenValue7 = conditionFlag2 ? 1.34 : 1.19 * chosenValue6;
			if (!fallbackValue4 && !fallbackValue3 && !conditionFlag2 && !numericValue22 && difference > 4 ? index.child("squadKit", chosenValue2 < 0 ? -.65 : 0, total6, .05 + squad.kick * .17) : !fallbackValue4 && !fallbackValue3 && index.child(chosenValue5, lerp(.446 * chosenValue2, .193 * chosenValue6, numericValue22), total6 + .495 - .121 * numericValue22, -.156 + squad.kick * (conditionFlag2 ? .29 : .144) - .375 * numericValue22, chosenValue7 * numericValue22, .102 + (conditionFlag2 ? .208 : .105) * squad.kick + .13 * numericValue22, .054 * chosenValue2, lerp(conditionFlag2 ? 1.41 : 1.06, conditionFlag2 ? 1.012 : .929, numericValue22)), squad.flash > 0 && numericValue22 < .45) {
				let chosenValue = conditionFlag2 ? -1.635 : -1.202;
				index.child("glow", .492 * chosenValue2, total6 + .744, chosenValue, 0, 0, 0, squad.flash * 2.3, conditionFlag2 ? weaponAudioProfiles[options].tint : items88[chosenValue4][3]);
			}
		}
		if (!fallbackValue5 && entry.petTeam.length < 3 && helperFunction103(index, entry, numericValue24), entry.load.side) {
			let { side: load } = entry.load;
			for (let sidesLR8 of sidesLR) {
				let conditionFlag2 = load === "orbit", total2 = entry.x + (conditionFlag2 ? .964 : .63) * sidesLR8;
				if (!conditionFlag2 && sidesLR8 === 1) continue;
				let chosenValue = conditionFlag2 ? 2.02 + sinFn(numericValue24 * 4 + sidesLR8) * .136 : 1.724;
				index.at(load, total2, chosenValue, -.32 + entry.sideKick * .114, 1.044, 1.044, 1.044, -bank * .16, .085 * entry.sideKick, .076 * sidesLR8);
				talentTierResult4 && !fallbackValue5 && index.at("rigSide" + talentTierResult4, total2 + sidesLR8 * .38, chosenValue + .16, -.23 + entry.sideKick * .11, 1, 1, 1, -bank * .16, .085 * entry.sideKick, .076 * sidesLR8);
			}
		}
		if (entry.wingTime > 0 && !entry.warning) {
			let product3 = .73 * Math.min(1, entry.wingTime * 7);
			index.at(entry.wing, entry.x + 1.35, 1.87, -1.12, product3, product3, product3, 0, .13, .09);
		}
		for (let numericValue23 = 0; entry.load.pet && numericValue23 <= entry.petTeam.length; numericValue23++) {
			let chosenValue2 = numericValue23 ? entry.petTeam[numericValue23 - 1] : entry.load.pet, petPositionResult = entry.petPosition(!!numericValue23, chosenValue2, true), petPositionResultXCoord = petPositionResult.x, summonPulseResult = entry.summonPulse(chosenValue2), chosenValue = chosenValue2 === "wolf" || chosenValue2 === "titan" ? sinFn(summonPulseResult * Math.PI) * .32 : chosenValue2 === "dragon" ? sinFn(numericValue24 * 6) * .132 : 0, chosenValue3 = entry.petAim ? -clamp(Math.atan2(entry.petAim.x - petPositionResultXCoord, math84(5, entry.petAim.d - petPositionResult.d)), -.67, .67) : 0, chosenValue4 = chosenValue2 === "wisp" ? 3 : 1, conditionFlag2 = entry.petTeam.length > 2, product3 = (chosenValue4 === 3 ? .46 : chosenValue2 === "dragon" ? .82 : 1) * (numericValue23 ? .71 + .063 * summonPulseResult : .91 + talentTierResult3 * .012) * (fallbackValue5 ? conditionFlag2 ? .69 : .77 : conditionFlag2 ? .85 : 1);
			if (summonPulseResult > .18 && !fallbackValue5) {
				let product3 = (chosenValue4 === 3 ? .48 : .68) * summonPulseResult;
				index.at("light", petPositionResultXCoord, petPositionResult.y + (chosenValue2 === "titan" ? 1.26 : petPositionResult.y ? .17 : .65), -petPositionResult.d - .51, product3, product3, 1, 0, -.55, 0, chosenValue2 === "dragon" || chosenValue2 === "wolf" ? 16757060 : 7923967);
			}
			for (let numericValue22 = 0; numericValue22 < chosenValue4; numericValue22++) {
				if (index.origin(petPositionResultXCoord + (numericValue22 - (chosenValue4 - 1) * .5) * product3 * 1.75, petPositionResult.y + chosenValue + .081 * absFn5(sinFn(numericValue24 * 8)), -petPositionResult.d - (chosenValue2 === "wolf" ? chosenValue * 2 : 0), product3, chosenValue3, .081 * summonPulseResult, chosenValue2 === "dragon" ? sinFn(numericValue24 * 7) * .28 : bank * .096), index.child(chosenValue2, 0, 0, 0, 0, 0, 0, 1, fallbackValue5 ? 9353692 : 16777215), talentTierResult3 && !fallbackValue5 && (!numericValue23 || summonPulseResult > .1)) {
					let fallbackValue = chosenValue2 === "titan" || chosenValue2 === "warden", chosenValue = fallbackValue ? 1.86 : chosenValue2 === "wolf" ? .86 : chosenValue2 === "dragon" ? .256 : .39;
					index.child("rigPet" + talentTierResult3, 0, chosenValue, fallbackValue ? .38 : .02, 0, .074 * summonPulseResult, 0, fallbackValue ? 1.25 : chosenValue2 === "dragon" ? .93 : 1);
				}
				if (chosenValue2 === "wolf") for (let sidesLR8 of sidesLR) for (let item of [-.342, .327]) index.child("wolfLeg", sidesLR8 * .264, .676, item, 0, .691 * sinFn(numericValue24 * 18 + (sidesLR8 * item > 0 ? piConst : 0)));
				if (chosenValue2 === "warden" || chosenValue2 === "titan") for (let sidesLR8 of sidesLR) index.child(chosenValue2 + "Leg", .324 * sidesLR8, .908, 0, 0, sidesLR8 * .61 * sinFn(numericValue24 * 14.81));
				if (chosenValue2 === "dragon") for (let sidesLR8 of sidesLR) {
					let chosenValue = talentTierResult3 >= 2 && !fallbackValue5 ? (sidesLR8 === 1 ? "plumeR" : "plumeL") + talentTierResult3 : sidesLR8 === 1 ? "wing" : "wingL";
					index.child(chosenValue, .086 * sidesLR8, .076, 0, 0, 0, sidesLR8 * (sinFn(numericValue24 * 5.811) * .598 - .052));
				}
				if (chosenValue2 === "chopper" || chosenValue2 === "wisp") for (let sidesLR8 of sidesLR) index.child("rotor", sidesLR8 * .958, .23, 0, numericValue24 * 41 * sidesLR8, 0, 0, .639);
			}
		}
		if (!fallbackValue5 && entry.petTeam.length < 3) for (let numericValue22 = 0; numericValue22 < entry.escorts; numericValue22++) {
			let chosenValue = numericValue22 % 2 ? -1 : 1, computedValue = numericValue22 >> 1;
			index.at(alphaValue ? "scout" : "drone-ally", entry.x + chosenValue * (1.78 + .84 * computedValue), 2.24 + .36 * computedValue + .13 * sinFn(numericValue24 * 4 + numericValue22), -1.66 - .43 * computedValue, .46, .46, .46, .16 * chosenValue, .15 * entry.petKick, bank * .081);
		}
		if (!fallbackValue5 && entry.petTeam.length < 3 && entry.synergies.swarm >= 2) for (let sidesLR8 of sidesLR) index.at(alphaValue ? "scout" : "drone-ally", entry.x + 1.66 * sidesLR8, 2.85 + sinFn(numericValue24 * 3 + sidesLR8) * .26, -1.28, .432, .432, .432, .21 * sidesLR8, 0, bank * .16);
	}
	function helperFunction112(index, entry, numericValue22, count, numericValue23, radius = false) {
		let chosenValue2 = entry.hit > 0 ? Math.sin(Math.PI * entry.hit / .081) : 0, kind = entry.kind, total2 = numericValue22 * 15.27 + entry.phase, lerpResult = lerp(entry.px, entry.x, count), total3 = lerp(entry.pd, entry.d, count) + chosenValue2 * (entry.elite ? .088 : .157), chosenValue3 = entry.cold ? 10148841 : entry.burn ? 16758639 : 16777215;
		if (kind === "node") {
			index.at("node", lerpResult, entry.y, -total3, 1.03, 1.03, 1.03, 0, 0, .061 * sinFn(numericValue22 * 5));
			return;
		}
		if (kind === "boss") {
			let fallbackValue = numericValue23 === 2 || numericValue23 === 4, chosenValue = fallbackValue ? entry.y - 2.04 : .14 * sinFn(numericValue22 * 2.91);
			if (index.origin(lerpResult, chosenValue, -total3, 1, -lerpResult * .038, .015 * sinFn(numericValue22 * 3.1) + chosenValue2 * .034, .022 * sinFn(numericValue22 * 2.6)), index.child("king" + numericValue23, 0, 0, 0, 0, 0, 0, 1, chosenValue3), entry.trait >= 11) {
				let item = [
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
				][entry.trait - 11];
				for (let sidesLR8 of sidesLR) index.child(item, sidesLR8 * 2.46, 3.31 + .25 * sinFn(numericValue22 * 3 + sidesLR8), -.34, .63 * sidesLR8, .18, sidesLR8 * .18, 1.31);
				index.child("sunShield", 0, 2.34, -1.1, 0, 0, numericValue22 * .91, 4.02);
			}
			if (numericValue23 === 0 || numericValue23 === 3) for (let sidesLR8 of sidesLR) index.child("claw", sidesLR8 * 2.561, 1.824 + .35 * sinFn(numericValue22 * 5 + sidesLR8), 1.48 + .36 * cosFn4(numericValue22 * 4 + sidesLR8), sidesLR8 * .202, .213 * sinFn(numericValue22 * 5 + sidesLR8), sidesLR8 * .23);
			index.child("powerRing", 0, 2.121, 1.708, 0, 0, numericValue22 * 2.35, .853 + .145 * sinFn(numericValue22 * 5));
			return;
		}
		if (kind === "cache") {
			index.at("cache", lerpResult, .16 + sinFn(numericValue22 * 3) * .089, -total3, 1, 1, 1, .16 * sinFn(numericValue22 * 2.9));
			return;
		}
		if (kind === "block") {
			index.at("block", lerpResult, 0, -total3);
			return;
		}
		if ((kind === "grunt" || kind === "skitter") && entry.trait < 8) {
			entry.trait && helperFunction92(index, entry, lerpResult, 0, total3, numericValue22);
			helperFunction106(index, lerpResult, -total3, total2, entry.dx, kind === "skitter" ? .76 : 1, chosenValue3);
			return;
		}
		if (entry.trait === 23 || entry.trait === 24) {
			let conditionFlag2 = entry.trait === 24, conditionFlag3 = entry.age < 1.18, computedValue = Math.max(0, (entry.age - .55) / .63), chosenValue = conditionFlag2 ? 1.59 : 1;
			index.origin(lerpResult, entry.y - (conditionFlag2 ? 1.36 : .84), -total3, chosenValue, conditionFlag3 ? -entry.phase * .79 * (1 - computedValue) : 0, conditionFlag3 ? -.41 : 0, conditionFlag3 ? entry.phase * (1 - computedValue) * 1.2 : 0);
			helperFunction110(index, total2, 1, true);
			index.child(conditionFlag2 ? "elite" : "grunt", 0, .65, 0, 0, 0, 0, 1, chosenValue3);
			!conditionFlag3 && conditionFlag2 && (index.at("ring", entry.base, .16, -total3, 1.43, 1, 1.43, 0, 0, 0, 16738868), index.at("spark", entry.base, 3.22, -total3, .37, .65, .37, 0, numericValue22 * 3, 0, 6810879));
			return;
		}
		if (entry.trait >= 8) {
			helperFunction90(index, entry, lerpResult, total3, numericValue22, chosenValue3);
			return;
		}
		let chosenValue = kind === "elite" ? 1.79 : kind === "tank" ? 1.31 : kind === "skitter" ? .894 : 1, chosenValue4 = kind === "drone" ? entry.y : kind === "skitter" ? .094 * absFn5(sinFn(total2)) : 0;
		entry.trait && helperFunction92(index, entry, lerpResult, chosenValue4, total3, numericValue22);
		index.origin(lerpResult, chosenValue4, -total3, chosenValue, .135 * entry.dx, .018 * sinFn(total2), .041 * sinFn(total2));
		kind === "skitter" || kind === "drone" ? index.child(kind, 0, 0, 0, 0, 0, 0, 1, chosenValue3) : (helperFunction110(index, total2, 1, true), index.child(kind, 0, .624 + .068 * absFn5(sinFn(total2)), 0, 0, .11 - .181 * entry.hit, 0, 1, chosenValue3));
	}
	var planeGeometry = new threeNamespace40(1, 1);
	function dataObjectHelper28(index) {
		let chosenValue = index ? "#ff8039" : "#ffda32", makeCanvasResult = makeCanvas(192, 120, (state) => {
			state.beginPath();
			state.lineJoin = "round";
			state.moveTo(9, 8);
			state.lineTo(183, 8);
			state.lineTo(170, 83);
			state.lineTo(120, 83);
			state.lineTo(96, 112);
			state.lineTo(72, 83);
			state.lineTo(22, 83);
			state.closePath();
			let createLinearGradientResult = state.createLinearGradient(0, 7, 0, 95);
			createLinearGradientResult.addColorStop(0, index ? "#fffabc" : "#fff2aa");
			createLinearGradientResult.addColorStop(.22, chosenValue);
			createLinearGradientResult.addColorStop(1, index ? "#f9981e" : "#ffae12");
			state.fillStyle = createLinearGradientResult;
			state.lineWidth = 10;
			state.strokeStyle = "#061328";
			state.stroke();
			state.fill();
			state.fillStyle = "#fff9";
			state.fillRect(18, 13, 155, 4);
			state.textAlign = "center";
			state.textBaseline = "middle";
			state.font = "1000 54px \"Microsoft YaHei\",\"PingFang SC\",sans-serif";
			state.lineWidth = 1.5;
			state.fillStyle = state.strokeStyle = "#081932";
			state.fillText(translate("我"), 96, 46, 137);
			state.strokeText(translate("我"), 96, 46, 137);
		}), makeCanvasResult2 = makeCanvas(160, 160, (state) => {
			function helperFunction47(alphaValue, options, colorValue = 0) {
				state.beginPath();
				state.arc(80, 80, alphaValue, 0, Math.PI * 2);
				colorValue ? (state.strokeStyle = options, state.lineWidth = colorValue, state.stroke()) : (state.fillStyle = options, state.fill());
			}
			helperFunction47(63, "#071121", 24);
			helperFunction47(63, chosenValue, 13);
			helperFunction47(53, index ? "#fb130a87" : "#ffb91133");
			helperFunction47(18, "#02132c");
			helperFunction47(12, "white");
		});
		return {
			label: makeCanvasResult,
			ring: makeCanvasResult2
		};
	}
	var GameClass48 = class {
		constructor(entry) {
			this.root = entry;
			this.language = currentLang;
			this.normal = dataObjectHelper28(false);
			this.alert = dataObjectHelper28(true);
			this.marks = [];
			this.index = 0;
			this.avoid = new GameClass37();
		}
		prime(prime) {
			this.index = 0;
			for (let primeItem of [
				this.normal.ring,
				this.normal.label,
				this.alert.ring,
				this.alert.label
			]) this.mark(prime, 0, 0, 0, 1, 1, 16777215, 5, primeItem);
		}
		mark(mark, mark2, mark3, mark4, mark5, mark6, mark7, mark8, mark9) {
			let mark10 = this.marks[this.index++];
			return mark10 || (mark10 = new threeNamespace24(planeGeometry, new threeNamespace21({
				transparent: true,
				depthTest: false,
				depthWrite: false,
				toneMapped: false,
				fog: false,
				side: threeNamespace3,
				forceSinglePass: true
			})), mark10.frustumCulled = false, this.root.add(mark10), this.marks.push(mark10)), mark10.visible = true, mark10.renderOrder = 500 + mark8, mark10.position.set(mark2, mark3, mark4), mark10.quaternion.copy(mark.quaternion), mark10.scale.set(mark5, mark6, 1), mark10.material.color.setHex(mark7), !!mark10.material.map != !!mark9 && (mark10.material.needsUpdate = true), mark10.material.map = mark9 || null, mark10;
		}
		draw(draw, draw2) {
			this.language !== currentLang && (this.normal.label.dispose(), this.normal.ring.dispose(), this.alert.label.dispose(), this.alert.ring.dispose(), this.normal = dataObjectHelper28(false), this.alert = dataObjectHelper28(true), this.language = currentLang);
			let avoid = this.avoid;
			avoid.scan(draw);
			this.index = 0;
			let position = draw2.position, drawComputedValue = Math.hypot(position.x - draw.x, position.y, position.z), clampedValue = clamp(Math.min(innerHeight / 800, innerWidth / 708), .75, 1.74), drawProduct = drawComputedValue * 2 * Math.tan(draw2.fov * Math.PI / 360) / innerHeight * clampedValue, drawFallbackValue = flagHelper4(draw) || avoid.first && (avoid.first.eta >= draw.invincible || avoid.first.kind === "zone" && draw.warning?.fatal), drawChosenValue = drawFallbackValue ? this.alert : this.normal, drawTotal = (draw.mech ? 4.19 : 4.02) + clamp(1 - innerWidth / innerHeight, 0, .7) * .83, drawComputedValue2 = Math.max(enemyRadius * 160 / 63, drawProduct * 17.5);
			(drawFallbackValue || draw.warning || draw.hazards.length || !draw.rail.on && (draw.soldiers > 0 || draw.modules.length)) && (this.mark(draw2, draw.x, .049, 0, drawComputedValue2, drawComputedValue2, 16777215, 6, drawChosenValue.ring), !draw.warning?.weapon && !draw.hazards.length && this.mark(draw2, draw.x, draw.rail.on ? Math.max(4.16, drawTotal) : drawTotal, 0, 43 * drawProduct, 26.8 * drawProduct, 16777215, 7, drawChosenValue.label));
			for (let drawIndex = this.index; drawIndex < this.marks.length; drawIndex++) this.marks[drawIndex].visible = false;
		}
	};
	var growthCurve = (growthCurve2) => growthCurve2 > 1 ? (growthCurve2 - 1) / (growthCurve2 + 3) : 0, handler74 = (index) => index ? 1.25 + .3 * growthCurve(index) : 1, handler75 = (index) => 1.21 + .23 * growthCurve(index), handler76 = (index) => index ? .74 - .18 * growthCurve(index) : 1, handler77 = (numericValue22, numericValue23) => Math.max(Math.ceil(.147 / numericValue23), Math.min(5 - Math.min(2, numericValue22 - 1), Math.ceil(.82 / numericValue23))), handler78 = (numericValue22) => .76 + .77 * growthCurve(numericValue22) + .09 * Math.sqrt(Math.min(64, numericValue22 - 1)), handler79 = (index) => 1 + .44 * growthCurve(index), handler80 = (index, entry) => (entry ? 1.42 : 1.14) * (1 - .35 * growthCurve(index)), handler81 = (numericValue22) => 1.17 + .22 * Math.min(6, numericValue22 - 1), handler82 = (numericValue22) => 1.42 + .15 * Math.min(6, numericValue22 - 1), handler83 = (numericValue22) => Math.min(5, 1 + numericValue22), handler84 = (index) => 1 + Math.min(5, index), handler85 = (numericValue22) => Math.min(.44, .15 + .04 * numericValue22), handler86 = (numericValue22) => Math.min(.32, .085 + .027 * numericValue22), handler87 = (numericValue22) => Math.min(.85, .47 + .07 * numericValue22), handler88 = (numericValue22) => Math.min(.52, .2 + .05 * numericValue22), handler89 = (numericValue22) => numericValue22 ? 2 + Math.min(3, numericValue22 - 1) : 0, handler90 = (index) => 2 + Math.ceil(Math.sqrt(index)), handler91 = (numericValue22) => 1 + +(numericValue22 >= 3) + +(numericValue22 >= 8), handler92 = (numericValue22) => 2 + Math.min(numericValue22 - 1, 4), items127 = [
		0,
		16759619,
		10149887,
		7533226,
		12684543,
		16749415
	], formatPercent = (percent) => Math.round(100 * percent) + "%";
	function gearRank(gearRank2, gearRank3) {
		return moduleById[gearRank3]?.slot !== "gun" ? gearRank2.rank(gearRank3) : gearRank3 !== gearRank2.load.gun ? gearRank2.modules.find((module) => module.id === gearRank3)?.rank ?? 0 : gearRank2.gunChosen ? Math.max(1, gearRank2.gearLevel.gun - 1 - gearRank2.modules.reduce((accumulator, gearRankItem) => accumulator + gearRankItem.rank, 0)) : 0;
	}
	function chosenHelper70(index, entry, numericValue22) {
		let entryIdentifier = entry.id;
		if (index.revision < 796 && (!index.choosing || index.revision !== 794)) return entry.note;
		if (entry.slot === "gun") return !index.gunChosen || index.load.gun === entryIdentifier ? numericValue22 > 1 ? "主枪伤害 +" + formatPercent(.32 * growthCurve(numericValue22)) : entry.note : "每 " + handler77(numericValue22, index.reload) + " 轮" + dataObject36[entryIdentifier] + " · " + formatPercent(handler78(numericValue22)) + " 威力";
		switch (entryIdentifier) {
			case "fire": return "燃烧 " + handler81(numericValue22).toFixed(2) + " 秒 · " + formatPercent(handler86(numericValue22)) + " 爆破";
			case "ice": return "减速 " + handler82(numericValue22).toFixed(2) + " 秒 · 易伤";
			case "spark": return formatPercent(handler85(numericValue22)) + " 连锁 " + handler83(numericValue22) + " 次";
			case "split": return formatPercent(handler87(numericValue22)) + " 分裂 · 伤害 " + formatPercent(.28 + .06 * Math.min(5, numericValue22));
			case "through": return "额外贯穿 " + handler84(numericValue22) + " 个目标";
			case "core": return formatPercent(handler88(numericValue22)) + " 暴击 · " + (2 + .4 * growthCurve(numericValue22)).toFixed(2) + " 倍";
			case "gunner": return "全军射速 +" + formatPercent(handler74(numericValue22) - 1);
			case "ranger": return "集火精英 · 增伤 " + formatPercent(handler75(numericValue22) - 1);
			case "medic": return "每两门补 " + handler90(numericValue22) + " 人，满编转训练";
			case "sapper": return "副武冷却 −" + formatPercent(1 - handler76(numericValue22)) + " · 穿甲弹";
			case "veteran": return "每次少损失至多 " + handler89(numericValue22) + " 人";
			case "plate": return numericValue22 > 1 ? "获得 2 盾 · 带盾重击减伤 +" + formatPercent(.14 * growthCurve(numericValue22)) : entry.note;
			case "aegis": return "每两门回复 " + handler91(numericValue22) + " 盾";
			case "dash": return "闪避反击 · " + (24 + 6 * numericValue22) + " 伤害";
			case "hive": return "挡伤补 " + handler92(numericValue22) + " 人，无兵时充能";
			case "reactor": return numericValue22 > 1 ? "挡伤反击 · 伤害 +" + formatPercent(.5 * growthCurve(numericValue22)) : "挡伤释放冲击波";
		}
		return entry.slot === "pet" || entry.slot === "side" ? entry.note + " · " + formatPercent(handler79(numericValue22)) + " 威力" : entry.note;
	}
	function chosenHelper70Helper(index, entry, numericValue22) {
		if (index.revision >= 796 && numericValue22 > 0) {
			let identifier = entry.id;
			if (entry.slot === "ammo") {
				if (identifier === "through" && numericValue22 >= 5) return "贯穿已满 · 弹伤↑";
				if (identifier === "ice" && numericValue22 >= 7) return "减速已满 · 弹伤↑";
				if (identifier === "fire" && numericValue22 >= 9) return "燃烧已满 · 弹伤↑";
				if (identifier === "spark" && numericValue22 >= 8) return "电链已满 · 弹伤↑";
				if (identifier === "split" && numericValue22 >= 6) return "分裂已满 · 弹伤↑";
				if (identifier === "core" && numericValue22 >= 7) return "暴击倍率↑ · 弹伤↑";
			}
			if (entry.slot === "troop" && index.soldiers === 24) return "满编 · 训练 +5";
			if (entry.slot === "suit" && index.armor >= 6) return "护甲已满 · 机甲增伤";
			if (entry.slot === "pet") return "伙伴增伤 · 出击强化";
			if (entry.slot === "side") return "副武增伤 · 火力强化";
		}
		return chosenHelper70(index, entry, numericValue22 + 1);
	}
