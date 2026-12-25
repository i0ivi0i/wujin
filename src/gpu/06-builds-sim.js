	/* ===== 模块 gpu/06-builds-sim.js：构筑/天赋与模拟衔接 ===== */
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
	var items128 = [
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
	], handler93 = (numericValue22) => numericValue22 >= 6 ? 3 : numericValue22 >= 3 ? 2 : 1, handler94 = (numericValue22) => 1 + .68 * (numericValue22 - 1) / (numericValue22 + 4);
	function items68Helper3(index) {
		let items68 = [];
		for (let item of items128) {
			let gearRankResult = gearRank(index, item.a), gearRankResult2 = gearRank(index, item.b);
			if (!gearRankResult || !gearRankResult2) continue;
			let difference = gearRankResult + gearRankResult2 - 1;
			items68.push({
				recipe: item,
				rank: difference,
				tier: handler93(difference)
			});
		}
		return items68;
	}
	var handler95 = (index, entry) => entry === index.a || entry === index.b;
	function chosenHelper71(index, entry) {
		if (index.revision < 797 || entry.slot !== "ammo" && entry.slot !== "gun" || entry.slot === "gun" && !index.gunChosen) return;
		let gearRankResult2 = gearRank(index, entry.id), count, numericValue22 = 0;
		for (let item of items128) {
			if (!handler95(item, entry.id)) continue;
			let gearRankResult = gearRank(index, item.a === entry.id ? item.b : item.a);
			if (gearRankResult) {
				if (!gearRankResult2) return "合成 · " + item.name;
				if (handler93(gearRankResult2 + gearRankResult) !== handler93(gearRankResult2 + gearRankResult - 1)) {
					count = item;
					numericValue22 = handler93(gearRankResult2 + gearRankResult);
					break;
				}
			}
		}
		return count ? count.name + " → " + numericValue22 + " 阶" : undefined;
	}
	var GameClass49 = class {
		constructor() {
			this.active = [];
			this.index = 0;
			this.ready = 0;
		}
		refresh(refresh, refresh2) {
			if (refresh.revision < 797) return;
			let localValue15 = this.active.length, refreshState = this.active[this.index]?.recipe;
			this.active = items68Helper3(refresh);
			this.index = Math.max(0, this.active.findIndex((active) => active.recipe === refreshState));
			refresh2 && this.active.length > localValue15 && (this.index = Math.max(0, this.active.findIndex((active) => handler95(active.recipe, refresh2))), this.ready = Math.min(this.ready, refresh.elapsed + .22));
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
			let strikeProduct = strike.damage * handler94(activeValue3) * (activeValue.bonus === "power" ? 1.8 : 1.18) * Math.sqrt(strike4.rounds), strikeItems2 = [], strikeHandler = (strike, strike2 = 1) => {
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
					let keyIndex = strikeHandler2(strikeConstantValue);
					if (!keyIndex || keyIndex.hp <= 0 || keyIndex.kind === "block" || keyIndex.d <= 0 || strikeItems2.includes(keyIndex) || keyIndex === strike) continue;
					let strikeTotal = (strike.x - keyIndex.x) ** 2 + (strike.d - keyIndex.d) ** 2;
					strikeTotal < strikeProduct && (strikeProduct = strikeTotal, strikeValue = keyIndex);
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
				let strikeValue = strike5;
				for (let strikeNumericValue = 0; strikeNumericValue < activeValue2 + 2; strikeNumericValue++) {
					let width = strikeHandler3(strikeValue, 5.2 + activeValue2 * .86, 1 - .08 * strikeNumericValue);
					if (!width) break;
					activeValue.shape === "relay" ? strikeValue = width : activeValue.bonus === "arc" && strikeHandler3(width, 3.6, .55);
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
	var dataObject45 = {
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
		return "field" in slotGroup2 ? dataObject45[slotGroup2.field] : slotGroup2.slot === "ammo" ? "gun" : slotGroup2.slot === "suit" ? "mech" : slotGroup2.slot;
	}
	function pickModule(module2, module, callback) {
		let moduleHandler = (moduleItems) => moduleItems[Math.floor(callback() * moduleItems.length)], moduleHandler2 = (module) => {
			let load = module2.load[module], moduleChosenValue = module === "gun" ? module2.revision >= 796 ? [load, ...module2.modules.map((module) => module.id)] : [load] : module2.lineup(module), moduleItems = slotCatalog[module].filter((moduleItem) => !moduleChosenValue.includes(moduleItem.id) && (moduleItem.id !== "sapper" || module2.load.side));
			return moduleChosenValue.length && (!moduleItems.length || callback() < .36) ? moduleById[moduleHandler(moduleChosenValue)] : moduleHandler(moduleItems);
		}, moduleHandler3 = (module) => moduleHandler(module.filter((moduleItem) => !("field" in moduleItem) || moduleItem.field === "men" || (moduleItem.field === "reach" ? module2.engagement < bossCountCap(module2) : module2[moduleItem.field] < statCapFor(module2, moduleItem.field))));
		return module === "troop" ? module2.soldiers ? moduleHandler3([
			makeEffect("men", "+", 4),
			makeEffect("men", module2.soldiers < 14 ? "×" : "+", module2.soldiers < 14 ? 2 : 6),
			makeEffect("squadPower", "+", 35),
			makeEffect("squadRounds", "+", 1),
			makeEffect("squadRank", "+", 1),
			moduleHandler2("troop")
		]) : makeEffect("men", "+", 3 + Math.floor(callback() * 3)) : module === "life" ? module2.hp < module2.maxHP * .8 && callback() < .51 ? makeEffect("hp", "+", Math.min(module2.maxHP - module2.hp, 34)) : makeEffect("maxHP", "+", Math.max(4, Math.round(moduleHandler([
			18,
			22,
			26
		]) / (1 + Math.max(0, module2.maxHP - 450) / 750)))) : module === "gun" && module2.engagement < bossCountCap(module2) && callback() < .062 ? makeEffect("reach", "+", 3) : module === "gun" ? moduleHandler3([
			makeEffect("rounds", "+", 1),
			makeEffect("force", "+", 25),
			...module2.rules === 790 ? [] : [makeEffect("force", "+", 30)],
			makeEffect("rate", "+", 22),
			makeEffect("reach", "+", 3),
			makeEffect("effect", "+", 1),
			moduleHandler2("gun"),
			moduleHandler2("ammo")
		]) : module === "mech" ? module2.load.suit ? moduleHandler3([
			makeEffect("shell", "+", 1),
			makeEffect("armor", "+", 2),
			moduleHandler2("suit")
		]) : moduleHandler2("suit") : module === "pet" ? module2.load.pet && callback() < .5 ? makeEffect("companion", "+", 1) : moduleHandler2("pet") : module === "side" ? module2.load.side && callback() < .5 ? makeEffect("mount", "+", 1) : moduleHandler2("side") : makeEffect("supply", "+", 1);
	}
	function chosenHelper72(index) {
		let passed = index.passed, seededRngResult = seededRng(index.seed ^ Math.imul(index.round, 62071) ^ Math.imul(passed + 1, 37561)), marks = index.marks, trail = index.trail;
		if (index.round === 1 && passed === 0) return [makeEffect("men", "+", 3), makeEffect("rounds", "+", 1)];
		if (index.round === 1 && passed === 1) return [makeEffect("rate", "+", 22), index.soldiers ? makeEffect("men", "×", 2) : makeEffect("maxHP", "+", 24)];
		if (index.round === 1 && passed === 2) return [makeEffect("maxHP", "+", 22), index.soldiers ? makeEffect("squadPower", "+", 40) : makeEffect("force", "+", 30)];
		if (index.round === 1 && passed === 3) return [slotCatalog.gun[1 + Math.floor(seededRngResult() * 4)], index.soldiers ? makeEffect("squadRounds", "+", 1) : makeEffect("reach", "+", 3)];
		if (index.round === 1) {
			let conditionFlag2 = index.soldiers > 0, chosenValue = index.rounds < statCapFor(index, "rounds") ? makeEffect("rounds", "+", 1) : makeEffect("force", "+", 24), chosenValue2 = index.rate < statCapFor(index, "rate") ? makeEffect("rate", "+", 18) : makeEffect("force", "+", 20), chosenValue3 = conditionFlag2 ? makeEffect("squadPower", "+", 30) : makeEffect("men", "+", 4), item2 = [
				[conditionFlag2 ? makeEffect("men", "÷", 2) : index.rounds === 2 ? makeEffect("rounds", "÷", 2) : makeEffect("force", "−", 24), makeEffect("maxHP", "+", 22)],
				[chosenValue3, chosenValue2],
				[chosenValue, makeEffect("men", "+", 5)],
				[makeEffect("armor", "+", 1), makeEffect("force", "+", 24)],
				[conditionFlag2 && index.soldiers < 16 ? makeEffect("men", "×", 2) : chosenValue3, makeEffect("reach", "+", 3)],
				[makeEffect("maxHP", "+", 20), chosenValue2],
				[makeEffect("force", "−", 28), conditionFlag2 ? makeEffect("squadRank", "+", 1) : makeEffect("armor", "+", 1)],
				[chosenValue, chosenValue3],
				[makeEffect("men", "+", 6), makeEffect("force", "+", 26)],
				[makeEffect("armor", "+", 1), index.hp < index.maxHP ? makeEffect("hp", "+", 32) : makeEffect("maxHP", "+", 20)],
				[conditionFlag2 ? makeEffect("squadRounds", "+", 1) : makeEffect("men", "+", 4), chosenValue2],
				[makeEffect("force", "+", 30), makeEffect("maxHP", "+", 18)]
			][passed - 4];
			if (item2) {
				for (let numericValue22 = 0; numericValue22 < 2; numericValue22++) {
					let item = item2[numericValue22];
					"field" in item && item.field === "armor" && index.armor >= statCaps.armor && (item2[numericValue22] = makeEffect("rate", "+", 20));
				}
				return seededRngResult() < .5 ? item2 : [item2[1], item2[0]];
			}
		}
		if (index.round === 2 && passed < 3) {
			let items68 = [
				[index.load.pet ? makeEffect("companion", "+", 1) : moduleById.wolf, index.load.side ? makeEffect("mount", "+", 1) : moduleById.orbit],
				[index.load.suit ? makeEffect("shell", "+", 1) : moduleById.plate, makeEffect("supply", "+", 1)],
				[moduleById.fire, moduleById.ice]
			], distance = chosenHelper64(marks);
			distance && passed < 2 && !items68[passed].some((item) => slotGroup(item) === distance) && (items68[passed][1] = pickModule(index, distance, seededRngResult));
			let [items682, items683] = items68[passed];
			return seededRngResult() < .5 ? [items682, items683] : [items683, items682];
		}
		if (index.round === 5) {
			let fallbackValue = index.assaultLine || index.lastPick || textValue13Helper(index.marks), items68 = buildSlots.filter((buildSlot) => buildSlot !== fallbackValue), items682 = items68[Math.floor(seededRngResult() * items68.length)], pickModuleResult = pickModule(index, fallbackValue, seededRngResult), pickModuleResult2 = pickModule(index, items682, seededRngResult);
			return seededRngResult() < .5 ? [pickModuleResult, pickModuleResult2] : [pickModuleResult2, pickModuleResult];
		}
		let mastery = index.mastery, chosenValue = index.round >= 3 && mastery?.rank[mastery.main] && seededRngResult() < .22 ? mastery.main : index.round >= 3 && index.lastPick && seededRngResult() < .23 ? index.lastPick : items68Helper2(seededRngResult, marks, trail, []), pickModuleResult = pickModule(index, chosenValue, seededRngResult), items68 = [chosenValue], chosenValue2 = index.hp < index.maxHP * .38 && chosenValue !== "life" && seededRngResult() < .43 ? "life" : mastery?.sub && chosenValue !== mastery.sub && seededRngResult() < .27 ? mastery.sub : items68Helper2(seededRngResult, marks, trail, items68, seededRngResult() < .47), pickModuleResult2 = pickModule(index, chosenValue2, seededRngResult);
		passed % 6 === 4 && (pickModuleResult = index.soldiers >= 3 ? makeEffect("men", "÷", 2) : index.rounds > 1 && index.rounds <= 3 ? makeEffect("rounds", "÷", 2) : makeEffect("force", "−", 32), slotGroup(pickModuleResult) === slotGroup(pickModuleResult2) && (pickModuleResult2 = pickModule(index, items68Helper2(seededRngResult, marks, trail, [slotGroup(pickModuleResult)]), seededRngResult)));
		let factor = chosenHelper64(marks);
		return factor && slotGroup(pickModuleResult) !== factor && slotGroup(pickModuleResult2) !== factor && (pickModuleResult2 = pickModule(index, factor, seededRngResult)), !index.gunChosen && !marks.troop && ("slot" in pickModuleResult && pickModuleResult.slot === "gun" && slotGroup(pickModuleResult2) === "troop" && (pickModuleResult2 = makeEffect("maxHP", "+", 20)), "slot" in pickModuleResult2 && pickModuleResult2.slot === "gun" && slotGroup(pickModuleResult) === "troop" && (pickModuleResult = makeEffect("maxHP", "+", 20))), "field" in pickModuleResult && "field" in pickModuleResult2 && pickModuleResult.field === pickModuleResult2.field && !isPenaltyEffect(pickModuleResult) && (pickModuleResult2 = makeEffect("maxHP", "+", 20)), seededRngResult() < .5 ? [pickModuleResult, pickModuleResult2] : [pickModuleResult2, pickModuleResult];
	}
	function textValue13Helper(index) {
		let textValue13 = "gun";
		for (let buildSlot of buildSlots) index[buildSlot] > index[textValue13] && (textValue13 = buildSlot);
		return textValue13;
	}
	var conditionFlag2 = typeof document < "u", chosenValue = conditionFlag2 ? JSON.parse(/*{{CANVAS_STRING:quick}}*/ "") : {}, flagValue3 = false;
	function chosenHelper73(index) {
		if (!chosenValue[index] && !flagValue3 && conditionFlag2 && document.readyState !== "loading") {
			let element2 = document.getElementById("sprites");
			element2 && (function(){try{Object.assign(chosenValue, /*{{CANVAS_DATA:sprites}}*/ {})}catch(localValue15){} flagValue3 = true})();
		}
		return chosenValue[index];
	}
	var dataObject46 = {}, localValue21 = new Set();
	conditionFlag2 && document.addEventListener("DOMContentLoaded", () => {
		for (let item of localValue21) {
			let entry = chosenHelper73(item);
			entry && (dataObject46[item].src = entry, window.__erQueryAll("[data-lazy=\"" + item + "\"]").forEach((item) => {
				item.src = entry;
				item.removeAttribute("data-lazy");
			}));
		}
		localValue21.clear();
	}, { once: true });
	var proxy = new Proxy(dataObject46, { get(index, entry) {
		if (index[entry] || !conditionFlag2) return index[entry];
		let image = new Image();
		return  chosenHelper73(entry) ? image.src = chosenValue[entry] : localValue21.add(entry), index[entry] = image;
	} });
	var numberFormat2 = new Intl.NumberFormat("en-US");
	var textValue20 = "\"Microsoft YaHei\",\"PingFang SC\",\"Noto Sans SC\",system-ui,sans-serif", textValue21 = "BarlowHUD,\"Arial Black\",Impact,sans-serif";
	function chosenHelper74(index, entry) {
		if (index.round < 3 || isPenaltyEffect(entry)) return 0;
		let slotGroupResult = slotGroup(entry);
		return index.mastery.main === slotGroupResult && index.mastery.rank[slotGroupResult] ? 2 : index.mastery.sub === slotGroupResult ? 1 : 0;
	}
	function roundRectPath(roundRectPath2, roundRectPath3, roundRectPath4, roundRectPath5, roundRectPath6, roundRectPath7) {
		roundRectPath2.beginPath();
		roundRectPath2.moveTo(roundRectPath3 + roundRectPath7, roundRectPath4);
		roundRectPath2.lineTo(roundRectPath3 + roundRectPath5 - roundRectPath7, roundRectPath4);
		roundRectPath2.lineTo(roundRectPath3 + roundRectPath5, roundRectPath4 + roundRectPath7);
		roundRectPath2.lineTo(roundRectPath3 + roundRectPath5, roundRectPath4 + roundRectPath6 - roundRectPath7);
		roundRectPath2.lineTo(roundRectPath3 + roundRectPath5 - roundRectPath7, roundRectPath4 + roundRectPath6);
		roundRectPath2.lineTo(roundRectPath3 + roundRectPath7, roundRectPath4 + roundRectPath6);
		roundRectPath2.lineTo(roundRectPath3, roundRectPath4 + roundRectPath6 - roundRectPath7);
		roundRectPath2.lineTo(roundRectPath3, roundRectPath4 + roundRectPath7);
		roundRectPath2.closePath();
	}
	function fallbackHelper10(numericValue22, textValue13) {
		return "field" in textValue13 && textValue13.field === "men" && (textValue13.op === "+" && numericValue22 + textValue13.n > statCaps.men || textValue13.op === "×" && numericValue22 * textValue13.n > statCaps.men);
	}
	function helperFunction113(index, textValue13, timeValue, numericValue22, state, radius, alphaValue, options, colorValue, lengthValue = false, numericValue23 = "", numericValue24 = 0, uCoord) {
		let isPenaltyEffectFlag = isPenaltyEffect(textValue13), conditionFlag2 = "slot" in textValue13, chosenValue3 = isPenaltyEffectFlag ? "#ff3d20" : conditionFlag2 ? handler40(textValue13) : textValue13.field === "hp" || textValue13.field === "maxHP" ? "#8bff86" : timeValue ? "#18fb95" : "#36eaff", chosenValue = isPenaltyEffectFlag ? "#780e17" : conditionFlag2 ? "#091628" : timeValue ? "#06483e" : "#073761", chosenValue2 = isPenaltyEffectFlag ? "#e43922" : conditionFlag2 ? "#203550" : timeValue ? "#068574" : "#1974ac", chosenValue4 = radius && alphaValue ? "#fff394" : chosenValue3;
		index.save();
		index.canvas.width !== 768 && index.scale(index.canvas.width / 768, index.canvas.height / 416);
		index.clearRect(0, 0, 768, 416);
		index.lineJoin = "round";
		index.lineCap = "round";
		let createLinearGradientResult = index.createLinearGradient(0, 22, 0, 415);
		createLinearGradientResult.addColorStop(0, chosenValue2 + "fc");
		createLinearGradientResult.addColorStop(.62, chosenValue + "fa");
		createLinearGradientResult.addColorStop(1, chosenValue + "ed");
		roundRectPath(index, 8, 12, 752, 394, 44);
		index.fillStyle = createLinearGradientResult;
		index.fill();
		index.lineWidth = 16;
		index.strokeStyle = "#052046cb";
		index.stroke();
		index.lineWidth = 9;
		index.strokeStyle = chosenValue4;
		index.stroke();
		index.save();
		window.__erClip(index);
		index.fillStyle = "#ffffff18";
		index.beginPath();
		index.moveTo(0, 0);
		index.lineTo(740, 0);
		index.lineTo(480, 100);
		index.lineTo(40, 285);
		index.lineTo(0, 245);
		index.fill();
		index.fillStyle = "#ffffff10";
		for (let numericValue22 = 0; numericValue22 < 416; numericValue22 += 12) index.fillRect(0, numericValue22, 768, 2);
		let createLinearGradientResult2 = index.createLinearGradient(50, 22, 667, 384);
		createLinearGradientResult2.addColorStop(0, chosenValue4 + "75");
		createLinearGradientResult2.addColorStop(.205, "#fff1");
		createLinearGradientResult2.addColorStop(.3, "#fff0");
		createLinearGradientResult2.addColorStop(1, "#fff0");
		index.fillStyle = createLinearGradientResult2;
		index.fillRect(0, 0, 768, 416);
		for (let numericValue22 = 0; numericValue22 < 2; numericValue22++) {
			index.save();
			numericValue22 && (index.translate(768, 0), index.scale(-1, 1));
			index.fillStyle = "#071d38";
			index.fill(new Path2D("M0 0H303L261 42H66L39 74V286L68 313V416H0Z"));
			index.fillStyle = chosenValue4;
			index.fill(new Path2D("M67 26H269L262 36H73L32 74V157L17 173V78Z"));
			for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) index.fillRect(86 + numericValue22 * 24, 11, 13, 10);
			conditionFlag2 || (index.fillStyle = "#fff3", index.fill(new Path2D("M92 199L139 232 92 265 92 244 110 232 92 220Z")), index.fillStyle = chosenValue4 + "b5", index.fill(new Path2D("M64 210L94 232 64 254Z")));
			index.restore();
		}
		if (numericValue22 > 0 && !state && (index.fillStyle = "#672021", index.fillRect(64, 354, 640, 29), index.fillStyle = "#fff68b", index.fillRect(65, 354, 637 * numericValue22, 29)), index.restore(), isPenaltyEffectFlag && numericValue22 > .035) {
			index.save();
			index.lineWidth = 4;
			index.strokeStyle = "#fff7d1bb";
			index.shadowColor = "#ffdf5a";
			index.shadowBlur = index.canvas.width < 768 ? 0 : 8;
			let items68 = [
				"M128 252L114 205 145 161 141 105 181 43",
				"M120 179L81 141 78 78",
				"M632 84L646 162 617 185 655 238 615 271",
				"M642 210L689 193 740 217",
				"M588 386L620 331 615 268",
				"M33 270L128 252 198 302"
			];
			for (let constantValue17 = 0; constantValue17 < Math.ceil(numericValue22 * 6); constantValue17++) index.stroke(new Path2D(items68[constantValue17]));
			index.restore();
		}
		index.strokeStyle = radius && alphaValue ? "#fff" : "#ffffff91";
		index.lineWidth = 4;
		roundRectPath(index, 23, 22, 722, 370, 39);
		index.stroke();
		for (let item of [45, 723]) index.fillStyle = "#fff", index.fillRect(item - 9, 64, 16, 45), index.fillRect(item - 9, 318, 16, 34), index.fillStyle = chosenValue4, index.fillRect(item - 5, 144, 10, 147);
		let chosenValue5 = conditionFlag2 ? 412 : 336;
		index.fillStyle = "#071832f5";
		roundRectPath(index, 384 - chosenValue5 * .5, 13, chosenValue5, 83, 17);
		index.fill();
		index.strokeStyle = chosenValue4;
		index.lineWidth = 4;
		index.stroke();
		index.textAlign = "center";
		index.textBaseline = "middle";
		function helperFunction47(inputValue, numericValue22, numericValue23, keyIndex = false, inputValue2 = "#fff", inputValue3 = true) {
			inputValue = translate(inputValue);
			index.font = "1000 " + numericValue23 + "px " + (keyIndex ? textValue21 : textValue20);
			let chosenValue = numericValue22 === 56 ? chosenValue5 - 23 : 622;
			index.lineWidth = inputValue3 ? 13 : 6;
			index.strokeStyle = conditionFlag2 ? "#07172c" : "#052444ae";
			index.strokeText(inputValue, 384, numericValue22 + 4, chosenValue);
			keyIndex && (index.fillStyle = "#c9e7ff", index.fillText(inputValue, 384, numericValue22 + 4, chosenValue));
			index.fillStyle = inputValue2;
			index.fillText(inputValue, 384, numericValue22, chosenValue);
			keyIndex || (index.lineWidth = inputValue3 ? 4 : 1.6, index.strokeStyle = inputValue2, index.strokeText(inputValue, 384, numericValue22, chosenValue));
		}
		let chosenValue6 = conditionFlag2 && uCoord ? gearRank(uCoord, textValue13.id) : 0;
		if (helperFunction47(conditionFlag2 && chosenValue6 ? numericValue23 + " " + chosenValue6 + "→" + (chosenValue6 + 1) : conditionFlag2 ? numericValue23 ? textValue13.slot === "gun" ? numericValue23 + " · 主枪 +1" : dataObject33[textValue13.slot] + " · " + numericValue23 : dataObject33[textValue13.slot] : dataObject35[textValue13.field], 56, !conditionFlag2 && dataObject35[textValue13.field].length > 3 ? 49 : 55, false, colorValue ? "#ffe165" : chosenValue3, false), numericValue24) {
			index.save();
			index.translate(55, 27);
			index.fillStyle = "#071932";
			roundRectPath(index, -7, -5, 118, 83, 16);
			index.fill();
			for (let constantValue17 = 0; constantValue17 < numericValue24; constantValue17++) index.fillStyle = numericValue24 === 2 ? "#ffda52" : "#70eeff", index.fill(new Path2D("M9 8H34L58 36 34 64H9L32 36Z")), index.translate(36, 0);
			index.restore();
		}
		if (conditionFlag2) {
			let item = proxy[textValue13.id];
			item?.width ? (index.save(), index.shadowColor = "#071322c8", index.shadowBlur = index.canvas.width < 768 ? 0 : 10, index.shadowOffsetY = 12, index.fillStyle = chosenValue3 + "26", roundRectPath(index, 62, 101, 222, 186, 29), index.fill(), index.drawImage(item, 45, 94, 245, 188), index.restore(), index.font = "1000 " + (textValue13.name.length > 4 ? 80 : 93) + "px " + textValue20, index.strokeStyle = "#061833", index.lineWidth = 14, index.strokeText(translate(textValue13.name), 503, 197, 406), index.fillStyle = "white", index.fillText(translate(textValue13.name), 503, 193, 406), index.strokeStyle = "#fff", index.lineWidth = 3, index.strokeText(translate(textValue13.name), 503, 193, 406)) : helperFunction47(textValue13.name, 205, 106);
			index.fillStyle = "#041224ce";
			roundRectPath(index, 69, 284, 630, 91, 22);
			index.fill();
			let chosenValue = numericValue23 === "融合" || numericValue23 === "增幅" ? "追加" + dataObject36[textValue13.id] : textValue13.slot === "gun" && options && numericValue23 !== "定型" ? "同款强化 +1" : numericValue23 === "强化" ? {
				ammo: "弹效升一级",
				troop: "军团增伤 +5 人",
				pet: "全部伙伴增伤",
				suit: "机甲增伤并补盾",
				side: "副武器全体增伤"
			}[textValue13.slot] : textValue13.note, chosenValue2 = uCoord && uCoord.revision >= 796 && chosenValue6 ? chosenHelper70Helper(uCoord, textValue13, chosenValue6) : chosenValue, fallbackValue = uCoord && chosenHelper71(uCoord, textValue13) || (chosenValue2.length > 12 ? chosenValue2.split(" · ")[0] : chosenValue2);
			helperFunction47(fallbackValue, 330, fallbackValue.length > 8 ? 53 : 61, false, chosenValue3, false);
			index.fillStyle = tagInfo[textValue13.tag][1];
			index.fillRect(287, 384, 194, 6);
		} else {
			let localValue15 = handler42(textValue13), chosenValue = isPenaltyEffectFlag ? "对准射击可逆转" : lengthValue ? "满编后继续晋阶" : state ? "逆转成功" : colorValue ? "附加充能 +12" : "";
			if (helperFunction47(localValue15, chosenValue ? 204 : 229, localValue15.length < 4 ? 196 : 153, true, "#fff"), !chosenValue) {
				index.fillStyle = "#03172780";
				roundRectPath(index, 258, 346, 252, 29, 13);
				index.fill();
				for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) index.fillStyle = numericValue22 === 3 || numericValue22 === 4 ? "#fff" : chosenValue4 + "df", index.fillRect(277 + 27 * numericValue22, 353, 20, 15);
			}
			chosenValue && helperFunction47(chosenValue, isPenaltyEffectFlag ? 322 : 342, isPenaltyEffectFlag ? 44 : 46, false, "#fff89a", false);
		}
		index.restore();
	}
	var handler96 = () => {
		let meshBuilder = new MeshBuilder();
		return meshBuilder.box([
			0,
			.151,
			0
		], [
			.311,
			.315,
			.764
		], constantValue19, .076).box([
			0,
			.381,
			0
		], [
			.255,
			.32,
			.498
		], constantValue20, .062).box([
			0,
			.735,
			0
		], [
			.16,
			.559,
			.296
		], constantValue18, .073).box([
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
		], 1.8), meshBuilder.done();
	}, GameClass50 = class {
		constructor(entry, timeValue = false) {
			this.compact = timeValue;
			this.root = new threeNamespace28();
			this.cards = [];
			entry.add(this.root);
			let count = handler96(), state = shaderMaterialHelper2();
			for (let item of [
				-6.23,
				0,
				6.23
			]) {
				let mesh = new threeNamespace24(count, state);
				mesh.position.x = item;
				mesh.castShadow = true;
				this.root.add(mesh);
			}
			for (let numericValue22 = 0; numericValue22 < 2; numericValue22++) {
				let fallbackValue = timeValue && devicePixelRatio < 1.75, makeCanvasResult = makeCanvas(fallbackValue ? 480 : timeValue ? 672 : 768, fallbackValue ? 260 : timeValue ? 364 : 416, () => {}, true);
				makeCanvasResult.anisotropy = timeValue ? 1 : 2;
				timeValue && (makeCanvasResult.generateMipmaps = false, makeCanvasResult.minFilter = threeNamespace8);
				makeCanvasResult.wrapS = makeCanvasResult.wrapT = threeNamespace7;
				let mesh = new threeNamespace24(new threeNamespace40(6.07, 3.273), new threeNamespace21({
					map: makeCanvasResult,
					transparent: true,
					depthWrite: false,
					side: threeNamespace3,
					toneMapped: false,
					fog: false
				}));
				mesh.material.forceSinglePass = true;
				helperFunction95(mesh.material);
				mesh.position.x = numericValue22 ? 3.119 : -3.119;
				mesh.renderOrder = 400;
				let mesh2 = new threeNamespace24(new threeNamespace40(6.045, 1.814), new threeNamespace21({
					color: 2140927,
					transparent: true,
					opacity: .32,
					depthWrite: false,
					blending: threeNamespace5
				}));
				mesh2.rotation.x = -Math.PI * .5;
				mesh2.position.set(mesh.position.x, .026, .62);
				let mesh3 = new threeNamespace24(new threeNamespace25(6.074, .084, .098), new threeNamespace21({
					color: 2285055,
					toneMapped: false
				}));
				mesh3.position.set(mesh.position.x, .085, .048);
				this.root.add(mesh2, mesh3, mesh);
				this.cards.push({
					mesh: mesh,
					ctx: makeCanvasResult.image.getContext("2d"),
					last: "",
					base: mesh2,
					beam: mesh3
				});
			}
		}
		invalidate() {
			for (let card of this.cards) card.last = "";
		}
		draw(draw, draw2, draw3) {
			let gate = draw.gate;
			if (this.root.visible = !!gate, !gate) return;
			let drawChosenValue6 = draw3 ? 11.04 : gate.d;
			this.root.position.z = -drawChosenValue6;
			let drawFallbackValue3 = !draw3 && drawChosenValue6 < 10, clampedValue = clamp((.9 - innerWidth / innerHeight) * 2, 0, 1);
			for (let drawNumericValue = 0; drawNumericValue < 2; drawNumericValue++) {
				let { mesh: card, ctx: card2, base: card3, beam: card4 } = this.cards[drawNumericValue], drawChosenValue = drawNumericValue ? gate.right : gate.left, drawChosenValue2 = this.compact ? 10 : 20, drawComputedValue = Math.floor(gate.power[drawNumericValue] * drawChosenValue2), drawFallbackValue = !draw3 && (draw.x < 0 ? 0 : 1) === drawNumericValue, drawFallbackValue2 = "slot" in drawChosenValue && draw.load[drawChosenValue.slot] === drawChosenValue.id, drawChosenValue3 = "slot" in drawChosenValue ? draw.action(drawChosenValue) : "", vCoord = fallbackHelper10(draw.soldiers, drawChosenValue), blueChannel = chosenHelper74(draw, drawChosenValue), joinedText = [
					currentLang,
					blueChannel,
					gate.time,
					handler42(drawChosenValue),
					"slot" in drawChosenValue ? drawChosenValue.id : drawChosenValue.field,
					drawComputedValue,
					drawFallbackValue && drawFallbackValue3,
					drawFallbackValue2,
					gate.broken[drawNumericValue],
					vCoord,
					gate.amber,
					drawChosenValue3
				].join(".");
				joinedText !== this.cards[drawNumericValue].last && (helperFunction113(card2, drawChosenValue, !!drawNumericValue, drawComputedValue / drawChosenValue2, gate.broken[drawNumericValue], drawFallbackValue, drawFallbackValue3, drawFallbackValue2, gate.amber, vCoord, drawChosenValue3, blueChannel, draw), card.material.map.needsUpdate = true, this.cards[drawNumericValue].last = joinedText);
				let drawChosenValue4 = isPenaltyEffect(drawChosenValue) ? "#ff3a25" : "slot" in drawChosenValue ? handler40(drawChosenValue) : drawNumericValue ? "#24ff9c" : "#23ddff";
				card3.material.color.set(drawChosenValue4);
				card4.material.color.set(drawFallbackValue && drawFallbackValue3 ? "#fff569" : drawChosenValue4);
				card3.material.opacity = drawFallbackValue ? .49 : .24;
				card3.scale.y = drawFallbackValue ? 1.18 : .73;
				card.material.depthTest = drawChosenValue6 < 5.2;
				card.material.opacity = clamp(drawChosenValue6 / 2.63, .08, 1) * (drawFallbackValue3 && !drawFallbackValue ? .83 : 1) * (draw.warning && drawChosenValue6 > 9 ? .83 : 1);
				card.rotation.x = -Math.min(.73, draw2 * .93 + .066);
				let drawChosenValue5 = draw3 ? 1 : 1 - clamp((draw.t - gate.time + 3.35) / .288, 0, 1), drawTotal = 1 + clampedValue * clamp((drawChosenValue6 - 1.8) * .023, 0, .52) * (draw3 ? .56 : 1);
				card.scale.x = drawTotal;
				card.position.x = (drawNumericValue ? 3.119 : -3.119) * drawTotal;
				let drawProduct = (1 + (draw3 ? .023 : clampedValue * .136)) * drawTotal * (1 - .96 * drawChosenValue5 * drawChosenValue5 * +!draw3);
				card.scale.y = drawProduct;
				card.position.y = 1.716 * drawProduct * Math.cos(card.rotation.x) + .038;
				card.position.z = 1.71 * drawProduct * Math.sin(card.rotation.x);
				!draw3 && drawChosenValue6 < 5.2 && (card.position.y += 1.12 * (1 - drawChosenValue6 / 5.2));
			}
		}
	};
	var textValue22 = `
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
 }`, textValue23 = `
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
 }`, textValue24 = `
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
 }`, textValue25 = `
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
 }`, GameClass51 = class {
		constructor(entry, timeValue = false) {
			this.data = new threeNamespace49(new Float32Array(800 * 15), 15);
			this.g = new threeNamespace48();
			this.count = 0;
			this.previous = new Int16Array(60);
			this.data.setUsage(threeNamespace10);
			let planeGeometry = new threeNamespace40(1, 1);
			this.g.setIndex(planeGeometry.getIndex());
			this.g.setAttribute("position", planeGeometry.getAttribute("position"));
			for (let [item, item2] of [
				["head", 0],
				["tail", 4],
				["pigment", 8]
			]) this.g.setAttribute(item, new threeNamespace31(this.data, 4, item2));
			this.g.setAttribute("pointDye", new threeNamespace31(this.data, 3, 12));
			let shaderMaterial = new threeNamespace26({
				vertexShader: timeValue ? textValue24 : textValue22,
				fragmentShader: timeValue ? textValue25 : textValue23,
				side: threeNamespace3,
				depthWrite: false,
				transparent: true,
				forceSinglePass: true
			}), mesh = new threeNamespace24(this.g, indexHelper(shaderMaterial, true));
			mesh.frustumCulled = false;
			mesh.renderOrder = 2;
			entry.add(mesh);
		}
		stroke(stroke, stroke2, stroke3, stroke4, stroke5, stroke6, stroke7, stroke8, stroke9, stroke10, stroke11, stroke12) {
			let previou = this.previous[stroke], array = this.data.array;
			if (previou) {
				let strokeProduct = (previou - 1) * 15, strokeDifference = -array[strokeProduct + 2] - stroke7, strokeDifference2 = stroke4 - stroke7;
				if (strokeDifference < 6.9 && strokeDifference2 > .036 && strokeDifference > strokeDifference2 && Math.abs(array[strokeProduct + 6] + stroke4) < .042 && Math.abs(array[strokeProduct + 4] - stroke2) < .027 && Math.abs(array[strokeProduct + 5] - stroke3) < .027 && (array[strokeProduct + 7] | 0) === (stroke11 | 0) && Math.abs(array[strokeProduct + 11] - stroke10) < .065) {
					let strokeRatio = strokeDifference2 / strokeDifference;
					if (Math.abs(stroke5 + (array[strokeProduct] - stroke5) * strokeRatio - stroke2) < .046 && Math.abs(stroke6 + (array[strokeProduct + 1] - stroke6) * strokeRatio - stroke3) < .036) {
						array[strokeProduct + 4] = stroke5;
						array[strokeProduct + 5] = stroke6;
						array[strokeProduct + 6] = -stroke7;
						return;
					}
				}
			}
			this.count >= 800 || (this.previous[stroke] = this.count + 1, this.push(stroke2, stroke3, -stroke4, stroke5, stroke6, -stroke7, stroke8, stroke9, stroke10, stroke11, stroke12));
		}
		start() {
			this.count = 0;
			this.previous.fill(0);
		}
		push(push, push2, push3, push4, push5, push6, push7, push8, push9 = 1, push10 = 0, push11 = push8) {
			if (this.count >= 800) return;
			let pushProduct = this.count++ * 15, array = this.data.array;
			array[pushProduct] = push;
			array[pushProduct + 1] = push2;
			array[pushProduct + 2] = push3;
			array[pushProduct + 3] = push7;
			array[pushProduct + 4] = push4;
			array[pushProduct + 5] = push5;
			array[pushProduct + 6] = push6;
			array[pushProduct + 7] = push10;
			array[pushProduct + 8] = (push8 >> 16 & 255) / 255;
			array[pushProduct + 9] = (push8 >> 8 & 255) / 255;
			array[pushProduct + 10] = (push8 & 255) / 255;
			array[pushProduct + 11] = push9;
			array[pushProduct + 12] = (push11 >> 16 & 255) / 255;
			array[pushProduct + 13] = (push11 >> 8 & 255) / 255;
			array[pushProduct + 14] = (push11 & 255) / 255;
		}
		end() {
			this.g.instanceCount = this.count;
			this.count && (this.data.clearUpdateRanges(), this.data.addUpdateRange(0, this.count * 15), this.data.needsUpdate = true);
		}
	}, textValue26 = `
varying vec2 v;
varying float rim;
void main(){
 vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
 v=uv;
 rim=1.-clamp(dot(normalize(-p.xyz),normalize(normalMatrix*mat3(instanceMatrix)*normal)),0.,1.);
 gl_Position=projectionMatrix*p;
}`, textValue27 = `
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
}`, handler97 = () => new threeNamespace26({
		uniforms: dataObject32,
		vertexShader: textValue26,
		fragmentShader: textValue27,
		depthWrite: false,
		transparent: true,
		blending: threeNamespace5
	}), textValue28 = `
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
}`, textValue29 = `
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
	function shaderMaterialHelper5() {
		return new threeNamespace26({
			vertexShader: textValue28,
			fragmentShader: textValue29,
			transparent: true,
			depthWrite: false,
			blending: threeNamespace5
		});
	}
	function handlerHelper(index) {
		let instancedBufferGeometry = new threeNamespace48(), planeGeometry = new threeNamespace40();
		instancedBufferGeometry.index = planeGeometry.index;
		instancedBufferGeometry.setAttribute("position", planeGeometry.getAttribute("position"));
		let numericValue22 = 496, float32Array = new Float32Array(numericValue22 * 4);
		for (let numericValue22 = 0; numericValue22 < float32Array.length; numericValue22++) float32Array[numericValue22] = ((Math.imul(numericValue22 + 223, 1140671485) ^ Math.imul(numericValue22 + 13, 286221557)) >>> 0) / 4294967296;
		instancedBufferGeometry.setAttribute("seed", new threeNamespace32(float32Array, 4));
		let dataObject27 = {
			phase: dataObject32.phase,
			roadZ: dataObject32.roadZ,
			form: { value: 0 },
			opacity: { value: 1 }
		}, shaderMaterial = new threeNamespace26({
			uniforms: dataObject27,
			depthWrite: false,
			transparent: true,
			blending: threeNamespace5,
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
		}), mesh = new threeNamespace24(instancedBufferGeometry, shaderMaterial);
		return mesh.frustumCulled = false, mesh.renderOrder = 1, index.add(mesh), (colorValue, numericValue22, numericValue23) => {
			let fallbackValue = [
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
			][colorValue] || 0;
			dataObject27.form.value = fallbackValue;
			dataObject27.opacity.value = clamp(numericValue22, 0, 1);
			instancedBufferGeometry.instanceCount = Math.floor((fallbackValue ? 496 : 216) * (numericValue23 === 0 ? .31 : 1));
			mesh.visible = numericValue22 > .04;
		};
	}
	var makeCanvasResult = makeCanvas(128, 128, (index) => {
		let createRadialGradientResult = index.createRadialGradient(64, 64, 1, 64, 64, 63);
		for (let [item, item2] of [
			[0, "#ffffff"],
			[.146, "#fff9"],
			[.4, "#fff4"],
			[1, "#fff0"]
		]) createRadialGradientResult.addColorStop(item, item2);
		index.fillStyle = createRadialGradientResult;
		index.fillRect(0, 0, 128, 128);
	}), makeCanvasResult2 = makeCanvas(80, 112, (index) => {
		index.fillStyle = "#fff";
		index.beginPath();
		index.ellipse(40, 77, 24, 23, 0, 0, Math.PI * 2);
		index.fill();
		index.fillRect(18, 31, 44, 38);
		for (let item of [16, 64]) index.beginPath(), index.arc(item, 57, 11, 0, Math.PI * 2), index.fill(), index.fillRect(item - 5, 32, 10, 26);
		index.fillRect(23, 11, 13, 25);
		index.fillRect(44, 12, 13, 25);
	}), makeCanvasResult3 = makeCanvas(128, 128, (index) => {
		let createRadialGradientResult = index.createRadialGradient(64, 64, 0, 64, 64, 64);
		createRadialGradientResult.addColorStop(0, "#ffffffdb");
		createRadialGradientResult.addColorStop(.44, "#ffffff8f");
		createRadialGradientResult.addColorStop(.73, "#ffffff45");
		createRadialGradientResult.addColorStop(.99, "#fff0");
		index.fillStyle = createRadialGradientResult;
		index.fillRect(0, 0, 128, 128);
	}), randomFn = Math.random, dataObject47 = {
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
	}, GameClass52 = class {
		constructor(entry, timeValue, count = false) {
			this.canvas = entry;
			this.settings = timeValue;
			this.mobile = count;
			this.scene = new threeNamespace30();
			this.rig = new CameraRig();
			this.camera = new threeNamespace27(48, 1, .19, 315);
			this.jetSide = 1;
			this.lastVolley = -1;
			this.lastReach = 0;
			this.oldReach = 0;
			this.rangeAt = -10;
			this.locator = new GameClass48(this.scene);
			this.batch = new GameClass34(this.scene);
			this.salvos = new GameClass41(this.batch);
			this.arcs = new GameClass51(this.scene);
			this.alloy = new GameClass51(this.scene, true);
			this.streaks = new GameClass51(this.scene);
			this.weather = handlerHelper(this.scene);
			this.compact = false;
			this.shadowAt = -1;
			this.particles = [];
			this.resolution = 1;
			this.fullCount = 0;
			this.seconds = 0;
			this.homeScroll = 0;
			this.sp = [];
			this.fx = [];
			this.zone = new GameClass43(this.scene, count);
			this.doors = new GameClass50(this.scene, count);
			this.renderer = new threeNamespace50({
				canvas: entry,
				alpha: false,
				preserveDrawingBuffer: true, /* douyin: overlay pause redraw */
				antialias: !count,
				powerPreference: "high-performance"
			});
			this.renderer.debug.onShaderError = (event, event2, event3, event4) => {
				let joinedText = [event.getShaderInfoLog(event3), event.getShaderInfoLog(event4)].filter(Boolean).join(" ");
				throw new Error("Shader: " + joinedText.slice(0, 480));
			};
			this.renderer.shadowMap.type = threeNamespace;
			this.renderer.outputColorSpace = threeNamespace9;
			helperFunction76(this.batch);
			helperFunction109(this.batch, this.mobile && timeValue.quality <= 1);
			helperFunction85(this.batch);
			helperFunction80(this.batch);
			helperFunction78(this.batch);
			helperFunction61(this.batch);
			let planeGeometry = new threeNamespace40();
			planeGeometry.rotateX(-Math.PI * .5);
			this.batch.define("shadow", planeGeometry, 320, new threeNamespace21({
				map: makeCanvasResult3,
				color: 528417,
				transparent: true,
				opacity: .64,
				depthWrite: false
			}), false, false);
			this.batch.define("sundial", planeGeometry, 36, new threeNamespace21({
				map: makeCanvasResult2,
				color: 330788,
				transparent: true,
				opacity: .55,
				depthWrite: false
			}), false, false);
			this.batch.define("tracer", new threeNamespace25(), 1500, handler38(16777215), false, false);
			this.batch.define("spark", new threeNamespace39(), 680, handler38(16777215), false, false);
			this.batch.define("flare", new threeNamespace37(1, 1, 7).rotateX(-Math.PI / 2), 85, handler38(16777154, .843, true), false, false);
			this.batch.define("debris", new threeNamespace25(), 360, handler38(16777215), true, true);
			this.batch.define("light", new threeNamespace40(), 800, new threeNamespace21({
				map: makeCanvasResult,
				color: 16777215,
				transparent: true,
				depthWrite: false,
				opacity: .792,
				blending: threeNamespace5
			}), false, false);
			this.batch.define("captainRing", new threeNamespace41(1.02, 1.218, 52).rotateX(-ratio2), 1, handler38(16767014, .98, false), false, false).renderOrder = 4;
			this.batch.define("ring", new threeNamespace41(.89, 1, 42).rotateX(-Math.PI / 2), 154, handler38(16777215, .86, true), false, false);
			this.batch.define("shell", new threeNamespace42(1, 24, 15), 4, handler97(), false, false);
			this.batch.define("burst", new threeNamespace40(), 150, shaderMaterialHelper5(), false, false).renderOrder = 3;
			for (let item of [
				"light",
				"burst",
				"ring",
				"flare",
				"spark",
				"debris"
			]) {
				let material = this.batch.bins.get(item).mesh.material;
				Array.isArray(material) || indexHelper(material);
			}
			this.batch.define("meteor", new threeNamespace38(1, 0), 8, new threeNamespace44({
				color: 8136729,
				emissive: 6427909,
				flatShading: true
			}), false, false);
			this.resize();
		}
		resize() {
			let quality = this.settings.quality;
			this.compact = quality === 0 || this.mobile && (quality === 1 || this.resolution < 1) || this.resolution < .85;
			let renderPixelScaleResult = renderPixelScale(innerWidth, innerHeight, devicePixelRatio, quality, this.mobile, this.resolution);
			(this.canvas.width !== Math.floor(innerWidth * renderPixelScaleResult) || this.canvas.height !== Math.floor(innerHeight * renderPixelScaleResult)) && this.renderer.setDrawingBufferSize(innerWidth, innerHeight, renderPixelScaleResult);
			this.renderer.shadowMap.enabled = !this.compact && quality > 0;
			this.renderer.shadowMap.autoUpdate = false;
			this.renderer.shadowMap.needsUpdate = true;
			this.shadowAt = -1;
		}
		prime(prime) {
			this.rig.update(prime, this.settings, 0, true);
			this.camera.position.set(0, 7, 12);
			this.camera.rotation.x = -.38;
			this.camera.aspect = innerWidth / innerHeight;
			this.camera.updateProjectionMatrix();
			this.zone.update(1, 0, 0, 0, this.compact, 1, 1, this.camera, 0, true, 7);
			let batch = this.batch;
			batch.start();
			for (let keyName of batch.bins.keys()) {
				let primeFallbackValue = keyName.startsWith("crest") || keyName === "runner" || keyName === "captain" || keyName === "crawler" || keyName.startsWith("badge") || keyName === "hookCar" || keyName.startsWith("corps") || keyName.startsWith("rigTint") || keyName.startsWith("column") || keyName === "stride" || [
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
				].includes(keyName);
				batch.at(keyName, 0, 1, -3, 1, 1, 1, 0, 0, 0, primeFallbackValue ? 16777215 : undefined);
			}
			batch.end();
			this.streaks.start();
			this.streaks.push(0, 0, -6, 0, 0, -4, .03, 16776977);
			this.streaks.end();
			this.alloy.start();
			this.alloy.push(0, 0, -6, 0, 0, -4, .03, 16776977, 1, 14);
			this.alloy.end();
			this.doors.draw(prime, this.rig.heading, true);
			this.locator.prime(this.camera);
			this.renderer.compile(this.scene, this.camera);
			this.renderer.setScissorTest(true);
			this.renderer.setScissor(0, 0, 1, 1);
			this.renderer.render(this.scene, this.camera);
			this.renderer.setScissorTest(false);
		}
		prepare(prepare) {
			this.zone.prepare(prepare, this.compact);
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
		effect(effect) {
			if (effect.k === "rail") return;
			effect.k === "support" && (this.jetSide = (effect.x > 0 ? 1 : -1) * (effect.text === "自动空袭" ? -1 : 1));
			let effectProduct = this.settings.fx * (this.compact ? .52 : 1);
			(effect.k === "frag" || effect.k === "shock") && dataObject32.pulse.value.set(effect.x, -effect.d, Math.min(1.55, .49 + Math.abs(effect.n) * .4));
			effect.k === "loss" && this.rig.kick(.29 * effectProduct, 1.29 * effectProduct);
			effect.k === "growth" && this.rig.kick(.065 * effectProduct, .77 * effectProduct);
			(effect.k === "support" || effect.k === "boss") && this.rig.kick(.19 * effectProduct, 1.82 * effectProduct);
			effect.k === "frag" && effect.n > 1.8 && this.rig.kick(.15 * effectProduct, 1 * effectProduct);
			effectProduct > 0 && this.salvos.effect(effect);
			let effectKeyIndex = effect.k, effectItem = dataObject47[effectKeyIndex];
			effectItem && this.fx.length < (this.compact ? 42 : 112) && this.fx.push({
				...effect,
				life: effectItem,
				ttl: effectItem
			});
			let effectChosenValue2 = effectKeyIndex === "frag" ? 1 : effectKeyIndex === "hit" ? 2 : effectKeyIndex === "gate" ? 3 : effectKeyIndex === "deploy" ? 4 : effectKeyIndex === "shock" ? 5 : 0;
			if (!effectChosenValue2) return;
			let effectChosenValue = effectChosenValue2 === 1 ? Math.round(8 * effect.n) : effectChosenValue2 === 2 ? effect.critical ? 6 : effect.surface === "heavy" ? 4 : 2 : effectChosenValue2 === 3 ? 34 : effectChosenValue2 === 4 ? 4 : 3, effectChosenValue3 = this.compact ? 96 : 280;
			for (let effectNumericValue = 0; effectNumericValue < effectChosenValue * effectProduct && this.sp.length < effectChosenValue3; effectNumericValue++) {
				let effectProduct = randomFn() * Math.PI * 2, effectProduct2 = (1.38 + randomFn() * 5.64) * (effect.n >= 2 && effectChosenValue2 === 1 ? 1.68 : 1), effectTotal = (effectChosenValue2 === 2 ? .131 : .287) + randomFn() * (effectChosenValue2 === 1 ? .73 : .364), effectChosenValue = effectChosenValue2 === 1 ? effectNumericValue % 3 === 0 ? 3877424 : effectNumericValue % 3 === 1 ? 16731673 : 16766275 : effect.color, effectFallbackValue = this.particles.pop() || {};
				effectFallbackValue.x = effect.x + (effectChosenValue2 === 3 ? (randomFn() - .5) * 5 : 0);
				effectFallbackValue.y = effectChosenValue2 === 3 ? .07 : effect.y;
				effectFallbackValue.z = -effect.d;
				effectFallbackValue.vx = effectProduct2 * Math.cos(effectProduct);
				effectFallbackValue.vy = (randomFn() * .764 + .17) * effectProduct2 * (effectChosenValue2 === 2 ? .86 : 1.48);
				effectFallbackValue.vz = Math.sin(effectProduct) * effectProduct2 + (effectChosenValue2 === 2 ? 4.6 : 2.64);
				effectFallbackValue.t = effectFallbackValue.dur = effectTotal;
				effectFallbackValue.c = effectChosenValue;
				effectFallbackValue.size = effectChosenValue2 === 1 ? .063 + randomFn() * .189 : .03 + randomFn() * .089;
				effectFallbackValue.k = effectChosenValue2;
				this.sp.push(effectFallbackValue);
			}
		}
		light(light, light2, light3, light4, light5) {
			this.batch.at("light", light, light2, light3, light4, light4, 1, 0, -this.rig.heading, 0, light5);
		}
		burst(burst, burst2, burst3, burst4, burst5, burst6) {
			this.batch.at("burst", burst, burst2, burst3, burst4, burst4, 1, 0, 0, 0, burst5);
			let options = this.batch.bins.get("burst");
			options.used && (options.mesh.instanceMatrix.array[(options.used - 1) * 16 + 3] = burst6);
		}
		special(special, special2) {
			let batch = this.batch, specialConstantValue = 0;
			for (let specialItem of this.sp) {
				if (specialItem.t -= special, specialItem.t <= 0) {
					this.particles.push(specialItem);
					continue;
				}
				specialItem.x += specialItem.vx * special;
				specialItem.y += specialItem.vy * special;
				specialItem.z += specialItem.vz * special;
				specialItem.vy -= special * 19;
				specialItem.y < 0 && (specialItem.y = .056, specialItem.vy = Math.abs(specialItem.vy) * .42, specialItem.vx *= .65);
				let specialProduct = specialItem.size * clamp(specialItem.t * 5, 0, 1);
				specialItem.k === 1 ? batch.at("debris", specialItem.x, specialItem.y, specialItem.z, specialProduct * 1.18, specialProduct, specialProduct * 1.47, specialItem.t * 7.9, specialItem.t * 9.2, specialItem.dur * 14, specialItem.c) : this.streaks.push(specialItem.x, specialItem.y, specialItem.z, specialItem.x - specialItem.vx * .049, specialItem.y - specialItem.vy * .063, specialItem.z - specialItem.vz * .064, specialProduct * .83, specialItem.c, Math.min(1, specialItem.t * 4));
				this.sp[specialConstantValue++] = specialItem;
			}
			this.sp.length = specialConstantValue;
			specialConstantValue = 0;
			for (let specialItem2 of this.fx) {
				if (specialItem2.ttl -= special, specialItem2.ttl <= 0) continue;
				let specialDifference2 = 1 - specialItem2.ttl / specialItem2.life, negatedFlag = !!(special2.warning || special2.hazards.length), specialChosenValue4 = specialItem2.k === "zap" ? 7523071 : specialItem2.k === "beam" ? 11858687 : specialItem2.color || 16777215;
				if (!(specialItem2.k === "frag" && specialItem2.n < 3 || specialItem2.k === "shock" && specialItem2.n < 2.25 && specialItem2.reaction !== "intercept") && !(negatedFlag && (specialItem2.k === "pet" || specialItem2.k === "support" || specialItem2.k === "pulse" || specialItem2.k === "shock" && specialItem2.d > 4))) {
					if (specialItem2.k === "crack") {
						let specialProduct = 1.24 * specialItem2.n * Math.sin(specialDifference2 * 1.57);
						this.light(specialItem2.x, specialItem2.y, -specialItem2.d + .66, (1 - specialDifference2) * 3.2 * specialItem2.n, specialChosenValue4);
						let specialChosenValue = this.compact ? 6 : 10;
						for (let specialNumericValue = 0; specialNumericValue < specialChosenValue; specialNumericValue++) {
							let specialTotal = specialNumericValue * 6.283 / specialChosenValue + specialDifference2 * .37, specialComputedValue = Math.cos(specialTotal), specialComputedValue2 = Math.sin(specialTotal), specialTotal2 = specialItem2.x + specialComputedValue * specialProduct, specialTotal3 = specialItem2.y + specialComputedValue2 * specialProduct, specialTotal4 = -specialItem2.d + 1.28 * specialDifference2;
							this.streaks.push(specialTotal2, specialTotal3, specialTotal4, specialTotal2 - specialComputedValue * .78 * (1 - specialDifference2), specialTotal3 - specialComputedValue2 * .78 * (1 - specialDifference2), specialTotal4 - .72, .128 * (1 - specialDifference2), specialChosenValue4, 1 - specialDifference2);
							special2.warning || batch.at("debris", specialTotal2, specialTotal3, specialTotal4, .13 * (1 - specialDifference2), .54 * (1 - specialDifference2), .15, specialDifference2 * 6, specialTotal, specialTotal, specialChosenValue4);
						}
					} else if (specialItem2.k === "pulse") {
						if (!special2.warning && specialItem2.d > 3) {
							let specialProduct = specialDifference2 * Math.PI, specialTotal2 = .53 + Math.sin(.57 * specialProduct) * 1.83;
							for (let specialNumericValue = 0; specialNumericValue < 5; specialNumericValue++) {
								let specialTotal = 1.257 * specialNumericValue + specialProduct * .47;
								this.streaks.push(specialItem2.x + specialTotal2 * Math.cos(specialTotal), 1.1 + specialTotal2 * .7 * Math.sin(specialTotal), -specialItem2.d, specialItem2.x + (specialTotal2 + .3) * Math.cos(specialTotal), 1.1 + (specialTotal2 + .3) * .7 * Math.sin(specialTotal), -specialItem2.d - .48, .076, specialChosenValue4, (1 - specialDifference2) * .85);
							}
						}
					} else if (specialItem2.k === "zap" || specialItem2.k === "beam") {
						let xCoord = specialItem2.x, yCoord = specialItem2.y, specialComputedValue = -specialItem2.d, specialChosenValue2 = specialItem2.k === "zap" ? 9 : 1;
						for (let specialNumericValue = 1; specialNumericValue <= specialChosenValue2; specialNumericValue++) {
							let specialRatio = specialNumericValue / specialChosenValue2, specialChosenValue = specialNumericValue === specialChosenValue2 ? 0 : .588, specialTotal = lerp(specialItem2.x, specialItem2.tx, specialRatio) + (randomFn() - .5) * specialChosenValue, specialTotal2 = lerp(specialItem2.y, specialItem2.ty, specialRatio) + (randomFn() - .5) * specialChosenValue, specialTotal3 = -lerp(specialItem2.d, specialItem2.td, specialRatio) + (randomFn() - .5) * specialChosenValue;
							!negatedFlag && !special2.boss && batch.segment("tracer", xCoord, yCoord, specialComputedValue, specialTotal, specialTotal2, specialTotal3, .044 * specialItem2.n * (1 - .79 * specialDifference2), specialChosenValue4);
							this.streaks.push(xCoord, yCoord, specialComputedValue, specialTotal, specialTotal2, specialTotal3, .097 * specialItem2.n * (1 - .69 * specialDifference2), specialChosenValue4, negatedFlag ? .22 : special2.boss ? .49 : .81);
							xCoord = specialTotal;
							yCoord = specialTotal2;
							specialComputedValue = specialTotal3;
						}
					} else if (specialItem2.k === "gate" || specialItem2.k === "repair" || specialItem2.k === "rank") {
						let specialConditionFlag = specialItem2.k === "rank", specialChosenValue = specialConditionFlag ? 2.69 : 1.97, specialChosenValue2 = specialItem2.k === "repair" ? specialItem2.x : special2.x, specialChosenValue3 = specialItem2.k === "repair" ? -specialItem2.d : 0;
						this.light(specialChosenValue2, .17, specialChosenValue3, (specialConditionFlag ? 4.86 : 3.95) * (1 - specialDifference2), specialChosenValue4);
						let specialTotal3 = .43 + Math.sin(specialDifference2 * 1.57) * specialChosenValue;
						for (let specialNumericValue = 0; specialNumericValue < 12; specialNumericValue++) {
							let specialTotal = 6.283 * specialNumericValue / 12 + specialDifference2 * 1.94, specialProduct = specialTotal3 * (1 - .157 * (specialNumericValue % 2)), specialTotal2 = .068 + (specialConditionFlag ? .48 : .195) * Math.sin(specialDifference2 * 3.14);
							this.streaks.push(specialChosenValue2 + specialProduct * Math.sin(specialTotal), specialTotal2, specialChosenValue3 + specialProduct * Math.cos(specialTotal), specialChosenValue2 + specialProduct * Math.sin(specialTotal - .34), specialTotal2, specialChosenValue3 + specialProduct * Math.cos(specialTotal - .34), .105, specialChosenValue4, (1 - specialDifference2 * specialDifference2) * .835);
							specialConditionFlag && specialNumericValue % 2 === 0 && this.streaks.push(specialChosenValue2 + specialProduct * Math.sin(specialTotal), specialTotal2 + specialDifference2 * 3.19, specialChosenValue3 + specialProduct * Math.cos(specialTotal), specialChosenValue2 + specialProduct * Math.sin(specialTotal), specialTotal2 + .86 * specialDifference2, specialChosenValue3 + specialProduct * Math.cos(specialTotal), .064, specialChosenValue4, 1 - specialDifference2);
						}
					} else if (specialItem2.k === "deploy") {
						let specialDifference = 1 - specialDifference2;
						this.light(specialItem2.x, .174, -specialItem2.d, 1.38 * specialDifference, specialChosenValue4);
						for (let specialNumericValue = 0; specialNumericValue < 2; specialNumericValue++) {
							let specialTotal = specialNumericValue * 3.14 + specialDifference2 * 4.82 + specialItem2.x, specialProduct = .376 * Math.cos(specialTotal), specialProduct2 = .376 * Math.sin(specialTotal);
							this.streaks.push(specialItem2.x + specialProduct, .21 + specialDifference2 * 1.89, -specialItem2.d + specialProduct2, specialItem2.x + specialProduct, .08 + specialDifference2 * .89, -specialItem2.d + specialProduct2, .041, specialChosenValue4, specialDifference);
						}
					} else if (specialItem2.k === "guard") {
						for (let specialNumericValue = 0; specialNumericValue < 4; specialNumericValue++) {
							let specialTotal = specialDifference2 * 2.7 + specialNumericValue * 1.571;
							this.streaks.push(specialItem2.x + Math.cos(specialTotal) * 1.29, 1 + specialDifference2, -Math.sin(specialTotal) * 1.29, specialItem2.x + Math.cos(specialTotal - .65) * 1.29, .57 + specialDifference2, -Math.sin(specialTotal - .65) * 1.29, .122, 6485759, 1 - specialDifference2);
						}
						this.light(specialItem2.x, 1, .63, 2.6 - 2 * specialDifference2, specialChosenValue4);
					} else if (specialItem2.k === "pet") {
						let text = specialItem2.text, specialFallbackValue = text === "wisp" || text === "chopper" || text === "dragon";
						if (text === "dragon") {
							let specialTotal = specialItem2.x + .165 * Math.sin(18 * specialDifference2), specialDifference = -specialItem2.d - 1.22;
							for (let specialNumericValue = 0; specialNumericValue < 5; specialNumericValue++) {
								let specialRemainder = (specialNumericValue * .166 + specialDifference2) % 1;
								this.burst(specialTotal + Math.sin(7 * specialRemainder) * .218, specialItem2.y - .04 - specialRemainder * .5, specialDifference - specialRemainder * 2.6, .57 + specialRemainder * 1.023, specialNumericValue % 2 ? 3117814 : 10285055, .16 + specialRemainder * .69);
							}
						} else if (specialFallbackValue) for (let specialItem of [-1, 1]) this.streaks.push(specialItem2.x + specialItem * .67, specialItem2.y, -specialItem2.d + .67, specialItem2.x + specialItem * .67, specialItem2.y - .13, -specialItem2.d + 1.37 + specialDifference2 * 1.05, .081, 3997645, .77 * (1 - specialDifference2));
						else {
							let specialChosenValue = text === "titan" ? 5607423 : 5761791;
							this.light(specialItem2.x, specialItem2.y + .63, -specialItem2.d - .98, 2.1 * (1 - specialDifference2), specialChosenValue);
						}
					} else if (specialItem2.k === "boss") {
						let specialTotal = .36 + 3.71 * Math.sin(specialDifference2 * 1.571);
						for (let specialItem of [-1, 1]) this.light(specialItem2.x + specialItem * specialTotal, 1.5, -specialItem2.d, 4.4 * (1 - specialDifference2), 16730392), this.streaks.push(specialItem2.x + specialItem * specialTotal, 4.4, -specialItem2.d, specialItem2.x + specialItem * specialTotal, .2, -specialItem2.d, .14, 16732172, 1 - specialDifference2);
					} else if (specialItem2.k === "finish") {
						if (specialItem2.n > 0) for (let specialNumericValue = 0; specialNumericValue < 6; specialNumericValue++) {
							let specialProduct = (specialDifference2 - specialNumericValue * .092) * 2.12;
							if (specialProduct < 0 || specialProduct > 1) continue;
							let specialTotal = specialItem2.x + Math.cos(specialNumericValue * 2.436) * 2.86;
							this.burst(specialTotal, 1 + specialNumericValue * .51 + specialProduct, -specialItem2.d - .94 * specialNumericValue, 2.53 + 3.26 * specialProduct, specialNumericValue % 2 ? 16738593 : 16771175, specialProduct);
						}
					} else if (specialItem2.k === "support") {
						if (specialItem2.text === "自动空袭" && !special2.boss) {
							let specialDifference = .92 - specialDifference2 * 43;
							batch.at("jet", this.jetSide * (4.64 - 6 * specialDifference2), 5.67 + specialDifference2 * specialDifference2 * 6.3, specialDifference, .78, .78, .78, this.jetSide * .136, .22 * specialDifference2, this.jetSide * (.25 - specialDifference2 * .25));
							for (let specialItem of [-.61, .61]) {
								let specialTotal = this.jetSide * (4.64 - 6 * specialDifference2) + specialItem;
								this.streaks.push(specialTotal, 5.57 + specialDifference2 * specialDifference2 * 6.3, specialDifference + 1.61, specialTotal + this.jetSide * .83, 5.62 + specialDifference2 * specialDifference2 * 6.3, specialDifference + 7.1, .126, 3267322);
							}
						}
						let specialProduct = -specialDifference2 * 36;
						batch.at("tracer", 0, .306, specialProduct, 13, .083, .336, 0, 0, 0, 10092543);
						for (let specialComputedValue = -3; specialComputedValue < 4; specialComputedValue++) this.light(specialComputedValue * 2.02, .45, specialProduct, 4.42, 2807039);
					} else {
						let specialFallbackValue = special2.round >= 6 && specialItem2.d > 6 && (special2.enemies.length > 8 || special2.incident || special2.warning || this.fx.length > 14), specialProduct = (specialItem2.k === "frag" ? specialItem2.n * 2.7 : Math.max(.3, specialItem2.n)) * (specialFallbackValue ? specialItem2.k === "shock" ? .31 : .56 : 1), specialProduct2 = specialProduct * (1 - (1 - specialDifference2) ** 2);
						batch.at("ring", specialItem2.x, .078 + specialItem2.y * .2 + specialDifference2 * .28, -specialItem2.d, specialProduct2, 1, specialProduct2, 0, 0, 0, specialChosenValue4);
						specialItem2.k === "frag" || specialItem2.k === "shock" || specialItem2.k === "loot" ? this.burst(specialItem2.x, specialItem2.y + specialDifference2 * .67, -specialItem2.d, specialProduct * (1.1 + specialDifference2 * .87), specialChosenValue4, specialDifference2) : this.light(specialItem2.x, specialItem2.y, -specialItem2.d, specialProduct * 2.66 * (1 - specialDifference2) ** 2, specialChosenValue4);
					}
					this.fx[specialConstantValue++] = specialItem2;
				}
			}
			this.fx.length = specialConstantValue;
		}
		shots(shots, shots2) {
			let shotsProduct = (1 - shots2) * simStep, shotsFallbackValue = this.fullCount || shots.shots.length;
			this.salvos.start(shots, shotsFallbackValue, this.compact);
			for (let shot of shots.shots) {
				let shotsDifference = shot.d - shotsProduct * shot.vd;
				shotsDifference < .05 || shotsDifference > 46 || this.salvos.fly(shots, shot, shot.x - shotsProduct * shot.vx, lerp(shot.py, shot.y, shots2), shotsDifference, this.seconds, this.settings.fx, this.streaks, this.alloy);
			}
		}
		hazard(hazard) {
			let batch = this.batch, seconds = this.seconds;
			if (hazard.warning) {
				let warning = hazard.warning, hazardDifference = 1 - warning.ttl / warning.time;
				if (warning.wind) {
					let hazardProduct2 = warning.wind * (warning.weather === 5 && hazardDifference > .51 ? -1 : 1);
					for (let hazardNumericValue = 0; hazardNumericValue < 14; hazardNumericValue++) {
						let hazardProduct = hazardProduct2 * ((seconds * 17.8 + hazardNumericValue * 3.37) % 17 - 8.5), hazardDifference = -3.9 - hazardNumericValue * 5.67 % 16;
						batch.segment("tracer", hazardProduct, .4 + hazardNumericValue % 3 * .24, hazardDifference, hazardProduct + hazardProduct2 * 1.31, .46 + hazardNumericValue % 3 * .24, hazardDifference + .34, .038, 7535359);
					}
				}
				if (fallbackHelper9(warning)) return;
				for (let spot of hazard.warning.spots) hazard.warning.style === 8 && batch.segment("tracer", spot, 9 * (1 - hazardDifference), -2, spot, .18, -2, .14, 14793471);
			}
		}
		draw(draw, draw2, draw3, draw4, draw5 = false) {
			this.seconds += draw2;
			draw4 && (this.homeScroll += draw2 * 2.65);
			let alphaValue = this.rig;
			draw5 || alphaValue.update(draw, this.settings, draw2, draw4);
			dataObject32.pulse.value.z *= Math.exp(-draw2 * 11.4);
			dataObject32.surge.value = draw.overdrive ? 1 : 0;
			dataObject32.bossHeat.value = alphaValue.boss;
			dataObject32.heroX.value = draw.x;
			dataObject32.jetZ.value = draw.burstTimer ? -(1 - draw.burstTimer / 1.13) * 36 : 999;
			draw.gate ? (dataObject32.gateA.value.set(handler40(draw.gate.left)), dataObject32.gateB.value.set(handler40(draw.gate.right)), dataObject32.gateZ.value = draw.gate.d, dataObject32.gateOn.value = 1) : dataObject32.gateOn.value *= Math.exp(-draw2 * 9);
			this.weather(draw.roadBlend < .65 ? draw.previousZone : draw.info.zone, this.settings.fx, this.compact ? 0 : this.settings.quality);
			helperFunction96(draw, this.camera, this.canvas);
			this.arcs.start();
			this.streaks.start();
			this.alloy.start();
			this.zone.update(draw.info.zone, draw4 ? this.homeScroll : draw.distance, this.seconds, alphaValue.boss, this.compact, draw.previousZone, draw.roadBlend, this.camera, draw.rail.deck, draw.rail.on && draw.round === 7, draw.rail.on ? draw.round : 0, railTransition(draw), draw.rail.arrival, chosenHelper67(draw), draw.round, draw.t);
			let batch = this.batch;
			batch.start();
			!draw4 && (draw.rail.on || draw.rail.mode >= 0) && (draw.round === 7 && helperFunction81(draw, batch, numericValue26 * (1 - draw.rail.deck)), draw.round === 8 && helperFunction82(draw, batch), helperFunction87(draw, batch, this.compact));
			this.doors.draw(draw, alphaValue.heading, draw4);
			let drawFallbackValue = draw.volley !== this.lastVolley && this.lastVolley !== -1;
			this.lastVolley = draw.volley;
			let fireLine = draw.fireLine;
			if (this.lastReach !== fireLine && (this.lastReach > 0 && fireLine > this.lastReach && (this.oldReach = this.lastReach, this.rangeAt = this.seconds), this.lastReach = fireLine), !draw4 && !draw.chest && !draw.warning && !draw.boss && this.settings.fx > 0) {
				let clampedValue = clamp((this.seconds - this.rangeAt) / .88, 0, 1), drawChosenValue2 = clampedValue === 1 ? fireLine : this.oldReach + (fireLine - this.oldReach) * (1 - (1 - clampedValue) ** 3);
				if ((!draw.gate || draw.gate.d < drawChosenValue2 - 6) && !draw.hazards.length && draw.reach > 0) {
					let drawChosenValue = clampedValue < 1 ? 9437183 : draw.gun.tint;
					for (let drawItem of [-1, 1]) batch.segment("tracer", drawItem * 5.22, .13, -drawChosenValue2, drawItem * 6.04, .13, -drawChosenValue2, .092, drawChosenValue), batch.segment("tracer", drawItem * 6.04, .13, -drawChosenValue2, drawItem * 6.04, .13, -drawChosenValue2 + 1.17, .081, drawChosenValue), clampedValue < 1 && this.light(5.64 * drawItem, .21, -drawChosenValue2, 1.62 * (1 - clampedValue), drawChosenValue);
				}
			}
			let drawConstantValue = 10345727, drawNumericValue = 0, clampedValue = clamp((.91 - this.camera.aspect) / .49, 0, 1), drawChosenValue = draw4 ? alphaValue.intro : 0;
			for (let squad of draw.squads) {
				let counterValue = drawNumericValue++, drawProduct = (counterValue % 2 ? -1 : 1) * .484, zCoord = squad.z, xCoord = squad.x;
				if (batch.at("shadow", xCoord * (1 + drawChosenValue * (.58 + 1.08 * clampedValue)), .018, zCoord * (1 - drawChosenValue * 2.43) + drawChosenValue * .61, 1.68 + drawChosenValue, 1, 1.257 + drawChosenValue * .48), !draw4) {
					let drawChosenValue = counterValue ? .78 : 2.04;
					batch.at("sundial", xCoord + .43 * drawChosenValue, .027, zCoord + .32 * drawChosenValue, 1.36 * drawChosenValue, 1, 2.15 * drawChosenValue, .879);
				}
				let drawConditionFlag = counterValue === 0;
				if ((squad.flash > 0 || drawConditionFlag && drawFallbackValue) && !draw4) {
					let blueChannel = draw.load.gun, drawChosenValue = drawConditionFlag ? blueChannel === "rail" || blueChannel === "glacier" ? 8844543 : blueChannel === "arc" ? 8568063 : blueChannel === "seeker" || blueChannel === "prism" ? 6619119 : blueChannel === "nova" ? 16747554 : 16763747 : drawConstantValue, drawChosenValue2 = drawConditionFlag ? drawFallbackValue ? 1 : Math.min(1, squad.flash / Math.min(.056, draw.reload * .53)) : squad.flash / .056, drawTotal = xCoord + drawProduct + Math.sin(squad.yaw) * 1.1, drawTotal2 = 1.26 + (drawNumericValue === 1 ? .22 : 0), drawDifference = zCoord - 1.51;
					if (this.light(drawTotal, drawTotal2, drawDifference, (.28 + .82 * drawChosenValue2) * (drawConditionFlag ? 1.49 : .43), drawChosenValue), drawConditionFlag && this.settings.fx > 0) {
						let drawProduct = drawChosenValue2 * Math.min(1, this.settings.fx), drawProduct2 = (draw.gun.gap > .32 ? 2.08 : 1.31) * drawProduct * (1 + Math.min(.38, draw.gearLevel.gun * .055));
						this.streaks.push(drawTotal, drawTotal2, drawDifference, drawTotal + Math.sin(squad.yaw) * drawProduct2, drawTotal2 + .07, drawDifference - drawProduct2, .165 * drawProduct, drawChosenValue);
						for (let drawItem of [-1, 1]) this.streaks.push(drawTotal + drawItem * .49 * drawProduct, drawTotal2 + .08, drawDifference - .51 * drawProduct, drawTotal, drawTotal2, drawDifference, .102 * drawProduct, drawChosenValue, .98, 0, 16776941);
					}
					this.batch.at("flare", drawTotal, drawTotal2, drawDifference - .14, .131, .144, .51 * drawChosenValue2, -squad.yaw);
					drawNumericValue <= (this.compact ? 3 : 8) && this.burst(drawTotal, drawTotal2, drawDifference - .27, drawConditionFlag ? .47 + drawChosenValue2 * .87 : .36 + squad.flash * 5, drawChosenValue, .19);
				}
			}
			if (helperFunction111(batch, draw, this.seconds, draw3, drawChosenValue, clampedValue, this.compact), draw.late.pulse > 0 && !draw.warning && !draw4 && this.settings.fx > 0) {
				let drawDifference = 1 - draw.late.pulse / .66;
				for (let drawComputedValue = -1; drawComputedValue <= 1; drawComputedValue += 2) {
					let drawTotal = draw.x + drawComputedValue * (1.45 + .68 * drawDifference);
					batch.at("spark", drawTotal, 1.03 + .72 * drawDifference, -.71, .17, .32, .17, 0, drawDifference * 4, -drawComputedValue * .4, draw.late.tone);
					batch.segment("tracer", drawTotal, 1.03 + .72 * drawDifference, -.71, drawTotal + .41 * drawComputedValue, 1.3, -1.64 - 4 * drawDifference, .086 * (1 - drawDifference), draw.late.tone);
				}
			}
			for (let enemy of draw.enemies) {
				if (enemy.hp <= 0 || enemy.trait >= 23 && enemy.age < .55 || !draw4 && enemy.d < -.25) continue;
				let drawProduct = enemy.r * 3.77;
				if ((enemy.trait < 23 || enemy.age >= 1.18) && batch.at("shadow", enemy.x, .13, -enemy.d, drawProduct, 1, drawProduct * .872), enemy.officer >= 4) {
					let drawRemainder = (draw.info.boss + enemy.officer - 3) % 5, drawChosenValue = enemy.officer === 4 ? 11760895 : 7060991;
					batch.at("king" + drawRemainder, enemy.x, .28 + .14 * Math.sin(3 * enemy.age), -enemy.d, .48, .48, .48, -.09 * enemy.x, 0, 0, drawChosenValue);
					batch.at("ring", enemy.x, .09, -enemy.d, 1.85, 1, 1.85, 0, 0, 0, drawChosenValue);
					draw.boss && !draw.warning && batch.segment("tracer", enemy.x, enemy.y, -enemy.d, draw.boss.x, draw.boss.y, -draw.boss.d, .063, drawChosenValue);
					continue;
				}
				if (enemy.trait === 21 || enemy.trait === 22 ? (batch.at("hookCar", enemy.x, .04, -enemy.d, 1.31, 1.31, 1.31, -enemy.dx * .047, 0, 0, enemy.hit > .052 ? 16771532 : 16777215), enemy.trait === 21 && !draw.warning && batch.segment("tracer", enemy.x + 1, 1.69, -enemy.d, 6.29, 3.54, -4.35 - .62 * Math.sin(draw.t * 1.1) - 8.75 * clamp((draw.rail.nextLock - draw.t) / 2.86, 0, 1), .093, 16733499)) : draw.rail.on && draw.round === 8 && enemy.kind === "node" ? helperFunction84(enemy, batch, this.seconds) : helperFunction112(batch, enemy, this.seconds, draw3, draw.info.boss, this.compact), enemy.officer) {
					let drawConditionFlag = enemy.mark < gateChance - 1e-5, drawChosenValue = drawConditionFlag ? 16761399 : 7012323;
					batch.at("ring", enemy.x, .14, -enemy.d, 2.12, 1, 2.12, 0, 0, 0, drawChosenValue);
					drawConditionFlag && (batch.at("shell", enemy.x, 1.53, -enemy.d, 2.57, 2.42, 2.57), batch.at("powerRing", enemy.x, 1.72, -enemy.d + 1.04, .97, .97, .97, 0, 0, this.seconds * 1.8));
					let drawChosenValue2 = enemy.officer === 1 ? "claw" : enemy.officer === 2 ? "jet" : "sunShield";
					for (let drawItem of [-1, 1]) {
						let drawComputedValue = Math.sin(this.seconds * 2.46), drawTotal = enemy.x + drawItem * (1.34 + .17 * drawComputedValue), drawTotal2 = enemy.y + .12 + .28 * drawComputedValue;
						batch.at(drawChosenValue2, drawTotal, drawTotal2, -enemy.d, .76, .76, .76, .12, drawItem * .21, drawItem * (.35 + drawComputedValue * .27), drawChosenValue);
					}
				} else if (enemy.drop && enemy.age < numericValue29 && !draw.warning) {
					let drawDifference = 1 - enemy.age / numericValue29;
					batch.at("ring", enemy.x, .09, -enemy.d, .88, 1, .88, 0, 0, 0, 16742715);
					batch.at("tracer", enemy.x, 1.27 + drawDifference, -enemy.d - .28, .075, 2.8 * drawDifference, .07, 0, 0, 0, 16759133);
				}
				if (enemy.kind === "block" && batch.at("ring", enemy.x, .083, -enemy.d, 1.32, 1, 1.32, 0, 0, 0, 16724770), enemy.kind === "node" && !(draw.rail.on && draw.round === 8)) {
					if (draw.round >= 6) {
						let motif = getBoss(draw.round).motif;
						if (motif === 2) batch.at("ring", enemy.x, enemy.y, -enemy.d, 1.32, 1, 1.32, 0, ratio2, .4, 3538912), batch.at("debris", enemy.x, enemy.y, -enemy.d - .55, 1.88, 1.45, 1.22, 0, 0, enemy.phase * .37, 2904699);
						else if (motif === 3) {
							batch.at("debris", enemy.x, enemy.y, -enemy.d - .49, 2.83, 1.94, 1.6, 0, 0, 0, 2700877);
							for (let drawItem of [-1, 1]) batch.at("tracer", enemy.x + drawItem * .94, .39, -enemy.d, .23, .19, 13, 0, 0, 0, 16764228);
						} else motif === 4 && (batch.at("king4", enemy.x, enemy.y - .87, -enemy.d, .57, .57, .57, -enemy.x * .071, 0, 0, 16685823), batch.at("shell", enemy.x, enemy.y, -enemy.d, 1.64, 1.97, 1.64), batch.at("spark", enemy.x, enemy.y + 1.35, -enemy.d, .7, 1, .7, 0, this.seconds, 0, 16739534));
					}
					batch.at("ring", enemy.x, enemy.y, -enemy.d + 1.18, 1.04, 1, 1.04, 0, ratio2, 0, 16763448);
					this.light(enemy.x, enemy.y, -enemy.d + 1.2, 2.13, 16740125);
					let drawFallbackValue = draw.boss?.x || 0;
					batch.segment("tracer", drawFallbackValue, 2.21, -enemy.d - 1.021, enemy.x, enemy.y, -enemy.d, .116, 16764728);
				}
				enemy.kind === "cache" && batch.at("ring", enemy.x, .075, -enemy.d, 1.03, 1, 1.03, 0, 0, 0, 16765973);
				enemy.hit > .031 && (this.light(enemy.x, enemy.y, -enemy.d + .449, 1.331, enemy.cold > 0 ? 8908287 : 16755029), this.burst(enemy.x, enemy.y, -enemy.d + .496, 1.491, enemy.cold > 0 ? 125695 : 16732178, 1 - enemy.hit / .081));
				enemy.cold > 0 && batch.at("ring", enemy.x, .12, -enemy.d, enemy.r * 1.31, 1, enemy.r * 1.36, 0, 0, 0, 1436927);
				enemy.burn > 0 && enemy.kind !== "boss" && this.light(enemy.x, enemy.y + .25, -enemy.d, 1.3 + .45 * Math.sin(enemy.age * 12), 16734492);
			}
			if (draw.incident?.kind === constantValue66 && !draw.warning && draw.sector.fork.task < 0) for (let drawItem of [-1, 1]) {
				let drawProduct = 3.4 * drawItem, drawChosenValue = drawItem > 0 ? 5177312 : 16760375;
				batch.at("ring", drawProduct, .08, -5.1, 1.6, 1, 1.6, 0, 0, 0, drawChosenValue);
				batch.at(drawItem > 0 ? "cache" : "spark", drawProduct, .67 + .22 * Math.sin(draw.t * 4), -5.1, 1.1, 1.2, 1.1, this.seconds * 1.7, 0, 0, drawChosenValue);
				this.light(drawProduct, .82, -5.05, 2, drawChosenValue);
			}
			else if (draw.incident && draw.incident.kind >= 11 && !draw.warning) {
				let target = draw.sector.target, drawDifference = draw.incident.kind - 11, drawChosenValue = draw.sector.hot ? 4781823 : 16764465;
				if (batch.at("ring", target, .08, -4.35, 1.3, 1, 1.36, 0, 0, 0, drawChosenValue), drawDifference === 1 || drawDifference === 5 || drawDifference === 10 || drawDifference === 15 || draw.incident.kind === constantValue66 && draw.sector.fork.task >= 7) batch.at("drone-ally", target, 1.04 + .22 * Math.sin(draw.t * 4), -5.8, .86, .86, .86, .31 * Math.sin(draw.t * 4));
				else if (drawDifference === 2 || drawDifference === 6 || drawDifference === 11 || drawDifference === 13) for (let drawItem of [-1, 1]) batch.at("tracer", target + drawItem * 1.25, .093, -8, .058, .052, 7, 0, 0, 0, drawChosenValue);
				else batch.at("spark", target, 1.03, -5.34, .416, .753, .41, draw.t * 3, .19, .19, drawChosenValue), batch.at("light", target, 1.21, -5.34, 1.9, 1.9, 1, 0, 0, 0, drawChosenValue);
			}
			if ((draw.incident?.kind === 3 || draw.incident?.kind === 6) && !draw.warning) {
				let { x: incident, end: incident2, time: incident3 } = draw.incident, clampedValue = clamp((incident2 - draw.t - 1.45) / (incident2 - incident3 - 1.45), 0, 1), drawTotal = 3.6 + 17 * clampedValue;
				batch.at("ring", incident, .12, -3.6, constantValue67, 1, constantValue67, 0, 0, 0, 16767816);
				batch.at("cache", incident, .31 + clampedValue * 3.5, -drawTotal, 1.35, 1.35, 1.35, 0, this.seconds, .1);
				this.light(incident, .42 + clampedValue * 3.4, -drawTotal, 2.43, 16768357);
			}
			if (draw.chest) {
				let { x: chest, y: chest2, d: chest3, age: chest4 } = draw.chest, drawTotal = 1.68 + .14 * Math.sin(chest4 * 7);
				batch.at("shadow", chest, .023, -chest3, 3.56, 1, 2.7);
				batch.at("ring", chest, .085, -chest3, drawTotal, 1, drawTotal, 0, 0, 0, 16764472);
				batch.at("treasure", chest, chest2, -chest3, 1, 1, 1, .13 * Math.sin(chest4 * 3.7));
				this.light(chest, chest2 + 1.61, -chest3 - .46, 4.18, 16760858);
				for (let drawNumericValue = 0; drawNumericValue < 10; drawNumericValue++) {
					let drawTotal = drawNumericValue * 2.4 + chest4 * .96, drawTotal2 = chest2 + .19 + (chest4 * 2.41 + drawNumericValue * .37) % 3.21, drawTotal3 = chest + Math.cos(drawTotal) * 1.46, drawTotal4 = -chest3 + Math.sin(drawTotal) * 1.11;
					this.streaks.push(drawTotal3, drawTotal2, drawTotal4, drawTotal3, drawTotal2 + .27, drawTotal4, .065, 16770674, .92);
				}
			}
			if (draw.boss) {
				let boss = draw.boss;
				if (batch.at("shadow", boss.x, .02, -boss.d, 10.8, 1, 7.62), draw.rail.on && draw.round === 8 ? helperFunction83(boss, batch, this.seconds) : draw.round >= 9 ? helperFunction77(batch, draw, boss, this.seconds, draw3) : helperFunction112(batch, boss, this.seconds, draw3, draw.info.boss, this.compact), draw.round >= 6) {
					if (getBoss(draw.round).motif === 5) for (let drawItem of [-1, 1]) batch.at("jet", boss.x + drawItem * 3.1, boss.y + .46, -boss.d, .78, .78, .78, 0, 0, drawItem * .26);
					if (draw.warning?.style === 6) {
						let spot = draw.warning.spots[0], drawDifference = -4.3 - 9 * draw.warning.ttl / draw.warning.time;
						for (let drawItem of [-1, 1]) batch.segment("tracer", spot + drawItem * .72, .68, drawDifference, spot + drawItem * 1.35, .17, drawDifference - 2.76, .104, 16740145);
					}
					let xCoord = draw.warning?.art;
					if (xCoord && !xCoord.open) {
						let warning = draw.warning, kind = xCoord.kind, drawProduct2 = this.seconds * 1.74, drawFallbackValue = kind === "R" || kind === "M", drawChosenValue = kind === "M" ? 16746463 : kind === "R" ? 12621823 : kind === "C" ? 16759351 : 7068671;
						for (let drawItem of [-1, 1]) {
							let drawProduct = drawItem * (2.62 + .22 * Math.cos(drawProduct2)), drawTotal = boss.x + drawProduct, drawTotal2 = boss.y + .34 + Math.sin(drawProduct2) * .32 * drawItem;
							if (batch.at("ring", drawTotal, drawTotal2, -boss.d + 1.24, .68, 1, .68, 0, ratio2, drawProduct2 * drawItem, drawChosenValue), batch.at("spark", drawTotal, drawTotal2, -boss.d + 1.24, .32, .33, .36, 0, drawProduct2, drawProduct2 * .76, drawChosenValue), batch.segment("tracer", boss.x, boss.y + .2, -boss.d + 1.12, drawTotal, drawTotal2, -boss.d + 1.24, .042, drawChosenValue), drawFallbackValue || kind === "C" || kind === "P") {
								let spot = warning.spots[drawItem < 0 || warning.spots.length === 1 ? 0 : 1], clampedValue = clamp(spot, -5.92, 5.92);
								batch.segment("tracer", drawTotal, drawTotal2, -boss.d + 1.24, clampedValue, .12, -5.4, .034, drawChosenValue);
								batch.at("ring", clampedValue, .15, -5.4, .65, 1, .65, 0, 0, 0, drawChosenValue);
							}
							if (kind === "F" || kind === "S" || kind === "L") {
								let drawChosenValue = kind === "F" && !xCoord.locked ? drawItem * 2.72 : warning.safe + drawItem * 1.24;
								batch.segment("tracer", drawChosenValue, .15, -4.28, drawChosenValue, .15, -10.2, .055, 6422477);
							}
						}
					}
					if (draw.warning?.style !== undefined) {
						let drawChosenValue = draw.warning.fatal ? 2.4 : 1.46;
						batch.at("ring", boss.x, boss.y + .5, -boss.d + 1.05, drawChosenValue, 1, drawChosenValue, 0, ratio2, this.seconds, draw.warning.fatal ? 16728938 : 16758074);
					}
				}
				(!draw.rail.on || draw.round !== 8) && this.light(boss.x, 2.12, -boss.d + 2, 2.31, 16677171);
				draw.round >= 9 && helperFunction79(draw, batch, boss, this.seconds);
				draw.warning?.weapon && helperFunction67(batch, draw, boss, draw.warning.weapon);
				(draw.nodes || draw.bossGuard > 0 || draw.warning?.weapon?.ward || draw.warning?.art && !draw.warning.art.open) && !(draw.rail.on && draw.round === 8) && (batch.at("ring", boss.x, .141, -boss.d, 3.462, 1, 3.462, 0, 0, 0, 5893375), batch.at("shell", boss.x, 1.772, -boss.d, 3.56, 3.65, 2.74));
			}
			if (!draw4) {
				this.hazard(draw);
				this.shots(draw, draw3);
				this.salvos.draw(draw, draw2, this.seconds, this.settings.fx, this.compact, this.streaks);
				helperFunction94(draw, batch, this.arcs, this.seconds, this.settings.fx);
				helperFunction97(draw, batch, this.arcs, this.settings.fx * (this.compact ? .53 : 1));
				let gate = draw.gate;
				if (gate) {
					let drawChosenValue = draw.x < 0 ? -1 : 1;
					if (gate.power[drawChosenValue > 0 ? 1 : 0] > 0 && isPenaltyEffect(draw.choose(gate)) && Math.abs(Math.abs(draw.x) - 3.14) < 1.66) {
						let drawProduct = drawChosenValue * 3.14, drawDifference = -gate.d - .62, drawTotal3 = drawProduct + Math.sin(this.seconds * 51) * 1.024, drawTotal4 = 1.66 + Math.cos(39 * this.seconds) * .78;
						batch.segment("tracer", draw.x + .16, 1.51, -1.19, drawTotal3, drawTotal4, drawDifference, .047, 16775068);
						this.light(drawTotal3, drawTotal4, drawDifference + .32, 1.843, 16757032);
						for (let drawNumericValue = 0; drawNumericValue < 11; drawNumericValue++) {
							let drawTotal = drawTotal3 + Math.cos(this.seconds * 19 + drawNumericValue * 1.72) * .68, drawTotal2 = drawTotal4 + Math.sin(this.seconds * 13 + drawNumericValue * 1.72) * .68;
							batch.segment("spark", drawTotal, drawTotal2, drawDifference + .39, drawTotal3 + (drawTotal - drawTotal3) * 1.62, drawTotal4 + (drawTotal2 - drawTotal4) * 1.52, drawDifference + .682, .077, 16769132);
						}
					}
				}
				if (draw.burstTimer > 0 && !draw.warning && !draw.hazards.length) {
					let drawDifference2 = 1 - draw.burstTimer / 1.13, drawDifference3 = .92 - drawDifference2 * 46, drawProduct = this.jetSide * (-5.2 + 6.24 * drawDifference2), drawTotal2 = 5.7 + drawDifference2 * drawDifference2 * 6.16;
					batch.at("jet", drawProduct, drawTotal2, drawDifference3, .88, .88, .88, -this.jetSide * .121, drawDifference2 * .272, this.jetSide * (-.291 + drawDifference2 * .39));
					for (let drawItem of [-1, 1]) {
						let drawTotal = drawProduct + drawItem * .63;
						this.light(drawTotal, drawTotal2, drawDifference3 + 1.89, 3, 6551551);
						this.streaks.push(drawTotal, drawTotal2, drawDifference3 + 1.84, drawTotal - .67, drawTotal2 - drawDifference2 * 1.064, drawDifference3 + 6.8, .22, 5693439);
						this.streaks.push(drawTotal, drawTotal2, drawDifference3 + 1.84, drawTotal - .44, drawTotal2 - drawDifference2 * .739, drawDifference3 + 4.62, .127, 16777215);
						let drawDifference = 11 - drawDifference2 * 38;
						this.streaks.push(drawProduct + drawItem * 2.1, drawTotal2, drawDifference3 + .6, drawItem * 4.01, .11, drawDifference, .112, 16768322);
					}
					for (let drawNumericValue = 0; drawNumericValue < 6; drawNumericValue++) {
						let drawRemainder = (drawDifference2 * 9 + drawNumericValue * .17) % 1, drawDifference = drawNumericValue * 2.1 - 5.31, drawTotal = -drawDifference2 * 36 + drawRemainder * 3;
						this.light(drawDifference, .21 + drawRemainder * .81, drawTotal, 3.31 * (1 - drawRemainder), 16760131);
						batch.at("ring", drawDifference, .05, drawTotal, .24 + drawRemainder * 1.12, 1, .24 + drawRemainder * 1.12, 0, 0, 0, 16756016);
					}
				}
				if (batch.at("captainRing", draw.x, .076, 0), draw.mech) {
					for (let drawItem of [-1, 1]) this.light(draw.x + drawItem * .751, .83, .702, .75 + .61 * draw.mechFlash, 3140351), this.streaks.push(draw.x + drawItem * .74, .77, .71, draw.x + drawItem * .73, .22, 1.06, .106, 6422015);
					if (draw.mechFlash > 0) {
						let drawTotal = 1.15 + (1 - draw.mechFlash / .42) * 1.15;
						batch.at("ring", draw.x, .26, 0, drawTotal, 1, drawTotal, 0, 0, 0, 16759609);
					}
				}
				if (draw.invincible > .05 || draw.armor > 0 && (draw.rules === 790 || !draw.rail.on)) {
					let drawTotal2 = 1.28 + .097 * Math.sin(this.seconds * 6.2);
					batch.at("ring", draw.x, .208, 0, drawTotal2, 1, drawTotal2, 0, 0, 0, 3730943);
					batch.at("shell", draw.x, .955, 0, drawTotal2 * .92, drawTotal2 * 1.021, drawTotal2 * .98);
					for (let drawNumericValue = 0; drawNumericValue < draw.armor; drawNumericValue++) {
						let drawTotal = this.seconds * .8 + (drawNumericValue - draw.armor * .5) * 6.283 / Math.max(3, draw.armor);
						this.light(draw.x + Math.cos(drawTotal) * drawTotal2, 1 + Math.sin(drawTotal * 2) * .22, Math.sin(drawTotal) * drawTotal2, .57, 1236479);
					}
				}
				this.special(draw2, draw);
			}
			batch.end();
			this.streaks.end();
			this.arcs.end();
			this.alloy.end();
			this.locator.draw(draw, this.camera);
			this.renderer.shadowMap.enabled && this.seconds - this.shadowAt >= 1 / 60 - .001 && (this.shadowAt = this.seconds, this.renderer.shadowMap.needsUpdate = true);
			this.renderer.render(this.scene, this.camera); window.__ER_OVERLAY && window.__ER_OVERLAY(); /* douyin: HUD/UI composite */
		}
	};
	var numericValue30 = 10, constantValue77 = 4, dataObject48 = {
		gun: 22,
		troop: 20,
		wing: 55
	};
	var dataObject49 = {
		gun: 3.8,
		troop: 5
	}, constantValue78 = 1.8, GameClass53 = class {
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
			return active ? 1 + dataObject48[active === "troop" && this.wings > 0 ? "wing" : active] / 100 : 1;
		}
		grant(grant) {
			this.earned = true;
			this.unlocked = grant;
			this.ready = .48;
		}
		afterChest(afterChest) {
			this.advance();
			afterChest.revision >= 791 && afterChest.round === numericValue30 && this.route && this.picks >= numericValue30 && this.grant(afterChest.elapsed);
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
				select3 && (this.path = select2, !this.earned && (this.picks++, select.revision === 790 && this.picks === constantValue77 && this.grant(select.elapsed)));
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
			this.earned = !!this.route && (restore3 ? this.picks >= constantValue77 : restore2 > numericValue30 && this.picks >= numericValue30);
			this.advance();
			!restore3 && this.active && restore2 === numericValue30 + 1 && (this.ready = .48);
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
					let radius;
					for (let enemy of event.enemies) enemy.kind === "node" && enemy.hp > 0 && enemy.d > 0 && enemy.d <= event.engagement + 1.72 && (!radius || Math.abs(enemy.x - event.x) < Math.abs(radius.x - event.x)) && (radius = enemy);
					radius && (targetResult = radius);
				} else event.boss.d <= event.engagement + 1.72 && (targetResult = event.boss);
			}
			if (!targetResult) {
				this.ready = .12;
				return;
			}
			if (this.fired = event.elapsed, this.casts++, this.ready = dataObject49[active], this.aim = targetResult.x, this.depth = targetResult.d, this.from = event.x, active === "troop") {
				event.soldiers < 24 && event.recruit(Math.min(event.revision >= 791 ? 4 : 2, 24 - event.soldiers));
				this.wings = constantValue78;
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
	var items129 = [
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
	], { min: math85, max: math86, abs: math87, sin: math88, cos: math89, sign: math90, floor: floorFn } = Math, items130 = [
		"超频",
		"回盾",
		"补给",
		"削盾",
		"星核",
		"引爆"
	], GameClass54 = class {
		constructor() {
			this.fork = new GameClass44();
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
		set(entry, timeValue) {
			if (this.fork.reward = 0, this.title = this.stageName = "", this.wins = 0, this.progress = this.hold = this.count = 0, entry.round < 9) return;
			let round = entry.round, floorFnResult2 = floorFn((round - 9) / 2), localValue15 = items129.length, alphaValue = math85(localValue15, floorFnResult2 + 1);
			this.band = math85(8, floorFn(entry.score / 5e6));
			let seededRngResult = seededRng(entry.seed ^ Math.imul(floorFnResult2 + 1, 54301));
			this.primary = floorFnResult2 < localValue15 ? floorFnResult2 : (floorFnResult2 * 7 + floorFn(floorFnResult2 / localValue15) * 3) % localValue15;
			this.secondary = (this.primary + 1 + floorFn(seededRngResult() * math86(1, alphaValue - 1))) % alphaValue;
			this.stageName = items129[this.primary][0];
			let items68 = [];
			for (let numericValue22 = 1; numericValue22 < timeValue.gates.length - 1; numericValue22++) {
				let time = timeValue.gates[numericValue22].time;
				timeValue.gates[numericValue22 + 1].time - time < 10 || timeValue.incidents.some((incident) => incident.time > time - 2 && incident.time < time + 10) || items68.push(time);
			}
			let localValue16 = new Set(), height = math85(items68.length, alphaValue, 2 + +(round >= 14) + +(round >= 24) + +(this.band >= 4));
			for (let numericValue24 = 0; numericValue24 < height; numericValue24++) {
				let floorFnResult = floorFn((numericValue24 + .26 + .39 * seededRngResult()) * items68.length / height), total2 = items68[floorFnResult] + .89, chosenValue2 = numericValue24 === 0 ? this.primary : numericValue24 === 1 ? this.secondary : (this.primary + 3 * numericValue24 + round + floorFn(seededRngResult() * alphaValue)) % alphaValue;
				for (; localValue16.has(chosenValue2);) chosenValue2 = (chosenValue2 + 1) % alphaValue;
				localValue16.add(chosenValue2);
				let product5 = (seededRngResult() < .5 ? 1 : -1) * (round % 2 ? .9 : 1) * (3.6 + .57 * seededRngResult()), remainder = (numericValue24 + this.band + round + floorFn(seededRngResult() * items130.length)) % items130.length;
				timeValue.incidents.push({
					kind: 11 + chosenValue2,
					time: total2,
					end: total2 + 6.58,
					x: product5,
					offer: remainder
				});
				let computedValue = Math.ceil((31 + 1.7 * math85(42, round)) * (1 + round * 1.62 + .32 * round * round + .031 * round * round * round) * timeValue.pace.unit);
				for (let numericValue23 = 0; numericValue23 < 3; numericValue23++) for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
					let product3 = math90(product5) * (numericValue23 % 2 ? -1 : 1), difference = numericValue22 / 7 - .5, chosenValue = chosenValue2 % 3 === 0 ? difference * 10.2 : chosenValue2 % 3 === 1 ? product3 * (1.72 + difference * 6.6) : product3 * (numericValue22 % 2 ? 1 : -1) * (2.83 + difference * 4.7);
					timeValue.queue.push({
						kind: numericValue23 === 1 && numericValue22 === 3 ? "tank" : chosenValue2 % 4 === 2 ? "drone" : "grunt",
						x: chosenValue,
						t: total2 + .16 + numericValue23 * 1.71 + numericValue22 * .072,
						d: 19.2 + math87(difference) * 3.52,
						hp: computedValue,
						speed: 8.75 + seededRngResult() * 1.6,
						pattern: (floorFnResult2 + numericValue24 + numericValue23) % 4,
						phase: 6.28 * seededRngResult(),
						aggressive: false,
						trait: numericValue23 === 2 && numericValue22 === 2 ? 9 : 0,
						drop: true
					});
				}
			}
			helperFunction88(entry, timeValue, items68);
			timeValue.queue.sort((leftItem, rightItem) => leftItem.t - rightItem.t);
			timeValue.incidents.sort((leftItem, rightItem) => leftItem.time - rightItem.time);
		}
		start(start, start2) {
			if (start2.kind === constantValue66) {
				this.fork.begin();
				this.title = this.fork.title;
				this.target = -3.4;
				this.hot = true;
				return;
			}
			this.title = items129[start2.kind - 11][0];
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
			if (step.kind === constantValue66) {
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
			let stepDifference = step5.t - step.time, stepState = math90(step.x), stepDifference2 = step.kind - 11, stepChosenValue = step5.round < 41 ? 0 : (floorFn((step5.round - 41) / 2) + stepDifference2) % 4, stepChosenValue2 = stepChosenValue === 1 ? step.x * (.83 + .21 * math89(stepDifference * 2.48)) : stepChosenValue === 2 ? stepState * (2.58 + .98 * math88(stepDifference * 1.63)) : step.x;
			this.radius = stepChosenValue === 3 ? 1.03 : 1.26;
			let colorValue = math86(0, step5.kills - this.startingKills);
			this.startingKills = step5.kills;
			this.hot = true;
			let stepHandler = (step, step2, step3, step4 = .24) => {
				this.target = step;
				this.need = step3;
				math87(step5.x - step) < this.radius ? this.hold += simStep / step2 : this.hold = math86(0, this.hold - simStep * step4);
				this.hold >= 1 && this.advance(step5);
			}, stepHandler2 = (step, step2, step3) => {
				this.target = step;
				this.need = step3;
				math87(step5.x - step) < this.radius && (this.hold += colorValue / step2);
				this.hold >= .9999 && this.advance(step5);
			};
			switch (stepDifference2) {
				case 0:
					stepHandler(this.count ? -stepChosenValue2 : stepChosenValue2, .39, 2);
					break;
				case 1:
					stepHandler(stepChosenValue2 * math89(.81 * stepDifference), 2.55, 1, .045);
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
					stepHandler(stepChosenValue2 * math88(stepDifference * .72 + .68 * math88(stepDifference * 1.6)), 2.29, 1, .03);
					break;
				case 6:
					stepHandler2(this.count ? -stepChosenValue2 : stepChosenValue2, 4, 2);
					break;
				case 7:
					stepHandler(this.count % 2 ? 0 : this.count ? -stepChosenValue2 : stepChosenValue2, this.count % 2 ? .22 : .43, 4);
					break;
				case 8:
					this.hot = stepDifference % 1.32 > .46;
					this.target = (floorFn(stepDifference / 1.32) % 2 ? 1 : -1) * stepChosenValue2;
					this.need = 3;
					this.hot && math87(this.target - step5.x) < 1.3 && step5.t - this.last > .91 && this.advance(step5);
					break;
				case 9:
					stepHandler(this.count ? this.count === 1 ? stepChosenValue2 : -stepChosenValue2 : 0, this.count ? .24 : 1.2, 3);
					break;
				case 10:
					stepHandler((this.count ? -stepState : stepState) * (2.75 + math88(2.4 * stepDifference) * 1.9), .73, 2, .05);
					break;
				case 11:
					this.target = step5.x;
					this.need = 14;
					colorValue > 0 ? (this.count += colorValue, this.last = step5.t) : step5.t - this.last > 1.7 && (this.count = 0);
					break;
				case 12:
					stepHandler(this.count === 1 ? -stepChosenValue2 : stepChosenValue2, .35, 3);
					break;
				case 13:
					this.count ? stepHandler(0, .77, 2) : stepHandler2(stepChosenValue2 * .6, 5, 2);
					break;
				case 14:
					stepHandler(this.count % 2 ? -4.68 * stepState : 4.68 * stepState, .36, 4);
					break;
				case 15:
					stepHandler2(stepChosenValue2 * math88(stepDifference * .97), 7, 1);
					break;
			}
			if (this.progress = math85(1, (this.count + this.hold) / this.need), !(this.count < this.need)) {
				if (step5.incident = undefined, this.wins++, this.credits++, step5.late.completed++, step5.charge(27), step5.overdrive = math86(step5.overdrive, 3.6), this.reward === 0 && (step5.overdrive = math86(step5.overdrive, 7.5)), this.reward === 1 && step5.addArmor(2), this.reward === 2 && step5.heal(Math.ceil(step5.maxHP * .156)), this.reward === 3 && (step5.late.bonus = true), this.reward === 4 && step5.coreCount++, this.reward === 5 && (step5.surgeCD = 0), step5.late.tier >= 11 && (step5.charge(100), step5.surgeCD = 0), this.credits % 3 === 0 && (step5.charge(100), step5.surgeCD = 0, step5.coreCount++), step5.round >= 41 && step.offer !== undefined && step.end - step5.t > 2.3) {
					let stepRemainder = (stepDifference2 + 3 + floorFn(step5.round / 2)) % 3, stepItem = [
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
				step5.fx("rank", step5.x, 3, 1, 1, 6488014, this.title + " · " + (this.credits % 3 === 0 ? "连胜 · 星核 + 支援" : items130[this.reward]));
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
	var GameClass55 = class {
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
			if (insert.hp <= 0 || insert.kind === "block" || insert.officer && insert.mark < gateChance || insert.d < -.31 || insert.d - insert.r - .201 > insert3) return;
			let insertTotal = insert.r + .201, insertComputedValue = insert.x - insertTotal + 11 | 0, insertComputedValue2 = insert.x + insertTotal + 11 | 0, insertComputedValue3 = Math.max(0, insert.d - insertTotal + 3 | 0), insertComputedValue4 = Math.min(51, insert.d + insertTotal + 4 | 0);
			this.closest = Math.min(this.closest, insert.d - insertTotal);
			this.high = Math.max(this.high, insert.d + insertTotal + 1);
			for (let lengthValue = insertComputedValue3; lengthValue <= insertComputedValue4; lengthValue++) for (let height = insertComputedValue; height <= insertComputedValue2; height++) {
				let counterValue = ++this.active, insertTotal = (lengthValue << 5) + height;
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
				if (rebuildItem.hp <= 0 || rebuildItem.kind === "block" || rebuildItem.officer && rebuildItem.mark < gateChance || rebuildItem.d > rebuild2 + 1.72) continue;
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
			let seekDifference2 = seek2 - .32, radius, seekRatio = 1 / 0;
			if (seekDifference2 <= this.last) for (let seekConstantValue = 0; seekConstantValue < this.seeking; seekConstantValue++) {
				let target = this.targets[seekConstantValue];
				if (target.d < seekDifference2 || target.hp <= 0) continue;
				let seekComputedValue = Math.abs(seek - target.x);
				if (seekComputedValue > 10 + target.r) continue;
				let seekDifference = seekComputedValue * 1.52 + target.d * .48 - this.priority[seekConstantValue];
				seekDifference < seekRatio && (seekRatio = seekDifference, radius = target);
			}
			return seek3 && seek3.d >= seek2 && (!radius || radius.d > seek3.d) && Math.abs(seek - seek3.x) < 10 + seek3.r ? seek3 : radius;
		}
	};
	var numericValue31 = 4.5, numericValue32 = 1, constantValue79 = 3, GameClass56 = class {
		constructor(entry, timeValue) {
			this.sign = entry;
			this.name = timeValue;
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
	}, GameClass57 = class {
		constructor(numericValue22) {
			this.sides = [new GameClass56(-1, "左"), new GameClass56(1, "右")];
			this.count = 0;
			this.rewards = 0;
			this.boostUntil = 0;
			this.quota = numericValue22 === 1 ? 30 : numericValue22 < 4 ? 60 : numericValue22 < 7 ? 90 : 120;
			this.limit = 10 + Math.min(12, Math.floor((numericValue22 - 1) / 2) * 3);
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
			return sideResult.active || (sideResult.pressure = Math.min(this.limit, sideResult.pressure + (leak2 ? 3 : 1)), sideResult.pressure < this.limit) ? false : (sideResult.until = leak3 + numericValue31, sideResult.hold = sideResult.defeated = 0, sideResult.flashUntil = 0, true);
		}
		tick(tick, tick2, tick3) {
			if (!tick.active) return 0;
			if (tick2 * tick.sign >= .6 && (tick.hold += simStep), tick.hold >= numericValue32 - 1e-8 || tick.defeated >= constantValue79) return tick.reset(tick3, "守住"), tick.streak = 0, 1;
			if (tick3 >= tick.until) {
				let tickTotal = 3 + 4 * tick.streak;
				return tick.reset(tick3, "失守"), tick.streak = Math.min(tick.streak + 1, 2), tick.pressure = Math.ceil(this.limit * .5), -tickTotal;
			}
			return 0;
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
	var makeWaveResult9 = makeWave("opening", .74, .935, .67, .46, .21), makeWaveResult10 = makeWave("build", .86, .97, .96, .21, .12), makeWaveResult11 = makeWave("reward", .66, .94, .65, .39, .18), makeWaveResult12 = makeWave("build", 1.08, 1, 1.04, .12, .07), makeWaveResult13 = makeWave("surge", 1.46, 1.06, 1.36, -.075, .02), makeWaveResult14 = makeWave("surge", 1.54, 1.064, 1.57, -.09, 0), makeWaveResult15 = makeWave("approach", 1.06, 1.018, 1.08, 0, 0), makeWaveResult16 = makeWave("summit", 1.79, 1.088, 1.97, -.12, 0), items131 = [
		makeWaveResult11,
		makeWaveResult12,
		makeWaveResult14,
		makeWaveResult11,
		makeWaveResult12,
		makeWaveResult14,
		makeWaveResult11,
		makeWaveResult12,
		makeWaveResult15,
		makeWaveResult16
	];
	function dataObjectHelper29(numericValue22) {
		if (numericValue22 === 1) return makeWaveResult9;
		if (numericValue22 === 2) return makeWaveResult10;
		if (numericValue22 === 3) return makeWaveResult13;
		if (numericValue22 === 6) return makeWave("build", 1.44, 1.026, 1.48, .07, .14);
		if (numericValue22 === 7) return makeWave("surge", 1.69, 1.046, 1.72, -.03, .1);
		let chosenValue = numericValue22 === 8 ? makeWaveResult11 : items131[(numericValue22 - 1) % 10];
		if (numericValue22 < 6) return chosenValue;
		let computedValue = Math.min(1, Math.sqrt((numericValue22 - 6) / 32)), fallbackValue = chosenValue.mode === "surge" || chosenValue.mode === "summit", conditionFlag2 = chosenValue.mode === "reward";
		return {
			...chosenValue,
			unit: chosenValue.unit * (1 + computedValue * (fallbackValue ? 1.18 : conditionFlag2 ? .76 : 1)),
			boss: chosenValue.boss * (1 + computedValue * (fallbackValue ? 1.04 : conditionFlag2 ? .69 : .88)),
			delay: chosenValue.delay - .16 * computedValue
		};
	}
	var numericValue33 = 3.25, items132 = [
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
	], items133 = [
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
	function dataObjectHelper30(numericValue22, numericValue23, numericValue25) {
		let remainder = Math.floor(numericValue23 / 6) % 10, seededRngResult = seededRng(numericValue22 ^ Math.imul(numericValue25, 91373)), item2 = items133[remainder], alphaValue = dataObjectHelper29(numericValue25), mode = alphaValue.mode, conditionFlag2 = mode === "opening", conditionFlag3 = mode === "reward", fallbackValue9 = mode === "surge" || mode === "summit", total2 = 7.58 + Math.min(2.85, numericValue25 * .136), chosenValue8 = numericValue25 <= 10 ? item2.length : 20, computedValue = Math.round((chosenValue8 - 1) * clamp((numericValue25 - 2) / 8, 0, 1)), items68 = Array.from({ length: chosenValue8 }, (inputValue, numericValue22) => ({ time: numericValue33 + (numericValue22 + Math.floor(numericValue22 * computedValue / (chosenValue8 - 1))) * 5.91 })), computedValue2 = Math.floor(chosenValue8 / 2), chosenValue = numericValue25 === 1 ? 1 / 0 : numericValue25 === 2 ? items68[computedValue2].time : 0, items69 = [], items70 = [], vCoord = totalHelper14(numericValue25), blueChannel = computedValueHelper3(numericValue25), chosenValue9 = numericValue25 >= 128 ? (Math.floor((numericValue25 - 128) / 2) + numericValue22) % 10 : blueChannel, chosenValue10 = chosenValue9 < 1 ? 0 : (numericValue25 + Math.floor(numericValue22 / 11)) % chosenValue9, chosenValue11 = chosenValue9 >= 0 ? 1 + (numericValue25 + chosenValue9 * 3 + numericValue22) % 7 : 0;
		for (let numericValue27 = 0; numericValue27 < chosenValue8; numericValue27++) {
			let handler37 = function(textValue13, numericValue22, numericValue23, numericValue24, numericValue25, inputValue = 0, inputValue2 = false, inputValue3 = 0, numericValue26 = 31.2) {
				let chosenValue = textValue13 === "block" ? 14 : 12.4, chosenValue2 = fallbackValue8 ? Math.min(1.25, numericValue23 * .3) : Math.min(3.22, numericValue23 * .69), chosenValue3 = fallbackValue2 && numericValue27 === 0 && numericValue23 < .4 ? 0 : time - (numericValue26 - chosenValue) / numericValue24 + chosenValue2;
				items69.push({
					kind: textValue13,
					t: Math.max(chosenValue3, 0),
					x: clamp(numericValue22 * chosenValue4, -5.72, 5.72),
					d: numericValue26 + Math.min(0, chosenValue3) * numericValue24,
					speed: numericValue24,
					hp: Math.max(1, Math.round(product3 * numericValue25 * (.96 + .08 * seededRngResult()))),
					pattern: inputValue,
					aggressive: inputValue2,
					phase: seededRngResult() * 6.283,
					trait: inputValue3
				});
			};
			var handler37Value = handler37;
			let time = items68[numericValue27].time, ratio2 = numericValue27 / (chosenValue8 - 1), fallbackValue = numericValue27 + 1 < chosenValue8 && items68[numericValue27 + 1].time - time > 8, localValue17 = items69.length, fallbackValue2 = numericValue25 === 1 && numericValue27 < 3, chosenValue4 = seededRngResult() > .5 ? 1 : -1, item = item2[(numericValue27 + Math.floor((numericValue25 - 1) / 10) + chosenValue11 * (numericValue27 % 3 + 1)) % item2.length], fallbackValue3 = numericValue25 === 2 && numericValue27 >= computedValue2, fallbackValue4 = numericValue25 > 3 && mode === "build" && numericValue27 >= computedValue2, fallbackValue5 = fallbackValue9 && (numericValue27 >= 4 && numericValue27 <= 6 || numericValue27 >= 10 && numericValue27 <= 12 || numericValue27 >= chosenValue8 - 2), fallbackValue6 = conditionFlag3 && (numericValue27 < 4 || numericValue27 % 5 === 3 || numericValue27 === chosenValue8 - 2), chosenValue2 = fallbackValue6 ? [
				1,
				5,
				7,
				2
			][numericValue27 % 4] : fallbackValue9 && (numericValue27 === 7 || numericValue27 === 13) ? 8 : item, product3 = vCoord * alphaValue.unit * (fallbackValue3 ? 1.19 + .26 * (numericValue27 - computedValue2) / (chosenValue8 - computedValue2) : fallbackValue4 ? 1.17 : 1) * ((conditionFlag2 ? 4 : 9) + (conditionFlag2 ? 21 : 15) * ratio2 + 69 * ratio2 ** 2) * (chosenValue2 === 9 ? 1.14 : 1) * (fallbackValue5 ? 1.14 : fallbackValue6 ? .71 : 1), product5 = ((fallbackValue2 ? 7.1 : 8.4) + ratio2 * 1.87 + Math.min(2.7, .15 * (numericValue25 - 1))) * alphaValue.speed * (fallbackValue3 ? 1.046 : 1), fallbackValue7 = numericValue25 === 5 && numericValue27 >= 11, fallbackValue8 = fallbackValue7 && numericValue27 === chosenValue8 - 1, chosenValue = fallbackValue8 ? 3 : fallbackValue7 && chosenValue2 !== 8 ? 5 : fallbackValue2 ? Math.max(4, 3 + numericValue27) : chosenValue2 === 8 ? 2 : 4 + Number(fallbackValue6 || fallbackValue5 && (numericValue27 % 2 === 0 || numericValue25 >= 6)) + +(ratio2 > .17) + +(ratio2 > .65) + Math.min(3, Math.floor((numericValue25 - 1) / 3)), chosenValue3 = fallbackValue8 ? 5 : fallbackValue7 && chosenValue2 !== 8 ? 6 : fallbackValue2 ? 3 + numericValue27 : chosenValue2 === 8 ? 4 : 4 + +(numericValue27 > 3) + +(numericValue27 > 10) + Math.min(3, Math.floor((numericValue25 - 1) / 3));
			for (let numericValue24 = 0; numericValue24 < chosenValue; numericValue24++) for (let numericValue23 = 0; numericValue23 < chosenValue3; numericValue23++) {
				let difference = numericValue23 / (chosenValue3 - 1) * 2 - 1, product3 = 4.95 * difference, ratio = numericValue24 * 4.72 / chosenValue, localValue15 = product5, textValue13 = "grunt", constantValue17 = 0, numericValue22 = 0, flagValue3 = false;
				if (chosenValue2 === 0 && (product3 = difference * 4.55 + Math.sign(difference) * .5, ratio += Math.abs(difference) * .67), chosenValue2 === 1 && (product3 = (numericValue23 % 2 ? 1 : -1) * (.87 + 1.12 * Math.floor(numericValue23 / 2)), ratio += numericValue23 * .126), chosenValue2 === 2 && (product3 = difference * 3.88, constantValue17 = 1, ratio += numericValue23 * .078), chosenValue2 === 3 && (textValue13 = "skitter", localValue15 += 2.81, constantValue17 = 2, ratio += seededRngResult() * .46), chosenValue2 === 4 && numericValue24 % 3 === 0 && numericValue23 % 2 === 0 && (textValue13 = "tank"), chosenValue2 === 5 && (ratio += numericValue23 % 2 * .38, constantValue17 = +!numericValue24), chosenValue2 === 6 && numericValue24 % 2 === 0 && (textValue13 = "drone", constantValue17 = 3, ratio += Math.abs(difference) * .74), chosenValue2 === 7) {
					if (numericValue24 === 0 && Math.abs(difference) < .36) continue;
					numericValue24 % 2 && (textValue13 = "skitter");
				}
				if (chosenValue2 === 9 && numericValue24 === 0 && numericValue23 % 2 === 1 && (textValue13 = "tank"), !fallbackValue2 && chosenValue2 !== 8) {
					let conditionFlag2 = numericValue23 === chosenValue3 >> 1;
					numericValue25 >= 2 && (chosenValue2 === 4 || chosenValue2 === 1 || chosenValue2 === 9) && numericValue24 === 0 && numericValue23 % 2 === 0 && (textValue13 = "guard", numericValue22 = 1, constantValue17 = 0);
					numericValue25 >= 3 && numericValue24 === 2 && (chosenValue2 === 6 || remainder === 2) && numericValue23 % 3 === 0 && (textValue13 = "drone", constantValue17 = 3, flagValue3 = true);
					numericValue25 >= 4 && chosenValue2 === 7 && numericValue24 === 1 && numericValue23 % 2 === 0 && (textValue13 = "tank", numericValue22 = 2, localValue15 *= .83);
					numericValue25 >= 5 && (numericValue27 % 3 === 1 || remainder === 4 || remainder === 8) && numericValue24 === 1 && conditionFlag2 && (textValue13 = "drone", constantValue17 = 3, numericValue22 = 3, localValue15 *= .78);
					numericValue25 >= 6 && (chosenValue2 === 9 || chosenValue2 === 6 && remainder === 5) && numericValue24 === 0 && numericValue23 === chosenValue3 - 1 && (textValue13 = "drone", constantValue17 = 3, numericValue22 = 4, localValue15 *= .63, flagValue3 = true);
					numericValue25 >= 7 && (chosenValue2 === 3 || remainder === 6) && numericValue24 % 2 === 0 && numericValue23 % 3 === 1 && (textValue13 = "skitter", constantValue17 = 2, numericValue22 = 5);
					numericValue25 >= 8 && chosenValue2 === 2 && numericValue24 === 0 && numericValue23 % 2 === 1 && (textValue13 = "guard", constantValue17 = 5, numericValue22 = 6);
					numericValue25 >= 10 && numericValue27 % 3 === 0 && numericValue24 === 1 && conditionFlag2 && (textValue13 = "tank", numericValue22 = 7, localValue15 *= .52, constantValue17 = 0);
					numericValue24 === 0 && numericValue23 === 1 && (numericValue27 % 2 === 0 || numericValue25 > 2 || ratio2 > .49) && (flagValue3 = true);
					(numericValue25 >= 5 || ratio2 > .52) && numericValue24 === Math.floor(chosenValue / 2) && numericValue23 === chosenValue3 - 2 && (flagValue3 = true);
				}
				if (numericValue22 || (textValue13 === "skitter" && numericValue23 % 2 === 0 || textValue13 === "grunt" && numericValue24 % 3 === 1 && numericValue23 % 3 === 0 ? numericValue22 = 8 : textValue13 === "tank" || textValue13 === "grunt" && numericValue24 % 4 === 0 && numericValue23 % 3 === 1 ? numericValue22 = 9 : (textValue13 === "drone" || textValue13 === "grunt" && numericValue24 % 3 === 2 && numericValue23 % 3 === 2) && (numericValue22 = 10)), chosenValue9 >= 0 && chosenValue2 !== 8 && numericValue24 === 1 && numericValue23 === (numericValue27 % 2 ? chosenValue3 - 2 : 1)) {
					let chosenValue = numericValue27 % 3 === 2 ? chosenValue10 : chosenValue9;
					numericValue22 = 11 + chosenValue;
					textValue13 = chosenValue === 0 || chosenValue === 6 || chosenValue === 7 || chosenValue === 8 ? "drone" : chosenValue === 3 || chosenValue === 4 ? "skitter" : "tank";
					localValue15 *= chosenValue === 2 || chosenValue === 7 ? .66 : chosenValue === 3 ? .87 : .84;
					flagValue3 = chosenValue === 2 || chosenValue === 7 || chosenValue === 8;
					constantValue17 = 0;
				}
				fallbackValue2 ? (product3 = difference * (1.22 + numericValue27 * .42), ratio = numericValue24 * (numericValue27 === 0 ? 3.36 : 4.25) / chosenValue + numericValue23 % 2 * .15) : fallbackValue6 ? (product3 *= .76, flagValue3 = false) : conditionFlag2 ? ((numericValue27 === 8 || numericValue27 === 12) && (product3 = (numericValue27 === 8 ? -1 : 1) * (3.14 + difference * 1.86)), flagValue3 = flagValue3 && numericValue27 >= 5 && (numericValue27 % 2 === 0 || numericValue27 >= 11) && numericValue24 === 0) : numericValue25 === 2 ? flagValue3 = fallbackValue3 ? flagValue3 || chosenValue2 !== 8 && numericValue27 % 3 === 2 && numericValue24 === 1 && numericValue23 === chosenValue3 - 1 : flagValue3 && numericValue27 >= 2 && (numericValue24 === 0 || numericValue27 % 2 === 0) : conditionFlag3 ? flagValue3 = flagValue3 && numericValue27 % 2 === 0 : mode === "build" ? flagValue3 = flagValue3 && (numericValue24 === 0 || numericValue27 % 3 === 1 || fallbackValue4) : fallbackValue5 && chosenValue2 !== 8 && numericValue24 === 1 && numericValue23 === chosenValue3 - 1 && (flagValue3 = true);
				mode === "summit" && chosenValue2 !== 8 && numericValue27 > 1 && numericValue24 === chosenValue - 1 && numericValue23 === 1 && (flagValue3 = true);
				handler37(textValue13, product3, ratio, localValue15, (textValue13 === "tank" ? 2.37 : textValue13 === "skitter" ? .61 : textValue13 === "drone" ? .89 : textValue13 === "guard" ? 1.49 : 1) * (numericValue22 >= 11 ? 3.6 : numericValue22 === 7 ? 1.8 : fallbackValue2 ? .75 : 1), constantValue17, flagValue3, numericValue22, fallbackValue2 && numericValue27 === 0 ? 14 + numericValue24 * 1.65 : fallbackValue2 && numericValue27 === 1 ? 22 + numericValue24 % 2 * .86 : 30.5 + numericValue24 % 2 * .86);
			}
			let chosenValue5 = conditionFlag2 ? numericValue27 === 9 || numericValue27 === 14 : conditionFlag3 ? numericValue27 === 6 || numericValue27 === chosenValue8 - 3 || chosenValue2 === 9 && !fallbackValue6 : chosenValue2 === 9 || numericValue27 === chosenValue8 - 2 || numericValue27 === 6 || fallbackValue3 && (numericValue27 === computedValue2 || numericValue27 === computedValue2 + 4) || numericValue25 >= 4 && numericValue27 % 5 === 2 || fallbackValue5 && numericValue27 % 3 === 1;
			if (!fallbackValue2 && chosenValue5 && chosenValue2 !== 8) {
				let fallbackValue = chosenValue9 >= 0 && (numericValue27 % 2 === 0 || numericValue27 === chosenValue8 - 2);
				handler37("elite", 0, .47, product5 * .75, fallbackValue ? 10.55 : 6.41, fallbackValue ? 0 : 4, !conditionFlag2 && !conditionFlag3 || numericValue27 >= chosenValue8 - 3, fallbackValue ? 11 + chosenValue9 : 0);
			}
			(chosenValue2 === 8 || numericValue27 === chosenValue8 - 2 || conditionFlag3 && numericValue27 === 2 || conditionFlag2 && numericValue27 === 3) && handler37("cache", 3, .8, total2, 1.75);
			let chosenValue6 = conditionFlag2 ? numericValue27 === 7 || numericValue27 === 13 : numericValue25 === 2 ? numericValue27 === 4 || numericValue27 === 10 || numericValue27 === 15 : conditionFlag3 ? !fallbackValue6 && numericValue27 % 5 === 1 : mode === "build" ? numericValue27 % 3 === 1 : numericValue27 % 3 === 1 || numericValue25 > 5 && numericValue27 % 2 === 0;
			if (!fallbackValue2 && chosenValue2 !== 8 && numericValue27 > 2 && chosenValue6) {
				let chosenValue = conditionFlag2 ? 0 : pickRandom([
					-4.35,
					-2.7,
					0,
					2.7,
					4.35
				], seededRngResult);
				handler37("block", chosenValue, 1.16, total2, 999999);
				(numericValue25 >= 7 && !conditionFlag3 && mode !== "build" || numericValue25 >= 6 && fallbackValue5) && chosenValue2 !== 3 && handler37("block", chosenValue >= 0 ? -3.42 : 3.42, 2.28, total2, 999999);
			}
			if (fallbackValue) {
				let localValue16 = items69.length;
				for (let localValue15 = localValue17; localValue15 < localValue16; localValue15++) {
					let item = items69[localValue15];
					item.kind === "block" || item.kind === "cache" || item.kind === "elite" || (localValue15 - localValue17) % 4 === 3 || items69.push({
						...item,
						t: item.t + 5.91,
						x: clamp(-item.x * .91 + chosenValue4 * .41, -5.65, 5.65),
						pattern: item.pattern || ((localValue15 - localValue17) % 3 === 0 ? 1 : 0),
						hp: Math.ceil(item.hp * .89),
						aggressive: item.aggressive && !conditionFlag3
					});
				}
			}
			let chosenValue7 = conditionFlag2 ? numericValue27 === 6 || numericValue27 === 9 || numericValue27 === 11 || numericValue27 === 14 : numericValue25 === 2 ? fallbackValue3 ? numericValue27 === computedValue2 || numericValue27 % 2 === 0 || numericValue27 === chosenValue8 - 2 : numericValue27 >= 3 && numericValue27 % 3 === 0 : conditionFlag3 ? numericValue27 >= 4 && !fallbackValue6 && numericValue27 % 3 === 2 : mode === "build" ? numericValue27 % 2 === 1 || numericValue25 >= 5 && numericValue27 % 4 === 2 : fallbackValue9 ? numericValue27 >= 2 && (fallbackValue5 || numericValue27 % 2 === 1 || numericValue25 >= 6) : numericValue27 >= 1 && numericValue27 % 3 !== 0;
			if (!fallbackValue2 && numericValue27 < chosenValue8 - 1 && (chosenValue2 !== 8 || fallbackValue3) && chosenValue7) {
				items70.push(time + .73);
				let chosenValue = numericValue25 === 3 ? numericValue27 === 5 || numericValue27 === 6 || numericValue27 === 9 || numericValue27 === 11 || numericValue27 === 12 || numericValue27 === chosenValue8 - 2 : mode === "summit" ? numericValue27 >= 4 : fallbackValue5 && numericValue27 % 4 !== 0;
				(fallbackValue9 && chosenValue || fallbackValue3 && numericValue27 === computedValue2 + 4 || fallbackValue4 && (numericValue27 % 4 === 2 || numericValue27 === chosenValue8 - 2 || numericValue27 % 5 === 3) || mode === "approach" && numericValue27 > computedValue2 && numericValue27 % 3 === 1) && items70.push(time + 2.94);
				fallbackValue && numericValue25 >= 8 && (!conditionFlag3 || numericValue27 % 2 === 0) && items70.push(time + 6.94);
			}
		}
		if (numericValue25 >= 6) for (let numericValue22 = 0; numericValue22 < items69.length; numericValue22++) {
			let item = items69[numericValue22], total2 = items68[chosenValue8 - 1].time + 2.05;
			if (item.t > total2 && (item.d += (item.t - total2) * item.speed, item.t = total2), !(item.kind === "cache" || item.kind === "block") && (item.kind === "elite" && (item.hp = Math.ceil(item.hp * (numericValue25 < 10 ? 1.7 : 3.15))), item.kind === "elite" || numericValue22 % 4 < (numericValue25 < 8 ? 2 : 3))) {
				let difference = items68[chosenValue8 - 1].time + 1.55 - item.t, computedValue = Math.max(0, Math.min(item.d - (20.4 + (.5 + .5 * Math.sin(item.phase)) * 2.95), difference * item.speed));
				item.d -= computedValue;
				item.t += computedValue / item.speed;
			}
		}
		let localValue15 = items69Helper(numericValue22, numericValue25, vCoord, alphaValue, items68, items69);
		if (numericValue25 === 5) for (let item of items69) {
			if (item.kind === "block" || item.kind === "cache") continue;
			let ratio = item.t / items68[chosenValue8 - 1].time, fallbackValue = item.kind === "tank" || item.kind === "elite" || item.kind === "guard";
			item.hp = Math.ceil(item.hp * (fallbackValue ? 1.75 + 12.36 * ratio : 1.01 + 5.35 * ratio) * (1 + 4.48 * clamp((ratio - .58) / .35, 0, 1)));
		}
		return {
			incidents: localValue15,
			pace: alphaValue,
			gates: items68,
			queue: items69.sort((leftItem, rightItem) => leftItem.t - rightItem.t),
			bossAt: items68[chosenValue8 - 1].time + 1.55,
			pressureAt: chosenValue,
			scroll: total2,
			raids: items70,
			chapter: blueChannel,
			invader: chosenValue9,
			crew: chosenValue9 < 0 ? items132[remainder][0] : items89[chosenValue9].name + " · " + items132[remainder][0]
		};
	}
	function indexHelper4(index, numericValue22) {
		let total3 = 20 + Math.min(23, 9 + Math.floor(numericValue22 / 3)), computedValue3 = -1, numericValue23 = 0;
		for (let queue of index.queue) {
			if (queue.kind === "cache" || queue.kind === "block" || queue.drop || queue.speed <= 0 || (queue.trait || 0) >= 21) continue;
			numericValue22 >= 6 && numericValue22 <= 8 && queue.kind !== "elite" && (queue.hp = Math.ceil(queue.hp * 2.1));
			let difference = queue.t - computedValue3;
			difference > 1.85 ? numericValue23 = Math.min(.91, (difference - 1.85) * .54) : numericValue23 = Math.max(0, numericValue23 - difference * .5);
			computedValue3 = queue.t;
			let total2 = total3 + 2.2 + queue.speed * (.63 + .12 * Math.cos(queue.phase)), computedValue = Math.max(.52, (total2 - queue.d) / queue.speed), computedValue2 = Math.max(0, queue.t - computedValue);
			queue.d = Math.max(queue.d + (queue.t - computedValue2) * queue.speed, numericValue22 === 1 ? 21.2 : Math.min(total2, total3 + 6));
			queue.t = Math.max(0, computedValue2 - numericValue23);
		}
		return index.queue.sort((leftItem, rightItem) => leftItem.t - rightItem.t), index;
	}
	var makeBeat = (beat, beat2, beat3, beat4, beat5) => ({
		name: beat,
		beats: beat2,
		seals: beat3,
		motion: beat4,
		trim: beat5
	}), items134 = [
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
	], localValue22 = new Set(items134.map((item) => item.beats.replace(/H/g, "h").replace(/L/g, "l").replace(/R/g, "r"))), items135 = [
		-4.23,
		-2.11,
		0,
		2.11,
		4.23
	];
	function makeBeatHelper2(numericValue22) {
		if (numericValue22 <= 33) return items134[numericValue22 - 9];
		let getBossResult = getBoss(numericValue22), textValue13 = "ABCDEabcde01234", textValue14 = "ABCDElbhdrvwxyz", numericValue23 = 17;
		for (let road of getBossResult.road) numericValue23 = Math.imul(numericValue23, 31) + road.charCodeAt(0) >>> 0;
		let remainder = numericValue23 % 10, joinedText = Array.from(getBossResult.road.slice(0, 3), (colorValue, numericValue22) => {
			let computedValue = Math.max(0, textValue14.indexOf(colorValue));
			return textValue13[(computedValue + (numericValue22 === 1 ? 7 : 2) + remainder) % 15];
		}).join(""), joinedText2 = Array.from(getBossResult.road, (textValue13) => textValue13 === "T" ? "T" : textValue14[(textValue14.indexOf(textValue13) + 6) % 15]).join("");
		return makeBeat("星阵 · " + getBossResult.skill, localValue22.has(joinedText2) ? joinedText2 + "O" : joinedText2, joinedText, remainder, items134[getBossResult.motif].trim);
	}
	var GameClass58 = class {
		constructor() {
			this.profile = items134[0];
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
			this.profile = reset >= 9 ? makeBeatHelper2(reset) : items134[0];
			this.active = this.exposed = this.replies = this.heat = 0;
		}
		absorb(absorb, absorb2, absorb3, absorb4 = 1) {
			if (this.exposed > 0 || absorb < 9) return absorb2;
			let absorbRatio = absorb2 / absorb3, absorbComputedValue = Math.max(0, this.heat - .115), absorbRatio2 = absorbRatio / (1 + absorbComputedValue * (31 + absorbComputedValue * 345) + Math.max(0, absorbRatio - .06) * 2.8);
			return this.heat = Math.min(.77, this.heat + absorbRatio2 / absorb4), absorbRatio2 * absorb3;
		}
		followup(followup, followup2) {
			let profile = this.profile, followupState = stateHelper2(profile.beats, followup.x, getBoss(followup.round).motif, followup2);
			for (let radius = followupState; radius; radius = radius.next) radius.pursuit = profile.name;
			return followupState;
		}
		invite(invite, invite2) {
			!invite.boss || invite.round < 9 || invite2.style === undefined || invite2.pursuit || invite2.next || invite2.weather !== undefined || (this.index = 0, this.axis = invite.half ? -1 : 1, this.elapsed = this.hold = this.progress = 0, this.left = this.active = 1.28 + this.profile.seals.length * .73, invite.bossWait = Math.max(invite.bossWait, this.left + .22), invite.hazards.length = 0, invite.late.weak = undefined, this.aim());
		}
		aim() {
			let charCodeAtResult = this.profile.seals.charCodeAt(this.index), conditionFlag2 = charCodeAtResult < 65, conditionFlag3 = charCodeAtResult >= 97, difference = charCodeAtResult - (conditionFlag2 ? 48 : conditionFlag3 ? 97 : 65);
			this.target = this.axis * clamp(items135[difference] + (conditionFlag2 ? 1.34 * Math.sin(this.elapsed * 2.27) : 0), -4.87, 4.87);
			this.goal = conditionFlag2 ? .56 : conditionFlag3 ? .39 : .065;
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
	var dataObject50 = {
		P: ["追影钉刺", 6],
		S: ["蛇潮移隙", 2],
		C: ["断轨炮台", 3],
		M: ["镜面夹击", 4],
		F: ["蜂巢合闸", 5],
		L: ["双极接力", 13],
		R: ["回溯雷区", 8]
	}, items136 = [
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
	], textValue30 = "PSCMFLR";
	function itemsHelper13(numericValue22, numericValue23) {
		let getBossResult = getBoss(numericValue22), chosenValue = numericValue22 < 12 ? 1 : numericValue22 < 30 ? 2 : numericValue22 < 50 ? 3 : numericValue22 < 80 ? 4 : 5, computedValue = Math.min(5, chosenValue + +(numericValue23 > 0 && numericValue22 >= 15)), chosenValue2 = numericValue23 ? getBossResult.final : getBossResult.road, fallbackValue = items136[numericValue22 - 10]?.[numericValue23 % 2] || "", numericValue24 = 0;
		for (; fallbackValue.length < computedValue;) {
			let remainder = ((chosenValue2.charCodeAt(numericValue24 % chosenValue2.length) || getBossResult.motif) + getBossResult.motif * 5 + numericValue22 * 3 + numericValue23 + numericValue24 * 11) % textValue30.length;
			textValue30[remainder] === fallbackValue[fallbackValue.length - 1] && (remainder = (remainder + 1) % textValue30.length);
			fallbackValue += textValue30[remainder];
			numericValue24++;
		}
		return fallbackValue.slice(0, computedValue);
	}
	function helperFunction114(index, numericValue22) {
		index.radius = 2.25;
		let radius = index.radius, total2 = 1.34 + radius, spots = index.spots;
		spots.length = 2;
		spots[0] = numericValue22 - total2;
		spots[1] = numericValue22 + total2;
		spots[0] - radius > -5.65 && spots.push(spots[0] - 2 * radius + .04);
		spots[1] + radius < 5.65 && spots.push(spots[1] + 2 * radius - .04);
		index.safe = numericValue22;
	}
	function helperFunction115(index, entry) {
		index.safe = bestLaneSpot(index.spots, index.radius, entry);
	}
	function dataObject28Helper(textValue13, numericValue22, numericValue23, count) {
		let chosenValue = numericValue22 > .42 ? -1 : numericValue22 < -.42 ? 1 : count, product3 = chosenValue * (textValue13 === "S" ? 3.55 : 3.86), chosenValue2 = textValue13 === "L" ? 2.64 : textValue13 === "S" ? 2.34 : textValue13 === "F" || textValue13 === "P" ? 2.06 : 1.84, dataObject27 = {
			kind: textValue13,
			from: numericValue22,
			to: product3,
			origin: numericValue23,
			locked: true,
			progress: 0,
			open: false,
			riposte: false
		}, dataObject28 = {
			art: dataObject27,
			spots: [],
			style: dataObject50[textValue13][1],
			pursuit: dataObject50[textValue13][0],
			time: chosenValue2,
			ttl: chosenValue2,
			radius: 1.72,
			power: 7,
			heavy: true
		};
		switch (textValue13) {
			case "P":
				dataObject28.tracking = .71;
				dataObject28.spots = [clamp(numericValue22, -4.45, 4.45)];
				dataObject28.radius = 2.03;
				helperFunction115(dataObject28, numericValue22);
				break;
			case "S":
				dataObject27.from = -product3 * .76;
				dataObject27.locked = false;
				helperFunction114(dataObject28, dataObject27.from);
				break;
			case "C":
				helperFunction114(dataObject28, product3);
				break;
			case "M": {
				let computedValue = Math.max(.85, Math.abs(numericValue22));
				dataObject28.spots = [-computedValue, computedValue];
				dataObject28.radius = 1.69;
				helperFunction115(dataObject28, numericValue22);
				break;
			}
			case "F":
				dataObject28.spots = [
					-5.45,
					0,
					5.45
				];
				dataObject28.radius = 1.57;
				dataObject28.safe = -chosenValue * 2.72;
				dataObject27.locked = false;
				break;
			case "L":
				dataObject28.star = -chosenValue * 2.6;
				helperFunction114(dataObject28, product3);
				break;
			case "R":
				dataObject28.spots = [numericValue22];
				Math.abs(numericValue23 - numericValue22) > 1.42 ? dataObject28.spots.push(numericValue23) : dataObject28.spots.push(numericValue22 > 0 ? -3.41 : 3.41);
				dataObject28.radius = 1.71;
				helperFunction115(dataObject28, numericValue22);
				break;
		}
		return dataObject28;
	}
	var GameClass59 = class {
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
				this.sequence = itemsHelper13(cast.round, this.cycle++);
				this.cursor = 0;
				this.counter = false;
				negatedFlag ? (this.opening = true, this.previous = cast.x) : (this.second = true, this.rotate = cast.bossPhase + 2);
			}
			let castChosenValue = (cast.round + this.cursor + this.cycle) % 2 ? 1 : -1, sequence = this.sequence[this.cursor++], alphaValue = dataObject28Helper(sequence, cast.x, sequence === "R" ? this.recorded : this.previous, castChosenValue);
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
			let count = step2.art, stepDifference = step2.time - step2.ttl;
			if (count.kind === "S" && !count.locked) {
				let clampedValue = clamp((stepDifference - .18) / 1.18, 0, 1);
				helperFunction114(step2, count.from + (count.to - count.from) * clampedValue * clampedValue * (3 - 2 * clampedValue));
				count.locked = clampedValue >= 1;
			}
			if (count.kind === "F" && !count.locked && (step2.safe = (step.x < 0 ? -1 : 1) * 2.72, stepDifference >= .85 && (count.locked = true, count.to = step2.safe, helperFunction114(step2, count.to))), step2.tracking) {
				stepDifference > .24 && Math.abs(count.origin - step2.spots[0]) > 2.1 && (step2.spots[1] = count.origin);
				helperFunction115(step2, step.x);
				return;
			}
			if (count.open || !count.locked || step2.star !== undefined && !step2.touched) return;
			let stepFallbackValue = Math.abs(step.x - step2.safe) < 1.03 && !step2.spots.some((spot) => Math.abs(spot - step.x) < step2.radius), stepChosenValue = count.kind === "C" ? .52 : .32;
			if (count.progress = stepFallbackValue ? Math.min(1, count.progress + simStep / stepChosenValue) : 0, !(count.progress < 1)) {
				if (count.open = true, count.kind === "C") {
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
	var items137 = [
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
	function clampedHelper4(index, entry) {
		let seededRngResult = seededRng(index.seed ^ Math.imul(index.round, 1563025) ^ Math.imul(entry, 2654435761)), chosenValue = index.round < 4 ? (seededRng(index.seed ^ 4749869)() - .5) * .22 * (4 - index.round) / 3 : 0;
		return clamp(seededRngResult() + chosenValue, 0, .99999999);
	}
	function chosenHelper75(index) {
		return index.round <= 2 ? 0 : index.round <= 5 ? 1 : index.round <= 10 ? 2 : 3;
	}
	function chosenHelper76(index) {
		return index.rules === 790 ? [
			18,
			11,
			7,
			5
		][chosenHelper75(index)] : 25;
	}
	function chosenHelper77(index) {
		return index.rules === 790 ? [
			20,
			14,
			10,
			8
		][chosenHelper75(index)] : 20;
	}
	function chosenHelper78(index, textValue13, numericValue22, count, state = false) {
		let radius = chosenHelper75(index), alphaValue = clampedHelper4(index, count), handler37 = (numericValue22, numericValue23) => numericValue22 + Math.floor(alphaValue * (numericValue23 - numericValue22 + 1));
		if (!radius) return numericValue22Helper(index, textValue13, numericValue22, count);
		if (textValue13 === "force" || textValue13 === "squadPower") {
			let chosenValue = textValue13 === "squadPower" ? [
				0,
				handler37(10, 19),
				handler37(7, 14),
				handler37(5, 10)
			][radius] : [
				0,
				handler37(8, 15),
				handler37(5, 10),
				handler37(3, 7)
			][radius];
			return state ? chosenValue + Math.ceil(chosenValue * .55) : chosenValue;
		}
		if (textValue13 === "rate") return [
			0,
			handler37(10, 17),
			handler37(7, 13),
			handler37(5, 10)
		][radius] + (state ? 4 : 0);
		if (textValue13 === "men") return [
			0,
			handler37(3, 5),
			handler37(2, 4),
			handler37(2, 3)
		][radius] + (state ? 2 : 0);
		if (textValue13 === "maxHP") {
			let product3 = [
				0,
				handler37(12, 19),
				handler37(9, 15),
				handler37(6, 12)
			][radius] * (state ? 2 : 1);
			return Math.max(3, Math.round(product3 / (1 + Math.max(0, index.maxHP - 500) / 640)));
		}
		return textValue13 === "reach" ? Math.min(numericValue22, handler37(1, radius === 1 ? 3 : 2) + (state ? 1 : 0)) : textValue13 === "armor" && numericValue22 > 1 ? alphaValue < .78 ? 1 : 2 : textValue13 === "hp" ? state ? handler37(42, 66) : handler37(19, 32) : numericValue22;
	}
	function chosenHelper79(index, numericValue22) {
		let difference = statCapFor(index, "rate") - index.rate;
		return difference <= numericValue22 + 4 ? difference : Math.min(numericValue22, difference - 5);
	}
	function items68Helper4(index, entry) {
		let seededRngResult = seededRng(index.seed ^ Math.imul(index.round, 11987) ^ Math.imul(index.passed + 1, 45991) ^ entry), items68 = [];
		if (index.rounds < statCapFor(index, "rounds") && items68.push(makeEffect("rounds", "+", 1)), index.rate <= statCapFor(index, "rate") - 5) {
			let makeEffectResult = makeEffect("rate", "+", chosenHelper79(index, chosenHelper78(index, "rate", 20, entry)));
			items68.push(makeEffectResult);
			index.round > 2 && items68.push(makeEffectResult);
		}
		index.effect < statCapFor(index, "effect") && items68.push(makeEffect("effect", "+", 1));
		index.engagement < bossCountCap(index) && index.reach < statCapFor(index, "reach") && items68.push(makeEffect("reach", "+", Math.min(bossCountCap(index) - index.engagement, statCapFor(index, "reach") - index.reach, 2)));
		let chosenValue = seededRngResult() < .5 ? slotCatalog.ammo : slotCatalog.gun;
		return items68.push(chosenValue[Math.floor(seededRngResult() * chosenValue.length)]), items68[Math.floor(seededRngResult() * items68.length)];
	}
	function entryHelper2(index, entry) {
		let timeValue = chosenHelper75(index), item = [
			3,
			4,
			5,
			6
		][timeValue], state = seededRng(index.seed ^ Math.imul(8179, index.round))(), conditionFlag2 = (index.passed + Math.floor(state * item)) % item === 0, flagValue3 = false;
		for (let numericValue22 = 0; numericValue22 < 2; numericValue22++) {
			let item = entry[numericValue22], total2 = index.passed * 2 + numericValue22 + 217;
			if (!("field" in item)) continue;
			let field = item.field;
			if (field === "force") {
				if (index.round > 1 && !conditionFlag2 || flagValue3) {
					entry[numericValue22] = items68Helper4(index, total2);
					continue;
				}
				flagValue3 = true;
				timeValue && (entry[numericValue22] = makeEffect(field, item.op, chosenHelper78(index, field, 25, total2)));
			} else field === "rate" ? entry[numericValue22] = index.rate > statCapFor(index, "rate") - 5 ? items68Helper4(index, total2) : makeEffect("rate", "+", chosenHelper79(index, timeValue ? chosenHelper78(index, field, 20, total2) : Math.max(5, item.n))) : timeValue && (field === "squadPower" || field === "men" && item.op === "+") ? entry[numericValue22] = makeEffect(field, "+", chosenHelper78(index, field, item.n, total2)) : timeValue && field === "men" && index.soldiers >= 12 && item.op === "×" && (entry[numericValue22] = makeEffect("men", "+", chosenHelper78(index, field, 4, total2)));
		}
		return entry;
	}
	function numericValue22Helper(index, textValue13, numericValue22, numericValue23) {
		let state = clampedHelper4(index, numericValue23), item = items137[Math.min(8, index.round - 1)], handler37 = (numericValue22, numericValue23) => numericValue22 + Math.floor(state * (numericValue23 - numericValue22 + 1));
		if (textValue13 === "men" && index.round === 1 && index.passed === 0 && numericValue23 === 1) return handler37(1, 6);
		if (textValue13 === "rate" && index.round === 1 && index.passed === 1 && numericValue23 === 3) return handler37(15, 30);
		if (textValue13 === "rounds") return numericValue22 === 1 && index.round <= 2 && state > .954 ? 2 : numericValue22;
		if (textValue13 === "reach") {
			let chosenValue = index.round === 1 ? 2 : index.round <= 5 ? 1 : 0;
			return handler37(Math.max(1, numericValue22 - chosenValue), numericValue22 + chosenValue);
		}
		if (textValue13 === "men" || textValue13 === "rate" || textValue13 === "force" || textValue13 === "squadPower" || textValue13 === "maxHP" || textValue13 === "hp") {
			let chosenValue = textValue13 === "men" ? Math.min(3, numericValue22 * .59) : textValue13 === "rate" ? numericValue22 * .32 : numericValue22 * .31, computedValue = Math.min(numericValue22 - 1, Math.round(chosenValue * item));
			return handler37(numericValue22 - computedValue, numericValue22 + computedValue);
		}
		return numericValue22;
	}
	function chosenHelper80(index, textValue13) {
		return textValue13 === "men" ? 1 / 0 : textValue13 === "hp" ? Math.max(0, index.maxHP - index.hp) : textValue13 === "reach" ? Math.min(statCapFor(index, "reach") - index.reach, bossCountCap(index) - index.engagement) : Math.max(0, statCapFor(index, textValue13) - index[textValue13]);
	}
	function chosenHelper81(index, textValue13, numericValue22) {
		if (!("field" in textValue13) || textValue13.op !== "+") return textValue13;
		let field = textValue13.field, total2 = 1 + index.passed * 2 + numericValue22, chosenValue = index.rules === 790 ? chosenHelper78(index, field, textValue13.n, total2) : numericValue22Helper(index, field, textValue13.n, total2), computedValue = Math.min(chosenValue, chosenHelper80(index, field));
		return computedValue > 0 ? computedValue === textValue13.n ? textValue13 : makeEffect(field, "+", computedValue) : field === "hp" || field === "maxHP" ? makeEffect("maxHP", "+", 12) : field === "armor" ? makeEffect("shell", "+", 1) : field === "squadRounds" ? makeEffect("squadPower", "+", 19) : index.rules === 790 ? field === "squadRank" || field === "squadPower" ? makeEffect("men", "+", 3) : field === "shell" || field === "mount" || field === "companion" || field === "supply" ? makeEffect("maxHP", "+", 10) : items68Helper4(index, total2) : makeEffect("force", "+", 18);
	}
	function itemsHelper14(index, entry) {
		return [chosenHelper81(index, entry[0], 0), chosenHelper81(index, entry[1], 1)];
	}
	var localValue23 = new Set([
		"swiftPet",
		"swiftMech",
		"swiftSide",
		"fastAir"
	]);
	function dataObjectHelper31(index, event) {
		let numericValue22 = 5333362;
		for (let constantValue17 = 0; constantValue17 < event.key.length; constantValue17++) numericValue22 = Math.imul(numericValue22 ^ event.key.charCodeAt(constantValue17), 16777619);
		numericValue22 ^= Math.imul(index.rerolls + 1, 271363);
		let stat = event.stat, fallbackValue = event.amount || 0;
		stat && fallbackValue > 0 && (index.rules === 790 ? (fallbackValue = chosenHelper78(index, stat, fallbackValue, numericValue22, true), stat === "rate" && (fallbackValue = chosenHelper79(index, fallbackValue))) : event.key !== "bulkLife" && stat !== "rounds" && (fallbackValue = numericValue22Helper(index, stat, fallbackValue, numericValue22)), fallbackValue = Math.min(fallbackValue, chosenHelper80(index, stat)));
		let chosenValue = localValue23.has(event.key) ? (index.rules === 790 ? chosenHelper78 : numericValue22Helper)(index, "rate", 25, numericValue22 ^ 4174100) : 0, localValue15 = event.name;
		return stat && fallbackValue !== event.amount && event.key !== "bulkLife" && (localValue15 = localValue15.replace(/\d+/, String(fallbackValue))), {
			amount: fallbackValue,
			haste: chosenValue,
			name: localValue15
		};
	}
