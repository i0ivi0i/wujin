	/* ===== 模块 main/04-sim-core.js：构筑/天赋、战斗模拟核心、回放数据 ===== */
	var { min: math14, max: math15, abs: absFn3, sign: math16 } = Math, items32 = [
		"gun",
		"mech",
		"pet",
		"troop",
		"side",
		"support",
		"life"
	], items33 = [
		"主武器",
		"机甲",
		"召唤物",
		"士兵",
		"副武器",
		"支援",
		"生命"
	], items34 = [
		"点名齐射",
		"双拳合体",
		"云鳐骑兵",
		"先锋冲锋",
		"蜂群无人机",
		"空袭接力",
		"生命潮汐"
	], items35 = [
		"对准敌人，移开后全队继续集火",
		"移动后停稳，双拳自动夹击",
		"穿过中线，云鳐从侧翼俯冲",
		"先锋自动向前冲锋，撞穿敌阵",
		"无人机包抄并追击强敌",
		"自动轰炸两侧，支援后追加一轮",
		"周期回血并冲击近敌，满血补盾"
	], items36 = [
		"夺取列车",
		"车顶攻防",
		"破盾决战"
	], items37 = [
		16765004,
		5950463,
		5308379,
		16757047,
		4186111,
		16748875,
		6946737
	], constantValue3 = 4778751, constantValue4 = 16761139, handler21 = (timeValue) => timeValue.round >= 6 && timeValue.round <= 8 && timeValue.rail.on, numericValue9 = .55, numericValue10 = 1.18, numericValue11 = 6, numericValue12 = 6, constantValue5 = 4, numericValue13 = 90, numericValue14 = .44, numericValue15 = .77;
	var numericValue16 = .69;
	function helperFunction5(timeValue) {
		handler21(timeValue) && (timeValue.info.zone = 1, timeValue.info.map = sectorThemes[1]);
	}
	function timeValueHelper(timeValue, numericValue, state, numericValue2 = 1) {
		if (numericValue < 6 || numericValue > 8) return timeValue;
		let seededRngResult = seededRng(state ^ Math.imul(numericValue, 72931)), handler = (numericValue) => Math.floor(seededRngResult() * numericValue), bossAt = timeValue.bossAt, gates = timeValue.gates, items = [], items2 = [];
		for (let numericValue = 0; numericValue < gates.length - 1; numericValue++) {
			let time = gates[numericValue].time;
			gates[numericValue + 1].time - time > 9 && items.push(time);
		}
		let chosenValue = numericValue === 8 ? 3 : numericValue === 6 ? numericValue11 : numericValue12, items3 = Array.from({ length: chosenValue }, (blueChannel, numericValue) => items[Math.floor((items.length - 2) * numericValue / (chosenValue - 1))]);
		numericValue === 7 && items2.push(...items3);
		let items4 = items.filter((item) => !items3.includes(item)), items5 = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		];
		for (let difference = items5.length - 1; difference > 0; difference--) {
			let keyIndex = handler(difference + 1);
			[items5[difference], items5[keyIndex]] = [items5[keyIndex], items5[difference]];
		}
		let handler2 = (blueChannel, keyIndex) => {
			[items5[blueChannel], items5[keyIndex]] = [items5[keyIndex], items5[blueChannel]];
		}, measure = math14(6, items4.length);
		items5.slice(0, measure).some((item) => item <= 2) || handler2(0, items5.indexOf(0));
		items5.slice(0, 2).some((item) => item === 3 || item === 6) || handler2(1, items5.findIndex((item) => item === 3 || item === 6));
		timeValue.incidents = [];
		for (let numericValue = 0; numericValue < measure; numericValue++) {
			let computedValue = Math.floor(numericValue * items4.length / measure), computedValue2 = Math.floor((numericValue + 1) * items4.length / measure), item = items4[computedValue + handler(computedValue2 - computedValue)], item2 = items5[numericValue], total = item + 1.49 + seededRngResult() * .29, fallbackValue = item2 === 3 || item2 === 6, product = (seededRngResult() < .5 ? 1 : -1) * (fallbackValue ? 3.75 : 3.08);
			timeValue.incidents.push({
				time: total,
				kind: item2,
				x: product,
				left: item2 === 6 ? 1 : 0,
				end: total + (item2 === 3 ? 4.36 : item2 === 6 ? 3.72 : 5.77)
			});
		}
		let handler3 = (blueChannel) => !timeValue.incidents.some((incident) => blueChannel > incident.time - 2.15 && blueChannel < incident.time + 7.16) && !items3.some((item) => blueChannel > item - .64 && blueChannel < item + 8.48);
		timeValue.raids = timeValue.raids.filter((raid) => handler3(raid) && raid > 6 && raid < bossAt - 6);
		timeValue.invader = -1;
		let items6 = [], items7 = [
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
		for (let queue of timeValue.queue) {
			let clampedValue = clamp(queue.t / bossAt, 0, 1);
			if (bossAt - queue.t < 1.1) continue;
			if (queue.kind === "block") {
				handler3(queue.t) && seededRngResult() < .52 && items6.push(queue);
				continue;
			}
			let fallbackValue = queue.kind === "elite" || queue.kind === "cache";
			if (!fallbackValue && seededRngResult() > (queue.drop ? .9 : numericValue === 6 ? .68 : numericValue === 7 ? .59 : .61)) continue;
			let total = 1 + .28 * Math.sin(clampedValue * Math.PI * 7.5), product = (numericValue === 6 ? 42 : numericValue === 7 ? 55 : 64) * (1 + clampedValue * .8) * total, chosenValue = queue.kind === "elite" ? 6.1 : queue.kind === "tank" ? 2.44 : queue.kind === "guard" ? 1.42 : queue.kind === "skitter" ? .75 : 1;
			if (queue.hp = Math.ceil(product * chosenValue * (.9 + .2 * seededRngResult())), queue.aggressive = queue.aggressive && handler3(queue.t) && seededRngResult() < (numericValue === 7 ? .64 : .52), !fallbackValue && queue.kind !== "guard" && seededRngResult() < .117) {
				let item = items7[handler(items7.length)];
				queue.trait = item;
				queue.kind = item === 3 || item === 4 || item === 10 ? "drone" : item === 1 || item === 6 ? "guard" : item === 2 || item === 7 || item === 9 ? "tank" : item === 5 || item === 8 ? "skitter" : "grunt";
				queue.pattern = item === 6 ? 5 : queue.kind === "drone" ? 3 : queue.kind === "skitter" ? 2 : 0;
			}
			items6.push(queue);
		}
		for (let incident of timeValue.incidents) {
			if (incident.kind !== 4 && incident.kind !== 5) continue;
			let conditionFlag = incident.kind === 5, width = math16(incident.x);
			for (let numericValue2 = 0; numericValue2 < 3; numericValue2++) for (let numericValue = 0; numericValue < (conditionFlag ? 5 : 3); numericValue++) {
				let chosenValue = conditionFlag ? width * (numericValue * 2.28 - 4.56) : width * (numericValue2 % 2 ? -1 : 1) * (1.35 + numericValue * 1.87);
				items6.push({
					t: incident.time + .14 + numericValue2 * 1.22 + numericValue * .098,
					x: chosenValue,
					d: 22.7,
					speed: conditionFlag ? 9.74 : 7.92,
					hp: conditionFlag ? 93 : 221,
					kind: conditionFlag ? "drone" : "tank",
					trait: conditionFlag ? 10 : numericValue === 0 ? 1 : 9,
					pattern: conditionFlag ? 3 : 0,
					aggressive: numericValue === 0,
					phase: seededRngResult() * 6.28,
					drop: true
				});
			}
		}
		if (numericValue === 7) {
			let items = gates.slice(1, -1).filter((item, index) => gates[index + 2].time - item.time < 8 && handler3(item.time + .34) && !timeValue.raids.some((raid) => absFn3(item.time - raid) < 3.7));
			for (let numericValue = 0; numericValue < items.length; numericValue += 2) items2.push(items[numericValue + handler(math14(2, items.length - numericValue))].time);
			let chosenValue2 = seededRngResult() < .5 ? -1 : 1;
			for (let item of items2.sort((leftItem, rightItem) => leftItem - rightItem)) {
				let includesResult = items3.includes(item), chosenValue = includesResult ? 6 + handler(3) : 2 + handler(2), total = item + .34 + (includesResult ? seededRngResult() * .64 : 0);
				for (let numericValue = 0; numericValue < chosenValue; numericValue++) {
					let chosenValue = numericValue % 3 === 0 ? chosenValue2 : -chosenValue2;
					items6.push({
						t: total + numericValue * (includesResult ? .566 : .293),
						x: chosenValue * (1.34 + seededRngResult() * 3.44),
						d: 7.8 + seededRngResult() * 3.1,
						hp: 88 + handler(61),
						kind: "grunt",
						trait: 23,
						speed: 5.2 + seededRngResult(),
						pattern: 0,
						phase: chosenValue,
						aggressive: false
					});
				}
				includesResult && items6.push({
					t: total + .87,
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
		timeValue.queue = items6.sort((leftItem, rightItem) => leftItem.t - rightItem.t);
		for (let queue of timeValue.queue) queue.kind !== "block" && (queue.hp = Math.ceil(queue.hp * numericValue2));
		return timeValue.lockStops = items3, timeValue;
	}
	var items38 = [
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
	function helperFunction6(timeValue, entry) {
		let point = timeValue.rail.points[entry], conditionFlag = point >= 7;
		switch (entry) {
			case 0: return point % 2 && timeValue.rate < 240 ? makeEffect("rate", "+", math14(conditionFlag ? 10 : 25, 240 - timeValue.rate)) : conditionFlag && point % 4 === 1 && timeValue.reach < 12 ? makeEffect("reach", "+", 1) : makeEffect("force", "+", conditionFlag ? 17 : 35);
			case 1: return point % 2 ? makeEffect("shell", "+", 1) : moduleById.plate;
			case 2: return point % 2 ? makeEffect("companion", "+", 1) : moduleById.wolf;
			case 3: return conditionFlag && point % 5 === 0 && timeValue.squadRounds < 4 ? makeEffect("squadRounds", "+", 1) : point % 2 ? makeEffect("squadPower", "+", conditionFlag ? 18 : 35) : makeEffect("men", "+", conditionFlag ? 6 : 12);
			case 4: return point % 2 ? makeEffect("mount", "+", 1) : moduleById.orbit;
			case 5: return makeEffect("supply", "+", 1);
			default: return makeEffect("maxHP", "+", conditionFlag ? 14 : 32);
		}
	}
	function chosenHelper21(timeValue) {
		let rail = timeValue.rail, remainder = (timeValue.seed % 7 + timeValue.passed * 2 + (timeValue.round - 6) * 3) % 7, chosenValue = rail.mode >= 0 ? rail.mode : rail.last >= 0 ? rail.last : timeValue.mastery.total ? items32.indexOf(timeValue.mastery.main) : -1, seededRngResult = seededRng(timeValue.seed ^ Math.imul(timeValue.round, 493651) ^ Math.imul(timeValue.passed, 23719)), fallbackValue = rail.mode >= 0 && rail.power === 3, chosenValue2 = chosenValue >= 0 && (!fallbackValue || seededRngResult() < .54) ? chosenValue : remainder, options = timeValue.mastery.sub, chosenValue3 = options && seededRngResult() < .39 ? items32.indexOf(options) : timeValue.passed < 3 && rail.mode < 0 ? (remainder + 1) % 7 : Math.floor(seededRngResult() * 7);
		chosenValue3 === chosenValue2 && (chosenValue3 = (chosenValue2 + 1 + Math.floor(seededRngResult() * 6)) % 7);
		let height = helperFunction6(timeValue, chosenValue2), factor = helperFunction6(timeValue, chosenValue3);
		return (timeValue.passed < 3 && rail.mode < 0 ? timeValue.passed === 1 : seededRngResult() < .5) ? [factor, height] : [height, factor];
	}
	function itemsHelper5(timeValue) {
		let rail = timeValue.rail, items = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		], remainder = (timeValue.seed + timeValue.round + timeValue.rerolls * 3) % 7, handler = (numericValue) => rail.points[numericValue] * 8 + +(numericValue === rail.last) * 2 + +(rail.mode === numericValue) * 55 + (numericValue + 7 - remainder) % 7;
		return items.sort((leftItem, rightItem) => handler(rightItem) - handler(leftItem)), [
			items[0],
			items[1 + timeValue.rerolls % 2],
			rail.mode < 0 && rail.points[items[2]] > 0 && !timeValue.rerolls ? items[2] : items[3 + timeValue.rerolls % 4]
		].map((item, index) => {
			if (index === 2 && timeValue.soldiers >= 2 && !timeValue.skill("flankLine") && !timeValue.rerolls && timeValue.round !== 7) return "flankLine";
			let chosenValue = item === 3 && !timeValue.soldiers ? ["moreTeam"] : items38[item], chosenValue2 = timeValue.levels[items32[item]] === 0 ? 0 : 1;
			for (let numericValue = 0; numericValue < chosenValue.length; numericValue++) {
				let item = chosenValue[(chosenValue2 + timeValue.rerolls + numericValue) % chosenValue.length], talentByKey2 = talentByKey[item];
				if (!talentByKey2) throw Error("Unknown reward");
				let stat = talentByKey2.stat;
				if (!(stat && stat !== "men" && (stat === "hp" ? timeValue.hp >= timeValue.maxHP : timeValue[stat] >= statCaps[stat])) && !(stat === "reach" && timeValue.engagement >= 28) && !(talentByKey2.tiers && timeValue.skill(item) >= talentByKey2.tiers.length)) return item;
			}
			return chosenValue[0];
		});
	}
	var GameClass11 = class {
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
			return this.mode < 0 ? 0 : math14(3, 1 + Math.floor((this.points[this.mode] - 3) / 2));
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
			let indexOfResult = items32.indexOf(perk), perkTotal = this.points[indexOfResult] + perk2;
			return this.mode >= 0 ? this.mode === indexOfResult ? this.power < 3 ? "强化 " + items34[indexOfResult] + " · " + Math.min(7, perkTotal) + "/7" : "专精满级" : "保留 " + items34[this.mode] : perkTotal >= 3 ? "觉醒 " + items34[indexOfResult] : items33[indexOfResult] + " " + perkTotal + "/3 · " + items34[indexOfResult];
		}
		reward(reward, reward2, reward3) {
			if (!this.on) return;
			let indexOfResult = items32.indexOf(reward2);
			indexOfResult < 0 || (this.last = indexOfResult, this.points[indexOfResult] += reward3, this.mode < 0 && this.points[indexOfResult] >= 3 ? (this.mode = indexOfResult, this.resetSkill(reward.x), this.shine = 3.4, this.insight = indexOfResult, this.cue(reward, 4), reward.fx("shock", reward.x, 2, .25, 2.7, items37[indexOfResult])) : this.mode === indexOfResult && (this.shine = 2, this.insight = indexOfResult));
		}
		resetSkill(skill) {
			this.side = absFn3(skill) > 1.12 ? math16(skill) : 0;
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
			let approachState = math14(1, this.boarding / 1.15);
			this.deck = approachState * approachState * (3 - 2 * approachState);
			let approachTotal = (1 - this.deck) * this.startX + 1.92 * Math.sin(approachState * Math.PI);
			return approach.steer.x = approach.steer.target = approachTotal, approach.steer.v = 0, this.deck === 1 && (approach.steer.stop(), this.resetSkill(0), approach.fx("loot", 0, 3, 1, 1, constantValue3, "登车成功")), true;
		}
		shootLock(shootLock) {
			return shootLock.round !== 6 || this.locks >= numericValue11 || !this.open || this.guard || shootLock.gate || shootLock.warning || shootLock.x < 1.92 || shootLock.t - this.lockAt < 1.28 ? false : (this.shot = shootLock.t, this.lockHits += math14(2, 1 + Math.floor((shootLock.rounds - 1) / 4) + +(shootLock.levels.gun >= 4)), this.lockHits >= this.quota && (this.lockHits = 0, this.locks++, this.lockAt = shootLock.t, this.cue(shootLock, 3), this.open = false, shootLock.fx("shock", 6.19, 4.36, 3.41, 1.51, constantValue4), this.nextLock = math15(shootLock.t + 2.65, (shootLock.route.lockStops?.[this.locks] ?? 0) + .16), this.locks === numericValue11 && (this.cue(shootLock, 4), shootLock.charge(100), shootLock.overdrive = math15(6, shootLock.overdrive), shootLock.fx("rank", shootLock.x, 3, 1, 1, constantValue4, "列车到手 · 护送突围"))), true);
		}
		steal(steal) {
			if (!(this.locks >= numericValue11) && (!this.open && !this.guard && steal.t >= this.nextLock && !steal.warning && !steal.incident && !steal.gate && (this.guard = true, this.unlock = 0, this.guardX = -(2.45 + (steal.seed + this.locks * 23) % 5 * .57), steal.railEnemy(21, this.guardX, 17, Math.round((733 + this.locks * 247) * this.strength)), this.locks >= 1 && steal.railEnemy(22, 2.95, 18, Math.round(537 * this.strength)), this.locks > 2 && steal.railEnemy(22, -1.18, 15, Math.round(763 * this.strength)), this.cue(steal, 3), steal.fx("rank", this.guardX, 6, 1, 1, constantValue4, "左翼护锁车 · 对准破盾")), this.guard)) {
				let foundItem = steal.enemies.find((enemy) => enemy.trait === 21 && enemy.hp > 0);
				if (!foundItem) return;
				if (this.guardX = foundItem.x, !steal.warning && absFn3(steal.x - foundItem.x) < 1.51 && foundItem.age > .48) {
					let unlock = this.unlock;
					this.unlock = math14(1, unlock + simStep / (.67 + this.locks * .091));
					unlock < 1 && this.unlock === 1 && steal.fx("shock", foundItem.x, foundItem.d, 1.52, 2.15, constantValue3);
				}
			}
		}
		killed(killed, killed2) {
			killed2.trait === 21 && (this.guard = false, this.open = true, this.cue(killed, 3), killed.charge(21), killed.fx("loot", killed2.x, killed2.d, 1.4, 1, constantValue4, "干扰解除 · 右移拆锁"));
			killed2.trait === 24 && (this.rescued++, this.cells = math14(numericValue12, this.cells + 1), killed.charge(18), killed.addArmor(1), killed.overdrive = math15(killed.overdrive, 2.4), killed.fx("loot", killed2.x, killed2.d, 1.44, 1, constantValue3, "保住电芯 " + this.cells + "/" + numericValue12), this.cue(killed, 2));
		}
		switchTrack(switchTrack) {
			if (this.relays >= 3 || switchTrack.t < this.relayAt || switchTrack.warning || switchTrack.incident || switchTrack.gate) return;
			let relayX = this.relayX;
			absFn3(switchTrack.x - relayX) < 1.13 ? this.hold = math14(1, this.hold + simStep / .94) : this.hold = math15(0, this.hold - simStep * .45);
			this.hold >= 1 && (this.relays++, this.hold = 0, this.cue(switchTrack, 6), this.relayAt = math15(switchTrack.t + 2, (switchTrack.route.lockStops?.[this.relays] ?? 1 / 0) + .5), switchTrack.overdrive = math15(switchTrack.overdrive, 3), switchTrack.charge(20), switchTrack.fx("loot", relayX, 1, 1, 1, constantValue3, "牵引道岔 " + this.relays + "/3"));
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
					if (this.flight = math15(0, this.flight - simStep), !this.flight) {
						let foundItem = duel.enemies.find((enemy) => enemy.kind === "node" && enemy.hp > 0);
						if (!foundItem || (this.ram = true, duel.hit(foundItem, foundItem.max * 80, false), this.ram = false, foundItem.hp > 0)) return;
						this.smashes++;
						this.impact = duel.t;
						this.cue(duel, 5);
						duel.fx("shock", foundItem.x, foundItem.d, 2, 3.25, constantValue4);
						this.centered = 0;
						this.coast = 0;
						duel.overdrive = math15(4, duel.overdrive);
						duel.bossWait = math15(1.34, duel.bossWait);
						duel.nodes || (duel.breach = 6, duel.hit(duel.boss, duel.boss.max * (.076 + .029 * this.cells), false));
					}
					return;
				}
				if (!(duel.t - this.impact < numericValue15 || duel.warning)) if (this.window > 0) {
					if (this.smashes && this.centered < 1) absFn3(duel.x) < 1.62 && (this.centered = math14(1, this.centered + simStep / (this.smashes === 1 ? .15 : .22)));
					else if (absFn3(duel.x - this.releaseX) < 1.73) {
						this.window = 0;
						this.charge = 0;
						this.flight = numericValue16;
						this.cue(duel, 8);
						duel.bossWait = math15(2.18, duel.bossWait);
						return;
					}
					this.window = math15(0, this.window - simStep);
					this.window || (this.charge = 0, this.centered = 0, this.coast = 0);
				} else {
					if (this.smashes === 2 && this.coast < 1) {
						absFn3(duel.x + 1.64) < 1.38 && (this.coast = math14(1, this.coast + simStep / .2));
						return;
					}
					absFn3(duel.x - this.driveX) < 1.73 ? this.charge = math14(numericValue14, this.charge + simStep) : this.charge = math15(0, this.charge - simStep * .43);
					this.charge >= numericValue14 && (this.window = this.windowTime, this.cue(duel, 2));
				}
			}
		}
		get anchorX() {
			return this.window ? this.smashes && this.centered < 1 ? 0 : this.releaseX : this.smashes === 2 && this.coast < 1 ? -1.64 : this.driveX;
		}
		finishRoad(finishRoad) {
			if (finishRoad.boss || this.ready || (finishRoad.round === 6 && this.steal(finishRoad), finishRoad.round === 8 && this.switchTrack(finishRoad), finishRoad.t < finishRoad.route.bossAt - 1.2 || finishRoad.passed < finishRoad.route.gates.length)) return;
			if (finishRoad.round === 7 && this.cells < constantValue5 && finishRoad.t >= this.retry && !finishRoad.enemies.some((enemy) => enemy.trait === 24 && enemy.hp > 0) && (this.retry = finishRoad.t + 6.7, finishRoad.railEnemy(24, this.lost % 2 ? 3.8 : -3.8, 8, Math.round(565 * this.strength))), (finishRoad.round === 6 ? this.locks >= numericValue11 : finishRoad.round === 7 ? this.cells >= constantValue5 : this.relays === 3) && !this.docking && (this.phase = 2, this.lastStand = finishRoad.t, this.atKills = finishRoad.kills, this.nextSquad = 0, this.wave = 0, finishRoad.fx("rank", finishRoad.x, 3, 1, 1, constantValue4, "最后防线 · 清剿援军")), this.docking && this.wave >= 9 && finishRoad.t - this.lastStand >= 30 && finishRoad.kills - this.atKills >= numericValue13 && !finishRoad.warning) {
				this.phase = 3;
				return;
			}
			if (finishRoad.t >= this.nextSquad && finishRoad.enemies.length < 44) {
				let counterValue = this.wave++, finishRoadChosenValue = counterValue % 2 ? 1 : -1;
				this.docking && counterValue % 3 === 1 && !finishRoad.warning && helperFunction3(finishRoad, {
					time: finishRoad.t,
					kind: (finishRoad.round + counterValue + finishRoad.seed) % 3,
					flip: finishRoadChosenValue,
					beats: counterValue > 3 ? 2 : 1
				});
				this.nextSquad = finishRoad.t + (this.docking ? 3.31 : 3.72);
				let finishRoadChosenValue2 = this.docking ? 22 : 10;
				for (let finishRoadNumericValue = 0; finishRoadNumericValue < finishRoadChosenValue2; finishRoadNumericValue++) {
					let finishRoadProduct = (finishRoadNumericValue % 7 - 3) * 1.62;
					finishRoad.railEnemy(0, finishRoadProduct * finishRoadChosenValue, 20 + Math.floor(finishRoadNumericValue / 7) * 3.7 + .42 * absFn3(finishRoadProduct), Math.ceil((76 + counterValue % 5 * 23) * this.strength));
				}
				counterValue % 3 === 2 && finishRoad.railEnemy(22, finishRoadChosenValue * 3.17, 17, Math.round(1490 * this.strength));
			}
		}
		tick(tick) {
			tick.live && (this.shine = math15(0, this.shine - simStep), this.intro = math15(0, this.intro - simStep), this.cool = math15(0, this.cool - simStep), this.cast = math15(0, this.cast - simStep), this.on && this.finishRoad(tick), this.on && tick.round === 8 && this.duel(tick), !(this.mode < 0 || this.mode === 3 && !tick.soldiers || !tick.live) && (this.mode === 0 ? this.focus(tick) : this.mode === 1 ? this.punch(tick) : this.mode === 2 ? this.ride(tick) : this.automatic(tick)));
		}
		automatic(automatic) {
			if (this.cool || !automatic.live) return;
			let bestResult = this.best(automatic, 12);
			if (!bestResult) return;
			let mode = this.mode, automaticProduct = (1 + .28 * (this.power - 1)) * automatic.mastery.strength[items32[mode]];
			if (this.fired++, this.cast = mode === 3 ? .84 : mode === 4 ? .55 : 1.1, this.cool = (mode === 3 ? 3.1 : mode === 4 ? 1.58 : mode === 5 ? 5.4 : 6) - .11 * this.power, this.strikeX = bestResult.x, this.strikeD = bestResult.d, this.cue(automatic, mode === 3 ? 8 : mode === 4 ? 6 : mode === 5 ? 9 : 2), mode === 3) {
				for (let enemy of automatic.enemies) enemy.hp > 0 && enemy.d > 0 && enemy.d < 23 && absFn3(enemy.x - automatic.x) < 3.65 && automatic.hit(enemy, automaticProduct * (68 + automatic.soldiers * 6), false);
				automatic.boss && absFn3(automatic.boss.x - automatic.x) < 3.9 && automatic.hit(automatic.boss, 340 * automaticProduct, false);
			} else if (mode === 4) automatic.hit(bestResult, 172 * automaticProduct, false), automatic.chain(bestResult, 75 * automaticProduct, 3);
			else if (mode === 5) {
				for (let enemy of automatic.enemies) enemy.hp > 0 && enemy.d > 0 && enemy.d < 24 && automatic.hit(enemy, automaticProduct * 248, false);
				automatic.boss && automatic.hit(automatic.boss, automaticProduct * 532, false);
				for (let automaticItem of [-3, 3]) automatic.fx("shock", automaticItem, 12, .52, 2.36, constantValue4);
			} else {
				automatic.hp === automatic.maxHP ? automatic.addArmor(1) : automatic.heal(Math.ceil(automatic.maxHP * .067 * automaticProduct));
				for (let enemy of automatic.enemies) enemy.hp > 0 && enemy.d > 0 && enemy.d < 13 && automatic.hit(enemy, automatic.maxHP * .81 * automaticProduct, false);
				automatic.boss && automatic.hit(automatic.boss, automatic.maxHP * .9 * automaticProduct, false);
				automatic.fx("shock", automatic.x, 3, .3, 2.2, 5898164);
			}
		}
		cue(entry, state) {
			entry.fx("rail", entry.x, 6, 1, state, items37[this.mode]);
		}
		best(best, best2) {
			let bestIndex, bestConstantValue = 1e4;
			for (let bestComputedValue = -1; bestComputedValue < best.enemies.length; bestComputedValue++) {
				let bestChosenValue = bestComputedValue < 0 ? best.boss : best.enemies[bestComputedValue];
				if (!bestChosenValue || bestChosenValue.hp <= 0 || bestChosenValue.kind === "block" || bestChosenValue.d < 1 || bestChosenValue.d > 23 || absFn3(best.x - bestChosenValue.x) > best2) continue;
				let bestDifference = absFn3(best.x - bestChosenValue.x) + bestChosenValue.d * .035 - (bestChosenValue.kind === "node" ? 7 : bestChosenValue.elite ? 4 : bestChosenValue.kind === "tank" ? 1 : 0);
				bestDifference < bestConstantValue && (bestConstantValue = bestDifference, bestIndex = bestChosenValue);
			}
			return bestIndex;
		}
		focus(focus) {
			if (this.lock > 0) {
				this.lock = math15(0, this.lock - simStep);
				let foundItem = this.find(focus);
				if (foundItem && (this.focusX = foundItem.x, this.focusD = foundItem.d), this.cast <= 0 && this.lock > 0) if (this.cast = .26, foundItem) focus.hit(foundItem, 30 * focus.power * focus.mastery.strength.gun + focus.soldiers * 2, false);
				else for (let enemy of focus.enemies) enemy.hp > 0 && enemy.d > 0 && absFn3(enemy.x - this.focusX) < 1.64 && focus.hit(enemy, 14 * focus.power * focus.mastery.strength.gun, false);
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
			this.aim = math14(.45, this.aim + simStep);
			this.aim >= .45 && absFn3(focus.x - this.focusX) < 1.96 && (this.origin = focus.x, this.lock = 2, this.cool = 2.76 - .21 * (this.power - 1), this.fired++, this.aim = 0, this.cast = .02, this.cue(focus, 6));
		}
		find(find) {
			if (this.lock) return find.boss?.id === this.mark && find.boss.hp > 0 ? find.boss : find.enemies.find((enemy) => enemy.id === this.mark && enemy.hp > 0 && enemy.d > .4);
		}
		punch(punch) {
			let absFn3Result = absFn3(punch.x - this.lastX);
			if (this.lastX = punch.x, this.cast > 0) {
				if (this.turn === 0 && this.cast <= .74) {
					this.turn = 1;
					this.cue(punch, 7);
					let strikeX = this.strikeX, strikeD = this.strikeD;
					for (let enemy of punch.enemies) if (!(enemy.hp <= 0 || enemy.d < .1 || absFn3(enemy.x - strikeX) > 4.35 || absFn3(enemy.d - strikeD) > 6.9)) {
						if (enemy.kind === "block") {
							enemy.hp = 0;
							continue;
						}
						punch.hit(enemy, (160 + punch.soldiers * 12) * punch.power * punch.mastery.strength.mech, false);
					}
					punch.boss && absFn3(punch.boss.d - strikeD) < 7.3 && punch.hit(punch.boss, (300 + punch.soldiers * 14) * punch.power * punch.mastery.strength.mech, false);
					punch.fx("shock", strikeX, strikeD, .45, 3.25, constantValue4);
				}
				return;
			}
			if (!this.cool && (this.distance += absFn3Result, this.still = absFn3(punch.steer.v) < 1.85 ? this.still + simStep : 0, this.distance >= 1.4 && this.still >= .4)) {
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
			let rideChosenValue = absFn3(ride.x) > 1.32 ? math16(ride.x) : 0;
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
				for (let enemy of dive.enemies) enemy.hp > 0 && enemy.d > 0 && enemy.d < 25 && absFn3(enemy.x - diveProduct) < 2.7 && dive.hit(enemy, dive.power * dive.mastery.strength.pet * (67 + 5.1 * dive.soldiers) * (enemy.elite ? 1.6 : 1), false);
				dive.boss && absFn3(dive.boss.x - diveProduct) < 4 && dive.hit(dive.boss, dive.power * dive.mastery.strength.pet * (125 + dive.soldiers * 8), false);
				dive.fx("shock", diveProduct, 12, .68, 1.8, 3211231);
			}
		}
	};
	function makeWave(wave, wave2, wave3, wave4, wave5, wave6) {
		return {
			mode: wave,
			unit: wave2,
			speed: wave3,
			boss: wave4,
			delay: wave5,
			warning: wave6
		};
	}
	var makeWaveResult = makeWave("opening", .74, .935, .67, .46, .21), makeWaveResult2 = makeWave("build", .86, .97, .96, .21, .12), makeWaveResult3 = makeWave("reward", .66, .94, .65, .39, .18), makeWaveResult4 = makeWave("build", 1.08, 1, 1.04, .12, .07), makeWaveResult5 = makeWave("surge", 1.46, 1.06, 1.36, -.075, .02), makeWaveResult6 = makeWave("surge", 1.54, 1.064, 1.57, -.09, 0), makeWaveResult7 = makeWave("approach", 1.06, 1.018, 1.08, 0, 0), makeWaveResult8 = makeWave("summit", 1.79, 1.088, 1.97, -.12, 0), items39 = [
		makeWaveResult3,
		makeWaveResult4,
		makeWaveResult6,
		makeWaveResult3,
		makeWaveResult4,
		makeWaveResult6,
		makeWaveResult3,
		makeWaveResult4,
		makeWaveResult7,
		makeWaveResult8
	];
	function dataObjectHelper3(numericValue) {
		if (numericValue === 1) return makeWaveResult;
		if (numericValue === 2) return makeWaveResult2;
		if (numericValue === 3) return makeWaveResult5;
		if (numericValue === 6) return makeWave("build", 1.44, 1.026, 1.48, .07, .14);
		if (numericValue === 7) return makeWave("surge", 1.69, 1.046, 1.72, -.03, .1);
		let chosenValue = numericValue === 8 ? makeWaveResult3 : items39[(numericValue - 1) % 10];
		if (numericValue < 6) return chosenValue;
		let computedValue = Math.min(1, Math.sqrt((numericValue - 6) / 32)), fallbackValue = chosenValue.mode === "surge" || chosenValue.mode === "summit", conditionFlag = chosenValue.mode === "reward";
		return {
			...chosenValue,
			unit: chosenValue.unit * (1 + computedValue * (fallbackValue ? 1.18 : conditionFlag ? .76 : 1)),
			boss: chosenValue.boss * (1 + computedValue * (fallbackValue ? 1.04 : conditionFlag ? .69 : .88)),
			delay: chosenValue.delay - .16 * computedValue
		};
	}
	var items40 = [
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
	], numericValue17 = 3.25, items41 = [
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
	], items42 = [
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
	function dataObjectHelper4(numericValue, numericValue2, numericValue4) {
		let remainder = Math.floor(numericValue2 / 6) % 10, seededRngResult = seededRng(numericValue ^ Math.imul(numericValue4, 91373)), item2 = items42[remainder], alphaValue = dataObjectHelper3(numericValue4), mode = alphaValue.mode, conditionFlag = mode === "opening", conditionFlag2 = mode === "reward", fallbackValue9 = mode === "surge" || mode === "summit", total = 7.58 + Math.min(2.85, numericValue4 * .136), chosenValue8 = numericValue4 <= 10 ? item2.length : 20, computedValue = Math.round((chosenValue8 - 1) * clamp((numericValue4 - 2) / 8, 0, 1)), items = Array.from({ length: chosenValue8 }, (yCoord, numericValue) => ({ time: numericValue17 + (numericValue + Math.floor(numericValue * computedValue / (chosenValue8 - 1))) * 5.91 })), computedValue2 = Math.floor(chosenValue8 / 2), chosenValue = numericValue4 === 1 ? 1 / 0 : numericValue4 === 2 ? items[computedValue2].time : 0, items2 = [], items3 = [], blueChannel = totalHelper2(numericValue4), keyIndex = computedValueHelper(numericValue4), chosenValue9 = numericValue4 >= 128 ? (Math.floor((numericValue4 - 128) / 2) + numericValue) % 10 : keyIndex, chosenValue10 = chosenValue9 < 1 ? 0 : (numericValue4 + Math.floor(numericValue / 11)) % chosenValue9, chosenValue11 = chosenValue9 >= 0 ? 1 + (numericValue4 + chosenValue9 * 3 + numericValue) % 7 : 0;
		for (let numericValue6 = 0; numericValue6 < chosenValue8; numericValue6++) {
			let handler = function(textValue, numericValue, numericValue2, numericValue3, numericValue4, inputValue = 0, inputValue2 = false, inputValue3 = 0, numericValue5 = 31.2) {
				let chosenValue = textValue === "block" ? 14 : 12.4, chosenValue2 = fallbackValue8 ? Math.min(1.25, numericValue2 * .3) : Math.min(3.22, numericValue2 * .69), chosenValue3 = fallbackValue2 && numericValue6 === 0 && numericValue2 < .4 ? 0 : time - (numericValue5 - chosenValue) / numericValue3 + chosenValue2;
				items2.push({
					kind: textValue,
					t: Math.max(chosenValue3, 0),
					x: clamp(numericValue * chosenValue4, -5.72, 5.72),
					d: numericValue5 + Math.min(0, chosenValue3) * numericValue3,
					speed: numericValue3,
					hp: Math.max(1, Math.round(product * numericValue4 * (.96 + .08 * seededRngResult()))),
					pattern: inputValue,
					aggressive: inputValue2,
					phase: seededRngResult() * 6.283,
					trait: inputValue3
				});
			};
			var handlerValue = handler;
			let time = items[numericValue6].time, ratio2 = numericValue6 / (chosenValue8 - 1), fallbackValue = numericValue6 + 1 < chosenValue8 && items[numericValue6 + 1].time - time > 8, localValue3 = items2.length, fallbackValue2 = numericValue4 === 1 && numericValue6 < 3, chosenValue4 = seededRngResult() > .5 ? 1 : -1, item = item2[(numericValue6 + Math.floor((numericValue4 - 1) / 10) + chosenValue11 * (numericValue6 % 3 + 1)) % item2.length], fallbackValue3 = numericValue4 === 2 && numericValue6 >= computedValue2, fallbackValue4 = numericValue4 > 3 && mode === "build" && numericValue6 >= computedValue2, fallbackValue5 = fallbackValue9 && (numericValue6 >= 4 && numericValue6 <= 6 || numericValue6 >= 10 && numericValue6 <= 12 || numericValue6 >= chosenValue8 - 2), fallbackValue6 = conditionFlag2 && (numericValue6 < 4 || numericValue6 % 5 === 3 || numericValue6 === chosenValue8 - 2), chosenValue2 = fallbackValue6 ? [
				1,
				5,
				7,
				2
			][numericValue6 % 4] : fallbackValue9 && (numericValue6 === 7 || numericValue6 === 13) ? 8 : item, product = blueChannel * alphaValue.unit * (fallbackValue3 ? 1.19 + .26 * (numericValue6 - computedValue2) / (chosenValue8 - computedValue2) : fallbackValue4 ? 1.17 : 1) * ((conditionFlag ? 4 : 9) + (conditionFlag ? 21 : 15) * ratio2 + 69 * ratio2 ** 2) * (chosenValue2 === 9 ? 1.14 : 1) * (fallbackValue5 ? 1.14 : fallbackValue6 ? .71 : 1), product2 = ((fallbackValue2 ? 7.1 : 8.4) + ratio2 * 1.87 + Math.min(2.7, .15 * (numericValue4 - 1))) * alphaValue.speed * (fallbackValue3 ? 1.046 : 1), fallbackValue7 = numericValue4 === 5 && numericValue6 >= 11, fallbackValue8 = fallbackValue7 && numericValue6 === chosenValue8 - 1, chosenValue = fallbackValue8 ? 3 : fallbackValue7 && chosenValue2 !== 8 ? 5 : fallbackValue2 ? Math.max(4, 3 + numericValue6) : chosenValue2 === 8 ? 2 : 4 + Number(fallbackValue6 || fallbackValue5 && (numericValue6 % 2 === 0 || numericValue4 >= 6)) + +(ratio2 > .17) + +(ratio2 > .65) + Math.min(3, Math.floor((numericValue4 - 1) / 3)), chosenValue3 = fallbackValue8 ? 5 : fallbackValue7 && chosenValue2 !== 8 ? 6 : fallbackValue2 ? 3 + numericValue6 : chosenValue2 === 8 ? 4 : 4 + +(numericValue6 > 3) + +(numericValue6 > 10) + Math.min(3, Math.floor((numericValue4 - 1) / 3));
			for (let numericValue3 = 0; numericValue3 < chosenValue; numericValue3++) for (let numericValue2 = 0; numericValue2 < chosenValue3; numericValue2++) {
				let difference = numericValue2 / (chosenValue3 - 1) * 2 - 1, product = 4.95 * difference, ratio = numericValue3 * 4.72 / chosenValue, localValue = product2, textValue = "grunt", constantValue = 0, numericValue = 0, flagValue = false;
				if (chosenValue2 === 0 && (product = difference * 4.55 + Math.sign(difference) * .5, ratio += Math.abs(difference) * .67), chosenValue2 === 1 && (product = (numericValue2 % 2 ? 1 : -1) * (.87 + 1.12 * Math.floor(numericValue2 / 2)), ratio += numericValue2 * .126), chosenValue2 === 2 && (product = difference * 3.88, constantValue = 1, ratio += numericValue2 * .078), chosenValue2 === 3 && (textValue = "skitter", localValue += 2.81, constantValue = 2, ratio += seededRngResult() * .46), chosenValue2 === 4 && numericValue3 % 3 === 0 && numericValue2 % 2 === 0 && (textValue = "tank"), chosenValue2 === 5 && (ratio += numericValue2 % 2 * .38, constantValue = +!numericValue3), chosenValue2 === 6 && numericValue3 % 2 === 0 && (textValue = "drone", constantValue = 3, ratio += Math.abs(difference) * .74), chosenValue2 === 7) {
					if (numericValue3 === 0 && Math.abs(difference) < .36) continue;
					numericValue3 % 2 && (textValue = "skitter");
				}
				if (chosenValue2 === 9 && numericValue3 === 0 && numericValue2 % 2 === 1 && (textValue = "tank"), !fallbackValue2 && chosenValue2 !== 8) {
					let conditionFlag = numericValue2 === chosenValue3 >> 1;
					numericValue4 >= 2 && (chosenValue2 === 4 || chosenValue2 === 1 || chosenValue2 === 9) && numericValue3 === 0 && numericValue2 % 2 === 0 && (textValue = "guard", numericValue = 1, constantValue = 0);
					numericValue4 >= 3 && numericValue3 === 2 && (chosenValue2 === 6 || remainder === 2) && numericValue2 % 3 === 0 && (textValue = "drone", constantValue = 3, flagValue = true);
					numericValue4 >= 4 && chosenValue2 === 7 && numericValue3 === 1 && numericValue2 % 2 === 0 && (textValue = "tank", numericValue = 2, localValue *= .83);
					numericValue4 >= 5 && (numericValue6 % 3 === 1 || remainder === 4 || remainder === 8) && numericValue3 === 1 && conditionFlag && (textValue = "drone", constantValue = 3, numericValue = 3, localValue *= .78);
					numericValue4 >= 6 && (chosenValue2 === 9 || chosenValue2 === 6 && remainder === 5) && numericValue3 === 0 && numericValue2 === chosenValue3 - 1 && (textValue = "drone", constantValue = 3, numericValue = 4, localValue *= .63, flagValue = true);
					numericValue4 >= 7 && (chosenValue2 === 3 || remainder === 6) && numericValue3 % 2 === 0 && numericValue2 % 3 === 1 && (textValue = "skitter", constantValue = 2, numericValue = 5);
					numericValue4 >= 8 && chosenValue2 === 2 && numericValue3 === 0 && numericValue2 % 2 === 1 && (textValue = "guard", constantValue = 5, numericValue = 6);
					numericValue4 >= 10 && numericValue6 % 3 === 0 && numericValue3 === 1 && conditionFlag && (textValue = "tank", numericValue = 7, localValue *= .52, constantValue = 0);
					numericValue3 === 0 && numericValue2 === 1 && (numericValue6 % 2 === 0 || numericValue4 > 2 || ratio2 > .49) && (flagValue = true);
					(numericValue4 >= 5 || ratio2 > .52) && numericValue3 === Math.floor(chosenValue / 2) && numericValue2 === chosenValue3 - 2 && (flagValue = true);
				}
				if (numericValue || (textValue === "skitter" && numericValue2 % 2 === 0 || textValue === "grunt" && numericValue3 % 3 === 1 && numericValue2 % 3 === 0 ? numericValue = 8 : textValue === "tank" || textValue === "grunt" && numericValue3 % 4 === 0 && numericValue2 % 3 === 1 ? numericValue = 9 : (textValue === "drone" || textValue === "grunt" && numericValue3 % 3 === 2 && numericValue2 % 3 === 2) && (numericValue = 10)), chosenValue9 >= 0 && chosenValue2 !== 8 && numericValue3 === 1 && numericValue2 === (numericValue6 % 2 ? chosenValue3 - 2 : 1)) {
					let chosenValue = numericValue6 % 3 === 2 ? chosenValue10 : chosenValue9;
					numericValue = 11 + chosenValue;
					textValue = chosenValue === 0 || chosenValue === 6 || chosenValue === 7 || chosenValue === 8 ? "drone" : chosenValue === 3 || chosenValue === 4 ? "skitter" : "tank";
					localValue *= chosenValue === 2 || chosenValue === 7 ? .66 : chosenValue === 3 ? .87 : .84;
					flagValue = chosenValue === 2 || chosenValue === 7 || chosenValue === 8;
					constantValue = 0;
				}
				fallbackValue2 ? (product = difference * (1.22 + numericValue6 * .42), ratio = numericValue3 * (numericValue6 === 0 ? 3.36 : 4.25) / chosenValue + numericValue2 % 2 * .15) : fallbackValue6 ? (product *= .76, flagValue = false) : conditionFlag ? ((numericValue6 === 8 || numericValue6 === 12) && (product = (numericValue6 === 8 ? -1 : 1) * (3.14 + difference * 1.86)), flagValue = flagValue && numericValue6 >= 5 && (numericValue6 % 2 === 0 || numericValue6 >= 11) && numericValue3 === 0) : numericValue4 === 2 ? flagValue = fallbackValue3 ? flagValue || chosenValue2 !== 8 && numericValue6 % 3 === 2 && numericValue3 === 1 && numericValue2 === chosenValue3 - 1 : flagValue && numericValue6 >= 2 && (numericValue3 === 0 || numericValue6 % 2 === 0) : conditionFlag2 ? flagValue = flagValue && numericValue6 % 2 === 0 : mode === "build" ? flagValue = flagValue && (numericValue3 === 0 || numericValue6 % 3 === 1 || fallbackValue4) : fallbackValue5 && chosenValue2 !== 8 && numericValue3 === 1 && numericValue2 === chosenValue3 - 1 && (flagValue = true);
				mode === "summit" && chosenValue2 !== 8 && numericValue6 > 1 && numericValue3 === chosenValue - 1 && numericValue2 === 1 && (flagValue = true);
				handler(textValue, product, ratio, localValue, (textValue === "tank" ? 2.37 : textValue === "skitter" ? .61 : textValue === "drone" ? .89 : textValue === "guard" ? 1.49 : 1) * (numericValue >= 11 ? 3.6 : numericValue === 7 ? 1.8 : fallbackValue2 ? .75 : 1), constantValue, flagValue, numericValue, fallbackValue2 && numericValue6 === 0 ? 14 + numericValue3 * 1.65 : fallbackValue2 && numericValue6 === 1 ? 22 + numericValue3 % 2 * .86 : 30.5 + numericValue3 % 2 * .86);
			}
			let chosenValue5 = conditionFlag ? numericValue6 === 9 || numericValue6 === 14 : conditionFlag2 ? numericValue6 === 6 || numericValue6 === chosenValue8 - 3 || chosenValue2 === 9 && !fallbackValue6 : chosenValue2 === 9 || numericValue6 === chosenValue8 - 2 || numericValue6 === 6 || fallbackValue3 && (numericValue6 === computedValue2 || numericValue6 === computedValue2 + 4) || numericValue4 >= 4 && numericValue6 % 5 === 2 || fallbackValue5 && numericValue6 % 3 === 1;
			if (!fallbackValue2 && chosenValue5 && chosenValue2 !== 8) {
				let fallbackValue = chosenValue9 >= 0 && (numericValue6 % 2 === 0 || numericValue6 === chosenValue8 - 2);
				handler("elite", 0, .47, product2 * .75, fallbackValue ? 10.55 : 6.41, fallbackValue ? 0 : 4, !conditionFlag && !conditionFlag2 || numericValue6 >= chosenValue8 - 3, fallbackValue ? 11 + chosenValue9 : 0);
			}
			(chosenValue2 === 8 || numericValue6 === chosenValue8 - 2 || conditionFlag2 && numericValue6 === 2 || conditionFlag && numericValue6 === 3) && handler("cache", 3, .8, total, 1.75);
			let chosenValue6 = conditionFlag ? numericValue6 === 7 || numericValue6 === 13 : numericValue4 === 2 ? numericValue6 === 4 || numericValue6 === 10 || numericValue6 === 15 : conditionFlag2 ? !fallbackValue6 && numericValue6 % 5 === 1 : mode === "build" ? numericValue6 % 3 === 1 : numericValue6 % 3 === 1 || numericValue4 > 5 && numericValue6 % 2 === 0;
			if (!fallbackValue2 && chosenValue2 !== 8 && numericValue6 > 2 && chosenValue6) {
				let chosenValue = conditionFlag ? 0 : pickRandom([
					-4.35,
					-2.7,
					0,
					2.7,
					4.35
				], seededRngResult);
				handler("block", chosenValue, 1.16, total, 999999);
				(numericValue4 >= 7 && !conditionFlag2 && mode !== "build" || numericValue4 >= 6 && fallbackValue5) && chosenValue2 !== 3 && handler("block", chosenValue >= 0 ? -3.42 : 3.42, 2.28, total, 999999);
			}
			if (fallbackValue) {
				let localValue2 = items2.length;
				for (let localValue = localValue3; localValue < localValue2; localValue++) {
					let item = items2[localValue];
					item.kind === "block" || item.kind === "cache" || item.kind === "elite" || (localValue - localValue3) % 4 === 3 || items2.push({
						...item,
						t: item.t + 5.91,
						x: clamp(-item.x * .91 + chosenValue4 * .41, -5.65, 5.65),
						pattern: item.pattern || ((localValue - localValue3) % 3 === 0 ? 1 : 0),
						hp: Math.ceil(item.hp * .89),
						aggressive: item.aggressive && !conditionFlag2
					});
				}
			}
			let chosenValue7 = conditionFlag ? numericValue6 === 6 || numericValue6 === 9 || numericValue6 === 11 || numericValue6 === 14 : numericValue4 === 2 ? fallbackValue3 ? numericValue6 === computedValue2 || numericValue6 % 2 === 0 || numericValue6 === chosenValue8 - 2 : numericValue6 >= 3 && numericValue6 % 3 === 0 : conditionFlag2 ? numericValue6 >= 4 && !fallbackValue6 && numericValue6 % 3 === 2 : mode === "build" ? numericValue6 % 2 === 1 || numericValue4 >= 5 && numericValue6 % 4 === 2 : fallbackValue9 ? numericValue6 >= 2 && (fallbackValue5 || numericValue6 % 2 === 1 || numericValue4 >= 6) : numericValue6 >= 1 && numericValue6 % 3 !== 0;
			if (!fallbackValue2 && numericValue6 < chosenValue8 - 1 && (chosenValue2 !== 8 || fallbackValue3) && chosenValue7) {
				items3.push(time + .73);
				let chosenValue = numericValue4 === 3 ? numericValue6 === 5 || numericValue6 === 6 || numericValue6 === 9 || numericValue6 === 11 || numericValue6 === 12 || numericValue6 === chosenValue8 - 2 : mode === "summit" ? numericValue6 >= 4 : fallbackValue5 && numericValue6 % 4 !== 0;
				(fallbackValue9 && chosenValue || fallbackValue3 && numericValue6 === computedValue2 + 4 || fallbackValue4 && (numericValue6 % 4 === 2 || numericValue6 === chosenValue8 - 2 || numericValue6 % 5 === 3) || mode === "approach" && numericValue6 > computedValue2 && numericValue6 % 3 === 1) && items3.push(time + 2.94);
				fallbackValue && numericValue4 >= 8 && (!conditionFlag2 || numericValue6 % 2 === 0) && items3.push(time + 6.94);
			}
		}
		if (numericValue4 >= 6) for (let numericValue = 0; numericValue < items2.length; numericValue++) {
			let item = items2[numericValue], total = items[chosenValue8 - 1].time + 2.05;
			if (item.t > total && (item.d += (item.t - total) * item.speed, item.t = total), !(item.kind === "cache" || item.kind === "block") && (item.kind === "elite" && (item.hp = Math.ceil(item.hp * (numericValue4 < 10 ? 1.7 : 3.15))), item.kind === "elite" || numericValue % 4 < (numericValue4 < 8 ? 2 : 3))) {
				let difference = items[chosenValue8 - 1].time + 1.55 - item.t, computedValue = Math.max(0, Math.min(item.d - (20.4 + (.5 + .5 * Math.sin(item.phase)) * 2.95), difference * item.speed));
				item.d -= computedValue;
				item.t += computedValue / item.speed;
			}
		}
		let localValue = items2Helper(numericValue, numericValue4, blueChannel, alphaValue, items, items2);
		if (numericValue4 === 5) for (let item of items2) {
			if (item.kind === "block" || item.kind === "cache") continue;
			let ratio = item.t / items[chosenValue8 - 1].time, fallbackValue = item.kind === "tank" || item.kind === "elite" || item.kind === "guard";
			item.hp = Math.ceil(item.hp * (fallbackValue ? 1.75 + 12.36 * ratio : 1.01 + 5.35 * ratio) * (1 + 4.48 * clamp((ratio - .58) / .35, 0, 1)));
		}
		return {
			incidents: localValue,
			pace: alphaValue,
			gates: items,
			queue: items2.sort((leftItem, rightItem) => leftItem.t - rightItem.t),
			bossAt: items[chosenValue8 - 1].time + 1.55,
			pressureAt: chosenValue,
			scroll: total,
			raids: items3,
			chapter: keyIndex,
			invader: chosenValue9,
			crew: chosenValue9 < 0 ? items41[remainder][0] : items8[chosenValue9].name + " · " + items41[remainder][0]
		};
	}
	function timeValueHelper2(timeValue, numericValue) {
		let total2 = 20 + Math.min(23, 9 + Math.floor(numericValue / 3)), computedValue3 = -1, numericValue2 = 0;
		for (let queue of timeValue.queue) {
			if (queue.kind === "cache" || queue.kind === "block" || queue.drop || queue.speed <= 0 || (queue.trait || 0) >= 21) continue;
			numericValue >= 6 && numericValue <= 8 && queue.kind !== "elite" && (queue.hp = Math.ceil(queue.hp * 2.1));
			let difference = queue.t - computedValue3;
			difference > 1.85 ? numericValue2 = Math.min(.91, (difference - 1.85) * .54) : numericValue2 = Math.max(0, numericValue2 - difference * .5);
			computedValue3 = queue.t;
			let total = total2 + 2.2 + queue.speed * (.63 + .12 * Math.cos(queue.phase)), computedValue = Math.max(.52, (total - queue.d) / queue.speed), computedValue2 = Math.max(0, queue.t - computedValue);
			queue.d = Math.max(queue.d + (queue.t - computedValue2) * queue.speed, numericValue === 1 ? 21.2 : Math.min(total, total2 + 6));
			queue.t = Math.max(0, computedValue2 - numericValue2);
		}
		return timeValue.queue.sort((leftItem, rightItem) => leftItem.t - rightItem.t), timeValue;
	}
	var makeBeat = (beat, beat2, beat3, beat4, beat5) => ({
		name: beat,
		beats: beat2,
		seals: beat3,
		motion: beat4,
		trim: beat5
	}), items43 = [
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
	], localValue2 = new Set(items43.map((item) => item.beats.replace(/H/g, "h").replace(/L/g, "l").replace(/R/g, "r"))), items44 = [
		-4.23,
		-2.11,
		0,
		2.11,
		4.23
	];
	function makeBeatHelper(numericValue) {
		if (numericValue <= 33) return items43[numericValue - 9];
		let getBossResult = getBoss(numericValue), textValue = "ABCDEabcde01234", textValue2 = "ABCDElbhdrvwxyz", numericValue2 = 17;
		for (let road of getBossResult.road) numericValue2 = Math.imul(numericValue2, 31) + road.charCodeAt(0) >>> 0;
		let remainder = numericValue2 % 10, joinedText = Array.from(getBossResult.road.slice(0, 3), (lengthValue, numericValue) => {
			let computedValue = Math.max(0, textValue2.indexOf(lengthValue));
			return textValue[(computedValue + (numericValue === 1 ? 7 : 2) + remainder) % 15];
		}).join(""), joinedText2 = Array.from(getBossResult.road, (textValue) => textValue === "T" ? "T" : textValue2[(textValue2.indexOf(textValue) + 6) % 15]).join("");
		return makeBeat("星阵 · " + getBossResult.skill, localValue2.has(joinedText2) ? joinedText2 + "O" : joinedText2, joinedText, remainder, items43[getBossResult.motif].trim);
	}
	var handler22 = (timeValue) => makeBeatHelper(timeValue).motion, GameClass12 = class {
		constructor() {
			this.profile = items43[0];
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
		reset(reset) {
			this.profile = reset >= 9 ? makeBeatHelper(reset) : items43[0];
			this.active = this.exposed = this.replies = this.heat = 0;
		}
		absorb(absorb, absorb2, absorb3, absorb4 = 1) {
			if (this.exposed > 0 || absorb < 9) return absorb2;
			let absorbRatio = absorb2 / absorb3, absorbComputedValue = Math.max(0, this.heat - .115), absorbRatio2 = absorbRatio / (1 + absorbComputedValue * (31 + absorbComputedValue * 345) + Math.max(0, absorbRatio - .06) * 2.8);
			return this.heat = Math.min(.77, this.heat + absorbRatio2 / absorb4), absorbRatio2 * absorb3;
		}
		followup(followup, followup2) {
			let profile = this.profile, gateRewardResult = gateReward(profile.beats, followup.x, getBoss(followup.round).motif, followup2);
			for (let count = gateRewardResult; count; count = count.next) count.pursuit = profile.name;
			return gateRewardResult;
		}
		invite(invite, invite2) {
			!invite.boss || invite.round < 9 || invite2.style === undefined || invite2.pursuit || invite2.next || invite2.weather !== undefined || (this.index = 0, this.axis = invite.half ? -1 : 1, this.elapsed = this.hold = this.progress = 0, this.left = this.active = 1.28 + this.profile.seals.length * .73, invite.bossWait = Math.max(invite.bossWait, this.left + .22), invite.hazards.length = 0, invite.late.weak = undefined, this.aim());
		}
		aim() {
			let charCodeAtResult = this.profile.seals.charCodeAt(this.index), conditionFlag = charCodeAtResult < 65, conditionFlag2 = charCodeAtResult >= 97, difference = charCodeAtResult - (conditionFlag ? 48 : conditionFlag2 ? 97 : 65);
			this.target = this.axis * clamp(items44[difference] + (conditionFlag ? 1.34 * Math.sin(this.elapsed * 2.27) : 0), -4.87, 4.87);
			this.goal = conditionFlag ? .56 : conditionFlag2 ? .39 : .065;
		}
		step(step, step2) {
			if (this.heat = Math.max(0, this.heat - simStep * .081), this.exposed = Math.max(0, this.exposed - simStep), !this.active) return;
			if (step.warning || step.bossGuard > 0) {
				step.bossWait = Math.max(step.bossWait, this.left + .16);
				return;
			}
			if (this.elapsed += simStep, this.left -= simStep, this.left <= 0) {
				this.active = 0;
				return;
			}
			if (this.aim(), Math.abs(step.x - this.target) < 1.39 ? this.hold += simStep : this.hold = Math.max(0, this.hold - simStep * .29), this.progress = Math.min(1, this.hold / this.goal), this.progress < 1) return;
			let target = this.target;
			if (this.hold = this.progress = 0, ++this.index < this.profile.seals.length) {
				this.aim();
				step.fx("loot", target, 3, .7, .87, 5308374);
				return;
			}
			this.active = 0;
			this.exposed = 1.74;
			this.heat = 0;
			this.replies++;
			step.charge(16);
			step.overdrive = Math.max(step.overdrive, 1.74);
			let stepFallbackValue = step.enemies.find((enemy) => enemy.kind === "node" && enemy.hp > 0) ?? step2;
			step.fx("crack", stepFallbackValue.x, stepFallbackValue.d, stepFallbackValue.y, 1.61, 5046223, "反制破甲");
			step.fx("shock", stepFallbackValue.x, stepFallbackValue.d, stepFallbackValue.y, 2.51, 5046223, "反制破甲");
			step.fx("graze", step.x, 3, 1.1, 1, 5570529, "破甲 · 超频");
			step.hit(stepFallbackValue, stepFallbackValue.max * (stepFallbackValue === step2 ? .075 : .38), false);
		}
		move(move, move2, move3) {
			let moveProduct = move.age * (move3 ? 1.16 : 1), moveComputedValue = Math.sin(moveProduct), moveComputedValue2 = Math.cos(moveProduct), moveNumericValue = 0, moveNumericValue2 = 0;
			switch (this.profile.motion) {
				case 0:
					moveNumericValue = 3.1 * Math.sin(.82 * moveProduct);
					moveNumericValue2 = 1.46 * moveComputedValue2;
					break;
				case 1:
					moveNumericValue = 3.56 * Math.tanh(2 * Math.sin(moveProduct * 1.35));
					moveNumericValue2 = .63 * moveComputedValue;
					break;
				case 2:
					moveNumericValue = 3.94 * moveComputedValue;
					moveNumericValue2 = 1.88 * Math.sin(2 * moveProduct);
					break;
				case 3:
					moveNumericValue = 3.75 * Math.tanh(3.8 * Math.cos(.87 * moveProduct));
					moveNumericValue2 = 1.48 * Math.cos(moveProduct * 1.74);
					break;
				case 4:
					moveNumericValue = -3.36 * Math.sin(.74 * moveProduct);
					moveNumericValue2 = 1.37 * Math.abs(moveComputedValue) - .81;
					break;
				case 5:
					moveNumericValue = 2.56 * moveComputedValue + Math.sin(2.86 * moveProduct);
					moveNumericValue2 = 1.37 * moveComputedValue2;
					break;
				case 6:
					moveNumericValue = 3.24 * Math.cos(moveProduct * .73);
					moveNumericValue2 = -2.21 * Math.pow(.5 + .5 * moveComputedValue, 4);
					break;
				case 7:
					moveNumericValue = 1.89 * Math.sin(moveProduct * .62);
					moveNumericValue2 = 2 * Math.sin(moveProduct * .41);
					break;
				case 8:
					moveNumericValue = 3.11 * Math.sin(1.35 * moveProduct) * moveComputedValue2;
					moveNumericValue2 = 1.61 * Math.cos(moveProduct * 2.15);
					break;
				default:
					moveNumericValue = 2.64 * moveComputedValue2 + .83 * Math.cos(moveProduct * .47);
					moveNumericValue2 = 1.92 * moveComputedValue;
			}
			let moveComputedValue3 = Math.min(1, move.age);
			move.x = moveNumericValue * (move2 ? .58 : 1) * moveComputedValue3;
			move.d += moveNumericValue2 * moveComputedValue3;
		}
	};
	var dataObject17 = {
		P: ["追影钉刺", 6],
		S: ["蛇潮移隙", 2],
		C: ["断轨炮台", 3],
		M: ["镜面夹击", 4],
		F: ["蜂巢合闸", 5],
		L: ["双极接力", 13],
		R: ["回溯雷区", 8]
	}, items45 = [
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
	], textValue = "PSCMFLR";
	function itemsHelper6(numericValue, numericValue2) {
		let getBossResult = getBoss(numericValue), chosenValue = numericValue < 12 ? 1 : numericValue < 30 ? 2 : numericValue < 50 ? 3 : numericValue < 80 ? 4 : 5, computedValue = Math.min(5, chosenValue + +(numericValue2 > 0 && numericValue >= 15)), chosenValue2 = numericValue2 ? getBossResult.final : getBossResult.road, fallbackValue = items45[numericValue - 10]?.[numericValue2 % 2] || "", numericValue3 = 0;
		for (; fallbackValue.length < computedValue;) {
			let remainder = ((chosenValue2.charCodeAt(numericValue3 % chosenValue2.length) || getBossResult.motif) + getBossResult.motif * 5 + numericValue * 3 + numericValue2 + numericValue3 * 11) % textValue.length;
			textValue[remainder] === fallbackValue[fallbackValue.length - 1] && (remainder = (remainder + 1) % textValue.length);
			fallbackValue += textValue[remainder];
			numericValue3++;
		}
		return fallbackValue.slice(0, computedValue);
	}
	function helperFunction7(timeValue, numericValue) {
		timeValue.radius = 2.25;
		let radius = timeValue.radius, total = 1.34 + radius, spots = timeValue.spots;
		spots.length = 2;
		spots[0] = numericValue - total;
		spots[1] = numericValue + total;
		spots[0] - radius > -5.65 && spots.push(spots[0] - 2 * radius + .04);
		spots[1] + radius < 5.65 && spots.push(spots[1] + 2 * radius - .04);
		timeValue.safe = numericValue;
	}
	function helperFunction8(timeValue, entry) {
		timeValue.safe = bestLaneSpot(timeValue.spots, timeValue.radius, entry);
	}
	function dataObject2Helper(textValue, numericValue, numericValue2, index) {
		let chosenValue = numericValue > .42 ? -1 : numericValue < -.42 ? 1 : index, product = chosenValue * (textValue === "S" ? 3.55 : 3.86), chosenValue2 = textValue === "L" ? 2.64 : textValue === "S" ? 2.34 : textValue === "F" || textValue === "P" ? 2.06 : 1.84, dataObject = {
			kind: textValue,
			from: numericValue,
			to: product,
			origin: numericValue2,
			locked: true,
			progress: 0,
			open: false,
			riposte: false
		}, dataObject2 = {
			art: dataObject,
			spots: [],
			style: dataObject17[textValue][1],
			pursuit: dataObject17[textValue][0],
			time: chosenValue2,
			ttl: chosenValue2,
			radius: 1.72,
			power: 7,
			heavy: true
		};
		switch (textValue) {
			case "P":
				dataObject2.tracking = .71;
				dataObject2.spots = [clamp(numericValue, -4.45, 4.45)];
				dataObject2.radius = 2.03;
				helperFunction8(dataObject2, numericValue);
				break;
			case "S":
				dataObject.from = -product * .76;
				dataObject.locked = false;
				helperFunction7(dataObject2, dataObject.from);
				break;
			case "C":
				helperFunction7(dataObject2, product);
				break;
			case "M": {
				let computedValue = Math.max(.85, Math.abs(numericValue));
				dataObject2.spots = [-computedValue, computedValue];
				dataObject2.radius = 1.69;
				helperFunction8(dataObject2, numericValue);
				break;
			}
			case "F":
				dataObject2.spots = [
					-5.45,
					0,
					5.45
				];
				dataObject2.radius = 1.57;
				dataObject2.safe = -chosenValue * 2.72;
				dataObject.locked = false;
				break;
			case "L":
				dataObject2.star = -chosenValue * 2.6;
				helperFunction7(dataObject2, product);
				break;
			case "R":
				dataObject2.spots = [numericValue];
				Math.abs(numericValue2 - numericValue) > 1.42 ? dataObject2.spots.push(numericValue2) : dataObject2.spots.push(numericValue > 0 ? -3.41 : 3.41);
				dataObject2.radius = 1.71;
				helperFunction8(dataObject2, numericValue);
				break;
		}
		return dataObject2;
	}
	var GameClass13 = class {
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
		cast(cast) {
			if (!cast.boss || (cast.boss.age >= this.recordAt && (this.recorded = this.recordAt ? this.lastLane : cast.x, this.lastLane = cast.x, this.recordAt = cast.boss.age + .84), cast.warning || cast.duel.active || cast.boss.age < .42)) return false;
			let negatedFlag = !this.opening, castFallbackValue = cast.half && !this.second && cast.bossPhase > 0;
			if (!negatedFlag && cast.bossWait > 0 && !castFallbackValue) return false;
			if (this.cursor >= this.sequence.length) {
				if (!negatedFlag && !castFallbackValue && (!this.second || cast.bossPhase < this.rotate)) return false;
				this.sequence = itemsHelper6(cast.round, this.cycle++);
				this.cursor = 0;
				this.counter = false;
				negatedFlag ? (this.opening = true, this.previous = cast.x) : (this.second = true, this.rotate = cast.bossPhase + 2);
			}
			let castChosenValue = (cast.round + this.cursor + this.cycle) % 2 ? 1 : -1, sequence = this.sequence[this.cursor++], alphaValue = dataObject2Helper(sequence, cast.x, sequence === "R" ? this.recorded : this.previous, castChosenValue);
			return this.previous = cast.x, alphaValue.step = this.cursor, alphaValue.total = this.sequence.length, this.counter && this.cursor === this.sequence.length && (alphaValue.art.riposte = true, alphaValue.pursuit = "反扑 · " + alphaValue.pursuit), cast.warning = alphaValue, cast.hazards.length = 0, cast.late.weak = undefined, cast.bossWait = alphaValue.time + .23, cast.fx("alarm", cast.x, 0, 2, 1, 16741455, alphaValue.pursuit), true;
		}
		finish(finish, finish2) {
			if (finish.round >= 20 && finish2 && !finish2.open && !this.counter) {
				let finishChosenValue = finish2.kind === "R" ? "M" : "R";
				this.sequence += this.sequence.endsWith(finishChosenValue) ? "P" : finishChosenValue;
				this.counter = true;
			}
			finish.bossWait = this.cursor < this.sequence.length ? .21 : .52;
		}
		step(step, step2) {
			let stepIndex = step2.art, stepDifference = step2.time - step2.ttl;
			if (stepIndex.kind === "S" && !stepIndex.locked) {
				let clampedValue = clamp((stepDifference - .18) / 1.18, 0, 1);
				helperFunction7(step2, stepIndex.from + (stepIndex.to - stepIndex.from) * clampedValue * clampedValue * (3 - 2 * clampedValue));
				stepIndex.locked = clampedValue >= 1;
			}
			if (stepIndex.kind === "F" && !stepIndex.locked && (step2.safe = (step.x < 0 ? -1 : 1) * 2.72, stepDifference >= .85 && (stepIndex.locked = true, stepIndex.to = step2.safe, helperFunction7(step2, stepIndex.to))), step2.tracking) {
				stepDifference > .24 && Math.abs(stepIndex.origin - step2.spots[0]) > 2.1 && (step2.spots[1] = stepIndex.origin);
				helperFunction8(step2, step.x);
				return;
			}
			if (stepIndex.open || !stepIndex.locked || step2.star !== undefined && !step2.touched) return;
			let stepFallbackValue = Math.abs(step.x - step2.safe) < 1.03 && !step2.spots.some((spot) => Math.abs(spot - step.x) < step2.radius), stepChosenValue = stepIndex.kind === "C" ? .52 : .32;
			if (stepIndex.progress = stepFallbackValue ? Math.min(1, stepIndex.progress + simStep / stepChosenValue) : 0, !(stepIndex.progress < 1)) {
				if (stepIndex.open = true, stepIndex.kind === "C") {
					step.fx("crack", step.x, 6, 1, 1.26, 5570508, "炮台击破");
					step.charge(12);
					step.overdrive = Math.max(step.overdrive, 1.15);
					step.warning = undefined;
					this.finish(step);
					return;
				}
				step.fx("loot", step.x, 4, .39, .82, 5767120);
			}
		}
	};
	var items46 = [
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
	function clampedHelper2(timeValue, entry) {
		let seededRngResult = seededRng(timeValue.seed ^ Math.imul(timeValue.round, 1563025) ^ Math.imul(entry, 2654435761)), chosenValue = timeValue.round < 4 ? (seededRng(timeValue.seed ^ 4749869)() - .5) * .22 * (4 - timeValue.round) / 3 : 0;
		return clamp(seededRngResult() + chosenValue, 0, .99999999);
	}
	function chosenHelper22(timeValue) {
		return timeValue.round <= 2 ? 0 : timeValue.round <= 5 ? 1 : timeValue.round <= 10 ? 2 : 3;
	}
	function chosenHelper23(timeValue) {
		return timeValue.rules === 790 ? [
			18,
			11,
			7,
			5
		][chosenHelper22(timeValue)] : 25;
	}
	function chosenHelper24(timeValue) {
		return timeValue.rules === 790 ? [
			20,
			14,
			10,
			8
		][chosenHelper22(timeValue)] : 20;
	}
	function chosenHelper25(timeValue, textValue, numericValue, index, radius = false) {
		let count = chosenHelper22(timeValue), alphaValue = clampedHelper2(timeValue, index), handler = (numericValue, numericValue2) => numericValue + Math.floor(alphaValue * (numericValue2 - numericValue + 1));
		if (!count) return numericValueHelper(timeValue, textValue, numericValue, index);
		if (textValue === "force" || textValue === "squadPower") {
			let chosenValue = textValue === "squadPower" ? [
				0,
				handler(10, 19),
				handler(7, 14),
				handler(5, 10)
			][count] : [
				0,
				handler(8, 15),
				handler(5, 10),
				handler(3, 7)
			][count];
			return radius ? chosenValue + Math.ceil(chosenValue * .55) : chosenValue;
		}
		if (textValue === "rate") return [
			0,
			handler(10, 17),
			handler(7, 13),
			handler(5, 10)
		][count] + (radius ? 4 : 0);
		if (textValue === "men") return [
			0,
			handler(3, 5),
			handler(2, 4),
			handler(2, 3)
		][count] + (radius ? 2 : 0);
		if (textValue === "maxHP") {
			let product = [
				0,
				handler(12, 19),
				handler(9, 15),
				handler(6, 12)
			][count] * (radius ? 2 : 1);
			return Math.max(3, Math.round(product / (1 + Math.max(0, timeValue.maxHP - 500) / 640)));
		}
		return textValue === "reach" ? Math.min(numericValue, handler(1, count === 1 ? 3 : 2) + (radius ? 1 : 0)) : textValue === "armor" && numericValue > 1 ? alphaValue < .78 ? 1 : 2 : textValue === "hp" ? radius ? handler(42, 66) : handler(19, 32) : numericValue;
	}
	function chosenHelper26(timeValue, numericValue) {
		let difference = statCapFor(timeValue, "rate") - timeValue.rate;
		return difference <= numericValue + 4 ? difference : Math.min(numericValue, difference - 5);
	}
	function itemHelper3(timeValue, entry) {
		let seededRngResult = seededRng(timeValue.seed ^ Math.imul(timeValue.round, 11987) ^ Math.imul(timeValue.passed + 1, 45991) ^ entry), items = [];
		if (timeValue.rounds < statCapFor(timeValue, "rounds") && items.push(makeEffect("rounds", "+", 1)), timeValue.rate <= statCapFor(timeValue, "rate") - 5) {
			let makeEffectResult = makeEffect("rate", "+", chosenHelper26(timeValue, chosenHelper25(timeValue, "rate", 20, entry)));
			items.push(makeEffectResult);
			timeValue.round > 2 && items.push(makeEffectResult);
		}
		timeValue.effect < statCapFor(timeValue, "effect") && items.push(makeEffect("effect", "+", 1));
		timeValue.engagement < handler7(timeValue) && timeValue.reach < statCapFor(timeValue, "reach") && items.push(makeEffect("reach", "+", Math.min(handler7(timeValue) - timeValue.engagement, statCapFor(timeValue, "reach") - timeValue.reach, 2)));
		let chosenValue = seededRngResult() < .5 ? slotCatalog.ammo : slotCatalog.gun;
		return items.push(chosenValue[Math.floor(seededRngResult() * chosenValue.length)]), items[Math.floor(seededRngResult() * items.length)];
	}
	function entryHelper(timeValue, entry) {
		let state = chosenHelper22(timeValue), item = [
			3,
			4,
			5,
			6
		][state], radius = seededRng(timeValue.seed ^ Math.imul(8179, timeValue.round))(), conditionFlag = (timeValue.passed + Math.floor(radius * item)) % item === 0, flagValue = false;
		for (let numericValue = 0; numericValue < 2; numericValue++) {
			let item = entry[numericValue], total = timeValue.passed * 2 + numericValue + 217;
			if (!("field" in item)) continue;
			let field = item.field;
			if (field === "force") {
				if (timeValue.round > 1 && !conditionFlag || flagValue) {
					entry[numericValue] = itemHelper3(timeValue, total);
					continue;
				}
				flagValue = true;
				state && (entry[numericValue] = makeEffect(field, item.op, chosenHelper25(timeValue, field, 25, total)));
			} else field === "rate" ? entry[numericValue] = timeValue.rate > statCapFor(timeValue, "rate") - 5 ? itemHelper3(timeValue, total) : makeEffect("rate", "+", chosenHelper26(timeValue, state ? chosenHelper25(timeValue, field, 20, total) : Math.max(5, item.n))) : state && (field === "squadPower" || field === "men" && item.op === "+") ? entry[numericValue] = makeEffect(field, "+", chosenHelper25(timeValue, field, item.n, total)) : state && field === "men" && timeValue.soldiers >= 12 && item.op === "×" && (entry[numericValue] = makeEffect("men", "+", chosenHelper25(timeValue, field, 4, total)));
		}
		return entry;
	}
	function numericValueHelper(timeValue, textValue, numericValue, numericValue2) {
		let radius = clampedHelper2(timeValue, numericValue2), item = items46[Math.min(8, timeValue.round - 1)], handler = (numericValue, numericValue2) => numericValue + Math.floor(radius * (numericValue2 - numericValue + 1));
		if (textValue === "men" && timeValue.round === 1 && timeValue.passed === 0 && numericValue2 === 1) return handler(1, 6);
		if (textValue === "rate" && timeValue.round === 1 && timeValue.passed === 1 && numericValue2 === 3) return handler(15, 30);
		if (textValue === "rounds") return numericValue === 1 && timeValue.round <= 2 && radius > .954 ? 2 : numericValue;
		if (textValue === "reach") {
			let chosenValue = timeValue.round === 1 ? 2 : timeValue.round <= 5 ? 1 : 0;
			return handler(Math.max(1, numericValue - chosenValue), numericValue + chosenValue);
		}
		if (textValue === "men" || textValue === "rate" || textValue === "force" || textValue === "squadPower" || textValue === "maxHP" || textValue === "hp") {
			let chosenValue = textValue === "men" ? Math.min(3, numericValue * .59) : textValue === "rate" ? numericValue * .32 : numericValue * .31, computedValue = Math.min(numericValue - 1, Math.round(chosenValue * item));
			return handler(numericValue - computedValue, numericValue + computedValue);
		}
		return numericValue;
	}
	function chosenHelper27(timeValue, textValue) {
		return textValue === "men" ? 1 / 0 : textValue === "hp" ? Math.max(0, timeValue.maxHP - timeValue.hp) : textValue === "reach" ? Math.min(statCapFor(timeValue, "reach") - timeValue.reach, handler7(timeValue) - timeValue.engagement) : Math.max(0, statCapFor(timeValue, textValue) - timeValue[textValue]);
	}
	function chosenHelper28(timeValue, textValue, numericValue) {
		if (!("field" in textValue) || textValue.op !== "+") return textValue;
		let field = textValue.field, total = 1 + timeValue.passed * 2 + numericValue, chosenValue = timeValue.rules === 790 ? chosenHelper25(timeValue, field, textValue.n, total) : numericValueHelper(timeValue, field, textValue.n, total), computedValue = Math.min(chosenValue, chosenHelper27(timeValue, field));
		return computedValue > 0 ? computedValue === textValue.n ? textValue : makeEffect(field, "+", computedValue) : field === "hp" || field === "maxHP" ? makeEffect("maxHP", "+", 12) : field === "armor" ? makeEffect("shell", "+", 1) : field === "squadRounds" ? makeEffect("squadPower", "+", 19) : timeValue.rules === 790 ? field === "squadRank" || field === "squadPower" ? makeEffect("men", "+", 3) : field === "shell" || field === "mount" || field === "companion" || field === "supply" ? makeEffect("maxHP", "+", 10) : itemHelper3(timeValue, total) : makeEffect("force", "+", 18);
	}
	function itemsHelper7(timeValue, entry) {
		return [chosenHelper28(timeValue, entry[0], 0), chosenHelper28(timeValue, entry[1], 1)];
	}
	var localValue3 = new Set([
		"swiftPet",
		"swiftMech",
		"swiftSide",
		"fastAir"
	]);
	function dataObjectHelper5(timeValue, event) {
		let numericValue = 5333362;
		for (let constantValue = 0; constantValue < event.key.length; constantValue++) numericValue = Math.imul(numericValue ^ event.key.charCodeAt(constantValue), 16777619);
		numericValue ^= Math.imul(timeValue.rerolls + 1, 271363);
		let stat = event.stat, fallbackValue = event.amount || 0;
		stat && fallbackValue > 0 && (timeValue.rules === 790 ? (fallbackValue = chosenHelper25(timeValue, stat, fallbackValue, numericValue, true), stat === "rate" && (fallbackValue = chosenHelper26(timeValue, fallbackValue))) : event.key !== "bulkLife" && stat !== "rounds" && (fallbackValue = numericValueHelper(timeValue, stat, fallbackValue, numericValue)), fallbackValue = Math.min(fallbackValue, chosenHelper27(timeValue, stat)));
		let chosenValue = localValue3.has(event.key) ? (timeValue.rules === 790 ? chosenHelper25 : numericValueHelper)(timeValue, "rate", 25, numericValue ^ 4174100) : 0, localValue = event.name;
		return stat && fallbackValue !== event.amount && event.key !== "bulkLife" && (localValue = localValue.replace(/\d+/, String(fallbackValue))), {
			amount: fallbackValue,
			haste: chosenValue,
			name: localValue
		};
	}
	function chosenHelper29(timeValue, event, numericValue) {
		let fallbackValue = event.tiers?.[numericValue - 1] || event.effect, speedBonu = timeValue.speedBonus[event.key];
		if (speedBonu) return {
			name: event.name,
			detail: fallbackValue.replace("25%", speedBonu + "%")
		};
		let cardTotal = timeValue.cardTotals[event.key];
		if (cardTotal !== undefined && event.key === "bulkLife" && timeValue.rules === 790) return {
			name: event.name,
			detail: numericValue === 1 ? fallbackValue.replace("20", String(cardTotal)) : "生命上限 +" + cardTotal + " · 护甲 +" + numericValue
		};
		if (cardTotal === undefined || !event.stat || !event.amount || event.key === "bulkLife") return {
			name: event.name,
			detail: fallbackValue
		};
		let replaceResult = event.name.replace(/\s*\+?\d+[% 人]*$/, ""), chosenValue = [
			"force",
			"rate",
			"squadPower"
		].includes(event.stat) ? "%" : event.stat === "men" ? " 人" : "";
		if (replaceResult === event.name) return {
			name: event.name,
			detail: fallbackValue
		};
		let total = " +" + cardTotal + chosenValue;
		return numericValue === 1 ? {
			name: replaceResult + total,
			detail: fallbackValue.replace(String(event.amount), String(cardTotal))
		} : {
			name: replaceResult,
			detail: "累计强化" + total
		};
	}
	// 战斗模拟核心：固定步长 simStep=1/120，数值与原版逐项一致，勿改时序
	var { sin: sinFn4, cos: cosFn2, min: minFn3, max: maxFn2, abs: absFn4 } = Math, enemyBodyRadii = {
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
	}, dataObject18 = {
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
	}, colorAccent = 6483967, colorBright = 16761134, simStepAlias = simStep, UnitEntity = class UnitEntity {
		constructor(numericValue, state = handler13(), index = 795) {
			this.revision = index;
			this.fusion = new GameClass();
			this.mastery = new GameClass5();
			this.duel = new GameClass12();
			this.arts = new GameClass13();
			this.hullWins = Array(12).fill(0);
			this.rail = new GameClass11();
			this.sector = new GameClass4();
			this.steer = new SteerController();
			this.contacts = new GameClass8();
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
			this.defense = new GameClass10(1);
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
			this.late = new GameClass6();
			this.powers = new GameClass7();
			this.forms = {};
			this.deck = [];
			this.cards = [];
			this.rerolls = 0;
			this.spent = 0;
			this.credited = 0;
			this.prior = 0;
			this.purist = new GameClass2();
			this.firedGap = 0;
			this.firedSlots = 0;
			this.speedBonus = {};
			this.cardTotals = {};
			this.zapTick = -1;
			this.zapLink = new Array(128);
			this.petCasts = {};
			this.contactIndex = -1;
			this.contactCount = 0;
			this.seed = numericValue;
			this.setup = { base: { ...state.base } };
			this.level = 0;
			this.info = stageInfo(0);
			this.rng = seededRng(numericValue ^ 394);
			let base = state.base;
			this.maxHP = this.hp = 100 + 12 * base.life;
			this.rate = 100;
			this.force = 100 + 8 * base.force;
			this.rounds = 1 + base.rounds;
			this.armor = base.armor;
			this.energy = 15 + base.charge * 12;
			this.setMen(1, true);
			this.route = this.nextPlan();
			this.powers.reset(this);
			this.spawn();
		}
		get physical() {
			return this.revision >= 793 && this.round >= 9;
		}
		rank(rank) {
			return this.kit[rank] || 0;
		}
		lineup(lineup) {
			return Object.keys(this.kit).filter((lineupItem) => moduleById[lineupItem].slot === lineup);
		}
		action(action) {
			return action.slot === "gun" ? this.gunAction(action.id) : this.kit[action.id] ? "强化" : this.load[action.slot] ? action.slot === "ammo" ? "叠加" : action.slot === "troop" ? "合编" : action.slot === "suit" ? "加装" : "协同" : action.slot === "troop" ? "招募" : action.slot === "pet" ? "召唤" : action.slot === "ammo" ? "附加" : "装备";
		}
		attachKit(attachKit) {
			let { id: attachKitValue, slot: attachKitValue2 } = attachKit, negatedFlag = !this.kit[attachKitValue];
			this.kit[attachKitValue] = (this.kit[attachKitValue] || 0) + 1;
			this.gearLevel[attachKitValue2]++;
			this.load[attachKitValue2] ? negatedFlag && attachKitValue2 === "side" ? (this.sideTeam.unshift(attachKitValue), this.sideReady = this.sideTurn = 0) : negatedFlag && attachKitValue2 === "pet" && (this.revision >= 795 ? this.petTeam.push(attachKitValue) : this.petTeam.unshift(attachKitValue), this.petReady = this.petTurn = 0) : this.load[attachKitValue2] = attachKitValue;
			this.known.add(attachKitValue);
			this.revision >= 796 && attachKitValue2 === "side" && (this.assistAt[attachKitValue] = 0, this.sideReady = 0);
			this.revision >= 795 && attachKitValue2 === "pet" && (this.assistAt[attachKitValue] = 0, this.petReady = 0);
		}
		get squadRank() {
			return this.armyRank;
		}
		set squadRank(squadRank) {
			this.armyRank = squadRank;
		}
		get focus() {
			return textValueHelper(this.marks);
		}
		get trial() {
			return chosenHelper18(this.seed, this.round);
		}
		get commander() {
			return getBoss(this.round)?.name || this.info.bossName;
		}
		get rules() {
			return this.revision === 770 ? 770 : 790;
		}
		unlock(unlock) {
			if (unlock === "gun" || unlock === "life" || unlock === "support") return;
			let unlockChosenValue = unlock === "mech" ? "suit" : unlock;
			this.load[unlockChosenValue] || this.attachKit(moduleById[handler11()[unlockChosenValue]]);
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
			let nextPlanEntry = dataObjectHelper4(this.seed, this.level, this.round);
			if (this.rail.on = this.round >= 6 && this.round <= 8, this.rail.on) {
				helperFunction5(this);
				this.rail.stage(this);
				this.omenAt = 1 / 0;
				this.rail.strength = [
					4.1,
					5.8,
					7.3
				][this.round - 6];
				let nextPlanState = timeValueHelper(nextPlanEntry, this.round, this.seed, this.rail.strength), nextPlanTotal = nextPlanState.lockStops[0] + .21;
				return this.rail.nextLock = this.rail.relayAt = nextPlanTotal, helperFunction2(nextPlanState, this.round, this.seed), this.rules === 790 ? timeValueHelper2(nextPlanState, this.round) : nextPlanState;
			}
			if (this.round >= 9) {
				this.rail.stage(this);
				this.sector.set(this, nextPlanEntry);
				helperFunction2(nextPlanEntry, this.round, this.seed);
				let nextPlanState = handler19(this.round);
				for (let queue of nextPlanEntry.queue) queue.kind === "block" || queue.kind === "cache" || (queue.hp = Math.ceil(queue.hp * (1 + (nextPlanState - 1) * (queue.kind === "elite" ? 1.05 : queue.kind === "tank" ? .89 : .62))));
			}
			return this.rules === 790 ? timeValueHelper2(nextPlanEntry, this.round) : nextPlanEntry;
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
			return maxFn2(this.credited, this.prior + computedHelper2(this));
		}
		get previousZone() {
			return this.roadBlend === 1 ? this.info.zone : stageInfo(totalHelper3(this.round - 1)).zone;
		}
		get roadBlend() {
			return handler21(this) || this.round === 1 ? 1 : clamp((this.t - 1.75) / 15, 0, 1);
		}
		get roadName() {
			return handler21(this) ? items36[this.round - 6] : this.roadBlend < .22 && this.round !== 9 ? stageInfo(totalHelper3(this.round - 1)).map.name : this.info.map.name;
		}
		get live() {
			return !this.end && !this.clearedRound;
		}
		get gunChosen() {
			return this.gearLevel.gun > 1 || this.load.gun !== "rifle";
		}
		gunAction(gunAction) {
			return this.gunChosen ? gunAction === this.load.gun ? "强化" : this.modules.some((module) => module.id === gunAction) ? "增幅" : "融合" : "定型";
		}
		get gun() {
			return weaponAudioProfiles[this.load.gun];
		}
		get leader() {
			return 0;
		}
		get engagement() {
			return minFn3(handler7(this), (this.load.gun === "rail" || this.load.gun === "glacier" ? 18 : this.load.gun === "scatter" ? 13 : 15) + 2 + this.reach + (this.boss ? 5 : 0));
		}
		get supportCooldown() {
			return handler10(this.skill("refuel"));
		}
		get airInterval() {
			return maxFn2(3.9, 7.4 / (1 + .07 * this.levels.support + .18 * this.skill("wing") + this.haste("fastAir")));
		}
		get raidCost() {
			let mode = this.route.pace.mode;
			return this.round >= 20 && (mode === "surge" || mode === "summit") ? this.round >= 50 && mode === "summit" ? 4 : 3 : this.round >= 6 ? 2 : 1;
		}
		get fireLine() {
			return this.engagement + 1.08;
		}
		get reload() {
			return chosenHelper4(this, this.gun.gap, this.rate, !!this.overdrive);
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
		secondaryBonus(secondaryBonus) {
			let mark = this.marks[secondaryBonus], secondaryBonusTotal = 1 + .024 * minFn3(25, mark) + .036 * Math.sqrt(maxFn2(0, mark - 25));
			return this.mastery.strength[secondaryBonus] * secondaryBonusTotal * (this.boss && secondaryBonus !== "support" ? 1 + minFn3(.84, .053 * maxFn2(0, mark - 3)) : 1);
		}
		haste(haste) {
			return .01 * (this.speedBonus[haste] ?? this.skill(haste) * 25);
		}
		skill(skill) {
			return this.skills[skill] || 0;
		}
		heal(heal) {
			let health = this.hp, skillResult = this.skill("reservoir");
			if (skillResult && this.hp + heal > this.maxHP) {
				this.excessHeal += Math.ceil(this.hp + heal - this.maxHP);
				let healChosenValue = skillResult === 3 ? 16 : skillResult === 2 ? 24 : 36;
				this.excessHeal >= healChosenValue && (this.addArmor(Math.floor(this.excessHeal / healChosenValue)), this.excessHeal %= healChosenValue, skillResult === 3 && this.powers.spill(this));
			}
			this.hp = minFn3(this.maxHP, this.hp + Math.ceil(heal));
			this.hp > health && this.fx("heal", this.x, 0, .88, this.hp - health, 4784020);
		}
		predictLevel(predictLevel, predictLevel2) {
			return maxFn2(this.levels[predictLevel], handler14(this.marks[predictLevel] + predictLevel2));
		}
		invest(invest, invest2, invest3) {
			this.rules === 770 && this.rail.on && this.rail.reward(this, invest, invest2 === 4 ? 2 : 1);
			let level = this.levels[invest], localValue = this.powers.active.length;
			this.marks[invest] += invest2;
			this.trail.push(invest);
			this.round === 5 && invest2 === 1 && (this.assaultChain = this.assaultLine === invest ? this.assaultChain + 1 : 1, this.assaultLine = invest, this.assaultChain === 3 && this.breachRank < 4 && (this.assaultChain = 0, this.breachRank++, this.overdrive = maxFn2(this.overdrive, 2.6), invest === "troop" && (this.recruit(4), this.addArmor(1)), this.fx("rank", this.x, 1, 1.6, 1, 6750193, "破阵 " + this.breachRank + "/4 · 对重装增伤")));
			this.trail.length > 16 && this.trail.shift();
			let maxFn2Result = this.levels[invest] = maxFn2(level, handler14(this.marks[invest]));
			return this.mastery.update(this.marks), level || this.unlock(invest), invest3 && !this.forms[invest] && (this.forms[invest] = invest3), this.powers.changed(this), localValue < this.powers.active.length && (this.stats.linksFound += this.powers.active.length - localValue), maxFn2Result > level;
		}
		signal(signal, signal2, signal3, signal4 = 1, signal5 = "", signal6 = false, signal7 = 0, signal8 = "") {
			this.pulseRise = signal7;
			this.pulseItem = signal8;
			this.pulseDeadline = this.elapsed + 3.5;
			let moduleById2 = moduleById[signal8];
			this.pulseTint = signal7 > 0 ? 16764738 : signal2 === "ammo" ? ammoTintColors[signal8] : signal === "gun" ? weaponAudioProfiles[signal8]?.tint ?? this.gun.tint : signal2 === "armor" ? 6482431 : moduleById2 && moduleById2.tag !== "none" ? parseInt(tagInfo[moduleById2.tag][1].slice(1), 16) : parseInt(buildSlotInfo[signal].color.slice(1), 16);
			this.pulseType = signal;
			this.pulseField = signal2;
			this.pulseTime = 1.18;
			this.pulseSide = this.x < 0 ? -1 : 1;
			this.events.push({
				k: "growth",
				x: this.x,
				d: 0,
				y: 1.44,
				n: signal4,
				color: this.pulseTint,
				text: signal3,
				caption: signal5 || signal3,
				peak: signal6 || signal7 > 0
			});
			signal === "gun" && (this.squads[0].cool = 0);
			signal === "side" && (this.sideTime = 0);
			signal === "pet" && (this.petTime = 0);
			signal === "mech" && (this.mechTime = .09);
			signal === "support" && this.levels.support === 1 && (this.airTime = minFn3(this.airTime, 1.1));
		}
		recruit(recruit, recruit2 = false) {
			if (!this.levels.troop || recruit <= 0) return;
			this.rankXP += recruit;
			let recruitComputedValue = Math.floor(this.rankXP / 12);
			this.rankXP %= 12;
			this.armyRank += recruitComputedValue;
			this.setMen(1 + minFn3(statCaps.men, this.soldiers + recruit), recruit2);
			recruitComputedValue && !recruit2 && this.powers.onRank(this);
			recruitComputedValue && !recruit2 && this.fx("growth", this.x, 0, 1.8, recruitComputedValue, 5502207, "squadRank");
		}
		forecast(forecast) {
			let forecastChosenValue = forecast.field === "men" ? this.soldiers : this[forecast.field], forecastChosenValue2 = forecast.op === "+" ? forecastChosenValue + forecast.n : forecast.op === "×" ? forecastChosenValue * forecast.n : 0, forecastChosenValue3 = forecast.field === "men" ? maxFn2(0, forecastChosenValue2 - forecastChosenValue) : 0;
			return {
				before: forecastChosenValue,
				after: forecast.field === "men" && this.skill("oath") >= 3 && isPenaltyEffect(forecast) ? forecastChosenValue : forecast.field === "hp" ? minFn3(this.maxHP, forecastChosenValue + forecast.n) : clampedHelper(forecastChosenValue, forecast, statCapFor(this, forecast.field)),
				gain: forecastChosenValue3,
				rise: Math.floor((this.rankXP + forecastChosenValue3) / 12)
			};
		}
		gateText(gateText) {
			return "slot" in gateText ? gateText.name : effectLabel(gateText);
		}
		choose(choose) {
			return this.x < 0 ? choose.left : choose.right;
		}
		fx(entry, state, index, radius, count = 1, alphaValue = colorAccent, options = "", lengthValue) {
			this.events.push({
				k: entry,
				x: state,
				d: index,
				y: radius,
				n: count,
				color: alphaValue,
				text: options,
				reaction: lengthValue
			});
		}
		line(line, line2, line3, line4, line5, line6, line7 = 1) {
			if (line === "zap" && line6 === 12157439 && this.shots.length > 280) {
				this.zapTick !== this.elapsed && (this.zapTick = this.elapsed, this.zapLink.fill(undefined));
				let lineComputedValue = line5.id & 127, zapLink = this.zapLink[lineComputedValue];
				if (zapLink && zapLink.x === line2 && zapLink.d === line3 && zapLink.y === line4 && zapLink.tx === line5.x && zapLink.td === line5.d && zapLink.ty === line5.y) return;
				this.zapLink[lineComputedValue] = {
					k: line,
					x: line2,
					d: line3,
					y: line4,
					n: line7,
					color: line6,
					text: "",
					tx: line5.x,
					td: line5.d,
					ty: line5.y
				};
				this.events.push(this.zapLink[lineComputedValue]);
				return;
			}
			this.events.push({
				k: line,
				x: line2,
				d: line3,
				y: line4,
				n: line7,
				color: line6,
				text: "",
				tx: line5.x,
				td: line5.d,
				ty: line5.y
			});
		}
		setMen(localValue, localValue2 = false) {
			localValue = clamp(Math.floor(localValue), 1, statCaps.men + 1);
			let menIndex = this.men;
			for (; this.men < localValue;) {
				let radius = this.men, steerSquadResult = steerSquad(radius, this.x, this.t);
				this.squads.push(steerSquadResult);
				moveEnemy(steerSquadResult, radius, localValue, this.x, 0, simStepAlias, true, this.wingLine ? 0 : -1);
				!localValue2 && radius - menIndex < 18 && this.fx("deploy", steerSquadResult.x, -steerSquadResult.z, .15, 1, colorAccent);
			}
			if (!localValue2 && localValue > menIndex && (this.stats.reinforced += localValue - menIndex), localValue < menIndex) {
				for (let radius = localValue; radius < minFn3(menIndex, localValue + 10); radius++) {
					let squad = this.squads[radius];
					this.fx("deploy", squad.x, -squad.z, .12, -1, 16737052);
				}
				this.squads.length = localValue;
			}
			localValue2 && this.squads.forEach((squad, menIndex) => moveEnemy(squad, menIndex, localValue, this.x, 0, simStepAlias, true, this.wingLine ? 0 : -1));
		}
		charge(charge) {
			let energy = this.energy;
			this.energy = minFn3(100, this.energy + charge * (1 + .051 * this.levels.support + .09 * this.skill("boost") + .03 * this.supply));
			energy < 100 && this.energy === 100 && !this.surgeCD && this.fx("charge", this.x, 0, 2, 1, colorBright, "支援就绪");
		}
		addArmor(armor) {
			this.armor = minFn3(6, this.armor + armor);
		}
		slotPower(slotPower) {
			let maxFn2Result = maxFn2(0, this.gearLevel[slotPower] - 1);
			return slotPower === "ammo" ? 1 + .075 * Math.sqrt(maxFn2Result) : slotPower === "pet" || slotPower === "side" || slotPower === "suit" ? 1 + .15 * minFn3(4, maxFn2Result) + .082 * Math.sqrt(maxFn2(0, maxFn2Result - 4)) : 1 + .26 * minFn3(4, maxFn2Result) + .15 * Math.sqrt(maxFn2(0, maxFn2Result - 4));
		}
		recalc(recalc) {
			this.fusion.refresh(this, recalc);
			this.teams = this.lineup("troop").map((recalcItem) => moduleById[recalcItem].index + 1);
			let lineupResult = this.lineup("ammo");
			this.ammoLights = lineupResult.map((recalcItem) => ammoTintColors[recalcItem]);
			this.revision >= 796 && (this.gunCopies = chosenHelper(this, this.load.gun), this.fireSpeed = hpGrowth(this.rank("gunner")), this.eliteDamage = dmgGrowth(this.rank("ranger")), this.critScale = 2 + .4 * growthCurve(this.rank("core")), this.shellTime = speedGrowth(this.rank("sapper")), this.ammoBoost = 1 + .042 * lineupResult.reduce((accumulator, recalcItem) => accumulator + growthCurve(this.rank(recalcItem)), 0));
			this.ammoMix = 0;
			for (let recalcItem of lineupResult) this.ammoMix |= minFn3(3, this.kit[recalcItem]) << 2 * moduleById[recalcItem].index;
			let recalcDataObject = {
				heat: 0,
				volt: 0,
				frost: 0,
				swarm: 0,
				none: 0
			};
			for (let slotKey of slotKeys) {
				let localValue = new Set();
				if (this.load[slotKey] && localValue.add(moduleById[this.load[slotKey]].tag), slotKey === "gun" && this.revision >= 796) for (let module of this.modules) localValue.add(moduleById[module.id].tag);
				for (let recalcItem of this.lineup(slotKey)) localValue.add(moduleById[recalcItem].tag);
				for (let recalcItem of localValue) recalcDataObject[recalcItem]++;
			}
			for (let recalcItem of [
				"heat",
				"volt",
				"frost",
				"swarm"
			]) this.synergies[recalcItem] < 2 && recalcDataObject[recalcItem] >= 2 && this.fx("rank", this.x, 0, 2.8, recalcDataObject[recalcItem], parseInt(tagInfo[recalcItem][1].slice(1), 16), tagInfo[recalcItem][0] + "联动");
			this.synergies = recalcDataObject;
		}
		spawn() {
			if (this.rail.on && this.round === 7 && this.rail.deck < 1) return;
			let queue = this.route.queue;
			for (this.round >= 6 && this.t < this.route.bossAt && this.encounters(); this.next < queue.length && queue[this.next].t <= this.t;) {
				let spawnItem = queue[this.next++];
				if (this.boss && (this.physical || this.revision >= 792 && this.round >= 10 && spawnItem.kind === "block") || spawnItem.drop && this.enemies.length >= 76 && spawnItem.kind !== "elite") continue;
				let radius = this.bot(spawnItem);
				(spawnItem.trait === 23 || spawnItem.trait === 24) && (radius.x = radius.px = spawnItem.phase * 7.68, radius.y = -2.85);
				this.enemies.push(radius);
			}
			let gate = this.route.gates[this.passed];
			if (!this.gate && gate && gate.time - this.t < 3.35) {
				let spawnIndex = itemsHelper7(this, this.rules === 770 && this.rail.on ? chosenHelper21(this) : chosenHelper17(this)), [spawnChosenValue, spawnChosenValue2] = this.rules === 790 ? entryHelper(this, this.purist.pair(this, spawnIndex)) : spawnIndex;
				this.gate = {
					time: gate.time,
					d: (gate.time - this.t) * this.route.scroll,
					left: spawnChosenValue,
					right: spawnChosenValue2,
					broken: [false, false],
					power: [0, 0],
					amber: this.info.tier > 0 && this.passed % 5 === 4
				};
			}
		}
		encounters() {
			let encountersTimeValue = this.t, incident = this.incident;
			if (incident) {
				if (incident.kind >= 11) {
					this.sector.step(this, incident);
					return;
				}
				if (incident.kind >= 7) {
					this.late.task(this, incident);
					return;
				}
				if ((incident.kind === 3 || incident.kind === 6) && incident.end - encountersTimeValue <= 1.45 && encountersTimeValue <= incident.end && absFn4(this.x - incident.x) < numericValue3) if (this.late.arm(6, encountersTimeValue), this.charge(32), this.overdrive = maxFn2(this.overdrive, 2.2), incident.left) this.incident = {
					...incident,
					x: -incident.x,
					left: incident.left - 1,
					time: encountersTimeValue,
					end: encountersTimeValue + 2.25
				}, this.fx("loot", incident.x, 1, 1, 1, colorBright, "接力成功 · 换边");
				else {
					let encountersConditionFlag = incident.kind === 6;
					this.heal(Math.ceil(this.maxHP * (encountersConditionFlag ? .18 : .12)));
					this.charge(16);
					encountersConditionFlag && this.addArmor(2);
					this.overdrive = maxFn2(this.overdrive, encountersConditionFlag ? 5.5 : 3);
					this.fx("loot", incident.x, 1, 1, 1, colorBright, encountersConditionFlag ? "接力完成 · 护甲 + 超频" : "空投回收 · 超频");
					this.incident = undefined;
				}
				else encountersTimeValue >= incident.end && (this.incident = undefined);
				return;
			}
			let incident2 = this.route.incidents[this.incidentIndex];
			if (!incident2 || encountersTimeValue < incident2.time) return;
			if (encountersTimeValue > incident2.end - (incident2.kind === 6 ? 1.4 : 2.85)) {
				this.incidentIndex++;
				return;
			}
			if (this.warning) return;
			if (this.incidentIndex++, incident2.kind >= 11) {
				this.incident = incident2;
				this.sector.start(this, incident2);
				this.fx("rank", incident2.x, 5, .96, 1, 5500671, this.sector.title);
				return;
			}
			this.incident = this.late.incident(this, incident2);
			let kind = this.incident.kind;
			if (this.fx("rank", incident2.x, 14, 1, 1, kind === 3 ? colorBright : 16748866, "遭遇 · " + (kind >= 7 ? items29[kind - 7] : items31[kind])), kind >= 3) return;
			let encountersChosenValue = this.rail.on ? Math.round((kind === 2 ? 1030 : 1830) * (1 + .33 * (this.round - 6) + this.progress)) : Math.ceil(totalHelper2(this.round) * this.route.pace.unit * (kind === 2 ? 735 : 1410));
			for (let encountersNumericValue = 0; encountersNumericValue < (kind === 2 ? 2 : 1); encountersNumericValue++) {
				let options = this.bot({
					kind: "elite",
					x: encountersNumericValue ? -incident2.x : incident2.x,
					d: 23 - encountersNumericValue * 1.5,
					t: 0,
					speed: 0,
					hp: encountersChosenValue,
					trait: kind === 0 ? 20 : kind === 1 ? 18 : 17,
					phase: encountersNumericValue ? Math.PI : 0,
					pattern: 0,
					aggressive: false
				});
				options.officer = kind + 1;
				options.nextPulse = kind === 1 ? 1.14 : 2.18 + encountersNumericValue * .71;
				this.enemies.push(options);
			}
		}
		lieutenant(lieutenant) {
			let officer = lieutenant.officer, lieutenantTotal = lieutenant.age * (officer === 3 ? 1.88 : 1.28) + lieutenant.phase, lieutenantDifference = 1 - clamp(lieutenant.age / 1.06, 0, 1);
			if (lieutenant.d = 13.7 + 8.8 * lieutenantDifference ** 2 + 1.1 * cosFn2(lieutenantTotal), lieutenant.y = officer === 2 ? 2.12 + sinFn4(lieutenantTotal) * .46 : 1.34, lieutenant.x = officer === 2 ? lieutenant.base * cosFn2(lieutenant.age * .91) : lieutenant.base + sinFn4(lieutenantTotal) * (officer === 1 ? .47 : 1.18), lieutenant.dx = (lieutenant.x - lieutenant.px) / simStepAlias, lieutenant.age >= .53 && lieutenant.mark < numericValue2 && absFn4(this.x - lieutenant.x) < 1.76 && (lieutenant.mark += simStepAlias, lieutenant.mark >= numericValue2 && (lieutenant.mark = numericValue2, this.charge(12), this.fx("shock", lieutenant.x, lieutenant.d, lieutenant.y, 2.46, colorAccent), this.hit(lieutenant, lieutenant.max * .19, false))), !(lieutenant.hp <= 0)) {
				if (!this.incident || this.t >= this.incident.end) {
					if (!this.warning) {
						let lieutenantItems = [clamp(this.x, -4.55, 4.55)], lieutenantConstantValue = 1.85, lieutenantConstantValue2 = 1.74;
						this.hazards.length = 0;
						this.warning = {
							spots: lieutenantItems,
							radius: lieutenantConstantValue,
							time: lieutenantConstantValue2,
							ttl: lieutenantConstantValue2,
							heavy: true,
							power: 5,
							safe: bestLaneSpot(lieutenantItems, lieutenantConstantValue, this.x),
							label: "撤退反击"
						};
						this.fx("alarm", this.x, 0, 2, 1, 16742213, "撤退反击");
					}
					lieutenant.hp = 0;
					return;
				}
				lieutenant.age >= lieutenant.nextPulse && (lieutenant.nextPulse += officer === 2 ? 1.43 : 2.6, officer === 2 ? this.spawnPair(lieutenant, "drone") : this.hazards.length < 5 && this.fireThreat(lieutenant, officer === 1 ? 3 : 1));
			}
		}
		railEnemy(railEnemy, railEnemy2, railEnemy3, railEnemy4) {
			!railEnemy && this.rules === 790 && (railEnemy3 += Math.max(5, this.engagement + 6 - 20), railEnemy4 = Math.ceil(railEnemy4 * 2.1));
			let count = this.bot({
				trait: railEnemy,
				x: railEnemy2,
				d: railEnemy3,
				hp: railEnemy4,
				t: this.t,
				kind: railEnemy ? "elite" : "grunt",
				speed: railEnemy ? 0 : 5.4,
				pattern: 0,
				phase: Math.sign(railEnemy2),
				aggressive: false
			});
			railEnemy >= 23 && (count.x = count.px = count.phase * 7.68, count.y = -2.85);
			this.enemies.push(count);
		}
		bot(entry) {
			let fallbackValue = entry.kind === "elite" || entry.kind === "boss";
			return {
				officer: 0,
				mark: 0,
				drop: !!entry.drop,
				kind: entry.kind,
				trait: entry.trait || 0,
				nextPulse: 1.33,
				id: ++this.serial,
				x: entry.x,
				px: entry.x,
				base: entry.x,
				d: entry.d,
				pd: entry.d,
				dx: 0,
				y: dataObject18[entry.kind],
				speed: entry.speed,
				age: 0,
				max: entry.hp,
				hp: entry.hp,
				r: enemyBodyRadii[entry.kind],
				hit: 0,
				move: entry.pattern,
				burn: 0,
				cold: 0,
				fire: entry.aggressive ? 1 : 0,
				phase: entry.phase,
				elite: fallbackValue
			};
		}
		upgrade(upgrade) {
			this.history.push(effectDetail(upgrade));
			let slotGroupResult = slotGroup(upgrade);
			this.rules === 790 && this.purist.select(this, slotGroupResult, !isPenaltyEffect(upgrade));
			let upgradeChosenValue = "slot" in upgrade ? chosenHelper3(this, upgrade) : undefined, upgradeChosenValue2 = "slot" in upgrade ? this.action(upgrade) : "", armyRank = this.armyRank, soldiers = this.soldiers;
			"slot" in upgrade && upgrade.slot !== "gun" && this.attachKit(upgrade);
			let upgradeChosenValue3 = !isPenaltyEffect(upgrade) && this.invest(slotGroupResult, 1) && (this.levels[slotGroupResult] === 3 || this.levels[slotGroupResult] === 8 && this.forms[slotGroupResult]) ? chosenHelper11(this.levels, this.forms, slotGroupResult) : "";
			if ("slot" in upgrade) {
				let upgradeConditionFlag = this.load[upgrade.slot] === upgrade.id, factor;
				if (upgrade.slot === "gun") {
					if (!this.gunChosen) this.load.gun = upgrade.id;
					else if (!upgradeConditionFlag) {
						let foundItem = this.modules.find((module) => module.id === upgrade.id);
						foundItem ? (foundItem.rank++, foundItem.next = this.volley) : this.modules.push({
							id: upgrade.id,
							rank: 1,
							next: this.volley
						});
					}
					this.gearLevel.gun++;
					factor = upgradeChosenValue2 + "·" + upgrade.name + (this.revision >= 796 ? " Lv." + chosenHelper(this, upgrade.id) : "  主枪 " + this.gearLevel.gun + " 阶");
				} else upgrade.slot === "troop" && this.recruit(5), upgrade.slot === "suit" && this.addArmor(upgrade.id === "plate" ? 2 : 1), factor = upgradeChosenValue2 + "·" + upgrade.name + " Lv." + this.rank(upgrade.id) + (upgrade.slot === "troop" ? soldiers === statCaps.men ? " · 训练 +5" : "  +" + (this.soldiers - soldiers) + " 人" : "");
				this.known.add(upgrade.id);
				let upgradeDifference = this.armyRank - armyRank;
				upgradeDifference && (factor += " · 晋阶 +" + upgradeDifference);
				this.signal(slotGroupResult, upgrade.slot, upgrade.id, 1, upgradeChosenValue || (upgradeChosenValue3 ? factor + " · " + upgradeChosenValue3 : factor), !!upgradeChosenValue || !!upgradeChosenValue3, upgradeDifference, upgrade.id);
			} else {
				let { before: forecastResult, after: forecastResult2, gain: forecastResult3, rise: forecastResult4 } = this.forecast(upgrade);
				if (upgrade.field === "men" ? forecastResult3 ? this.recruit(forecastResult3) : this.setMen(forecastResult2 + 1) : upgrade.field === "hp" ? this.heal(upgrade.n) : (this[upgrade.field] = forecastResult2, upgrade.field === "maxHP" && this.heal(forecastResult2 - forecastResult), upgrade.field === "supply" && this.charge(34), upgrade.field === "squadRank" && this.recruit(2)), isPenaltyEffect(upgrade) && upgrade.field === "men" && this.skill("oath") >= 3) this.formationPulse = .56, this.fx("guard", this.x, 0, .67, 1, colorBright, "不灭军团");
				else if (isPenaltyEffect(upgrade)) this.fx("loss", this.x, 0, .93, 1, 16734010, effectDetail(upgrade), "penalty");
				else {
					let field = upgrade.field, upgradeDifference = forecastResult2 - forecastResult, upgradeDifference2 = this.armyRank - armyRank, upgradeChosenValue = field === "men" && forecastResult === statCaps.men && forecastResult3 ? (upgrade.op === "×" ? "满编 ×" + upgrade.n : "训练 +" + forecastResult3) + (upgradeDifference2 ? " · 全军 +" + upgradeDifference2 + " 阶" : " · " + this.rankXP + "/12") : field === "squadRank" ? "全军晋阶 +" + upgradeDifference2 + " · " + this.armyRank + " 阶" : field === "men" && upgrade.op === "×" ? "士兵 ×" + upgrade.n + "  ·  " + forecastResult2 + " 人" : field === "hp" ? "生命 +" + upgradeDifference : fieldNames[field] + " +" + upgradeDifference + ([
						"rate",
						"force",
						"squadPower"
					].includes(field) ? "%" : "");
					this.signal(slotGroupResult, field, field, forecastResult3 || upgradeDifference, upgradeChosenValue3 ? upgradeChosenValue + " · " + upgradeChosenValue3 : upgradeChosenValue, !!upgradeChosenValue3 || forecastResult4 > 0 || field === "squadRank", upgradeDifference2);
				}
			}
			this.recalc("slot" in upgrade ? upgrade.id : undefined);
		}
		gateStep() {
			let gate = this.gate;
			if (!gate) return;
			gate.d = maxFn2(0, gate.time - this.t) * this.route.scroll;
			let gateStepChosenValue = this.x < 0 ? 0 : 1, gateStepChosenValue2 = gateStepChosenValue ? "right" : "left", absFn4Result = absFn4(absFn4(this.x) - 3.14);
			if (isPenaltyEffect(gate[gateStepChosenValue2]) && absFn4Result <= 1.66 && gate.d < 26.68) {
				let gateStepTotal = 1.12 + this.info.tier * .096;
				gate.power[gateStepChosenValue] = minFn3(1, gate.power[gateStepChosenValue] + simStepAlias / gateStepTotal);
				gate.power[gateStepChosenValue] === 1 && (gate.broken[gateStepChosenValue] = true, gate[gateStepChosenValue2] = invertEffect(gate[gateStepChosenValue2]), this.repairs++, this.fx("repair", gateStepChosenValue ? 3.15 : -3.15, gate.d, 1.8, 1, 16765505, "红门逆转"));
			}
			if (gate.d > 1e-6) return;
			if (this.upgrade(gate[gateStepChosenValue2]), this.passed++, !isPenaltyEffect(gate[gateStepChosenValue2]) && this.round === 1 && this.passed <= 3 && (this.overdrive = maxFn2(this.overdrive, this.passed === 1 ? 5.4 : 3.7), this.charge(9)), absFn4Result < .89) {
				this.score += 100;
				this.perfect++;
				this.charge(7);
				this.late.arm(2, this.t);
				!this.levels.troop && this.levels.gun >= 5 && ++this.loneMarks >= (this.levels.gun >= 8 ? 4 : 6) && (this.loneMarks = 0, this.addArmor(1), this.fx("guard", this.x, 0, .61, 1, colorAccent, "独行护甲"));
				let mastery = this.mastery, slotGroupResult = slotGroup(gate[gateStepChosenValue2]);
				this.round >= 6 && !isPenaltyEffect(gate[gateStepChosenValue2]) && mastery.concentration > .68 && mastery.rank[mastery.main] >= 3 && (slotGroupResult === mastery.main || slotGroupResult === mastery.sub) && (this.soldiers && (mastery.main === "troop" || mastery.sub === "troop") || mastery.main === "side") && ++this.precisionKits >= 3 && (this.precisionKits = 0, this.heal(Math.ceil(Math.min(54, .085 * this.maxHP + 4))), this.addArmor(1), this.fx("guard", this.x, 0, 1, 1, 7143392, "精准补给"));
				this.fx("perfect", this.x, 0, 1.4, 1, colorBright, "精准 +100");
			}
			this.powers.onGate(this, absFn4Result < .89);
			let trial = this.trial;
			absFn4Result < .89 && (this.hiddenGear & 1 && this.heal(3), trial >= 0 && this.passed >= 4 && this.passed <= 8 && ++this.trialHits === 3 && (this.hiddenGear |= 1 << trial, this.coreCount += 2, this.charge(24), this.fx("rank", this.x, 0, 1.2, 1, colorBright, items21[trial] + " · 免费换牌")));
			this.round > 30 && this.passed % 5 === 0 && !this.coreDrop && (this.coreX = this.x < 0 ? 3.92 : -3.92, this.coreDrop = 2.16, this.stats.coreDrops++);
			gate.amber && (this.rules === 770 && (this.force = minFn3(statCaps.force, this.force + 20)), this.charge(12));
			this.passed % 2 === 0 && this.levels.troop && this.recruit(2 * this.skill("rescue") + (this.kit.medic ? handler(this.kit.medic) : 0));
			this.kit.aegis && this.passed % 2 === 0 && this.addArmor(this.revision >= 796 ? handler2(this.kit.aegis) : 1);
			this.kit.warden && this.passed % 3 === 0 && this.addArmor(1);
			this.gate = undefined;
		}
		hurt(hurt, hurt2, hurt3 = false, hurt4 = false, hurt5 = false, hurt6 = false, hurt7 = "受击", hurt8 = "collision") {
			if (this.invincible > 0 || !this.live) return;
			this.invincible = maxFn2(this.invincible, .74);
			this.combo = 0;
			this.dodgeChain = 0;
			this.chainTime = 0;
			this.hits++;
			this.charge(5);
			let hurtConditionFlag = this.armor > 0;
			if (hurtConditionFlag) {
				if (this.late.arm(7, this.t), this.shieldsSpent++, this.armor = maxFn2(0, this.armor - (hurt3 && !hurt4 ? this.raidCost : 1)), this.stats.armor++, hurt5 || this.fx("guard", this.x, 0, .94, 2, colorAccent, "护甲抵挡", this.armor ? "guarded" : "depleted"), this.powers.onHit(this, true, false), this.kit.hive) {
					let hurtChosenValue = this.revision >= 796 ? handler3(this.kit.hive) : 2;
					this.levels.troop ? this.recruit(hurtChosenValue) : this.charge(9 * hurtChosenValue);
				}
				if (this.kit.reactor && this.shock(this.x, 1.7, 10, (37 + 9 * this.gearLevel.suit) * (this.revision >= 796 ? 1 + .5 * growthCurve(this.kit.reactor) : 1)), !hurt5) return;
			}
			let hurtFallbackValue = !hurt3 && this.soldiers > 0, hurtComputedValue2 = Math.round((9 + hurt * 4.03) * (1 + minFn3(.75, (this.round - 1) * .075) + maxFn2(0, this.round - 11) * .108));
			if (!hurt4 && this.round <= 2 && (hurtComputedValue2 = Math.round(hurtComputedValue2 * (this.round === 1 ? .84 : .9))), hurtFallbackValue) {
				let minFn3Result = minFn3(this.soldiers, maxFn2(1, hurt - (this.revision >= 796 ? supportCount(this.rank("veteran")) : this.kit.veteran ? 2 : 0) - this.skill("bastion"))), skillResult = this.skill("oath"), hurtChosenValue = this.revision >= 791 && this.purist.active === "troop" ? 2 : 1, hurtChosenValue2 = skillResult >= 3 ? 0 : this.debt + minFn3Result / (skillResult === 2 ? 4 : skillResult === 1 ? 2 : 1) / hurtChosenValue, hurtComputedValue = Math.floor(hurtChosenValue2);
				this.debt = hurtChosenValue2 - hurtComputedValue;
				hurtComputedValue < minFn3Result && (this.stats.protected += minFn3Result - hurtComputedValue, this.formationPulse = .56);
				this.lost += hurtComputedValue;
				this.setMen(this.men - hurtComputedValue);
				hurtComputedValue2 = Math.ceil(hurtComputedValue2 * .52);
			}
			if (hurt5) {
				let hurtChosenValue = this.round === 2 ? .156 : .201 + .013 * minFn3(1, (this.round - 3) / 7) + .025 * minFn3(1, this.round / 35), hurtTotal = 18 + 3 * minFn3(6, this.round - 3);
				hurtComputedValue2 = Math.ceil(maxFn2(hurtTotal, this.maxHP * hurtChosenValue) * (hurtConditionFlag ? .7 - (this.revision >= 796 ? .14 * growthCurve(this.rank("plate")) : 0) : 1) * (1 + .64 * this.fractures));
				this.fractures = minFn3(5, this.fractures + 1);
			}
			let maxFn2Result = maxFn2(1, Math.round(hurtComputedValue2 * (1 - minFn3(.46, minFn3(.4, this.skill("rind") * .1) + minFn3(.21, maxFn2(0, this.levels.life - 1) * .05))))), hurtFallbackValue2 = this.round >= 6 && hurt5, hurtChosenValue = hurt6 ? this.round === 6 ? .233 : this.round < 9 ? .27 : .331 : this.round < 8 ? .17 : .215, hurtChosenValue2 = hurtFallbackValue2 ? Math.ceil(this.maxHP * hurtChosenValue * (hurtConditionFlag ? .84 - (this.revision >= 796 ? .14 * growthCurve(this.rank("plate")) : 0) : 1) * (1 + .38 * maxFn2(0, this.fractures - 1))) : 0, minFn3Result = minFn3(maxFn2(hurtChosenValue2, maxFn2Result), Math.ceil(this.maxHP * .8)), hurtChosenValue3 = handler21(this) ? minFn3(this.hp, maxFn2(1, Math.ceil(minFn3Result * .91))) : minFn3(this.hp, minFn3Result);
			this.hp -= hurtChosenValue3;
			this.stats.damage += hurtChosenValue3;
			let hurtDataObject = {
				k: "loss",
				x: this.x,
				d: 0,
				y: .93,
				n: hurtChosenValue3,
				color: 16734010,
				caption: hurt7,
				text: "−" + hurtChosenValue3 + (hurt5 ? " 破甲 ×" + this.fractures : ""),
				reaction: hurt5 ? hurtConditionFlag ? "pierced" : "heavy" : hurt8,
				low: this.hp <= this.maxHP * .3 && this.hp + hurtChosenValue3 > this.maxHP * .3
			};
			if (this.events.push(hurtDataObject), !this.hp && !this.revived && this.skill("glowwing")) {
				hurtDataObject.reaction = "revive";
				this.revived = true;
				this.stats.revivals++;
				let skillResult = this.skill("glowwing");
				this.heal(this.maxHP * [
					0,
					.15,
					.25,
					.4
				][skillResult]);
				skillResult >= 2 && this.intercept(1 / 0, undefined, true);
				skillResult >= 3 && this.addArmor(3);
				this.invincible = 1.64;
				this.signal("pet", "glowwing", "不死鸟");
			}
			if (!this.hp) {
				hurtDataObject.reaction = "down";
				this.end = "lost";
				this.reason = hurt2;
				this.fx("finish", this.x, 0, 0, 0, 16728625, hurt2);
				return;
			}
			hurtConditionFlag || this.powers.onHit(this, false, hurtFallbackValue);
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
		shock(shock, shock2, shock3, shock4, shock5, shock6 = false) {
			let shockProduct = shock3 * shock3;
			this.stats.explosions++;
			for (let enemy of this.enemies) enemy.hp <= 0 || enemy === shock5 || enemy.kind === "block" || (enemy.x - shock) ** 2 + (enemy.d - shock2) ** 2 <= shockProduct && this.hit(enemy, shock4, shock6);
			this.boss && this.boss !== shock5 && absFn4(this.boss.d - shock2) < shock3 + 1 && absFn4(this.boss.x - shock) < shock3 + 1.4 && this.hit(this.boss, shock4);
		}
		hit(entry, numericValue, index = true, radius, count = false, alphaValue = false) {
			if (entry.hp <= 0 || entry.kind === "block" || entry.pd <= 0 || !this.live) return;
			if (this.rail.on) {
				if (this.round === 8 && this.nodes && (entry.kind === "node" || entry.kind === "boss") && !this.rail.ram || entry.trait === 21 && (this.rail.unlock < 1 || absFn4(this.x - entry.x) > 1.75) || entry.trait === 23 && entry.age < numericValue9 + .15 || entry.trait === 24 && entry.age < numericValue10) return;
				if (entry.trait === 24) {
					if (absFn4(entry.base - this.x) > 1.95) return;
					numericValue *= 1.65;
				}
			}
			if ((entry.kind === "boss" || entry.kind === "node") && (this.bossGuard > 0 || this.warning?.weapon?.ward || this.warning?.art && !this.warning.art.open)) return;
			if (entry.kind === "boss" && this.nodes) {
				let lengthValue;
				for (let enemy of this.enemies) enemy.kind === "node" && enemy.hp > 0 && (!lengthValue || absFn4(enemy.x - this.x) < absFn4(lengthValue.x - this.x)) && (lengthValue = enemy);
				if (lengthValue) {
					this.hit(lengthValue, .256 * numericValue, false, radius, count);
					return;
				}
			}
			if (entry.officer >= 4) {
				if (this.bossGuard > 0) return;
				numericValue *= absFn4(this.x - entry.x) < 1.82 ? 1.72 : .46;
			} else if (entry.officer) {
				if (entry.mark < numericValue2) return;
				numericValue *= 1.72;
			}
			if (entry.drop && entry.age < numericValue6 && (numericValue *= .048), entry.trait === 1 && absFn4(entry.x - this.x) < 1.7 && (numericValue *= .49), entry.trait >= 11 && entry.d > 21.5 && (numericValue *= .09), entry.trait === 12 && absFn4(this.x - entry.x) < 1.2 && entry.cold === 0 && (numericValue *= .42), entry.trait === 17 && entry.age < .8 && (numericValue *= .55), entry.kind === "node" && (numericValue *= absFn4(this.x - entry.x) < 1.82 ? 1.47 : .36), this.round === 5 && entry.kind !== "cache") {
				let item = [
					1,
					1.39,
					2.14,
					3.67,
					14.2
				][this.breachRank];
				numericValue *= item;
			}
			if (this.sector.fork.reward === 1 && (entry.elite || entry.kind === "node") && (numericValue *= 1.25), entry.kind === "boss" && this.breach > 0 && (numericValue *= 1.25), entry.brittle && entry.brittle > this.elapsed && (numericValue *= 1.2), entry.cold > 0 && (numericValue *= (this.synergies.frost >= 2 ? 1.33 : 1.17) * (1 + .3 * this.skill("fang"))), entry.elite && this.kit.ranger && this.soldiers && (numericValue *= this.eliteDamage), entry.kind === "boss" && this.round >= 9) {
				let fallbackValue = this.revision >= 791 && this.purist.active, fallbackValue2 = fallbackValue === "gun" && radius?.src === 0 || fallbackValue === "troop" && radius?.src === 3, absorbResult = this.duel.absorb(this.round, numericValue, entry.max, fallbackValue2 ? this.purist.multiplier : 1);
				numericValue = alphaValue ? maxFn2(absorbResult, minFn3(numericValue, entry.max * .032)) : absorbResult;
			}
			if (entry.hp = Math.max(0, entry.hp - numericValue), numericValue > 0 && (entry.hit < .012 || count && entry.hit < .033)) {
				let fallbackValue = entry.kind === "node" || entry.cold > 0, chosenValue = fallbackValue ? "glass" : entry.elite ? "heavy" : entry.kind === "guard" || entry.kind === "tank" ? "armor" : "metal";
				this.events.push({
					k: "hit",
					targetKind: entry.kind,
					x: entry.x,
					d: entry.d,
					y: entry.y,
					n: entry.r,
					color: count ? 16768085 : fallbackValue ? 7860223 : radius?.tint ?? 16757844,
					text: radius?.gun || "",
					critical: count,
					surface: chosenValue,
					at: this.elapsed,
					owner: radius?.src
				});
				entry.hit = .081;
			}
			if (entry.kind === "boss" && !this.half && entry.hp <= entry.max * .5) {
				if (entry.hp = entry.max * .5, this.half = true, this.bossGuard = .813, this.bossWait = .74, this.round === 1 && (this.warning = undefined), this.warning && (this.bossWait = chainTime(this.warning) + .84), this.hazards = [], this.fx("crack", entry.x, entry.d, entry.y, 2.43, 16755538, "装甲崩解"), this.fx("shock", entry.x, entry.d, 1, 5, 16737300, "装甲崩解"), this.warning || this.fx("alarm", entry.x, entry.d, entry.y, 1, 16740944, "狂暴阶段"), this.round >= 6) {
					let chosenValue = this.route.pace.mode === "reward" ? 2 : this.round < 12 ? 4 : 6, chosenValue2 = this.late.tier >= 5 ? 2 : this.late.tier >= 3 ? 1 : 0;
					for (let numericValue = 0; numericValue < chosenValue2; numericValue++) {
						let chosenValue = chosenValue2 === 1 && this.x < 0 ? 1 : numericValue === 0 ? -1 : 1, uCoord = this.bot({
							kind: "elite",
							x: chosenValue * 4,
							d: 14,
							hp: Math.ceil(entry.max * (chosenValue2 === 1 ? .079 : .052)),
							pattern: 0,
							phase: numericValue * Math.PI,
							speed: 0,
							t: 0,
							aggressive: false
						});
						uCoord.officer = chosenValue === 1 ? 5 : 4;
						uCoord.mark = numericValue2;
						uCoord.nextPulse = 2.1 + 1.25 * numericValue;
						this.enemies.push(uCoord);
					}
					for (let numericValue = 0; !this.physical && numericValue < chosenValue - chosenValue2; numericValue++) {
						let chosenValue = numericValue % 2 ? 1 : -1, computedValue = numericValue >> 1;
						this.enemies.push(this.bot({
							kind: computedValue === 1 ? "drone" : "guard",
							trait: computedValue === 0 ? 1 : computedValue === 1 ? 10 : 9,
							x: chosenValue * (4.54 - 1.31 * computedValue),
							d: 19 + computedValue * 2.9,
							hp: Math.ceil(entry.max * (computedValue ? .008 : .016)),
							pattern: computedValue === 1 ? 3 : 1,
							speed: 4.58,
							t: 0,
							phase: chosenValue + computedValue,
							aggressive: !this.warning && computedValue === 0,
							drop: true
						}));
					}
					this.warning?.fatal && (this.bossGuard = maxFn2(this.bossGuard, chainTime(this.warning)));
				}
				if (!this.physical && this.round % 5 === 0) for (let item of [-1, 1]) {
					let conditionFlag = this.round % 10 === 0;
					this.enemies.push(this.bot({
						kind: conditionFlag ? "tank" : "drone",
						trait: conditionFlag ? 7 : 3,
						x: item * 4.15,
						d: 19,
						hp: Math.round(entry.max * .036),
						pattern: conditionFlag ? 0 : 3,
						speed: conditionFlag ? 3.75 : 4.15,
						t: 0,
						phase: item,
						aggressive: true
					}));
				}
			}
			if (entry.hp > 0) return;
			if (this.rail.on && entry.trait >= 21 && this.rail.killed(this, entry), (entry.trait === 2 || entry.trait === 16) && entry.d > 1.6 && this.spawnPair(entry, "skitter"), entry.kind === "node") {
				this.nodes--;
				this.stats.nodes++;
				this.score += 720;
				this.late.arm(4, this.t);
				this.charge(12);
				this.levels.troop && this.recruit(2);
				this.fx("crack", entry.x, entry.d, entry.y, this.nodes ? 1.28 : 2, 7666431, "护盾核心");
				this.fx("frag", entry.x, entry.d, entry.y, 1.75, 16747820, "+720");
				this.nodes === 0 && (this.stats.breaches++, this.breach = 2.64, this.fx("rank", entry.x, entry.d, 2, 1, 16777029, "护盾瓦解 · 火力提升"));
				return;
			}
			if (entry.kind === "cache") {
				this.supplies++;
				this.score += 450;
				this.charge(15);
				this.late.arm(6, this.t);
				let remainder = (this.seed + this.supplies) % 3, chosenValue = this.armor === 6 ? "护甲已满" : "护甲 +1";
				if (this.hp < this.maxHP * .76) {
					let health = this.hp;
					this.heal(14);
					chosenValue = "生命 +" + (this.hp - health);
				} else if (remainder === 0 && this.levels.troop) {
					let soldiers = this.soldiers;
					this.recruit(4);
					chosenValue = soldiers === 24 ? "训练 +4" : "增援 +" + (this.soldiers - soldiers);
				} else remainder === 1 ? (this.overdrive = maxFn2(this.overdrive, 3), chosenValue = "超频 3 秒") : this.addArmor(1);
				this.fx("loot", entry.x, entry.d, 1, 2, 16763944, chosenValue);
				return;
			}
			entry.trait >= 11 && !this.boss && this.t >= this.coreReady && !this.coreWait && !this.coreDrop && this.t < this.route.bossAt - 7 && (this.coreWait = entry.x < 0 ? -1 : 1);
			this.combo++;
			this.bestCombo = maxFn2(this.bestCombo, this.combo);
			this.chainTime = 2.95;
			this.kills++;
			this.totalKills++;
			!this.boss && this.t < this.route.bossAt && this.defense.kill(entry.x, entry.elite, this.t) && (this.stats.bounties++, this.powers.onBounty(this), this.overdrive = maxFn2(this.overdrive, this.defense.boostUntil - this.t), this.fx("loot", entry.x, entry.d, 1, 1, colorBright, "击破奖励", "rapid"));
			entry.elite && this.late.arm(4, this.t);
			this.combo % 100 === 0 && this.late.arm(8, this.t);
			this.powers.kill(this, entry.x, entry.d);
			this.charge(entry.elite ? 6 : .34);
			let computedValue = Math.round(this.damageFactor * (entry.kind === "boss" ? 3e3 : entry.elite ? 550 : entry.kind === "tank" ? 160 : 100));
			if (this.score += computedValue, this.events.push({
				k: "frag",
				targetKind: entry.kind,
				x: entry.x,
				d: entry.d,
				y: entry.y,
				n: entry.kind === "boss" ? 5 : entry.elite ? 2.15 : entry.r,
				color: 16746532,
				text: entry.elite ? "+" + computedValue : "",
				owner: radius?.src
			}), entry.kind === "boss") {
				this.duel.active = 0;
				this.hazards = [];
				this.warning = undefined;
				this.boss = undefined;
				this.chest = {
					x: entry.x,
					d: entry.d,
					y: 2.23,
					age: 0
				};
				this.nodes = 0;
				this.burstTimer = 0;
				this.fx("clear", entry.x, entry.d, entry.y, this.round, colorBright, "首领击破");
				return;
			}
			if (entry.officer >= 4) {
				this.fx("graze", entry.x, entry.d, entry.y, 1, colorAccent, "残影击破 · 反噬");
				this.charge(20);
				this.stats.guardians++;
				this.boss && this.hit(this.boss, this.boss.max * .055, false);
				return;
			}
			entry.officer && (this.overdrive = maxFn2(4, this.overdrive), this.charge(25), this.enemies.some((enemy) => enemy.officer && enemy.hp > 0) ? this.fx("rank", entry.x, entry.d, entry.y, 1, colorBright, "双子猎手 · 还剩一名") : (this.incident = undefined, this.fx("graze", entry.x, entry.d, entry.y, 1, colorBright, items31[entry.officer - 1] + "击破 · 超频")));
			entry.elite && (this.stats.guardians++, this.overdrive = maxFn2(this.overdrive, 2.6), this.fx("gain", entry.x, entry.d, entry.y, 1, colorBright, "重装目标击破"));
			index && this.synergies.heat >= 2 && entry.d < 35 && (this.shock(entry.x, entry.d, 2.36, 1.25 * this.power * this.synergies.heat, entry), this.fx("shock", entry.x, entry.d, .5, 2.22, 16737329));
		}
		chain(chain, chain2, chain3) {
			let chainValue = chain, arcs = this.arcs;
			arcs.length = 1;
			arcs[0] = chain.id;
			for (let chainConstantValue = 0; chainConstantValue < chain3; chainConstantValue++) {
				let options, chainConstantValue = 21;
				for (let enemy of this.enemies) {
					if (enemy.hp <= 0 || enemy.kind === "block" || enemy.officer && enemy.mark < numericValue2) continue;
					let chainDifference = enemy.x - chainValue.x, chainDifference2 = enemy.d - chainValue.d, chainTotal = chainDifference * chainDifference + chainDifference2 * chainDifference2;
					chainTotal < chainConstantValue && !arcs.includes(enemy.id) && (chainConstantValue = chainTotal, options = enemy);
				}
				if (!options) break;
				arcs.push(options.id);
				this.stats.chain++;
				this.line("zap", chainValue.x, chainValue.d, chainValue.y, options, 12157439);
				this.hit(options, chain2);
				chainValue = options;
			}
		}
		strike(strike, strike2) {
			strike.src === 0 && this.stats.primaryHits++;
			let strikeIndex = this.kit;
			if (strikeIndex.fire && (strike2.burn = maxFn2(strike2.burn, lootGrowth(strikeIndex.fire))), strikeIndex.ice || strike.gun === "glacier") {
				let scoreGrowthResult = scoreGrowth(strikeIndex.ice || 1);
				strike2.cold = this.revision >= 796 ? maxFn2(strike2.cold, scoreGrowthResult + (strikeIndex.ice && strike.gun === "glacier" ? .48 : 0)) : scoreGrowthResult;
			}
			let strikeFallbackValue = strikeIndex.core && this.rng() < shieldValue(strikeIndex.core), strikeProduct = strike.damage * (strikeFallbackValue ? this.critScale : 1) * (strike2.elite && strike.src === 3 ? this.round >= 15 ? .5 : this.round >= 6 ? .395 : .76 : strike2.elite && strike.src === 0 ? 1 / (1 + .055 * maxFn2(0, this.rounds - 3)) : 1) * (strike.src === 0 && strike2.elite ? 1 + .35 * this.skill("pierce") : 1) * (strike.src === 0 && (strike2.kind === "boss" || strike2.kind === "node") ? 1 + .45 * this.skill("duelist") : 1), strike2Health = strike2.hp;
			if (this.hit(strike2, strikeProduct, true, strike, !!strikeFallbackValue && strike.src === 0), this.revision >= 797 && strike.src === 0 && strike2.hp < strike2Health && this.fusion.strike(this, strike2, strike), strike.src === 0 && this.effect && this.live && this.chain(strike2, strike.damage * (.24 + .042 * this.effect), minFn3(statCapFor(this, "effect"), this.effect)), !!this.live) {
				if (strike.gun === "arc" || strikeIndex.spark && this.rng() < critChance(strikeIndex.spark)) {
					let strikeFallbackValue = this.revision >= 796 && strike.gun === "arc" && strikeIndex.spark;
					this.chain(strike2, strike.damage * (strikeFallbackValue ? .85 : strike.gun === "arc" ? .62 : .36), strikeFallbackValue ? 3 + gateCount(strikeIndex.spark) : strike.gun === "arc" ? 3 : gateCount(strikeIndex.spark));
				}
				if (strikeIndex.split && (strike.src !== 3 || this.revision >= 796) && this.rng() < armorValue(strikeIndex.split) && (this.shock(strike2.x, strike2.d, 1.82, strike.damage * (.28 + .06 * minFn3(5, strikeIndex.split)), strike2), this.rng() < .42 && this.fx("hit", strike2.x, strike2.d, strike2.y, .85, 12451650)), strike.gun === "nova" || strike.gun === "plasma" || strikeIndex.fire && this.rng() < dodgeChance(strikeIndex.fire)) {
					let strikeTotal = (strike.gun === "plasma" ? 3.86 : strike.gun === "nova" ? 2.83 : 1.8) + (this.revision >= 796 && strikeIndex.fire && (strike.gun === "plasma" || strike.gun === "nova") ? .65 : 0);
					this.shock(strike2.x, strike2.d, strikeTotal, strike.damage * .67, strike2);
					(strike2.hp <= 0 || strike.src !== 0 || strike2.hit > .04 && this.rng() < .14) && this.fx("shock", strike2.x, strike2.d, .66, strikeTotal, 16743457);
				}
			}
		}
		target(target, target2, target3 = 0) {
			let radius, targetRatio = 1 / 0, targetTotal = this.engagement + 1.72;
			for (let enemy of this.enemies) {
				if (enemy.hp <= 0 || enemy.d < target3 - .32 || enemy.d > targetTotal || enemy.kind === "block" || enemy.officer && enemy.mark < numericValue2 || enemy.trait === 21 && this.x > -.98 || enemy.trait === 24 && absFn4(enemy.base - this.x) > 1.95 || (enemy.trait === 23 || enemy.trait === 24) && enemy.age < numericValue9) continue;
				let absFn4Result = absFn4(target - enemy.x);
				if (absFn4Result > target2 + enemy.r) continue;
				let targetDifference = absFn4Result * 1.52 + enemy.d * .48 - (enemy.trait === 24 || enemy.trait === 21 ? 10 : enemy.kind === "node" ? 4 : enemy.elite ? 1 : 0) - (this.kit.ranger && enemy.elite ? 4 : 0);
				targetDifference < targetRatio && (radius = enemy, targetRatio = targetDifference);
			}
			let boss = this.boss;
			return boss && boss.d <= targetTotal && boss.d >= target3 && (!radius || radius.d > boss.d) && absFn4(target - boss.x) < boss.r + target2 && (radius = boss), radius;
		}
		launch(launch, launch2, launch3, launch4, launch5, launch6, launch7 = 0, launch8, launch9, launch10 = 0, launch11 = 0) {
			let launchFallbackValue = weaponAudioProfiles[launch4] || weaponAudioProfiles.rifle, ammo = this.load.ammo;
			this.revision >= 796 && (launch5 *= this.ammoBoost);
			let speed = launchFallbackValue.speed, launchChosenValue = launch8 ? maxFn2(.09, (launch8.d - launch2) / (speed + launch8.speed)) : .4, launchChosenValue2 = launch8 ? launch8.x + launch8.dx * launchChosenValue * .5 : launch, launchChosenValue3 = launch8 ? clamp((launchChosenValue2 - launch) / launchChosenValue, -speed * .52, speed * .52) : 0, launchChosenValue4 = launch8 ? clamp((launch8.y - launch3) / launchChosenValue, -speed * .24, speed * .24) : 0, launchChosenValue5 = launch4 === "nova" || launch4 === "plasma" ? .2 : launch6 === 0 ? .068 : .12, launchFallbackValue2 = launch9 || launchFallbackValue.tint, launchTotal = +(launch6 === 0 && this.round === 1 && this.passed < 3) + (launch4 === "rail" || launch4 === "glacier" ? 6 : launch4 === "disk" ? 4 : 1) + (this.kit.through ? choiceCount(this.kit.through) : 0) + (launch6 === 0 ? minFn3(6, this.skill("pierce") + +(this.levels.gun >= 3)) : 0), launchValue = this.inactive.pop(), weaponSoundIndex2 = weaponSoundIndex[launch4], launchRemainder = launch11 % 60;
			launchValue ? (launchValue.coat = launchRemainder, launchValue.strand = launch10, launchValue.seq = this.idShots++, launchValue.x = launch, launchValue.d = launch2, launchValue.y = launchValue.py = launch3, launchValue.vx = launchChosenValue3 + launch7 * speed, launchValue.vd = speed, launchValue.vy = launchChosenValue4, launchValue.style = weaponSoundIndex2, launchValue.damage = launch5, launchValue.r = launchChosenValue5, launchValue.ammo = ammo, launchValue.gun = launch4, launchValue.tint = launchFallbackValue2, launchValue.pass = launchTotal, launchValue.special = launch6 === 1 || launch6 === 2 || launch6 === 4, launchValue.src = launch6, launchValue.hits.length && (launchValue.hits.length = 0), this.shots.push(launchValue)) : this.shots.push({
				coat: launchRemainder,
				strand: launch10,
				x: launch,
				d: launch2,
				y: launch3,
				vx: launchChosenValue3 + launch7 * speed,
				vd: speed,
				vy: launchChosenValue4,
				py: launch3,
				style: weaponSoundIndex2,
				r: launchChosenValue5,
				pass: launchTotal,
				seq: this.idShots++,
				damage: launch5,
				ammo: ammo,
				gun: launch4,
				tint: launchFallbackValue2,
				hits: [],
				special: launch6 === 1 || launch6 === 2 || launch6 === 4,
				src: launch6
			});
			this.stats.shots++;
		}
		fireLinks(fireLinks, fireLinks2, fireLinks3, fireLinks4, fireLinks5, fireLinks6) {
			let options;
			for (let fireLinksNumericValue2 = 0; fireLinksNumericValue2 < this.modules.length; fireLinksNumericValue2++) {
				let module = this.modules[fireLinksNumericValue2];
				if (module.next > this.volley) continue;
				let { id: moduleValue, rank: moduleValue2 } = module, weaponAudioProfile = weaponAudioProfiles[moduleValue];
				module.next = this.volley + waveSize(moduleValue2, fireLinks5);
				let fireLinksChosenValue2 = moduleValue === "gatling" ? 3 : moduleValue === "rifle" ? 2 : weaponAudioProfile.pellets, fireLinksProduct = (fireLinksNumericValue2 % 2 ? 1 : -1) * (1.17 + .31 * (fireLinksNumericValue2 >> 1)), fireLinksRatio = fireLinks4 * enemyHp(moduleValue2) * weaponAudioProfile.scale / (fireLinksChosenValue2 > weaponAudioProfile.pellets ? 1.5 : 1);
				for (let fireLinksNumericValue = 0; fireLinksNumericValue < fireLinksChosenValue2; fireLinksNumericValue++) {
					let fireLinksDifference = fireLinksNumericValue - (fireLinksChosenValue2 - 1) * .5, fireLinksChosenValue = moduleValue === "scatter" ? fireLinksDifference * .117 : moduleValue === "prism" ? -fireLinksDifference * .162 : fireLinksDifference * .026;
					this.launch(fireLinks + fireLinksProduct + fireLinksDifference * (moduleValue === "prism" ? 1.32 : .22), fireLinks2 + (moduleValue === "gatling" ? .49 * fireLinksNumericValue : 0), fireLinks3 + .24 + .1 * (fireLinksNumericValue2 >> 1), moduleValue, fireLinksRatio, 4, fireLinksChosenValue, fireLinks6, weaponAudioProfile.tint, 0, fireLinksNumericValue2 + fireLinksNumericValue);
				}
				(!options || fireLinksNumericValue2 === this.volley % this.modules.length) && (options = moduleValue);
			}
			return options;
		}
		linkedShot(linkedShot, linkedShot2, linkedShot3, linkedShot4, linkedShot5) {
			let alphaValue;
			for (let module of this.modules) module.next <= this.volley && (!alphaValue || module.next < alphaValue.next) && (alphaValue = module);
			if (!alphaValue) return;
			let { id: alphaValueValue, rank: alphaValueValue2 } = alphaValue, weaponAudioProfile = weaponAudioProfiles[alphaValueValue];
			alphaValue.next = this.volley + Math.max(5, 8 - Math.min(3, alphaValueValue2 - 1));
			let linkedShotChosenValue2 = alphaValueValue === "gatling" ? 3 : alphaValueValue === "rifle" ? 2 : weaponAudioProfile.pellets, linkedShotRatio = linkedShot4 * (.55 + .17 * Math.sqrt(alphaValueValue2 - 1)) * weaponAudioProfile.scale / (linkedShotChosenValue2 > weaponAudioProfile.pellets ? 1.5 : 1);
			for (let linkedShotNumericValue = 0; linkedShotNumericValue < linkedShotChosenValue2; linkedShotNumericValue++) {
				let linkedShotDifference = linkedShotNumericValue - (linkedShotChosenValue2 - 1) * .5, linkedShotChosenValue = alphaValueValue === "prism" ? linkedShotDifference * 1.5 : linkedShotDifference * .14;
				this.launch(linkedShot + linkedShotChosenValue, linkedShot2 + (alphaValueValue === "gatling" ? linkedShotNumericValue * .56 : 0), linkedShot3 + .16, alphaValueValue, linkedShotRatio, 4, alphaValueValue === "scatter" ? linkedShotDifference * .154 : alphaValueValue === "prism" ? -linkedShotDifference * .15 : linkedShotDifference * .025, linkedShot5, weaponAudioProfile.tint);
			}
			return alphaValueValue;
		}
		captainPower() {
			let captainPowerChosenValue = this.revision >= 791 && this.purist.active === "gun" ? this.purist.multiplier : 1;
			return 4.1 * this.mastery.strength.gun * (1 + .082 * this.levels.gun + .127 * minFn3(8, maxFn2(0, this.levels.gun - 2)) + .046 * Math.sqrt(maxFn2(0, this.levels.gun - 10))) * (1 + .55 * this.skill("focus")) * (1 + .075 * minFn3(4, this.gearLevel.gun - 1) + .06 * Math.sqrt(maxFn2(0, this.gearLevel.gun - 5))) * (this.hp < this.maxHP * .5 ? 1 + .4 * this.skill("courage") : 1) * captainPowerChosenValue * (1 + .32 * growthCurve(this.gunCopies));
		}
		primaryDamage() {
			return this.power * this.gun.scale * this.slotPower("ammo") * this.captainPower() * this.ammoBoost;
		}
		squadStep() {
			let { gun: load } = this.load, squadStepState = chosenHelper5(this.armyRank), squadStepIndex = chosenHelper7(this, "gun"), radius = chosenHelper6(this.armyRank, squadStepState, this.soldiers), count = this.gun, squadStepNumericValue3 = 0, squadStepNumericValue4 = 0, squadStepNumericValue5 = 0, squadStepChosenValue4 = this.assist ? 3.25 : .72, wingLine = this.wingLine, squadStepChosenValue12 = this.revision >= 791 && this.purist.active === "troop" ? this.purist.multiplier : this.purist.wings > 0 ? 1.3 : 1, squadStepChosenValue13 = this.rail.mode === 0 ? this.rail.find(this) : undefined;
			for (let squadStepNumericValue2 = 0; squadStepNumericValue2 < this.men; squadStepNumericValue2++) {
				let squad = this.squads[squadStepNumericValue2];
				if (moveEnemy(squad, squadStepNumericValue2, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1), squad.cool -= simStepAlias, squad.cool > 0) continue;
				squadStepNumericValue2 === 0 && (squadStepNumericValue3 = this.power * count.scale * this.slotPower("ammo"), squadStepNumericValue4 = this.captainPower());
				wingLine && squadStepNumericValue2 && !squadStepChosenValue13 && (squadStepChosenValue13 = this.target(this.x, 5.7));
				!squadStepNumericValue5 && this.soldiers && (squadStepNumericValue5 = squadStepChosenValue12 * this.mastery.strength.troop * this.squadPower * .01 * (wingLine ? 1.22 : 1) * (1.01 + .103 * this.levels.troop + .09 * maxFn2(0, this.levels.troop - 2) + .088 * this.gearLevel.troop) * (1 + .45 * this.skill("banner")) * (1 + .083 * minFn3(20, this.armyRank) + .048 * minFn3(60, maxFn2(0, this.armyRank - 20)) + .19 * Math.pow(maxFn2(0, this.armyRank - 80), .75)));
				let squadStepChosenValue5 = squadStepNumericValue2 && squadStepNumericValue2 <= radius ? squadStepState + 1 : squadStepState, squadStepChosenValue = squadStepNumericValue2 % 2 ? -1 : 1, squadStepChosenValue2 = this.volley + squadStepNumericValue2 & 1 ? 1 : -1, squadStepChosenValue6 = squadStepNumericValue2 ? squadStepChosenValue5 ? squadStepChosenValue2 * .34 : squadStepChosenValue * .464 : squadStepIndex >= 2 ? squadStepChosenValue2 * .72 : .464, squadStepDifference2 = 1.21 - squad.z, squadStepTotal2 = squad.x + squadStepChosenValue6, squadStepChosenValue7 = squadStepNumericValue2 && this.revision >= 796 && this.teams.length ? this.teams[(squadStepNumericValue2 - 1) % this.teams.length] : 0, squadStepChosenValue8 = squadStepNumericValue2 ? chosenHelper8(squadStepChosenValue5, squadStepNumericValue2, this.volley) : load, squadStepFallbackValue = squadStepNumericValue2 === 0 && this.rail.on && this.rail.shootLock(this), squadStepChosenValue9 = squadStepFallbackValue ? 0 : squadStepNumericValue2 === 0 ? count.pellets * this.rounds : this.squadRounds, squadStepChosenValue10 = squadStepNumericValue2 && squadStepChosenValue13 ? squadStepChosenValue13 : this.target(squadStepTotal2, squadStepNumericValue2 === 0 && load === "seeker" ? 10 : this.kit.ranger ? squadStepChosenValue4 + .8 : squadStepNumericValue2 === 0 ? squadStepChosenValue4 : 1.88);
				squad.yaw = squadStepChosenValue10 ? clamp(Math.atan2(squadStepChosenValue10.x - squadStepTotal2, maxFn2(3, squadStepChosenValue10.d - squadStepDifference2)), -.62, .62) : 0;
				let squadStepTotal3 = 1.199 + (squadStepNumericValue2 === 0 ? .276 : squadStepChosenValue5 >= 3 ? .18 : 0), squadStepChosenValue11 = !squadStepNumericValue2 && this.ammoLights.length > squadStepChosenValue9 ? Math.floor(this.volley / Math.max(1, Math.ceil(.094 / this.reload))) : 0;
				for (let squadStepNumericValue = 0; squadStepNumericValue < squadStepChosenValue9; squadStepNumericValue++) {
					let squadStepDifference = squadStepNumericValue - (squadStepChosenValue9 - 1) * .5, squadStepProduct = squadStepDifference * (load === "scatter" ? .58 / maxFn2(3, squadStepChosenValue9) : load === "prism" ? .097 / squadStepChosenValue9 : .113 / squadStepChosenValue9), squadStepProduct2 = squadStepDifference * (load === "scatter" ? .058 : .12), squadStepChosenValue = squadStepNumericValue2 && squadStepNumericValue ? "rifle" : squadStepChosenValue7 === 4 && squadStepChosenValue8 === "rifle" ? "rail" : squadStepChosenValue8, squadStepChosenValue2 = !squadStepNumericValue2 && squadStepIndex >= 2 && squadStepChosenValue9 > 1 && squadStepNumericValue % 2 ? -squadStepChosenValue6 : squadStepChosenValue6, squadStepChosenValue3 = squadStepNumericValue2 ? this.rules === 770 && this.rail.on ? this.rail.mode === 0 ? 16757547 : this.rail.mode === 1 ? 5818111 : 5701599 : squadStepChosenValue === "rifle" ? items[squadStepChosenValue7] || items4[squadStepChosenValue5][3] : weaponAudioProfiles[squadStepChosenValue].tint : undefined, absFn4Result = absFn4(squadStepChosenValue2 + squadStepProduct2), squadStepChosenValue4 = squadStepNumericValue2 ? 0 : absFn4Result < .45 ? 1 : absFn4Result < 1.04 ? 2 : 3;
					this.launch(squad.x + squadStepChosenValue2 + squadStepProduct2, squadStepDifference2, squadStepTotal3, squadStepChosenValue, squadStepNumericValue2 ? squadStepNumericValue5 : squadStepNumericValue3 * squadStepNumericValue4, squadStepNumericValue2 ? 3 : 0, squadStepProduct + (this.rng() - .5) * .015, squadStepChosenValue10, squadStepChosenValue3, squadStepChosenValue4, squadStepNumericValue + squadStepChosenValue11);
				}
				this.stats.main += squadStepChosenValue9;
				let squadStepChosenValue3 = squadStepNumericValue2 === 0 ? this.reload : .42 / (this.rules === 790 ? 1 + minFn3(.48, this.armyRank * .002) : 1) / (this.revision >= 796 ? this.fireSpeed : this.kit.gunner ? 1.25 : 1) / (this.overdrive ? 1.45 : 1) * (.985 + squad.seed * .03);
				if (squad.cool += squadStepChosenValue3, squad.flash = squadStepNumericValue2 ? .056 : Math.min(.056, squadStepChosenValue3 * .53), squad.kick = 1, squadStepNumericValue2 === 0) {
					this.volley++;
					squadStepChosenValue9 && (this.firedGap = squadStepChosenValue3, this.firedSlots = squadStepChosenValue9);
					let squadStepDataObject = {
						k: "fire",
						x: squadStepTotal2,
						d: squadStepDifference2,
						y: squadStepTotal3,
						n: squadStepFallbackValue ? 1 : squadStepChosenValue9,
						color: count.tint,
						text: load,
						at: this.elapsed,
						gap: squadStepChosenValue3,
						ammoMix: this.ammoMix
					};
					if (this.events.push(squadStepDataObject), squadStepFallbackValue) continue;
					if (this.powers.volley(this, squadStepChosenValue10), this.modules.length && (squadStepDataObject.linked = this.revision >= 796 ? this.fireLinks(this.x, squadStepDifference2, squadStepTotal3, squadStepNumericValue3 * squadStepNumericValue4 / count.scale, squadStepChosenValue3, squadStepChosenValue10) : this.linkedShot(squadStepTotal2, squadStepDifference2, squadStepTotal3, squadStepNumericValue3 * squadStepNumericValue4 / count.scale, squadStepChosenValue10)), this.levels.gun >= 2 && this.volley % 3 === 0) {
						let squadStepTotal = 1 + this.skill("burst"), squadStepProduct = 2 * minFn3(4, squadStepTotal);
						for (let squadStepNumericValue = 0; squadStepNumericValue < squadStepProduct; squadStepNumericValue++) {
							let squadStepRatio = (squadStepNumericValue - (squadStepProduct - 1) * .5) / squadStepProduct;
							this.launch(squadStepTotal2 + .95 * squadStepRatio, squadStepDifference2, squadStepTotal3, "seeker", this.power * squadStepNumericValue4 * (.76 + .21 * squadStepTotal), 1, squadStepRatio * .47, squadStepChosenValue10);
						}
					}
					if (this.levels.gun >= 3 && this.volley % 5 === 0 && this.launch(squadStepTotal2, squadStepDifference2, squadStepTotal3, "rail", squadStepNumericValue3 * squadStepNumericValue4 * 2.22, 1, 0, squadStepChosenValue10, 8453887), this.armyRank >= 3 && this.soldiers && this.volley % 4 === 0 && squadStepChosenValue10) {
						let minFn3Result = minFn3(3, 1 + Math.floor(this.armyRank / 5));
						for (let squadStepItem of [-1, 1]) for (let squadStepNumericValue = 0; squadStepNumericValue < minFn3Result; squadStepNumericValue++) this.launch(this.x + squadStepItem * (1.23 + .42 * squadStepNumericValue), 1.1, 1.59, "seeker", squadStepNumericValue5 * 2.3, 1, squadStepItem * .126, squadStepChosenValue10, 16766520);
					}
					if (this.synergies.volt >= 2 && this.volley % 3 === 1 && squadStepChosenValue10) {
						let squadStepProduct = 6 * this.power * this.mastery.strength.gun * this.synergies.volt;
						this.line("zap", squadStepTotal2, squadStepDifference2, squadStepTotal3, squadStepChosenValue10, 12098303, 2);
						this.hit(squadStepChosenValue10, squadStepProduct);
						this.chain(squadStepChosenValue10, squadStepProduct, 5);
					}
					if (this.synergies.frost >= 2 && this.volley % 4 === 0) for (let enemy of this.enemies) absFn4(enemy.x - squadStepTotal2) < 3.2 && enemy.d < 26 && (enemy.cold = this.revision >= 796 ? maxFn2(enemy.cold, 1.32) : 1.32);
				}
			}
		}
		airdrop() {
			this.airTime = 0;
		}
		castSide(castSide, castSide2, castSide3) {
			let castSideConstantValue = .227;
			switch (castSide) {
				case "orbit":
					for (let castSideItem of [-1, 1]) this.launch(this.x + castSideItem * .98, .41, 1.99, "seeker", castSide3 * 1.38, 1, 0, castSide2, 7404031);
					break;
				case "plasma":
					this.launch(this.x - .34, .16, 1.81, "plasma", castSide3 * 9, 1, 0, castSide2, 16747300);
					castSideConstantValue = .789;
					break;
				case "tesla":
					castSide2 && (this.line("zap", this.x, .48, 1.89, castSide2, 11827711, 2.5), this.hit(castSide2, castSide3 * 6), this.chain(castSide2, castSide3 * 3, 5));
					castSideConstantValue = .569;
					break;
				case "disk":
					for (let castSideItem of [
						-1,
						0,
						1
					]) this.launch(this.x, .54, 1.61, "disk", castSide3 * 3, 1, castSideItem * .176, castSide2, 6681599);
					castSideConstantValue = .494;
					break;
				case "drill":
					this.launch(this.x + .68, .31, 1.91, "rail", castSide3 * 9.38, 1, 0, castSide2, 16475647);
					castSideConstantValue = .594;
					break;
			}
			return castSideConstantValue;
		}
		summonPulse(summonPulse) {
			return clamp(1 - (this.elapsed - (this.petCasts[summonPulse] ?? -5)) / .225, 0, 1);
		}
		mobilize() {
			return this.revision !== 794 || this.end ? false : (this.revision = 795, this.petTeam.reverse(), this.petReady = 0, this.guestTime = 0, true);
		}
		companionRound(companionRound, companionRound2, companionRound3, companionRound4, companionRound5, companionRound6, companionRound7, companionRound8, companionRound9) {
			if (this.launch(companionRound, companionRound2, companionRound3, companionRound4, companionRound5, companionRound6, companionRound7, companionRound8, companionRound9), this.revision !== 795) return;
			let shot = this.shots[this.shots.length - 1], maxFn2Result = maxFn2(.15, companionRound8.d - companionRound2), maxFn2Result2 = maxFn2(3 * simStepAlias, Math.hypot(companionRound8.x - companionRound, maxFn2Result, companionRound8.y - companionRound3) / (shot.vd + companionRound8.speed * .46));
			shot.vd = maxFn2(.15, maxFn2Result - companionRound8.speed * maxFn2Result2) / maxFn2Result2;
			shot.vx = (companionRound8.x - companionRound + companionRound7 * 1.28) / maxFn2Result2 + companionRound8.dx * .72;
			shot.vy = (companionRound8.y - companionRound3) / maxFn2Result2;
		}
		castPet(castPet, castPet2, castPet3, castPet4) {
			this.petCasts[castPet] = this.elapsed;
			let castPetConstantValue = .5;
			switch (castPet) {
				case "wolf":
					this.line("beam", castPet2.x, castPet2.d, .68, castPet3, 16751909, 1.5);
					this.hit(castPet3, castPet4 * 9);
					this.shock(castPet3.x, castPet3.d, 2.56, castPet4 * 5, castPet3);
					this.fx("shock", castPet3.x, castPet3.d, .3, 2.14, 16749101);
					castPetConstantValue = .602;
					break;
				case "chopper":
					for (let castPetComputedValue = -1; castPetComputedValue <= 1; castPetComputedValue++) this.companionRound(castPet2.x + .51 * castPetComputedValue, castPet2.d + .5, castPet2.y, "seeker", castPet4 * 1.21, 2, castPetComputedValue * .084, castPet3, 11397943);
					castPetConstantValue = .18;
					break;
				case "titan":
					this.line("zap", castPet2.x, castPet2.d, 1.68, castPet3, 10322175, 3);
					this.shock(castPet3.x, castPet3.d, 4.6, castPet4 * 16);
					this.fx("shock", castPet3.x, castPet3.d, .16, 4.6, 13339391);
					castPetConstantValue = 1.116;
					break;
				case "warden":
					this.companionRound(castPet2.x, castPet2.d + .26, 1.1, "glacier", castPet4 * 5, 2, 0, castPet3, 5299967);
					castPetConstantValue = .38;
					break;
				case "dragon":
					this.companionRound(castPet2.x, castPet2.d, castPet2.y, "plasma", castPet4 * 3.68, 2, 0, castPet3, 16737313);
					castPetConstantValue = .241;
					break;
				case "wisp":
					for (let castPetComputedValue = -1; castPetComputedValue <= 1; castPetComputedValue++) this.companionRound(castPet2.x + castPetComputedValue, castPet2.d, castPet2.y, "seeker", castPet4 * 1.73, 2, castPetComputedValue * .165, castPet3, 8126338);
					castPetConstantValue = .235;
					break;
			}
			return castPetConstantValue;
		}
		drones() {
			this.guestTime = maxFn2(0, this.guestTime - simStepAlias);
			this.wingTime = maxFn2(0, this.wingTime - simStepAlias);
			this.sideTime -= simStepAlias;
			this.petTime -= simStepAlias;
			this.swarmTime -= simStepAlias;
			this.sideKick *= Math.exp(-simStepAlias * 11);
			this.petKick *= Math.exp(-simStepAlias * 7);
			let { side: load, pet: load2 } = this.load, dronesProduct2 = (1 + .13 * (this.power - 1)) * (1 + .034 * (this.rounds - 1));
			if (this.mechTime -= simStepAlias, this.airTime -= simStepAlias, this.mechFlash = maxFn2(0, this.mechFlash - simStepAlias), this.mech && this.mechTime <= 0) {
				let targetResult = this.target(this.x, 9);
				if (targetResult) {
					this.mechTime = maxFn2(.55, (1.41 - .053 * this.mech) / (1 + .25 * this.skill("quench") + this.haste("swiftMech")));
					this.mechFlash = .42;
					let dronesTotal = 3.6 + minFn3(3, .41 * this.skill("pulse")), dronesProduct = dronesProduct2 * this.secondaryBonus("mech") * (7 + 9 * this.mech + 15 * this.shell) * (1 + .65 * this.skill("pulse")) * this.slotPower("suit");
					this.stats.mech++;
					let dronesChosenValue = chosenHelper7(this, "mech") ? (this.stats.mech & 1 ? 1 : -1) * 1.17 : 0;
					if (this.line("beam", this.x + dronesChosenValue, .42, 1.85, targetResult, 16759085, 2.4), this.fx("shock", targetResult.x, targetResult.d, .3, dronesTotal, 16749848), this.powers.smash(this, targetResult, dronesTotal, dronesProduct), this.shock(targetResult.x, targetResult.d, dronesTotal, dronesProduct), this.mech >= 3) for (let dronesItem of [-1, 1]) this.shock(targetResult.x + dronesItem * 3.55, targetResult.d, 2.94, .57 * dronesProduct), this.fx("shock", targetResult.x + dronesItem * 3.55, targetResult.d, .35, 2.94, 16761924);
					this.skill("smash") && this.shock(targetResult.x, targetResult.d, dronesTotal + 1.4, dronesProduct * .54 * this.skill("smash"));
				}
			}
			let dronesChosenValue = this.levels.support && this.airTime <= 0 ? this.target(this.x, 12) : undefined;
			if (dronesChosenValue) {
				this.airTime = this.airInterval;
				let dronesFallbackValue = this.boss && (this.enemies.find((enemy) => enemy.kind === "node" && enemy.hp > 0 && absFn4(enemy.x - this.x) < 3.7) || this.boss), clampedValue = clamp((dronesFallbackValue || dronesChosenValue).x, -3.7, 3.7), dronesTotal = 2.7 + minFn3(.98, this.levels.support * .115) + (this.levels.support >= 3 && this.focus === "support" ? .78 : 0), dronesFallbackValue2 = this.levels.support >= 3 && this.focus === "support", dronesProduct = dronesProduct2 * this.secondaryBonus("support") * (dronesFallbackValue2 ? 1.32 + minFn3(1.09, .21 * this.mastery.signature("support")) : 1);
				dronesFallbackValue2 && this.stats.air % 3 === 2 && this.addArmor(1);
				let minFn3Result = minFn3(1, this.supply / 7);
				this.stats.air++;
				this.powers.air(this);
				this.levels.support >= 3 && this.intercept(1 / 0, (drones) => absFn4(drones.x - clampedValue) > dronesTotal || drones.d < 3);
				this.fx("support", clampedValue, 0, 1, 1, 8518399, "自动空袭", "automatic");
				for (let enemy of this.enemies) enemy.d > 0 && enemy.d < 26 && enemy.hp > 0 && enemy.kind !== "block" && absFn4(enemy.x - clampedValue) <= dronesTotal && (this.skill("blackout") && (enemy.cold = maxFn2(enemy.cold, 1.28 + .28 * this.skill("blackout"))), this.fx("shock", enemy.x, enemy.d, .24, 1.32, 16761139), this.hit(enemy, dronesProduct * (9 + 10 * this.levels.support + 7 * this.supply) + (enemy.kind === "node" ? enemy.max * (dronesFallbackValue2 ? .225 : .14) * minFn3Result : 0), false));
				this.boss && absFn4(this.boss.x - clampedValue) <= dronesTotal && this.hit(this.boss, dronesProduct * (63 + 52 * this.levels.support + 44 * this.supply) + this.boss.max * (dronesFallbackValue2 ? .091 : .057) * minFn3Result);
			}
			if (!this.live) return;
			let dronesFallbackValue = this.revision >= 796 && this.sideTeam.length && this.elapsed >= this.sideReady;
			if (load && (this.sideTime <= 0 || dronesFallbackValue)) {
				let targetResult = this.target(this.x, 9), dronesProduct = dronesProduct2 * 1.23 * this.secondaryBonus("side") * this.slotPower("side") * (.51 + .61 * this.levels.side + .77 * this.mount) * (1 + .75 * this.skill("heavy") + .18 * maxFn2(0, this.skill("cycle") - 5)), dronesConditionFlag = this.sideTime <= 0;
				dronesConditionFlag && (this.sideKick = 1);
				let dronesChosenValue = dronesConditionFlag ? this.castSide(load, targetResult, this.revision >= 796 ? dronesProduct * rewardGrowth(this.rank(load)) : dronesProduct) : 0;
				if (dronesFallbackValue) {
					this.sideReady = 1 / 0;
					for (let sideTeam of this.sideTeam) {
						if (!this.live) break;
						if (this.elapsed < this.assistAt[sideTeam]) {
							this.sideReady = minFn3(this.sideReady, this.assistAt[sideTeam]);
							continue;
						}
						let dronesChosenValue = targetResult && targetResult.hp > 0 ? targetResult : this.target(this.x, 9);
						if (!dronesChosenValue && sideTeam === "tesla") {
							this.sideReady = minFn3(this.sideReady, this.elapsed + .08);
							continue;
						}
						this.wing = sideTeam;
						this.wingTime = .36;
						let rankResult = this.rank(sideTeam);
						this.castSide(sideTeam, dronesChosenValue, dronesProduct * .72 * rewardGrowth(rankResult));
						this.assistAt[sideTeam] = this.elapsed + bossHpGrowth(rankResult, false) * this.shellTime / (1 + Math.min(.52, this.haste("swiftSide")));
						this.sideReady = minFn3(this.sideReady, this.assistAt[sideTeam]);
					}
				} else if (this.revision < 796 && this.sideTeam.length && this.elapsed >= this.sideReady) {
					let sideTeam = this.sideTeam[this.sideTurn++ % this.sideTeam.length];
					this.wing = sideTeam;
					this.wingTime = .45;
					this.castSide(sideTeam, targetResult, dronesProduct * (.56 + .12 * Math.sqrt(this.rank(sideTeam))));
					this.sideReady = this.elapsed + 1.28 / Math.sqrt(this.sideTeam.length);
				}
				if (dronesConditionFlag) {
					if (this.levels.side >= 3) for (let dronesItem of [-1, 1]) this.launch(this.x + dronesItem * .54, .68, 1.4, "disk", dronesProduct * 1.86, 1, dronesItem * .14, targetResult, 9551615);
					if (this.levels.side) {
						let dronesTotal = 1 + this.skill("twin");
						for (let dronesNumericValue = 0; dronesNumericValue < minFn3(4, dronesTotal); dronesNumericValue++) for (let dronesItem of [-1, 1]) this.launch(this.x + dronesItem * (.84 + dronesNumericValue * .224), .8, 1.92, "seeker", dronesProduct * (.88 + .18 * dronesTotal), 1, dronesItem * .123, targetResult, 16614766);
					}
					this.sideTime = dronesChosenValue * (this.revision >= 796 ? this.shellTime : this.kit.sapper ? .74 : 1) / minFn3(3, 1 + .35 * this.skill("cycle") + this.haste("swiftSide"));
					this.stats.side++;
					this.powers.side(this, targetResult);
					this.fx("muzzle", this.x, .37, 1.87, 1, colorBright, load);
				}
			}
			if ((this.escorts || this.synergies.swarm >= 2) && this.swarmTime <= 0) {
				this.swarmTime = maxFn2(.17, .36 / (1 + .32 * this.skill("clockwork")));
				let dronesTotal = this.escorts + (this.synergies.swarm >= 2 ? 2 : 0), targetResult = this.target(this.x, 11);
				for (let dronesNumericValue = 0; dronesNumericValue < dronesTotal; dronesNumericValue++) this.launch(this.x + (dronesNumericValue % 2 ? -1 : 1) * (1.54 + .38 * (dronesNumericValue >> 1)), 1.38, 2.69, "seeker", dronesProduct2 * (3.92 + 1.12 * this.levels.pet), 2, 0, targetResult, 11468626);
				this.stats.pet += dronesTotal;
				this.stats.wingmen += dronesTotal;
			}
			let dronesFallbackValue2 = this.revision >= 795 && this.petTeam.length && this.elapsed >= this.petReady;
			if (!load2 || this.petTime > 0 && !dronesFallbackValue2 || this.revision >= 795 && !this.live) return;
			let dronesConditionFlag = this.petTime <= 0, petPositionResult = this.petPosition(), dronesChosenValue3 = this.revision === 795 ? this.petTarget(load2, petPositionResult) : this.target(this.x, 11);
			if (!dronesChosenValue3 && (!dronesFallbackValue2 || this.revision !== 795)) return;
			dronesConditionFlag && dronesChosenValue3 && (this.powers.pet(this, dronesChosenValue3), this.petAim = {
				x: dronesChosenValue3.x,
				d: dronesChosenValue3.d
			}, this.petKick = 1, this.stats.pet++);
			let dronesProduct = dronesProduct2 * 1.36 * this.secondaryBonus("pet") * this.slotPower("pet") * (.49 + .72 * this.levels.pet + .8 * this.companion) * (1 + .65 * this.skill("bond") + .12 * this.skill("nest"));
			if (dronesConditionFlag && dronesChosenValue3 && (this.petTime = this.castPet(load2, petPositionResult, dronesChosenValue3, this.revision >= 795 ? dronesProduct * rewardGrowth(this.rank(load2)) : dronesProduct)), dronesFallbackValue2) {
				this.petReady = 1 / 0;
				for (let petTeam of this.petTeam) {
					if (!this.live) break;
					if (this.elapsed < this.assistAt[petTeam]) {
						this.petReady = minFn3(this.petReady, this.assistAt[petTeam]);
						continue;
					}
					let petPositionResult = this.petPosition(true, petTeam), rankResult = this.rank(petTeam), dronesChosenValue = this.revision === 795 ? this.petTarget(petTeam, petPositionResult) : dronesChosenValue3 && dronesChosenValue3.hp > 0 ? dronesChosenValue3 : this.target(this.x, 11);
					if (!dronesChosenValue) {
						if (this.petReady = minFn3(this.petReady, this.elapsed + .058), this.revision === 795) continue;
						break;
					}
					this.guest = petTeam;
					this.guestTime = .42;
					let castPetResult = this.castPet(petTeam, petPositionResult, dronesChosenValue, dronesProduct * .8 * rewardGrowth(rankResult)), dronesChosenValue2 = this.revision === 795 ? .64 + .48 * castPetResult : 1;
					this.revision === 795 && this.stats.pet++;
					this.assistAt[petTeam] = this.elapsed + dronesChosenValue2 * bossHpGrowth(rankResult, true) / (1 + Math.min(.52, this.haste("swiftPet")));
					this.petReady = minFn3(this.petReady, this.assistAt[petTeam]);
					this.fx("pet", petPositionResult.x, petPositionResult.d, petPositionResult.y, 1, colorAccent, petTeam);
				}
			} else if (this.revision < 795 && this.petTeam.length && this.elapsed >= this.petReady && this.live) {
				let petTeam = this.petTeam[this.petTurn++ % this.petTeam.length], dronesChosenValue = dronesChosenValue3 && dronesChosenValue3.hp > 0 ? dronesChosenValue3 : this.target(this.x, 11);
				if (dronesChosenValue) {
					this.guest = petTeam;
					this.guestTime = .81;
					let petPositionResult = this.petPosition(true);
					this.castPet(petTeam, petPositionResult, dronesChosenValue, dronesProduct * (.67 + .13 * Math.sqrt(this.rank(petTeam))));
					this.petReady = this.elapsed + 1.54 / Math.sqrt(this.petTeam.length);
					this.fx("pet", petPositionResult.x, petPositionResult.d, petPositionResult.y, 1, colorAccent, petTeam);
				}
			}
			!dronesConditionFlag || !dronesChosenValue3 || (this.petTime /= minFn3(2.5, 1 + .17 * this.skill("bond") + this.haste("swiftPet")), this.levels.pet >= 3 && dronesChosenValue3.hp > 0 && this.chain(dronesChosenValue3, dronesProduct * 2.36, 3), this.skill("echo") && (this.shock(dronesChosenValue3.x, dronesChosenValue3.d, 2.26, dronesProduct * 1.24 * this.skill("echo")), this.fx("shock", dronesChosenValue3.x, dronesChosenValue3.d, .25, 2.26, 10485607)), this.fx("pet", petPositionResult.x, petPositionResult.d, petPositionResult.y, 1, colorAccent, load2));
		}
		petTarget(petTarget, petTarget2) {
			let petTargetChosenValue = petTarget === "titan" || petTarget === "wolf" ? 0 : petTarget2.d + .96;
			return this.target(petTarget2.x, 12, petTargetChosenValue);
		}
		petPosition(petPosition = false, petPosition2 = this.guest, petPosition3 = false) {
			let petPositionChosenValue3 = petPosition ? petPosition2 : this.load.pet, petPositionFallbackValue = petPositionChosenValue3 === "chopper" || petPositionChosenValue3 === "wisp" || petPositionChosenValue3 === "dragon", petPositionProduct = this.x * .17;
			if (this.revision === 795 || petPosition3 && this.revision < 795) {
				let petPositionChosenValue = petPosition ? 1 + this.petTeam.indexOf(petPositionChosenValue3) : 0, petPositionComputedValue = petPositionChosenValue >> 1, petPositionChosenValue2 = petPositionChosenValue % 2 ? -1 : 1, clampedValue = clamp((petPositionChosenValue2 * this.x - .48) / 2.86, 0, 1), petPositionProduct = clampedValue * clampedValue * (3 - 2 * clampedValue), petPositionTotal = petPositionChosenValue2 * (4.29 + .095 * petPositionComputedValue - petPositionComputedValue * 2.83 * petPositionProduct) + .063 * sinFn4(this.elapsed * 1.8 + petPositionChosenValue), petPositionTotal2 = 2.68 + petPositionComputedValue * 2.68 + (4.67 - 1.99 * petPositionComputedValue) * petPositionProduct - (petPositionFallbackValue ? 1.18 : 0) + .068 * cosFn2(this.elapsed * 2.1 + petPositionChosenValue);
				return {
					x: petPositionTotal,
					d: petPositionTotal2,
					y: petPositionFallbackValue ? 1.63 + .13 * sinFn4(this.elapsed * 3.17 + petPositionChosenValue) : 0
				};
			}
			if (this.revision >= 796) {
				let petPositionChosenValue = petPosition ? 1 + this.petTeam.indexOf(petPositionChosenValue3) : 0, petPositionComputedValue = petPositionChosenValue >> 1, petPositionChosenValue2 = petPositionChosenValue % 2 ? -1 : 1;
				return {
					x: clamp(this.x * .65 + petPositionChosenValue2 * (2.72 + petPositionComputedValue * .52) + sinFn4(this.elapsed * 1.8 + petPositionChosenValue) * .105, -4.86, 4.86),
					d: 2.36 + petPositionComputedValue * 3.04 - (petPositionFallbackValue ? 1.64 : 0) + cosFn2(this.elapsed * 2.8 + petPositionChosenValue) * .13,
					y: petPositionFallbackValue ? 2.21 + sinFn4(this.elapsed * 3.1 + petPositionChosenValue) * .17 : 0
				};
			}
			let clampedValue = clamp(this.x * .46 + (petPosition ? -3.46 : 3.46) - petPositionProduct + sinFn4(this.elapsed * 1.72) * .32, -5.8, 5.8), petPositionChosenValue = petPositionFallbackValue ? 3.63 + sinFn4(this.elapsed * 3.1) * .21 : 0;
			return {
				x: clampedValue,
				d: (petPositionFallbackValue ? 2.21 : 3.66) + cosFn2(this.elapsed * 2.85) * .26,
				y: petPositionChosenValue
			};
		}
		fly() {
			let shots = this.shots, localValue = shots.length;
			if (!localValue) return;
			let index = this.warning?.weapon, fallbackValue2 = index && pierceShot(index, this.x), constantValue2 = 0, enemies = this.enemies, localValue2 = enemies.length, boss = this.boss, contacts = this.contacts, engagement = this.engagement, fireLine = this.fireLine;
			contacts.rebuild(enemies, boss, engagement, !!this.kit.ranger);
			let seeker = weaponSoundIndex.seeker, closest = contacts.closest, high = contacts.high, computedValue = Math.max(contacts.last + .32, boss?.d ?? -1 / 0);
			for (let constantValue = 0; constantValue < localValue; constantValue++) {
				let item = shots[constantValue], itemDistance = item.d, total2 = itemDistance + item.vd * simStepAlias, itemXCoord = item.x;
				if (total2 > fireLine) {
					this.inactive.push(item);
					continue;
				}
				if ((total2 < closest || total2 > high) && (!fallbackValue2 || item.src !== 0 || itemDistance >= fallbackValue2.d + fallbackValue2.r) && item.style !== seeker) {
					let total = itemXCoord + item.vx * simStepAlias;
					if (absFn4(total) > 10) {
						this.inactive.push(item);
						continue;
					}
					item.x = total;
					item.d = total2;
					item.py = item.y;
					item.vy !== 0 ? item.y = clamp(item.y + item.vy * simStepAlias, .25, 3.5) : (item.y < .25 || item.y > 3.5) && (item.y = clamp(item.y, .25, 3.5));
					constantValue2 !== constantValue && (shots[constantValue2] = item);
					constantValue2++;
					continue;
				}
				let fallbackValue = fallbackValue2 && item.src === 0 && itemDistance < fallbackValue2.d + fallbackValue2.r;
				if (fallbackValue) {
					let maxFn2Result = maxFn2(.019, (fallbackValue2.d - itemDistance) / item.vd);
					item.vx = clamp((fallbackValue2.x - itemXCoord) / maxFn2Result, -item.vd * .78, item.vd * .78);
					item.vy = clamp((fallbackValue2.y - item.y) / maxFn2Result, -item.vd * .48, item.vd * .48);
				} else if (itemDistance <= computedValue && item.style === seeker) {
					let seekResult = contacts.seek(itemXCoord, itemDistance, boss);
					if (seekResult) {
						let maxFn2Result = maxFn2(.044, (seekResult.d - itemDistance) / (item.vd + seekResult.speed));
						item.vx += clamp((seekResult.x - itemXCoord) / maxFn2Result - item.vx, -4.86, 4.86);
						item.vy += clamp((seekResult.y - item.y) / maxFn2Result - item.vy, -1.68, 1.68);
					}
				}
				let total3 = itemXCoord + item.vx * simStepAlias;
				if (absFn4(total3) > 10) {
					this.inactive.push(item);
					continue;
				}
				if (item.x = total3, item.d = total2, item.py = item.y, item.y = clamp(item.y + item.vy * simStepAlias, .25, 3.5), fallbackValue && critRoll(this, index, fallbackValue2, item, itemDistance)) {
					this.inactive.push(item);
					continue;
				}
				if (this.chest || total2 < closest || total2 > high) {
					shots[constantValue2++] = item;
					continue;
				}
				for (let firstHitResult = contacts.firstHit(total3, total2); firstHitResult !== 0; firstHitResult = contacts.next(firstHitResult)) {
					let localValue = contacts.id(firstHitResult), chosenValue = localValue < localValue2 ? enemies[localValue] : boss, total = chosenValue.r + item.r;
					if (!(chosenValue.hp <= 0 || chosenValue.d - total > total2 || chosenValue.d + total < itemDistance || absFn4(chosenValue.x - total3) > total || item.hits.length && item.hits.includes(chosenValue.id))) {
						if (chosenValue.kind === "boss" && this.bossGuard > 0) {
							item.pass = 0;
							break;
						}
						if (this.strike(item, chosenValue), --item.pass <= 0 || (item.hits.push(chosenValue.id), !this.live)) break;
					}
				}
				if (item.pass > 0 ? shots[constantValue2++] = item : this.inactive.push(item), this.end) break;
			}
			shots.length = constantValue2;
		}
		fireThreat(fireThreat, fireThreat2) {
			let clampedValue = clamp(this.x, -5.52, 5.52);
			for (let fireThreatNumericValue = 0; fireThreatNumericValue < fireThreat2; fireThreatNumericValue++) {
				let fireThreatTotal = clampedValue + (fireThreatNumericValue - (fireThreat2 - 1) * .5) * (fireThreat2 > 3 ? 2.64 : 3.23);
				if (absFn4(fireThreatTotal) > 6.48) continue;
				let fireThreatTotal2 = (fireThreat.elite ? 1.45 : 1.42) - this.info.tier * .096 + this.route.pace.warning;
				this.hazards.push({
					origin: spreadShot(fireThreat, fireThreatTotal2, fireThreatTotal - clampedValue),
					x: fireThreat.x,
					d: fireThreat.d,
					vx: (fireThreatTotal - fireThreat.x) / fireThreatTotal2,
					spd: fireThreat.d / fireThreatTotal2,
					wait: .34,
					rad: fireThreat.elite ? .65 : .51,
					power: 3 + this.info.tier + (fireThreat.elite ? 2 : 0)
				});
			}
			this.fx("warn", fireThreat.x, fireThreat.d, fireThreat.y, fireThreat2, 16728642);
		}
		separation(separation, separation2, separation3) {
			return maxFn2(absFn4(this.x - separation3), absFn4(separation + (this.x - separation) * separation2 - separation3));
		}
		intercept(intercept = 1 / 0, callback, intercept2 = false) {
			let hazards = this.hazards;
			this.contactIndex >= 0 && this.rules === 790 && (hazards = this.hazards = hazards.slice(0, this.contactCount).concat(hazards.slice(this.contactIndex + 1)), this.contactIndex = -1);
			let interceptFallbackValue = intercept2 && this.warning && !this.warning.fatal, alphaValue;
			if (callback ? this.hazards = hazards.filter((interceptItem) => callback(interceptItem) ? true : (alphaValue ??= interceptItem, false)) : intercept === 1 / 0 ? (alphaValue = hazards[0], this.hazards = []) : intercept > 0 && (alphaValue = hazards.splice(0, intercept)[0]), interceptFallbackValue) {
				let warning = this.warning;
				warning.art && this.arts.finish(this);
				warning.weapon && this.recoverWeapon(warning.weapon);
				this.warning = this.revision >= 792 && this.round >= 10 && this.boss ? warning.next : undefined;
				this.warning && this.fx("alarm", this.x, 0, 2, 1, 16738359, this.warning.label || "换位");
			}
			if (alphaValue || interceptFallbackValue) {
				let interceptChosenValue = alphaValue && alphaValue.spd > 0 ? reloadWeapon(alphaValue) : undefined;
				this.fx("shock", interceptChosenValue?.x ?? alphaValue?.x ?? this.x, Math.max(.35, interceptChosenValue?.d ?? alphaValue?.d ?? 3), interceptChosenValue?.y ?? .76, 1.08, 8649471, "", "intercept");
			}
		}
		recoverWeapon(recoverWeapon) {
			if (this.boss && isBossA(recoverWeapon.id)) {
				let boss = this.boss;
				this.retreat = {
					at: this.t,
					x: boss.x,
					d: boss.d,
					y: boss.y
				};
			}
			this.bossWait = recoverWeapon.up ? recoverWeapon.up.step + 1 === recoverWeapon.up.total ? 1.18 : .72 : this.half ? .56 : .79;
		}
		resolveWeapon(weapon, weapon2) {
			let weapon3 = weapon.weapon, chainLightningResult = chainLightning(this, weapon, weapon2);
			if (chainLightningResult) if (this.warning = undefined, this.recoverWeapon(weapon3), chainLightningResult === "hit") {
				let health = this.hp, armor = this.armor, damage = this.stats.damage, weaponTotal = this.commander + " · " + weapon3.name;
				this.hurt(weapon.power, weaponTotal, true, false, true, true, weapon3.name, "zoneHit");
				this.stats.damage > damage && (this.lastImpact = {
					boss: this.commander,
					move: weapon3.name,
					tip: dropLoot(weapon3),
					loss: this.stats.damage - damage,
					prior: health,
					shield: armor
				}, this.fx("shock", this.x, .31, .76, 1.46, 16742467));
			} else this.fractures = 0, this.charge(chainLightningResult === "break" ? 16 : 9), chainLightningResult === "break" ? (this.overdrive = maxFn2(this.overdrive, 1.24), this.boss && this.fx("crack", this.boss.x, this.boss.d, this.boss.y, 1.54, 6946789, "反制成功")) : this.fx("bullet", this.x, 0, .8, 1, colorAccent, "", "dodge");
		}
		hazardsStep(hazardsStep = this.x) {
			let hazards = this.hazards, hazardsStepConstantValue2 = 0;
			for (let hazardsStepConstantValue = 0; hazardsStepConstantValue < hazards.length; hazardsStepConstantValue++) {
				let hazardsStepItem = hazards[hazardsStepConstantValue];
				if (hazardsStepItem.wait > 0) homingShot(this, hazardsStepItem), hazardsStepItem.wait -= simStepAlias;
				else {
					if (hazardsStepItem.spd > 0 && hazardsStepItem.d <= hazardsStepItem.spd * simStepAlias) {
						let enemyFutureXResult = enemyFutureX(hazardsStepItem), separationResult = this.separation(hazardsStep, hazardsStepItem.d / (hazardsStepItem.spd * simStepAlias), enemyFutureXResult), hazardsStepConditionFlag = separationResult < enemyOuterRadius(hazardsStepItem), damage = this.stats.damage;
						if (hazardsStepConditionFlag ? (this.contactIndex = hazardsStepConstantValue, this.contactCount = hazardsStepConstantValue2, this.hurt(hazardsStepItem.power, "遭到敌方能量弹冲击", false, false, false, false, "能量弹", "energy"), this.contactIndex = -1) : separationResult < hazardsStepItem.rad + 1 && this.graze(), this.fx("shock", enemyFutureXResult, 0, .08, hazardsStepConditionFlag ? 1.34 : .54, this.stats.damage > damage ? 16728099 : 9101311), !this.live || this.hazards !== hazards) return;
						continue;
					}
					hazardsStepItem.x += hazardsStepItem.vx * simStepAlias;
					hazardsStepItem.d -= hazardsStepItem.spd * simStepAlias;
				}
				hazards[hazardsStepConstantValue2++] = hazardsStepItem;
			}
			hazards.length = hazardsStepConstantValue2;
			let warning = this.warning;
			if (warning?.weapon) {
				this.resolveWeapon(warning, hazardsStep);
				return;
			}
			if (warning && (warning.tracking || warning.hold || warning.star !== undefined) && spawnPickup(warning, this.x, simStepAlias), !(warning?.art && (this.arts.step(this, warning), warning !== this.warning))) {
				if (warning && warning.ttl < .48 && !warning.late) {
					for (let spot of warning.spots) if (absFn4(this.x - spot) < warning.radius) {
						warning.late = true;
						break;
					}
				}
				if (warning && (warning.ttl -= simStepAlias) <= 0) {
					let clampedValue = clamp(1 + warning.ttl / simStepAlias, 0, 1), hazardsStepConstantValue = 100;
					for (let spot of warning.spots) hazardsStepConstantValue = minFn3(hazardsStepConstantValue, this.separation(hazardsStep, clampedValue, spot)), this.fx("shock", spot, 0, .14, warning.radius * 1.69, 16729126), this.fx("shock", spot, 4, .14, warning.radius * 1.41, 16749864);
					let hazardsStepFallbackValue = !!warning.hold && (warning.charge || 0) + 1e-6 < warning.hold, hazardsStepFallbackValue2 = warning.star !== undefined && !warning.touched;
					if (hazardsStepConstantValue < warning.radius) if (this.dodgeChain = 0, warning.fatal) this.stats.damage += this.hp, this.hp = 0, this.hits++, this.end = "lost", this.reason = this.commander + " · " + (warning.pursuit || getBoss(this.round).finisher) + " · 未离开红区", this.fx("finish", this.x, 0, 0, 0, 16728625, this.reason, "down");
					else {
						let hazardsStepChosenValue = warning.weather !== undefined ? warning.label : warning.pursuit || warning.flank || (warning.style !== undefined ? getBoss(this.round).skill : warning.label || (warning.heavy ? "破甲重击" : "空袭")), hazardsStepChosenValue2 = warning.style !== undefined ? this.commander + " · " + hazardsStepChosenValue : hazardsStepChosenValue + " · 未离开红区", damage = this.stats.damage;
						this.hurt(warning.power, hazardsStepChosenValue2, true, !!warning.flank, !!warning.heavy, warning.style !== undefined, hazardsStepChosenValue, "zoneHit");
						warning.flank && (this.stats.lineDamage += this.stats.damage - damage);
					}
					else if ((hazardsStepFallbackValue || hazardsStepFallbackValue2) && this.live) {
						this.dodgeChain = 0;
						let hazardsStepChosenValue = hazardsStepFallbackValue2 ? "漏星追击" : "蓄盾追击", laneDangerResult = laneDanger(this.x, warning.power, warning.fatal ? 3.35 : 1.85);
						this.warning = {
							...laneDangerResult,
							pursuit: hazardsStepChosenValue,
							style: warning.style,
							heavy: warning.heavy,
							fatal: warning.fatal,
							next: warning.next
						};
						this.boss && (this.bossWait += laneDangerResult.time);
						this.fx("alarm", this.x, 0, 2, 1, 16738359, hazardsStepChosenValue);
						return;
					} else if (warning.late || this.fx("bullet", this.x, 0, .8, 1, colorAccent, "", "dodge"), warning.heavy && this.late.arm(3, this.t), warning.late ? (this.perfectDodges++, this.dodgeChain++, this.reflexTime = .17, this.charge(10), this.score += 240, this.dodgeChain % 3 === 0 && (this.overdrive = maxFn2(this.overdrive, 3.6)), this.fx("perfect", this.x, 0, 1.12, this.dodgeChain, 5701578, this.dodgeChain % 3 ? "极限闪避" : "三连闪避 · 超频", "evade")) : this.dodgeChain = 0, this.fractures && (this.fractures = 0, this.fx("graze", this.x, 0, 1.5, 1, colorAccent, "闪避 · 破甲解除", "counter")), hazardsStepConstantValue < warning.radius + .66 && this.graze(), warning.heavy && this.forms.life && this.hp < this.maxHP && this.heal((this.maxHP - this.hp) * .06), this.boss) {
						this.charge(16);
						let hazardsStepItems = this.enemies.filter((enemy) => enemy.kind === "node" && enemy.hp > 0), hazardsStepChosenValue = hazardsStepItems.length ? hazardsStepItems : [this.boss];
						for (let hazardsStepItem of hazardsStepChosenValue) this.line("beam", warning.spots[0], 0, .56, hazardsStepItem, 6750207, 3), this.hit(hazardsStepItem, hazardsStepItem.max * (hazardsStepItem.kind === "node" ? .18 : .037) * (1 + minFn3(.54, this.levels.life * .062)), false);
						this.duel.invite(this, warning);
						this.fx("graze", this.x, 0, 1.9, 1, colorAccent, "闪避反击", "counter");
					}
					warning.art ? this.arts.finish(this, warning.art) : this.late.tier && this.boss && !warning.next && warning.style !== undefined && (this.bossWait = maxFn2(this.bossWait, 1.62));
					this.warning = this.live ? warning.next : undefined;
					this.warning && this.fx("alarm", this.x, 0, 2, 1, 16738359, this.warning.label || "换位");
				}
			}
		}
		bots() {
			for (let enemy2 of this.enemies) {
				if (enemy2.px = enemy2.x, enemy2.pd = enemy2.d, enemy2.age += simStepAlias, enemy2.hit = maxFn2(0, enemy2.hit - simStepAlias), enemy2.cold = maxFn2(0, enemy2.cold - simStepAlias), enemy2.burn > 0 && (enemy2.burn -= simStepAlias, this.hit(enemy2, simStepAlias * this.power * 3.56, false)), enemy2.kind === "node" || enemy2.hp <= 0) continue;
				if (enemy2.trait === 23 || enemy2.trait === 24) {
					if (enemy2.age < numericValue10) {
						let clampedValue = clamp((enemy2.age - numericValue9) / (numericValue10 - numericValue9), 0, 1);
						enemy2.x = enemy2.phase * 7.68 + (enemy2.base - enemy2.phase * 7.68) * clampedValue;
						enemy2.y = -2.85 + (enemy2.trait === 24 ? 4.21 : 3.69) * clampedValue + sinFn4(clampedValue * Math.PI) * 4.2;
						enemy2.dx = 0;
						continue;
					}
					enemy2.y = dataObject18[enemy2.kind];
					enemy2.x = enemy2.base;
					enemy2.dx = 0;
					enemy2.trait === 24 ? (enemy2.mark = clamp((enemy2.age - numericValue10) / 4.9, 0, 1), enemy2.mark >= 1 && (enemy2.hp = 0, this.rail.lost++, this.fx("alarm", enemy2.x, enemy2.d, 1, 1, 16752948, "电芯被盗"))) : enemy2.d -= enemy2.speed * simStepAlias * (enemy2.cold > 0 ? .66 : 1);
					continue;
				}
				if (enemy2.trait === 21 || enemy2.trait === 22) {
					enemy2.d = 12.3 + 13.7 * (1 - clamp(enemy2.age / 1.32, 0, 1)) ** 2 + .8 * sinFn4(enemy2.age * 2.1 + enemy2.phase);
					enemy2.x = enemy2.base + .72 * sinFn4(enemy2.age * 1.58 + enemy2.phase);
					enemy2.dx = (enemy2.x - enemy2.px) / simStepAlias;
					enemy2.trait === 22 && enemy2.age > 6.5 && (enemy2.hp = 0);
					continue;
				}
				if (enemy2.officer >= 4) {
					this.shadow(enemy2);
					continue;
				}
				if (enemy2.officer) {
					this.lieutenant(enemy2);
					continue;
				}
				if (enemy2.drop && enemy2.age < numericValue6) {
					enemy2.d -= simStepAlias * 3.4;
					continue;
				}
				enemy2.drop && enemy2.speed < 5.4 && enemy2.d < 12.4 && (enemy2.speed = 7.42);
				let botsChosenValue = enemy2.cold > 0 ? .66 : 1;
				enemy2.trait === 5 && enemy2.d < 15 && enemy2.pd >= 15 - simStepAlias * enemy2.speed && enemy2.speed < 17 && (enemy2.speed *= 1.65, this.fx("warn", enemy2.x, enemy2.d, 1, 1, 16763425));
				enemy2.d -= enemy2.speed * simStepAlias * botsChosenValue;
				let trait = enemy2.trait;
				if (trait >= 11 && (trait === 11 && (enemy2.x = clamp(enemy2.base * cosFn2(enemy2.age * 1.38), -5.7, 5.7), enemy2.y = 1.84 + .52 * sinFn4(enemy2.age * 4)), trait === 12 && (enemy2.x = clamp(enemy2.base + sinFn4(enemy2.age * 2.4) * 1.8, -5.67, 5.67)), trait === 13 && enemy2.d < 20 && enemy2.age < 2.32 && (enemy2.d += enemy2.speed * simStepAlias * botsChosenValue * .87), trait === 14 && (enemy2.d -= enemy2.speed * simStepAlias * botsChosenValue * .7 * sinFn4(enemy2.age * 5), enemy2.x = clamp(enemy2.base + 1.98 * sinFn4(enemy2.age * 2.95), -5.6, 5.6)), trait === 15 && enemy2.d < 19 && enemy2.d > 8 && (enemy2.x += clamp(-enemy2.x, -4 * simStepAlias, 4 * simStepAlias), enemy2.d -= enemy2.speed * simStepAlias * .57 * botsChosenValue), trait === 16 && (enemy2.x = clamp(enemy2.base + cosFn2(enemy2.age * 2.3) * .78, -5.6, 5.6)), trait === 17 && (enemy2.x = clamp(enemy2.base + 2.25 * sinFn4(enemy2.age * 2.7), -5.6, 5.6), enemy2.y = 1.6 + .52 * cosFn2(enemy2.age * 2.7)), trait === 18 && enemy2.d < 12.4 && enemy2.nextPulse > 0 && (this.fireThreat(enemy2, 1), enemy2.nextPulse = 0), trait === 19 && (enemy2.x = clamp(enemy2.base * cosFn2(enemy2.age * 2.32), -5.78, 5.78), enemy2.y = 1.83 + .51 * sinFn4(enemy2.age * 6.4)), trait === 20 && enemy2.d < 22 && enemy2.nextPulse > 0 && (this.spawnPair(enemy2, "skitter"), enemy2.nextPulse = 0)), enemy2.move === 1 && (enemy2.x = clamp(enemy2.base + 1.07 * sinFn4(enemy2.age * 2.35 + enemy2.phase), -5.84, 5.84)), enemy2.move === 2 && !(enemy2.trait === 5 && enemy2.d < 15) && (enemy2.x = clamp(enemy2.base + .62 * sinFn4(enemy2.age * 3.32 + enemy2.phase), -5.84, 5.84)), enemy2.move === 3 && (enemy2.y = 2.18 + .46 * sinFn4(enemy2.age * 3.99 + enemy2.phase), enemy2.x = clamp(enemy2.base + 1.35 * sinFn4(enemy2.age * 2.1 + enemy2.phase), -5.88, 5.88)), enemy2.move === 4 && (enemy2.x = sinFn4(enemy2.age * 1.37 + enemy2.phase) * 2.76), enemy2.move === 5 && enemy2.d > 8 && (enemy2.x += clamp(this.x - enemy2.x, -2.6 * simStepAlias, 2.6 * simStepAlias)), enemy2.dx = (enemy2.x - enemy2.px) / simStepAlias, enemy2.fire) {
					if (this.round >= 6 && (this.warning?.style !== undefined || this.hazards.length >= 8)) {
						enemy2.fire = 0;
						continue;
					}
					let botsConditionFlag = this.route.pace.mode === "summit", botsFallbackValue = enemy2.elite && (botsConditionFlag || this.route.pace.mode === "surge" || this.round >= 5 && this.route.pace.mode !== "reward" && this.t > 45);
					enemy2.d < (botsFallbackValue ? 28.8 : botsConditionFlag ? 25.4 : this.round >= 5 && this.route.pace.mode === "build" && this.t > 50 ? 25.8 : 21.4) && (enemy2.fire = 0, this.fireThreat(enemy2, botsFallbackValue && botsConditionFlag ? 5 : this.round >= 2 && (enemy2.elite || enemy2.trait === 4 || enemy2.trait === 13) ? 3 : 1));
				}
				if (enemy2.trait === 3 && enemy2.d < 24 && enemy2.d > 4 && enemy2.age >= enemy2.nextPulse) {
					enemy2.nextPulse = enemy2.age + 1.18;
					let botsConstantValue = 0;
					for (let enemy of this.enemies) if (enemy.hp > 0 && enemy.hp < enemy.max && absFn4(enemy.x - enemy2.x) < 5 && absFn4(enemy.d - enemy2.d) < 7 && enemy !== enemy2 && (enemy.hp = minFn3(enemy.max, enemy.hp + enemy.max * .26), this.line("beam", enemy2.x, enemy2.d, enemy2.y, enemy, 6881196), ++botsConstantValue === 3)) break;
				}
				enemy2.trait === 7 && enemy2.d < 24 && enemy2.d > 6 && enemy2.age >= enemy2.nextPulse && (enemy2.nextPulse = enemy2.age + 1.76, this.spawnPair(enemy2, "drone"));
			}
		}
		spawnPair(pair, pair2) {
			if (!(this.enemies.length > 88)) for (let pairItem of [-1, 1]) this.enemies.push(this.bot({
				kind: pair2,
				x: clamp(pair.x + pairItem * .96, -5.7, 5.7),
				d: this.rules === 790 ? maxFn2(this.fireLine + 5.5, pair.d + 3) : maxFn2(7, pair.d),
				hp: maxFn2(1, Math.round(pair.max * .16)),
				pattern: pair2 === "drone" ? 3 : 2,
				speed: 12.45,
				t: 0,
				phase: pair.phase + pairItem,
				aggressive: false
			}));
		}
		cross(cross = this.x) {
			let crossConstantValue = 0;
			for (let enemy of this.enemies) if (!(enemy.hp <= 0)) {
				if (enemy.pd > 0 && enemy.d <= 0 && enemy.kind !== "cache") {
					let crossRatio = enemy.pd / (enemy.pd - enemy.d), crossTotal = enemy.px + (enemy.x - enemy.px) * crossRatio, maxFn2Result = maxFn2(absFn4(this.x - enemy.x), this.separation(cross, crossRatio, crossTotal)), crossTotal2 = enemy.r + enemyRadius;
					if (maxFn2Result < crossTotal2) {
						let crossFallbackValue = this.round === 5 && (enemy.kind === "tank" || enemy.kind === "guard" || enemy.elite);
						this.hurt((enemy.kind === "block" ? 5 : enemy.elite ? 7 : enemy.kind === "tank" ? 4 : 2) + this.info.tier, enemy.kind === "block" ? "撞上了红色路障" : "机械军团突破防线", false, false, crossFallbackValue, false, enemy.kind === "block" ? "路障" : "敌军冲撞", enemy.kind === "block" ? "barrier" : "collision");
						this.fx("shock", enemy.x, 0, .22, 1.41, 16736038);
						continue;
					}
					enemy.kind === "block" && maxFn2Result < crossTotal2 + .66 && this.graze();
					enemy.kind !== "block" && this.t < this.route.bossAt && (this.stats.leaks++, this.defense.leak(enemy.x, enemy.elite, this.t) && this.fx("warn", enemy.x, 0, .4, 1, 16745034));
				}
				enemy.d > -5.56 && (this.enemies[crossConstantValue++] = enemy);
			}
			this.enemies.length = crossConstantValue;
			for (let side of this.defense.sides) {
				if (!this.live) break;
				let tickResult = this.defense.tick(side, this.x, this.t);
				tickResult > 0 ? (this.stats.rescues++, this.fx("guard", this.x, 0, .54, 1, colorAccent, "回防")) : tickResult < 0 && (this.stats.failures++, side.counter = maxFn2(side.counter, -tickResult));
			}
			if (this.live && !this.warning && !this.incident && !(this.physical && this.boss)) for (let side of this.defense.sides) {
				if (!side.counter) continue;
				let crossTotal = side.name + "路反击", crossConstantValue = 1.8;
				this.warning = {
					spots: [-side.sign * 2.94],
					radius: 3.54,
					time: crossConstantValue,
					ttl: crossConstantValue,
					safe: side.sign * 3.14,
					power: side.counter,
					flank: crossTotal
				};
				side.counter = 0;
				this.fx("alarm", this.x, 0, 2, 1, 16738359, crossTotal);
				break;
			}
		}
		collectStep() {
			this.coreWait && this.passed && !this.gate && this.t - this.route.gates[this.passed - 1].time < .25 && (this.coreX = 3.92 * this.coreWait, this.coreWait = 0, this.coreDrop = 2.21, this.coreReady = this.t + 21, this.stats.coreDrops++);
			this.coreDrop && (this.coreDrop = maxFn2(0, this.coreDrop - simStepAlias), this.coreDrop <= .52 && absFn4(this.coreX - this.x) < 1.36 && (this.late.arm(6, this.t), this.coreCount++, this.stats.cores++, this.coreDrop = 0, this.round > 30 && (this.overdrive = maxFn2(3, this.overdrive)), this.charge(12), this.powers.collect(this), this.fx("loot", this.x, 0, 1.56, 1, colorBright, "星核反攻")));
		}
		shadow(shadow) {
			let shadowChosenValue = shadow.officer === 4 ? -1 : 1;
			shadow.x = shadowChosenValue * (3.63 + 1.1 * cosFn2(shadow.age * 1.31 + shadow.phase));
			shadow.d = 12.8 + 1.12 * sinFn4(shadow.age * 1.63 + shadow.phase);
			shadow.y = 1.38 + .23 * cosFn2(shadow.age * 3);
			shadow.dx = (shadow.x - shadow.px) / simStepAlias;
			!this.warning && this.bossGuard <= 0 && (shadow.nextPulse -= simStepAlias);
		}
		echoAttack() {
			for (let enemy2 of this.enemies) {
				if (enemy2.officer < 4 || enemy2.hp <= 0 || enemy2.nextPulse > 0) continue;
				if (this.physical) {
					if (this.bossWait > 0 || this.retreat) return false;
					let echoAttackChosenValue = this.late.tier >= 7 ? this.enemies.find((enemy) => enemy !== enemy2 && enemy.officer >= 4 && enemy.hp > 0) : undefined, killEnemyResult = this.warning = killEnemy(this, enemy2, echoAttackChosenValue);
					return this.bossWait = killEnemyResult.time, this.fx("alarm", enemy2.x, enemy2.d, enemy2.y, 1, 12950271, killEnemyResult.pursuit), true;
				}
				let echoAttackTotal = 6 + (this.seed + this.round * 5 + enemy2.officer * 3) % 9, applyGateResult2 = applyGate(echoAttackTotal, 0, this.x, true);
				for (let count = applyGateResult2; count; count = count.next) count.pursuit = "残影 · " + getBoss(echoAttackTotal).skill;
				let echoAttackFallbackValue = this.late.tier >= 7 && this.enemies.find((enemy) => enemy !== enemy2 && enemy.officer >= 4 && enemy.hp > 0);
				if (echoAttackFallbackValue) {
					let echoAttackTotal = 6 + (this.seed + this.round * 5 + echoAttackFallbackValue.officer * 3) % 9, applyGateResult = applyGate(echoAttackTotal, 0, applyGateResult2.safe ?? this.x, true);
					applyGateResult2.next = applyGateResult;
					applyGateResult.next = undefined;
					applyGateResult2.step = 1;
					applyGateResult.step = 2;
					applyGateResult2.total = applyGateResult.total = 2;
					applyGateResult.pursuit = "残影 · " + getBoss(echoAttackTotal).skill;
					echoAttackFallbackValue.nextPulse = 8;
				}
				return this.warning = applyGateResult2, this.hazards.length = 0, this.bossWait = chainTime(applyGateResult2) + .75, enemy2.nextPulse = 8, this.fx("alarm", this.x, 0, 1.6, 1, 16746586, applyGateResult2.pursuit), true;
			}
			return false;
		}
		bossStep() {
			let getBossResult = getBoss(this.round), bossStepFallbackValue2 = getBossResult?.motif ?? -1;
			if (this.t < this.route.bossAt || this.rail.on && !this.rail.ready) {
				if (this.incident) return;
				let height = this.route.fronts?.[this.front];
				if (height && this.t >= height.time && (this.front++, !this.warning && this.t - height.time < .3 && !this.rail.guard && !this.enemies.some((enemy) => enemy.trait === 24))) {
					helperFunction3(this, height);
					return;
				}
				if (getBossResult && this.t >= this.omenAt && this.t < this.route.bossAt - 9 && !this.warning) {
					let bossStepChosenValue = this.round >= 9 && this.omens % 3 === 1 ? this.duel.followup(this, 1) : applyGate(this.round, this.omens, this.x, false), incident = this.route.incidents[this.incidentIndex];
					if (incident && this.omens && incident.time < this.t + chainTime(bossStepChosenValue) + .18) {
						this.omenAt = incident.end + (incident.left || 0) * 2.25 + .31;
						return;
					}
					if (this.omens++, this.t + chainTime(bossStepChosenValue) >= this.route.bossAt - .9) {
						this.omenAt = 1 / 0;
						return;
					}
					this.warning = bossStepChosenValue;
					let bossStepConditionFlag = this.route.pace.mode === "reward", bossStepChosenValue2 = this.round < 9 ? 25.8 : this.round < 15 ? 22.6 : this.round < 21 ? 19.8 : 17.9;
					this.omenAt = this.t + maxFn2(bossStepChosenValue2 + (bossStepConditionFlag ? 6 : 0), chainTime(bossStepChosenValue) + 7);
					this.hazards.length = 0;
					this.fx("alarm", this.x, 0, 2, 1, 16738359, bossStepChosenValue.pursuit || getBossResult.skill);
					return;
				}
				for (; this.route.raids[this.raid] < this.t - .36;) this.raid++;
				if (!this.warning && this.t >= this.route.raids[this.raid] && (bossStepFallbackValue2 < 0 || this.omenAt - this.t > 1.9) && (this.route.incidents[this.incidentIndex]?.time ?? 1 / 0) > this.t + 1.64) {
					this.raid++;
					let bossStepConditionFlag = this.t >= this.route.pressureAt, clampedValue = clamp(this.x, -5.1, 5.1), bossStepItems = [clampedValue], bossStepChosenValue = bossStepConditionFlag ? maxFn2(1.12, 1.29 - .028 * this.round) + this.route.pace.warning : 1.62 - .045 * this.round + this.route.pace.warning;
					bossStepConditionFlag && this.raid % 2 === 0 && bossStepItems.push(clampedValue > 0 ? -3.72 : 3.72);
					this.round >= 6 && this.route.pace.mode !== "reward" && this.raid % 3 === 0 && bossStepItems.splice(0, bossStepItems.length, -4, 0, 4);
					let mode = this.route.pace.mode, bossStepChosenValue2 = mode === "summit" ? 6 : mode === "surge" ? 5 : 4, bossStepFallbackValue = bossStepConditionFlag && (mode !== "reward" || this.round >= 7 && this.raid % 2 === 1), bossStepChosenValue3 = bossStepItems.length > 2 ? 1.13 : bossStepFallbackValue ? 1.58 + minFn3(.2, this.round * .014) : 1.34;
					this.warning = {
						spots: bossStepItems,
						time: bossStepChosenValue,
						ttl: bossStepChosenValue,
						radius: bossStepChosenValue3,
						power: bossStepChosenValue2,
						heavy: bossStepFallbackValue,
						safe: bestLaneSpot(bossStepItems, bossStepChosenValue3, this.x)
					};
					this.fx("alarm", this.x, 0, 2, 1, 16738359, bossStepFallbackValue ? "破甲重击" : "空袭预警");
				}
				return;
			}
			let boss = this.info.boss, tier = this.info.tier;
			if (!this.boss) {
				let bossStepProduct = this.route.pace.boss * (this.round === 5 ? 49 : this.round >= 9 ? 1.26 * handler19(this.round) : 1), bossStepChosenValue = handler21(this) ? Math.floor([
					26600,
					41700,
					58600
				][this.round - 6] * this.rail.strength * 2.44) : Math.ceil(6850 * totalHelper2(this.round) * (1 + minFn3(1.6, .085 * (this.round - 1))) * bossStepProduct * (this.round >= 8 ? 1.13 : 1));
				if (this.physical) {
					this.hazards = [];
					this.enemies = [];
					this.warning = undefined;
					this.fractures = 0;
					for (let side of this.defense.sides) side.counter = 0, side.until = 0;
				} else this.revision >= 792 && this.round >= 10 && (this.enemies = this.enemies.filter((enemy) => enemy.kind !== "block" ? true : (this.fx("shock", enemy.x, enemy.d, .31, 1.16, 10086399), false)));
				this.boss = this.bot({
					kind: "boss",
					x: 0,
					t: 0,
					d: 35,
					hp: bossStepChosenValue,
					speed: 0,
					pattern: 0,
					phase: 0,
					aggressive: false
				});
				this.route.invader >= 0 && (this.boss.trait = this.route.invader + 11);
				this.bossGuard = .54;
				this.bossWait = this.rail.on && this.round === 8 ? 6.5 : getBossResult ? .88 : 1.43 + this.route.pace.delay;
				this.bossPhase = 0;
				this.half = false;
				this.nodes = handler21(this) && this.round === 8 || bossStepFallbackValue2 === 2 || bossStepFallbackValue2 === 3 ? 3 : 2;
				this.breach = 0;
				for (let bossStepItem of this.nodes === 3 ? [
					-1,
					0,
					1
				] : [-1, 1]) this.enemies.push(this.bot({
					kind: "node",
					x: bossStepItem * 2.77,
					d: 36,
					hp: Math.round(bossStepChosenValue * (this.nodes === 3 ? .141 : .194) * (this.late.bonus ? .7 : 1)),
					t: 0,
					speed: 0,
					pattern: 0,
					phase: bossStepItem,
					aggressive: false
				}));
				this.fx("boss", 0, 17, 3, 1, 16745511, this.commander + (this.late.bonus ? " · 削盾" : ""));
			}
			let boss2 = this.boss;
			boss2.age += simStepAlias;
			boss2.hit = maxFn2(0, boss2.hit - simStepAlias);
			boss2.pd = boss2.d;
			boss2.px = boss2.x;
			boss2.cold = maxFn2(0, boss2.cold - simStepAlias);
			this.bossGuard = maxFn2(0, this.bossGuard - simStepAlias);
			this.bossWait -= simStepAlias;
			this.breach = maxFn2(0, this.breach - simStepAlias);
			this.charge(simStepAlias * 3.7);
			let bossStepProduct = boss2.age * (.844 + boss * .075);
			if (boss2.d = 15.5 + 19.5 * (1 - clamp(boss2.age / .94, 0, 1)) ** 3 + .88 * sinFn4(bossStepProduct * 1.5), boss2.y = boss === 2 ? 3 + .44 * sinFn4(bossStepProduct * 2) : boss === 4 ? 2.6 + .32 * cosFn2(bossStepProduct * 3) : 2.1, boss2.x = boss === 3 ? 3.2 * Math.tanh(2 * sinFn4(bossStepProduct)) : boss === 1 ? 2.9 * sinFn4(bossStepProduct * .68) : 3.1 * sinFn4(bossStepProduct), this.round >= 9 && this.duel.move(boss2, !!this.nodes, this.half), this.physical) {
				let retreat = this.retreat;
				if (retreat) {
					let clampedValue = clamp((this.t - retreat.at) / .64, 0, 1), bossStepProduct = clampedValue * clampedValue * (3 - 2 * clampedValue);
					boss2.x = retreat.x + (boss2.x - retreat.x) * bossStepProduct;
					boss2.d = retreat.d + (boss2.d - retreat.d) * bossStepProduct;
					boss2.y = retreat.y + (boss2.y - retreat.y) * bossStepProduct;
					clampedValue === 1 && (this.retreat = undefined);
				}
				this.warning?.weapon && spawnProjectile(boss2, this.warning.weapon);
			}
			if (this.nodes) {
				this.round < 9 && (boss2.x *= .435);
				for (let enemy of this.enemies) enemy.kind === "node" && (enemy.x = boss2.x + enemy.phase * (2.73 + .23 * sinFn4(boss2.age * 2.28)), enemy.d = boss2.d - 2.41 + .16 * sinFn4(boss2.age * 1.76 + enemy.phase), enemy.y = boss2.y * .73 + .34 + .21 * sinFn4(boss2.age * 4.3 + enemy.phase), bossStepFallbackValue2 === 2 && (enemy.x = 3.49 * sinFn4(bossStepProduct + enemy.phase * 1.42), enemy.d = boss2.d - 4.8 + enemy.phase * 2.13), bossStepFallbackValue2 === 3 && (enemy.x = boss2.x + enemy.phase * 3.42, enemy.d = boss2.d - 2.22, enemy.y = 1.24), bossStepFallbackValue2 === 4 && (enemy.x = enemy.phase * (3.19 + 1.07 * cosFn2(bossStepProduct)), enemy.y = 2.15), enemy.dx = (enemy.x - enemy.px) / simStepAlias);
			}
			if (boss2.dx = (boss2.x - boss2.px) / simStepAlias, this.round >= 9 && (this.duel.step(this, boss2), !this.live || this.duel.active)) return;
			if (this.late.tier) {
				if (this.late.aim(this, boss2), !this.live) return;
				let hullBonusResult = hullBonus(this);
				if (this.half && this.late.tier >= 3 && !this.warning && this.bossGuard <= 0 && this.bossPhase && (!hullBonusResult || this.bossPhase % bossSkillIndex(hullBonusResult) === 0) && this.echoAttack()) return;
			}
			if (this.physical) {
				if (this.warning || this.bossWait > 0 || this.bossGuard > 0 || this.retreat) return;
				let hitEnemyResult = this.warning = hitEnemy(this, boss2, this.bossPhase++);
				this.bossWait = hitEnemyResult.time;
				this.late.weak = undefined;
				this.fx("alarm", boss2.x, boss2.d, boss2.y, 1, 16757622, hitEnemyResult.pursuit);
				return;
			}
			if (this.revision === 792 && this.round >= 10 && this.arts.cast(this) || this.bossWait > 0 || this.bossGuard > 0 || this.warning || this.rail.flight > 0) return;
			let counterValue = this.bossPhase++, invader = this.route.invader;
			if (invader >= 0 && counterValue % 4 === 0) {
				let bossStepChosenValue = (counterValue + this.round) % 2 ? 1 : -1;
				this.enemies.push(this.bot({
					kind: "guard",
					trait: 11 + invader,
					x: bossStepChosenValue * 3.8,
					d: boss2.d + 1,
					hp: Math.ceil(boss2.max * .009),
					pattern: 0,
					speed: 6.22,
					t: 0,
					phase: bossStepChosenValue,
					aggressive: invader === 7
				}));
			}
			if (getBossResult && counterValue % 2 === 0) {
				let bossStepFallbackValue = this.round >= 15 && counterValue % 6 === 0, applyGateResult = this.warning = applyGate(this.round, counterValue / 2, this.x, true, bossStepFallbackValue);
				if (this.bossWait = chainTime(applyGateResult) + .77, (bossStepFallbackValue || this.round >= 9) && (this.hazards = []), bossStepFallbackValue2 === 5 && !bossStepFallbackValue) for (let bossStepItem of [
					-3.6,
					-1.8,
					1.8,
					3.6
				]) this.enemies.push(this.bot({
					kind: "drone",
					x: bossStepItem,
					d: boss2.d + 3,
					hp: Math.round(boss2.max * .005),
					t: 0,
					speed: 6.6,
					pattern: 3,
					phase: bossStepItem,
					aggressive: false
				}));
				this.fx("alarm", this.x, 0, 2, 1, 16734496, bossStepFallbackValue ? getBossResult.finisher : getBossResult.skill);
				return;
			}
			if (this.round >= 9 && counterValue % 2 === 1) {
				let followupResult = this.warning = this.duel.followup(this, counterValue);
				if (this.hazards.length = 0, this.bossWait = chainTime(followupResult) + (this.half ? .51 : .84), this.half || this.round >= 12) for (let bossStepItem of [-1, 1]) {
					let bossStepProduct = bossStepItem * (this.duel.profile.motion % 2 ? 4.53 : 3.79);
					this.enemies.push(this.bot({
						kind: bossStepItem > 0 ? "drone" : "skitter",
						x: bossStepProduct,
						d: boss2.d + 4,
						hp: Math.ceil(boss2.max * .004),
						t: 0,
						speed: 5.12,
						pattern: 3,
						phase: bossStepItem,
						aggressive: false
					}));
				}
				this.fx("alarm", this.x, 0, 2, 1, 16740420, followupResult.pursuit);
				return;
			}
			if (counterValue % 2 === 1) {
				if (this.fireThreat(boss2, this.round === 1 ? this.half ? 3 : 1 : boss === 2 || this.half ? 5 : 3), boss === 2 || boss === 4 || tier > 1 || this.half) for (let bossStepItem of [-1, 1]) this.enemies.push(this.bot({
					kind: boss === 2 ? "drone" : "skitter",
					x: bossStepItem * 3.72,
					d: boss2.d,
					hp: Math.round(14 * totalHelper2(this.round)),
					speed: 7.31,
					pattern: 1,
					t: 0,
					phase: bossStepItem,
					aggressive: false
				}));
			} else {
				let clampedValue = clamp(this.x, -4.63, 4.63), invader = this.route.invader, bossStepChosenValue = invader >= 0 && counterValue % 4 === 2 ? invader % 3 === 0 ? [-4.2, .73] : invader % 3 === 1 ? [4.1, -.96] : [
					-4,
					0,
					4
				] : boss === 1 && counterValue % 4 === 2 ? [-3.76, 3.76] : boss === 3 && counterValue % 4 === 2 ? [
					-4,
					0,
					4
				] : this.half ? [clampedValue, clampedValue >= 0 ? -3.17 : 3.17] : [clampedValue], maxFn2Result = maxFn2(1.04, 1.36 - tier * .067 - (this.half ? .16 : 0) + this.route.pace.warning), bossStepConditionFlag = this.round >= 2;
				this.warning = {
					spots: bossStepChosenValue,
					time: maxFn2Result,
					ttl: maxFn2Result,
					radius: bossStepChosenValue.length > 2 ? 1.2 : 1.64 + boss * .068,
					safe: bestLaneSpot(bossStepChosenValue, bossStepChosenValue.length > 2 ? 1.2 : 1.64 + boss * .068, this.x),
					power: 5 + tier + Number(this.half),
					heavy: bossStepConditionFlag
				};
				this.fx("alarm", clampedValue, 0, 3, 1, 16728642, bossStepConditionFlag ? "破甲重击" : "离开红区");
			}
			this.bossWait = (this.half ? 1.84 : 2.18) - tier * .067 + this.route.pace.delay - (this.round >= 3 ? minFn3(.25, .08 + .011 * this.round) : 0);
		}
		support() {
			return this.energy < 100 || this.surgeCD > 0 || !this.live ? false : (this.rail.mode === 5 && (this.rail.cool = 0), this.fractures = 0, this.casts++, this.energy = 0, this.surgeCD = this.supportCooldown, this.burstTimer = 1.13, this.overdrive = maxFn2(this.overdrive, 3.32 + this.skill("boost")), this.invincible = Math.max(this.invincible, 1.32), this.skill("resupply") && this.addArmor(this.skill("resupply")), this.levels.support >= 5 && this.warning?.heavy && this.warning.spots.some((spot) => absFn4(spot - this.x) < this.warning.radius) && (this.addArmor(1), this.fx("guard", this.x, 0, 1, 1, colorAccent, "拦截重击 · 补盾")), this.intercept(1 / 0, undefined, true), this.hiddenGear & 2 && this.addArmor(1), this.late.arm(5, this.t), this.powers.support(this), this.fx("support", this.x, 0, 1, 1, 5565183, "火力支援", "engage"), true);
		}
		surgeStep() {
			if (this.burstTimer <= 0) return;
			let surgeStepProduct = (1.13 - this.burstTimer) * 32;
			this.burstTimer -= simStepAlias;
			let surgeStepProduct2 = (1.13 - this.burstTimer) * 32;
			for (let enemy of this.enemies) if (!(enemy.d < 0 || enemy.hp <= 0 || enemy.pd < surgeStepProduct || enemy.d > surgeStepProduct2)) {
				if (enemy.kind === "block") {
					enemy.hp = 0;
					this.fx("shock", enemy.x, enemy.d, .18, 2, colorAccent);
					continue;
				}
				this.hit(enemy, this.mastery.strength.support * this.power * (46 + 19 * this.levels.support) + (enemy.kind === "node" ? enemy.max * .23 : 0), false);
				this.stats.shock++;
			}
			this.boss && this.boss.pd >= surgeStepProduct && this.boss.d <= surgeStepProduct2 && (this.hit(this.boss, (110 + 35 * this.levels.support) * this.mastery.strength.support * this.power + this.boss.max * .059), this.stats.shock++);
		}
		advance() {
			this.fusion.reset();
			this.coreCount = this.coreWait = this.coreDrop = this.coreReady = 0;
			let count = this.defense.count;
			this.purist.afterChest(this);
			this.revision >= 794 && this.round >= 34 && this.hullWins[motionIndex(this.round, this.duel.profile.motion)]++;
			this.round++;
			this.rail.on && (this.heal(45), this.steer.stop(), this.steer.x = this.steer.prev = this.steer.target = 0);
			this.fractures = 0;
			this.revived = false;
			this.formationPulse = 0;
			this.defense = new GameClass10(this.round);
			this.defense.count = count;
			this.level = totalHelper3(this.round);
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
			this.squads.forEach((squad, advanceIndex) => {
				squad.cool = .015 * (advanceIndex % 7);
			});
			this.route = this.nextPlan();
			let advanceConditionFlag = this.route.pace.mode === "reward";
			advanceConditionFlag && (this.surgeCD = 0);
			this.energy = advanceConditionFlag ? 100 : maxFn2(this.energy, 30);
			this.heal(12 + 18 * this.skill("mend") + (advanceConditionFlag ? Math.ceil(this.maxHP * .16) : 0));
			this.addArmor(this.skill("aegis"));
			advanceConditionFlag && (this.overdrive = 6);
			this.rerolls = 0;
			this.rng = seededRng(this.seed ^ Math.imul(this.round, 146699));
			this.late.reset(this);
			this.powers.reset(this);
			this.spawn();
		}
		deal(deal = []) {
			let dealChosenValue = this.rules === 770 && this.rail.on ? itemsHelper5(this) : itemsHelper3(this.seed, this.round, this.marks, this.rerolls, deal, this.deck, this.trail, this.hp < this.maxHP * .48, this.skills, this);
			return this.rules === 790 ? this.purist.cards(this, dealChosenValue) : dealChosenValue;
		}
		replaceOffer() {
			return this.choosing ? this.rules === 770 && this.rail.on ? (this.rerolls++, this.cards = this.deal(), true) : (this.rerolls++, this.cards = this.deal(this.cards), true) : false;
		}
		chooseCard(card, card2 = false) {
			if (!this.choosing || !this.cards.includes(card) || card === "flankLine" && (this.soldiers < 2 || this.skills.flankLine)) return false;
			card2 === 795 ? this.mobilize() : card2 && (this.revision === 794 || this.revision === 796) && (this.revision === 794 && this.petTeam.reverse(), this.revision = card2 === 797 ? 797 : 796);
			let cardItem = itemsHelper4(this)[this.cards.indexOf(card)];
			cardItem !== undefined && this.late.levels[cardItem]++;
			this.prior = this.earned;
			this.cards = [];
			let talentByKey2 = talentByKey[card], path = talentByKey2.path, armyRank = this.armyRank, rankXP = this.rankXP, soldiers = this.soldiers, height = dataObjectHelper5(this, talentByKey2);
			if (talentByKey2.basic && talentByKey2.stat && talentByKey2.amount && (this.cardTotals[card] = (this.cardTotals[card] ?? this.skill(card) * talentByKey2.amount) + height.amount), height.haste && (this.speedBonus[card] = (this.speedBonus[card] ?? this.skill(card) * 25) + height.haste), this.rules === 790 && this.purist.select(this, path), this.lastPick = path, this.skills[card] = this.skill(card) + 1, talentByKey2.item && this.attachKit(moduleById[talentByKey2.item]), this.invest(path, 4, talentByKey2.branch), talentByKey2.basic) {
				let stat = talentByKey2.stat, amount = height.amount;
				if (stat === "men") this.recruit(amount);
				else if (stat === "hp") this.heal(amount);
				else if (stat === "armor") this.addArmor(amount);
				else if (stat) {
					let cardItem = this[stat];
					this[stat] = minFn3(statCapFor(this, stat), cardItem + amount);
					stat === "maxHP" && this.heal(this[stat] - cardItem);
					stat === "squadRank" && this.recruit(2);
				}
				talentByKey2.item === "plate" && this.addArmor(2);
				(talentByKey2.item === "aegis" || card === "bulkLife") && this.addArmor(1);
				card === "chargeAir" && (this.energy = 100, this.surgeCD = 0);
			} else if (!talentByKey2.branch) {
				if (path === "troop" && this.recruit(card === "rally" ? 12 : card === "banner" ? 7 : 5), path === "gun" && !talentByKey2.tiers && (this.force += chosenHelper23(this)), path === "life") {
					let cardChosenValue = card === "heart" ? 65 : chosenHelper24(this);
					this.maxHP += cardChosenValue;
					this.heal(cardChosenValue + 14 + (card === "patch" ? 45 : 0));
					card === "patch" && this.addArmor(1);
				}
				card === "aegis" && this.addArmor(2);
				(card === "resupply" || path === "mech") && this.addArmor(1);
				path === "support" && card !== "refuel" && (this.charge(25), this.supply++);
				card === "refuel" && (this.surgeCD = maxFn2(0, this.surgeCD - 2));
				path === "pet" && this.companion++;
				path === "mech" && this.shell++;
				path === "side" && this.mount++;
			}
			this.recalc();
			this.advance();
			let cardFallbackValue = talentByKey2.stat || (talentByKey2.item ? moduleById[talentByKey2.item].slot : card), cardChosenValue = path === "troop" ? this.armyRank - armyRank : 0, cardChosenValue2 = card === "refuel" ? "手动支援冷却 " + this.supportCooldown + " 秒" : height.name + (height.haste ? " +" + height.haste + "%" : "") + (talentByKey2.basic || talentByKey2.branch ? "" : " Lv." + this.skill(card));
			return path === "troop" && (cardChosenValue ? cardChosenValue2 += " · 全军 +" + cardChosenValue + " 阶" : soldiers === statCaps.men && this.rankXP > rankXP && (cardChosenValue2 += " · 训练 " + this.rankXP + "/12")), cardItem !== undefined && (cardChosenValue2 += " · " + totalHelper4(cardItem, this.late.levels[cardItem])), this.signal(path, cardFallbackValue, talentByKey2.name, 4, cardChosenValue2, true, cardChosenValue, talentByKey2.item), true;
		}
		snapshot() {
			let rail = this.rail;
			return {
				cardTotals: { ...this.cardTotals },
				speedBonus: { ...this.speedBonus },
				sectorCredits: this.sector.credits,
				express: rail.save(),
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
				modules: this.modules.map((module) => ({ ...module })),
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
		static restore(restore) {
			let restoreInstance = new UnitEntity(restore.seed, restore.setup, restore.version === 21 ? 795 : restore.version >= 20 ? 797 : restore.version >= 19 ? 796 : restore.version >= 18 ? 794 : restore.version >= 17 ? 793 : restore.version >= 16 ? 792 : restore.version >= 15 ? 791 : restore.version >= 14 ? 790 : 770), { known: restoreValue, soldiers: restoreValue2, setup: restoreValue3, lane: restoreValue4, modules: restoreValue5, chipLevels: restoreValue6, tasksWon: restoreValue7, express: restoreValue8, pureState: restoreValue9, hullWins: restoreValue10, ...restoreValue11 } = restore;
			if (restoreInstance.revision >= 794 && restoreValue10?.length === 12 && (restoreInstance.hullWins = restoreValue10.slice()), restoreInstance.rules === 790 && restoreInstance.purist.restore(restoreValue9, restore.round, restoreInstance.revision === 790), restoreInstance.sector.credits = restore.sectorCredits || 0, restoreValue8 && Object.assign(restoreInstance.rail, restoreValue8, { points: restoreValue8.points.slice() }), delete restoreValue11.focus, Object.assign(restoreInstance, restoreValue11, {
				cardTotals: { ...restore.cardTotals },
				speedBonus: { ...restore.speedBonus },
				known: new Set(restoreValue),
				load: { ...restore.load },
				skills: { ...restore.skills },
				levels: {
					...emptyBuildLevels(),
					...restore.levels
				},
				stats: {
					...restoreInstance.stats,
					...restore.stats
				},
				cards: restore.cards.slice(),
				gearLevel: { ...restore.gearLevel }
			}), restoreInstance.forms = { ...restore.forms }, restoreInstance.deck = (restore.deck || Array.from(new Set([...Object.keys(restoreInstance.skills), ...restore.cards]))).slice(), restoreInstance.defense = new GameClass10(restoreInstance.round), restoreInstance.defense.count = restore.pendingKills ?? 0, restoreInstance.defense.rewards = restore.roadBounties ?? Math.floor(restore.kills / (restore.round === 1 ? 45 : 180)), restoreInstance.stats.evolutions ??= 0, restoreInstance.stats.fusions ??= 0, restoreInstance.stats.fieldHits ??= 0, restoreInstance.stats.damage ??= 0, restoreInstance.stats.linksFound ??= 0, restoreInstance.marks = {
				...emptyBuildLevels(),
				...restore.marks
			}, restoreInstance.trail = (restore.trail || []).slice(), !restore.version) {
				restoreInstance.maxHP = 100 + restoreValue3.base.life * 12;
				restoreInstance.hp = Math.ceil(restoreInstance.maxHP * restore.hp / (5 + restoreValue3.base.life));
				for (let keyName of Object.keys(restoreInstance.levels)) restoreInstance.marks[keyName] = restoreInstance.levels[keyName] * (restoreInstance.levels[keyName] + 1) / 2;
			}
			Array.isArray(restoreValue6) && (restoreInstance.late.levels = restoreInstance.late.levels.map((level, restoreIndex) => Number.isSafeInteger(restoreValue6[restoreIndex]) ? clamp(restoreValue6[restoreIndex], 0, restoreInstance.round) : 0));
			restoreInstance.late.completed = Number.isSafeInteger(restoreValue7) ? maxFn2(0, restoreValue7) : 0;
			restoreInstance.mastery.update(restoreInstance.marks);
			restoreInstance.late.reset(restoreInstance);
			restoreInstance.powers.reset(restoreInstance);
			restoreInstance.level = totalHelper3(restoreInstance.round);
			restoreInstance.info = stageInfo(restoreInstance.level);
			restoreInstance.modules = (restoreValue5 || []).map((restoreItem) => ({ ...restoreItem }));
			restoreInstance.kit = { ...restore.kit };
			for (let slotKey of slotKeys) slotKey !== "gun" && restoreInstance.load[slotKey] && (restoreInstance.kit[restoreInstance.load[slotKey]] ||= maxFn2(1, restoreInstance.gearLevel[slotKey]));
			return restoreInstance.sideTeam = restoreInstance.lineup("side").filter((restoreItem) => restoreItem !== restoreInstance.load.side).reverse(), restoreInstance.petTeam = restoreInstance.lineup("pet").filter((restoreItem) => restoreItem !== restoreInstance.load.pet), restoreInstance.revision < 795 && restoreInstance.petTeam.reverse(), restoreInstance.distance = restore.distance ?? restoreInstance.elapsed * 8, restoreInstance.steer.command(restoreValue4 ?? 0), restoreInstance.steer.x = restoreInstance.steer.prev = restoreInstance.steer.target, restoreInstance.setMen(restoreValue2 + 1, true), restoreInstance.squads.forEach((squad, restoreIndex) => squad.cool = .015 * (restoreIndex % 7)), restoreInstance.rng = seededRng(restoreInstance.seed ^ Math.imul(restoreInstance.round, 146699)), restoreInstance.invincible = 1.1, restoreInstance.sideTime = restoreInstance.petTime = restoreInstance.swarmTime = 0, restoreInstance.mechTime = .68, restoreInstance.airTime = maxFn2(.58, 2.93 - restoreInstance.skill("wing") * .41), restoreInstance.route = restoreInstance.nextPlan(), !restoreInstance.choosing && restoreInstance.route.pace.mode === "reward" && (restoreInstance.overdrive = 6), restoreInstance.recalc(), restoreInstance.gate = undefined, restoreInstance.enemies = [], restoreInstance.events = [], restoreInstance.next = 0, restoreInstance.choosing || restoreInstance.spawn(), restoreInstance;
		}
		step() {
			if (!(this.end || this.choosing)) {
				if (this.warning?.wind && helperFunction4(this), this.steer.step(simStepAlias), this.elapsed += simStepAlias, this.rail.approach(this)) {
					for (let stepConstantValue = 0; stepConstantValue < this.men; stepConstantValue++) moveEnemy(this.squads[stepConstantValue], stepConstantValue, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1);
					return;
				}
				if (this.distance += simStepAlias * this.route.scroll, this.reflexTime = maxFn2(0, this.reflexTime - simStepAlias), this.crownTime = maxFn2(0, this.crownTime - simStepAlias), this.chest) {
					let chest = this.chest;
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
					for (let stepConstantValue = 0; stepConstantValue < this.men; stepConstantValue++) moveEnemy(this.squads[stepConstantValue], stepConstantValue, this.men, this.x, this.steer.bank, simStepAlias, false, this.wingLine ? 0 : -1);
					chest.age += simStepAlias;
					chest.d = maxFn2(0, chest.d - simStepAlias * this.route.scroll);
					let clampedValue = clamp(chest.age / .76, 0, 1), clampedValue2 = clamp(1 - chest.d / 7, 0, 1);
					chest.y = .13 + 2.1 * (1 - clampedValue) + sinFn4(clampedValue * Math.PI) * 1.75 + .12 * sinFn4(6 * chest.age) + clampedValue2 * .7;
					chest.x += clamp(this.x - chest.x, -40 * simStepAlias * clampedValue2, 40 * simStepAlias * clampedValue2);
					chest.d < 1.24 && absFn4(chest.x - this.x) < .86 && (this.chest = undefined, this.cards = this.deal());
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
				this.live && ((this.rail.on || this.rail.mode >= 0) && (this.rail.tick(this), this.rail.dive(this), !this.live) || (this.surgeStep(), this.live && (this.score >= items24[0] && this.late.step(this), this.powers.tick(this), this.live && (this.rules === 790 && this.purist.active && (this.purist.tick(this, simStepAlias), !this.live) || (this.squadStep(), this.live && (this.drones(), this.live && this.fly(), this.live && this.cross(this.steer.prev)))))));
			}
		}
	};
	var numericValue18 = 12, runTicks = (ticks) => Math.round(ticks.elapsed * 120);
	function runSummary(summary) {
		let joinedText = [
			runTicks(summary),
			summary.score,
			summary.totalKills,
			summary.cleared,
			Math.floor(summary.distance),
			summary.hp,
			summary.force,
			summary.soldiers,
			summary.armyRank,
			summary.rounds,
			summary.casts,
			summary.passed,
			summary.cards.join(",")
		].join("/"), purist = summary.purist;
		return summary.revision >= 791 ? joinedText + "/" + summary.revision + "/" + [
			purist.path,
			purist.picks,
			purist.casts,
			+!!purist.active
		].join(",") + (summary.revision >= 794 && summary.round >= 34 ? "/" + summary.hullWins.join(",") : "") : summary.rules === 790 ? joinedText + "/790/" + [
			purist.path,
			purist.picks,
			purist.casts
		].join(",") : joinedText;
	}
	var textValue2 = "gatefront.endless.3";
	function dataObjectHelper6() {
		return {
			...handler13(),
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
	var safeCount = (safeCount2) => typeof safeCount2 == "number" && Number.isSafeInteger(safeCount2) && safeCount2 >= 0 ? safeCount2 : 0;
	function fallbackHelper(timeValue) {
		return !!timeValue && items14.every((item) => Number.isInteger(timeValue[item.key]) && timeValue[item.key] >= 0 && timeValue[item.key] <= item.prices.length);
	}
	function fallbackHelper2(timeValue) {
		return !!timeValue && !!timeValue.setup && fallbackHelper(timeValue.setup.base) && !!timeValue.levels && buildSlots.every((buildSlot) => buildSlot === "life" && !timeValue.version || timeValue.levels[buildSlot] === safeCount(timeValue.levels[buildSlot])) && !!timeValue.load && !!timeValue.gearLevel && timeValue.load.gun && slotKeys.every((slotKey) => (!timeValue.load[slotKey] || moduleById[timeValue.load[slotKey]]?.slot === slotKey) && timeValue.gearLevel[slotKey] === safeCount(timeValue.gearLevel[slotKey])) && (timeValue.pendingKills === undefined || timeValue.pendingKills === safeCount(timeValue.pendingKills) && timeValue.pendingKills < 120) && (timeValue.distance === undefined || Number.isFinite(timeValue.distance) && timeValue.distance >= 0 && Number.isFinite(timeValue.lane)) && (timeValue.surgeCD === undefined || Number.isFinite(timeValue.surgeCD) && timeValue.surgeCD >= 0 && timeValue.surgeCD <= 16) && (!timeValue.lastPick || buildSlots.includes(timeValue.lastPick)) && (timeValue.kit === undefined || !!timeValue.kit && Object.entries(timeValue.kit).every(([sourceItems, sourceItems2]) => slotKeys.includes(moduleById[sourceItems]?.slot) && moduleById[sourceItems].slot !== "gun" && sourceItems2 > 0 && sourceItems2 === safeCount(sourceItems2))) && (timeValue.modules === undefined || Array.isArray(timeValue.modules) && timeValue.modules.length <= 8 && timeValue.modules.every((module) => module && moduleById[module.id]?.slot === "gun" && module.rank > 0 && safeCount(module.rank) === module.rank && safeCount(module.next) === module.next)) && (timeValue.deck === undefined || Array.isArray(timeValue.deck) && timeValue.deck.length <= Object.keys(talentByKey).length && timeValue.deck.every((deck) => !!talentByKey[deck])) && (timeValue.forms === undefined || !!timeValue.forms && buildSlots.every((buildSlot) => timeValue.forms[buildSlot] === undefined || timeValue.forms[buildSlot] === 1 || timeValue.forms[buildSlot] === 2)) && !!timeValue.skills && !!timeValue.stats && Array.isArray(timeValue.known) && Number.isInteger(timeValue.round) && timeValue.round >= 1 && timeValue.soldiers <= 24 && [
			timeValue.soldiers,
			timeValue.credited,
			timeValue.prior,
			timeValue.rerolls,
			timeValue.seed,
			timeValue.hp,
			timeValue.force,
			timeValue.armor,
			timeValue.rate,
			timeValue.rounds,
			timeValue.kills,
			timeValue.passed,
			timeValue.score
		].every((item) => item === safeCount(item)) && timeValue.hp > 0 && timeValue.rounds > 0 && timeValue.rounds <= (timeValue.version >= 14 ? 16 : 6) && Array.isArray(timeValue.cards) && (timeValue.cards.length === 0 || timeValue.cards.length === 3 && timeValue.cards.every((card) => !!talentByKey[card]));
	}
	function stateHelper(timeValue, entry = false) {
		let state = dataObjectHelper6();
		if (!timeValue) return state;
		try {
			let parsedData = JSON.parse(timeValue);
			for (let item of [
				"quality",
				"musicGain",
				"gunGain",
				"hitGain",
				"view",
				"sensitivity",
				"tracking",
				"fx"
			]) Number.isFinite(parsedData[item]) && (state[item] = parsedData[item]);
			for (let item of [
				"sfx",
				"assist",
				"music"
			]) typeof parsedData[item] == "boolean" && (state[item] = parsedData[item]);
			if (state.musicGain = clamp(state.musicGain, 0, 1), [
				1,
				2,
				3
			].includes(parsedData.unmute) && (state.unmute = parsedData.unmute), state.gunGain = clamp(state.gunGain, 0, 1), state.hitGain = clamp(state.hitGain, 0, 1), state.view = clamp(state.view, 0, 1), state.quality = Math.round(clamp(state.quality, 0, 2)), state.tracking = clamp(state.tracking, 0, 1.4), state.autoQuality = typeof parsedData.autoQuality == "boolean" ? parsedData.autoQuality : state.quality === 1, state.sensitivity = clamp(state.sensitivity, .5, 1.8), state.fx = clamp(state.fx, 0, 1.3), state.scoreRush = safeCount(parsedData.scoreRush), state.deepest = safeCount(parsedData.deepest), Array.isArray(parsedData.known) && (state.known = parsedData.known.filter((known) => !!moduleById[known])), !entry) {
				for (let item of [
					"credits",
					"earned",
					"runs",
					"seconds"
				]) state[item] = safeCount(parsedData[item]);
				fallbackHelper(parsedData.base) && (state.base = { ...parsedData.base });
				let chosenValue = Array.isArray(parsedData.saves) ? parsedData.saves : parsedData.run ? [parsedData.run] : [];
				for (let item of chosenValue) fallbackHelper2(item) && (item.saveId || (item.saveId = "old-" + item.seed), state.saves.push(item));
			}
		} catch {
			return state;
		}
		return state;
	}
	function helperFunction21() {
		try {
			let getItemResult = __dyStore.getItem(textValue2);
			return getItemResult ? stateHelper(getItemResult) : stateHelper(__dyStore.getItem("gatefront.profile.1"), true);
		} catch {
			return dataObjectHelper6();
		}
	}
	function saveProfile(profile) {
		try {
			return __dyStore.setItem(textValue2, JSON.stringify(profile)), true;
		} catch {
			return false;
		}
	}
	function chosenHelper30(timeValue, entry) {
		let foundItem = items14.find((item) => item.key === entry);
		if (!foundItem) return false;
		let price = foundItem.prices[timeValue.base[foundItem.key]];
		return !price || timeValue.credits < price ? false : (timeValue.credits -= price, timeValue.base[foundItem.key]++, true);
	}
	function chosenHelper31(timeValue, entry) {
		let state = chosenHelper15(entry.rerolls, entry.coreCount);
		return !entry.choosing || timeValue.credits < state || !entry.replaceOffer() ? false : (timeValue.credits -= state, entry.spent += state, helperFunction22(timeValue, entry), true);
	}
	function computedValueHelper2(timeValue, entry) {
		let computedValue = Math.max(0, entry.earned - entry.credited);
		timeValue.credits += computedValue;
		timeValue.earned += computedValue;
		entry.credited += computedValue;
		timeValue.scoreRush = Math.max(timeValue.scoreRush, entry.score);
		timeValue.deepest = Math.max(timeValue.deepest, entry.cleared);
		for (let known of entry.known) timeValue.known.includes(known) || timeValue.known.push(known);
		return computedValue;
	}
	function helperFunction22(timeValue, entry) {
		!entry.choosing && (entry.t !== 0 || entry.round === 1) || (computedValueHelper2(timeValue, entry), entry.saveId || (entry.saveId = Date.now().toString(36) + "-" + entry.seed), timeValue.saves = [entry.snapshot(), ...timeValue.saves.filter((save) => save.saveId !== entry.saveId)]);
	}
	function fallbackValueHelper(timeValue, entry) {
		if (entry.settled) return false;
		entry.settled = true;
		let fallbackValue = entry.score > timeValue.scoreRush || entry.cleared > timeValue.deepest;
		return computedValueHelper2(timeValue, entry), timeValue.seconds += Math.round(entry.elapsed), timeValue.runs++, entry.saveId && (timeValue.saves = timeValue.saves.filter((save) => save.saveId !== entry.saveId)), fallbackValue;
	}
	function* chosenValue2Helper(timeValue) {
		let paused = timeValue.paused;
		if (!paused) return UnitEntity.restore(timeValue);
		if (paused.version !== 1 || !Array.isArray(paused.inputs) || paused.inputs.length % 3) throw Error("invalid pause");
		let fallbackValue = timeValue.version === 21 && paused.inputs.some((input, index) => index % 3 === 1 && input === 5), chosenValue = fallbackValue ? 18 : timeValue.version;
		if (paused.origin && timeValue.version >= 19 && paused.origin.version !== chosenValue) throw Error("pause mismatch");
		let chosenValue2 = paused.origin ? UnitEntity.restore(paused.origin) : new UnitEntity(timeValue.seed, timeValue.setup, chosenValue === 21 ? 795 : chosenValue >= 20 ? 797 : chosenValue >= 19 ? 796 : chosenValue >= 18 ? 794 : chosenValue >= 17 ? 793 : chosenValue >= 16 ? 792 : chosenValue >= 15 ? 791 : chosenValue >= 14 ? 790 : 770), computedValue = Math.round(timeValue.elapsed * 120), runTicksResult = runTicks(chosenValue2);
		if (!Number.isSafeInteger(computedValue) || computedValue < runTicksResult || computedValue - runTicksResult > 120 * 3600 || chosenValue2.seed !== timeValue.seed || chosenValue2.round !== timeValue.round) throw Error("invalid interval");
		let numericValue = 0;
		for (let lengthValue = runTicksResult; lengthValue <= computedValue; lengthValue++) {
			if (chosenValue2.end || chosenValue2.choosing) throw Error("unexpected boundary");
			for (; numericValue < paused.inputs.length && paused.inputs[numericValue] === lengthValue;) {
				let input = paused.inputs[numericValue + 1], input2 = paused.inputs[numericValue + 2];
				if (!Number.isFinite(input2)) throw Error("invalid target");
				if (input === 0) chosenValue2.steer.command(input2);
				else if (input === 1) chosenValue2.steer.steer(input2);
				else if (input === 2) chosenValue2.steer.stop();
				else if (input === 3) {
					if (!chosenValue2.support()) throw Error("unavailable support");
				} else if (input === 4) chosenValue2.assist = !!input2;
				else if (input === 5 && fallbackValue && input2 === 795) {
					if (!chosenValue2.mobilize()) throw Error("invalid summon transition");
				} else throw Error("invalid control");
				numericValue += 3;
			}
			lengthValue < computedValue && chosenValue2.step();
			chosenValue2.events.length = 0;
			lengthValue < computedValue && (lengthValue - runTicksResult + 1) % 64 === 0 && (yield (lengthValue - runTicksResult + 1) / (computedValue - runTicksResult));
		}
		if (numericValue !== paused.inputs.length || runSummary(chosenValue2) !== paused.state || Math.abs(chosenValue2.x - timeValue.lane) > 1e-5) throw Error("pause mismatch");
		return chosenValue2.saveId = timeValue.saveId, chosenValue2;
	}
	async function helperFunction23(timeValue, callback) {
		let state = chosenValue2Helper(timeValue), scheduler = globalThis.scheduler, radius, handler = () => {
			if (scheduler?.yield) return scheduler.yield();
			if (typeof MessageChannel > "u") return new Promise((resolvePromise) => setTimeout(resolvePromise, 0));
			let fallbackValue = radius ?? (radius = new MessageChannel());
			return new Promise((resolvePromise) => {
				fallbackValue.port1.onmessage = () => resolvePromise();
				fallbackValue.port2.postMessage(0);
			});
		}, timestamp2 = performance.now(), timestamp2Value = timestamp2;
		try {
			for (;;) {
				let nextResult = state.next();
				if (nextResult.done) return nextResult.value;
				let timestamp = performance.now();
				timestamp - timestamp2 < 8 || (timestamp - timestamp2Value > 80 && (callback(Math.floor(100 * nextResult.value)), timestamp2Value = timestamp), await handler(), timestamp2 = performance.now());
			}
		} finally {
			radius?.port1.close();
			radius?.port2.close();
		}
	}
	var GameClass14 = class {
		constructor() {
			this.inputs = [];
		}
		take(take) {
			let parked = this.parked;
			if (this.parked = undefined, !take?.paused || parked?.slot !== take) return;
			let parkedGreenChannel = parked.g;
			if (!(take.paused.state !== runSummary(parkedGreenChannel) || take.lane !== parkedGreenChannel.x || parkedGreenChannel.seed !== take.seed || parkedGreenChannel.saveId !== take.saveId)) return parkedGreenChannel.events.length = 0, parkedGreenChannel.scoreTicket = "", parkedGreenChannel;
		}
		start(start, start2) {
			this.origin = start2?.paused ? start2.paused.origin : start.round > 1 ? {
				...start.snapshot(),
				scoreTicket: ""
			} : undefined;
			this.inputs = start2?.paused?.inputs.slice() || [];
		}
		add(entry, numericValue, index) {
			if (entry.end || entry.choosing) return;
			let runTicksResult = runTicks(entry), inputs = this.inputs, localValue = inputs.length;
			localValue >= 3 && inputs[localValue - 3] === runTicksResult && inputs[localValue - 2] === numericValue && numericValue !== 3 ? inputs[localValue - 1] = index : inputs.push(runTicksResult, numericValue, index);
		}
		save(save, save2, save3) {
			let saves = save.saves, saveFallbackValue = save2.saveId || Date.now().toString(36) + "-" + save2.seed, saveDataObject = {
				version: 1,
				origin: this.origin,
				inputs: this.inputs.slice(),
				state: runSummary(save2),
				evidence: save3
			}, saveDataObject2 = {
				...save2.snapshot(),
				scoreTicket: "",
				saveId: saveFallbackValue,
				paused: saveDataObject
			};
			return save.saves = [saveDataObject2, ...saves.filter((saveItem) => saveItem.saveId !== saveFallbackValue)], saveProfile(save) ? (save2.saveId = saveFallbackValue, this.parked = {
				slot: saveDataObject2,
				g: save2
			}, true) : (save.saves = saves, false);
		}
	};
	var items47 = [
		1,
		.88,
		.76,
		.66
	];
	function fallbackHelper3() {
		return typeof navigator < "u" && navigator.maxTouchPoints > 0 && (/iPhone|iPad|iPod|Android/.test(navigator.userAgent) || navigator.platform === "MacIntel" || matchMedia("(pointer:coarse)").matches) || Math.min(innerWidth, innerHeight) <= 550 && devicePixelRatio >= 1.6;
	}
	function chosenHelper32(numericValue, numericValue2, state, numericValue3, radius) {
		return radius ? Math.min(numericValue3 === 0 ? 1.8 : 3, state || 1, Math.sqrt(34e5 / Math.max(1, numericValue * numericValue2))) : Math.min(2, state || 1, 2270 / numericValue, 1600 / numericValue2);
	}
	var GameClass15 = class {
		constructor(entry = false) {
			this.mobile = entry;
			this.step = 0;
			this.elapsed = 0;
			this.lag = 0;
			this.easy = 0;
			this.frames = 0;
			this.settling = .38;
			this.previousDrop = 0;
		}
		get scale() {
			return (this.mobile ? mobileRenderSteps : items47)[this.step];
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
		sample(sample, sample2) {
			if (sample <= 0) return false;
			if (sample = Math.min(sample, .105), this.settling > 0) return this.settling -= sample, false;
			if (this.elapsed += sample, this.frames++, (sample2 || sample > (this.mobile ? .046 : .0215)) && this.lag++, this.elapsed < .72) return false;
			let sampleRatio = this.lag / this.frames, sampleRatio2 = this.elapsed / this.frames;
			if (this.easy = sampleRatio < .042 && sampleRatio2 < (this.mobile ? .035 : .0177) ? this.easy + 1 : 0, this.clear(), sampleRatio > .19 && this.step < items47.length - 1) this.step++, this.previousDrop = this.mobile ? Math.min(6, this.previousDrop + 1) : Math.min(20, this.previousDrop + 3);
			else if (this.step && this.easy >= (this.mobile ? 4 : 9) + this.previousDrop) this.step--, this.mobile && (this.previousDrop = Math.max(0, this.previousDrop - 1));
			else return false;
			return this.settling = .84, this.easy = 0, true;
		}
	}, GameClass16 = class {
		constructor() {
			this.held = 0;
			this.slow = false;
		}
		reset() {
			this.held = 0;
			this.slow = false;
		}
		advance(advance) {
			let advanceComputedValue2 = Math.max(0, Math.min(advance, .104));
			if (advanceComputedValue2 > 1 / 24 && !this.slow) {
				this.slow = true;
				let advanceComputedValue = Math.min(advanceComputedValue2 - 1 / 30, .104 - this.held);
				return this.held += advanceComputedValue, advanceComputedValue2 - advanceComputedValue;
			}
			this.slow = advanceComputedValue2 > 1 / 29;
			let advanceComputedValue = Math.min(this.held, advanceComputedValue2 * .16, .004, Math.max(0, .104 - advanceComputedValue2));
			return this.held -= advanceComputedValue, advanceComputedValue2 + advanceComputedValue;
		}
	}, GameClass17 = class {
		constructor(entry, state, index = () => false) {
			this.update = entry;
			this.active = state;
			this.conserve = index;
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
			this.refresh = (refresh) => {
				if (!this.running || document.hidden || !this.active()) {
					this.stop();
					return;
				}
				let timestamp = performance.now(), refreshDifference = timestamp - this.signal;
				this.signal = timestamp;
				this.native++;
				this.maxGap = Math.max(refreshDifference, this.maxGap);
				this.backup && (this.good = refreshDifference < 37 ? this.good + 1 : 0, this.good >= 2 && (this.backup = false));
				let refreshChosenValue = refresh > 0 && refresh <= timestamp && timestamp - refresh < 32 ? refresh : timestamp;
				!(this.conserve() && !this.backup && refreshChosenValue - this.frameTime < 12.3) && (!this.backup || timestamp - this.lastUpdate > 6) && this.advance(timestamp, refreshChosenValue);
				this.running && (this.raf = requestAnimationFrame(this.refresh));
			};
			this.watch = () => {
				if (!this.running || document.hidden || !this.active()) {
					this.stop();
					return;
				}
				let timestamp = performance.now(), watchChosenValue = this.conserve() ? 52 : 42;
				if (timestamp - this.signal >= watchChosenValue - 2 && (this.backup = true, this.good = 0), this.backup && timestamp - this.lastUpdate >= 12.9 && (this.timed++, this.advance(timestamp)), !this.running) return;
				let watchChosenValue2 = this.backup ? 15.3 - (performance.now() - this.lastUpdate) : watchChosenValue - (performance.now() - this.signal);
				this.timer = window.setTimeout(this.watch, Math.max(3, Math.floor(watchChosenValue2)));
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
		advance(advance, advance2 = advance) {
			this.lastUpdate = advance;
			this.frameTime = Math.max(this.frameTime, advance2);
			this.usingTimer = this.backup;
			this.update(advance);
			this.active() || this.stop();
		}
	};
/*{{RENDERER_HOST}}*/
