	/* ===== 模块 main/05-i18n-ui.js：多语言翻译、DOM UI、Canvas绘制 ===== */
	var items48 = [
		"简体中文",
		"繁體中文",
		"English",
		"日本語",
		"한국어",
		"Español",
		"Português",
		"Français",
		"Deutsch",
		"Bahasa Indonesia"
	], supportedLangs = [
		"zh-CN",
		"zh-TW",
		"en",
		"ja",
		"ko",
		"es",
		"pt",
		"fr",
		"de",
		"id"
	], textValue3 = "gatefront.lang.v1", conditionFlag = typeof document < "u", currentLang = "zh-CN", textValue4 = "auto", translationCache = new Map(), translationCache2 = new Map(), localValue4 = /[\u3400-\u9fff]/, translationCache3 = new Map(), weakMap = new WeakMap(), weakMap2 = new WeakMap(), items49 = [
		"第",
		"第",
		"Stage",
		"ステージ",
		"구역",
		"Fase",
		"Fase",
		"Zone",
		"Stufe",
		"Area"
	];
	function textHelper(timeValue) {
		for (let item2 of timeValue) {
			let item = item2.toLowerCase().split("-")[0];
			if (item === "zh") return /tw|hk|mo|hant/i.test(item2) ? "zh-TW" : "zh-CN";
			if (supportedLangs.includes(item)) return item;
		}
		return "en";
	}
	function helperFunction24(timeValue, entry = false) {
		textValue4 = supportedLangs.includes(timeValue) ? timeValue : "auto";
		let chosenValue = textValue4 === "auto" ? textHelper(navigator.languages?.length ? navigator.languages : [navigator.language]) : textValue4;
		if (entry && conditionFlag) try {
			__dyStore.setItem(textValue3, textValue4);
		} catch {}
		if (conditionFlag && (0), chosenValue === currentLang || (currentLang = chosenValue, translationCache2.clear(), translationCache.clear(), translationCache3.clear(), chosenValue === "zh-CN")) return;
		if (chosenValue === "zh-TW") {
			for (let numericValue = 0; numericValue < simplifiedToTraditional.length; numericValue += 2) translationCache.set(simplifiedToTraditional[numericValue], simplifiedToTraditional[numericValue + 1]);
			return;
		}
		let difference = supportedLangs.indexOf(chosenValue) - 1;
		for (let item of (gameTranslationTable + `
` + menuTranslationTable + `
` + upgradeTranslationTable + `
` + guideTranslationTable).split(`
`)) {
			let parts = item.split("|"), part = parts[0];
			translationCache.set(part, parts[difference] || parts[1]);
			let fallbackValue = translationCache3.get(part[0]) || [];
			fallbackValue.push(part);
			translationCache3.set(part[0], fallbackValue);
		}
		for (let entryValue of translationCache3.values()) entryValue.sort((leftItem, rightItem) => rightItem.length - leftItem.length);
	}
	function loadLanguagePreference() {
		if (!conditionFlag) return;
		let languagePreferenceTextValue = "auto";
		try {
			languagePreferenceTextValue = __dyStore.getItem(textValue3) || languagePreferenceTextValue;
		} catch {}
		helperFunction24(languagePreferenceTextValue);
	}
	loadLanguagePreference();
	function totalHelper5() {
		return "<select class=\"languagePick\" aria-label=\"Language\" data-lang><option value=\"auto\">Auto · " + (currentLang === "id" ? "Indonesia" : items48[supportedLangs.indexOf(currentLang)]) + "</option>" + supportedLangs.map((supportedLang, index) => "<option value=\"" + supportedLang + "\" " + (textValue4 === supportedLang ? "selected" : "") + ">" + items48[index] + "</option>").join("") + "</select>";
	}
	var handler23 = (numericValue) => currentLang === "zh-CN" ? "第 " + numericValue + " 关" : currentLang === "zh-TW" ? "第 " + numericValue + " 關" : items49[supportedLangs.indexOf(currentLang)] + " " + numericValue;
	function translate(text) {
		if (currentLang === "zh-CN" || !text || !localValue4.test(text)) return text;
		let translateEntry = translationCache2.get(text);
		if (translateEntry !== undefined) return translateEntry;
		let trimResult = text.trim(), translateTextValue = "";
		if (currentLang === "zh-TW") translateTextValue = text.replace(/[\u3400-\u9fff]/g, (matchText) => translationCache.get(matchText) || matchText).replace(/游戲/g, "遊戲").replace(/默認/g, "預設").replace(/質量/g, "品質").replace(/加載/g, "載入").replace(/後臺/g, "後台");
		else if (translationCache.has(trimResult)) translateTextValue = text.replace(trimResult, () => translationCache.get(trimResult));
		else {
			let replaceResult = text.replace(/(\d+)\s*分\s*(\d+)\s*秒/g, "$1m $2s").replace(/第\s*(\d+)\s*关/g, (matchText, captureGroup) => handler23(+captureGroup)).replace(/第\s*([\d,]+)\s*名/g, "#$1");
			for (let translateConstantValue = 0; translateConstantValue < replaceResult.length;) {
				let translateItem = replaceResult[translateConstantValue], lengthValue = translationCache3.get(translateItem)?.find((translate2) => replaceResult.startsWith(translate2, translateConstantValue));
				if (!lengthValue) {
					translateTextValue += translateItem;
					translateConstantValue++;
					continue;
				}
				let height = translationCache.get(lengthValue);
				/[0-9a-zA-Z]$/.test(translateTextValue) && /^[0-9a-zA-Z]/.test(height) && (translateTextValue += " ");
				translateTextValue += height;
				translateConstantValue += lengthValue.length;
				/[a-zA-Z]$/.test(height) && /[0-9a-zA-Z]/.test(replaceResult[translateConstantValue] || "") && (translateTextValue += " ");
			}
			translateTextValue = translateTextValue.replace(/[。]/g, ". ").replace(/[，]/g, ", ").replace(/[　]/g, " ").replace(/ {2,}/g, " ");
		}
		return translationCache2.size > 1500 && translationCache2.clear(), translationCache2.set(text, translateTextValue), translateTextValue;
	}
	function translateTree(translateTree2) {
		if (!translateTree2 || translateTree2 === __stubEl) return; let __erTreeWalkerResult = window.__erTreeWalker(translateTree2); if (!__erTreeWalkerResult) return;
		for (let nextNodeResult = __erTreeWalkerResult.nextNode(); nextNodeResult; nextNodeResult = __erTreeWalkerResult.nextNode()) {
			if (!nextNodeResult.nodeValue?.trim() || nextNodeResult.parentElement?.closest("script,style,select,[data-raw],input,textarea")) continue;
			let translateTreeIndex = weakMap.get(nextNodeResult), translateTreeChosenValue = translateTreeIndex?.shown === nextNodeResult.nodeValue ? translateTreeIndex.base : nextNodeResult.nodeValue;
			if (!localValue4.test(translateTreeChosenValue)) continue;
			let translateResult = translate(translateTreeChosenValue);
			weakMap.set(nextNodeResult, {
				base: translateTreeChosenValue,
				shown: translateResult
			});
			nextNodeResult.nodeValue !== translateResult && (nextNodeResult.nodeValue = translateResult);
		}
		for (let translateTreeItem of translateTree2.querySelectorAll("[aria-label]")) {
			let translateTreeFallbackValue = weakMap2.get(translateTreeItem) || translateTreeItem.getAttribute("aria-label");
			localValue4.test(translateTreeFallbackValue) && (weakMap2.set(translateTreeItem, translateTreeFallbackValue), translateTreeItem.setAttribute("aria-label", translate(translateTreeFallbackValue)));
		}
	}
	function chosenHelper33(numericValue, numericValue2, numericValue3, index) {
		return index && numericValue >= 2.5 ? 2 : numericValue3 > 0 && numericValue3 <= 2 || numericValue2 > 0 && numericValue2 <= 2 ? 0 : numericValue3 > 0 && numericValue3 <= 4 || numericValue2 > 0 && numericValue2 <= 4 ? 1 : numericValue2 >= 6 || numericValue3 >= 6 || numericValue >= 2.5 ? 2 : 1;
	}
	function chosenHelper33Helper() {
		let navigatorValue = navigator, fallbackValue = /iPhone|iPad|iPod/.test(navigatorValue.userAgent) || navigatorValue.platform === "MacIntel" && navigatorValue.maxTouchPoints > 0;
		return chosenHelper33(devicePixelRatio, navigatorValue.hardwareConcurrency || 0, window.__erDeviceMemory(), fallbackValue);
	}
	var items50 = [
		{
			q: 2,
			f: 1
		},
		{
			q: 2,
			f: .91
		},
		{
			q: 1,
			f: 1
		},
		{
			q: 1,
			f: .84
		},
		{
			q: 1,
			f: .7
		},
		{
			q: 0,
			f: 1
		},
		{
			q: 0,
			f: .8
		}
	], GameClass18 = class {
		constructor(numericValue) {
			this.seconds = 0;
			this.frames = 0;
			this.slow = 0;
			this.late = 0;
			this.half = 0;
			this.work = 0;
			this.delay = 0;
			this.stable = 0;
			this.cooldown = 0;
			this.probe = 0;
			this.penalty = 0;
			this.capped = false;
			this.uneven = 0;
			this.level = numericValue === 2 ? 0 : numericValue === 1 ? 2 : 5;
			this.restartWindow();
		}
		get quality() {
			return items50[this.level].q;
		}
		get scale() {
			return items50[this.level].f;
		}
		get conserve() {
			return this.capped || this.level > 0;
		}
		restartWindow() {
			this.frames = this.slow = this.late = this.half = this.work = this.seconds = this.stable = 0;
			this.delay = .36;
			this.uneven = 0;
		}
		sample(sample, sample2, sample3, sample4, sample5 = true, sample6 = false) {
			if (!(sample > 0)) return false;
			if (sample = Math.min(sample, .1), this.delay > 0) return this.delay -= sample, false;
			if (this.cooldown = Math.max(0, this.cooldown - sample), this.probe = Math.max(0, this.probe - sample), this.seconds += sample, this.frames++, this.work += Math.min(60, sample2), sample5 && sample > .022 && this.late++, sample5 && sample > .029 && sample < .038 && this.half++, (sample4 || sample2 > 14.5 || sample3 > 24 || sample5 && sample > .046) && this.slow++, this.seconds < .8) return false;
			let sampleRatio = this.work / this.frames, sampleRatio2 = this.seconds / this.frames, sampleRatio3 = this.slow / this.frames, sampleRatio4 = this.late / this.frames, sampleFallbackValue = this.half / this.frames > .9 && sampleRatio3 < .08;
			this.uneven = sampleRatio4 > .21 && !sampleFallbackValue ? this.uneven + 1 : 0;
			let sampleFallbackValue2 = sampleRatio3 > .18 || this.uneven >= 2, sampleFallbackValue3 = sampleRatio3 < .05 && (sampleRatio4 < .065 || sampleFallbackValue) && sampleRatio < 10.5;
			if (this.seconds = this.frames = this.work = this.slow = this.late = this.half = 0, !this.conserve && sampleRatio2 < .013 && (sampleFallbackValue2 || sampleRatio > 7.1)) return this.capped = true, this.restartWindow(), false;
			if (sampleFallbackValue2) {
				this.probe > 0 && (this.penalty = Math.min(20, this.penalty + 5));
				this.probe = 0;
				this.cooldown = 4 + this.penalty;
				let sampleComputedValue = Math.min(items50.length - 1, this.level + (sampleRatio3 > .57 || sampleRatio2 > .044 ? 2 : 1));
				return this.stable = 0, sampleComputedValue === this.level ? false : (this.level = sampleComputedValue, this.restartWindow(), true);
			}
			return this.stable = sampleFallbackValue3 && (!sample6 || this.level > 5) ? this.stable + 1 : 0, this.level && this.stable >= 4 && this.cooldown === 0 ? (this.level--, this.probe = 3.4, this.level === 0 && (this.capped = true), this.restartWindow(), true) : (!this.level && this.capped && this.stable >= 8 && sampleRatio < 5.6 && !sampleFallbackValue && (this.capped = false, this.restartWindow()), this.stable > 30 && (this.penalty = 0), false);
		}
	};
	var { cos: math17, sin: math18, PI: math19 } = Math, numericValue19 = 13.62, numericValue20 = 1.61, numericValue21 = 3.68;
	function chosenHelper34(timeValue) {
		return !timeValue.rail.on || timeValue.round !== 7 ? timeValue.round === 8 ? 1 : 0 : timeValue.rail.boarding ? smoothstepUi((timeValue.rail.boarding + timeValue.t) / 4.4) : timeValue.rail.deck === 1 ? 1 : 0;
	}
	function productHelper(numericValue) {
		let clampedValue = clamp((numericValue - .16) / .84, 0, 1);
		return clampedValue * clampedValue;
	}
	function helperFunction9(timeValue, entry = false) {
		let rail = timeValue.rail, timeValueTimeValue = timeValue.t;
		if (!(!rail.on || timeValue.round > 8 || timeValue.end)) {
			if (timeValue.round === 6 || timeValue.round === 7) {
				let railTransitionResult = railTransition(timeValue), difference = timeValueTimeValue - rail.lockAt, chosenValue = difference < 1.24 ? Math.sin(math19 * difference / 1.24) : 0, total = (entry ? 14.6 : 1.54) + .62 * math18(timeValueTimeValue * 1.1) + 20 * (1 - smoothstepUi(timeValueTimeValue / 2.14)) + chosenValue * .75;
				return {
					x: (entry ? 8.24 : 9.36) * (1 - railTransitionResult) + numericValue19 * (railTransitionResult - rail.deck),
					d: total * (1 - railTransitionResult) + 41.52 * railTransitionResult,
					yaw: 0,
					owned: rail.locks === 6
				};
			}
			if (!(timeValue.chest || !timeValue.boss) && timeValue.round === 8) {
				let difference = timeValueTimeValue - rail.impact, fallbackValue = difference >= 0 && difference < numericValue15;
				if (rail.smashes >= 3 && !fallbackValue) return;
				let chosenValue = fallbackValue ? rail.smashes % 2 ? -1 : 1 : rail.pull, chosenValue2 = fallbackValue ? 1 : rail.flight > 0 ? smoothstepUi(1 - rail.flight / numericValue16) : 0, chosenValue3 = fallbackValue ? smoothstepUi(difference / numericValue15) : 0, difference2 = 13.4 - 5.65 * clamp(rail.charge / numericValue14, 0, 1), fallbackValue2 = timeValue.boss?.x ?? 0;
				return {
					x: chosenValue * 8.48 * (1 - chosenValue2) + chosenValue2 * (fallbackValue2 + chosenValue * 3.4) - chosenValue * chosenValue3 * 16,
					d: difference2 + (15 - difference2) * chosenValue2 + chosenValue3 * 21,
					yaw: -chosenValue * (.16 + 1.21 * chosenValue2),
					owned: true
				};
			}
		}
	}
	function chosenHelper35(timeValue) {
		let rail = timeValue.rail;
		return rail.mode !== 1 || rail.cast <= 0 ? 0 : Math.min(smoothstepUi((1.64 - rail.cast) * 5.8), smoothstepUi(rail.cast * 4.3));
	}
	function dataObjectHelper7(timeValue, numericValue) {
		let rail = timeValue.rail, difference = 1.64 - rail.cast, radius = chosenHelper35(timeValue), chosenValue = rail.cast > 0 ? smoothstepUi((difference - .28) / .62) * (1 - smoothstepUi((difference - 1.12) / .48)) : 0, total = timeValue.x + numericValue * 3.24, total2 = total + (rail.strikeX + numericValue * 1.738 - total) * chosenValue, difference2 = 3.44 + (rail.strikeD - 3.44) * chosenValue - .7 * Math.sin(Math.min(1, difference / .44) * math19) * radius, product = (.74 + .397 * radius) * (timeValue.warning ? .44 : 1);
		return {
			x: total2,
			d: difference2,
			k: chosenValue,
			y: 1.36 + .23 * math18(timeValue.t * 5.7 + numericValue) + radius * .53,
			scale: product
		};
	}
	function dataObjectHelper8(timeValue, numericValue) {
		let rail = timeValue.rail, difference = 2.48 - rail.cast, total = timeValue.t * 2.2 + numericValue * 2.3, chosenValue = numericValue === 2 ? clamp(-timeValue.x * .71, -3, 3) : (numericValue === 1 ? 1 : -1) * 4.48, chosenValueValue = chosenValue, chosenValue2 = numericValue === 2 ? -2.36 : 3.29 + numericValue * 1.67, chosenValue3 = numericValue === 2 ? 1.03 : 1.83, product = .15 * math18(total), product2 = .17 * math17(total), chosenValue4 = rail.cast > 0 ? clamp((difference - numericValue * .36) / 1.71, 0, 1) : 0, distance = math18(math19 * chosenValue4);
		chosenValue4 > 0 && chosenValue4 < 1 && (chosenValueValue = chosenValue * (1 - distance) + rail.from * (3.24 - numericValue * 2.86 + 2.08 * math17(math19 * chosenValue4)) * distance, chosenValue2 += distance * (16.7 + numericValue * .43), chosenValue3 += distance * 1.86, product += rail.from * .74 * distance, product2 += rail.from * 2 * math19 * smoothstepUi((chosenValue4 - .37) * 2.43));
		let chosenValue5 = timeValue.warning ? .58 : 1;
		return {
			x: chosenValueValue,
			d: chosenValue2,
			y: chosenValue3 + .25 * math18(total),
			yaw: product2,
			roll: product,
			scale: (numericValue === 2 ? .665 : .82) * chosenValue5,
			lift: distance
		};
	}
	var handler24 = (timeValue) => clamp(timeValue, 0, 1);
	function productHelper2(timeValue) {
		let entry = handler24(timeValue);
		return entry * entry * (3 - 2 * entry);
	}
	function fallbackHelper4(timeValue) {
		return !timeValue.weapon && !timeValue.flank && timeValue.spots.length > 0 && (timeValue.weather === 2 || timeValue.weather === 6 || timeValue.weather === undefined);
	}
	var GameClass19 = class {
		constructor() {
			this.old = 1 / 0;
			this.x = 0;
			this.y = 0;
			this.d = 0;
			this.x0 = 0;
			this.y0 = 0;
			this.d0 = 0;
			this.side = 1;
			this.u = 0;
			this.bank = 0;
			this.power = 0;
		}
		reset() {
			this.old = 1 / 0;
		}
		start(start, start2) {
			let startIndex = this.u = handler24(1 - start2.ttl / start2.time), boss = start.boss, startFallbackValue = this.old > startIndex || this.old === 1 / 0;
			startFallbackValue && (this.side = start2.spots[0] < 0 ? 1 : -1);
			this.old = startIndex;
			let startDifference = 1 - productHelper2(startIndex / .214), options = productHelper2((startIndex - .52) / .48);
			this.bank = this.side * (startDifference * .49 - options * .72);
			this.x0 = boss ? boss.x : this.side * (1.85 + 6.6 * startDifference - 11.9 * options);
			this.y0 = boss ? boss.y + .22 : 4.1 + startDifference * .77 + options * 2.36;
			this.d0 = boss ? boss.d - 2.36 : 17.8 + 9.6 * startDifference + options * 5;
			this.power = productHelper2(startIndex / .23) * (1 - productHelper2((startIndex - .29) / .23));
			(startIndex <= .25 || startFallbackValue) && (this.x = this.x0, this.y = this.y0, this.d = this.d0);
		}
		shot(shot, shot2, shot3) {
			let uCoord = this.u, spot = shot2.spots[shot3], localValue = shot2.spots.length, shotNumericValue = 0;
			for (let shotConstantValue = 0; shotConstantValue < localValue; shotConstantValue++) shot2.spots[shotConstantValue] < spot && shotNumericValue++;
			let shotComputedValue = Math.min(1.16, 3.3 / Math.max(1, localValue - 1)), shotProduct = (shotNumericValue - (localValue - 1) * .5) * shotComputedValue, shotTotal = this.x + shotProduct, shotDifference = this.y - .13, shotComputedValue2 = Math.max(1, this.d - 1.21), shotFallbackValue = shot2.style === 0 || shot2.weather === 2, shotFallbackValue2 = shot2.style === 8 || shot2.style === 9, measure = handler24((uCoord - .25) / .75), shotChosenValue = shotFallbackValue ? 2.56 : shotFallbackValue2 ? 0 : .54, vCoord = productHelper2(measure / .71), greenChannel = handler24(measure / .71), lerpResult = lerp(shotTotal, spot, vCoord), shotTotal2 = lerp(shotDifference, shotFallbackValue ? .91 : .64, measure) + shotChosenValue * Math.sin(measure * Math.PI), spawnWaveResult = spawnWave(shotComputedValue2 * (1 - measure), lerpResult, shot.x, shot2.radius), shotRatio = (spot - shotTotal) * 6 * greenChannel * (1 - greenChannel) / (.71 * shotComputedValue2), shotRatio2 = (shotChosenValue * Math.PI * Math.cos(measure * Math.PI) + (shotFallbackValue ? .91 : .64) - shotDifference) / shotComputedValue2;
			return {
				x0: shotTotal,
				y0: shotDifference,
				d0: shotComputedValue2,
				x: lerpResult,
				y: shotTotal2,
				d: spawnWaveResult,
				u: measure,
				vx: shotRatio,
				vy: shotRatio2,
				goal: spot,
				meteor: shotFallbackValue,
				beam: shotFallbackValue2,
				dx: shotProduct
			};
		}
	};
	var hasDocument = typeof document < "u", quickAssets = hasDocument ? JSON.parse(/*{{CANVAS_STRING:quick}}*/ "") : {}, flagValue = false;
	function isQuickAsset(quickAsset) {
		if (!quickAssets[quickAsset] && !flagValue && hasDocument && document.readyState !== "loading") {
			let element = document.getElementById("sprites");
			element && (function(){try{Object.assign(quickAssets, /*{{CANVAS_DATA:sprites}}*/ {})}catch(quickAssetValue){} flagValue = true})();
		}
		return quickAssets[quickAsset];
	}
	var imageStore = {}, lazyImages = new Set();
	hasDocument && document.addEventListener("DOMContentLoaded", () => {
		for (let lazyImage of lazyImages) {
			let isQuickAssetFlag = isQuickAsset(lazyImage);
			isQuickAssetFlag && (imageStore[lazyImage].src = isQuickAssetFlag, window.__erQueryAll("[data-lazy=\"" + lazyImage + "\"]").forEach((item) => {
				item.src = isQuickAssetFlag;
				item.removeAttribute("data-lazy");
			}));
		}
		lazyImages.clear();
	}, { once: true });
	var imageBank = new Proxy(imageStore, { get(timeValue, entry) {
		if (timeValue[entry] || !hasDocument) return timeValue[entry];
		let image = new Image();
		return  isQuickAsset(entry) ? image.src = quickAssets[entry] : lazyImages.add(entry), timeValue[entry] = image;
	} });
	function helperFunction10(timeValue) {
		for (let item of timeValue) {
			let imageBank2 = imageBank[item];
			imageBank2 && !imageBank2.naturalWidth && window.__erDecode(imageBank2).catch(() => {});
		}
	}
	function itemsHelper8(timeValue) {
		return timeValue.map((item) => [item, isQuickAsset(item)]);
	}
	var __stubEl = window.__erStubEl, byId = (byId2) => window.__erById(byId2), setHidden = (hidden, hidden2) => {
		let element = byId(hidden);
		element.hidden === hidden2 && (element.hidden = !hidden2);
	}, setText = (text, text2) => {
		let element = byId(text), textChosenValue = text === "callsign" ? String(text2) : translate(String(text2));
		if (element.textContent !== textChosenValue) {
			let firstChild = element.firstChild;
			firstChild?.nodeType === 3 && !firstChild.nextSibling ? firstChild.nodeValue = textChosenValue : element.textContent = textChosenValue;
		}
	};
	function imgTag(imgTag2, imgTag3 = "") {
		let source = imageBank[imgTag2].src;
		return "<img draggable=\"false\" class=\"" + imgTag3 + "\" alt=\"\" " + (source ? "src=\"" + source + "\"" : "data-lazy=\"" + imgTag2 + "\"") + ">";
	}
	function setImage(image, image2) {
		let element = byId(image);
		if (element.dataset.id !== image2) {
			element.dataset.id = image2;
			let source = imageBank[image2].src;
			source ? (element.removeAttribute("data-lazy"), element.src = source) : (element.setAttribute("data-lazy", image2), image === "pilot" && (element.src = quickAssets.pilot0));
		}
	}
	var glyphIcon = (glyphIcon2) => "<svg aria-hidden=\"true\" class=\"glyph\"><use href=\"#i-" + glyphIcon2 + "\"/></svg>", numberFormat = new Intl.NumberFormat("en-US"), formatNumber = (number) => numberFormat.format(number), pad2 = (pad22) => String(pad22).padStart(2, "0");
	var weaponIconIndex = {
		slug: 0,
		leadPin: 1,
		bomb: 2,
		lance: 3,
		cluster: 4,
		breachShell: 5,
		triBlade: 6
	};
	function chosenHelper36(timeValue, numericValue, state, index, radius, count = 0) {
		if (typeof document > "u") return false;
		let ordnance8 = imageBank.ordnance8;
		return ordnance8?.naturalWidth ? (timeValue.save(), timeValue.translate(state, index), timeValue.rotate(count), timeValue.drawImage(ordnance8, 96 * (numericValue % 4), 96 * (numericValue >> 2), 96, 96, -radius * .5, -radius * .5, radius, radius), timeValue.restore(), true) : false;
	}
	function chosenHelper37(timeValue, entry) {
		if (entry.src === 3) return "leadPin";
		let state = entry.gun, index = timeValue.kit;
		if (state === "seeker") return "cluster";
		if (state === "nova" || state === "plasma") return index.ice && index.fire ? "breachShell" : "bomb";
		if (state === "glacier" || state === "rail") return "lance";
		if (state === "arc" || state === "disk" || state === "prism") return "triBlade";
		if (entry.src !== 0) return "slug";
		let fallbackValue = entry.coat || 0;
		return timeValue.rounds > 3 && fallbackValue % 5 !== 0 ? "slug" : index.fire && index.ice ? "breachShell" : index.split ? "cluster" : index.ice || index.through ? "lance" : index.fire ? "bomb" : index.spark ? "triBlade" : "slug";
	}
	function productHelper3(textValue, numericValue, state) {
		return (textValue === "leadPin" ? .46 : textValue === "slug" ? .83 : textValue === "triBlade" ? .6 : textValue === "lance" ? .52 : textValue === "breachShell" ? .435 : .416) * (1 - .17 * clamp((numericValue - 14) / 32, 0, 1) - .11 * clamp((numericValue - 46) / 70, 0, 1) - .08 * clamp((numericValue - 116) / 140, 0, 1));
	}
	function productHelper4(numericValue, numericValue2) {
		let clampedValue = clamp((numericValue - 1.24) / Math.max(1, numericValue2 - 1.24), 0, 1);
		return 4 * clampedValue * (1 - clampedValue) * Math.min(1.82, numericValue2 * .135);
	}
	function totalHelper6(timeValue) {
		let computedValue = Math.max(0, Math.min(1, (1 / Math.max(.016, timeValue) - 5) / 19));
		return .153 + .947 * computedValue * computedValue * (3 - 2 * computedValue);
	}
	function chosenHelper38(timeValue, entry) {
		if (entry.src === 3) return -1;
		let state = entry.gun;
		if (state === "nova" || state === "plasma") return 1;
		if (state === "glacier") return 2;
		if (state === "arc") return 3;
		if (state === "seeker" || state === "disk" || state === "prism") return 4;
		if (state === "rail") return 5;
		if (entry.src !== 0) return -1;
		let index = timeValue.kit;
		return index.fire && index.ice ? timeValue.rounds > 7 ? 0 : (entry.coat || 0) % 5 === 0 ? 1 : 0 : index.spark ? 3 : index.ice ? 2 : index.fire ? 1 : index.split ? 4 : index.through ? 5 : 0;
	}
	var GameClass20 = class {
		constructor() {
			this.seen = new Uint16Array(60);
			this.tailX = new Float32Array(60);
			this.x = new Float32Array(60);
			this.y = new Float32Array(60);
			this.slope = new Float32Array(60);
			this.d = new Float32Array(60);
			this.types = new Uint8Array(60);
			this.gate = 1 / 0;
			this.slots = 1;
			this.gap = .24;
			this.every = 1;
			this.cover = 0;
			this.joined = false;
			this.body = true;
			this.lane = 0;
			this.front = false;
			this.sx = 0;
			this.sy = 0;
			this.sd = 0;
			this.ex = 0;
			this.ey = 0;
			this.ed = 0;
		}
		start(start) {
			this.seen.fill(0);
			this.gap = start.firedGap || start.reload;
			this.gate = start.gate ? start.gate.d - .94 : 1 / 0;
			this.cover = totalHelper6(this.gap);
			this.joined = this.cover >= 1;
			this.slots = start.firedSlots || Math.max(1, start.rounds * start.gun.pellets);
			this.every = this.cover < .16 ? 1 : this.cover < .47 ? 2 : this.cover < .73 ? 3 : this.cover < 1 ? 5 : 0;
		}
		sample(sample, sample2, sample3, sample4, sample5) {
			let sampleRemainder = (sample.coat || 0) % this.slots, sampleComputedValue2 = sampleRemainder & -2, sampleProduct = sample.vd * this.gap, sampleRemainderValue = sampleRemainder, sampleFlagValue = false, sampleRatio = 1 / 0, sampleRatio2 = sample.vx / sample.vd;
			if (sample.src === 0) {
				let sampleComputedValue = Math.min(sampleComputedValue2 + 2, this.slots);
				for (let vCoord = sampleComputedValue2; vCoord < sampleComputedValue; vCoord++) {
					if (!this.seen[vCoord]) continue;
					let sampleDifference = this.d[vCoord] - sample4;
					if (sampleDifference < .01 || sampleDifference > sampleProduct * 1.6 + .15 || this.types[vCoord] !== sample.style || sample4 < this.gate && this.d[vCoord] >= this.gate) continue;
					let sampleComputedValue = Math.abs(this.x[vCoord] - this.slope[vCoord] * sampleDifference - sample2), sampleComputedValue2 = Math.abs(this.y[vCoord] - sample3), sampleTotal = sampleComputedValue + .32 * sampleComputedValue2 + .7 * Math.abs(this.slope[vCoord] - sampleRatio2);
					sampleTotal < sampleRatio && sampleComputedValue < .37 + .14 * sampleDifference && sampleComputedValue2 < .36 + .42 * sampleDifference && (sampleRemainderValue = vCoord, sampleRatio = sampleTotal, sampleFlagValue = true);
				}
				!sampleFlagValue && this.seen[sampleRemainder] && Math.abs(this.d[sampleRemainder] - sample4) < .01 && (sampleRemainder ^ 1) < sampleComputedValue && (sampleRemainderValue = sampleRemainder ^ 1);
			}
			this.lane = sampleRemainderValue;
			let sampleDifference2 = this.d[sampleRemainderValue] - sample4, seen = this.seen[sampleRemainderValue];
			this.front = sample.src === 0 && !sampleFlagValue;
			let every = this.every;
			if (this.body = sample.src !== 0 || this.front || !!every && seen % every === 0, this.sx = sample2, this.sy = sample3, this.sd = sample4, sampleFlagValue && this.joined) {
				this.sx = this.tailX[sampleRemainderValue];
				this.sy = this.y[sampleRemainderValue];
				this.sd = this.d[sampleRemainderValue];
				let sampleDifference = this.sx - .5 * (this.slope[sampleRemainderValue] + sampleRatio2) * sampleDifference2 - sample2;
				this.ex = sample2 + (sample4 < 3 || Math.abs(sampleDifference) > .52 ? 0 : Math.max(-.135, Math.min(.135, sampleDifference * .56)));
				this.ey = sample3;
				this.ed = sample4;
			} else {
				let sampleChosenValue = sample.src === 0 ? Math.min((sampleFlagValue ? Math.min(sampleProduct, sampleDifference2) : sampleProduct) * this.cover, 4.18) : sample.src === 3 ? .56 : 1.24, sampleComputedValue = Math.max(0, Math.min(sampleChosenValue, sample4 - .92));
				this.ex = sample2 - sampleComputedValue * sampleRatio2;
				this.ey = sample3 - sampleComputedValue * sample5 / sample.vd;
				this.ed = sample4 - sampleComputedValue;
			}
			sample.src === 0 && (this.tailX[sampleRemainderValue] = sampleFlagValue && this.joined ? this.ex : sample2, this.seen[sampleRemainderValue] = sampleFlagValue ? seen + 1 : 1, this.x[sampleRemainderValue] = sample2, this.y[sampleRemainderValue] = sample3, this.d[sampleRemainderValue] = sample4, this.types[sampleRemainderValue] = sample.style, this.slope[sampleRemainderValue] = sampleRatio2);
		}
	}, GameClass21 = class {
		constructor() {
			this.left = new Int32Array(5);
			this.count = new Int32Array(5);
			this.threshold = new Int32Array(5);
			this.dense = false;
			this.stream = 0;
			this.lanes = new Uint8Array(60);
			this.layout = 0;
		}
		start(startItems, start, start2, start3 = 1, start4) {
			if (this.stream = 0, this.dense = startItems.length > 18 || !!start4 && (start4.firedSlots || start4.gun.pellets * start4.rounds) > 8, !this.dense) return;
			let count = this.count, left = this.left;
			count.fill(0);
			for (let startConstantValue = 0; startConstantValue < startItems.length; startConstantValue++) count[startItems[startConstantValue].src]++;
			if (left[0] = start ? 124 : 178, left[1] = start ? 22 : 30, left[2] = start ? 19 : 28, left[3] = start ? Math.max(36, Math.round(53 * start3)) : 72, left[4] = 37, start4) {
				this.stream = start4.firedSlots || Math.max(1, start4.gun.pellets * start4.rounds);
				let startComputedValue = Math.ceil(this.stream / 2), startComputedValue2 = Math.min(startComputedValue, start ? this.stream > 24 ? 3 : 4 : 5), startTotal = startComputedValue * 8 + startComputedValue2;
				if (this.layout !== startTotal) {
					this.layout = startTotal;
					this.lanes.fill(0);
					for (let startNumericValue = 0; startNumericValue < startComputedValue2; startNumericValue++) {
						let startProduct = Math.round(startNumericValue * (startComputedValue - 1) / Math.max(1, startComputedValue2 - 1)) * 2;
						this.lanes[startProduct] = this.lanes[startProduct + 1] = 1;
					}
				}
				left[0] = start ? 254 : 320;
			}
			for (let startNumericValue = 0; startNumericValue < 5; startNumericValue++) this.threshold[startNumericValue] = count[startNumericValue] > left[startNumericValue] ? Math.round(61440 * left[startNumericValue] / count[startNumericValue]) : 65536;
		}
		keep(keep) {
			if (!this.dense) return true;
			if (this.stream && keep.src === 0) return !this.lanes[(keep.coat || 0) % this.stream] || !this.left[0] ? false : (this.left[0]--, true);
			let keepSource = keep.src, threshold = this.threshold[keepSource];
			return threshold === 65536 ? true : !this.left[keepSource] || Math.imul(keep.seq, 2654435761) >>> 16 >= threshold ? false : (this.left[keepSource]--, true);
		}
	}, constantValue6 = 1, constantValue7 = 2, constantValue8 = 4, constantValue9 = 8, constantValue10 = 16, constantValue11 = 32, constantValue12 = 64, constantValue13 = 128;
	function chosenHelper39(textValue) {
		return textValue === "nova" || textValue === "plasma" ? constantValue6 : textValue === "glacier" ? constantValue7 : textValue === "arc" ? constantValue8 : textValue === "rail" ? constantValue10 : textValue === "seeker" || textValue === "prism" || textValue === "disk" ? constantValue9 : 0;
	}
	function computedHelper3(timeValue) {
		let entry = timeValue.kit;
		return (entry.fire ? constantValue6 : 0) | (entry.ice ? constantValue7 : 0) | (entry.spark ? constantValue8 : 0) | (entry.split ? constantValue9 : 0) | (entry.through ? constantValue10 : 0) | (entry.core ? constantValue11 : 0) | (timeValue.modules.length ? constantValue12 : 0);
	}
	function chosenHelper40(timeValue, entry) {
		let computedValue = timeValue | entry;
		return computedValue & constantValue12 || computedValue & computedValue - 1 ? computedValue : 0;
	}
	function computedHelper4(timeValue, entry, state) {
		if (state.src === 0) return entry;
		if (state.src !== 4 || !(timeValue & constantValue12)) return 0;
		let index = chosenHelper39(state.gun), chosenValue = index & constantValue6 ? timeValue & constantValue7 : index & constantValue7 ? timeValue & constantValue8 : index & constantValue8 ? timeValue & constantValue6 : 0;
		return index | chosenValue | constantValue13;
	}
	function helperFunction11(timeValue, entry, state, index) {
		if (!entry.rail.on && entry.rail.mode < 0) return;
		let rail = entry.rail, handler3 = (height, factor, colorValue, uCoord, distance) => {
			timeValue.fillStyle = distance;
			timeValue.fillRect(height, factor, colorValue, uCoord);
		}, handler = (height, factor, colorValue, uCoord) => {
			timeValue.fillStyle = uCoord;
			timeValue.beginPath();
			timeValue.arc(height, factor, colorValue, 0, Math.PI * 2);
			timeValue.fill();
		}, handler4 = (numericValue, factor, colorValue, numericValue2, distance = 0) => {
			let projectResult = state.project(numericValue, factor, colorValue), product = (state.project(numericValue + 1, factor, colorValue).x - projectResult.x) * numericValue2;
			timeValue.save();
			timeValue.translate(projectResult.x, projectResult.y);
			timeValue.scale(product, product);
			timeValue.rotate(distance);
		}, handler5 = (items, factor) => {
			timeValue.beginPath();
			timeValue.moveTo(items[0], items[1]);
			for (let numericValue = 2; numericValue < items.length; numericValue += 2) timeValue.lineTo(items[numericValue], items[numericValue + 1]);
			timeValue.closePath();
			timeValue.fillStyle = factor;
			timeValue.fill();
		};
		if (!index) {
			let handler2 = (colorValue, uCoord) => state.project(colorValue, .056, uCoord);
			if (entry.round === 6 && railTransition(entry) < .84) for (let item of [-1, 1]) {
				let uCoord = handler2(8.49 + item * 1.55, 77), distance = handler2(8.49 + item * 1.55, -7);
				timeValue.strokeStyle = "#ac927a";
				timeValue.lineWidth = 3;
				timeValue.beginPath();
				timeValue.moveTo(uCoord.x, uCoord.y);
				timeValue.lineTo(distance.x, distance.y);
				timeValue.stroke();
			}
			if (railTransition(entry) > .84) {
				let product = numericValue19 * (1 - rail.deck), handler = (numericValue, numericValue2, numericValue3, numericValue4, vCoord) => {
					let greenChannel = handler2(numericValue, numericValue2), blueChannel = handler2(numericValue + numericValue3, numericValue2), keyIndex = handler2(numericValue + numericValue3, numericValue2 + numericValue4), width = handler2(numericValue, numericValue2 + numericValue4);
					handler5([
						greenChannel.x,
						greenChannel.y,
						blueChannel.x,
						blueChannel.y,
						keyIndex.x,
						keyIndex.y,
						width.x,
						width.y
					], vCoord);
				};
				for (let numericValue = 6; numericValue >= -1; numericValue--) {
					let difference = numericValue * 14 - (entry.distance * numericValue20 + rail.arrival * 4.4) % 14, conditionFlag = entry.round === 8;
					handler(product - 6.6, difference, 13.2, 13.88, conditionFlag ? "#35235d" : "#1c55a1");
					handler(product - 4.9, difference + .43, 9.8, 13.03, conditionFlag ? "#211b46" : "#115ab7");
					handler(product + 2.48, difference + .5, .46, 12.91, conditionFlag ? "#332962" : "#357bd1");
					handler(product - .119, difference + 5.42, .238, 2.42, "#99cef3");
					for (let item of [-1, 1]) {
						handler(product + item * 5.838 - .244, difference, .488, 13.51, conditionFlag ? "#313275" : "#c02122");
						handler(product + item * 6.17, difference, .22, 13.6, conditionFlag ? "#eb56ff" : "#ffbc42");
						for (let numericValue = 0; numericValue < 5; numericValue++) handler(product + item * 5.45 - .33, difference + numericValue * 2.72, .71, 1.62, conditionFlag ? "#7350bb" : "#d4eafa");
					}
					handler(product - 4.1, difference, 8.2, .46, "#122634");
				}
				if (rail.deck > .25) for (let item of [-1, 1]) for (let numericValue = 0; numericValue < 6; numericValue++) {
					let difference = 16 * numericValue - (entry.distance * numericValue21 + rail.arrival * 26 + (item === 1 ? 3 : 10)) % 16;
					handler4(product + 8.89 * item, 0, difference, 1);
					handler3(-.161, -1.76, .32, 9.1, "#2b3d61");
					handler3(-.31, -1.53, .61, .98, "#432522");
					handler3(-.19, -1.43, .38, .571, "#ffd532");
					timeValue.restore();
				}
				entry.round === 7 && rail.deck < 1 && handler(product - 9.36, -1.18, 5.16, 2.63, "#d6a343");
			}
			let factor = helperFunction9(entry, true);
			if (factor) {
				let textValue = "#d7251c", chosenValue = factor.owned ? "#56e8ef" : "#ff9c4f";
				for (let numericValue = 2; numericValue >= 0; numericValue--) {
					handler4(factor.x, 0, factor.d + 9 * numericValue, 1);
					handler3(-2.18, -3.1, 4.34, 3.22, "#202639");
					handler3(-2.14, -3.7, 4.26, 3, textValue);
					for (let computedValue = -2; computedValue <= 2; computedValue++) handler3(computedValue * .8, -3.53, .22, 2.91, chosenValue);
					timeValue.restore();
				}
				handler4(factor.x, 0, factor.d - 4.46, 1);
				handler3(-2.24, -4.97, 4.48, 4.9, "#211b26");
				handler3(-2.19, -5.1, 4.38, 4.24, textValue);
				handler3(-2, -4.79, 4, 1.54, "#16304b");
				handler3(-.075, -4.85, .15, 1.7, chosenValue);
				for (let numericValue = 0; numericValue < 4; numericValue++) handler3(-1.1, -2.72 + numericValue * .303, 2.2, .18, "#452e38");
				for (let computedValue = -2; computedValue <= 2; computedValue++) handler5([
					computedValue * .87 - .22,
					0,
					computedValue * .87 + .22,
					0,
					computedValue * .87 + .49,
					-.81,
					computedValue * .87 + .05,
					-.81
				], factor.owned ? "#48edff" : "#ffbb24");
				handler(0, -5.3, .513, "#34211b");
				handler(0, -5.3, .37, "#ffec89");
				for (let item of [-1, 1]) if (handler(item * 1.68, -2.72, .36, "#ffefa1"), entry.round === 6 && entry.t >= rail.nextLock && rail.locks < 6 && (item < 0 || rail.locks === 0)) {
					let product = item * 1.17;
					handler(product, -2.36, .69, "#ffcf37");
					handler(product, -2.36, .45, "#442b17");
					handler3(product - .85, -2.3, 1.7, 1.44, "#ffcd41");
					handler(product, -1.64, .21, "#402816");
					handler3(product - .08, -1.62, .17, .47, "#402816");
				}
				timeValue.restore();
			}
			return;
		}
		if (!entry.clearedRound) {
			if (rail.mode === 4 || rail.mode === 5 && rail.cast > 0) for (let item of [-1, 1]) handler4(entry.x + item * 2.22, 1.62, rail.mode === 4 ? 1.72 : 17 * (1 - rail.cast / 1.1), 1), handler5([
				-1,
				.56,
				0,
				-1.2,
				1,
				.56,
				0,
				.23
			], "#66e4ff"), timeValue.restore();
			if (rail.mode === 3 && entry.soldiers && rail.cast > 0) for (let computedValue = -2; computedValue <= 2; computedValue++) handler4(entry.x + computedValue * 1.4, .41, 1 + (1 - rail.cast / .84) * 19, 1), handler(0, 0, .49, "#1764b3"), handler3(-.12, -.35, .24, .42, "#ffda43"), timeValue.restore();
			if (rail.mode === 1) for (let item of [-1, 1]) {
				let factor = dataObjectHelper7(entry, item);
				handler4(factor.x, factor.y, factor.d, factor.scale, item * .22);
				handler3(-1.23, -1.32, 2.46, 2.42, "#163363");
				handler3(-1.19, -.96, 2.38, 1.98, "#226ff1");
				for (let numericValue = 0; numericValue < 4; numericValue++) handler3(-1.24 + .64 * numericValue, -1.61, .56, .98, "#3a9bff"), handler3(-1.21 + .64 * numericValue, -1.29, .5, .19, "#ffe366");
				handler(0, 1, .818, "#142335");
				handler(0, 1, .564, "#2dedff");
				handler(0, 1, .3, "#fff");
				timeValue.restore();
			}
			if (rail.mode === 2) for (let numericValue2 = 0; numericValue2 < 3; numericValue2++) {
				let factor = dataObjectHelper8(entry, numericValue2);
				if (!(Math.abs(entry.x - factor.x) < 1.38 && Math.abs(factor.d) < 2.25)) {
					handler4(factor.x, factor.y, factor.d, factor.scale, factor.roll + factor.yaw);
					handler5([
						-3.3,
						1.22,
						-1.46,
						-1.15,
						0,
						-2.01,
						1.46,
						-1.15,
						3.3,
						1.22,
						.32,
						.59,
						0,
						2.59,
						-.32,
						.59
					], "#35eadc");
					handler5([
						-2.89,
						.96,
						-1.12,
						-.91,
						0,
						-1.64,
						1.12,
						-.91,
						2.89,
						.96,
						0,
						.28
					], "#1556aa");
					for (let numericValue = 0; numericValue < Math.min(4, entry.soldiers - 4 * numericValue2); numericValue++) {
						let chosenValue = numericValue % 2 ? .44 : -.44, chosenValue2 = numericValue > 1 ? 0 : -.78;
						handler(chosenValue, chosenValue2, .49, "#08214f");
						handler(chosenValue, chosenValue2, .371, "#2f7df5");
						handler3(chosenValue - .082, chosenValue2 - .34, .16, .55, "#fff273");
					}
					timeValue.restore();
				}
			}
		}
	}
	var fontStack = "\"Microsoft YaHei\",\"PingFang SC\",\"Noto Sans SC\",system-ui,sans-serif", textValue5 = "BarlowHUD,\"Arial Black\",Impact,sans-serif";
	function chosenHelper41(timeValue, entry) {
		if (timeValue.round < 3 || isPenaltyEffect(entry)) return 0;
		let slotGroupResult = slotGroup(entry);
		return timeValue.mastery.main === slotGroupResult && timeValue.mastery.rank[slotGroupResult] ? 2 : timeValue.mastery.sub === slotGroupResult ? 1 : 0;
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
	function fallbackHelper5(numericValue, textValue) {
		return "field" in textValue && textValue.field === "men" && (textValue.op === "+" && numericValue + textValue.n > statCaps.men || textValue.op === "×" && numericValue * textValue.n > statCaps.men);
	}
	function helperFunction12(timeValue, textValue, state, numericValue, radius, count, alphaValue, options, lengthValue, height = false, numericValue2 = "", numericValue3 = 0, uCoord) {
		let isPenaltyEffectFlag = isPenaltyEffect(textValue), conditionFlag = "slot" in textValue, chosenValue3 = isPenaltyEffectFlag ? "#ff3d20" : conditionFlag ? effectColor(textValue) : textValue.field === "hp" || textValue.field === "maxHP" ? "#8bff86" : state ? "#18fb95" : "#36eaff", chosenValue = isPenaltyEffectFlag ? "#780e17" : conditionFlag ? "#091628" : state ? "#06483e" : "#073761", chosenValue2 = isPenaltyEffectFlag ? "#e43922" : conditionFlag ? "#203550" : state ? "#068574" : "#1974ac", chosenValue4 = count && alphaValue ? "#fff394" : chosenValue3;
		timeValue.save();
		timeValue.canvas.width !== 768 && timeValue.scale(timeValue.canvas.width / 768, timeValue.canvas.height / 416);
		timeValue.clearRect(0, 0, 768, 416);
		timeValue.lineJoin = "round";
		timeValue.lineCap = "round";
		let createLinearGradientResult = timeValue.createLinearGradient(0, 22, 0, 415);
		createLinearGradientResult.addColorStop(0, chosenValue2 + "fc");
		createLinearGradientResult.addColorStop(.62, chosenValue + "fa");
		createLinearGradientResult.addColorStop(1, chosenValue + "ed");
		roundRectPath(timeValue, 8, 12, 752, 394, 44);
		timeValue.fillStyle = createLinearGradientResult;
		timeValue.fill();
		timeValue.lineWidth = 16;
		timeValue.strokeStyle = "#052046cb";
		timeValue.stroke();
		timeValue.lineWidth = 9;
		timeValue.strokeStyle = chosenValue4;
		timeValue.stroke();
		timeValue.save();
		window.__erClip(timeValue);
		timeValue.fillStyle = "#ffffff18";
		timeValue.beginPath();
		timeValue.moveTo(0, 0);
		timeValue.lineTo(740, 0);
		timeValue.lineTo(480, 100);
		timeValue.lineTo(40, 285);
		timeValue.lineTo(0, 245);
		timeValue.fill();
		timeValue.fillStyle = "#ffffff10";
		for (let numericValue = 0; numericValue < 416; numericValue += 12) timeValue.fillRect(0, numericValue, 768, 2);
		let createLinearGradientResult2 = timeValue.createLinearGradient(50, 22, 667, 384);
		createLinearGradientResult2.addColorStop(0, chosenValue4 + "75");
		createLinearGradientResult2.addColorStop(.205, "#fff1");
		createLinearGradientResult2.addColorStop(.3, "#fff0");
		createLinearGradientResult2.addColorStop(1, "#fff0");
		timeValue.fillStyle = createLinearGradientResult2;
		timeValue.fillRect(0, 0, 768, 416);
		for (let numericValue = 0; numericValue < 2; numericValue++) {
			timeValue.save();
			numericValue && (timeValue.translate(768, 0), timeValue.scale(-1, 1));
			timeValue.fillStyle = "#071d38";
			timeValue.fill(new Path2D("M0 0H303L261 42H66L39 74V286L68 313V416H0Z"));
			timeValue.fillStyle = chosenValue4;
			timeValue.fill(new Path2D("M67 26H269L262 36H73L32 74V157L17 173V78Z"));
			for (let numericValue = 0; numericValue < 4; numericValue++) timeValue.fillRect(86 + numericValue * 24, 11, 13, 10);
			conditionFlag || (timeValue.fillStyle = "#fff3", timeValue.fill(new Path2D("M92 199L139 232 92 265 92 244 110 232 92 220Z")), timeValue.fillStyle = chosenValue4 + "b5", timeValue.fill(new Path2D("M64 210L94 232 64 254Z")));
			timeValue.restore();
		}
		if (numericValue > 0 && !radius && (timeValue.fillStyle = "#672021", timeValue.fillRect(64, 354, 640, 29), timeValue.fillStyle = "#fff68b", timeValue.fillRect(65, 354, 637 * numericValue, 29)), timeValue.restore(), isPenaltyEffectFlag && numericValue > .035) {
			timeValue.save();
			timeValue.lineWidth = 4;
			timeValue.strokeStyle = "#fff7d1bb";
			timeValue.shadowColor = "#ffdf5a";
			timeValue.shadowBlur = timeValue.canvas.width < 768 ? 0 : 8;
			let items = [
				"M128 252L114 205 145 161 141 105 181 43",
				"M120 179L81 141 78 78",
				"M632 84L646 162 617 185 655 238 615 271",
				"M642 210L689 193 740 217",
				"M588 386L620 331 615 268",
				"M33 270L128 252 198 302"
			];
			for (let constantValue = 0; constantValue < Math.ceil(numericValue * 6); constantValue++) timeValue.stroke(new Path2D(items[constantValue]));
			timeValue.restore();
		}
		timeValue.strokeStyle = count && alphaValue ? "#fff" : "#ffffff91";
		timeValue.lineWidth = 4;
		roundRectPath(timeValue, 23, 22, 722, 370, 39);
		timeValue.stroke();
		for (let item of [45, 723]) timeValue.fillStyle = "#fff", timeValue.fillRect(item - 9, 64, 16, 45), timeValue.fillRect(item - 9, 318, 16, 34), timeValue.fillStyle = chosenValue4, timeValue.fillRect(item - 5, 144, 10, 147);
		let chosenValue5 = conditionFlag ? 412 : 336;
		timeValue.fillStyle = "#071832f5";
		roundRectPath(timeValue, 384 - chosenValue5 * .5, 13, chosenValue5, 83, 17);
		timeValue.fill();
		timeValue.strokeStyle = chosenValue4;
		timeValue.lineWidth = 4;
		timeValue.stroke();
		timeValue.textAlign = "center";
		timeValue.textBaseline = "middle";
		function helperFunction(inputValue, numericValue, numericValue2, inputValue2 = false, innerIndex = "#fff", inputValue3 = true) {
			inputValue = translate(inputValue);
			timeValue.font = "1000 " + numericValue2 + "px " + (inputValue2 ? textValue5 : fontStack);
			let chosenValue = numericValue === 56 ? chosenValue5 - 23 : 622;
			timeValue.lineWidth = inputValue3 ? 13 : 6;
			timeValue.strokeStyle = conditionFlag ? "#07172c" : "#052444ae";
			timeValue.strokeText(inputValue, 384, numericValue + 4, chosenValue);
			inputValue2 && (timeValue.fillStyle = "#c9e7ff", timeValue.fillText(inputValue, 384, numericValue + 4, chosenValue));
			timeValue.fillStyle = innerIndex;
			timeValue.fillText(inputValue, 384, numericValue, chosenValue);
			inputValue2 || (timeValue.lineWidth = inputValue3 ? 4 : 1.6, timeValue.strokeStyle = innerIndex, timeValue.strokeText(inputValue, 384, numericValue, chosenValue));
		}
		let chosenValue6 = conditionFlag && uCoord ? chosenHelper(uCoord, textValue.id) : 0;
		if (helperFunction(conditionFlag && chosenValue6 ? numericValue2 + " " + chosenValue6 + "→" + (chosenValue6 + 1) : conditionFlag ? numericValue2 ? textValue.slot === "gun" ? numericValue2 + " · 主枪 +1" : slotNames[textValue.slot] + " · " + numericValue2 : slotNames[textValue.slot] : fieldNames[textValue.field], 56, !conditionFlag && fieldNames[textValue.field].length > 3 ? 49 : 55, false, lengthValue ? "#ffe165" : chosenValue3, false), numericValue3) {
			timeValue.save();
			timeValue.translate(55, 27);
			timeValue.fillStyle = "#071932";
			roundRectPath(timeValue, -7, -5, 118, 83, 16);
			timeValue.fill();
			for (let constantValue = 0; constantValue < numericValue3; constantValue++) timeValue.fillStyle = numericValue3 === 2 ? "#ffda52" : "#70eeff", timeValue.fill(new Path2D("M9 8H34L58 36 34 64H9L32 36Z")), timeValue.translate(36, 0);
			timeValue.restore();
		}
		if (conditionFlag) {
			let imageBank2 = imageBank[textValue.id];
			imageBank2?.width ? (timeValue.save(), timeValue.shadowColor = "#071322c8", timeValue.shadowBlur = timeValue.canvas.width < 768 ? 0 : 10, timeValue.shadowOffsetY = 12, timeValue.fillStyle = chosenValue3 + "26", roundRectPath(timeValue, 62, 101, 222, 186, 29), timeValue.fill(), timeValue.drawImage(imageBank2, 45, 94, 245, 188), timeValue.restore(), timeValue.font = "1000 " + (textValue.name.length > 4 ? 80 : 93) + "px " + fontStack, timeValue.strokeStyle = "#061833", timeValue.lineWidth = 14, timeValue.strokeText(translate(textValue.name), 503, 197, 406), timeValue.fillStyle = "white", timeValue.fillText(translate(textValue.name), 503, 193, 406), timeValue.strokeStyle = "#fff", timeValue.lineWidth = 3, timeValue.strokeText(translate(textValue.name), 503, 193, 406)) : helperFunction(textValue.name, 205, 106);
			timeValue.fillStyle = "#041224ce";
			roundRectPath(timeValue, 69, 284, 630, 91, 22);
			timeValue.fill();
			let chosenValue = numericValue2 === "融合" || numericValue2 === "增幅" ? "追加" + weaponModes[textValue.id] : textValue.slot === "gun" && options && numericValue2 !== "定型" ? "同款强化 +1" : numericValue2 === "强化" ? {
				ammo: "弹效升一级",
				troop: "军团增伤 +5 人",
				pet: "全部伙伴增伤",
				suit: "机甲增伤并补盾",
				side: "副武器全体增伤"
			}[textValue.slot] : textValue.note, chosenValue2 = uCoord && uCoord.revision >= 796 && chosenValue6 ? chosenHelper2Helper(uCoord, textValue, chosenValue6) : chosenValue, fallbackValue = uCoord && chosenHelper3(uCoord, textValue) || (chosenValue2.length > 12 ? chosenValue2.split(" · ")[0] : chosenValue2);
			helperFunction(fallbackValue, 330, fallbackValue.length > 8 ? 53 : 61, false, chosenValue3, false);
			timeValue.fillStyle = tagInfo[textValue.tag][1];
			timeValue.fillRect(287, 384, 194, 6);
		} else {
			let effectLabelResult = effectLabel(textValue), chosenValue = isPenaltyEffectFlag ? "对准射击可逆转" : height ? "满编后继续晋阶" : radius ? "逆转成功" : lengthValue ? "附加充能 +12" : "";
			if (helperFunction(effectLabelResult, chosenValue ? 204 : 229, effectLabelResult.length < 4 ? 196 : 153, true, "#fff"), !chosenValue) {
				timeValue.fillStyle = "#03172780";
				roundRectPath(timeValue, 258, 346, 252, 29, 13);
				timeValue.fill();
				for (let numericValue = 0; numericValue < 8; numericValue++) timeValue.fillStyle = numericValue === 3 || numericValue === 4 ? "#fff" : chosenValue4 + "df", timeValue.fillRect(277 + 27 * numericValue, 353, 20, 15);
			}
			chosenValue && helperFunction(chosenValue, isPenaltyEffectFlag ? 322 : 342, isPenaltyEffectFlag ? 44 : 46, false, "#fff89a", false);
		}
		timeValue.restore();
	}
	var { min: math20, max: math21, abs: math22, cos: math23 } = Math, localValue5 = new Map(), localValue6 = new Map();
	function shadeColor(shadeColor2) {
		let shadeColorEntry = localValue6.get(shadeColor2);
		if (shadeColorEntry) return shadeColorEntry;
		let shadeColorComputedValue = shadeColor2 >> 16, shadeColorComputedValue2 = shadeColor2 >> 8 & 255, shadeColorComputedValue3 = shadeColor2 & 255, shadeColorTotal = shadeColorComputedValue * .2126 + shadeColorComputedValue2 * .7152 + shadeColorComputedValue3 * .0722, hexColorResult = hexColor(shadeColorComputedValue * .28 + shadeColorTotal * .38 << 16 | shadeColorComputedValue2 * .28 + shadeColorTotal * .46 << 8 | shadeColorComputedValue3 * .28 + shadeColorTotal * .56 | 0);
		return localValue6.set(shadeColor2, hexColorResult), hexColorResult;
	}
	function hexColor(hexColor2) {
		let hexColorEntry = localValue5.get(hexColor2);
		return hexColorEntry || (hexColorEntry = "#" + hexColor2.toString(16).padStart(6, "0"), localValue5.set(hexColor2, hexColorEntry)), hexColorEntry;
	}
	var GameClass22 = class {
		constructor(entry, state, index, radius = 1, count = state.quality) {
			this.canvas = window.__erCanvas();
			window.__ER_LITE_CV = this.canvas;
			this.settings = state;
			this.rig = new CameraRig();
			this.time = 0;
			this.travel = 0;
			this.scale = 1;
			this.mobile = fallbackHelper3();
			this.vistas = new Image();
			this.sheets = [
				new Image(),
				new Image(),
				new Image()
			];
			this.alloy = new Image();
			this.sprites = new Map();
			this.cards = [window.__erCanvas(), window.__erCanvas()];
			this.prev = ["", ""];
			this.bits = [];
			this.trailBudget = new GameClass21();
			this.wake = new GameClass20();
			this.formation = [];
			this.visible = [];
			index && (this.rig = index);
			let dataObject = /*{{CANVAS_STRING:railArt}}*/ "";
			if (dataObject) {
				let parsedData = JSON.parse(dataObject), handler = (factor) => (parsedData[factor].startsWith("/") || parsedData[factor].startsWith("assets/") || /\.(?:jpe?g|png)$/i.test(parsedData[factor])) ? parsedData[factor] : "data:image/webp;base64," + parsedData[factor];
				this.vistas.src = handler(0);
				this.alloy.src = handler(1);
				this.sheets.forEach((sheet, index) => {
					parsedData[index + 2] && (sheet.src = handler(index + 2));
				});
			}
			this.c = this.canvas.getContext("2d", { alpha: false });
			let fallbackValue = this.mobile && devicePixelRatio < 1.75;
			this.cards.forEach((card) => {
				card.width = fallbackValue ? 384 : this.mobile ? 672 : 768;
				card.height = fallbackValue ? 208 : this.mobile ? 364 : 416;
			});
			this.resize(radius, count);
		}
		composite(composite, composite2, composite3) {
			let compositeTotal = composite + "-" + composite2 + "-" + composite3, count = this.sprites.get(compositeTotal);
			if (count) return count;
			let imageBank2 = imageBank[composite], imageBank3 = imageBank[composite2];
			if (!imageBank2?.naturalWidth || !imageBank3?.naturalWidth) return;
			let __erCanvasResult = window.__erCanvas();
			__erCanvasResult.width = math20(imageBank2.naturalWidth, this.mobile ? composite.startsWith("unit0-") ? 320 : 160 : 320);
			__erCanvasResult.height = Math.ceil(__erCanvasResult.width * .74);
			let getContextResult = __erCanvasResult.getContext("2d");
			if (getContextResult.drawImage(imageBank2, 0, 0, __erCanvasResult.width, __erCanvasResult.height), getContextResult.drawImage(imageBank3, .574 * __erCanvasResult.width, .218 * __erCanvasResult.width, .426 * __erCanvasResult.width, .315 * __erCanvasResult.width), composite3) {
				let hexColorResult = hexColor(items4[composite3][2]), hexColorResult2 = hexColor(items4[composite3][3]);
				getContextResult.save();
				getContextResult.scale(__erCanvasResult.width / 100, __erCanvasResult.height / 74);
				getContextResult.globalCompositeOperation = "source-atop";
				getContextResult.globalAlpha = .48;
				getContextResult.fillStyle = hexColorResult;
				getContextResult.fillRect(7, 0, 79, 61);
				getContextResult.globalCompositeOperation = "source-over";
				getContextResult.globalAlpha = 1;
				getContextResult.strokeStyle = "#081730";
				getContextResult.lineWidth = 2;
				getContextResult.fillStyle = hexColorResult;
				getContextResult.beginPath();
				getContextResult.moveTo(31, 22);
				getContextResult.lineTo(33, 10);
				getContextResult.lineTo(41, 5);
				getContextResult.lineTo(58, 5);
				getContextResult.lineTo(66, 10);
				getContextResult.lineTo(68, 22);
				getContextResult.lineTo(62, 28);
				getContextResult.lineTo(38, 28);
				getContextResult.closePath();
				getContextResult.fill();
				getContextResult.stroke();
				getContextResult.fillStyle = hexColorResult2;
				getContextResult.fillRect(47, 5, 6, 17);
				getContextResult.fillStyle = "#0b1934";
				getContextResult.fillRect(37, 21, 26, 5);
				getContextResult.fillStyle = hexColorResult2;
				getContextResult.fillRect(41, 22, 18, 2);
				for (let compositeComputedValue = -1; compositeComputedValue <= 1; compositeComputedValue += 2) {
					let compositeTotal = 50 + compositeComputedValue * 21;
					getContextResult.fillStyle = hexColorResult;
					getContextResult.fillRect(compositeTotal - 6, 30, 12, 11);
					getContextResult.strokeRect(compositeTotal - 6, 30, 12, 11);
					composite3 >= 2 && (getContextResult.fillStyle = "#18335a", getContextResult.fillRect(compositeTotal - 5, 10, 9, 20), getContextResult.fillStyle = hexColorResult2, getContextResult.fillRect(compositeTotal - 4, 13, 7, 6));
					(composite3 === 3 || composite3 >= 5) && (getContextResult.beginPath(), getContextResult.moveTo(50 + compositeComputedValue * 11, 26), getContextResult.lineTo(50 + compositeComputedValue * 27, composite3 >= 6 ? 2 : 8), getContextResult.lineTo(50 + compositeComputedValue * 23, 21), getContextResult.closePath(), getContextResult.fillStyle = hexColorResult2, getContextResult.fill(), getContextResult.stroke());
					composite3 >= 4 && (getContextResult.fillStyle = hexColorResult2, getContextResult.fillRect(compositeTotal - 4, 35, 9, 3));
				}
				composite3 >= 7 && (getContextResult.fillStyle = "#ffcb37", getContextResult.fillRect(35, 8, 30, 4), getContextResult.fillRect(46, 0, 8, 12));
				getContextResult.restore();
			}
			return this.sprites.size >= 36 && (window.__erReleaseCanvas(this.sprites.get(this.sprites.keys().next().value)), this.sprites.delete(this.sprites.keys().next().value)), this.sprites.set(compositeTotal, __erCanvasResult), __erCanvasResult;
		}
		reset() {
			this.bits = [];
			this.prev = ["", ""];
		}
		resize(resize = 1, resize2 = this.settings.quality) {
			let renderPixelScaleResult = renderPixelScale(this.rig.width, this.rig.height, devicePixelRatio, resize2, this.mobile, resize);
			this.scale = renderPixelScaleResult;
			let resizeComputedValue = Math.round(this.scale * this.rig.width), resizeComputedValue2 = Math.round(this.scale * this.rig.height);
			this.canvas.width === resizeComputedValue && this.canvas.height === resizeComputedValue2 || (this.canvas.width = resizeComputedValue, this.canvas.height = resizeComputedValue2, this.c.setTransform(this.scale, 0, 0, this.scale, 0, 0));
		}
		effect(effect) {
			![
				"shock",
				"frag",
				"hit",
				"repair",
				"deploy",
				"zap",
				"beam",
				"guard",
				"loot"
			].includes(effect.k) || this.bits.length > (this.mobile ? 58 : 120) || this.bits.push({
				x: effect.x,
				y: effect.y,
				d: effect.d,
				t: 0,
				hue: hexColor(effect.color),
				power: effect.n,
				k: effect.k,
				to: effect.tx === undefined ? undefined : this.rig.project(effect.tx, effect.ty, effect.td)
			});
		}
		poly(poly, poly2) {
			let colorValue = this.c;
			colorValue.beginPath();
			poly.forEach((polyItem) => colorValue.lineTo(polyItem.x, polyItem.y));
			colorValue.fillStyle = poly2;
			colorValue.fill();
		}
		line(point, point2, line, line2) {
			let colorValue = this.c;
			colorValue.beginPath();
			colorValue.moveTo(point.x, point.y);
			colorValue.lineTo(point2.x, point2.y);
			colorValue.strokeStyle = line2;
			colorValue.lineCap = "round";
			colorValue.lineWidth = line;
			colorValue.stroke();
		}
		point(point, point2, point3 = 0) {
			return this.rig.project(point, point3, point2);
		}
		units(units) {
			return this.point(1, units).x - this.point(0, units).x;
		}
		shade(shade, shade2, shade3) {
			let pointResult = this.point(shade, shade2), colorValue = this.c;
			colorValue.fillStyle = "#0a112a5c";
			colorValue.beginPath();
			colorValue.ellipse(pointResult.x, pointResult.y, math21(1, shade3), math21(.4, shade3 * .245), 0, 0, Math.PI * 2);
			colorValue.fill();
		}
		world(world, world2, world3) {
			let radius = world.info.map, width = this.rig.width, height = this.rig.height, colorValue = this.c, radiusValue = radius;
			if (world.roadBlend < 1) {
				let sectorTheme = sectorThemes[world.previousZone], worldRatio = Math.round(world.roadBlend * 64) / 64, worldHandler = (world, world2) => Math.round(lerp(world >> 16, world2 >> 16, worldRatio)) << 16 | Math.round(lerp(world >> 8 & 255, world2 >> 8 & 255, worldRatio)) << 8 | Math.round(lerp(world & 255, world2 & 255, worldRatio));
				radiusValue = {
					...radius,
					sky: worldHandler(sectorTheme.sky, radius.sky),
					haze: worldHandler(sectorTheme.haze, radius.haze),
					sea: worldHandler(sectorTheme.sea, radius.sea),
					accent: worldHandler(sectorTheme.accent, radius.accent),
					stone: worldHandler(sectorTheme.stone, radius.stone)
				};
			}
			let createLinearGradientResult = colorValue.createLinearGradient(0, 0, 0, height), clampedValue = clamp(this.point(0, 88).y, height * .098, height * .255);
			createLinearGradientResult.addColorStop(0, shadeColor(radiusValue.sky));
			createLinearGradientResult.addColorStop(clampedValue / height, shadeColor(radiusValue.haze));
			createLinearGradientResult.addColorStop(clampedValue / height + .001, shadeColor(radiusValue.sea));
			createLinearGradientResult.addColorStop(1, "#143558");
			colorValue.fillStyle = createLinearGradientResult;
			colorValue.fillRect(0, 0, width, height);
			world2 && (this.travel += world3 * 2);
			let worldChosenValue3 = world2 ? this.travel : world.distance + world.rail.arrival * 8.4, worldFallbackValue = world.rail.on && this.vistas.naturalWidth > 0, worldChosenValue = world.info.zone === 4 && world.round % 20 === 15 ? 11 : world.info.zone, sheet = this.sheets[worldChosenValue >> 2], worldFallbackValue2 = !world.rail.on && sheet?.naturalWidth > 0;
			if (worldFallbackValue2) {
				let worldHandler = (world) => {
					let sheet = this.sheets[world >> 2];
					if (!sheet?.naturalWidth) return;
					let worldProduct = sheet.naturalWidth * .5, worldProduct2 = sheet.naturalHeight * .5, clampedValue = clamp(.84 * width / height + .15, .49, .98), worldProduct3 = height * clamp(.55 + (width / height - .54) * .24, .53, .87);
					colorValue.drawImage(sheet, (world & 1) * worldProduct + worldProduct * (1 - clampedValue) * .5, (world >> 1 & 1) * worldProduct2 + 5, worldProduct * clampedValue, worldProduct2 - 10, 0, 0, width, worldProduct3);
				};
				world.roadBlend < .4 && this.sheets[world.previousZone >> 2]?.naturalWidth && (worldHandler(world.previousZone), colorValue.globalAlpha = Math.min(1, world.roadBlend * 2.6));
				worldHandler(worldChosenValue);
				colorValue.globalAlpha = 1;
			}
			if (worldFallbackValue) {
				let keyIndex = chosenHelper34(world), worldProduct = height * .522, worldHandler = (world, world2) => {
					let worldValue = math20(1528, width / height * 680 + (world === 1 ? 421 : 138)), worldChosenValue = world === 2 ? math20(84, (1532 - worldValue) * .5) : 0;
					colorValue.globalAlpha = world2;
					colorValue.fillStyle = world === 2 ? "#302452" : world === 1 ? "#9ad8ff" : "#a4592c";
					colorValue.fillRect(0, worldProduct, width, height - worldProduct);
					colorValue.drawImage(this.vistas, 768 + worldChosenValue - worldValue * .5, world * 341 + 4, worldValue, 331, 0, 0, width, worldProduct);
				};
				world.round === 8 ? worldHandler(2, 1) : (keyIndex < 1 && worldHandler(0, 1), keyIndex > 0 && worldHandler(1, keyIndex), keyIndex > 0 && keyIndex < 1 && (colorValue.globalAlpha = .29 * (4 * keyIndex * (1 - keyIndex)) ** 2, colorValue.fillStyle = "#f5e0cc", colorValue.fillRect(0, 0, width, height)));
				colorValue.globalAlpha = 1;
			} else world.rail.on && (colorValue.fillStyle = "#ffe0a5", colorValue.beginPath(), colorValue.arc(width * .28, clampedValue * .55, Math.min(width, height) * .064, 0, Math.PI * 2), colorValue.fill());
			for (let worldItem of [-1, 1]) for (let worldChosenValue = worldFallbackValue || worldFallbackValue2 ? -1 : 11; worldChosenValue >= 0; worldChosenValue--) {
				let worldDifference = 2 + worldChosenValue * 8 - worldChosenValue3 % 8, worldProduct = worldItem * (16 + 7 * math23(worldChosenValue * .45)), worldTotal = 8 + 4 * Math.sin(worldChosenValue * 1.2 + worldItem), pointResult = this.point(worldProduct, worldDifference, worldTotal), pointResult2 = this.point(worldProduct + 4 * worldItem, worldDifference, -5);
				if (!(pointResult.x < 0 && pointResult2.x < 0 || pointResult.x > width && pointResult2.x > width)) {
					if (world.rail.on) {
						let xCoord = pointResult.x, worldDifference = pointResult2.x - pointResult.x, worldDifference2 = pointResult2.y - pointResult.y;
						colorValue.fillStyle = [
							"#b26543",
							"#c87945",
							"#a35034"
						][worldChosenValue % 3];
						colorValue.beginPath();
						colorValue.moveTo(xCoord - worldDifference * .32, pointResult2.y);
						colorValue.lineTo(xCoord, pointResult.y + worldDifference2 * .24);
						colorValue.lineTo(xCoord + worldDifference * .07, pointResult.y);
						colorValue.lineTo(pointResult2.x, pointResult.y);
						colorValue.lineTo(pointResult2.x + worldDifference * .4, pointResult2.y);
						colorValue.fill();
						colorValue.fillStyle = "#f4a762";
						colorValue.fillRect(xCoord + worldDifference * .07, pointResult.y, worldDifference * .93, worldDifference2 * .08);
						colorValue.fillStyle = "#692e27a3";
						colorValue.fillRect(xCoord, pointResult.y + worldDifference2 * .19, worldDifference, worldDifference2 * .04);
						colorValue.fillStyle = "#692e2777";
						colorValue.fillRect(xCoord, pointResult.y + worldDifference2 * .44, worldDifference * 1.1, worldDifference2 * .086);
						continue;
					}
					colorValue.fillStyle = shadeColor(radiusValue.stone);
					colorValue.fillRect(pointResult.x, pointResult.y, pointResult2.x - pointResult.x, pointResult2.y - pointResult.y);
					for (let worldNumericValue = 0; worldNumericValue < 9; worldNumericValue++) colorValue.fillStyle = worldNumericValue === 1 ? shadeColor(radiusValue.accent) : "#1e406699", colorValue.fillRect(pointResult.x, pointResult.y + (pointResult2.y - pointResult.y) * worldNumericValue / 10, pointResult2.x - pointResult.x, (pointResult2.y - pointResult.y) * .032);
					colorValue.fillStyle = "#ffffff2f";
					colorValue.fillRect(pointResult.x, pointResult.y, (pointResult2.x - pointResult.x) * .15, pointResult2.y - pointResult.y);
				}
			}
			let worldChosenValue2 = world.rail.on && world.round === 7 ? productHelper(chosenHelper34(world)) : 0;
			if (world.rail.on && world.rail.deck === 1 && (world.round !== 7 || worldChosenValue2 >= .62)) return;
			let worldChosenValue4 = world.rail.on ? numericValue19 * world.rail.deck + worldChosenValue2 * 125 : 0, worldHandler = (world, world2, world3 = 0) => this.point(world - worldChosenValue4, world2, world3 - 26 * worldChosenValue2);
			worldChosenValue4 && (colorValue.globalAlpha = math21(0, 1 - worldChosenValue2 / .62));
			let createLinearGradientResult2 = colorValue.createLinearGradient(0, clampedValue, 0, height);
			if (createLinearGradientResult2.addColorStop(0, worldFallbackValue ? "#e79e6e" : "#68788d"), createLinearGradientResult2.addColorStop(1, worldFallbackValue ? "#372d31" : "#303c50"), this.poly([
				worldHandler(-6.8, 90),
				worldHandler(6.8, 90),
				worldHandler(6.8, -9),
				worldHandler(-6.8, -9)
			], createLinearGradientResult2), this.alloy.naturalWidth) {
				colorValue.save();
				let alloy = this.alloy, worldProduct = alloy.naturalWidth * .49, worldProduct2 = alloy.naturalHeight * .65;
				for (let worldNumericValue = 0; worldNumericValue < 48; worldNumericValue++) {
					let worldChosenValue = worldNumericValue < 30 ? worldNumericValue * .76 - 9 : 13.8 + (worldNumericValue - 30) * 3.6, worldChosenValue2 = worldNumericValue < 30 ? .76 : 3.6, yCoord = worldHandler(-6.78, worldChosenValue + worldChosenValue2), worldValue = worldHandler(6.78, worldChosenValue), innerIndex = worldHandler(-6.78, worldChosenValue), worldRemainder = ((-worldChosenValue - worldChosenValue3) / 15.8 % 1 + 1) % 1;
					worldValue.y < 0 || yCoord.y > height || innerIndex.x >= worldValue.x || colorValue.drawImage(alloy, 4, alloy.naturalHeight * .336 + worldRemainder * (worldProduct2 - 36), worldProduct, 36, innerIndex.x, yCoord.y, worldValue.x - innerIndex.x, worldValue.y - yCoord.y + 1);
				}
				colorValue.restore();
			}
			for (let worldItem of [
				-6.15,
				-5.99,
				5.99,
				6.15
			]) this.line(worldHandler(worldItem, 90), worldHandler(worldItem, -9), math21(2, width * .0025), math22(worldItem) > 6 ? "#ffcf4d" : "#e3edf4");
			for (let worldNumericValue = 22; worldNumericValue >= -2; worldNumericValue--) {
				let worldDifference = worldNumericValue * 4 - worldChosenValue3 % 4, unitsResult = this.units(worldDifference);
				this.line(worldHandler(-6.4, worldDifference), worldHandler(6.4, worldDifference), 1, "#142e5157");
				worldNumericValue % 2 === 0 && this.line(worldHandler(0, worldDifference + .39), worldHandler(0, worldDifference + 3.46), math21(1, unitsResult * .124), "#fff9d6ee");
				for (let worldItem of [-1, 1]) {
					let worldProduct = 6.55 * worldItem;
					if (this.poly([
						worldHandler(worldProduct, worldDifference),
						worldHandler(worldProduct, worldDifference + 4),
						worldHandler(worldProduct, worldDifference + 4, .68),
						worldHandler(worldProduct, worldDifference, .68)
					], "#0e2546"), this.line(worldHandler(worldProduct, worldDifference, .661), worldHandler(worldProduct, worldDifference + 4, .661), math21(1, unitsResult * .13), shadeColor(radiusValue.accent)), !this.mobile || worldNumericValue < 6) for (let worldNumericValue = 0; worldNumericValue < 4; worldNumericValue++) this.line(worldHandler(worldProduct, worldNumericValue + worldDifference + .14, .146), worldHandler(worldProduct, worldNumericValue + worldDifference + .62, .51), math21(1, unitsResult * .18), worldNumericValue % 2 ? "#ffe753" : "#abc1cd");
				}
			}
			worldChosenValue4 && (colorValue.globalAlpha = 1);
		}
		enemy(enemy, enemy2) {
			let colorValue = this.c;
			if (enemy2.d < -.18 || enemy2.hp <= 0 || enemy2.trait >= 23 && enemy2.age < .55) return;
			let enemyChosenValue = enemy2.officer >= 4 ? "boss" + (enemy.info.boss + enemy2.officer - 3) % 5 : enemy2.kind === "boss" ? "boss" + enemy.info.boss : enemy2.kind === "cache" ? "cache" : "npc-" + enemy2.kind, unitsResult = this.units(enemy2.d), enemyProduct2 = unitsResult * (enemy2.kind === "boss" ? 8.27 : enemy2.officer >= 4 ? 4.61 : enemy2.kind === "elite" ? 3.73 : enemy2.kind === "node" ? 2.762 : enemy2.kind === "grunt" ? 2.096 : enemy2.kind === "tank" ? 2.59 : 2.135), enemyFallbackValue = enemy2.kind === "drone" || enemy2.kind === "node", pointResult = this.point(enemy2.x, enemy2.d, enemy2.trait >= 23 ? enemy2.y - (enemy2.trait === 24 ? 1.36 : .84) : enemyFallbackValue ? enemy2.y : 0);
			if (this.shade(enemy2.x, enemy2.d, enemyProduct2 * .28), enemy2.trait >= 8 && enemy2.trait <= 20 && enemy2.kind !== "boss" && imageBank["chassis-v6"].naturalWidth) {
				let enemyDifference = enemy2.trait - 8, enemyChosenValue = [
					8,
					10,
					14
				].includes(enemy2.trait) ? .032 * unitsResult * math23(this.time * 12) : 0, enemyProduct = enemyProduct2 * (enemyDifference < 3 ? .68 : .84), enemyDifference2 = pointResult.y - (enemyFallbackValue ? .52 : .78) * enemyProduct;
				colorValue.drawImage(imageBank["chassis-v6"], enemyDifference % 4 * 256, Math.floor(enemyDifference / 4) * 256, 256, 256, pointResult.x - enemyProduct * .5, enemyDifference2 + enemyChosenValue, enemyProduct, enemyProduct);
			} else colorValue.drawImage(imageBank[enemyChosenValue], pointResult.x - enemyProduct2 * .5, pointResult.y - (enemyFallbackValue ? .38 : .683) * enemyProduct2, enemyProduct2, enemyProduct2 * .741);
			enemy2.trait && enemy2.trait < 8 && (colorValue.fillStyle = [
				"",
				"#4edfff",
				"#e658f4",
				"#67ff89",
				"#ba7afa",
				"#ff9f38",
				"#ef5bff",
				"#ffcd54"
			][enemy2.trait], colorValue.fillRect(pointResult.x - enemyProduct2 * .18, pointResult.y - enemyProduct2 * .53, enemyProduct2 * .36, enemyProduct2 * .1));
			enemy2.hit > .04 && (colorValue.globalAlpha = .32, colorValue.fillStyle = "#fff7b6", colorValue.beginPath(), colorValue.arc(pointResult.x, pointResult.y - enemyProduct2 * .3, enemyProduct2 * .18, 0, 6.29), colorValue.fill(), colorValue.globalAlpha = 1);
		}
		draw(draw, draw2, draw3, draw4) {
			this.time += draw2;
			this.rig.update(draw, this.settings, draw2, draw4);
			this.world(draw, draw4, draw2);
			let colorValue = this.c, gate = draw.gate, visible = this.visible;
			visible.length = 0;
			for (let enemy of draw.enemies) enemy.d >= -.18 && enemy.hp > 0 && visible.push(enemy);
			draw.boss && visible.push(draw.boss);
			visible.sort((leftItem, rightItem) => rightItem.d - leftItem.d);
			let drawChosenValue = this.mobile ? draw.warning ? 6 : 12 : 22;
			for (let drawDifference = draw.powers.fields.length - 1; drawDifference >= 0 && drawChosenValue > 0; drawDifference--) {
				let field = draw.powers.fields[drawDifference];
				if (field.t < 0) continue;
				drawChosenValue--;
				let pointResult = this.point(field.x, math21(4, field.d), .1);
				if (colorValue.globalAlpha = (1 - field.t / field.duration) * (draw.warning ? .18 : .78) * clamp(this.settings.fx, .2, 1), handler20(field.kind)) this.line(pointResult, this.point(field.tx, math21(4, field.td), .21), math21(1, math20(5, field.r * 3)), hexColor(field.color));
				else {
					let drawComputedValue = Math.max(1, this.units(field.d) * field.r);
					if (colorValue.strokeStyle = hexColor(field.color), colorValue.lineWidth = 2, colorValue.beginPath(), colorValue.ellipse(pointResult.x, pointResult.y, drawComputedValue, drawComputedValue * .56, 0, 0, 6.283), colorValue.stroke(), field.kind === "fall" || field.kind === "storm") this.line(pointResult, {
						x: pointResult.x + 3,
						y: pointResult.y - drawComputedValue * 1.43
					}, 2.7, hexColor(field.color));
					else for (let drawNumericValue = 0; drawNumericValue < 3; drawNumericValue++) {
						let drawTotal = field.t * 7 + drawNumericValue * 2.094;
						this.line(pointResult, {
							x: pointResult.x + drawComputedValue * math23(drawTotal),
							y: pointResult.y + .56 * drawComputedValue * Math.sin(drawTotal)
						}, 1.6, hexColor(field.color));
					}
				}
			}
			colorValue.globalAlpha = 1;
			let drawHandler = () => {
				if (gate) {
					let drawChosenValue4 = draw4 ? 11.04 : gate.d, zCoord = math21(this.units(drawChosenValue4) * 6.12, math20(this.rig.height * .21, this.rig.width * .4)), pointResult = this.point(0, drawChosenValue4);
					for (let drawItem of [0, 1]) {
						let drawChosenValue = drawItem ? gate.right : gate.left, drawChosenValue2 = this.mobile ? 10 : 20, clampedValue = clamp(Math.floor(gate.power[drawItem] * drawChosenValue2), 0, drawChosenValue2), drawFallbackValue = !draw4 && (drawItem === 1 ? draw.x >= 0 : draw.x < 0), drawChosenValue3 = "slot" in drawChosenValue ? draw.action(drawChosenValue) : "", joinedText = [
							currentLang,
							gate.time,
							drawChosenValue3,
							"slot" in drawChosenValue ? drawChosenValue.id : drawChosenValue.field,
							gate.broken[drawItem],
							clampedValue,
							drawFallbackValue && drawChosenValue4 < 10,
							drawChosenValue4 < 10,
							fallbackHelper5(draw.soldiers, drawChosenValue),
							"slot" in drawChosenValue ? !!imageBank[drawChosenValue.id]?.naturalWidth : false
						].join(":");
						joinedText !== this.prev[drawItem] && (helperFunction12(this.cards[drawItem].getContext("2d"), drawChosenValue, !!drawItem, clampedValue / drawChosenValue2, gate.broken[drawItem], drawFallbackValue, drawChosenValue4 < 10, "slot" in drawChosenValue && draw.load[drawChosenValue.slot] === drawChosenValue.id, gate.amber, fallbackHelper5(draw.soldiers, drawChosenValue), drawChosenValue3, chosenHelper41(draw, drawChosenValue), draw), this.prev[drawItem] = joinedText);
						colorValue.drawImage(this.cards[drawItem], pointResult.x + (drawItem === 0 ? -1 : 0) * zCoord, pointResult.y - zCoord * .535, zCoord, zCoord * .535);
					}
				}
			};
			colorValue.save();
			let factor = chosenHelper5(draw.armyRank), colorValue2 = chosenHelper7(draw, "gun"), uCoord = chosenHelper7(draw, "mech"), distance = chosenHelper7(draw, "pet"), point = chosenHelper7(draw, "side"), drawFallbackValue = flagHelper(draw) || !!draw.boss || !!draw.hazards.length, drawValue = chosenHelper6(draw.armyRank, factor, draw.soldiers);
			drawFallbackValue && (colorValue.globalAlpha = .44);
			let drawNumericValue = 0;
			if (!drawFallbackValue) for (let buildSlot of buildSlots) {
				let zCoord = chosenHelper12(draw.levels, draw.forms, buildSlot);
				if (!zCoord) continue;
				let drawValue = handler9(draw.forms, buildSlot), drawFallbackValue = drawValue?.icon || {
					gun: "rail",
					troop: "gunner",
					mech: "titan",
					pet: "wolf",
					side: "disk",
					support: "npc-jet",
					life: "medic"
				}[buildSlot], imageBank2 = imageBank[drawFallbackValue], drawChosenValue = drawNumericValue % 2 ? -1 : 1, pointResult = this.point(draw.x + drawChosenValue * (1.63 + .78 * Math.floor(drawNumericValue++ / 2)), 1.14, 1.97), drawProduct = this.units(1.14) * (zCoord > 3 ? 1.66 : zCoord > 1 ? 1.27 : .92);
				imageBank2?.naturalWidth && colorValue.drawImage(imageBank2, pointResult.x - .5 * drawProduct, pointResult.y - .37 * drawProduct, drawProduct, drawProduct * .74);
				zCoord > 3 && (colorValue.strokeStyle = drawValue?.color || "#aefaff", colorValue.beginPath(), colorValue.ellipse(pointResult.x, pointResult.y, drawProduct * .48, drawProduct * .24, this.time * 1.26, 0, 6.283), colorValue.stroke());
			}
			if (!drawFallbackValue && draw.petTeam.length < 3) for (let drawNumericValue = 0; drawNumericValue < draw.escorts; drawNumericValue++) {
				let drawTotal = draw.x + (drawNumericValue % 2 ? -1 : 1) * (1.78 + .84 * (drawNumericValue >> 1)), pointResult = this.point(drawTotal, 1.63, 2.09), drawProduct = this.units(1.63) * 1.33;
				colorValue.drawImage(imageBank.wisp, pointResult.x - drawProduct * .5, pointResult.y - drawProduct * .5, drawProduct, drawProduct * .74);
			}
			for (let drawNumericValue = 0; draw.load.pet && drawNumericValue <= draw.petTeam.length; drawNumericValue++) {
				let drawChosenValue = drawNumericValue ? draw.petTeam[drawNumericValue - 1] : draw.load.pet, petPositionResult = draw.petPosition(!!drawNumericValue, drawChosenValue, true), pointResult = this.point(petPositionResult.x, petPositionResult.d, petPositionResult.y), summonPulseResult = draw.summonPulse(drawChosenValue), drawProduct = this.units(petPositionResult.d) * (drawFallbackValue ? .74 : 1) * (draw.petTeam.length > 2 ? .86 : 1) * (drawNumericValue ? 1.83 + .18 * summonPulseResult : 2.25 + .046 * distance + .13 * summonPulseResult), drawChosenValue2 = drawChosenValue === "wisp" ? 3 : 1, drawChosenValue3 = drawChosenValue2 === 3 ? drawProduct * .49 : drawProduct;
				colorValue.globalAlpha = drawFallbackValue ? .76 : 1;
				for (let drawNumericValue = 0; drawNumericValue < drawChosenValue2; drawNumericValue++) {
					let drawTotal = pointResult.x + (drawNumericValue - (drawChosenValue2 - 1) * .5) * drawChosenValue3 * .83, drawDifference = pointResult.y + (drawNumericValue === 1 && drawChosenValue2 === 3 ? -drawChosenValue3 * .27 : 0) - summonPulseResult * drawChosenValue3 * .074;
					imageBank[drawChosenValue].naturalWidth && colorValue.drawImage(imageBank[drawChosenValue], drawTotal - .5 * drawChosenValue3, drawDifference - .6 * drawChosenValue3, drawChosenValue3, drawChosenValue3 * .74);
				}
				if (colorValue.globalAlpha = drawFallbackValue ? .44 : 1, !drawNumericValue && distance && !drawFallbackValue) for (let drawComputedValue = -1; drawComputedValue <= 1; drawComputedValue += 2) this.poly([
					{
						x: pointResult.x + drawComputedValue * drawProduct * .06,
						y: pointResult.y - drawProduct * .08
					},
					{
						x: pointResult.x + drawComputedValue * drawProduct * (.23 + .04 * distance),
						y: pointResult.y - drawProduct * (.26 + .04 * distance)
					},
					{
						x: pointResult.x + drawComputedValue * drawProduct * .23,
						y: pointResult.y - drawProduct * .1
					}
				], hexColor(sectorPalette[distance])), distance >= 3 && this.line({
					x: pointResult.x + drawComputedValue * drawProduct * .19,
					y: pointResult.y - drawProduct * .16
				}, {
					x: pointResult.x + drawComputedValue * drawProduct * .35,
					y: pointResult.y - drawProduct * .35
				}, drawProduct * .019, "#fff8af");
			}
			if (draw.wingTime > 0 && !drawFallbackValue) {
				let pointResult = this.point(draw.x + 1.15, 1.1, 1.64), drawProduct = this.units(.3) * .9;
				colorValue.drawImage(imageBank[draw.wing], pointResult.x - drawProduct * .5, pointResult.y - drawProduct * .37, drawProduct, drawProduct * .74);
			}
			if (draw.load.side) {
				let pointResult = this.point(draw.x, .36, 1.82), drawProduct = this.units(.36) * .913;
				if (colorValue.drawImage(imageBank[draw.load.side], pointResult.x - drawProduct * 1.15, pointResult.y - drawProduct * .37, drawProduct, drawProduct * .74), point && !drawFallbackValue) for (let drawComputedValue = -1; drawComputedValue <= 1; drawComputedValue += 2) colorValue.fillStyle = hexColor(sectorPalette[point]), colorValue.fillRect(pointResult.x + drawProduct * (drawComputedValue * 1.45 - .14), pointResult.y - drawProduct * .13, drawProduct * .28, drawProduct * .31), point >= 3 && colorValue.drawImage(imageBank[draw.load.side], pointResult.x + drawProduct * (drawComputedValue * 1.76 - .43), pointResult.y - drawProduct * .38, drawProduct * .86, drawProduct * .64);
			}
			if (draw.burstTimer > 0) {
				let drawTotal = 1.85 + (1 - draw.burstTimer / 1.13) * 35, drawProduct = this.units(drawTotal) * 5.5, pointResult = this.point(draw.x > 0 ? -3.8 : 3.8, drawTotal, 5.27);
				this.line(this.point(-6, drawTotal, .1), this.point(6, drawTotal, .1), 7, "#70ebff");
				colorValue.drawImage(imageBank["npc-jet"], pointResult.x - drawProduct * .5, pointResult.y - drawProduct * .37, drawProduct, drawProduct * .74);
			}
			colorValue.restore();
			helperFunction11(colorValue, draw, this.rig, false);
			for (let drawItem of visible) this.enemy(draw, drawItem);
			if (helperFunction11(colorValue, draw, this.rig, true), (draw.incident?.kind === 3 || draw.incident?.kind === 6) && !draw.warning) {
				let { x: incident, end: incident2, time: incident3 } = draw.incident, clampedValue = clamp((incident2 - draw.t - 1.45) / (incident2 - incident3 - 1.45), 0, 1), drawTotal = 3.6 + 17 * clampedValue, pointResult = this.point(incident, drawTotal, .31 + clampedValue * 3.5), drawProduct = this.units(drawTotal) * 2.9;
				colorValue.drawImage(imageBank.cache, pointResult.x - drawProduct / 2, pointResult.y - drawProduct * .67, drawProduct, drawProduct * .74);
			}
			if (draw.chest) {
				let { x: chest, d: chest2, y: chest3, age: chest4 } = draw.chest, pointResult = this.point(chest, chest2, chest3), pointResult2 = this.point(chest, chest2), unitsResult = this.units(chest2);
				this.shade(chest, chest2, 1.52 * unitsResult);
				colorValue.save();
				colorValue.strokeStyle = "#ffdf57";
				colorValue.lineWidth = math21(2, .07 * unitsResult);
				colorValue.beginPath();
				colorValue.ellipse(pointResult2.x, pointResult2.y, unitsResult * 1.65, unitsResult * .74, 0, 0, 6.29);
				colorValue.stroke();
				colorValue.translate(pointResult.x, pointResult.y);
				colorValue.scale(unitsResult, unitsResult);
				colorValue.fillStyle = "#542b1c";
				colorValue.fillRect(-1.25, -1.64, 2.5, 1.7);
				colorValue.fillStyle = "#bb5914";
				colorValue.fillRect(-1.18, -1.42, 2.36, 1.36);
				colorValue.fillStyle = "#ffbd31";
				colorValue.fillRect(-1.21, -1.6, 2.42, .57);
				colorValue.fillRect(-1.2, -.21, 2.4, .18);
				colorValue.fillStyle = "#fff6ae";
				colorValue.fillRect(-1.25, -1, 2.5, .115);
				colorValue.fillStyle = "#182330";
				for (let drawItem of [-.93, .73]) colorValue.fillRect(drawItem, -1.65, .2, 1.65);
				colorValue.fillRect(-.34, -1.25, .68, .64);
				colorValue.fillStyle = "#ffef7a";
				colorValue.fillRect(-.16, -1.1, .32, .32);
				for (let drawNumericValue = 0; drawNumericValue < 9; drawNumericValue++) colorValue.fillRect(math23(drawNumericValue * 3 + chest4) * 1.48, -((chest4 * 2.4 + drawNumericValue * .43) % 2.9), .08, .18);
				colorValue.restore();
			}
			if (!draw4 && !draw.warning && !draw.hazards.length && !draw.boss && draw.reach > 0 && (!gate || gate.d < draw.fireLine - 6)) for (let drawItem of [-1, 1]) {
				let pointResult = this.point(drawItem * 6, draw.fireLine, .13);
				this.line(this.point(drawItem * 5.19, draw.fireLine, .13), pointResult, 1.5, "#b8fcff");
				this.line(this.point(drawItem * 6, draw.fireLine - 1.18, .13), pointResult, 1.5, "#b8fcff");
			}
			if (gate && drawHandler(), draw.warning && !fallbackHelper4(draw.warning)) for (let spot of draw.warning.spots) {
				let radius = draw.warning.radius;
				this.poly([
					this.point(spot - radius, 16),
					this.point(spot + radius, 16),
					this.point(spot + radius, -2),
					this.point(spot - radius, -2)
				], "#ff223793");
			}
			let negatedFlag2 = !!(draw.warning || draw.hazards.length);
			this.trailBudget.start(draw.shots, this.mobile, negatedFlag2 || !!draw.boss, 1, draw);
			let wake = this.wake;
			wake.start(draw);
			let drawChosenValue3 = draw.boss ? math20(draw.engagement, draw.boss.d) : draw.engagement;
			for (let enemy of draw.enemies) enemy.hp > 0 && enemy.d > 3 && math22(enemy.x - draw.x) < 2.8 && (drawChosenValue3 = math20(drawChosenValue3, enemy.d));
			let drawRatio = -1 / 0, drawNumericValue2 = 0, path2D = new Path2D(), path2D2 = new Path2D(), path2D3 = new Path2D(), path2D4 = new Path2D(), path2D5 = new Path2D(), path2D6 = new Path2D(), path2D7 = new Path2D(), path2D8 = new Path2D(), path2D9 = new Path2D(), drawValue2 = computedHelper3(draw), drawValue3 = chosenHelper40(drawValue2, chosenHelper39(draw.load.gun)), path2D10 = new Path2D(), path2D11 = new Path2D(), drawFlagValue = false, drawFlagValue2 = false, drawNumericValue3 = 0, drawConstantValue = 4;
			for (let shot of draw.shots) {
				if (!this.trailBudget.keep(shot) || shot.d < .24 || gate && shot.d > gate.d - .18) continue;
				shot.d !== drawRatio && (drawRatio = shot.d, drawNumericValue2 = this.units(drawRatio));
				let zCoord = chosenHelper37(draw, shot), weaponIconIndex2 = weaponIconIndex[zCoord], queueItem = productHelper3(zCoord, draw.shots.length, negatedFlag2), drawChosenValue = shot.gun === "nova" || shot.gun === "plasma" || draw.shots.length < 82 ? 1 : .17, drawTotal = shot.y + (zCoord === "bomb" || zCoord === "breachShell" ? drawChosenValue * productHelper4(shot.d, drawChosenValue3) : 0), pointResult3 = this.point(shot.x, shot.d, drawTotal), drawValue = math20(44, math21(weaponIconIndex2 < 2 ? 2.6 : 6, drawNumericValue2 * queueItem * (weaponIconIndex2 < 2 ? 1.14 : 2.66))), drawTotal2 = shot.vy + (weaponIconIndex2 === 2 || weaponIconIndex2 === 5 ? shot.vd * drawChosenValue * (productHelper4(shot.d + .18, drawChosenValue3) - productHelper4(shot.d, drawChosenValue3)) / .18 : 0);
				if (wake.sample(shot, shot.x, drawTotal, shot.d, drawTotal2), shot.src === 0 || shot.src === 4) {
					let drawValue = chosenHelper38(draw, shot), drawChosenValue = drawValue === 0 ? path2D4 : drawValue === 1 ? path2D7 : drawValue === 2 ? path2D6 : drawValue === 4 ? path2D8 : drawValue === 5 ? path2D9 : path2D3, pointResult = this.point(wake.sx, wake.sd, wake.sy), pointResult2 = this.point(wake.ex, wake.ed, wake.ey), drawChosenValue5 = this.settings.fx > .08 ? computedHelper4(drawValue2, drawValue3, shot) : 0;
					if (drawChosenValue5 && (shot.src === 4 || draw.firedSlots < 5 || (shot.coat || 0) < 2) && shot.d > 1.05) {
						let xCoord = pointResult.x, yCoord = pointResult.y, drawDifference = pointResult2.x - xCoord, drawDifference2 = pointResult2.y - yCoord, drawValue = math21(1, Math.sqrt(drawDifference * drawDifference + drawDifference2 * drawDifference2)), drawProduct = (negatedFlag2 ? .78 : 1) * math20(6.9, math21(2.5, drawNumericValue2 * .21)) * (draw.shots.length > 100 ? .84 : 1), drawProduct2 = drawDifference2 / drawValue * drawProduct, drawProduct3 = -drawDifference / drawValue * drawProduct, negatedFlag = !!(drawChosenValue5 & constantValue6), drawChosenValue = negatedFlag ? path2D7 : drawChosenValue5 & constantValue9 ? path2D8 : path2D3;
						drawNumericValue3 |= negatedFlag ? 2 : drawChosenValue5 & constantValue9 ? 16 : 8;
						drawChosenValue.moveTo(xCoord, yCoord);
						drawChosenValue.lineTo(pointResult2.x, pointResult2.y);
						for (let drawComputedValue2 = -1; drawComputedValue2 <= 1; drawComputedValue2 += 2) {
							let drawChosenValue = drawChosenValue5 & constantValue7 ? path2D10 : path2D11;
							drawChosenValue5 & constantValue7 ? drawFlagValue = true : drawFlagValue2 = true;
							let drawComputedValue = drawChosenValue5 & constantValue9, drawChosenValue2 = drawComputedValue ? .4 : .07, drawChosenValue3 = drawComputedValue ? .37 : .62, drawProduct = drawComputedValue2 * (drawComputedValue ? .87 : 1), drawChosenValue4 = drawComputedValue ? .8 : .53;
							drawChosenValue.moveTo(xCoord + drawProduct * drawProduct2 * drawChosenValue2, yCoord + drawProduct * drawProduct3 * drawChosenValue2);
							drawChosenValue.lineTo(xCoord + drawDifference * drawChosenValue3 + drawProduct * drawProduct2, yCoord + drawDifference2 * drawChosenValue3 + drawProduct * drawProduct3);
							drawChosenValue.lineTo(pointResult2.x + drawProduct * drawProduct2 * drawChosenValue4, pointResult2.y + drawProduct * drawProduct3 * drawChosenValue4);
						}
						if (drawChosenValue5 & constantValue8) {
							let drawComputedValue = Math.cos(shot.seq + Math.floor(draw.elapsed * 12));
							drawFlagValue2 = true;
							path2D11.moveTo(xCoord, yCoord);
							path2D11.lineTo(xCoord + drawDifference * .33 + drawProduct2 * drawComputedValue, yCoord + drawDifference2 * .33 + drawProduct3 * drawComputedValue);
							path2D11.lineTo(xCoord + drawDifference * .64 - drawProduct2 * drawComputedValue, yCoord + drawDifference2 * .64 - drawProduct3 * drawComputedValue);
							path2D11.lineTo(pointResult2.x, pointResult2.y);
						}
					} else {
						drawNumericValue3 |= 1 << (drawValue < 0 ? 3 : drawValue);
						let drawConditionFlag = this.settings.fx > .08;
						if (drawConditionFlag && drawValue === 4) {
							let drawTotal = 1.4 + drawNumericValue2 * .015;
							drawChosenValue.moveTo(pointResult.x + drawTotal, pointResult.y);
							drawChosenValue.lineTo(pointResult2.x + drawTotal, pointResult2.y);
							drawChosenValue.moveTo(pointResult.x - drawTotal, pointResult.y);
							drawChosenValue.lineTo(pointResult2.x - drawTotal, pointResult2.y);
						} else {
							if (drawChosenValue.moveTo(pointResult.x, pointResult.y), drawConditionFlag && drawValue === 3 && Math.abs(pointResult.y - pointResult2.y) > 7) {
								let drawDifference = pointResult2.x - pointResult.x, drawDifference2 = pointResult2.y - pointResult.y, drawProduct = 2.7 * math23(Math.floor(draw.elapsed * 11) + shot.seq);
								drawChosenValue.lineTo(pointResult.x + .29 * drawDifference + drawProduct, pointResult.y + .29 * drawDifference2);
								drawChosenValue.lineTo(pointResult.x + .61 * drawDifference - drawProduct, pointResult.y + .61 * drawDifference2);
							}
							if (drawChosenValue.lineTo(pointResult2.x, pointResult2.y), drawConditionFlag && (drawValue === 2 || drawValue === 5) && wake.body) {
								let drawComputedValue = Math.min(6, drawNumericValue2 * .13);
								drawChosenValue.moveTo(pointResult.x - drawComputedValue, pointResult.y + 5);
								drawChosenValue.lineTo(pointResult3.x, pointResult3.y);
								drawChosenValue.lineTo(pointResult.x + drawComputedValue, pointResult.y + 5);
							}
						}
						if ((drawValue === 3 || draw.kit.spark && shot.src === 0) && drawConstantValue && drawConditionFlag && (wake.front || shot.seq % 9 === 0)) {
							drawConstantValue--;
							let drawChosenValue = shot.seq & 1 ? 1 : -1, drawTotal = 2.6 + 1.7 * math23(shot.seq + Math.floor(draw.elapsed * 14));
							path2D5.moveTo(pointResult3.x, pointResult3.y);
							path2D5.lineTo(pointResult3.x + drawChosenValue * drawTotal, pointResult3.y + 4);
							path2D5.lineTo(pointResult3.x - drawChosenValue * 2, pointResult3.y + 8);
							path2D5.lineTo(pointResult3.x + drawChosenValue * drawTotal * .6, pointResult3.y + 12);
							path2D5.moveTo(pointResult3.x + drawChosenValue * drawTotal, pointResult3.y + 4);
							path2D5.lineTo(pointResult3.x + drawChosenValue * (drawTotal + 4), pointResult3.y + 5);
						}
					}
				}
				if (!wake.body || (weaponIconIndex2 >= 2 || draw.shots.length < 60) && chosenHelper36(colorValue, weaponIconIndex2, pointResult3.x, pointResult3.y, drawValue, Math.atan2(shot.vx, shot.vd * .67))) continue;
				let drawChosenValue2 = weaponIconIndex2 === 1 ? path2D : path2D2;
				drawChosenValue2.moveTo(pointResult3.x, pointResult3.y);
				drawChosenValue2.lineTo(pointResult3.x - drawValue * shot.vx / shot.vd, pointResult3.y + drawValue * .82);
			}
			colorValue.lineCap = "round";
			let drawHandler2 = (draw, draw2, draw3, draw4) => {
				this.settings.fx > .08 && (colorValue.globalAlpha = .29, colorValue.strokeStyle = draw2, colorValue.lineWidth = draw4 * 3.25, colorValue.stroke(draw), colorValue.globalAlpha = .84, colorValue.lineWidth = draw4 * 1.58, colorValue.stroke(draw));
				colorValue.strokeStyle = draw3;
				colorValue.globalAlpha = .96;
				colorValue.lineWidth = draw4 * .78;
				colorValue.stroke(draw);
			};
			drawNumericValue3 & 1 && drawHandler2(path2D4, "#ff9e19", "#fff8c1", wake.joined ? 2.26 : 2.54);
			drawNumericValue3 & 2 && drawHandler2(path2D7, "#ff7216", "#ffea83", 3.1);
			drawNumericValue3 & 4 && drawHandler2(path2D6, "#35c3ff", "#f1ffff", 2.03);
			drawNumericValue3 & 8 && drawHandler2(path2D3, "#297cff", "#e7faff", 1.94);
			drawNumericValue3 & 16 && drawHandler2(path2D8, "#23d4b7", "#d1fff0", 1.72);
			drawNumericValue3 & 32 && drawHandler2(path2D9, "#4bafff", "#eeffff", 2.18);
			drawFlagValue && drawHandler2(path2D10, "#28c6ff", "#cbfbff", 1.2);
			drawFlagValue2 && drawHandler2(path2D11, "#467fff", "#ecffff", 1.31);
			colorValue.strokeStyle = "#e0ffff";
			colorValue.lineWidth = 1.25;
			colorValue.stroke(path2D5);
			colorValue.globalAlpha = .88;
			colorValue.strokeStyle = "#a1d1ea";
			colorValue.lineWidth = 1.36;
			colorValue.stroke(path2D);
			colorValue.strokeStyle = "#975117";
			colorValue.lineWidth = 3.25;
			colorValue.stroke(path2D2);
			colorValue.strokeStyle = "#ffe182";
			colorValue.lineWidth = 1.9;
			colorValue.stroke(path2D2);
			colorValue.globalAlpha = 1;
			let drawConstantValue2 = 0;
			for (let localValue of this.bits) {
				if (localValue.t += draw2, localValue.t >= (localValue.to ? .151 : .35)) continue;
				this.bits[drawConstantValue2++] = localValue;
				let pointResult = this.point(localValue.x, localValue.d, localValue.y);
				if (localValue.to) this.line(pointResult, localValue.to, negatedFlag2 ? 1.3 : 2.1, negatedFlag2 ? "#65bdff4f" : "#81dfffcd");
				else if (localValue.k === "frag" || localValue.k === "shock") {
					let drawRatio = localValue.t / .35;
					colorValue.globalAlpha = (negatedFlag2 ? .42 : .93) * (1 - drawRatio * drawRatio);
					chosenHelper36(colorValue, localValue.k === "frag" ? 11 : 10, pointResult.x, pointResult.y, clamp(this.units(localValue.d) * (1.2 + localValue.power) * Math.sin(Math.PI * drawRatio), 3, 92), localValue.t * .6);
					colorValue.globalAlpha = 1;
				} else {
					let drawValue = math21(1, localValue.t * this.units(localValue.d) * 3 * math22(localValue.power));
					colorValue.globalAlpha = clamp(1 - localValue.t / .35, 0, 1) * (negatedFlag2 ? .18 : .72);
					colorValue.strokeStyle = negatedFlag2 ? "#78c5ff" : localValue.hue;
					colorValue.lineWidth = negatedFlag2 ? 1.5 : 2.5;
					colorValue.beginPath();
					colorValue.arc(pointResult.x, pointResult.y, drawValue, 0, 6.291);
					colorValue.stroke();
					colorValue.globalAlpha = 1;
				}
			}
			if (this.bits.length = drawConstantValue2, draw.pulseTime > 0 && this.settings.fx > 0 && !draw.warning) {
				let drawDifference2 = 1 - draw.pulseTime / 1.18, pointResult = this.point(draw.x, 0), drawProduct = this.units(0) * (1.49 + drawDifference2), pulseType = draw.pulseType, unitsResult = this.units(0);
				if (colorValue.strokeStyle = pulseType === "gun" ? "#6bddff" : "#" + draw.pulseTint.toString(16).padStart(6, "0"), colorValue.globalAlpha = (1 - drawDifference2) * (draw.hazards.length ? .52 : 1) * math20(1, this.settings.fx), colorValue.lineWidth = math21(2, unitsResult * .075), colorValue.beginPath(), colorValue.ellipse(pointResult.x, pointResult.y, drawProduct, drawProduct * .43, 0, 0, Math.PI * 2), pulseType === "life") for (let drawNumericValue = 0; drawNumericValue < 6; drawNumericValue++) {
					let drawTotal = pointResult.x + .81 * drawProduct * math23(drawNumericValue * 1.05 + drawDifference2), drawDifference = pointResult.y - unitsResult * (drawDifference2 * 2 + .8 + math23(drawNumericValue * 1.05));
					colorValue.moveTo(drawTotal - .13 * unitsResult, drawDifference);
					colorValue.lineTo(drawTotal + .13 * unitsResult, drawDifference);
					colorValue.moveTo(drawTotal, drawDifference - .13 * unitsResult);
					colorValue.lineTo(drawTotal, drawDifference + .13 * unitsResult);
				}
				if (pulseType === "gun") for (let drawNumericValue = 0; drawNumericValue < draw.rounds; drawNumericValue++) {
					let drawTotal = draw.x + (drawNumericValue - (draw.rounds - 1) * .5) * .45, drawProduct = drawDifference2 * draw.engagement, pointResult = this.point(drawTotal, 2 + drawProduct, 1.2), pointResult2 = this.point(drawTotal, 4 + drawProduct, 1.24);
					colorValue.moveTo(pointResult.x, pointResult.y);
					colorValue.lineTo(pointResult2.x, pointResult2.y);
				}
				if (pulseType !== "life" && pulseType !== "gun" && pulseType !== "troop") for (let drawItem of [-1, 1]) {
					let pointResult = this.point(draw.x + 1.77 * drawItem, pulseType === "support" ? 8 : 2, 1.4 + drawDifference2);
					colorValue.moveTo(pointResult.x + unitsResult, pointResult.y);
					colorValue.arc(pointResult.x, pointResult.y, unitsResult, 0, Math.PI * 2);
				}
				colorValue.stroke();
				colorValue.globalAlpha = 1;
			}
			let drawChosenValue2 = draw.load.troop ? moduleById[draw.load.troop].index + 1 : 0, formation = this.formation;
			for (let drawConstantValue = 0; drawConstantValue < draw.squads.length; drawConstantValue++) {
				let squad = draw.squads[drawConstantValue], drawFallbackValue = formation[drawConstantValue] ?? (formation[drawConstantValue] = {
					x: 0,
					z: 0,
					i: drawConstantValue
				});
				drawFallbackValue.i = drawConstantValue;
				drawFallbackValue.x = drawConstantValue ? lerp(squad.px, squad.x, draw3) : draw.x;
				drawFallbackValue.z = lerp(squad.pz, squad.z, draw3);
			}
			formation.length = draw.squads.length;
			formation.sort((leftItem, rightItem) => leftItem.i ? rightItem.i ? draw4 ? rightItem.i - leftItem.i : leftItem.z - rightItem.z : -1 : 1);
			for (let drawItem of formation) {
				let drawProduct = drawItem.x * (draw4 ? 1.65 : 1), drawChosenValue = draw4 ? drawItem.z : -drawItem.z, drawIndex = drawItem.i, drawProduct2 = this.units(drawChosenValue) * (drawIndex === 0 ? draw.mech ? 3.96 : 3.18 : draw.soldiers >= 12 ? drawFallbackValue ? 1.41 : 1.62 : 1.89) * (draw4 ? 1.32 : 1), pointResult = this.point(drawProduct, drawChosenValue), drawTotal = "unit" + (drawIndex === 0 ? 0 : draw.teams[(drawIndex - 1) % draw.teams.length] || drawChosenValue2) + "-" + (draw4 ? 2 : Math.floor(this.time * 5 + drawIndex * .26) % 2), compositeResult = this.composite(drawTotal, drawIndex ? "rifle" : draw.load.gun, drawIndex ? drawIndex <= drawValue ? factor + 1 : factor : 0);
				if (this.shade(drawProduct, drawChosenValue, drawProduct2 * .25), !drawIndex && draw.mech && colorValue.drawImage(imageBank.titan, pointResult.x - drawProduct2 * .55, pointResult.y - drawProduct2 * .73, drawProduct2 * 1.1, drawProduct2 * .79), drawIndex && draw.soldiers >= 12 && (colorValue.globalAlpha = drawFallbackValue ? .73 : .9), colorValue.drawImage(compositeResult || imageBank[drawTotal], pointResult.x - drawProduct2 * .5, pointResult.y - drawProduct2 * .716, drawProduct2, drawProduct2 * .74), colorValue.globalAlpha = 1, !drawIndex && !draw4) for (let drawComputedValue = -1; drawComputedValue <= 1; drawComputedValue += 2) {
					if (uCoord) {
						let drawTotal = pointResult.x + drawComputedValue * drawProduct2 * .315;
						colorValue.fillStyle = "#112541";
						colorValue.fillRect(drawTotal - .081 * drawProduct2, pointResult.y - .472 * drawProduct2, .162 * drawProduct2, .229 * drawProduct2);
						colorValue.fillStyle = hexColor(sectorPalette[uCoord]);
						colorValue.fillRect(drawTotal - .072 * drawProduct2, pointResult.y - .471 * drawProduct2, .144 * drawProduct2, .142 * drawProduct2);
						uCoord >= 3 && this.line({
							x: drawTotal,
							y: pointResult.y - drawProduct2 * .421
						}, {
							x: drawTotal + drawComputedValue * .094 * drawProduct2,
							y: pointResult.y - drawProduct2 * .552
						}, drawProduct2 * .052, hexColor(sectorPalette[uCoord]));
					}
					if (colorValue2 && (drawComputedValue > 0 || colorValue2 > 1)) {
						let drawTotal = pointResult.x + drawComputedValue * .284 * drawProduct2;
						this.line({
							x: drawTotal,
							y: pointResult.y - drawProduct2 * .43
						}, {
							x: drawTotal + drawComputedValue * 4,
							y: pointResult.y - drawProduct2 * (.55 + .026 * colorValue2)
						}, drawProduct2 * .074, "#14213e");
						this.line({
							x: drawTotal,
							y: pointResult.y - drawProduct2 * .43
						}, {
							x: drawTotal + drawComputedValue * 4,
							y: pointResult.y - drawProduct2 * (.55 + .026 * colorValue2)
						}, drawProduct2 * .037, hexColor(draw.gun.tint));
					}
				}
				if (drawIndex && draw.skill("oath") >= 3 && (colorValue.strokeStyle = "#ffdc4a", colorValue.lineWidth = math21(1, drawProduct2 * .033), colorValue.beginPath(), colorValue.ellipse(pointResult.x, pointResult.y - drawProduct2 * .693, drawProduct2 * .13, drawProduct2 * .044, 0, 0, 6.29), colorValue.stroke()), !drawIndex && draw.squads[0].flash > 0) {
					let drawProduct = drawProduct2 * clamp(draw.squads[0].flash * .18 / Math.min(.056, draw.reload * .53), 0, .18);
					colorValue.beginPath();
					colorValue.moveTo(pointResult.x + drawProduct2 * .17, pointResult.y - drawProduct2 * .62);
					colorValue.lineTo(pointResult.x + drawProduct2 * .17 + drawProduct * .23, pointResult.y - drawProduct2 * .62 - drawProduct);
					colorValue.strokeStyle = "#ffaf22";
					colorValue.lineWidth = 5;
					colorValue.stroke();
					colorValue.strokeStyle = "#ffffd0";
					colorValue.lineWidth = 2;
					colorValue.stroke();
				}
				if (!drawIndex && draw.skill("trident")) {
					colorValue.strokeStyle = "#ffcf41";
					colorValue.lineWidth = math21(1, drawProduct2 * .024);
					for (let drawItem of [-1, 1]) colorValue.beginPath(), colorValue.moveTo(pointResult.x + drawProduct2 * .14, pointResult.y - drawProduct2 * .44), colorValue.lineTo(pointResult.x + drawProduct2 * (.14 + drawItem * .12), pointResult.y - drawProduct2 * .66), colorValue.stroke();
				}
			}
		}
	};
	var gameClass = new GameClass21(), items51 = [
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
	], constantValue14 = 16384, items52 = [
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
	function dataObjectHelper9(timeValue, entry = timeValue.quality) {
		return {
			quality: entry,
			tracking: timeValue.tracking,
			fx: timeValue.fx
		};
	}
	function dataObjectHelper10(timeValue, entry, items, index, radius, count, alphaValue, options, lengthValue = false, height = 1, factor = true) {
		let numericValue = 0, camera = entry.camera, localValue = timeValue.shots.length;
		for (let squad of timeValue.squads) items[numericValue++] = squad.px, items[numericValue++] = squad.x, items[numericValue++] = squad.pz, items[numericValue++] = squad.z, items[numericValue++] = squad.seed, items[numericValue++] = squad.yaw, items[numericValue++] = squad.kick, items[numericValue++] = squad.flash, items[numericValue++] = squad.rise;
		for (let enemy of timeValue.enemies) items[numericValue++] = items51.indexOf(enemy.kind), items[numericValue++] = enemy.px, items[numericValue++] = enemy.x, items[numericValue++] = enemy.pd, items[numericValue++] = enemy.d, items[numericValue++] = enemy.y, items[numericValue++] = enemy.phase, items[numericValue++] = enemy.dx, items[numericValue++] = enemy.hp, items[numericValue++] = enemy.hit, items[numericValue++] = enemy.burn, items[numericValue++] = enemy.cold, items[numericValue++] = enemy.age, items[numericValue++] = enemy.speed, items[numericValue++] = enemy.trait, items[numericValue++] = enemy.drop ? -1 : enemy.officer, items[numericValue++] = enemy.mark, items[numericValue++] = enemy.base;
		let constantValue2 = 0, fallbackValue = timeValue.warning || timeValue.hazards.length || timeValue.boss;
		gameClass.start(timeValue.shots, lengthValue, !!fallbackValue, height, timeValue);
		for (let constantValue = 0; constantValue < localValue; constantValue++) {
			let shot = timeValue.shots[constantValue];
			if (gameClass.keep(shot) && !(shot.d < .02 || shot.d > 46)) {
				if (numericValue + 16 >= items.length) break;
				items[numericValue++] = shot.x;
				items[numericValue++] = shot.d;
				items[numericValue++] = shot.y;
				items[numericValue++] = shot.py;
				items[numericValue++] = shot.vx;
				items[numericValue++] = shot.vy;
				items[numericValue++] = shot.vd;
				items[numericValue++] = shot.r;
				items[numericValue++] = shot.tint;
				items[numericValue++] = shot.style;
				items[numericValue++] = shot.src + (shot.special ? 8 : 0) + (shot.strand || 0) * 16 + (shot.coat || 0) * 64 + (shot.seq & 255) * 4096;
				constantValue2++;
			}
		}
		let constantValue = 0;
		for (let field of timeValue.powers.fields) if (!(field.t < 0 || field.t >= field.duration)) {
			if (numericValue + 10 > items.length) break;
			items[numericValue++] = items52.indexOf(field.kind);
			items[numericValue++] = field.weight;
			items[numericValue++] = field.color;
			items[numericValue++] = field.x;
			items[numericValue++] = field.d;
			items[numericValue++] = field.tx;
			items[numericValue++] = field.td;
			items[numericValue++] = field.r;
			items[numericValue++] = field.t;
			items[numericValue++] = field.duration;
			constantValue++;
		}
		return {
			type: "game",
			cast: timeValue.fusion.cast,
			issued: performance.now(),
			box: items,
			mix: index,
			dt: radius,
			clock: count,
			epoch: alphaValue,
			fx: options,
			revision: timeValue.revision,
			men: timeValue.men,
			foes: timeValue.enemies.length,
			visible: constantValue2,
			full: localValue,
			pulseTime: timeValue.pulseTime,
			pulseField: timeValue.pulseField,
			pulseType: timeValue.pulseType,
			pulseTint: timeValue.pulseTint,
			pulseRise: timeValue.pulseRise,
			pulseItem: timeValue.pulseItem,
			crownTime: timeValue.crownTime,
			crownX: timeValue.crownX,
			crownD: timeValue.crownD,
			equipment: factor ? {
				marks: timeValue.marks,
				flankLine: timeValue.skill("flankLine"),
				rounds: timeValue.rounds,
				squadRounds: timeValue.squadRounds,
				squadPower: timeValue.squadPower,
				reach: timeValue.reach,
				effect: timeValue.effect,
				force: timeValue.force,
				levels: timeValue.levels,
				forms: timeValue.forms,
				oath: timeValue.skill("oath"),
				trident: timeValue.skill("trident"),
				dual: timeValue.skill("polarity"),
				clockwork: timeValue.skill("clockwork"),
				nest: timeValue.skill("nest"),
				kit: timeValue.kit,
				teams: timeValue.teams,
				ammoLights: timeValue.ammoLights,
				gear: timeValue.gearLevel,
				companion: timeValue.companion,
				shell: timeValue.shell,
				mount: timeValue.mount,
				modules: timeValue.modules,
				load: timeValue.load,
				synergies: timeValue.synergies
			} : undefined,
			fieldCount: constantValue,
			pulse: timeValue.formationPulse,
			armyRank: timeValue.armyRank,
			mechFlash: timeValue.mechFlash,
			band: timeValue.late.tier,
			accent: timeValue.late.tone,
			flash: timeValue.late.pulse,
			level: timeValue.level,
			round: timeValue.round,
			elapsed: timeValue.elapsed,
			chest: timeValue.chest,
			incident: timeValue.incident,
			fork: timeValue.incident?.kind === 27 ? timeValue.sector.fork.task : undefined,
			targetX: timeValue.sector.target,
			targetLit: timeValue.sector.hot,
			rail: factor || timeValue.rail.on || timeValue.rail.mode >= 0 ? timeValue.rail : undefined,
			guest: timeValue.guest,
			guestTime: timeValue.guestTime,
			wing: timeValue.wing,
			wingTime: timeValue.wingTime,
			counter: timeValue.duel.active ? timeValue.duel.target : undefined,
			exposed: timeValue.duel.exposed,
			reply: timeValue.duel.progress,
			x: timeValue.x,
			bank: timeValue.steer.bank,
			t: timeValue.t,
			distance: timeValue.distance,
			volley: timeValue.volley,
			rate: timeValue.rate,
			firedGap: timeValue.firedGap,
			firedSlots: timeValue.firedSlots,
			warning: timeValue.warning ? {
				weapon: timeValue.warning.weapon,
				art: timeValue.warning.art,
				flank: timeValue.warning.flank,
				weather: timeValue.warning.weather,
				wind: timeValue.warning.wind,
				style: timeValue.warning.style,
				safe: timeValue.warning.safe,
				tracking: timeValue.warning.tracking,
				star: timeValue.warning.star,
				touched: timeValue.warning.touched,
				hold: timeValue.warning.hold,
				spots: timeValue.warning.spots,
				time: timeValue.warning.time,
				ttl: timeValue.warning.ttl,
				radius: timeValue.warning.radius,
				power: timeValue.warning.power,
				heavy: timeValue.warning.heavy,
				fatal: timeValue.warning.fatal
			} : undefined,
			hazards: timeValue.hazards,
			gate: timeValue.gate,
			boss: timeValue.boss,
			armor: timeValue.armor,
			invincible: timeValue.invincible,
			overdrive: timeValue.overdrive,
			sideKick: timeValue.sideKick,
			petKick: timeValue.petKick,
			petCasts: timeValue.petCasts,
			petAim: timeValue.petAim,
			burstTimer: timeValue.burstTimer,
			nodes: timeValue.nodes,
			bossGuard: timeValue.bossGuard,
			cam: [
				camera.position.x,
				camera.position.y,
				camera.position.z,
				camera.rotation.x,
				camera.rotation.y,
				camera.rotation.z,
				camera.fov,
				camera.aspect,
				entry.heading,
				entry.intro,
				entry.boss
			]
		};
	}
	var GameClass23 = class {
		constructor(entry, state) {
			this.canvas = entry;
			this.profile = state;
			this.mobile = fallbackHelper3();
			this.rig = new CameraRig();
			this.raw = byId("world");
			this.attemptedInline = false;
			this.gpu = false;
			this.visible = false;
			this.failed = false;
			this.frames = [new Float32Array(constantValue14), new Float32Array(constantValue14)];
			this.pendingMix = 1;
			this.lastAck = 0;
			this.cadence = 0;
			this.flushId = 0;
			this.textureMask = -1;
			this.chains = new Uint32Array(256);
			this.haveChains = false;
			this.queued = [];
			this.elapsed = 0;
			this.pending = 0;
			this.lastGate = -1;
			this.previousSize = "";
			this.epoch = 0;
			this.submitted = 0;
			this.assetsReady = false;
			this.holding = false;
			this.needLite = false;
			this.pacing = new GameClass15(this.mobile);
			this.mainCost = 0;
			this.loadTime = 0;
			this.small = this.mobile && chosenHelper33Helper() === 0;
			this.liteCost = 0;
			this.latency = 0;
			this.lastDraw = 0;
			this.budget = 0;
			this.exhibit = "";
			this.viewId = 0;
			this.motion = matchMedia("(prefers-reduced-motion: reduce)");
			this.ready = new Promise((resolvePromise) => this.booted = resolvePromise);
			this.renderer = { info: { render: {
				width: 0,
				height: 0,
				triangles: 0,
				calls: 0,
				worker: 0,
				frames: 0,
				submitted: 0
			} } };
			this.wakeFlush = () => {
				this.flushId = 0;
				this.flushLatest(true);
			};
			entry.dataset.renderer = "canvas2d";
			document.addEventListener("visibilitychange", () => {
				this.exhibit && (document.hidden ? this.send({
					type: "display",
					id: "",
					w: 1,
					h: 1,
					seq: ++this.viewId,
					animate: false
				}) : this.openView());
			});
		}
		get underLoad() {
			return this.small || this.loadTime > .18;
		}
		get quality() {
			return this.adaptive?.quality ?? this.profile.quality;
		}
		get scale() {
			return this.adaptive?.scale ?? this.pacing.scale;
		}
		get conserve() {
			return this.mobile && (this.adaptive?.conserve ?? this.profile.quality < 2);
		}
		get output() {
			let render = this.renderer.info.render;
			return {
				...this.visible ? {
					width: render.width,
					height: render.height,
					mode: "3D"
				} : {
					width: this.canvas.width,
					height: this.canvas.height,
					mode: "2D"
				},
				quality: this.quality,
				scale: this.scale,
				automatic: !!this.adaptive
			};
		}
		preview(preview = "") {
			if (!this.exhibit && !preview) return;
			if (this.exhibit = preview, this.viewId++, this.raw.classList.remove("viewing", "inspecting"), this.raw.onpointerdown = this.raw.onpointermove = this.raw.onpointerup = this.raw.onlostpointercapture = this.raw.onpointercancel = null, this.target = undefined, !preview) {
				this.canvas.before(this.raw);
				this.gpu && this.send({
					type: "display",
					id: "",
					w: 1,
					h: 1,
					seq: this.viewId,
					animate: false
				});
				return;
			}
			let __erQueryResult = window.__erQuery(".showcase");
			this.target = __erQueryResult;
			let previewComputedValue = -1, previewNumericValue = 0;
			this.raw.onpointerdown = (event) => {
				!event.isPrimary || event.button !== 0 || (event.preventDefault(), previewComputedValue = event.pointerId, previewNumericValue = event.clientX, this.raw.setPointerCapture(previewComputedValue), this.raw.classList.add("inspecting"));
			};
			this.raw.onpointermove = (event) => {
				if (event.pointerId !== previewComputedValue) return;
				let onpointermoveDifference = event.clientX - previewNumericValue;
				previewNumericValue = event.clientX;
				onpointermoveDifference && this.send({
					type: "turn",
					delta: onpointermoveDifference * .021
				});
			};
			this.raw.onpointerup = this.raw.onlostpointercapture = this.raw.onpointercancel = (event) => {
				event.pointerId === previewComputedValue && (this.raw.classList.remove("inspecting"), previewComputedValue = -1);
			};
			__erQueryResult.append(this.raw);
			this.openView();
		}
		openView() {
			if (!this.target || !this.exhibit || !this.gpu || document.hidden) return;
			let viewComputedValue = Math.min(2.2, Math.max(1.6, devicePixelRatio)), viewComputedValue2 = Math.round(this.target.clientWidth * viewComputedValue), viewComputedValue3 = Math.round(this.target.clientHeight * viewComputedValue);
			viewComputedValue2 && viewComputedValue3 && this.send({
				type: "display",
				id: this.exhibit,
				w: viewComputedValue2,
				h: viewComputedValue3,
				seq: ++this.viewId,
				animate: !this.motion.matches
			});
		}
		initLite() {
			return this.fast || (this.fast = new GameClass22(this.canvas, this.profile, this.rig, this.scale, this.quality), helperFunction10([
				"ordnance8",
				"unit0-0",
				"unit0-1",
				"npc-grunt",
				"npc-skitter",
				"npc-drone",
				"npc-guard",
				"npc-tank",
				"npc-elite",
				"chassis-v6",
				"cache",
				"rifle",
				"gatling",
				"scatter"
			])), this.fast;
		}
		warmFallback() {
			if (this.assetsReady) return;
			this.assetsReady = true;
			let warmFallbackItems = [...allModules.map((allModule) => allModule.id), ...Array.from({ length: 5 }, (warmFallback, warmFallback2) => "boss" + warmFallback2)];
			for (let warmFallbackNumericValue = 2; warmFallbackNumericValue <= 5; warmFallbackNumericValue++) warmFallbackItems.push("unit" + warmFallbackNumericValue + "-0", "unit" + warmFallbackNumericValue + "-1");
			let warmFallbackNumericValue = 0, warmFallbackHandler = () => {
				this.visible || this.gpu || warmFallbackNumericValue >= warmFallbackItems.length || (helperFunction10(warmFallbackItems.slice(warmFallbackNumericValue, warmFallbackNumericValue + 2)), warmFallbackNumericValue += 2, typeof window.requestIdleCallback == "function" ? window.requestIdleCallback(warmFallbackHandler, { timeout: 140 }) : window.setTimeout(warmFallbackHandler, 47));
			};
			document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", warmFallbackHandler, { once: true }) : window.setTimeout(warmFallbackHandler, 0);
		}
		fallback(fallback) {
			if (!this.failed) {
				if (!this.attemptedInline) {
					this.worker?.terminate();
					this.worker = undefined;
					this.gpu = this.visible = false;
					this.lastRoute = undefined;
					let cloneNodeResult = this.raw.cloneNode(false);
					this.raw.replaceWith(cloneNodeResult);
					this.raw = cloneNodeResult;
					cloneNodeResult.classList.remove("active");
					this.frames = [new Float32Array(constantValue14), new Float32Array(constantValue14)];
					this.cancelFlush();
					this.pendingGame = undefined;
					this.queued.length = 0;
					this.textureMask = -1;
					this.needLite = true;
					this.init(0, true);
					return;
				}
				fallback && console.warn("3D 画面暂不可用，切换精简显示", fallback);
				this.failed = true;
				this.gpu = false;
				this.visible = false;
				this.needLite = true;
				this.holding && (setHidden("hangar", false), this.holding = false);
				this.raw.classList.remove("viewing");
				this.target?.classList.remove("live");
				this.worker?.terminate();
				this.worker = undefined;
				this.raw.classList.remove("active");
				this.canvas.dataset.renderer = "canvas2d";
				this.initLite().resize(this.scale, this.quality);
				helperFunction10([
					"unit1-0",
					"unit1-1",
					"npc-block",
					"npc-node",
					"boss0",
					"npc-jet"
				]);
				this.warmFallback();
				window.__erMark("gflite");
				this.booted();
			}
		}
		init(init, init2 = false) {
			if (this.worker || this.failed) return;
			if (!init2 && window.__erPoolReady && !window.__erPoolReady()) { setTimeout(() => this.init(init, init2), 16); return; }
			let initFlagValue = true; /* douyin: force inline GPU */
			this.attemptedInline = initFlagValue;
			try {
				let element = byId("gpu-code"), count = element?.textContent, alphaValue = element?.dataset.file;
				if (!alphaValue && typeof __gpuMain != "function") {
					this.fallback("renderer missing");
					return;
				}
				let initFallbackValue = alphaValue || "__gpu__", workerHost = this.worker = new WorkerHost(initFallbackValue, !alphaValue);
				workerHost.onerror = (event) => {
					workerHost === this.worker && this.fallback(event.message);
					event.preventDefault?.();
				};
				workerHost.onmessage = (event) => {
					if (workerHost !== this.worker) return;
					let data = event.data;
					if (data.type === "failure") {
						this.fallback(data.note);
						return;
					}
					if (data.type === "preview") {
						this.target && data.seq === this.viewId && (this.target.classList.toggle("live", data.ok), this.raw.classList.toggle("viewing", data.ok));
						return;
					}
					if (data.type === "ready") {
						this.gpu = true;
						this.needLite || (this.canvas.dataset.renderer = "webgl2");
						window.__erMark("gf3d");
						this.booted();
						this.openView();
						let onmessageHandler = () => this.send({
							type: "icons",
							files: itemsHelper8(allModules.map((allModule) => allModule.id))
						});
						document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", onmessageHandler, { once: true }) : onmessageHandler();
						return;
					}
					this.frames.push(new Float32Array(data.buf));
					let render = this.renderer.info.render;
					render.triangles = data.tris;
					render.calls = data.calls;
					render.worker = data.cost;
					render.frames = data.seq;
					render.width = data.width;
					render.height = data.height;
					data.textures !== this.textureMask && (this.textureMask = data.textures, this.canvas.dataset.textures = String(data.textures));
					let timestamp = performance.now(), onmessageDifference = timestamp - this.lastAck;
					this.latency = timestamp - data.issued;
					this.lastAck && onmessageDifference < 80 && (this.cadence += .24 * (onmessageDifference - this.cadence));
					this.lastAck = timestamp;
					this.pendingGame && data.epoch === this.epoch && this.flushLatest();
					data.epoch === this.epoch && !this.visible && (this.visible = true, this.canvas.dataset.renderer = "webgl2", this.raw.classList.add("active"), this.holding && (setHidden("hangar", false), this.holding = false));
				};
				window.__erMark("gfWorker");
				this.canvas.dataset.surface = initFlagValue ? "page" : "worker";
				let initChosenValue = initFlagValue ? this.raw : this.raw.transferControlToOffscreen();
				this.send({
					type: "configure",
					locale: currentLang,
					canvas: initChosenValue,
					art: /*{{CANVAS_STRING:railArt}}*/ "",
					w: innerWidth,
					h: innerHeight,
					dpi: devicePixelRatio,
					mobile: this.mobile,
					profile: dataObjectHelper9(this.profile, this.quality),
					factor: this.scale,
					zone: init
				}, initFlagValue ? [] : [initChosenValue]);
				setTimeout(() => {
					workerHost === this.worker && !this.gpu && !this.failed && this.fallback("设备初始化超时");
				}, 8500);
			} catch (radius) {
				this.fallback(String(radius));
			}
		}
		prepareNext(prepareNext) {
			let prepareNextTotal = prepareNext + 1;
			this.gpu && this.send({
				type: "prepare",
				zone: prepareNextTotal >= 6 && prepareNextTotal <= 8 ? 1 : stageInfo(totalHelper3(prepareNextTotal)).zone
			});
		}
		send(send, send2 = []) {
			this.worker instanceof WorkerHost ? this.worker.postMessage(send) : this.worker?.postMessage(send, send2);
		}
		post(post) {
			this.renderer.info.render.submitted = ++this.submitted;
			this.send(post, [post.box.buffer]);
		}
		resumeSampling() {
			this.lastAck = this.cadence = 0;
			this.lastDraw = this.latency = this.liteCost = this.mainCost = this.loadTime = 0;
			this.adaptive?.restartWindow();
		}
		finishFrame(finishFrame) {
			this.mainCost = performance.now() - finishFrame;
		}
		resize() {
			this.rig.viewport(innerWidth, innerHeight);
			let resizeFallbackValue = this.mobile && this.profile.autoQuality;
			resizeFallbackValue !== !!this.adaptive && (this.adaptive = resizeFallbackValue ? new GameClass18(chosenHelper33Helper()) : undefined);
			let joinedText = [
				innerWidth,
				innerHeight,
				devicePixelRatio,
				resizeFallbackValue ? "auto" : this.profile.quality
			].join(":");
			joinedText !== this.previousSize && (this.previousSize = joinedText, this.pacing.reset(), this.resumeSampling(), this.fast && !this.visible && this.fast.resize(this.scale, this.quality));
			this.worker && this.send({
				type: "configure",
				locale: currentLang,
				w: innerWidth,
				h: innerHeight,
				dpi: devicePixelRatio,
				mobile: this.mobile,
				profile: dataObjectHelper9(this.profile, this.quality),
				factor: this.scale,
				zone: 0
			});
			this.exhibit && this.openView();
		}
		reset() {
			this.sentCast = undefined;
			this.lastRoute = undefined;
			this.epoch++;
			this.visible = false;
			this.raw.classList.remove("active");
			this.needLite = !this.gpu;
			this.holding = false;
			this.clearLinks();
			this.gpu && (this.canvas.dataset.renderer = "webgl2");
			this.cancelFlush();
			this.pendingGame = undefined;
			this.queued.length = 0;
			this.elapsed = 0;
			this.pending = 0;
			this.latency = this.budget = this.lastDraw = 0;
			this.fast?.reset();
		}
		start(start) {
			if (!this.gpu) {
				let foundItem = allModules.find((allModule) => allModule.id === start.load.troop), startChosenValue = foundItem ? foundItem.index + 1 : 0;
				helperFunction10([
					"boss" + start.info.boss,
					"unit" + startChosenValue + "-0",
					"unit" + startChosenValue + "-1",
					...Object.values(start.load).filter(Boolean)
				]);
				return;
			}
			this.holding = true;
			setHidden("hangar", true);
			this.draw(start, 0, 1, false);
		}
		effect(effect) {
			if (!this.motion.matches && this.profile.fx > 0 && (effect.k === "loss" ? this.rig.kick(.32, 1.55) : effect.k === "guard" && effect.text === "护甲抵挡" ? this.rig.kick(.108, .62) : effect.k === "growth" && effect.caption ? this.rig.kick(effect.peak ? .117 : .046, effect.peak ? 1.13 : .66) : effect.k === "loot" && effect.text !== "击破奖励" ? this.rig.kick(.043, .4) : effect.k === "support" || effect.k === "boss" ? this.rig.kick(.21, 1.87) : effect.k === "frag" && effect.n > 1.8 && this.rig.kick(.098, .62), effect.k === "crack" && this.rig.kick(.079, .39), effect.k === "fire" && effect.gap && effect.gap > .31 && this.rig.kick(.032, .14)), effect.k === "zap" && effect.color === 12157439 && effect.tx !== undefined && effect.td !== undefined) {
				let effectComputedValue = ((Math.round(effect.x * 8) + 64 & 127) << 25 | (Math.round(effect.d * 8) & 511) << 16 | (Math.round(effect.tx * 8) + 64 & 127) << 9 | Math.round(effect.td * 8) & 511) >>> 0, effectComputedValue2 = Math.imul(effectComputedValue, 2654435761) >>> 24;
				if (effectComputedValue && this.chains[effectComputedValue2] === effectComputedValue) return;
				this.chains[effectComputedValue2] = effectComputedValue;
				this.haveChains = true;
			}
			if (!((effect.k === "hit" && !effect.critical || effect.k === "frag" && effect.n < 1.7 || effect.k === "shock" && effect.n < 2) && ++this.budget > (this.mobile ? 11 : 29))) {
				if ((effect.k === "shock" || effect.k === "zap" || effect.k === "hit") && this.queued.length > 2) {
					let effectDifference = this.queued.length - 1, effectComputedValue = Math.max(-1, effectDifference - 7);
					for (let radius = effectDifference; radius > effectComputedValue; radius--) {
						let queued = this.queued[radius];
						if (effect.k === queued.k && effect.x === queued.x && effect.d === queued.d && effect.tx === queued.tx && effect.td === queued.td && effect.color === queued.color && effect.n === queued.n) return;
					}
				}
				this.needLite && !this.visible && this.initLite().effect(effect);
				!this.failed && this.queued.length < (this.mobile ? 82 : 196) && effect.k !== "fire" && effect.k !== "muzzle" && effect.k !== "perfect" && effect.k !== "charge" && this.queued.push(effect);
			}
		}
		draw(draw, draw2, draw3, draw4, draw5 = false) {
			if (draw4) {
				this.rig.update(draw, this.profile, draw2, true);
				return;
			}
			if (this.elapsed += draw2, this.budget = 0, draw2 > 0) {
				let timestamp = performance.now(), drawChosenValue3 = this.lastDraw ? (timestamp - this.lastDraw) * .001 : draw2;
				if (this.lastDraw = timestamp, this.failed || this.visible) {
					let drawChosenValue = this.failed ? this.liteCost : this.renderer.info.render.worker, drawChosenValue2 = this.failed ? 0 : this.latency, drawFallbackValue = !this.failed && !this.frames.length, drawComputedValue = Math.max(drawChosenValue, this.mainCost), drawFallbackValue2 = this.mainCost > 8 || drawChosenValue3 > .026 || drawFallbackValue;
					this.loadTime = clamp(this.loadTime + Math.min(.05, drawChosenValue3) * (drawFallbackValue2 ? 1 : -.22), 0, 1);
					let drawFallbackValue3 = this.mobile && this.cadence > 19 && drawComputedValue < 8.6 && drawChosenValue3 < .024 && drawChosenValue2 < 80;
					(this.adaptive ? this.adaptive.sample(drawChosenValue3, drawComputedValue, drawFallbackValue3 ? 0 : drawChosenValue2, !drawFallbackValue3 && drawFallbackValue, !draw5, draw.shots.length >= 840 && (this.small || drawComputedValue > 6.4)) : this.pacing.sample(drawChosenValue3, this.failed ? this.mobile && drawChosenValue > 15 : drawFallbackValue || drawChosenValue2 > 23 || drawChosenValue > 14)) && (this.failed ? this.fast?.resize(this.scale, this.quality) : this.send({
						type: "scale",
						quality: this.quality,
						factor: this.scale
					}));
				}
			}
			if (this.needLite && !this.visible) {
				!this.assetsReady && !this.gpu && this.warmFallback();
				let drawChosenValue = this.mobile ? performance.now() : 0;
				this.initLite().draw(draw, draw2, draw3, false);
				this.clearLinks();
				this.mobile && (this.liteCost = performance.now() - drawChosenValue);
			} else this.rig.update(draw, this.profile, draw2, false);
			this.failed || (this.pending = Math.min(.1, this.pending + draw2), this.gpu && (this.pendingGame = draw, this.pendingMix = draw3, this.flushLatest()));
		}
		clearLinks() {
			this.haveChains && (this.chains.fill(0), this.haveChains = false);
		}
		cancelFlush() {
			this.flushId && (clearTimeout(this.flushId), this.flushId = 0);
		}
		flushLatest(flushLatest = false) {
			if (!this.pendingGame || !this.frames.length || !this.gpu) return;
			if (!flushLatest && this.mobile && this.frames.length === 1 && this.latency > 14 && this.cadence > 14) {
				let clampedValue = clamp(this.renderer.info.render.worker + 4.1, 6.6, 11), flushLatestDifference = Math.min(42, this.cadence - clampedValue) - (performance.now() - this.lastAck);
				if (flushLatestDifference > 1.35) {
					this.flushId || (this.flushId = window.setTimeout(this.wakeFlush, Math.floor(flushLatestDifference)));
					return;
				}
			}
			this.cancelFlush();
			let pendingGame = this.pendingGame, pendingMix = this.pendingMix;
			this.pendingGame = undefined;
			let radius = this.frames.pop(), flushLatestFallbackValue = this.lastRoute !== pendingGame.route || this.lastGate !== pendingGame.passed;
			this.lastRoute = pendingGame.route;
			this.lastGate = pendingGame.passed;
			let alphaValue = dataObjectHelper10(pendingGame, this.rig, radius, pendingMix, this.pending, this.elapsed, this.epoch, this.queued, this.mobile || this.scale < .9, this.scale, flushLatestFallbackValue);
			alphaValue.cast === this.sentCast ? alphaValue.cast = undefined : this.sentCast = alphaValue.cast;
			this.post(alphaValue);
			this.pending = 0;
			this.queued.length = 0;
			this.clearLinks();
		}
	};
	function helperFunctionHelper(timeValue, entry, state, callback, callback2, callback3, callback4) {
		let options, constantValue = 0, numericValue2 = 0, numericValue3 = 0, numericValue4 = 0, numericValue5 = 1, flagValue = false, flagValue2 = false, measure, numericValue = 0, constantValue2 = 0, handler2 = () => {
			constantValue && window.clearTimeout(constantValue);
			constantValue = 0;
		};
		function helperFunction() {
			handler2();
			options = measure = undefined;
		}
		function helperFunction2(dataObject, inputValue, inputValue2) {
			let gate = dataObject.gate;
			if (gate) {
				let projectResult = state.project(0, 0, gate.d);
				if (inputValue2 < projectResult.y + innerHeight * .09) {
					callback3(inputValue < projectResult.x ? -3.14 : 3.14);
					return;
				}
			}
			dataObject.rail.on && dataObject.round === 7 && !dataObject.rail.deck && inputValue >= innerWidth * .59 ? callback3(5.54) : callback3(state.tapX(inputValue, 0));
		}
		function helperFunction3(inputValue, inputValue2, inputValue3, inputValue4) {
			let localValue = callback();
			localValue && (handler2(), options = inputValue, numericValue4 = numericValue2 = inputValue2, numericValue3 = inputValue3, flagValue = false, flagValue2 = inputValue4, numericValue5 = clamp(state.screenSpan(), innerWidth * .22, innerWidth * .91), constantValue = window.setTimeout(() => {
				constantValue = 0;
				options === inputValue && !flagValue && callback() === localValue && helperFunction2(localValue, numericValue2, numericValue3);
			}, 105));
		}
		function helperFunction4(inputValue, numericValue) {
			if (options !== inputValue) return;
			let localValue = callback();
			if (!localValue) {
				helperFunction();
				return;
			}
			if (!flagValue && Math.abs(numericValue - numericValue2) < 3) return;
			let difference = numericValue - numericValue4;
			if (!difference) return;
			numericValue4 = numericValue;
			flagValue = true;
			handler2();
			let chosenValue = flagValue2 ? 1.48 : 1.13, difference2 = localValue.steer.target - localValue.x, chosenValue2 = difference * difference2 < 0 && Math.abs(difference) >= 1 ? localValue.x : localValue.steer.target;
			callback3(chosenValue2 + difference / numericValue5 * 2 * roadHalfWidth * callback2() * chosenValue);
		}
		function helperFunction5(inputValue, inputValue2, numericValue) {
			if (options !== inputValue) return;
			helperFunction4(inputValue, inputValue2);
			let localValue = callback();
			localValue && !flagValue && constantValue && Math.abs(numericValue - numericValue3) < 12 && helperFunction2(localValue, numericValue2, numericValue3);
			handler2();
			options = undefined;
		}
		let conditionFlag = "ontouchstart" in window, dataObject = {
			capture: true,
			passive: false
		}, handler3 = (inputValue) => inputValue === timeValue || inputValue === document.getElementById("world"), handler4 = (dataObject) => (typeof Node !== "undefined" && dataObject instanceof Node || !!(dataObject && dataObject.nodeType)) && entry.contains(dataObject), handler5 = (event) => {
			event.cancelable && event.preventDefault();
		};
		if (conditionFlag) {
			window.addEventListener("touchstart", (event) => {
				if (callback()) for (let item of Array.from(event.changedTouches)) handler4(item.target) ? (handler5(event), measure = item.identifier, numericValue = item.clientX, constantValue2 = item.clientY, options !== undefined && (callback4(), measure = undefined)) : handler3(item.target) && (handler5(event), (options === undefined || !Array.from(event.touches).some((item) => item.identifier === options)) && helperFunction3(item.identifier, item.clientX, item.clientY, true));
			}, dataObject);
			window.addEventListener("touchmove", (event) => {
				if (callback()) for (let constantValue = 0; constantValue < event.changedTouches.length; constantValue++) {
					let changedTouche = event.changedTouches[constantValue];
					changedTouche.identifier === measure && (handler5(event), options === undefined && Math.abs(changedTouche.clientX - numericValue) >= 7 && (helperFunction3(changedTouche.identifier, numericValue, constantValue2, true), measure = undefined));
					changedTouche.identifier === options && (handler5(event), helperFunction4(changedTouche.identifier, changedTouche.clientX));
				}
			}, dataObject);
			let handler = (dataObject) => {
				for (let item of Array.from(dataObject.changedTouches)) {
					let identifier = item.identifier;
					if (identifier === measure && (handler5(dataObject), measure = undefined, dataObject.type === "touchend" && callback() && callback4()), identifier === options) if (handler5(dataObject), dataObject.type === "touchend") {
						helperFunction5(identifier, item.clientX, item.clientY);
						let foundItem = Array.from(dataObject.touches).find((item) => handler3(item.target));
						foundItem && helperFunction3(foundItem.identifier, foundItem.clientX, foundItem.clientY, true);
					} else options = undefined, handler2();
				}
			};
			window.addEventListener("touchend", handler, dataObject);
			window.addEventListener("touchcancel", handler, dataObject);
		}
		let handler = (dataObject) => conditionFlag && dataObject.pointerType === "touch";
		// UI 在捕获阶段处理点按。战场画布和抖音宿主画布共用这一个入口。
		window.addEventListener("pointerdown", (event) => {
			if (handler(event) || !callback() || event.button !== 0) return;
			if (event.target && entry.contains && entry.contains(event.target)) return;
			let sceneTarget = event.target === timeValue || event.target?.id === "scene";
			if (!sceneTarget && options !== undefined) return;
			helperFunction3(event.pointerId, event.clientX, event.clientY, event.pointerType === "touch");
			if (sceneTarget) {
				handler5(event);
				try {
					timeValue.setPointerCapture(event.pointerId);
				} catch {}
			}
		});
		entry.onpointerdown = (event) => {
			!handler(event) && event.button === 0 && callback4();
		};
		entry.onclick = (event) => {
			event.detail || callback4();
		};
		window.addEventListener("pointermove", (event) => {
			handler(event) || helperFunction4(event.pointerId, event.clientX);
		}, true);
		window.addEventListener("pointerup", (event) => {
			handler(event) || helperFunction5(event.pointerId, event.clientX, event.clientY);
		}, true);
		window.addEventListener("pointercancel", (event) => {
			!handler(event) && options === event.pointerId && helperFunction();
		}, true);
		timeValue.addEventListener?.("contextmenu", (event) => event.preventDefault());
		return helperFunction;
	}
	var { abs: math24, max: math25, min: math26, PI: math27 } = Math;
	function helperFunction13(timeValue, entry, state, numericValue, numericValue2, numericValue3, alphaValue = false, options = false) {
		if (numericValue3 < 0 || numericValue2 <= 0 || math24(numericValue) > 6.48 + numericValue2) return;
		let projectResult = entry.project(numericValue, .045, 0), projectResult2 = entry.project(numericValue - numericValue2, .045, 0), projectResult3 = entry.project(numericValue + numericValue2, .045, 0);
		if (!projectResult.visible || projectResult2.x > entry.width || projectResult3.x < 0) return;
		let product = math24(projectResult3.x - projectResult2.x) * .5;
		if (product < 3) return;
		let conditionFlag = math24(state.x - numericValue) < numericValue2, difference = 1 - clamp(numericValue3 / (alphaValue ? 2.9 : 1.7), 0, 1), point = math25(3, product * (alphaValue ? .47 : .39)), clampedValue = clamp(product / 21, .74, 1.38), chosenValue = options ? "#f7bb62" : conditionFlag ? "#ff6436" : "#ff8852";
		timeValue.save();
		timeValue.translate(projectResult.x, projectResult.y);
		timeValue.globalAlpha = (conditionFlag ? .96 : .71) * (options ? .63 : 1);
		timeValue.beginPath();
		timeValue.ellipse(0, 0, product, point, 0, 0, math27 * 2);
		timeValue.fillStyle = conditionFlag ? "#ed341444" : "#a8232531";
		timeValue.fill();
		timeValue.lineWidth = 3.6 * clampedValue;
		timeValue.strokeStyle = "#3a1224";
		timeValue.stroke();
		timeValue.strokeStyle = chosenValue;
		timeValue.lineWidth = 1.9 * clampedValue;
		timeValue.stroke();
		let difference2 = .94 - .73 * difference;
		timeValue.beginPath();
		timeValue.ellipse(0, 0, product * difference2, point * difference2, 0, 0, math27 * 2);
		timeValue.lineWidth = (.78 + difference) * clampedValue;
		timeValue.strokeStyle = conditionFlag ? "#fff0ac" : "#ffc173";
		timeValue.stroke();
		timeValue.fillStyle = "#ff742b";
		timeValue.globalAlpha = .09 + .22 * difference;
		timeValue.fill();
		timeValue.globalAlpha = conditionFlag ? 1 : .85;
		for (let item of [-1, 1]) {
			let chosenValue = item === 1 ? 0 : math27;
			timeValue.beginPath();
			timeValue.ellipse(0, 0, product, point, 0, chosenValue - .51, chosenValue + .51);
			timeValue.lineWidth = 2.3 * clampedValue;
			timeValue.strokeStyle = "#ffdf8c";
			timeValue.stroke();
		}
		timeValue.restore();
	}
	function helperFunction14(timeValue, entry, numericValue, numericValue2, numericValue3, numericValue4, alphaValue) {
		if (numericValue2 < .54 || numericValue2 > 13.5) return;
		let projectResult2 = entry.project(numericValue, .044, numericValue2), projectResult = entry.project(numericValue + numericValue4, .044, numericValue2), height = math25(3, math24(projectResult.x - projectResult2.x) * 1.05);
		if (timeValue.save(), timeValue.translate(projectResult2.x, projectResult2.y), timeValue.beginPath(), timeValue.ellipse(0, 0, height, height * .42, 0, 0, math27 * 2), timeValue.globalAlpha = .63 * clamp((13.5 - numericValue2) * .32, 0, 1), timeValue.fillStyle = "#250d22", timeValue.fill(), timeValue.strokeStyle = alphaValue, timeValue.lineWidth = 1.4, timeValue.stroke(), numericValue3 > 2) {
			let projectResult = entry.project(numericValue, numericValue3, numericValue2), colorValue = math26(25, (projectResult2.y - projectResult.y) * .32);
			timeValue.beginPath();
			timeValue.moveTo(0, -height * .3);
			timeValue.lineTo((projectResult.x - projectResult2.x) * .14, -colorValue);
			timeValue.globalAlpha = .38;
			timeValue.strokeStyle = "#ffad4d";
			timeValue.lineWidth = math25(1, height * .16);
			timeValue.stroke();
		}
		timeValue.restore();
	}
	var GameClass24 = class {
		constructor() {
			this.notes = [];
		}
		clear() {
			this.notes.length = 0;
		}
		take(take) {
			let takeChosenValue = take.k === "loss" && take.reaction && take.reaction !== "penalty" ? "hit" : take.k === "guard" && (take.reaction === "guarded" || take.reaction === "depleted") ? "block" : take.k === "shock" && take.reaction === "intercept" ? "break" : take.k === "bullet" && take.reaction === "dodge" && take.color === 12451071 || take.k === "shock" && take.d === 0 && take.n === .54 && take.color === 9101311 ? "ash" : undefined;
			takeChosenValue && (this.notes.length === 10 && this.notes.shift(), this.notes.push({
				x: take.x,
				d: take.d,
				y: take.y,
				age: 0,
				kind: takeChosenValue
			}));
		}
		draw(draw, draw2, draw3, draw4) {
			let drawNumericValue = 0;
			for (let note of this.notes) {
				let drawRatio = note.age / .265;
				if (drawRatio >= 1) continue;
				this.notes[drawNumericValue++] = note;
				note.age += draw3;
				let drawConditionFlag = note.kind === "ash", drawConditionFlag2 = note.kind === "hit", drawConditionFlag3 = note.kind === "break", projectResult = draw2.project(note.x, drawConditionFlag ? .04 : note.y, note.d), uCoord = math24(draw2.project(note.x + 1, drawConditionFlag ? .04 : note.y, note.d).x - projectResult.x), drawProduct3 = (.42 + drawRatio * .8) * uCoord * (drawConditionFlag ? .77 : 1);
				if (draw.save(), draw.translate(projectResult.x, projectResult.y), draw.globalAlpha = (1 - drawRatio) * (.64 + .36 * draw4), draw.beginPath(), draw.ellipse(0, 0, drawProduct3, drawProduct3 * (drawConditionFlag ? .43 : .84), 0, 0, math27 * 2), draw.lineWidth = drawConditionFlag2 ? 3 : 1.9, draw.strokeStyle = drawConditionFlag2 ? "#ff542d" : drawConditionFlag ? "#ffa351" : "#67eaff", draw.stroke(), draw4 > .05) {
					draw.lineWidth = 1.75;
					draw.strokeStyle = drawConditionFlag2 ? "#fff4b3" : drawConditionFlag ? "#ffd88f" : "#d5ffff";
					draw.beginPath();
					for (let drawNumericValue = 0; drawNumericValue < (drawConditionFlag ? 5 : 8); drawNumericValue++) {
						let drawProduct = drawNumericValue * 2.4, drawProduct2 = Math.cos(drawProduct) * drawProduct3, drawDifference = Math.sin(drawProduct) * drawProduct3 * (drawConditionFlag ? .36 : 1) - (drawConditionFlag ? drawRatio * uCoord * .8 : 0);
						draw.moveTo(drawProduct2 * .72, drawDifference * .72);
						draw.lineTo(drawProduct2 * (drawConditionFlag3 ? 1.33 : 1.02), drawDifference * (drawConditionFlag3 ? 1.33 : 1.02));
					}
					draw.stroke();
				}
				draw.restore();
			}
			return this.notes.length = drawNumericValue, drawNumericValue > 0;
		}
	};
	function helperFunction15(timeValue, entry, state, index) {
		let warning = state.warning;
		if (index.start(state, warning), timeValue.save(), !state.boss) {
			let projectResult = entry.project(index.x0, index.y0, index.d0), computedValue = Math.abs(entry.project(index.x0 + 1, index.y0, index.d0).x - projectResult.x);
			timeValue.save();
			timeValue.translate(projectResult.x, projectResult.y);
			timeValue.rotate(-index.bank * .47);
			timeValue.scale(computedValue, computedValue);
			timeValue.beginPath();
			timeValue.moveTo(-3.06, -1);
			timeValue.lineTo(0, -.37);
			timeValue.lineTo(3.06, -1);
			timeValue.lineTo(2.85, .09);
			timeValue.lineTo(0, .82);
			timeValue.lineTo(-2.85, .09);
			timeValue.closePath();
			timeValue.lineWidth = .19;
			timeValue.strokeStyle = "#131b2b";
			timeValue.fillStyle = "#dd3c28";
			timeValue.stroke();
			timeValue.fill();
			for (let item of [-1, 1]) timeValue.fillStyle = "#2a3548", timeValue.fillRect(item * 1.82 - .43, -.69, .86, 1.48), timeValue.fillStyle = "#ffad45", timeValue.fillRect(item * 1.82 - .28, .23, .56, .35);
			timeValue.fillStyle = "#394664";
			timeValue.fillRect(-.79, -.69, 1.58, 1.46);
			timeValue.fillStyle = "#ff6c3c";
			timeValue.fillRect(-.67, -.49, 1.34, .93);
			timeValue.fillStyle = "#fdf7ad";
			timeValue.fillRect(-.42, -.16, .84, .25);
			timeValue.restore();
		}
		for (let constantValue = 0; constantValue < warning.spots.length; constantValue++) {
			let shotResult = index.shot(state, warning, constantValue), projectResult = entry.project(shotResult.x, shotResult.y, shotResult.d);
			helperFunction13(timeValue, entry, state, shotResult.goal, warning.radius, warning.ttl, shotResult.meteor, !!warning.tracking);
			let product = clamp(Math.abs(entry.project(shotResult.x + .74, shotResult.y, shotResult.d).x - projectResult.x), 5, 26) * (.5 + .5 * index.power + .5 * shotResult.u), projectResult2 = entry.project(shotResult.beam ? shotResult.x0 : shotResult.x - shotResult.vx * 1.76, shotResult.beam ? shotResult.y0 : shotResult.y - shotResult.vy * 1.76, shotResult.beam ? shotResult.d0 : shotResult.d + 1.76);
			timeValue.beginPath();
			timeValue.moveTo(projectResult2.x, projectResult2.y);
			timeValue.lineTo(projectResult.x, projectResult.y);
			timeValue.lineWidth = product * .67;
			timeValue.strokeStyle = "#f14927";
			timeValue.stroke();
			timeValue.lineWidth = product * .29;
			timeValue.strokeStyle = "#ffe176";
			timeValue.stroke();
			(shotResult.meteor || !chosenHelper36(timeValue, warning.heavy ? 8 : 9, projectResult.x, projectResult.y, product * 2.72, Math.PI - Math.atan(shotResult.vx))) && (timeValue.beginPath(), timeValue.arc(projectResult.x, projectResult.y, product * .86, 0, math27 * 2), timeValue.fillStyle = "#922a25", timeValue.fill(), timeValue.lineWidth = 2, timeValue.strokeStyle = "#ffb445", timeValue.stroke());
		}
		timeValue.restore();
	}
	var textValue6 = "gatefront.dodge-lessons.1", GameClass25 = class {
		constructor() {
			this.seen = 0;
			this.family = 0;
			this.until = 0;
			try {
				this.seen = (Number(__dyStore.getItem(textValue6)) | 0) & 2147483647;
			} catch {}
		}
		explain(explain) {
			let explainFallbackValue = explain.weapon?.id ?? (explain.hold ? 26 : -1);
			if (explainFallbackValue < 0 || explainFallbackValue > 26) return false;
			if (explain === this.interaction) return true;
			let explainComputedValue = 1 << explainFallbackValue + 4;
			if (this.seen & explainComputedValue) return false;
			this.interaction = explain;
			this.seen |= explainComputedValue;
			try {
				__dyStore.setItem(textValue6, String(this.seen));
			} catch {}
			return true;
		}
		show(show, show2) {
			if (show.round > 3 || show.end || show.chest || show.clearedRound) return this.owner = undefined, false;
			let warning = show.warning, showChosenValue = warning ? 8 : show2?.kind === "shot" ? 1 : show2?.kind === "block" ? 2 : show2?.kind === "bot" ? 4 : 0, showFallbackValue = warning || (showChosenValue === 1 ? show.hazards[0] : showChosenValue ? show.enemies.find((enemy) => enemy.hp > 0 && (showChosenValue === 2 ? enemy.kind === "block" : enemy.kind !== "block") && enemy.d >= 0) : undefined);
			if (!showFallbackValue || !showChosenValue || !warning && (!show2 || show.invincible >= show2.eta)) return false;
			if (this.owner === showFallbackValue && this.family === showChosenValue) return show.elapsed < this.until;
			if (this.seen & showChosenValue) return false;
			this.family = showChosenValue;
			this.owner = showFallbackValue;
			this.until = show.elapsed + Math.min(2.4, warning?.ttl ?? show2.eta);
			this.seen |= showChosenValue;
			try {
				__dyStore.setItem(textValue6, String(this.seen));
			} catch {}
			return true;
		}
	};
	function flagHelper2(timeValue, entry, state, index, numericValue) {
		let cast = state.fusion.cast;
		if (!cast || numericValue <= 0 || state.end) return false;
		let { combo: castValue, x: castValue2, d: castValue3, y: castValue4, lines: castValue5, r: castValue6 } = cast, ratio = (state.elapsed - cast.at) / .36;
		if (ratio < 0 || ratio >= 1) return false;
		let projectResult = entry.project(castValue2, castValue4, castValue3), shape = castValue.recipe.shape, tier = castValue.tier, fallbackValue = state.warning || state.hazards.length, clampedValue = clamp(index, .72, 1.36), difference = 1 - (1 - ratio) ** 4, clampedValue2 = clamp(Math.abs(entry.project(castValue2 + castValue6, castValue4, castValue3).x - projectResult.x), 16 * clampedValue, 54 * clampedValue);
		if (fallbackValue && ratio > .36 || castValue3 < 2 || !projectResult.visible) return false;
		let product = clamp(numericValue, 0, 1) * (1 - ratio * ratio) * (fallbackValue ? .32 : state.boss ? .71 : 1), fallbackValue2 = shape === "fork" || shape === "relay", product2 = (1.24 + .34 * tier) * clampedValue, chosenValue = castValue.recipe.bonus === "power" ? "#fff4c3" : "#d6fcff";
		timeValue.save();
		timeValue.globalAlpha = product;
		timeValue.lineCap = "round";
		timeValue.lineJoin = "round";
		let projectResult2 = entry.project(state.x, state.mech ? 3.37 : 2.84, 0);
		if (timeValue.beginPath(), timeValue.rect(0, 0, entry.width, Math.max(0, projectResult2.y - 4 * clampedValue)), window.__erClip(timeValue), state.gate) {
			let projectResult = entry.project(0, 0, state.gate.d), computedValue = Math.abs(projectResult.x - entry.project(6.5, 0, state.gate.d).x);
			timeValue.beginPath();
			timeValue.rect(0, 0, entry.width, entry.height);
			timeValue.rect(projectResult.x - computedValue, projectResult.y - computedValue * .81, 2 * computedValue, computedValue * .97);
			timeValue.clip("evenodd");
		}
		let handler = (numericValue) => {
			timeValue.strokeStyle = "#072e60c9";
			timeValue.lineWidth = numericValue * 2.83;
			timeValue.stroke();
			timeValue.strokeStyle = "#27c9ff";
			timeValue.lineWidth = numericValue * 1.92;
			timeValue.stroke();
			timeValue.strokeStyle = chosenValue;
			timeValue.lineWidth = numericValue * .74;
			timeValue.stroke();
		};
		timeValue.beginPath();
		for (let numericValue = 0; numericValue < castValue5.length; numericValue++) {
			let item = castValue5[numericValue], projectResult = entry.project(item.x, item.y, item.d), projectResult2 = entry.project(item.tx, item.ty, item.td), chosenValue = shape === "relay" ? clamp(ratio * 6 - numericValue * .51, 0, 1) : difference, product3 = (projectResult2.x - projectResult.x) * chosenValue, product4 = (projectResult2.y - projectResult.y) * chosenValue;
			if (timeValue.moveTo(projectResult.x, projectResult.y), fallbackValue2) {
				let ratio2 = 1 / Math.max(1, Math.hypot(product3, product4)), product2 = (numericValue % 2 ? -1 : 1) * Math.min(6 * clampedValue, .16 / ratio2);
				for (let numericValue = 1; numericValue <= 4; numericValue++) {
					let ratio = numericValue / 5, product = (numericValue % 2 ? 1 : -.64) * product2;
					timeValue.lineTo(projectResult.x + ratio * product3 - product * product4 * ratio2, projectResult.y + ratio * product4 + product * product3 * ratio2);
				}
			}
			if (timeValue.lineTo(projectResult.x + product3, projectResult.y + product4), shape === "fan" || shape === "star" || fallbackValue2) {
				let ratio = 1 / Math.max(1, Math.hypot(product3, product4)), computedValue = Math.min(9 * clampedValue, .28 / ratio), product = product3 * ratio * computedValue, product2 = product4 * ratio * computedValue, total = projectResult.x + product3, total2 = projectResult.y + product4;
				timeValue.moveTo(total - product - product2 * .32, total2 - product2 + product * .32);
				timeValue.lineTo(total, total2);
				timeValue.lineTo(total - product + product2 * .32, total2 - product2 - product * .32);
			}
			if (shape === "rail" || shape === "cross") {
				let ratio = 1 / Math.max(1, Math.hypot(product3, product4));
				for (let item of [-1, 1]) {
					let product = item * (3.8 + tier) * clampedValue * ratio;
					timeValue.moveTo(projectResult.x + product3 * .08 - product4 * product, projectResult.y + product4 * .08 + product3 * product);
					timeValue.lineTo(projectResult.x + product3 * .77 - product4 * product, projectResult.y + product4 * .77 + product3 * product);
					timeValue.lineTo(projectResult.x + product3, projectResult.y + product4);
				}
			}
		}
		if (castValue5.length && handler(shape === "rail" ? product2 : product2 * .69), timeValue.translate(projectResult.x, projectResult.y), shape === "ring") {
			let product = (.15 + .85 * difference) * clampedValue2;
			if (timeValue.beginPath(), timeValue.ellipse(0, 0, product, product * .65, 0, 0, 6.284), handler(product2 * .76), tier === 3) {
				timeValue.save();
				timeValue.scale(1, .65);
				timeValue.beginPath();
				for (let numericValue = 0; numericValue < 6; numericValue++) {
					let total = 1.0472 * numericValue + .73 * ratio;
					timeValue.moveTo(Math.cos(total) * product * 1.16, Math.sin(total) * product * 1.16);
					timeValue.arc(0, 0, product * 1.16, total, total + .68);
				}
				timeValue.strokeStyle = "#a6f8ff";
				timeValue.lineWidth = 1.56 * clampedValue;
				timeValue.stroke();
				timeValue.restore();
			}
			tier >= 2 && (timeValue.beginPath(), timeValue.ellipse(0, 0, product * .75, product * .48, 0, 0, 6.284), timeValue.lineWidth = 1.5 * clampedValue, timeValue.stroke());
		}
		let chosenValue2 = shape === "star" || shape === "cross" ? 4 : shape === "ring" ? 6 + tier * 2 : fallbackValue2 ? 3 + tier : shape === "fan" ? 5 : 2, chosenValue3 = shape === "ring" ? clampedValue2 * .94 : Math.min(clampedValue2 * .81, 28 * clampedValue), chosenValue4 = shape === "cross" ? .785 : shape === "star" ? 0 : shape === "fan" ? -2.4 : -1.57;
		timeValue.beginPath();
		for (let numericValue = 0; numericValue < chosenValue2; numericValue++) {
			let total = chosenValue4 + numericValue * (shape === "fan" ? .42 : 6.283 / chosenValue2), computedValue = Math.cos(total), computedValue2 = Math.sin(total), product = (.19 + ratio * .56) * chosenValue3, product2 = (.24 + .76 * difference) * chosenValue3;
			timeValue.moveTo(computedValue * product, computedValue2 * product);
			timeValue.lineTo(computedValue * product2, computedValue2 * product2);
		}
		return handler(product2 * .58), timeValue.restore(), true;
	}
	function helperFunction16(timeValue, entry, state, index, radius = false) {
		let clampedValue = clamp(index, .82, 1.5);
		timeValue.save();
		timeValue.lineCap = "round";
		timeValue.lineJoin = "round";
		for (let hazard2 of state.hazards) {
			if (hazard2.spd <= 0 || hazard2.d < 0) continue;
			let reloadWeaponResult = reloadWeapon(hazard2), { x: reloadWeaponResultValue, y: reloadWeaponResultValue2, tx: reloadWeaponResultValue3, eta: reloadWeaponResultValue4, release: reloadWeaponResultValue5 } = reloadWeaponResult, enemyOuterRadiusResult = enemyOuterRadius(hazard2), spawnWaveResult = spawnWave(reloadWeaponResult.d, reloadWeaponResultValue, state.x, enemyOuterRadiusResult), projectResult = entry.project(reloadWeaponResultValue, reloadWeaponResultValue2, spawnWaveResult), projectResult2 = entry.project(reloadWeaponResultValue + enemyHitRadius(hazard2), reloadWeaponResultValue2, spawnWaveResult), computedValue = Math.max(4 * clampedValue, Math.abs(projectResult2.x - projectResult.x)), origin = hazard2.origin;
			if (radius && reloadWeaponResultValue4 <= 1.38) {
				let flagValue = true;
				for (let hazard of state.hazards) {
					if (hazard === hazard2) break;
					if (hazard.spd > 0 && Math.abs(hazard.x + hazard.vx * hazard.d / hazard.spd - reloadWeaponResultValue3) < .17 && Math.abs(hazard.d / hazard.spd + Math.max(0, hazard.wait) - reloadWeaponResultValue4) < .28) {
						flagValue = false;
						break;
					}
				}
				flagValue && helperFunction13(timeValue, entry, state, reloadWeaponResultValue3, enemyOuterRadiusResult, reloadWeaponResultValue4);
			}
			if (projectResult.x < -2 * computedValue || projectResult.x > entry.width + 2 * computedValue || !projectResult.visible) continue;
			if (radius && origin && reloadWeaponResultValue5 < 1 && origin.id) {
				let projectResult = entry.project(origin.x, origin.y, origin.d);
				timeValue.beginPath();
				timeValue.arc(projectResult.x, projectResult.y, computedValue * (1.51 - .44 * reloadWeaponResultValue5), 0, Math.PI * 2);
				timeValue.lineWidth = 1.75 * clampedValue;
				timeValue.strokeStyle = "#ffb139";
				timeValue.stroke();
				timeValue.fillStyle = "#fc541d88";
				timeValue.fill();
			}
			if (!radius) continue;
			helperFunction14(timeValue, entry, reloadWeaponResultValue, reloadWeaponResult.d, reloadWeaponResultValue2, enemyHitRadius(hazard2), "#ff7137");
			let projectResult3 = entry.project(reloadWeaponResultValue - reloadWeaponResult.vx * .82, reloadWeaponResultValue2 - reloadWeaponResult.vy * .82, spawnWaveResult + .82);
			if (timeValue.save(), timeValue.translate(projectResult.x, projectResult.y), timeValue.rotate(Math.atan2(projectResult.y - projectResult3.y, projectResult.x - projectResult3.x) - Math.PI / 2), radius) {
				let product = Math.min(31 * clampedValue, Math.max(13 * clampedValue, computedValue * 3.8)) * reloadWeaponResultValue5;
				timeValue.beginPath();
				timeValue.moveTo(0, 0);
				timeValue.lineTo(0, -product);
				timeValue.strokeStyle = "#741920a6";
				timeValue.lineWidth = computedValue * 1.36;
				timeValue.stroke();
				timeValue.strokeStyle = "#ff672a";
				timeValue.lineWidth = computedValue * .72;
				timeValue.stroke();
				timeValue.strokeStyle = "#ffdf8b";
				timeValue.lineWidth = computedValue * .32;
				timeValue.stroke();
				reloadWeaponResultValue5 > .27 && !chosenHelper36(timeValue, hazard2.rad > .58 ? 8 : 9, 0, 0, Math.max(25 * clampedValue, computedValue * 4.48) * (.14 + .86 * reloadWeaponResultValue5), Math.PI) && (timeValue.fillStyle = "#ed3924", timeValue.fillRect(-computedValue * .72, -computedValue, 1.44 * computedValue, computedValue * 2));
			}
			reloadWeaponResultValue5 > .38 && (timeValue.beginPath(), timeValue.arc(0, 0, computedValue * 1.18, .22, Math.PI - .22), timeValue.lineWidth = 3 * clampedValue, timeValue.strokeStyle = "#75162ab8", timeValue.stroke(), timeValue.lineWidth = 1.58 * clampedValue, timeValue.strokeStyle = "#ffb34a", timeValue.stroke());
			timeValue.restore();
		}
		timeValue.restore();
	}
	var product4 = 2 * Math.PI;
	function totalHelper7(timeValue, numericValue2) {
		let timeValueIdentifier = timeValue.id, handler = (numericValue) => Math.abs(numericValue - numericValue2) < 1.08 ? "" : numericValue > numericValue2 ? " →" : " ←", bossRewardResult = bossReward(timeValue), count = timeValue.up;
		if (count?.gap !== undefined) {
			let difference = count.gap - numericValue2;
			Math.abs(difference) < .36 ? bossRewardResult = "已对准缺口" : bossRewardResult = (difference < 0 ? "← " : "") + bossRewardResult + (difference > 0 ? " →" : "");
		}
		if (count?.main && timeValueIdentifier === 10 && !timeValue.phase && (bossRewardResult += handler(timeValue.to)), timeValueIdentifier === 10 && timeValue.charge >= 1 && (bossRewardResult = "保持静止"), timeValueIdentifier === 19 && timeValue.charge >= 1 && (bossRewardResult = "留在气泡内"), (isBossC(timeValueIdentifier) || isBossD(timeValueIdentifier)) && (bossRewardResult += handler(timeValue.to)), (timeValueIdentifier === 6 || timeValueIdentifier === 17) && timeValue.fired && count?.gap === undefined && (bossRewardResult = "避开兽爪"), isBossA(timeValueIdentifier) && !timeValue.up?.paired && count?.gap === undefined) {
			let chosenValue = timeValueIdentifier === 3 ? 1.94 : 1.31, difference = numericValue2 - timeValue.at;
			Math.abs(difference) < chosenValue ? bossRewardResult = timeValue.at + chosenValue > 5.65 || timeValue.at - chosenValue >= -5.65 && difference < 0 ? "← 向左躲" : "向右躲 →" : bossRewardResult = "已避开";
		}
		let chosenValue = timeValue.charge > 0 && timeValue.charge < 1 ? " " + Math.round(timeValue.charge * 100) + "%" : "";
		return collectLoot(timeValue).toFixed(1) + "s　" + bossRewardResult + chosenValue;
	}
	function helperFunction17(timeValue, entry, state, index, radius, count) {
		let indexIdentifier = index.id, boss = state.boss, clampedValue2 = clamp(radius, .75, 1.42), product = entry.width * .5, total = "#" + index.tint.toString(16).padStart(6, "0"), textValue = "#ffab52", textValue2 = "#70ffe6", handler = (inputValue, inputValue2, inputValue3 = 0) => entry.project(inputValue, inputValue3, inputValue2), handler2 = (inputValue, inputValue2, inputValue3, inputValue4, numericValue = 1, numericValue2 = 2) => {
			timeValue.beginPath();
			timeValue.arc(inputValue, inputValue2, inputValue3, -product4 / 4, product4 * (numericValue - .25));
			timeValue.lineWidth = numericValue2 * clampedValue2;
			timeValue.strokeStyle = inputValue4;
			timeValue.stroke();
		}, handler3 = (inputValue, inputValue2, inputValue3, inputValue4, inputValue5, numericValue) => {
			timeValue.beginPath();
			timeValue.moveTo(inputValue, inputValue2);
			timeValue.lineTo(inputValue3, inputValue4);
			timeValue.strokeStyle = inputValue5;
			timeValue.lineWidth = numericValue * clampedValue2;
			timeValue.stroke();
		};
		timeValue.save();
		timeValue.textAlign = "center";
		timeValue.textBaseline = "middle";
		timeValue.lineCap = "round";
		let computedValue = Math.min(1.3, Math.max(.8, radius)), product2 = entry.height * (entry.width < entry.height ? .154 : .169), greenChannel = index.up, chosenValue = greenChannel?.paired ? " + " + translate(bossWeaponNames[greenChannel.wing]) : "", chosenValue2 = greenChannel ? translate(index.name) + chosenValue : translate((index.ultimate ? "强袭 · " : "") + index.name);
		timeValue.font = "900 " + 16 * computedValue + "px " + fontStack;
		let computedValue2 = Math.min(entry.width * .66, Math.max((greenChannel ? 175 : 94) * computedValue, timeValue.measureText(chosenValue2).width + 31 * computedValue)), product3 = 27 * computedValue, difference = product - computedValue2 * .5 - 7, total2 = product + computedValue2 * .5 + 7, difference2 = product2 - product3 * .5, total3 = product2 + product3 * .5, createLinearGradientResult = timeValue.createLinearGradient(0, difference2, 0, total3);
		createLinearGradientResult.addColorStop(0, "#2a415c");
		createLinearGradientResult.addColorStop(.49, "#12243c");
		createLinearGradientResult.addColorStop(1, "#09172b");
		timeValue.beginPath();
		timeValue.moveTo(difference + 7, difference2);
		timeValue.lineTo(total2 - 7, difference2);
		timeValue.lineTo(total2, difference2 + 7);
		timeValue.lineTo(total2, total3 - 6);
		timeValue.lineTo(total2 - 6, total3);
		timeValue.lineTo(difference + 6, total3);
		timeValue.lineTo(difference, total3 - 6);
		timeValue.lineTo(difference, difference2 + 7);
		timeValue.closePath();
		timeValue.fillStyle = createLinearGradientResult;
		timeValue.fill();
		timeValue.strokeStyle = "#0c1421";
		timeValue.lineWidth = 3.7 * computedValue;
		timeValue.stroke();
		timeValue.strokeStyle = index.fired ? "#ff8253" : "#95b6cc";
		timeValue.lineWidth = 1.35 * computedValue;
		timeValue.stroke();
		for (let item of [difference + 8, total2 - 8]) handler2(item, product2, 1.59 * computedValue, "#93a6bf", 1, 1.53);
		timeValue.fillStyle = index.ultimate ? "#ffce78" : total;
		timeValue.fillText(chosenValue2, product, product2 - 1, computedValue2 - 12);
		let chosenValue3 = indexIdentifier === 9 && index.fired ? index.charge : 1 - clamp(collectLoot(index) / (indexIdentifier === 9 ? index.arm : index.time - (index.parts.length && !isBossA(indexIdentifier) ? .16 : .39)), 0, 1);
		if (timeValue.fillStyle = indexIdentifier === 9 && index.fired ? "#ff674f" : total, timeValue.fillRect(product - computedValue2 / 2 + 4, product2 + product3 / 2 - 2, (computedValue2 - 8) * chosenValue3, 2.7), greenChannel && greenChannel.main && indexIdentifier === 10 && !index.phase) {
			let localValue = handler(index.to, 1.82, 1.05);
			handler2(localValue.x, localValue.y, 22 * clampedValue2, "#0c273d", 1, 5);
			handler2(localValue.x, localValue.y, 22 * clampedValue2, "#ffdf79", 1, 2.2);
		}
		if (isBossC(indexIdentifier) || isBossD(indexIdentifier)) {
			let localValue = handler(index.to, indexIdentifier === 19 ? 0 : 2.15, indexIdentifier === 19 ? .04 : 1.35);
			if (count) {
				let localValue = handler(index.to, 0, .04), localValue2 = handler(boss.x, boss.d, boss.y);
				if (handler2(localValue.x, localValue.y - 23 * clampedValue2, 32 * clampedValue2, textValue2, 1, 4), isBossC(indexIdentifier)) handler3(localValue2.x, localValue2.y, localValue.x, localValue.y, total, 2);
				else {
					let localValue = handler(-6, index.front, .27), localValue2 = handler(6, index.front, .27);
					handler3(localValue.x, localValue.y, localValue2.x, localValue2.y, total, 5);
				}
			}
			handler2(localValue.x, localValue.y, 22 * clampedValue2, "#153146", 1, 5);
			handler2(localValue.x, localValue.y, 22 * clampedValue2, textValue2, .999, 2);
			index.charge > 0 && handler2(localValue.x, localValue.y, 22 * clampedValue2, "#fff395", index.charge, 4);
			isFinalBoss(index) && (timeValue.fillStyle = "#0c2542", timeValue.fillRect(localValue.x - 16 * clampedValue2, localValue.y - 42 * clampedValue2, 32 * clampedValue2, 16 * clampedValue2), timeValue.fillStyle = textValue2, timeValue.font = "900 " + 14 * clampedValue2 + "px " + fontStack, timeValue.fillText(index.phase + 1 + "/2", localValue.x, localValue.y - 34 * clampedValue2));
		} else if (isBossB(indexIdentifier) || indexIdentifier === 10) {
			let localValue = handler(state.x, 0, 2.8);
			if (index.charge > 0 && (handler2(localValue.x, localValue.y, 17 * clampedValue2, "#102033", 1, 6), handler2(localValue.x, localValue.y, 17 * clampedValue2, indexIdentifier === 10 ? textValue2 : "#ff794a", index.charge, 3.8)), count && indexIdentifier !== 10) {
				let localValue = handler(boss.x, boss.d, boss.y), localValue2 = handler(index.at, indexIdentifier === 15 ? index.front * .68 : 0, indexIdentifier === 15 ? 1.06 + Math.min(2.4, index.front * .34) : 1);
				handler3(localValue.x, localValue.y, localValue2.x, localValue2.y, total, index.fired ? 8 : 2);
				handler2(localValue2.x, localValue2.y, 14 * clampedValue2, total, 1, 4);
			}
			if (indexIdentifier === 15) {
				let localValue = handler(index.from, .01, .1);
				handler2(localValue.x, localValue.y, 18 * clampedValue2, textValue, 1, 3);
				handler3(localValue.x - 9 * clampedValue2, localValue.y, localValue.x + 9 * clampedValue2, localValue.y, textValue, 3);
				handler3(localValue.x, localValue.y - 9 * clampedValue2, localValue.x, localValue.y + 9 * clampedValue2, textValue, 3);
			}
			if (indexIdentifier === 10) {
				let localValue = handler(boss.x, boss.d, boss.y + .38), clampedValue = clamp(Math.abs(handler(boss.x + 2.7, boss.d, boss.y).x - localValue.x), 35, 82);
				handler2(localValue.x, localValue.y, clampedValue, textValue, 1, 2);
				handler2(localValue.x, localValue.y, clampedValue + 5 * clampedValue2, "#ffecbb", .999, 1);
				for (let numericValue = 0; numericValue < 12; numericValue++) {
					let computedValue = Math.sin(numericValue * product4 / 12), computedValue2 = Math.cos(numericValue * product4 / 12);
					handler3(localValue.x + clampedValue * computedValue, localValue.y + clampedValue * computedValue2, localValue.x + (clampedValue - 8 * clampedValue2) * computedValue, localValue.y + (clampedValue - 8 * clampedValue2) * computedValue2, "#ffe47e", 3);
				}
				let ratio = index.age * product4 / (index.time - .39);
				handler3(localValue.x, localValue.y, localValue.x + clampedValue * .86 * Math.sin(ratio), localValue.y - clampedValue * .86 * Math.cos(ratio), "#67330f", 6);
				handler3(localValue.x, localValue.y, localValue.x + clampedValue * .86 * Math.sin(ratio), localValue.y - clampedValue * .86 * Math.cos(ratio), "#fff5d0", 3);
			}
		}
		if (isBossA(indexIdentifier)) {
			let enemyScaleResult = enemyScale(indexIdentifier), localValue = handler(index.at - enemyScaleResult, .07), localValue2 = handler(index.at + enemyScaleResult, .07);
			for (let item of [localValue, localValue2]) {
				let chosenValue = item === localValue ? 1 : -1;
				handler3(item.x, item.y - 9 * clampedValue2, item.x, item.y + 7 * clampedValue2, textValue, 3);
				handler3(item.x, item.y + 7 * clampedValue2, item.x + chosenValue * 12 * clampedValue2, item.y + 7 * clampedValue2, textValue, 3);
			}
		}
		for (let part2 of index.parts) {
			if (part2.gone) continue;
			let enemyShootResult = enemyShoot(index, part2), spawnWaveResult = spawnWave(enemyShootResult.d, enemyShootResult.x, state.x, enemyReach(part2)), localValue = handler(enemyShootResult.x, spawnWaveResult, enemyShootResult.y), clampedValue = clamp(Math.abs(handler(enemyShootResult.x + part2.r, spawnWaveResult, enemyShootResult.y).x - localValue.x), 7 * clampedValue2, 37 * clampedValue2);
			if (count && !part2.decoy && (!isBossA(indexIdentifier) || part2.port)) {
				let difference = part2.life + part2.delay - index.age;
				indexIdentifier === 22 && index.parts.some((part) => part.index < part2.index && !part.gone && !part.port && Math.abs(part.tx - part2.tx) < .2) || helperFunction13(timeValue, entry, state, part2.tx, enemyReach(part2), difference, isEliteA(indexIdentifier) && !part2.port, !enemyActive(index, part2));
				part2.clock > 0 && helperFunction14(timeValue, entry, enemyShootResult.x, enemyShootResult.d, enemyShootResult.y, part2.r, isEliteA(indexIdentifier) ? "#ffb04b" : "#ff5431");
			}
			if (count) {
				if (isEliteA(indexIdentifier) && !part2.port) {
					timeValue.beginPath();
					timeValue.arc(localValue.x, localValue.y, clampedValue * .92, 0, product4);
					timeValue.fillStyle = "#8e341e";
					timeValue.fill();
					timeValue.strokeStyle = "#ff7124";
					timeValue.lineWidth = 3 * clampedValue2;
					timeValue.stroke();
					for (let numericValue = 0; numericValue < 3; numericValue++) {
						let total = numericValue * 2.09 + index.age * 3;
						handler3(localValue.x, localValue.y, localValue.x + clampedValue * .8 * Math.cos(total), localValue.y + clampedValue * .8 * Math.sin(total), "#ffbb4b", 2);
					}
				} else (part2.decoy || !chosenHelper36(timeValue, indexIdentifier === 5 || indexIdentifier === 22 ? 8 : 9, localValue.x, localValue.y, clampedValue * 3.15, Math.PI - Math.atan(enemyShootResult.vx))) && (timeValue.fillStyle = part2.decoy ? "#7888aa" : total, timeValue.beginPath(), timeValue.moveTo(localValue.x, localValue.y - clampedValue), timeValue.lineTo(localValue.x + clampedValue, localValue.y), timeValue.lineTo(localValue.x, localValue.y + clampedValue), timeValue.lineTo(localValue.x - clampedValue, localValue.y), timeValue.fill());
				handler2(localValue.x, localValue.y, clampedValue + 2, part2.decoy ? "#67718e" : "#fff2b1", 1, 2);
			}
			if (!part2.decoy && part2.hp > 0 && part2.d >= 1) {
				let fallbackValue = Math.abs(state.x - part2.x) <= 1.35 && index.age >= (indexIdentifier === 4 || indexIdentifier === 12 ? .73 : .46), chosenValue = fallbackValue ? textValue2 : "#ffe680", total = clampedValue + 5 * clampedValue2;
				for (let numericValue = 0; numericValue < 4; numericValue++) timeValue.beginPath(), timeValue.arc(localValue.x, localValue.y, total, numericValue * product4 / 4 + .29, numericValue * product4 / 4 + 1.26), timeValue.lineWidth = 4.2 * clampedValue2, timeValue.strokeStyle = "#122034", timeValue.stroke(), timeValue.lineWidth = 2.2 * clampedValue2, timeValue.strokeStyle = chosenValue, timeValue.stroke();
				if (part2.hp > 1) for (let item of [-1, 1]) timeValue.fillStyle = chosenValue, timeValue.fillRect(localValue.x + item * 4 * clampedValue2 - 3 * clampedValue2, localValue.y + total, 6 * clampedValue2, 3 * clampedValue2);
			}
		}
		timeValue.restore();
	}
	function chosenHelper42(timeValue, entry, numericValue) {
		let safe = timeValue.safe, difference = safe - numericValue;
		return timeValue.tracking ? "先引开，等锁定" : !entry.locked && entry.kind === "S" ? entry.to > 0 ? "跟随缺口 →" : "← 跟随缺口" : !entry.locked && entry.kind === "F" ? "两边择一" : starCollectible(timeValue) ? timeValue.star < numericValue ? "← 先碰金星" : "先碰金星 →" : timeValue.spots.some((spot) => Math.abs(spot - numericValue) < timeValue.radius) ? difference > 0 ? "向右躲 →" : "← 向左躲" : timeValue.star !== undefined && !timeValue.touched ? "留意追击" : entry.open ? "护幕已破 · 集火" : Math.abs(difference) >= 1.03 ? difference > 0 ? "对准绿标 →" : "← 对准绿标" : (entry.kind === "C" ? "拆炮" : "破幕") + " " + Math.floor(entry.progress * 100) + "%";
	}
	function helperFunction18(timeValue, entry, state, index, radius) {
		let safe = state.safe, clampedValue = clamp(radius, .71, 1.33);
		if (timeValue.save(), timeValue.lineCap = "round", state.tracking || starCollectible(state)) {
			timeValue.restore();
			return;
		}
		let handler = (lengthValue) => {
			let projectResult = entry.project(lengthValue, .08, 3.32);
			timeValue.save();
			timeValue.translate(projectResult.x, projectResult.y);
			timeValue.scale(clampedValue, clampedValue);
			let numericValue = 23, product = -Math.PI * .5;
			if (timeValue.beginPath(), timeValue.arc(0, 0, numericValue, 0, Math.PI * 2), timeValue.lineWidth = 6, timeValue.strokeStyle = "#072746e6", timeValue.stroke(), timeValue.lineWidth = 2, timeValue.strokeStyle = "#68ffe1", timeValue.stroke(), index.progress > 0 && (timeValue.beginPath(), timeValue.arc(0, 0, numericValue, product, product + Math.PI * 2 * index.progress), timeValue.lineWidth = 5, timeValue.strokeStyle = index.open ? "#94ff8d" : "#ffdf68", timeValue.stroke()), index.kind === "C" || index.open) {
				if (timeValue.fillStyle = index.open ? "#005948" : "#102a45", timeValue.beginPath(), timeValue.arc(0, 0, numericValue - 4, 0, Math.PI * 2), timeValue.fill(), timeValue.lineWidth = 3.5, timeValue.strokeStyle = index.open ? "#a1ffac" : "#7ffff0", timeValue.beginPath(), index.open) timeValue.moveTo(-9, 0), timeValue.lineTo(-2, 7), timeValue.lineTo(10, -8);
				else {
					timeValue.arc(0, 0, 8, 0, Math.PI * 2);
					for (let numericValue = 0; numericValue < 4; numericValue++) timeValue.moveTo(0, 6), timeValue.lineTo(0, 14), timeValue.rotate(Math.PI / 2);
				}
				timeValue.stroke();
			}
			timeValue.restore();
		};
		handler(safe);
		index.kind === "F" && !index.locked && handler(-safe);
		timeValue.restore();
	}
	var product2 = 2 * Math.PI, { cos: math28, sin: math29, min: math30, max: math31 } = Math;
	function drawArrow(arrow, arrow2, arrow3, arrow4, arrow5, arrow6, arrow7) {
		let arrowRatio = arrow6 / math31(.1, Math.hypot(arrow4, arrow5)), arrowProduct = -arrow5 * arrowRatio, arrowProduct2 = arrow4 * arrowRatio;
		arrow.beginPath();
		arrow.moveTo(arrow2, arrow3);
		arrow.lineTo(arrow2 + arrow4 * .29 + arrowProduct, arrow3 + arrow5 * .29 + arrowProduct2);
		arrow.lineTo(arrow2 + arrow4, arrow3 + arrow5);
		arrow.lineTo(arrow2 + arrow4 * .33 - arrowProduct, arrow3 + arrow5 * .33 - arrowProduct2);
		arrow.closePath();
		arrow.fillStyle = arrow7;
		arrow.fill();
	}
	function helperFunction19(timeValue, entry, state, numericValue2, numericValue) {
		timeValue.save();
		timeValue.translate(entry, state);
		timeValue.rotate(numericValue * 1.58);
		for (let numericValue = 0; numericValue < 12; numericValue++) timeValue.rotate(product2 / 12), drawArrow(timeValue, 0, numericValue2 * .79, 0, numericValue2 * (numericValue % 3 ? .44 : .96), numericValue2 * .089, "#ffb127"), drawArrow(timeValue, 0, numericValue2 * .84, 0, numericValue2 * (numericValue % 3 ? .29 : .8), numericValue2 * .04, "#fff9d8"), timeValue.beginPath(), timeValue.arc(0, 0, numericValue2 * .71, .03, .47), timeValue.strokeStyle = "#ffffdf", timeValue.lineWidth = numericValue2 * .067, timeValue.stroke();
		timeValue.restore();
	}
	function helperFunction20(timeValue, entry, state, numericValue, numericValue2) {
		let purist = entry.purist, projectResult = state.project(purist.from, 1.67, .85), projectResult2 = state.project(purist.aim, 1.22, purist.depth), projectResult3 = state.project(purist.aim, 1.22, math31(entry.engagement + 1.72, purist.depth)), ratio = numericValue / .61, factor = math30(1, (1 - ratio) * 2.4), product = numericValue2 * (32 + 18 * ratio);
		timeValue.globalAlpha = factor;
		timeValue.lineCap = "round";
		let createRadialGradientResult = timeValue.createRadialGradient(projectResult.x, projectResult.y, 0, projectResult.x, projectResult.y, 2.6 * product);
		createRadialGradientResult.addColorStop(0, "#fff6bcb8");
		createRadialGradientResult.addColorStop(.35, "#ffae367d");
		createRadialGradientResult.addColorStop(1, "#ff8f0000");
		timeValue.fillStyle = createRadialGradientResult;
		timeValue.fillRect(projectResult.x - 2.6 * product, projectResult.y - 2.6 * product, product * 5.2, product * 5.2);
		for (let [item, item2] of [
			[31, "#ff5d002d"],
			[15, "#ffa521bb"],
			[7, "#ffe47f"],
			[3, "#ffffff"]
		]) timeValue.beginPath(), timeValue.moveTo(projectResult.x, projectResult.y), timeValue.lineTo(projectResult2.x, projectResult2.y), timeValue.lineTo(projectResult3.x, projectResult3.y), timeValue.strokeStyle = item2, timeValue.lineWidth = item * numericValue2 * (1 - .61 * ratio), timeValue.stroke();
		helperFunction19(timeValue, projectResult.x, projectResult.y, product, numericValue);
		helperFunction19(timeValue, projectResult2.x, projectResult2.y, numericValue2 * (12 + 21 * ratio), -numericValue);
		for (let numericValue = 0; numericValue < 18; numericValue++) {
			let total = numericValue * product2 / 18 + ratio * .34, product = (10 + ratio * (34 + numericValue % 5 * 14)) * numericValue2;
			drawArrow(timeValue, projectResult2.x + math28(total) * product, projectResult2.y + math29(total) * product, math28(total) * numericValue2 * 14, math29(total) * numericValue2 * 14, 1.7 * numericValue2, numericValue % 2 ? "#ff9b17" : "#fff5af");
		}
		for (let item of [-1, 1]) {
			let total = projectResult.x + item * product * 1.55, difference = projectResult.y - product * .84;
			drawArrow(timeValue, total, difference, -item * product * .49, -product * 1.56, product * .23, "#ff7a0c");
			drawArrow(timeValue, total, difference, -item * product * .49, -product * 1.56, product * .123, "#fff7b4");
			let computedValue = (1 - ratio) ** 2;
			timeValue.beginPath();
			timeValue.moveTo(total, difference);
			timeValue.quadraticCurveTo(total + item * 46 * numericValue2 * computedValue, (difference + projectResult2.y) * .5, projectResult2.x, projectResult2.y);
			timeValue.lineWidth = numericValue2 * 3.6;
			timeValue.strokeStyle = "#ffea7b";
			timeValue.stroke();
		}
	}
	function helperFunction25(timeValue, entry, state, numericValue2, numericValue3) {
		let ratio = numericValue2 / numericValue4, projectResult = state.project(entry.x, 1.12, .1), options = math30(1, .4 + numericValue2 * 4.2), lengthValue = math30(1, (1 - ratio) * 5), product3 = math30(168 * numericValue3, state.width * .3) * options;
		timeValue.globalAlpha = lengthValue * (.8 - .32 * ratio);
		for (let item of [-1, 1]) for (let numericValue = 0; numericValue < 6; numericValue++) {
			let total = projectResult.x + item * (12 + 4 * numericValue) * numericValue3, total2 = projectResult.y + numericValue3 * (3 + numericValue * 3), product = item * product3 * (1 - .104 * numericValue), product2 = -product3 * (.68 - numericValue * .102 + .07 * math28(6 * ratio));
			drawArrow(timeValue, total, total2, product, product2, numericValue3 * 8.5, numericValue % 2 ? "#478fff" : "#00dfec");
			drawArrow(timeValue, total, total2, product, product2, numericValue3 * 4.9, "#a4ffff");
			drawArrow(timeValue, total, total2, product, product2, numericValue3 * 1.62, "white");
		}
		for (let numericValue = 1; numericValue < entry.men; numericValue++) {
			let squad = entry.squads[numericValue], projectResult = state.project(squad.x, .16, -squad.z), projectResult2 = state.project(squad.x, 1.46, -squad.z);
			timeValue.globalAlpha = .78 * lengthValue;
			timeValue.strokeStyle = numericValue % 2 ? "#9dffff" : "#38f8ff";
			timeValue.lineWidth = 1.72 * numericValue3;
			timeValue.beginPath();
			timeValue.ellipse(projectResult.x, projectResult.y, numericValue3 * 12 * options, numericValue3 * 4 * options, 0, 0, product2);
			timeValue.stroke();
			let clampedValue = clamp((numericValue2 - .026 * (numericValue % 7)) / .49, 0, 1);
			clampedValue > 0 && clampedValue < 1 && (timeValue.globalAlpha = math29(clampedValue * Math.PI), drawArrow(timeValue, projectResult2.x, projectResult2.y - clampedValue * 49 * numericValue3, 0, -28 * numericValue3, 2.16 * numericValue3, "#cefaff"));
		}
	}
	function negatedFlagHelper(timeValue, entry, state, index, radius, count) {
		let purist = state.purist, active = purist.active;
		if (!state.live || count || state.chest) return false;
		let difference = state.elapsed - purist.fired, difference2 = state.elapsed - purist.unlocked, difference3 = state.elapsed - purist.lost, fallbackValue = active && radius && difference >= 0 && difference < (active === "gun" ? .61 : numericValue4), chosenValue7 = active && state.revision >= 791 ? dataObject11[active] : "", chosenValue8 = chosenValue7 ? 2.86 : active ? 1.94 : 1.48, chosenValue = active ? difference2 >= 0 && difference2 < chosenValue8 : difference3 >= 0 && difference3 < chosenValue8;
		if (!fallbackValue && !chosenValue) return false;
		if (timeValue.save(), fallbackValue && (active === "gun" ? helperFunction20(timeValue, state, entry, difference, index) : helperFunction25(timeValue, state, entry, difference, index)), chosenValue) {
			let chosenValue = active ? difference2 : difference3, chosenValue2 = active === "gun" ? "#ffd06c" : active ? "#7cffff" : "#ffc08a", fallbackValue = !!chosenValue7 && entry.width >= entry.height * 1.28, greenChannel = math30(math31(.77, index), entry.width / 369, entry.height / 504, fallbackValue ? entry.width / 918 : 1.32), chosenValue3 = chosenValue7 ? 164 : 145, chosenValue4 = chosenValue7 ? 47 : active ? 32 : 19, chosenValue5 = entry.height < 655 ? 79 : 87, chosenValue6 = fallbackValue ? math31(entry.height * .27, 76 + chosenValue4 * greenChannel) : chosenValue7 ? math31(chosenValue5 + chosenValue4 * greenChannel, entry.height * .166) : entry.height * (entry.width < entry.height ? .254 : .224);
			timeValue.translate(entry.width * (fallbackValue ? .217 : .5), chosenValue6);
			timeValue.scale(greenChannel, greenChannel);
			timeValue.globalAlpha = radius ? math30(1, .4 + chosenValue * 6, (chosenValue8 - chosenValue) * 5) : 1;
			timeValue.beginPath();
			timeValue.moveTo(-chosenValue3 - 11, -chosenValue4);
			timeValue.lineTo(chosenValue3 + 11, -chosenValue4);
			timeValue.lineTo(chosenValue3 - 12, chosenValue4);
			timeValue.lineTo(-chosenValue3 + 12, chosenValue4);
			timeValue.closePath();
			let createLinearGradientResult = timeValue.createLinearGradient(-chosenValue3, 0, chosenValue3, 0);
			createLinearGradientResult.addColorStop(0, active === "gun" ? "#5a2c0ddd" : "#064a65df");
			createLinearGradientResult.addColorStop(.52, "#041124fa");
			createLinearGradientResult.addColorStop(1, "#101b33ee");
			timeValue.fillStyle = createLinearGradientResult;
			timeValue.fill();
			timeValue.lineWidth = 1.4;
			timeValue.strokeStyle = chosenValue2;
			timeValue.stroke();
			for (let item of [-1, 1]) drawArrow(timeValue, item * (chosenValue3 - 22), 0, item * 46, -5, 3, chosenValue2), drawArrow(timeValue, item * 118, chosenValue4, item * -118, 0, 1.8, chosenValue2);
			timeValue.textAlign = "center";
			timeValue.textBaseline = "middle";
			timeValue.font = "900 17px " + fontStack;
			timeValue.fillStyle = chosenValue2;
			timeValue.fillText(translate(active ? "纯粹主义者" : "纯粹主义者已失效"), 0, chosenValue7 ? -25 : active ? -13 : 0, 219);
			active && (timeValue.font = "1000 24px " + fontStack, timeValue.fillStyle = "white", timeValue.fillText(translate(dataObject9[active]), 0, chosenValue7 ? 0 : 11, 222));
			chosenValue7 && (timeValue.font = "800 16px " + fontStack, timeValue.fillStyle = chosenValue2, timeValue.fillText(translate(chosenValue7), 0, 26, 279));
		}
		return timeValue.restore(), !!chosenValue;
	}
	var { sin: math32, cos: math33, PI: math34, min: math35, max: math36, abs: math37 } = Math;
	function helperFunction26(timeValue, entry, numericValue) {
		timeValue.strokeStyle = "#041932";
		timeValue.lineWidth = numericValue * 1.9;
		timeValue.stroke();
		timeValue.strokeStyle = entry;
		timeValue.lineWidth = numericValue;
		timeValue.stroke();
	}
	function helperFunction27(timeValue, numericValue, numericValue2, numericValue3) {
		timeValue.moveTo(numericValue - numericValue3, numericValue2 + numericValue3 * .31);
		timeValue.lineTo(numericValue, numericValue2 - numericValue3 * .37);
		timeValue.lineTo(numericValue + numericValue3, numericValue2 + numericValue3 * .31);
	}
	function helperFunction28(timeValue, entry, state, numericValue2, numericValue, numericValue3, alphaValue) {
		if (!state.soldiers || numericValue2 < 0 || numericValue2 >= 1) return;
		let conditionFlag = numericValue > 0, conditionFlag2 = numericValue > 1, chosenValue = conditionFlag2 ? .405 : .62, chosenValue2 = conditionFlag ? "#ffda47" : "#69fff7", total = entry.project(state.x, .06, 0).y + 18 * numericValue3;
		timeValue.beginPath();
		for (let numericValue = 1; numericValue < state.men; numericValue++) {
			let squad = state.squads[numericValue], difference = numericValue2 - (numericValue - 1) * .008, ratio = (conditionFlag2 && difference >= chosenValue ? difference - chosenValue : difference) / chosenValue;
			if (ratio <= 0 || ratio >= 1) continue;
			let projectResult = entry.project(squad.x, 1.38 + .54 * ratio, -squad.z);
			if (projectResult.y < total || projectResult.x < 0 || projectResult.x > innerWidth || projectResult.y > innerHeight * .82) continue;
			let product = math35(10 * numericValue3, innerWidth * .017) * math32(math34 * ratio) ** .52;
			helperFunction27(timeValue, projectResult.x, projectResult.y, product);
			conditionFlag && helperFunction27(timeValue, projectResult.x, projectResult.y - product * .84, product);
		}
		if (timeValue.globalAlpha = math35(1, alphaValue) * math35(1, numericValue2 * 13, (1 - numericValue2) * 8), helperFunction26(timeValue, chosenValue2, numericValue3 * (conditionFlag ? 3.85 : 3.1)), !conditionFlag || state.soldiers < 4) return;
		let product = numericValue3 * (conditionFlag2 ? 1.16 : 1) * math35(1, numericValue2 * 6, (1 - numericValue2) * 6), projectResult = entry.project((state.squads[1].x + state.squads[math35(8, state.soldiers)].x) * .5, .18, -3.84), total2 = math37(projectResult.x - entry.project(state.squads[1].x, .18, -3.84).x) + 23 * numericValue3;
		for (let computedValue = -1; computedValue <= 1; computedValue += 2) {
			let localValue = math36(16 * numericValue3, math35(innerWidth - 16 * numericValue3, projectResult.x + computedValue * total2));
			timeValue.save();
			timeValue.translate(localValue, math36(total + 18 * numericValue3, projectResult.y - 21 * numericValue3 - numericValue2 * 17 * numericValue3));
			timeValue.scale(product, product);
			timeValue.fillStyle = "#ffb222";
			timeValue.beginPath();
			timeValue.moveTo(-15, -15);
			timeValue.lineTo(15, -15);
			timeValue.lineTo(13, 7);
			timeValue.lineTo(0, 20);
			timeValue.lineTo(-13, 7);
			timeValue.closePath();
			timeValue.fill();
			helperFunction26(timeValue, "#fff4a4", 2.1);
			timeValue.fillStyle = "#301900";
			timeValue.font = "1000 17px Bahnschrift,Arial,sans-serif";
			timeValue.textAlign = "center";
			timeValue.textBaseline = "middle";
			timeValue.fillText("+" + numericValue, 0, 0, 26);
			timeValue.restore();
		}
	}
	function helperFunction29(timeValue, entry, state, numericValue2, radius, numericValue, alphaValue) {
		if (numericValue2 < 0 || numericValue2 >= 1) return;
		let pulseField = state.pulseField, fallbackValue = pulseField === "armor" || state.pulseType === "mech", chosenValue2 = fallbackValue ? "mech" : state.pulseType, conditionFlag = pulseField === "ammo", difference = 1 - (1 - numericValue2) ** 3, product3 = numericValue * (.65 + .35 * math35(1, numericValue2 * 6)), product = math35(1, alphaValue) * math35(1, numericValue2 * 9, (1 - numericValue2) * 3.3), projectResult2 = entry.project(state.x, 0, 0);
		if (timeValue.globalAlpha = product, timeValue.beginPath(), chosenValue2 === "gun") {
			let projectResult = entry.project(state.x + .38, 1.58, 5.95);
			projectResult.y = math35(projectResult.y, entry.project(state.x, state.mech ? 3.88 : 3.31, 0).y - 42 * numericValue);
			let product = numericValue * (21 + difference * 13);
			if (conditionFlag) for (let computedValue = -1; computedValue <= 1; computedValue++) {
				let total = projectResult.x + computedValue * product * .76, total2 = projectResult.y + math37(computedValue) * 8 * product3 + (1 - difference) * 15 * product3;
				timeValue.moveTo(total - 3 * product3, total2 - 5 * product3);
				timeValue.lineTo(total, total2 - 13 * product3);
				timeValue.lineTo(total + 3 * product3, total2 - 5 * product3);
				timeValue.lineTo(total + 3 * product3, total2 + 6 * product3);
				timeValue.lineTo(total - 3 * product3, total2 + 6 * product3);
				timeValue.closePath();
				timeValue.moveTo(total, total2 + 12 * product3);
				timeValue.lineTo(total, total2 + 22 * product3);
			}
			else {
				for (let numericValue = 0; numericValue < 4; numericValue++) {
					let total = numericValue * math34 * .5 + difference * 1.64;
					timeValue.moveTo(projectResult.x + math33(total) * product, projectResult.y + math32(total) * product);
					timeValue.arc(projectResult.x, projectResult.y, product, total, total + .75);
				}
				for (let numericValue = 0; numericValue < 2; numericValue++) helperFunction27(timeValue, projectResult.x, projectResult.y + (numericValue * 12 - 6) * product3, 14 * product3);
			}
		} else if (chosenValue2 === "pet") {
			let petPositionResult = state.petPosition(!!state.pulseItem && state.pulseItem !== state.load.pet, state.pulseItem), projectResult = entry.project(petPositionResult.x, petPositionResult.y + .6, petPositionResult.d), product = (40 + difference * 13) * numericValue;
			for (let numericValue = 0; numericValue < 6; numericValue++) {
				let total = numericValue * math34 / 3 + numericValue2 * 2.5;
				timeValue.moveTo(projectResult.x + math33(total) * product, projectResult.y + math32(total) * product);
				timeValue.lineTo(projectResult.x + math33(total + .09) * (product + 8 * product3), projectResult.y + math32(total + .09) * (product + 8 * product3));
				timeValue.lineTo(projectResult.x + math33(total + .2) * product, projectResult.y + math32(total + .2) * product);
				timeValue.arc(projectResult.x, projectResult.y, product, total + .2, total + .62);
			}
		} else {
			let chosenValue = chosenValue2 === "support" ? 2.4 : 1.38, projectResult = entry.project(state.x, chosenValue, chosenValue2 === "support" ? 5 + difference * 6 : 0), vCoord = math36(42 * product3, math37(entry.project(state.x + 1.78, chosenValue, 0).x - projectResult2.x));
			for (let computedValue = -1; computedValue <= 1; computedValue += 2) {
				let total = projectResult.x + computedValue * (vCoord + (1 - difference) * 24 * product3), yCoord = projectResult.y;
				if (fallbackValue) timeValue.moveTo(total - computedValue * 10 * product3, yCoord - 24 * product3), timeValue.lineTo(total, yCoord - 17 * product3), timeValue.lineTo(total, yCoord + 12 * product3), timeValue.lineTo(total - computedValue * 9 * product3, yCoord + 20 * product3), timeValue.moveTo(total + computedValue * 7 * product3, yCoord - 9 * product3), timeValue.lineTo(total + computedValue * 7 * product3, yCoord + 6 * product3);
				else if (chosenValue2 === "support") for (let numericValue = 0; numericValue < 3; numericValue++) helperFunction27(timeValue, total - computedValue * 16 * product3, yCoord + numericValue * 10 * product3, 11 * product3);
				else if (chosenValue2 === "life") {
					let difference = yCoord - numericValue2 * 29 * product3;
					timeValue.moveTo(total - 9 * product3, difference);
					timeValue.lineTo(total + 9 * product3, difference);
					timeValue.moveTo(total, difference - 9 * product3);
					timeValue.lineTo(total, difference + 9 * product3);
				} else for (let numericValue = 0; numericValue < 3; numericValue++) {
					let product = computedValue * (numericValue2 * 4.8 + numericValue * math34 * 2 / 3), product2 = 19 * product3;
					timeValue.moveTo(total + math33(product) * product2, yCoord + math32(product) * product2);
					timeValue.arc(total, yCoord, product2, product, product + 1.28);
				}
			}
		}
		helperFunction26(timeValue, radius, (chosenValue2 === "life" ? 6 : 4.2) * product3);
	}
	var { max: math38, min: math39, abs: math40, sin: math41, cos: math42, PI: math43 } = Math, handler25 = (timeValue) => timeValue.k === "loss" && timeValue.text.startsWith("−"), handler26 = (timeValue) => timeValue.k === "loot" && timeValue.text !== "击破奖励";
	function helperFunction30(timeValue, entry) {
		if (handler25(timeValue)) return {
			style: "hurt",
			text: (timeValue.caption || "受击") + "　" + timeValue.text + (timeValue.text.includes("破甲") ? "" : " 生命"),
			priority: 6,
			life: 1.1
		};
		if (timeValue.k === "guard" && timeValue.text === "护甲抵挡") return {
			style: "block",
			text: "护甲格挡　剩余 " + entry.armor + " 层",
			priority: 5,
			life: .75
		};
		if (handler26(timeValue)) return {
			style: "loot",
			text: timeValue.text === "星核反攻" ? "★ 星核反攻　×" + entry.coreCount : "补给　" + timeValue.text,
			priority: 4,
			life: 1.08
		};
		if (timeValue.k === "guard" && timeValue.text === "精准补给") return {
			style: "block",
			text: "精准补给 · 回血补甲",
			priority: 4,
			life: .88
		};
		if (timeValue.k === "growth") {
			if (timeValue.caption) return {
				style: timeValue.peak ? "rise" : "growth",
				text: (timeValue.peak ? "✦ " : "↑ ") + timeValue.caption,
				priority: timeValue.peak ? 4 : 3,
				life: timeValue.peak ? 1.38 : 1.04
			};
			if (timeValue.text === "squadRank") return {
				style: "rise",
				text: "晋阶　全军 " + entry.armyRank + " 阶",
				priority: 2,
				life: .94
			};
		}
		if (timeValue.k === "loss") return {
			style: "hurt",
			text: "未逆转　" + timeValue.text,
			priority: 3,
			life: .94
		};
		if (timeValue.k === "repair") return {
			style: "growth",
			text: "红门逆转",
			priority: 2,
			life: .68
		};
		if (timeValue.k === "rank") return {
			style: "rise",
			text: timeValue.text,
			priority: 2,
			life: .81
		};
	}
	var GameClass26 = class {
		constructor(entry) {
			this.strip = entry;
			this.marks = [];
			this.nextMark = 0;
			this.clock = 0;
			this.until = 0;
			this.stats = "";
			this.grabbedAt = 0;
			this.seenSkills = new Set();
			this.nextSkill = 0;
			this.lastNotice = 0;
			this.shockUntil = 0;
			this.shield = false;
			this.promote = 0;
			this.tint = "";
			this.lineUntil = 0;
			this.rise = 0;
			this.deferUntil = 0;
		}
		reset() {
			this.marks.length = 0;
			this.nextMark = this.clock = this.until = this.shockUntil = this.promote = this.lineUntil = this.deferUntil = 0;
			this.focus = this.loot = undefined;
			this.seenSkills.clear();
			this.nextSkill = this.lastNotice = 0;
			this.strip.removeAttribute("data-cue");
			this.strip.textContent = this.stats;
		}
		setStats(stats, stats2 = "") {
			stats2 && this.seenSkills.add(stats2);
			this.stats = stats;
			!this.focus && this.strip.textContent !== stats && (this.strip.textContent = stats);
		}
		skill(skill, skill2) {
			let { notice: powers, noticeUntil: powers2, noticeColor: powers3 } = skill.powers;
			this.focus?.style === "skill" && (skill2 || skill.end || skill.clearedRound || skill.rail.on) && (this.until = 0);
			powers2 !== this.lastNotice && (this.lastNotice = powers2, !(!powers || powers2 <= skill.t || this.focus || skill2 || skill.end || skill.clearedRound || skill.rail.on || this.clock < this.nextSkill || this.seenSkills.has(powers)) && (this.seenSkills.add(powers), this.nextSkill = this.clock + 12, this.focus = {
				text: powers,
				priority: 0,
				style: "skill",
				life: 1.05
			}, this.until = this.clock + this.focus.life, this.strip.style.setProperty("--skillTone", powers3), this.strip.dataset.cue = "skill", this.strip.textContent = translate(powers)));
		}
		take(take, take2) {
			let clock = this.clock;
			if (take.k === "hit" || take.k === "frag" || take.k === "crack") {
				if (take.d < 1.7 || take.d > 29 || take.k === "frag" && take.n > 3) return;
				let mark = this.marks[this.marks.length - 1];
				if (take.k === "frag" && mark && clock - mark.start < .068 && math40(take.x - mark.x) < .3 && math40(take.d - mark.d) < .95) {
					mark.kill = true;
					mark.heavy = take.n > 1.3;
					return;
				}
				if (clock < this.nextMark && take.n < 1.4 && !take.critical && take.k !== "crack" || this.marks.length >= 4) return;
				this.nextMark = clock + .072;
				this.marks.push({
					x: take.x,
					y: take.y,
					d: take.d,
					start: clock,
					kill: take.k === "frag",
					heavy: take.n > 1.3,
					critical: !!take.critical,
					glass: take.surface === "glass" || take.k === "crack"
				});
				return;
			}
			let radius = helperFunction30(take, take2);
			radius && ((handler25(take) || radius.style === "block") && (this.shield = radius.style === "block", this.shockUntil = clock + .31), handler26(take) && (this.loot = take, this.grabbedAt = clock), take.k === "growth" && (take.caption && (this.promote = 0, this.lineUntil = 0, this.deferUntil = clock + 3.5), take.caption && take2.pulseType === "troop" ? (this.rise = take2.pulseRise, this.lineUntil = clock + 1.05) : !take.caption && take.text === "squadRank" && this.lineUntil <= clock && clock >= this.promote ? (this.rise = take.n, this.lineUntil = clock + 1.05) : take.caption && (this.tint = "#" + take.color.toString(16).padStart(6, "0"), this.promote = clock + .9)), !(this.focus && this.focus.priority > radius.priority && this.until - clock > .25) && (this.focus = radius, this.until = clock + radius.life, this.strip.dataset.cue = radius.style, this.strip.textContent = translate(radius.text)));
		}
		draw(draw, size, draw2, draw3, draw4, draw5, draw6) {
			this.clock += draw3;
			let clock = this.clock;
			this.skill(draw2, draw6);
			this.focus && clock >= this.until && (this.focus = undefined, this.strip.removeAttribute("data-cue"), this.strip.textContent = this.stats);
			this.loot && clock - this.grabbedAt > .54 && (this.loot = undefined);
			let drawConstantValue = 0;
			for (let mark of this.marks) clock - mark.start < .178 && (this.marks[drawConstantValue++] = mark);
			if (this.marks.length = drawConstantValue, !draw5 || !this.marks.length && !this.loot && clock >= this.shockUntil && clock >= this.promote && clock >= this.lineUntil) return false;
			let drawFallbackValue = size.width || innerWidth, drawFallbackValue2 = size.height || innerHeight;
			if (draw.save(), draw.lineCap = "round", draw.lineJoin = "round", clock < this.shockUntil) {
				let drawRatio = (this.shockUntil - clock) / .31, drawProduct = math39(drawFallbackValue * .104, 83 * draw4) * (1.35 - .53 * drawRatio), drawChosenValue2 = this.shield ? "#70e7ff" : "#ff3d29";
				draw.globalAlpha = math39(.94, draw5 * drawRatio);
				for (let drawItem of [-1, 1]) {
					let drawChosenValue = drawItem < 0 ? drawFallbackValue : 0, createLinearGradientResult = draw.createLinearGradient(drawChosenValue, 0, drawChosenValue + drawProduct * drawItem, 0);
					createLinearGradientResult.addColorStop(0, drawChosenValue2);
					createLinearGradientResult.addColorStop(1, drawChosenValue2 + "00");
					draw.fillStyle = createLinearGradientResult;
					draw.fillRect(drawChosenValue, 0, drawItem * drawProduct, drawFallbackValue2);
					draw.strokeStyle = this.shield ? "#e8ffff" : "#ffc59a";
					draw.lineWidth = draw4 * 4;
					draw.beginPath();
					draw.moveTo(drawChosenValue, drawFallbackValue2 * .37);
					draw.lineTo(drawChosenValue + drawItem * drawProduct * .35, drawFallbackValue2 * .49);
					draw.lineTo(drawChosenValue + drawItem * drawProduct * .35, drawFallbackValue2 * .57);
					draw.lineTo(drawChosenValue, drawFallbackValue2 * .66);
					draw.stroke();
				}
			}
			if (draw6) return clock < this.deferUntil && (this.lineUntil - clock > .87 && (this.lineUntil = clock + 1.05), this.promote - clock > .72 && (this.promote = clock + .9)), draw.restore(), clock < this.shockUntil;
			let projectResult2 = size.project(draw2.x, draw2.mech ? 1.48 : 1.08, 0), drawProduct = clamp(math40(size.project(draw2.x + 1.04, 0, 0).x - projectResult2.x), 22, 100) * (draw2.mech ? 1.46 : 1.09), drawHandler = (draw, draw2) => math40(projectResult2.x - draw) < drawProduct * 1.24 && math40(projectResult2.y - draw2) < drawProduct * 1.75;
			for (let mark of this.marks) {
				if (draw2.gate && mark.d > draw2.gate.d - 2.3) continue;
				let drawRatio = (clock - mark.start) / .178, projectResult = size.project(mark.x, mark.y, mark.d);
				if (projectResult.y < drawFallbackValue2 * .17 || projectResult.y > drawFallbackValue2 * .8 || drawHandler(projectResult.x, projectResult.y)) continue;
				let drawProduct2 = draw4 * (mark.heavy ? 23 : mark.critical ? 19 : mark.kill ? 16 : 11) * (1.1 + math39(.32, drawRatio)), drawProduct = drawProduct2 * (mark.kill ? .18 : .42);
				draw.globalAlpha = clamp(draw5 * (1 - drawRatio * drawRatio), 0, 1);
				draw.beginPath();
				for (let drawItem2 of [-1, 1]) for (let drawItem of [-1, 1]) draw.moveTo(projectResult.x + drawItem2 * drawProduct, projectResult.y + drawItem * drawProduct), draw.lineTo(projectResult.x + drawItem2 * drawProduct2 * .78, projectResult.y + drawItem * drawProduct2 * .78);
				if (draw.strokeStyle = "#061524", draw.lineWidth = draw4 * 5.6, draw.stroke(), draw.strokeStyle = mark.glass ? "#84faff" : mark.critical ? "#ffed66" : mark.kill ? "#ffbc4b" : "#fff", draw.lineWidth = draw4 * 2.78, draw.stroke(), mark.critical || mark.glass) {
					draw.beginPath();
					for (let drawNumericValue = 0; drawNumericValue < 4; drawNumericValue++) {
						let drawTotal = drawNumericValue * math43 * .5 + .11 + drawRatio * .35, drawProduct = drawProduct2 * (.61 + drawRatio * .53);
						draw.moveTo(projectResult.x + drawProduct * math42(drawTotal), projectResult.y + drawProduct * math41(drawTotal));
						draw.arc(projectResult.x, projectResult.y, drawProduct, drawTotal, drawTotal + .84);
					}
					draw.lineWidth = draw4 * 1.55;
					draw.stroke();
				}
				mark.kill && (draw.fillStyle = "#fff5dd", draw.fillRect(projectResult.x - draw4 * 2.1, projectResult.y - draw4 * 2.1, draw4 * 4.2, draw4 * 4.2));
			}
			if (this.loot) {
				let loot = this.loot, drawRatio = (clock - this.grabbedAt) / .54, projectResult = size.project(loot.x, math38(.7, loot.y), loot.d), drawChosenValue = projectResult.x < projectResult2.x ? -1 : 1, drawChosenValue2 = loot.d < 2 ? {
					x: projectResult2.x + drawChosenValue * drawProduct * 2.38,
					y: projectResult2.y - drawProduct * 1.82
				} : projectResult, drawTotal2 = projectResult2.x + drawChosenValue * drawProduct * 1.31;
				for (let drawNumericValue = 0; drawNumericValue < 3; drawNumericValue++) {
					let clampedValue = clamp((drawRatio - .077 * drawNumericValue) * 1.22, 0, 1);
					if (clampedValue <= 0 || clampedValue >= 1) continue;
					let drawTotal = drawChosenValue2.x + (drawTotal2 - drawChosenValue2.x) * clampedValue + math41(clampedValue * math43) * (drawNumericValue - 1) * draw4 * 23, drawDifference = drawChosenValue2.y + (projectResult2.y - drawChosenValue2.y) * clampedValue - math41(math43 * clampedValue) * (35 + 12 * drawNumericValue) * draw4;
					if (drawHandler(drawTotal, drawDifference)) continue;
					let drawProduct2 = draw4 * (7 + drawNumericValue * 1.52);
					draw.globalAlpha = math39(1, draw5 * 1.12);
					draw.beginPath();
					for (let drawNumericValue = 0; drawNumericValue < 8; drawNumericValue++) {
						let drawRatio = drawNumericValue * math43 / 4, drawProduct = drawProduct2 * (drawNumericValue % 2 ? .45 : 1.36);
						draw.lineTo(drawTotal + math42(drawRatio) * drawProduct, drawDifference + math41(drawRatio) * drawProduct);
					}
					draw.closePath();
					draw.fillStyle = "#fff7b7";
					draw.strokeStyle = "#ef9b09";
					draw.lineWidth = 3 * draw4;
					draw.stroke();
					draw.fill();
				}
			}
			return this.lineUntil > clock && helperFunction28(draw, size, draw2, 1 - (this.lineUntil - clock) / 1.05, this.rise, draw4, draw5), this.promote > clock && draw2.pulseType !== "troop" && helperFunction29(draw, size, draw2, 1 - (this.promote - clock) / .9, this.tint, draw4, draw5), draw.restore(), true;
		}
	};
	var { min: math44, max: math45, sin: math46, cos: math47, abs: absFn7 } = Math, handler27 = (timeValue, entry, state, ...items) => {
		let createLinearGradientResult = timeValue.createLinearGradient(0, entry, 0, state);
		return items.forEach((item, index) => createLinearGradientResult.addColorStop(index / (items.length - 1), item)), createLinearGradientResult;
	}, localValue7 = new Map(), strokePath = (strokePath2, strokePath3, strokePath4, strokePath5 = 0, strokePath6 = "#081731") => {
		let count = localValue7.get(strokePath3);
		count || (count = new Path2D(strokePath3), localValue7.set(strokePath3, count));
		strokePath2.lineJoin = "round";
		strokePath5 && (strokePath2.strokeStyle = strokePath6, strokePath2.lineWidth = strokePath5, strokePath2.stroke(count));
		strokePath2.fillStyle = strokePath4;
		strokePath2.fill(count);
	};
	function helperFunction31(timeValue, numericValue, state, index, radius, numericValue2 = -1, alphaValue = "#ff7140") {
		let computedValue = Math.round(index), computedValue2 = Math.round(numericValue - computedValue * .5), computedValue3 = Math.round(state), chosenValue = numericValue2 >= 0 ? 11 : 8, handler = (numericValue, numericValue2, numericValue3, numericValue4, numericValue5) => {
			timeValue.beginPath();
			timeValue.moveTo(numericValue + numericValue5, numericValue2);
			timeValue.lineTo(numericValue + numericValue3, numericValue2);
			timeValue.lineTo(numericValue + numericValue3 - numericValue5, numericValue2 + numericValue4);
			timeValue.lineTo(numericValue, numericValue2 + numericValue4);
			timeValue.closePath();
			timeValue.fill();
		};
		timeValue.fillStyle = "#091327";
		handler(computedValue2 - 3, computedValue3 - 2, computedValue + 6, chosenValue + 2, 3);
		timeValue.fillStyle = "#516585";
		handler(computedValue2 - 2, computedValue3 - 1, computedValue + 4, chosenValue, 2);
		timeValue.fillStyle = "#311c2a";
		handler(computedValue2, computedValue3, computedValue, chosenValue - 2, 2);
		let product = clamp(radius, 0, 1) * (computedValue - 2);
		if (product > .25) {
			timeValue.fillStyle = alphaValue;
			handler(computedValue2 + 1, computedValue3 + .6, product, 4.62, math44(1.62, product * .3));
			timeValue.fillStyle = "#ffefb7b0";
			handler(computedValue2 + 2, computedValue3 + .7, math45(0, product - 1), 1.43, .4);
			timeValue.fillStyle = "#53162887";
			for (let numericValue = 1; numericValue < 5; numericValue++) computedValue * numericValue * .2 < product && timeValue.fillRect(computedValue2 + computedValue * numericValue * .2, computedValue3 + .45, 1, 4.5);
		}
		numericValue2 >= 0 && (timeValue.fillStyle = "#102143", timeValue.fillRect(computedValue2 + 1, computedValue3 + 6, computedValue - 3, 2.84), timeValue.fillStyle = "#33e2f6", timeValue.fillRect(computedValue2 + 1, computedValue3 + 6, (computedValue - 3) * clamp(numericValue2, 0, 1), 2.84));
	}
	var drawLabel = (label, label2, label3, label4, label5, label6, label7 = 0, label8 = "#071328", label9 = false) => {
		label2 = translate(label2);
		!currentLang.startsWith("zh") && label2.length > 8 && (label5 *= Math.max(.64, Math.min(1, 14 / label2.length)));
		label.textAlign = "center";
		label.textBaseline = "middle";
		label.font = "1000 " + label5 + "px " + (label9 ? textValue5 : fontStack);
		label.lineJoin = "round";
		label7 && (label.strokeStyle = label8, label.lineWidth = label7, label.strokeText(label2, label3, label4));
		label.fillStyle = label6;
		label.fillText(label2, label3, label4);
	}, items53 = [
		"",
		"",
		"M-8 -14L5 -10 -3 -2 9 5 -3 13 0 4 -10 -2 0 -9Z",
		"M-10 -14H-3V14H-10ZM3 -14H10V14H3Z",
		"M-13 0L-5 -10 0 0 5 -10 13 0 5 10 0 0 -5 10Z",
		"M0 -16L5 -4 15 -6 6 5 0 15 -6 5 -15 -6 -5 -4Z",
		"",
		"M0 -17L4 -5 14 -8 8 0 14 8 4 5 0 17 -4 5 -14 8 -8 0 -14 -8 -4 -5Z",
		"M3 -17L-11 3H-2L-6 17 11 -4H3Z",
		"M0 -14A14 14 0 1 0 13 5Q-4 8 0 -14Z",
		"M-11 -14H11L3 0 11 14H-11L-3 0Z",
		"M-15 3Q-3 -20 13 -7Q-2 -7 5 1Q10 7 16 2Q9 15 -15 7Z",
		"M0 -17L4 -4 15 0 4 4 0 17 -4 4 -15 0 -4 -4Z",
		"M-14 8V-8H-8V4H8V-8H14V8L5 14H-5Z",
		"M0 -16L12 8H-12ZM0 -5L-4 3H4Z",
		"M-12 -4L0 -14 12 -4V5L16 8H-16L-12 5ZM-4 11H4V15H-4Z",
		"M-15 -6L-3 -14 8 -8 -2 -6 -5 3 9 0 15 -7 11 9 -2 14 -14 5Z",
		"M-12 14V-3Q0 -21 12 -3V14L6 8 0 14 -6 8Z",
		"M-15 11L-6 -4 -3 0 4 -14 15 11Z",
		"M-14 -8L-4 -5 0 4 4 -5 14 -8 10 4 0 12 -10 4Z",
		"M0 -16L13 0 3 -2 9 7 0 16 -9 7 -3 -2 -13 0Z",
		"M-7 -14H12L-1 -4H6L-13 14 -4 0H-12Z",
		"M0 -11Q10 -11 15 0Q0 18 -15 0Q-10 -11 0 -11Z",
		"M-13 -8L-3 -13 0 -4 13 -10 5 0 12 7 -1 14 -4 4 -14 10 -7 0Z",
		"M-13 -13L0 -7 13 -13 9 6 0 15 -9 6Z",
		"M-15 -11L0 -5 15 -11 11 0 0 13 -11 0Z",
		"M-14 -12H-6V12H-14ZM6 -12H14V12H6Z",
		"M-15 -4L-4 -15V-8H11V0H-4V7ZM15 6L5 15V9H-7V3H5V-3Z"
	], GameClass27 = class {
		constructor(entry, state) {
			this.rig = entry;
			this.profile = state;
			this.c = (window.__ER_INK_CV = window.__erCanvas()).getContext("2d", { alpha: true });
			this.lastHeal = -1;
			this.feedback = new GameClass26(byId("fieldStats"));
			this.scale = 1;
			this.time = 0;
			this.motion = 0;
			this.combo = 0;
			this.floats = [];
			this.prevGear = "";
			this.prevInsight = "";
			this.discipline = "";
			this.shieldCells = Array.from(byId("shieldBar").children);
			this.inkDirty = false;
			this.cleared = -1;
			this.shields = -1;
			this.lessons = new GameClass25();
			this.contacts = new GameClass24();
			this.raid = new GameClass19();
			this.danger = false;
			this.hintUntil = 0;
			this.word = "";
			this.lastRemaining = -1;
			this.hintTimer = 0;
			this.fronts = [
				byId("flankLeft"),
				byId("flankRight"),
				byId("bounty")
			];
			this.ticks = [
				"",
				"",
				""
			];
			this.defenseFrame = -1;
			this.maxLife = 0;
			this.avoid = new ZoneField();
			this.hp = -1;
			this.lastRank = -1;
			this.lastXp = -1;
			this.score = -1;
			this.men = -1;
			this.lastPass = -1;
			this.lastSpeed = 0;
			this.lastDistance = 0;
			this.lastSkill = -1;
			this.counter = "";
			this.lastPercent = -1;
			this.lastLevel = -1;
			this.touch = matchMedia("(pointer:coarse)");
			this.motionOK = !matchMedia("(prefers-reduced-motion: reduce)").matches;
			this.status = byId("status");
			this.chainBar = byId("comboBar");
			this.skill = byId("skill");
			this.meter = -1;
			this.timer = -1;
			this.preState = "";
			this.nextCounters = 0;
			this.inkTime = 0;
			this.urgentInk = true;
			byId("cinders").innerHTML = Array.from({ length: 26 }, (index, numericValue) => "<i style=\"left:" + (numericValue * 31.371 % 99).toFixed(2) + "%;animation-duration:" + (2.7 + numericValue % 13 * .37) + "s;animation-delay:-" + (numericValue * 1.78).toFixed(2) + "s;font-size:" + (3 + numericValue % 7 * 1.4) + "px\"></i>").join("");
		}
		resize() {
			let canvas = this.c.canvas, resizeState = fallbackHelper3(), resizeChosenValue = resizeState && this.profile.autoQuality ? chosenHelper33Helper() : this.profile.quality;
			this.scale = chosenHelper32(this.rig.width, this.rig.height, devicePixelRatio, resizeChosenValue, resizeState);
			let resizeComputedValue = Math.round(this.rig.width * this.scale), resizeComputedValue2 = Math.round(this.rig.height * this.scale);
			canvas.width === resizeComputedValue && canvas.height === resizeComputedValue2 || (canvas.width = resizeComputedValue, canvas.height = resizeComputedValue2, this.c.setTransform(this.scale, 0, 0, this.scale, 0, 0));
		}
		clear() {
			this.floats = [];
			this.msg = undefined;
			this.count = undefined;
			this.spot = undefined;
			this.feedback.reset();
			this.contacts.clear();
			this.raid.reset();
			this.inkTime = 0;
			this.urgentInk = true;
			this.motion = 0;
			this.hintTimer = 0;
			this.word = "";
			this.hintUntil = 0;
			this.c.clearRect(0, 0, this.rig.width, this.rig.height);
			this.inkDirty = false;
			this.lifeAnim?.cancel();
			this.lifeAnim = undefined;
			this.lastHeal = -1;
			setText("lifeChange", "");
			setHidden("hint", false);
		}
		home() {
			this.clear();
			setHidden("hangar", true);
			let profile = this.profile;
			setHidden("entry", true);
			setHidden("language", true);
			setHidden("match", false);
			setHidden("pause", false);
			setHidden("map", true);
			setHidden("settings", true);
			setText("stars", formatNumber(profile.credits));
			setImage("pilot", "pilot0");
			setImage("homegun", "rifle");
			setImage("homerival", "core");
			setText("startText", "开始游戏");
			setText("resumeLabel", profile.saves.length ? "继续上局" : "战斗记录");
			setText("homeLocation", "无尽战线　·　单人出发");
			setText("tutorial", matchMedia("(pointer:coarse)").matches ? "拖动或点按选门　·　自动射击" : "左右拖动或 A / D 横移　·　自动射击");
		}
		match() {
			this.resize();
			this.clear();
			setHidden("hangar", false);
			setHidden("entry", false);
			setHidden("language", false);
			setHidden("match", true);
			setHidden("pause", true);
			setHidden("map", false);
			setHidden("settings", false);
		}
		event(event, event2) {
			let eventKeyIndex = event.k;
			if (!(eventKeyIndex === "zap" || eventKeyIndex === "beam" || eventKeyIndex === "fire" || eventKeyIndex === "muzzle" || eventKeyIndex === "shock") && (this.feedback.take(event, event2), this.contacts.take(event), (eventKeyIndex === "loss" || eventKeyIndex === "guard" || eventKeyIndex === "warn" || eventKeyIndex === "alarm" || eventKeyIndex === "perfect") && (this.urgentInk = true), eventKeyIndex === "loss" && event.text.startsWith("−") && this.motionOK && this.pulse(this.status, "#ff5252"), !(eventKeyIndex === "heal" && this.time - this.lastHeal < .2))) {
				if (eventKeyIndex === "heal" || eventKeyIndex === "loss" && event.text.startsWith("−")) {
					eventKeyIndex === "heal" && (this.lastHeal = this.time);
					let element = byId("lifeChange"), eventConditionFlag = eventKeyIndex === "heal";
					element.textContent = (eventConditionFlag ? "+" : "−") + event.n;
					element.style.color = eventConditionFlag ? "#76ffae" : "#ff917e";
					this.lifeAnim?.cancel();
					this.lifeAnim = element.animate([
						{ opacity: 0 },
						{
							opacity: 1,
							offset: .09
						},
						{
							opacity: 1,
							offset: .62
						},
						{ opacity: 0 }
					], { duration: 780 });
					this.lifeAnim.onfinish = () => {
						element.textContent = "";
					};
				}
				if (eventKeyIndex === "growth" && event.caption || eventKeyIndex === "heal" && event.n >= 8) {
					this.motion = eventKeyIndex === "growth" ? .37 : this.motion;
					let eventChosenValue = event2.pulseField === "ammo" ? "ammo" : event2.pulseField === "armor" || event2.pulseType === "mech" ? "suit" : event2.pulseType, eventChosenValue2 = eventKeyIndex === "heal" || eventChosenValue === "life" ? this.status : eventChosenValue === "support" ? byId("skill") : eventChosenValue === "gun" ? byId("weapon") : eventChosenValue === "troop" ? byId("troopRank") : eventChosenValue === "suit" && !event2.load.suit ? byId("shieldBar") : byId("gear-" + eventChosenValue);
					if (this.motionOK && this.profile.fx > 0) {
						let eventTotal = "#" + event.color.toString(16).padStart(6, "0");
						eventKeyIndex === "growth" && byId("fieldStats").style.setProperty("--upgradeGlow", eventTotal);
						eventChosenValue2.animate([
							{ filter: "brightness(1)" },
							{
								filter: "brightness(1.62)",
								boxShadow: "inset 0 0 0 2px " + eventTotal,
								offset: .23
							},
							{ filter: "brightness(1)" }
						], { duration: event2.pulseRise ? 640 : 490 });
					}
				}
				(eventKeyIndex === "clear" || eventKeyIndex === "boss" || eventKeyIndex === "alarm") && (this.spot = {
					e: event,
					t: 0,
					life: eventKeyIndex === "alarm" ? .68 : 1.05
				});
				eventKeyIndex === "support" && (this.motion = .84);
				(eventKeyIndex === "graze" || eventKeyIndex === "perfect" && event.text.includes("闪避") || eventKeyIndex === "frag" && event.n >= 1.8 || eventKeyIndex === "charge") && (this.floats.push({
					e: event,
					t: 0,
					life: .72
				}), this.floats.length > 8 && this.floats.shift());
			}
		}
		gear(gear3) {
			let load = gear3.load, mastery = gear3.mastery, element = byId("pathDock"), gearHandler = (gear, gear2) => {
				let buildSlotInfo2 = buildSlotInfo[gear], progressResult = mastery.progress(gear3.marks, gear), gearChosenValue = gear2 && gear3.round >= 3 && mastery.signature(gear) ? dataObject14[gear] : buildSlotInfo2.title;
				return "<span style=\"--ink:" + buildSlotInfo2.color + ";--progress:" + Math.round(progressResult.ratio * 100) + "%\"><i class=\"pathMini badge-" + gear + "\"></i><strong>" + translate(gearChosenValue) + "</strong><b>+" + mastery.bonus[gear] + "%</b></span>";
			}, gearConditionFlag = mastery.rank[mastery.main] > 0, gearChosenValue = gearConditionFlag ? gearHandler(mastery.main, true) + (mastery.sub && mastery.rank[mastery.sub] ? gearHandler(mastery.sub, false) : "") : "", active = gear3.purist.active;
			active && (gearChosenValue += "<span id=\"pureSkill\" style=\"--ink:" + (active === "gun" ? "#ffcd57" : "#76fcff") + ";--progress:0%\"><strong>✦ " + translate(dataObject9[active]) + "</strong></span>");
			gearChosenValue !== this.discipline && (element.innerHTML = gearChosenValue, this.discipline = gearChosenValue);
			setHidden("pathDock", (gearConditionFlag || !!active) && (!gear3.rail.on || gear3.rules === 790));
			let gearTotal = Object.values(load).join() + gear3.rounds + Object.values(gear3.gearLevel).join(), element2 = byId("insight"), gearItems = [
				"heat",
				"volt",
				"frost",
				"swarm"
			].filter((gearItem) => gear3.synergies[gearItem] >= 2).map((gearItem) => "<b style=\"--tone:" + tagInfo[gearItem][1] + "\">" + tagInfo[gearItem][0] + " ×" + gear3.synergies[gearItem] + "</b>"), gearItem = buildSlots.filter((buildSlot) => gear3.levels[buildSlot] >= 3).sort((leftItem, rightItem) => gear3.marks[rightItem] - gear3.marks[leftItem])[0], gearChosenValue2 = gearItem ? chosenHelper11(gear3.levels, gear3.forms, gearItem) || buildSlotInfo[gearItem].title : "";
			gearItem && gearItems.unshift("<b style=\"--tone:" + buildSlotInfo[gearItem].color + "\">" + gearChosenValue2 + "</b>");
			this.feedback.setStats(translate("威力 " + gear3.force + "%　射速 " + gear3.rate + "% · " + (1 / gear3.reload).toFixed(1) + "/s　射程 " + gear3.engagement + "m" + (gear3.effect ? "　弹射 " + gear3.effect : "")), gearChosenValue2);
			this.lastSpeed = gear3.reload;
			this.lastDistance = gear3.engagement;
			let joinedText = gearItems.join("");
			if (this.prevInsight !== joinedText && (this.prevInsight = joinedText, element2.innerHTML = joinedText, translateTree(element2)), setHidden("insight", gearItems.length > 0), this.prevGear === gearTotal) return;
			this.prevGear = gearTotal;
			setImage("gunArt", load.gun);
			setText("gun", moduleById[load.gun].name);
			setText("bullets", gear3.modules.length ? "融合 ×" + gear3.modules.length : gear3.ammoLights.length > 1 ? "弹效 ×" + gear3.ammoLights.length : load.ammo ? moduleById[load.ammo].name : "标准弹");
			setText("rounds", "×" + gear3.rounds);
			let gearTotal2 = "#" + gear3.gun.tint.toString(16).padStart(6, "0");
			byId("weapon").style.setProperty("--paint", gearTotal2);
			byId("gun").style.color = load.gun === "glacier" ? "#9bbdff" : gearTotal2;
			setHidden("gunLv", gear3.gearLevel.gun > 1);
			setText("gunLv", gear3.gearLevel.gun + " 阶");
			for (let gearItem of [
				"troop",
				"ammo",
				"side",
				"suit",
				"pet"
			]) {
				let moduleById2 = moduleById[load[gearItem]], gearLevel = gear3.gearLevel[gearItem], element = byId("gear-" + gearItem);
				if (element.hidden = !moduleById2, !moduleById2) continue;
				let localValue = gear3.lineup(gearItem).length;
				element.classList.toggle("paired", gear3.synergies[moduleById2.tag] >= 2);
				element.style.setProperty("--slot", tagInfo[moduleById2.tag][1]);
				setImage("gear-art-" + gearItem, moduleById2.id);
				setText("gear-title-" + gearItem, localValue > 1 ? {
					troop: "兵种",
					ammo: "弹效",
					side: "副武",
					suit: "装甲",
					pet: "伙伴",
					gun: "主枪"
				}[gearItem] + " ×" + localValue : moduleById2.name);
				setHidden("gear-rank-" + gearItem, gearLevel > 1);
				setText("gear-rank-" + gearItem, gearLevel);
			}
		}
		displayFront(displayFront) {
			let { sides: defense, limit: defense2, count: defense3, quota: defense4, boostUntil: defense5 } = displayFront.defense, displayFrontFallbackValue = !!displayFront.boss && defense.some((displayFrontItem) => displayFrontItem.active || displayFrontItem.flashUntil > displayFront.t), displayFrontFallbackValue2 = !displayFront.chest && (!displayFront.boss || displayFrontFallbackValue);
			if (setHidden("front", displayFrontFallbackValue2), !displayFrontFallbackValue2) return;
			let displayFrontFallbackValue3 = defense[0].active || defense[1].active || defense[0].flashUntil > displayFront.t || defense[1].flashUntil > displayFront.t, displayFrontTotal = (((defense2 * 32 + defense[0].pressure) * 32 + defense[1].pressure) * 128 + defense3) * 2 + +(defense5 > displayFront.t);
			if (!displayFrontFallbackValue3 && displayFrontTotal === this.defenseFrame) return;
			this.defenseFrame = displayFrontFallbackValue3 ? -1 : displayFrontTotal;
			let displayFrontHandler = (displayFront, displayFront2, displayFront3, displayFront4) => {
				let displayFrontTotal = displayFront2 + displayFront4 + displayFront3;
				if (displayFrontTotal === this.ticks[displayFront]) return;
				this.ticks[displayFront] = displayFrontTotal;
				let front = this.fronts[displayFront];
				front.dataset.state !== displayFront4 && (front.dataset.state = displayFront4);
				let firstElementChild = front.firstElementChild, translateResult = translate(displayFront2);
				firstElementChild.textContent !== translateResult && (firstElementChild.textContent = translateResult);
				front.lastElementChild.style.transform = "scaleX(" + displayFront3 + ")";
			};
			for (let displayFrontNumericValue = 0; displayFrontNumericValue < 2; displayFrontNumericValue++) {
				let displayFrontItem = defense[displayFrontNumericValue], displayFrontTotal = displayFrontItem.name + "路 ";
				displayFrontItem.active ? displayFrontHandler(displayFrontNumericValue, displayFrontTotal + (Math.ceil((displayFrontItem.until - displayFront.t) * 10) * .1).toFixed(1) + "s", math45(Math.floor(displayFrontItem.hold / numericValue7 * 25) / 25, displayFrontItem.defeated / numericValue8), "urgent") : displayFrontItem.flashUntil > displayFront.t ? displayFrontHandler(displayFrontNumericValue, displayFrontTotal + displayFrontItem.message, displayFrontItem.pressure / defense2, displayFrontItem.message === "守住" ? "safe" : "urgent") : displayFrontHandler(displayFrontNumericValue, displayFrontTotal + displayFrontItem.pressure + "/" + defense2, displayFrontItem.pressure / defense2, displayFrontItem.streak ? "risk" : displayFrontItem.pressure / defense2 >= .6 ? "high" : "");
			}
			defense5 > displayFront.t ? displayFrontHandler(2, "超频 +1积分", 1, "boost") : displayFrontHandler(2, "击破 " + defense3 + "/" + defense4, defense3 / defense4, "reward");
		}
		advice(advice) {
			let gate = advice.gate, adviceFallbackValue = gate && (isPenaltyEffect(gate.left) || isPenaltyEffect(gate.right)), adviceTextValue = "";
			advice.t < 1.93 && advice.round === 1 ? adviceTextValue = "左右移动选门　·　自动射击" : advice.t < 2.35 && advice.route.pace.mode === "reward" ? adviceTextValue = "反攻时刻　超频 6 秒 · 支援已就绪" : advice.round === 2 && advice.t >= advice.route.pressureAt - 3.3 && advice.t < advice.route.pressureAt ? adviceTextValue = "前方出现破甲重击　护甲只能减伤" : advice.t < 3 && advice.round === 3 ? adviceTextValue = "交错重击　躲过第一处，再看下一处" : advice.round === 4 && advice.t < 2.81 && advice.mastery.sub ? adviceTextValue = "金色双箭头是主修，青色单箭头是副修" : advice.t < 2.7 && advice.round === 2 ? adviceTextValue = "伙伴和装备能叠加，重复获得就升级" : advice.t < 2.35 && advice.round === 6 ? adviceTextValue = "首领扫荡　横移进入绿色通道" : advice.t < 2.25 && advice.round > 1 ? adviceTextValue = advice.route.invader < 0 ? items41[advice.info.zone][1] : items8[advice.route.invader].threat : adviceFallbackValue && !gate.broken.includes(true) ? adviceTextValue = "对准红门持续射击，减号可变加号，除号可变乘号" : advice.nodes && advice.boss && advice.bossGuard < .98 ? adviceTextValue = "横移对准橙色护盾核心" : advice.round === 1 && advice.passed > 0 && advice.passed < 3 && advice.overdrive > .26 ? adviceTextValue = "开场贯穿　射速提高" : advice.overdrive > .26 ? adviceTextValue = "超频中　射速提高" : advice.t > 3 && advice.energy === 100 && !advice.casts && advice.t < 49 ? adviceTextValue = this.touch.matches ? "点击右下角，请求火力支援" : "按空格，请求火力支援" : advice.passed === 3 && gate && advice.round === 1 ? adviceTextValue = "首次选定主枪，之后同款强化、异款融合" : advice.enemies.some((enemy) => enemy.kind === "block" && enemy.d > 6 && enemy.d < 16) && advice.level === 0 ? adviceTextValue = "红色路障，绕开或使用支援摧毁" : advice.boss && advice.bossGuard > .05 && (adviceTextValue = "首领护盾解除中");
			let adviceTextValue2 = "";
			if (gate && gate.d < 9.8 && !advice.end && Math.abs(advice.x) > .13) {
				let chooseResult = advice.choose(gate), adviceConditionFlag = Math.abs(Math.abs(advice.x) - 3.14) < .89;
				if ("field" in chooseResult) {
					let field = chooseResult.field, { before: forecastResult, after: forecastResult2, rise: forecastResult3, gain: forecastResult4 } = advice.forecast(chooseResult), adviceChosenValue = field === "men" ? " 人" : field === "rounds" || field === "squadRounds" ? " 发" : [
						"rate",
						"force",
						"squadPower"
					].includes(field) ? "%" : "", adviceChosenValue2 = forecastResult3 ? "　晋阶 +" + forecastResult3 : "", adviceChosenValue3 = field === "reach" ? advice.engagement + " → " + math44(handler7(advice), advice.engagement + forecastResult2 - forecastResult) : forecastResult + " → " + forecastResult2 + adviceChosenValue;
					adviceTextValue = (field === "men" && forecastResult === forecastResult2 && forecastResult4 ? "满编 · 训练 +" + forecastResult4 : fieldNames[field] + "　" + adviceChosenValue3) + adviceChosenValue2;
					adviceTextValue2 = isPenaltyEffect(chooseResult) ? "warn" : adviceConditionFlag ? "perfect" : "aim";
				} else {
					let adviceValue = chosenHelper3(advice, chooseResult);
					adviceTextValue = adviceValue ? chooseResult.name + "　" + adviceValue : totalHelper(advice, chooseResult);
					adviceTextValue2 = adviceConditionFlag ? "perfect" : "aim";
				}
				let chooseResult2 = advice.choose(gate);
				isPenaltyEffect(chooseResult2) && "field" in chooseResult2 && chooseResult2.field === "men" && advice.skill("oath") === 3 && (adviceTextValue = "不灭军团　当前不会减员", adviceTextValue2 = "aim");
			}
			let sides = advice.defense.sides, adviceChosenValue2 = sides[0].active && (!sides[1].active || sides[0].until <= sides[1].until) ? sides[0] : sides[1].active ? sides[1] : undefined;
			if (adviceChosenValue2) {
				let distance = adviceChosenValue2, adviceChosenValue = distance.sign < 0 ? "← 回左路" : "回右路 →", toFixedResult = (Math.ceil((numericValue7 - distance.hold) * 10) / 10).toFixed(1);
				adviceTextValue = (advice.x * distance.sign >= .6 ? distance.name + "路坚守 " : adviceChosenValue + " ") + toFixedResult + "秒　或清掉该侧 " + (numericValue8 - distance.defeated) + " 名敌兵";
				adviceTextValue2 = "warn";
			} else !adviceTextValue && !advice.boss && (advice.stats.leaks > 0 && advice.t < 14 ? adviceTextValue = "漏敌会积压　击破同侧敌人可减压" : advice.t > 1.96 && advice.t < 6.3 ? adviceTextValue = "每击破 " + advice.defense.quota + " 个敌人，超频并获得 1 积分" : sides.some((adviceItem) => adviceItem.pressure >= advice.defense.limit * .7) && (adviceTextValue = (sides[0].pressure > sides[1].pressure ? sides[0] : sides[1]).name + "路漏敌较多　击破该侧敌人减压"));
			!adviceChosenValue2 && advice.coreDrop > 0 && (adviceTextValue = (advice.coreX < 0 ? "← 左侧" : "右侧 →") + " 星核　" + (advice.coreCount >= 2 ? "接住反攻" : advice.coreCount + " / 2　集齐免费换牌"), adviceTextValue2 = "perfect");
			advice.trial >= 0 && advice.passed >= 3 && advice.passed < 8 && !adviceChosenValue2 && !gate && !advice.boss && advice.trialHits < 3 && (adviceTextValue = items21[advice.trial] + " · 精准过门 " + advice.trialHits + "/3", adviceTextValue2 = "perfect");
			let incident = advice.incident;
			if (incident && incident.kind < 7 && !adviceChosenValue2 && !gate && !advice.warning) {
				let adviceTotal = (Math.ceil((incident.end - advice.t) * 10) / 10).toFixed(1) + "s", kind = incident.kind, adviceItem = items31[kind];
				if (kind < 3) {
					let foundItem = advice.enemies.find((enemy) => enemy.officer && enemy.hp > 0 && enemy.mark < numericValue2), adviceChosenValue = foundItem && absFn7(advice.x - foundItem.x) > 1.76 ? advice.x < foundItem.x ? "右移破盾 →" : "← 左移破盾" : foundItem ? "保持瞄准" : "集中火力";
					adviceTextValue = adviceItem + "　" + adviceTotal + "　" + adviceChosenValue;
				} else if (kind === 3 || kind === 6) {
					let adviceChosenValue = advice.round >= 32 ? 3 : 2, adviceChosenValue2 = kind === 6 ? " " + (adviceChosenValue - (incident.left || 0)) + "/" + adviceChosenValue : "";
					adviceTextValue = adviceItem + adviceChosenValue2 + "　" + adviceTotal + "　" + (absFn7(advice.x - incident.x) < numericValue3 ? "保持站位" : advice.x < incident.x ? "向右接取 →" : "← 向左接取");
				} else adviceTextValue = adviceItem + (kind === 4 ? "　优先击破重装" : "　横移迎击两翼");
				adviceTextValue2 = kind === 3 || kind === 6 ? "perfect" : "aim";
			}
			if (incident && incident.kind >= 11 && !advice.warning && !gate) {
				let sector = advice.sector, adviceChosenValue = absFn7(advice.x - sector.target) < sector.radius ? "" : advice.x < sector.target ? " →" : " ←", fork = sector.fork;
				adviceTextValue = incident.kind === constantValue2 ? fork.task < 0 ? fork.tip : fork.tip + " " + Math.floor(fork.progress * 100) + "%" + adviceChosenValue : sector.title + " " + Math.floor(sector.progress * 100) + "% · " + items17[incident.kind - 11][1] + adviceChosenValue;
				adviceTextValue2 = "perfect";
			} else if (!adviceChosenValue2 && !gate && !advice.warning && incident && incident.kind >= 7) {
				let distance = incident, late = advice.late, adviceTotal = (Math.ceil((distance.end - advice.t) * 10) / 10).toFixed(1) + "s", adviceChosenValue = absFn7(advice.x - late.goal) < 1.35 ? "保持" : advice.x < late.goal ? "向右 →" : "← 向左", adviceChosenValue2 = distance.kind === 7 ? "← 超频支援　回血补甲 →" : distance.kind === 8 ? "跟随光点 " + Math.floor(late.progress * 100) + "%" : adviceChosenValue + " " + (late.count + 1) + "/" + (distance.kind === 9 ? 3 : 4);
				adviceTextValue = items29[distance.kind - 7] + "　" + adviceTotal + "　" + adviceChosenValue2;
				adviceTextValue2 = "perfect";
			} else if (advice.boss && advice.duel.active && !advice.warning) {
				let duel = advice.duel, adviceChosenValue = absFn7(advice.x - duel.target) < 1.39 ? "稳住 " + Math.round(duel.progress * 100) + "%" : advice.x < duel.target ? "右移 →" : "← 左移";
				adviceTextValue = "反制 " + (duel.index + 1) + "/" + duel.profile.seals.length + "　" + adviceChosenValue + "　" + (Math.ceil(duel.left * 10) / 10).toFixed(1) + "s";
				adviceTextValue2 = "perfect";
			} else if (advice.boss && advice.duel.exposed && !advice.warning) adviceTextValue = "破甲 · 集火首领", adviceTextValue2 = "perfect";
			else if (advice.boss && advice.late.tier && !advice.warning) {
				let adviceFallbackValue = !advice.physical && advice.half && advice.enemies.find((enemy) => enemy.hp > 0 && enemy.officer >= 4);
				adviceFallbackValue ? adviceTextValue = "残影蓄力 " + (Math.ceil(math45(0, adviceFallbackValue.nextPulse) * 10) / 10).toFixed(1) + "s　" + (absFn7(advice.x - adviceFallbackValue.x) < 1.42 ? "集中火力" : adviceFallbackValue.x < advice.x ? "← 集火左侧" : "集火右侧 →") : advice.late.weak && (adviceTextValue = "对准弱点 " + Math.floor(advice.late.lock / .47 * 100) + "%　" + (absFn7(advice.x - advice.late.markX) < 1.42 ? "保持站位" : advice.late.markX < advice.x ? "← 向左" : "向右 →"));
			}
			let first = this.avoid.first, warning = advice.warning;
			if (warning?.weapon) adviceTextValue = totalHelper7(warning.weapon, advice.x), adviceTextValue2 = adviceTextValue.includes("已避开") ? "aim" : warning.weapon.fired ? "warn" : "aim";
			else if (warning?.style !== undefined && (!first || first.kind === "zone")) {
				let adviceTotal = (Math.ceil(warning.ttl * 10) / 10).toFixed(1) + "s", someResult = warning.spots.some((spot) => absFn7(spot - advice.x) < warning.radius), adviceChosenValue = (warning.safe ?? 0) > advice.x ? warning.hold ? "右移蓄盾 →" : "向右躲 →" : warning.hold ? "← 左移蓄盾" : "← 向左躲", adviceChosenValue2 = warning.total && warning.total > 1 ? " " + warning.step + "/" + warning.total : "", adviceChosenValue3 = warning.hold ? (warning.charge || 0) >= warning.hold ? "盾已满 · 保持" : "蓄盾 " + Math.floor((warning.charge || 0) / warning.hold * 100) + "%" : "", starCollectibleResult = starCollectible(warning), adviceFallbackValue = warning.star !== undefined && !warning.touched && !starCollectibleResult, adviceChosenValue4 = warning.wind && warning.ttl > warning.time * .63 ? warning.wind > 0 ? "横风向右 →" : "← 横风向左" : starCollectibleResult ? warning.star < advice.x ? "← 先碰金星" : "先碰金星 →" : warning.tracking ? "先引开，等锁定" : someResult ? adviceChosenValue : adviceFallbackValue ? "留意追击" : adviceChosenValue3 || "已避开", adviceChosenValue5 = warning.pursuit ? "" : adviceFallbackValue ? "漏接金星" : warning.touched ? "已接星" : warning.label || getBoss(advice.round).skill;
				adviceTextValue = (warning.fatal ? warning.tracking === 0 ? "必杀锁定" : "必杀" : adviceChosenValue5) + adviceChosenValue2 + "　" + adviceTotal + "　" + adviceChosenValue4;
				adviceTextValue2 = warning.tracking || starCollectibleResult ? "perfect" : someResult ? "warn" : "aim";
				warning.art && (adviceTextValue = adviceTotal + "　" + chosenHelper42(warning, warning.art, advice.x), warning.art.open && !someResult && (adviceTextValue2 = "perfect"));
			} else if (first) {
				let adviceDifference = this.avoid.target - advice.x, adviceChosenValue = adviceDifference < -.02 ? "← 向左躲" : adviceDifference > .02 ? "向右躲 →" : advice.energy === 100 && !advice.surgeCD ? "呼叫支援" : "注意走位", adviceItem = {
					zone: advice.warning?.flank || advice.warning?.label || (advice.warning?.heavy ? "破甲重击" : advice.raidCost > 2 && advice.armor ? "重击 −" + math44(advice.armor, advice.raidCost) + "盾" : "红区"),
					shot: "来弹",
					block: "路障",
					bot: "冲撞"
				}[first.kind];
				adviceTextValue = adviceItem + " " + (Math.ceil(first.eta * 10) / 10).toFixed(1) + " 秒　" + adviceChosenValue;
				advice.invincible > first.eta && (adviceTextValue = "保护中　·　" + adviceItem + " " + (Math.ceil(first.eta * 10) / 10).toFixed(1) + " 秒");
				adviceTextValue2 = advice.invincible > first.eta ? "aim" : "warn";
			} else advice.warning && (adviceTextValue = (advice.warning.flank ? advice.warning.flank + " · 已避开" : "已避开红区") + "　" + (Math.ceil(advice.warning.ttl * 10) / 10).toFixed(1) + " 秒", adviceTextValue2 = "aim");
			!first && !advice.warning && !adviceTextValue && advice.fractures && (adviceTextValue = "破甲 ×" + advice.fractures + "　躲开红区或用支援解除");
			advice.chest && (adviceTextValue = "首领宝箱　靠近自动拾取", adviceTextValue2 = "perfect");
			advice.rail.on && !advice.chest && !advice.warning && !first && !gate && (adviceTextValue = "");
			let negatedFlag = !!(first || advice.warning || advice.hazards.length), adviceFallbackValue2 = negatedFlag && this.lessons.show(advice, first);
			if (negatedFlag && !adviceFallbackValue2 && !advice.chest) {
				let distance = warning?.weapon;
				if (distance) {
					let trimResult = totalHelper7(distance, advice.x).replace(/^\d+\.\d+s\s*/, "").replace(/[←→]/g, "").trim();
					adviceTextValue = /蓄|暖芯|金钟|静止|停稳|浮标|气泡|泡内|雷塔|电塔|光芯|接通|抵消|反向|磁链/.test(trimResult) && this.lessons.explain(warning) ? trimResult : "";
					adviceTextValue2 = "aim";
				} else adviceTextValue = warning?.hold && this.lessons.explain(warning) ? (warning.charge || 0) >= warning.hold ? "盾已满" : "蓄盾 " + Math.floor((warning.charge || 0) / warning.hold * 100) + "%" : "";
			}
			if (negatedFlag !== this.danger && (this.danger = negatedFlag, byId("match").classList.toggle("alerting", negatedFlag)), adviceTextValue2 !== this.preState && (this.preState = adviceTextValue2, byId("hint").dataset.pick = adviceTextValue2), adviceTextValue !== this.word && (this.word = adviceTextValue, this.hintTimer = advice.elapsed, this.hintUntil = adviceFallbackValue ? 3.8 : adviceTextValue.includes("火力支援") ? 3.1 : 2.48), adviceTextValue && (warning || incident || advice.elapsed - this.hintTimer < this.hintUntil) && !advice.end) {
				let element = byId("hint"), adviceFallbackValue = negatedFlag && !advice.chest, adviceChosenValue = warning?.weapon ? collectLoot(warning.weapon) : first?.eta ?? warning?.ttl ?? 0, adviceChosenValue2 = adviceFallbackValue ? adviceTextValue.replace(/\d+\.\d+(?:s| 秒)/, "").trim() : adviceTextValue, adviceChosenValue3 = adviceFallbackValue && adviceTextValue2 === "warn" ? "alert" : adviceFallbackValue ? "focus" : "item";
				if (element.dataset.mark !== adviceChosenValue3 && (element.dataset.mark = adviceChosenValue3), adviceFallbackValue) {
					let adviceComputedValue = Math.round(32 * clamp(adviceChosenValue / (warning?.time || 1.46), 0, 1));
					this.lastRemaining !== adviceComputedValue && (this.lastRemaining = adviceComputedValue, element.style.setProperty("--remaining", adviceComputedValue / 32 * 100 + "%"));
					setText("hintClock", Math.max(0, adviceChosenValue).toFixed(1) + "s");
				} else this.lastRemaining !== -1 && (this.lastRemaining = -1, element.style.removeProperty("--remaining"), setText("hintClock", ""));
				setText("hintCopy", adviceChosenValue2.replace(/[←→]/g, "").trim());
				setHidden("hint", true);
			} else setHidden("hint", false);
		}
		pulse(pulse, pulse2) {
			this.motionOK && this.profile.fx > 0 && pulse.animate([
				{
					transform: "scale(1)",
					color: "#fff"
				},
				{
					transform: "scale(1.17)",
					color: pulse2,
					offset: .25
				},
				{
					transform: "scale(1)",
					color: "#fff"
				}
			], {
				duration: 295,
				easing: "ease-out"
			});
		}
		present(present, present2, present3 = false) {
			this.avoid.scan(present);
			this.inkTime += present2;
			let negatedFlag = !!(present.warning || present.hazards.length || this.avoid.first || present.rail.on || present.chest || !present.live || this.urgentInk);
			(!present3 || present.shots.length < 700 || negatedFlag || this.inkTime >= .066) && (this.draw(present, this.inkTime), this.inkTime = 0, this.urgentInk = false);
			this.update(present, true, present3);
		}
		update(update, update2 = false, update3 = false) {
			update2 || this.avoid.scan(update);
			let updateConditionFlag = update.route !== this.route, updateFallbackValue = update3 || this.touch.matches && update.shots.length > 230, updateFallbackValue2 = updateConditionFlag || !updateFallbackValue || !update.live || update.elapsed >= this.nextCounters;
			if (updateFallbackValue2 && (this.nextCounters = update.elapsed + (updateFallbackValue && update.shots.length > 740 ? .098 : .077)), updateConditionFlag) {
				this.defenseFrame = -1;
				this.route = update.route;
				this.lastPass = -1;
				this.prevGear = "";
				this.lastPercent = -1;
				this.meter = -1;
				this.lastLevel = -1;
				let info = update.info;
				setText("zoneName", update.roadName);
				setImage("crewArt", "pilot" + update.leader);
				setImage("bossArt", "boss" + info.boss);
				this.armed = undefined;
			}
			if (updateConditionFlag || update.hp !== this.hp || this.maxLife !== update.maxHP) {
				let clampedValue = clamp(update.hp / update.maxHP, 0, 1), updateFallbackValue = !updateConditionFlag && update.hp < this.hp;
				this.hp = update.hp;
				this.maxLife = update.maxHP;
				byId("lifeBar").style.transform = "scaleX(" + clampedValue + ")";
				byId("hpTrail").style.transition = updateFallbackValue ? "transform .42s .17s" : "none";
				byId("hpTrail").style.transform = "scaleX(" + clampedValue + ")";
				setText("lifeNumber", update.hp + " / " + update.maxHP);
				byId("hearts").setAttribute("aria-label", "生命 " + update.hp + " / " + update.maxHP);
				this.status.classList.toggle("last", clampedValue <= .3);
				this.status.classList.toggle("midlife", clampedValue > .3 && clampedValue < .6);
			}
			if ((updateConditionFlag || update.men !== this.men || update.passed !== this.lastPass) && (!updateConditionFlag && update.men !== this.men && this.pulse(byId("men"), update.men > this.men ? "#61ffd8" : "#ff7739"), this.men = update.men, setText("men", update.soldiers ? "士兵 " + update.soldiers + (currentLang.startsWith("zh") ? " · " + update.squadRounds + "发" : " ×" + update.squadRounds) : update.levels.gun >= 8 && !update.levels.troop ? "独行护甲 " + update.loneMarks + "/4" : "单人作战"), this.status.classList.toggle("max", update.soldiers === 24), setHidden("troopRank", update.soldiers > 0)), (updateConditionFlag || update.armyRank !== this.lastRank || updateFallbackValue2 && update.rankXP !== this.lastXp) && (this.lastRank = update.armyRank, this.lastXp = update.rankXP, setText("troopRank", itemHelper2(update.armyRank) + " " + update.armyRank + "阶　" + update.rankXP + "/12"), byId("troopRank").style.setProperty("--training", update.rankXP / 12 * 100 + "%")), updateFallbackValue2 && update.score !== this.score && (this.score = update.score, setText("score", formatNumber(update.score)), byId("points").classList.toggle("long", update.score >= 1e6)), update.armor !== this.shields) {
				this.shields = update.armor;
				for (let updateConstantValue = 0; updateConstantValue < this.shieldCells.length; updateConstantValue++) this.shieldCells[updateConstantValue].classList.toggle("on", updateConstantValue < update.armor);
			}
			(this.lastPass !== update.passed || this.lastSpeed !== update.reload || this.lastDistance !== update.engagement) && (this.lastPass = update.passed, this.gear(update));
			let active = update.purist.active;
			if (active && updateFallbackValue2) {
				let updateComputedValue = Math.ceil(20 * (1 - update.purist.ready / dataObject12[active])), __erByIdResult = window.__erById("pureSkill");
				__erByIdResult && __erByIdResult.dataset.fill !== String(updateComputedValue) && (__erByIdResult.dataset.fill = String(updateComputedValue), __erByIdResult.style.setProperty("--progress", updateComputedValue * 5 + "%"));
			}
			let sides = update.defense.sides;
			if ((updateFallbackValue2 || update.boss || sides[0].active || sides[1].active) && this.displayFront(update), this.advice(update), byId("match").classList.toggle("onTrain", update.rail.on && update.rules === 770), setHidden("railDock", update.rail.on && update.rules === 770), update.rail.on) this.railUI(update);
			else if (update.round === 5 && !update.end && !update.clearedRound && !update.warning && !this.avoid.first) {
				setHidden("job", true);
				setText("jobTitle", "破阵 " + update.breachRank + "/4");
				let assaultLine = update.assaultLine, updateFallbackValue = update.gate && assaultLine === slotGroup(update.gate.left);
				setText("jobGoal", update.breachRank === 4 ? "破阵满级 · 火力全开" : assaultLine && update.assaultChain ? (update.gate && updateFallbackValue ? "← " : "") + items33[items32.indexOf(assaultLine)] + " " + update.assaultChain + "/3" + (update.gate && !updateFallbackValue ? " →" : "") : "同系连过 3 门 · 躲重装");
				byId("jobBar").style.transform = "scaleX(" + update.breachRank / 4 + ")";
			} else setHidden("job", false);
			let updateComputedValue = Math.floor(update.distance);
			updateFallbackValue2 && updateComputedValue !== this.meter && (this.meter = updateComputedValue, setText("where", formatNumber(updateComputedValue) + " m"), setText("zoneName", update.round >= 9 && update.t < 6 ? update.sector.stageName : update.roadBlend < .22 || update.route.invader < 0 ? update.roadName : items8[update.route.invader].name));
			(updateConditionFlag || this.cleared !== update.cleared) && (this.cleared = update.cleared, setText("doors", "首领 ×" + update.cleared));
			let boss = update.boss;
			if (setHidden("boss", !!boss), boss) {
				let updateComputedValue = Math.ceil(boss.hp * 100 / boss.max), updateFallbackValue = update.warning?.weapon?.ward || update.warning?.art && !update.warning.art.open, updateTotal = update.nodes + (updateFallbackValue ? 10 : 0);
				(updateComputedValue !== this.lastPercent || updateTotal !== this.lastLevel) && (this.lastPercent = updateComputedValue, this.lastLevel = updateTotal, setText("bossName", update.commander + (updateFallbackValue ? " · 护幕" : update.nodes ? " · 护盾 " + update.nodes : "")), setText("remaining", updateComputedValue + "%"), byId("bossHP").style.transform = "scaleX(" + updateComputedValue * .01 + ")", byId("boss").classList.toggle("locked", !!(update.nodes || updateFallbackValue)));
			}
			if ((updateFallbackValue2 && update.combo !== this.combo || updateConditionFlag || update.combo < 3 && this.combo >= 3) && (setHidden("combo", update.combo >= 3), update.combo >= 10 && Math.floor(update.combo / 10) > Math.floor(this.combo / 10) && this.pulse(byId("chain"), "#ff9d1d"), this.combo = update.combo, setText("chain", update.combo), setText("multi", "×" + update.damageFactor)), update.combo >= 3) {
				let updateChosenValue = updateFallbackValue ? Math.round(update.chainTime / 2.95 * 48) * 2.5 : Math.round(update.chainTime / 2.95 * 120);
				updateChosenValue !== this.timer && (this.timer = updateChosenValue, this.chainBar.style.transform = "scaleX(" + updateChosenValue / 120 + ")");
			}
			let updateFallbackValue3 = update.energy >= 100 && update.surgeCD === 0 && update.live;
			updateFallbackValue3 !== this.armed && (this.armed = updateFallbackValue3, this.skill.classList.toggle("ready", updateFallbackValue3), setText("fireText", updateFallbackValue3 && !this.touch.matches ? "空格支援" : "火力支援"));
			let updateComputedValue2 = Math.floor(update.energy);
			(updateFallbackValue2 || updateFallbackValue3 || !updateComputedValue2) && updateComputedValue2 !== this.lastSkill && (this.lastSkill = updateComputedValue2, this.skill.style.setProperty("--pct", updateComputedValue2 + "%"));
			let updateChosenValue = updateFallbackValue3 ? "就绪" : update.surgeCD > 0 ? (Math.ceil(update.surgeCD * 10) / 10).toFixed(1) + "s" : updateComputedValue2 + "%";
			(updateFallbackValue2 || updateFallbackValue3 || !updateComputedValue2 || update.surgeCD > 0) && updateChosenValue !== this.counter && (this.counter = updateChosenValue, setText("streak", updateChosenValue));
		}
		railUI(railUI) {
			let rail = railUI.rail, round = railUI.round, railUITimeValue = railUI.t, railUIFallbackValue = round === 7 && rail.deck < 1, railUIFallbackValue2 = this.avoid.first || railUI.warning, railUIFallbackValue3 = railUI.end || railUI.clearedRound, railUITextValue = "", railUITextValue2 = "", railUINumericValue = 0, railUITextValue3 = "gold";
			if (!railUIFallbackValue3) {
				if (round === 6) railUITextValue = "车锁 " + rail.locks + "/" + numericValue11, railUINumericValue = rail.locks === numericValue11 ? 1 : rail.guard ? rail.unlock : rail.lockHits / rail.quota, rail.locks === numericValue11 ? (railUITextValue3 = "blue", railUITextValue2 = railUI.boss ? "击退守车首领" : "护送列车 · 消灭援军") : rail.guard ? (railUITextValue3 = "red", railUITextValue2 = Math.abs(railUI.x - rail.guardX) > 1.51 ? railUI.x > rail.guardX ? "← 对准左侧护锁车" : "对准护锁车 →" : rail.unlock < 1 ? "稳住破盾 " + Math.floor(rail.unlock * 100) + "%" : "集火护锁车") : railUI.gate ? railUITextValue2 = "先过门强化" : rail.open ? railUITextValue2 = railUI.x < 1.92 ? "右移对准金锁 →" : "保持右侧 · 正在拆锁" : (railUITextValue2 = railUITimeValue < rail.nextLock ? "下辆护锁车 " + Math.ceil((rail.nextLock - railUITimeValue) * railUI.route.scroll) + " m" : "拦截左翼精英", railUITextValue3 = "blue");
				else if (round === 7) if (railUITextValue3 = "blue", railUIFallbackValue) railUITextValue = rail.boarding ? "登车中" : "列车已接管", railUITextValue2 = rail.boarding ? "全队跟上 · 转入车顶" : "向右拖过接驳桥 →", railUINumericValue = rail.boarding ? rail.deck : clamp(railUI.x / 4.06, 0, 1);
				else {
					railUITextValue = "电芯 " + rail.cells + "/6";
					let foundItem = railUI.enemies.find((enemy) => enemy.trait === 24 && enemy.hp > 0);
					if (foundItem) {
						let railUIDifference = foundItem.base - railUI.x;
						railUITextValue2 = absFn7(railUIDifference) < 1.95 ? "守住位置 · 击破窃能者" : railUIDifference > 0 ? "右移保护电芯 →" : "← 左移保护电芯";
						railUINumericValue = 1 - foundItem.mark;
						railUITextValue3 = "red";
					} else railUINumericValue = rail.cells / 6, railUITextValue2 = railUI.boss ? "击退车顶首领" : rail.cells >= constantValue5 ? "多守一枚 · 撞击更强" : "守住 4 枚 · 提防跳帮";
				}
				else railUI.boss ? (railUITextValue = "撞盾 " + rail.smashes + "/3", railUI.nodes ? rail.flight > 0 ? (railUITextValue2 = "列车撞击！", railUINumericValue = 1 - rail.flight / numericValue16) : railUITimeValue - rail.impact < numericValue15 ? railUITextValue2 = "撞掉一层 · 准备换边" : rail.window > 0 ? (railUITextValue2 = (rail.anchorX === 0 ? "中间稳住" : rail.anchorX > 0 ? "冲向右边 →" : "← 冲向左边") + " " + rail.window.toFixed(1) + "s", railUINumericValue = rail.window / rail.windowTime) : (railUITextValue3 = "blue", railUINumericValue = rail.smashes === 2 && rail.coast < 1 ? rail.coast : rail.charge / numericValue14, railUITextValue2 = rail.smashes === 2 && rail.coast < 1 ? "先停在左内圈" : rail.charge > 0 ? "停稳 · 拉紧牵引索" : rail.pull < 0 ? "← 左侧拉紧" : "右侧拉紧 →") : (railUITextValue2 = "外壳破碎 · 集火首领", railUINumericValue = 1, railUITextValue3 = "blue")) : (railUITextValue = "道岔 " + rail.relays + "/3", railUITextValue3 = "blue", railUINumericValue = rail.hold, railUITextValue2 = rail.relays >= 3 ? "铁轨接通 · 清理前方" : railUITimeValue < rail.relayAt ? "下一站 " + Math.ceil((rail.relayAt - railUITimeValue) * railUI.route.scroll) + " m" : railUI.gate ? "先过门强化" : Math.abs(railUI.x - rail.relayX) < 1.13 ? "稳住接通道岔" : rail.relayX < 0 ? "← 左侧接通" : rail.relayX > 0 ? "向右接通 →" : "回中间接通");
				if (rail.docking && !railUI.boss) {
					let railUIComputedValue = Math.min(numericValue13, railUI.kills - rail.atKills);
					railUITextValue = "突围 " + railUIComputedValue + "/" + numericValue13;
					railUITextValue2 = "守住 " + Math.ceil(Math.max(0, 30 - railUITimeValue + rail.lastStand)) + " 秒 · 清剿援军";
					railUINumericValue = Math.min(railUIComputedValue / numericValue13, (railUITimeValue - rail.lastStand) / 30);
				}
			}
			let incident = railUI.incident;
			if (incident && !railUIFallbackValue && !railUI.boss && !railUI.gate && !railUIFallbackValue3 && incident.kind < 7 && !rail.guard) if (railUITextValue = items31[incident.kind], railUITextValue3 = "blue", railUINumericValue = clamp((incident.end - railUITimeValue) / (incident.end - incident.time), 0, 1), incident.kind === 3 || incident.kind === 6) {
				railUITextValue3 = "gold";
				let railUIChosenValue = incident.x > railUI.x ? "向右接取 →" : "← 向左接取";
				railUITextValue2 = (absFn7(railUI.x - incident.x) < numericValue3 ? "保持站位" : railUIChosenValue) + " " + Math.max(0, incident.end - railUITimeValue).toFixed(1) + "s";
			} else if (incident.kind < 3) {
				let foundItem = railUI.enemies.find((enemy) => enemy.officer && enemy.hp > 0 && enemy.mark < numericValue2);
				railUITextValue2 = foundItem ? absFn7(railUI.x - foundItem.x) < 1.76 ? "保持瞄准 · 破盾" : railUI.x < foundItem.x ? "右移破盾 →" : "← 左移破盾" : "集火击破 · 获得超频";
			} else railUITextValue2 = incident.kind === 4 ? "优先击破重装" : "横移迎击两翼";
			setHidden("job", !railUIFallbackValue3 && (!railUIFallbackValue2 || railUIFallbackValue));
			let element = byId("job");
			element.dataset.color !== railUITextValue3 && (element.dataset.color = railUITextValue3);
			setText("jobTitle", railUITextValue);
			setText("jobGoal", railUITextValue2);
			let railUITotal = "scaleX(" + Math.floor(railUINumericValue * 60) / 60 + ")";
			if (byId("jobBar").style.transform !== railUITotal && (byId("jobBar").style.transform = railUITotal), railUI.rules === 790) return;
			let railUITextValue4 = "", railUITextValue5 = "", mode = rail.mode;
			if (mode >= 0 ? (railUITextValue4 = (rail.shine > 0 ? "觉醒 · " : "") + items34[mode] + "　" + [
				"",
				"Ⅰ",
				"Ⅱ",
				"Ⅲ"
			][rail.power], railUITextValue5 = items35[mode], rail.lock > 0 ? railUITextValue5 = "锁定集火　" + rail.lock.toFixed(1) + " 秒" : rail.cast > 0 ? railUITextValue5 = mode === 1 ? rail.turn ? "命中 · 拳套回收" : "双拳出击" : mode === 2 ? "俯冲　" + rail.turn + "/3" : "战技触发　×" + rail.fired : rail.cool > 0 ? railUITextValue5 = "自动冷却　" + rail.cool.toFixed(1) + " 秒" : mode === 1 && rail.distance >= 1.4 ? railUITextValue5 = "停稳蓄力　" + Math.min(100, Math.floor(rail.still * 250)) + "%" : mode === 0 && rail.aim > 0 && (railUITextValue5 = "瞄准　" + Math.floor(rail.aim / .45 * 100) + "%")) : (railUITextValue4 = rail.last < 0 ? "同系满 3 点，自动觉醒" : items33[rail.last] + " " + rail.points[rail.last] + "/3　" + items34[rail.last], railUITextValue5 = "强化门 +1　·　宝箱卡 +2　·　本局唯一"), railUI.gate) {
				let slotGroupResult = slotGroup(railUI.choose(railUI.gate)), indexOfResult = items32.indexOf(slotGroupResult);
				railUITextValue5 = (railUI.x < 0 ? "左门 · " : "右门 · ") + (mode >= 0 && mode !== indexOfResult ? items33[indexOfResult] + " +1 · 专精不变" : rail.perk(slotGroupResult, 1));
			} else railUIFallbackValue ? railUITextValue5 = "向右移动登车，战斗才会开始" : railUI.chest ? railUITextValue5 = "移到宝箱前领取奖励" : round === 8 && railUI.nodes && (railUITextValue5 = "普通攻击无法破盾　·　电芯 ×" + rail.cells);
			setText("specTitle", railUITextValue4);
			setText("tacticText", railUITextValue5);
			byId("railDock").classList.toggle("lit", rail.shine > 0 && mode >= 0);
			!railUIFallbackValue2 && !railUI.chest && setHidden("hint", false);
		}
		railMark(railMark, railMark2) {
			if (railMark.warning || this.avoid.first || railMark.clearedRound) return;
			let rail = railMark.rail, colorValue = this.c;
			if (railMark.round === 7 && rail.deck < 1) {
				if (this.inkDirty = true, !rail.boarding) {
					let projectResult = this.rig.project(4.85, .68, .24);
					drawLabel(colorValue, "登车 →", projectResult.x, projectResult.y - 13, clamp(railMark2 * 20, 14, 21), "#ffdd49", 4, "#241509");
				}
				return;
			}
			if (!(railMark.gate && railMark.gate.d < 13)) {
				if (railMark.round === 8 && !railMark.boss && rail.relays < 3 && railMark.t >= rail.relayAt && !railMark.gate) {
					this.inkDirty = true;
					let projectResult = this.rig.project(rail.relayX, .14, 3.64);
					drawLabel(colorValue, "道岔", projectResult.x, projectResult.y, clamp(railMark2 * 19, 13, 20), "#7bffff", 4, "#132637");
				}
				if (railMark.round === 8 && railMark.nodes && !rail.flight && railMark.t - rail.impact > numericValue15) {
					this.inkDirty = true;
					let projectResult = this.rig.project(rail.anchorX, .14, 4.36);
					drawLabel(colorValue, rail.anchorX === 0 || rail.smashes === 2 && rail.coast < 1 ? "稳住" : rail.window ? "冲到这里" : "拉紧", projectResult.x, projectResult.y, clamp(railMark2 * 19, 13, 20), rail.window ? "#ffdf4f" : "#78ffff", 4, "#132637");
				}
				for (let enemy of railMark.enemies) if (enemy.hp > 0 && enemy.trait >= 23) {
					if (enemy.age < numericValue10) {
						this.inkDirty = true;
						let projectResult = this.rig.project(enemy.base, .1, enemy.d);
						colorValue.save();
						colorValue.beginPath();
						colorValue.ellipse(projectResult.x, projectResult.y, 17 * railMark2, 9 * railMark2, 0, 0, Math.PI * 2);
						colorValue.strokeStyle = "#ffbe44";
						colorValue.lineWidth = 2;
						colorValue.stroke();
						colorValue.restore();
						enemy.age < .64 && drawLabel(colorValue, "！", projectResult.x, projectResult.y - 6, clamp(railMark2 * 17, 10, 19), "#ffc344", 3);
					} else if (enemy.trait === 24) {
						this.inkDirty = true;
						let projectResult = this.rig.project(enemy.x, 3.84, enemy.d);
						helperFunction31(colorValue, projectResult.x, projectResult.y, clamp(railMark2 * 75, 50, 86), enemy.hp / enemy.max, 1 - enemy.mark);
						drawLabel(colorValue, "窃能者", projectResult.x, projectResult.y - 10, clamp(railMark2 * 15, 11, 18), "#ffe679", 3);
					}
				}
				if (rail.mode === 0 && (rail.aim > 0 || rail.lock > 0) && rail.focusD > 1.2) {
					let projectResult = this.rig.project(rail.focusX, 2.92, rail.focusD), clampedValue = clamp(railMark2 * 13, 8, 18);
					this.inkDirty = true;
					colorValue.save();
					colorValue.translate(projectResult.x, projectResult.y);
					colorValue.rotate(Math.PI * .25);
					colorValue.strokeStyle = "#211723";
					colorValue.lineWidth = 5;
					colorValue.strokeRect(-clampedValue / 2, -clampedValue / 2, clampedValue, clampedValue);
					colorValue.strokeStyle = rail.lock ? "#ffce36" : "#fff5d9";
					colorValue.lineWidth = 2.5;
					colorValue.strokeRect(-clampedValue / 2, -clampedValue / 2, clampedValue, clampedValue);
					colorValue.restore();
				}
				for (let enemy of railMark.enemies) if (enemy.hp > 0 && (enemy.trait === 21 || enemy.trait === 22)) {
					let projectResult = this.rig.project(enemy.x, 3.8, enemy.d), clampedValue = clamp(railMark2 * 56, 40, 78);
					this.inkDirty = true;
					helperFunction31(colorValue, projectResult.x, projectResult.y, clampedValue, enemy.hp / enemy.max, enemy.trait === 21 ? 1 - rail.unlock : -1, "#ff8632");
					enemy.trait === 21 && drawLabel(colorValue, rail.unlock < 1 ? "护锁车 · 破盾" : "护锁车", projectResult.x, projectResult.y - 11, clamp(railMark2 * 16, 11, 17), "#ffe077", 3);
				}
			}
		}
		targetMark(targetMark, targetMark2) {
			let colorValue = this.c, radius = this.rig, projectResult = radius.project(targetMark.x, .05, 0), absFn7Result = absFn7(radius.project(targetMark.x + 1, .05, 0).x - projectResult.x), options = math45(6, absFn7Result * enemyRadius), first = this.avoid.first, targetMarkChosenValue = waveClear(targetMark) || first && (first.eta >= targetMark.invincible || first.kind === "zone" && targetMark.warning?.fatal) ? "#ff7241" : "#ffdb36", projectResult2 = radius.project(targetMark.x, targetMark.mech ? 3.13 : 2.68, 0), clampedValue = clamp(targetMark2, .72, 1.69);
			if (colorValue.save(), colorValue.lineJoin = "round", colorValue.lineCap = "round", colorValue.save(), colorValue.translate(projectResult.x, projectResult.y), colorValue.lineWidth = 6 * clampedValue, colorValue.strokeStyle = "#091628", colorValue.beginPath(), colorValue.arc(0, 0, options, 0, Math.PI * 2), colorValue.stroke(), colorValue.lineWidth = 3.2 * clampedValue, colorValue.strokeStyle = targetMarkChosenValue, colorValue.stroke(), colorValue.fillStyle = "#ffcf203d", colorValue.fill(), colorValue.beginPath(), colorValue.arc(0, 0, 4.8 * clampedValue, 0, Math.PI * 2), colorValue.fillStyle = "white", colorValue.fill(), colorValue.strokeStyle = "#15203b", colorValue.lineWidth = 2.4 * clampedValue, colorValue.stroke(), colorValue.restore(), targetMark.warning?.weapon || targetMark.hazards.length) {
				colorValue.restore();
				return;
			}
			let clampedValue2 = clamp(projectResult2.x, 23 * clampedValue, this.rig.width - 23 * clampedValue);
			colorValue.save();
			colorValue.translate(clampedValue2, projectResult2.y + 4 * clampedValue);
			colorValue.scale(clampedValue, clampedValue);
			strokePath(colorValue, "M-23 -24H23L20 -5H7L0 3 -7 -5H-20Z", targetMarkChosenValue, 3.4);
			drawLabel(colorValue, "我", 0, -14, 14, "#101d31", .8, "#101d31");
			colorValue.restore();
			colorValue.restore();
		}
		message(message, message2, message3, message4, message5 = false) {
			if (!message || message.t >= message.life) return;
			this.inkDirty = true;
			let colorValue = this.c, messageRatio = message.t / message.life, messageEntry = message.e;
			colorValue.save();
			colorValue.translate(this.rig.width * .5, message2);
			colorValue.globalAlpha = clamp((1 - messageRatio) * 4, 0, 1);
			let messageTotal = .96 + .138 * Math.sin(Math.min(Math.PI, 16 * message.t));
			colorValue.scale(messageTotal, messageTotal);
			let messageChosenValue = message5 ? allModules.find((allModule) => messageEntry.text.startsWith(allModule.name)) : undefined, messageChosenValue2 = messageEntry.color ? "#" + messageEntry.color.toString(16).padStart(6, "0") : "#ffd157", uCoord = math44(this.rig.width * .88, (messageEntry.text.length + (messageChosenValue ? 4.16 : 2.7)) * message3);
			if (message3 = math44(message3, (uCoord - 1.48 * message3) / (messageEntry.text.length * .955)), messageChosenValue) colorValue.save(), colorValue.scale(uCoord / 400, message3 / 30), strokePath(colorValue, "M-200 0 L-170 -37H200L169 37H-200Z", handler27(colorValue, -40, 32, "#142c49ef", "#081628f8"), 3, messageChosenValue2), colorValue.restore(), imageBank[messageChosenValue.id]?.naturalWidth && colorValue.drawImage(imageBank[messageChosenValue.id], -uCoord * .439, -message3 * 1.33, message3 * 3.11, message3 * 2.31), drawLabel(colorValue, messageEntry.text, message3 * 1.23, -message3 * .38, message3, "#ffffff", 4), drawLabel(colorValue, messageChosenValue.note, message3 * 1.23, message3 * .562, message3 * .54, messageChosenValue2, 2);
			else if (messageEntry.k === "boss" || messageEntry.k === "alarm" || messageEntry.k === "rank") {
				let messageConditionFlag = messageEntry.k === "boss", messageFallbackValue = messageConditionFlag || messageEntry.k === "alarm", messageProduct = uCoord * .5, messageChosenValue = messageFallbackValue ? "#ff7948" : messageChosenValue2;
				colorValue.save();
				colorValue.scale(messageProduct / 200, message3 / 31);
				strokePath(colorValue, "M-214 0L-178 -30H214L178 30H-214Z", handler27(colorValue, -32, 32, messageFallbackValue ? "#631827f1" : "#0d4152e8", "#0a1028ef"), 2, messageChosenValue);
				colorValue.fillStyle = messageChosenValue;
				for (let messageNumericValue = 0; messageNumericValue < 2; messageNumericValue++) {
					for (let messageNumericValue = 0; messageNumericValue < 3; messageNumericValue++) colorValue.globalAlpha = clamp((1 - messageRatio) * 4, 0, 1) * (.48 + .46 * Math.sin(this.time * 14 + messageNumericValue)), colorValue.fillRect(143 + messageNumericValue * 13, -9, 8, 18);
					colorValue.scale(-1, 1);
				}
				colorValue.restore();
				drawLabel(colorValue, messageEntry.text, 0, 0, message3 * .86, handler27(colorValue, -message3 * .5, message3 * .58, "#fff", messageChosenValue), message3 * .135);
			} else {
				let distance = handler27(colorValue, -message3 * .56, message3 * .5, "#ffffff", messageChosenValue2);
				drawLabel(colorValue, messageEntry.text, 0, 0, message3, distance, message3 * .198);
				colorValue.lineWidth = message3 * .03;
				colorValue.strokeStyle = distance;
				colorValue.strokeText(translate(messageEntry.text), 0, 0);
			}
			colorValue.restore();
			message.t += message4;
		}
		objective(objective, objective2) {
			let colorValue = this.c, radius = this.rig, incident = objective.incident, late = objective.late;
			if (objective.warning || objective.hazards.length || this.avoid.first || objective.end || objective.chest) return;
			if (incident?.kind === constantValue2 && objective.sector.fork.task < 0) {
				this.inkDirty = true;
				let fork = objective.sector.fork;
				for (let objectiveItem of [-1, 1]) {
					let projectResult = radius.project(3.4 * objectiveItem, .16, 6.43), objectiveChosenValue = objectiveItem < 0 ? "#ffda58" : "#57ffe4", clampedValue = clamp(objective2, .7, 1.28);
					colorValue.save();
					colorValue.translate(projectResult.x, projectResult.y);
					colorValue.scale(clampedValue, clampedValue);
					strokePath(colorValue, "M-53 -24H53L47 5H-47Z", "#051a35eb", 2.5, objectiveChosenValue);
					drawLabel(colorValue, objectiveItem < 0 ? "强敌增伤" : "回复补盾", 0, -9, 16, objectiveChosenValue, 2);
					fork.side === objectiveItem && (colorValue.fillStyle = objectiveChosenValue, colorValue.fillRect(-41, 7, 82 * fork.progress, 3.6));
					colorValue.restore();
				}
				return;
			}
			if (incident && incident.kind >= 11) {
				this.inkDirty = true;
				let sector = objective.sector, projectResult = radius.project(sector.target, .16, 4.35), projectResult2 = radius.project(sector.target + sector.radius, .16, 4.35), absFn7Result = absFn7(projectResult.x - projectResult2.x), objectiveChosenValue = sector.hot ? "#6affed" : "#ffc44e";
				colorValue.save();
				colorValue.translate(projectResult.x, projectResult.y);
				colorValue.beginPath();
				colorValue.ellipse(0, 0, absFn7Result, .38 * absFn7Result, 0, 0, Math.PI * 2);
				colorValue.fillStyle = "#0b2244af";
				colorValue.fill();
				colorValue.strokeStyle = objectiveChosenValue;
				colorValue.lineWidth = 2.4 * objective2;
				colorValue.stroke();
				colorValue.fillStyle = "#092244";
				colorValue.fillRect(-30 * objective2, -31 * objective2, 60 * objective2, 5 * objective2);
				colorValue.fillStyle = objectiveChosenValue;
				colorValue.fillRect(-30 * objective2, -31 * objective2, 60 * objective2 * sector.progress, 5 * objective2);
				drawLabel(colorValue, (incident.kind === constantValue2 ? sector.title : items18[sector.reward]) + " " + Math.ceil(incident.end - objective.t) + "s", 0, -45 * objective2, 15 * objective2, objectiveChosenValue, 3);
				colorValue.restore();
				return;
			}
			if (objective.boss && objective.duel.active) {
				this.inkDirty = true;
				let duel = objective.duel, projectResult = radius.project(duel.target, .17, 8.2), absFn7Result = absFn7(radius.project(duel.target + 1.39, .17, 8.2).x - projectResult.x), clampedValue = clamp(objective2, .72, 1.54);
				if (absFn7(duel.target - objective.x) < 1.4) {
					colorValue.save();
					colorValue.strokeStyle = "#95ffeb";
					colorValue.lineWidth = 2.3 * clampedValue;
					for (let objectiveItem of [-1, 1]) {
						let objectiveTotal = projectResult.x + objectiveItem * absFn7Result * 1.5;
						colorValue.beginPath();
						colorValue.moveTo(objectiveTotal, projectResult.y - 4 * clampedValue);
						colorValue.lineTo(objectiveTotal - objectiveItem * 7 * clampedValue, projectResult.y + 2 * clampedValue);
						colorValue.lineTo(objectiveTotal, projectResult.y + 9 * clampedValue);
						colorValue.stroke();
					}
					colorValue.restore();
					return;
				}
				colorValue.save();
				colorValue.translate(projectResult.x, projectResult.y);
				colorValue.fillStyle = "#042a46b8";
				colorValue.lineWidth = 2.3 * clampedValue;
				colorValue.strokeStyle = "#61ffe5";
				colorValue.beginPath();
				colorValue.ellipse(0, 0, absFn7Result, absFn7Result * .36, 0, 0, Math.PI * 2);
				colorValue.fill();
				colorValue.stroke();
				colorValue.beginPath();
				colorValue.lineWidth = 3.6 * clampedValue;
				colorValue.strokeStyle = "#ffde75";
				colorValue.ellipse(0, 0, absFn7Result * .81, absFn7Result * .28, 0, -Math.PI * .5, Math.PI * (2 * duel.progress - .5));
				colorValue.stroke();
				colorValue.scale(clampedValue, clampedValue);
				strokePath(colorValue, "M-11 -25L0 -19 11 -25 11 -19 0 -12 -11 -19Z", "#ffed9b", 2, "#1c2640");
				drawLabel(colorValue, duel.goal > .43 ? "跟随破甲" : duel.goal > .2 ? "停稳破甲" : "触碰破甲", 0, -39, 15, "#7dfff2", 3);
				colorValue.restore();
				return;
			}
			if (!late.tier) return;
			if (objective.boss && late.weak && late.weak.hp > 0) {
				this.inkDirty = true;
				let weak = late.weak, projectResult = radius.project(late.markX, weak.y, weak.d), clampedValue = clamp(absFn7(radius.project(late.markX + .94, weak.y, weak.d).x - projectResult.x), 13 * objective2, 33 * objective2);
				colorValue.save();
				colorValue.translate(projectResult.x, projectResult.y);
				colorValue.lineWidth = 2.2 * objective2;
				colorValue.strokeStyle = "#ffda53";
				colorValue.beginPath();
				for (let objectiveNumericValue = 0; objectiveNumericValue < 4; objectiveNumericValue++) {
					let objectiveTotal = objective.t * 1.86 + objectiveNumericValue * Math.PI * .5;
					colorValue.moveTo(Math.cos(objectiveTotal) * clampedValue, Math.sin(objectiveTotal) * clampedValue);
					colorValue.arc(0, 0, clampedValue, objectiveTotal, objectiveTotal + 1.05);
				}
				colorValue.strokeStyle = "#392003";
				colorValue.lineWidth = 5 * objective2;
				colorValue.stroke();
				colorValue.strokeStyle = "#ffe266";
				colorValue.lineWidth = 2.5 * objective2;
				colorValue.stroke();
				colorValue.beginPath();
				colorValue.arc(0, 0, clampedValue * .76, -Math.PI * .5, -Math.PI * .5 + 6.283 * late.lock / .47);
				colorValue.strokeStyle = "#68ffe1";
				colorValue.lineWidth = 3 * objective2;
				colorValue.stroke();
				strokePath(colorValue, "M0 -5L5 0 0 5 -5 0Z", "#ffe062", 2, "#492608");
				colorValue.restore();
				return;
			}
			if (!incident || incident.kind < 7 || objective.gate) return;
			this.inkDirty = true;
			let objectiveConditionFlag2 = incident.kind === 7, objectiveChosenValue = objectiveConditionFlag2 ? 2 : 1, clampedValue = clamp(objective2, .72, 1.48);
			for (let objectiveConstantValue = 0; objectiveConstantValue < objectiveChosenValue; objectiveConstantValue++) {
				let objectiveChosenValue = objectiveConditionFlag2 ? objectiveConstantValue ? 3.22 : -3.22 : late.goal, projectResult = radius.project(objectiveChosenValue, .12, 8.25), objectiveConditionFlag = absFn7(objective.x - objectiveChosenValue) < 1.45, objectiveChosenValue2 = objectiveConditionFlag2 ? objectiveConstantValue ? "#74fbbc" : "#ffca52" : incident.kind === 8 ? "#5df5ff" : incident.kind === 9 ? "#ffda60" : "#f5a2ff", objectiveChosenValue3 = objectiveConditionFlag2 ? late.count === Math.sign(objectiveChosenValue) ? late.progress : 0 : incident.kind === 10 ? late.count / 4 : late.progress;
				colorValue.save();
				colorValue.translate(projectResult.x, projectResult.y);
				colorValue.scale(clampedValue, clampedValue);
				colorValue.beginPath();
				colorValue.arc(0, 0, 21, 0, Math.PI * 2);
				colorValue.fillStyle = "#07172ded";
				colorValue.fill();
				colorValue.strokeStyle = objectiveConditionFlag ? "#f7ffff" : objectiveChosenValue2;
				colorValue.lineWidth = 2.5;
				colorValue.stroke();
				colorValue.beginPath();
				colorValue.arc(0, 0, 26, -Math.PI * .5, -Math.PI * .5 + 6.283 * objectiveChosenValue3);
				colorValue.strokeStyle = objectiveChosenValue2;
				colorValue.lineWidth = 4;
				colorValue.stroke();
				objectiveConditionFlag2 ? strokePath(colorValue, objectiveConstantValue ? "M0 -13L12 -9 10 4 0 14 -10 4 -12 -9ZM-2 -7V7L6 2 7 -5Z" : "M2 -14L-11 2H-2L-5 14 11 -4H3L7 -14Z", objectiveChosenValue2) : incident.kind === 8 ? strokePath(colorValue, "M0 -15L4 -5 15 0 4 5 0 15 -4 5 -15 0 -4 -5Z", objectiveChosenValue2) : drawLabel(colorValue, late.count + 1 + "/" + (incident.kind === 9 ? 3 : 4), 0, 0, 16, objectiveChosenValue2, 2);
				colorValue.restore();
			}
		}
		telegraph(telegraph, telegraph2) {
			let colorValue = this.c, radius = this.rig, warning = telegraph.warning, safe = warning.safe;
			if (fallbackHelper4(warning) && byId("scene").dataset.renderer === "canvas2d" && helperFunction15(colorValue, radius, telegraph, this.raid), safe === undefined) return;
			let telegraphDifference3 = 1 - warning.ttl / warning.time;
			if (colorValue.save(), warning.wind) {
				let telegraphProduct3 = warning.wind * (warning.weather === 5 && telegraphDifference3 > .51 ? -1 : 1);
				colorValue.save();
				colorValue.strokeStyle = "#c2ffff";
				colorValue.lineWidth = 1.66 * telegraph2;
				colorValue.lineCap = "round";
				for (let telegraphNumericValue = 0; telegraphNumericValue < 8; telegraphNumericValue++) {
					let telegraphProduct = this.rig.width * ((telegraphDifference3 * 2 + telegraphNumericValue * .329) % 1), telegraphProduct2 = this.rig.height * (.271 + telegraphNumericValue * .035), telegraphChosenValue = telegraphProduct3 > 0 ? telegraphProduct : this.rig.width - telegraphProduct;
					colorValue.globalAlpha = .28 + .39 * (telegraphNumericValue % 2);
					colorValue.beginPath();
					colorValue.moveTo(telegraphChosenValue - telegraphProduct3 * 38 * telegraph2, telegraphProduct2);
					colorValue.lineTo(telegraphChosenValue, telegraphProduct2);
					colorValue.stroke();
				}
				colorValue.restore();
			}
			if (starCollectible(warning)) {
				let projectResult = radius.project(warning.star, .1, 2.14);
				colorValue.translate(projectResult.x, projectResult.y);
				colorValue.scale(telegraph2, telegraph2);
				colorValue.beginPath();
				colorValue.arc(0, 0, 21 + 2 * math46(telegraph.t * 9), 0, Math.PI * 2);
				colorValue.strokeStyle = "#ffe379";
				colorValue.lineWidth = 2;
				colorValue.stroke();
				strokePath(colorValue, "M0 -17L5 -5 17 -4 8 4 10 16 0 10 -10 16 -8 4 -17 -4 -5 -5Z", "#ffe04a", 3, "#643007");
			} else if (warning.tracking) {
				let projectResult = radius.project(warning.spots[0], .08, 2.2);
				colorValue.strokeStyle = "#ffdc64";
				colorValue.lineWidth = 3 * telegraph2;
				colorValue.setLineDash([5 * telegraph2, 4 * telegraph2]);
				colorValue.beginPath();
				colorValue.ellipse(projectResult.x, projectResult.y, 44 * telegraph2, 17 * telegraph2, 0, 0, Math.PI * 2);
				colorValue.stroke();
			} else {
				let projectResult = radius.project(safe, .15, 3.35);
				colorValue.translate(projectResult.x, projectResult.y);
				colorValue.scale(telegraph2, telegraph2);
				warning.hold && (strokePath(colorValue, "M0 -12L11 -8 9 5 0 13 -9 5 -11 -8Z", "#1c6c68", 2, "#8dffe1"), colorValue.fillStyle = "#092137", colorValue.fillRect(-23, 17, 46, 8), colorValue.fillStyle = "#7bffe1", colorValue.fillRect(-21, 19, 42 * (warning.charge || 0) / warning.hold, 4));
			}
			if (colorValue.restore(), colorValue.save(), warning.art && helperFunction18(colorValue, radius, warning, warning.art, telegraph2), warning.style !== undefined) {
				let getBossResult = getBoss(telegraph.round), bossPalette2 = bossPalette[warning.style], projectResult3 = radius.project(telegraph.x, .05, 0), projectResult4 = radius.project(telegraph.x, telegraph.mech ? 3.13 : 2.68, 0), uCoord = math45(24 * telegraph2, absFn7(radius.project(telegraph.x + .83, .05, 0).x - projectResult3.x));
				if (!fallbackHelper4(warning)) for (let spot of warning.spots) {
					let projectResult = radius.project(spot, .1, 1.45), projectResult2 = radius.project(spot, warning.style === 0 ? 11 * (1 - telegraphDifference3 * telegraphDifference3) : warning.style === 8 ? 9 * (1 - telegraphDifference3) : 1.18, warning.style === 6 ? -5 + 6 * telegraphDifference3 : 1.45 + (warning.style === 0 || warning.style === 8 ? 0 : 17 * (1 - telegraphDifference3))), keyIndex = math45(absFn7(projectResult2.x - projectResult3.x) - uCoord, projectResult4.y - projectResult2.y - 32 * telegraph2, projectResult2.y - projectResult3.y - uCoord);
					if (keyIndex <= 0) continue;
					let telegraphDifference = projectResult2.x - projectResult.x, telegraphDifference2 = projectResult2.y - projectResult.y;
					colorValue.save();
					colorValue.translate(projectResult2.x, projectResult2.y);
					colorValue.rotate(Math.atan2(-telegraphDifference, telegraphDifference2));
					colorValue.scale(telegraph2, telegraph2);
					colorValue.globalAlpha = .92 * math44(1, keyIndex / (15 * telegraph2));
					warning.style === 0 ? (strokePath(colorValue, "M-9 0L-13 20 -5 13 0 49 8 19 12 26 9 0Z", "#ff5b1b", 2, "#c23517"), strokePath(colorValue, "M-10 0L-5 -9 5 -10 11 1 6 9 0 24 -6 8Z", "#ffcf44", 2, "#ff8021"), strokePath(colorValue, "M-6 0 L-1 -6 6 -2 1 9Z", "#fff4c0")) : warning.style === 1 || warning.style === 6 ? strokePath(colorValue, "M-6 -9L-2 -14H2L6 -9V8L3 13H-3L-6 8Z", bossPalette2, 2, "#52142a") : (strokePath(colorValue, items53[warning.style], bossPalette2, 3, "#122040"), strokePath(colorValue, "M0 -6L3 0 0 6 -3 0Z", "#fff"));
					colorValue.restore();
				}
				let telegraphChosenValue = warning.art ? translate(warning.pursuit) + (warning.total > 1 ? "  " + warning.step + "/" + warning.total : "") : translate((warning.fatal ? "必杀 · " : "") + (warning.weather !== undefined ? warning.label : warning.pursuit || (warning.fatal ? getBossResult.finisher : getBossResult.skill))), telegraphComputedValue = Math.min(20 * telegraph2, this.rig.width * .72 / telegraphChosenValue.length), telegraphProduct = this.rig.height * (this.rig.width < this.rig.height ? .156 : .164), telegraphProduct2 = (telegraphChosenValue.length * .5 + .72) * telegraphComputedValue;
				colorValue.fillStyle = warning.fatal ? "#4b1123eb" : "#051a32eb";
				colorValue.fillRect(this.rig.width / 2 - telegraphProduct2, telegraphProduct - telegraphComputedValue * .78, 2 * telegraphProduct2, telegraphComputedValue * 1.56);
				colorValue.fillStyle = warning.fatal ? "#ffbe62" : bossPalette2;
				colorValue.fillRect(this.rig.width / 2 - telegraphProduct2, telegraphProduct + telegraphComputedValue * .69, 2 * telegraphProduct2 * (1 - telegraphDifference3), Math.max(1, telegraph2 * 2));
				drawLabel(colorValue, telegraphChosenValue, this.rig.width / 2, telegraphProduct, telegraphComputedValue, warning.fatal ? "#ffea9f" : bossPalette2, 2);
			}
			colorValue.restore();
		}
		draw(draw, draw2) {
			let width = this.rig.width, height = this.rig.height, colorValue = this.c, clampedValue = clamp(math44(height / 800, width / 708), .61, 1.74), drawConditionFlag = width < height;
			this.time += draw2;
			this.inkDirty && colorValue.clearRect(0, 0, width, height);
			this.inkDirty = this.feedback.draw(colorValue, this.rig, draw, draw2, clampedValue, this.motionOK ? this.profile.fx : 0, !!(this.avoid.first || draw.warning || draw.hazards.length));
			this.motionOK && flagHelper2(colorValue, this.rig, draw, clampedValue, this.profile.fx * (byId("scene").dataset.renderer === "canvas2d" ? 1 : .47)) && (this.inkDirty = true);
			draw.warning && (this.inkDirty = true);
			let drawChosenValue = this.motionOK && !draw.warning && !this.avoid.first ? clamp(this.motion + absFn7(draw.steer.bank) * .21 + +(draw.overdrive > 0) * .1, 0, 1) * this.profile.fx : 0;
			if (drawChosenValue > .04) {
				this.inkDirty = true;
				colorValue.save();
				colorValue.translate(width * .5, height * .314);
				colorValue.lineCap = "round";
				let drawTotal2 = .02 + .103 * drawChosenValue;
				for (let drawNumericValue = 0; drawNumericValue < 8; drawNumericValue++) {
					let drawRemainder = (this.time * 1.9 + drawNumericValue * .618) % 1, drawTotal = .38 + .28 * drawRemainder;
					colorValue.strokeStyle = drawNumericValue % 3 ? "#fff" : "#52f5ff";
					colorValue.globalAlpha = drawChosenValue * (1 - drawRemainder) * .642;
					colorValue.lineWidth = clampedValue * (.78 + drawNumericValue % 3 * .815);
					colorValue.beginPath();
					for (let drawValue = drawNumericValue; drawValue < 48; drawValue += 8) {
						let drawProduct = drawValue * 1.71, drawProduct2 = math47(drawProduct) * width, drawProduct3 = math46(drawProduct) * height;
						colorValue.moveTo(drawProduct2 * drawTotal, drawProduct3 * drawTotal);
						colorValue.lineTo(drawProduct2 * (drawTotal + drawTotal2), drawProduct3 * (drawTotal + drawTotal2));
					}
					colorValue.stroke();
				}
				colorValue.restore();
			}
			if (this.motion = math45(0, this.motion - draw2 * 1.85), draw.chest && draw.chest.age > .38 && draw.chest.d > 3) {
				this.inkDirty = true;
				let chest = draw.chest, projectResult = this.rig.project(chest.x, chest.y + 2.79, chest.d);
				projectResult && drawLabel(colorValue, "首领宝箱", clamp(projectResult.x, 54 * clampedValue, this.rig.width - 54 * clampedValue), projectResult.y, 21 * clampedValue, "#ffe998", 4);
			}
			if (draw.coreDrop > 0 && draw.live) {
				this.inkDirty = true;
				let coreX = draw.coreX, drawProduct = 8.64 * draw.coreDrop, projectResult = this.rig.project(coreX, .81 + .14 * math46(draw.t * 8), drawProduct), drawProduct3 = clampedValue * (drawConditionFlag ? 16 : 23) * (1.24 - .156 * draw.coreDrop);
				if (!(absFn7(draw.x - coreX) < 1.58 && drawProduct < 4)) {
					colorValue.save();
					colorValue.translate(projectResult.x, projectResult.y);
					colorValue.rotate(math46(draw.t * 4) * .15);
					colorValue.globalAlpha = draw.warning || this.avoid.first ? .6 : 1;
					colorValue.fillStyle = "#492305";
					colorValue.strokeStyle = "#ffcf39";
					colorValue.lineWidth = clampedValue * 2.2;
					colorValue.beginPath();
					colorValue.arc(0, 0, drawProduct3, 0, Math.PI * 2);
					colorValue.fill();
					colorValue.stroke();
					colorValue.fillStyle = "#ffdb46";
					colorValue.strokeStyle = "#fff5ad";
					colorValue.lineWidth = clampedValue * 1.3;
					colorValue.beginPath();
					for (let drawNumericValue = 0; drawNumericValue < 10; drawNumericValue++) {
						let drawProduct = (drawNumericValue * .2 - .5) * Math.PI, drawProduct2 = drawProduct3 * (drawNumericValue % 2 ? .4 : .89);
						colorValue.lineTo(math47(drawProduct) * drawProduct2, math46(drawProduct) * drawProduct2);
					}
					colorValue.closePath();
					colorValue.fill();
					colorValue.stroke();
					colorValue.fillStyle = "#fff";
					colorValue.beginPath();
					colorValue.arc(0, -drawProduct3 * .06, drawProduct3 * .194, 0, Math.PI * 2);
					colorValue.fill();
					colorValue.restore();
				}
			}
			!draw.end && (!draw.clearedRound || draw.chest) && byId("scene").dataset.renderer === "canvas2d" && (this.inkDirty = true, this.targetMark(draw, clampedValue));
			(draw.rail.on || draw.rail.mode === 0) && this.railMark(draw, clampedValue);
			let incident = draw.incident;
			if ((incident?.kind === 3 || incident?.kind === 6) && !draw.warning && !this.avoid.first) {
				this.inkDirty = true;
				let projectResult = this.rig.project(incident.x, .12, 3.6), projectResult2 = this.rig.project(incident.x + numericValue3, .12, 3.6), absFn7Result = absFn7(projectResult.x - projectResult2.x);
				colorValue.save();
				colorValue.strokeStyle = "#ffe486";
				colorValue.lineWidth = 3 * clampedValue;
				colorValue.beginPath();
				colorValue.ellipse(projectResult.x, projectResult.y, absFn7Result, absFn7Result * .46, 0, 0, Math.PI * 2);
				colorValue.stroke();
				absFn7(incident.x - draw.x) > numericValue3 && drawLabel(colorValue, "补给", projectResult.x, projectResult.y, 19 * clampedValue, "#ffe580", 3);
				colorValue.restore();
			}
			let drawConstantValue = 0;
			for (let enemy of draw.enemies) {
				if (enemy.d < -.08 || enemy.d > 30 || enemy.hp <= 0 || !enemy.trait && !enemy.elite && enemy.kind !== "cache" && enemy.kind !== "block" && enemy.kind !== "node" || enemy.trait >= 21 || enemy.trait && (enemy.d < 4.8 || enemy.trait >= 8 && enemy.trait <= 10) || draw.gate && enemy.d > draw.gate.d + .45) continue;
				if (enemy.officer && !draw.warning) {
					this.inkDirty = true;
					let projectResult = this.rig.project(enemy.x, 3.92, enemy.d), drawValue = math45(clampedValue, .72), projectResultXCoord = projectResult.x, projectResultYCoord = projectResult.y, drawConditionFlag = enemy.mark < numericValue2, drawChosenValue = enemy.officer >= 4 ? "#f5a8ff" : drawConditionFlag ? "#ffce39" : "#5bffde";
					colorValue.save();
					colorValue.translate(projectResultXCoord, projectResultYCoord);
					colorValue.scale(drawValue, drawValue);
					helperFunction31(colorValue, 0, -14, 70, enemy.hp / enemy.max, enemy.officer >= 4 ? clamp(enemy.nextPulse / 2.1, 0, 1) : 1 - enemy.mark / numericValue2);
					enemy.officer >= 4 && drawLabel(colorValue, "残影", 0, -26, 16, drawChosenValue, 3);
					strokePath(colorValue, "M-10 0H10L0 9Z", drawChosenValue, 2, "#071629");
					colorValue.restore();
					continue;
				}
				if (enemy.kind !== "block" && draw.round >= 6 && (draw.warning?.style !== undefined || incident || enemy.kind !== "node" && (draw.boss || ++drawConstantValue > 2))) continue;
				let projectResult = this.rig.project(enemy.x, enemy.elite ? 3.69 : enemy.kind === "block" ? 1.52 : enemy.kind === "node" ? enemy.y + 1.6 : 2.19, enemy.d);
				this.inkDirty = true;
				let drawProduct = clampedValue * (enemy.elite ? 84 : 56);
				if (enemy.kind === "block") {
					drawLabel(colorValue, "!", projectResult.x, projectResult.y, 30 * clampedValue, "#fff", 7, "#e52517", true);
					continue;
				}
				drawLabel(colorValue, draw.late.weak === enemy ? "弱点" : enemy.trait ? items40[enemy.trait] : enemy.kind === "cache" ? "补给" : enemy.kind === "node" ? "核心" : "重装", projectResult.x, projectResult.y, clampedValue * 17.4, enemy.kind === "cache" ? "#ffea46" : "#ffad66", 4);
				helperFunction31(colorValue, projectResult.x, projectResult.y + 11 * clampedValue, drawProduct, enemy.hp / enemy.max, -1, enemy.kind === "cache" ? "#ffca24" : enemy.kind === "node" ? "#ca70ff" : "#ff6534");
			}
			draw.warning?.weapon && draw.boss ? helperFunction17(colorValue, this.rig, draw, draw.warning.weapon, clampedValue, byId("scene").dataset.renderer === "canvas2d") : draw.warning ? this.telegraph(draw, clampedValue) : draw.late.tier && this.objective(draw, clampedValue);
			for (let float of this.floats) {
				if (this.avoid.first || draw.warning) {
					float.t += draw2;
					continue;
				}
				this.inkDirty = true;
				let projectResult = this.rig.project(float.e.x, 2.24, float.e.d);
				colorValue.globalAlpha = clamp(2.7 * (1 - float.t / float.life), 0, 1);
				let drawChosenValue = float.e.k === "perfect" ? "#fff34e" : "#ffdc6d", projectResult2 = this.rig.project(draw.x, draw.mech ? 3.65 : 3.29, 0), drawValue = math44(projectResult.y - (36 + float.t * 76) * clampedValue, projectResult2.y - 42 * clampedValue);
				draw.gate && drawValue < height * .43 || drawLabel(colorValue, float.e.text, clamp(projectResult.x, 52, width - 52), drawValue, clampedValue * 21, drawChosenValue, 4.4);
				float.t += draw2;
			}
			if (colorValue.globalAlpha = 1, this.floats.length) {
				let drawConstantValue = 0;
				for (let float of this.floats) float.t < float.life && (this.floats[drawConstantValue++] = float);
				this.floats.length = drawConstantValue;
			}
			let drawFallbackValue = this.spot?.e.k === "alarm" && this.spot.t < this.spot.life;
			drawFallbackValue && draw.warning && (this.spot = undefined);
			drawFallbackValue && this.msg?.e.k === "support" && (this.msg = undefined);
			(this.avoid.first || draw.warning) && (this.msg = undefined, this.spot = undefined, this.count = undefined);
			draw.rules === 790 && (draw.purist.active || draw.elapsed - draw.purist.lost < 1.48) && (this.inkDirty = true, negatedFlagHelper(colorValue, this.rig, draw, clampedValue, this.motionOK && this.profile.fx > 0, !!(draw.warning || this.avoid.first)) && (this.msg = undefined, this.spot = undefined, this.count = undefined));
			this.message(this.msg, height * (drawConditionFlag ? .253 : .184), 27 * clampedValue, draw2, true);
			this.message(this.spot, height * (drawFallbackValue ? drawConditionFlag ? .708 : .774 : draw.boss ? drawConditionFlag ? .249 : .196 : drawConditionFlag ? .295 : .269), drawFallbackValue ? 25 * clampedValue : 29 * clampedValue, draw2);
			this.message(this.count, height * (drawConditionFlag ? .235 : .179), 33 * clampedValue, draw2);
			draw.hazards.length && !draw.end && (this.inkDirty = true, helperFunction16(colorValue, this.rig, draw, clampedValue, byId("scene").dataset.renderer === "canvas2d"));
			this.contacts.draw(colorValue, this.rig, draw2, this.motionOK ? this.profile.fx : 0) && (this.inkDirty = true);
		}
	};
