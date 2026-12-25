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
	function registerBoss(registerBoss2, registerBoss3, registerBoss4, registerBoss5 = "", registerBoss6 = "", registerBoss7 = "", registerBoss8 = "") {
		extraBosses.push({
			name: registerBoss2,
			skill: registerBoss3,
			motif: registerBoss4,
			road: registerBoss5,
			finisher: registerBoss6,
			final: registerBoss7,
			guide: registerBoss8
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
	], roadIndex = (roadIndex2) => roadCodes.indexOf(roadIndex2);
	function bossByIndex(bossByIndex2) {
		return bossByIndex2 === "H" ? 2 : bossByIndex2 === "L" ? 0 : bossByIndex2 === "R" ? 4 : roadIndex(bossByIndex2) % 5;
	}
	function bossByStage(bossByStage2) {
		if (bossByStage2 === "T") return "引开追踪";
		if (bossByStage2 === "O") return "两边择一";
		if (bossByStage2 === "I") return "穿双缝";
		let roadIndexResult = roadIndex(bossByStage2);
		return laneNames[bossByIndex(bossByStage2)] + (roadIndexResult < 0 || roadIndexResult >= 5 && roadIndexResult < 10 ? "蓄盾" : roadIndexResult >= 10 ? "接星再撤" : "");
	}
	var roadSet = new Set([...bossCatalog, ...extraBosses].flatMap((item) => [item.road, item.final]).map((item) => item.replace(/H/g, "h").replace(/L/g, "l").replace(/R/g, "r")));
	function bossForStage(bossForStage2) {
		return roadSet.has(bossForStage2) ? bossForStage2 + "T" : bossForStage2;
	}
	function makeBossVariant(bossVariant) {
		let bossVariantDifference = bossVariant - 9 - extraBosses.length, bossVariantNumericValue = 2, bossVariantNumericValue2 = 36;
		for (; bossVariantDifference >= bossVariantNumericValue2;) bossVariantDifference -= bossVariantNumericValue2, bossVariantNumericValue++, bossVariantNumericValue2 *= 12;
		let bossVariantRemainder3 = (bossVariantDifference * 71 + 17) % (bossVariantNumericValue2 * 5), bossVariantItems = [bossVariantRemainder3 % 15];
		for (bossVariantRemainder3 = Math.floor(bossVariantRemainder3 / 15); bossVariantItems.length < bossVariantNumericValue;) {
			let bossVariantRemainder = bossVariantRemainder3 % 12, bossVariantRemainder2 = bossVariantItems[bossVariantItems.length - 1] % 5;
			bossVariantItems.push(5 * Math.floor(bossVariantRemainder / 4) + (bossVariantRemainder2 + 1 + bossVariantRemainder % 4) % 5);
			bossVariantRemainder3 = Math.floor(bossVariantRemainder3 / 12);
		}
		let bossForStageResult = bossForStage(bossVariantItems.map((bossVariantItem) => roadCodes[bossVariantItem]).join("")), bossForStageResult2 = bossForStage(bossVariantItems.slice().reverse().map((bossVariantItem) => roadCodes[(Math.floor(bossVariantItem / 5) + 1) % 3 * 5 + 4 - bossVariantItem % 5]).join("")), bossVariantItems2 = bossVariantItems.map((bossVariantItem) => bossTitles[bossVariantItem]), bossVariantTotal = bossVariantItems2[0] + bossVariantItems2[1] + (bossVariantNumericValue === 2 ? "使" : bossVariantNumericValue === 3 ? "王" : "主") + "·" + bossVariant, bossVariantTotal2 = bossVariantItems2.join("·") + (bossForStageResult.endsWith("T") ? "·追影" : "");
		return {
			name: bossVariantTotal,
			skill: bossVariantTotal2,
			motif: bossOrder[bossVariantItems[0]],
			road: bossForStageResult,
			finisher: "逆序·" + bossVariantItems2.slice().reverse().join("") + (bossForStageResult2.endsWith("T") ? "·追影" : ""),
			final: bossForStageResult2,
			guide: bossForStageResult2.split("").map(bossByStage).join(" → ")
		};
	}
	var cachedBossStage = 0, cachedBoss;
	function getBoss(boss) {
		if (!(boss < 6)) return boss < 9 ? bossCatalog[boss - 6] : boss === cachedBossStage ? cachedBoss : (cachedBossStage = boss, cachedBoss = extraBosses[boss - 9] ?? makeBossVariant(boss));
	}
	function bestLaneSpot(bestLaneSpot2, bestLaneSpot3, bestLaneSpot4) {
		let bestLaneSpotConstantValue = 0, bestLaneSpotRatio = 1 / 0, sortResult = bestLaneSpot2.slice().sort((leftItem, rightItem) => leftItem - rightItem), bestLaneSpotComputedValue = -5.65;
		for (let bestLaneSpotConstantValue = 0; bestLaneSpotConstantValue <= sortResult.length; bestLaneSpotConstantValue++) {
			let bestLaneSpotChosenValue = bestLaneSpotConstantValue === sortResult.length ? 5.65 : sortResult[bestLaneSpotConstantValue] - bestLaneSpot3;
			if (bestLaneSpotChosenValue - bestLaneSpotComputedValue > .75) {
				let clampedValue = clamp(bestLaneSpot4, bestLaneSpotComputedValue + Math.min(1.2, (bestLaneSpotChosenValue - bestLaneSpotComputedValue) / 2), bestLaneSpotChosenValue - Math.min(1.2, (bestLaneSpotChosenValue - bestLaneSpotComputedValue) / 2)), bestLaneSpotDifference = Math.abs(bestLaneSpot4 - clampedValue) + Math.abs(clampedValue) * .12 - Math.min(3, bestLaneSpotChosenValue - bestLaneSpotComputedValue) * .28;
				bestLaneSpotDifference < bestLaneSpotRatio && (bestLaneSpotConstantValue = clampedValue, bestLaneSpotRatio = bestLaneSpotDifference);
			}
			bestLaneSpotComputedValue = Math.max(bestLaneSpotComputedValue, sortResult[bestLaneSpotConstantValue] + bestLaneSpot3);
		}
		return bestLaneSpotConstantValue;
	}
	function laneDanger(laneDanger2, laneDanger3, laneDanger4) {
		let laneDangerItems = [clamp(laneDanger2, -5.25, 5.25)], laneDangerConstantValue = 1.75;
		return {
			spots: laneDangerItems,
			radius: laneDangerConstantValue,
			safe: bestLaneSpot(laneDangerItems, laneDangerConstantValue, laneDanger2),
			power: laneDanger3,
			ttl: laneDanger4,
			time: laneDanger4
		};
	}
	function starCollectible(starCollectible2) {
		return starCollectible2.star !== undefined && !starCollectible2.touched && starCollectible2.ttl > .78;
	}
	function spawnGatePair(gatePair, gatePair2, gatePair3, gatePair4, gatePair5, gatePair6) {
		return {
			style: gatePair,
			spots: gatePair2,
			radius: gatePair3,
			ttl: gatePair4,
			time: gatePair4,
			heavy: true,
			power: 7,
			fatal: gatePair6,
			safe: bestLaneSpot(gatePair2, gatePair3, gatePair5)
		};
	}
	function spawnGate(gate3, gate4, gate5, gate6) {
		let clampedValue = clamp(gate5, -4.32, 4.32), gateChosenValue = clampedValue < 0 ? -1 : 1, gateChosenValue2 = gate4 % 2 ? 1 : -1, gateHandler = (gate, gate2) => spawnGatePair(gate3, gate, gate2, gate6 ? 1.57 : gate4 === 0 ? 2.15 : 1.68, gate5, false), lengthValue;
		switch (gate3) {
			case 0:
				lengthValue = gateHandler(gate4 % 2 ? [clampedValue, -gateChosenValue * 3.76] : [clampedValue], 1.94);
				break;
			case 1:
				lengthValue = gateHandler([gateChosenValue * 4.23, gateChosenValue * .74], 1.65);
				lengthValue.next = gateHandler([-gateChosenValue * 4.23, -gateChosenValue * .74], 1.65);
				break;
			case 2:
				lengthValue = gateHandler([-4 * gateChosenValue2, 0], 1.64);
				(gate6 || gate4 % 2) && (lengthValue.next = gateHandler([0, 4 * gateChosenValue2], 1.64));
				break;
			case 3:
				lengthValue = gate4 % 2 ? gateHandler([-3.1, 3.1], 2.09) : gateHandler([0], 2.66);
				break;
			case 4: {
				let gateComputedValue = Math.max(1.94, Math.abs(clampedValue));
				lengthValue = gateHandler([-gateComputedValue, gateComputedValue], 1.46);
				(gate6 || gate4 % 2) && (lengthValue.next = gateHandler([0], 1.46));
				break;
			}
			default: lengthValue = gateHandler([
				-4,
				0,
				4
			], 1.16);
		}
		return lengthValue.next && (lengthValue.step = 1, lengthValue.total = 2, lengthValue.next.step = 2, lengthValue.next.total = 2, lengthValue.next.ttl = lengthValue.next.time = 1.45, lengthValue.next.safe = bestLaneSpot(lengthValue.next.spots, lengthValue.next.radius, lengthValue.safe)), lengthValue;
	}
	function gateEffect(gateEffect2, gateEffect4, gateEffect5, gateEffect3, gateEffect6, gateEffect7) {
		let roadIndexResult = roadIndex(gateEffect2), bossByIndexResult = bossByIndex(gateEffect2), gateEffectFallbackValue = roadIndexResult >= 5 && roadIndexResult < 10 || gateEffect2 === "H" || gateEffect2 === "L" || gateEffect2 === "R", gateEffectConditionFlag = roadIndexResult >= 10, gateEffectChosenValue = gateEffect3 && gateEffect6 ? 3.35 : gateEffectConditionFlag ? 2.68 : gateEffect3 ? gateEffect7 ? 1.96 : 2.18 : gateEffectFallbackValue || gateEffect2 === "T" ? 2.08 : 1.56, gateEffectHandler = (gateEffect2, gateEffect3) => spawnGatePair(gateEffect4, gateEffect2, gateEffect3, gateEffectChosenValue, gateEffect5, gateEffect6), uCoord;
		if (gateEffect2 === "T") uCoord = gateEffectHandler([clamp(gateEffect5, -4.45, 4.45)], 2.17), uCoord.tracking = gateEffect3 && gateEffect6 ? 1.25 : .54;
		else if (gateEffectConditionFlag) uCoord = gateEffectHandler([laneXs[bossByIndexResult]], 1.82), uCoord.star = laneXs[bossByIndexResult], uCoord.safe = bestLaneSpot(uCoord.spots, uCoord.radius, uCoord.star);
		else if (gateEffect2 === "I") uCoord = gateEffectHandler([
			-5.5,
			0,
			5.5
		], 1.61);
		else if (gateEffect2 === "O") uCoord = gateEffectHandler([0], 2.76);
		else {
			let gateEffectChosenValue = bossByIndexResult < 2 ? -1 : 1, gateEffectChosenValue2 = gateEffectFallbackValue ? -.14 : 0;
			bossByIndexResult === 2 ? uCoord = gateEffectHandler([-3.66, 3.66], 2.32 + gateEffectChosenValue2) : bossByIndexResult === 1 || bossByIndexResult === 3 ? uCoord = gateEffectHandler([
				5.51 * gateEffectChosenValue,
				-.98 * gateEffectChosenValue,
				-4.65 * gateEffectChosenValue
			], 1.99 + gateEffectChosenValue2) : uCoord = gateEffectHandler([.62 * gateEffectChosenValue, -3.76 * gateEffectChosenValue], 2.26 + gateEffectChosenValue2);
			uCoord.safe = laneXs[bossByIndexResult];
			gateEffectFallbackValue && (uCoord.hold = gateEffect6 ? .58 : .38, uCoord.charge = 0);
		}
		return uCoord.label = bossByStage(gateEffect2), uCoord;
	}
	function applyGate(gate, gate2, gate3, gate4, gate5 = false) {
		let getBossResult = getBoss(gate);
		if (!getBossResult.road) return spawnGate(getBossResult.motif, gate2, gate3, gate4);
		let gateChosenValue2 = gate === 6 ? gate3 >= 0 ? "B" : "D" : gate === 7 ? gate2 % 2 ? "O" : "C" : gate === 8 ? gate2 % 2 ? "EB" : "AD" : gate5 ? getBossResult.final : getBossResult.road, localValue = gateChosenValue2.length, gateConditionFlag = gate < 9 + extraBosses.length, gateChosenValue3 = getBossResult.road.endsWith("T") ? getBossResult.road.slice(0, -1) : getBossResult.road, factor, colorValue;
		for (let gateNumericValue = 0; gateNumericValue < localValue; gateNumericValue++) {
			let gateItem = gateChosenValue2[gateNumericValue], gateChosenValue = gateConditionFlag ? getBossResult.motif : gateItem === "T" ? 6 : bossOrder[roadIndex(gateChosenValue3[gate5 ? gateChosenValue3.length - 1 - gateNumericValue : gateNumericValue])], gateEffectResult = gateEffect(gateItem, gateChosenValue, colorValue?.safe ?? gate3, gateNumericValue === 0, gate5, gate4);
			gate < 9 && (gateEffectResult.time += gate === 6 ? .42 : .21, gateEffectResult.ttl = gateEffectResult.time);
			gateEffectResult.step = gateNumericValue + 1;
			gateEffectResult.total = localValue;
			colorValue ? colorValue.next = gateEffectResult : factor = gateEffectResult;
			colorValue = gateEffectResult;
		}
		if (!gateConditionFlag && gate >= 45 && gate2 % 2 === 1 && localValue < 4 && !gateChosenValue2.includes("T")) {
			let gateEffectResult = gateEffect("T", 6, factor.safe, false, gate5, gate4);
			gateEffectResult.next = factor.next;
			factor.next = gateEffectResult;
			let gateConstantValue = 1;
			for (let point = factor; point; point = point.next) point.step = gateConstantValue++, point.total = localValue + 1;
		}
		return factor;
	}
	function gateReward(gateRewardItems, gateReward2, gateReward3, gateReward4) {
		let radius, count, gateRewardFallbackValue = gateReward4 > 1 && gateReward4 % 4 === 3;
		for (let gateRewardNumericValue = 0; gateRewardNumericValue < gateRewardItems.length; gateRewardNumericValue++) {
			let gateRewardItem = gateRewardItems[gateRewardNumericValue], indexOfResult = roadCodes.indexOf(gateRewardItem), gateRewardChosenValue = gateRewardFallbackValue && indexOfResult >= 0 ? roadCodes[Math.floor(indexOfResult / 5) * 5 + 4 - indexOfResult % 5] : gateRewardFallbackValue && gateRewardItem === "L" ? "R" : gateRewardFallbackValue && gateRewardItem === "R" ? "L" : gateRewardItem, gateEffectResult = gateEffect(gateRewardChosenValue, gateRewardNumericValue === 0 ? gateReward3 : indexOfResult >= 0 ? bossOrder[Math.max(0, indexOfResult)] : gateReward3, count?.safe ?? gateReward2, gateRewardNumericValue === 0, false, true);
			gateEffectResult.total = gateRewardItems.length;
			gateEffectResult.step = gateRewardNumericValue + 1;
			count ? count.next = gateEffectResult : radius = gateEffectResult;
			count = gateEffectResult;
		}
		return radius;
	}
	function chainTime(chainTime2) {
		let time = chainTime2.time;
		for (let next = chainTime2.next; next; next = next.next) time += next.time;
		return time;
	}
	function spawnPickup(pickup, pickup2, pickup3) {
		if (pickup.tracking && (pickup.spots[0] = clamp(pickup2, -4.45, 4.45), pickup.tracking = Math.max(0, pickup.tracking - pickup3), pickup.tracking || (pickup.safe = bestLaneSpot(pickup.spots, pickup.radius, pickup2), pickup.label = "已锁定")), pickup.star !== undefined && !pickup.touched && Math.abs(pickup2 - pickup.star) <= .96 && (pickup.touched = true), pickup.hold) {
			let pickupFlagValue = true;
			for (let spot of pickup.spots) if (Math.abs(spot - pickup2) < pickup.radius) {
				pickupFlagValue = false;
				break;
			}
			pickup.charge = pickupFlagValue ? Math.min(pickup.hold, (pickup.charge || 0) + pickup3) : 0;
		}
	}
	var roadHalfWidth = 5.65, simStep = 1 / 120;
	function moveSquad(squad, squad2, squad3, squad4) {
		let squadDifference = squad.x - squad2, squadTotal = squad.v + squad3 * squadDifference, squadComputedValue = Math.exp(-squad3 * squad4);
		squad.x = squad2 + (squadDifference + squadTotal * squad4) * squadComputedValue;
		squad.v = (squad.v - squadTotal * squad3 * squad4) * squadComputedValue;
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
		command(command) {
			this.target = clamp(command, -roadHalfWidth, roadHalfWidth);
			this.dir = 0;
		}
		steer(steer) {
			this.dir !== steer && (steer === 0 && (this.target = clamp(this.x + this.v * .021, -roadHalfWidth, roadHalfWidth)), this.dir = steer, this.keyTime = 0);
		}
		stop() {
			this.dir = 0;
			this.target = this.x;
			this.v = 0;
			this.keyTime = 0;
		}
		step(step) {
			if (this.prev = this.x, this.dir) {
				this.keyTime += step;
				let lerpResult = lerp(15, 24, Math.min(1, this.keyTime / .16));
				this.target = clamp(this.x + this.dir * lerpResult * .042, -roadHalfWidth, roadHalfWidth);
			}
			let stepDifference = this.target - this.x, stepTotal = this.x + clamp(stepDifference, -1.68, 1.68);
			moveSquad(this, stepTotal, Math.abs(stepDifference) > .36 ? 50 : 39, step);
			Math.abs(this.x) > roadHalfWidth && (this.x = clamp(this.x, -roadHalfWidth, roadHalfWidth), this.v = 0);
			this.lean = this.bank;
			this.bank += (clamp(this.v / 27, -1, 1) - this.bank) * (1 - Math.exp(-18 * step));
		}
	};
	function steerSquad(steerSquad2, steerSquad3, steerSquad4) {
		return {
			x: steerSquad3,
			px: steerSquad3,
			z: 0,
			pz: 0,
			kick: 0,
			flash: 0,
			cool: .008 + steerSquad2 % 7 * .028,
			born: steerSquad4,
			seed: steerSquad2 * .61803398875 % 1,
			yaw: 0,
			rise: steerSquad4 > 0 ? .42 : 0
		};
	}
	function enemyMotion(enemyMotion2, enemyMotion3, enemyMotion4, enemyMotion5, enemyMotion6 = -1) {
		if (!enemyMotion2) return {
			x: enemyMotion4,
			z: 0,
			row: 0
		};
		if (enemyMotion6 === 0) {
			let enemyMotionChosenValue = enemyMotion2 % 2 ? 1 : -1, enemyMotionComputedValue = enemyMotion2 - 1 >> 1, enemyMotionRemainder = enemyMotionComputedValue % 6, enemyMotionComputedValue2 = Math.floor(enemyMotionComputedValue / 6), enemyMotionTotal = 1.03 + enemyMotionRemainder * .625 + enemyMotionComputedValue2 * 1.14, enemyMotionDifference = 2.76 + enemyMotionRemainder * .623 - enemyMotionComputedValue2 * .19;
			return {
				x: enemyMotion4 * .115 + enemyMotionChosenValue * (enemyMotionTotal + .048 * enemyMotion5),
				z: enemyMotionDifference,
				row: enemyMotionRemainder
			};
		}
		let enemyMotionChosenValue = enemyMotion3 <= 5 ? enemyMotion3 - 1 : enemyMotion3 <= 9 ? 4 : enemyMotion3 <= 13 ? 5 : enemyMotion3 <= 19 ? 6 : 8, enemyMotionComputedValue = Math.floor((enemyMotion2 - 1) / enemyMotionChosenValue), enemyMotionRemainder = (enemyMotion2 - 1) % enemyMotionChosenValue, enemyMotionComputedValue2 = Math.min(enemyMotion3 - 1 - enemyMotionComputedValue * enemyMotionChosenValue, enemyMotionChosenValue), enemyMotionChosenValue2 = enemyMotion3 === 3 ? 2.54 : enemyMotionChosenValue <= 3 ? 1.24 : enemyMotionChosenValue < 6 ? 1.057 : enemyMotionChosenValue < 8 ? .991 : .952, clampedValue = clamp((Math.abs(enemyMotion4) - 2.39) / 2.88, 0, 1), enemyMotionProduct = enemyMotionChosenValue2 * (1 - .073 * clampedValue), enemyMotionDifference = 5.85 - (enemyMotionChosenValue - 1) * enemyMotionProduct * .5, enemyMotionProduct2 = Math.sign(enemyMotion4) * Math.min(enemyMotionDifference, Math.abs(enemyMotion4)), enemyMotionProduct3 = (enemyMotionRemainder - (enemyMotionComputedValue2 - 1) * .5) * enemyMotionProduct, enemyMotionTotal = enemyMotionProduct2 + enemyMotionProduct3, enemyMotionTotal2 = 3.57 + Math.max(0, 1.6 - Math.abs(enemyMotionTotal - enemyMotion4)) * .17 + enemyMotionComputedValue * .89 + Math.abs(enemyMotion5) * enemyMotionComputedValue * .044;
		return {
			x: enemyMotionTotal,
			z: enemyMotionTotal2,
			row: enemyMotionComputedValue
		};
	}
	var rowDampFactors = Array.from({ length: 10 }, (timeValue, numericValue) => 1 - Math.exp(-simStep * (37 / (1 + numericValue * .28)))), dampFast = 1 - Math.exp(-11 * simStep), dampSlow = Math.exp(-18 * simStep);
	function moveEnemy(enemy, enemy2, enemy3, enemy4, enemy5, enemy6, enemy7 = false, enemy8 = -1) {
		let enemyMotionResult = enemyMotion(enemy2, enemy3, enemy4, enemy5, enemy8);
		enemy.px = enemy.x;
		enemy.pz = enemy.z;
		let enemyChosenValue = enemy7 || enemy2 === 0 ? 1 : enemy6 === simStep ? rowDampFactors[enemyMotionResult.row] : 1 - Math.exp(-enemy6 * (37 / (1 + enemyMotionResult.row * .28)));
		enemy.x = lerp(enemy.x, enemyMotionResult.x, enemyChosenValue);
		enemy.z = lerp(enemy.z, enemyMotionResult.z, enemy7 ? 1 : enemy6 === simStep ? dampFast : 1 - Math.exp(-11 * enemy6));
		enemy7 && (enemy.px = enemy.x, enemy.pz = enemy.z);
		enemy.flash = Math.max(0, enemy.flash - enemy6);
		enemy.kick *= enemy6 === simStep ? dampSlow : Math.exp(-18 * enemy6);
		enemy.rise = Math.max(0, enemy.rise - enemy6);
	}
	var enemyRadius = .412, enemyHitRadius = (enemyHitRadius2) => enemyHitRadius2.rad * .69, enemyOuterRadius = (enemyOuterRadius2) => enemyHitRadius(enemyOuterRadius2) + enemyRadius, enemyFutureX = (enemyFutureX2) => enemyFutureX2.x + enemyFutureX2.vx * (enemyFutureX2.d / enemyFutureX2.spd), ZoneField = class {
		constructor() {
			this.zones = [];
			this.pool = [];
			this.target = 0;
		}
		add(numericValue, numericValue2, numericValue3, radius) {
			if (numericValue + numericValue2 < -roadHalfWidth || numericValue - numericValue2 > roadHalfWidth || numericValue3 < 0) return;
			let localValue = this.zones.length, fallbackValue = this.pool[localValue] ?? (this.pool[localValue] = {
				x: numericValue,
				r: numericValue2,
				eta: numericValue3,
				kind: radius
			});
			fallbackValue.x = numericValue;
			fallbackValue.r = numericValue2;
			fallbackValue.eta = numericValue3;
			fallbackValue.kind = radius;
			this.zones.push(fallbackValue);
		}
		scan(scan) {
			if (this.zones.length = 0, this.first = undefined, this.target = scan.x, scan.end || scan.clearedRound) return;
			let warning = scan.warning;
			if (warning) for (let spot of warning.spots) this.add(spot, warning.radius, warning.ttl, "zone");
			for (let hazard of scan.hazards) {
				if (hazard.spd <= 0) continue;
				let scanRatio = hazard.d / hazard.spd;
				scanRatio + Math.max(0, hazard.wait) <= 1.46 && this.add(enemyFutureX(hazard), enemyOuterRadius(hazard), scanRatio + Math.max(0, hazard.wait), "shot");
			}
			for (let enemy of scan.enemies) {
				if (enemy.kind === "node" || enemy.kind === "cache" || enemy.hp <= 0 || enemy.speed <= 0 || enemy.d <= 0) continue;
				let scanRatio = enemy.d / (enemy.speed * (enemy.cold > 0 ? .66 : 1));
				if (scanRatio > (enemy.kind === "block" ? 1.34 : .45)) continue;
				let scanTotal = enemy.x + enemy.dx * scanRatio;
				(enemy.kind === "block" || Math.abs(scan.x - scanTotal) < enemy.r + 1.09) && this.add(scanTotal, enemy.r + enemyRadius, scanRatio, enemy.kind === "block" ? "block" : "bot");
			}
			let scanIndex;
			for (let zone of this.zones) Math.abs(scan.x - zone.x) < zone.r && (!scanIndex || zone.eta < scanIndex.eta) && (scanIndex = zone);
			if (warning && starCollectible(warning)) {
				this.target = warning.star;
				this.first = this.zones[0];
				return;
			}
			if (warning && warning.safe !== undefined && !warning.tracking) {
				let foundItem = this.zones.find((zone) => zone.kind === "zone" && Math.abs(scan.x - zone.x) < zone.r);
				if (foundItem) {
					this.first = foundItem;
					this.target = warning.safe;
					return;
				}
			}
			if (warning?.tracking && scanIndex?.kind === "zone" || (this.first = scanIndex, !scanIndex)) return;
			let scanRatio = 1 / 0;
			for (let zone of this.zones) for (let scanComputedValue2 = -1; scanComputedValue2 <= 1; scanComputedValue2 += 2) {
				let scanComputedValue = Math.max(-roadHalfWidth, Math.min(roadHalfWidth, zone.x + scanComputedValue2 * (zone.r + .38))), scanFlagValue = false;
				for (let zone of this.zones) if ((zone.kind === "zone" || zone.eta <= scanIndex.eta + .48) && Math.abs(scanComputedValue - zone.x) < zone.r + .07) {
					scanFlagValue = true;
					break;
				}
				if (scanFlagValue) continue;
				let scanTotal = Math.abs(scanComputedValue - scan.x) + Math.abs(scanComputedValue) * .061;
				scanTotal < scanRatio && (scanRatio = scanTotal, this.target = scanComputedValue);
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
	var bossSkillName = (bossSkillName2) => bossSkillNames[bossSkillName2];
	function bossSkillIndex(bossSkillIndex2) {
		return bossSkillIndex2 === 1 ? 2 : 3;
	}
	function bossAttack(bossAttack2, bossAttack3, bossAttack4) {
		let formationTable2 = formationTable[bossAttack2], bossSkillIndexResult = bossSkillIndex(bossAttack3), bossAttackComputedValue = Math.floor(bossAttack4 / bossSkillIndexResult), bossAttackRemainder = bossAttack4 % bossSkillIndexResult, bossAttackRemainder2 = (bossAttack3 - 1 + bossAttackComputedValue * 2) % formationTable2.length, formationTable22 = formationTable2[bossAttackRemainder2], formationTable23 = formationTable2[(bossAttackRemainder2 + 1 + (Math.floor((bossAttack3 - 1) / 5) + bossAttackComputedValue) % 4) % formationTable2.length], bossAttackChosenValue = bossAttackRemainder === 0 ? bossAttack2 : bossAttackRemainder === 1 ? formationTable22 : formationTable23, bossAttackChosenValue2 = bossAttackRemainder === 0 ? formationTable22 : bossAttackRemainder === 1 && bossSkillIndexResult === 3 ? formationTable23 : -1, bossAttackRemainder3 = (bossAttack2 * 3 + bossAttack3 + bossAttackComputedValue + bossAttackRemainder) % 4;
		return {
			id: bossAttackChosenValue,
			step: bossAttackRemainder,
			total: bossSkillIndexResult,
			next: bossAttackChosenValue2,
			wing: bossAttackRemainder3,
			mod: (bossAttack3 - 1 + bossAttackComputedValue + bossAttack2) % 4
		};
	}
	function bossPattern(bossPattern2, bossPattern3, bossPattern4) {
		let bossAttackResult = bossAttack(bossPattern2, bossPattern3, bossPattern4);
		return {
			rank: bossPattern3,
			step: bossAttackResult.step,
			total: bossAttackResult.total,
			next: bossAttackResult.next,
			main: bossAttackResult.step === 0,
			mod: bossAttackResult.mod,
			wing: bossAttackResult.wing,
			paired: false,
			port: (bossPattern3 + bossPattern2 + bossPattern4) % 2 ? 1 : -1,
			target: 0
		};
	}
	function bossPhase(bossPhase2) {
		let bossPhaseItems = [];
		if (bossPhase2.id === 3 || bossPhase2.id === 6 || bossPhase2.id === 17) bossPhaseItems.push({
			x: bossPhase2.at,
			r: bossPhase2.id === 3 ? 1.94 : 1.31
		});
		else if (bossPhase2.id === 15) bossPhaseItems.push({
			x: bossPhase2.from,
			r: 1.21
		});
		else for (let part of bossPhase2.parts) part.decoy || bossPhaseItems.push({
			x: part.tx,
			r: part.r + enemyRadius
		});
		return bossPhaseItems;
	}
	function bossMove(bossMove2, bossMove3) {
		let sortResult = bossMove2.slice().sort((leftItem, rightItem) => leftItem.x - leftItem.r - (rightItem.x - rightItem.r)), bossMoveComputedValue = -roadHalfWidth, bossMoveRatio = 1 / 0, count;
		for (let bossMoveConstantValue = 0; bossMoveConstantValue <= sortResult.length; bossMoveConstantValue++) {
			let bossMoveItem = sortResult[bossMoveConstantValue], bossMoveChosenValue = bossMoveItem ? Math.min(bossMoveItem.x - bossMoveItem.r, roadHalfWidth) : roadHalfWidth;
			if (bossMoveChosenValue - bossMoveComputedValue >= 1.04) {
				let clampedValue = clamp(bossMove3, bossMoveComputedValue + .52, bossMoveChosenValue - .52), bossMoveDifference = Math.abs(clampedValue - bossMove3) - .15 * Math.min(bossMoveChosenValue - bossMoveComputedValue, 2.5);
				bossMoveDifference < bossMoveRatio && (count = clampedValue, bossMoveRatio = bossMoveDifference);
			}
			bossMoveItem && (bossMoveComputedValue = Math.max(bossMoveComputedValue, bossMoveItem.x + bossMoveItem.r));
		}
		return count;
	}
	function bossSummon(bossSummon2) {
		!bossSummon2.up || bossSummon2.up.gap !== undefined || bossSummon2.id !== 22 || bossSummon2.parts.every((part) => part.gone || bossSummon2.age >= part.delay - .65) && (bossSummon2.up.gap = bossMove(bossPhase(bossSummon2), bossSummon2.from));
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
	function bossTick(bossTick2) {
		let bossTickEntry = bossTick2.up;
		if (!bossTickEntry || !bossSpecialIds.has(bossTick2.id)) return;
		let bossPhaseResult = bossPhase(bossTick2), bossTickFallbackValue = bossTick2.id === 3 || bossTick2.id === 6 || bossTick2.id === 17 || bossTick2.id === 15, bossTickDifference3 = bossTick2.time - (bossTickFallbackValue ? .39 : .16), bossTickItem3 = [
			.46,
			.56,
			.5,
			.41
		][bossTickEntry.wing], bossTickChosenValue = bossTickEntry.rank > 1 || bossTick2.id === 3 ? 2 : 1, port = bossTickEntry.port;
		for (let bossTickNumericValue = 0; bossTickNumericValue < bossTickChosenValue; bossTickNumericValue++) {
			let bossTickChosenValue = bossTickNumericValue ? -port : port, bossTickItems = [
				(2.52 + bossTickEntry.mod * .42) * bossTickChosenValue,
				bossTickChosenValue * 4.71,
				bossTickChosenValue * 1.62,
				-bossTickChosenValue * 3.69,
				0,
				-bossTickChosenValue * 5.12
			];
			for (let bossTickItem2 of bossTickItems) {
				if (bossPhaseResult.some((bossTickItem) => Math.abs(bossTickItem.x - bossTickItem2) < bossTickItem.r + bossTickItem3 - .12)) continue;
				let bossTickDataObject = {
					x: bossTickItem2,
					r: bossTickItem3 + enemyRadius
				}, bossMoveResult = bossMove([...bossPhaseResult, bossTickDataObject], bossTick2.from);
				if (bossMoveResult === undefined) continue;
				let bossTickTotal = bossTick2.mx + bossTickChosenValue * 2.85, bossTickTotal2 = bossTick2.my + 1.4, bossTickDifference = bossTick2.md - .62, bossTickTotal3 = .84 + bossTickNumericValue * .26, bossTickDifference2 = bossTickDifference3 - .42 + bossTickNumericValue * .24 - bossTickTotal3, bossTickDataObject2 = {
					x: bossTickTotal,
					y: bossTickTotal2,
					d: bossTickDifference,
					sx: bossTickTotal,
					sy: bossTickTotal2,
					sd: bossTickDifference,
					tx: bossTickItem2,
					clock: 0,
					delay: bossTickTotal3,
					life: bossTickDifference2,
					r: bossTickItem3,
					hp: 1,
					last: -5,
					index: bossTick2.parts.length,
					decoy: false,
					gone: false,
					port: bossTickChosenValue
				};
				bossTick2.parts.push(bossTickDataObject2);
				bossTickEntry.gap = bossMoveResult;
				bossTickEntry.paired = true;
				bossPhaseResult.push(bossTickDataObject);
				break;
			}
		}
		!bossTickEntry.paired && bossPhaseResult.length > 1 && (bossTickEntry.gap = bossMove(bossPhaseResult, bossTick2.from));
	}
	function spawnEnemy(enemy, enemy2) {
		let clampedValue = enemy2.clock = clamp((enemy.age - enemy2.delay) / enemy2.life, 0, 1), port = enemy2.port, wing = enemy.up.wing, enemyComputedValue = Math.sin(clampedValue * Math.PI), enemyProduct = Math.sin(clampedValue * Math.PI * 2) * enemyComputedValue;
		enemy2.x = clamp(enemy2.sx + (enemy2.tx - enemy2.sx) * clampedValue + port * (wing === 2 ? enemyProduct * 1.73 : wing === 3 ? -enemyComputedValue * 1.9 : enemyComputedValue * 1.19), -6.24, 6.24);
		enemy2.y = enemy2.sy + (.86 - enemy2.sy) * clampedValue + enemyComputedValue * (wing === 1 ? 2.86 : wing === 2 ? .14 : 1.12);
		enemy2.d = enemy2.sd * (1 - clampedValue);
	}
	var { abs: absFn, min: minFn, sin: sinFn, cos: cosFn, PI: math } = Math, motionTable = [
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
	], motionIndex = (motionIndex2, motionIndex3) => motionTable[motionIndex2 - 9] ?? (motionIndex3 * 5 + motionIndex2 + Math.floor(motionIndex2 / 9) * 3) % 12, motionGroups = [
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
	], isBossA = (bossA) => bossA === 3 || bossA === 6 || bossA === 17, isBossB = (bossB) => bossB === 9 || bossB === 15, isBossC = (bossC) => bossC === 8 || bossC === 13 || bossC === 24, isBossD = (bossD) => bossD === 7 || bossD === 11 || bossD === 19 || bossD === 23;
	function bossGuide(bossGuide2) {
		switch (bossGuide2) {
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
	function hullBonus(hullBonus2, hullBonus3 = hullBonus2.round, hullBonus4 = hullBonus2.duel.profile.motion) {
		if (hullBonus2.revision < 794 || hullBonus3 < 34) return 0;
		let motionIndexResult = motionIndex(hullBonus3, hullBonus4);
		return 1 + hullBonus2.hullWins[motionIndexResult] + +(hullBonus3 === hullBonus2.round + 1 && hullBonus2.round >= 34 && motionIndexResult === motionIndex(hullBonus2.round, hullBonus2.duel.profile.motion));
	}
	var isFinalBoss = (finalBoss) => finalBoss.id === 23 || finalBoss.id === 24 || finalBoss.up?.main && (finalBoss.id === 7 || finalBoss.id === 8);
	function bossReward(bossReward2) {
		if (bossReward2.up?.main) {
			if (bossReward2.id === 9) return "光束折返 · 快速穿过";
			if (bossReward2.id === 10) return bossReward2.phase ? "保持静止" : "先触碰金钟，再停稳";
			if (bossReward2.id === 7) return "依次拾取两枚暖芯";
			if (bossReward2.id === 8) return "依次接通两座雷塔";
			if (bossReward2.id === 2) return "打断双首或穿过缺口";
			if (bossReward2.id === 11) return "追上漂流浮标";
		}
		return bossGuide(bossReward2.id);
	}
	function spawnBoss(boss, boss2, boss3, boss4 = 0) {
		let motionIndexResult = motionIndex(boss, boss2), motionGroup = motionGroups[motionIndexResult];
		if (boss4) return {
			body: motionIndexResult,
			id: bossAttack(motionIndexResult, boss4, boss3).id
		};
		let bossChosenValue = boss <= 33 ? boss - 9 : motionGroup[(boss + boss2) % motionGroup.length];
		return {
			body: motionIndexResult,
			id: motionGroup[(motionGroup.indexOf(bossChosenValue) + boss3) % motionGroup.length]
		};
	}
	function bossHpScale(bossHpScale2, bossHpScale3, bossHpScale4 = 0, bossHpScale5 = 0) {
		let { id: spawnBossResult, body: spawnBossResult2 } = spawnBoss(bossHpScale2, bossHpScale3, bossHpScale4, bossHpScale5);
		if (bossHpScale5 && !bossHpScale4) {
			let bossAttackResult = bossAttack(spawnBossResult2, bossHpScale5, 0), bossHpScaleChosenValue = bossAttackResult.total === 3 ? " → " + bossFinisherNames[bossAttack(spawnBossResult2, bossHpScale5, 2).id] : "";
			return "进化 " + bossHpScale5 + " · " + bossSkillName(spawnBossResult2) + " → " + bossFinisherNames[bossAttackResult.next] + bossHpScaleChosenValue;
		}
		return bossFinisherNames[spawnBossResult] + " · " + bossGuide(spawnBossResult);
	}
	function damageEnemy(damageEnemy2, damageEnemy3, damageEnemy4, damageEnemy5, damageEnemy6, damageEnemy7, damageEnemy8, damageEnemy9, damageEnemy10 = false) {
		let damageEnemyDataObject = {
			x: damageEnemy3,
			y: damageEnemy4,
			d: damageEnemy5,
			sx: damageEnemy3,
			sy: damageEnemy4,
			sd: damageEnemy5,
			tx: clamp(damageEnemy6, -5.4, 5.4),
			clock: 0,
			delay: damageEnemy8,
			life: damageEnemy2.time - damageEnemy8 - .16,
			r: damageEnemy7,
			hp: damageEnemy9,
			last: -5,
			index: damageEnemy2.parts.length,
			decoy: damageEnemy10,
			gone: false
		};
		damageEnemy2.parts.push(damageEnemyDataObject);
	}
	var signOf = (signOf2) => signOf2 < 0 ? -1 : 1;
	function hitEnemy(enemy, enemy2, enemy3, enemy4 = hullBonus(enemy)) {
		let { id: spawnBossResult, body: spawnBossResult2 } = spawnBoss(enemy.round, enemy.duel.profile.motion, enemy3, enemy4), enemyChosenValue3 = enemy4 ? bossPattern(spawnBossResult2, enemy4, enemy3) : undefined, negatedFlag = !!enemyChosenValue3?.main, enemyFallbackValue = enemy.round >= 15 && (enemy3 % 3 === 1 || enemy.half), enemyChosenValue = absFn(enemy.x) < .5 ? (enemy3 + enemy.round) % 2 ? 1 : -1 : -signOf(enemy.x), clampedValue = clamp(enemy.x, -4.66, 4.66), enemyProduct = enemyChosenValue * (3.42 + .22 * (enemy3 % 3)), enemyChosenValue4 = isBossA(spawnBossResult) ? 1.34 : isBossB(spawnBossResult) ? 1.15 : isBossC(spawnBossResult) || isBossD(spawnBossResult) || spawnBossResult === 10 ? 1.1 : .91, enemyChosenValue2 = negatedFlag && (spawnBossResult === 7 || spawnBossResult === 8 || spawnBossResult === 10) ? 4.48 : negatedFlag && spawnBossResult === 9 ? 5.04 : (spawnBossResult === 23 || spawnBossResult === 24 ? 4.18 : spawnBossResult === 9 || spawnBossResult === 5 || spawnBossResult === 12 ? 3.65 : spawnBossResult === 10 || spawnBossResult === 13 ? 2.94 : 3.26) + (enemyFallbackValue ? .16 : 0), enemyDataObject = {
			mx: enemy2.x,
			my: enemy2.y,
			md: enemy2.d,
			id: spawnBossResult,
			body: spawnBossResult2,
			up: enemyChosenValue3,
			name: negatedFlag ? bossSkillName(spawnBossResult2) : bossFinisherNames[spawnBossResult],
			tint: bossColors[spawnBossResult],
			cycle: enemy3,
			side: enemyChosenValue,
			ultimate: enemyFallbackValue,
			age: 0,
			arm: enemyChosenValue4,
			time: enemyChosenValue2,
			from: clampedValue,
			to: enemyProduct,
			at: clampedValue,
			front: 14,
			charge: 0,
			ward: true,
			success: false,
			fired: false,
			phase: 0,
			parts: []
		};
		enemyChosenValue3 && (negatedFlag && ((spawnBossResult === 7 || spawnBossResult === 8 || spawnBossResult === 11) && (enemyDataObject.to = enemyChosenValue * (2.37 + enemyChosenValue3.mod * .47)), spawnBossResult === 10 && (enemyDataObject.to = enemyChosenValue * (2.86 + .21 * enemyChosenValue3.mod)), spawnBossResult === 9 && enemyChosenValue3.mod % 2 === 1 && (enemyDataObject.side *= -1, enemyDataObject.at = -enemyDataObject.side * 4.47)), enemyChosenValue3.target = enemyDataObject.to);
		let enemy2Distance = enemy2.d, enemy2YCoord = enemy2.y, enemy2XCoord = enemy2.x;
		if (spawnBossResult === 0 || spawnBossResult === 18) {
			let enemyChosenValue2 = negatedFlag || spawnBossResult === 18 || enemyFallbackValue ? 3 : 1;
			for (let enemyNumericValue = 0; enemyNumericValue < enemyChosenValue2; enemyNumericValue++) {
				let enemyChosenValue = enemyNumericValue === 0 ? 0 : enemyNumericValue === 1 ? -1 : 1;
				damageEnemy(enemyDataObject, enemy2XCoord + enemyChosenValue * (negatedFlag ? .32 : 2.15), enemy2YCoord + .3 + absFn(enemyChosenValue), enemy2Distance - 1.66, clampedValue + enemyChosenValue * 3.54, enemyChosenValue2 === 1 ? 1.04 : .74, enemyChosenValue4 + enemyNumericValue * .24, 2);
			}
		} else if (spawnBossResult === 1 || spawnBossResult === 14 || spawnBossResult === 20 || spawnBossResult === 22) {
			let enemyChosenValue2 = spawnBossResult === 22 ? 2 : negatedFlag || enemyFallbackValue || spawnBossResult === 20 ? 5 : 3;
			for (let enemyNumericValue = 0; enemyNumericValue < enemyChosenValue2; enemyNumericValue++) {
				let enemyProduct = (enemyNumericValue % 2 ? 1 : -1) * (negatedFlag && enemyChosenValue3.mod % 2 ? -1 : 1), enemyDifference = enemyNumericValue - (enemyChosenValue2 - 1) * .5, enemyChosenValue = spawnBossResult === 22 ? clampedValue : enemyChosenValue3 && enemyChosenValue2 === 5 ? clamp(clampedValue, -.54, .54) + [
					-5.08,
					-2.81,
					0,
					2.81,
					5.08
				][enemyNumericValue] : clamp(clampedValue, -1.28, 1.28) + enemyDifference * 2.34;
				damageEnemy(enemyDataObject, enemy2XCoord + (spawnBossResult === 20 ? 1.16 : 2.04) * enemyProduct, enemy2YCoord + .2, enemy2Distance - 1.54, enemyChosenValue, .36, enemyChosenValue4 + (spawnBossResult === 22 ? .64 * enemyNumericValue : .13 * enemyNumericValue), 0);
			}
		} else if (spawnBossResult === 2) damageEnemy(enemyDataObject, enemy2XCoord - (negatedFlag ? enemyChosenValue * 1.04 : 0), enemy2YCoord - .3, enemy2Distance - 2.5, clampedValue, 1.07, enemyChosenValue4, 2), negatedFlag && damageEnemy(enemyDataObject, enemy2XCoord + enemyChosenValue * 1.42, enemy2YCoord + .18, enemy2Distance - 1.87, clampedValue + enemyChosenValue * 3.87, .91, enemyChosenValue4 + .36, 1);
		else if (spawnBossResult === 4 || spawnBossResult === 12) {
			let enemyRemainder = (enemy.seed + enemy3 + enemy.round) % 3, enemyChosenValue = spawnBossResult === 4 ? 3 : 2;
			for (let enemyNumericValue = 0; enemyNumericValue < enemyChosenValue; enemyNumericValue++) {
				let enemyChosenValue = spawnBossResult === 4 ? enemyNumericValue - 1 : enemyNumericValue ? 1 : -1;
				damageEnemy(enemyDataObject, enemy2XCoord + enemyChosenValue * 1.96, enemy2YCoord, enemy2Distance - 1.6, spawnBossResult === 4 ? clampedValue : enemyChosenValue * 2.62, .7, 1.96 + enemyNumericValue * .08, 1, spawnBossResult === 4 && enemyNumericValue !== enemyRemainder);
			}
		} else if (spawnBossResult === 5 || spawnBossResult === 16 || spawnBossResult === 21) {
			let enemyChosenValue2 = spawnBossResult === 5 ? negatedFlag && enemyChosenValue3.mod % 2 ? 4 : 5 : spawnBossResult === 16 ? 2 : 3;
			for (let enemyNumericValue = 0; enemyNumericValue < enemyChosenValue2; enemyNumericValue++) {
				let enemyDifference = enemyNumericValue - (enemyChosenValue2 - 1) * .5, enemyChosenValue = spawnBossResult === 5 ? clamp(clampedValue, -.58, .58) + (enemyChosenValue2 === 4 ? [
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
				])[enemyNumericValue] : spawnBossResult === 16 ? clampedValue + enemyDifference * 3.63 : clamp(clampedValue, -1.22, 1.22) + enemyDifference * 3.23;
				damageEnemy(enemyDataObject, enemy2XCoord + enemyDifference * (spawnBossResult === 5 ? 1.16 : 3.6), enemy2YCoord, enemy2Distance - (spawnBossResult === 5 ? 2.38 : 1.04), enemyChosenValue, spawnBossResult === 16 ? .87 : .54, enemyChosenValue4 + enemyNumericValue * (spawnBossResult === 5 ? .21 : .16), spawnBossResult === 5 ? 1 : 0);
			}
		} else spawnBossResult === 3 ? damageEnemy(enemyDataObject, clampedValue, 1.19, enemy2Distance - 2.08, clampedValue, .83, .28, 2) : spawnBossResult === 17 || spawnBossResult === 6 && negatedFlag ? damageEnemy(enemyDataObject, -clampedValue, 1, enemy2Distance - 2, -clampedValue, 1.21, enemyChosenValue4, 0, true) : spawnBossResult === 13 ? enemyDataObject.to = enemyChosenValue * 4.12 : (spawnBossResult === 9 || spawnBossResult === 15) && (enemyDataObject.at = -enemyChosenValue * 4.47);
		return enemyChosenValue3 && bossTick(enemyDataObject), {
			weapon: enemyDataObject,
			spots: [],
			time: enemyChosenValue2,
			ttl: enemyChosenValue2,
			power: 6,
			radius: 0,
			heavy: true,
			pursuit: enemyDataObject.name
		};
	}
	function killEnemy(enemy, enemy2, enemy3) {
		let hitEnemyResult = hitEnemy(enemy, enemy.boss, enemy.bossPhase, 0), weapon = hitEnemyResult.weapon;
		weapon.id = 22;
		weapon.tint = 13406463;
		weapon.name = hitEnemyResult.pursuit = "残影追弹";
		weapon.parts = [];
		weapon.arm = 1.08;
		weapon.time = hitEnemyResult.ttl = hitEnemyResult.time = 3.48;
		weapon.ward = false;
		weapon.ultimate = false;
		for (let enemyItem of enemy3 ? [enemy2, enemy3] : [enemy2]) damageEnemy(weapon, enemyItem.x, enemyItem.y, enemyItem.d - .61, enemy.x, .47, weapon.arm + .55 * weapon.parts.length, 1), weapon.parts[weapon.parts.length - 1].emitter = enemyItem.id, enemyItem.nextPulse = 8;
		return hitEnemyResult;
	}
	function dropLoot(dropLoot2) {
		return dropLoot2.up?.wingHit ? "避开副炮或击碎弹体" : bossReward(dropLoot2);
	}
	function collectLoot(collectLoot2) {
		if (collectLoot2.up?.paired) {
			let collectLootDifference = collectLoot2.time - (isBossA(collectLoot2.id) || collectLoot2.id === 15 ? .39 : .16);
			for (let part of collectLoot2.parts) part.port && !part.gone && (collectLootDifference = minFn(collectLootDifference, part.delay + part.life));
			return Math.max(0, collectLootDifference - collectLoot2.age);
		}
		return collectLoot2.id === 9 ? Math.max(0, (collectLoot2.fired ? collectLoot2.time - .39 : collectLoot2.arm) - collectLoot2.age) : isBossA(collectLoot2.id) || !collectLoot2.parts.length ? Math.max(0, collectLoot2.time - .39 - collectLoot2.age) : Math.max(0, collectLoot2.time - .16 - collectLoot2.age);
	}
	var smoothstep = (smoothstep2) => smoothstep2 * smoothstep2 * (3 - 2 * smoothstep2);
	function spawnProjectile(projectile, projectile2) {
		let projectile2Identifier = projectile2.id;
		if (projectile2.up?.paired) for (let part of projectile2.parts) part.port && projectile2.age < part.delay && (part.sx = projectile.x + part.port * 2.85, part.sy = projectile.y + 1.4, part.sd = projectile.d - .62);
		if (!isBossA(projectile2Identifier)) {
			if (projectile2Identifier !== 4 && projectile2Identifier !== 12 && projectile2Identifier !== 21) for (let part of projectile2.parts) !part.port && !part.emitter && !part.gone && projectile2.age < part.delay && (part.sx += projectile.x - projectile2.mx, part.sy += projectile.y - projectile2.my, part.sd += projectile.d - projectile2.md);
			projectile2.mx = projectile.x;
			projectile2.my = projectile.y;
			projectile2.md = projectile.d;
			return;
		}
		let clampedValue = clamp(projectile2.age / .83, 0, 1), clampedValue2 = clamp((projectile2.age - projectile2.arm) / (projectile2.time - projectile2.arm - .39), 0, 1), projectileChosenValue = projectile2Identifier !== 3 ? sinFn(math * clampedValue2) * 4.35 : 0;
		if (projectile.x = lerp(projectile.x, projectile2.at, smoothstep(clampedValue)), projectile2Identifier === 6 && projectile2.up?.main && (projectile.x += projectile2.side * (1.73 + .34 * projectile2.up.mod) * sinFn(clampedValue2 * math)), projectile.d = lerp(projectile.d, projectile2Identifier === 3 ? 3 : 2.84, clampedValue2 * clampedValue2), projectile.y = lerp(projectile.y, projectile2Identifier === 3 ? 1.76 : 1.36, clampedValue) + projectileChosenValue, projectile2Identifier === 3) {
			let part = projectile2.parts[0];
			part.x = projectile.x + projectile2.side * 1.48;
			part.y = 1.25;
			part.d = Math.max(.06, projectile.d - 3.28);
		}
	}
	function fireWeapon(fireWeapon2, fireWeapon3) {
		let fireWeapon2Identifier = fireWeapon2.id, fireWeaponIndex = fireWeapon3.index, radius = fireWeapon2.age, clampedValue = fireWeapon3.clock = clamp((radius - fireWeapon3.delay) / fireWeapon3.life, 0, 1), sinFnResult = sinFn(math * clampedValue), fireWeaponChosenValue3 = fireWeaponIndex % 2 ? 1 : -1, fireWeaponFallbackValue = fireWeapon2Identifier === 4 || fireWeapon2Identifier === 12 || fireWeapon2Identifier === 21, height = fireWeapon3.sx, factor = fireWeapon3.sy, colorValue = fireWeapon3.sd;
		if (fireWeaponFallbackValue) {
			let smoothstepResult = smoothstep(clamp(radius / .62, 0, 1)), fireWeaponChosenValue = fireWeapon2Identifier === 4 && fireWeapon2.up?.main ? fireWeapon2.up.port * smoothstep(clamp((radius - .5) / .91, 0, 1)) * 2 * math / 3 : 0, fireWeaponChosenValue2 = fireWeaponChosenValue ? 3.84 * sinFn((fireWeaponIndex - 1) * 2 * math / 3 + fireWeaponChosenValue) : fireWeapon2Identifier === 4 ? (fireWeaponIndex - 1) * 3.52 : fireWeapon2Identifier === 12 ? fireWeaponChosenValue3 * 3.62 : (fireWeaponIndex - 1) * 3.14;
			fireWeaponChosenValue && (factor += 1.4 * cosFn((fireWeaponIndex - 1) * 2 * math / 3 + fireWeaponChosenValue));
			height = lerp(height, fireWeaponChosenValue2, smoothstepResult);
			colorValue = lerp(colorValue, 8.44, smoothstepResult);
			factor = lerp(factor, 1.37 + .28 * cosFn(radius * 4 + fireWeaponIndex), smoothstepResult);
		}
		let fireWeaponNumericValue = 0, fireWeaponNumericValue2 = 0;
		(fireWeapon2Identifier === 0 || fireWeapon2Identifier === 18) && (fireWeaponNumericValue2 = 4.42 * sinFnResult, fireWeapon2.up?.main && (fireWeaponNumericValue = (fireWeapon3.sx - fireWeapon3.tx) * clampedValue * (1 - smoothstep(clamp((clampedValue - .21) / .39, 0, 1)))));
		(fireWeapon2Identifier === 1 || fireWeapon2Identifier === 20) && (fireWeaponNumericValue = fireWeaponChosenValue3 * sinFnResult * (fireWeapon2Identifier === 20 ? 2.24 : 1.15), fireWeaponNumericValue2 = sinFnResult * 1.25);
		fireWeapon2Identifier === 1 && fireWeapon2.up?.main && (fireWeaponNumericValue += fireWeaponChosenValue3 * 2.14 * sinFn(clampedValue * math * 2) * sinFnResult);
		fireWeapon2Identifier === 2 && (fireWeaponNumericValue = 1.86 * sinFn(radius * 4 + fireWeaponIndex * math + (fireWeapon2.up?.mod ?? 0) * .83) * sinFnResult);
		fireWeapon2Identifier === 5 && (fireWeaponNumericValue = fireWeaponChosenValue3 * (fireWeapon2.up?.main ? 1.85 : .94) * sinFn(clampedValue * math * 2) * sinFnResult, fireWeaponNumericValue2 = (fireWeapon2.up?.main && fireWeaponIndex % 2 ? 2.9 : 1.04) * sinFnResult);
		fireWeapon2Identifier === 14 && (fireWeaponNumericValue = fireWeaponChosenValue3 * 2.18 * sinFnResult);
		fireWeapon2Identifier === 16 && (fireWeaponNumericValue = fireWeaponChosenValue3 * 1.44 * sinFnResult);
		fireWeapon2Identifier === 21 && (fireWeaponNumericValue = fireWeaponChosenValue3 * 1.83 * sinFnResult);
		fireWeapon2Identifier === 4 && fireWeapon3.decoy && (fireWeaponNumericValue2 = 2.63 * sinFnResult);
		fireWeapon2Identifier === 12 && (fireWeaponNumericValue = fireWeaponChosenValue3 * .74 * sinFnResult);
		fireWeapon3.x = clamp(lerp(height, fireWeapon3.tx, clampedValue) + fireWeaponNumericValue, -6.25, 6.25);
		fireWeapon3.y = lerp(factor, .94, clampedValue) + fireWeaponNumericValue2;
		fireWeapon3.d = colorValue * (1 - clampedValue);
	}
	function projectileHit(projectileHit2, projectileHit3, projectileHit4, projectileHit5) {
		return absFn(projectileHit2 - projectileHit4) < projectileHit5 && absFn(projectileHit3 - projectileHit4) < projectileHit5;
	}
	function splashDamage(splashDamage2, splashDamage3) {
		let splashDamage3Identifier = splashDamage3.id;
		if (splashDamage3Identifier === 11 && splashDamage3.up?.main) {
			let smoothstepResult = smoothstep(clamp(splashDamage3.age / 1.55, 0, 1));
			splashDamage3.to = splashDamage3.up.target + (.5 - smoothstepResult) * 2.37 * splashDamage3.side * splashDamage3.up.port;
		}
		let splashDamageConditionFlag = absFn(splashDamage2.x - splashDamage3.to) < (splashDamage3Identifier === 19 ? 1.57 : 1.23);
		if (splashDamage3Identifier === 19) {
			splashDamage3.charge = splashDamageConditionFlag ? 1 : 0;
			return;
		}
		if (splashDamage3Identifier === 10) {
			if (splashDamage3.up?.main && !splashDamage3.phase) {
				splashDamageConditionFlag && (splashDamage3.phase = 1, splashDamage2.fx("loot", splashDamage3.to, 1, .74, 1, 16763991));
				return;
			}
			splashDamage3.charge = absFn(splashDamage2.steer.v) < .65 ? minFn(1, splashDamage3.charge + simStep / .46) : 0;
			return;
		}
		splashDamage3Identifier === 13 ? splashDamage3.charge = clamp((splashDamage2.x - splashDamage3.from) / (splashDamage3.to - splashDamage3.from - splashDamage3.side * .82), 0, 1) : isBossC(splashDamage3Identifier) ? splashDamage3.charge = splashDamageConditionFlag ? minFn(1, splashDamage3.charge + simStep / .29) : 0 : splashDamage3.charge = splashDamageConditionFlag ? 1 : 0;
		!(splashDamage3.charge < 1) && (splashDamage2.fx("shock", splashDamage3.to, 1.3, .63, 1.26, 9043950, "", "intercept"), isFinalBoss(splashDamage3) && !splashDamage3.phase ? (splashDamage3.phase++, splashDamage3.to = splashDamage3.up?.main && splashDamage3Identifier === 8 ? -splashDamage3.side * (2.17 + .43 * splashDamage3.up.mod) : -splashDamage3.to, splashDamage3.charge = 0) : splashDamage3.success = true);
	}
	function chainLightning(chainLightning2, chainLightning3, chainLightning4) {
		let weapon = chainLightning3.weapon, weaponIdentifier = weapon.id;
		if (weapon.age += simStep, chainLightning3.ttl = Math.max(0, weapon.time - weapon.age), weapon.age >= weapon.arm && (weapon.fired = true, weapon.ward = false), weapon.success) return "break";
		let chainLightningDifference = weapon.time - .39, clampedValue = clamp((weapon.age - weapon.arm) / (chainLightningDifference - weapon.arm), 0, 1);
		if (weapon.front = 15 * (1 - clampedValue), weapon.up?.paired) {
			for (let part of weapon.parts) if (!(!part.port || part.gone) && (spawnEnemy(weapon, part), part.clock >= 1)) {
				if (part.gone = true, projectileHit(chainLightning4, chainLightning2.x, part.tx, part.r + enemyRadius)) return weapon.up.wingHit = true, weapon.name = bossWeaponNames[weapon.up.wing] + " · " + weapon.name, "hit";
				chainLightning2.fx("bullet", part.tx, 0, .8, 1, 12451071, "", "dodge");
			}
		}
		if (isBossA(weaponIdentifier)) return weaponIdentifier === 3 && weapon.parts[0].gone ? "break" : weapon.age < chainLightningDifference ? undefined : projectileHit(chainLightning4, chainLightning2.x, weapon.at, weaponIdentifier === 3 ? 1.94 : 1.31) ? "hit" : "evade";
		if (isBossC(weaponIdentifier) || isBossD(weaponIdentifier) || weaponIdentifier === 10) return splashDamage(chainLightning2, weapon), weapon.success ? "break" : weapon.age < chainLightningDifference ? undefined : weapon.charge >= 1 ? "break" : "hit";
		if (weaponIdentifier === 15) return weapon.at = lerp(weapon.from, weapon.side * 4.73, sinFn((1 - clampedValue) * math * .77)), weapon.age < chainLightningDifference ? undefined : projectileHit(chainLightning4, chainLightning2.x, weapon.from, 1.21) ? "hit" : "evade";
		if (weaponIdentifier === 9) {
			weapon.at = weapon.side * lerp(-4.47, 4.47, smoothstep(weapon.up?.main ? 1 - absFn(2 * clampedValue - 1) : clampedValue));
			let chainLightningFallbackValue = weapon.fired && clampedValue < 1 && absFn(chainLightning2.x - weapon.at) < .67;
			return weapon.charge = clamp(weapon.charge + (chainLightningFallbackValue ? simStep / .36 : -simStep / .19), 0, 1), weapon.charge >= 1 ? "hit" : weapon.age >= chainLightningDifference ? "evade" : undefined;
		}
		let chainLightningConstantValue = 0;
		for (let part of weapon.parts) if (!(part.gone || part.port)) {
			if (part.emitter && weapon.age < part.delay) {
				let foundItem = chainLightning2.enemies.find((enemy) => enemy.id === part.emitter && enemy.hp > 0);
				if (!foundItem) {
					part.gone = true;
					part.hp = -1;
					continue;
				}
				part.sx = foundItem.x;
				part.sy = foundItem.y;
				part.sd = foundItem.d - .61;
			}
			if (weaponIdentifier === 22 && !part.clock && weapon.age < part.delay - .65 && (part.tx = clamp(chainLightning2.x, -4.8, 4.8)), fireWeapon(weapon, part), part.clock >= 1) {
				if (part.gone = true, !part.decoy && projectileHit(chainLightning4, chainLightning2.x, part.x, part.r + enemyRadius)) return "hit";
				part.decoy || chainLightning2.fx("bullet", part.x, 0, .8, 1, 12451071, "", "dodge");
			} else part.decoy || chainLightningConstantValue++;
		}
		if (weapon.up && weaponIdentifier === 22 && bossSummon(weapon), !chainLightningConstantValue) return weapon.parts.some((part) => part.hp < 0) ? "break" : "evade";
	}
	function pierceShot(pierceShot2, pierceShot3) {
		if (pierceShot2.age < (pierceShot2.id === 4 || pierceShot2.id === 12 ? .73 : .46)) return;
		let pierceShotState;
		for (let part of pierceShot2.parts) part.gone || part.decoy || part.hp <= 0 || part.d < 1 || absFn(part.x - pierceShot3) > 1.35 || (!pierceShotState || part.d < pierceShotState.d) && (pierceShotState = part);
		return pierceShotState;
	}
	function critRoll(critRoll2, critRoll3, critRoll4, critRoll5, critRoll6) {
		return critRoll4.gone || critRoll4.hp <= 0 || critRoll4.d + critRoll5.r + critRoll4.r < critRoll6 || critRoll4.d - critRoll4.r - critRoll5.r > critRoll5.d || absFn(critRoll4.x - critRoll5.x) > critRoll4.r + critRoll5.r || absFn(critRoll4.y - critRoll5.y) > critRoll4.r + critRoll5.r ? false : (critRoll3.age - critRoll4.last < .115 || (critRoll4.last = critRoll3.age, --critRoll4.hp === 0 ? (critRoll4.gone = true, critRoll4.hp = -1, critRoll2.fx("shock", critRoll4.x, critRoll4.d, critRoll4.y, 1.37, 6679551, "", "intercept")) : critRoll2.fx("hit", critRoll4.x, critRoll4.d, critRoll4.y, .78, 16769710)), true);
	}
	var { abs: absFn2, max: maxFn, sin: sinFn2, PI: math2 } = Math, clamp01 = (clamp012) => clamp(clamp012, 0, 1), smoothstep01 = (smoothstep012) => {
		let clamp01Result = clamp01(smoothstep012);
		return clamp01Result * clamp01Result * (3 - 2 * clamp01Result);
	};
	function aimAssist(aimAssist2, aimAssist3) {
		let aimAssistConditionFlag = aimAssist3.kind === "boss", aimAssistConditionFlag2 = aimAssist3.kind === "drone";
		aimAssist2.x = aimAssist3.x;
		aimAssist2.y = aimAssistConditionFlag ? aimAssist3.y + .1 : aimAssistConditionFlag2 ? aimAssist3.y : aimAssist3.kind === "skitter" ? .65 : aimAssist3.y + .18;
		aimAssist2.d = maxFn(.18, aimAssist3.d - (aimAssistConditionFlag ? 2.22 : aimAssistConditionFlag2 ? .64 : aimAssist3.elite ? 1.12 : .76));
	}
	function spreadShot(spreadShot2, spreadShot3, spreadShot4) {
		let spreadShotDataObject = {
			id: spreadShot2.id,
			x: 0,
			y: 0,
			d: 0,
			duration: spreadShot3,
			spread: spreadShot4,
			boss: spreadShot2.kind === "boss"
		};
		return aimAssist(spreadShotDataObject, spreadShot2), spreadShotDataObject;
	}
	function homingShot(homingShot2, homingShot3) {
		let origin = homingShot3.origin;
		if (!origin || !origin.id) return;
		let homingShotChosenValue = homingShot2.boss?.id === origin.id ? homingShot2.boss : undefined;
		if (!homingShotChosenValue) {
			for (let enemy of homingShot2.enemies) if (enemy.id === origin.id) {
				homingShotChosenValue = enemy;
				break;
			}
		}
		homingShotChosenValue && homingShotChosenValue.hp > 0 && homingShotChosenValue.d > .6 ? aimAssist(origin, homingShotChosenValue) : origin.id = 0;
	}
	function reloadWeapon(reloadWeapon2) {
		let origin = reloadWeapon2.origin, enemyFutureXResult = enemyFutureX(reloadWeapon2), reloadWeaponTotal = reloadWeapon2.d / reloadWeapon2.spd + maxFn(0, reloadWeapon2.wait);
		if (!origin) return {
			x: reloadWeapon2.x,
			y: .818,
			d: reloadWeapon2.d,
			tx: enemyFutureXResult,
			eta: reloadWeaponTotal,
			vx: reloadWeapon2.vx / reloadWeapon2.spd,
			vy: 0,
			release: 1
		};
		let clamp01Result = clamp01(1 - reloadWeapon2.wait / .34), clamp01Result2 = clamp01(1 - reloadWeapon2.d / (reloadWeapon2.spd * origin.duration)), reloadWeaponTotal2 = .123 * clamp01Result * clamp01Result + .877 * clamp01Result2, clamp01Result3 = clamp01(reloadWeaponTotal2 / .69), reloadWeaponDifference = 1 - (1 - clamp01Result3) ** 3, reloadWeaponDifference2 = enemyFutureXResult - origin.spread, reloadWeaponTotal3 = lerp(origin.x, reloadWeaponDifference2, reloadWeaponTotal2) + origin.spread * reloadWeaponDifference, reloadWeaponRatio = (reloadWeaponDifference2 - origin.x + origin.spread * 3 * (1 - clamp01Result3) ** 2 / .69) / maxFn(.45, origin.d);
		return {
			x: reloadWeaponTotal3,
			y: lerp(origin.y, .74, reloadWeaponTotal2),
			d: origin.d * (1 - reloadWeaponTotal2),
			tx: enemyFutureXResult,
			eta: reloadWeaponTotal,
			vx: reloadWeaponRatio,
			vy: (.74 - origin.y) / maxFn(.45, origin.d),
			release: clamp01Result
		};
	}
	var isEliteA = (eliteA) => eliteA === 0 || eliteA === 18, isEliteB = (eliteB) => eliteB === 1 || eliteB === 14 || eliteB === 20, enemyReach = (enemyReach2) => enemyReach2.r + enemyRadius, enemyScale = (enemyScale2) => enemyScale2 === 3 ? 1.94 : 1.31, enemyActive = (enemyActive2, enemyActive3) => enemyActive2.id !== 22 || !!enemyActive3.port || enemyActive2.age >= enemyActive3.delay - .65;
	function enemyAi(enemyAi2, enemyAi3) {
		let enemyAi2Identifier = enemyAi2.id, enemyAiIndex = enemyAi3.index;
		if (isEliteB(enemyAi2Identifier) && !enemyAi3.port) {
			let enemyAiProduct = (enemyAiIndex % 2 ? 1 : -1) * (enemyAi2.up?.main && enemyAi2.up.mod % 2 ? -1 : 1), enemyAiChosenValue = enemyAi2.up?.main || enemyAi2.ultimate || enemyAi2Identifier === 20 ? 2 : 1, enemyAiDifference = enemyAiIndex - enemyAiChosenValue;
			return {
				x: enemyAi3.sx - enemyAiProduct * (enemyAi2Identifier === 20 ? 1.16 : 2.04) + enemyAiDifference * (enemyAiChosenValue === 2 ? 1.81 : 3.58),
				y: enemyAi3.sy + (enemyAiDifference ? 2.06 + .17 * absFn2(enemyAiDifference) : .55),
				d: enemyAi3.sd - (enemyAiDifference ? .55 : 2.34)
			};
		}
		if (isEliteA(enemyAi2Identifier) && !enemyAi3.port) {
			let enemyAiChosenValue = enemyAiIndex === 0 ? 0 : enemyAiIndex === 1 ? -1 : 1;
			return {
				x: enemyAi3.sx + enemyAiChosenValue * (enemyAi2.up?.main ? 1.67 : .04),
				y: enemyAi3.sy + (enemyAiChosenValue ? 1.25 : -.81),
				d: enemyAi3.sd - (enemyAiChosenValue ? 1.27 : 1.76)
			};
		}
		return {
			x: enemyAi3.sx,
			y: enemyAi3.sy,
			d: enemyAi3.sd
		};
	}
	function enemyShoot(enemyShoot2, enemyShoot3) {
		let enemyShoot2Identifier = enemyShoot2.id, clock = enemyShoot3.clock;
		if (isEliteB(enemyShoot2Identifier) && !enemyShoot3.port) {
			let enemyAiResult = enemyAi(enemyShoot2, enemyShoot3), smoothstep01Result = smoothstep01(clock / .69), lerpResult = lerp(enemyAiResult.x, enemyShoot3.tx, smoothstep01Result), enemyShootTotal = lerp(enemyAiResult.y, .82, clock) + .32 * sinFn2(math2 * clock), clamp01Result = clamp01(clock / .69), enemyShootRatio = (enemyShoot3.tx - enemyAiResult.x) * 6 * clamp01Result * (1 - clamp01Result) / (.69 * enemyAiResult.d);
			return {
				x: lerpResult,
				y: enemyShootTotal,
				d: enemyAiResult.d * (1 - clock),
				vx: enemyShootRatio,
				vy: (.82 - enemyAiResult.y + .32 * math2 * Math.cos(math2 * clock)) / enemyAiResult.d
			};
		}
		if (isEliteA(enemyShoot2Identifier) && !enemyShoot3.port) {
			let enemyAiResult = enemyAi(enemyShoot2, enemyShoot3), enemyShootDifference = 1 - smoothstep01(clock / .23), enemyShootTotal = enemyShoot3.x + (enemyAiResult.x - enemyShoot3.sx) * enemyShootDifference, maxFnResult = maxFn(.91 * enemyShoot3.r, enemyShoot3.y + (enemyAiResult.y - enemyShoot3.sy) * enemyShootDifference);
			return {
				x: enemyShootTotal,
				y: maxFnResult,
				d: enemyShoot3.d + (enemyAiResult.d - enemyShoot3.sd) * enemyShootDifference,
				vx: (enemyShoot3.tx - enemyShoot3.sx) / enemyShoot3.sd,
				vy: (.94 - enemyShoot3.sy + 4.42 * math2 * Math.cos(math2 * clock)) / enemyShoot3.sd
			};
		}
		return {
			x: enemyShoot3.x,
			y: enemyShoot3.y,
			d: enemyShoot3.d,
			vx: (enemyShoot3.tx - enemyShoot3.sx) / maxFn(1, enemyShoot3.sd),
			vy: (.94 - enemyShoot3.sy) / maxFn(1, enemyShoot3.sd)
		};
	}
	function spawnWave(wave, wave2, wave3, wave4) {
		let waveTotal = 1.08 + wave4 * .57;
		return wave + maxFn(0, 2 * waveTotal - wave) ** 2 / (4 * waveTotal) * smoothstep01((wave4 + .48 - absFn2(wave2 - wave3)) / .48);
	}
	function waveClear(waveClear2) {
		let waveClearEntry = waveClear2.warning?.weapon;
		if (waveClearEntry) {
			if (isBossA(waveClearEntry.id) && absFn2(waveClearEntry.at - waveClear2.x) < enemyScale(waveClearEntry.id) || isBossB(waveClearEntry.id) && absFn2((waveClearEntry.id === 15 ? waveClearEntry.from : waveClearEntry.at) - waveClear2.x) < (waveClearEntry.id === 15 ? 1.21 : .67)) return true;
			for (let part of waveClearEntry.parts) if (!part.gone && !part.decoy && (!isBossA(waveClearEntry.id) || part.port) && enemyActive(waveClearEntry, part) && absFn2(part.tx - waveClear2.x) < enemyReach(part)) return true;
		}
		for (let hazard of waveClear2.hazards) if (hazard.spd > 0 && absFn2(enemyFutureX(hazard) - waveClear2.x) < enemyOuterRadius(hazard)) return true;
		return false;
	}
	var growthCurve = (growthCurve2) => growthCurve2 > 1 ? (growthCurve2 - 1) / (growthCurve2 + 3) : 0, hpGrowth = (hpGrowth2) => hpGrowth2 ? 1.25 + .3 * growthCurve(hpGrowth2) : 1, dmgGrowth = (dmgGrowth2) => 1.21 + .23 * growthCurve(dmgGrowth2), speedGrowth = (speedGrowth2) => speedGrowth2 ? .74 - .18 * growthCurve(speedGrowth2) : 1, waveSize = (waveSize2, waveSize3) => Math.max(Math.ceil(.147 / waveSize3), Math.min(5 - Math.min(2, waveSize2 - 1), Math.ceil(.82 / waveSize3))), enemyHp = (enemyHp2) => .76 + .77 * growthCurve(enemyHp2) + .09 * Math.sqrt(Math.min(64, enemyHp2 - 1)), rewardGrowth = (rewardGrowth2) => 1 + .44 * growthCurve(rewardGrowth2), bossHpGrowth = (bossHpGrowth2, bossHpGrowth3) => (bossHpGrowth3 ? 1.42 : 1.14) * (1 - .35 * growthCurve(bossHpGrowth2)), lootGrowth = (lootGrowth2) => 1.17 + .22 * Math.min(6, lootGrowth2 - 1), scoreGrowth = (scoreGrowth2) => 1.42 + .15 * Math.min(6, scoreGrowth2 - 1), gateCount = (gateCount2) => Math.min(5, 1 + gateCount2), choiceCount = (choiceCount2) => 1 + Math.min(5, choiceCount2), critChance = (critChance2) => Math.min(.44, .15 + .04 * critChance2), dodgeChance = (dodgeChance2) => Math.min(.32, .085 + .027 * dodgeChance2), armorValue = (armorValue2) => Math.min(.85, .47 + .07 * armorValue2), shieldValue = (shieldValue2) => Math.min(.52, .2 + .05 * shieldValue2), supportCount = (supportCount2) => supportCount2 ? 2 + Math.min(3, supportCount2 - 1) : 0, handler = (timeValue) => 2 + Math.ceil(Math.sqrt(timeValue)), handler2 = (numericValue) => 1 + +(numericValue >= 3) + +(numericValue >= 8), handler3 = (numericValue) => 2 + Math.min(numericValue - 1, 4), items = [
		0,
		16759619,
		10149887,
		7533226,
		12684543,
		16749415
	], formatPercent = (percent) => Math.round(100 * percent) + "%";
	function chosenHelper(timeValue, entry) {
		return moduleById[entry]?.slot !== "gun" ? timeValue.rank(entry) : entry !== timeValue.load.gun ? timeValue.modules.find((module) => module.id === entry)?.rank ?? 0 : timeValue.gunChosen ? Math.max(1, timeValue.gearLevel.gun - 1 - timeValue.modules.reduce((accumulator, item) => accumulator + item.rank, 0)) : 0;
	}
	function chosenHelper2(timeValue, entry, numericValue) {
		let entryIdentifier = entry.id;
		if (timeValue.revision < 796 && (!timeValue.choosing || timeValue.revision !== 794)) return entry.note;
		if (entry.slot === "gun") return !timeValue.gunChosen || timeValue.load.gun === entryIdentifier ? numericValue > 1 ? "主枪伤害 +" + formatPercent(.32 * growthCurve(numericValue)) : entry.note : "每 " + waveSize(numericValue, timeValue.reload) + " 轮" + weaponModes[entryIdentifier] + " · " + formatPercent(enemyHp(numericValue)) + " 威力";
		switch (entryIdentifier) {
			case "fire": return "燃烧 " + lootGrowth(numericValue).toFixed(2) + " 秒 · " + formatPercent(dodgeChance(numericValue)) + " 爆破";
			case "ice": return "减速 " + scoreGrowth(numericValue).toFixed(2) + " 秒 · 易伤";
			case "spark": return formatPercent(critChance(numericValue)) + " 连锁 " + gateCount(numericValue) + " 次";
			case "split": return formatPercent(armorValue(numericValue)) + " 分裂 · 伤害 " + formatPercent(.28 + .06 * Math.min(5, numericValue));
			case "through": return "额外贯穿 " + choiceCount(numericValue) + " 个目标";
			case "core": return formatPercent(shieldValue(numericValue)) + " 暴击 · " + (2 + .4 * growthCurve(numericValue)).toFixed(2) + " 倍";
			case "gunner": return "全军射速 +" + formatPercent(hpGrowth(numericValue) - 1);
			case "ranger": return "集火精英 · 增伤 " + formatPercent(dmgGrowth(numericValue) - 1);
			case "medic": return "每两门补 " + handler(numericValue) + " 人，满编转训练";
			case "sapper": return "副武冷却 −" + formatPercent(1 - speedGrowth(numericValue)) + " · 穿甲弹";
			case "veteran": return "每次少损失至多 " + supportCount(numericValue) + " 人";
			case "plate": return numericValue > 1 ? "获得 2 盾 · 带盾重击减伤 +" + formatPercent(.14 * growthCurve(numericValue)) : entry.note;
			case "aegis": return "每两门回复 " + handler2(numericValue) + " 盾";
			case "dash": return "闪避反击 · " + (24 + 6 * numericValue) + " 伤害";
			case "hive": return "挡伤补 " + handler3(numericValue) + " 人，无兵时充能";
			case "reactor": return numericValue > 1 ? "挡伤反击 · 伤害 +" + formatPercent(.5 * growthCurve(numericValue)) : "挡伤释放冲击波";
		}
		return entry.slot === "pet" || entry.slot === "side" ? entry.note + " · " + formatPercent(rewardGrowth(numericValue)) + " 威力" : entry.note;
	}
	function chosenHelper2Helper(timeValue, entry, numericValue) {
		if (timeValue.revision >= 796 && numericValue > 0) {
			let identifier = entry.id;
			if (entry.slot === "ammo") {
				if (identifier === "through" && numericValue >= 5) return "贯穿已满 · 弹伤↑";
				if (identifier === "ice" && numericValue >= 7) return "减速已满 · 弹伤↑";
				if (identifier === "fire" && numericValue >= 9) return "燃烧已满 · 弹伤↑";
				if (identifier === "spark" && numericValue >= 8) return "电链已满 · 弹伤↑";
				if (identifier === "split" && numericValue >= 6) return "分裂已满 · 弹伤↑";
				if (identifier === "core" && numericValue >= 7) return "暴击倍率↑ · 弹伤↑";
			}
			if (entry.slot === "troop" && timeValue.soldiers === 24) return "满编 · 训练 +5";
			if (entry.slot === "suit" && timeValue.armor >= 6) return "护甲已满 · 机甲增伤";
			if (entry.slot === "pet") return "伙伴增伤 · 出击强化";
			if (entry.slot === "side") return "副武增伤 · 火力强化";
		}
		return chosenHelper2(timeValue, entry, numericValue + 1);
	}
	function totalHelper(timeValue, entry) {
		let state = chosenHelper(timeValue, entry.id);
		return timeValue.action(entry) + "·" + entry.name + (state ? " " + state + "→" + (state + 1) : "") + "　" + chosenHelper2Helper(timeValue, entry, state);
	}
	function makeCombo(combo, combo2, combo3, combo4, combo5, combo6) {
		return {
			a: combo,
			b: combo2,
			name: combo3,
			shape: combo4,
			bonus: combo5,
			description: combo6
		};
	}
	var items2 = [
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
	], handler4 = (numericValue) => numericValue >= 6 ? 3 : numericValue >= 3 ? 2 : 1, handler5 = (numericValue) => 1 + .68 * (numericValue - 1) / (numericValue + 4);
	function itemsHelper(timeValue) {
		let items = [];
		for (let item of items2) {
			let index = chosenHelper(timeValue, item.a), radius = chosenHelper(timeValue, item.b);
			if (!index || !radius) continue;
			let difference = index + radius - 1;
			items.push({
				recipe: item,
				rank: difference,
				tier: handler4(difference)
			});
		}
		return items;
	}
	var handler6 = (timeValue, entry) => entry === timeValue.a || entry === timeValue.b;
	function chosenHelper3(timeValue, entry) {
		if (timeValue.revision < 797 || entry.slot !== "ammo" && entry.slot !== "gun" || entry.slot === "gun" && !timeValue.gunChosen) return;
		let state = chosenHelper(timeValue, entry.id), index, numericValue = 0;
		for (let item of items2) {
			if (!handler6(item, entry.id)) continue;
			let alphaValue = chosenHelper(timeValue, item.a === entry.id ? item.b : item.a);
			if (alphaValue) {
				if (!state) return "合成 · " + item.name;
				if (handler4(state + alphaValue) !== handler4(state + alphaValue - 1)) {
					index = item;
					numericValue = handler4(state + alphaValue);
					break;
				}
			}
		}
		return index ? index.name + " → " + numericValue + " 阶" : undefined;
	}
	var GameClass = class {
		constructor() {
			this.active = [];
			this.index = 0;
			this.ready = 0;
		}
		refresh(refresh, refresh2) {
			if (refresh.revision < 797) return;
			let localValue = this.active.length, radius = this.active[this.index]?.recipe;
			this.active = itemsHelper(refresh);
			this.index = Math.max(0, this.active.findIndex((active) => active.recipe === radius));
			refresh2 && this.active.length > localValue && (this.index = Math.max(0, this.active.findIndex((active) => handler6(active.recipe, refresh2))), this.ready = Math.min(this.ready, refresh.elapsed + .22));
		}
		reset() {
			this.cast = undefined;
			this.index = 0;
			this.ready = 0;
		}
		strike(strike4, strike5, strike) {
			if (!this.active.length || strike4.elapsed < this.ready || !strike4.live) return;
			let active = this.active[this.index], { recipe: activeValue, tier: activeValue2, rank: activeValue3 } = active;
			this.index = (this.index + 1) % this.active.length;
			this.ready = strike4.elapsed + Math.max(.36, .9 - .068 * (this.active.length - 1) - .055 * (activeValue2 - 1));
			let { x: strike5Value, y: strike5Value2, d: strike5Value3 } = strike5, strikeItems = [], strikeTotal = 2.65 + .52 * activeValue2;
			this.cast = {
				at: strike4.elapsed,
				x: strike5Value,
				y: strike5Value2,
				d: strike5Value3,
				r: strikeTotal,
				combo: active,
				lines: strikeItems
			};
			let strikeProduct = strike.damage * handler5(activeValue3) * (activeValue.bonus === "power" ? 1.8 : 1.18) * Math.sqrt(strike4.rounds), strikeItems2 = [], strikeHandler = (strike, strike2 = 1) => {
				if (!strike4.live || strike.hp <= 0 || strike.kind === "block" || strike.d <= 0 || strikeItems2.includes(strike)) return;
				strikeItems2.push(strike);
				let strikeHealth = strike.hp;
				strike4.hit(strike, strikeProduct * strike2, false);
				!(strike.hp >= strikeHealth) && (activeValue.bonus === "slow" && (strike.cold = Math.max(strike.cold, 1.9 + activeValue2 * .36)), activeValue.bonus === "burn" && (strike.burn = Math.max(strike.burn, 2.2 + activeValue2 * .55)), activeValue.bonus === "break" && (strike.brittle = strike4.elapsed + 1.2 + .35 * activeValue2));
			};
			strikeHandler(strike5);
			let strikeTotal3 = strike4.enemies.length + +!!strike4.boss, strikeHandler2 = (strike) => strike4.enemies[strike] || strike4.boss, strikeHandler3 = (strike, strike2, strike3) => {
				let strikeProduct = strike2 * strike2, strikeValue;
				for (let strikeConstantValue = 0; strikeConstantValue < strikeTotal3; strikeConstantValue++) {
					let strikeValue = strikeHandler2(strikeConstantValue);
					if (!strikeValue || strikeValue.hp <= 0 || strikeValue.kind === "block" || strikeValue.d <= 0 || strikeItems2.includes(strikeValue) || strikeValue === strike) continue;
					let strikeTotal = (strike.x - strikeValue.x) ** 2 + (strike.d - strikeValue.d) ** 2;
					strikeTotal < strikeProduct && (strikeProduct = strikeTotal, strikeValue = strikeValue);
				}
				return strikeValue && (strikeItems.push({
					x: strike.x,
					y: strike.y,
					d: strike.d,
					tx: strikeValue.x,
					ty: strikeValue.y,
					td: strikeValue.d
				}), strikeHandler(strikeValue, strike3)), strikeValue;
			};
			if (activeValue.shape === "fork" || activeValue.shape === "relay") {
				let width = strike5;
				for (let strikeNumericValue = 0; strikeNumericValue < activeValue2 + 2; strikeNumericValue++) {
					let xCoord = strikeHandler3(width, 5.2 + activeValue2 * .86, 1 - .08 * strikeNumericValue);
					if (!xCoord) break;
					activeValue.shape === "relay" ? width = xCoord : activeValue.bonus === "arc" && strikeHandler3(xCoord, 3.6, .55);
				}
				return;
			}
			if (activeValue.shape === "ring") {
				for (let strikeConstantValue = 0; strikeConstantValue < strikeTotal3; strikeConstantValue++) {
					let strikeValue = strikeHandler2(strikeConstantValue);
					strikeValue && strikeValue !== strike5 && (strikeValue.x - strike5Value) ** 2 + (strikeValue.d - strike5Value3) ** 2 <= (strikeTotal + strikeValue.r) ** 2 && strikeHandler(strikeValue);
				}
				return;
			}
			let strikeHandler4 = (strike, strike2, strike3) => {
				let strikeComputedValue = Math.sin(strike), strikeComputedValue2 = Math.cos(strike), strikeChosenValue = strikeComputedValue2 < 0 ? Math.min(strike2, Math.max(0, (strike5Value3 - .6) / -strikeComputedValue2)) : Math.min(strike2, (strike4.fireLine + 5 - strike5Value3) / Math.max(.001, strikeComputedValue2));
				if (strikeChosenValue <= 0) return;
				let strikeTotal = strike5Value + strikeChosenValue * strikeComputedValue, strikeTotal2 = strike5Value3 + strikeChosenValue * strikeComputedValue2;
				strikeItems.push({
					x: strike5Value,
					y: strike5Value2,
					d: strike5Value3,
					tx: strikeTotal,
					ty: strike5Value2,
					td: strikeTotal2
				});
				let strikeValue = strike5, strikeConstantValue2 = 0;
				for (let strikeConstantValue = 0; strikeConstantValue < strikeTotal3; strikeConstantValue++) {
					let strikeValue = strikeHandler2(strikeConstantValue);
					if (!strikeValue || strikeValue === strike5 || strikeValue.hp <= 0 || strikeValue.kind === "block" || strikeItems2.includes(strikeValue)) continue;
					let strikeDifference = strikeValue.x - strike5Value, strikeDifference2 = strikeValue.d - strike5Value3, strikeTotal = strikeDifference * strikeComputedValue + strikeDifference2 * strikeComputedValue2;
					strikeTotal < 0 || strikeTotal > strikeChosenValue + strikeValue.r || Math.abs(strikeDifference * strikeComputedValue2 - strikeDifference2 * strikeComputedValue) > strike3 + strikeValue.r || (strikeHandler(strikeValue), strikeTotal > strikeConstantValue2 && (strikeValue = strikeValue, strikeConstantValue2 = strikeTotal));
				}
				activeValue.bonus === "arc" && strike4.live && strikeHandler3(strikeValue, 4.6, .64);
			}, strikeComputedValue = Math.atan2(strike.vx, strike.vd);
			if (activeValue.shape === "rail" && strikeHandler4(strikeComputedValue, 12 + 4 * activeValue2, .38 + .18 * activeValue2), activeValue.shape === "cross") for (let strikeItem of [-1, 1]) strikeHandler4(strikeComputedValue + strikeItem * .48, 9 + 1.8 * activeValue2, .36);
			if (activeValue.shape === "star") for (let strikeNumericValue = 0; strikeNumericValue < 4; strikeNumericValue++) strikeHandler4(Math.PI * strikeNumericValue / 2, 4.4 + 1.1 * activeValue2, .42);
			if (activeValue.shape === "fan") for (let strikeDifference = -activeValue2 - 1; strikeDifference <= activeValue2 + 1; strikeDifference++) strikeHandler4(strikeComputedValue + .78 * strikeDifference / (activeValue2 + 1), 6.4 + activeValue2, .22);
		}
	};
	function statCapFor(statCapFor2, statCapFor3) {
		if (statCapFor2.rules !== 790) return statCaps[statCapFor3];
		switch (statCapFor3) {
			case "rounds": return Math.min(16, 4 + Math.ceil(statCapFor2.round / 4));
			case "rate": return Math.min(820, 220 + Math.floor(statCapFor2.round / 2) * 24);
			case "reach": return Math.min(23, 9 + Math.floor(statCapFor2.round / 3));
			case "squadRounds": return Math.min(7, 3 + Math.ceil(statCapFor2.round / 11));
			case "effect": return Math.min(8, 4 + Math.floor(statCapFor2.round / 6));
			default: return statCaps[statCapFor3];
		}
	}
	var handler7 = (timeValue) => timeValue.rules === 790 ? 44 : 28;
	function chosenHelper4(timeValue, numericValue, numericValue2, index) {
		let ratio = numericValue / (numericValue2 * .01 * (index ? 1.42 : 1));
		return timeValue.rules === 790 && ratio < .032 ? .021 + .011 * (ratio / .032) ** 1.55 : ratio;
	}
	var items3 = [
		0,
		1,
		2,
		4,
		8,
		16,
		32,
		64,
		128
	], items4 = [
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
	], items5 = [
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
	], items6 = [
		"gun",
		"side",
		"mech",
		"pet"
	], dataObject3 = {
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
	function flagHelper(timeValue) {
		if (timeValue.warning) return true;
		for (let hazard of timeValue.hazards) if (hazard.d < 9 && Math.abs(hazard.x - timeValue.x) < 3.3) return true;
		return false;
	}
	function chosenHelper5(numericValue) {
		return numericValue < 1 ? 0 : numericValue < 2 ? 1 : numericValue < 4 ? 2 : numericValue < 8 ? 3 : numericValue < 16 ? 4 : numericValue < 32 ? 5 : numericValue < 64 ? 6 : numericValue < 128 ? 7 : 8;
	}
	function chosenHelper6(numericValue, numericValue2, numericValue3) {
		let item = items3[numericValue2 + 1];
		return !item || !numericValue3 || numericValue === items3[numericValue2] ? 0 : Math.min(numericValue3, Math.ceil(numericValue3 * (numericValue - items3[numericValue2]) / (item - items3[numericValue2])));
	}
	function computedHelper(timeValue, textValue) {
		let chosenValue = textValue === "gun" ? timeValue.gearLevel.gun : textValue === "mech" ? timeValue.gearLevel.suit + timeValue.shell : textValue === "pet" ? timeValue.gearLevel.pet + timeValue.companion : timeValue.gearLevel.side + timeValue.mount;
		return Math.max(timeValue.levels[textValue], chosenValue);
	}
	function chosenHelper7(timeValue, entry) {
		let state = computedHelper(timeValue, entry);
		return state < 2 ? 0 : state < 3 ? 1 : state < 5 ? 2 : state < 8 ? 3 : state < 12 ? 4 : 5;
	}
	function chosenHelper8(numericValue, numericValue2, numericValue3) {
		if (numericValue < 2) return "rifle";
		let computedValue = numericValue2 + numericValue3 & 7;
		return computedValue !== 0 && !(numericValue >= 4 && computedValue === 4) && !(numericValue >= 7 && computedValue === 2) ? "rifle" : numericValue === 8 ? computedValue === 0 ? "arc" : computedValue === 4 ? "glacier" : "nova" : numericValue === 7 ? "seeker" : numericValue === 6 ? "glacier" : numericValue === 5 ? "nova" : numericValue === 3 ? "arc" : "rail";
	}
	function makeTalent(talent, talent2, talent3, talent4, talent5, talent6) {
		return {
			key: talent,
			path: talent2,
			name: talent3,
			effect: talent6[0],
			icon: talent4,
			art: talent5,
			tiers: talent6
		};
	}
	var items7 = [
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
	function makeEvent(event, event2, event3, event4, event5) {
		return {
			at: event,
			name: event2,
			action: event3,
			names: event4.split(" "),
			threat: event5
		};
	}
	var items8 = [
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
	], dataObject4 = {
		gun: "追加贯穿光",
		troop: "召来两翼突击",
		mech: "近处再震荡",
		pet: "附带冰域",
		side: "双刃追击",
		support: "补充支援能量",
		life: "回复生命并反震"
	}, handler8 = (timeValue) => items8.flatMap((item2, index2) => timeValue.map((item, index) => ({
		key: "relic" + index2 + "_" + index,
		path: item,
		name: item2.names[index],
		icon: [
			"prism",
			"ranger",
			"titan",
			"wolf",
			"disk",
			"npc-jet",
			"medic"
		][index],
		art: index2 === 9 && index === 0 ? 35 : index * 5 + ([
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
		][index2] + index) % 5,
		chapter: index2,
		since: item2.at,
		effect: item2.action + "。" + dataObject4[item] + "。"
	})));
	function computedValueHelper(timeValue) {
		let computedValue = -1;
		for (let constantValue = 0; constantValue < items8.length && timeValue > items8[constantValue].at; constantValue++) computedValue = constantValue;
		return computedValue;
	}
	function chosenHelper9(event) {
		return event.art !== undefined ? event.art : {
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
		}[event.key] ?? 35;
	}
	var dataObject5 = {
		gun: "贯星轨道",
		troop: "先锋连队",
		mech: "地脉装甲",
		pet: "雷纹契约",
		side: "双月飞盘",
		support: "净空机群",
		life: "心脉共振"
	};
	function makeBuild(build, build2, build3, build4, build5, build6) {
		return {
			title: build,
			icon: build2,
			color: build3,
			detail: build4,
			final: build5,
			ultimate: build6
		};
	}
	var dataObject6 = {
		gun: [makeBuild("折光游侠", "prism", "#45eeff", "肩部展开晶翼，三束折射光横切敌阵。", "七曜棱镜", "折射扩大成七束，中心再分裂出横向光刃。"), makeBuild("陨星猎手", "nova", "#ffb047", "背部升起熔核，连续标记两处落星。", "恒星风暴", "五颗陨星连落，在着陆区留下持续灼烧。")],
		troop: [makeBuild("疾风先锋", "ranger", "#6fffe1", "全队亮起青色翼旗，左右两路先锋斜线冲锋。", "千骑破阵", "增至四路冲锋，随后中央纵队贯穿战场。"), makeBuild("寒铁卫队", "veteran", "#90bcff", "前排换装冰蓝盾徽，沿路展开减速冰墙。", "永冻堡垒", "三重冰墙逐排推进，冻住命中的敌群。")],
		mech: [makeBuild("雷铸巨像", "tesla", "#c699ff", "双肩树起导电角，落雷后向两侧分叉。", "天罚雷神", "连续雷击三处，每次都能沿横向传导。"), makeBuild("引力重装", "reactor", "#6bf4ff", "背部磁环旋转，目标脚下形成持续减速力场。", "双星引擎", "两处力场同时压制，能量桥贯穿两个中心。")],
		pet: [makeBuild("焰翼龙群", "dragon", "#ff994e", "召来一只火翼兽，周期喷吐三道扇形火焰。", "赤焰双生", "另一侧再召来一只火翼兽，交叉吐息并留下火池。"), makeBuild("追月狼群", "wolf", "#baff73", "青绿狼灵沿两条路线朝目标飞扑。", "群狼夜行", "三只狼灵分四路撕开敌阵，再跃向后排。")],
		side: [makeBuild("环月卫星", "disk", "#87e6ff", "双侧装配环刃，向前投放一组持续旋切的月轮。", "月蚀星环", "三轮在敌阵交错旋切，外圈附加冰冻。"), makeBuild("猎隼阵列", "drill", "#ffa065", "两翼展开定向浮游炮，锁定精英交叉集火。", "天网封锁", "增至四翼，交叉集火后再追击纵深目标。")],
		support: [makeBuild("星标指挥", "npc-jet", "#83afff", "蓝色侦察机在上空巡航，依次轰击三处地标。", "北斗天阵", "七个地标接力引爆，照亮整条战线。"), makeBuild("风暴航队", "chopper", "#5affde", "两艘绿色飞行器掠过，一道电幕横扫前排。", "极光舰队", "三道电幕交替横扫，命中后减速并放电。")],
		life: [makeBuild("翠心守卫", "medic", "#58ffae", "双肩长出护翼，生命脉冲扩大并回复生命。", "常青之盾", "双重脉冲清场，每次恢复生命和一层护甲。"), makeBuild("赤心斗士", "core", "#ff9577", "脊背展开赤色晶刺，损失生命会强化反震。", "不屈之心", "三次连续反震，低血量时冲击更强。")]
	}, makeSynergy = (synergy, synergy2, synergy3, synergy4, synergy5, synergy6, synergy7) => ({
		a: synergy,
		b: synergy2,
		id: synergy3,
		name: synergy4,
		desc: synergy5,
		icon: synergy6,
		color: synergy7
	}), items9 = [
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
	function itemsHelper2(timeValue) {
		return items9.filter((item) => timeValue[item.a] >= 2 && timeValue[item.b] >= 2);
	}
	function chosenHelper10(timeValue, entry) {
		return timeValue[entry] < 2 ? items9.filter((item) => item.a === entry && timeValue[item.b] >= 2 || item.b === entry && timeValue[item.a] >= 2) : [];
	}
	var handler9 = (timeValue, entry) => timeValue[entry] ? dataObject6[entry][timeValue[entry] - 1] : undefined;
	function chosenHelper11(timeValue, entry, state) {
		let index = handler9(entry, state);
		return timeValue[state] >= 5 && index ? timeValue[state] >= 8 ? index.final : index.title : timeValue[state] >= 3 ? dataObject5[state] : "";
	}
	function chosenHelper12(timeValue, entry, state) {
		let timeValue2 = timeValue[state];
		return timeValue2 < 3 ? 0 : timeValue2 < 5 || !entry[state] ? 1 : entry[state] + (timeValue2 < 8 ? 1 : 3);
	}
	var handler10 = (timeValue) => 16 - 2 * Math.min(3, Math.max(0, timeValue)), buildSlots = [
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
	}, dataObject7 = {
		gun: "每 5 轮追加贯穿光束",
		troop: "拾取宝箱后增援 6 人，两翼定期冲锋",
		mech: "每次震荡向左右扩散冲击",
		pet: "伙伴出击附带连锁电弧",
		side: "副武器追加双向飞盘",
		support: "局部轰炸拦截远处敌弹，载荷可强化破核伤害",
		life: "生命脉冲回血并追加破核伤害，进化后闪避重击可恢复已损生命的 6%"
	};
	function makePathNode(pathNode, pathNode2, pathNode3, pathNode4, pathNode5) {
		return {
			key: pathNode,
			path: pathNode2,
			name: pathNode3,
			effect: pathNode4,
			icon: pathNode5
		};
	}
	var items10 = [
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
	function makeBasicTalent(basicTalent, basicTalent2, basicTalent3, basicTalent4, basicTalent5, basicTalent6, basicTalent7, basicTalent8, basicTalent9 = false) {
		return {
			key: basicTalent,
			path: basicTalent2,
			name: basicTalent3,
			effect: basicTalent4,
			icon: basicTalent5,
			art: basicTalent6,
			basic: true,
			stat: basicTalent7,
			amount: basicTalent8,
			entry: basicTalent9
		};
	}
	function dataObjectHelper(numericValue, entry, state, index, radius) {
		return {
			key: "kit_" + numericValue,
			path: entry,
			name: state,
			effect: index,
			icon: numericValue,
			art: radius,
			basic: true,
			item: numericValue,
			entry: true
		};
	}
	var items11 = [
		makeBasicTalent("moreShot", "gun", "子弹 +1", "每次开火多射一发。", "split", 0, "rounds", 1),
		makeBasicTalent("moreRate", "gun", "射速 +30%", "主枪开火更快。", "gatling", 3, "rate", 30),
		makeBasicTalent("moreReach", "gun", "射程 +4", "能更早打到远处的敌人。", "rail", 2, "reach", 4),
		makeBasicTalent("moreForce", "gun", "威力 +45%", "提高每颗主弹的伤害。", "nova", 1, "force", 45),
		makeBasicTalent("moreTeam", "troop", "增援 8 人", "士兵跟随你自动射击，满编后转为训练。", "gunner", 6, "men", 8, true),
		makeBasicTalent("moreTeamShot", "troop", "士兵弹量 +1", "每名士兵每轮多射一发。", "ranger", 7, "squadRounds", 1),
		makeBasicTalent("moreTeamHit", "troop", "士兵威力 +50%", "所有士兵的子弹都更强。", "veteran", 8, "squadPower", 50),
		makeBasicTalent("moreTeamRank", "troop", "全军升一阶", "提升整队战斗力，补充 2 名士兵。", "veteran", 9, "squadRank", 1),
		dataObjectHelper("wolf", "pet", "召唤战犬", "战犬扑向前排，撞伤附近的敌人。", 16),
		dataObjectHelper("dragon", "pet", "召唤飞龙", "飞龙在身旁自动喷射火球。", 15),
		makeBasicTalent("morePet", "pet", "伙伴火力 +2", "所有伙伴的火力提高两级。", "chopper", 17, "companion", 2),
		makeBasicTalent("swiftPet", "pet", "伙伴出击加快", "主要伙伴的攻击频率提高 25%。", "wisp", 19, "companion", 1),
		dataObjectHelper("orbit", "side", "加装双炮", "身旁两门小炮自动追击敌人。", 20),
		dataObjectHelper("plasma", "side", "加装肩炮", "自动发射熔岩球，炸开一片敌人。", 23),
		makeBasicTalent("moreSide", "side", "副武火力 +2", "所有副武器的火力提高两级。", "drill", 22, "mount", 2),
		makeBasicTalent("swiftSide", "side", "副武开火加快", "主要副武器的攻击频率提高 25%。", "tesla", 24, "mount", 1),
		dataObjectHelper("plate", "mech", "穿上重甲", "机甲定时砸击敌人，立即获得 2 层护甲。", 10),
		dataObjectHelper("aegis", "mech", "装上再生盾", "获得机甲和 1 层护甲，每过两门再补 1 层。", 13),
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
	], items12 = buildSlots.flatMap((buildSlot, index2) => dataObject6[buildSlot].map((item, index) => ({
		key: "route_" + buildSlot + index,
		path: buildSlot,
		name: item.title,
		icon: item.icon,
		effect: item.detail,
		art: index2 === 0 ? index === 0 ? 2 : 1 : [
			2,
			6,
			12,
			15,
			20,
			25,
			30
		][index2] + index,
		branch: index + 1
	}))), items13 = [
		...items11,
		...items10,
		...items7,
		...items12,
		...handler8(buildSlots)
	], talentByKey = Object.fromEntries(items13.map((item) => [item.key, item])), emptyBuildLevels = () => ({
		gun: 0,
		troop: 0,
		mech: 0,
		pet: 0,
		side: 0,
		support: 0,
		life: 0
	}), handler11 = () => ({
		gun: "rifle",
		troop: "gunner",
		ammo: "fire",
		side: "orbit",
		suit: "plate",
		pet: "dragon"
	}), items14 = [
		{
			key: "rounds",
			name: "起始弹量",
			icon: "split",
			prices: [175, 315],
			show: (show) => show + 1 + " 发"
		},
		{
			key: "life",
			name: "队长生命",
			icon: "medic",
			prices: [55, 120],
			show: (show) => 100 + show * 12 + " 点"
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
			show: (show) => 100 + show * 8 + "%"
		},
		{
			key: "armor",
			name: "初始装甲",
			icon: "plate",
			prices: [80, 140],
			show: (show) => show + " 层"
		},
		{
			key: "charge",
			name: "支援储能",
			icon: "npc-jet",
			prices: [55, 105],
			show: (show) => 15 + show * 12 + "%"
		}
	], handler12 = () => ({
		rounds: 0,
		life: 0,
		force: 0,
		armor: 0,
		charge: 0
	}), handler13 = () => ({ base: handler12() }), items15 = [
		1,
		3,
		6,
		10,
		15,
		33,
		56,
		88
	], handler14 = (numericValue) => numericValue < 88 ? items15.findIndex((item) => numericValue < item) : Math.floor((Math.sqrt(1 + 8 * (numericValue - 52)) - 1) / 2), handler15 = (numericValue) => items15[numericValue] ?? (numericValue + 1) * (numericValue + 2) / 2 + 52;
	function itemHelper(callback, entry, state, index, radius = false) {
		let items = buildSlots.filter((buildSlot) => !index.includes(buildSlot)), items2 = items.map((item2) => {
			let reduceResult = state.reduce((accumulator, item, index) => accumulator + (item === item2 ? .35 + .65 * (index + 1) / state.length : 0), 0), total = (item2 === "gun" ? 1.42 : item2 === "troop" || item2 === "life" ? 1.06 : .72) + .74 * Math.sqrt(Math.min(45, entry[item2])) + 1.05 * reduceResult;
			return {
				k: item2,
				w: radius ? 1 : total
			};
		}), product = callback() * items2.reduce((accumulator, item) => accumulator + item.w, 0);
		for (let item of items2) if (product -= item.w, product <= 0) return item.k;
		return items[0];
	}
	function chosenHelper13(timeValue) {
		let items = buildSlots.filter((buildSlot) => timeValue[buildSlot] > 0);
		return items.length === 1 && timeValue[items[0]] >= 4 ? items[0] : undefined;
	}
	function chosenHelper14(event) {
		return event.branch || event.key === "flankLine" ? 1 : event.basic ? event.stat === "force" || event.stat === "maxHP" ? 1 / 0 : 3 : event.tiers ? 3 : event.chapter !== undefined ? 1 / 0 : [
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
		].includes(event.key) ? 1 : event.key === "rind" ? 4 : 3;
	}
	var localValue = new Set([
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
	function itemsHelper3(timeValue, numericValue, state, index, radius = [], text = [], alphaValue = [], options = false, lengthValue = {}, height) {
		let seededRngResult = seededRng(timeValue ^ Math.imul(numericValue, 39217) ^ Math.imul(index, 193331)), fallbackValue = items8.some((item) => item.at === numericValue) && !index, handler2 = (textValue) => textValue === "gun" || textValue === "life" || (textValue === "troop" && height ? height.soldiers > 0 : state[textValue] > 0), sortResult = buildSlots.slice().sort((leftItem, rightItem) => totalHelper(rightItem) - totalHelper(leftItem));
		function totalHelper(xCoord) {
			return (height?.lastPick === xCoord ? 5 : 0) + Math.sqrt(state[xCoord]) + alphaValue.slice(-9).reduce((accumulator, item, index) => accumulator + (item === xCoord ? 1 + index * .26 : 0), 0);
		}
		let handler = (event) => {
			let path = event.path;
			return event.branch || radius.includes(event.key) || (lengthValue[event.key] || 0) >= chosenHelper14(event) || (event.since || 0) > numericValue ? false : event.key === "flankLine" ? !!height && height.soldiers >= 2 : event.key === "refuel" ? !!height?.casts || state.support > 0 : !handler2(path) && !event.entry ? false : event.basic ? !(event.stat === "reach" && height && height.engagement >= handler7(height) || event.stat === "rate" && height?.rules === 790 && height.rate > statCapFor(height, "rate") - 5 || event.stat && height && event.stat !== "men" && (event.stat === "hp" ? height.hp >= height.maxHP : height[event.stat] >= statCapFor(height, event.stat)) || event.item && height?.rank(event.item) && numericValue < 3) : numericValue === 1 || numericValue === 2 && (!localValue.has(event.key) || !state[path]) || event.key === "fang" && height && !height.rank("ice") && !height.rank("warden") && !height.skill("tundra") && !height.skill("cryo") && height.load.gun !== "glacier" || lengthValue.oath >= 3 && ["bastion", "laststand"].includes(event.key) ? false : numericValue > 3 || localValue.has(event.key) || !!event.tiers;
		}, items6 = items13.filter(handler), items7 = [], localValue2 = new Set(), handler3 = (xCoord) => {
			items7.push(xCoord);
			xCoord.chapter !== undefined && localValue2.add(xCoord.chapter);
		}, foundItem = sortResult.find((item2) => handler2(item2) && state[item2] && items6.some((item) => item.path === item2)), fallbackValue2 = height && sortResult.find((item) => handler2(item) && state[item] >= 11 && !height.forms[item] && (item === foundItem || numericValue % 4 === 0 && !text.includes("route_" + item + "0")) && !text.slice(-6).includes("route_" + item + "0"));
		if (numericValue >= 3 && !index && !fallbackValue && fallbackValue2) for (let item of items12) item.path === fallbackValue2 && handler3(item);
		let foundItem2 = items13.filter((item) => item.tiers).filter((item) => lengthValue[item.key] > 0 && lengthValue[item.key] < 3 && items6.includes(item)).sort((leftItem, rightItem) => text.indexOf(leftItem.key) - text.indexOf(rightItem.key)).find((item) => text.length - text.indexOf(item.key) > 4);
		for (; items7.length < 3;) {
			let items2 = buildSlots.filter((buildSlot) => !items7.some((item) => item.path === buildSlot) && items6.some((item) => item.path === buildSlot));
			if (!items2.length) throw Error("No distinct reward left");
			let handler = (inputValue) => inputValue && items2.includes(inputValue) ? inputValue : undefined, conditionFlag = numericValue >= 3, items3 = items2.filter((item) => handler2(item) && state[item] > 0), localValue;
			if (items7.length || (localValue = handler(foundItem)), !localValue && items7.length === 2 && items7[0].branch && (localValue = handler(foundItem)), !localValue && numericValue === 2 && !index && items7.length === 2 && height?.casts && items6.some((item) => item.key === "refuel") && (localValue = handler("support")), !localValue && foundItem2 && !fallbackValue && (localValue = handler(foundItem2.path)), !localValue && options && items7.length === 2 && seededRngResult() < .82 && (localValue = handler("life")), !localValue && numericValue === 2 && !index && handler2("troop") && state.troop && (localValue = handler("troop")), !localValue && numericValue <= 2 && items7.length === 1) {
				let items = items2.filter((item) => !handler2(item) && item !== "troop");
				items.length && (localValue = items[Math.floor(seededRngResult() * items.length)]);
			}
			if (!localValue && conditionFlag && items7.length < 2 && items3.length && seededRngResult() < .82) {
				let items = buildSlots.filter((buildSlot) => !items3.includes(buildSlot));
				localValue = itemHelper(seededRngResult, state, alphaValue, items);
			}
			if (!localValue) {
				let items = items2.filter((item2) => items6.some((item) => item.path === item2 && !text.includes(item.key))), chosenValue = conditionFlag && items7.length === 2 && items.length && seededRngResult() < .68 ? items : items2;
				localValue = itemHelper(seededRngResult, state, alphaValue, buildSlots.filter((buildSlot) => !chosenValue.includes(buildSlot)), numericValue <= 2 || seededRngResult() < .64);
			}
			let items = items6.filter((item) => item.path === localValue), items4 = items.filter((item) => item.chapter === undefined || !localValue2.has(item.chapter)), chosenValue3 = items4.length ? items4 : items, items5 = chosenValue3.filter((item) => !text.includes(item.key)), chosenValue = fallbackValue && !items7.length ? chosenValue3.find((item) => item.since === numericValue) : undefined;
			if (!chosenValue && foundItem2 && chosenValue3.includes(foundItem2) && (chosenValue = foundItem2), !chosenValue && numericValue === 2 && !index && height?.casts && localValue === "support" && (chosenValue = chosenValue3.find((item) => item.key === "refuel")), !chosenValue && !index && numericValue >= 2 && numericValue <= 5 && localValue === "troop" && !lengthValue.oath && (chosenValue = chosenValue3.find((item) => item.key === "oath")), !chosenValue) {
				let chosenValue = items5.length ? items5 : chosenValue3, fallbackValue = numericValue === 1 || !handler2(localValue) || numericValue === 2 && seededRngResult() < .65 || numericValue <= 5 && seededRngResult() < .28, items = chosenValue.filter((item) => !!item.basic === fallbackValue), chosenValue2 = items.length ? items : chosenValue;
				chosenValue = items5.length ? chosenValue2[Math.floor(seededRngResult() * chosenValue2.length)] : chosenValue2.slice().sort((leftItem, rightItem) => text.indexOf(leftItem.key) - text.indexOf(rightItem.key))[0];
			}
			handler3(chosenValue);
		}
		numericValue === 5 && !index && height && height.soldiers >= 2 && !lengthValue.flankLine && !items7.some((item) => item.key === "flankLine") && (items7[2] = talentByKey.flankLine);
		for (let { key: item } of items7) {
			let indexOfResult = text.indexOf(item);
			indexOfResult >= 0 && text.splice(indexOfResult, 1);
			text.push(item);
		}
		return items7.map((item) => item.key);
	}
	function chosenHelper15(numericValue, numericValue2 = 0) {
		return numericValue2 >= 2 && numericValue === 0 ? 0 : Math.min(32, 8 + 4 * (numericValue - +(numericValue2 >= 2)));
	}
	function itemHelper2(timeValue) {
		return items4[chosenHelper5(timeValue)][0];
	}
	function computedHelper2(timeValue) {
		let chosenValue = timeValue.round === 1 ? Math.min(timeValue.passed, 16) * 3 + timeValue.defense.rewards + (timeValue.clearedRound ? 16 : 0) : Math.floor(timeValue.passed / 10) + timeValue.defense.rewards + (timeValue.clearedRound ? 8 : 0);
		return Math.max(chosenValue, timeValue.t >= 3 ? 1 : 0);
	}
	function totalHelper2(numericValue) {
		let difference = numericValue - 1;
		return 1 + 1.82 * difference + .365 * difference * difference + .037 * difference * difference * difference;
	}
	function totalHelper3(numericValue) {
		let difference = numericValue - 1;
		return (numericValue % 20 === 9 ? 240 : 0) + difference % 10 * 6 + (Math.floor(difference / 10) + difference) % 6 + Math.min(3, Math.floor(difference / 5)) * 60;
	}
	var dataObject8 = {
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
	function slotGroup(slotGroup2) {
		return "field" in slotGroup2 ? dataObject8[slotGroup2.field] : slotGroup2.slot === "ammo" ? "gun" : slotGroup2.slot === "suit" ? "mech" : slotGroup2.slot;
	}
	function chosenHelper16(timeValue, textValue, callback) {
		let handler = (items) => items[Math.floor(callback() * items.length)], handler2 = (textValue) => {
			let load = timeValue.load[textValue], chosenValue = textValue === "gun" ? timeValue.revision >= 796 ? [load, ...timeValue.modules.map((module) => module.id)] : [load] : timeValue.lineup(textValue), items = slotCatalog[textValue].filter((item) => !chosenValue.includes(item.id) && (item.id !== "sapper" || timeValue.load.side));
			return chosenValue.length && (!items.length || callback() < .36) ? moduleById[handler(chosenValue)] : handler(items);
		}, handler3 = (alphaValue) => handler(alphaValue.filter((item) => !("field" in item) || item.field === "men" || (item.field === "reach" ? timeValue.engagement < handler7(timeValue) : timeValue[item.field] < statCapFor(timeValue, item.field))));
		return textValue === "troop" ? timeValue.soldiers ? handler3([
			makeEffect("men", "+", 4),
			makeEffect("men", timeValue.soldiers < 14 ? "×" : "+", timeValue.soldiers < 14 ? 2 : 6),
			makeEffect("squadPower", "+", 35),
			makeEffect("squadRounds", "+", 1),
			makeEffect("squadRank", "+", 1),
			handler2("troop")
		]) : makeEffect("men", "+", 3 + Math.floor(callback() * 3)) : textValue === "life" ? timeValue.hp < timeValue.maxHP * .8 && callback() < .51 ? makeEffect("hp", "+", Math.min(timeValue.maxHP - timeValue.hp, 34)) : makeEffect("maxHP", "+", Math.max(4, Math.round(handler([
			18,
			22,
			26
		]) / (1 + Math.max(0, timeValue.maxHP - 450) / 750)))) : textValue === "gun" && timeValue.engagement < handler7(timeValue) && callback() < .062 ? makeEffect("reach", "+", 3) : textValue === "gun" ? handler3([
			makeEffect("rounds", "+", 1),
			makeEffect("force", "+", 25),
			...timeValue.rules === 790 ? [] : [makeEffect("force", "+", 30)],
			makeEffect("rate", "+", 22),
			makeEffect("reach", "+", 3),
			makeEffect("effect", "+", 1),
			handler2("gun"),
			handler2("ammo")
		]) : textValue === "mech" ? timeValue.load.suit ? handler3([
			makeEffect("shell", "+", 1),
			makeEffect("armor", "+", 2),
			handler2("suit")
		]) : handler2("suit") : textValue === "pet" ? timeValue.load.pet && callback() < .5 ? makeEffect("companion", "+", 1) : handler2("pet") : textValue === "side" ? timeValue.load.side && callback() < .5 ? makeEffect("mount", "+", 1) : handler2("side") : makeEffect("supply", "+", 1);
	}
	function chosenHelper17(timeValue) {
		let passed = timeValue.passed, seededRngResult = seededRng(timeValue.seed ^ Math.imul(timeValue.round, 62071) ^ Math.imul(passed + 1, 37561)), marks = timeValue.marks, trail = timeValue.trail;
		if (timeValue.round === 1 && passed === 0) return [makeEffect("men", "+", 3), makeEffect("rounds", "+", 1)];
		if (timeValue.round === 1 && passed === 1) return [makeEffect("rate", "+", 22), timeValue.soldiers ? makeEffect("men", "×", 2) : makeEffect("maxHP", "+", 24)];
		if (timeValue.round === 1 && passed === 2) return [makeEffect("maxHP", "+", 22), timeValue.soldiers ? makeEffect("squadPower", "+", 40) : makeEffect("force", "+", 30)];
		if (timeValue.round === 1 && passed === 3) return [slotCatalog.gun[1 + Math.floor(seededRngResult() * 4)], timeValue.soldiers ? makeEffect("squadRounds", "+", 1) : makeEffect("reach", "+", 3)];
		if (timeValue.round === 1) {
			let conditionFlag = timeValue.soldiers > 0, chosenValue = timeValue.rounds < statCapFor(timeValue, "rounds") ? makeEffect("rounds", "+", 1) : makeEffect("force", "+", 24), chosenValue2 = timeValue.rate < statCapFor(timeValue, "rate") ? makeEffect("rate", "+", 18) : makeEffect("force", "+", 20), chosenValue3 = conditionFlag ? makeEffect("squadPower", "+", 30) : makeEffect("men", "+", 4), item2 = [
				[conditionFlag ? makeEffect("men", "÷", 2) : timeValue.rounds === 2 ? makeEffect("rounds", "÷", 2) : makeEffect("force", "−", 24), makeEffect("maxHP", "+", 22)],
				[chosenValue3, chosenValue2],
				[chosenValue, makeEffect("men", "+", 5)],
				[makeEffect("armor", "+", 1), makeEffect("force", "+", 24)],
				[conditionFlag && timeValue.soldiers < 16 ? makeEffect("men", "×", 2) : chosenValue3, makeEffect("reach", "+", 3)],
				[makeEffect("maxHP", "+", 20), chosenValue2],
				[makeEffect("force", "−", 28), conditionFlag ? makeEffect("squadRank", "+", 1) : makeEffect("armor", "+", 1)],
				[chosenValue, chosenValue3],
				[makeEffect("men", "+", 6), makeEffect("force", "+", 26)],
				[makeEffect("armor", "+", 1), timeValue.hp < timeValue.maxHP ? makeEffect("hp", "+", 32) : makeEffect("maxHP", "+", 20)],
				[conditionFlag ? makeEffect("squadRounds", "+", 1) : makeEffect("men", "+", 4), chosenValue2],
				[makeEffect("force", "+", 30), makeEffect("maxHP", "+", 18)]
			][passed - 4];
			if (item2) {
				for (let numericValue = 0; numericValue < 2; numericValue++) {
					let item = item2[numericValue];
					"field" in item && item.field === "armor" && timeValue.armor >= statCaps.armor && (item2[numericValue] = makeEffect("rate", "+", 20));
				}
				return seededRngResult() < .5 ? item2 : [item2[1], item2[0]];
			}
		}
		if (timeValue.round === 2 && passed < 3) {
			let items = [
				[timeValue.load.pet ? makeEffect("companion", "+", 1) : moduleById.wolf, timeValue.load.side ? makeEffect("mount", "+", 1) : moduleById.orbit],
				[timeValue.load.suit ? makeEffect("shell", "+", 1) : moduleById.plate, makeEffect("supply", "+", 1)],
				[moduleById.fire, moduleById.ice]
			], distance = chosenHelper13(marks);
			distance && passed < 2 && !items[passed].some((item) => slotGroup(item) === distance) && (items[passed][1] = chosenHelper16(timeValue, distance, seededRngResult));
			let [item, item2] = items[passed];
			return seededRngResult() < .5 ? [item, item2] : [item2, item];
		}
		if (timeValue.round === 5) {
			let fallbackValue = timeValue.assaultLine || timeValue.lastPick || textValueHelper(timeValue.marks), items = buildSlots.filter((buildSlot) => buildSlot !== fallbackValue), item = items[Math.floor(seededRngResult() * items.length)], measure = chosenHelper16(timeValue, fallbackValue, seededRngResult), localValue = chosenHelper16(timeValue, item, seededRngResult);
			return seededRngResult() < .5 ? [measure, localValue] : [localValue, measure];
		}
		let mastery = timeValue.mastery, chosenValue = timeValue.round >= 3 && mastery?.rank[mastery.main] && seededRngResult() < .22 ? mastery.main : timeValue.round >= 3 && timeValue.lastPick && seededRngResult() < .23 ? timeValue.lastPick : itemHelper(seededRngResult, marks, trail, []), options = chosenHelper16(timeValue, chosenValue, seededRngResult), items = [chosenValue], chosenValue2 = timeValue.hp < timeValue.maxHP * .38 && chosenValue !== "life" && seededRngResult() < .43 ? "life" : mastery?.sub && chosenValue !== mastery.sub && seededRngResult() < .27 ? mastery.sub : itemHelper(seededRngResult, marks, trail, items, seededRngResult() < .47), factor = chosenHelper16(timeValue, chosenValue2, seededRngResult);
		passed % 6 === 4 && (options = timeValue.soldiers >= 3 ? makeEffect("men", "÷", 2) : timeValue.rounds > 1 && timeValue.rounds <= 3 ? makeEffect("rounds", "÷", 2) : makeEffect("force", "−", 32), slotGroup(options) === slotGroup(factor) && (factor = chosenHelper16(timeValue, itemHelper(seededRngResult, marks, trail, [slotGroup(options)]), seededRngResult)));
		let colorValue = chosenHelper13(marks);
		return colorValue && slotGroup(options) !== colorValue && slotGroup(factor) !== colorValue && (factor = chosenHelper16(timeValue, colorValue, seededRngResult)), !timeValue.gunChosen && !marks.troop && ("slot" in options && options.slot === "gun" && slotGroup(factor) === "troop" && (factor = makeEffect("maxHP", "+", 20)), "slot" in factor && factor.slot === "gun" && slotGroup(options) === "troop" && (options = makeEffect("maxHP", "+", 20))), "field" in options && "field" in factor && options.field === factor.field && !isPenaltyEffect(options) && (factor = makeEffect("maxHP", "+", 20)), seededRngResult() < .5 ? [options, factor] : [factor, options];
	}
	function textValueHelper(timeValue) {
		let textValue = "gun";
		for (let buildSlot of buildSlots) timeValue[buildSlot] > timeValue[textValue] && (textValue = buildSlot);
		return textValue;
	}
	var dataObject9 = {
		gun: "日冕贯星炮",
		troop: "天翼战阵"
	}, numericValue = 10, constantValue = 4, dataObject10 = {
		gun: 22,
		troop: 20,
		wing: 55
	}, dataObject11 = {
		gun: "主枪伤害 +22% · 自动贯穿",
		troop: "士兵伤害 +20% · 展翼时 +55% · 减员减半"
	}, dataObject12 = {
		gun: 3.8,
		troop: 5
	}, numericValue4 = 1.8, GameClass2 = class {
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
			let active = this.active;
			return active ? 1 + dataObject10[active === "troop" && this.wings > 0 ? "wing" : active] / 100 : 1;
		}
		grant(grant) {
			this.earned = true;
			this.unlocked = grant;
			this.ready = .48;
		}
		afterChest(afterChest) {
			this.advance();
			afterChest.revision >= 791 && afterChest.round === numericValue && this.route && this.picks >= numericValue && this.grant(afterChest.elapsed);
		}
		select(select, select2, select3 = true) {
			if (this.path !== "mixed") {
				if (select2 !== "gun" && select2 !== "troop" || this.path !== "open" && this.path !== select2) {
					this.active && (this.lost = select.elapsed);
					this.path = "mixed";
					this.earned = false;
					this.wings = this.ready = 0;
					this.fired = this.unlocked = -10;
					return;
				}
				select3 && (this.path = select2, !this.earned && (this.picks++, select.revision === 790 && this.picks === constantValue && this.grant(select.elapsed)));
			}
		}
		pair(pair, pair2) {
			let route = this.route;
			if (!route || pair2.some((pairItem) => slotGroup(pairItem) === route)) return pair2;
			let pairRemainder = (pair.seed + pair.passed + pair.round) % 2, pairChosenValue = isPenaltyEffect(pair2[0]) ? 1 : isPenaltyEffect(pair2[1]) ? 0 : pairRemainder, pairTotal = pair.passed + pair.round;
			return route === "gun" ? pair2[pairChosenValue] = pair.rate <= statCapFor(pair, "rate") - 5 && pairTotal % 3 === 1 ? makeEffect("rate", "+", Math.min(18, statCapFor(pair, "rate") - pair.rate)) : pair.rounds < statCapFor(pair, "rounds") && pairTotal % 3 === 2 ? makeEffect("rounds", "+", 1) : makeEffect("force", "+", 22) : pair2[pairChosenValue] = pair.soldiers < 8 ? makeEffect("men", "+", 4) : pairTotal % 3 === 1 && pair.squadRounds < statCapFor(pair, "squadRounds") ? makeEffect("squadRounds", "+", 1) : pairTotal % 3 === 2 ? makeEffect("squadRank", "+", 1) : makeEffect("squadPower", "+", 30), pair2;
		}
		cards(cards, cards2) {
			let route = this.route;
			return route && !cards2.some((cardsItem) => talentByKey[cardsItem].path === route) && (cards2[0] = route === "gun" ? "moreForce" : cards.soldiers < 8 ? "moreTeam" : "moreTeamHit"), cards2;
		}
		record() {
			return {
				path: this.path,
				picks: this.picks,
				casts: this.casts
			};
		}
		restore(restore, restore2, restore3) {
			restore && (this.path = restore.path, this.picks = restore.picks, this.casts = restore.casts);
			this.earned = !!this.route && (restore3 ? this.picks >= constantValue : restore2 > numericValue && this.picks >= numericValue);
			this.advance();
			!restore3 && this.active && restore2 === numericValue + 1 && (this.ready = .48);
		}
		advance() {
			this.wings = 0;
			this.ready = this.active ? 1.15 : 0;
			this.fired = -10;
		}
		tick(event, tick) {
			let active = this.active;
			if (!active || (this.wings > 0 && (this.wings = Math.max(0, this.wings - tick)), this.ready = Math.max(0, this.ready - tick), this.ready > 0)) return;
			if (event.boss && (event.warning?.weapon?.ward || event.warning?.art && !event.warning.art.open)) {
				this.ready = .08;
				return;
			}
			let targetResult = event.target(event.x, 6.1, .25);
			if (event.revision >= 791 && active === "gun" && event.boss) {
				if (event.bossGuard > 0) {
					this.ready = .12;
					return;
				}
				if (event.nodes) {
					let count;
					for (let enemy of event.enemies) enemy.kind === "node" && enemy.hp > 0 && enemy.d > 0 && enemy.d <= event.engagement + 1.72 && (!count || Math.abs(enemy.x - event.x) < Math.abs(count.x - event.x)) && (count = enemy);
					count && (targetResult = count);
				} else event.boss.d <= event.engagement + 1.72 && (targetResult = event.boss);
			}
			if (!targetResult) {
				this.ready = .12;
				return;
			}
			if (this.fired = event.elapsed, this.casts++, this.ready = dataObject12[active], this.aim = targetResult.x, this.depth = targetResult.d, this.from = event.x, active === "troop") {
				event.soldiers < 24 && event.recruit(Math.min(event.revision >= 791 ? 4 : 2, 24 - event.soldiers));
				this.wings = numericValue4;
				for (let tickConstantValue = 1; tickConstantValue < event.men; tickConstantValue++) event.squads[tickConstantValue].cool = 0;
			} else {
				let tickTotal2 = event.engagement + 1.72, tickChosenValue = event.revision >= 791 ? event.primaryDamage() * event.gun.pellets * event.rounds * .46 / event.reload : 11 * event.power * event.mastery.strength.gun * (1 + .12 * event.levels.gun) * Math.sqrt(event.rounds), tickNumericValue = 1.12, tickHandler = (tick) => {
					if (!event.live || tick.hp <= 0 || tick.kind === "block" || tick.d < .1 || tick.d > tickTotal2) return;
					let tickTotal = this.from + (this.aim - this.from) * Math.min(1, tick.d / Math.max(1, this.depth));
					Math.abs(tickTotal - tick.x) >= tickNumericValue + tick.r || (event.revision === 790 ? event.hit(tick, tickChosenValue, false) : tick.kind === "node" ? event.hit(tick, Math.max(tickChosenValue, tick.max * .1), false) : tick.kind === "boss" ? event.hit(tick, Math.max(tickChosenValue, tick.max * .032), false, undefined, false, true) : event.hit(tick, tickChosenValue, false));
				}, tickFallbackValue = event.revision >= 791 && event.nodes > 0;
				for (let enemy of event.enemies) tickHandler(enemy);
				event.boss && !tickFallbackValue && tickHandler(event.boss);
			}
		}
	};
	var constantValue2 = 27, items16 = [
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
	function helperFunction(timeValue, entry, state) {
		if (timeValue.round < 10 || timeValue.round % 2 && timeValue.round < 21) return;
		let items = state.filter((item) => item > 20 && entry.bossAt - item > 26 && entry.incidents.every((incident) => Math.abs(incident.time - item) > 8));
		if (!items.length) return;
		let seededRngResult = seededRng(timeValue.seed ^ Math.imul(timeValue.round, 328091)), total = items[Math.floor(seededRngResult() * items.length)] + .41, product = (seededRngResult() < .5 ? -1 : 1) * 3.48;
		entry.incidents.push({
			kind: constantValue2,
			time: total,
			end: total + 7.78,
			x: product,
			offer: 7 + Math.floor(seededRngResult() * 3)
		});
	}
	var GameClass3 = class {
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
				this.title = items16[this.task][0];
				this.tip = items16[this.task][1];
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
	var items17 = [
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
	], { min: math3, max: math4, abs: math5, sin: math6, cos: math7, sign: math8, floor: sinFn3 } = Math, items18 = [
		"超频",
		"回盾",
		"补给",
		"削盾",
		"星核",
		"引爆"
	], GameClass4 = class {
		constructor() {
			this.fork = new GameClass3();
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
		set(entry, state) {
			if (this.fork.reward = 0, this.title = this.stageName = "", this.wins = 0, this.progress = this.hold = this.count = 0, entry.round < 9) return;
			let round = entry.round, sinFn3Result2 = sinFn3((round - 9) / 2), localValue = items17.length, alphaValue = math3(localValue, sinFn3Result2 + 1);
			this.band = math3(8, sinFn3(entry.score / 5e6));
			let seededRngResult = seededRng(entry.seed ^ Math.imul(sinFn3Result2 + 1, 54301));
			this.primary = sinFn3Result2 < localValue ? sinFn3Result2 : (sinFn3Result2 * 7 + sinFn3(sinFn3Result2 / localValue) * 3) % localValue;
			this.secondary = (this.primary + 1 + sinFn3(seededRngResult() * math4(1, alphaValue - 1))) % alphaValue;
			this.stageName = items17[this.primary][0];
			let items = [];
			for (let numericValue = 1; numericValue < state.gates.length - 1; numericValue++) {
				let time = state.gates[numericValue].time;
				state.gates[numericValue + 1].time - time < 10 || state.incidents.some((incident) => incident.time > time - 2 && incident.time < time + 10) || items.push(time);
			}
			let localValue2 = new Set(), factor = math3(items.length, alphaValue, 2 + +(round >= 14) + +(round >= 24) + +(this.band >= 4));
			for (let numericValue3 = 0; numericValue3 < factor; numericValue3++) {
				let sinFn3Result = sinFn3((numericValue3 + .26 + .39 * seededRngResult()) * items.length / factor), total = items[sinFn3Result] + .89, chosenValue2 = numericValue3 === 0 ? this.primary : numericValue3 === 1 ? this.secondary : (this.primary + 3 * numericValue3 + round + sinFn3(seededRngResult() * alphaValue)) % alphaValue;
				for (; localValue2.has(chosenValue2);) chosenValue2 = (chosenValue2 + 1) % alphaValue;
				localValue2.add(chosenValue2);
				let product2 = (seededRngResult() < .5 ? 1 : -1) * (round % 2 ? .9 : 1) * (3.6 + .57 * seededRngResult()), remainder = (numericValue3 + this.band + round + sinFn3(seededRngResult() * items18.length)) % items18.length;
				state.incidents.push({
					kind: 11 + chosenValue2,
					time: total,
					end: total + 6.58,
					x: product2,
					offer: remainder
				});
				let computedValue = Math.ceil((31 + 1.7 * math3(42, round)) * (1 + round * 1.62 + .32 * round * round + .031 * round * round * round) * state.pace.unit);
				for (let numericValue2 = 0; numericValue2 < 3; numericValue2++) for (let numericValue = 0; numericValue < 8; numericValue++) {
					let product = math8(product2) * (numericValue2 % 2 ? -1 : 1), difference = numericValue / 7 - .5, chosenValue = chosenValue2 % 3 === 0 ? difference * 10.2 : chosenValue2 % 3 === 1 ? product * (1.72 + difference * 6.6) : product * (numericValue % 2 ? 1 : -1) * (2.83 + difference * 4.7);
					state.queue.push({
						kind: numericValue2 === 1 && numericValue === 3 ? "tank" : chosenValue2 % 4 === 2 ? "drone" : "grunt",
						x: chosenValue,
						t: total + .16 + numericValue2 * 1.71 + numericValue * .072,
						d: 19.2 + math5(difference) * 3.52,
						hp: computedValue,
						speed: 8.75 + seededRngResult() * 1.6,
						pattern: (sinFn3Result2 + numericValue3 + numericValue2) % 4,
						phase: 6.28 * seededRngResult(),
						aggressive: false,
						trait: numericValue2 === 2 && numericValue === 2 ? 9 : 0,
						drop: true
					});
				}
			}
			helperFunction(entry, state, items);
			state.queue.sort((leftItem, rightItem) => leftItem.t - rightItem.t);
			state.incidents.sort((leftItem, rightItem) => leftItem.time - rightItem.time);
		}
		start(start, start2) {
			if (start2.kind === constantValue2) {
				this.fork.begin();
				this.title = this.fork.title;
				this.target = -3.4;
				this.hot = true;
				return;
			}
			this.title = items17[start2.kind - 11][0];
			this.progress = this.count = this.hold = this.chain = 0;
			this.need = 1;
			this.hot = true;
			this.target = start2.x;
			this.radius = 1.26;
			this.last = start.t;
			this.startingKills = start.kills;
			this.reward = start2.offer ?? 0;
			this.step(start, start2);
		}
		step(step5, step) {
			if (step.kind === constantValue2) {
				this.fork.step(step5, step);
				this.target = this.fork.target;
				this.title = step5.incident ? this.fork.title : "";
				this.progress = this.fork.progress;
				return;
			}
			if (step5.t >= step.end) {
				step5.incident = undefined;
				this.title = "";
				return;
			}
			if (step5.warning) return;
			let stepDifference = step5.t - step.time, radius = math8(step.x), stepDifference2 = step.kind - 11, stepChosenValue = step5.round < 41 ? 0 : (sinFn3((step5.round - 41) / 2) + stepDifference2) % 4, stepChosenValue2 = stepChosenValue === 1 ? step.x * (.83 + .21 * math7(stepDifference * 2.48)) : stepChosenValue === 2 ? radius * (2.58 + .98 * math6(stepDifference * 1.63)) : step.x;
			this.radius = stepChosenValue === 3 ? 1.03 : 1.26;
			let lengthValue = math4(0, step5.kills - this.startingKills);
			this.startingKills = step5.kills;
			this.hot = true;
			let stepHandler = (step, step2, step3, step4 = .24) => {
				this.target = step;
				this.need = step3;
				math5(step5.x - step) < this.radius ? this.hold += simStep / step2 : this.hold = math4(0, this.hold - simStep * step4);
				this.hold >= 1 && this.advance(step5);
			}, stepHandler2 = (step, step2, step3) => {
				this.target = step;
				this.need = step3;
				math5(step5.x - step) < this.radius && (this.hold += lengthValue / step2);
				this.hold >= .9999 && this.advance(step5);
			};
			switch (stepDifference2) {
				case 0:
					stepHandler(this.count ? -stepChosenValue2 : stepChosenValue2, .39, 2);
					break;
				case 1:
					stepHandler(stepChosenValue2 * math7(.81 * stepDifference), 2.55, 1, .045);
					break;
				case 2:
					stepHandler2(stepChosenValue2 * .68, 8, 1);
					break;
				case 3:
					stepHandler(this.count ? stepChosenValue2 : 0, this.count ? .21 : 1.14, 2);
					break;
				case 4:
					stepHandler((1 - this.count) * stepChosenValue2, .38, 3);
					break;
				case 5:
					stepHandler(stepChosenValue2 * math6(stepDifference * .72 + .68 * math6(stepDifference * 1.6)), 2.29, 1, .03);
					break;
				case 6:
					stepHandler2(this.count ? -stepChosenValue2 : stepChosenValue2, 4, 2);
					break;
				case 7:
					stepHandler(this.count % 2 ? 0 : this.count ? -stepChosenValue2 : stepChosenValue2, this.count % 2 ? .22 : .43, 4);
					break;
				case 8:
					this.hot = stepDifference % 1.32 > .46;
					this.target = (sinFn3(stepDifference / 1.32) % 2 ? 1 : -1) * stepChosenValue2;
					this.need = 3;
					this.hot && math5(this.target - step5.x) < 1.3 && step5.t - this.last > .91 && this.advance(step5);
					break;
				case 9:
					stepHandler(this.count ? this.count === 1 ? stepChosenValue2 : -stepChosenValue2 : 0, this.count ? .24 : 1.2, 3);
					break;
				case 10:
					stepHandler((this.count ? -radius : radius) * (2.75 + math6(2.4 * stepDifference) * 1.9), .73, 2, .05);
					break;
				case 11:
					this.target = step5.x;
					this.need = 14;
					lengthValue > 0 ? (this.count += lengthValue, this.last = step5.t) : step5.t - this.last > 1.7 && (this.count = 0);
					break;
				case 12:
					stepHandler(this.count === 1 ? -stepChosenValue2 : stepChosenValue2, .35, 3);
					break;
				case 13:
					this.count ? stepHandler(0, .77, 2) : stepHandler2(stepChosenValue2 * .6, 5, 2);
					break;
				case 14:
					stepHandler(this.count % 2 ? -4.68 * radius : 4.68 * radius, .36, 4);
					break;
				case 15:
					stepHandler2(stepChosenValue2 * math6(stepDifference * .97), 7, 1);
					break;
			}
			if (this.progress = math3(1, (this.count + this.hold) / this.need), !(this.count < this.need)) {
				if (step5.incident = undefined, this.wins++, this.credits++, step5.late.completed++, step5.charge(27), step5.overdrive = math4(step5.overdrive, 3.6), this.reward === 0 && (step5.overdrive = math4(step5.overdrive, 7.5)), this.reward === 1 && step5.addArmor(2), this.reward === 2 && step5.heal(Math.ceil(step5.maxHP * .156)), this.reward === 3 && (step5.late.bonus = true), this.reward === 4 && step5.coreCount++, this.reward === 5 && (step5.surgeCD = 0), step5.late.tier >= 11 && (step5.charge(100), step5.surgeCD = 0), this.credits % 3 === 0 && (step5.charge(100), step5.surgeCD = 0, step5.coreCount++), step5.round >= 41 && step.offer !== undefined && step.end - step5.t > 2.3) {
					let stepRemainder = (stepDifference2 + 3 + sinFn3(step5.round / 2)) % 3, stepItem = [
						0,
						2,
						3
					][stepRemainder], stepDataObject = {
						time: step5.t,
						end: step.end,
						kind: 11 + stepItem,
						x: -stepChosenValue2
					};
					step5.incident = stepDataObject;
					this.start(step5, stepDataObject);
					this.reward = (step5.round + stepDifference2 + 1) % 6;
					step5.fx("rank", stepChosenValue2, 4, 1, 1, 6750207, "追加任务 · " + this.title);
					return;
				}
				step5.fx("rank", step5.x, 3, 1, 1, 6488014, this.title + " · " + (this.credits % 3 === 0 ? "连胜 · 星核 + 支援" : items18[this.reward]));
				this.title = "";
			}
		}
		advance(advance) {
			this.count++;
			this.hold = 0;
			this.last = advance.t;
			advance.fx("loot", this.target, 3, .52, .83, 5694975);
		}
	};
	var items19 = [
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
	function helperFunction2(timeValue, numericValue, state) {
		if (numericValue < 6) return;
		let seededRngResult = seededRng(state ^ Math.imul(21787, numericValue)), items = [], constantValue = 0, numericValue2 = 0, computedValue = Math.min(12, 3 + Math.max(0, Math.floor((numericValue - 7) / 2)));
		for (let chosenValue4 = numericValue >= 9 ? 1 : 0; chosenValue4 < timeValue.gates.length - 1; chosenValue4++) {
			let time = timeValue.gates[chosenValue4].time, difference = timeValue.gates[chosenValue4 + 1].time - time, total = time + .31 + seededRngResult() * .34;
			if (total < constantValue || timeValue.incidents.some((incident) => incident.time - 3 < total && incident.end + 3 > total) || timeValue.lockStops?.includes(time)) continue;
			let chosenValue = numericValue2 === 0 ? numericValue === 6 ? 0 : numericValue === 7 ? 1 : numericValue === 8 ? 2 : computedValue - 1 : numericValue2 < 3 ? (numericValue + numericValue2) % 3 : Math.floor(seededRngResult() * computedValue), chosenValue2 = seededRngResult() < .5 ? -1 : 1, chosenValue3 = difference < 8 ? 1 : numericValue < 9 ? 2 : numericValue >= 18 && chosenValue4 % 2 === 0 ? 3 : 2;
			items.push({
				time: total,
				kind: chosenValue,
				flip: chosenValue2,
				beats: chosenValue3
			});
			constantValue = total + 12 + seededRngResult() * 5;
			numericValue2++;
		}
		timeValue.fronts = items;
		timeValue.raids = timeValue.raids.filter((raid) => items.every((item) => raid < item.time - 2 || raid > item.time + item.beats * 1.75 + .45));
	}
	function dataObjectHelper2(numericValue, entry, state, numericValue2, radius = 1, numericValue3 = 0) {
		let chosenValue = numericValue3 % 2 ? -entry : entry, clampedValue = clamp(state, -4.65, 4.65), items = [clampedValue], constantValue = 1.54, constantValue2 = 0, constantValue3 = 0;
		switch (numericValue) {
			case 0:
				numericValue2 >= 7 && items.push(clampedValue > 0 ? -3.67 : 3.67);
				break;
			case 1:
				constantValue2 = chosenValue;
				items = [chosenValue * 4.27, 0];
				constantValue = 1.43;
				break;
			case 2:
				items = numericValue3 % 2 ? [-2.87, 2.87] : [
					-4.47,
					0,
					4.47
				];
				constantValue = 1.29;
				break;
			case 3:
				items = [
					chosenValue * 5.05,
					chosenValue * 1.61,
					-chosenValue * 1.61
				];
				constantValue = 1.42;
				break;
			case 4:
				constantValue2 = -chosenValue;
				items = [chosenValue * .57, -4.38 * chosenValue];
				constantValue = 1.64;
				break;
			case 5:
				constantValue2 = chosenValue;
				items = [chosenValue * 2.51, -chosenValue * 3.36];
				constantValue = 1.93;
				break;
			case 6:
				constantValue3 = .46;
				items = [clampedValue];
				constantValue = 2.32;
				break;
			case 7:
				items = [chosenValue * 4.43, chosenValue * .54];
				constantValue = 2.06;
				break;
			case 8:
				items = numericValue3 === 1 ? [clampedValue] : [chosenValue * 3.25, -chosenValue * 2.26];
				constantValue = 1.78;
				break;
			case 9:
				constantValue3 = .57;
				items = [clampedValue];
				constantValue = 2.16;
				break;
			case 10:
				items = numericValue3 % 2 ? [0] : [-4.13, 4.13];
				constantValue = numericValue3 % 2 ? 2.69 : 2.29;
				break;
			case 11:
				items = [
					chosenValue * 3.79,
					0,
					-chosenValue * 3.79
				];
				constantValue = 1.14;
				break;
		}
		let difference = (constantValue2 ? 1.91 : constantValue3 ? 1.82 : 1.61) - Math.min(.18, (numericValue2 - 6) * .012), bestLaneSpotResult = bestLaneSpot(items, constantValue, state), dataObject = {
			weather: numericValue,
			wind: constantValue2,
			tracking: constantValue3,
			style: numericValue === 0 || numericValue === 9 ? 0 : numericValue === 2 || numericValue === 6 ? 1 : numericValue === 3 ? 8 : numericValue === 7 ? 4 : 2,
			spots: items,
			safe: bestLaneSpotResult,
			radius: constantValue,
			heavy: true,
			time: difference,
			ttl: difference,
			power: 5,
			label: items19[numericValue],
			step: numericValue3 + 1,
			total: radius
		};
		return numericValue3 + 1 < radius && (dataObject.next = dataObjectHelper2(numericValue >= 8 && (numericValue2 + numericValue3) % 2 === 0 ? (numericValue + 3) % 8 : numericValue, entry, bestLaneSpotResult, numericValue2, radius, numericValue3 + 1)), dataObject;
	}
	function helperFunction3(timeValue, entry) {
		let state = timeValue.warning = dataObjectHelper2(entry.kind, entry.flip, timeValue.x, timeValue.round, entry.beats);
		timeValue.hazards.length = 0;
		timeValue.fx("alarm", timeValue.x, 0, 1, 1, 16748601, state.label);
	}
	function helperFunction4(timeValue) {
		let warning = timeValue.warning;
		if (!warning?.wind) return;
		let difference = 1 - warning.ttl / warning.time;
		if (difference < .23 || difference > .78) return;
		let computedValue = Math.sin((difference - .23) * Math.PI / .55), chosenValue = warning.weather === 5 && difference > .51 ? -1 : 1;
		timeValue.steer.target = clamp(timeValue.steer.target + warning.wind * chosenValue * computedValue * (warning.weather === 4 ? 3.45 : 4.8) * simStep, -5.65, 5.65);
	}
	var dataObject13 = {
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
	}, items20 = [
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
	], items21 = [
		"余辉护符",
		"雷磁罗盘",
		"星火徽章"
	], items22 = [
		"精准过门回 3 点生命",
		"手动支援额外补盾",
		"每 50 击破追加一次落星"
	];
	function chosenHelper18(numericValue, numericValue2) {
		return numericValue2 >= 4 && (numericValue + numericValue2) % 4 === 0 ? Math.floor((numericValue2 + numericValue) / 4) % 3 : -1;
	}
	function chosenHelper19(timeValue) {
		let sortResult = buildSlots.slice().sort((leftItem, rightItem) => timeValue.marks[rightItem] - timeValue.marks[leftItem]), sortResult2 = sortResult[0];
		return timeValue.marks[sortResult2] ? buildSlotInfo[sortResult2].title + (timeValue.mastery.sub ? " × " + buildSlotInfo[timeValue.mastery.sub].title : "专精") : "单人作战";
	}
	function chosenHelper20(timeValue) {
		let difference = timeValue.round - 1, foundItem = items20.find((item) => item[0] > difference), item = dataObject13[timeValue.focus], chosenValue = difference >= 15 ? item[1] + " · " + item[2] : difference >= 10 ? item[0] + " · " + item[2] : chosenHelper19(timeValue);
		return foundItem ? chosenValue + "　·　首领 ×" + foundItem[0] + " 解锁" + foundItem[1] : chosenValue + "　·　超限 +" + (1 + Math.floor((difference - 100) / 10));
	}
	var items23 = [
		6,
		18,
		44,
		94,
		180,
		320,
		540,
		840,
		1200
	], handler16 = (numericValue) => items23.find((item) => numericValue < item) ?? 1200 + 240 * (1 + Math.floor((numericValue - 1200) / 240)), dataObject14 = {
		gun: "贯星齐射",
		troop: "军团合围",
		mech: "震地回响",
		pet: "协同狩猎",
		side: "回旋交火",
		support: "连续空投",
		life: "生机脉冲"
	}, dataObject15 = {
		gun: "蓄满齐射后，贯穿整列敌人",
		troop: "步兵分两翼包围同一目标",
		mech: "移动蓄势，砸击追加地裂",
		pet: "伙伴追猎，扑向另一侧强敌",
		side: "交叉扫射后，飞刃沿原路返回",
		support: "自动空袭后，另一侧追加轰炸",
		life: "健康时扩大震波，受伤后汲取生命"
	}, dataObject16 = {
		gun: 16762164,
		troop: 4710143,
		mech: 12818431,
		pet: 9106770,
		side: 16742467,
		support: 6529791,
		life: 5436333
	}, handler17 = (timeValue) => clamp(timeValue, 0, 1), handler18 = (numericValue) => numericValue * numericValue * (3 - 2 * numericValue), GameClass5 = class GameClass {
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
			this.concentration = handler18(handler17((updateRatio - .31) / .39));
			this.sub = update3 >= 5 && update3 >= update2 * .235 && update3 / updateNumericValue >= .155 ? updateTextValue2 : undefined;
			this.link = this.sub && update2 >= 8 && update3 >= 6 ? items9.find((updateItem) => updateItem.a === updateTextValue && updateItem.b === updateTextValue2 || updateItem.a === updateTextValue2 && updateItem.b === updateTextValue) : undefined;
			this.pair = this.link ? this.concentration * handler17((update3 - 4) / 26) * (.63 + .37 * update3 / update2) : 0;
			for (let buildSlot of buildSlots) {
				let updateItem2 = update[buildSlot], updateRatio = updateItem2 / Math.max(1, updateNumericValue);
				this.share[buildSlot] = updateRatio;
				let colorValue = handler18(handler17((updateRatio - .135) / .335)), updateChosenValue = buildSlot === updateTextValue || buildSlot === this.sub ? this.concentration : 0, updateComputedValue = Math.log2(1 + Math.max(0, updateItem2 - 4) / 38), updateComputedValue2 = Math.min(435, Math.round(58 * updateComputedValue * (.1 + .55 * colorValue + .35 * updateChosenValue)));
				this.bonus[buildSlot] = updateComputedValue2;
				this.strength[buildSlot] = 1 + updateComputedValue2 * .01;
				this.rank[buildSlot] = updateItem2 < 6 ? 0 : items23.filter((updateItem) => updateItem <= updateItem2).length + Math.floor(Math.max(0, updateItem2 - 1200) / 240);
			}
		}
		progress(progress, progress2) {
			let progress3 = progress[progress2], radius = handler16(progress3), progressFallbackValue = items23[this.rank[progress2] - 1] ?? (progress3 >= 1200 ? radius - 240 : 0);
			return {
				n: progress3,
				goal: radius,
				ratio: clamp((progress3 - progressFallbackValue) / Math.max(1, radius - progressFallbackValue), 0, 1)
			};
		}
		signature(signature) {
			return !this.rank[signature] || signature !== this.main && signature !== this.sub ? 0 : Math.min(5, this.rank[signature], 1 + Math.floor(this.bonus[signature] / 32));
		}
		forecast(forecast, forecast2, forecast3) {
			let forecastInstance = new GameClass();
			return forecastInstance.update({
				...forecast,
				[forecast2]: forecast[forecast2] + forecast3
			}), forecastInstance;
		}
	}, handler19 = (numericValue) => 1 + Math.min(.91, Math.max(0, numericValue - 8) * .062) + Math.min(.97, Math.max(0, numericValue - 23) * .018);
	var items24 = [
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
	], items25 = [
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
	], items26 = [
		5368575,
		16764245,
		4980666,
		14455295,
		9095423,
		16750178,
		7012255,
		16742830,
		16768361
	], items27 = [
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
	function constantValueHelper(timeValue) {
		let constantValue = 0;
		for (; constantValue < items24.length && timeValue >= items24[constantValue];) constantValue++;
		return constantValue;
	}
	function itemsHelper4(timeValue) {
		let entry = constantValueHelper(timeValue.score);
		if (!entry) return [];
		let computedValue = Math.min(9, 3 + entry), remainder = (timeValue.seed % computedValue + timeValue.round + timeValue.rerolls * 2) % computedValue, total = 1 + (timeValue.round + timeValue.seed + timeValue.rerolls) % (computedValue - 1), total2 = 1 + (total + Math.floor(computedValue / 2) - 1) % (computedValue - 1);
		return [
			remainder,
			(remainder + total) % computedValue,
			(remainder + total2) % computedValue
		];
	}
	function totalHelper4(timeValue, numericValue) {
		return items27[timeValue][0] + " " + (numericValue === 1 ? "Ⅰ" : numericValue === 2 ? "Ⅱ" : numericValue === 3 ? "Ⅲ" : "Ⅲ+" + (numericValue - 3));
	}
	var items28 = [
		5,
		5.8,
		4,
		4.2,
		6,
		6,
		5,
		7,
		4
	], { min: math9, max: math10, abs: math11 } = Math, items29 = [
		"双路补给",
		"追光充能",
		"破译阵列",
		"折返突围"
	], GameClass6 = class {
		constructor() {
			this.tier = 0;
			this.levels = Array(items27.length).fill(0);
			this.completed = 0;
			this.cooldowns = new Float64Array(items27.length);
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
			this.tier = constantValueHelper(reset.score);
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
				let taskChosenValue = math11(taskXCoord) > 1.83 ? Math.sign(taskXCoord) : 0;
				this.count !== taskChosenValue && (this.progress = 0);
				this.count = taskChosenValue;
				taskChosenValue && taskDifference > .86 && (this.progress += simStep / .58);
				taskFlagValue = this.progress >= 1;
			} else task2.kind === 8 ? (this.goal = taskComputedValue * 4.2 * Math.cos(taskDifference * .91), math11(taskXCoord - this.goal) < 1.61 && (this.progress += simStep / 1.66), taskFlagValue = this.progress >= 1) : task2.kind === 9 ? (this.goal = taskComputedValue * (this.count - 1) * 3.88, math11(taskXCoord - this.goal) < 1.33 && (this.progress += simStep / .31), this.progress >= 1 && (this.count++, this.progress = 0, task.charge(8), task.fx("shock", this.goal, 4, .1, 1.26, 6483199), taskFlagValue = this.count === 3)) : (this.goal = taskComputedValue * (this.count % 2 ? -4 : 4), math11(taskXCoord - this.goal) < 1.4 && (this.count++, task.charge(5)), taskFlagValue = this.count >= 4);
			if (!taskFlagValue) return;
			this.completed++;
			task.incident = undefined;
			let taskTextValue = "";
			task2.kind === 7 && taskXCoord > 0 ? (task.addArmor(2), task.heal(Math.ceil(task.maxHP * .14)), taskTextValue = "防护 · 回血补甲") : task2.kind === 7 ? (task.overdrive = math10(task.overdrive, 7), task.surgeCD = 0, task.charge(100), taskTextValue = "突击 · 支援就绪") : task2.kind === 8 ? (task.coreCount++, task.overdrive = math10(task.overdrive, 4), task.charge(35), taskTextValue = "追光 · 星核 +1") : task2.kind === 9 ? (this.bonus = true, task.addArmor(1), taskTextValue = "破译 · 首领护盾削弱") : (task.overdrive = math10(task.overdrive, 6), task.charge(100), this.cooldowns.fill(0), taskTextValue = "折返 · 芯片重置");
			this.arm(6, task.t);
			this.tier >= 11 && (task.charge(100), task.surgeCD = 0);
			task.fx("rank", task.x, 2, 1, 1, 16768871, taskTextValue);
		}
		arm(numericValue, state) {
			this.tier >= 8 && numericValue === 3 && (this.cooldowns[0] = state);
			this.tier >= 9 && numericValue === 4 && this.levels[6] && this.cooldowns[6] <= state && (numericValue = 6);
			!(!this.levels[numericValue] || this.cooldowns[numericValue] > state) && (this.intent < 0 || numericValue > this.intent) && (this.intent = numericValue);
		}
		step(event) {
			if (this.tier < items24.length && event.score >= items24[this.tier] && (this.tier = constantValueHelper(event.score), event.fx("rank", event.x, 2, 1, 1, 6619119, items25[this.tier - 1])), this.pulse = math10(0, this.pulse - simStep), this.levels[0] && math11(event.x) >= 2.06) {
				let stepComputedValue = Math.sign(event.x);
				this.side && this.side !== stepComputedValue && this.arm(0, event.t);
				this.side = stepComputedValue;
			}
			if (this.levels[1] && (this.still = math11(event.steer.v) < .88 ? this.still + simStep : 0, this.still >= 1 && (this.arm(1, event.t), this.still = 0)), this.intent < 0 || event.t < this.nextCast || event.warning || event.bossGuard > 0 || event.powers.fields.length > 12) return;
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
			this.cooldowns[intent] = event.t + items28[intent] - .22 * math9(4, level - 1);
			this.pulse = .66;
			this.tone = items26[intent];
			event.powers.tactical(event, stepFallbackValue, intent, level, stepFallbackValue2);
			this.link = stepFallbackValue2 ? this.link + 1 : 0;
			this.tier >= 10 && this.link >= 2 && (this.link = 0, event.charge(32), event.overdrive = math10(3.1, event.overdrive), event.fx("rank", event.x, 4, 1, 1, 7142655, "星轨 · 三芯共振"), this.tier >= 13 && this.cooldowns.fill(0));
		}
		aim(entry, state) {
			if (entry.warning || entry.duel.active || entry.bossGuard > 0 || entry.t < this.nextWeak || state.age < 1.25) {
				this.weak = undefined;
				this.lock = 0;
				return;
			}
			let chosenValue = entry.nodes ? entry.enemies.find((enemy) => enemy.kind === "node" && enemy.hp > 0) : entry.half && this.tier >= 3 && entry.enemies.find((enemy) => enemy.officer >= 4 && enemy.hp > 0) || state;
			if (!chosenValue) {
				this.weak = undefined;
				return;
			}
			chosenValue !== this.weak && (this.weak = chosenValue, this.lock = 0);
			this.markX = chosenValue === state ? math10(-4.94, math9(4.94, chosenValue.x + ((entry.seed + entry.round + entry.bossPhase) % 2 ? 1.33 : -1.33))) : chosenValue.x;
			this.lock = math10(0, this.lock + (math11(entry.x - this.markX) < 1.42 ? 1 : -.66) * simStep);
			!(this.lock < .47) && (this.weak = undefined, this.lock = 0, this.nextWeak = entry.t + (this.tier >= 12 ? 2.78 : 3.9), entry.charge(13), entry.fx("shock", this.markX, chosenValue.d, chosenValue.y, 1.7, 8978415), entry.fx("graze", this.markX, chosenValue.d, chosenValue.y, 1, 16768882, "弱点击破"), entry.hit(chosenValue, chosenValue.max * (chosenValue === state ? .048 : .32), false));
		}
	};
	var { max: math12, abs: math13 } = Math, handler20 = (textValue) => textValue === "ray" || textValue === "rush" || textValue === "wall" || textValue === "sweep" || textValue === "bolt";
	function conditionFlagHelper(timeValue, entry) {
		let difference = timeValue.tx - timeValue.x, difference2 = timeValue.td - timeValue.d, clampedValue = clamp(((entry.x - timeValue.x) * difference + (entry.d - timeValue.d) * difference2) / (difference * difference + difference2 * difference2 || 1), 0, 1);
		return (entry.x - timeValue.x - clampedValue * difference) ** 2 + (entry.d - timeValue.d - clampedValue * difference2) ** 2 <= (entry.r + timeValue.r) ** 2;
	}
	var colorWarm = 16764495, colorMid = 7012307, colorCool = 6678271, colorDark = 13404671, colorLight = 16750140, sidesLR = [-1, 1], items30 = [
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
	], GameClass7 = class {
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
			let focus = crown.focus, crownDifference = crown.round - 1, crown2XCoord = crown2.x, crown2Distance = crown2.d, parseIntResult = parseInt(buildSlotInfo[focus].color.slice(1), 16);
			if (focus === "troop" && !crown.soldiers) return;
			let crownConditionFlag2 = crownDifference >= 15, crownChosenValue = crownDifference >= 100 ? 1 + .16 * (1 + Math.floor((crownDifference - 100) / 10)) : 1, crownProduct = this.punch(crown) * crown.mastery.strength[focus] * (42 + 8 * crown.levels[focus]) * crownChosenValue * (crown3 ? .52 : 1);
			switch (this.weight = 3, crownConditionFlag2 && (crown.crownTime = 1.22, crown.crownX = crown2XCoord, crown.crownD = crown2Distance), crown3 || this.say(crown, dataObject13[focus][crownConditionFlag2 ? 1 : 0], buildSlotInfo[focus].color, 1.27), focus) {
				case "gun":
					for (let sidesLR2 of sidesLR) this.line("ray", crown.x + sidesLR2, 2.95, crown2XCoord, crown2Distance, .45, crownProduct, parseIntResult);
					if (crownConditionFlag2) for (let crownNumericValue = 0; crownNumericValue < 4; crownNumericValue++) this.line("ray", crown.x, 3, crown2XCoord, 28, 1.05, crownProduct * .85, parseIntResult, crownNumericValue * .12);
					break;
				case "troop":
					this.wing(crown2XCoord, crown2Distance, crownProduct, parseIntResult);
					crownConditionFlag2 && (this.wing(-crown2XCoord, crown2Distance + 3, crownProduct, colorCool, "rush", .26), this.line("rush", 0, 3, 0, 27, 1.3, crownProduct, parseIntResult, .43));
					break;
				case "mech":
					for (let sidesLR2 of sidesLR) this.zone("quake", crown2XCoord + sidesLR2 * 1.5, crown2Distance, 3.34, crownProduct, parseIntResult);
					crownConditionFlag2 && this.zone("quake", crown.x, 6.5, 6.36, crownProduct, parseIntResult, .21, .64, 3);
					break;
				case "pet":
					this.zone("fall", crown2XCoord, crown2Distance, 4.56, crownProduct, parseIntResult);
					crownConditionFlag2 && (this.zone("flame", crown2XCoord, crown2Distance, 5.08, crownProduct * .74, colorLight, .15, 1, 4), this.fork(crown2XCoord, crown2Distance + 3, 3, crownProduct, parseIntResult));
					break;
				case "side":
					for (let sidesLR2 of sidesLR) this.zone("moon", crown2XCoord + sidesLR2 * 1.56, crown2Distance, 2.62, crownProduct * .56, parseIntResult, 0, .99, 4);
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
			let radius = math12(1, salvo.skill(event.key)), chapter = event.chapter, path = event.path, parseIntResult = parseInt(buildSlotInfo[path].color.slice(1), 16), salvo2XCoord = salvo2.x, clampedValue2 = clamp(salvo2.d, 6, 24), salvoProduct = (1 + .18 * (radius - 1)) * (.77 + .085 * Math.sqrt(salvo.marks[path])) * this.core(salvo) * 38 * salvo.mastery.strength[path];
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
					for (let sidesLR2 of sidesLR) this.line("wall", 6 * sidesLR2, clampedValue2 - 3, -6 * sidesLR2, clampedValue2 + 3, 1.64, salvoProduct, parseIntResult, sidesLR2 > 0 ? 0 : .28);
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
					for (let salvoComputedValue = -1; salvoComputedValue <= 1; salvoComputedValue++) this.zone("moon", salvo2XCoord + salvoComputedValue * 3, clampedValue2, 2.81, salvoProduct * .54, parseIntResult, math13(salvoComputedValue) * .16, .72, 3);
					this.zone("quake", salvo2XCoord, clampedValue2, 4, salvoProduct, colorWarm, .62);
					break;
				case 7:
					for (let salvoNumericValue = 0; salvoNumericValue < 3; salvoNumericValue++) this.line("sweep", -6.5, clampedValue2 + (salvoNumericValue - 1) * 4, 6.5, clampedValue2 + (salvoNumericValue - 1) * 4, 2.41, salvoProduct * 1.33, parseIntResult, salvoNumericValue * .17);
					break;
				case 8:
					for (let sidesLR2 of sidesLR) this.line("ray", salvo.x, 2.7, 5.6 * sidesLR2, clampedValue2, .84, salvoProduct, parseIntResult), this.line("ray", 5.6 * sidesLR2, clampedValue2, 0, 26, 1.03, salvoProduct, parseIntResult, .16);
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
					for (let sidesLR2 of sidesLR) this.zone("moon", salvo2XCoord + sidesLR2 * 1.6, clampedValue2, 2.21, salvoProduct * .56, parseIntResult, .12);
					break;
				case "support":
					salvo.charge(9);
					break;
				case "life":
					salvo.heal(6);
					this.zone("quake", salvo2XCoord, clampedValue2, 3.4, salvoProduct + salvo.maxHP * .24, parseIntResult, .11);
					break;
			}
			radius >= 2 && this.line("bolt", -6, clampedValue2, 6, clampedValue2, 1.26, salvoProduct * .94, parseIntResult, .46);
			radius >= 3 && this.zone("quake", salvo2XCoord, clampedValue2, 4, salvoProduct * 1.12, colorWarm, .67);
			this.weight = 0;
			!salvo.warning && salvo.t >= this.noticeUntil && this.say(salvo, event.name, buildSlotInfo[path].color, 1.19);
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
				let computedValue = Math.min(1.48, entry.maxHP / (180 + entry.round * 49)), product = this.core(entry) * (16 + 21 * computedValue) * (1 + mastery.pair);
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
					damage: product
				});
				entry.fx("pulse", 0, 8.76, 1.03, 2, 4980690, "life");
			}
			let aimedResult = this.aimed(entry, true);
			aimedResult && this.special(entry, "support", aimedResult);
			let skillResult = entry.skill("orbital");
			if (!skillResult) return;
			let aimedResult2 = this.aimed(entry, true), fallbackValue = aimedResult2?.x ?? entry.x, fallbackValue2 = aimedResult2?.d ?? 14, product = this.core(entry) * 26;
			if (this.zone("fall", fallbackValue, fallbackValue2, 3, product * 1.5, colorWarm), skillResult >= 2) for (let sidesLR2 of sidesLR) this.zone("fall", fallbackValue + 3.36 * sidesLR2, fallbackValue2, 2.77, product, colorCool, .18);
			if (skillResult === 3) for (let computedValue = -1; computedValue <= 1; computedValue++) this.zone("flame", fallbackValue + computedValue * 3.36, fallbackValue2, 2.55, product * .5, colorLight, .35, .93, 4);
		}
		timedGifts(timedGifts, timedGifts2) {
			let timedGiftsTimeValue = timedGifts.t, coreResult = this.core(timedGifts), timedGifts2XCoord = timedGifts2.x, timedGifts2Distance = timedGifts2.d, skillResult = timedGifts.skill("well"), skillResult2 = timedGifts.skill("cyclone"), skillResult3 = timedGifts.skill("saturn");
			skillResult3 && timedGifts.hazards.length && timedGiftsTimeValue >= (this.timers.saturn || 0) && (this.timers.saturn = timedGiftsTimeValue + 6 - skillResult3, timedGifts.intercept(skillResult3), this.line(skillResult3 === 1 ? "ray" : "bolt", timedGifts.x, 2, timedGifts2XCoord, timedGifts2Distance, 1.48, coreResult * 19 * skillResult3, colorWarm), skillResult3 === 3 && this.zone("storm", timedGifts2XCoord, timedGifts2Distance, 4, coreResult * 16, colorCool, 0, .83, 3));
			skillResult && timedGiftsTimeValue >= (this.timers.well || 0) && (this.timers.well = timedGiftsTimeValue + 7 - skillResult, this.zone("vortex", timedGifts2XCoord, timedGifts2Distance, 3.64, coreResult * 9, colorDark, 0, 1.12, 5), skillResult >= 2 && this.zone("quake", timedGifts2XCoord, timedGifts2Distance, 4.3, coreResult * 28, colorDark, 1), skillResult === 3 && (this.zone("vortex", -timedGifts2XCoord, timedGifts2Distance, 3.7, coreResult * 9, colorCool, 0, 1.12, 5), this.line("sweep", -6, timedGifts2Distance, 6, timedGifts2Distance, 1.7, coreResult * 39, colorCool, 1)));
			skillResult2 && timedGiftsTimeValue >= (this.timers.cyclone || 0) && (this.timers.cyclone = timedGiftsTimeValue + 7 - skillResult2, this.wing(timedGifts2XCoord, timedGifts2Distance, coreResult * 22, colorCool, "rush"), skillResult2 >= 2 && this.line("wall", -6, timedGifts2Distance, 6, timedGifts2Distance, 1.8, coreResult * 22, colorCool, .17), skillResult2 === 3 && (timedGifts.intercept(), this.wing(timedGifts2XCoord, timedGifts2Distance + 3, coreResult * 25, colorWarm, "rush", .29)));
		}
		changed(changed) {
			this.active = itemsHelper2(changed.levels);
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
			this.active = itemsHelper2(reset.levels);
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
			this.periodic = items30.filter(([sourceItems]) => reset.skill(sourceItems));
			this.periodic.forEach(([sourceItems, sourceItems2], resetIndex) => this.timers[sourceItems] = .54 + sourceItems2 * .14 + resetIndex * .18);
			this.evolved.forEach((evolved, resetIndex) => this.timers[evolved] = 1.04 + resetIndex * .46);
		}
		say(entry, state, index, numericValue) {
			this.notice = state;
			this.noticeColor = index;
			this.noticeUntil = entry.t + numericValue;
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
				this.line("ray", fork, 3, clamp(fork + forkProduct * 6.2, -6.4, 6.4), math12(14, fork2 + 3), .38, fork4, fork5, fork6 + forkNumericValue * .023);
			}
		}
		wing(wing, wing2, wing3, wing4, wing5 = "rush", wing6 = 0) {
			for (let sidesLR2 of sidesLR) this.line(wing5, sidesLR2 * 5.8, 3.2, wing, wing2, .86, wing3, wing4, wing6);
		}
		tactical(tactical, tactical2, tactical3, tactical4, tactical5) {
			let tactical2XCoord = tactical2.x, clampedValue = clamp(tactical2.d, 6, 23), tacticalItem = items26[tactical3], tacticalProduct = this.core(tactical) * (98 + Math.sqrt(tactical4) * 26) * (tactical5 ? 1.35 : 1);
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
			this.say(tactical, tacticalChosenValue + totalHelper4(tactical3, tactical4), "#" + tacticalItem.toString(16), 1.25);
		}
		special(event, special, special2) {
			let mastery = event.mastery, signatureResult = mastery.signature(special);
			if (!signatureResult || event.round < 3 || event.t < this.signatureAt[special] || event.bossGuard > 0 || !event.live || special2.hp <= 0 || special === "troop" && !event.soldiers) return;
			let specialConditionFlag = mastery.main === special, special2XCoord = special2.x, clampedValue = clamp(special2.d, 3.1, 27), specialItem = dataObject16[special], specialConditionFlag2 = signatureResult >= 3, specialProduct = this.core(event) * (4 + 3.2 * signatureResult) * mastery.strength[special] * (specialConditionFlag ? 1 : .55), specialProduct2 = (specialConditionFlag ? 1 : 1.78) * (1.2 - .069 * signatureResult);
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
					for (let sidesLR2 of sidesLR) this.line("bolt", sidesLR2 * 5.26, 3.4, -sidesLR2 * 3.2, clampedValue + 2, 1.03, specialProduct * .74, specialItem);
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
				detonate.hp <= 0 || detonate.kind === "block" || detonate.d < 0 || !conditionFlagHelper(detonate3, detonate) || (detonateFallbackValue && (detonate.cold = math12(detonate.cold, 1.26)), detonate3.kind === "flame" && (detonate.burn = math12(detonate.burn, 1.47)), detonate3.kind === "storm" && (detonate.cold = math12(detonate.cold, .31)), detonate2.hit(detonate, detonate3.damage, false), detonate2.stats.fieldHits++);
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
			if (math13(check.steer.v) > 14 && (this.dashing = true), this.dashing && math13(check.steer.v) < 2.1 && (this.dashing = false, checkTimeValue >= this.dashReady)) {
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
					this.nextArt = checkTimeValue + math12(1.32, 4.4 / Math.sqrt(this.arsenal.length));
					this.lock = checkTimeValue + .18;
					return;
				}
				if (check.boss && check.skill("anchor") && !this.grounded && (this.grounded = true, this.zone("quake", aimedResult.x, aimedResult.d, 5.6, this.punch(check) * 72 * check.skill("anchor"), colorWarm)), this.active.length && checkTimeValue >= this.nextCombo) {
					let counterValue = this.rotation++, checkFallbackValue = !!this.partner && (check.mastery.link ? counterValue % 4 !== 3 : counterValue % 2 === 0), checkChosenValue = checkFallbackValue ? this.partner : this.active[(this.partner ? counterValue >> 1 : counterValue) % this.active.length];
					(checkChosenValue.a !== "troop" && checkChosenValue.b !== "troop" || check.soldiers) && this.fuse(check, checkChosenValue, aimedResult);
					checkFallbackValue && check.round > 50 && this.crown(check, aimedResult, true);
					this.nextCombo = checkTimeValue + (check.mastery.link ? 3.86 - 1.31 * check.mastery.pair : math12(3.88, 4.98 - .21 * this.active.length));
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
					for (let sidesLR2 of sidesLR) this.zone("vortex", proc3XCoord + 1.55 * sidesLR2, proc3Distance, 2.48, procProduct * .46, colorCool, 0, .89, 3);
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
			let options = chosenHelper7(volley, "gun");
			if (volley2 && options >= 1 && volley3 % (options >= 4 ? 5 : options >= 2 ? 7 : 9) === 0) {
				let tint = volley.gun.tint, volleyProduct = punchResult * (5 + options * 2.45), volleyComputedValue = Math.min(volley.engagement, volleyFallbackValue2 + 5);
				switch (volley.load.gun) {
					case "rail":
					case "glacier":
						this.line(volley.load.gun === "rail" ? "ray" : "wall", volley.x, 2.7, volleyFallbackValue, volleyComputedValue, 1.01, volleyProduct, tint);
						options >= 4 && this.zone("frost", volleyFallbackValue, volleyFallbackValue2, 2.37, volleyProduct * .57, tint, .17);
						break;
					case "scatter":
					case "gatling":
						this.fork(volley.x, volleyFallbackValue2, options >= 4 ? 5 : 3, volleyProduct * .41, tint);
						break;
					case "arc":
					case "prism":
						for (let sidesLR2 of sidesLR) this.line(volley.load.gun === "arc" ? "bolt" : "ray", volley.x + sidesLR2, 2.75, volleyFallbackValue - sidesLR2 * 1.6, volleyComputedValue, .69, volleyProduct * .77, tint);
						options >= 4 && this.line("sweep", volleyFallbackValue - 3.6, volleyFallbackValue2, volleyFallbackValue + 3.6, volleyFallbackValue2, .85, volleyProduct * .58, tint, .15);
						break;
					case "nova":
					case "seeker":
						this.zone(volley.load.gun === "nova" ? "flame" : "vortex", volleyFallbackValue, volleyFallbackValue2, 2.3 + options * .26, volleyProduct * .57, tint, .06, .69, 2);
						break;
					default: this.line("ray", volley.x, 3, volleyFallbackValue, volleyComputedValue, .79, volleyProduct, tint);
				}
				options >= 5 && this.zone("fall", volleyFallbackValue, volleyFallbackValue2, 2.2, volleyProduct * .66, tint, .24);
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
			if (gate.skill("renew") && gate.passed % 2 === 0 && gate.heal(6 * gate.skill("renew")), gate2 && (gate.skill("rest") && gate.heal(4 * gate.skill("rest")), gate.skill("cadet") && gate.recruit(3 * gate.skill("cadet")), gate.skill("relay") && gate.charge(15 * gate.skill("relay")), gate.skill("forge") && gate.perfect % 3 === 0 && gate.addArmor(gate.skill("forge")), gate.skill("mirror"))) for (let sidesLR2 of sidesLR) this.line("ray", sidesLR2 * 3, 2.6, sidesLR2 * 3, 26, 1.13, this.punch(gate) * 26 * gate.skill("mirror"), colorCool);
			gate.skill("battery") && gate.charge(gate.soldiers * .81 * gate.skill("battery"));
			gate.skill("whistle") && (gate.petTime = 0, this.line("bolt", -6, 9, 6, 9, 2.93, this.punch(gate) * 28 * gate.skill("whistle"), colorMid));
		}
		onRank(rank) {
			let skillResult = rank.skill("standard");
			if (skillResult && (rank.addArmor(1), this.zone("quake", rank.x, 7, 3.66 + skillResult, this.core(rank) * 24, colorCool), skillResult >= 2 && rank.heal(10), skillResult === 3)) {
				rank.overdrive = math12(rank.overdrive, 2);
				for (let rankItem of [
					-4,
					0,
					4
				]) this.line("rush", rankItem, 3, rankItem, 25, 1.2, this.core(rank) * 23, colorCool);
			}
			rank.skill("march") && this.line("sweep", -6.4, 8, 6.4, 8, 2.47, this.punch(rank) * 33 * rank.skill("march"), colorWarm);
		}
		onHit(localValue, localValue2, localValue3) {
			let skillResult = localValue.skill("mirrorplate"), skillResult2 = localValue.skill("ironblood");
			if (localValue2 && skillResult) {
				localValue.intercept();
				for (let hitNumericValue = 0; hitNumericValue < skillResult; hitNumericValue++) this.line("sweep", -6, 6 + 4 * hitNumericValue, 6, 6 + 4 * hitNumericValue, 2.33, this.core(localValue) * 22, colorCool, hitNumericValue * .14);
				skillResult >= 2 && localValue.heal(8);
				skillResult === 3 && localValue.shieldsSpent % 2 === 0 && localValue.addArmor(1);
			}
			if (!localValue2 && skillResult2) {
				for (let hitNumericValue = 0; hitNumericValue < skillResult2; hitNumericValue++) this.wing(localValue.x, 8 + hitNumericValue * 4, (this.core(localValue) * 18 + localValue.maxHP * .38) * (skillResult2 >= 2 ? 2 - localValue.hp / localValue.maxHP : 1), colorLight, "bolt", .12 * hitNumericValue);
				if (skillResult2 === 3) if (localValue.rules === 790) localValue.intercept(1 / 0, (localValue) => localValue.d >= 10);
				else for (let hitDifference = localValue.hazards.length - 1; hitDifference >= 0; hitDifference--) localValue.hazards[hitDifference].d < 10 && localValue.hazards.splice(hitDifference, 1);
			}
			localValue.skill("response") && localValue.charge(localValue.skill("response") * 24);
			localValue2 && localValue.skill("riposte") && this.fork(localValue.x, 14, 5, this.punch(localValue) * 27 * localValue.skill("riposte"), colorDark);
			localValue3 && !this.reserve && localValue.skill("laststand") && (this.reserve = true, localValue.recruit(localValue.skill("laststand") * 4));
		}
		kill(kill, kill2, kill3) {
			kill.round > 10 && kill.kills % 24 === 0 && kill.focus === "life" && kill.heal(Math.ceil(kill.maxHP * .014));
			kill.hiddenGear & 4 && kill.kills % 50 === 0 && this.zone("fall", kill2, kill3, 3.44, this.punch(kill) * 47, colorLight, .08);
			kill.skill("tempo") && kill.kills % 20 === 0 && (kill.overdrive = math12(kill.overdrive, 1.25 + .25 * kill.skill("tempo")));
			kill.skill("feast") && kill.kills % 80 === 0 && kill.heal(8 * kill.skill("feast"));
			kill.skill("sap") && kill.kills % 30 === 0 && kill.heal(4 * kill.skill("sap"));
			kill.skill("flare") && kill.kills % 35 === 0 && this.zone("fall", kill2, kill3, 3.73, this.punch(kill) * 40 * kill.skill("flare"), colorWarm, .085);
		}
		smash(smash, smash2, smash3, smash4) {
			Math.abs(smash.x - this.lastImpact) > 1.18 && (this.special(smash, "mech", smash2), this.lastImpact = smash.x);
			let count = chosenHelper7(smash, "mech");
			if (count >= 2 && smash.stats.mech % 2 === 0) {
				let smashChosenValue = smash.stats.mech % 4 ? 1 : -1;
				this.line("rush", smash.x + smashChosenValue * 1.23, 2.52, smash2.x, smash2.d + 1.2, .86, smash4 * .37, sectorPalette[count]);
				count >= 3 && this.zone("quake", smash2.x, smash2.d + 2.8, 3.18, smash4 * .42, sectorPalette[count], .18);
				count >= 4 && this.line("rush", smash.x - smashChosenValue * 1.23, 2.52, smash2.x, smash2.d + 2, .99, smash4 * .36, sectorPalette[count], .09);
				count >= 5 && this.zone("vortex", smash2.x, smash2.d, 3.52, smash4 * .27, sectorPalette[count], .23, .78, 2);
			}
			let skillResult = smash.skill("piston");
			if (skillResult) {
				let smashTotal = smash4 * .68 + this.core(smash) * 23;
				if (this.line("rush", smash.x - .94, 2, smash2.x, smash2.d + 2, 1.4, smashTotal, colorDark), skillResult >= 2 && this.line("rush", smash.x + .94, 2, smash2.x, smash2.d + 4, 1.5, smashTotal, colorWarm, .1), skillResult === 3) for (let smashNumericValue = 0; smashNumericValue < 3; smashNumericValue++) this.zone("quake", smash2.x, smash2.d + smashNumericValue * 1.6, 2.76, smashTotal * .49, colorWarm, .22 + .12 * smashNumericValue);
			}
			if (smash.skill("impact") && smash.hit(smash2, smash4 * .79 * smash.skill("impact"), false), smash.skill("cryo") && this.zone("frost", smash2.x, smash2.d, smash3, smash4 * .3 * smash.skill("cryo"), colorCool), smash.skill("seismic") && smash.stats.mech % 3 === 0) for (let smashNumericValue = 0; smashNumericValue < 3; smashNumericValue++) this.zone("quake", smash2.x, math12(3, smash2.d + (smashNumericValue - 1) * 3), 2.32, smash4 * .62 * smash.skill("seismic"), colorDark, smashNumericValue * .08);
		}
		pet(entry, state) {
			this.petShots++;
			this.special(entry, "pet", state);
			let index = chosenHelper7(entry, "pet");
			if (index && this.petShots % (index >= 4 ? 4 : 6) === 0) {
				let petPositionResult = entry.petPosition(), xCoord = state.x, distance = state.d, product = this.punch(entry) * (6 + index * 2.7), sectorPalette2 = sectorPalette[index];
				switch (entry.load.pet) {
					case "wolf":
						this.line("rush", petPositionResult.x, petPositionResult.d, xCoord, distance + 2, .97, product, sectorPalette2);
						break;
					case "dragon":
						this.zone("flame", xCoord, distance, 2.67, product * .48, colorLight, 0, .78, 2);
						break;
					case "warden":
						this.line("wall", xCoord - 3, distance, xCoord + 3, distance, 1.21, product, colorCool);
						break;
					case "titan":
						this.zone("quake", xCoord, distance + 2, 3.22, product, colorDark, .13);
						break;
					case "chopper":
						this.line("sweep", -5.56, distance, 5.56, distance, .93, product, colorMid);
						break;
					case "wisp":
						this.line("bolt", petPositionResult.x, petPositionResult.d, xCoord, distance + 2, .81, product, colorCool);
						break;
				}
				index >= 2 && this.line("bolt", petPositionResult.x, petPositionResult.d, xCoord, distance, .67, product * .58, sectorPalette2, .08);
				index >= 3 && this.wing(xCoord, distance, product * .42, sectorPalette2, entry.load.pet === "wolf" ? "rush" : "ray", .18);
				index >= 5 && this.zone("storm", xCoord, distance, 3.6, product * .35, sectorPalette2, .33, .62, 3);
			}
			let skillResult = entry.skill("hatch");
			if (skillResult && this.petShots % (7 - skillResult) === 0 && (this.fork(entry.x, state.d, 3, this.core(entry) * 16, colorLight), skillResult >= 2 && this.wing(state.x, state.d, this.core(entry) * 23, colorLight, "bolt"), skillResult === 3)) for (let item of [
				-3.5,
				0,
				3.5
			]) this.zone("flame", state.x + item, state.d, 2.4, this.core(entry) * 8, colorLight, .2, .88, 3);
			let punchResult = this.punch(entry);
			entry.skill("brood") && this.petShots % 5 === 0 && this.fork(state.x, state.d, 3, punchResult * 14 * entry.skill("brood"), colorLight);
			entry.skill("tundra") && this.petShots % 4 === 0 && this.zone("frost", state.x, state.d, 3, punchResult * 8 * entry.skill("tundra"), colorCool, 0, .79, 2);
		}
		side(side, side2) {
			side2 && this.special(side, "side", side2);
			let side3 = side.stats.side, sideFallbackValue = side2?.x ?? side.x, sideFallbackValue2 = side2?.d ?? 12, punchResult = this.punch(side), options = chosenHelper7(side, "side");
			if (options && side2 && side3 % (options >= 4 ? 5 : 7) === 0) {
				let sideProduct = punchResult * (4 + options * 2);
				for (let sidesLR2 of sidesLR) this.line("ray", side.x + sidesLR2 * 1.9, 2.7, sideFallbackValue - sidesLR2 * 1.64, sideFallbackValue2 + 2, .64, sideProduct * .56, sectorPalette[options]);
				options >= 3 && this.zone("moon", sideFallbackValue, sideFallbackValue2, 2.3, sideProduct * .32, sectorPalette[options], .1, .72, 3);
				options >= 5 && this.line("sweep", -5, sideFallbackValue2, 5, sideFallbackValue2, 1.1, sideProduct * .7, sectorPalette[options], .38);
			}
			let skillResult = side.skill("eclipse"), skillResult2 = side.skill("auger");
			if (side2 && skillResult && side3 % (6 - skillResult) === 0) {
				for (let sideNumericValue = 0; sideNumericValue < skillResult; sideNumericValue++) this.zone("moon", sideFallbackValue + (sideNumericValue - (skillResult - 1) / 2) * 3, sideFallbackValue2, 2.49, this.core(side) * 8, colorWarm, sideNumericValue * .066, .57, 3);
				skillResult === 3 && this.line("sweep", -6, sideFallbackValue2, 6, sideFallbackValue2, 1.2, this.core(side) * 14, colorWarm, .34);
			}
			if (side2 && skillResult2 && side3 % (7 - skillResult2) === 0) {
				for (let sidesLR2 of sidesLR) this.line("ray", side.x + sidesLR2 * 1.8, 2, sideFallbackValue - sidesLR2 * 2, 26, .97, this.core(side) * 21, colorDark);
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
			if (support.skill("phoenix")) for (let sidesLR2 of sidesLR) this.zone("flame", 3 * sidesLR2, 11, 4.22, punchResult * 14 * support.skill("phoenix"), colorLight, .24, .94, 3);
			!this.medical && support.skill("medevac") && (this.medical = true, support.heal(14 * support.skill("medevac")));
		}
		evolve(evolve, evolve2, evolve3) {
			let level = evolve.levels[evolve2], evolveFallbackValue = evolve.forms[evolve2] || 1, evolveConditionFlag = level >= 8;
			this.weight = evolveConditionFlag ? 2 : 1;
			let evolveChosenValue = evolve2 === "life" ? Math.sqrt(evolve.maxHP / 150) : 1, evolve3XCoord = evolve3.x, evolve3Distance = evolve3.d, evolveProduct = evolve.mastery.strength[evolve2] * ((21 + level * 6) * this.punch(evolve) + (evolve2 === "life" ? evolveChosenValue * 25 + level * 8 : evolve2 === "gun" || evolve2 === "troop" ? 0 : level * 1.22) * this.core(evolve)), colorValue = handler9(evolve.forms, evolve2)?.color, evolveChosenValue2 = colorValue ? parseInt(colorValue.slice(1), 16) : [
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
					for (let sidesLR2 of sidesLR) this.zone("moon", evolve3XCoord + sidesLR2 * 1.4, evolve3Distance, 2.2, evolveProduct * .36, evolveChosenValue2, 0, .76, 3);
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
						for (let evolveChosenValue = evolveConditionFlag ? -3 : -1; evolveChosenValue <= (evolveConditionFlag ? 3 : 1); evolveChosenValue++) this.line("ray", evolve.x + evolveChosenValue * .22, 2.75, clamp(evolve3XCoord + evolveChosenValue * 1.94, -6.25, 6.25), evolve3Distance + 3, .61, evolveProduct * .96, evolveChosenValue2, .03 * math13(evolveChosenValue));
						evolveConditionFlag && this.line("sweep", -6, evolve3Distance, 6, evolve3Distance, 1.53, evolveProduct, evolveChosenValue2, .17);
					} else for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 5 : 2); evolveNumericValue++) {
						let clampedValue = clamp(evolve3XCoord + Math.sin(evolveNumericValue * 2.6) * 3.4, -5.5, 5.5), measure = math12(4, evolve3Distance - evolveNumericValue * 1.58);
						this.zone("fall", clampedValue, measure, 2.7, evolveProduct, evolveChosenValue2, .096 * evolveNumericValue);
						evolveConditionFlag && this.zone("flame", clampedValue, measure, 2.7, evolveProduct * .22, colorLight, .1 + evolveNumericValue * .096, .94, 3);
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
						for (let sidesLR2 of sidesLR) this.zone("vortex", 3 * sidesLR2, evolve3Distance, 3.73, evolveProduct * .6, evolveChosenValue2, 0, 1.47, 5);
					} else this.zone("vortex", evolve3XCoord, evolve3Distance, 4.15, evolveProduct * .5, evolveChosenValue2, 0, 1.28, 4);
					break;
				case "pet":
					if (evolveFallbackValue === 1) this.fork(clamp(evolve.x - 2, -5, 5), evolve3Distance, 3, evolveProduct, colorLight), evolveConditionFlag && (this.fork(clamp(evolve.x + 2, -5, 5), evolve3Distance, 3, evolveProduct, colorWarm, .15), this.zone("flame", evolve3XCoord, evolve3Distance, 3.26, evolveProduct * .54, evolveChosenValue2, .14, 1, 4));
					else if (this.wing(evolve3XCoord, evolve3Distance, evolveProduct, evolveChosenValue2), evolveConditionFlag) {
						for (let sidesLR2 of sidesLR) this.line("rush", evolve3XCoord, evolve3Distance, 4.8 * sidesLR2, evolve3Distance + 6, 1.26, evolveProduct, evolveChosenValue2, .19);
						this.zone("quake", evolve3XCoord, evolve3Distance + 3, 3.66, evolveProduct, evolveChosenValue2, .26);
					}
					break;
				case "side":
					if (evolveFallbackValue === 1) {
						if (this.zone("moon", evolve3XCoord, evolve3Distance, 3.46, evolveProduct * .55, evolveChosenValue2, 0, 1.14, 4), evolveConditionFlag) for (let sidesLR2 of sidesLR) this.zone("vortex", clamp(evolve3XCoord + 3.28 * sidesLR2, -5.5, 5.5), evolve3Distance, 2.93, evolveProduct * .53, evolveChosenValue2, .14, .95, 3);
					} else this.wing(evolve3XCoord, evolve3Distance, evolveProduct, evolveChosenValue2, "ray"), evolveConditionFlag && (this.wing(evolve3XCoord, evolve3Distance + 3, evolveProduct, evolveChosenValue2, "ray", .18), this.line("ray", evolve3XCoord, 3, evolve3XCoord, 28, .94, evolveProduct, 16767045, .26));
					break;
				case "support":
					if (evolveFallbackValue === 1) for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 7 : 3); evolveNumericValue++) {
						let evolveChosenValue = evolveNumericValue ? 4.52 * Math.sin(evolveNumericValue * 1.98) : 0;
						this.zone("fall", clamp(evolve3XCoord + evolveChosenValue, -5.6, 5.6), math12(4, evolve3Distance + Math.sin(evolveNumericValue * 2.51) * 3.5), 2.55, evolveProduct, evolveChosenValue2, evolveNumericValue * .084);
					}
					else for (let evolveNumericValue = 0; evolveNumericValue < (evolveConditionFlag ? 3 : 1); evolveNumericValue++) {
						let evolveTotal = evolve3Distance + evolveNumericValue * 2.8;
						this.line("sweep", -6.23, evolveTotal, 6.23, evolveTotal, 1.82, evolveProduct, evolveChosenValue2, evolveNumericValue * .17);
						evolveConditionFlag && this.zone("storm", evolve3XCoord, evolveTotal, 3.37, evolveProduct * .34, colorDark, evolveNumericValue * .17, .71, 3);
					}
					break;
			}
			this.weight = 0;
			evolve.t >= this.noticeUntil && evolve2 === evolve.focus && this.say(evolve, chosenHelper11(evolve.levels, evolve.forms, evolve2), colorValue || "#ffe494", 1.03);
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
					for (let fuseNumericValue = 0; fuseNumericValue < 3; fuseNumericValue++) this.zone("quake", fuse3XCoord, math12(4, fuse3Distance + (fuseNumericValue - 1) * 3.2), 2.62, fuseProduct, colorDark, .08 * fuseNumericValue);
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
					this.zone("fall", fuse3XCoord, math12(4, fuse3Distance - 2), 3.1, fuseProduct * 1.34, colorLight, .28);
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
					for (let sidesLR2 of sidesLR) this.zone("fall", fuse3XCoord + sidesLR2 * 2, fuse3Distance, 3.18, 1.22 * fuseProduct, parseIntResult, sidesLR2 > 0 ? .21 : 0);
					fuse.recruit(2);
					break;
				case "frost":
					this.line("rush", fuse.x, 3, fuse3XCoord, fuse3Distance, 1.22, fuseProduct, colorMid);
					this.zone("frost", fuse3XCoord, fuse3Distance, 4, fuseProduct * .65, parseIntResult, .118, .91, 4);
					break;
				case "forgebeam":
					this.zone("flame", fuse3XCoord, fuse3Distance, 2.96, fuseProduct * .52, colorLight, 0, 1.17, 4);
					for (let sidesLR2 of sidesLR) this.line("ray", fuse3XCoord + sidesLR2 * .84, 3, fuse3XCoord + sidesLR2 * .84, 25, .95, fuseProduct, parseIntResult, .13);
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
					for (let sidesLR2 of sidesLR) this.zone("vortex", 4 * sidesLR2, fuse3Distance, 3.24, fuseProduct * .64, colorDark, .12, .87, 3);
					break;
			}
			this.weight = 0;
			this.say(fuse, "连携 · " + fuse2.name, fuse2.color, 1.59);
			fuse.fx("fusion", fuse.x, 2, 1, 1, parseIntResult, fuse2.name);
		}
	};
	var items31 = [
		"铁壁督军",
		"裂巢母舰",
		"双子猎手",
		"补给空投",
		"装甲车队",
		"蜂群突袭",
		"补给接力"
	], numericValue2 = .48, numericValue6 = .5, numericValue3 = 1.53;
	function items2Helper(timeValue, numericValue4, numericValue, index, items, count) {
		let items2 = [];
		if (numericValue4 < 6) return items2;
		let seededRngResult = seededRng(timeValue ^ Math.imul(392407, numericValue4)), conditionFlag = index.mode === "reward", fallbackValue5 = index.mode === "surge" || index.mode === "summit", chosenValue7 = numericValue4 < 9 ? 0 : numericValue4 < 13 ? 1 : numericValue4 < 20 ? 2 : numericValue4 < 32 ? 3 : 4, items3 = [];
		for (let numericValue = 1; numericValue < items.length - 1; numericValue++) items[numericValue + 1].time - items[numericValue].time > 8 && items3.push(numericValue);
		let computedValue2 = Math.min(items3.length, numericValue4 === 6 ? 3 : numericValue4 < 9 ? 4 : 5 + Math.min(3, chosenValue7 - 1) + Number(fallbackValue5)), flagValue = false, computedValue3 = Math.floor(seededRngResult() * 3), chosenValue3 = seededRngResult() < .5 ? 1 : -1;
		for (let numericValue = 0; numericValue < computedValue2; numericValue++) {
			let computedValue = Math.min(items3.length - 1, Math.floor((numericValue + .33 + seededRngResult() * .35) * items3.length / computedValue2)), total = items[items3[computedValue]].time + 2.26, chosenValue = numericValue % 2 === 0 ? (computedValue3 + Math.floor(numericValue / 2) * chosenValue3 + 9) % 3 : 3 + (numericValue4 + computedValue3 + Math.floor(numericValue / 2)) % 3;
			numericValue4 === 6 && (chosenValue = [
				0,
				3,
				4
			][numericValue]);
			numericValue4 === 7 && (chosenValue = [
				5,
				1,
				4,
				2
			][numericValue]);
			conditionFlag && (numericValue === 1 || numericValue === computedValue2 - 1) && (chosenValue = 3);
			numericValue4 >= 21 && chosenValue === 3 && !flagValue && (chosenValue = 6, flagValue = true);
			let product = (seededRngResult() < .5 ? -1 : 1) * (chosenValue === 3 || chosenValue === 6 ? 3.7 : 3.15), chosenValue2 = chosenValue === 6 ? numericValue4 >= 32 ? 2 : 1 : 0;
			items2.push({
				time: total,
				kind: chosenValue,
				x: product,
				left: chosenValue2,
				end: total + (chosenValue === 3 ? 4.62 : chosenValue === 6 ? 6.14 - 2.25 * chosenValue2 : 6.14)
			});
		}
		if (numericValue4 >= 15) {
			let items = items2.filter((item) => item.kind !== 6), seededRngResult = seededRng(timeValue ^ Math.imul(8641, numericValue4)), localValue = items2.filter((item) => item.kind < 3).length, numericValue = 0;
			for (let difference = items.length - 1; difference >= 0 && numericValue < 4; difference--) {
				let computedValue = Math.floor(seededRngResult() * (difference + 1)), item = items[computedValue];
				if (items[computedValue] = items[difference], item.kind < 3) {
					if (localValue <= 2) continue;
					localValue--;
				}
				item.offer = numericValue++;
			}
		}
		let numericValue5 = 0, constantValue = 0;
		for (let numericValue3 = 0; numericValue3 < items.length - 1; numericValue3++) {
			let time = items[numericValue3].time, difference = items[numericValue3 + 1].time - time, chosenValue2 = items2[constantValue]?.time === time + 2.26 ? items2[constantValue++] : undefined, ratio = numericValue3 / (items.length - 1), product3 = numericValue * index.unit * (30 + 55 * ratio) * (1 + .15 * chosenValue7);
			for (let numericValue = 0; numericValue < (difference > 8 ? 2 : 1); numericValue++, numericValue5++) {
				let total = time + numericValue * 5.91, chosenValue6 = seededRngResult() < .5 ? -1 : 1, remainder = (numericValue5 + numericValue4 + computedValue3) % 4, chosenValue = numericValue4 >= 9 ? 3 : 2;
				for (let numericValue2 = 0; numericValue2 < chosenValue; numericValue2++) {
					let total3 = total + [
						1.36,
						2.79,
						4.47
					][numericValue2] + seededRngResult() * .15, fallbackValue = chosenValue2 && total3 > chosenValue2.time - .4 && total3 < chosenValue2.end - .12, fallbackValue2 = fallbackValue && numericValue4 >= 18 && chosenValue2.kind < 3 && numericValue2 !== 1, fallbackValue3 = fallbackValue && (chosenValue2.kind === 4 || chosenValue2.kind === 5) || fallbackValue2, total4 = 3 + Math.floor(chosenValue7 * .64) + Number(fallbackValue5) + Number(conditionFlag) + +!!fallbackValue3 * 3, fallbackValue4 = numericValue2 === 1 && (fallbackValue3 || numericValue5 % (conditionFlag ? 4 : fallbackValue5 ? 2 : 3) === 0), chosenValue5 = fallbackValue3 ? chosenValue2.kind === 5 || fallbackValue2 && numericValue === 0 ? 3 : 1 : remainder;
					for (let numericValue = 0; numericValue < total4; numericValue++) {
						let ratio = numericValue / (total4 - 1), product = chosenValue6 * (numericValue2 % 2 ? -1 : 1), chosenValue = chosenValue5 === 0 ? (ratio - .5) * 9.6 : chosenValue5 === 1 ? product * (2.65 + (ratio - .5) * 4.55) : chosenValue5 === 2 ? (numericValue % 2 ? 1 : -1) * (4.88 - ratio * 3.1) : product * (4.5 - ratio * 8.6), fallbackValue = fallbackValue4 && numericValue === total4 >> 1, total = 18.8 + Math.abs(.5 - ratio) * 4.7 + 1.3 * (numericValue % 2), product2 = ratio * (chosenValue7 >= 2 ? .89 : .7), total2 = total3 + product2, difference = items[numericValue3 + 1].time - total2 - numericValue6, chosenValue2 = fallbackValue ? 6.6 : 8.8 + seededRngResult() * 2.6;
						difference > 0 && difference * chosenValue2 > total - 14.1 && difference * chosenValue2 < total + 6.1 && (chosenValue2 = (total - 14.1) / difference);
						let chosenValue3 = fallbackValue ? "elite" : chosenValue5 === 3 ? "drone" : chosenValue5 === 2 ? "skitter" : chosenValue5 === 1 && numericValue % 2 ? "tank" : "grunt", chosenValue4 = fallbackValue ? [
							1,
							3,
							5,
							6,
							7
						][(numericValue5 + computedValue3) % 5] : chosenValue3 === "drone" ? 10 : chosenValue3 === "skitter" ? 8 : chosenValue3 === "tank" ? 9 : 0, fallbackValue2 = !conditionFlag && numericValue === total4 >> 1 && (!!fallbackValue3 || fallbackValue || chosenValue7 >= 2 && numericValue2 === 0 && numericValue5 % 3 === 1);
						count.push({
							kind: chosenValue3,
							t: total2,
							d: total,
							speed: chosenValue2,
							x: clamp(chosenValue, -5.33, 5.33),
							hp: Math.ceil(product3 * (fallbackValue ? 18 : chosenValue3 === "tank" ? 3.3 : 1.55)),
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
		return items2;
	}
	var GameClass8 = class {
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
		insert(insert, insert2, insert3) {
			if (insert.hp <= 0 || insert.kind === "block" || insert.officer && insert.mark < numericValue2 || insert.d < -.31 || insert.d - insert.r - .201 > insert3) return;
			let insertTotal = insert.r + .201, insertComputedValue = insert.x - insertTotal + 11 | 0, insertComputedValue2 = insert.x + insertTotal + 11 | 0, insertComputedValue3 = Math.max(0, insert.d - insertTotal + 3 | 0), insertComputedValue4 = Math.min(51, insert.d + insertTotal + 4 | 0);
			this.closest = Math.min(this.closest, insert.d - insertTotal);
			this.high = Math.max(this.high, insert.d + insertTotal + 1);
			for (let height = insertComputedValue3; height <= insertComputedValue4; height++) for (let factor = insertComputedValue; factor <= insertComputedValue2; factor++) {
				let counterValue = ++this.active, insertTotal = (height << 5) + factor;
				if (counterValue >= this.links.length) {
					let uint16Array = new Uint16Array(counterValue * 2), int32Array = new Int32Array(counterValue * 2);
					uint16Array.set(this.index);
					int32Array.set(this.links);
					this.links = int32Array;
					this.index = uint16Array;
				}
				this.index[counterValue] = insert2;
				this.links[counterValue] = this.first[insertTotal];
				this.first[insertTotal] = counterValue;
			}
		}
		rebuild(rebuildItems, rebuild, rebuild2, rebuild3) {
			this.first.fill(0);
			this.active = 0;
			this.seeking = 0;
			this.closest = 1 / 0;
			this.high = -1 / 0;
			this.last = -1 / 0;
			rebuild && this.insert(rebuild, rebuildItems.length, rebuild2 + 1.08);
			for (let rebuildDifference = rebuildItems.length - 1; rebuildDifference >= 0; rebuildDifference--) this.insert(rebuildItems[rebuildDifference], rebuildDifference, rebuild2 + 1.08);
			for (let rebuildConstantValue = 0; rebuildConstantValue < rebuildItems.length; rebuildConstantValue++) {
				let rebuildItem = rebuildItems[rebuildConstantValue];
				if (rebuildItem.hp <= 0 || rebuildItem.kind === "block" || rebuildItem.officer && rebuildItem.mark < numericValue2 || rebuildItem.d > rebuild2 + 1.72) continue;
				let counterValue = this.seeking++;
				this.targets[counterValue] = rebuildItem;
				this.last = Math.max(this.last, rebuildItem.d);
				this.priority[counterValue] = (rebuildItem.kind === "node" ? 4 : rebuildItem.elite ? 1 : 0) + (rebuild3 && rebuildItem.elite ? 4 : 0);
			}
		}
		firstHit(firstHit, firstHit2) {
			return this.first[((firstHit2 + 3 | 0) << 5) + (firstHit + 11 | 0)];
		}
		next(next) {
			return this.links[next];
		}
		id(entry) {
			return this.index[entry];
		}
		seek(seek, seek2, seek3) {
			let seekDifference2 = seek2 - .32, count, seekRatio = 1 / 0;
			if (seekDifference2 <= this.last) for (let seekConstantValue = 0; seekConstantValue < this.seeking; seekConstantValue++) {
				let target = this.targets[seekConstantValue];
				if (target.d < seekDifference2 || target.hp <= 0) continue;
				let seekComputedValue = Math.abs(seek - target.x);
				if (seekComputedValue > 10 + target.r) continue;
				let seekDifference = seekComputedValue * 1.52 + target.d * .48 - this.priority[seekConstantValue];
				seekDifference < seekRatio && (seekRatio = seekDifference, count = target);
			}
			return seek3 && seek3.d >= seek2 && (!count || count.d > seek3.d) && Math.abs(seek - seek3.x) < 10 + seek3.r ? seek3 : count;
		}
	};
	var numericValue5 = 4.5, numericValue7 = 1, numericValue8 = 3, GameClass9 = class {
		constructor(entry, state) {
			this.sign = entry;
			this.name = state;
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
		reset(reset, reset2) {
			this.hold = this.until = this.defeated = this.pressure = 0;
			this.flashUntil = reset + 1.35;
			this.message = reset2;
		}
	}, GameClass10 = class {
		constructor(numericValue) {
			this.sides = [new GameClass9(-1, "左"), new GameClass9(1, "右")];
			this.count = 0;
			this.rewards = 0;
			this.boostUntil = 0;
			this.quota = numericValue === 1 ? 30 : numericValue < 4 ? 60 : numericValue < 7 ? 90 : 120;
			this.limit = 10 + Math.min(12, Math.floor((numericValue - 1) / 2) * 3);
		}
		side(side) {
			return this.sides[side < 0 ? 0 : 1];
		}
		kill(kill, kill2, kill3) {
			let sideResult = this.side(kill);
			return sideResult.active ? sideResult.defeated += kill2 ? 3 : 1 : (sideResult.pressure = Math.max(0, sideResult.pressure - (kill2 ? 3 : 1)), sideResult.pressure === 0 && (sideResult.streak = 0)), ++this.count < this.quota ? false : (this.count = 0, this.rewards++, this.boostUntil = kill3 + 1.6, true);
		}
		leak(leak, leak2, leak3) {
			let sideResult = this.side(leak);
			return sideResult.active || (sideResult.pressure = Math.min(this.limit, sideResult.pressure + (leak2 ? 3 : 1)), sideResult.pressure < this.limit) ? false : (sideResult.until = leak3 + numericValue5, sideResult.hold = sideResult.defeated = 0, sideResult.flashUntil = 0, true);
		}
		tick(tick, tick2, tick3) {
			if (!tick.active) return 0;
			if (tick2 * tick.sign >= .6 && (tick.hold += simStep), tick.hold >= numericValue7 - 1e-8 || tick.defeated >= numericValue8) return tick.reset(tick3, "守住"), tick.streak = 0, 1;
			if (tick3 >= tick.until) {
				let tickTotal = 3 + 4 * tick.streak;
				return tick.reset(tick3, "失守"), tick.streak = Math.min(tick.streak + 1, 2), tick.pressure = Math.ceil(this.limit * .5), -tickTotal;
			}
			return 0;
		}
	};
