	/* ===== 模块 gpu/04-render-a.js：渲染：几何拼装、模型部件 ===== */
	var { min: minFn2, max: maxFn2, abs: math60, sign: math61 } = Math, buildSlotKeys = [
		"gun",
		"mech",
		"pet",
		"troop",
		"side",
		"support",
		"life"
	], items93 = [
		"主武器",
		"机甲",
		"召唤物",
		"士兵",
		"副武器",
		"支援",
		"生命"
	], items94 = [
		"点名齐射",
		"双拳合体",
		"云鳐骑兵",
		"先锋冲锋",
		"蜂群无人机",
		"空袭接力",
		"生命潮汐"
	];
	var items95 = [
		"夺取列车",
		"车顶攻防",
		"破盾决战"
	], items96 = [
		16765004,
		5950463,
		5308379,
		16757047,
		4186111,
		16748875,
		6946737
	], constantValue43 = 4778751, constantValue44 = 16761139, railActive = (railActive2) => railActive2.round >= 6 && railActive2.round <= 8 && railActive2.rail.on, constantValue45 = .55, constantValue46 = 1.18, constantValue47 = 6, numericValue24 = 6, constantValue48 = 4, constantValue49 = 90, numericValue22 = .44, numericValue23 = .77;
	var numericValue25 = .69;
	function helperFunction71(index) {
		railActive(index) && (index.info.zone = 1, index.info.map = sectorThemes[1]);
	}
	function index2Helper(index2, numericValue22, timeValue, numericValue23 = 1) {
		if (numericValue22 < 6 || numericValue22 > 8) return index2;
		let seededRngResult = seededRng(timeValue ^ Math.imul(numericValue22, 72931)), handler37 = (numericValue22) => Math.floor(seededRngResult() * numericValue22), bossAt = index2.bossAt, gates = index2.gates, items68 = [], items69 = [];
		for (let numericValue22 = 0; numericValue22 < gates.length - 1; numericValue22++) {
			let time = gates[numericValue22].time;
			gates[numericValue22 + 1].time - time > 9 && items68.push(time);
		}
		let chosenValue = numericValue22 === 8 ? 3 : numericValue22 === 6 ? constantValue47 : numericValue24, items70 = Array.from({ length: chosenValue }, (vCoord, numericValue22) => items68[Math.floor((items68.length - 2) * numericValue22 / (chosenValue - 1))]);
		numericValue22 === 7 && items69.push(...items70);
		let items71 = items68.filter((item) => !items70.includes(item)), items72 = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		];
		for (let difference = items72.length - 1; difference > 0; difference--) {
			let blueChannel = handler37(difference + 1);
			[items72[difference], items72[blueChannel]] = [items72[blueChannel], items72[difference]];
		}
		let handler38 = (vCoord, blueChannel) => {
			[items72[vCoord], items72[blueChannel]] = [items72[blueChannel], items72[vCoord]];
		}, minFn2Result = minFn2(6, items71.length);
		items72.slice(0, minFn2Result).some((item) => item <= 2) || handler38(0, items72.indexOf(0));
		items72.slice(0, 2).some((item) => item === 3 || item === 6) || handler38(1, items72.findIndex((item) => item === 3 || item === 6));
		index2.incidents = [];
		for (let numericValue22 = 0; numericValue22 < minFn2Result; numericValue22++) {
			let computedValue = Math.floor(numericValue22 * items71.length / minFn2Result), computedValue2 = Math.floor((numericValue22 + 1) * items71.length / minFn2Result), item = items71[computedValue + handler37(computedValue2 - computedValue)], item2 = items72[numericValue22], total2 = item + 1.49 + seededRngResult() * .29, fallbackValue = item2 === 3 || item2 === 6, product3 = (seededRngResult() < .5 ? 1 : -1) * (fallbackValue ? 3.75 : 3.08);
			index2.incidents.push({
				time: total2,
				kind: item2,
				x: product3,
				left: item2 === 6 ? 1 : 0,
				end: total2 + (item2 === 3 ? 4.36 : item2 === 6 ? 3.72 : 5.77)
			});
		}
		let handler39 = (vCoord) => !index2.incidents.some((incident) => vCoord > incident.time - 2.15 && vCoord < incident.time + 7.16) && !items70.some((item) => vCoord > item - .64 && vCoord < item + 8.48);
		index2.raids = index2.raids.filter((raid) => handler39(raid) && raid > 6 && raid < bossAt - 6);
		index2.invader = -1;
		let items73 = [], items74 = [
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
		for (let queue of index2.queue) {
			let clampedValue = clamp(queue.t / bossAt, 0, 1);
			if (bossAt - queue.t < 1.1) continue;
			if (queue.kind === "block") {
				handler39(queue.t) && seededRngResult() < .52 && items73.push(queue);
				continue;
			}
			let fallbackValue = queue.kind === "elite" || queue.kind === "cache";
			if (!fallbackValue && seededRngResult() > (queue.drop ? .9 : numericValue22 === 6 ? .68 : numericValue22 === 7 ? .59 : .61)) continue;
			let total2 = 1 + .28 * Math.sin(clampedValue * Math.PI * 7.5), product3 = (numericValue22 === 6 ? 42 : numericValue22 === 7 ? 55 : 64) * (1 + clampedValue * .8) * total2, chosenValue = queue.kind === "elite" ? 6.1 : queue.kind === "tank" ? 2.44 : queue.kind === "guard" ? 1.42 : queue.kind === "skitter" ? .75 : 1;
			if (queue.hp = Math.ceil(product3 * chosenValue * (.9 + .2 * seededRngResult())), queue.aggressive = queue.aggressive && handler39(queue.t) && seededRngResult() < (numericValue22 === 7 ? .64 : .52), !fallbackValue && queue.kind !== "guard" && seededRngResult() < .117) {
				let item = items74[handler37(items74.length)];
				queue.trait = item;
				queue.kind = item === 3 || item === 4 || item === 10 ? "drone" : item === 1 || item === 6 ? "guard" : item === 2 || item === 7 || item === 9 ? "tank" : item === 5 || item === 8 ? "skitter" : "grunt";
				queue.pattern = item === 6 ? 5 : queue.kind === "drone" ? 3 : queue.kind === "skitter" ? 2 : 0;
			}
			items73.push(queue);
		}
		for (let incident of index2.incidents) {
			if (incident.kind !== 4 && incident.kind !== 5) continue;
			let conditionFlag2 = incident.kind === 5, localValue15 = math61(incident.x);
			for (let numericValue23 = 0; numericValue23 < 3; numericValue23++) for (let numericValue22 = 0; numericValue22 < (conditionFlag2 ? 5 : 3); numericValue22++) {
				let chosenValue = conditionFlag2 ? localValue15 * (numericValue22 * 2.28 - 4.56) : localValue15 * (numericValue23 % 2 ? -1 : 1) * (1.35 + numericValue22 * 1.87);
				items73.push({
					t: incident.time + .14 + numericValue23 * 1.22 + numericValue22 * .098,
					x: chosenValue,
					d: 22.7,
					speed: conditionFlag2 ? 9.74 : 7.92,
					hp: conditionFlag2 ? 93 : 221,
					kind: conditionFlag2 ? "drone" : "tank",
					trait: conditionFlag2 ? 10 : numericValue22 === 0 ? 1 : 9,
					pattern: conditionFlag2 ? 3 : 0,
					aggressive: numericValue22 === 0,
					phase: seededRngResult() * 6.28,
					drop: true
				});
			}
		}
		if (numericValue22 === 7) {
			let items68 = gates.slice(1, -1).filter((item, index) => gates[index + 2].time - item.time < 8 && handler39(item.time + .34) && !index2.raids.some((raid) => math60(item.time - raid) < 3.7));
			for (let numericValue22 = 0; numericValue22 < items68.length; numericValue22 += 2) items69.push(items68[numericValue22 + handler37(minFn2(2, items68.length - numericValue22))].time);
			let chosenValue2 = seededRngResult() < .5 ? -1 : 1;
			for (let item of items69.sort((leftItem, rightItem) => leftItem - rightItem)) {
				let includesResult = items70.includes(item), chosenValue = includesResult ? 6 + handler37(3) : 2 + handler37(2), total2 = item + .34 + (includesResult ? seededRngResult() * .64 : 0);
				for (let numericValue22 = 0; numericValue22 < chosenValue; numericValue22++) {
					let chosenValue = numericValue22 % 3 === 0 ? chosenValue2 : -chosenValue2;
					items73.push({
						t: total2 + numericValue22 * (includesResult ? .566 : .293),
						x: chosenValue * (1.34 + seededRngResult() * 3.44),
						d: 7.8 + seededRngResult() * 3.1,
						hp: 88 + handler37(61),
						kind: "grunt",
						trait: 23,
						speed: 5.2 + seededRngResult(),
						pattern: 0,
						phase: chosenValue,
						aggressive: false
					});
				}
				includesResult && items73.push({
					t: total2 + .87,
					x: chosenValue2 * (3.28 + .71 * seededRngResult()),
					d: 8.24,
					hp: Math.round(493 + item * 3.75),
					kind: "elite",
					trait: 24,
					speed: 0,
					pattern: 0,
					phase: chosenValue2,
					aggressive: false
				});
				chosenValue2 = seededRngResult() < .74 ? -chosenValue2 : chosenValue2;
			}
		}
		index2.queue = items73.sort((leftItem, rightItem) => leftItem.t - rightItem.t);
		for (let queue of index2.queue) queue.kind !== "block" && (queue.hp = Math.ceil(queue.hp * numericValue23));
		return index2.lockStops = items70, index2;
	}
	var items97 = [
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
	function helperFunction72(index, entry) {
		let point = index.rail.points[entry], conditionFlag2 = point >= 7;
		switch (entry) {
			case 0: return point % 2 && index.rate < 240 ? makeEffect("rate", "+", minFn2(conditionFlag2 ? 10 : 25, 240 - index.rate)) : conditionFlag2 && point % 4 === 1 && index.reach < 12 ? makeEffect("reach", "+", 1) : makeEffect("force", "+", conditionFlag2 ? 17 : 35);
			case 1: return point % 2 ? makeEffect("shell", "+", 1) : moduleById.plate;
			case 2: return point % 2 ? makeEffect("companion", "+", 1) : moduleById.wolf;
			case 3: return conditionFlag2 && point % 5 === 0 && index.squadRounds < 4 ? makeEffect("squadRounds", "+", 1) : point % 2 ? makeEffect("squadPower", "+", conditionFlag2 ? 18 : 35) : makeEffect("men", "+", conditionFlag2 ? 6 : 12);
			case 4: return point % 2 ? makeEffect("mount", "+", 1) : moduleById.orbit;
			case 5: return makeEffect("supply", "+", 1);
			default: return makeEffect("maxHP", "+", conditionFlag2 ? 14 : 32);
		}
	}
	function chosenHelper66(index) {
		let rail = index.rail, remainder = (index.seed % 7 + index.passed * 2 + (index.round - 6) * 3) % 7, chosenValue = rail.mode >= 0 ? rail.mode : rail.last >= 0 ? rail.last : index.mastery.total ? buildSlotKeys.indexOf(index.mastery.main) : -1, seededRngResult = seededRng(index.seed ^ Math.imul(index.round, 493651) ^ Math.imul(index.passed, 23719)), fallbackValue = rail.mode >= 0 && rail.power === 3, chosenValue2 = chosenValue >= 0 && (!fallbackValue || seededRngResult() < .54) ? chosenValue : remainder, options = index.mastery.sub, chosenValue3 = options && seededRngResult() < .39 ? buildSlotKeys.indexOf(options) : index.passed < 3 && rail.mode < 0 ? (remainder + 1) % 7 : Math.floor(seededRngResult() * 7);
		chosenValue3 === chosenValue2 && (chosenValue3 = (chosenValue2 + 1 + Math.floor(seededRngResult() * 6)) % 7);
		let lengthValue = helperFunction72(index, chosenValue2), height = helperFunction72(index, chosenValue3);
		return (index.passed < 3 && rail.mode < 0 ? index.passed === 1 : seededRngResult() < .5) ? [height, lengthValue] : [lengthValue, height];
	}
	function itemsHelper11(index2) {
		let rail = index2.rail, items68 = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		], remainder = (index2.seed + index2.round + index2.rerolls * 3) % 7, handler37 = (numericValue22) => rail.points[numericValue22] * 8 + +(numericValue22 === rail.last) * 2 + +(rail.mode === numericValue22) * 55 + (numericValue22 + 7 - remainder) % 7;
		return items68.sort((leftItem, rightItem) => handler37(rightItem) - handler37(leftItem)), [
			items68[0],
			items68[1 + index2.rerolls % 2],
			rail.mode < 0 && rail.points[items68[2]] > 0 && !index2.rerolls ? items68[2] : items68[3 + index2.rerolls % 4]
		].map((item, index) => {
			if (index === 2 && index2.soldiers >= 2 && !index2.skill("flankLine") && !index2.rerolls && index2.round !== 7) return "flankLine";
			let chosenValue = item === 3 && !index2.soldiers ? ["moreTeam"] : items97[item], chosenValue2 = index2.levels[buildSlotKeys[item]] === 0 ? 0 : 1;
			for (let numericValue22 = 0; numericValue22 < chosenValue.length; numericValue22++) {
				let item = chosenValue[(chosenValue2 + index2.rerolls + numericValue22) % chosenValue.length], talentByKey2 = talentByKey[item];
				if (!talentByKey2) throw Error("Unknown reward");
				let stat = talentByKey2.stat;
				if (!(stat && stat !== "men" && (stat === "hp" ? index2.hp >= index2.maxHP : index2[stat] >= statCaps[stat])) && !(stat === "reach" && index2.engagement >= 28) && !(talentByKey2.tiers && index2.skill(item) >= talentByKey2.tiers.length)) return item;
			}
			return chosenValue[0];
		});
	}
	var GameClass42 = class {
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
		perk(perk, perk2) {
			let indexOfResult = buildSlotKeys.indexOf(perk), perkTotal = this.points[indexOfResult] + perk2;
			return this.mode >= 0 ? this.mode === indexOfResult ? this.power < 3 ? "强化 " + items94[indexOfResult] + " · " + Math.min(7, perkTotal) + "/7" : "专精满级" : "保留 " + items94[this.mode] : perkTotal >= 3 ? "觉醒 " + items94[indexOfResult] : items93[indexOfResult] + " " + perkTotal + "/3 · " + items94[indexOfResult];
		}
		reward(reward, reward2, reward3) {
			if (!this.on) return;
			let indexOfResult = buildSlotKeys.indexOf(reward2);
			indexOfResult < 0 || (this.last = indexOfResult, this.points[indexOfResult] += reward3, this.mode < 0 && this.points[indexOfResult] >= 3 ? (this.mode = indexOfResult, this.resetSkill(reward.x), this.shine = 3.4, this.insight = indexOfResult, this.cue(reward, 4), reward.fx("shock", reward.x, 2, .25, 2.7, items96[indexOfResult])) : this.mode === indexOfResult && (this.shine = 2, this.insight = indexOfResult));
		}
		resetSkill(skill) {
			this.side = math60(skill) > 1.12 ? math61(skill) : 0;
			this.lastX = skill;
			this.origin = skill;
			this.aim = this.lock = this.mark = this.cool = this.cast = this.distance = this.still = 0;
			this.turn = 0;
			this.intro = 2;
		}
		stage(stage) {
			this.open = false;
			this.unlock = this.relays = this.hold = this.centered = this.coast = this.retry = 0;
			this.lastStand = this.wave = this.atKills = 0;
			this.lockHits = this.phase = this.charge = this.window = this.flight = 0;
			this.smashes = stage.round > 8 ? 3 : 0;
			this.guard = this.ram = false;
			this.lockAt = -5;
			this.impact = -3;
			this.shot = -3;
			this.nextSquad = 0;
			this.nextLock = 3.56;
			this.relayAt = 5.06;
			this.deck = stage.round === 8 || stage.round === 7 && stage.choosing ? 1 : 0;
			this.boarding = 0;
			this.arrival = 0;
			this.startX = 0;
			this.resetSkill(stage.x);
		}
		approach(approach) {
			if (!this.on || approach.round !== 7 || this.deck === 1 || approach.choosing) return false;
			if (this.arrival += simStep, !this.boarding) {
				if (approach.x < 4.06 || this.arrival < .18) return true;
				this.boarding = simStep;
				this.startX = approach.x;
				approach.steer.stop();
				this.cue(approach, 1);
			}
			this.boarding += simStep;
			let minFn2Result = minFn2(1, this.boarding / 1.15);
			this.deck = minFn2Result * minFn2Result * (3 - 2 * minFn2Result);
			let approachTotal = (1 - this.deck) * this.startX + 1.92 * Math.sin(minFn2Result * Math.PI);
			return approach.steer.x = approach.steer.target = approachTotal, approach.steer.v = 0, this.deck === 1 && (approach.steer.stop(), this.resetSkill(0), approach.fx("loot", 0, 3, 1, 1, constantValue43, "登车成功")), true;
		}
		shootLock(shootLock) {
			return shootLock.round !== 6 || this.locks >= constantValue47 || !this.open || this.guard || shootLock.gate || shootLock.warning || shootLock.x < 1.92 || shootLock.t - this.lockAt < 1.28 ? false : (this.shot = shootLock.t, this.lockHits += minFn2(2, 1 + Math.floor((shootLock.rounds - 1) / 4) + +(shootLock.levels.gun >= 4)), this.lockHits >= this.quota && (this.lockHits = 0, this.locks++, this.lockAt = shootLock.t, this.cue(shootLock, 3), this.open = false, shootLock.fx("shock", 6.19, 4.36, 3.41, 1.51, constantValue44), this.nextLock = maxFn2(shootLock.t + 2.65, (shootLock.route.lockStops?.[this.locks] ?? 0) + .16), this.locks === constantValue47 && (this.cue(shootLock, 4), shootLock.charge(100), shootLock.overdrive = maxFn2(6, shootLock.overdrive), shootLock.fx("rank", shootLock.x, 3, 1, 1, constantValue44, "列车到手 · 护送突围"))), true);
		}
		steal(steal) {
			if (!(this.locks >= constantValue47) && (!this.open && !this.guard && steal.t >= this.nextLock && !steal.warning && !steal.incident && !steal.gate && (this.guard = true, this.unlock = 0, this.guardX = -(2.45 + (steal.seed + this.locks * 23) % 5 * .57), steal.railEnemy(21, this.guardX, 17, Math.round((733 + this.locks * 247) * this.strength)), this.locks >= 1 && steal.railEnemy(22, 2.95, 18, Math.round(537 * this.strength)), this.locks > 2 && steal.railEnemy(22, -1.18, 15, Math.round(763 * this.strength)), this.cue(steal, 3), steal.fx("rank", this.guardX, 6, 1, 1, constantValue44, "左翼护锁车 · 对准破盾")), this.guard)) {
				let foundItem = steal.enemies.find((enemy) => enemy.trait === 21 && enemy.hp > 0);
				if (!foundItem) return;
				if (this.guardX = foundItem.x, !steal.warning && math60(steal.x - foundItem.x) < 1.51 && foundItem.age > .48) {
					let unlock = this.unlock;
					this.unlock = minFn2(1, unlock + simStep / (.67 + this.locks * .091));
					unlock < 1 && this.unlock === 1 && steal.fx("shock", foundItem.x, foundItem.d, 1.52, 2.15, constantValue43);
				}
			}
		}
		killed(killed, killed2) {
			killed2.trait === 21 && (this.guard = false, this.open = true, this.cue(killed, 3), killed.charge(21), killed.fx("loot", killed2.x, killed2.d, 1.4, 1, constantValue44, "干扰解除 · 右移拆锁"));
			killed2.trait === 24 && (this.rescued++, this.cells = minFn2(numericValue24, this.cells + 1), killed.charge(18), killed.addArmor(1), killed.overdrive = maxFn2(killed.overdrive, 2.4), killed.fx("loot", killed2.x, killed2.d, 1.44, 1, constantValue43, "保住电芯 " + this.cells + "/" + numericValue24), this.cue(killed, 2));
		}
		switchTrack(switchTrack) {
			if (this.relays >= 3 || switchTrack.t < this.relayAt || switchTrack.warning || switchTrack.incident || switchTrack.gate) return;
			let relayX = this.relayX;
			math60(switchTrack.x - relayX) < 1.13 ? this.hold = minFn2(1, this.hold + simStep / .94) : this.hold = maxFn2(0, this.hold - simStep * .45);
			this.hold >= 1 && (this.relays++, this.hold = 0, this.cue(switchTrack, 6), this.relayAt = maxFn2(switchTrack.t + 2, (switchTrack.route.lockStops?.[this.relays] ?? 1 / 0) + .5), switchTrack.overdrive = maxFn2(switchTrack.overdrive, 3), switchTrack.charge(20), switchTrack.fx("loot", relayX, 1, 1, 1, constantValue43, "牵引道岔 " + this.relays + "/3"));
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
		duel(duel) {
			if (!(!duel.boss || !duel.nodes || duel.boss.age < .7)) {
				if (this.flight > 0) {
					if (this.flight = maxFn2(0, this.flight - simStep), !this.flight) {
						let foundItem = duel.enemies.find((enemy) => enemy.kind === "node" && enemy.hp > 0);
						if (!foundItem || (this.ram = true, duel.hit(foundItem, foundItem.max * 80, false), this.ram = false, foundItem.hp > 0)) return;
						this.smashes++;
						this.impact = duel.t;
						this.cue(duel, 5);
						duel.fx("shock", foundItem.x, foundItem.d, 2, 3.25, constantValue44);
						this.centered = 0;
						this.coast = 0;
						duel.overdrive = maxFn2(4, duel.overdrive);
						duel.bossWait = maxFn2(1.34, duel.bossWait);
						duel.nodes || (duel.breach = 6, duel.hit(duel.boss, duel.boss.max * (.076 + .029 * this.cells), false));
					}
					return;
				}
				if (!(duel.t - this.impact < numericValue23 || duel.warning)) if (this.window > 0) {
					if (this.smashes && this.centered < 1) math60(duel.x) < 1.62 && (this.centered = minFn2(1, this.centered + simStep / (this.smashes === 1 ? .15 : .22)));
					else if (math60(duel.x - this.releaseX) < 1.73) {
						this.window = 0;
						this.charge = 0;
						this.flight = numericValue25;
						this.cue(duel, 8);
						duel.bossWait = maxFn2(2.18, duel.bossWait);
						return;
					}
					this.window = maxFn2(0, this.window - simStep);
					this.window || (this.charge = 0, this.centered = 0, this.coast = 0);
				} else {
					if (this.smashes === 2 && this.coast < 1) {
						math60(duel.x + 1.64) < 1.38 && (this.coast = minFn2(1, this.coast + simStep / .2));
						return;
					}
					math60(duel.x - this.driveX) < 1.73 ? this.charge = minFn2(numericValue22, this.charge + simStep) : this.charge = maxFn2(0, this.charge - simStep * .43);
					this.charge >= numericValue22 && (this.window = this.windowTime, this.cue(duel, 2));
				}
			}
		}
		get anchorX() {
			return this.window ? this.smashes && this.centered < 1 ? 0 : this.releaseX : this.smashes === 2 && this.coast < 1 ? -1.64 : this.driveX;
		}
		finishRoad(finishRoad) {
			if (finishRoad.boss || this.ready || (finishRoad.round === 6 && this.steal(finishRoad), finishRoad.round === 8 && this.switchTrack(finishRoad), finishRoad.t < finishRoad.route.bossAt - 1.2 || finishRoad.passed < finishRoad.route.gates.length)) return;
			if (finishRoad.round === 7 && this.cells < constantValue48 && finishRoad.t >= this.retry && !finishRoad.enemies.some((enemy) => enemy.trait === 24 && enemy.hp > 0) && (this.retry = finishRoad.t + 6.7, finishRoad.railEnemy(24, this.lost % 2 ? 3.8 : -3.8, 8, Math.round(565 * this.strength))), (finishRoad.round === 6 ? this.locks >= constantValue47 : finishRoad.round === 7 ? this.cells >= constantValue48 : this.relays === 3) && !this.docking && (this.phase = 2, this.lastStand = finishRoad.t, this.atKills = finishRoad.kills, this.nextSquad = 0, this.wave = 0, finishRoad.fx("rank", finishRoad.x, 3, 1, 1, constantValue44, "最后防线 · 清剿援军")), this.docking && this.wave >= 9 && finishRoad.t - this.lastStand >= 30 && finishRoad.kills - this.atKills >= constantValue49 && !finishRoad.warning) {
				this.phase = 3;
				return;
			}
			if (finishRoad.t >= this.nextSquad && finishRoad.enemies.length < 44) {
				let counterValue = this.wave++, finishRoadChosenValue = counterValue % 2 ? 1 : -1;
				this.docking && counterValue % 3 === 1 && !finishRoad.warning && helperFunction69(finishRoad, {
					time: finishRoad.t,
					kind: (finishRoad.round + counterValue + finishRoad.seed) % 3,
					flip: finishRoadChosenValue,
					beats: counterValue > 3 ? 2 : 1
				});
				this.nextSquad = finishRoad.t + (this.docking ? 3.31 : 3.72);
				let finishRoadChosenValue2 = this.docking ? 22 : 10;
				for (let finishRoadNumericValue = 0; finishRoadNumericValue < finishRoadChosenValue2; finishRoadNumericValue++) {
					let finishRoadProduct = (finishRoadNumericValue % 7 - 3) * 1.62;
					finishRoad.railEnemy(0, finishRoadProduct * finishRoadChosenValue, 20 + Math.floor(finishRoadNumericValue / 7) * 3.7 + .42 * math60(finishRoadProduct), Math.ceil((76 + counterValue % 5 * 23) * this.strength));
				}
				counterValue % 3 === 2 && finishRoad.railEnemy(22, finishRoadChosenValue * 3.17, 17, Math.round(1490 * this.strength));
			}
		}
		tick(tick) {
			tick.live && (this.shine = maxFn2(0, this.shine - simStep), this.intro = maxFn2(0, this.intro - simStep), this.cool = maxFn2(0, this.cool - simStep), this.cast = maxFn2(0, this.cast - simStep), this.on && this.finishRoad(tick), this.on && tick.round === 8 && this.duel(tick), !(this.mode < 0 || this.mode === 3 && !tick.soldiers || !tick.live) && (this.mode === 0 ? this.focus(tick) : this.mode === 1 ? this.punch(tick) : this.mode === 2 ? this.ride(tick) : this.automatic(tick)));
		}
		automatic(automatic) {
			if (this.cool || !automatic.live) return;
			let bestResult = this.best(automatic, 12);
			if (!bestResult) return;
			let mode = this.mode, automaticProduct = (1 + .28 * (this.power - 1)) * automatic.mastery.strength[buildSlotKeys[mode]];
			if (this.fired++, this.cast = mode === 3 ? .84 : mode === 4 ? .55 : 1.1, this.cool = (mode === 3 ? 3.1 : mode === 4 ? 1.58 : mode === 5 ? 5.4 : 6) - .11 * this.power, this.strikeX = bestResult.x, this.strikeD = bestResult.d, this.cue(automatic, mode === 3 ? 8 : mode === 4 ? 6 : mode === 5 ? 9 : 2), mode === 3) {
				for (let enemy of automatic.enemies) enemy.hp > 0 && enemy.d > 0 && enemy.d < 23 && math60(enemy.x - automatic.x) < 3.65 && automatic.hit(enemy, automaticProduct * (68 + automatic.soldiers * 6), false);
				automatic.boss && math60(automatic.boss.x - automatic.x) < 3.9 && automatic.hit(automatic.boss, 340 * automaticProduct, false);
			} else if (mode === 4) automatic.hit(bestResult, 172 * automaticProduct, false), automatic.chain(bestResult, 75 * automaticProduct, 3);
			else if (mode === 5) {
				for (let enemy of automatic.enemies) enemy.hp > 0 && enemy.d > 0 && enemy.d < 24 && automatic.hit(enemy, automaticProduct * 248, false);
				automatic.boss && automatic.hit(automatic.boss, automaticProduct * 532, false);
				for (let automaticItem of [-3, 3]) automatic.fx("shock", automaticItem, 12, .52, 2.36, constantValue44);
			} else {
				automatic.hp === automatic.maxHP ? automatic.addArmor(1) : automatic.heal(Math.ceil(automatic.maxHP * .067 * automaticProduct));
				for (let enemy of automatic.enemies) enemy.hp > 0 && enemy.d > 0 && enemy.d < 13 && automatic.hit(enemy, automatic.maxHP * .81 * automaticProduct, false);
				automatic.boss && automatic.hit(automatic.boss, automatic.maxHP * .9 * automaticProduct, false);
				automatic.fx("shock", automatic.x, 3, .3, 2.2, 5898164);
			}
		}
		cue(entry, timeValue) {
			entry.fx("rail", entry.x, 6, 1, timeValue, items96[this.mode]);
		}
		best(best, best2) {
			let count, bestConstantValue = 1e4;
			for (let bestComputedValue = -1; bestComputedValue < best.enemies.length; bestComputedValue++) {
				let bestChosenValue = bestComputedValue < 0 ? best.boss : best.enemies[bestComputedValue];
				if (!bestChosenValue || bestChosenValue.hp <= 0 || bestChosenValue.kind === "block" || bestChosenValue.d < 1 || bestChosenValue.d > 23 || math60(best.x - bestChosenValue.x) > best2) continue;
				let bestDifference = math60(best.x - bestChosenValue.x) + bestChosenValue.d * .035 - (bestChosenValue.kind === "node" ? 7 : bestChosenValue.elite ? 4 : bestChosenValue.kind === "tank" ? 1 : 0);
				bestDifference < bestConstantValue && (bestConstantValue = bestDifference, count = bestChosenValue);
			}
			return count;
		}
		focus(focus) {
			if (this.lock > 0) {
				this.lock = maxFn2(0, this.lock - simStep);
				let foundItem = this.find(focus);
				if (foundItem && (this.focusX = foundItem.x, this.focusD = foundItem.d), this.cast <= 0 && this.lock > 0) if (this.cast = .26, foundItem) focus.hit(foundItem, 30 * focus.power * focus.mastery.strength.gun + focus.soldiers * 2, false);
				else for (let enemy of focus.enemies) enemy.hp > 0 && enemy.d > 0 && math60(enemy.x - this.focusX) < 1.64 && focus.hit(enemy, 14 * focus.power * focus.mastery.strength.gun, false);
				return;
			}
			if (this.cool > 0) return;
			let bestResult = this.best(focus, 2.12);
			if (!bestResult) {
				this.aim = 0;
				return;
			}
			this.mark !== bestResult.id && (this.mark = bestResult.id, this.aim = Math.min(this.aim, .29));
			this.focusX = bestResult.x;
			this.focusD = bestResult.d;
			this.aim = minFn2(.45, this.aim + simStep);
			this.aim >= .45 && math60(focus.x - this.focusX) < 1.96 && (this.origin = focus.x, this.lock = 2, this.cool = 2.76 - .21 * (this.power - 1), this.fired++, this.aim = 0, this.cast = .02, this.cue(focus, 6));
		}
		find(find) {
			if (this.lock) return find.boss?.id === this.mark && find.boss.hp > 0 ? find.boss : find.enemies.find((enemy) => enemy.id === this.mark && enemy.hp > 0 && enemy.d > .4);
		}
		punch(punch) {
			let punchTimeValue = math60(punch.x - this.lastX);
			if (this.lastX = punch.x, this.cast > 0) {
				if (this.turn === 0 && this.cast <= .74) {
					this.turn = 1;
					this.cue(punch, 7);
					let strikeX = this.strikeX, strikeD = this.strikeD;
					for (let enemy of punch.enemies) if (!(enemy.hp <= 0 || enemy.d < .1 || math60(enemy.x - strikeX) > 4.35 || math60(enemy.d - strikeD) > 6.9)) {
						if (enemy.kind === "block") {
							enemy.hp = 0;
							continue;
						}
						punch.hit(enemy, (160 + punch.soldiers * 12) * punch.power * punch.mastery.strength.mech, false);
					}
					punch.boss && math60(punch.boss.d - strikeD) < 7.3 && punch.hit(punch.boss, (300 + punch.soldiers * 14) * punch.power * punch.mastery.strength.mech, false);
					punch.fx("shock", strikeX, strikeD, .45, 3.25, constantValue44);
				}
				return;
			}
			if (!this.cool && (this.distance += punchTimeValue, this.still = math60(punch.steer.v) < 1.85 ? this.still + simStep : 0, this.distance >= 1.4 && this.still >= .4)) {
				let bestResult = this.best(punch, 4);
				this.strikeX = clamp(bestResult?.x ?? punch.x, -4.2, 4.2);
				this.strikeD = clamp((bestResult?.d ?? 10) - (bestResult?.speed || 0) * .44, 5.6, 14.5);
				this.cast = 1.64;
				this.turn = 0;
				this.cool = 2.26 - .19 * (this.power - 1);
				this.still = this.distance = 0;
				this.fired++;
				this.cue(punch, 8);
			}
		}
		ride(ride) {
			let rideChosenValue = math60(ride.x) > 1.32 ? math61(ride.x) : 0;
			rideChosenValue && (this.side && rideChosenValue !== this.side && !this.cool && (this.cast = 2.48, this.cool = 2.88 - .19 * (this.power - 1), this.from = this.side, this.turn = 0, this.fired++, this.cue(ride, 9)), this.side = rideChosenValue);
		}
		dive(dive) {
			if (this.mode !== 2 || !this.cast) return;
			let diveDifference = 2.48 - this.cast;
			if (this.turn < 3 && diveDifference >= .55 + this.turn * .49) {
				let diveProduct = this.from * [
					3.62,
					1.1,
					-2.8
				][this.turn++];
				for (let enemy of dive.enemies) enemy.hp > 0 && enemy.d > 0 && enemy.d < 25 && math60(enemy.x - diveProduct) < 2.7 && dive.hit(enemy, dive.power * dive.mastery.strength.pet * (67 + 5.1 * dive.soldiers) * (enemy.elite ? 1.6 : 1), false);
				dive.boss && math60(dive.boss.x - diveProduct) < 4 && dive.hit(dive.boss, dive.power * dive.mastery.strength.pet * (125 + dive.soldiers * 8), false);
				dive.fx("shock", diveProduct, 12, .68, 1.8, 3211231);
			}
		}
	};
	var { cos: math62, sin: math63, PI: math64 } = Math, numericValue26 = 13.62, numericValue27 = 1.61, numericValue28 = 3.68;
	function chosenHelper67(index) {
		return !index.rail.on || index.round !== 7 ? index.round === 8 ? 1 : 0 : index.rail.boarding ? smoothstepUi((index.rail.boarding + index.t) / 4.4) : index.rail.deck === 1 ? 1 : 0;
	}
	function productHelper9(numericValue22) {
		let clampedValue = clamp((numericValue22 - .16) / .84, 0, 1);
		return clampedValue * clampedValue;
	}
	function helperFunction73(index, entry = false) {
		let rail = index.rail, indexTimeValue = index.t;
		if (!(!rail.on || index.round > 8 || index.end)) {
			if (index.round === 6 || index.round === 7) {
				let railTransitionResult = railTransition(index), difference = indexTimeValue - rail.lockAt, chosenValue = difference < 1.24 ? Math.sin(math64 * difference / 1.24) : 0, total2 = (entry ? 14.6 : 1.54) + .62 * math63(indexTimeValue * 1.1) + 20 * (1 - smoothstepUi(indexTimeValue / 2.14)) + chosenValue * .75;
				return {
					x: (entry ? 8.24 : 9.36) * (1 - railTransitionResult) + numericValue26 * (railTransitionResult - rail.deck),
					d: total2 * (1 - railTransitionResult) + 41.52 * railTransitionResult,
					yaw: 0,
					owned: rail.locks === 6
				};
			}
			if (!(index.chest || !index.boss) && index.round === 8) {
				let difference = indexTimeValue - rail.impact, fallbackValue = difference >= 0 && difference < numericValue23;
				if (rail.smashes >= 3 && !fallbackValue) return;
				let chosenValue = fallbackValue ? rail.smashes % 2 ? -1 : 1 : rail.pull, chosenValue2 = fallbackValue ? 1 : rail.flight > 0 ? smoothstepUi(1 - rail.flight / numericValue25) : 0, chosenValue3 = fallbackValue ? smoothstepUi(difference / numericValue23) : 0, difference2 = 13.4 - 5.65 * clamp(rail.charge / numericValue22, 0, 1), fallbackValue2 = index.boss?.x ?? 0;
				return {
					x: chosenValue * 8.48 * (1 - chosenValue2) + chosenValue2 * (fallbackValue2 + chosenValue * 3.4) - chosenValue * chosenValue3 * 16,
					d: difference2 + (15 - difference2) * chosenValue2 + chosenValue3 * 21,
					yaw: -chosenValue * (.16 + 1.21 * chosenValue2),
					owned: true
				};
			}
		}
	}
	function chosenHelper68(index) {
		let rail = index.rail;
		return rail.mode !== 1 || rail.cast <= 0 ? 0 : Math.min(smoothstepUi((1.64 - rail.cast) * 5.8), smoothstepUi(rail.cast * 4.3));
	}
	function dataObjectHelper26(index, numericValue22) {
		let rail = index.rail, difference = 1.64 - rail.cast, state = chosenHelper68(index), chosenValue = rail.cast > 0 ? smoothstepUi((difference - .28) / .62) * (1 - smoothstepUi((difference - 1.12) / .48)) : 0, total2 = index.x + numericValue22 * 3.24, total3 = total2 + (rail.strikeX + numericValue22 * 1.738 - total2) * chosenValue, difference2 = 3.44 + (rail.strikeD - 3.44) * chosenValue - .7 * Math.sin(Math.min(1, difference / .44) * math64) * state, product3 = (.74 + .397 * state) * (index.warning ? .44 : 1);
		return {
			x: total3,
			d: difference2,
			k: chosenValue,
			y: 1.36 + .23 * math63(index.t * 5.7 + numericValue22) + state * .53,
			scale: product3
		};
	}
	function dataObjectHelper27(index, numericValue22) {
		let rail = index.rail, difference = 2.48 - rail.cast, total2 = index.t * 2.2 + numericValue22 * 2.3, chosenValue = numericValue22 === 2 ? clamp(-index.x * .71, -3, 3) : (numericValue22 === 1 ? 1 : -1) * 4.48, chosenValueValue = chosenValue, chosenValue2 = numericValue22 === 2 ? -2.36 : 3.29 + numericValue22 * 1.67, chosenValue3 = numericValue22 === 2 ? 1.03 : 1.83, product3 = .15 * math63(total2), product5 = .17 * math62(total2), chosenValue4 = rail.cast > 0 ? clamp((difference - numericValue22 * .36) / 1.71, 0, 1) : 0, distance = math63(math64 * chosenValue4);
		chosenValue4 > 0 && chosenValue4 < 1 && (chosenValueValue = chosenValue * (1 - distance) + rail.from * (3.24 - numericValue22 * 2.86 + 2.08 * math62(math64 * chosenValue4)) * distance, chosenValue2 += distance * (16.7 + numericValue22 * .43), chosenValue3 += distance * 1.86, product3 += rail.from * .74 * distance, product5 += rail.from * 2 * math64 * smoothstepUi((chosenValue4 - .37) * 2.43));
		let chosenValue5 = index.warning ? .58 : 1;
		return {
			x: chosenValueValue,
			d: chosenValue2,
			y: chosenValue3 + .25 * math63(total2),
			yaw: product5,
			roll: product3,
			scale: (numericValue22 === 2 ? .665 : .82) * chosenValue5,
			lift: distance
		};
	}
	var sidesLR2 = [-1, 1];
	function makeCanvas(canvas, canvas2, callback, canvas3 = false) {
		let __erCanvasResult = window.__erCanvas(canvas, canvas2);
		__erCanvasResult.width = canvas;
		__erCanvasResult.height = canvas2;
		let getContextResult = __erCanvasResult.getContext("2d", canvas3 ? { willReadFrequently: true } : undefined);
		callback(getContextResult);
		let canvasTexture = new threeNamespace35(__erCanvasResult);
		return canvasTexture.colorSpace = threeNamespace9, canvasTexture.anisotropy = 4, canvasTexture.wrapS = canvasTexture.wrapT = threeNamespace6, canvasTexture;
	}
	function makeCanvasHelper(index = false) {
		let seededRngResult = seededRng(78198);
		return makeCanvas(index ? 512 : 1024, index ? 1024 : 2048, (timeValue) => {
			index && timeValue.scale(.5, .5);
			let createLinearGradientResult = timeValue.createLinearGradient(0, 0, 1024, 0);
			for (let [item, item2] of [
				[0, "#253347"],
				[.1, "#536779"],
				[.28, "#58697a"],
				[.5, "#768898"],
				[.72, "#536879"],
				[.91, "#54637a"],
				[1, "#293a50"]
			]) createLinearGradientResult.addColorStop(item, item2);
			timeValue.fillStyle = createLinearGradientResult;
			timeValue.fillRect(0, 0, 1024, 2048);
			for (let numericValue22 = 0; numericValue22 < 126; numericValue22++) timeValue.fillStyle = "rgba(20,33,55," + seededRngResult() * .045 + ")", timeValue.fillRect(1024 * seededRngResult(), 2048 * seededRngResult() - 536, 4 + 12 * seededRngResult(), 320 + seededRngResult() * 1311);
			for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
				let product3 = 512 * numericValue22;
				timeValue.fillStyle = "#4958748e";
				timeValue.fillRect(0, product3, 1024, 4);
				timeValue.fillStyle = "#e1eaff90";
				timeValue.fillRect(0, product3 + 5, 1024, 2);
				for (let item of [
					0,
					211,
					803,
					1024
				]) timeValue.fillStyle = "#545d6f69", timeValue.fillRect(item, product3, 3, 512), timeValue.fillStyle = "#eaf4fc4d", timeValue.fillRect(item + 3, product3, 2, 511);
				timeValue.fillStyle = "#f2f8f5ca";
				timeValue.fillRect(505, product3 + 82, 14, 191);
				timeValue.fillStyle = "#f6fffee0";
				timeValue.fillRect(507, product3 + 82, 4, 191);
				for (let sidesLR22 of sidesLR2) {
					timeValue.save();
					sidesLR22 > 0 && (timeValue.translate(1024, 0), timeValue.scale(-1, 1));
					timeValue.fillStyle = "#47596c";
					timeValue.fillRect(0, product3, 55, 512);
					timeValue.fillStyle = "#ffbd3b";
					timeValue.fillRect(52, product3, 13, 512);
					timeValue.fillStyle = "#fff9de";
					timeValue.fillRect(72, product3, 6, 512);
					timeValue.fillStyle = "#fffcee85";
					timeValue.fillRect(176, product3 + 29, 5, 163);
					timeValue.fillStyle = "#627185";
					timeValue.fillRect(87, product3 + 19, 57, 132);
					for (let numericValue22 = 0; numericValue22 < 9; numericValue22++) timeValue.fillStyle = "#394961", timeValue.fillRect(91, product3 + numericValue22 * 14 + 23, 48, 6), timeValue.fillStyle = "#9cabb6", timeValue.fillRect(91, product3 + numericValue22 * 14 + 30, 48, 2);
					for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
						let total2 = product3 + 234 + 46 * numericValue22;
						timeValue.beginPath();
						timeValue.moveTo(92, total2 + 28);
						timeValue.lineTo(138, total2);
						timeValue.lineTo(138, total2 + 17);
						timeValue.lineTo(92, total2 + 45);
						timeValue.fillStyle = "#ecf3f6bb";
						timeValue.fill();
					}
					for (let item of [
						159,
						191,
						230,
						396
					]) timeValue.fillStyle = "#414e5e99", timeValue.beginPath(), timeValue.arc(item, product3 + 18, 3, 0, Math.PI * 2), timeValue.fill();
					timeValue.restore();
				}
			}
			for (let numericValue22 = 0; numericValue22 < 2; numericValue22++) {
				timeValue.save();
				numericValue22 === 1 && (timeValue.translate(1024, 0), timeValue.scale(-1, 1));
				for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
					let product3 = numericValue22 * 256;
					timeValue.strokeStyle = "#c5dcf963";
					timeValue.lineWidth = 3.5;
					timeValue.beginPath();
					timeValue.moveTo(197, product3 + 11);
					timeValue.lineTo(197, product3 + 225);
					timeValue.lineTo(170, product3 + 246);
					timeValue.lineTo(84, product3 + 246);
					timeValue.stroke();
					timeValue.strokeStyle = "#0a203b6c";
					timeValue.lineWidth = 2.8;
					timeValue.beginPath();
					timeValue.moveTo(198, product3 + 14);
					timeValue.lineTo(198, product3 + 223);
					timeValue.lineTo(170, product3 + 244);
					timeValue.lineTo(82, product3 + 244);
					timeValue.stroke();
					for (let item of [
						165,
						222,
						464
					]) timeValue.fillStyle = "#273448", timeValue.beginPath(), timeValue.arc(item, product3 + 32, 5, 0, 6.29), timeValue.fill(), timeValue.fillStyle = "#92a5b8", timeValue.beginPath(), timeValue.arc(item, product3 + 33, 3.1, 0, 6.29), timeValue.fill();
					if (timeValue.fillStyle = "#101e3399", timeValue.fillRect(432, product3 + 49, 9, 76), timeValue.fillStyle = "#c6d9e57d", timeValue.fillRect(432, product3 + 118, 9, 7), numericValue22 % 4 === 0) for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) timeValue.beginPath(), timeValue.moveTo(222, product3 + 9 + numericValue22 * 19), timeValue.lineTo(281, product3 + 9 + numericValue22 * 19), timeValue.lineTo(262, product3 + 24 + numericValue22 * 19), timeValue.lineTo(222, product3 + 24 + numericValue22 * 19), timeValue.fillStyle = "#fff0bc8e", timeValue.fill();
				}
				timeValue.restore();
			}
			for (let numericValue22 = 0; numericValue22 < 23; numericValue22++) {
				let total2 = 200 + seededRngResult() * 620, product3 = seededRngResult() * 2031, total3 = 4 + 11 * seededRngResult();
				timeValue.lineWidth = total3;
				timeValue.strokeStyle = "rgba(20,31,39," + (.068 * seededRngResult() + .016) + ")";
				timeValue.beginPath();
				timeValue.moveTo(total2, product3);
				timeValue.quadraticCurveTo(total2 + seededRngResult() * 63 - 34, product3 + 161, total2 + seededRngResult() * 154 - 79, product3 + 491);
				timeValue.stroke();
			}
			for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
				let total2 = numericValue22 * 7 + 1920;
				timeValue.fillStyle = numericValue22 % 2 ? "#d3d9db" : "#354963";
				timeValue.fillRect(0, total2, 1024, 6);
			}
			for (let numericValue22 = 0; numericValue22 < 400; numericValue22++) timeValue.fillStyle = numericValue22 % 3 ? "#0c234030" : "#dbe3f43a", timeValue.fillRect(Math.floor(1024 * seededRngResult()), Math.floor(2048 * seededRngResult()), 1 + seededRngResult() * 2, 1 + seededRngResult() * 14);
		});
	}
	function doneHelper(index) {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
			0,
			.143,
			0
		], [
			.772,
			.301,
			4
		], constantValue18, .024).box([
			0,
			.394,
			0
		], [
			.51,
			.444,
			3.99
		], constantValue21, .052).box([
			0,
			.623,
			0
		], [
			.565,
			.163,
			4
		], constantValue19, .045).box([
			0,
			.392,
			0
		], [
			.531,
			.229,
			3.52
		], index).box([
			0,
			.712,
			-.081
		], [
			.382,
			.064,
			2.79
		], index, .046, [
			0,
			0,
			0
		], 1.7);
		for (let sidesLR22 of sidesLR2) {
			meshBuilder.box([
				.281 * sidesLR22,
				.436,
				1.62
			], [
				.096,
				.34,
				.279
			], constantValue18, .067);
			for (let computedValue = -2; computedValue <= 2; computedValue++) meshBuilder.box([
				.272 * sidesLR22,
				.401,
				computedValue * .432 - .312
			], [
				.027,
				.26,
				.201
			], constantValue17, 0, [
				.51,
				0,
				0
			]);
		}
		return meshBuilder.done();
	}
	function doneHelper2(index) {
		let meshBuilder = new MeshBuilder(true);
		return meshBuilder.box([
			0,
			.779,
			0
		], [
			.903,
			1.564,
			1.035
		], constantValue19, .126).box([
			0,
			1.268,
			0
		], [
			.924,
			.383,
			1.089
		], constantValue20, .117).box([
			0,
			.771,
			.486
		], [
			.519,
			.8,
			.162
		], index, .065).tube([
			0,
			2.633,
			0
		], .135, 3.456, constantValue18, [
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
		], .108, constantValue18, .086).box([
			.721,
			4.814,
			0
		], [
			.969,
			.137,
			.346
		], constantValue17, .07).box([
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
		], .29, .371, index, [
			0,
			0,
			0
		], .254, 8, 2), meshBuilder.done();
	}
	function doneHelper3(index) {
		let meshBuilder = new MeshBuilder(true), accent = index.accent, fallbackValue = index.theme === "orbit" || index.theme === "corona" || index.theme === "city", conditionFlag2 = index.theme === "ice", fallbackValue2 = index.theme === "desert" || index.theme === "lava", chosenValue = conditionFlag2 ? 13169663 : fallbackValue2 ? 12022081 : fallbackValue ? 7431314 : constantValue20;
		meshBuilder.box([
			0,
			2,
			-18
		], [
			19,
			15,
			1
		], constantValue17).box([
			0,
			.31,
			-16.8
		], [
			13,
			5,
			.4
		], index.haze);
		for (let sidesLR22 of sidesLR2) {
			meshBuilder.box([
				sidesLR22 * 10,
				1,
				0
			], [
				3.7,
				16.2,
				14
			], constantValue18, .11).box([
				sidesLR22 * 9.6,
				1,
				6.72
			], [
				3.2,
				13.9,
				1.72
			], chosenValue, .08).box([
				sidesLR22 * 8.35,
				1.28,
				7.64
			], [
				.54,
				9.84,
				.36
			], accent, 0, [
				0,
				0,
				0
			], 2.1);
			meshBuilder.box([
				sidesLR22 * 11.7,
				-1.3,
				-.52
			], [
				4.1,
				8.2,
				11.8
			], constantValue19, .12);
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.box([
				sidesLR22 * 9.52,
				1.54 + 1.37 * numericValue22,
				7.83
			], [
				1.67,
				.48,
				.19
			], constantValue17);
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.box([
				sidesLR22 * (10.1 + numericValue22 * 1.52),
				3.51,
				7.49
			], [
				1,
				.53,
				.52
			], accent, 0, [
				0,
				0,
				0
			], 2.31);
			meshBuilder.bar([
				sidesLR22 * 7.28,
				.08,
				6
			], [
				sidesLR22 * 7.28,
				.08,
				-17
			], .37, accent, .23, 5);
			(fallbackValue2 || conditionFlag2) && meshBuilder.tube([
				sidesLR22 * 13.96,
				5,
				-2.42
			], 5.1, 10.8, index.stone, [
				0,
				0,
				-.22 * sidesLR22
			], conditionFlag2 ? .65 : 3.64, 6);
		}
		if (fallbackValue) meshBuilder.hoop([
			0,
			.32,
			6.61
		], 10.56, 2.06, constantValue19, [
			0,
			0,
			0
		], 1, 24).hoop([
			0,
			.32,
			8.42
		], 10.11, .57, accent, [
			0,
			0,
			0
		], 2.3, 24);
		else {
			meshBuilder.box([
				0,
				8.18,
				0
			], [
				22,
				2.32,
				7.8
			], constantValue18, .1);
			for (let computedValue = -3; computedValue <= 3; computedValue++) meshBuilder.box([
				computedValue * 2.41,
				8.2,
				6.5
			], [
				1.38,
				1.86,
				.5
			], computedValue % 2 ? constantValue17 : accent, 0, [
				0,
				0,
				-.58
			]);
			meshBuilder.box([
				0,
				7.66,
				7.51
			], [
				19,
				.98,
				.79
			], constantValue18).box([
				0,
				7.67,
				7.97
			], [
				12.84,
				.51,
				.42
			], accent, 0, [
				0,
				0,
				0
			], 2.07);
		}
		return meshBuilder.done();
	}
	function doneHelper4(index) {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			-2.35,
			0
		], [
			1.46,
			7.44,
			2.12
		], constantValue18, .051);
		meshBuilder.box([
			0,
			3.72,
			0
		], [
			1.23,
			9.02,
			1.581
		], constantValue21, .044).box([
			0,
			8.11,
			0
		], [
			1.35,
			1.16,
			1.615
		], index, .079).box([
			0,
			8.644,
			0
		], [
			.41,
			1.221,
			.48
		], constantValue19).box([
			0,
			1.42,
			.808
		], [
			.482,
			5.463,
			.062
		], index);
		for (let sidesLR22 of sidesLR2) for (let numericValue22 = 1; numericValue22 < 5; numericValue22++) meshBuilder.bar([
			0,
			7.49 - .17 * numericValue22,
			sidesLR22 * .051
		], [
			0,
			.12,
			sidesLR22 * (3.46 * numericValue22 + 3.2)
		], .063, 12241883, .068, 6);
		return meshBuilder.done();
	}
	function doneHelper5() {
		let meshBuilder = new MeshBuilder(true), constantValue17 = 4335657, constantValue18 = 16756004;
		for (let sidesLR22 of sidesLR2) {
			let product3 = 9.7 * sidesLR22;
			meshBuilder.box([
				product3,
				2.4,
				0
			], [
				1.29,
				18.3,
				1.58
			], constantValue17, .1).box([
				product3,
				6,
				.81
			], [
				.75,
				11.2,
				.21
			], 7356210).box([
				product3,
				10.1,
				.87
			], [
				2.38,
				2.23,
				.53
			], 4204339, .06).bar([
				product3,
				5.6,
				0
			], [
				sidesLR22 * 4.93,
				10.28,
				0
			], .35, constantValue17, .32, 6).bar([
				product3,
				5.6,
				.28
			], [
				sidesLR22 * 4.93,
				10.28,
				.28
			], .075, constantValue18, .074, 5);
			for (let item of [-.63, .63]) meshBuilder.box([
				product3,
				5,
				item
			], [
				1.55,
				12.6,
				.24
			], 4269618);
			for (let item of [
				1.73,
				5.9,
				9.3
			]) meshBuilder.box([
				product3,
				item,
				0
			], [
				1.85,
				.65,
				2.12
			], 3285810).box([
				product3,
				item + .1,
				1.11
			], [
				1.35,
				.29,
				.07
			], constantValue18);
			for (let sidesLR23 of sidesLR2) for (let sidesLR22 of sidesLR2) meshBuilder.tube([
				product3 + sidesLR23 * .81,
				10.17 + sidesLR22 * .67,
				1.21
			], .135, .21, 11108461, [
				ratio2,
				0,
				0
			], .116, 6);
		}
		meshBuilder.box([
			0,
			10.5,
			0
		], [
			20,
			1.12,
			1.1
		], 7880760);
		for (let item of [
			9.74,
			11.2,
			12.45
		]) meshBuilder.box([
			0,
			item,
			0
		], [
			21.7,
			item > 12 ? .09 : .3,
			1.67
		], constantValue17);
		for (let computedValue = -6; computedValue <= 6; computedValue++) meshBuilder.box([
			computedValue * 1.64,
			11.86,
			.79
		], [
			.084,
			1.5,
			.093
		], constantValue17), computedValue > -5 && computedValue < 5 && meshBuilder.box([
			computedValue * 1.64,
			10.5,
			.63
		], [
			.807,
			1.28,
			.09
		], constantValue18, 0, [
			0,
			0,
			-.69
		]);
		for (let item2 of [-4.8, 5.5]) {
			meshBuilder.box([
				item2,
				9.52,
				0
			], [
				1.64,
				.88,
				1.6
			], constantValue17, .09);
			for (let sidesLR22 of sidesLR2) meshBuilder.bar([
				item2 + sidesLR22 * .5,
				9.2,
				0
			], [
				item2 + sidesLR22 * .49,
				8.14,
				0
			], .044, constantValue17);
			meshBuilder.box([
				item2,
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
				item2,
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
			for (let item of [7.8, 8.49]) meshBuilder.box([
				item2,
				item,
				0
			], [
				1.54,
				.21,
				1.28
			], constantValue17);
		}
		return meshBuilder.done();
	}
	function doneHelper6() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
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
		for (let item of [.44, 1.19]) meshBuilder.box([
			0,
			item,
			-4
		], [
			.124,
			.166,
			8.05
		], 3351607);
		return meshBuilder.done();
	}
	function doneHelper7() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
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
		for (let sidesLR22 of sidesLR2) {
			meshBuilder.box([
				sidesLR22 * 6.28,
				-.62,
				0
			], [
				1.15,
				1.31,
				13.52
			], 9967652, .13).box([
				sidesLR22 * 6.41,
				.011,
				0
			], [
				.55,
				.18,
				13.45
			], 12790810, .21).box([
				sidesLR22 * 6.38,
				.103,
				0
			], [
				.45,
				.046,
				13.39
			], 16741958).box([
				sidesLR22 * 6.52,
				-1.61,
				0
			], [
				.19,
				.35,
				13.26
			], 15440654);
			for (let item of [-4.28, 3.48]) meshBuilder.box([
				sidesLR22 * 6.013,
				.086,
				item
			], [
				1.12,
				.52,
				3.73
			], 1058897, .17).box([
				sidesLR22 * 6.008,
				.318,
				item - .14
			], [
				1.02,
				.58,
				3.38
			], 13114904, .18).box([
				sidesLR22 * 6.008,
				.623,
				item - .15
			], [
				.54,
				.06,
				2.256
			], 6623009, .08).box([
				sidesLR22 * 6.008,
				.66,
				item + .615
			], [
				.433,
				.044,
				.34
			], 16763722, 0, [
				0,
				0,
				0
			], 1.49).box([
				sidesLR22 * 5.53,
				.246,
				item - .25
			], [
				.2,
				.38,
				3.18
			], 16755231, .15).box([
				sidesLR22 * 6.021,
				.31,
				item + 1.52
			], [
				.62,
				.42,
				.26
			], 16755993, .18).box([
				sidesLR22 * 6.021,
				.31,
				item + 1.66
			], [
				.4,
				.246,
				.06
			], 16772500, 0, [
				0,
				0,
				0
			], 2).box([
				sidesLR22 * 6.35,
				-1.24,
				item
			], [
				.74,
				1.86,
				3.23
			], 1455204, .08);
		}
		return meshBuilder.done();
	}
	function doneHelper8() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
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
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.box([
			0,
			-1.47,
			-2 - numericValue22 * 6
		], [
			.51,
			.632,
			1.56
		], 2245216).box([
			0,
			-1.309,
			-2 - numericValue22 * 6
		], [
			.534,
			.249,
			1.116
		], 4779519, 0, [
			0,
			0,
			0
		], 1.72);
		return meshBuilder.done();
	}
	function doneHelper9() {
		let meshBuilder = new MeshBuilder(true);
		for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) {
			let total2 = .42 + numericValue22 * 3.6 % 2.8, product3 = numericValue22 * 5.66, total3 = -1.72 + numericValue22 * 3.67 % 4.1;
			meshBuilder.box([
				total2,
				total3,
				product3
			], [
				.032,
				.031,
				1.81 + numericValue22 * .53
			], numericValue22 % 2 ? 8052991 : 16777215);
		}
		return meshBuilder.done();
	}
	function doneHelper10() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
			0,
			.075,
			0
		], [
			5.17,
			.16,
			3.67
		], 2373446);
		for (let numericValue22 = 0; numericValue22 < 10; numericValue22++) meshBuilder.box([
			numericValue22 * .506 - 2.27,
			.18,
			0
		], [
			.415,
			.11,
			3.56
		], 5530996);
		for (let sidesLR22 of sidesLR2) meshBuilder.box([
			0,
			.25,
			sidesLR22 * 1.65
		], [
			5.16,
			.12,
			.16
		], 16761641);
		return meshBuilder.done();
	}
	function doneHelper11() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
			0,
			-.68,
			0
		], [
			4.76,
			.72,
			12.02
		], 5977904);
		for (let numericValue22 = 0; numericValue22 < 10; numericValue22++) {
			let difference = numericValue22 * 1.2 - 5.42;
			meshBuilder.box([
				0,
				-.237,
				difference
			], [
				4.72,
				.22,
				.59
			], numericValue22 % 2 ? 8470829 : 6501415);
		}
		for (let sidesLR22 of sidesLR2) meshBuilder.box([
			sidesLR22 * 1.87,
			-.079,
			0
		], [
			.166,
			.24,
			12.02
		], 8885929), meshBuilder.box([
			sidesLR22 * 1.87,
			.042,
			0
		], [
			.225,
			.075,
			12.02
		], 13745563), meshBuilder.box([
			sidesLR22 * 1.74,
			-1.7,
			0
		], [
			.56,
			2.11,
			1.68
		], 7356461), meshBuilder.bar([
			sidesLR22 * 1.75,
			-.52,
			0
		], [
			0,
			-5.5,
			0
		], .18, 4468529);
		return meshBuilder.done();
	}
	function doneHelper12() {
		let meshBuilder = new MeshBuilder(true);
		for (let sidesLR22 of sidesLR2) {
			meshBuilder.box([
				sidesLR22 * .65,
				1.74,
				0
			], [
				.37,
				14.62,
				.51
			], 5319976);
			meshBuilder.box([
				sidesLR22 * .65,
				1.74,
				.24
			], [
				.153,
				14.66,
				.11
			], 14055225);
			for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) meshBuilder.bar([
				sidesLR22 * .67,
				8.88 - 2.4 * numericValue22,
				.15
			], [
				-sidesLR22 * .67,
				6.47 - 2.4 * numericValue22,
				.15
			], .113, 9063473, .125, 5);
		}
		meshBuilder.box([
			0,
			8.94,
			0
		], [
			2.33,
			.56,
			1.6
		], 4533542);
		meshBuilder.box([
			0,
			5.3,
			.39
		], [
			1.69,
			2.57,
			.39
		], 2301223);
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.box([
			0,
			4.46 + .8 * numericValue22,
			.65
		], [
			1.32,
			.47,
			.19
		], numericValue22 === 2 ? 16761671 : 16601120, .08, [
			0,
			0,
			0
		], numericValue22 === 2 ? 2.04 : 1.12);
		return meshBuilder.box([
			0,
			9.46,
			0
		], [
			1.44,
			.36,
			1.1
		], 16760133), meshBuilder.done();
	}
	function doneHelper13(numericValue22, entry, timeValue = false) {
		let meshBuilder = new MeshBuilder(timeValue), { theme: entryValue, accent: entryValue2 } = entry, fallbackValue = entry.sky < 4194304 && entryValue !== "bay";
		if (entryValue === "desert" || entryValue === "ice" || entryValue === "lava") {
			let chosenValue4 = entryValue === "lava" ? 5321538 : entryValue === "ice" ? 7711703 : 11489334;
			for (let numericValue23 = 0; numericValue23 < (timeValue ? 3 : 5); numericValue23++) {
				let item = [
					-.46,
					.022,
					.438,
					-.24,
					.33
				][numericValue23], item2 = [
					.025,
					.016,
					-.281,
					-.511,
					.38
				][numericValue23], product3 = [
					.452,
					1.22,
					.721,
					.813,
					.32
				][numericValue23] * (.88 + .23 * Math.sin(numericValue22 * 123 + numericValue23 * 41)), chosenValue2 = numericValue23 === 1 ? .55 : .314, product5 = .136 * Math.cos(numericValue23 * 12 + numericValue22), chosenValue3 = entryValue === "ice" ? constantValue21 : entryValue === "lava" ? 3483452 : 16288834;
				if (entryValue === "ice") meshBuilder.bar([
					item,
					0,
					item2
				], [
					item + product5,
					product3 * .532,
					item2
				], chosenValue2 * 1.265, chosenValue4, chosenValue2 * .77, 6), meshBuilder.bar([
					item + product5,
					product3 * .531,
					item2
				], [
					item + product5 + .124,
					product3 * .725,
					item2
				], chosenValue2 * .799, numericValue23 % 2 ? 11132411 : entry.stone, chosenValue2 * .5, 6), meshBuilder.bar([
					item + product5 + .124,
					product3 * .722,
					item2
				], [
					item + product5 + .081,
					product3,
					item2
				], chosenValue2 * .56, chosenValue3, chosenValue2 * .03, 6), (numericValue23 === 0 || numericValue23 === 2) && meshBuilder.bar([
					item,
					.15,
					item2
				], [
					item - .238,
					.61,
					item2
				], .134, 7010047, .023, 5, 1.33);
				else {
					let conditionFlag2 = entryValue === "lava", chosenValue = entryValue === "lava" ? .169 : .263;
					if (meshBuilder.tube([
						item,
						product3 * .271,
						item2
					], chosenValue2 * 1.31, product3 * .54, chosenValue4, [
						0,
						numericValue22 + numericValue23,
						0
					], chosenValue2 * .759, 7).tube([
						item,
						product3 * .553,
						item2
					], chosenValue2 * .827, product3 * .149, conditionFlag2 ? 3879486 : 13592112, [
						0,
						numericValue22 + numericValue23,
						0
					], chosenValue2 * .81, 7).tube([
						item,
						product3 * .731,
						item2
					], chosenValue2 * .776, product3 * .249, entry.stone, [
						0,
						numericValue22 + numericValue23,
						0
					], chosenValue2 * (conditionFlag2 ? .48 : .626), 7).tube([
						item,
						product3 * .853,
						item2
					], chosenValue2 * .54, .048, conditionFlag2 ? 16603920 : 15898955, [
						0,
						numericValue22 + numericValue23,
						0
					], chosenValue2 * .518, 7, conditionFlag2 ? 3.21 : 1.18).tube([
						item,
						product3 * .927,
						item2
					], chosenValue2 * .537, product3 * .146, chosenValue3, [
						0,
						numericValue22 + numericValue23,
						0
					], chosenValue, 7), timeValue) continue;
					if (conditionFlag2) {
						meshBuilder.tube([
							item,
							product3,
							item2
						], chosenValue * .82, .041, 16738337, [
							0,
							0,
							0
						], chosenValue, 7, 2.91);
						let computedValue = Math.cos(numericValue22 + numericValue23);
						meshBuilder.bar([
							item + chosenValue2 * .47,
							product3 * .862,
							item2
						], [
							item + chosenValue2 * .765,
							product3 * .64,
							item2 + computedValue * .119
						], .024, 16744998, .018, 5, 2.25);
					} else if (numericValue23 % 2 === 1) for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
						let total2 = item + chosenValue2 * Math.sin(numericValue22 * 2.55), total3 = item2 + chosenValue2 * Math.cos(numericValue22 * 2.55);
						meshBuilder.tube([
							total2,
							product3 * .539,
							total3
						], .063, product3 * .73, 13988665, [
							0,
							numericValue23,
							0
						], .082, 5);
					}
				}
			}
			return meshBuilder.done();
		}
		if (entryValue === "forest") {
			meshBuilder.tube([
				0,
				.264,
				0
			], .237, .712, 3629937, [
				0,
				numericValue22,
				0
			], .53, 7).tube([
				0,
				.62,
				0
			], .543, .119, 4110176, [
				0,
				numericValue22,
				0
			], .527, 8);
			for (let numericValue22 = 0; numericValue22 < (timeValue ? 5 : 9); numericValue22++) {
				let product3 = .324 * Math.cos(numericValue22 * 2.51), product5 = .326 * Math.sin(numericValue22 * 2.51);
				meshBuilder.tube([
					product3,
					.712,
					product5
				], .029, .249, 6375997, [
					0,
					0,
					0
				], .029, timeValue ? 5 : 10);
				meshBuilder.ball([
					product3,
					.819 + .036 * (numericValue22 % 3),
					product5
				], [
					.139,
					.137,
					.149
				], [
					7065138,
					2464858,
					4829255
				][numericValue22 % 3], [
					0,
					numericValue22,
					0
				], 1, 7);
			}
			return meshBuilder.done();
		}
		let chosenValue = entryValue === "city" ? 2437978 : entryValue === "orbit" ? 4342116 : entry.stone, chosenValue2 = entryValue === "city" ? 8755933 : 13293277;
		if (numericValue22 === 0) {
			meshBuilder.box([
				0,
				.479,
				0
			], [
				.976,
				.95,
				.823
			], chosenValue, .027);
			meshBuilder.box([
				.14,
				.974,
				.034
			], [
				.424,
				.103,
				.623
			], chosenValue2);
			meshBuilder.tube([
				.143,
				1.124,
				0
			], .008, .269, constantValue19);
			for (let numericValue22 = 0; numericValue22 < 12; numericValue22++) {
				let difference = .924 - numericValue22 * .069;
				meshBuilder.box([
					0,
					difference,
					0
				], [
					.995,
					.039,
					.847
				], fallbackValue && numericValue22 % 6 === 0 ? entryValue2 : 3166836);
				numericValue22 % 3 === 0 && meshBuilder.box([
					0,
					difference - .023,
					0
				], [
					1.022,
					.01,
					.89
				], chosenValue2);
			}
			meshBuilder.box([
				-.322,
				.52,
				0
			], [
				.089,
				.942,
				.876
			], chosenValue2, .061);
			meshBuilder.box([
				.29,
				.543,
				0
			], [
				.037,
				.774,
				.881
			], entryValue2, 0, [
				0,
				0,
				0
			], 1.9);
		} else if (numericValue22 === 1) {
			meshBuilder.tube([
				0,
				.49,
				0
			], .49, .98, chosenValue, [
				0,
				.31,
				0
			], .382, 8);
			for (let numericValue22 = 0; numericValue22 < 7; numericValue22++) meshBuilder.tube([
				0,
				.079 + numericValue22 * .142,
				0
			], .519 - numericValue22 * .0147, .05, numericValue22 === 6 ? entryValue2 : chosenValue2, [
				0,
				.31,
				0
			], .506 - numericValue22 * .0147, 8);
			meshBuilder.tube([
				0,
				1.023,
				0
			], .32, .163, constantValue19, [
				0,
				.31,
				0
			], .305, 8);
			meshBuilder.tube([
				0,
				1.205,
				0
			], .015, .314, entryValue2);
		} else if (numericValue22 === 2) {
			meshBuilder.box([
				0,
				.469,
				0
			], [
				.586,
				.938,
				.835
			], chosenValue, .057).box([
				.286,
				.359,
				-.08
			], [
				.416,
				.72,
				.632
			], chosenValue2);
			for (let sidesLR22 of sidesLR2) meshBuilder.box([
				-.144,
				.441,
				.406 * sidesLR22
			], [
				.236,
				.905,
				.063
			], constantValue19).box([
				-.11,
				.43,
				.439 * sidesLR22
			], [
				.034,
				.762,
				.027
			], entryValue2, 0, [
				0,
				0,
				0
			], 2.11);
			meshBuilder.box([
				0,
				.832,
				0
			], [
				.622,
				.055,
				.891
			], entryValue2);
			for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) meshBuilder.box([
				.33,
				.63 - .095 * numericValue22,
				-.117
			], [
				.37,
				.037,
				.606
			], 3166580);
		} else {
			for (let sidesLR22 of sidesLR2) {
				meshBuilder.box([
					.277 * sidesLR22,
					.479,
					0
				], [
					.367,
					.96,
					.748
				], chosenValue, .036).box([
					.277 * sidesLR22,
					.96,
					0
				], [
					.395,
					.084,
					.78
				], chosenValue2).box([
					.326 * sidesLR22,
					.581,
					0
				], [
					.088,
					.773,
					.762
				], 3427444);
				for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) meshBuilder.box([
					.277 * sidesLR22,
					.19 + .165 * numericValue22,
					0
				], [
					.391,
					.028,
					.76
				], numericValue22 === 4 ? entryValue2 : chosenValue2);
			}
			meshBuilder.box([
				0,
				.66,
				0
			], [
				1.061,
				.094,
				.683
			], chosenValue2);
			meshBuilder.box([
				0,
				.243,
				.011
			], [
				.662,
				.48,
				.614
			], constantValue19);
		}
		return meshBuilder.done();
	}
	function doneHelper14(index) {
		let tubeResult = new MeshBuilder().tube([
			0,
			-.325,
			0
		], 2.21, .878, constantValue19, [
			0,
			0,
			0
		], 2.137, 8).tube([
			0,
			.063,
			0
		], 2.27, .181, constantValue18, [
			0,
			0,
			0
		], 2.26, 8);
		if (index.theme === "corona") {
			tubeResult.tube([
				0,
				2.15,
				0
			], 1.08, 4.4, constantValue19, [
				0,
				0,
				0
			], .48, 6);
			for (let sidesLR22 of sidesLR2) tubeResult.bar([
				sidesLR22 * .48,
				2,
				0
			], [
				sidesLR22 * 3.1,
				7,
				0
			], .48, constantValue18), tubeResult.bar([
				sidesLR22 * 3.1,
				7,
				0
			], [
				sidesLR22 * 3.75,
				12.1,
				0
			], .2, index.accent), tubeResult.box([
				sidesLR22 * 3.55,
				8,
				0
			], [
				.22,
				3.5,
				1.05
			], 16475216, .04);
			tubeResult.hoop([
				0,
				7.5,
				0
			], 2.6, .31, constantValue19, [
				0,
				0,
				0
			], 1, 20).hoop([
				0,
				7.5,
				0
			], 2.18, .16, index.accent, [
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
		} else if (index.theme === "bay" || index.theme === "desert") {
			let accent = index.accent;
			for (let sidesLR22 of sidesLR2) tubeResult.bar([
				sidesLR22 * 1.77,
				0,
				0
			], [
				sidesLR22 * .371,
				7,
				0
			], .271, accent, .172), tubeResult.bar([
				sidesLR22 * 1.71,
				0,
				0
			], [
				sidesLR22 * 1.51,
				0,
				2.1
			], .19, constantValue18), tubeResult.bar([
				sidesLR22 * 1.51,
				0,
				2.1
			], [
				sidesLR22 * .392,
				7,
				0
			], .236, accent);
			tubeResult.box([
				0,
				5.89,
				.44
			], [
				2.2,
				1.063,
				1.746
			], accent, .07).box([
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
			], constantValue19, .09).box([
				1.336,
				8.1,
				0
			], [
				10.856,
				.454,
				.854
			], accent, .03).box([
				-3.039,
				7.684,
				0
			], [
				1.86,
				1.268,
				1.243
			], constantValue18, .055).bar([
				0,
				8.05,
				0
			], [
				.561,
				10.8,
				0
			], .149, accent, .082).bar([
				.56,
				10.76,
				0
			], [
				6.68,
				8.266,
				0
			], .036, constantValue19).bar([
				.56,
				10.76,
				0
			], [
				-3.746,
				8.266,
				0
			], .041, constantValue18).bar([
				4.161,
				8,
				0
			], [
				4.161,
				4.068,
				0
			], .046, constantValue19).box([
				4.16,
				3.61,
				0
			], [
				2.06,
				.94,
				1.144
			], 14373912, .057);
			for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) tubeResult.box([
				3.4 + numericValue22 * .29,
				3.61,
				.598
			], [
				.116,
				.945,
				.094
			], 16741409);
		} else if (index.theme === "forest") {
			for (let sidesLR22 of sidesLR2) tubeResult.bar([
				sidesLR22 * 1.2,
				0,
				0
			], [
				0,
				9,
				.13
			], .548, 3625283);
			tubeResult.ball([
				0,
				9,
				0
			], [
				2.36,
				1.839,
				2
			], 6337848);
			for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) tubeResult.ball([
				Math.sin(numericValue22 * 1.86) * 2.245,
				7.63 + numericValue22 * .47,
				Math.cos(numericValue22 * 1.86) * 1.744
			], [
				1.64,
				1.66,
				1.93
			], numericValue22 % 2 ? 5220392 : 10213420);
		} else if (index.theme === "ice") {
			tubeResult.tube([
				0,
				4,
				0
			], .475, 8, constantValue21, [
				0,
				0,
				0
			], .224).tube([
				0,
				8,
				0
			], .454, 1.093, index.accent, [
				ratio2,
				0,
				0
			]);
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
				let product3 = numericValue22 * 2.0943;
				tubeResult.bar([
					0,
					8,
					.434
				], [
					Math.cos(product3) * 3.776,
					8 + Math.sin(product3) * 3.776,
					.434
				], .215, constantValue21, .099);
			}
		} else tubeResult.hoop([
			0,
			6,
			0
		], 4.688, .311, constantValue18, [
			0,
			0,
			0
		], 1, 26).hoop([
			0,
			6,
			0
		], 4.325, .176, index.accent, [
			0,
			0,
			0
		], 2.5, 27).tube([
			0,
			1.59,
			0
		], 1.54, 3.15, constantValue19, [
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
		], constantValue19, .162, [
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
		], index.accent, .142, [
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
		], constantValue19, .168, [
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
		], index.accent, .142, [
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
		], constantValue19, .168, [
			0,
			0,
			.7854
		]);
		return tubeResult.done();
	}
	function doneHelper15(index) {
		let meshBuilder = new MeshBuilder();
		if (meshBuilder.box([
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
		], 7965585, .034), index.theme === "bay" || index.theme === "city") for (let sidesLR22 of sidesLR2) meshBuilder.box([
			.794 * sidesLR22,
			.324,
			.18
		], [
			.077,
			.214,
			.567
		], index.accent), meshBuilder.box([
			.664 * sidesLR22,
			.558,
			.18
		], [
			.094,
			.221,
			.621
		], 4478034), meshBuilder.box([
			.664 * sidesLR22,
			.828,
			.18
		], [
			.09,
			.466,
			.52
		], sidesLR22 > 0 ? 1339231 : 2002049, .24), meshBuilder.box([
			.33 * sidesLR22,
			.684,
			-.658
		], [
			.417,
			.48,
			.126
		], sidesLR22 > 0 ? 13195816 : 4295086, .093);
		return meshBuilder.done();
	}
	function doneHelper16(index) {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			0,
			0
		], [
			1.72,
			1.131,
			4.224
		], constantValue18, .16).box([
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
		], constantValue20, .079).box([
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
		], constantValue19, .157).box([
			0,
			.628,
			.281
		], [
			1.312,
			.21,
			2.116
		], index, .133);
		for (let sidesLR22 of sidesLR2) meshBuilder.fin([
			[
				.5 * sidesLR22,
				.15,
				-1.22
			],
			[
				3.91 * sidesLR22,
				.11,
				.58
			],
			[
				4.18 * sidesLR22,
				.225,
				1.354
			],
			[
				.7 * sidesLR22,
				.1,
				1.276
			]
		], constantValue20, [
			0,
			.24,
			0
		]).box([
			sidesLR22 * 3.393,
			.25,
			.474
		], [
			.812,
			.817,
			2.113
		], constantValue19, .136).tube([
			sidesLR22 * 3.383,
			.26,
			1.53
		], .321, .242, 5830399, [
			ratio2,
			0,
			0
		], .281, 8, 3).box([
			sidesLR22 * 3.393,
			.31,
			-.412
		], [
			.891,
			.862,
			.244
		], index, .121).box([
			sidesLR22 * .869,
			.114,
			-.343
		], [
			.086,
			.296,
			2.481
		], index, .11).box([
			sidesLR22 * .932,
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
			sidesLR22 * 1.032,
			.379,
			-.267
		], [
			sidesLR22 * 2.995,
			.575,
			.549
		], .108, constantValue18).tube([
			sidesLR22 * 3.381,
			.081,
			.488
		], .773, .872, constantValue18, [
			0,
			0,
			0
		], .673, 9).tube([
			sidesLR22 * 3.381,
			-.421,
			.488
		], .623, .165, 4718591, [
			0,
			0,
			0
		], .552, 9, 2.81).bar([
			sidesLR22 * .396,
			.136,
			1.83
		], [
			sidesLR22 * .94,
			1.59,
			2.53
		], .264, index, .147).tube([
			sidesLR22 * .465,
			0,
			1.911
		], .426, .542, constantValue17, [
			ratio2,
			0,
			0
		]).tube([
			sidesLR22 * .465,
			0,
			2.191
		], .356, .151, 6810111, [
			ratio2,
			0,
			0
		], .32, 8, 2.6);
		return meshBuilder.done();
	}
	var textValue15 = `
varying vec3 ray;
void main(){
  ray=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
  gl_Position.z=gl_Position.w;
}
`, textValue16 = `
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
	function meshHelper2() {
		let dataObject27 = {
			skyColor: { value: new threeNamespace20() },
			fogColor: { value: new threeNamespace20() },
			sunColor: { value: new threeNamespace20() },
			tick: { value: 0 },
			night: { value: 0 },
			orbit: { value: 0 }
		}, shaderMaterial = new threeNamespace26({
			side: threeNamespace2,
			depthWrite: false,
			fog: false,
			uniforms: dataObject27,
			vertexShader: textValue15,
			fragmentShader: textValue16
		}), mesh = new threeNamespace24(new threeNamespace42(210, 28, 16), shaderMaterial);
		return mesh.renderOrder = 10, mesh.frustumCulled = false, mesh;
	}
	var textValue17 = `
 varying vec3 pt;
 void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
`, textValue18 = `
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
 }`, items98 = sectorThemes.map((sectorTheme, index) => {
		let NumberResult = Number([
			"city",
			"orbit",
			"lava",
			"corona"
		].includes(sectorTheme.theme) || index === 7 || index === 8);
		return {
			night: NumberResult,
			trim: new threeNamespace20(sectorTheme.accent),
			sun: new threeNamespace20(sectorTheme.sun),
			sky: new threeNamespace20(sectorTheme.sky),
			sea: new threeNamespace20(sectorTheme.sea),
			haze: new threeNamespace20(sectorTheme.haze).lerp(new threeNamespace20(sectorTheme.sky), index === 1 ? .028 : NumberResult ? .26 : .374),
			urban: Number([
				"city",
				"bay",
				"orbit"
			].includes(sectorTheme.theme)),
			orbit: +(sectorTheme.theme === "orbit" || sectorTheme.theme === "corona"),
			heat: +(sectorTheme.theme === "lava")
		};
	}), color2 = new threeNamespace20(11987711), color3 = new threeNamespace20(11132927), color4 = new threeNamespace20(9363455), color5 = new threeNamespace20(16775665), GameClass43 = class {
		constructor(entry, timeValue = false) {
			this.scene = entry;
			this.sky = meshHelper2();
			this.mural = meshHelper();
			this.current = -1;
			this.projection = new threeNamespace18();
			this.view = new threeNamespace34();
			this.sun = new threeNamespace47(16773065, 2.48);
			this.light = new threeNamespace45(12905215, 10660302, 1.83);
			this.fill = new threeNamespace47(11525887, 1.09);
			this.ocean = new threeNamespace24(new threeNamespace40(390, 390), new threeNamespace26({
				vertexShader: textValue17,
				fragmentShader: textValue18,
				uniforms: {
					tick: { value: 0 },
					tint: { value: new threeNamespace20() },
					fog: { value: new threeNamespace20() },
					heat: { value: 0 }
				}
			}));
			this.buildings = [];
			this.fog = new threeNamespace29(13033456, 20, 113);
			this.prev = new threeNamespace20();
			let fallbackValue = timeValue && devicePixelRatio < 1.75;
			this.road = makeCanvasHelper(fallbackValue);
			timeValue && (this.road.anisotropy = fallbackValue ? 1 : 2);
			this.ground = new threeNamespace24(new threeNamespace40(13.84, 146), shaderMaterialHelper3(this.road, this.sun));
			entry.fog = this.fog;
			this.batches = new GameClass34(entry, true);
			this.ground.renderOrder = 3;
			this.ocean.renderOrder = 6;
			this.ground.rotation.x = -ratio2;
			this.ground.position.set(0, 0, -54);
			this.ground.receiveShadow = true;
			this.ocean.rotation.x = -ratio2;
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
			entry.add(this.ground, this.ocean, this.sky, this.mural, this.sun, this.light, this.fill, this.sun.target);
		}
		prepare(prepare, prepare2) {
			if (prepare === this.current || this.prepared?.zone === prepare && this.prepared.compact === prepare2) return;
			this.prepared?.b.dispose();
			let gameClass2 = new GameClass34(this.scene, true);
			this.prepared = {
				zone: prepare,
				compact: prepare2,
				b: gameClass2,
				buildings: this.construct(gameClass2, prepare, prepare2)
			};
		}
		setup(setup, setup2 = false) {
			this.current = setup;
			this.batches.dispose();
			let prepared = this.prepared;
			this.prepared = undefined;
			prepared && prepared.zone === setup && prepared.compact === setup2 ? (this.batches = prepared.b, this.buildings = prepared.buildings) : (prepared?.b.dispose(), this.buildings = this.construct(this.batches, setup, setup2));
		}
		construct(construct, construct2, construct3) {
			let sectorTheme = sectorThemes[construct2], constructItems = [];
			construct2 === 1 && (construct.define("track", doneHelper11(), 28, true, false, false), construct.define("railRoof", doneHelper7(), 8, true, false, false), construct.define("skyPlate", new threeNamespace40(12.84, 13.745).rotateX(-ratio2), 8, shaderMaterialHelper(), false, false), construct.define("ramp", doneHelper10(), 1, true, false, false), construct.define("signal", doneHelper8(), 16, true, false, false), construct.define("wind", doneHelper9(), 10, new threeNamespace21({
				vertexColors: true,
				transparent: true,
				opacity: .46,
				depthWrite: false
			}), false, false), construct.define("truss", doneHelper12(), 14, true, false, false), construct.define("span", doneHelper5(), 3, true, false, false), construct.define("pole", doneHelper6(), 14, true, false, false));
			construct.define("terminal", doneHelper3(sectorTheme), 1, shaderMaterialHelper2(), false, false);
			construct.define("barrier", doneHelper(sectorTheme.accent), 64, true, false, true);
			construct.define("railFar", new MeshBuilder().box([
				0,
				.324,
				0
			], [
				.676,
				.646,
				4
			], constantValue21).box([
				0,
				.34,
				0
			], [
				.71,
				.23,
				3.65
			], sectorTheme.accent).box([
				0,
				.662,
				0
			], [
				.61,
				.103,
				4
			], constantValue19).done(), 64, true, false, false);
			construct.define("lamp", doneHelper2(sectorTheme.accent), 16, true, false);
			construct.define("feature", doneHelper14(sectorTheme), 12, true, false, false);
			construct.define("towerBridge", doneHelper4(sectorTheme.accent), 8, true, false);
			construct.define("quay", doneHelper15(sectorTheme), 96, true, false, false);
			construct.define("ship", doneHelper16(sectorTheme.accent), 4, true, false, false);
			for (let constructNumericValue = 0; constructNumericValue < 4; constructNumericValue++) construct.define("tower" + constructNumericValue, doneHelper13(constructNumericValue, sectorTheme, construct3), 86, true, false, false);
			let seededRngResult = seededRng(69013 + construct2);
			for (let sidesLR22 of sidesLR2) for (let constructNumericValue = 0; constructNumericValue < 38; constructNumericValue++) {
				let constructRemainder = constructNumericValue % 3, includesResult = [
					"ice",
					"desert",
					"forest",
					"lava"
				].includes(sectorTheme.theme), constructTotal = 4 + seededRngResult() * 5 + constructRemainder * 1.46;
				constructItems.push({
					x: sidesLR22 * (16 + seededRngResult() * 10 + constructRemainder * 15),
					y: -7.1,
					z: seededRngResult() * 139,
					w: constructTotal * (includesResult ? 1.51 : 1),
					h: 5.8 + seededRngResult() * (constructRemainder === 0 ? 9 : 17) + constructRemainder * 3.9,
					k: constructNumericValue % 4,
					r: seededRngResult() * (includesResult ? 2 : .233)
				});
			}
			return constructItems;
		}
		update(update, update2, update3, update4, update5 = false, update6 = update, update7 = 1, update8, update9 = 0, update10 = false, update11 = 0, update12 = update10 ? 1 : 0, update13 = 0, update14 = 0, update15 = 0, update16 = 30) {
			update !== update6 && update7 <= 0 && (update = update6, update7 = 1);
			let updateFallbackValue = update === 1 && update11 >= 6 && update11 <= 8, updateFallbackValue2 = update !== update6 && update7 < 1;
			this.behind && (!updateFallbackValue2 || this.behind.zone !== update6 || this.current !== update) && (this.behind.b.dispose(), this.behind = undefined);
			updateFallbackValue2 && !this.behind ? (this.current !== update6 && this.setup(update6, update5), update7 > 0 && (this.behind = {
				b: this.batches,
				buildings: this.buildings,
				zone: update6
			}, this.batches = new GameClass34(this.scene, true), this.setup(update, update5))) : update !== this.current && this.setup(update, update5);
			let updateItem = items98[update6], updateItem2 = items98[update], updateProduct = update7 * update7 * (3 - 2 * update7), lerpResult = lerp(updateItem.night, updateItem2.night, updateProduct);
			this.sun.color.copy(updateItem.sun).lerp(updateItem2.sun, updateProduct);
			this.sun.intensity = lerp(2.75, 2.06, lerpResult);
			this.fill.intensity = lerp(1.17, 1.65, lerpResult);
			this.light.intensity = lerp(1.86, 1.41, lerpResult);
			this.prev.copy(updateItem.haze).lerp(updateItem2.haze, updateProduct);
			dataObject32.skyTint.value.copy(updateItem.sky).lerp(updateItem2.sky, updateProduct).lerp(color2, .28);
			dataObject32.upright.value = update11 >= 6 && update11 <= 8 ? 0 : 1;
			dataObject32.sunTint.value.copy(this.sun.color);
			dataObject32.airTint.value.copy(this.prev);
			dataObject32.night.value = lerpResult;
			dataObject32.urban.value = lerp(updateItem.urban, updateItem2.urban, updateProduct);
			this.fog.color.copy(this.prev);
			let uniforms = this.mural.material.uniforms, updateChosenValue = update === 4 && update15 % 20 === 15 ? 11 : update, updateChosenValue2 = update6 === 4 && (update15 - 1) % 20 === 15 ? 11 : update6, updateItem3 = items68[updateChosenValue >> 2], updateItem4 = items68[updateChosenValue2 >> 2], updateFallbackValue3 = !updateFallbackValue && updateItem3.ready;
			if (this.mural.visible = updateFallbackValue3 || updateFallbackValue && !!dataObject29.value, this.sky.visible = this.ocean.visible = !this.mural.visible, uniforms.tick.value = update3, uniforms.aspect.value = innerWidth / innerHeight, uniforms.drift.value = (update8?.position.x || 0) * .003, uniforms.roll.value = 0, uniforms.expanse.value = update8 && innerWidth >= 960 && innerWidth > innerHeight * 1.04 ? Math.min(1, Math.max(0, (update8.position.y - 9.2) / 4.3)) : 0, uniforms.haze.value.copy(this.prev), dataObject32.decals.value.copy(updateItem.trim).lerp(updateItem2.trim, updateProduct), dataObject32.metal.value = updateFallbackValue ? 0 : lerp(updateItem.night, updateItem2.night, updateProduct), updateFallbackValue3) {
				dataObject31.value = -1;
				uniforms.land.value = updateItem3.map;
				uniforms.lastLand.value = updateItem4.ready ? updateItem4.map : updateItem3.map;
				uniforms.tile.value.set((updateChosenValue & 1) * .5, (updateChosenValue >> 1 & 1) * .5);
				uniforms.lastTile.value.set((updateChosenValue2 & 1) * .5, (updateChosenValue2 >> 1 & 1) * .5);
				uniforms.oldRail.value = +(update15 === 9 && !!dataObject29.value);
				let updateComputedValue = Math.min(1, update7 * 2.6);
				uniforms.blend.value = update15 === 9 && uniforms.oldRail.value ? Math.min(1, update16 / 4.2) : updateItem4.ready && update6 !== update ? updateComputedValue * updateComputedValue * (3 - 2 * updateComputedValue) : 1;
			}
			if (updateFallbackValue) {
				let updateChosenValue = update11 === 8 ? 2 : update11 === 7 ? 1 : 0;
				dataObject31.value = updateChosenValue;
				uniforms.board.value = updateChosenValue === 2 ? Math.min(1, update16 / 3.74) : update14;
				uniforms.drift.value = (update8?.position.x || 0) * .003;
				uniforms.roll.value = update8?.rotation.z || 0;
				dataObject32.airTint.value.setHex(updateChosenValue === 2 ? 4272003 : 16761223);
				dataObject32.skyTint.value.setHex(updateChosenValue === 2 ? 8684543 : 11185893);
				dataObject32.sunTint.value.setHex(updateChosenValue === 2 ? 15391743 : 16769213);
				updateChosenValue === 1 && (dataObject32.airTint.value.lerp(color3, update14), dataObject32.skyTint.value.lerp(color4, update14), dataObject32.sunTint.value.lerp(color5, update14));
				dataObject32.night.value = updateChosenValue === 2 ? 1 : 0;
				uniforms.haze.value.copy(dataObject32.airTint.value);
			}
			let uniforms2 = this.sky.material.uniforms;
			uniforms2.skyColor.value.copy(updateItem.sky).lerp(updateItem2.sky, updateProduct);
			uniforms2.fogColor.value.copy(this.prev);
			uniforms2.sunColor.value.copy(this.sun.color);
			uniforms2.night.value = lerpResult;
			uniforms2.orbit.value = lerp(updateItem.orbit, updateItem2.orbit, updateProduct);
			let uniforms3 = this.ocean.material.uniforms;
			uniforms3.tint.value.copy(updateItem.sea).lerp(updateItem2.sea, updateProduct);
			uniforms3.fog.value.copy(this.prev);
			uniforms3.heat.value = lerp(updateItem.heat, updateItem2.heat, updateProduct);
			let batches = this.batches, behind = this.behind, updateDifference3 = update7 * 134 - 112, updateChosenValue3 = update8 ? this.view.setFromProjectionMatrix(this.projection.multiplyMatrices(update8.projectionMatrix, update8.matrixWorldInverse)) : undefined;
			batches.start(updateChosenValue3);
			behind?.b.start(updateChosenValue3);
			let updateProduct2 = update9 * numericValue26, updateTotal = update2 + update13 * 8.4, updateChosenValue4 = update10 ? productHelper9(update14) : 0, updateTotal2 = updateProduct2 + updateChosenValue4 * 125, updateProduct3 = -26 * updateChosenValue4, updateFallbackValue4 = update9 < 1 || update10 && updateChosenValue4 < 1;
			if (this.ground.visible = updateFallbackValue4, this.ground.position.x = -updateTotal2, this.ground.position.y = updateProduct3, dataObject32.phase.value = update3, dataObject32.roadZ.value = updateTotal, this.sky.material.uniforms.tick.value = update3, this.ocean.material.uniforms.tick.value = update3 + update2 * .16, this.fog.near = lerp(24, 20, update4), this.fog.far = lerp(109, 98, update4), updateFallbackValue) {
				if (update12 > 0 || update9 > 0) {
					let updateDifference2 = 9.36 + (numericValue26 - 9.36) * update12 - updateProduct2, updateProduct = -5.67 * (1 - update12), updateTotal = .39 + .61 * update12, updateRemainder = (update2 * numericValue27 + update13 * 4.4) % 14;
					for (let updateComputedValue = -1; updateComputedValue <= 5; updateComputedValue++) {
						let updateDifference = updateRemainder - updateComputedValue * 14;
						update12 < 1 && updateDifference < -37 * update12 - 4.8 || (batches.at("railRoof", updateDifference2, updateProduct, updateDifference, updateTotal, 1, 1), batches.at("skyPlate", updateDifference2, updateProduct + .002, updateDifference, updateTotal, 1, 1));
					}
					if (update10 && update9 < 1 && batches.at("ramp", 6.71 - updateProduct2, .02 - 1.75 * update9 ** 8, .14), update9 > .04) {
						let updateTotal = update2 * numericValue28 + update13 * 26;
						for (let sidesLR22 of sidesLR2) {
							let updateRemainder = (updateTotal + (sidesLR22 < 0 ? 7 : 0)) % 18;
							for (let updateComputedValue = -1; updateComputedValue < 7; updateComputedValue++) batches.at("signal", sidesLR22 * 8.8 + updateDifference2, -6.5 * (1 - update9), updateRemainder - 18 * updateComputedValue);
							for (let updateNumericValue = 0; updateNumericValue < 4; updateNumericValue++) batches.at("wind", updateDifference2 + sidesLR22 * 6.81, -3.49 * (1 - update9), (updateTotal * 1.31 + (sidesLR22 < 0 ? 9 : 0)) % 28 - updateNumericValue * 28 - 15, 1, 1, 1, sidesLR22 > 0 ? 0 : Math.PI);
						}
					}
				}
				if (updateFallbackValue4) {
					if (update12 < 1) for (let updateComputedValue = -1; updateComputedValue <= 9; updateComputedValue++) batches.at("track", 8.79 + 4.83 * update12, -4.18 * update12, update2 % 12 - updateComputedValue * 12);
					for (let updateNumericValue = 0; updateNumericValue < 13; updateNumericValue++) batches.at("pole", -6.98 - updateTotal2, .1 + updateProduct3, updateTotal % 8 + 2 - updateNumericValue * 8);
					let updateDifference = 36 - (updateTotal + 5) % 73;
					for (let updateNumericValue = 0; updateNumericValue < 2; updateNumericValue++) {
						let updateTotal = updateDifference + 73 * updateNumericValue;
						update12 < .5 && updateTotal > 7 && updateTotal < 98 && batches.at("span", -updateProduct2, Math.max(0, 25 - updateTotal) * 1.19 + update9 * 16 + update12 * 16, -updateTotal, 1, 1, 1);
					}
					for (let updateNumericValue = 0; updateNumericValue < 4; updateNumericValue++) batches.at("truss", -14.89 - updateTotal2, -7.43 + updateProduct3, (updateTotal + 3) % 32 - 32 * updateNumericValue);
				}
			}
			let updateChosenValue5 = updateFallbackValue3 ? uniforms.expanse.value : 0;
			for (let sidesLR22 of sidesLR2) {
				for (let updateComputedValue = -3; updateComputedValue < (update5 ? 22 : 27); updateComputedValue++) {
					if (updateFallbackValue && (sidesLR22 > 0 || !updateFallbackValue4)) continue;
					let updateDifference = updateTotal % 4 - 4 * updateComputedValue;
					(behind && updateDifference > updateDifference3 ? behind.b : batches).at(updateComputedValue > (update5 ? 4 : 10) ? "railFar" : "barrier", sidesLR22 * 6.835 - updateTotal2, updateProduct3, updateDifference);
				}
				if (!updateFallbackValue) {
					for (let updateNumericValue = 0; updateNumericValue < (update5 ? 4 : 6); updateNumericValue++) {
						let updateDifference = (update2 + 9) % 21 + 2 - updateNumericValue * 21;
						(behind && updateDifference > updateDifference3 ? behind.b : batches).at("lamp", sidesLR22 * 7.349, 0, updateDifference, 1, 1, 1, sidesLR22 > 0 ? Math.PI : 0);
					}
					for (let updateNumericValue = 0; updateNumericValue < (update5 ? 2 : 3); updateNumericValue++) {
						let updateDifference = (update2 * .91 + 27 + sidesLR22 * 10) % 49 - 49 * updateNumericValue - 16, updateChosenValue = behind && updateDifference > updateDifference3 ? behind.b : batches;
						(!updateFallbackValue3 || updateDifference > -46) && updateChosenValue.at("feature", sidesLR22 * (14.34 + updateChosenValue5 * 1.2), -5.4 - updateChosenValue5 * Math.max(0, -updateDifference - 4) * .82, updateDifference, 1.18, updateFallbackValue3 ? 1.08 : 1.49, 1.23, sidesLR22 < 0 ? -.282 : Math.PI + .262);
						let updateDifference2 = (update2 + 31) % 59 - 59 * updateNumericValue, updateChosenValue2 = behind && updateDifference2 > updateDifference3 ? behind.b : batches;
						(!updateFallbackValue3 || updateDifference2 > -33) && updateChosenValue2.at("towerBridge", sidesLR22 * 7.958, 0, updateDifference2, 1, 1, 1, sidesLR22 > 0 ? Math.PI : 0);
					}
				}
			}
			let updateComputedValue = Math.max(.22, innerWidth / innerHeight * .51);
			for (let updateConstantValue = 0; updateConstantValue < (behind ? 2 : 1); updateConstantValue++) {
				let updateChosenValue = updateConstantValue ? behind.buildings : this.buildings, updateChosenValue2 = updateConstantValue ? behind.b : batches, updateChosenValue3 = updateConstantValue ? behind.zone : this.current;
				if (!updateFallbackValue) for (let updateItem of updateChosenValue) {
					let updateDifference = (update2 * .68 + updateItem.z) % 139 - 113;
					if (updateDifference > 11 || updateDifference < -103 || Math.abs(updateItem.x) - updateItem.w * 1.48 > 9 + updateComputedValue * (25 - updateDifference) || updateFallbackValue3 && (Math.abs(updateItem.x) > 29 || updateDifference < -33) || update5 && (Math.abs(updateItem.x) > 45 || updateDifference < -86 && updateItem.k % 2 === 1)) continue;
					let updateChosenValue = behind ? Math.min(1, Math.max(0, (updateConstantValue ? updateDifference - updateDifference3 : updateDifference3 - updateDifference) / 9)) : 1;
					if (updateChosenValue === 0) continue;
					let updateProduct = updateChosenValue5 * Math.max(0, -updateDifference - 3) * .86;
					updateChosenValue2.at("tower" + updateItem.k, updateItem.x, updateItem.y - updateProduct, updateDifference, updateItem.w, updateItem.h * updateChosenValue * (updateFallbackValue3 ? .56 : 1), updateItem.w, updateItem.r);
					updateChosenValue3 !== 4 && updateChosenValue3 !== 1 && (!update5 || updateDifference > -44) && updateChosenValue2.at("quay", updateItem.x, -6.07 - updateProduct, updateDifference, updateItem.w, updateChosenValue, updateItem.w, updateItem.r);
				}
			}
			updateFallbackValue3 && batches.at("terminal", 0, -.91, -100 + .69 * Math.sin(update2 * .028), .86, .91, .86);
			for (let updateNumericValue = 0; updateNumericValue < (updateFallbackValue ? 0 : 3); updateNumericValue++) {
				let updateProduct = ((update3 * (3.8 + updateNumericValue * .222) + updateNumericValue * 41 + 16) % 124 - 62) * (updateNumericValue === 1 ? -1 : 1);
				batches.at("ship", updateProduct, 6 + updateNumericValue * 2.15 + Math.sin(update3 * 1.4 + updateNumericValue) * .74, -(41 + updateNumericValue * 17), .78, .78, .78, updateNumericValue === 1 ? 1.15 : -1.21, .034, .199);
			}
			batches.end();
			behind?.b.end();
		}
	};
	var { cos: cosFn8, sin: sinFn11, PI: math65 } = Math, twoPI = math65 * 2, constantValue50 = 1055277, constantValue51 = 594983, constantValue52 = 12863256, colorD = 16769916, constantValue53 = 16120314, constantValue54 = 2451666, rotateXZ = (rotateXZ2, rotateXZ3, rotateXZ4, rotateXZ5 = 0) => [
		rotateXZ3 * cosFn8(rotateXZ2) - rotateXZ5 * sinFn11(rotateXZ2),
		rotateXZ4,
		rotateXZ3 * sinFn11(rotateXZ2) + rotateXZ5 * cosFn8(rotateXZ2)
	];
	function boxPart2(boxPart22, boxPart23, boxPart24, boxPart25, boxPart26, boxPart27, boxPart28, boxPart29, boxPart210 = .1, boxPart211 = 1) {
		boxPart22.box(rotateXZ(boxPart23, boxPart24, boxPart25), [
			boxPart27,
			boxPart28,
			boxPart26
		], boxPart29, boxPart210, [
			-boxPart23,
			0,
			0
		], boxPart211);
	}
	function boxPart(boxPart3, boxPart4, boxPart5, boxPart6, boxPart7, boxPart8 = 1) {
		boxPart3.fin(boxPart5.map(([sourceItems, sourceItems2]) => rotateXZ(boxPart4, sourceItems, sourceItems2, -boxPart6 * .5)), boxPart7, [
			-sinFn11(boxPart4) * boxPart6,
			0,
			cosFn8(boxPart4) * boxPart6
		], boxPart8);
	}
	function helperFunction74(index, numericValue23, numericValue24, numericValue25, state) {
		for (let numericValue22 = 0; numericValue22 < numericValue23; numericValue22++) {
			let ratio = twoPI * (numericValue22 + .5) / numericValue23;
			boxPart(index, ratio, [
				[numericValue24, numericValue25 + .17],
				[numericValue24 + .26, numericValue25 - .09],
				[numericValue24 + .255, numericValue25 - .48],
				[numericValue24, numericValue25 - .365]
			], .108, constantValue19);
			boxPart(index, ratio, [
				[numericValue24 + .035, numericValue25 + .09],
				[numericValue24 + .222, numericValue25 - .11],
				[numericValue24 + .22, numericValue25 - .4],
				[numericValue24 + .03, numericValue25 - .313]
			], .126, state);
			boxPart(index, ratio, [
				[numericValue24 + .051, numericValue25 - .21],
				[numericValue24 + .207, numericValue25 - .27],
				[numericValue24 + .21, numericValue25 - .322],
				[numericValue24 + .051, numericValue25 - .266]
			], .134, constantValue21, 1.05);
		}
	}
	function tubePart(tubePart2, tubePart3, tubePart4, tubePart5) {
		tubePart2.tube([
			0,
			tubePart4,
			0
		], tubePart3, .155, constantValue17, [
			0,
			0,
			0
		], tubePart3 * 1.12, 12);
		tubePart2.tube([
			0,
			tubePart4 - .067,
			0
		], tubePart3 * 1.01, .08, constantValue20, [
			0,
			0,
			0
		], tubePart3 * 1.02, 12);
		tubePart2.tube([
			0,
			tubePart4 - .11,
			0
		], tubePart3 * .78, .056, constantValue51);
		tubePart2.tube([
			0,
			tubePart4 - .148,
			0
		], tubePart3 * .62, .035, tubePart5, [
			0,
			0,
			0
		], tubePart3 * .57, 12, 1.72);
		tubePart2.tube([
			0,
			tubePart4 - .17,
			0
		], tubePart3 * .33, .015, 16774590, [
			0,
			0,
			0
		], tubePart3 * .3, 10, 1.46);
	}
	function meshBuilderHelper() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.tube([
			0,
			-.045,
			0
		], .602, 1.34, constantValue50, [
			0,
			0,
			0
		], .62, 12).tube([
			0,
			.755,
			0
		], .599, .435, constantValue26, [
			0,
			0,
			0
		], .492, 12).tube([
			0,
			.979,
			0
		], .498, .15, constantValue30, [
			0,
			0,
			0
		], .39, 12).tube([
			0,
			1.082,
			0
		], .395, .105, constantValue20, [
			0,
			0,
			0
		], .268, 12).tube([
			0,
			1.164,
			0
		], .241, .106, constantValue19).tube([
			0,
			1.24,
			0
		], .147, .085, constantValue27, [
			0,
			0,
			0
		], .108, 10, 1.32);
		for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
			let ratio = numericValue22 * twoPI / 6;
			if (boxPart2(meshBuilder, ratio, .596, .001, .489, .137, .69, numericValue22 % 2 ? 16745755 : 16752939, .155), boxPart2(meshBuilder, ratio, .662, -.192, .352, .025, .065, constantValue52, .03), numericValue22 % 2) for (let item of [-1, 1]) meshBuilder.box(rotateXZ(ratio, .666, .035, item * .073), [
				.02,
				.32,
				.063
			], constantValue53, .03, [
				-ratio,
				0,
				0
			]);
			else {
				boxPart2(meshBuilder, ratio, .667, .065, .36, .025, .226, constantValue19, .07);
				for (let computedValue = -1; computedValue <= 1; computedValue++) meshBuilder.box(rotateXZ(ratio, .684, .063, computedValue * .084), [
					.013,
					.109,
					.042
				], colorD, .04, [
					-ratio,
					0,
					0
				], 1.6);
			}
			boxPart2(meshBuilder, ratio, .587, -.557, .201, .16, .236, constantValue18, .18);
			meshBuilder.ball(rotateXZ(ratio, .672, -.57), [
				.044,
				.044,
				.044
			], constantValue20, [
				0,
				0,
				0
			], 1.34, 6);
		}
		return meshBuilder.tube([
			0,
			.434,
			0
		], .695, .131, constantValue18, [
			0,
			0,
			0
		], .695, 12).tube([
			0,
			.515,
			0
		], .688, .07, constantValue20, [
			0,
			0,
			0
		], .62, 12).tube([
			0,
			.687,
			0
		], .581, .122, constantValue21, [
			0,
			0,
			0
		], .55, 12).tube([
			0,
			-.418,
			0
		], .683, .099, constantValue27, [
			0,
			0,
			0
		], .684, 12).tube([
			0,
			-.755,
			0
		], .66, .14, constantValue27, [
			0,
			0,
			0
		], .692, 12).tube([
			0,
			-.891,
			0
		], .48, .158, constantValue18, [
			0,
			0,
			0
		], .62, 12), helperFunction74(meshBuilder, 4, .445, -.96, constantValue27), tubePart(meshBuilder, .387, -1.085, constantValue26), meshBuilder;
	}
	function helperFunction75(index, numericValue25, numericValue26, numericValue27, numericValue28, numericValue29, numericValue30, options = 0) {
		let handler37 = (numericValue22, numericValue23, numericValue24) => [
			numericValue25 + cosFn8(numericValue30 + twoPI * numericValue24 / 6) * numericValue22 * numericValue28,
			numericValue26 + numericValue23 * numericValue29,
			numericValue27 + sinFn11(numericValue30 + twoPI * numericValue24 / 6) * numericValue22 * numericValue28
		], items69 = [
			1529019,
			2918140,
			748746,
			1675220,
			1600694,
			3647725
		], chosenValue = options ? [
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
		], handler38 = (uCoord, distance, measure, greenChannel, numericValue22) => {
			let ratio = index.vertices.length / 3, normalizeResult = new threeNamespace13().subVectors(new threeNamespace13(distance[0], distance[1], distance[2]), new threeNamespace13(uCoord[0], uCoord[1], uCoord[2])).cross(new threeNamespace13(measure[0], measure[1], measure[2]).sub(new threeNamespace13(uCoord[0], uCoord[1], uCoord[2]))).normalize(), color = new threeNamespace20(greenChannel);
			for (let item of [
				uCoord,
				distance,
				measure
			]) index.vertices.push(...item), index.normals.push(...normalizeResult.toArray()), index.rgb.push(color.r * numericValue22, color.g * numericValue22, color.b * numericValue22);
			index.indices.push(ratio, ratio + 1, ratio + 2);
		};
		for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
			let distance = handler37(.52, 0, numericValue22), measure = handler37(.52, 0, numericValue22 + 1), greenChannel = handler37(1, .32 + numericValue22 % 2 * .09, numericValue22), xCoord = handler37(1, .32 + (numericValue22 + 1) % 2 * .09, numericValue22 + 1), items68 = [
				numericValue25 + numericValue28 * .17,
				numericValue26 + numericValue29,
				numericValue27 - numericValue28 * .09
			];
			handler38(distance, greenChannel, measure, items69[numericValue22], .99);
			handler38(greenChannel, xCoord, measure, chosenValue[(numericValue22 + 3) % 6], .9);
			handler38(greenChannel, items68, xCoord, chosenValue[numericValue22], 1.12);
			numericValue22 % 2 === 0 && index.bar(greenChannel, items68, numericValue28 * .048, 14942207, numericValue28 * .009, 4, 1.25);
		}
	}
	function meshBuilderHelper2() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.tube([
			0,
			-.44,
			0
		], .305, 1.48, constantValue19, [
			0,
			0,
			0
		], .39, 10);
		helperFunction75(meshBuilder, 0, -.258, 0, .413, 2.19, .25);
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
			let total2 = twoPI * numericValue22 / 3 + .19;
			boxPart(meshBuilder, total2, [
				[.24, -.97],
				[.66, -1.418],
				[.71, -.889],
				[.36, .12]
			], .157, constantValue23);
			boxPart(meshBuilder, total2, [
				[.34, -.81],
				[.62, -1.127],
				[.617, -.856],
				[.364, -.16]
			], .185, constantValue24);
			boxPart(meshBuilder, total2, [
				[.38, -.15],
				[.501, .092],
				[.61, .92],
				[.32, .412]
			], .114, constantValue20);
			boxPart(meshBuilder, total2, [
				[.403, -.04],
				[.484, .138],
				[.571, .815],
				[.386, .37]
			], .135, constantValue54);
			boxPart2(meshBuilder, total2, .356, -.452, .25, .144, .65, constantValue22);
			boxPart2(meshBuilder, total2, .443, -.407, .068, .038, .388, constantValue25, .04, 1.4);
		}
		return meshBuilder.tube([
			0,
			-.16,
			0
		], .451, .123, constantValue20).tube([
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
		], .405, .112, constantValue27).tube([
			0,
			-1.03,
			0
		], .35, .115, constantValue18), tubePart(meshBuilder, .28, -1.191, constantValue25), meshBuilder;
	}
	function meshBuilderHelper3(index = false) {
		let meshBuilder = new MeshBuilder(true), chosenValue = index ? 16726057 : constantValue27;
		meshBuilder.tube([
			0,
			0,
			0
		], .282, 1.3, constantValue19, [
			0,
			0,
			0
		], .34, 10).tube([
			0,
			.715,
			0
		], .327, .22, index ? 14951186 : constantValue53, [
			0,
			0,
			0
		], .272, 10).tube([
			0,
			.957,
			0
		], .272, .28, chosenValue, [
			0,
			0,
			0
		], .08, 10, 1.3).tube([
			0,
			.28,
			0
		], .369, .133, index ? colorD : constantValue27);
		for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
			let product3 = numericValue22 * math65 * .5;
			boxPart2(meshBuilder, product3, .3, -.107, .19, .096, .534, index ? constantValue29 : constantValue53, .1);
			boxPart2(meshBuilder, product3, .351, -.081, .068, .021, .37, index ? colorD : constantValue24, .06, 1.16);
			boxPart(meshBuilder, product3, [
				[.223, .04],
				[.558, -.715],
				[.53, -.921],
				[.248, -.633]
			], .089, index ? constantValue28 : constantValue23);
			boxPart(meshBuilder, product3, [
				[.255, -.146],
				[.503, -.7],
				[.51, -.802],
				[.247, -.512]
			], .115, chosenValue, 1.16);
		}
		return meshBuilder.tube([
			0,
			-.58,
			0
		], .328, .104, constantValue20), tubePart(meshBuilder, .255, -.758, index ? constantValue26 : constantValue25), meshBuilder;
	}
	function meshBuilderHelper4() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.tube([
			0,
			.004,
			0
		], .334, 1.6, constantValue19).tube([
			0,
			.99,
			0
		], .308, .53, constantValue27, [
			0,
			0,
			0
		], .113, 10).tube([
			0,
			.556,
			0
		], .416, .17, constantValue21).tube([
			0,
			-.69,
			0
		], .42, .17, constantValue27);
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
			let total2 = numericValue22 * twoPI / 3 + .02, rotateXZResult = rotateXZ(total2, .473, -.09);
			meshBuilder.tube(rotateXZResult, .19, 1.183, constantValue18);
			meshBuilder.tube(rotateXZ(total2, .473, .37), .21, .61, constantValue21);
			meshBuilder.tube(rotateXZ(total2, .473, .821), .185, .3, 16751117, [
				0,
				0,
				0
			], .037, 8, 1.1);
			meshBuilder.tube(rotateXZ(total2, .473, -.709), .207, .18, constantValue27);
			meshBuilder.tube(rotateXZ(total2, .473, -.897), .16, .212, constantValue17);
			meshBuilder.tube(rotateXZ(total2, .473, -1.021), .118, .042, constantValue25, [
				0,
				0,
				0
			], .132, 8, 1.4);
			boxPart(meshBuilder, total2, [
				[.555, .19],
				[.96, -.557],
				[1.004, -.98],
				[.555, -.681]
			], .131, 1327790);
			boxPart(meshBuilder, total2, [
				[.626, -.042],
				[.935, -.571],
				[.949, -.811],
				[.623, -.563]
			], .15, 16755998, 1.04);
			boxPart(meshBuilder, total2, [
				[.617, -.39],
				[.963, -.702],
				[.96, -.811],
				[.617, -.509]
			], .164, constantValue21);
		}
		return tubePart(meshBuilder, .296, -.958, constantValue25), meshBuilder;
	}
	function meshBuilderHelper5() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.tube([
			0,
			-.528,
			0
		], .42, 1.02, constantValue18).tube([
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
		], .54, .14, constantValue27).tube([
			0,
			-.262,
			0
		], .62, .161, constantValue17).tube([
			0,
			-.145,
			0
		], .58, .122, constantValue20).ball([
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
		], .325, .373, constantValue26, [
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
		for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) {
			let total2 = numericValue22 * twoPI / 5 + .17, rotateXZResult = rotateXZ(total2, .49, -.14);
			boxPart2(meshBuilder, total2, .55, -.554, .131, .139, .415, 1453940, .08);
			boxPart2(meshBuilder, total2, .629, -.506, .067, .017, .263, constantValue25, .06, 1.38);
			helperFunction75(meshBuilder, rotateXZResult[0], rotateXZResult[1], rotateXZResult[2], .213, 1.304, total2, 1);
			let total3 = total2 + math65 / 5;
			boxPart(meshBuilder, total3, [
				[.29, -.736],
				[.708, -1.37],
				[.692, -.78],
				[.326, -.24]
			], .102, 1453147);
			boxPart(meshBuilder, total3, [
				[.41, -.67],
				[.653, -1.182],
				[.664, -.825],
				[.47, -.46]
			], .132, constantValue24);
			boxPart2(meshBuilder, total3, .5, -.033, .147, .193, .405, constantValue27);
		}
		return tubePart(meshBuilder, .37, -1.064, constantValue26), meshBuilder;
	}
	function meshBuilderHelper6() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.tube([
			0,
			-.065,
			0
		], .418, 1.54, constantValue17, [
			0,
			0,
			0
		], .54, 10).tube([
			0,
			.853,
			0
		], .545, .45, constantValue29, [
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
		], .559, .122, constantValue21).tube([
			0,
			-.471,
			0
		], .575, .152, constantValue28);
		for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
			let ratio = math65 * numericValue22 / 2;
			boxPart(meshBuilder, ratio, [
				[.35, .19],
				[.717, .57],
				[.756, -.473],
				[.477, -.724]
			], .36, constantValue28);
			boxPart2(meshBuilder, ratio, .548, .051, .294, .081, .54, 16732711);
			boxPart2(meshBuilder, ratio, .67, .052, .132, .064, .414, 16765290, .02, 1.58);
			boxPart(meshBuilder, ratio, [
				[.421, -.13],
				[.809, -.444],
				[.89, -1.11],
				[.381, -.726]
			], .113, constantValue29);
			boxPart(meshBuilder, ratio, [
				[.51, -.32],
				[.778, -.484],
				[.844, -.917],
				[.55, -.58]
			], .138, constantValue21);
			boxPart2(meshBuilder, ratio, .484, -.231, .245, .083, .234, constantValue26);
		}
		return tubePart(meshBuilder, .36, -.906, constantValue26), meshBuilder;
	}
	function helperFunction76(index) {
		let handler37 = (xCoord, point, yCoord) => index.define(xCoord, point.done(), yCoord, true, false, false), handler38 = (numericValue22) => {
			let meshBuilder = new MeshBuilder(true), conditionFlag2 = numericValue22 === 0, conditionFlag3 = numericValue22 === 2, chosenValue = conditionFlag2 ? 16748832 : conditionFlag3 ? 776139 : 4883455, chosenValue2 = conditionFlag2 ? 10091263 : conditionFlag3 ? 8126452 : 6873343, chosenValue3 = conditionFlag3 ? 2 : 3;
			meshBuilder.tube([
				0,
				.1,
				0
			], .155, 1.32, chosenValue, [
				0,
				0,
				0
			], .237, 7, 1.53);
			meshBuilder.tube([
				0,
				.71,
				0
			], .02, .49, constantValue53, [
				0,
				0,
				0
			], .164, 7, 1.4);
			meshBuilder.tube([
				0,
				-.42,
				0
			], .32, .128, constantValue18, [
				0,
				0,
				0
			], .285, 8);
			meshBuilder.tube([
				0,
				-.55,
				0
			], .243, .148, conditionFlag2 ? colorD : chosenValue2, [
				0,
				0,
				0
			], .13, 8, 1.45);
			for (let numericValue22 = 0; numericValue22 < chosenValue3; numericValue22++) {
				let ratio = numericValue22 * twoPI / chosenValue3, total2 = ratio + .12;
				boxPart(meshBuilder, ratio, [
					[.16, .62],
					[.468, .149],
					[.648, -.758],
					[.32, -.423]
				], .165, conditionFlag2 ? 1084873 : constantValue23, 1.06);
				boxPart(meshBuilder, ratio, [
					[.16, .62],
					[.469, .15],
					[.648, -.76],
					[.43, -.21]
				], .179, chosenValue2, 1.31);
				meshBuilder.bar(rotateXZ(total2, .36, -.34), rotateXZ(total2, .224, .54), .071, constantValue21, .026, 4, 1.29);
				conditionFlag3 && boxPart2(meshBuilder, ratio, .45, -.43, .166, .134, .35, chosenValue2, .027, 1.36);
			}
			return meshBuilder;
		};
		handler37("meltCage", handler38(0), 24);
		handler37("ionCage", handler38(1), 24);
		handler37("forkCage", handler38(2), 24);
		handler37("bomb", meshBuilderHelper(), 10);
		handler37("lance", meshBuilderHelper2(), 10);
		handler37("cluster", meshBuilderHelper4(), 10);
		handler37("breachShell", meshBuilderHelper5(), 10);
		handler37("hunter", meshBuilderHelper6(), 18);
		handler37("dive", meshBuilderHelper3(true), 32);
		handler37("wingDart", meshBuilderHelper3(), 14);
		let meshBuilder = new MeshBuilder();
		helperFunction75(meshBuilder, 0, 0, 0, .3, 1.95, 0);
		handler37("prong", meshBuilder, 112);
		let handler39 = (xCoord, numericValue24) => {
			let meshBuilder = new MeshBuilder(true);
			for (let [item, item2, item3] of xCoord) {
				let color = new threeNamespace20(item3);
				for (let numericValue22 = 0; numericValue22 < numericValue24; numericValue22++) {
					let ratio = numericValue22 * twoPI / numericValue24;
					meshBuilder.vertices.push(item2 * cosFn8(ratio), item, item2 * sinFn11(ratio));
					meshBuilder.normals.push(cosFn8(ratio), 0, sinFn11(ratio));
					meshBuilder.rgb.push(color.r, color.g, color.b);
				}
			}
			for (let numericValue23 = 1; numericValue23 < xCoord.length; numericValue23++) for (let numericValue22 = 0; numericValue22 < numericValue24; numericValue22++) {
				let total2 = (numericValue23 - 1) * numericValue24 + numericValue22, total3 = (numericValue23 - 1) * numericValue24 + (numericValue22 + 1) % numericValue24;
				meshBuilder.indices.push(total2, total2 + numericValue24, total3, total3, total2 + numericValue24, total3 + numericValue24);
			}
			let product3 = numericValue24 * (xCoord.length - 1);
			for (let numericValue22 = 1; numericValue22 < numericValue24 - 1; numericValue22++) meshBuilder.indices.push(0, numericValue22, numericValue22 + 1, product3, product3 + numericValue22 + 1, product3 + numericValue22);
			return meshBuilder;
		};
		handler37("slug", handler39([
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
		handler37("leadPin", handler39([
			[
				-.32,
				.175,
				6926303
			],
			[
				.29,
				.156,
				constantValue20
			],
			[
				.47,
				.037,
				constantValue25
			]
		], 4), 140);
		handler37("shellLite", handler39([
			[
				-.55,
				.219,
				16766280
			],
			[
				-.35,
				.385,
				constantValue27
			],
			[
				.22,
				.366,
				constantValue17
			],
			[
				.43,
				.348,
				constantValue26
			],
			[
				.71,
				.095,
				16768391
			]
		], 6), 185);
		let meshBuilder2 = new MeshBuilder(true);
		meshBuilder2.fin([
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
		meshBuilder2.bar([
			0,
			-.28,
			.12
		], [
			0,
			.95,
			.08
		], .065, constantValue21, .018, 5, 1.18);
		meshBuilder2.tube([
			0,
			-.345,
			0
		], .153, .22, constantValue18, [
			0,
			0,
			0
		], .142, 5);
		handler37("icicle", meshBuilder2, 245);
		let meshBuilder3 = new MeshBuilder(true);
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
			let ratio = numericValue22 * twoPI / 3;
			boxPart(meshBuilder3, ratio, [
				[.056, -.21],
				[.488, -.46],
				[.334, .13],
				[.121, .637]
			], .105, constantValue23);
			boxPart(meshBuilder3, ratio, [
				[.224, -.209],
				[.456, -.398],
				[.309, .1],
				[.243, .277]
			], .12, constantValue25, 1.31);
		}
		meshBuilder3.tube([
			0,
			.18,
			0
		], .193, 1.18, constantValue21, [
			0,
			0,
			0
		], .049, 6);
		handler37("triBlade", meshBuilder3, 196);
		handler37("shellFlake", new MeshBuilder(true).box([
			0,
			0,
			0
		], [
			1,
			.6,
			.47
		], constantValue20, .04), 115);
		let meshBuilder4 = new MeshBuilder(true);
		meshBuilder4.box([
			0,
			.05,
			0
		], [
			1.67,
			1.06,
			2.36
		], constantValue19, .23).box([
			0,
			.34,
			.31
		], [
			1.51,
			.74,
			1.24
		], constantValue29, .17).box([
			0,
			.42,
			.94
		], [
			1.18,
			.29,
			.23
		], constantValue17, .09).box([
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
		], constantValue18, .12);
		for (let item of [-1, 1]) meshBuilder4.fin([
			[
				item * .54,
				.36,
				.85
			],
			[
				item * 2.86,
				.08,
				.09
			],
			[
				item * 3.15,
				.24,
				-1.39
			],
			[
				item * .4,
				.29,
				-.91
			]
		], constantValue28, [
			0,
			.18,
			0
		]).box([
			item * 1.82,
			0,
			-.21
		], [
			.83,
			.93,
			1.87
		], constantValue19, .14).tube([
			item * 1.82,
			0,
			.71
		], .39, .49, constantValue18, [
			math65 / 2,
			0,
			0
		], .41, 8).tube([
			item * 1.82,
			0,
			.99
		], .29, .12, constantValue17, [
			math65 / 2,
			0,
			0
		], .29, 8).tube([
			item * 1.82,
			0,
			1.072
		], .16, .05, constantValue26, [
			math65 / 2,
			0,
			0
		], .17, 8, 2.4).box([
			item * 1.82,
			.46,
			-.92
		], [
			.27,
			.69,
			1.12
		], constantValue29, .08, [
			.25,
			0,
			-item * .29
		]).box([
			item * 1.18,
			-.13,
			.31
		], [
			.63,
			.67,
			1.61
		], constantValue18, .13).box([
			item * 1.18,
			-.13,
			1.12
		], [
			.49,
			.47,
			.24
		], constantValue51, .07).box([
			item * 1.18,
			-.13,
			1.246
		], [
			.24,
			.26,
			.07
		], constantValue26, .04, [
			0,
			0,
			0
		], 2.16);
		handler37("raider", meshBuilder4, 1);
		let rotateXResult = new threeNamespace40().rotateX(-math65 / 2), makeCanvasResult = makeCanvas(192, 192, (xCoord) => {
			let createRadialGradientResult = xCoord.createRadialGradient(96, 96, 1, 96, 96, 95);
			for (let [item, item2] of [
				[0, "#fc8125c9"],
				[.32, "#e64023a6"],
				[.69, "#8a142581"],
				[.78, "#400d20be"],
				[.85, "#fd4513fa"],
				[.89, "#ffae47"],
				[.92, "#88221ea2"],
				[1, "#64142600"]
			]) createRadialGradientResult.addColorStop(item, item2);
			xCoord.fillStyle = createRadialGradientResult;
			xCoord.fillRect(0, 0, 192, 192);
			xCoord.translate(96, 96);
			for (let numericValue22 = 0; numericValue22 < 10; numericValue22++) xCoord.rotate(math65 * .2), xCoord.beginPath(), xCoord.arc(0, 0, 83, .04, .52), xCoord.strokeStyle = numericValue22 % 2 ? "#ffcd68" : "#fa7834", xCoord.lineWidth = 4, xCoord.stroke(), xCoord.beginPath(), xCoord.moveTo(21, 2), xCoord.lineTo(36 + numericValue22 % 4 * 5, -6), xCoord.lineTo(52, 1), xCoord.lineTo(69 + numericValue22 % 3 * 4, -4), xCoord.strokeStyle = numericValue22 % 3 ? "#ff9b4bba" : "#ffdf7799", xCoord.lineWidth = 1 + numericValue22 % 3, xCoord.stroke();
		}), makeCanvasResult2 = makeCanvas(96, 96, (xCoord) => {
			let createRadialGradientResult = xCoord.createRadialGradient(48, 48, 3, 48, 48, 48);
			createRadialGradientResult.addColorStop(0, "#ffefa1ee");
			createRadialGradientResult.addColorStop(.2, "#ffb538d9");
			createRadialGradientResult.addColorStop(.52, "#ff492976");
			createRadialGradientResult.addColorStop(1, "#ff281400");
			xCoord.fillStyle = createRadialGradientResult;
			xCoord.fillRect(0, 0, 96, 96);
		});
		index.define("landing", rotateXResult, 32, new threeNamespace21({
			map: makeCanvasResult,
			transparent: true,
			depthWrite: false,
			toneMapped: false
		}), false, false);
		index.define("heat", rotateXResult, 64, new threeNamespace21({
			map: makeCanvasResult2,
			blending: threeNamespace5,
			transparent: true,
			depthWrite: false,
			toneMapped: false
		}), false, false);
		index.define("flareHot", new threeNamespace40(), 72, new threeNamespace21({
			map: makeCanvasResult2,
			blending: threeNamespace5,
			transparent: true,
			depthWrite: false,
			toneMapped: false
		}), false, false);
		let makeCanvasResult3 = makeCanvas(96, 192, (xCoord) => {
			let createLinearGradientResult = xCoord.createLinearGradient(0, 0, 96, 0);
			for (let [item, item2] of [
				[0, "#f7310100"],
				[.16, "#ff39063a"],
				[.45, "#ff760a95"],
				[.5, "#ffc466ba"],
				[.55, "#ff760a95"],
				[.84, "#ff39063a"],
				[1, "#fb360000"]
			]) createLinearGradientResult.addColorStop(item, item2);
			xCoord.fillStyle = createLinearGradientResult;
			xCoord.fillRect(0, 0, 96, 192);
			xCoord.globalCompositeOperation = "destination-in";
			let createLinearGradientResult2 = xCoord.createLinearGradient(0, 0, 0, 192);
			createLinearGradientResult2.addColorStop(0, "#fff0");
			createLinearGradientResult2.addColorStop(.42, "#fffb");
			createLinearGradientResult2.addColorStop(.79, "#fff");
			createLinearGradientResult2.addColorStop(1, "#fff0");
			xCoord.fillStyle = createLinearGradientResult2;
			xCoord.fillRect(0, 0, 96, 192);
		});
		index.define("emberCast", rotateXResult, 32, new threeNamespace21({
			map: makeCanvasResult3,
			transparent: true,
			depthWrite: false,
			toneMapped: false,
			blending: threeNamespace5
		}), false, false);
		let meshBuilder5 = new MeshBuilder(true);
		meshBuilder5.box([
			0,
			0,
			0
		], [
			.58,
			.32,
			1.49
		], constantValue17, .11).box([
			0,
			.145,
			0
		], [
			.49,
			.18,
			1.4
		], constantValue18, .06).box([
			0,
			.244,
			0
		], [
			.4,
			.05,
			1.23
		], constantValue29, .05);
		for (let item of [-1, 1]) meshBuilder5.box([
			0,
			.28,
			item * .36
		], [
			.35,
			.084,
			.26
		], 16757825, .02, [
			0,
			0,
			-.025
		], 1.9);
		handler37("roadStud", meshBuilder5, 104);
		let makeCanvasResult4 = makeCanvas(160, 512, (xCoord) => {
			let createLinearGradientResult = xCoord.createLinearGradient(0, 0, 160, 0);
			for (let [item, item2] of [
				[0, "#ff6c1ccb"],
				[.11, "#ff280688"],
				[.5, "#d6162565"],
				[.89, "#ff280688"],
				[1, "#ff6c1ccb"]
			]) createLinearGradientResult.addColorStop(item, item2);
			xCoord.fillStyle = createLinearGradientResult;
			xCoord.fillRect(0, 0, 160, 512);
			xCoord.fillStyle = "#ff603b";
			xCoord.fillRect(0, 0, 5, 512);
			xCoord.fillRect(155, 0, 5, 512);
			xCoord.fillStyle = "#621120ab";
			for (let computedValue = -1; computedValue < 17; computedValue++) for (let numericValue22 = 0; numericValue22 < 2; numericValue22++) {
				let total2 = numericValue22 * 136 + 6, product3 = 32 * computedValue;
				xCoord.beginPath();
				xCoord.moveTo(total2, product3);
				xCoord.lineTo(total2 + 12, product3 - 12);
				xCoord.lineTo(total2 + 12, product3 + 2);
				xCoord.lineTo(total2, product3 + 14);
				xCoord.fill();
			}
			xCoord.fillStyle = "#ffce86";
			xCoord.fillRect(0, 0, 160, 8);
			xCoord.fillRect(0, 504, 160, 8);
		});
		index.define("threatPath", rotateXResult, 24, new threeNamespace21({
			map: makeCanvasResult4,
			transparent: true,
			opacity: .83,
			depthWrite: false
		}), false, false);
		let handler40 = (xCoord, point, yCoord = 0) => {
			let items68 = point.map((item) => new threeNamespace13(...item.match(/../g).map((item) => parseInt(item, 16) / 255))), shaderMaterial = new threeNamespace26({
				uniforms: {
					dark: { value: items68[0] },
					mid: { value: items68[1] },
					shine: { value: items68[2] },
					edge: { value: items68[3] }
				},
				vertexShader: "varying vec3 p,n;void main(){p=position;n=normalize(mat3(viewMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",
				fragmentShader: "uniform vec3 dark,mid,shine,edge;varying vec3 p,n;void main(){vec3 norm=normalize(n);float d=dot(norm,normalize(vec3(-.42,.87,.24)));float h=dot(normalize(p),vec3(-.32,.5,.34));float t=d*.75+h*.26;vec3 c=mix(dark,mid,smoothstep(-.38,.02,t));c=mix(c,shine,smoothstep(.12,.65,t));c=mix(c,edge,.87*(1.-smoothstep(.08,.36,abs(norm.z))));gl_FragColor=vec4(c,1.);}"
			});
			index.define(xCoord, new threeNamespace38(1, yCoord), 52, shaderMaterial, false, false);
		};
		handler40("fx-smoke", [
			"431d28",
			"62313b",
			"905148",
			"f37839"
		]);
		handler40("fx-ash", [
			"292339",
			"434056",
			"71637a",
			"968392"
		]);
		handler40("fx-cloud", [
			"c53711",
			"fa5908",
			"ffac20",
			"ffd55e"
		]);
		handler40("fx-flame", [
			"ff7308",
			"ffb20e",
			"fff77f",
			"fff47f"
		]);
		handler40("fx-vapor", [
			"669bc2",
			"b1e0f4",
			"ebf9ff",
			"d4f9ff"
		]);
		handler40("fx-foam", [
			"207aca",
			"24bfe2",
			"a8fbff",
			"e7ffff"
		]);
		handler40("fx-mist", [
			"927870",
			"c19d7e",
			"edd5b5",
			"fff3dc"
		]);
		let meshBasicMaterial = new threeNamespace21({
			color: 16777215,
			toneMapped: false
		});
		index.define("fx-hot", new threeNamespace38(1, 0), 48, meshBasicMaterial, false, false);
		index.define("fx-plume", new threeNamespace36(.1, .85, 1, 6), 150, meshBasicMaterial, false, false);
		index.define("fx-arc", new threeNamespace43(1, .038, 4, 10, .754).rotateX(-math65 / 2), 90, meshBasicMaterial, false, false);
	}
	var items99 = [
		ratio2,
		0,
		0
	], sidesLR4 = [-1, 1], { cos: math66, sin: math67, PI: math68 } = Math, items100 = [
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
	function doneHelper17(numericValue22) {
		let meshBuilder = new MeshBuilder(true), item = items100[numericValue22];
		function helperFunction47(alphaValue, options, numericValue22, numericValue23, height = item) {
			meshBuilder.tube([
				alphaValue,
				options,
				numericValue22
			], numericValue23, .46, constantValue19, items99, numericValue23 * .93, 10).tube([
				alphaValue,
				options,
				numericValue22 + .24
			], numericValue23 * .81, .16, constantValue20, items99, numericValue23 * .88, 10).tube([
				alphaValue,
				options,
				numericValue22 + .36
			], numericValue23 * .73, .16, constantValue17, items99, numericValue23 * .65, 10).tube([
				alphaValue,
				options,
				numericValue22 + .49
			], numericValue23 * .5, .16, height, items99, numericValue23 * .44, 10, 2.71).tube([
				alphaValue,
				options,
				numericValue22 + .58
			], numericValue23 * .24, .08, constantValue21, items99, numericValue23 * .16, 7, 2.83);
		}
		function helperFunction48(numericValue22, options, numericValue23) {
			meshBuilder.box([
				0,
				options,
				numericValue23
			], [
				numericValue22,
				.81,
				1.62
			], constantValue19, .16);
			for (let computedValue = -2; computedValue < 3; computedValue++) meshBuilder.box([
				computedValue * numericValue22 * .177,
				options,
				numericValue23 + .85
			], [
				numericValue22 * .096,
				.5,
				.26
			], constantValue18, .09);
		}
		function helperFunction49(numericValue22, numericValue23, colorValue, numericValue24, numericValue25) {
			meshBuilder.box([
				numericValue22 * numericValue23,
				colorValue,
				numericValue24
			], [
				1.34,
				.68,
				.49
			], constantValue17, .16, [
				0,
				0,
				numericValue25 * numericValue22
			]).box([
				numericValue22 * numericValue23,
				colorValue,
				numericValue24 + .241
			], [
				1.06,
				.214,
				.145
			], item, .12, [
				0,
				0,
				numericValue25 * numericValue22
			], 2.9);
		}
		if (numericValue22 === 0) {
			meshBuilder.ball([
				0,
				.02,
				0
			], [
				2.51,
				2.25,
				1.85
			], 6757408);
			meshBuilder.box([
				0,
				.55,
				1.13
			], [
				3.17,
				1.72,
				1.43
			], 10630182, .31);
			helperFunction48(2, -1.01, 1);
			for (let sidesLR42 of sidesLR4) meshBuilder.box([
				sidesLR42 * 1.34,
				1.58,
				.57
			], [
				1.23,
				1.24,
				2.24
			], 15292456, .19, [
				0,
				0,
				.23 * sidesLR42
			]).bar([
				sidesLR42 * 1.41,
				1.72,
				.43
			], [
				sidesLR42 * 2.62,
				3.44,
				-.33
			], .57, 4922410, .04, 5).box([
				sidesLR42 * 2.28,
				.16,
				-.44
			], [
				1.69,
				2.73,
				1.87
			], 6365994, .15, [
				0,
				0,
				-.31 * sidesLR42
			]).box([
				sidesLR42 * 1.93,
				.13,
				.54
			], [
				.22,
				1.82,
				.15
			], item, .1, [
				0,
				0,
				-.31 * sidesLR42
			], 2.32), helperFunction49(sidesLR42, .78, .73, 1.96, .28);
			helperFunction47(0, -.57, 1.91, .73);
		} else if (numericValue22 === 1 || numericValue22 === 11) {
			let chosenValue = numericValue22 === 1 ? 4272522 : 1205674;
			meshBuilder.ball([
				0,
				.31,
				0
			], [
				1.45,
				1.07,
				2.47
			], chosenValue);
			meshBuilder.fin([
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
			], numericValue22 === 1 ? constantValue27 : constantValue21, [
				0,
				.46,
				-.25
			]);
			for (let sidesLR42 of sidesLR4) meshBuilder.fin([
				[
					sidesLR42 * .49,
					.97,
					.53
				],
				[
					sidesLR42 * 5.12,
					1.24,
					-1.68
				],
				[
					sidesLR42 * 5.74,
					.34,
					-2.91
				],
				[
					sidesLR42 * .87,
					-.6,
					-1.25
				]
			], chosenValue, [
				0,
				.44,
				0
			]).fin([
				[
					sidesLR42 * 1.1,
					1.28,
					.45
				],
				[
					sidesLR42 * 5.37,
					1.52,
					-1.86
				],
				[
					sidesLR42 * 4.42,
					1.72,
					-2.12
				],
				[
					sidesLR42 * 1.32,
					1.42,
					-.2
				]
			], numericValue22 === 1 ? constantValue31 : constantValue25, [
				0,
				.17,
				0
			]).box([
				sidesLR42 * 1.94,
				.03,
				.04
			], [
				1.46,
				.94,
				2.42
			], constantValue18, .19), helperFunction49(sidesLR42, .647, .61, 1.9, .29), helperFunction47(sidesLR42 * 1.97, .029, 1.23, .64), numericValue22 === 11 && (meshBuilder.bar([
				sidesLR42 * .34,
				.94,
				-1.71
			], [
				sidesLR42 * 2.93,
				2.63,
				-3.91
			], .445, 1348058, .18, 5), meshBuilder.box([
				sidesLR42 * .85,
				-.61,
				.54
			], [
				1.08,
				.49,
				2.31
			], constantValue20, .19));
			numericValue22 === 11 && helperFunction47(0, -.31, 1.88, .8);
		} else if (numericValue22 === 2 || numericValue22 === 6) {
			let chosenValue = numericValue22 === 2 ? 1416339 : 11606056;
			meshBuilder.box([
				0,
				.36,
				0
			], [
				3.3,
				2.52,
				2.94
			], chosenValue, .26).box([
				0,
				-.12,
				1.53
			], [
				1.89,
				1.37,
				1.71
			], constantValue18, .21).box([
				0,
				.22,
				2.17
			], [
				1.13,
				.76,
				.85
			], constantValue17, .18);
			helperFunction48(2.05, -.98, 1.23);
			for (let sidesLR42 of sidesLR4) if (meshBuilder.bar([
				sidesLR42 * 1.1,
				1.13,
				0
			], [
				sidesLR42 * 2.41,
				2.86,
				-.89
			], .76, constantValue17, .04, 4).bar([
				sidesLR42 * 1.02,
				1.51,
				.68
			], [
				sidesLR42 * 2.02,
				2.57,
				-.14
			], .325, item, .01, 4, 1.42).bar([
				sidesLR42 * .83,
				-.2,
				2.29
			], [
				sidesLR42 * .68,
				-1.41,
				2.52
			], .21, constantValue21, .024, 5).box([
				sidesLR42 * 1.81,
				-.14,
				0
			], [
				1.25,
				1.36,
				2.12
			], chosenValue, .26), helperFunction49(sidesLR42, .86, .61, 1.47, .31), numericValue22 === 6) for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.bar([
				sidesLR42 * (1.66 + .42 * numericValue22),
				-.51,
				1
			], [
				sidesLR42 * (1.61 + .43 * numericValue22),
				-1.54,
				2.01
			], .21, constantValue20, .04, 5);
			helperFunction47(0, 1.44, 1, .52);
		} else if (numericValue22 === 4) {
			meshBuilder.box([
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
				math68 / 4
			]);
			for (let sidesLR42 of sidesLR4) {
				meshBuilder.box([
					sidesLR42 * 1.75,
					0,
					-.45
				], [
					1.42,
					1.42,
					1.42
				], 14371766, .13, [
					0,
					0,
					math68 / 4
				]);
				for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) meshBuilder.box([
					sidesLR42 * 1.67,
					.04,
					1.12
				], [
					.14,
					3.04,
					.21
				], numericValue22 % 2 ? constantValue17 : constantValue20, 0, [
					0,
					0,
					(numericValue22 + .51) * math68 * .5
				], 1.41);
			}
			helperFunction47(0, 0, 1.39, 1.09);
		} else if (numericValue22 === 5) {
			meshBuilder.tube([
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
			], 2.76, .38, constantValue27, [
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
			for (let computedValue = -2; computedValue < 3; computedValue++) helperFunction47(1.16 * computedValue, .21, 2.63 - .204 * computedValue * computedValue, .64);
			for (let numericValue22 = 0; numericValue22 < 7; numericValue22++) meshBuilder.tube([
				1.58 * math67(numericValue22 * .9),
				-1,
				1.58 * math66(numericValue22 * .9)
			], .39, 1.24, constantValue18, [
				0,
				0,
				0
			], .71, 6);
			helperFunction47(0, 1.42, 1.41, .77, 16730658);
		} else if (numericValue22 === 7 || numericValue22 === 8) {
			meshBuilder.box([
				0,
				-.28,
				.14
			], [
				3.43,
				2.54,
				2.51
			], numericValue22 === 7 ? 880325 : 6636467, .18).box([
				0,
				1.05,
				.27
			], [
				2.39,
				1.06,
				1.99
			], constantValue20, .15);
			helperFunction47(0, -.08, 1.42, 1.4);
			for (let sidesLR42 of sidesLR4) {
				if (meshBuilder.box([
					sidesLR42 * 2.18,
					.09,
					-.56
				], [
					1.58,
					2.12,
					2.64
				], constantValue18, .18), numericValue22 === 7) for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.bar([
					sidesLR42 * (1.84 - numericValue22 * .5),
					.64,
					-.46
				], [
					sidesLR42 * (3 - numericValue22 * .86),
					2.55 + numericValue22 * .22,
					-1.03
				], .51, numericValue22 % 2 ? 2391789 : constantValue25, .022, 4, 1.29);
				else {
					meshBuilder.tube([
						sidesLR42 * 2.09,
						1.53,
						-.85
					], .416, 3.15, constantValue19, [
						0,
						0,
						0
					], .23, 8);
					for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) meshBuilder.tube([
						sidesLR42 * 2.09,
						1.33 + .45 * numericValue22,
						-.85
					], .69 - numericValue22 * .056, .19, numericValue22 % 2 ? item : constantValue20, [
						0,
						0,
						0
					], .59 - numericValue22 * .059, 8, 1.95);
				}
				helperFunction47(sidesLR42 * 2.12, -.21, .94, .75);
			}
		} else if (numericValue22 === 9) {
			meshBuilder.ball([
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
			], 2.16, .15, item, [
				0,
				0,
				0
			], 2.36, 24).hoop([
				0,
				0,
				.4
			], 2.45, .077, constantValue26, [
				0,
				0,
				0
			], 2.16, 26);
			for (let numericValue22 = 0; numericValue22 < 12; numericValue22++) meshBuilder.box([
				2.34 * math67(numericValue22 * math68 / 6),
				2.34 * math66(numericValue22 * math68 / 6),
				0
			], [
				.27,
				.92,
				.53
			], constantValue18, .07, [
				0,
				0,
				-numericValue22 * math68 / 6
			]);
			helperFunction47(0, 0, 1.91, 1.047, 16730075);
		} else {
			for (let sidesLR42 of sidesLR4) meshBuilder.tube([
				0,
				sidesLR42 * 1.88,
				0
			], 1.95, .58, 7357229, [
				0,
				0,
				0
			], 2.09, 8), meshBuilder.tube([
				0,
				.84 * sidesLR42,
				0
			], 1.62, 1.58, constantValue27, [
				sidesLR42 < 0 ? 0 : math68,
				0,
				0
			], .28, 10, 1.31), meshBuilder.bar([
				sidesLR42 * 1.57,
				-1.91,
				.44
			], [
				sidesLR42 * 1.57,
				1.91,
				.44
			], .25, constantValue18, .25, 8);
			helperFunction47(0, 0, .68, .71, item);
		}
		return meshBuilder.done();
	}
	var handler68 = (numericValue22) => "emperor" + numericValue22;
	function helperFunction77(index, entry, timeValue, numericValue23, state) {
		let radius = handler50(entry.round, entry.duel.profile.motion), alphaValue = handler68(radius), conditionFlag2 = radius === 3;
		!conditionFlag2 && !index.bins.has(alphaValue) && index.define(alphaValue, doneHelper17(radius), 1, true, false, false);
		let colorValue = math67(math68 * timeValue.hit / .081), conditionFlag3 = entry.duel.exposed > 0, lerpResult = lerp(timeValue.px, timeValue.x, state), difference = -lerp(timeValue.pd, timeValue.d, state) - colorValue * .15, total2 = 1.06 + .032 * math66(numericValue23 * 3.3), total3 = timeValue.y + .192 * math67(numericValue23 * 2.78);
		conditionFlag2 ? index.at("express", lerpResult, .12, difference - 3.6, .93, .93, .93, -lerpResult * .048) : index.at(alphaValue, lerpResult, total3, difference, total2, total2, total2, -lerpResult * .064, .056 + colorValue * .064, .044 * math67(numericValue23 * 2.82), conditionFlag3 ? 10485747 : timeValue.hit > .045 ? 16762774 : 16777215);
		let trim = entry.duel.profile.trim;
		for (let sidesLR42 of sidesLR4) {
			if ((radius === 0 || radius === 8 || radius === 7) && index.at("claw", lerpResult + sidesLR42 * 2.96, 1.34 + .64 * math66(numericValue23 * 3 + sidesLR42), difference + .61, 1, 1, 1, sidesLR42 * .158, .24 * math67(numericValue23 * 3 + sidesLR42), sidesLR42 * .18), radius === 2) for (let numericValue22 = 1; numericValue22 <= 2; numericValue22++) index.segment("tracer", lerpResult + sidesLR42 * 1.82, total3 + .48, difference, lerpResult + sidesLR42 * (3.5 + numericValue22 * .71), total3 + 1.1 * math67(numericValue23 * 4 - numericValue22), difference - .64, .122, trim);
			(radius === 9 || radius === 10) && index.at("ring", lerpResult, total3, difference, 2.71 + sidesLR42 * .3, 1, 2.7, 0, 1.62 + sidesLR42 * .46, sidesLR42 * .71 + math67(numericValue23) * .16, trim);
		}
	}
	var { sin: sinFn9, cos: math69, PI: math70 } = Math, items101 = [-1, 1];
	function helperFunction78(index) {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.fin([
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
		], constantValue20, [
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
		], constantValue17, [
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
		], constantValue21, [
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
		], constantValue18, .12).box([
			0,
			-.71,
			.636
		], [
			.58,
			.097,
			.117
		], constantValue21, 0, [
			0,
			0,
			0
		], 2);
		index.define("crestBlade", meshBuilder.done(), 18, true, false, false);
		let meshBuilder2 = new MeshBuilder(true);
		meshBuilder2.box([
			0,
			0,
			-.15
		], [
			1.8,
			1.64,
			1.61
		], constantValue18, .27).tube([
			0,
			0,
			.58
		], .83, .68, constantValue20, [
			ratio2,
			0,
			0
		], .96, 8).tube([
			0,
			0,
			.94
		], .69, .29, constantValue17, [
			ratio2,
			0,
			0
		], .79, 8).tube([
			0,
			0,
			1.12
		], .35, .13, constantValue21, [
			ratio2,
			0,
			0
		], .54, 8, 2.7).tube([
			0,
			0,
			1.2
		], .21, .12, constantValue21, [
			ratio2,
			0,
			0
		], .22, 6, 4);
		for (let item of items101) meshBuilder2.box([
			item * .94,
			0,
			-.16
		], [
			.33,
			1.12,
			.74
		], constantValue21, .09, [
			0,
			0,
			0
		], 1.8);
		index.define("crestOrb", meshBuilder2.done(), 12, true, false, false);
		let meshBuilder3 = new MeshBuilder(true);
		meshBuilder3.hoop([
			0,
			0,
			0
		], 1.65, .14, constantValue18, [
			0,
			0,
			0
		], 1, 22).hoop([
			0,
			0,
			.077
		], 1.51, .054, constantValue21, [
			0,
			0,
			0
		], 2.4, 22);
		for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
			let product3 = numericValue22 * math70 * .25, sinFn9Result = sinFn9(product3), options = math69(product3);
			meshBuilder3.box([
				sinFn9Result * 1.71,
				options * 1.71,
				.11
			], [
				.72,
				.35,
				.56
			], constantValue20, .085, [
				0,
				0,
				-product3
			]).box([
				sinFn9Result * 1.74,
				options * 1.74,
				.44
			], [
				.38,
				.092,
				.05
			], constantValue21, 0, [
				0,
				0,
				-product3
			], 2.7);
		}
		index.define("crestWheel", meshBuilder3.done(), 4, true, false, false);
	}
	function helperFunction79(index, entry, timeValue, numericValue23) {
		let duel = index.duel, warning = index.warning, chosenValue2 = duel.exposed > 0 ? 5963736 : warning?.fatal ? 16725593 : duel.profile.trim, motion = duel.profile.motion, motif = getBoss(index.round).motif, chosenValue3 = warning ? 1 - warning.ttl / warning.time : 0, total5 = numericValue23 * (.88 + .13 * (motion % 3)) + 2.7 * chosenValue3, total6 = timeValue.y + 1, difference3 = -timeValue.d - 1, timeValueXCoord = timeValue.x, total7 = 2.95 + .36 * sinFn9(total5 * 1.8) + .34 * chosenValue3, chosenValue4 = warning ? .71 : .89;
		for (let item of items101) {
			let chosenValue = motif < 6 ? motif : motion;
			if (chosenValue === 0) {
				for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
					let difference = numericValue22 * .51 - .34;
					entry.at("crestBlade", timeValueXCoord + item * (2.17 + numericValue22 * .86), total6 + 1.19 - numericValue22 * .64, difference3 - .43, 1, 1.49 - numericValue22 * .14, 1, 0, .11, item * (-.39 - difference - .21 * chosenValue3), chosenValue2);
				}
				entry.at("crestOrb", timeValueXCoord + item * total7, total6 - .4, difference3 + 1.35, .76, .76, .76, 0, 0, total5 * item, chosenValue2);
			} else if (chosenValue === 1 || chosenValue === 6) {
				for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) {
					let total2 = .21 + numericValue22 * .34 + .16 * math69(3 * numericValue23 + numericValue22 * .4), difference = total7 + 1.02 - .33 * numericValue22;
					entry.at("crestBlade", timeValueXCoord + item * difference * math69(total2), total6 + difference * sinFn9(total2) - .43, difference3 + .23 * numericValue22, .77, 1.13 + .12 * numericValue22, .72, .19 * item, .18, item * (total2 - 1.46), chosenValue2);
				}
				chosenValue === 6 && entry.at("crestOrb", timeValueXCoord + item * 1.21, total6 + 1.82, difference3, .78, .78, .78, 0, 0, item * total5, chosenValue2);
			} else if (chosenValue === 2) for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) {
				let difference = total5 * 1.4 - numericValue22 * .62, difference2 = .735 - numericValue22 * .067;
				entry.at("crestOrb", timeValueXCoord + item * (2.2 + numericValue22 * .85), total6 + .98 * sinFn9(difference), difference3 + .51 * numericValue22, difference2, difference2, difference2, 0, .34 * item, item * (difference + numericValue22), chosenValue2);
			}
			else if (chosenValue === 3) {
				entry.at("crestWheel", timeValueXCoord + item * total7, total6 - .78, difference3, 1.29, 1.29, 1.29, 0, 0, item * total5, chosenValue2);
				for (let computedValue = -1; computedValue <= 1; computedValue++) entry.at("crestBlade", timeValueXCoord + item * (total7 + computedValue * .81), total6 + 1.05, difference3 + .42, .85, 1.17, 1, 0, .23, -item * .19, chosenValue2);
			} else if (chosenValue === 4 || chosenValue === 8) entry.at("crestWheel", timeValueXCoord + item * (total7 + .67), total6 + .3 * sinFn9(2 * total5 + item), difference3, 1.25, 1.25, 1.25, item * .35, 0, item * total5, chosenValue2), entry.at("crestOrb", timeValueXCoord + item * (total7 + .67), total6 + .3 * sinFn9(2 * total5 + item), difference3 + .36, chosenValue4, chosenValue4, chosenValue4, item * .23, 0, -item * total5, chosenValue2), chosenValue === 8 && entry.at("crestBlade", timeValueXCoord + item * 1.39, total6 + 1.8, difference3, 1, 1.31, .72, 0, 0, item * .31, chosenValue2);
			else for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
				let total2 = total5 + numericValue22 * math70 / 3, total3 = total6 + sinFn9(total2) * item * (chosenValue === 7 ? 1.76 : 2.91);
				if (total3 < .44) continue;
				let total4 = timeValueXCoord + math69(total2) * item * (total7 + .79);
				entry.segment("tracer", timeValueXCoord, total6, difference3, total4, total3, difference3, .084, chosenValue2);
				entry.at(chosenValue === 5 ? "crestOrb" : "crestBlade", total4, total3, difference3, .78, .82, .78, 0, 0, item * total5, chosenValue2);
			}
		}
		!warning && index.round >= 20 && entry.at("crestWheel", timeValueXCoord, total6 + .21, difference3 - 2.62, 2.72, 2.72, 2.72, .1 * math69(numericValue23), 0, -total5 * .62, chosenValue2);
		duel.active && !warning && (entry.at("ring", duel.target, .08, -8.2, 1.36, 1, 1.36, 0, 0, 0, 7208923), entry.at("spark", duel.target, .74, -8.2, .28, .59, .28, numericValue23 * 3.7, .1, 0, 16768883));
		timeValue.hit > .037 && entry.at("light", timeValueXCoord, total6, -timeValue.d + 2.62, 1.72, 1.56, 1, 0, 0, 0, chosenValue2);
	}
	var items102 = [-1, 1], constantValue55 = 1646689, constantValue56 = 3481941, constantValue57 = 10495231, constantValue58 = 16734459, { sin: sinFn7, cos: math71 } = Math, items103 = [
		ratio2,
		0,
		0
	];
	function doneHelper18() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.ball([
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
		], constantValue17).bar([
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
		for (let item of items102) meshBuilder.fin([
			[
				item * .24,
				.02,
				.83
			],
			[
				item * 2.3,
				.16,
				-.67
			],
			[
				item * .49,
				-.12,
				-.52
			]
		], 15341604, [
			0,
			.16,
			.03
		]).bar([
			item * .29,
			.12,
			.91
		], [
			item * 2.18,
			.28,
			-.62
		], .081, 16747601, .024).bar([
			item * .388,
			-.11,
			-.89
		], [
			item * .94,
			.99,
			-1.57
		], .187, 11342117, .067).box([
			item * .743,
			-.05,
			-.1
		], [
			.14,
			.13,
			.69
		], constantValue17);
		return meshBuilder.done();
	}
	function doneHelper19() {
		let meshBuilder = new MeshBuilder(true);
		for (let numericValue22 = 0; numericValue22 < 34; numericValue22++) {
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
			].includes(numericValue22)) continue;
			let ratio = numericValue22 * Math.PI / 17, total2 = 13.49 + numericValue22 % 3 * .15, handler37 = (numericValue22, numericValue23, options, colorValue, lengthValue, height, factor) => {
				meshBuilder.box([
					(total2 + numericValue23) * math71(ratio) - numericValue22 * sinFn7(ratio),
					(total2 + numericValue23) * sinFn7(ratio) + numericValue22 * math71(ratio),
					options
				], [
					lengthValue,
					colorValue,
					height
				], factor, .086, [
					0,
					0,
					ratio
				]);
			};
			handler37(0, 0, 0, 2.44, 1.14, 1.43, constantValue55);
			handler37(.16, .146, .7, 1.99, 1.15, .73, numericValue22 % 3 === 1 ? 7566227 : 9671351);
			handler37(-.28, .546, 1.082, 1.54, .163, .153, constantValue56);
			handler37(-.346, -.454, 1.145, .79, .165, .134, numericValue22 % 3 ? 9577405 : constantValue58);
			handler37(0, -1.059, -.396, 2.61, .27, .63, 4142724);
			handler37(0, -1.08, -.069, 2.66, .078, .054, 9454585);
			numericValue22 % 4 === 0 && handler37(.89, -.35, 1.17, .533, 1.52, 1.21, constantValue56);
		}
		return meshBuilder.done();
	}
	function doneHelper20() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.ball([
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
		], 2.261, 1.37, 4797283, items103, 2.372, 12).tube([
			0,
			.31,
			1.613
		], 1.85, .316, 1380138, items103, 1.69, 12).tube([
			0,
			.31,
			1.875
		], 1.309, .316, 5845125, items103, 1.39, 12).hoop([
			0,
			.31,
			2.107
		], 1.186, .09, constantValue57, [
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
		], constantValue55, .17).box([
			0,
			3.66,
			.517
		], [
			1.34,
			.34,
			.78
		], constantValue58, .12, [
			0,
			0,
			0
		], 1.54);
		for (let item of items102) {
			let handler37 = (numericValue22, state, radius) => [
				item * numericValue22,
				state,
				radius
			];
			meshBuilder.fin([
				handler37(.05, 2.1, .39),
				handler37(.8, 3.51, .39),
				handler37(3.8, 3.19, .39),
				handler37(6.81, 1.01, .39),
				handler37(4.41, .772, .39)
			], 10987977, [
				0,
				0,
				1.45
			]).fin([
				handler37(.69, 2.737, 1.92),
				handler37(.91, 3.43, 1.92),
				handler37(3.68, 3.136, 1.92),
				handler37(5.62, 1.67, 1.92)
			], 14935039, [
				0,
				0,
				.121
			]).box(handler37(1.36, 2.39, 1.91), [
				.187,
				1.75,
				.219
			], 2102323, .04, [
				0,
				0,
				-item * .28
			]).box(handler37(4.67, 1.93, 1.923), [
				.283,
				1.769,
				.243
			], 3024193, .04, [
				0,
				0,
				item * .74
			]).box(handler37(4.71, 1.89, 2.104), [
				.126,
				1.446,
				.136
			], constantValue58, .07, [
				0,
				0,
				item * .74
			], 1.49).box(handler37(2.98, 2.39, 2.05), [
				1.69,
				.38,
				.27
			], 3156293, .098, [
				0,
				0,
				-item * .26
			]).box(handler37(2.98, 2.39, 2.23), [
				1.29,
				.124,
				.08
			], 12927487, .08, [
				0,
				0,
				-item * .26
			], 1.92).box(handler37(3.63, 2.57, 0), [
				1.93,
				1.91,
				2.39
			], constantValue56, .154, [
				.32,
				0,
				-item * .58
			]).box(handler37(3.82, 3.23, .816), [
				1.42,
				.34,
				1.32
			], 15346175, .12, [
				.39,
				0,
				-item * .58
			], 1.7).box(handler37(5.91, .61, .461), [
				2.08,
				1.51,
				2.32
			], 2234174, .16, [
				0,
				0,
				-item * .31
			]).box(handler37(6.12, .994, 1.509), [
				1.52,
				.86,
				.98
			], constantValue20, .136, [
				0,
				0,
				-item * .44
			]).box(handler37(6.07, .081, 1.34), [
				1.81,
				.167,
				1.36
			], constantValue58, .13, [
				0,
				0,
				0
			], 1.33).bar(handler37(2.2, -.91, .24), handler37(4.6, -2.41, 1), .442, constantValue55, .39);
			for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) meshBuilder.box(handler37(1.77 + numericValue22 * .31, .19 - numericValue22 * .34, 1.58), [
				.385,
				.295,
				1.024
			], numericValue22 % 2 ? constantValue57 : 9666221, .12, [
				.19,
				0,
				-item * .69
			]);
		}
		return meshBuilder.done();
	}
	function shaderMaterialHelper4() {
		return new threeNamespace26({
			transparent: true,
			depthWrite: false,
			uniforms: { phase: dataObject32.phase },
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
	function helperFunction80(index) {
		index.define("outrider", doneHelper18(), 3, true, false, false);
		index.define("aster", doneHelper19(), 1, true, false, false);
		index.define("arbiter", doneHelper20(), 1, true, false, false);
		index.define("podField", new threeNamespace42(1, 20, 14), 3, shaderMaterialHelper4(), false, false);
	}
	function helperFunction81(index, entry, numericValue22) {
		let indexTimeValue = index.t;
		if (index.rail.deck < .22) return;
		let computedValue2 = Math.min(1, (index.rail.deck - .22) / .77);
		for (let computedValue = -1; computedValue <= 1; computedValue++) {
			let product3 = (computedValue === 0 ? 1.55 : 1.2) * computedValue2, total2 = indexTimeValue * .67 + computedValue * 2.03;
			entry.at("outrider", numericValue22 + computedValue * 8.94 + sinFn7(total2) * 1.576, (computedValue === 0 ? 10.58 : 8.5) + .88 * sinFn7(total2 * 2.14), -38 + math71(total2) * 2.8, product3, product3, product3, Math.PI + .23 * sinFn7(total2), .26, -computedValue * .28 + .211 * sinFn7(total2));
		}
	}
	function helperFunction82(index, entry) {
		let indexTimeValue = index.t;
		entry.at("aster", 0, 4.28, -34.8, 1.12, 1.12, 1.12, .16, .133, indexTimeValue * .045);
		for (let numericValue22 = 0; numericValue22 < 16; numericValue22++) {
			let chosenValue = numericValue22 % 2 ? 1 : -1, difference = (indexTimeValue * 2.17 + numericValue22 * 17) % 47 - 54, product3 = chosenValue * (10.57 + numericValue22 % 4 * 1.6);
			entry.at("debris", product3, 2.42 + sinFn7(numericValue22 * 3.6 + indexTimeValue * .31) * 6.47, difference, .27 + numericValue22 % 5 * .15, .67, .91, indexTimeValue * .29 + numericValue22, indexTimeValue * .47, 0, 5325686);
		}
	}
	function helperFunction83(index, entry, numericValue22) {
		entry.origin(index.x, 3.87 + .238 * sinFn7(numericValue22 * 2.34), -index.d, 1.07, -index.x * .029, .19, .029 * sinFn7(numericValue22 * 2.3));
		entry.child("arbiter", 0, 0, 0);
		entry.child("light", 0, .33, 3.01, 0, 0, 0, 5.43, constantValue58);
	}
	function helperFunction84(index, entry, numericValue23) {
		let total5 = 2.64 + .071 * sinFn7(numericValue23 * 4 + index.x);
		entry.at("podField", index.x, index.y + .52, -index.d + .01, total5, total5 * .97, total5);
		entry.at("light", index.x, index.y + .52, -index.d, 3.06, 3.06, 3.06, 0, 0, 0, 14433279);
		for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
			let total2 = numericValue23 * 1.93 + numericValue22 * 1.57, total3 = index.x + math71(total2) * total5, total4 = index.y + .52 + sinFn7(total2) * total5;
			entry.at("spark", total3, total4, -index.d + .29, .127, .31, .13, 0, total2, total2, 16755455);
		}
	}
	var localValue20 = Math.PI, halfPI = localValue20 / 2, { sin: math72, cos: cosFn2, abs: absFn4 } = Math, sidesLR5 = [-1, 1], colorA = 1581878, colorB = 1119523, colorK = 5795978, constantValue59 = 10268862, colorG = 14477038, constantValue60 = 14100249, constantValue61 = 8396578, constantValue62 = 16737829, colorJ = 16757786, constantValue63 = 1205725, constantValue64 = 1698303, constantValue65 = 11010047, forwardAxis = [
		halfPI,
		0,
		0
	], upAxis2 = [
		0,
		0,
		halfPI
	];
	function doneHelper21() {
		let meshBuilder = new MeshBuilder(), handler37 = (timeValue, numericValue22, state, numericValue23, alphaValue, options) => {
			meshBuilder.fin([
				[
					-numericValue22,
					state,
					timeValue
				],
				[
					-numericValue22,
					numericValue23 - 1.05,
					timeValue
				],
				[
					-numericValue22 + .72,
					numericValue23 - .21,
					timeValue
				],
				[
					-numericValue22 + 1.26,
					numericValue23,
					timeValue
				],
				[
					numericValue22 - 1.26,
					numericValue23,
					timeValue
				],
				[
					numericValue22 - .72,
					numericValue23 - .21,
					timeValue
				],
				[
					numericValue22,
					numericValue23 - 1.05,
					timeValue
				],
				[
					numericValue22,
					state,
					timeValue
				]
			], options, [
				0,
				0,
				alphaValue
			]);
		};
		meshBuilder.box([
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
		handler37(-6.45, 2.38, 2.06, 5.88, 12.84, 7673116);
		handler37(-6.26, 2.41, 2.35, 5.8, 12.38, constantValue60);
		handler37(-3.8, 2.42, 3.96, 6.87, 7.03, 12198181);
		handler37(-3.43, 2.29, 5.24, 7.07, 6.26, 2368307);
		handler37(-3.26, 2.21, 5.4, 7.17, 5.97, 5919328);
		meshBuilder.box([
			0,
			3.59,
			6.341
		], [
			4.64,
			2.38,
			.66
		], constantValue61, .18).box([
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
		], constantValue59, .12);
		for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) meshBuilder.box([
			0,
			3.029 + numericValue22 * .202,
			6.873
		], [
			3.16,
			.091,
			.171
		], numericValue22 % 2 ? 6903132 : colorK, .06);
		for (let sidesLR52 of sidesLR5) meshBuilder.box([
			sidesLR52 * 1.16,
			5.062,
			6.41
		], [
			1.981,
			.92,
			.334
		], colorA, .135).box([
			sidesLR52 * 1.16,
			5.108,
			6.593
		], [
			1.781,
			.571,
			.135
		], 2377063, .146).box([
			sidesLR52 * 1.16,
			5.246,
			6.674
		], [
			1.51,
			.118,
			.07
		], 7443645).box([
			sidesLR52 * 1.953,
			3.947,
			6.681
		], [
			.699,
			.742,
			.353
		], 2235691, .147).tube([
			sidesLR52 * 1.953,
			3.971,
			6.905
		], .25, .179, 16748560, forwardAxis, .254, 12, 1.25).tube([
			sidesLR52 * 1.953,
			3.971,
			7.021
		], .199, .154, 16774828, forwardAxis, .187, 12, 2.12).box([
			sidesLR52 * 2.35,
			2.57,
			5.81
		], [
			.62,
			.519,
			2.25
		], 2497577, .09).box([
			sidesLR52 * 2.47,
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
		meshBuilder.box([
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
		for (let computedValue = -1; computedValue <= 1; computedValue++) meshBuilder.box([
			computedValue * .423,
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
		meshBuilder.box([
			0,
			6.98,
			-.13
		], [
			1.97,
			.71,
			5.52
		], 2367018, .13);
		meshBuilder.box([
			0,
			7.36,
			-.48
		], [
			1.32,
			.14,
			3.24
		], colorK, .15);
		for (let sidesLR52 of sidesLR5) {
			let product3 = sidesLR52 * 2.43;
			meshBuilder.box([
				product3,
				4.02,
				-.15
			], [
				.17,
				2.91,
				12.38
			], 5247260, .06).box([
				product3,
				2.42,
				-.16
			], [
				.25,
				.23,
				12.65
			], 14960166, .11).box([
				product3,
				2.31,
				0
			], [
				.236,
				.11,
				12.5
			], 6825003).box([
				product3,
				5.48,
				-.17
			], [
				.176,
				.23,
				12.43
			], 16738114, .13).box([
				product3,
				5.65,
				-.21
			], [
				.116,
				.09,
				6.79
			], 3280663).box([
				sidesLR52 * 2.148,
				6,
				-.26
			], [
				.21,
				.71,
				6.21
			], 16398384, .1, [
				0,
				0,
				sidesLR52 * .59
			]).box([
				sidesLR52 * 1.98,
				6.34,
				-.08
			], [
				.211,
				.15,
				6.7
			], 7871270, .06, [
				0,
				0,
				sidesLR52 * .63
			]).box([
				sidesLR52 * 1.765,
				6.615,
				1.43
			], [
				.17,
				.554,
				2.29
			], 2168868, .13, [
				0,
				0,
				sidesLR52 * .69
			]).box([
				sidesLR52 * 1.797,
				6.655,
				1.43
			], [
				.18,
				.344,
				2.12
			], 16747539, .16, [
				0,
				0,
				sidesLR52 * .69
			], 1.8).box([
				sidesLR52 * 1.844,
				6.71,
				1.43
			], [
				.18,
				.151,
				1.81
			], 16773032, .13, [
				0,
				0,
				sidesLR52 * .69
			], 2).box([
				sidesLR52 * 1.72,
				6.656,
				-1.52
			], [
				.23,
				.571,
				2.84
			], 2168867, .1, [
				0,
				0,
				sidesLR52 * .71
			]);
			for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) meshBuilder.box([
				sidesLR52 * 1.81,
				6.724,
				-2.65 + .327 * numericValue22
			], [
				.143,
				.43,
				.105
			], 6574170, 0, [
				.31,
				0,
				sidesLR52 * .71
			]);
			for (let item of [
				-5.98,
				-3.19,
				3.08,
				5.97
			]) meshBuilder.box([
				sidesLR52 * 2.52,
				2.38,
				item
			], [
				.32,
				.82,
				.32
			], 3480614, .13).tube([
				sidesLR52 * 2.69,
				2.37,
				item
			], .106, .13, 10127756, upAxis2, .12, 6).box([
				sidesLR52 * 2.29,
				5.69,
				item
			], [
				.36,
				.84,
				.176
			], 5510432, .06, [
				0,
				0,
				sidesLR52 * .512
			]);
			for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
				let total2 = -5.3 + numericValue22 * 2.11;
				meshBuilder.box([
					sidesLR52 * 2.34,
					1.67,
					total2
				], [
					.42,
					.53,
					1.73
				], 2301997, .1).box([
					sidesLR52 * 2.46,
					1.71,
					total2
				], [
					.21,
					.19,
					1.28
				], 16353041, .08, [
					0,
					0,
					0
				], 1.25).box([
					sidesLR52 * 2.394,
					.71,
					total2
				], [
					.19,
					.41,
					.51
				], 6636097, .11);
			}
		}
		return meshBuilder.done();
	}
	function doneHelper22() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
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
		for (let sidesLR52 of sidesLR5) {
			for (let computedValue = -1; computedValue <= 1; computedValue++) {
				let product3 = computedValue * 5.56;
				meshBuilder.box([
					sidesLR52 * 2.423,
					3.4,
					product3
				], [
					.34,
					3.97,
					.49
				], 2695214, .14).box([
					sidesLR52 * 2.605,
					3.4,
					product3
				], [
					.093,
					3.35,
					.28
				], 15442742).box([
					sidesLR52 * 2.32,
					5.38,
					product3
				], [
					.21,
					.65,
					.52
				], colorA, .1, [
					0,
					0,
					sidesLR52 * .38
				]).box([
					sidesLR52 * 2.41,
					1.71,
					product3
				], [
					.37,
					.47,
					.52
				], 12811584);
			}
			meshBuilder.box([
				sidesLR52 * 2.46,
				1.99,
				0
			], [
				.195,
				.14,
				11.52
			], colorJ);
			for (let computedValue = -2; computedValue <= 2; computedValue++) {
				let product3 = computedValue * 2.1;
				meshBuilder.box([
					sidesLR52 * 2.3,
					1.11,
					product3
				], [
					.38,
					.6,
					1.02
				], colorB, .16).box([
					sidesLR52 * 2.27,
					5.59,
					product3
				], [
					.15,
					.322,
					1.66
				], 7227185).box([
					sidesLR52 * 2.31,
					5.63,
					product3
				], [
					.18,
					.124,
					1.37
				], 16759365);
			}
		}
		return meshBuilder.done();
	}
	function doneHelper23() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.tube([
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
		for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) meshBuilder.box([
			-.489,
			0,
			0
		], [
			.111,
			1.428,
			.134
		], 5458259, 0, [
			numericValue22 * localValue20 / 4,
			0,
			0
		]);
		return meshBuilder.tube([
			-.647,
			.477,
			0
		], .169, .3, 11573131, upAxis2, .16, 8), meshBuilder.done();
	}
	function doneHelper24() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.hoop([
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
		for (let sidesLR52 of sidesLR5) for (let item of [.102, -.545]) meshBuilder.tube([
			sidesLR52 * .572,
			item,
			.484
		], .069, .067, 12014343, forwardAxis, .069, 6);
		return meshBuilder.done();
	}
	function doneHelper25() {
		let meshBuilder = new MeshBuilder();
		for (let sidesLR52 of sidesLR5) {
			meshBuilder.box([
				sidesLR52 * 1.37,
				1.28,
				5.82
			], [
				3.16,
				1.85,
				.61
			], constantValue63, .14, [
				0,
				sidesLR52 * .28,
				0
			]).box([
				sidesLR52 * 1.43,
				1.64,
				6.175
			], [
				3.12,
				.25,
				.19
			], constantValue64, .03, [
				0,
				sidesLR52 * .28,
				0
			], 1.52);
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) meshBuilder.bar([
				sidesLR52 * (.47 + numericValue22 * .89),
				1.1,
				6.52 - numericValue22 * .26
			], [
				sidesLR52 * (.47 + numericValue22 * .89),
				1.1,
				7.98 - numericValue22 * .42
			], .341, constantValue59, .045, 6);
		}
		return meshBuilder.done();
	}
	function doneHelper26() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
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
		for (let sidesLR52 of sidesLR5) meshBuilder.box([
			sidesLR52 * .86,
			0,
			0
		], [
			.26,
			2.15,
			2.12
		], colorG, .08).box([
			sidesLR52 * .86,
			0,
			1.075
		], [
			.28,
			.46,
			.09
		], colorJ);
		for (let item of [0, 1]) meshBuilder.box([
			0,
			item * 1.08,
			1.07 * (1 - item)
		], [
			1.14,
			.32 + item * .01,
			item ? .32 : .14
		], constantValue65, .08, [
			0,
			0,
			0
		], 1.3).box([
			0,
			1.123 * item,
			1.08 * (1 - item)
		], [
			.32,
			item ? .122 : 1.14,
			item ? 1.21 : .11
		], constantValue65, .1, [
			0,
			0,
			0
		], 1.4);
		return meshBuilder.done();
	}
	function doneHelper27() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
			0,
			.7,
			0
		], [
			2.14,
			.677,
			3.2
		], colorB, .14);
		meshBuilder.box([
			0,
			1.18,
			.28
		], [
			2.16,
			1,
			2.94
		], constantValue60, .16).box([
			0,
			1.8,
			-.18
		], [
			1.91,
			.93,
			1.88
		], constantValue61, .2);
		meshBuilder.box([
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
		meshBuilder.box([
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
		for (let sidesLR52 of sidesLR5) {
			for (let item of [-1, 1]) meshBuilder.tube([
				sidesLR52 * 1.13,
				.65,
				item
			], .61, .48, colorA, upAxis2, .61, 10).tube([
				sidesLR52 * 1.381,
				.65,
				item
			], .34, .1, constantValue59, upAxis2, .34, 8);
			meshBuilder.box([
				sidesLR52 * .78,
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
				sidesLR52 * .86,
				1.08,
				-1.1
			], [
				sidesLR52 * 1.45,
				2.42,
				.91
			], .187, colorK).bar([
				sidesLR52 * 1.45,
				2.42,
				.91
			], [
				sidesLR52 * 1.41,
				2.21,
				1.65
			], .15, colorJ, .03);
		}
		return meshBuilder.done();
	}
	function doneHelper28() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.box([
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
		for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
			let product3 = (numericValue22 - 1.5) * .643, chosenValue = numericValue22 === 1 || numericValue22 === 2 ? .16 : 0;
			meshBuilder.box([
				product3,
				.22 + chosenValue,
				-.94
			], [
				.62,
				1.65,
				1.361
			], 531529, .17).box([
				product3,
				.554 + chosenValue,
				-1.079
			], [
				.597,
				1.23,
				1.23
			], 872107, .16).box([
				product3,
				.98 + chosenValue,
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
				product3,
				1.206 + chosenValue,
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
				product3,
				1.293 + chosenValue,
				-.573
			], [
				.359,
				.2,
				.198
			], numericValue22 === 0 || numericValue22 === 3 ? colorJ : 9690111, .14).box([
				product3,
				-.432,
				-1.24
			], [
				.531,
				.67,
				.887
			], colorK, .168);
		}
		for (let sidesLR52 of sidesLR5) meshBuilder.box([
			sidesLR52 * .52,
			.982,
			.458
		], [
			.963,
			.366,
			1.402
		], constantValue63, .18, [
			.13,
			0,
			0
		]).box([
			sidesLR52 * .517,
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
			sidesLR52 * 1.179,
			.263,
			.175
		], [
			.469,
			1.09,
			1.38
		], 1925318, .186).box([
			sidesLR52 * 1.389,
			.355,
			.166
		], [
			.121,
			.32,
			1.26
		], colorJ, .14);
		return meshBuilder.box([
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
		]), meshBuilder.done();
	}
	function doneHelper29() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.tube([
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
		for (let sidesLR52 of sidesLR5) meshBuilder.box([
			sidesLR52 * .814,
			.12,
			-.488
		], [
			.364,
			1.48,
			1.52
		], colorG, .118).box([
			sidesLR52 * .794,
			.13,
			.79
		], [
			.487,
			1.38,
			.883
		], 1269699, .126).bar([
			sidesLR52 * .653,
			.854,
			-1.05
		], [
			sidesLR52 * .739,
			.88,
			.873
		], .163, 2372425, .149).box([
			sidesLR52 * .934,
			.39,
			.33
		], [
			.421,
			.512,
			1.48
		], colorJ, .18).box([
			sidesLR52 * .97,
			.56,
			.62
		], [
			.366,
			.33,
			.821
		], colorK, .14);
		for (let item of [-1.29, .54]) meshBuilder.box([
			0,
			.656,
			item
		], [
			1.79,
			.481,
			.515
		], colorK, .144).box([
			0,
			.926,
			item
		], [
			1.682,
			.151,
			.458
		], colorG, .12).box([
			0,
			.95,
			item
		], [
			.84,
			.131,
			.277
		], colorJ);
		return meshBuilder.box([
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
		], constantValue63, .168).box([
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
		], .511, .31, constantValue62, forwardAxis, .49, 8).tube([
			0,
			-.151,
			3.184
		], .411, .137, 16763462, forwardAxis, .329, 8, 1.47), meshBuilder.done();
	}
	function doneHelper30() {
		let meshBuilder = new MeshBuilder(true);
		meshBuilder.box([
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
		], constantValue64).box([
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
		for (let sidesLR52 of sidesLR5) meshBuilder.box([
			sidesLR52 * .396,
			.614,
			-.122
		], [
			.269,
			.492,
			.46
		], colorJ, .16).tube([
			sidesLR52 * .468,
			1.045,
			0
		], .172, .127, colorJ, upAxis2, .159, 6).box([
			sidesLR52 * .228,
			.22,
			-.153
		], [
			.321,
			.36,
			.587
		], colorA);
		return meshBuilder.done();
	}
	function doneHelper31() {
		let meshBuilder = new MeshBuilder();
		meshBuilder.ball([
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
		], constantValue64);
		for (let sidesLR52 of sidesLR5) meshBuilder.bar([
			sidesLR52 * .39,
			0,
			-1.32
		], [
			sidesLR52 * .53,
			.228,
			-2.08
		], .157, colorJ, .04).ball([
			sidesLR52 * .68,
			.22,
			-.996
		], [
			.166,
			.101,
			.34
		], 16765229, [
			0,
			-sidesLR52 * .27,
			0
		], 2, 6).bar([
			sidesLR52 * .68,
			.22,
			.15
		], [
			sidesLR52 * .94,
			.18,
			1.12
		], .172, colorK, .33).tube([
			sidesLR52 * .94,
			.18,
			1.24
		], .243, .22, constantValue64, forwardAxis, .22, 8, 1.8);
		return meshBuilder.done();
	}
	function doneHelper32(numericValue25) {
		let meshBuilder = new MeshBuilder(), handler37 = (numericValue22, numericValue23, numericValue24 = 0) => {
			let total2 = .284 * math72(numericValue22 * 3.42) + .25 * numericValue22 * numericValue22 - .174 * numericValue23 * numericValue23 + .08 * math72(numericValue23 * 3.14), total3 = -1.157 + .51 * numericValue22 + 2.17 * numericValue22 * numericValue22, total4 = 1.03 - .331 * math72(4.19 * numericValue22) + .194 * numericValue22;
			return [
				numericValue25 * 2.706 * numericValue22,
				total2 + numericValue24,
				total3 * (1 - numericValue23) + total4 * numericValue23
			];
		};
		for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
			let ratio = numericValue22 / 6, ratio2 = (numericValue22 + 1) / 6;
			meshBuilder.fin([
				handler37(ratio, 0),
				handler37(ratio2, 0),
				handler37(ratio2, 1),
				handler37(ratio, 1)
			], 407155, [
				0,
				-.124,
				0
			]).fin([
				handler37(ratio, .18, .08),
				handler37(ratio2, .18, .08),
				handler37(ratio2, .93, .04),
				handler37(ratio, .93, .04)
			], numericValue22 > 2 ? 36013 : 418967, [
				0,
				.039,
				0
			]).bar(handler37(ratio, .018, .067), handler37(ratio2, .018, .067), .095, 2718657, .099, 5).bar(handler37(ratio, .955, .111), handler37(ratio2, .955, .111), .055, constantValue65, .047, 5, 1.55);
			numericValue22 > 0 && numericValue22 < 5 && meshBuilder.bar(handler37(ratio, .28, .132), handler37(ratio2, .934, .118), .023, 7143423, .016, 5, 1.72);
		}
		return meshBuilder.fin([
			[
				0,
				.21,
				-.88
			],
			[
				1.014 * numericValue25,
				.46,
				-.428
			],
			[
				1.741 * numericValue25,
				.41,
				.57
			],
			[
				.021 * numericValue25,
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
			1.064 * numericValue25,
			.603,
			-.367
		], .09, colorG, .046).bar([
			.16 * numericValue25,
			.41,
			.58
		], [
			.824 * numericValue25,
			.589,
			-.014
		], .105, colorJ, .123), meshBuilder.done();
	}
	function helperFunction85(index) {
		let handler37 = (timeValue, count, state, radius = false) => index.define(timeValue, count, state, true, radius, false);
		handler37("oreCar", doneHelper22(), 4);
		handler37("wheelset", doneHelper23(), 28);
		handler37("express", doneHelper21(), 1, true);
		index.define("skin", new threeNamespace40(1, 1), 5, shaderMaterialHelper(true), false, false);
		handler37("crank", new MeshBuilder().box([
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
		handler37("buckle", new MeshBuilder().box([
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
		handler37("padlock", doneHelper24(), 4);
		handler37("medCase", doneHelper26(), 1);
		handler37("cowcatch", doneHelper25(), 1);
		handler37("hookCar", doneHelper27(), 3, true);
		handler37("fist", doneHelper28(), 2, true);
		handler37("sleeve", doneHelper29(), 2);
		handler37("skate", doneHelper31(), 3);
		handler37("wingPort", doneHelper32(-1), 3);
		handler37("wingStar", doneHelper32(1), 3);
		handler37("jockey", doneHelper30(), 12);
	}
	function helperFunction86(index, entry, numericValue23, count, state) {
		let indexTimeValue = index.t, rail = index.rail, computedValue2 = -count, difference = indexTimeValue - rail.lockAt, product3 = -indexTimeValue * 13, railTransitionResult = railTransition(index), total3 = 1 + 1.13 * railTransitionResult, difference2 = 1.343 - .144 * railTransitionResult, difference3 = .029 * math72(indexTimeValue * 19) - 2.11 * railTransitionResult;
		if (entry.at("express", numericValue23, difference3, computedValue2, total3, difference2, 1.31), entry.at("skin", numericValue23 - 2.549 * total3, 3.968 * difference2 + difference3, computedValue2 - .21, 16.18, 2.688 * difference2, 1, -halfPI), entry.at("light", numericValue23 - 2.08 * total3, 6.67 * difference2 + difference3, computedValue2 + 1.86, 2.4, 1.33, 1, 0, 0, 0, 16751383), railTransitionResult > 0) {
			for (let sidesLR52 of sidesLR5) {
				let total2 = numericValue23 + sidesLR52 * 1.942 * total3;
				entry.at("light", total2, 3.99 * difference2 + difference3, computedValue2 + 9.4, 2.41 * railTransitionResult, 1.72 * railTransitionResult, 1, 0, 0, 0, 16749841);
				entry.at("tracer", numericValue23 + sidesLR52 * 1.168 * total3, 5.236 * difference2 + difference3, computedValue2 + 8.81, 1.48 * total3, .109 * railTransitionResult, .081, 0, 0, 0, 6553599);
			}
			for (let computedValue = -1; computedValue <= 1; computedValue++) entry.at("glow", numericValue23 + .423 * computedValue * total3, 3.824 * difference2 + difference3, computedValue2 + 9.261, .167 * railTransitionResult, .27 * railTransitionResult, .17 * railTransitionResult, 0, 0, -.23, 5832697);
		}
		if (railTransitionResult >= 1) return;
		for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
			let total2 = computedValue2 - 6.765 + numericValue22 * 2.706;
			entry.at("wheelset", numericValue23 - 2.21 * total3, 1.213 + difference3, total2, 1, 1.29, 1.29, 0, product3);
		}
		entry.at("crank", numericValue23 - 2.21 * total3 - .812, 1.213 + difference3 + .59 * cosFn2(product3), computedValue2 + .59 * math72(product3), 1, 1, 1.29);
		for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
			let difference = computedValue2 - 14.78 - numericValue22 * 12.25;
			if (entry.at("oreCar", numericValue23, difference3, difference, 1, 1.21, 1), entry.at("skin", numericValue23 - 2.439, 4.27 + difference3, difference, 11.15, 3.62, 1, -halfPI), !(numericValue22 > 1 && state)) for (let computedValue = -2; computedValue <= 2; computedValue++) entry.at("wheelset", numericValue23 - 2.16, .814, difference + computedValue * 2.09, .87, .87, .87, 0, product3);
		}
		for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
			let remainder = (indexTimeValue * 2.12 + numericValue22 * .236) % 1, difference = computedValue2 + numericValue22 * 1.321 - 5.162;
			entry.segment("tracer", numericValue23 - 2.42, .16, difference, numericValue23 - 2.512 - remainder * .36, .148 + remainder * .38, difference + remainder * .85, .035 * (1 - remainder), 16746513);
		}
		let computedValue = Math.min(3, 6 - rail.locks), negatedFlag = !rail.open, chosenValue2 = negatedFlag ? clamp((rail.nextLock - indexTimeValue) / 2.86, 0, 1) : 0, chosenValue = difference > 0 && difference < 1.08 ? 1 - Math.min(1, difference / 1.08) ** 2 * (3 - 2 * Math.min(1, difference / 1.08)) : 0, difference4 = numericValue23 - 3.042, total2 = 3.51 + difference3, difference5 = computedValue2 - 2.81 - 5.05 * chosenValue - 8.75 * chosenValue2;
		for (let numericValue22 = 0; numericValue22 < computedValue; numericValue22++) {
			let difference = difference5 - 5.05 * numericValue22, chosenValue = numericValue22 ? .845 : 1.213 + .047 * math72(indexTimeValue * 5.1) - chosenValue2 * .371;
			entry.at("buckle", numericValue23 - 2.723, total2, difference);
			entry.at("padlock", difference4, total2, difference, chosenValue, chosenValue, chosenValue, -.91, 0, .035 * math72(indexTimeValue * 5));
			numericValue22 || (entry.at("light", difference4 - .22, total2 + .17, difference + .31, 2.42, 2.6, 1, 0, 0, 0, rail.guard ? 16725521 : negatedFlag ? 5621247 : 16757248), rail.guard && entry.at("ring", difference4 - .61, total2, difference + .45, 1.73, 1.72, 1.73, -.76, halfPI, 0, 16729913));
		}
		if (indexTimeValue - rail.shot < .151 && computedValue && difference > .56) {
			let ratio = (indexTimeValue - rail.shot) / .151, difference = difference4 - .47 - index.x, total3 = difference5 + 1.816, difference2 = total2 - 1.62;
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
				let clampedValue = clamp(ratio * 1.63 - .29 * numericValue22, 0, .862), total2 = clampedValue + .138;
				entry.segment("tracer", index.x + difference * clampedValue, 1.62 + difference2 * clampedValue, total3 * clampedValue - 1.47, index.x + difference * total2, 1.62 + difference2 * total2, total3 * total2 - 1.47, .089, 16764449);
			}
			entry.at("light", difference4 - .62, total2, difference5 + .47, 2.6, 2.6, 1, 0, 0, 0, 16761892);
			for (let numericValue22 = 1; numericValue22 <= 7; numericValue22++) {
				let localValue15 = math72(numericValue22 * 2.39), product3 = ratio * .91;
				entry.segment("tracer", difference4 - .44 - product3 * .67, total2 + product3 * localValue15, difference5 + .38 + product3 * cosFn2(numericValue22 * 2.39), difference4 - .64 - product3 * .8, total2 + (product3 + .29) * localValue15, difference5 + .38 + (product3 + .26) * cosFn2(numericValue22 * 2.39), .047 * (1 - ratio), numericValue22 % 2 ? 16765739 : 16777130);
			}
		}
		if (!computedValue) for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) {
			let difference = computedValue2 - 2 - numericValue22 * 6;
			entry.at("ring", numericValue23 - 2.71, 4.14, difference, .984, .946, .984, -1.159, halfPI, 0, 4915199);
			entry.at("light", numericValue23 - 2.96, 4.13, difference, 2.88, 2.18, 1, 0, 0, 0, 648959);
		}
		if (difference >= 0 && difference < .69) {
			let ratio = difference / .69;
			entry.at("padlock", difference4 - 2.19 * ratio, total2 + 1.44 * math72(localValue20 * ratio) - ratio * 2.56, computedValue2 - .92 + 1.68 * ratio, 1 - ratio, 1 - ratio, 1 - ratio, ratio * 6, ratio * 4);
			for (let numericValue22 = 0; numericValue22 < 11; numericValue22++) {
				let product3 = numericValue22 * 2.39, product5 = ratio * (1.29 + .19 * numericValue22);
				entry.at("debris", difference4 - .43 - product5 * .62, total2 + math72(product3) * product5 - ratio * ratio * 1.42, computedValue2 - 1 + cosFn2(product3) * product5, .125 * (1 - ratio), .25 * (1 - ratio), .112, product3, ratio * 6, product3 * 3, numericValue22 % 3 ? colorJ : colorK);
			}
		}
	}
	function helperFunction87(index, entry, timeValue) {
		if (!index.rail.on && index.rail.mode < 0) return;
		let rail = index.rail, indexTimeValue = index.t, radius = helperFunction73(index);
		if (radius && index.round <= 7) helperFunction86(index, entry, radius.x, radius.d, timeValue);
		else if (radius && index.round !== 7) {
			let { x: options, d: colorValue, yaw: lengthValue, owned: height } = radius, computedValue = -colorValue, product3 = .019 * math72(indexTimeValue * 22);
			if (entry.at("shadow", options, .04, computedValue, 6.72, 1, 13, lengthValue), rail.flight <= 0 && indexTimeValue - rail.impact > numericValue23) for (let sidesLR52 of sidesLR5) {
				let total2 = options + sidesLR52 * 1.727;
				entry.at("tracer", total2, -.51, computedValue - 11, .15, .15, 34, lengthValue, 0, 0, 3176959);
				entry.at("tracer", total2, -.45, computedValue - 11, .051, .11, 34, lengthValue, 0, 0, 7466495);
				entry.at("light", total2, .18, computedValue + 3.47, 2.02, 1.17, 1.82, 0, 0, 0, 2267647);
			}
			if (entry.origin(options, product3, computedValue, 1, lengthValue), entry.child("express", 0, -.49, 0, 0, 0, 0, .827), height) {
				entry.child("cowcatch", 0, 0, 0);
				for (let computedValue = -1; computedValue <= 1; computedValue++) entry.child("spark", computedValue * .357, 2.67, 5.826, 0, indexTimeValue * 2, 0, .247, 6356991);
				entry.child("ring", 0, 2.67, 5.826, 0, halfPI, 0, 1.07, constantValue64);
			}
			let remainder = indexTimeValue * 14 % 6.283;
			for (let sidesLR52 of sidesLR5) {
				for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) entry.child("wheelset", sidesLR52 * 2.03, .82, -3.86 + numericValue22 * 1.92, 0, remainder);
				entry.child("light", sidesLR52 * 1.621, 2.801, 5.81, 0, 0, 0, 1.42, height ? constantValue64 : 16758323);
				let product3 = cosFn2(remainder) * .38, product5 = math72(remainder) * .38, total2 = sidesLR52 * 2.51 * cosFn2(lengthValue) + product5 * math72(lengthValue), total3 = computedValue - sidesLR52 * 2.51 * math72(lengthValue) + product5 * cosFn2(lengthValue);
				entry.segment("tracer", options + total2 + 3.8 * math72(lengthValue), .84 + product3, total3 + 3.8 * cosFn2(lengthValue), options + total2 - 3.8 * math72(lengthValue), .84 + product3, total3 - 3.8 * cosFn2(lengthValue), .14, 12882536);
			}
		}
		if (index.round === 7 && rail.deck < 1) {
			let product3 = 13.62 * rail.deck;
			for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
				let difference = 2.31 + 1.653 * numericValue22 - product3;
				for (let sidesLR52 of sidesLR5) entry.segment("tracer", difference - .43, .33, .77 * sidesLR52, difference + .38, .33, 0, .184, numericValue22 === Math.floor(rail.arrival * 4) % 4 ? 16777215 : colorJ);
			}
			return;
		}
		if (index.round === 7 && !index.warning) {
			for (let enemy of index.enemies) if (enemy.trait >= 23 && enemy.age < 1.18) {
				let product3 = (enemy.trait === 24 ? 1.43 : .95) * (.79 + enemy.age * .23);
				entry.at("ring", enemy.base, .165, -enemy.d, product3, 1, product3, 0, 0, 0, enemy.trait === 24 ? 16756022 : 16736327);
				entry.segment("tracer", enemy.phase * 6.45, .48, -enemy.d, enemy.base, .14, -enemy.d, .076, 16757051);
			}
		}
		if (index.round === 8 && !index.boss && rail.relays < 3 && index.t >= rail.relayAt && !index.gate && !index.warning && (entry.at("ring", rail.relayX, .146, -3.14, 1.14, 1, 1.22, 0, 0, 0, 4782079), entry.at("ring", rail.relayX, .17, -3.14, .17 + rail.hold, .1, .17 + rail.hold, 0, 0, 0, 16768810)), index.round === 8 && index.boss && index.nodes && !index.warning && rail.flight <= 0) {
			let anchorX = rail.anchorX, chosenValue = rail.window ? 16766018 : 4456431;
			if (entry.at("ring", anchorX, .156, -3.42, 1.28, 1, 1.47, 0, 0, 0, chosenValue), rail.charge > 0) for (let sidesLR52 of sidesLR5) entry.segment("tracer", index.x + sidesLR52 * .34, .8, -.8, rail.pull * 7.7, 1.84, -8, .09, chosenValue);
		}
		if (index.clearedRound || index.end) return;
		let fallbackValue = !!index.warning || !!index.gate && index.gate.d < 12;
		if (rail.mode === 3 && index.soldiers && rail.cast > 0 && !fallbackValue) {
			let difference = 1 - rail.cast / .84;
			for (let computedValue = -2; computedValue <= 2; computedValue++) {
				let clampedValue = clamp(index.x + computedValue * 1.48, -5.85, 5.85), total2 = 1 + difference * 19;
				entry.at("jockey", clampedValue, .21, -total2, .86, .86, .86);
				entry.segment("tracer", clampedValue, .41, -total2 + .5, clampedValue, .3, -total2 + 2, .14, colorJ);
			}
		}
		if (rail.mode === 4 && !fallbackValue) for (let sidesLR52 of sidesLR5) {
			let total2 = indexTimeValue * 3 + sidesLR52, total3 = index.x + sidesLR52 * (1.9 + .33 * cosFn2(total2)), total4 = 1.76 + math72(total2);
			entry.at("jet", total3, 2.04, -total4, .55, .55, .55, sidesLR52 * .26, 0, .18 * math72(total2));
			rail.cast > .29 && entry.segment("tracer", total3, 2.04, -total4, rail.strikeX, 1.4, -rail.strikeD, .084, constantValue64);
		}
		if (rail.mode === 5 && rail.cast > 0 && !fallbackValue) for (let sidesLR52 of sidesLR5) entry.at("jet", sidesLR52 * 3.56, 2.8, -32 * (1 - rail.cast / 1.1), 1.25, 1.25, 1.25);
		if (rail.mode === 6 && rail.cast > 0 && !fallbackValue) {
			let total2 = .84 + (1.1 - rail.cast) * 6.1;
			entry.at("ring", index.x, .23, -3, total2, 1, total2, 0, 0, 0, 6356923);
		}
		if (rail.mode === 0 && rail.lock > 0 && !fallbackValue) {
			let focusX = rail.focusX, focusD = rail.focusD, total2 = .61 + .058 * math72(indexTimeValue * 9);
			entry.at("light", focusX, 3.12, -focusD, 2.31, 2.31, 2.31, 0, 0, 0, 16742673);
			for (let sidesLR53 of sidesLR5) for (let sidesLR52 of sidesLR5) entry.segment("tracer", focusX + sidesLR53 * total2, 3.12, -focusD, focusX, 3.12 + sidesLR52 * total2, -focusD, .093, 16765995);
			entry.at("light", focusX, 1.024, -focusD + .59, 2.12, 2.12, 2.12, 0, 0, 0, 16753943);
			for (let numericValue22 = 1; numericValue22 < Math.min(index.men, 13); numericValue22 += 2) {
				let total2 = numericValue22 + Math.floor(indexTimeValue * 10) % 2, squad = index.squads[total2], remainder = (indexTimeValue * 2.04 + numericValue22 * .082) % 1;
				if (!squad || remainder < .092) continue;
				let squadXCoord = squad.x, squadZCoord = squad.z, total3 = squadXCoord + (focusX - squadXCoord) * remainder, total4 = 1.1 + remainder * .37, difference = squadZCoord - (focusD + squadZCoord) * remainder;
				absFn4(total3 - index.x) < 1.28 && absFn4(difference) < 1.79 || (entry.segment("tracer", total3, total4, difference, total3 + (focusX - squad.x) * .102, total4 + .02, difference - (focusD + squad.z) * .102, .086, 16764440), entry.segment("tracer", total3, total4 + .025, difference, total3 + (focusX - squad.x) * .083, total4 + .051, difference - (focusD + squad.z) * .083, .04, 16777149), remainder < .32 && entry.at("light", squadXCoord, 1.19, squadZCoord - .994, 1.91, 1.91, 1.91, 0, 0, 0, 16757037));
			}
		}
		if (rail.mode === 1) {
			let options = chosenHelper68(index);
			for (let sidesLR52 of sidesLR5) {
				let lengthValue = dataObjectHelper26(index, sidesLR52), product3 = sidesLR52 * (.18 + .29 * lengthValue.k), lengthValueXCoord = lengthValue.x, lengthValueYCoord = lengthValue.y, lengthValueDistance = lengthValue.d, scale = lengthValue.scale;
				entry.at("shadow", lengthValueXCoord, .063, -lengthValueDistance, 3.5 * scale, 1, 3.5 * scale, product3);
				let difference = .563 - .224 * lengthValue.k;
				if (entry.at("fist", lengthValueXCoord, lengthValueYCoord, -lengthValueDistance, scale * 1.082, scale * 1.06, scale, product3, difference, -sidesLR52 * .111), entry.at("sleeve", lengthValueXCoord + math72(product3) * 2.91 * scale, lengthValueYCoord - .466 * scale, -lengthValueDistance + 2.91 * cosFn2(product3) * scale, scale * .94, scale * .87, scale, product3, .132), fallbackValue || entry.at("light", lengthValueXCoord + math72(product3) * 5.09 * scale, lengthValueYCoord + .026, -lengthValueDistance + 5.09 * cosFn2(product3) * scale, 1.5, 1.5, 1, 0, 0, 0, 16741918), options > .11 && !fallbackValue) for (let numericValue22 = 0; numericValue22 < 2; numericValue22++) {
					let total2 = lengthValueXCoord + sidesLR52 * (numericValue22 ? .48 : -.56);
					entry.segment("tracer", total2, lengthValueYCoord, -lengthValueDistance + 2.14, total2 + sidesLR52 * .84, 1, -lengthValueDistance + 4.8 + 1.2 * options, .106, constantValue64);
				}
			}
			if (!fallbackValue && rail.cast > 0 && rail.cast < .74) {
				let ratio = (.74 - rail.cast) / .74;
				entry.at("ring", rail.strikeX, .091, -rail.strikeD, 1 + 4.5 * ratio, 1, .85 + 3.13 * ratio, 0, 0, 0, 16756279);
				for (let numericValue22 = 0; numericValue22 < 14; numericValue22++) {
					let product3 = numericValue22 * 2.39;
					entry.at("debris", rail.strikeX + cosFn2(product3) * ratio * 5.41, .43 + math72(ratio * localValue20) * (1.64 + .46 * (numericValue22 % 4)), -rail.strikeD + math72(product3) * ratio * 3, .15 * (1 - ratio), .49 * (1 - ratio), .24, ratio * 6, product3 + ratio * 9, 0, numericValue22 % 2 ? colorJ : colorK);
				}
			}
		}
		if (rail.mode === 2) for (let numericValue23 = 0; numericValue23 < 3; numericValue23++) {
			let colorValue = dataObjectHelper27(index, numericValue23), colorValueXCoord = colorValue.x, colorValueYCoord = colorValue.y, colorValueDistance = colorValue.d, scale = colorValue.scale;
			if (absFn4(index.x - colorValueXCoord) < 1.38 && absFn4(colorValueDistance) < 2.25) continue;
			let difference = .299 * math72(indexTimeValue * 5.81 + numericValue23 * 1.92) - .141;
			entry.at("shadow", colorValueXCoord, .033, -colorValueDistance, 6.88 * scale, 1, 2.98 * scale, colorValue.yaw);
			entry.origin(colorValueXCoord, colorValueYCoord, -colorValueDistance, scale, colorValue.yaw, .035 * cosFn2(indexTimeValue * 5 + numericValue23), colorValue.roll);
			entry.child("skate", 0, 0, 0);
			entry.child("wingPort", -.65, 0, 0, 0, 0, -difference);
			entry.child("wingStar", .65, 0, 0, 0, 0, difference);
			for (let numericValue22 = 0; numericValue22 < Math.min(4, index.soldiers - 4 * numericValue23); numericValue22++) entry.child("jockey", numericValue22 % 2 ? .441 : -.441, .371, numericValue22 > 1 ? .483 : -.483, 0, -.1, 0, .881);
			if (!fallbackValue) for (let sidesLR52 of sidesLR5) {
				entry.child("light", sidesLR52 * .94, .18, 1.4, 0, 0, 0, 1.3, constantValue64);
				let total3 = colorValueXCoord + cosFn2(colorValue.yaw) * sidesLR52 * .94 * scale + math72(colorValue.yaw) * 1.36 * scale, total4 = colorValueYCoord + .18, difference3 = -colorValueDistance + cosFn2(colorValue.yaw) * 1.36 * scale - math72(colorValue.yaw) * sidesLR52 * .94 * scale;
				for (let numericValue22 = 1; numericValue22 <= 6; numericValue22++) {
					let ratio = numericValue22 / 6, product3 = (1.36 + ratio * (3.36 + 4.86 * colorValue.lift)) * scale, product5 = (sidesLR52 * (.926 - .62 * ratio) + .94 * math72(5.72 * ratio - indexTimeValue * 4.173 + numericValue23) * ratio) * scale, total2 = colorValueXCoord + math72(colorValue.yaw) * product3 + cosFn2(colorValue.yaw) * product5, difference = colorValueYCoord + .18 + math72(4 * ratio) * .177 - ratio * .42, difference2 = -colorValueDistance + cosFn2(colorValue.yaw) * product3 - math72(colorValue.yaw) * product5;
					(absFn4(total2 - index.x) > 1.49 || absFn4(difference2) > 1.74) && entry.segment("tracer", total3, total4, difference3, total2, difference, difference2, (.034 + .157 * (1 - ratio)) * scale, numericValue22 < 3 ? 11403263 : 1499118);
					total3 = total2;
					total4 = difference;
					difference3 = difference2;
				}
			}
		}
	}
	var constantValue66 = 27, items104 = [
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
	function helperFunction88(index, entry, timeValue) {
		if (index.round < 10 || index.round % 2 && index.round < 21) return;
		let items68 = timeValue.filter((item) => item > 20 && entry.bossAt - item > 26 && entry.incidents.every((incident) => Math.abs(incident.time - item) > 8));
		if (!items68.length) return;
		let seededRngResult = seededRng(index.seed ^ Math.imul(index.round, 328091)), total2 = items68[Math.floor(seededRngResult() * items68.length)] + .41, product3 = (seededRngResult() < .5 ? -1 : 1) * 3.48;
		entry.incidents.push({
			kind: constantValue66,
			time: total2,
			end: total2 + 7.78,
			x: product3,
			offer: 7 + Math.floor(seededRngResult() * 3)
		});
	}
	var GameClass44 = class {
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
		step(step, step2) {
			if (step.t >= step2.end) {
				step.incident = undefined;
				return;
			}
			if (step.warning) return;
			if (this.task < 0) {
				let stepDifference = step.t - step2.time;
				if (stepDifference > 2.67) {
					step.incident = undefined;
					return;
				}
				let stepChosenValue = Math.abs(step.x) > 1.87 ? Math.sign(step.x) : 0;
				if (stepChosenValue !== this.side && (this.progress = 0, this.side = stepChosenValue), !stepChosenValue || stepDifference < .54 || (this.progress = Math.min(1, this.progress + simStep / .33), this.progress < 1)) return;
				this.task = stepChosenValue < 0 ? buildSlots.indexOf(step.mastery.main) : step2.offer;
				this.title = items104[this.task][0];
				this.tip = items104[this.task][1];
				this.progress = 0;
				this.last = step.volley;
				this.selected = step.t;
				this.until = step.t + .4;
				step.fx("loot", step.x, 3, .5, .85, 6814463);
			}
			let stepDifference = step.t - this.selected, stepTotal = 1 + Math.min(.26, Math.floor(step.round / 20) * .046), step2XCoord = step2.x, stepProduct = stepDifference * stepTotal, count = this.count, stepNumericValue = 1, stepNumericValue2 = .37, stepConstantValue = 1.39;
			switch (this.task) {
				case 0:
					this.target = count ? step2XCoord : -step2XCoord;
					stepNumericValue = 2;
					break;
				case 1:
					this.target = count === 2 ? 0 : count ? -4.21 : 4.21;
					stepNumericValue = 3;
					stepNumericValue2 = .24;
					break;
				case 2:
					this.target = count ? step2XCoord : -step2XCoord;
					stepNumericValue = 2;
					stepNumericValue2 = .45;
					break;
				case 3:
					this.target = step2XCoord * Math.sin(stepProduct * 1.27) * 1.17;
					stepNumericValue2 = 1.86;
					stepConstantValue = 1.67;
					break;
				case 4:
					this.target = step2XCoord * Math.cos(stepProduct * .92);
					stepNumericValue2 = 1.66;
					break;
				case 5:
					this.target = count === 1 ? 0 : count ? -step2XCoord : step2XCoord;
					stepNumericValue = 3;
					stepNumericValue2 = .31;
					break;
				case 6:
					this.target = (count ? -1 : 1) * step2XCoord * (.68 + .38 * Math.cos(stepProduct * 1.68));
					stepNumericValue = 2;
					stepNumericValue2 = .55;
					break;
				case 7:
					this.target = step2XCoord * .83 * Math.sin(.77 * stepProduct);
					stepNumericValue2 = 1.46;
					stepConstantValue = 1.7;
					break;
				case 8:
					this.target = count ? step2XCoord : 0;
					stepNumericValue = 2;
					stepNumericValue2 = .17;
					stepConstantValue = 1.61;
					break;
				default:
					this.target = count ? step2XCoord : -step2XCoord;
					stepNumericValue = 2;
					stepNumericValue2 = .22;
			}
			if (Math.abs(this.target - step.x) < stepConstantValue && step.t >= this.until ? this.task === 0 ? this.charge += (step.volley - this.last) / Math.max(2, Math.round(.5 / step.reload)) : (this.task !== 2 || Math.abs(step.steer.v) < 3.5) && (this.charge += simStep / stepNumericValue2) : this.charge = Math.max(0, this.charge - .11 * simStep), this.last = step.volley, this.progress = clamp((count + this.charge) / stepNumericValue, 0, 1), this.charge < 1) return;
			if (this.charge = 0, this.until = step.t + .1, ++this.count < stepNumericValue) {
				step.fx("loot", this.target, 4, .4, 1, 5505001);
				return;
			}
			let stepConditionFlag = this.task < 7;
			this.reward = stepConditionFlag ? 1 : 2;
			step.incident = undefined;
			step.sector.wins++;
			step.sector.credits++;
			step.late.completed++;
			step.fx("shock", this.target, 5, 1, 2.28, stepConditionFlag ? 16763447 : 5636068);
			stepConditionFlag ? (step.coreCount++, step.overdrive = Math.max(step.overdrive, 5), step.fx("rank", step.x, 1, 1, 1, 16768594, "猎标 · 本段对强敌 +25%")) : (step.heal(step.maxHP * .21), step.addArmor(2), step.surgeCD = 0, step.charge(100), step.fx("rank", step.x, 1, 1, 1, 7340004, "补给 · 回血补甲，支援就绪"));
		}
	};
	var items105 = [
		"铁壁督军",
		"裂巢母舰",
		"双子猎手",
		"补给空投",
		"装甲车队",
		"蜂群突袭",
		"补给接力"
	], gateChance = .48, numericValue29 = .5, constantValue67 = 1.53;
	function items69Helper(index, numericValue25, numericValue22, count, items68, radius) {
		let items69 = [];
		if (numericValue25 < 6) return items69;
		let seededRngResult = seededRng(index ^ Math.imul(392407, numericValue25)), conditionFlag2 = count.mode === "reward", fallbackValue5 = count.mode === "surge" || count.mode === "summit", chosenValue7 = numericValue25 < 9 ? 0 : numericValue25 < 13 ? 1 : numericValue25 < 20 ? 2 : numericValue25 < 32 ? 3 : 4, items70 = [];
		for (let numericValue22 = 1; numericValue22 < items68.length - 1; numericValue22++) items68[numericValue22 + 1].time - items68[numericValue22].time > 8 && items70.push(numericValue22);
		let computedValue2 = Math.min(items70.length, numericValue25 === 6 ? 3 : numericValue25 < 9 ? 4 : 5 + Math.min(3, chosenValue7 - 1) + Number(fallbackValue5)), flagValue3 = false, computedValue3 = Math.floor(seededRngResult() * 3), chosenValue3 = seededRngResult() < .5 ? 1 : -1;
		for (let numericValue22 = 0; numericValue22 < computedValue2; numericValue22++) {
			let computedValue = Math.min(items70.length - 1, Math.floor((numericValue22 + .33 + seededRngResult() * .35) * items70.length / computedValue2)), total2 = items68[items70[computedValue]].time + 2.26, chosenValue = numericValue22 % 2 === 0 ? (computedValue3 + Math.floor(numericValue22 / 2) * chosenValue3 + 9) % 3 : 3 + (numericValue25 + computedValue3 + Math.floor(numericValue22 / 2)) % 3;
			numericValue25 === 6 && (chosenValue = [
				0,
				3,
				4
			][numericValue22]);
			numericValue25 === 7 && (chosenValue = [
				5,
				1,
				4,
				2
			][numericValue22]);
			conditionFlag2 && (numericValue22 === 1 || numericValue22 === computedValue2 - 1) && (chosenValue = 3);
			numericValue25 >= 21 && chosenValue === 3 && !flagValue3 && (chosenValue = 6, flagValue3 = true);
			let product3 = (seededRngResult() < .5 ? -1 : 1) * (chosenValue === 3 || chosenValue === 6 ? 3.7 : 3.15), chosenValue2 = chosenValue === 6 ? numericValue25 >= 32 ? 2 : 1 : 0;
			items69.push({
				time: total2,
				kind: chosenValue,
				x: product3,
				left: chosenValue2,
				end: total2 + (chosenValue === 3 ? 4.62 : chosenValue === 6 ? 6.14 - 2.25 * chosenValue2 : 6.14)
			});
		}
		if (numericValue25 >= 15) {
			let items68 = items69.filter((item) => item.kind !== 6), seededRngResult = seededRng(index ^ Math.imul(8641, numericValue25)), localValue15 = items69.filter((item) => item.kind < 3).length, numericValue22 = 0;
			for (let difference = items68.length - 1; difference >= 0 && numericValue22 < 4; difference--) {
				let computedValue = Math.floor(seededRngResult() * (difference + 1)), item = items68[computedValue];
				if (items68[computedValue] = items68[difference], item.kind < 3) {
					if (localValue15 <= 2) continue;
					localValue15--;
				}
				item.offer = numericValue22++;
			}
		}
		let numericValue26 = 0, constantValue17 = 0;
		for (let numericValue24 = 0; numericValue24 < items68.length - 1; numericValue24++) {
			let time = items68[numericValue24].time, difference = items68[numericValue24 + 1].time - time, chosenValue2 = items69[constantValue17]?.time === time + 2.26 ? items69[constantValue17++] : undefined, ratio = numericValue24 / (items68.length - 1), product6 = numericValue22 * count.unit * (30 + 55 * ratio) * (1 + .15 * chosenValue7);
			for (let numericValue22 = 0; numericValue22 < (difference > 8 ? 2 : 1); numericValue22++, numericValue26++) {
				let total2 = time + numericValue22 * 5.91, chosenValue6 = seededRngResult() < .5 ? -1 : 1, remainder = (numericValue26 + numericValue25 + computedValue3) % 4, chosenValue = numericValue25 >= 9 ? 3 : 2;
				for (let numericValue23 = 0; numericValue23 < chosenValue; numericValue23++) {
					let total4 = total2 + [
						1.36,
						2.79,
						4.47
					][numericValue23] + seededRngResult() * .15, fallbackValue = chosenValue2 && total4 > chosenValue2.time - .4 && total4 < chosenValue2.end - .12, fallbackValue2 = fallbackValue && numericValue25 >= 18 && chosenValue2.kind < 3 && numericValue23 !== 1, fallbackValue3 = fallbackValue && (chosenValue2.kind === 4 || chosenValue2.kind === 5) || fallbackValue2, total5 = 3 + Math.floor(chosenValue7 * .64) + Number(fallbackValue5) + Number(conditionFlag2) + +!!fallbackValue3 * 3, fallbackValue4 = numericValue23 === 1 && (fallbackValue3 || numericValue26 % (conditionFlag2 ? 4 : fallbackValue5 ? 2 : 3) === 0), chosenValue5 = fallbackValue3 ? chosenValue2.kind === 5 || fallbackValue2 && numericValue22 === 0 ? 3 : 1 : remainder;
					for (let numericValue22 = 0; numericValue22 < total5; numericValue22++) {
						let ratio = numericValue22 / (total5 - 1), product3 = chosenValue6 * (numericValue23 % 2 ? -1 : 1), chosenValue = chosenValue5 === 0 ? (ratio - .5) * 9.6 : chosenValue5 === 1 ? product3 * (2.65 + (ratio - .5) * 4.55) : chosenValue5 === 2 ? (numericValue22 % 2 ? 1 : -1) * (4.88 - ratio * 3.1) : product3 * (4.5 - ratio * 8.6), fallbackValue = fallbackValue4 && numericValue22 === total5 >> 1, total2 = 18.8 + Math.abs(.5 - ratio) * 4.7 + 1.3 * (numericValue22 % 2), product5 = ratio * (chosenValue7 >= 2 ? .89 : .7), total3 = total4 + product5, difference = items68[numericValue24 + 1].time - total3 - numericValue29, chosenValue2 = fallbackValue ? 6.6 : 8.8 + seededRngResult() * 2.6;
						difference > 0 && difference * chosenValue2 > total2 - 14.1 && difference * chosenValue2 < total2 + 6.1 && (chosenValue2 = (total2 - 14.1) / difference);
						let chosenValue3 = fallbackValue ? "elite" : chosenValue5 === 3 ? "drone" : chosenValue5 === 2 ? "skitter" : chosenValue5 === 1 && numericValue22 % 2 ? "tank" : "grunt", chosenValue4 = fallbackValue ? [
							1,
							3,
							5,
							6,
							7
						][(numericValue26 + computedValue3) % 5] : chosenValue3 === "drone" ? 10 : chosenValue3 === "skitter" ? 8 : chosenValue3 === "tank" ? 9 : 0, fallbackValue2 = !conditionFlag2 && numericValue22 === total5 >> 1 && (!!fallbackValue3 || fallbackValue || chosenValue7 >= 2 && numericValue23 === 0 && numericValue26 % 3 === 1);
						radius.push({
							kind: chosenValue3,
							t: total3,
							d: total2,
							speed: chosenValue2,
							x: clamp(chosenValue, -5.33, 5.33),
							hp: Math.ceil(product6 * (fallbackValue ? 18 : chosenValue3 === "tank" ? 3.3 : 1.55)),
							pattern: chosenValue5 === 3 ? 3 : chosenValue5 === 2 ? 1 : 0,
							phase: seededRngResult() * 6.28,
							trait: chosenValue4,
							aggressive: fallbackValue2,
							drop: true
						});
					}
				}
			}
		}
		return items69;
	}
	var { sin: sinFn4, cos: math73, PI: math74, abs: math75 } = Math, items106 = [-1, 1], constantValue68 = 695984, constantValue69 = 9120980, constantValue70 = 16730824, constantValue71 = 16747046;
	function helperFunction89(index) {
		let handler37 = (point, yCoord, vCoord = 68) => index.define(point, yCoord.done(), vCoord, true, true, true), handler38 = (point, numericValue22, vCoord, blueChannel = 0) => point.box([
			0,
			blueChannel,
			numericValue22
		], [
			.51,
			.24,
			.14
		], constantValue17, .21).box([
			0,
			blueChannel,
			numericValue22 + .072
		], [
			.36,
			.075,
			.079
		], vCoord, .12, [
			0,
			0,
			0
		], 2.1);
		function vCoordHelper(point, yCoord) {
			let vCoord = new MeshBuilder().bar([
				-.24,
				0,
				0
			], [
				.24,
				0,
				0
			], .47, constantValue17, .47, 12);
			for (let numericValue22 = 0; numericValue22 < 10; numericValue22++) {
				let product3 = numericValue22 * math74 * .2;
				vCoord.box([
					0,
					.46 * math73(product3),
					.46 * sinFn4(product3)
				], [
					.43,
					.117,
					.185
				], numericValue22 % 2 ? constantValue18 : point, .07, [
					product3,
					0,
					0
				]);
			}
			for (let item of items106) vCoord.hoop([
				.235 * item,
				0,
				0
			], .282, .055, yCoord, [
				0,
				math74 * .5,
				0
			], 1.7, 12);
			return vCoord;
		}
		handler37("cycler", vCoordHelper(constantValue71, constantValue27));
		handler37("iceWheel", vCoordHelper(constantValue68, constantValue25));
		let handler38Result = handler38(new MeshBuilder().box([
			0,
			.15,
			0
		], [
			.84,
			.34,
			.61
		], constantValue71, .21), .29, constantValue26, .09), meshBuilder = new MeshBuilder(), ballResult = new MeshBuilder().ball([
			0,
			0,
			-.08
		], [
			.51,
			.415,
			.51
		], constantValue69, [
			0,
			0,
			0
		], 1, 8), options = new MeshBuilder().box([
			0,
			-.05,
			-.05
		], [
			.94,
			.52,
			.89
		], constantValue17, .21), colorValue = new MeshBuilder().bar([
			0,
			0,
			-.57
		], [
			0,
			0,
			.39
		], .25, constantValue26, .135, 6), ballResult2 = new MeshBuilder().ball([
			0,
			0,
			0
		], [
			.351,
			.222,
			.58
		], constantValue69, [
			0,
			0,
			0
		], 1, 8), meshBuilder2 = new MeshBuilder();
		for (let item2 of items106) {
			handler38Result.box([
				item2 * .41,
				.09,
				0
			], [
				.124,
				.52,
				.41
			], constantValue71, .13, [
				0,
				0,
				-item2 * .22
			]);
			meshBuilder.bar([
				item2 * .24,
				.04,
				0
			], [
				item2 * .67,
				.05,
				.13
			], .078, constantValue18, .064, 6).box([
				item2 * .63,
				.09,
				.34
			], [
				.246,
				.266,
				.49
			], constantValue31, .2, [
				0,
				item2 * .23,
				0
			]).bar([
				item2 * .64,
				.151,
				.46
			], [
				item2 * .52,
				.14,
				.74
			], .12, constantValue27, .014, 5);
			for (let item of [
				-.3,
				.05,
				.35
			]) meshBuilder.bar([
				item2 * .29,
				0,
				item
			], [
				item2 * .57,
				-.33,
				item + .116
			], .076, constantValue17, .042, 5);
			ballResult.box([
				item2 * .21,
				.31,
				-.16
			], [
				.286,
				.142,
				.54
			], constantValue26, .17, [
				-.26,
				0,
				-item2 * .42
			]);
			options.box([
				item2 * .303,
				.22,
				.023
			], [
				.586,
				.53,
				.87
			], constantValue68, .184, [
				.15,
				0,
				-item2 * .42
			]).box([
				item2 * .32,
				.27,
				.436
			], [
				.389,
				.064,
				.069
			], constantValue25, .042, [
				0,
				0,
				-item2 * .42
			], 1.75).bar([
				item2 * .31,
				.3,
				.32
			], [
				item2 * .35,
				.78,
				.64
			], .084, constantValue27, .017, 5);
			colorValue.fin([
				[
					item2 * .106,
					0,
					.26
				],
				[
					item2 * .78,
					0,
					-.41
				],
				[
					item2 * .12,
					0,
					-.23
				]
			], constantValue29, [
				0,
				.115,
				0
			]).bar([
				item2 * .52,
				.03,
				-.54
			], [
				item2 * .42,
				.06,
				-.15
			], .067, constantValue27, .081, 6, 1.5);
			ballResult2.fin([
				[
					item2 * .07,
					.02,
					.46
				],
				[
					item2 * 1.13,
					.17,
					-.3
				],
				[
					item2 * .29,
					0,
					-.35
				]
			], constantValue31, [
				0,
				.09,
				.015
			]).bar([
				item2 * .11,
				.114,
				.427
			], [
				item2 * 1.12,
				.25,
				-.3
			], .047, constantValue70, .033, 5, 2);
			meshBuilder2.bar([
				item2 * .22,
				0,
				-.35
			], [
				item2 * .45,
				.22,
				-.64
			], .093, constantValue17, .07, 5);
		}
		handler37("cyclops", handler38Result);
		handler37("redCrab", handler38(ballResult, .389, constantValue27));
		handler37("crabLegs", meshBuilder, 92);
		handler37("emerald", handler38(options, .4, constantValue28, -.073));
		handler37("needle", handler38(colorValue, .33, constantValue27));
		handler37("manta", handler38(ballResult2, .45, constantValue70));
		handler37("stinger", meshBuilder2.bar([
			0,
			0,
			-.33
		], [
			0,
			.63,
			-.67
		], .122, constantValue18, .085, 6).bar([
			0,
			.63,
			-.67
		], [
			0,
			.94,
			-.33
		], .106, constantValue31, .14, 6).bar([
			0,
			.94,
			-.33
		], [
			0,
			.82,
			.1
		], .125, constantValue70, .025, 6, 1.9));
		let ballResult3 = new MeshBuilder().box([
			0,
			-.56,
			0
		], [
			.88,
			.39,
			.76
		], constantValue17, .16).bar([
			0,
			-.45,
			0
		], [
			0,
			.52,
			0
		], .22, constantValue18, .145, 7).ball([
			0,
			.56,
			0
		], [
			.295,
			.295,
			.295
		], constantValue25, [
			0,
			0,
			0
		], 1.86, 8);
		for (let computedValue = -1; computedValue < 2; computedValue++) ballResult3.hoop([
			0,
			.23 + computedValue * .27,
			0
		], .334, .068, computedValue ? constantValue31 : constantValue27, [
			math74 / 2,
			0,
			0
		], 1.35, 12);
		handler37("teslaTower", ballResult3);
		let uCoord = new MeshBuilder().box([
			0,
			0,
			0
		], [
			1.03,
			.77,
			.99
		], constantValue29, .23).bar([
			0,
			.18,
			.4
		], [
			0,
			.53,
			1.02
		], .18, constantValue71, .023, 6, 1.72), ballResult4 = new MeshBuilder().ball([
			0,
			0,
			0
		], [
			.46,
			.251,
			.44
		], constantValue69, [
			0,
			0,
			0
		], 1, 8), measure = new MeshBuilder().bar([
			0,
			-.28,
			0
		], [
			0,
			.26,
			0
		], .07, constantValue70, .16, 6), greenChannel = new MeshBuilder().box([
			0,
			.06,
			0
		], [
			.77,
			1.13,
			.72
		], constantValue19, .19).ball([
			0,
			.14,
			.37
		], [
			.204,
			.204,
			.111
		], constantValue27, [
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
		], constantValue29, .165);
		for (let item of items106) uCoord.bar([
			item * .379,
			.24,
			.22
		], [
			item * .61,
			.705,
			.39
		], .133, constantValue27, .012, 6).box([
			item * .49,
			.03,
			-.14
		], [
			.225,
			.54,
			.79
		], constantValue17, .19), ballResult4.box([
			item * .48,
			.022,
			-.11
		], [
			.3,
			.32,
			.87
		], constantValue68, .21, [
			.1,
			0,
			-item * .18
		]).bar([
			item * .48,
			.06,
			.29
		], [
			item * .48,
			.06,
			.58
		], .13, constantValue25, .07, 7, 2.2), measure.fin([
			[
				0,
				0,
				0
			],
			[
				item * .94,
				.697,
				-.12
			],
			[
				item * .63,
				.055,
				.01
			]
		], constantValue31, [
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
				item * .67,
				-.39,
				-.08
			],
			[
				item * .445,
				.092,
				-.03
			]
		], constantValue70, [
			0,
			0,
			.09
		]).ball([
			item * .572,
			.289,
			.03
		], [
			.105,
			.138,
			.069
		], constantValue25, [
			0,
			0,
			0
		], 1.87, 6), greenChannel.box([
			item * .534,
			.333,
			0
		], [
			.596,
			.525,
			.69
		], constantValue28, .2, [
			0,
			0,
			-item * .22
		]).box([
			item * .65,
			-.09,
			.136
		], [
			.491,
			.673,
			.72
		], constantValue18, .192, [
			.11,
			0,
			0
		]).box([
			item * .284,
			-.59,
			0
		], [
			.408,
			.58,
			.52
		], constantValue29, .14).bar([
			item * .181,
			.808,
			0
		], [
			item * .371,
			1.18,
			.12
		], .082, constantValue27, .013, 6);
		handler37("rammer", handler38(uCoord, .48, constantValue27));
		handler37("cruiser", handler38(ballResult4, .385, constantValue25));
		handler37("butterfly", handler38(measure, .1, constantValue21));
		handler37("colossus", handler38(greenChannel, .31, constantValue27, .74));
		let hoopResult = new MeshBuilder().hoop([
			0,
			0,
			0
		], .59, .072, constantValue71, [
			0,
			0,
			0
		], 1.64);
		for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
			let ratio = numericValue22 * math74 / 3;
			hoopResult.box([
				.6 * math73(ratio),
				.6 * sinFn4(ratio),
				0
			], [
				.23,
				.149,
				.142
			], numericValue22 % 2 ? constantValue21 : constantValue27, .19, [
				0,
				0,
				ratio
			], 1.41);
		}
		handler37("sunShield", hoopResult, 36);
	}
	function helperFunction90(index, entry, timeValue, count, numericValue22, radius) {
		let trait = entry.trait, chosenValue = entry.elite ? 1.85 : entry.kind === "tank" ? 1.24 : entry.kind === "grunt" ? .94 : 1, total2 = numericValue22 * 8.3 + entry.phase, computedValue = -count, chosenValue2 = trait === 11 || trait === 17 || trait === 18 || trait === 19 ? entry.y : trait === 10 ? entry.kind === "drone" ? entry.y : 1.03 + .1 * sinFn4(total2) : (trait === 13 ? .79 : trait === 20 ? .9 : trait === 14 || trait === 8 ? .51 : .49) * chosenValue;
		switch (index.origin(timeValue, chosenValue2, computedValue, chosenValue, .054 * entry.dx, 0, (trait === 19 || trait === 11 || trait === 10 ? .25 : .041) * sinFn4(total2 * .48)), (trait === 9 || trait === 12 || trait === 15 || trait === 16) && index.child("crabLegs", 0, -.082, .018, 0, 0, sinFn4(total2) * .14, trait === 15 ? .93 : 1, radius), trait) {
			case 8:
			case 14:
				index.child(trait === 8 ? "cycler" : "iceWheel", 0, 0, 0, 0, total2 * 1.63, 0, 1, radius);
				index.child("cyclops", 0, .37, -.06, 0, 0, 0, trait === 8 ? 1 : 1.15, trait === 14 ? constantValue25 : radius);
				break;
			case 9:
			case 16:
				index.child("redCrab", 0, .063 * sinFn4(total2), 0, 0, 0, 0, 1, radius);
				trait === 16 && index.child("stinger", 0, .14, 0, .27 * math73(total2), sinFn4(total2) * .1);
				break;
			case 10:
				index.child("needle", 0, 0, 0, 0, -.08, 0, .88, radius);
				break;
			case 11:
				index.child("manta", 0, 0, 0, 0, .12 * sinFn4(total2), 0, 1.09, radius);
				break;
			case 12:
				index.child("emerald", 0, 0, 0, 0, .063 * sinFn4(total2), 0, 1, radius);
				break;
			case 13:
				index.child("teslaTower", 0, 0, 0, total2 * .33, 0, 0, 1, radius);
				break;
			case 15:
				index.child("rammer", 0, .143 * math75(sinFn4(total2)), 0, 0, -.08, 0, .94, radius);
				break;
			case 17:
				index.child("sunShield", 0, 0, .21, 0, 0, total2 * .41);
				index.child("needle", 0, 0, 0, 0, 0, 0, .74, radius);
				break;
			case 18:
				index.child("cruiser", 0, 0, 0, 0, .085 * sinFn4(total2), 0, 1, radius);
				break;
			case 19:
				index.child("butterfly", 0, 0, 0, .55 * sinFn4(total2), 0, 0, 1, radius);
				break;
			case 20:
				index.child("colossus", 0, .07 * math75(sinFn4(total2)), 0, .18 * sinFn4(total2 * .76), 0, .05 * sinFn4(total2), 1, radius);
				index.child("sunShield", 0, .138, .43, 0, 0, total2 * .25, .55);
				break;
		}
	}
	var { sin: sinFn3, cos: cosFn5, min: math76 } = Math;
	function helperFunction91(index) {
		let handler37 = (height, factor, uCoord = 20) => index.define(height, factor.done(), uCoord, true, false, false), timeValue = new MeshBuilder().box([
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
		], constantValue27, .12, [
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
		], constantValue21, .09, [
			0,
			0,
			0
		], 2.4);
		handler37("crownBarrel", timeValue);
		handler37("phoenixWing", new MeshBuilder().fin([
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
		], constantValue27, [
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
		], .042, constantValue26, .022, 5, 1.52), 70);
		handler37("columnHalo", new MeshBuilder().hoop([
			0,
			0,
			0
		], .25, .037, constantValue27, [
			1.57,
			0,
			0
		], 1.82, 9), 28);
		handler37("unitHalo", new MeshBuilder().hoop([
			0,
			0,
			0
		], .254, .034, constantValue27, [
			1.57,
			0,
			0
		], 1.9), 36);
		let count = new MeshBuilder().box([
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
		], constantValue25, .07, [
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
		], constantValue21, .12);
		handler37("ward", count);
		let meshBuilder = new MeshBuilder();
		for (let item of [
			-1,
			0,
			1
		]) meshBuilder.ball([
			item * .314,
			.12 - .18 * math76(1, item * item),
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
			item * .31,
			.181,
			.275
		], [
			.079,
			.202,
			.044
		], 16759286);
		handler37("eggs", meshBuilder);
		let radius = new MeshBuilder().box([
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
		handler37("heart", radius, 44);
		let meshBuilder2 = new MeshBuilder(), meshBuilder3 = new MeshBuilder(), meshBuilder4 = new MeshBuilder(), meshBuilder5 = new MeshBuilder();
		for (let item of [-1, 1]) meshBuilder2.box([
			.521 * item,
			0,
			0
		], [
			.292,
			.341,
			.778
		], constantValue31, .13, [
			.28,
			0,
			0
		]).ball([
			.523 * item,
			-.14,
			.351
		], [
			.15,
			.144,
			.15
		], 16749310), meshBuilder3.bar([
			.24 * item,
			0,
			.018
		], [
			.49 * item,
			.53,
			.81
		], .183, constantValue26, .026, 6, 1.42), meshBuilder4.fin([
			[
				.16 * item,
				0,
				.04
			],
			[
				.72 * item,
				.92,
				-.24
			],
			[
				.47 * item,
				-.17,
				.08
			]
		], 15684095, [
			0,
			.14,
			.11
		], 1.13), meshBuilder5.bar([
			item * .253,
			0,
			.04
		], [
			item * .397,
			1.032,
			.04
		], .066, constantValue18, .13).ball([
			item * .39,
			1.04,
			.04
		], [
			.14,
			.14,
			.14
		], 16755781);
		handler37("breachBadge", meshBuilder2);
		handler37("horns", meshBuilder3);
		handler37("hunterBadge", meshBuilder4);
		handler37("beacon", meshBuilder5.hoop([
			0,
			.44,
			0
		], .31, .076, constantValue27));
		handler37("relic", new MeshBuilder().box([
			0,
			.06,
			0
		], [
			.28,
			.302,
			.139
		], constantValue17, .15).box([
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
		handler37("thorn", new MeshBuilder().bar([
			0,
			0,
			0
		], [
			0,
			.44,
			-.26
		], .11, 16733038, .009, 6, 1.7));
		handler37("platelet", new MeshBuilder().box([
			0,
			0,
			0
		], [
			.136,
			.051,
			.235
		], constantValue20, .09).box([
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
		handler37("pinlight", new MeshBuilder().box([
			0,
			0,
			0
		], [
			.086,
			.13,
			.106
		], constantValue27, .08, [
			0,
			0,
			0
		], 1.82), 112);
		handler37("pulsePlus", new MeshBuilder().box([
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
	function helperFunction92(index, entry, timeValue, numericValue22, state, numericValue23) {
		let trait = entry.trait;
		trait === 1 && index.at("ward", timeValue, .87, -state + .568, .99, 1, 1, -.01, -.21);
		trait === 2 && index.at("eggs", timeValue, 2.25, -state + .19, 1.19, 1.19, 1.19, 0, 0, .11 * sinFn3(numericValue23 * 7));
		trait === 3 && index.at("heart", timeValue, entry.y + .48, -state + .27, .93, .93, .93, 0, -.24);
		trait === 4 && index.at("breachBadge", timeValue, entry.y, -state + .3, 1.38);
		trait === 5 && index.at("horns", timeValue, numericValue22 + .41, -state + .16, 1.04);
		trait === 6 && index.at("hunterBadge", timeValue, numericValue22 + 1.12, -state - .15, 1.013);
		trait === 7 && index.at("beacon", timeValue, 1.85, -state, 1.27, 1.27, 1.27, numericValue23 * 1.6);
	}
	function helperFunction93(index, entry, numericValue23, numericValue22) {
		let life = entry.levels.life;
		if (life) {
			index.child("relic", 0, 1.025 + numericValue23, .518, 0, -.28, 0, 1.2);
			for (let item of [-1, 1]) if (life >= 3 && index.child("platelet", item * .51, 1.17 + numericValue23, .227, 0, -.34, item * .34, 1.62), life >= 5) for (let numericValue22 = 0; numericValue22 < (life >= 8 ? 3 : 2); numericValue22++) index.child(entry.forms.life === 1 ? "platelet" : "thorn", item * (.49 + .119 * numericValue22), 1.15 + numericValue23 - numericValue22 * .108, .263, 0, -.22, -item * (1.02 + .24 * numericValue22), entry.forms.life === 1 ? 2.12 : 1.13);
		}
		let skillResult = entry.skill("trident"), skillResult2 = entry.skill("polarity");
		if (skillResult) for (let item of [-1, 1]) for (let numericValue22 = 0; numericValue22 < (skillResult === 3 ? 2 : 1); numericValue22++) index.child("crownBarrel", .474 + item * (.14 + .11 * numericValue22), 1.32 + numericValue23 + .11 * numericValue22, -1.29, item * (.08 + .066 * skillResult), 0, 0, 1 + .14 * skillResult);
		if (skillResult2) for (let item of [-1, 1]) index.child("halo", .46 + .25 * cosFn5(numericValue22 * 4) * item, 1.22 + numericValue23 + .2 * sinFn3(numericValue22 * 4) * item, -1.25, 0, 0, numericValue22 * 3, .46 + .05 * skillResult2, item < 0 ? 5890047 : 16736568);
		let options = math76(6, entry.rounds);
		for (let numericValue22 = 0; numericValue22 < options; numericValue22++) index.child("pinlight", (numericValue22 - (options - 1) * .5) * .079, 1.514 + numericValue23, .318, 0, 0, 0, .621);
		entry.effect > 0 && index.child("halo", .544, .957 + numericValue23, -.642, 0, 0, numericValue22 * 3, .41 + .027 * entry.effect);
	}
	var items107 = [-1, 1];
	function helperFunction94(index, entry, timeValue, numericValue23, numericValue22) {
		if (index.pulseTime <= 0 || numericValue22 < .03 || index.warning) return;
		let pulseType = index.pulseType, pulseField = index.pulseField, difference3 = 1 - index.pulseTime / 1.18, indexXCoord = index.x, chosenValue6 = pulseType === "gun" ? 6803199 : index.pulseTint, product6 = math76(1, numericValue22) * (1 - difference3 * difference3) * (index.hazards.length ? .52 : 1), sinFn3Result = sinFn3(Math.PI * difference3), product5 = sinFn3Result * product6, handler37 = (greenChannel, xCoord, point, yCoord, vCoord, blueChannel, inputValue = .1, inputValue2 = chosenValue6) => timeValue.push(greenChannel, xCoord, point, yCoord, vCoord, blueChannel, inputValue, inputValue2, product6);
		if (pulseType === "troop") {
			for (let numericValue22 = 1; numericValue22 < index.men; numericValue22++) {
				let squad = index.squads[numericValue22], difference = difference3 - (numericValue22 - 1) * .011, ratio = (index.pulseRise > 1 && difference >= .37 ? difference - .37 : difference) / (index.pulseRise > 1 ? .36 : .68);
				if (ratio <= 0 || ratio >= 1) continue;
				let product3 = sinFn3(ratio * Math.PI) * product6, total2 = .16 + ratio * 1.84;
				handler37(squad.x, total2, squad.z, squad.x, total2 - .55, squad.z, .19 * product3);
				let product5 = (index.pulseRise ? .56 : .42) * product3;
				entry.at("ring", squad.x, .17 + ratio * 1.36, squad.z, product5, 1, product5, 0, 0, 0, chosenValue6);
				ratio > .21 && ratio < .92 && entry.at("spark", squad.x, 1.28 + ratio * .67, squad.z, .094 * product3, .22 * product3, .094 * product3, 0, 0, 0, index.pulseRise ? 16774317 : 16777215);
			}
			return;
		}
		if (pulseField === "armor" || pulseType === "mech") {
			let total6 = 1.54 + (1 - difference3) ** 3 * 1.92;
			for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
				let total2 = numericValue22 * Math.PI / 3 + .19, total3 = .32 + sinFn3Result * (numericValue22 % 2 ? .85 : 1.31), total4 = indexXCoord + total6 * cosFn5(total2), product3 = total6 * sinFn3(total2), total5 = indexXCoord + total6 * cosFn5(total2 + 1.047), product5 = total6 * sinFn3(total2 + 1.047);
				handler37(total4, .14, product3, total4, total3, product3, .13);
				handler37(total4, total3, product3, total5, total3, product5, .12);
				handler37(total4, .14, product3, total5, .14, product5, .075, 15597567);
			}
		} else if (pulseType === "life") for (let numericValue22 = 0; numericValue22 < 7; numericValue22++) {
			let total2 = numericValue23 * 2 + numericValue22 * .898, total3 = 1.36 + .18 * sinFn3(numericValue23 * 5), remainder = (difference3 + .13 * numericValue22) % 1;
			entry.at("pulsePlus", indexXCoord + total3 * cosFn5(total2), .17 + remainder * 2.38, total3 * sinFn3(total2), 1.27 * sinFn3(remainder * 3.14) * product6);
		}
		else if (pulseType === "gun") {
			let conditionFlag2 = pulseField === "ammo", conditionFlag3 = pulseField === "force", chosenValue4 = conditionFlag2 ? Math.max(2, index.ammoLights.length) : pulseField === "gun" ? 1 + index.modules.length : pulseField === "rounds" ? index.rounds : pulseField === "rate" ? 6 : 3, chosenValue5 = pulseField === "reach" ? index.engagement : 13, total3 = indexXCoord + .5;
			for (let numericValue22 = 0; numericValue22 < chosenValue4; numericValue22++) {
				let difference = numericValue22 - (chosenValue4 - 1) * .5, remainder = (difference3 * (pulseField === "rate" ? 3.5 : 1.78) + numericValue22 * (conditionFlag2 ? .5 : .055)) % 1, chosenValue = pulseField === "effect" ? sinFn3(remainder * 14 + numericValue22 * 2) * 1.44 : difference * (.12 + remainder * .9), total2 = total3 + (conditionFlag2 ? cosFn5(remainder * 13 + numericValue22 * 2.4) * .88 : pulseField === "gun" ? difference * .63 * (1 - .7 * remainder) : chosenValue), difference2 = -2.58 - chosenValue5 * remainder, chosenValue2 = conditionFlag2 ? 1.51 + sinFn3(remainder * 13 + numericValue22 * 2.4) * .74 : 1.52, chosenValue3 = numericValue22 % 2 ? 14745599 : chosenValue6;
				handler37(total2, chosenValue2, difference2, total2 + (conditionFlag2 ? sinFn3(remainder * 13) * .41 : 0), chosenValue2, difference2 + 1.24, conditionFlag3 ? .33 : .16, chosenValue3);
				entry.at("spark", total2, chosenValue2, difference2, .12 * product5, .12 * product5, .34 * product5, 0, 0, 0, chosenValue3);
			}
			for (let numericValue22 = 0; numericValue22 < 2; numericValue22++) {
				let remainder = (difference3 * 1.9 + numericValue22 * .5) % 1, product3 = (.39 + remainder * (conditionFlag3 ? 1.16 : .63)) * product5;
				entry.at("ring", total3, 1.62, -2.1 - remainder * 2, product3, 1, product3, 0, 1.57, 0, numericValue22 ? chosenValue6 : 16775879);
			}
			if (pulseField === "reach") for (let constantValue17 = 1; constantValue17 <= math76(index.engagement / 2, difference3 * index.engagement); constantValue17++) handler37(indexXCoord - .56, .14, -constantValue17 * 2, indexXCoord + .56, .14, -constantValue17 * 2, .1);
		} else if (pulseType === "side") for (let item of items107) {
			let total5 = indexXCoord + item * (1.04 + .68 * (1 - difference3)), numericValue23 = 1.84;
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
				let total2 = numericValue22 * 2.094 + difference3 * 8 * item, product3 = .78 * sinFn3Result, total3 = total5 + product3 * cosFn5(total2), total4 = numericValue23 + product3 * sinFn3(total2);
				handler37(total3, total4, -.85, total3 + .34 * cosFn5(total2 + 1.92), total4 + .34 * sinFn3(total2 + 1.92), -.85, .16);
				handler37(total3, total4, -.86, total3 + item * .38, total4, -2.85 - 5.7 * difference3, .066);
			}
			entry.at("ring", total5, numericValue23, -.84, .84 * product5, 1, .84 * product5, 0, 1.57, 0, chosenValue6);
		}
		else if (pulseType === "pet") {
			let fallbackValue = index.pulseItem !== "" && index.pulseItem !== index.load.pet, petPositionResult = index.petPosition(fallbackValue, index.pulseItem), computedValue = -petPositionResult.d;
			for (let numericValue22 = 0; numericValue22 < 7; numericValue22++) {
				let total2 = numericValue22 * .8976 + difference3 * 3, total3 = petPositionResult.y + .19 + difference3 * 1.3, product3 = 1.25 * sinFn3Result, total4 = petPositionResult.x + cosFn5(total2) * product3, total5 = computedValue + sinFn3(total2) * product3;
				handler37(total4, total3, total5, petPositionResult.x + cosFn5(total2 + 1.795) * product3, total3, computedValue + sinFn3(total2 + 1.795) * product3, .093);
				handler37(total4, total3, total5, total4, total3 + .25 + numericValue22 % 3 * .32, total5, .09);
				entry.at("spark", total4, total3 + .35, total5, .102 * product5, .215 * product5, .102 * product5, 0, 0, 0, chosenValue6);
			}
		} else if (pulseType === "support") for (let item of items107) {
			let total2 = indexXCoord + item * (3.6 - difference3 * 1.82), difference = -2.8 - 17 * difference3, product3 = .51 * product5;
			entry.at("jet", total2, 3.1, difference, product3, product3, product3, .112 * item, .04, -item * .22);
			handler37(total2, 3, difference + .45, total2 + item * .45, 2.5, difference + 3.6, .19);
			handler37(total2, 3, difference + .45, total2 + item * .25, 2.74, difference + 2.28, .092, 16776150);
		}
		let total2 = (pulseType === "life" ? 1.47 : 1.12) + 1.08 * difference3;
		entry.at("ring", indexXCoord, .095, 0, total2 * product5, 1, total2 * product5, 0, 0, 0, chosenValue6);
	}
	var dataObject42 = {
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
	var items108 = [
		"余辉护符",
		"雷磁罗盘",
		"星火徽章"
	];
	function chosenHelper69(numericValue22, numericValue23) {
		return numericValue23 >= 4 && (numericValue22 + numericValue23) % 4 === 0 ? Math.floor((numericValue23 + numericValue22) / 4) % 3 : -1;
	}
	var items109 = [
		6,
		18,
		44,
		94,
		180,
		320,
		540,
		840,
		1200
	], handler69 = (numericValue22) => items109.find((item) => numericValue22 < item) ?? 1200 + 240 * (1 + Math.floor((numericValue22 - 1200) / 240));
	var dataObject43 = {
		gun: 16762164,
		troop: 4710143,
		mech: 12818431,
		pet: 9106770,
		side: 16742467,
		support: 6529791,
		life: 5436333
	}, handler70 = (index) => clamp(index, 0, 1), handler71 = (numericValue22) => numericValue22 * numericValue22 * (3 - 2 * numericValue22), GameClass45 = class GameClass34 {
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
		update(update) {
			let updateTextValue = "gun", updateTextValue2 = "troop", updateNumericValue = 0;
			for (let buildSlot of buildSlots) updateNumericValue += update[buildSlot], update[buildSlot] > update[updateTextValue] ? (updateTextValue2 = updateTextValue, updateTextValue = buildSlot) : buildSlot !== updateTextValue && (updateTextValue2 === updateTextValue || update[buildSlot] > update[updateTextValue2]) && (updateTextValue2 = buildSlot);
			this.total = updateNumericValue;
			this.main = updateTextValue;
			let update2 = update[updateTextValue], update3 = update[updateTextValue2], updateRatio = (update2 + update3) / Math.max(1, updateNumericValue);
			this.concentration = handler71(handler70((updateRatio - .31) / .39));
			this.sub = update3 >= 5 && update3 >= update2 * .235 && update3 / updateNumericValue >= .155 ? updateTextValue2 : undefined;
			this.link = this.sub && update2 >= 8 && update3 >= 6 ? items90.find((updateItem) => updateItem.a === updateTextValue && updateItem.b === updateTextValue2 || updateItem.a === updateTextValue2 && updateItem.b === updateTextValue) : undefined;
			this.pair = this.link ? this.concentration * handler70((update3 - 4) / 26) * (.63 + .37 * update3 / update2) : 0;
			for (let buildSlot of buildSlots) {
				let updateItem2 = update[buildSlot], updateRatio = updateItem2 / Math.max(1, updateNumericValue);
				this.share[buildSlot] = updateRatio;
				let factor = handler71(handler70((updateRatio - .135) / .335)), updateChosenValue = buildSlot === updateTextValue || buildSlot === this.sub ? this.concentration : 0, updateComputedValue = Math.log2(1 + Math.max(0, updateItem2 - 4) / 38), updateComputedValue2 = Math.min(435, Math.round(58 * updateComputedValue * (.1 + .55 * factor + .35 * updateChosenValue)));
				this.bonus[buildSlot] = updateComputedValue2;
				this.strength[buildSlot] = 1 + updateComputedValue2 * .01;
				this.rank[buildSlot] = updateItem2 < 6 ? 0 : items109.filter((updateItem) => updateItem <= updateItem2).length + Math.floor(Math.max(0, updateItem2 - 1200) / 240);
			}
		}
		progress(progress, progress2) {
			let progress3 = progress[progress2], progressState = handler69(progress3), progressFallbackValue = items109[this.rank[progress2] - 1] ?? (progress3 >= 1200 ? progressState - 240 : 0);
			return {
				n: progress3,
				goal: progressState,
				ratio: clamp((progress3 - progressFallbackValue) / Math.max(1, progressState - progressFallbackValue), 0, 1)
			};
		}
		signature(signature) {
			return !this.rank[signature] || signature !== this.main && signature !== this.sub ? 0 : Math.min(5, this.rank[signature], 1 + Math.floor(this.bonus[signature] / 32));
		}
		forecast(forecast, forecast2, forecast3) {
			let forecastInstance = new GameClass34();
			return forecastInstance.update({
				...forecast,
				[forecast2]: forecast[forecast2] + forecast3
			}), forecastInstance;
		}
	}, handler72 = (numericValue22) => 1 + Math.min(.91, Math.max(0, numericValue22 - 8) * .062) + Math.min(.97, Math.max(0, numericValue22 - 23) * .018);
	var items110 = [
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
	], items111 = [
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
	], items112 = [
		5368575,
		16764245,
		4980666,
		14455295,
		9095423,
		16750178,
		7012255,
		16742830,
		16768361
	], items113 = [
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
	function constantValue17Helper(index) {
		let constantValue17 = 0;
		for (; constantValue17 < items110.length && index >= items110[constantValue17];) constantValue17++;
		return constantValue17;
	}
	function itemsHelper12(index) {
		let entry = constantValue17Helper(index.score);
		if (!entry) return [];
		let computedValue = Math.min(9, 3 + entry), remainder = (index.seed % computedValue + index.round + index.rerolls * 2) % computedValue, total2 = 1 + (index.round + index.seed + index.rerolls) % (computedValue - 1), total3 = 1 + (total2 + Math.floor(computedValue / 2) - 1) % (computedValue - 1);
		return [
			remainder,
			(remainder + total2) % computedValue,
			(remainder + total3) % computedValue
		];
	}
	function totalHelper16(index, numericValue22) {
		return items113[index][0] + " " + (numericValue22 === 1 ? "Ⅰ" : numericValue22 === 2 ? "Ⅱ" : numericValue22 === 3 ? "Ⅲ" : "Ⅲ+" + (numericValue22 - 3));
	}
	var items114 = [
		5,
		5.8,
		4,
		4.2,
		6,
		6,
		5,
		7,
		4
	], { min: math77, max: maxFn4, abs: absFn2 } = Math, items115 = [
		"双路补给",
		"追光充能",
		"破译阵列",
		"折返突围"
	], GameClass46 = class {
		constructor() {
			this.tier = 0;
			this.levels = Array(items113.length).fill(0);
			this.completed = 0;
			this.cooldowns = new Float64Array(items113.length);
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
		reset(reset) {
			this.tier = constantValue17Helper(reset.score);
			this.nextWeak = this.lock = this.still = this.nextCast = this.side = this.pulse = 0;
			this.count = this.progress = this.goal = 0;
			this.weak = undefined;
			this.last = this.intent = -1;
			this.lastTime = -20;
			this.cooldowns.fill(0);
			this.bonus = false;
			this.link = 0;
		}
		incident(incident, incident2) {
			let offer = incident2.offer;
			return offer === undefined || this.tier < (offer === 0 ? 1 : 2 * offer) ? incident2 : (this.progress = this.count = 0, this.goal = incident2.x, {
				...incident2,
				kind: 7 + offer,
				time: incident.t,
				end: incident2.time + 6.14,
				left: 0
			});
		}
		task(task, task2) {
			let taskDifference = task.t - task2.time, taskXCoord = task.x;
			if (task.t >= task2.end) {
				task.incident = undefined;
				return;
			}
			let taskComputedValue = Math.sign(task2.x), taskFlagValue = false;
			if (task2.kind === 7) {
				let taskChosenValue = absFn2(taskXCoord) > 1.83 ? Math.sign(taskXCoord) : 0;
				this.count !== taskChosenValue && (this.progress = 0);
				this.count = taskChosenValue;
				taskChosenValue && taskDifference > .86 && (this.progress += simStep / .58);
				taskFlagValue = this.progress >= 1;
			} else task2.kind === 8 ? (this.goal = taskComputedValue * 4.2 * Math.cos(taskDifference * .91), absFn2(taskXCoord - this.goal) < 1.61 && (this.progress += simStep / 1.66), taskFlagValue = this.progress >= 1) : task2.kind === 9 ? (this.goal = taskComputedValue * (this.count - 1) * 3.88, absFn2(taskXCoord - this.goal) < 1.33 && (this.progress += simStep / .31), this.progress >= 1 && (this.count++, this.progress = 0, task.charge(8), task.fx("shock", this.goal, 4, .1, 1.26, 6483199), taskFlagValue = this.count === 3)) : (this.goal = taskComputedValue * (this.count % 2 ? -4 : 4), absFn2(taskXCoord - this.goal) < 1.4 && (this.count++, task.charge(5)), taskFlagValue = this.count >= 4);
			if (!taskFlagValue) return;
			this.completed++;
			task.incident = undefined;
			let taskTextValue = "";
			task2.kind === 7 && taskXCoord > 0 ? (task.addArmor(2), task.heal(Math.ceil(task.maxHP * .14)), taskTextValue = "防护 · 回血补甲") : task2.kind === 7 ? (task.overdrive = maxFn4(task.overdrive, 7), task.surgeCD = 0, task.charge(100), taskTextValue = "突击 · 支援就绪") : task2.kind === 8 ? (task.coreCount++, task.overdrive = maxFn4(task.overdrive, 4), task.charge(35), taskTextValue = "追光 · 星核 +1") : task2.kind === 9 ? (this.bonus = true, task.addArmor(1), taskTextValue = "破译 · 首领护盾削弱") : (task.overdrive = maxFn4(task.overdrive, 6), task.charge(100), this.cooldowns.fill(0), taskTextValue = "折返 · 芯片重置");
			this.arm(6, task.t);
			this.tier >= 11 && (task.charge(100), task.surgeCD = 0);
			task.fx("rank", task.x, 2, 1, 1, 16768871, taskTextValue);
		}
		arm(numericValue22, timeValue) {
			this.tier >= 8 && numericValue22 === 3 && (this.cooldowns[0] = timeValue);
			this.tier >= 9 && numericValue22 === 4 && this.levels[6] && this.cooldowns[6] <= timeValue && (numericValue22 = 6);
			!(!this.levels[numericValue22] || this.cooldowns[numericValue22] > timeValue) && (this.intent < 0 || numericValue22 > this.intent) && (this.intent = numericValue22);
		}
		step(event) {
			if (this.tier < items110.length && event.score >= items110[this.tier] && (this.tier = constantValue17Helper(event.score), event.fx("rank", event.x, 2, 1, 1, 6619119, items111[this.tier - 1])), this.pulse = maxFn4(0, this.pulse - simStep), this.levels[0] && absFn2(event.x) >= 2.06) {
				let stepComputedValue = Math.sign(event.x);
				this.side && this.side !== stepComputedValue && this.arm(0, event.t);
				this.side = stepComputedValue;
			}
			if (this.levels[1] && (this.still = absFn2(event.steer.v) < .88 ? this.still + simStep : 0, this.still >= 1 && (this.arm(1, event.t), this.still = 0)), this.intent < 0 || event.t < this.nextCast || event.warning || event.bossGuard > 0 || event.powers.fields.length > 12) return;
			let stepFallbackValue = event.boss || event.target(event.x, 12);
			if (!stepFallbackValue || stepFallbackValue.d > 26) {
				this.nextCast = event.t + .05;
				return;
			}
			let intent = this.intent, level = this.levels[intent];
			this.intent = -1;
			let stepFallbackValue2 = this.tier >= 3 && this.last >= 0 && this.last !== intent && event.t - this.lastTime < 6;
			this.last = intent;
			this.lastTime = event.t;
			this.nextCast = event.t + 1.48;
			this.cooldowns[intent] = event.t + items114[intent] - .22 * math77(4, level - 1);
			this.pulse = .66;
			this.tone = items112[intent];
			event.powers.tactical(event, stepFallbackValue, intent, level, stepFallbackValue2);
			this.link = stepFallbackValue2 ? this.link + 1 : 0;
			this.tier >= 10 && this.link >= 2 && (this.link = 0, event.charge(32), event.overdrive = maxFn4(3.1, event.overdrive), event.fx("rank", event.x, 4, 1, 1, 7142655, "星轨 · 三芯共振"), this.tier >= 13 && this.cooldowns.fill(0));
		}
		aim(entry, timeValue) {
			if (entry.warning || entry.duel.active || entry.bossGuard > 0 || entry.t < this.nextWeak || timeValue.age < 1.25) {
				this.weak = undefined;
				this.lock = 0;
				return;
			}
			let chosenValue = entry.nodes ? entry.enemies.find((enemy) => enemy.kind === "node" && enemy.hp > 0) : entry.half && this.tier >= 3 && entry.enemies.find((enemy) => enemy.officer >= 4 && enemy.hp > 0) || timeValue;
			if (!chosenValue) {
				this.weak = undefined;
				return;
			}
			chosenValue !== this.weak && (this.weak = chosenValue, this.lock = 0);
			this.markX = chosenValue === timeValue ? maxFn4(-4.94, math77(4.94, chosenValue.x + ((entry.seed + entry.round + entry.bossPhase) % 2 ? 1.33 : -1.33))) : chosenValue.x;
			this.lock = maxFn4(0, this.lock + (absFn2(entry.x - this.markX) < 1.42 ? 1 : -.66) * simStep);
			!(this.lock < .47) && (this.weak = undefined, this.lock = 0, this.nextWeak = entry.t + (this.tier >= 12 ? 2.78 : 3.9), entry.charge(13), entry.fx("shock", this.markX, chosenValue.d, chosenValue.y, 1.7, 8978415), entry.fx("graze", this.markX, chosenValue.d, chosenValue.y, 1, 16768882, "弱点击破"), entry.hit(chosenValue, chosenValue.max * (chosenValue === timeValue ? .048 : .32), false));
		}
	};
	var { max: maxFn3, abs: math78 } = Math, handler73 = (textValue13) => textValue13 === "ray" || textValue13 === "rush" || textValue13 === "wall" || textValue13 === "sweep" || textValue13 === "bolt";
	function conditionFlagHelper2(index, entry) {
		let difference = index.tx - index.x, difference2 = index.td - index.d, clampedValue = clamp(((entry.x - index.x) * difference + (entry.d - index.d) * difference2) / (difference * difference + difference2 * difference2 || 1), 0, 1);
		return (entry.x - index.x - clampedValue * difference) ** 2 + (entry.d - index.d - clampedValue * difference2) ** 2 <= (entry.r + index.r) ** 2;
	}
