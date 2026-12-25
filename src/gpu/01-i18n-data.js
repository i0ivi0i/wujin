/* ===== 《无尽公路》gpu 模块组：构建时按序拼接（build.py），共享同一IIFE作用域 ===== */
	var supportedLangs = [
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
	], langStorageKey = "gatefront.lang.v1", hasDocument = typeof document < "u", currentLang = "zh-CN", langSetting = "auto", translationCache = new Map(), translationCache2 = new Map(), hanziRegex = /[\u3400-\u9fff]/, translationCache3 = new Map();
	var stageWords = [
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
	function detectLanguage(detectLanguage2) {
		for (let detectLanguageItem2 of detectLanguage2) {
			let detectLanguageItem = detectLanguageItem2.toLowerCase().split("-")[0];
			if (detectLanguageItem === "zh") return /tw|hk|mo|hant/i.test(detectLanguageItem2) ? "zh-TW" : "zh-CN";
			if (supportedLangs.includes(detectLanguageItem)) return detectLanguageItem;
		}
		return "en";
	}
	function setLanguage(language, language2 = false) {
		langSetting = supportedLangs.includes(language) ? language : "auto";
		let languageChosenValue = langSetting === "auto" ? detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]) : langSetting;
		if (language2 && hasDocument) try {
			__dyStore.setItem(langStorageKey, langSetting);
		} catch {}
		window.__erSetDocumentLanguage?.(languageChosenValue);
		if (languageChosenValue === currentLang || (currentLang = languageChosenValue, translationCache2.clear(), translationCache.clear(), translationCache3.clear(), languageChosenValue === "zh-CN")) return;
		if (languageChosenValue === "zh-TW") {
			for (let languageNumericValue = 0; languageNumericValue < simplifiedToTraditional.length; languageNumericValue += 2) translationCache.set(simplifiedToTraditional[languageNumericValue], simplifiedToTraditional[languageNumericValue + 1]);
			return;
		}
		let languageDifference = supportedLangs.indexOf(languageChosenValue) - 1;
		for (let languageItem of (gameTranslationTable + `
` + menuTranslationTable + `
` + upgradeTranslationTable + `
` + guideTranslationTable).split(`
`)) {
			let parts = languageItem.split("|"), part = parts[0];
			translationCache.set(part, parts[languageDifference] || parts[1]);
			let languageFallbackValue = translationCache3.get(part[0]) || [];
			languageFallbackValue.push(part);
			translationCache3.set(part[0], languageFallbackValue);
		}
		for (let entryValue of translationCache3.values()) entryValue.sort((leftItem, rightItem) => rightItem.length - leftItem.length);
	}
	if (hasDocument) {
		let textValue13 = "auto";
		try {
			textValue13 = __dyStore.getItem(langStorageKey) || textValue13;
		} catch {}
		setLanguage(textValue13);
	}
	var stageLabel = (stageLabel2) => currentLang === "zh-CN" ? "第 " + stageLabel2 + " 关" : currentLang === "zh-TW" ? "第 " + stageLabel2 + " 關" : stageWords[supportedLangs.indexOf(currentLang)] + " " + stageLabel2;
	function translate(text) {
		if (currentLang === "zh-CN" || !text || !hanziRegex.test(text)) return text;
		let translateEntry = translationCache2.get(text);
		if (translateEntry !== undefined) return translateEntry;
		let trimResult = text.trim(), translateTextValue = "";
		if (currentLang === "zh-TW") translateTextValue = text.replace(/[\u3400-\u9fff]/g, (matchText) => translationCache.get(matchText) || matchText).replace(/游戲/g, "遊戲").replace(/默認/g, "預設").replace(/質量/g, "品質").replace(/加載/g, "載入").replace(/後臺/g, "後台");
		else if (translationCache.has(trimResult)) translateTextValue = text.replace(trimResult, () => translationCache.get(trimResult));
		else {
			let replaceResult = text.replace(/(\d+)\s*分\s*(\d+)\s*秒/g, "$1m $2s").replace(/第\s*(\d+)\s*关/g, (matchText, captureGroup) => stageLabel(+captureGroup)).replace(/第\s*([\d,]+)\s*名/g, "#$1");
			for (let translateConstantValue = 0; translateConstantValue < replaceResult.length;) {
				let translateItem = replaceResult[translateConstantValue], colorValue = translationCache3.get(translateItem)?.find((translate2) => replaceResult.startsWith(translate2, translateConstantValue));
				if (!colorValue) {
					translateTextValue += translateItem;
					translateConstantValue++;
					continue;
				}
				let lengthValue = translationCache.get(colorValue);
				/[0-9a-zA-Z]$/.test(translateTextValue) && /^[0-9a-zA-Z]/.test(lengthValue) && (translateTextValue += " ");
				translateTextValue += lengthValue;
				translateConstantValue += colorValue.length;
				/[a-zA-Z]$/.test(lengthValue) && /[0-9a-zA-Z]/.test(replaceResult[translateConstantValue] || "") && (translateTextValue += " ");
			}
			translateTextValue = translateTextValue.replace(/[。]/g, ". ").replace(/[，]/g, ", ").replace(/[　]/g, " ").replace(/ {2,}/g, " ");
		}
		return translationCache2.size > 1500 && translationCache2.clear(), translationCache2.set(text, translateTextValue), translateTextValue;
	}
