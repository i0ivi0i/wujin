/* ===== 《无尽公路》gpu 模块组：构建时按序拼接（build.py），共享同一IIFE作用域 ===== */
"use strict";
(() => {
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
	function detectLanguage(i) {
		for (let e of i) {
			let t = e.toLowerCase().split("-")[0];
			if (t === "zh") return /tw|hk|mo|hant/i.test(e) ? "zh-TW" : "zh-CN";
			if (supportedLangs.includes(t)) return t;
		}
		return "en";
	}
	function setLanguage(i, e = false) {
		langSetting = supportedLangs.includes(i) ? i : "auto";
		let t = langSetting === "auto" ? detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]) : langSetting;
		if (e && hasDocument) try {
			__dyStore.setItem(langStorageKey, langSetting);
		} catch {}
		window.__erSetDocumentLanguage?.(t);
		if (t === currentLang || (currentLang = t, translationCache2.clear(), translationCache.clear(), translationCache3.clear(), t === "zh-CN")) return;
		if (t === "zh-TW") {
			for (let s = 0; s < simplifiedToTraditional.length; s += 2) translationCache.set(simplifiedToTraditional[s], simplifiedToTraditional[s + 1]);
			return;
		}
		let n = supportedLangs.indexOf(t) - 1;
		for (let s of (gameTranslationTable + `
` + menuTranslationTable + `
` + upgradeTranslationTable + `
` + guideTranslationTable).split(`
`)) {
			let r = s.split("|"), a = r[0];
			translationCache.set(a, r[n] || r[1]);
			let o = translationCache3.get(a[0]) || [];
			o.push(a);
			translationCache3.set(a[0], o);
		}
		for (let s of translationCache3.values()) s.sort((r, a) => a.length - r.length);
	}
	if (hasDocument) {
		let i = "auto";
		try {
			i = __dyStore.getItem(langStorageKey) || i;
		} catch {}
		setLanguage(i);
	}
	var stageLabel = (i) => currentLang === "zh-CN" ? "第 " + i + " 关" : currentLang === "zh-TW" ? "第 " + i + " 關" : stageWords[supportedLangs.indexOf(currentLang)] + " " + i;
	function translate(i) {
		if (currentLang === "zh-CN" || !i || !hanziRegex.test(i)) return i;
		let e = translationCache2.get(i);
		if (e !== undefined) return e;
		let t = i.trim(), n = "";
		if (currentLang === "zh-TW") n = i.replace(/[\u3400-\u9fff]/g, (s) => translationCache.get(s) || s).replace(/游戲/g, "遊戲").replace(/默認/g, "預設").replace(/質量/g, "品質").replace(/加載/g, "載入").replace(/後臺/g, "後台");
		else if (translationCache.has(t)) n = i.replace(t, () => translationCache.get(t));
		else {
			let s = i.replace(/(\d+)\s*分\s*(\d+)\s*秒/g, "$1m $2s").replace(/第\s*(\d+)\s*关/g, (r, a) => stageLabel(+a)).replace(/第\s*([\d,]+)\s*名/g, "#$1");
			for (let r = 0; r < s.length;) {
				let a = s[r], c = translationCache3.get(a)?.find((h) => s.startsWith(h, r));
				if (!c) {
					n += a;
					r++;
					continue;
				}
				let l = translationCache.get(c);
				/[0-9a-zA-Z]$/.test(n) && /^[0-9a-zA-Z]/.test(l) && (n += " ");
				n += l;
				r += c.length;
				/[a-zA-Z]$/.test(l) && /[0-9a-zA-Z]/.test(s[r] || "") && (n += " ");
			}
			n = n.replace(/[。]/g, ". ").replace(/[，]/g, ", ").replace(/[　]/g, " ").replace(/ {2,}/g, " ");
		}
		return translationCache2.size > 1500 && translationCache2.clear(), translationCache2.set(i, n), n;
	}
