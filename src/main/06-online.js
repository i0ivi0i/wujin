	/* ===== 模块 main/06-online.js：活动窗口、排行榜/回放联网、存档 ===== */
	var parseResult = Date.parse("2026-12-16T01:52:00+08:00"), parseResult2 = Date.parse("2026-12-16T08:00:00+08:00"), eventStart2 = Date.parse("2026-12-21T21:32:00+08:00"), eventEnd2 = Date.parse("2026-12-22T08:00:00+08:00"), product = 30 * 864e5, total = parseResult2 + product, parseResult3 = Date.parse("2026-12-16T08:55:47+08:00"), eventStart = Date.parse("2026-12-17T08:00:00+08:00"), handler28 = (timeValue) => timeValue >= parseResult && timeValue < parseResult2 ? parseResult2 : timeValue >= parseResult3 && timeValue < eventStart ? eventStart : 0, items54 = [
		"rounds",
		"life",
		"force",
		"armor",
		"charge"
	], handler29 = (text) => text.startsWith("m1.") || text.startsWith("m2.") || text.startsWith("m3.");
	async function totalHelper8(numericValue, numericValue2) {
		let total = "gatefront/dec16/7.5.1/" + numericValue + "/" + numericValue2; if (globalThis.crypto && crypto.subtle && crypto.subtle.digest) { let digestResult = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(total)); return 1 + new DataView(digestResult).getUint32(0) % 2147483646; } let numericValue3 = 2166136261; for (let constantValue = 0; constantValue < total.length; constantValue++) { numericValue3 ^= total.charCodeAt(constantValue); numericValue3 = Math.imul(numericValue3, 16777619); } return 1 + (numericValue3 >>> 0) % 2147483646;
	}
	async function dataObjectHelper11(timeValue, entry, numericValue) {
		if (!handler28(numericValue)) throw Error("Outside maintenance");
		let total = "m3." + numericValue + "." + items54.map((item) => entry[item]).join(""), radius = await totalHelper8(timeValue, total);
		return {
			seed: radius,
			proof: total + "." + radius
		};
	}
	var parseResult4 = Date.parse("2026-12-17T10:20:00+08:00"), isPacketTag = (text) => text.startsWith("p1.") || text.startsWith("p2.") || text.startsWith("p3.") || text.startsWith("p4.") || text.startsWith("p5.") || text.startsWith("p6.") || text.startsWith("p7.") || text.startsWith("p8.") || text.startsWith("p9.");
	async function dataObjectHelper12(timeValue, entry, numericValue, numericValue2 = 795) {
		if (numericValue < parseResult4) throw Error("Visitor challenge not active");
		let total = (numericValue2 === 795 ? "p9." : numericValue2 === 797 ? "p8." : numericValue2 === 796 ? "p7." : numericValue2 === 794 ? "p6." : numericValue2 === 793 ? "p5." : numericValue2 === 792 ? "p4." : numericValue2 === 791 ? "p3." : numericValue2 === 790 ? "p2." : "p1.") + numericValue + "." + items54.map((item) => entry[item]).join(""), count = await totalHelper8(timeValue, total);
		return {
			seed: count,
			proof: total + "." + count
		};
	}
	async function dataObjectHelper13(timeValue, entry, numericValue) {
		if (!Number.isSafeInteger(numericValue) || numericValue < eventStart2 || numericValue >= eventEnd2) throw Error("Outside recovery window");
		let total = "m4." + numericValue + "." + items54.map((item) => entry[item]).join(""), radius = await totalHelper8(timeValue, total);
		return {
			seed: radius,
			proof: total + "." + radius
		};
	}
	var dataObject19 = {
		all: [
			[
				"在**",
				63654584,
				275696,
				113,
				"gun+troop"
			],
			[
				"g**",
				50139960,
				232421,
				90,
				"gun+troop"
			],
			[
				"你**",
				49190847,
				216464,
				90,
				"gun+troop"
			],
			[
				"片**",
				48366319,
				209758,
				86,
				"gun+side"
			],
			[
				"饶**",
				46000173,
				205794,
				84,
				"gun+side"
			],
			[
				"熊**",
				44060199,
				193794,
				79,
				"gun+life"
			],
			[
				"奔**",
				43741200,
				188669,
				77,
				"gun+life"
			],
			[
				"死**",
				43103605,
				189497,
				77,
				"gun"
			],
			[
				"i**",
				41846042,
				192316,
				76,
				"gun"
			],
			[
				"3**",
				41715154,
				180590,
				75,
				"troop+gun"
			],
			[
				"Y**",
				41321179,
				181443,
				76,
				"gun+troop"
			],
			[
				"Y**",
				38856650,
				168378,
				70,
				"troop+gun"
			],
			[
				"牛**",
				34036981,
				148793,
				62,
				"side"
			],
			[
				"冯**",
				33878540,
				146664,
				63,
				"troop+gun"
			],
			[
				"捂**",
				33093545,
				164968,
				61,
				"gun+side"
			],
			[
				"九**",
				32802147,
				145168,
				61,
				"gun+troop"
			],
			[
				"茶**",
				32607720,
				154827,
				62,
				"gun+troop"
			],
			[
				"咩**",
				32240434,
				146659,
				62,
				"gun+side"
			],
			[
				"r**",
				31618864,
				152170,
				64,
				"gun+troop"
			],
			[
				"x**",
				31275087,
				133459,
				57,
				"troop"
			],
			[
				"s**",
				30697517,
				154646,
				61,
				"gun+pet"
			],
			[
				"灵**",
				30194957,
				129433,
				56,
				"gun+troop"
			],
			[
				"瑞**",
				30048061,
				131285,
				54,
				"gun"
			],
			[
				"h**",
				29302739,
				129824,
				53,
				"troop+gun"
			],
			[
				"y**",
				29206410,
				128010,
				55,
				"gun+troop"
			],
			[
				"你**",
				27954152,
				133310,
				52,
				"gun+troop"
			],
			[
				"有**",
				27519044,
				125969,
				52,
				"pet"
			],
			[
				"胡**",
				27485608,
				125508,
				52,
				"gun"
			],
			[
				"炸**",
				27330967,
				125374,
				54,
				"gun+troop"
			],
			[
				"李**",
				27237997,
				125100,
				52,
				"gun"
			],
			[
				"E**",
				26911599,
				126229,
				51,
				"gun+pet"
			],
			[
				"顾**",
				26545865,
				122496,
				50,
				"gun+troop"
			],
			[
				"起**",
				25840315,
				114883,
				48,
				"gun+troop"
			],
			[
				"灬**",
				25602048,
				120605,
				49,
				"gun+troop"
			],
			[
				"T**",
				25383094,
				117532,
				48,
				"gun"
			],
			[
				"L**",
				25178561,
				116944,
				48,
				"gun"
			],
			[
				"大**",
				25067638,
				111489,
				47,
				"gun+troop"
			],
			[
				"z**",
				25034772,
				111318,
				47,
				"troop"
			],
			[
				"要**",
				24656003,
				114828,
				49,
				"gun+pet"
			],
			[
				"无**",
				24365688,
				121143,
				47,
				"gun+troop"
			],
			[
				"1**",
				23752135,
				107383,
				45,
				"troop+gun"
			],
			[
				"强**",
				23711272,
				106049,
				46,
				"gun+troop"
			],
			[
				"急**",
				23499052,
				103572,
				44,
				"gun"
			],
			[
				"大**",
				23303848,
				102483,
				44,
				"troop+pet"
			],
			[
				"你**",
				22966002,
				111644,
				46,
				"gun"
			],
			[
				"仁**",
				22846842,
				111610,
				46,
				"gun+troop"
			],
			[
				"王**",
				22147029,
				118208,
				45,
				"gun+troop"
			],
			[
				"し**",
				22131662,
				113883,
				47,
				"pet+troop"
			],
			[
				"W**",
				22089296,
				104285,
				44,
				"troop+life"
			],
			[
				"菜**",
				22038103,
				101194,
				43,
				"gun+troop"
			]
		],
		week: [
			[
				"瑞**",
				30048061,
				131285,
				54,
				"gun"
			],
			[
				"灬**",
				25602048,
				120605,
				49,
				"gun+troop"
			],
			[
				"T**",
				25383094,
				117532,
				48,
				"gun"
			],
			[
				"z**",
				25034772,
				111318,
				47,
				"troop"
			],
			[
				"x**",
				20295509,
				91719,
				40,
				"troop+pet"
			],
			[
				"伐**",
				19567304,
				85309,
				38,
				"troop+gun"
			],
			[
				"夜**",
				19379150,
				99296,
				41,
				"troop+life"
			],
			[
				"爱**",
				18756801,
				98223,
				39,
				"gun+troop"
			],
			[
				"珠**",
				18123836,
				88678,
				37,
				"gun+troop"
			],
			[
				"哈**",
				17660290,
				87459,
				36,
				"gun+troop"
			],
			[
				"A**",
				17585949,
				88493,
				37,
				"gun+support"
			],
			[
				"鱼**",
				16027272,
				81010,
				33,
				"gun+troop"
			],
			[
				"s**",
				15918041,
				78447,
				33,
				"troop+gun"
			],
			[
				"新**",
				15857118,
				81069,
				33,
				"troop+gun"
			],
			[
				"栗**",
				15390396,
				77027,
				32,
				"gun+side"
			],
			[
				"夕**",
				15346715,
				74190,
				32,
				"troop+gun"
			],
			[
				"1**",
				15311016,
				69950,
				32,
				"troop+pet"
			],
			[
				"鳄**",
				14958184,
				79309,
				32,
				"gun+troop"
			],
			[
				"C**",
				14064889,
				67959,
				30,
				"troop+gun"
			],
			[
				"威**",
				13961130,
				68413,
				30,
				"gun+troop"
			],
			[
				"L**",
				13770453,
				65559,
				29,
				"gun+side"
			],
			[
				"形**",
				13735026,
				67647,
				30,
				"side+pet"
			],
			[
				"g**",
				13639298,
				68317,
				30,
				"side+gun"
			],
			[
				"y**",
				13613258,
				64999,
				29,
				"gun+troop"
			],
			[
				"十**",
				13575866,
				70845,
				29,
				"gun+troop"
			],
			[
				"不**",
				13341755,
				67383,
				29,
				"troop+gun"
			],
			[
				"八**",
				12654371,
				65312,
				27,
				"gun+troop"
			],
			[
				"Q**",
				12601767,
				59380,
				27,
				"troop+gun"
			],
			[
				"恋**",
				12399264,
				58239,
				27,
				"pet+gun"
			],
			[
				"y**",
				11864938,
				65825,
				28,
				"support+gun"
			],
			[
				"L**",
				11864607,
				55987,
				26,
				"troop+gun"
			],
			[
				"M**",
				11776917,
				60756,
				26,
				"gun+side"
			],
			[
				"猫**",
				11764881,
				58237,
				26,
				"gun+troop"
			],
			[
				"A**",
				11709229,
				54562,
				26,
				"troop"
			],
			[
				"x**",
				11687228,
				57452,
				26,
				"troop+gun"
			],
			[
				"秋**",
				11575675,
				58372,
				25,
				"gun+troop"
			],
			[
				"蒸**",
				11530263,
				59244,
				26,
				"gun+troop"
			],
			[
				"J**",
				11393930,
				52810,
				25,
				"troop+gun"
			],
			[
				"欧**",
				11262933,
				55921,
				25,
				"troop+gun"
			],
			[
				"大**",
				10854403,
				53833,
				24,
				"gun+troop"
			],
			[
				"阿**",
				10824169,
				57944,
				25,
				"gun+troop"
			],
			[
				"H**",
				10676511,
				51481,
				24,
				"troop+gun"
			],
			[
				"酒**",
				10675628,
				51214,
				24,
				"gun"
			],
			[
				"w**",
				10656478,
				50689,
				24,
				"gun"
			],
			[
				"s**",
				10570876,
				50738,
				24,
				"gun"
			],
			[
				"W**",
				10317325,
				54517,
				23,
				"gun+troop"
			],
			[
				"饶**",
				10259634,
				54016,
				24,
				"gun+side"
			],
			[
				"云**",
				10127782,
				52643,
				24,
				"gun+life"
			],
			[
				"定**",
				10115389,
				47377,
				23,
				"troop"
			],
			[
				"铃**",
				10079030,
				47100,
				23,
				"troop"
			]
		],
		at: 1797935659e3,
		period: 2973
	};
	var dataObject19Value = dataObject19, localValue8 = dataObject19.at, handler30 = (numericValue) => Math.floor((numericValue + 8 * 36e5 + 3 * 864e5) / 6048e5), handler31 = (timeValue) => "gatefront.public." + (timeValue ? handler30(Date.now()) : 0);
	function eventWindowEnd() {
		if (typeof location > "u" || location.hostname !== "") return 0;
		let timestamp = Date.now();
		return timestamp >= eventStart2 && timestamp < eventEnd2 ? eventEnd2 : timestamp >= parseResult3 && timestamp < eventStart ? eventStart : 0;
	}
	var timestamp = Date.now(), localValue9;
	async function localValue9Helper(timeValue = false) {
		if (localValue9) return localValue9;
		if (typeof location > "u" || location.hostname !== "" || Date.now() - timestamp < (timeValue ? 2500 : 24e4)) return;
		timestamp = Date.now();
		let abortController = new AbortController(), setTimeoutResult = window.setTimeout(() => abortController.abort(), 2500);
		return localValue9 = (async () => {
			try {
				let __localFetchResult = await __localFetch("/standings.json", {
					cache: "no-store",
					credentials: "omit",
					redirect: "error",
					signal: abortController.signal
				});
				if (!__localFetchResult.ok || !__localFetchResult.headers.get("content-type")?.includes("application/json")) return;
				let jsonResult = await __localFetchResult.json();
				if (!Number.isSafeInteger(jsonResult.at) || jsonResult.at <= localValue8 || jsonResult.at > Date.now() + 6e4 || handler30(jsonResult.at) !== jsonResult.period) return;
				for (let item2 of [jsonResult.all, jsonResult.week]) {
					if (!Array.isArray(item2) || item2.length < 1 || item2.length > 50) return;
					let ratio = 1 / 0;
					for (let item of item2) {
						if (!Array.isArray(item) || item.length !== 5 || typeof item[0] != "string" || !item.slice(1, 4).every((item) => Number.isSafeInteger(item) && item >= 0) || item[1] > ratio || !(item[4] === null || typeof item[4] == "string")) return;
						ratio = item[1];
					}
				}
				dataObject19Value = jsonResult;
				localValue8 = jsonResult.at;
			} catch {} finally {
				window.clearTimeout(setTimeoutResult);
				localValue9 = undefined;
			}
		})(), localValue9;
	}
	function helperFunction32(timeValue, entry = false) {
		try {
			let parsedData = JSON.parse(__dyStore.getItem(entry ? handler31(false) + ".home" : handler31(timeValue)) || "null");
			if (parsedData && Number.isSafeInteger(parsedData.at) && parsedData.at > localValue8 && parsedData.at <= Date.now() && Array.isArray(parsedData.rows) && parsedData.rows.length <= 50 && parsedData.rows.every((localValue) => typeof localValue.nickname == "string" && Number.isSafeInteger(localValue.best) && Number.isSafeInteger(localValue.rank) && Number.isFinite(localValue.meters) && Number.isFinite(localValue.bosses) && (!localValue.build || typeof localValue.build == "string"))) return parsedData;
		} catch {}
	}
	function saveRankingSnapshot(rankingSnapshotItems2, rankingSnapshot, rankingSnapshot2 = false) {
		if (rankingSnapshotItems2.length) try {
			let rankingSnapshotItems = rankingSnapshotItems2.map(({ rank: sourceItems, nickname: sourceItems2, best: sourceItems3, meters: sourceItems4, bosses: sourceItems5, build: sourceItems6 }) => ({
				rank: sourceItems,
				nickname: sourceItems2,
				best: sourceItems3,
				meters: sourceItems4,
				bosses: sourceItems5,
				build: sourceItems6
			}));
			__dyStore.setItem(rankingSnapshot2 ? handler31(false) + ".home" : handler31(rankingSnapshot), JSON.stringify({
				at: Date.now(),
				rows: rankingSnapshotItems
			}));
		} catch {}
	}
	function dataObjectHelper14(timeValue, entry = false, state = false) {
		let index = helperFunction32(timeValue), chosenValue = !timeValue && state ? helperFunction32(false, true) : undefined, chosenValue2 = chosenValue && chosenValue.at > (index?.at || 0) ? chosenValue : index;
		if (entry && (!chosenValue2 || Date.now() - chosenValue2.at > 18e4) || !chosenValue2 && timeValue && handler30(Date.now()) !== handler30(localValue8)) return;
		let fallbackValue = chosenValue2?.at || localValue8, date = new Date(fallbackValue + 8 * 36e5), handler = (uCoord) => String(uCoord).padStart(2, "0"), total = handler(date.getUTCMonth() + 1) + "/" + handler(date.getUTCDate()) + " " + handler(date.getUTCHours()) + ":" + handler(date.getUTCMinutes()), constantValue = 0;
		return {
			rows: (chosenValue2?.rows || (timeValue ? dataObject19Value.week : dataObject19Value.all).map(([sourceItems, sourceItems2, sourceItems3, sourceItems4, sourceItems5], index, sourceItems6) => ((!index || sourceItems6[index - 1][1] !== sourceItems2) && (constantValue = index + 1), {
				nickname: sourceItems,
				best: sourceItems2,
				meters: sourceItems3,
				bosses: sourceItems4,
				build: sourceItems5,
				rank: constantValue
			}))).map((item) => ({
				...item,
				build: item.build || "",
				mine: false
			})),
			me: null,
			stamp: total,
			at: fallbackValue
		};
	}
	var items55 = [
		"M1 7L8 2 7 8 15 5 8 14 9 9 1 12Z",
		"M7 0H9V6H15V8H9V15H7V8H1V6H7ZM2 1H5V4H2ZM11 11H14V14H11Z",
		"M1 3L8 7 15 3V6L8 10 1 6ZM1 9L8 13 15 9V12L8 16 1 12Z",
		"M8 0L15 3 13 11 8 16 3 11 1 3ZM4 4L8 12 12 4 8 6Z",
		"M7 0H9V5L14 2 15 4 10 8 15 12 14 14 9 11V16H7V11L2 14 1 12 6 8 1 4 2 2 7 5Z",
		"M9 0Q16 7 13 13L8 16 2 13Q0 9 5 4L6 9Q10 6 9 0Z",
		"M1 9L6 3 14 3 11 6 7 6 4 9 7 12 12 10 15 11 8 16Z",
		"M8 0L15 8 8 16 1 8ZM8 4L5 8 8 12 11 8Z",
		"M8 0L10 5 16 6 12 10 13 16 8 13 3 16 4 10 0 6 6 5Z"
	];
	function totalHelper9(timeValue, numericValue) {
		return "<div class=\"bonusChip\" style=\"--tone:#" + items26[timeValue].toString(16) + "\"><span><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"" + items55[timeValue] + "\"/></svg>" + totalHelper4(timeValue, numericValue) + "</span>" + items27[timeValue][1] + (numericValue === 3 ? " · 追加月刃" : "") + "</div>";
	}
	var items56 = [
		"流畅",
		"标准",
		"精细"
	], goButton = (goButton2, goButton3) => "<button class=\"go\" data-action=\"" + goButton2 + "\">" + goButton3 + glyphIcon("angle") + "</button>", secondButton = (secondButton2, secondButton3) => "<button class=\"second\" data-action=\"" + secondButton2 + "\">" + secondButton3 + "</button>", formatDuration = (duration) => Math.floor(duration / 60) + " 分 " + pad2(Math.floor(duration % 60)) + " 秒", handler32 = (timeValue) => "<span class=\"coin\">" + glyphIcon("star") + formatNumber(timeValue) + " 积分</span>", GameClass28 = class {
		constructor(entry, state, index) {
			this.p = entry;
			this.rankings = state;
			this.a = index;
			this.mode = "closed";
			this.returnTo = "closed";
			this.record = false;
			this.saving = true;
			this.tab = "gun";
			this.focus = "rifle";
			byId("curtain").addEventListener("click", (event) => {
				let closestResult = window.__erSafeEl(event.target).closest("button");
				if (closestResult && !window.__erIsDisabled(closestResult)) this.pressButton(closestResult.dataset.action, closestResult.id);
			});
			byId("body").addEventListener("input", (event) => {
				let __erSafeElResult = window.__erSafeEl(event.target), options = __erSafeElResult.dataset.opt;
				if (options && (this.p[options] = +__erSafeElResult.value / 100, setText("v-" + options, __erSafeElResult.value + "%"), this.configure(), options === "musicGain")) {
					let element = byId("musicListen");
					window.__erSetDisabled(element, !this.p.music || !this.p.musicGain);
				}
			});
		}
		configure() {
			this.saving = saveProfile(this.p);
			this.a.configure();
		}
		key(text) {
			this.mode !== "draft" || !this.activeGame || (text === "KeyR" ? this.action("refresh") : this.activeGame.cards[+text.slice(-1) - 1] && this.action("pick/" + this.activeGame.cards[+text.slice(-1) - 1]));
		}
		pressButton(action, pressButton) {
			if (action === "listen") return this.a.musicSample();
			if (action === "audition") return this.a.audition();
			if (!action?.startsWith("pick/") && action !== "refresh") this.a.tap();
			if (pressButton === "close") return this.back();
			if (action) this.action(action);
		}
		action(action) {
			let [parts, parts2] = action.split("/"), NumberResult = Number(parts2);
			switch (parts) {
				case "alias":
					this.open("alias");
					return;
				case "board":
					this.open("board");
					return;
				case "week":
				case "overall":
					this.rankings.week = parts === "week";
					this.render();
					return;
				case "reloadBoard":
					this.render();
					return;
				case "settings":
					this.open("settings");
					return;
				case "guide":
					this.open("guide");
					return;
				case "armory":
					this.tab = "gun";
					this.open("armory");
					return;
				case "start":
					this.a.start();
					return;
				case "home":
					this.close();
					this.a.home();
					return;
				case "cash":
					(this.mode === "pause" || this.mode === "draft") && this.open("confirm");
					return;
				case "settle":
					this.mode === "confirm" && this.a.cash();
					return;
				case "suspend":
					this.mode === "pause" && this.a.saveHome();
					return;
				case "back":
					this.back();
					return;
				case "resume":
					this.close();
					this.a.resume();
					return;
				case "slot":
					this.tab = parts2;
					this.focus = slotCatalog[this.tab][0].id;
					break;
				case "item":
					this.focus = parts2;
					break;
				case "restore":
					this.p.saves[NumberResult] && this.a.resumeSlot(NumberResult);
					return;
				case "buy":
					chosenHelper30(this.p, parts2) && this.configure();
					break;
				case "book":
					this.open("book");
					return;
				case "pick":
					this.a.card(parts2);
					return;
				case "refresh":
					this.a.reroll();
					return;
				case "quality":
					this.p.autoQuality = NumberResult === -1;
					this.p.quality = this.p.autoQuality ? 1 : NumberResult;
					this.configure();
					break;
				case "toggle": {
					let count = parts2;
					this.p[count] = !this.p[count];
					this.configure();
					break;
				}
			}
			this.render(false);
		}
		back() {
			if (this.mode !== "closed") {
				if (this.mode === "alias" && this.returnTo === "result") {
					this.open("result", this.activeGame);
					return;
				}
				if (this.mode === "alias" && this.returnTo === "board") {
					this.open("board", this.activeGame);
					return;
				}
				if (this.mode === "board" && this.activeGame) {
					this.open("result", this.activeGame);
					return;
				}
				if (this.mode === "confirm" || this.mode === "book") {
					this.open(this.returnTo, this.activeGame);
					return;
				}
				if (this.mode === "pause") {
					this.close();
					this.a.resume();
					return;
				}
				if (this.mode === "armory") {
					this.open("saves");
					return;
				}
				if (this.mode === "guide" && this.returnTo === "settings") {
					this.open("settings");
					return;
				}
				if (this.mode === "settings" && this.activeGame) {
					this.open("pause");
					return;
				}
				this.close();
				this.a.home();
			}
		}
		close() {
			this.mode = "closed";
			this.a.preview();
			this.returnTo = "closed";
			setHidden("curtain", false);
		}
		open(open, open2) {
			open2 ? this.activeGame = open2 : (open === "saves" || open === "base" || this.mode === "closed") && (this.activeGame = undefined);
			this.returnTo = this.mode;
			open === "armory" && (this.focus = slotCatalog[this.tab][0].id);
			this.mode = open;
			setHidden("curtain", true);
			this.render();
		}
		relabel() {
			this.render(false);
		}
		render(render = true) {
			let point = this.p, element = byId("popup"), scrollTop = element.scrollTop, activeGame = this.activeGame, renderDataObject = {
				alias: [this.rankings.name ? "修改昵称" : "输入昵称", "玩家档案"],
				board: [this.rankings.week ? "本周排行榜" : "全球排行榜", "最高战斗分"],
				book: ["本局成长", "已获得的能力与连携"],
				draft: ["首领宝箱", "已行进 " + formatNumber(Math.floor(activeGame?.distance || 0)) + " m　·　击破首领 ×" + (activeGame?.cleared || 0)],
				saves: ["战斗记录", "本机存档"],
				armory: ["装备图鉴", "实战中获得，拖动可预览"],
				base: ["基地强化", "永久生效　/　已结算 " + point.runs + " 局"],
				settings: ["作战设置", "OPTIONS"],
				guide: ["无尽玩法", "FIELD GUIDE"],
				confirm: ["确认结束本局？", activeGame?.roadName || ""],
				pause: ["作战暂停", formatNumber(Math.floor(activeGame?.distance || 0)) + " m　·　" + activeGame?.roadName],
				result: [activeGame?.reason === "主动结算" ? "本局结算" : "行动结束", "无尽战线　/　" + formatNumber(Math.floor(activeGame?.distance || 0)) + " m"],
				closed: ["", ""]
			};
			element.className = this.mode;
			element.dataset.outcome = this.mode === "result" ? this.record ? "won" : "lost" : "";
			setText("popupTitle", renderDataObject[this.mode][0]);
			setText("sub", renderDataObject[this.mode][1]);
			let renderDataObject2 = {
				confirm: () => this.confirm(),
				alias: () => this.rankings.alias(),
				board: () => this.rankings.panel(),
				book: () => this.dossier(),
				draft: () => this.draft(),
				armory: () => this.gallery(),
				saves: () => this.saves(),
				base: () => this.base(),
				settings: () => this.options(),
				guide: () => this.guide(),
				pause: () => this.debrief(true),
				result: () => this.debrief(false),
				closed: () => ""
			};
			byId("body").innerHTML = renderDataObject2[this.mode]() + (this.saving ? "" : "<p class=\"saveError\">当前浏览器不能写入存档，请勿关闭本页。进度暂存于本次会话。</p>");
			this.mode === "draft" && this.illustrate();
			translateTree(byId("body"));
			this.mode === "confirm" && element.querySelector("[data-action=back]")?.focus({ preventScroll: true });
			this.mode === "board" && this.rankings.populate();
			this.mode === "result" && activeGame && this.rankings.result(activeGame);
			this.mode === "alias" && this.rankings.edit((render) => {
				render && this.returnTo !== "board" ? (this.rankings.week = false, this.open("board", this.activeGame)) : this.back();
			});
			this.a.preview(this.mode === "armory" ? this.focus : undefined);
			element.scrollTop = render ? 0 : scrollTop;
			setHidden("close", this.mode !== "result" && this.mode !== "draft");
		}
		base() {
			let point = this.p;
			return "<div class=\"account\">" + handler32(point.credits) + "<small>累计获得 " + formatNumber(point.earned) + "　·　从下一局开始生效</small></div><div class=\"research\">" + items14.map((baseItem) => {
				let base = point.base[baseItem.key], price = baseItem.prices[base], baseFallbackValue = price && price <= point.credits;
				return "<div class=\"labrow\">" + imgTag(baseItem.icon) + "<div><b>" + baseItem.name + "</b><span>" + baseItem.show(base) + (price ? " <i>→ " + baseItem.show(base + 1) + "</i>" : "") + "</span><div class=\"steps\">" + baseItem.prices.map((price, baseIndex) => "<u class=\"" + (baseIndex < base ? "lit" : "") + "\"></u>").join("") + "</div></div><button class=\"upgrade\" data-action=\"buy/" + baseItem.key + "\" " + (baseFallbackValue ? "" : "disabled") + " aria-label=\"" + baseItem.name + (price ? " 升级 " + price + " 积分" : " 已满级") + "\">" + (price ? glyphIcon("star") + price + " 升级" : "已满级") + "</button></div>";
			}).join("") + "</div><p class=\"fine\">精准过门、击破敌人和击败首领都能获得积分。积分也可用于换一批突破卡。</p><div class=\"bar-actions\">" + goButton("back", "返回首页") + "</div>";
		}
		readError() {
			let __erCreateResult = window.__erCreate("p");
			__erCreateResult.className = "saveError";
			__erCreateResult.textContent = translate("暂时无法读取，存档已保留。");
			byId("body").prepend(__erCreateResult);
		}
		confirm() {
			let activeGame = this.activeGame;
			return "<div class=\"endCheck\"><strong>" + formatNumber(activeGame.score) + "</strong><small>" + formatDuration(activeGame.elapsed) + "　·　" + formatNumber(Math.floor(activeGame.distance)) + " m</small><p>结算后，本局存档将移除，无法继续这场战斗。</p></div><div class=\"bar-actions\">" + secondButton("back", "取消") + secondButton("settle", "确认结算") + "</div>";
		}
		saves() {
			let point = this.p;
			return "<div class=\"brief\"><div><h2>" + formatNumber(point.scoreRush) + "</h2><small>最高战斗分　·　首领纪录 ×" + point.deepest + "</small></div>" + imgTag("pilot0") + "</div><p class=\"lead\">已结算 " + point.runs + " 局　·　累计积分 " + formatNumber(point.earned) + "　·　" + formatDuration(point.seconds) + "</p><div class=\"journeys\">" + (point.saves.map((save, savesIndex) => {
				let savesTotal = (save.paused ? "从暂停处继续" : save.cards.length ? "打开首领宝箱" : "继续前进") + "　·　" + formatNumber(Math.floor(save.distance ?? save.elapsed * 8)) + " m";
				return "<button data-action=\"restore/" + savesIndex + "\">" + imgTag(save.load.gun) + "<span><b>" + savesTotal + "</b><small>" + moduleById[save.load.gun].name + " · " + save.rounds + " 发　/　" + save.soldiers + " 名士兵　·　" + formatNumber(save.score) + " 分</small></span>" + glyphIcon("angle") + "</button>";
			}).join("") || "<p class=\"fine\">拾取首领宝箱时自动存档，选完卡也能从原处继续。</p>") + "</div><div class=\"bar-actions\">" + secondButton("armory", "装备图鉴") + goButton("back", "返回") + "</div>";
		}
		dossier() {
			let activeGame = this.activeGame, joinedText = buildSlots.filter((buildSlot) => activeGame.marks[buildSlot] > 0).sort((leftItem, rightItem) => activeGame.marks[rightItem] - activeGame.marks[leftItem]).map((dossierItem) => {
				let dossierFallbackValue = chosenHelper11(activeGame.levels, activeGame.forms, dossierItem) || buildSlotInfo[dossierItem].title, negatedFlag = !!activeGame.forms[dossierItem], level = activeGame.levels[dossierItem], dossierChosenValue = !negatedFlag && activeGame.marks[dossierItem] >= 11 ? "等待宝箱进化" : level >= 8 ? "持续强化" : level >= 5 ? "8 级 · " + handler9(activeGame.forms, dossierItem)?.final : level >= 3 ? "继续积累，宝箱可选进化" : "3 级 · " + dataObject7[dossierItem], dossierChosenValue2 = negatedFlag && dossierItem !== "life" ? "form-" + dossierItem + "-" + activeGame.forms[dossierItem] : buildSlotInfo[dossierItem].icon;
				return "<div class=\"growthRow\" style=\"--tint:" + buildSlotInfo[dossierItem].color + "\">" + imgTag(dossierChosenValue2) + "<div><b>" + dossierFallbackValue + " " + level + "级</b><small>" + buildSlotInfo[dossierItem].title + "　" + activeGame.marks[dossierItem] + " / " + handler15(level) + "　·　" + dossierChosenValue + "</small></div></div>";
			}).join(""), radius = chosenHelper5(activeGame.armyRank), dossierItem = items3[radius + 1], alphaValue = chosenHelper6(activeGame.armyRank, radius, activeGame.soldiers), dossierChosenValue = activeGame.soldiers ? "<p>全军 " + activeGame.armyRank + " 阶 · " + items4[radius][0] + " · " + items4[radius][1] + (alphaValue ? "　前排 " + alphaValue + " 人已换装" : "") + (dossierItem ? "　下一形态 " + dossierItem + " 阶 " + items4[radius + 1][0] : "") + "</p>" : "", joinedText2 = items6.filter((dossierItem) => computedHelper(activeGame, dossierItem) > 0).map((dossierItem) => {
				let dossierValue = chosenHelper7(activeGame, dossierItem), dossierItem2 = items5[dossierValue + 1];
				return "<p>" + buildSlotInfo[dossierItem].title + " · " + dataObject3[dossierItem][dossierValue] + "　强化 " + computedHelper(activeGame, dossierItem) + (dossierItem2 ? " / " + dossierItem2 + "　下阶 " + dataObject3[dossierItem][dossierValue + 1] : " · 终阶") + "</p>";
			}).join(""), height = constantValueHelper(activeGame.score), dossierChosenValue2 = height ? "<div class=\"combinations\"><b>王牌芯片　·　途中挑战完成 " + activeGame.late.completed + " 次</b>" + activeGame.late.levels.map((level, dossierIndex) => level ? "<p style=\"color:#" + items26[dossierIndex].toString(16) + "\">" + totalHelper4(dossierIndex, level) + "　" + items27[dossierIndex][2] + (level >= 3 ? " · 月刃" : "") + "</p>" : "").join("") + (height >= 3 ? "<p>6 秒内交替触发两种芯片 · 威力 +35%" + (height >= 5 ? " · 充能 +9" : "") + (height >= 7 ? " · 追加横扫" : "") + "</p>" : "") + "<p>" + (height < items24.length ? "下一目标 " + items24[height] / 1e4 + " 万 · " + items25[height] : "已解锁天顶共鸣") + "</p></div>" : "", getBossResult = getBoss(activeGame.round), joinedText3 = activeGame.powers.active.map((active) => "<p><b style=\"color:" + active.color + "\">" + active.name + "　</b>" + active.desc + "</p>").join(""), joinedText4 = Object.entries(activeGame.skills).reverse().map(([sourceItems, sourceItems2]) => {
				let talentByKey2 = talentByKey[sourceItems], greenChannel = chosenHelper29(activeGame, talentByKey2, sourceItems2);
				return "<div class=\"earnedSkill\"><b>" + greenChannel.name + "　×" + sourceItems2 + "</b><small>" + greenChannel.detail + "</small></div>";
			}).join(""), joinedText5 = items21.map((dossierItem, dossierIndex) => activeGame.hiddenGear & 1 << dossierIndex ? "<p>" + dossierItem + " · " + items22[dossierIndex] + "</p>" : "").join("");
			return dossierChosenValue2 + "<div class=\"combinations\"><b>" + chosenHelper19(activeGame) + "</b>" + (activeGame.physical ? "<p>" + activeGame.commander + "　" + bossHpScale(activeGame.round, activeGame.duel.profile.motion, 0, hullBonus(activeGame)) + "</p><p>" + bossHpScale(activeGame.round, activeGame.duel.profile.motion, 1, hullBonus(activeGame)) + "</p>" : getBossResult ? "<p>" + getBossResult.name + " · " + getBossResult.skill + (activeGame.round >= 9 ? " / " + activeGame.duel.profile.name : "") + "</p>" + (getBossResult.guide ? "<p>必杀 · " + getBossResult.finisher + "　" + getBossResult.guide + "</p>" : "") : "") + "<p>" + chosenHelper20(activeGame) + "</p>" + dossierChosenValue + joinedText2 + joinedText5 + items20.map(([sourceItems, sourceItems2, sourceItems3]) => "<p>" + (activeGame.round > sourceItems ? "✓ " : "首领 ×" + sourceItems + "　") + sourceItems2 + " · " + sourceItems3 + "</p>").join("") + "</div><p class=\"lead\">本局已获得 " + Object.keys(activeGame.skills).length + " 种强化，保护士兵 " + activeGame.stats.protected + " 人次，觉醒攻击 " + activeGame.stats.specials + " 次。</p><div class=\"studyRows\">" + (joinedText || "<p class=\"fine\">还没有过门。面对第一道门，直接移动到想要的一侧。</p>") + "</div><p class=\"lead\">弹量 ×" + activeGame.rounds + "　·　有效射程 " + activeGame.engagement.toFixed(1) + "　·　弹射 " + activeGame.effect + " 次<br>士兵弹量 ×" + activeGame.squadRounds + "　·　士兵威力 " + activeGame.squadPower + "%　·　军阶 " + activeGame.armyRank + "</p>" + (activeGame.modules.length ? "<div class=\"combinations\"><b>主枪融合</b>" + activeGame.modules.map((module) => "<p>" + moduleById[module.id].name + " Lv." + module.rank + "　·　追加" + weaponModes[module.id] + "，每 " + Math.max(5, 9 - module.rank) + " 轮蓄满，轮流触发。</p>").join("") + "</div>" : "") + slotKeys.filter((slotKey) => slotKey !== "gun" && activeGame.load[slotKey]).map((dossierItem2) => "<div class=\"combinations\"><b>" + slotNames[dossierItem2] + "　装备 " + activeGame.gearLevel[dossierItem2] + " 阶</b>" + activeGame.lineup(dossierItem2).map((dossierItem) => "<p>" + moduleById[dossierItem].name + " Lv." + activeGame.rank(dossierItem) + "　·　" + moduleById[dossierItem].note + (dossierItem2 === "pet" ? "（在场 · 自动攻击）" : dossierItem2 === "side" && dossierItem !== activeGame.load[dossierItem2] ? "（协同出击）" : "") + "</p>").join("") + "</div>").join("") + "<div class=\"ownedSkills\">" + joinedText4 + "</div><div class=\"combinations\">" + joinedText3 + "</div><div class=\"bar-actions\">" + goButton("back", "返回") + "</div>";
		}
		illustrate() {
			if (window.__ER_UI) return;
			let imageBank2 = imageBank["talents-6"], querySelectorAllResult = byId("body").querySelectorAll(".painting canvas"), illustrateHandler = () => querySelectorAllResult.forEach((illustrateItem) => {
				if (!illustrateItem.isConnected) return;
				let NumberResult = Number(illustrateItem.dataset.tile), illustrateRatio = imageBank2.naturalWidth / 6, illustrateRatio2 = imageBank2.naturalHeight / 6;
				illustrateItem.getContext("2d").drawImage(imageBank2, illustrateRatio * (NumberResult % 6) + 3, illustrateRatio2 * Math.floor(NumberResult / 6) + 3, illustrateRatio - 6, illustrateRatio2 - 6, 0, 0, illustrateItem.width, illustrateItem.height);
			});
			imageBank2.naturalWidth ? illustrateHandler() : window.__erDecode(imageBank2).then(illustrateHandler).catch(() => querySelectorAllResult.forEach((illustrateItem) => {
				illustrateItem.outerHTML = imgTag(illustrateItem.dataset.icon);
			}));
		}
		draft() {
			let activeGame = this.activeGame, draftState = chosenHelper15(activeGame.rerolls, activeGame.coreCount), point = this.p, radius = constantValueHelper(activeGame.score), count = itemsHelper4(activeGame), draftChosenValue = radius ? radius === items24.length ? "天顶共鸣 · 芯片连携追加横扫" : items24[radius] / 1e4 + " 万解锁 · " + items25[radius] : chosenHelper20(activeGame), joinedText = activeGame.cards.map((card, draftIndex) => {
				let draftItem = count[draftIndex], draftChosenValue = draftItem === undefined ? "" : totalHelper9(draftItem, 1 + activeGame.late.levels[draftItem]), talentByKey2 = talentByKey[card], path = talentByKey2.path, buildSlotInfo2 = buildSlotInfo[path], predictLevelResult = activeGame.predictLevel(path, 4), level = activeGame.levels[path], draftChosenValue2 = talentByKey2.branch ? dataObject6[path][talentByKey2.branch - 1] : handler9(activeGame.forms, path), draftItems = chosenHelper10(activeGame.levels, path).filter(() => predictLevelResult >= 2), draftChosenValue3 = talentByKey2.basic || talentByKey2.branch ? "" : draftItems.length ? "连携 · " + draftItems[0].name + (draftItems.length > 1 ? " 等 " + draftItems.length + " 项" : "") : level < 8 && predictLevelResult >= 8 && draftChosenValue2 ? "终阶 · " + draftChosenValue2.final : level < 3 && predictLevelResult >= 3 ? "进化 · " + dataObject7[path] : "", draftTotal = activeGame.skill(card) + 1, draftConditionFlag = talentByKey2.chapter !== undefined, draftChosenValue4 = card === "flankLine" ? "阵形战技" : talentByKey2.branch ? "进化路线 " + (talentByKey2.branch === 1 ? "A" : "B") : talentByKey2.basic ? talentByKey2.entry && !activeGame.marks[path] ? "新装备" : "基础强化" : draftConditionFlag ? items8[talentByKey2.chapter].name : talentByKey2.tiers ? "专属技" : "战技", draftValue = dataObjectHelper5(activeGame, talentByKey2), draftFallbackValue = talentByKey2.tiers?.[draftTotal - 1] || talentByKey2.effect, draftChosenValue5 = draftValue.haste ? translate(draftFallbackValue).replace("25%", draftValue.haste + "%") : talentByKey2.stat && talentByKey2.amount !== draftValue.amount ? translate(draftFallbackValue).replace(String(talentByKey2.amount), String(draftValue.amount)) : draftFallbackValue, draftChosenValue6 = draftConditionFlag ? draftTotal === 2 ? "追加横向电弧" : draftTotal === 3 ? "追加余震" : draftTotal >= 4 ? "本技基础威力 +18%" : "" : "", draftChosenValue7 = talentByKey2.tiers ? "<span class=\"grades\">" + [
					1,
					2,
					3
				].map((draftItem) => "<i class=\"" + (draftItem <= draftTotal ? "active" : "") + "\"></i>").join("") + "</span>" : "", draftValue2 = chosenHelper9(talentByKey2), draftChosenValue8 = card === "rally" ? "招募 12 人，全军立即晋阶。" : card === "refuel" ? "更早再次呼叫手动支援，清除红区和来弹。" : draftChosenValue5, draftItem2 = {
					gun: talentByKey2.tiers ? "" : "威力 +" + chosenHelper23(activeGame) + "%",
					troop: card === "rally" || card === "banner" || card === "rescue" ? "" : activeGame.soldiers >= 24 ? "训练 +5" : "增援 5 人",
					mech: "机甲 +1 · 护甲 +1",
					pet: "召唤 +1",
					side: "副武器 +1",
					support: card === "refuel" ? "" : "支援 +1 · 充能 25%",
					life: "上限 +" + (card === "heart" ? 65 : chosenHelper24(activeGame)) + " · 回复 " + ((card === "heart" ? 65 : chosenHelper24(activeGame)) + 14 + (card === "patch" ? 45 : 0))
				}[path], draftTotal2 = (draftItem2 ? draftItem2 + "　" : "") + (level !== predictLevelResult ? buildSlotInfo2.title + " " + predictLevelResult + "级" : "成长 +4");
				card === "flankLine" && (draftTotal2 = "横排 → 双翼　士兵伤害 +22%");
				card === "refuel" && (draftTotal2 = "手动冷却　" + activeGame.supportCooldown + " 秒 → " + handler10(draftTotal) + " 秒");
				let draftChosenValue9 = talentByKey2.stat && talentByKey2.amount !== draftValue.amount ? translate(talentByKey2.name).replace(/\d+/, String(draftValue.amount)) : talentByKey2.name;
				if (talentByKey2.branch && draftChosenValue2 && (draftTotal2 = predictLevelResult >= 8 ? "终阶 · " + draftChosenValue2.final : "进化 " + predictLevelResult + " 级　·　8 级解锁" + draftChosenValue2.final), talentByKey2.item) {
					let moduleById2 = moduleById[talentByKey2.item];
					draftTotal2 = activeGame.rank(talentByKey2.item) ? "已有装备升至 Lv." + (activeGame.rank(talentByKey2.item) + 1) : activeGame.load[moduleById2.slot] ? "保留原有装备，叠加新效果" : moduleById2.name + " · 立即加入";
					activeGame.rank(talentByKey2.item) && (draftChosenValue9 = "强化" + moduleById2.name);
				}
				if (talentByKey2.stat) {
					let stat = talentByKey2.stat, draftChosenValue = stat === "men" ? activeGame.soldiers : stat === "reach" ? activeGame.engagement : activeGame[stat], draftChosenValue2 = stat === "reach" ? Math.min(handler7(activeGame), draftChosenValue + Math.min(draftValue.amount, statCapFor(activeGame, "reach") - activeGame.reach)) : Math.min(stat === "hp" ? activeGame.maxHP : statCapFor(activeGame, stat), draftChosenValue + draftValue.amount), draftChosenValue3 = [
						"force",
						"rate",
						"squadPower"
					].includes(stat) ? "%" : "";
					draftTotal2 = fieldNames[stat] + "　" + draftChosenValue + draftChosenValue3 + " → " + draftChosenValue2 + draftChosenValue3;
					stat === "men" && draftChosenValue + draftValue.amount > 24 && (draftTotal2 = "补满队伍，多余士兵计入训练");
					card === "moreTeamRank" && (draftTotal2 = "军阶　" + draftChosenValue + " → " + draftChosenValue2);
					card === "chargeAir" && (draftTotal2 = "立即结束冷却，能量回满");
					stat === "hp" && draftChosenValue2 - draftChosenValue < draftValue.amount && (draftChosenValue9 = "急救 +" + (draftChosenValue2 - draftChosenValue));
					draftChosenValue2 - draftChosenValue < draftValue.amount && stat !== "men" && stat !== "hp" && (draftChosenValue9 = fieldNames[stat] + " +" + (draftChosenValue2 - draftChosenValue) + draftChosenValue3);
				}
				let draftChosenValue10 = talentByKey2.tiers && card !== "refuel" && draftTotal < 3 && activeGame.round > 2 ? card === "oath" ? "满级 · 士兵永不减员" : "下一级 · " + talentByKey2.tiers[draftTotal] : "", perkResult = activeGame.rail.perk(path, 2), draftFallbackValue2 = activeGame.rail.mode < 0 && perkResult.startsWith("觉醒"), forecastResult = activeGame.mastery.forecast(activeGame.marks, path, 4), draftChosenValue11 = forecastResult.bonus[path] - activeGame.mastery.bonus[path] > 0 && activeGame.round >= 3 ? "<em class=\"pathBonus\" style=\"color:" + buildSlotInfo2.color + "\"><svg class=\"glyph\"><use href=\"#em-" + path + "\"/></svg> " + activeGame.mastery.bonus[path] + "% → " + forecastResult.bonus[path] + "%</em>" : "", draftFallbackValue3 = activeGame.purist.active && activeGame.purist.active !== path, draftChosenValue12 = talentByKey2.branch ? "进化" : talentByKey2.basic ? "选择" : talentByKey2.tiers && draftTotal === 3 ? "满级" : draftTotal > 1 ? "升级" : draftConditionFlag ? "觉醒" : "获得", draftChosenValue13 = talentByKey2.branch && draftChosenValue2 ? draftChosenValue2.color : buildSlotInfo2.color;
				return "<button class=\"choice skillCard " + (draftConditionFlag ? "relicCard" : talentByKey2.tiers ? "signature" : "") + "\" data-action=\"pick/" + card + "\" style=\"--shade:" + draftChosenValue13 + "\"><header><span>" + buildSlotInfo2.title + "</span>" + draftChosenValue11 + (draftFallbackValue3 ? "<small style=\"color:#ffbc86\">放弃纯粹</small>" : "<small>" + draftChosenValue4 + "</small>") + "</header><div class=\"painting\">" + (card === "flankLine" ? "<i class=\"wingEmblem\"></i>" : "<canvas width=\"206\" height=\"206\" data-tile=\"" + draftValue2 + "\" data-icon=\"" + talentByKey2.icon + "\"></canvas>") + draftChosenValue7 + "</div><div class=\"perkText\"><b>" + draftChosenValue9 + (talentByKey2.basic || talentByKey2.branch ? "" : " <em>" + draftTotal + (talentByKey2.tiers ? " / 3" : " 级") + "</em>") + "</b><p>" + draftChosenValue8 + "</p><div>" + draftTotal2 + "</div>" + (activeGame.rules === 770 && activeGame.rail.on ? "<small class=\"evolve " + (draftFallbackValue2 ? "award" : "") + "\">" + perkResult + (draftFallbackValue2 ? " · 本局唯一" : "") + "</small>" : draftChosenValue) + ((!activeGame.rail.on || activeGame.rules === 790) && (draftChosenValue3 || draftChosenValue6 || draftChosenValue10) ? "<small class=\"evolve\">" + [
					draftChosenValue3,
					draftChosenValue6,
					draftChosenValue10
				].filter(Boolean).join("　") + "</small>" : "") + "</div><strong>" + draftChosenValue12 + " " + (draftIndex + 1) + glyphIcon("angle") + "</strong></button>";
			}).join(""), mode = dataObjectHelper3(activeGame.round + 1).mode, getBossResult = getBoss(activeGame.round + 1), factor = chosenHelper18(activeGame.seed, activeGame.round + 1), draftChosenValue2 = activeGame.revision >= 793 && activeGame.round >= 8 ? "前方 · " + bossHpScale(activeGame.round + 1, handler22(activeGame.round + 1), 0, hullBonus(activeGame, activeGame.round + 1, handler22(activeGame.round + 1))) : getBossResult ? "前方 · " + getBossResult.skill + (getBossResult.guide ? "　必杀 · " + getBossResult.guide : "") : mode === "reward" ? "反攻奖励　额外回复 16% 生命 · 支援充满 · 超频 6 秒" : activeGame.round === 1 ? "前方中段会出现破甲重击，记得躲开红区" : activeGame.round === 2 ? "前方有交错空袭，留一次支援应急" : mode === "summit" ? "前方有连续空袭和首领增援" : mode === "surge" ? "前方精英集结，留意连续预警" : "";
			return "<div class=\"carry\"><div><b>" + (count.length ? "选强化 · 同时获得芯片" : activeGame.cards.some((card) => talentByKey[card].branch) ? "选一种进化，或拿另一项强化" : "选择一项强化") + "</b><small>生命 " + activeGame.hp + "/" + activeGame.maxHP + "　·　" + moduleById[activeGame.load.gun].name + " " + activeGame.gearLevel.gun + " 阶　·　<span style=\"white-space:nowrap\">" + activeGame.soldiers + " 名士兵</span></small></div><div>" + handler32(point.credits) + "<small>入账 +" + (activeGame.earned - activeGame.prior) + "</small></div></div><div class=\"choices\">" + joinedText + "</div><div class=\"bar-actions\">" + secondButton("home", this.saving ? "保存并返回" : "返回首页") + "<button class=\"go\" data-action=\"refresh\" " + (point.credits < draftState ? "disabled" : "") + ">" + glyphIcon("star") + (draftState ? draftState + " 积分 · 刷新" : "星核 · 免费刷新") + "</button></div><p class=\"fine roadNote\">" + (activeGame.rules === 770 && activeGame.rail.on ? activeGame.rail.mode < 0 ? "同系满 3 点自动觉醒 · 宝箱卡 +2" : "本局专精 · " + items34[activeGame.rail.mode] + "　" + items35[activeGame.rail.mode] : draftChosenValue + (factor >= 0 ? "<br>隐藏装备 · 第 4 至 8 门中精准通过 3 道" : "")) + "</p><p class=\"fine\">" + (activeGame.rail.on ? activeGame.round === 6 ? "选卡后向右登车，守住电芯" : activeGame.round === 7 ? "下一战 · 接通道岔，牵引撞盾" : "无尽远征 · 装备和战技保留" : draftChosenValue2 || (activeGame.round >= 11 ? "星核 " + activeGame.coreCount + " 枚　·　收集两枚可免费刷新一次" : "选完沿原路继续前进　·　装备和战技全部保留")) + "</p><button class=\"tohome\" data-action=\"cash\">结束本局并结算</button>";
		}
		gallery() {
			let moduleById2 = moduleById[this.focus], localValue = this.p.known.filter((known) => moduleById[known]).length;
			return "<div class=\"tabs\">" + slotKeys.map((slotKey) => "<button data-action=\"slot/" + slotKey + "\" class=\"" + (slotKey === this.tab ? "active" : "") + "\">" + slotNames[slotKey] + "</button>").join("") + "</div><div class=\"arsenal\"><div class=\"rack\">" + slotCatalog[this.tab].map((galleryItem) => "<button data-action=\"item/" + galleryItem.id + "\" style=\"--tint:" + tagInfo[galleryItem.tag][1] + "\" class=\"part " + (this.focus === galleryItem.id ? "active" : "") + "\">" + imgTag(galleryItem.id) + "<span>" + galleryItem.name + "</span>" + (this.p.known.includes(galleryItem.id) ? "<b>✓</b>" : "") + "</button>").join("") + "</div>" + this.spec(moduleById2) + "</div><p class=\"fine\">已收集 " + localValue + " / " + Object.keys(moduleById).length + "　·　装备靠过门或击败首领获得。</p>" + goButton("back", "返回");
		}
		spec(spec) {
			let tagInfo2 = tagInfo[spec.tag], specChosenValue = spec.slot === "gun" ? weaponAudioProfiles[spec.id] : null, specChosenValue2 = this.p.known.includes(spec.id) ? "已实战" : "未收集", specChosenValue3 = specChosenValue ? [
				[
					"射速",
					1 / specChosenValue.gap,
					10
				],
				[
					"单发威力",
					specChosenValue.scale,
					3.6
				],
				[
					"单轮弹数",
					specChosenValue.pellets,
					3
				]
			] : null;
			return "<section class=\"spec\" style=\"--tint:" + tagInfo2[1] + "\"><div class=\"specrow\"><span>" + slotNames[spec.slot] + " / " + tagInfo2[0] + "</span><small>" + specChosenValue2 + "</small></div><div class=\"showcase\">" + imgTag(spec.id) + "<em>↔　拖动旋转</em></div><h2>" + spec.name + "</h2><p>" + spec.note + "</p>" + (specChosenValue3 ? "<div class=\"bars\">" + specChosenValue3.map(([sourceItems, sourceItems2, sourceItems3]) => "<div><span>" + sourceItems + "</span><i><u style=\"width:" + Math.round(sourceItems2 / sourceItems3 * 100) + "%\"></u></i><b>" + Number(sourceItems2.toFixed(2)) + "</b></div>").join("") + "</div>" : "") + "<p class=\"tagline\">" + (spec.tag === "none" ? "稳定连射。主枪每次都升级，同款强化，异款追加攻击。" : tagInfo2[0] + "联动 · " + tagInfo2[2]) + "</p></section>";
		}
		options() {
			let point = this.p, rasterResult = this.a.raster(), negatedFlag = !!rasterResult, optionsFallbackValue = rasterResult?.quality ?? point.quality, optionsFallbackValue2 = rasterResult?.automatic ?? false, renderPixelScaleResult = renderPixelScale(innerWidth, innerHeight, devicePixelRatio, optionsFallbackValue, negatedFlag, rasterResult?.scale ?? 1), optionsChosenValue = negatedFlag ? [
				-1,
				0,
				1,
				2
			] : [
				0,
				1,
				2
			], optionsChosenValue2 = optionsFallbackValue2 ? "自动 · 当前" + items56[optionsFallbackValue] : "战场起始分辨率", optionsChosenValue3 = optionsFallbackValue2 ? "优先保持流畅，负载降低后自动提高清晰度。" : "", optionsItem = [
				"减少远景和粒子，降低设备负载。",
				"优先保持角色和门牌清晰，持续高负载时自动调节。",
				"优先使用屏幕原生清晰度，设备负载更高。"
			][point.quality], optionsItems = [
				[
					"sensitivity",
					"横移灵敏度",
					50,
					180
				],
				[
					"view",
					"横屏视野",
					0,
					100
				],
				[
					"tracking",
					"镜头跟随",
					0,
					140
				],
				[
					"fx",
					"特效与震动",
					0,
					130
				]
			], optionsItems2 = [
				[
					"gunGain",
					"主枪音量",
					0,
					100
				],
				[
					"hitGain",
					"命中与击破",
					0,
					100
				],
				[
					"musicGain",
					"音乐音量",
					0,
					100
				]
			], optionsHandler = ([options, options2, options3, options4]) => "<label" + (options === "view" ? " class=\"wideView\"" : "") + "><span>" + options2 + "</span><input type=\"range\" min=\"" + options3 + "\" max=\"" + options4 + "\" step=\"5\" value=\"" + Math.round(100 * point[options]) + "\" data-opt=\"" + options + "\"><output id=\"v-" + options + "\">" + Math.round(100 * point[options]) + "%</output></label>", optionsTotal = "<div class=\"auditions\"><button class=\"second\" data-action=\"audition\" " + (point.sfx ? "" : "disabled") + ">试听战斗</button><button class=\"second\" id=\"musicListen\" data-action=\"listen\" " + (point.music && point.musicGain ? "" : "disabled") + ">试听配乐</button></div><p class=\"listenStage\" id=\"listening\" role=\"status\" hidden></p>", optionsItems3 = [
				["assist", "自动瞄准辅助"],
				["sfx", "战斗音效"],
				["music", "背景音乐"]
			];
			return "<div class=\"config\"><div class=\"viewOptions\"><div class=\"optrow\"><span>Language</span>" + totalHelper5() + "</div>" + optionsItems.map(optionsHandler).join("") + "<div class=\"optrow\"><span>画面质量</span><div class=\"quality" + (negatedFlag ? " mobileQuality" : "") + "\">" + optionsChosenValue.map((optionsItem) => {
				let optionsConditionFlag = (optionsFallbackValue2 ? -1 : point.quality) === optionsItem;
				return "<button data-action=\"quality/" + optionsItem + "\" aria-pressed=\"" + optionsConditionFlag + "\" class=\"" + (optionsConditionFlag ? "active" : "") + "\">" + (optionsItem < 0 ? "自动" : items56[optionsItem]) + "</button>";
			}).join("") + "</div></div><p class=\"qualityHint\">" + (negatedFlag ? optionsChosenValue2 + " " + Math.floor(innerWidth * renderPixelScaleResult) + " × " + Math.floor(innerHeight * renderPixelScaleResult) + "　" + (optionsChosenValue3 || optionsItem) : this.p.quality === 2 ? "精细档优先保留细节与高刷新率，适合高性能设备。" : this.p.quality === 0 ? "流畅档减少远景、阴影和粒子，保留全部敌人及预警。" : "标准档在手机上以流畅为先，负载升高时自动降低渲染分辨率。") + "</p></div><div class=\"soundOptions\">" + optionsItems3.map(([sourceItems, sourceItems2]) => "<button class=\"optrow\" data-action=\"toggle/" + sourceItems + "\">" + sourceItems2 + "<strong class=\"switch " + (point[sourceItems] ? "on" : "") + "\">" + (point[sourceItems] ? "开" : "关") + "</strong></button>").join("") + "<div class=\"mixControls\">" + optionsItems2.map(optionsHandler).join("") + "</div>" + optionsTotal + "<p class=\"qualityHint\">" + (point.music || point.sfx ? "听不到提示音时，请调高媒体音量。iPhone 可关闭静音模式后用 Safari 打开。" : "请先开启战斗音效或背景音乐。") + "</p></div></div><div class=\"bar-actions\">" + secondButton("guide", "玩法说明") + goButton("back", "保存返回") + "</div>";
		}
		guide() {
			return "<div class=\"fieldbook\">" + [
				["走位", "点门、拖动或按 A / D、左右方向键。金色圆心就是你的受击位置。士兵、机甲和召唤物的外沿都不判碰撞。"],
				["闪避", "看脚下箭头，在倒计时结束前离开红区。击败第一个首领后，下一段从中途开始出现破甲重击，护甲只能减伤。连续中招伤害会加重，躲开一次红区或主动支援即可解除。"],
				["第 5 关 · 破阵", "连续三道门选择同系强化，叠加破阵。改选其他路线不会扣掉已获得的层数。"],
				["第 6 关 · 夺车", "左移对准护锁车，破盾并击败精英，再靠右拆锁。全程六组。"],
				["第 7 关 · 登车", "向右过桥，守住六枚电芯中的四枚。错过可以追回。"],
				["第 8 关 · 撞盾", "先接通左、右、中三个道岔。拉车撞盾三次，按光圈提示停稳或换边。"],
				["突围", "完成任务和 19 道门后，还要守住 30 秒并击破 90 名援军。"],
				["专精加成", "专精随同系投入增长。金色双箭头标出主修，青色单箭头标出副修。"],
				["雁翼夹击", "拾取雁翼夹击后才会变阵。人数不足时保持横排。"],
				["精准补给", "第六段起，专精士兵或主修副武器时，精准通过三道主副修强化门可回血补甲。"],
				["反制破甲", "躲开首领招式后，按顺序接住青色光印。错过只会失去破甲机会。"],
				["专精", "前后关共享装备、战技与队伍，列车任务只改变战场目标。"],
				["途中遭遇", "第六段起会有突发事件。瞄准金色标记，保持约半秒击穿小首领护盾。击破后获得超频。补给空投要横移到金圈接取，可以回血并补充支援能量。第 21 段起，连续换边接住全部空投可获得护甲与超频。"],
				["王牌芯片", "达到 600 万分后，每张宝箱卡附送一枚芯片。再次取得同一枚可升阶，三级起多一轮月刃。达到 1,000 万分后，6 秒内交替触发不同芯片可提高 35% 威力，1,500 万额外充能，2,000 万追加横扫。"],
				["首领弱点", "金色准星出现时，横移对准约半秒即可重创弱点。首领半血后可能放出残影，优先击破可打断残影下一次攻击，并反噬首领。达到 2,000 万时，两名存活的残影可以接力出招。红区出现时优先闪避。"],
				["途中挑战", "双路补给左侧超频并重置支援，右侧回血补甲。追光要跟随光点，破译要按顺序停在标记上，折返要连续换边。错过只失去奖励。"],
				["首领先兆", this.activeGame && this.activeGame.revision < 793 ? "第六段起先在路上认识首领招式。绿色双线是当前通道，黄色虚线提示下一拍。追踪时先引开，出现锁定后再躲。蓄盾时留在绿区，直到蓄满且这一拍结束。见到金星先横移触碰，再撤出红区。躲开红区但漏接金星或没蓄满盾，会出现一次锁定当前位置的追击。倒计时结束前再次离开红区就能躲开。第十五段起必杀首拍有 3.35 秒预警，支援、护甲和复活无法抵挡。后续按倒计时逐拍换位。" : "第九关起，首领会用机体武器进攻。橙色箭头标出落点，横移对准金色准星可击碎目标。火力支援能中断当前攻击。"],
				["极限闪避", "最后 0.48 秒内离开危险区可获得 240 分和短暂慢动作，连续三次极限闪避获得超频。"],
				["主枪融合", "首次过主武器门选定主枪，之后每次都升一级。异款会追加它的攻击，重复融合可强化追加攻击。原枪、子弹和已融合的攻击都会保留。"],
				["叠加装备", "不同弹效能同时生效。士兵合编，装甲模块能叠加，副武器轮流追加攻击。不同召唤物同时在场，各自攻击，同种召唤物再次获得时升级。每次获得都提升对应装备栏，重复获得还能升级该件装备。暂停后打开本局成长查看每一项。"],
				["一路强化", "过门后能力立即生效。先遇到士兵和子弹，再出现生命、射程、弹射、伙伴、护甲等。对准红门把减法或除法逆转。"],
				["常驻进阶", "军阶提高会从前排开始换装，同时解锁对应的齐射方式。主武器按武器阶数和对应能力等级中较高者进化。副武器、机甲和伙伴还会计入各自的火力强化。暂停点本局成长可查看下一形态。"],
				["生命与军团", "血量归零时本局结束。装甲先抵挡，普通受击有士兵分担部分伤害。普通红区能用护甲抵挡。击败 5 个首领后红区消耗 2 层护甲。第 20 个首领起强攻波消耗 3 层，第 50 个起逢十消耗 4 层。士兵最多 24 名，每招募 12 人自动升阶。"],
				["自由组合", "你拿过的所有能力都会影响后续选择。正收益门加 1 点成长，首领奖励加 4 点。两个方向各达到 2 级时自动连携，投入 11 点后，从第三个宝箱起可自主选择进化。暂停可以看本局成长。"],
				["清场奖励", "首领到达前，凑满屏幕上方的击破数，获得 1 积分和 1.6 秒超频。开局每 30 个敌人触发一次。"],
				["两路防守", "漏过敌人增加该侧压力，击破同侧敌人能减压。精英算 3 点。压力满后有 4.5 秒，在该侧累计停留 1 秒、击破 3 名小兵或击破 1 名精英，任一种都能解围。"],
				["失守", "失守后会出现 1.8 秒反击预警，移到失守侧的绿色通道可以保住生命和护甲，命中时优先消耗 1 层护甲。该侧保留一半压力，连续失守会加重反击。清空压力即可重置。"],
				["精英与首领", "先清理绿色修复机和投放增援的中继机。绕开路障，避开红色落点。首领露出核心时，横移对准核心。能量满且冷却结束时，按空格或点右下角呼叫支援。"],
				["手动支援", "起始冷却 16 秒。第二个宝箱起可选「快速返航」，逐级降至 14、12、10 秒。支援升到 5 级，在破甲红区内主动拦截可补 1 层护甲。开箱后保留剩余冷却。「支援就绪」和突破强攻后的反攻可立即重置。"],
				["生命进化", "选择生命进化后，每次躲开破甲重击可恢复已损失生命的 6%。生命脉冲还会对首领和护盾核心追加伤害。"],
				["自动空袭", "轰炸机定期攻击一片区域，靠近核心能集中火力。自动空袭和手动支援各有独立计时。支援为主力且达到 3 级后，空袭范围扩大，每三次补一层护甲。"],
				["独行护甲", "从未招募士兵时，主武器方向升到 5 级后每 6 次精准过门补 1 层护甲，8 级起只需 4 次。除必杀外，单次生命伤害最多为生命上限的八成，向上取整。"],
				["星核反攻", "击败 10 个首领后，击破特殊敌人有机会掉出星核。朝金色星核移动接住它，触发本区的觉醒技。在下一位首领前集齐两枚，首领奖励能免费刷新一次。漏接不扣血。"],
				["宝箱成长", "首箱只出现基础强化或直接加入的装备。从第二个宝箱起，优先给已有队友和装备提供强化。三段刻度代表可升至 3 级。第十个宝箱起逐步解锁觉醒技。"],
				["突围与反攻", "前三道门前，主弹多穿透一个敌人。前三次过门可获得短时超频。每十个首领中，第 3、6、10 个迎来强攻。突破后额外回血、充满支援并超频 6 秒。"],
				["在线排名", "首页左上角填昵称即可参与。联网开局后会分段核验，结算时提交完整战绩。暂停、切后台或选卡时自动暂存操作。断线后请保留网站数据，用原浏览器打开游戏自动补传。" + (eventWindowEnd() ? "维护期间暂存操作，恢复后自动核验。如已关页，请在 30 天内用原浏览器重开游戏。" : "") + "总榜和本周榜各保留最高分，周一零点按北京时间重置周榜，只计本周新开的对局。同分并列，可保存和分享战报。访客可直接游玩，积分和基地进度留在本机。"],
				["首领宝箱", "首领倒下后继续前进，靠近金色宝箱会自动拾取。直接点选或按 1、2、3，R 花积分刷新。拾取和选卡时自动保存，从战斗记录可继续。"]
			].map(([sourceItems, sourceItems2], guideIndex) => "<div><b>" + pad2(guideIndex + 1) + "　" + sourceItems + "</b><p>" + sourceItems2 + "</p></div>").join("") + "</div><div class=\"bar-actions\">" + goButton("back", "返回") + "</div>";
		}
		debrief(debrief) {
			let activeGame = this.activeGame, point = this.p, joinedText = slotKeys.filter((slotKey) => activeGame.load[slotKey]).map((debriefItem) => {
				let moduleById2 = moduleById[activeGame.load[debriefItem]], localValue = activeGame.lineup(debriefItem).length;
				return "<div style=\"--tint:" + tagInfo[moduleById2.tag][1] + "\">" + imgTag(moduleById2.id) + "<b>" + (localValue > 1 ? slotNames[debriefItem] + " ×" + localValue : moduleById2.name) + " " + activeGame.gearLevel[debriefItem] + "阶</b></div>";
			}).join(""), debriefItems = buildSlots.filter((buildSlot) => activeGame.levels[buildSlot]).map((debriefItem) => "<span style=\"color:" + buildSlotInfo[debriefItem].color + "\">" + buildSlotInfo[debriefItem].title + " " + activeGame.levels[debriefItem] + "级" + (activeGame.levels[debriefItem] >= 3 ? " · " + chosenHelper11(activeGame.levels, activeGame.forms, debriefItem) : "") + "</span>"), active = activeGame.purist.active;
			active && debriefItems.unshift("<span style=\"color:" + (active === "gun" ? "#ffcd57" : "#76fcff") + "\">纯粹主义者 · " + dataObject9[active] + " ×" + activeGame.purist.casts + "</span>");
			active && activeGame.revision >= 791 && debriefItems.splice(1, 0, "<span>" + dataObject11[active] + "</span>");
			for (let module of activeGame.modules) debriefItems.push("<span style=\"color:#ffda72\">融合 · " + moduleById[module.id].name + " Lv." + module.rank + "</span>");
			for (let active of activeGame.powers.active) debriefItems.push("<span style=\"color:" + active.color + "\">连携 · " + active.name + "</span>");
			for (let [entryPair, entryPair2] of Object.entries(activeGame.skills)) debriefItems.push("<span>" + chosenHelper29(activeGame, talentByKey[entryPair], entryPair2).name + " ×" + entryPair2 + "</span>");
			let debriefItems2 = [
				["击破首领", activeGame.cleared],
				["击破", activeGame.totalKills],
				["最高连击", activeGame.bestCombo],
				["士兵", activeGame.soldiers],
				["精准过门", activeGame.perfect]
			], debriefChosenValue2 = debrief ? "当前分数" : this.record ? "刷新纪录" : "本局分数", text = "<div class=\"brief\"><div><h2>" + formatNumber(activeGame.score) + "</h2><small>" + debriefChosenValue2 + "　·　" + formatDuration(activeGame.elapsed) + "</small></div>" + imgTag(buildSlotInfo[activeGame.focus].icon) + "</div><div class=\"summary\">" + debriefItems2.map(([sourceItems, sourceItems2]) => "<span>" + sourceItems + "<b>" + sourceItems2 + "</b></span>").join("") + "</div><div class=\"loadout\">" + joinedText + "</div><div class=\"badges\">" + debriefItems.slice(0, 10).join("") + "</div>" + (debriefItems.length > 10 ? "<details class=\"morePerks\"><summary>其余 " + (debriefItems.length - 10) + " 项能力与连携</summary><div class=\"badges\">" + debriefItems.slice(10).join("") + "</div></details>" : "") + "<p class=\"lead\">生命 " + activeGame.hp + " / " + activeGame.maxHP + "　·　护甲 " + activeGame.armor + "　·　威力 " + activeGame.force + "%　·　射速 " + activeGame.rate + "%　·　子弹 ×" + activeGame.rounds + "</p>";
			if (!debrief) {
				let debriefTotal = "<div class=\"runHero\"><div class=\"runName\"><b id=\"runStanding\">" + (this.rankings.name ? "正在核对个人名次" : "访客战绩") + "</b><span>" + chosenHelper19(activeGame) + "</span></div><div class=\"runScore\">" + formatNumber(activeGame.score) + "</div><div class=\"runCaption\">" + debriefChosenValue2 + "　·　" + formatDuration(activeGame.elapsed) + "　·　" + formatNumber(Math.floor(activeGame.distance)) + " m</div>" + imgTag(activeGame.forms[activeGame.focus] && activeGame.focus !== "life" ? "form-" + activeGame.focus + "-" + activeGame.forms[activeGame.focus] : buildSlotInfo[activeGame.focus].icon) + "</div>", debriefItems = [
					["首领", activeGame.cleared],
					["击破", activeGame.totalKills],
					["最高连击", activeGame.bestCombo],
					["极限闪避", activeGame.perfectDodges]
				], lastImpact = activeGame.lastImpact, debriefChosenValue = lastImpact && activeGame.end === "lost" && activeGame.reason === lastImpact.boss + " · " + lastImpact.move ? "<div class=\"lastStrike\"><b>" + lastImpact.boss + " · " + lastImpact.move + "　−" + lastImpact.loss + "</b><span>" + lastImpact.tip + "</span></div>" : "";
				text = debriefTotal + debriefChosenValue + "<div class=\"runNumbers\">" + debriefItems.map(([sourceItems, sourceItems2]) => "<div><b>" + formatNumber(Number(sourceItems2)) + "</b><small>" + sourceItems + "</small></div>").join("") + "</div><div class=\"bar-actions resultTools\"><button id=\"shareResult\" class=\"go\">保存战绩图片 / 分享</button>" + secondButton("board", "排行榜") + "</div><details class=\"runDetails\"><summary>战斗详情与成长记录</summary>" + text.slice(text.indexOf("<div class=\"summary\">"));
			}
			if (debrief) {
				let debriefItems = [
					["生命", activeGame.hp + " / " + activeGame.maxHP],
					["护甲", activeGame.armor],
					["击破", activeGame.totalKills],
					["首领", activeGame.cleared]
				];
				text = "<div class=\"pauseHead\"><div><small>当前分数</small><strong>" + formatNumber(activeGame.score) + "</strong><span>" + formatDuration(activeGame.elapsed) + "</span></div>" + imgTag(activeGame.load.gun) + "</div>" + "<div class=\"runNumbers\">" + debriefItems.map(([sourceItems, sourceItems2]) => "<div><b>" + sourceItems2 + "</b><small>" + sourceItems + "</small></div>").join("") + "</div><p id=\"syncStatus\" class=\"fine\">" + this.rankings.status() + "</p><div class=\"pauseButtons\">" + goButton("resume", "继续战斗") + secondButton("suspend", "保存并返回首页") + secondButton("book", "本局成长") + secondButton("settings", "设置") + "</div><details class=\"runDetails\"><summary>战斗详情与成长记录</summary>" + text.slice(text.indexOf("<div class=\"summary\">"));
			}
			if (debrief && activeGame.mastery.total) {
				let mastery = activeGame.mastery;
				text += "<div class=\"buildRead\"><b>专精加成</b>" + [mastery.main, mastery.sub].map((debriefItem) => {
					if (!debriefItem) return "";
					let progressResult = mastery.progress(activeGame.marks, debriefItem);
					return "<div style=\"--ink:" + buildSlotInfo[debriefItem].color + "\"><i class=\"pathMini badge-" + debriefItem + "\"></i><strong>" + buildSlotInfo[debriefItem].title + "　+" + mastery.bonus[debriefItem] + "%　" + progressResult.n + "/" + progressResult.goal + "</strong><p>" + (mastery.signature(debriefItem) ? dataObject14[debriefItem] + " · " + dataObject15[debriefItem] : buildSlotInfo[debriefItem].summary) + "</p></div>";
				}).join("") + (mastery.link ? "<p>优先连携 · " + mastery.link.name + "　" + mastery.link.desc + "</p>" : "") + "</div>";
			}
			debrief && (text += "<p class=\"lead\">" + translate("射速") + " " + (1 / activeGame.reload).toFixed(1) + " /s　×" + activeGame.rounds * activeGame.gun.pellets + "　" + translate("射程") + " " + activeGame.engagement + " m</p>");
			debrief && (text += "<p class=\"lead\">手动支援冷却 " + activeGame.supportCooldown + " 秒" + (activeGame.surgeCD ? "（剩 " + (Math.ceil(activeGame.surgeCD * 10) / 10).toFixed(1) + " 秒）" : "") + (activeGame.levels.support ? "　·　自动空袭间隔 " + activeGame.airInterval.toFixed(1) + " 秒" : "") + "</p>");
			let debriefFallbackValue = debrief && this.a.raster();
			return debriefFallbackValue && debriefFallbackValue.width > 0 && (text += "<p class=\"fine\">战场画质　" + (debriefFallbackValue.automatic ? "自动 · " : "") + items56[debriefFallbackValue.quality] + "　·　" + debriefFallbackValue.mode + "　" + debriefFallbackValue.width + " × " + debriefFallbackValue.height + "</p>"), text += "<p class=\"defenseRecord\">击破奖励 +" + activeGame.stats.bounties + " 积分　·　漏敌 " + activeGame.stats.leaks + "　·　守住 " + activeGame.stats.rescues + " 次　·　失守 " + activeGame.stats.failures + " 次（损失 " + activeGame.stats.lineDamage + " 生命）</p>", activeGame.levels.troop && (text += "<p class=\"fine\">" + itemHelper2(activeGame.armyRank) + " " + activeGame.armyRank + " 阶　·　训练 " + activeGame.rankXP + " / 12　·　士兵分担普通伤害，红区直击队长。</p>"), text += "</details><div class=\"account\">" + handler32(point.credits) + "<small>本局 +" + activeGame.earned + "　刷新 −" + activeGame.spent + (debrief ? "　待入账 " + (activeGame.earned - activeGame.credited) : "") + "</small></div>", debrief ? text + "<button class=\"tohome\" data-action=\"cash\">结束本局并结算</button>" : text + "<p class=\"fine\">" + activeGame.reason + "　·　共承受 " + activeGame.stats.damage + " 伤害　·　历史最高 " + formatNumber(point.scoreRush) + " 分，首领纪录 ×" + point.deepest + "</p><div class=\"bar-actions\">" + secondButton("home", "返回首页") + goButton("start", "再来一局") + "</div>";
		}
	};
	var textValue7 = "gatefront.traffic.1";
	var dataObject20 = {
		preview: 5,
		board: 9,
		name: 4,
		replay: 48,
		finish: 12
	}, handler33 = (timeValue) => ({
		day: timeValue,
		preview: 0,
		board: 0,
		name: 0,
		replay: 0,
		finish: 0
	}), handler33Result = handler33(-1), DailyQuotaError = class extends Error {
		constructor(state) {
			super("Queued until the next daily allowance");
			this.until = state;
		}
	}, textValue8 = "gatefront.rate.1", quotaUntil = 0;
	function readQuotaUntil() {
		let timestamp = Date.now();
		try {
			quotaUntil = Math.max(quotaUntil, Number(__dyStore.getItem(textValue8)) || 0);
		} catch {}
		return quotaUntil > timestamp && quotaUntil - timestamp <= 871e5 ? quotaUntil : 0;
	}
	var textValue9 = "gatefront.referee.retry.1", quotaUntil2 = 0;
	function readQuotaUntil2() {
		let timestamp = Date.now();
		try {
			quotaUntil2 = Math.max(quotaUntil2, Number(__dyStore.getItem(textValue9)) || 0);
		} catch {}
		return quotaUntil2 > timestamp && quotaUntil2 - timestamp < 872e5 ? quotaUntil2 : 0;
	}
	function helperFunction33(timeValue) {
		if (timeValue.ok) return;
		let entry = timeValue.headers.get("x-gf-state");
		if (entry === "replay-daily") {
			let timestamp = Date.now();
			quotaUntil2 = timestamp + 864e5 - timestamp % 864e5 + 3e3 + Math.floor(Math.random() * 3e5);
			try {
				__dyStore.setItem(textValue9, String(quotaUntil2));
			} catch {}
			throw new DailyQuotaError(quotaUntil2);
		}
		let conditionFlag = entry === "daily", NumberResult = Number(timeValue.headers.get("retry-after"));
		if (!conditionFlag && timeValue.status !== 429 && !(timeValue.status === 503 && NumberResult > 0)) return;
		let timestamp = Date.now(), chosenValue = conditionFlag ? 864e5 - timestamp % 864e5 : Math.min(36e5, Math.max(2e4, (NumberResult || 90) * 1e3));
		quotaUntil = Math.max(readQuotaUntil(), timestamp + chosenValue + 1e3 + Math.floor(Math.random() * 8e3));
		try {
			__dyStore.setItem(textValue8, String(quotaUntil));
		} catch {}
		throw new DailyQuotaError(quotaUntil);
	}
	function helperFunction34(timeValue, numericValue = 0) {
		let readQuotaUntilResult = readQuotaUntil();
		if (readQuotaUntilResult) throw new DailyQuotaError(readQuotaUntilResult + numericValue % 3e4);
		let computedValue = Math.floor(Date.now() / 864e5), chosenValue = handler33Result.day === computedValue ? handler33Result : handler33(computedValue);
		try {
			let parsedData = JSON.parse(__dyStore.getItem(textValue7) || "null");
			if (parsedData?.day === computedValue) for (let keyName of Object.keys(dataObject20)) Number.isSafeInteger(parsedData[keyName]) && (chosenValue[keyName] = Math.max(chosenValue[keyName], parsedData[keyName]));
		} catch {}
		if (chosenValue[timeValue] >= dataObject20[timeValue]) throw new DailyQuotaError((computedValue + 1) * 864e5 + 4e3 + numericValue);
		chosenValue[timeValue]++;
		handler33Result = chosenValue;
		try {
			__dyStore.setItem(textValue7, JSON.stringify(chosenValue));
		} catch {}
	}
	async function helperFunction35(timeValue, entry = 0) {
		let __erLocksResult = window.__erLocks();
		if (__erLocksResult) try {
			return await __erLocksResult.request(textValue7, () => helperFunction34(timeValue, entry));
		} catch (index) {
			if (index instanceof DailyQuotaError) throw index;
		}
		helperFunction34(timeValue, entry);
	}
	async function chosenHelper43(numericValue) {
		let total = "gatefront.lock." + numericValue;
		let __lk = window.__erLocks();
		if (__lk) try {
			return await new Promise((resolvePromise2, rejectPromise) => {
				__lk.request(total, { ifAvailable: true }, (lengthValue) => {
					if (!lengthValue) {
						resolvePromise2(undefined);
						return;
					}
					return new Promise((resolvePromise) => resolvePromise2({
						release: resolvePromise,
						renew: () => true
					}));
				}).catch(rejectPromise);
			});
		} catch {}
		let items = Math.random().toString(36).slice(2), handler = () => JSON.parse(__dyStore.getItem(total) || "null"), handler2 = () => {
			try {
				let alphaValue = handler();
				return alphaValue?.owner !== items && alphaValue?.until > Date.now() && alphaValue.until < Date.now() + 91e3 ? false : (__dyStore.setItem(total, JSON.stringify({
					owner: items,
					until: Date.now() + 9e4
				})), handler()?.owner === items);
			} catch {
				return true;
			}
		}, handler3 = () => {
			try {
				handler()?.owner === items && __dyStore.removeItem(total);
			} catch {}
		};
		return handler2() ? {
			renew: handler2,
			release: handler3
		} : undefined;
	}
	var textValue10 = "gatefront.replay.1.", localValue10;
	function localValue10Helper() {
		return localValue10 || (localValue10 = new Promise((resolvePromise, rejectPromise) => {
			if (typeof indexedDB === "undefined" || !indexedDB || typeof indexedDB.open !== "function") { rejectPromise(Error("indexedDB unavailable")); return; }
			let openResult = indexedDB.open("gatefront-inputs", 1);
			openResult.onupgradeneeded = () => openResult.result.createObjectStore("segments");
			openResult.onsuccess = () => resolvePromise(openResult.result);
			openResult.onerror = () => rejectPromise(openResult.error);
			openResult.onblocked = () => rejectPromise(Error("busy"));
		})), localValue10;
	}
	async function helperFunction36(timeValue, entry) {
		let state = await localValue10Helper();
		await new Promise((resolvePromise, rejectPromise) => {
			let transactionResult = state.transaction("segments", "readwrite");
			transactionResult.oncomplete = () => resolvePromise();
			transactionResult.onabort = () => rejectPromise(transactionResult.error);
			transactionResult.objectStore("segments").put(entry, timeValue);
		});
	}
	function deleteReplaySegments(deleteReplaySegments2) {
		deleteReplaySegments2.length && localValue10Helper().then((resolvedValue) => {
			let transactionResult = resolvedValue.transaction("segments", "readwrite");
			for (let deleteReplaySegmentsItem of deleteReplaySegments2) transactionResult.objectStore("segments").delete(deleteReplaySegmentsItem);
		}).catch(() => {});
	}
	function replayKeys() {
		try {
			return Array.from({ length: __dyStore.length }, (replayKeys2, index) => __dyStore.key(index))
				.filter((replayKeysItem) => replayKeysItem?.startsWith(textValue10));
		} catch {
			return [];
		}
	}
	function loadReplay(replay) {
		try {
			let parsedData = JSON.parse(__dyStore.getItem(replay) || "null");
			return !parsedData || typeof parsedData.proof != "string" || !Array.isArray(parsedData.packets) || !Number.isSafeInteger(parsedData.seed) || parsedData.blocks && (!Array.isArray(parsedData.blocks) || parsedData.blocks.some((block) => typeof block != "string" || !block.startsWith(replay + "/"))) ? undefined : parsedData;
		} catch {
			return;
		}
	}
	async function helperFunction37(timeValue) {
		let loadReplayResult = loadReplay(timeValue);
		if (loadReplayResult) {
			if (loadReplayResult.blocks?.length) {
				let state = await localValue10Helper(), index = await Promise.all(loadReplayResult.blocks.map((block) => new Promise((resolvePromise, rejectPromise) => {
					let lengthValue = state.transaction("segments").objectStore("segments").get(block);
					lengthValue.onsuccess = () => Array.isArray(lengthValue.result) ? resolvePromise(lengthValue.result) : rejectPromise(Error("missing segment"));
					lengthValue.onerror = () => rejectPromise(lengthValue.error);
				}))), fallbackValue = loadReplayResult.skip || 0;
				if (!Number.isSafeInteger(fallbackValue) || fallbackValue < 0 || fallbackValue >= index[0].length) throw Error("invalid segment offset");
				loadReplayResult.blockSizes = index.map((item) => item.length);
				fallbackValue && (index[0] = index[0].slice(fallbackValue));
				loadReplayResult.stored = index.reduce((accumulator, item) => accumulator + item.length, 0);
				loadReplayResult.packets = [].concat(...index, loadReplayResult.packets);
			}
			if (!(!loadReplayResult.packets.length || loadReplayResult.packets.some((packet) => typeof packet != "string" || !packet.startsWith("[")))) return loadReplayResult;
		}
	}
	var GameClass29 = class {
		constructor(entry) {
			this.blocks = [];
			this.sizes = [];
			this.skipped = 0;
			this.consumed = 0;
			this.written = 0;
			this.owner = "";
			this.revision = "";
			this.busy = false;
			this.retired = false;
			entry && (this.owner = entry.proof, this.blocks = entry.blocks?.slice() || [], this.revision = entry.revision || "", this.written = entry.stored || 0, this.sizes = entry.blockSizes?.slice() || [], this.skipped = entry.skip || 0);
		}
		acknowledge(acknowledge) {
			this.consumed += acknowledge;
		}
		save(save, save2, save3) {
			if (this.retired) return false;
			let saveFallbackValue = this.consumed > 0 || save2.proof !== this.owner, saveConstantValue = 0, skipped = this.skipped, written = this.written;
			if (saveFallbackValue) if (this.consumed > 0 && this.sizes.length === this.blocks.length) {
				for (skipped += this.consumed; saveConstantValue < this.sizes.length && skipped >= this.sizes[saveConstantValue];) skipped -= this.sizes[saveConstantValue++];
				written = Math.max(0, this.written - this.consumed);
				written || (skipped = 0);
			} else saveConstantValue = this.blocks.length, skipped = written = 0;
			let saveItems2 = save2.packets.slice(written), saveTotal2 = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2), saveDataObject = {
				...save2,
				revision: saveTotal2,
				packets: save3 ? saveItems2.concat(save3) : saveItems2,
				blocks: saveFallbackValue ? this.blocks.slice(saveConstantValue) : this.blocks,
				skip: skipped || undefined
			}, saveFlagValue = false;
			try {
				if (__dyStore.setItem(save, JSON.stringify(saveDataObject)), saveFlagValue = true, this.revision = saveTotal2, saveFallbackValue) {
					let saveItems = this.blocks.slice(0, saveConstantValue);
					this.blocks = saveDataObject.blocks;
					this.sizes = this.sizes.slice(saveConstantValue);
					this.owner = save2.proof;
					this.skipped = skipped;
					this.written = written;
					this.consumed = 0;
					deleteReplaySegments(saveItems);
				}
			} catch {}
			if (saveFlagValue && !this.busy && saveItems2.length >= 140 && this.owner === save2.proof && typeof indexedDB < "u") {
				this.busy = true;
				let saveTotal = save + "/" + saveTotal2;
				helperFunction36(saveTotal, saveItems2).then(() => {
					if (this.retired || this.owner !== save2.proof) {
						deleteReplaySegments([saveTotal]);
						return;
					}
					let loadReplayResult = loadReplay(save);
					if (!loadReplayResult || loadReplayResult.revision !== this.revision || loadReplayResult.packets.length < saveItems2.length) {
						deleteReplaySegments([saveTotal]);
						return;
					}
					try {
						let saveItems = this.blocks.concat(saveTotal);
						__dyStore.setItem(save, JSON.stringify({
							...loadReplayResult,
							blocks: saveItems,
							packets: loadReplayResult.packets.slice(saveItems2.length)
						}));
						this.blocks = saveItems;
						this.sizes.push(saveItems2.length);
						this.written += saveItems2.length;
					} catch {
						deleteReplaySegments([saveTotal]);
					}
				}).catch(() => {}).finally(() => {
					this.busy = false;
				});
			}
			return saveFlagValue;
		}
		clear(clear) {
			this.retired = true;
			try {
				let loadReplayResult = loadReplay(clear);
				loadReplayResult && (loadReplayResult.revision || "") === this.revision && (__dyStore.removeItem(clear), deleteReplaySegments(loadReplayResult.blocks || []));
			} catch {}
		}
	};
	var replayVersionTag = (replayVersionTag2) => "795." + [
		replayVersionTag2.rounds,
		replayVersionTag2.life,
		replayVersionTag2.force,
		replayVersionTag2.armor,
		replayVersionTag2.charge
	].join(""), replayError = new Error("Replay validation failed"), localValue11 = /^\["(bank|pick|refresh)"/;
	function chosenHelper44(timeValue, numericValue2, state = false, index = false, radius = false) {
		let chosenValue = radius ? 2750 : 10800, chosenValue2 = radius ? 1 : 4, constantValue = 0, constantValue2 = 0, numericValue3 = 0;
		for (let numericValue = 0; numericValue < numericValue2; numericValue++) {
			let item = timeValue[numericValue];
			if (numericValue3 += item.length + 1, item.startsWith("[\"bank\"") && constantValue2++, localValue11.test(item)) {
				constantValue = numericValue + 1;
				continue;
			}
			if (constantValue && (constantValue2 >= chosenValue2 || numericValue >= chosenValue || numericValue3 > 12e5)) return numericValue === numericValue2 - 1 && item.startsWith("[\"end\"") && numericValue === constantValue ? numericValue2 : constantValue;
		}
		return state && constantValue && timeValue[numericValue2 - 1]?.startsWith("[\"sync\"") ? constantValue : numericValue2;
	}
	function computedHelper5(timeValue, numericValue, numericValue2) {
		let remainder = parseInt(timeValue.slice(0, 8), 16) % 6e5;
		return Math.max(0, numericValue2 + 4e3 + remainder - numericValue);
	}
	async function helperFunction38(timeValue, entry, state, index, items, count, alphaValue = items.length === 0, options = false) {
		let readQuotaUntilResult = readQuotaUntil();
		if (readQuotaUntilResult) throw new DailyQuotaError(readQuotaUntilResult);
		if (items.length) {
			let remainder = parseInt(timeValue.slice(0, 8), 16) % 6e5;
			try {
				await helperFunction35("replay", remainder);
			} catch (uCoord) {
				if (!(uCoord instanceof DailyQuotaError) || !options && (!alphaValue || !items[items.length - 1].startsWith("[\"end\""))) throw uCoord;
				await helperFunction35("finish", remainder);
			}
		}
		let abortController = new AbortController(), setTimeoutResult = window.setTimeout(() => abortController.abort(), items.length ? 45e3 : 6500);
		try {
			let total = "[" + JSON.stringify(index) + "," + JSON.stringify(index ? state : {
				...state,
				rules: 795
			}) + (items.length ? "," + items.join(",") : "") + "]", __localFetchResult = await __localFetch("/api/v2/replay", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-Run": timeValue,
					...!index && !items.length ? { "X-Start": replayVersionTag(state) } : {},
					...index.startsWith("m4.") ? { "X-Recovery": "m4" } : {},
					"X-Preview": alphaValue ? "1" : "0",
					...alphaValue && items.length ? { "X-Next": replayVersionTag(state) } : {},
					"X-Guest": entry ? "1" : "0",
					"X-Publish": count ? "1" : "0"
				},
				body: total,
				signal: abortController.signal,
				credentials: "omit",
				cache: "no-store",
				redirect: "error",
				referrerPolicy: "no-referrer"
			});
			if (helperFunction33(__localFetchResult), !__localFetchResult.headers.get("content-type")?.includes("application/json")) throw Error("unavailable");
			let jsonResult = await __localFetchResult.json();
			if (__localFetchResult.status === 422 && jsonResult.error === "invalid") throw replayError;
			if (!__localFetchResult.ok || !Number.isSafeInteger(jsonResult.seed) || typeof jsonResult.state != "string") throw Error("unavailable");
			if (items.length) {
				let parsedData = JSON.parse(items[items.length - 1]);
				if (jsonResult.state !== parsedData[parsedData.length - 1] || jsonResult.frame !== Number(jsonResult.state.split("/")[0])) throw Error("wrong receipt");
				let parsedData2 = parsedData[0], chosenValue = parsedData2 === "sync" ? "time" : parsedData2 === "pick" || parsedData2 === "refresh" ? "save" : parsedData2;
				if (chosenValue !== jsonResult.kind || (chosenValue === "save" || chosenValue === "bank") && !jsonResult.ticket?.startsWith("v1.")) throw Error("unsigned");
				if ((count || parsedData2 === "end") && (!jsonResult.result || !Number.isSafeInteger(jsonResult.result.best) || jsonResult.saved !== Number(jsonResult.state.split("/")[1]) || jsonResult.result.best < jsonResult.saved)) throw Error("not committed");
			} else if (jsonResult.kind !== "ready" || !jsonResult.ranked || !jsonResult.ticket) throw Error("start not confirmed");
			return jsonResult;
		} finally {
			window.clearTimeout(setTimeoutResult);
		}
	}
	var replaySeen = new Set(), replayPending = new Set(), flagValue2 = false, constantValue15 = 0, handler34 = (text) => text.startsWith("v1.") || text.startsWith("m4.") || handler29(text) || isPacketTag(text), isOffline = () => typeof navigator < "u" && navigator.onLine === false, handler35 = (timeValue) => computedHelper5(timeValue, Date.now(), Date.now() >= eventStart2 ? eventEnd2 : eventStart), constantValue16 = 14400, textValue11 = "gatefront.retry.2";
	function helperFunction39() {
		try {
			return Math.max(0, Math.min(9e5, Number(__dyStore.getItem(textValue11) || 0) - Date.now()));
		} catch {
			return 0;
		}
	}
	function helperFunction40(numericValue) {
		try {
			__dyStore.setItem(textValue11, String(Date.now() + numericValue));
		} catch {}
	}
	var localValue12;
	function helperFunction41(timeValue, entry) {
		if (entry?.startsWith("v1.")) try {
			let [parsedData, parsedData2, parsedData3, parsedData4, parsedData5] = JSON.parse(entry.slice(48));
			!parsedData4 && parsedData5 === 795 && Number.isSafeInteger(parsedData) && Number.isSafeInteger(parsedData2) && parsedData2 > 0 && (localValue12 = {
				token: timeValue,
				proof: entry,
				seed: parsedData2,
				issued: parsedData,
				code: replayVersionTag(parsedData3)
			});
		} catch {}
	}
	var handler36 = (numericValue) => Math.floor((numericValue + 8 * 36e5 + 3 * 864e5) / 6048e5), localValue13;
	function helperFunction42(timeValue, entry) {
		if (!entry || !Number.isSafeInteger(entry.period) || !Number.isSafeInteger(entry.best) || !Number.isSafeInteger(entry.weekly)) return;
		let chosenValue = localValue13?.token === timeValue && localValue13.period === entry.period ? localValue13.minimum : 0;
		localValue13 = {
			token: timeValue,
			period: entry.period,
			minimum: Math.max(chosenValue, Math.min(entry.best, entry.weekly))
		};
	}
	var GameClass30 = class GameClass {
		constructor(entry, state, index, radius) {
			this.token = entry;
			this.base = state;
			this.lost = index;
			this.notify = radius;
			this.fresh = false;
			this.belowBoth = false;
			this.clock = 0;
			this.keys = [];
			this.history = [];
			this.pending = [];
			this.ready = false;
			this.closed = false;
			this.guest = false;
			this.privateRun = false;
			this.prefetched = false;
			this.signedIn = false;
			this.proof = "";
			this.seed = 0;
			this.state = "";
			this.storageKey = "";
			this.durable = 0;
			this.journal = new GameClass29();
			this.continuing = false;
			this.resuming = false;
			this.nextBackup = 0;
			this.writingFailed = false;
			this.lastSync = -1;
			this.restoring = false;
			this.timer = 0;
			this.failures = 0;
			this.smaller = 0;
			this.progressTick = 0;
			this.progressTarget = 0;
			this.busy = false;
			this.target = 0;
			this.publish = false;
			this.lastWrite = 0;
			this.checkpointAt = 0;
			this.sampled = false;
			this.signedScore = 0;
			this.delayed = false;
			this.synced = 0;
			this.disconnect = () => {
				this.ready = false;
				this.notify?.(this.synced);
			};
			this.reconnect = () => {
				!this.closed && !this.busy && this.target && !this.timer && this.flush();
			};
		}
		beaten(beaten) {
			if (!this.fresh || this.restoring || this.resuming || this.continuing || this.guest || this.lastWrite || this.writingFailed || !localValue13 || !this.proof.startsWith("v1.") || localValue13.token !== this.token || localValue13.minimum <= beaten || !Number.isSafeInteger(beaten) || beaten < 0) return false;
			try {
				let beatenItem = JSON.parse(this.proof.slice(48))[0];
				return localValue13.period === handler36(beatenItem) && localValue13.period === handler36(Date.now());
			} catch {
				return false;
			}
		}
		get awaitingName() {
			return this.privateRun && !this.closed;
		}
		register() {
			this.signedIn = true;
			this.privateRun && (this.privateRun = false, this.target && this.reconnect());
		}
		get replayPercent() {
			return this.progressTarget > 0 && this.progressTick ? Math.min(99, Math.floor(100 * this.progressTick / this.progressTarget)) : 0;
		}
		get protectedScore() {
			return Math.max(this.signedScore, this.synced);
		}
		get waiting() {
			return !this.closed && !this.privateRun && (!this.ready || this.busy || this.target > 0);
		}
		get connected() {
			return (this.ready || this.privateRun) && !this.closed && !isOffline();
		}
		get backedUp() {
			return this.durable > 0 && !this.writingFailed;
		}
		get rules() {
			return this.proof.startsWith("m4.") ? 795 : handler29(this.proof) || this.proof.startsWith("p1.") ? 770 : this.proof.startsWith("p2.") ? 790 : this.proof.startsWith("p3.") ? 791 : this.proof.startsWith("p4.") ? 792 : this.proof.startsWith("p5.") ? 793 : this.proof.startsWith("p6.") ? 794 : this.proof.startsWith("p7.") ? 796 : this.proof.startsWith("p9.") ? 795 : this.proof.startsWith("p8.") ? 797 : 795;
		}
		get localRun() {
			return this.proof.startsWith("m4.") || handler29(this.proof) || isPacketTag(this.proof);
		}
		get storageFull() {
			return this.writingFailed;
		}
		async open(open, open2 = false, open3 = false) {
			if (this.fresh = !open && !open2, this.guest = open2, this.proof = open, this.listen(), !open && !open2 && localValue12 && localValue12.token === this.token) {
				let radius = localValue12, timestamp = Date.now();
				if (localValue12 = undefined, Math.abs(timestamp - radius.issued) < 9e4 && handler36(radius.issued) === handler36(timestamp) && replayVersionTag(this.base) === radius.code) return this.seed = radius.seed, this.proof = radius.proof, this.prefetched = true, this.seed;
			}
			if (!open && open3 && open2 && Date.now() >= parseResult4) {
				let radius = await dataObjectHelper12(this.token, this.base, Date.now());
				return this.privateRun = true, this.delayed = true, this.proof = radius.proof, this.seed = radius.seed, this.seed;
			}
			if (eventWindowEnd() || isOffline()) {
				if (!open) {
					let radius = await (eventWindowEnd() === eventEnd2 ? dataObjectHelper13 : dataObjectHelper11)(this.token, this.base, Date.now());
					this.seed = radius.seed;
					this.proof = radius.proof;
				}
				return this.delayed = true, this.seed || undefined;
			}
			try {
				let radius = await helperFunction38(this.token, open2, this.base, open, [], false);
				return radius.reserved && !open && (this.prefetched = true), helperFunction42(this.token, radius.bounds), this.ready = true, this.proof = radius.ticket, this.state = radius.state, this.seed = radius.seed, this.top = radius.top, this.privateRun = !this.signedIn && open2 && !open && radius.visitor === true, this.synced = radius.saved || 0, this.resuming = !!open, radius.seed;
			} catch (radius) {
				if (open && radius !== replayError) return;
				this.close(radius === replayError);
			}
		}
		bind(bind) {
			return this.prefetched && bind.seed === this.seed && runTicks(bind) === 0 && bind.score === 0 && (this.ready = true, this.state = runSummary(bind)), !(!this.closed && !this.ready && this.proof && (bind.scoreTicket === this.proof || this.localRun && this.seed === bind.seed || this.resuming)) && (!this.ready || this.seed !== bind.seed || this.state !== runSummary(bind)) ? (this.close(true), false) : (this.seed = bind.seed, this.clock = runTicks(bind), this.game = bind, bind.scoreTicket = this.proof, this.storageKey = textValue10 + Date.now() + "-" + bind.seed + "-" + Math.random().toString(36).slice(2, 9), chosenHelper43(this.storageKey).then((resolvedValue) => {
				this.closed ? resolvedValue?.release() : this.lease = resolvedValue;
			}), replaySeen.add(this.storageKey), this.nextBackup = this.clock + 1200, this.sampled = this.clock >= constantValue16, this.clock && (this.lastWrite = this.clock), !this.continuing && !this.history.length && bind.round > 0 && (bind.choosing || bind.round > 1 && bind.t === 0) && bind.scoreTicket.startsWith("v1.") && this.history.push(JSON.stringify([
				"resume",
				runSummary(bind),
				bind.revision
			])), this.history.length && (this.persist(), !this.continuing && !this.history[0].startsWith("[\"resume\"") && this.request(true)), true);
		}
		suspend(suspend) {
			if (!(this.closed || suspend !== this.game || !this.proof)) return this.advance(runTicks(suspend), true), {
				proof: this.proof,
				packets: this.history.slice(),
				guest: this.guest
			};
		}
		transferred() {
			this.close();
			this.forget();
		}
		continueRoad(continueRoad, continueRoad2, continueRoad3, continueRoad4) {
			return !handler34(continueRoad3.proof) || !Array.isArray(continueRoad3.packets) || !continueRoad3.packets.every((packet) => typeof packet == "string") ? false : (this.proof = continueRoad3.proof, this.history = continueRoad3.packets.slice(), this.seed = continueRoad, this.state = continueRoad2, this.guest = continueRoad3.guest, this.privateRun = !continueRoad4 && isPacketTag(this.proof), this.resuming = true, this.continuing = true, this.ready = !this.privateRun && !isOffline() && !eventWindowEnd(), this.listen(), true);
		}
		listen() {
			window.addEventListener?.("online", this.reconnect);
			window.addEventListener?.("offline", this.disconnect);
		}
		request(request) {
			this.target = this.history.length;
			this.publish = this.publish || request;
			this.timer && this.history[this.target - 1]?.startsWith("[\"end\"") && !this.failures && (window.clearTimeout(this.timer), this.timer = 0);
			this.reconnect();
		}
		later(later) {
			this.closed || this.timer || (this.timer = window.setTimeout(() => {
				this.timer = 0;
				this.reconnect();
			}, later));
		}
		async flush() {
			if (this.busy || !this.target || this.closed || this.privateRun || isOffline()) return;
			let flushFallbackValue = !this.restoring && this.history[this.target - 1]?.startsWith("[\"end\""), flushComputedValue = Math.max(flushFallbackValue && !this.failures ? 0 : helperFunction39(), readQuotaUntil() - Date.now(), readQuotaUntil2() - Date.now(), eventWindowEnd() - Date.now(), this.restoring || this.delayed || this.localRun ? handler35(this.token) : 0);
			if (flushComputedValue > 0) {
				this.later(flushComputedValue);
				return;
			}
			if (this.restoring && (!this.drain?.renew() || !this.lease?.renew())) {
				this.close();
				return;
			}
			let flushIndex = chosenHelper44(this.history, this.target, !!this.restoreSlot, this.restoring, this.smaller > 0);
			flushIndex < this.target && (this.progressTarget = Math.max(this.progressTarget, this.progressTick + this.target));
			let radius = this.history[this.target - 1]?.startsWith("[\"end\""), flushFallbackValue2 = this.restoring && flushIndex < this.target && this.progressTick > 0 && this.signedScore >= 1e7 && this.checkpointAt - this.lastWrite >= 120 * 1500, flushFallbackValue3 = this.publish && (flushIndex === this.target || flushFallbackValue2), flushFallbackValue4 = !!radius && this.progressTick > 0 && this.checkpointAt >= 120 * 3600 && this.target - flushIndex <= 5500;
			this.busy = true;
			try {
				let lengthValue = await helperFunction38(this.token, this.guest, this.base, this.proof, this.history.slice(0, flushIndex), flushFallbackValue3, !this.restoring && this.history[flushIndex - 1]?.startsWith("[\"end\""), flushFallbackValue4);
				if (this.closed) return;
				if (lengthValue.seed !== this.seed) throw replayError;
				!this.restoring && lengthValue.kind === "end" && helperFunction41(this.token, lengthValue.next);
				helperFunction42(this.token, lengthValue.bounds);
				this.failures = 0;
				this.ready = true;
				this.delayed = false;
				this.smaller && this.smaller--;
				lengthValue.result && (this.synced = Math.max(this.synced, lengthValue.saved || 0), this.lastWrite = lengthValue.frame || 1);
				let flushConditionFlag = this.target === flushIndex;
				flushConditionFlag && (this.target = 0, this.publish = false);
				let flushFallbackValue = lengthValue.kind === "end" || this.restoring && flushIndex === this.history.length, flushItems = this.pending.filter((pending) => pending.offset > flushIndex);
				for (let pending of this.pending) pending.offset <= flushIndex && pending.ready(pending.offset === flushIndex ? lengthValue : undefined);
				if (this.pending = flushItems, lengthValue.ticket) {
					this.journal.acknowledge(flushIndex);
					this.progressTick += flushIndex;
					flushConditionFlag && (this.progressTarget = this.progressTick = 0);
					this.proof = lengthValue.ticket;
					this.checkpointAt = lengthValue.frame;
					this.signedScore = Number(lengthValue.state.split("/")[1]) || 0;
					this.sampled = true;
					this.history.splice(0, flushIndex);
					this.target = Math.max(0, this.target - flushIndex);
					for (let pending of this.pending) pending.offset -= flushIndex;
					if (this.game && (this.game.scoreTicket = lengthValue.ticket), !flushFallbackValue && this.history.length) {
						let uCoord;
						this.game?.live && (this.advance(runTicks(this.game), true), uCoord = JSON.stringify(["sync", runSummary(this.game)]));
						this.persist(uCoord);
					} else !flushFallbackValue && this.signedScore > this.synced ? this.persist(JSON.stringify(["sync", lengthValue.state])) : flushFallbackValue || this.forget();
				}
				if (lengthValue.kind === "time" && this.restoring && this.restored?.(lengthValue), this.notify?.(this.synced), flushFallbackValue) {
					if (!lengthValue.result) throw Error("missing committed result");
					this.forget();
					this.close();
					return;
				}
				this.target && this.later(this.restoring ? 540 + Math.random() * 720 : 150);
			} catch (lengthValue) {
				if (this.closed) return;
				if (this.ready = false, lengthValue === replayError) {
					this.storageKey && replayPending.add(this.storageKey);
					this.close(true);
					return;
				}
				if (this.notify?.(this.synced), lengthValue instanceof DailyQuotaError) {
					let flushComputedValue = Math.max(1e3, lengthValue.until - Date.now());
					this.later(flushComputedValue);
					return;
				}
				this.smaller = 2;
				let flushComputedValue = Math.ceil([
					5e3,
					3e4,
					12e4,
					3e5,
					9e5
				][Math.min(4, this.failures++)] * (1 + Math.random() * .2));
				helperFunction40(flushComputedValue);
				this.later(flushComputedValue);
			} finally {
				this.busy = false;
			}
		}
		queue(queue, queue2 = false) {
			this.closed || (this.history.push(JSON.stringify(queue)), queue2 && this.persist());
		}
		advance(advance, advance2 = false) {
			if (!this.closed) for (; advance - this.clock >= numericValue18 || advance2 && (advance > this.clock || this.keys.length > 0);) this.clock = Math.min(advance, this.clock + numericValue18), this.queue([
				"move",
				this.clock,
				this.keys
			]), this.keys = [];
		}
		update(update) {
			if (update !== this.game) return;
			let runTicksResult = runTicks(update);
			this.advance(runTicksResult);
			runTicksResult >= this.nextBackup && update.live && (this.nextBackup = runTicksResult + 1200, this.advance(runTicksResult, true), runTicksResult >= constantValue16 && !this.sampled ? (this.sampled = true, this.sync(update)) : this.persist(JSON.stringify(["sync", runSummary(update)])));
		}
		input(input, input2, input3 = 0) {
			if (this.closed || this.game !== input || input.end || input.choosing) return;
			let runTicksResult = runTicks(input);
			this.advance(runTicksResult);
			let keys = this.keys, localValue = keys.length;
			localValue >= 3 && keys[localValue - 3] === runTicksResult && keys[localValue - 2] === input2 && input2 !== 3 ? keys[localValue - 1] = input3 : keys.push(runTicksResult, input2, input3);
		}
		sync(sync) {
			this.closed || this.game !== sync || sync.end || sync.choosing || this.lastSync === runTicks(sync) || (this.advance(runTicks(sync), true), this.lastSync = this.clock, this.queue(["sync", runSummary(sync)], true), !this.target && this.writingFailed && this.request(true));
		}
		submit(submit, submit2, submit3 = null) {
			if (this.closed || this.game !== submit) return Promise.resolve(undefined);
			this.advance(runTicks(submit), true);
			this.keys = [];
			let runSummaryResult = runSummary(submit);
			return submit2 === "end" && (this.game = undefined), submit2 === "end" && !this.busy && !this.target && this.beaten(submit.score) ? (this.belowBoth = true, this.forget(), this.close(), Promise.resolve(undefined)) : new Promise((resolvePromise) => {
				if (this.closed) {
					resolvePromise(undefined);
					return;
				}
				this.pending.push({
					offset: this.history.length + 1,
					ready: resolvePromise
				});
				this.queue(submit2 === "pick" || submit2 === "refresh" ? [
					submit2,
					submit3,
					runSummaryResult
				] : [submit2, runSummaryResult], true);
				let negatedFlag = !this.checkpointAt, submitFallbackValue = this.clock - this.checkpointAt >= 120 * 720 || this.history.length >= 10100, submitFallbackValue2 = this.clock === this.checkpointAt && this.pending.length === 1 && this.resuming, submitFallbackValue3 = submit2 === "bank" && submit.score >= 1e7 && this.clock - this.lastWrite >= 120 * 1500;
				if (submit2 === "end" || this.writingFailed || negatedFlag && !this.beaten(submit.score) || submitFallbackValue || submitFallbackValue2 || submitFallbackValue3) {
					let submitFallbackValue = submit2 === "end" || submit2 === "bank" && (this.writingFailed || submitFallbackValue3 || !this.lastWrite && this.clock >= 86400);
					submit2 === "bank" && negatedFlag && !this.busy && !this.timer && this.backedUp && !this.privateRun ? (this.target = this.history.length, this.publish = this.publish || submitFallbackValue, this.later(1500)) : this.request(submitFallbackValue);
				} else !this.busy && !this.target && resolvePromise(undefined);
			});
		}
		persist(persist) {
			if (!this.storageKey || !this.proof) return;
			this.lease?.renew();
			let saveResult = this.journal.save(this.storageKey, {
				proof: this.proof,
				guest: this.guest,
				untilNamed: this.privateRun || undefined,
				seed: this.seed,
				slot: this.game?.saveId || this.restoreSlot,
				packets: this.history
			}, persist);
			saveResult ? this.durable = this.history.length + (persist ? 1 : 0) : this.privateRun && !isPacketTag(this.proof) && (this.privateRun = false, this.reconnect());
			this.writingFailed === saveResult && (this.writingFailed = !saveResult, this.notify?.(this.synced));
		}
		forget() {
			this.durable = 0;
			this.storageKey && this.journal.clear(this.storageKey);
			this.journal = new GameClass29();
		}
		managed(managed, managed2) {
			this.history.forEach((history, managedIndex) => {
				history.startsWith("[\"move\"") || history.startsWith("[\"sync\"") || history.startsWith("[\"resume\"") || this.pending.push({
					offset: managedIndex + 1,
					ready: (ready) => {
						ready && managed2?.(ready, managed, history);
					}
				});
			});
		}
		async resumeSlot(resumeSlot, resumeSlot2) {
			let runSummaryResult = runSummary(resumeSlot);
			for (let resumeSlotItem of replayKeys()) {
				let loadReplayResult = loadReplay(resumeSlotItem);
				if (!(!loadReplayResult || !resumeSlot.saveId || loadReplayResult.slot !== resumeSlot.saveId || loadReplayResult.seed !== resumeSlot.seed)) try {
					let alphaValue = await helperFunction37(resumeSlotItem);
					if (!alphaValue || !handler34(alphaValue.proof)) continue;
					for (let resumeSlotDifference = alphaValue.packets.length - 1; resumeSlotDifference >= 0; resumeSlotDifference--) {
						let packet = alphaValue.packets[resumeSlotDifference];
						if (!/^\["(bank|refresh|pick)"/.test(packet)) continue;
						let parsedData = JSON.parse(packet);
						if (parsedData[parsedData.length - 1] === runSummaryResult) return this.seed = alphaValue.seed, this.guest = resumeSlot2, this.proof = alphaValue.proof, this.privateRun = !!alphaValue.untilNamed && resumeSlot2 && !this.signedIn, this.history = alphaValue.packets.slice(0, resumeSlotDifference + 1), this.managed(), this.history.push(JSON.stringify([
							"resume",
							runSummaryResult,
							resumeSlot.revision
						]), JSON.stringify(["sync", runSummaryResult])), this.resuming = true, this.listen(), true;
					}
				} catch {}
			}
			return false;
		}
		static recoverSlots(recoverSlots, recoverSlots2) {
			if (!recoverSlots?.length) return;
			let recoverSlotsItems = recoverSlots.filter((recoverSlotsItem) => recoverSlotsItem.score > recoverSlots2 && (recoverSlotsItem.paused?.evidence || recoverSlotsItem.scoreTicket?.startsWith("v1.")));
			if (!recoverSlotsItems.length) return;
			let localValue = new Set(replayKeys().map((recoverSlotsItem) => loadReplay(recoverSlotsItem)?.seed));
			recoverSlotsItems.sort((leftItem, rightItem) => rightItem.score - leftItem.score);
			for (let recoverSlotsItem of recoverSlotsItems) {
				let alphaValue = recoverSlotsItem.paused?.evidence, recoverSlotsFallbackValue2 = alphaValue?.proof || recoverSlotsItem.scoreTicket;
				if (!(!recoverSlotsFallbackValue2 || !handler34(recoverSlotsFallbackValue2) || localValue.has(recoverSlotsItem.seed))) try {
					let lengthValue = recoverSlotsItem.paused?.state;
					if (!alphaValue) {
						let [, , , parsedData] = JSON.parse(recoverSlotsFallbackValue2.slice(48));
						if (!parsedData || parsedData.seed !== recoverSlotsItem.seed || parsedData.score !== recoverSlotsItem.score) continue;
						lengthValue = runSummary(UnitEntity.restore(parsedData));
					}
					if (!lengthValue || Number(lengthValue.split("/")[1]) !== recoverSlotsItem.score) continue;
					let recoverSlotsFallbackValue = alphaValue?.packets.slice() || [];
					if (!recoverSlotsFallbackValue.every((recoverSlotsItem) => typeof recoverSlotsItem == "string" && recoverSlotsItem.startsWith("["))) continue;
					let recoverSlotsTotal = textValue10 + "saved-" + recoverSlotsItem.seed + "-" + Math.round(recoverSlotsItem.elapsed * 120);
					if (replayPending.has(recoverSlotsTotal) || __dyStore.getItem(recoverSlotsTotal) !== null) continue;
					new GameClass29().save(recoverSlotsTotal, {
						proof: recoverSlotsFallbackValue2,
						seed: recoverSlotsItem.seed,
						guest: alphaValue?.guest ?? false,
						slot: recoverSlotsItem.saveId,
						packets: recoverSlotsFallbackValue
					}, JSON.stringify(["sync", lengthValue])) && localValue.add(recoverSlotsItem.seed);
				} catch {}
			}
		}
		static queued() {
			return replayKeys().filter((queuedItem) => !replaySeen.has(queuedItem) && !replayPending.has(queuedItem) && !!loadReplay(queuedItem)).length;
		}
		static async restore(restore2, restore3, callback, restore4, callback2 = () => false) {
			if (flagValue2 || constantValue15) return;
			let restoreHandler = (restore) => {
				constantValue15 = window.setTimeout(() => {
					constantValue15 = 0;
					GameClass.restore(restore2, restore3, callback, restore4, callback2);
				}, restore);
			}, restoreHandler2 = (restore) => !replaySeen.has(restore) && !replayPending.has(restore) && (callback2() || !loadReplay(restore)?.untilNamed), restoreItems = replayKeys().filter(restoreHandler2).map((restoreItem) => {
				let point = loadReplay(restoreItem)?.packets, restoreConstantValue = 0;
				try {
					if (point?.length) {
						let parsedData = JSON.parse(point[point.length - 1]), NumberResult = Number(String(parsedData[parsedData.length - 1]).split("/")[1]);
						Number.isSafeInteger(NumberResult) && NumberResult > 0 && (restoreConstantValue = NumberResult);
					}
				} catch {}
				return {
					k: restoreItem,
					points: restoreConstantValue
				};
			}).sort((leftItem, rightItem) => rightItem.points - leftItem.points).map((restoreItem) => restoreItem.k);
			if (!restoreItems.length) {
				restore4?.();
				return;
			}
			let restoreComputedValue = Math.max(helperFunction39(), handler35(restore2), eventWindowEnd() - Date.now(), readQuotaUntil() - Date.now(), readQuotaUntil2() - Date.now());
			if (restoreComputedValue > 0) {
				restoreHandler(restoreComputedValue);
				return;
			}
			if (isOffline()) {
				restoreHandler(12e3);
				return;
			}
			flagValue2 = true;
			let colorValue = await chosenHelper43("restore");
			if (!colorValue) {
				flagValue2 = false;
				restoreHandler(6500 + Math.random() * 3e3);
				return;
			}
			let restoreFlagValue = false;
			for (let restoreItem of restoreItems) {
				let point = await chosenHelper43(restoreItem);
				if (!point) {
					restoreFlagValue = true;
					continue;
				}
				let restoreFlagValue = false;
				try {
					let restoreValue = await helperFunction37(restoreItem);
					if (!restoreValue || !handler34(restoreValue.proof) || replaySeen.has(restoreItem) || (restoreValue.untilNamed || isPacketTag(restoreValue.proof)) && !callback2()) continue;
					if (!/^\["(bank|pick|refresh|sync|end)"/.test(restoreValue.packets[restoreValue.packets.length - 1])) {
						replayPending.add(restoreItem);
						continue;
					}
					let restoreInstance = new GameClass(restore2, restore3, () => {});
					restoreInstance.restored = (restored) => callback(restored);
					restoreInstance.proof = restoreValue.proof;
					restoreInstance.seed = restoreValue.seed;
					restoreInstance.guest = restoreValue.guest;
					restoreInstance.restoring = true;
					restoreInstance.storageKey = restoreItem;
					restoreInstance.history = restoreValue.packets;
					restoreInstance.durable = restoreValue.packets.length;
					restoreInstance.journal = new GameClass29(restoreValue);
					replaySeen.add(restoreItem);
					restoreInstance.restoreSlot = restoreValue.slot;
					restoreInstance.managed(restoreValue.slot, callback);
					restoreInstance.lease = point;
					restoreInstance.drain = colorValue;
					restoreInstance.releaseQueue = () => {
						flagValue2 = false;
						replayKeys().some(restoreHandler2) ? restoreHandler(2200 + Math.round(Math.random() * 3800)) : restore4?.();
					};
					restoreInstance.listen();
					restoreFlagValue = true;
					restoreInstance.request(true);
					return;
				} catch {} finally {
					restoreFlagValue || point.release();
				}
			}
			colorValue.release();
			flagValue2 = false;
			restoreFlagValue ? restoreHandler(12e3 + Math.random() * 5e3) : restore4?.();
		}
		close(close) {
			if (!this.closed) {
				this.closed = true;
				this.ready = false;
				replaySeen.delete(this.storageKey);
				window.clearTimeout(this.timer);
				window.removeEventListener?.("online", this.reconnect);
				window.removeEventListener?.("offline", this.disconnect);
				for (let pending of this.pending) pending.ready();
				this.pending.length = this.keys.length = this.history.length = 0;
				this.game = undefined;
				close !== undefined && this.lost(close);
				this.lease?.release();
				this.drain?.release();
				this.releaseQueue?.();
			}
		}
	};
	var textValue12 = "";
	function joinedTextHelper(timeValue) {
		return (timeValue || "").split("+").flatMap((item) => buildSlots.filter((buildSlot) => buildSlot === item).map((item) => buildSlotInfo[item].title)).join(" × ");
	}
	function chosenHelper45(timeValue) {
		let sortResult = buildSlots.slice().sort((leftItem, rightItem) => timeValue.marks[rightItem] - timeValue.marks[leftItem]);
		return timeValue.marks[sortResult[0]] ? sortResult.filter((item, index) => !index || timeValue.marks[item] >= Math.max(3, timeValue.marks[sortResult[0]] * .51)).slice(0, 2).join("+") : "";
	}
	var items57 = [
		[
			"#6affff",
			"#167ae9",
			"战斗纪念"
		],
		[
			"#ffe682",
			"#f09212",
			"巅峰冠军"
		],
		[
			"#eefaff",
			"#77b5f3",
			"荣耀亚军"
		],
		[
			"#ffcd93",
			"#fa6a37",
			"勇毅季军"
		]
	], rankingTitle = (rankingTitle2) => rankingTitle2.combo !== undefined ? "本局战绩" : rankingTitle2.week ? "本周排行榜" : "全球排行榜";
	function __erCanvasResultHelper(timeValue, entry) {
		let { place: timeValueValue, table: timeValueValue2 } = timeValue, chosenValue2 = !timeValueValue2 && timeValueValue.rank > 0 && timeValueValue.rank <= 3 ? timeValueValue.rank : 0, [item3, item4, item] = items57[chosenValue2], __erCanvasResult = window.__erCanvas(1080, 1440);
		__erCanvasResult.width = 1080;
		__erCanvasResult.height = 1440;
		let getContextResult = __erCanvasResult.getContext("2d", { alpha: false }), handler = (inputValue, vCoord, greenChannel, blueChannel, keyIndex) => {
			getContextResult.fillStyle = keyIndex;
			getContextResult.fillRect(inputValue, vCoord, greenChannel, blueChannel);
		};
		function helperFunction(inputValue, vCoord, greenChannel, numericValue, keyIndex = "#fff", width = "left", inputValue2 = 964) {
			getContextResult.font = "900 " + numericValue + "px \"Bahnschrift\",\"Arial Black\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif";
			getContextResult.textBaseline = "middle";
			getContextResult.textAlign = width;
			getContextResult.fillStyle = keyIndex;
			getContextResult.fillText(inputValue === timeValueValue.nickname || timeValueValue2?.some((xCoord) => xCoord.nickname === inputValue) ? inputValue : translate(inputValue), vCoord, greenChannel, inputValue2);
		}
		function helperFunction2(items, vCoord) {
			getContextResult.beginPath();
			getContextResult.moveTo(items[0], items[1]);
			for (let numericValue = 2; numericValue < items.length; numericValue += 2) getContextResult.lineTo(items[numericValue], items[numericValue + 1]);
			getContextResult.closePath();
			getContextResult.fillStyle = vCoord;
			getContextResult.fill();
		}
		function helperFunction3(numericValue2, numericValue3, numericValue4, blueChannel) {
			let items = [];
			for (let numericValue = 0; numericValue < 10; numericValue++) {
				let ratio = numericValue * Math.PI / 5, chosenValue = numericValue % 2 ? .48 * numericValue4 : numericValue4;
				items.push(numericValue2 + Math.sin(ratio) * chosenValue, numericValue3 - Math.cos(ratio) * chosenValue);
			}
			helperFunction2(items, blueChannel);
		}
		handler(0, 0, 1080, 1440, "#06162d");
		entry.naturalWidth && getContextResult.drawImage(entry, entry.naturalWidth * .24, 0, entry.naturalWidth * .74, entry.naturalHeight, 0, 0, 1080, 822);
		let createLinearGradientResult = getContextResult.createLinearGradient(0, 0, 0, 810);
		createLinearGradientResult.addColorStop(0, "#04173557");
		createLinearGradientResult.addColorStop(.37, "#06173300");
		createLinearGradientResult.addColorStop(.74, "#071832cb");
		createLinearGradientResult.addColorStop(1, "#06162d");
		getContextResult.fillStyle = createLinearGradientResult;
		getContextResult.fillRect(0, 0, 1080, 826);
		let createLinearGradientResult2 = getContextResult.createLinearGradient(0, 0, 782, 0);
		if (createLinearGradientResult2.addColorStop(0, "#06162dee"), createLinearGradientResult2.addColorStop(1, "#0a244500"), getContextResult.fillStyle = createLinearGradientResult2, getContextResult.fillRect(0, 0, 1080, 822), handler(0, 0, 1080, 15, item3), handler(0, 1424, 1080, 16, item4), getContextResult.save(), getContextResult.transform(1, -.04, -.14, 1, 0, 0), currentLang.startsWith("zh") ? (helperFunction("无尽", 88, 115, 78), helperFunction("公路", 248, 115, 78, "#ffd453")) : helperFunction("ENDLESS ROAD", 78, 106, 74), getContextResult.restore(), helperFunction("E N D L E S S R O A D", 74, 181, 28, item3), timeValueValue2) handler(43, 315, 994, 920, "#041630e8"), helperFunction(rankingTitle(timeValue), 80, 388, 62), helperFunction("TOP  10", 990, 388, 50, item3, "right"), timeValueValue2.slice(0, 10).forEach((item, index) => {
			let total = 491 + index * 73, chosenValue = item.rank <= 3 ? items57[item.rank][0] : "#fff";
			index % 2 === 0 && handler(62, total - 34, 956, 68, "#1b41668a");
			helperFunction(String(item.rank), 128, total, 43, chosenValue, "center");
			helperFunction(item.nickname, 201, total, 38, chosenValue, "left", 395);
			helperFunction(formatNumber(item.best), 986, total, 45, chosenValue, "right", 354);
		});
		else {
			getContextResult.save();
			getContextResult.translate(241, chosenValue2 === 1 ? 447 : 411);
			chosenValue2 === 1 && helperFunction2([
				-103,
				-124,
				-135,
				-214,
				-52,
				-166,
				0,
				-239,
				52,
				-166,
				133,
				-214,
				103,
				-124
			], item3);
			for (let item of [-1, 1]) {
				getContextResult.save();
				getContextResult.scale(item, 1);
				for (let numericValue = 0; numericValue < 3; numericValue++) {
					let difference = numericValue * 37 - 61, chosenValue = chosenValue2 === 2 ? 212 - numericValue * 26 : 187 - numericValue * 22;
					helperFunction2([
						76,
						difference,
						chosenValue,
						difference - (chosenValue2 === 3 ? 30 : 12),
						chosenValue - 24,
						difference + 21,
						87,
						difference + 34
					], numericValue === 1 ? item4 : item3);
				}
				getContextResult.restore();
			}
			for (let [item, item2] of [
				[1, item3],
				[.92, item4],
				[.84, "#0a2444"]
			]) getContextResult.save(), getContextResult.scale(item, item), helperFunction2([
				-120,
				-111,
				0,
				-143,
				120,
				-111,
				105,
				62,
				0,
				158,
				-105,
				62
			], item2), getContextResult.restore();
			timeValueValue.rank ? helperFunction(String(timeValueValue.rank), 0, 1, 133, item3, "center", 180) : helperFunction3(0, -7, 88, item3);
			getContextResult.restore();
			helperFunction(rankingTitle(timeValue) + "   /   " + (chosenValue2 ? item : timeValueValue.rank ? "第 " + formatNumber(timeValueValue.rank) + " 名" : "无尽战线"), 73, 649, 44, item3);
			helperFunction(timeValueValue.nickname, 70, 759, 85, "#fff", "left", 930);
			helperFunction(formatNumber(timeValueValue.best), 60, 915, 161, "#ffde68", "left", 942);
			helperFunction((timeValue.combo !== undefined ? "本局战斗分" : "个人最高战斗分") + (timeValueValue.rank ? "     ·     第 " + formatNumber(timeValueValue.rank) + " 名" : ""), 73, 1030, 38, "#b9dfff");
			handler(71, 1081, 938, 2, "#4481a6");
			[
				[formatNumber(timeValueValue.meters), "行进 / m"],
				[formatNumber(timeValueValue.bosses), "击破首领"],
				timeValue.combo !== undefined ? [formatNumber(timeValue.combo), "最高连击"] : [joinedTextHelper(timeValueValue.build) || "无尽战线", timeValueValue.build ? "主力组合" : "挑战模式"]
			].forEach(([sourceItems, sourceItems2], index) => {
				helperFunction(sourceItems, 217 + index * 323, 1150, 55, "#fff", "center", 302);
				helperFunction(sourceItems2, 217 + index * 323, 1218, 31, "#a4cae5", "center");
			});
			timeValue.kills !== undefined && helperFunction("击破 " + formatNumber(timeValue.kills) + "    /    " + (joinedTextHelper(timeValueValue.build) || "单人作战"), 72, 1290, 32, item3);
		}
		return handler(0, 1332, 1080, 92, item3), helperFunction(timeValueValue2 ? "挑战前十" : "挑战这项纪录", 70, 1379, 39, "#08192d"), helperFunction("无尽公路", 1012, 1379, 45, "#08192d", "right"), __erCanvasResult;
	}
	async function helperFunction43(timeValue) {
		if (document.getElementById("posterDialog")) return;
		let __erCreateResult2 = window.__erCreate("dialog");
		__erCreateResult2.id = "posterDialog";
		__erCreateResult2.setAttribute("aria-label", "分享" + rankingTitle(timeValue));
		__erCreateResult2.innerHTML = "<div class=\"sheetImage\"></div><div class=\"sheetTools\"><h2>分享" + rankingTitle(timeValue) + "</h2><p role=\"status\">正在生成高清战报…</p><button class=\"go\" disabled>保存图片</button><button class=\"second send\" disabled>系统分享</button><button class=\"second copy\">复制战绩和链接</button><button class=\"sheetBack\">返回游戏</button></div>";
		window.__erSafeEl(document.body).appendChild(__erCreateResult2);
		translateTree(__erCreateResult2);
		let element = __erCreateResult2.querySelector("p"), element2 = __erCreateResult2.querySelector(".go"), element3 = __erCreateResult2.querySelector(".send"), place = timeValue.place, total = translate("无尽公路") + " · " + translate(rankingTitle(timeValue)) + " · " + (timeValue.table ? translate("挑战前十") : place.nickname + " " + formatNumber(place.best) + " " + translate("分") + (place.rank ? " · #" + place.rank : "")) + `
` + textValue12, textValue = "";
		__erCreateResult2.onclose = () => {
			textValue && textValue.startsWith("blob:") && URL.revokeObjectURL?.(textValue);
			__erCreateResult2.remove();
		};
		__erCreateResult2.querySelector(".sheetBack").onclick = () => __erCreateResult2.close();
		__erCreateResult2.querySelector(".copy").onclick = async () => {
			try {
				await navigator.clipboard.writeText(total);
				element.textContent = translate("战绩和试玩链接已复制");
			} catch {
				element.textContent = total;
				element.style.userSelect = "text";
			}
		};
		__erCreateResult2.showModal();
		try {
			let __erQueryResult = window.__erQuery("img.poster");
			__erQueryResult.naturalWidth || await window.__erDecode(__erQueryResult).catch(() => {});
			let height = __erCanvasResultHelper(timeValue, __erQueryResult), promise = await new Promise((resolvePromise, rejectPromise) => height.toBlob((measure) => measure ? resolvePromise(measure) : rejectPromise(), "image/png"));
			if (!__erCreateResult2.isConnected) return;
			window.__erReleaseCanvas(height);
			let file = new File([promise], "EndlessRoad-" + place.best + ".png", { type: "image/png" });
			textValue = await new Promise((resolvePromise) => { let fileReader = new FileReader(); fileReader.onload = () => resolvePromise(fileReader.result); fileReader.onerror = () => resolvePromise(""); fileReader.readAsDataURL(promise); });
			let image = new Image();
			image.src = textValue;
			image.alt = rankingTitle(timeValue) + "海报";
			__erCreateResult2.querySelector(".sheetImage").append(image);
			window.__erSetDisabled(element2, false);
			element2.onclick = () => {
				let __erCreateResult = window.__erCreate("a");
				__erCreateResult.href = textValue;
				__erCreateResult.download = file.name;
				__erCreateResult2.append(__erCreateResult);
				__erCreateResult.click();
				__erCreateResult.remove();
				element.textContent = translate("已请求保存，手机也可长按图片存储");
			};
			element3.hidden = !navigator.share;
			window.__erSetDisabled(element3, false);
			element3.onclick = async () => {
				try {
					await navigator.share(navigator.canShare?.({ files: [file] }) ? {
						files: [file],
						text: total
					} : { text: total });
				} catch (distance) {
					distance.name !== "AbortError" && (element.textContent = "系统分享不可用，可保存图片或复制链接");
				}
			};
			element.textContent = translate("1080 × 1440 PNG　·　可长按保存");
		} catch {
			element.textContent = "图片生成失败，仍可复制文字和链接。";
		}
	}
	// 排行榜：本地身份+联网提交，离线时回退本地记录
	var rankingKey = "gatefront.ranking.1", dataObject21 = {
		"zh-CN": ["成绩已存本机 · 取名后自动核验", "取名后自动提交本机战绩，请勿清除浏览器数据。"],
		"zh-TW": ["成績已存本機 · 取名後自動驗證", "取名後自動提交本機戰績，請勿清除瀏覽器資料。"],
		en: ["Saved here · Name to rank", "Your runs sync after naming. Keep your browser data."],
		ja: ["端末に保存済み · 名前で登録", "名前の設定後に自動で同期します。ブラウザのデータを消さないでください。"],
		ko: ["기기에 저장됨 · 이름 등록 후 반영", "이름을 정하면 동기화됩니다. 브라우저 데이터를 유지하세요."],
		es: ["Guardado · Nombre para clasificar", "Se sincroniza al elegir nombre. Conserva los datos del navegador."],
		pt: ["Salvo · Nome para classificar", "Sincronização após escolher nome. Mantenha os dados do navegador."],
		fr: ["Sauvé · Nom pour le classement", "Synchro après choix du nom. Gardez les données du navigateur."],
		de: ["Lokal · Mit Name zur Rangliste", "Abgleich nach Namenswahl. Browserdaten behalten."],
		id: ["Tersimpan · Beri nama", "Skor disinkronkan setelah diberi nama. Simpan data peramban."]
	}, rankingText = (rankingText2) => (dataObject21[currentLang] || dataObject21.en)[rankingText2], rankingOfflineText = "暂时无法连接排行榜，仍可正常游戏。", rankingErrors = {
		name: "请输入 1 至 12 个字符，以字母、汉字或数字开头。",
		taken: "这个昵称已有玩家使用，换一个试试。",
		unknown: "未找到你的昵称，请重新登记。",
		invalid: "本次成绩未通过校验，本地记录已保留。",
		ticket: "无法验证这局游戏，新的对局可继续上榜。"
	};
	async function helperFunction44(timeValue, entry = false, state = false, index = false) {
		if (eventWindowEnd()) throw Error("实时计分暂停，恢复后自动核验。");
		if (location.protocol === "file:") throw Error("离线版不支持联网排名，请从线上试玩地址进入。");
		await helperFunction35(timeValue?.action === "join" ? "name" : entry ? "preview" : "board");
		let abortController = new AbortController(), setTimeoutResult = window.setTimeout(() => abortController.abort(), 6500);
		try {
			let __localFetchResult = await __localFetch(index ? state ? "/api/v2/board?scope=week&both=1" : "/api/v2/board?both=1" : state ? "/api/v2/board?scope=week" : entry ? "/api/v2/board?limit=10" : "/api/v2/board", {
				method: timeValue ? "POST" : "GET",
				headers: timeValue ? { "Content-Type": "application/json" } : {},
				body: timeValue ? JSON.stringify(timeValue) : undefined,
				signal: abortController.signal,
				cache: "no-store",
				credentials: "omit",
				referrerPolicy: "no-referrer",
				redirect: "error"
			});
			if (helperFunction33(__localFetchResult), !__localFetchResult.headers.get("content-type")?.includes("application/json")) throw Error();
			let jsonResult = await __localFetchResult.json();
			if (!__localFetchResult.ok) throw Error(rankingErrors[jsonResult.error] || rankingOfflineText);
			return jsonResult;
		} catch (alphaValue) {
			throw alphaValue instanceof DailyQuotaError || alphaValue instanceof Error && Object.values(rankingErrors).includes(alphaValue.message) ? alphaValue : Error(rankingOfflineText);
		} finally {
			clearTimeout(setTimeoutResult);
		}
	}
	function loadRankingIdentity() {
		try {
			let parsedData = JSON.parse(__dyStore.getItem(rankingKey) || "null");
			if (parsedData && typeof parsedData.nickname == "string" && /^[0-9a-f]{64}$/.test(parsedData.token) && Number.isSafeInteger(parsedData.best)) return parsedData;
		} catch {}
	}
	var errorText = (errorText2) => errorText2 instanceof Error ? errorText2.message : rankingOfflineText;
	function joinedTextHelper2() {
		let uint8Array = new Uint8Array(32); if (globalThis.crypto && crypto.getRandomValues) crypto.getRandomValues(uint8Array); else for (let numericValue = 0; numericValue < 32; numericValue++) uint8Array[numericValue] = Math.floor(Math.random() * 256); return Array.from(uint8Array, (timeValue) => timeValue.toString(16).padStart(2, "0")).join("");
	}
	function makeEl(timeValue, entry, state) {
		let __erCreateResult = window.__erCreate(timeValue);
		return __erCreateResult.textContent = translate(entry), state.append(__erCreateResult), __erCreateResult;
	}
	var GameClass31 = class {
		constructor(entry) {
			this.profile = entry;
			this.week = false;
			this.targets = [];
			this.previous = 0;
			this.recordAt = 0;
			this.lastRank = 0;
			this.lastBest = 0;
			this.flashUntil = 0;
			this.nextHint = 0;
			this.previewHigh = 0;
			this.nextScore = 0;
			this.targetRank = 0;
			this.noticeUntil = 0;
			this.link = "";
			this.player = loadRankingIdentity();
			this.message = "";
			this.registering = false;
			this.nameIssue = "";
			this.verified = false;
			this.previewUntil = 0;
			this.revision = 0;
			this.scoreChanged = false;
			this.panelCache = new Map();
			this.pendingReads = new Map();
			this.version = 0;
			this.nameTimer = 0;
			this.nameTries = 0;
			this.refreshFails = 0;
			this.boardTimer = 0;
			this.badge();
			this.preview();
		}
		nextTarget(nextTarget) {
			this.nextScore = this.targetRank = 0;
			for (let target of this.targets) target.nickname !== this.name && target.best >= nextTarget && (this.nextScore = target.best, this.targetRank = target.rank);
		}
		race(race) {
			let raceFallbackValue2 = this.placard ?? (this.placard = byId("chase")), raceFallbackValue3 = race.live && !race.warning && !race.boss, raceChosenValue = this.message || !race.scoreTicket ? "local" : this.run?.awaitingName ? "guest" : this.run?.connected ? "live" : eventWindowEnd() ? "hold" : "retry";
			if (this.link !== raceChosenValue && ((this.link || raceChosenValue !== "live" && raceChosenValue !== "guest") && (raceFallbackValue2.textContent = raceChosenValue === "guest" ? rankingText(1) : translate(raceChosenValue === "local" ? "仅本机成绩 · 本局不上榜" : raceChosenValue === "hold" ? "维护中 · 操作暂存本机" : raceChosenValue === "retry" ? "重连中 · 操作暂存" : "已连接 · 分段核验"), raceFallbackValue2.className = raceChosenValue === "live" ? "" : "passed", this.flashUntil = this.noticeUntil = race.elapsed + 3), this.link = raceChosenValue), !this.name || race.elapsed < this.noticeUntil || raceChosenValue !== "live") {
				let raceFallbackValue = !raceFallbackValue3 || race.elapsed >= this.noticeUntil;
				raceFallbackValue2.hidden !== raceFallbackValue && (raceFallbackValue2.hidden = raceFallbackValue);
				return;
			}
			if (race.score !== this.previous) {
				let previous = this.previous;
				this.previous = race.score;
				let raceTextValue = "";
				if (this.recordAt > 0 && previous <= this.recordAt && race.score > this.recordAt && (raceTextValue = "刷新个人最高分"), this.nextScore && race.score > this.nextScore) {
					let targetRank = this.targetRank;
					this.nextTarget(race.score);
					race.score > this.previewHigh && (raceTextValue = "超过第 " + targetRank + " 名的纪录");
				}
				raceTextValue ? (this.flashUntil = race.elapsed + 2.2, raceFallbackValue2.textContent = "★ " + translate(raceTextValue), raceFallbackValue2.className = "passed", race.fx("rank", race.x, 0, 1.33, 1, 16768343, raceTextValue), raceFallbackValue3 && raceFallbackValue2.animate?.([{
					transform: "translateY(-6px)",
					opacity: .3
				}, {
					transform: "translateY(0)",
					opacity: 1
				}], { duration: 240 })) : race.elapsed >= this.nextHint && race.elapsed >= this.flashUntil && this.nextScore && this.nextScore - race.score < 45e3 && this.nextScore >= this.previewHigh && (this.nextHint = race.elapsed + 9, this.flashUntil = race.elapsed + 2.5, raceFallbackValue2.className = "", raceFallbackValue2.textContent = "追赶第 " + this.targetRank + " 名　差 " + formatNumber(this.nextScore - race.score + 1) + " 分");
			}
			let raceFallbackValue = !raceFallbackValue3 || race.elapsed >= this.flashUntil;
			raceFallbackValue2.hidden !== raceFallbackValue && (raceFallbackValue2.hidden = raceFallbackValue);
		}
		shareRow(shareRow, shareRow2, shareRow3, shareRow4 = false) {
			let makeElResult = makeEl("button", shareRow4 ? "分享我的排名" : "分享", shareRow3);
			makeElResult.className = "shareRank podium" + Math.min(4, shareRow.rank);
			makeElResult.setAttribute("aria-label", shareRow4 ? "分享我的排名" : "分享第 " + shareRow.rank + " 名 " + shareRow.nickname);
			makeElResult.onclick = () => {
				helperFunction43({
					place: shareRow,
					week: shareRow2
				});
			};
		}
		result(result) {
			let element = byId("shareResult"), element2 = byId("runStanding");
			if (!element) return;
			element.onclick = () => {
				helperFunction43({
					place: {
						nickname: this.name || "无名队长",
						best: result.score,
						meters: Math.floor(result.distance),
						bosses: result.cleared,
						rank: result.score === this.lastBest ? this.lastRank : 0,
						build: chosenHelper45(result)
					},
					combo: result.bestCombo,
					kills: result.totalKills
				});
			};
			let resultHandler = () => {
				if (this.name || this.player?.pendingName) return;
				let parentElement = element.parentElement;
				if (parentElement.querySelector("#claimResult")) return;
				let __erCreateResult = window.__erCreate("button");
				__erCreateResult.id = "claimResult";
				__erCreateResult.className = "go";
				__erCreateResult.dataset.action = "alias";
				__erCreateResult.textContent = "取名上榜";
				parentElement.classList.add("canClaim");
				element.textContent = "分享战绩";
				element.className = "second";
				parentElement.prepend(__erCreateResult);
			}, resultHandler2 = () => {
				if (element2.isConnected) {
					if (this.run?.belowBoth) {
						element2.textContent = translate("未超过个人总榜及本周纪录");
						return;
					}
					if (this.message) {
						element2.textContent = this.run?.synced ? "已核验 " + formatNumber(this.run.synced) + " 分" : "本局仅存本机";
						return;
					}
					if (!this.name) {
						if (!this.player?.best || !this.verified) {
							element2.textContent = result.score ? "本局仅存本机" : "访客战绩";
							return;
						}
						element2.textContent = "成绩已核验";
						resultHandler();
						return;
					}
					element2.textContent = result.score === this.lastBest && this.lastRank ? "全球第 " + this.lastRank + " 名" : this.player?.best ? "个人最高 " + formatNumber(this.player.best) + " 分" : "本局暂无排名";
				}
			};
			if (this.run?.awaitingName) {
				let alphaValue = this.run;
				element2.textContent = alphaValue.storageFull ? translate("暂存失败 · 请勿关页") : rankingText(0);
				resultHandler();
				let __erCreateResult = window.__erCreate("p");
				__erCreateResult.className = "fine";
				__erCreateResult.textContent = rankingText(1);
				element.parentElement.after(__erCreateResult);
				this.submitting?.then(() => {
					__erCreateResult.remove();
					this.run === alphaValue && this.name && resultHandler2();
				});
				return;
			}
			if (this.submitting) {
				let alphaValue = this.run, resultFallbackValue = !!(eventWindowEnd() || readQuotaUntil2() || readQuotaUntil()) && !!alphaValue?.backedUp;
				if (element2.textContent = resultFallbackValue ? "已暂存 · 待核验" : "正在核验成绩", resultFallbackValue) {
					resultHandler();
					let __erCreateResult = window.__erCreate("p");
					__erCreateResult.className = "fine";
					__erCreateResult.textContent = "如关闭页面，请在 30 天内用同一浏览器重开游戏，保留网站数据。";
					element.parentElement.after(__erCreateResult);
					this.submitting.then(() => __erCreateResult.remove());
				}
				let setIntervalResult = window.setInterval(() => {
					if (!element2.isConnected || alphaValue !== this.run || this.verified) {
						window.clearInterval(setIntervalResult);
						return;
					}
					let height = alphaValue?.replayPercent, resultChosenValue = alphaValue?.storageFull ? "暂存失败 · 请勿关页" : height ? "分段核验 " + height + "% · " + (alphaValue.backedUp ? "进度已保存" : "请保持页面打开") : alphaValue?.backedUp ? readQuotaUntil2() ? "已保存 · 早上 8 点后自动核验" : eventWindowEnd() ? "已暂存 · 待核验" : "待同步 · 记录已保存" : "正在重连核验";
					element2.textContent !== resultChosenValue && (element2.textContent = resultChosenValue);
				}, 1300);
				this.submitting.then(() => {
					window.clearInterval(setIntervalResult);
					resultHandler2();
				});
			} else resultHandler2();
		}
		get name() {
			return this.player?.nickname || "";
		}
		notice() {
			let negatedFlag = !!eventWindowEnd();
			byId("maintenanceNotice").hidden = !negatedFlag;
			negatedFlag && setText("resumeTime", Date.now() >= eventWindowEnd() - 8 * 36e5 ? "今早 8 点后" : "明早 8 点后");
		}
		restoreSaved() {
			let profile = this.profile, player = this.player;
			player?.nickname && !this.run && GameClass30.recoverSlots(profile.saves, player.best);
			player && GameClass30.restore(player.token, profile.base, (restoreSaved, restoreSaved2, restoreSaved3) => {
				let restoreSavedFallbackValue = restoreSaved2 && profile.saves.find((save) => save.saveId === restoreSaved2);
				if (restoreSavedFallbackValue && !restoreSavedFallbackValue.paused && !restoreSavedFallbackValue.scoreTicket && restoreSaved.ticket && restoreSaved3) {
					let parsedData = JSON.parse(restoreSaved3);
					parsedData[parsedData.length - 1] === runSummary(UnitEntity.restore(restoreSavedFallbackValue)) && (restoreSavedFallbackValue.scoreTicket = restoreSaved.ticket, saveProfile(profile));
				}
				(restoreSaved.result || restoreSaved.kind === "time" && restoreSaved.saved) && (player.best = Math.max(player.best, restoreSaved.result?.best || restoreSaved.saved || 0), this.remember(), this.badge(), restoreSaved.result && (this.lastRank = restoreSaved.result.rank, this.lastBest = restoreSaved.result.best), this.scoreChanged = true);
			}, () => {
				this.scoreChanged && (this.scoreChanged = false, this.updated(true));
				this.notice();
			}, () => !!this.name);
		}
		publishVisitor() {
			this.name && (this.run?.register(), this.restoreSaved());
		}
		syncName() {
			window.clearTimeout(this.nameTimer);
			let player = this.player;
			if (!player?.pendingName || navigator.onLine === false) return;
			let syncNameDifference = (Date.now() >= eventStart2 ? eventEnd2 : eventStart) + 1200 + Math.floor(parseInt(player.token.slice(0, 8), 16) % 6e5 / 5) - Date.now();
			if (syncNameDifference > 0) {
				this.nameTimer = window.setTimeout(() => this.syncName(), syncNameDifference);
				return;
			}
			if (this.registering) return;
			this.registering = true;
			let pendingName = player.pendingName;
			chosenHelper43("join").then(async (resolvedValue) => {
				if (!resolvedValue) {
					this.nameTimer = window.setTimeout(() => this.syncName(), 12500);
					return;
				}
				try {
					let loadRankingIdentityResult = loadRankingIdentity();
					if (loadRankingIdentityResult && loadRankingIdentityResult.token === player.token && !loadRankingIdentityResult.pendingName && loadRankingIdentityResult.nickname) {
						player.nickname = loadRankingIdentityResult.nickname;
						delete player.pendingName;
						this.badge();
						this.publishVisitor();
						this.updated(true);
						return;
					}
					return await helperFunction44({
						action: "join",
						token: player.token,
						nickname: pendingName
					});
				} finally {
					resolvedValue.release();
				}
			}).then((resolvedValue) => {
				resolvedValue && (player.nickname = resolvedValue.nickname, player.best = Math.max(player.best, resolvedValue.best), delete player.pendingName, this.nameIssue = "", this.lastBest = resolvedValue.best, this.lastRank = resolvedValue.rank, this.remember(), this.badge(), this.publishVisitor(), this.updated(true), document.getElementById("runStanding") && resolvedValue.rank && setText("runStanding", "全球第 " + resolvedValue.rank + " 名"));
			}).catch((error) => {
				errorText(error) === rankingErrors.taken || errorText(error) === rankingErrors.name ? (delete player.pendingName, this.nameIssue = errorText(error), document.getElementById("runStanding") && setText("runStanding", "请重新取名上榜"), this.remember(), this.badge(), this.updated()) : this.nameTimer = window.setTimeout(() => this.syncName(), error instanceof DailyQuotaError ? error.until - Date.now() + Math.random() * 9e4 : Math.min(216e5, 6e4 * 4 ** Math.min(5, this.nameTries++)) * (1 + Math.random() * .3));
			}).finally(() => {
				this.registering = false;
			});
		}
		updated(updated = false) {
			updated && (this.version++, this.panelCache.clear());
			this.previewUntil = 0;
			this.revision++;
			!byId("curtain").hidden && document.getElementById("league") ? this.populate() : byId("entry").hidden || this.preview();
		}
		waitBriefly() {
			if (!(this.run?.awaitingName || !this.submitting || navigator.onLine === false || eventWindowEnd())) return Promise.race([this.submitting, new Promise((resolvePromise) => window.setTimeout(resolvePromise, 1400))]);
		}
		status() {
			let statusEntry = this.run;
			if (!statusEntry || this.message) return this.message || "本局仅保存在本机";
			if (statusEntry.storageFull) return "浏览器暂存失败，请保持页面打开，等待联网核验。";
			if (statusEntry.awaitingName) return rankingText(1);
			if (readQuotaUntil2() && statusEntry.backedUp) return "已暂存 · 北京时间 8 点后用原浏览器打开自动核验";
			if (eventWindowEnd()) return "操作已暂存 · 服务恢复后自动核验，关页后请用原浏览器重开";
			let synced = statusEntry.synced;
			if (statusEntry.replayPercent) return "分段核验 " + statusEntry.replayPercent + "% · " + (statusEntry.backedUp ? "操作已保存" : "请保持页面打开");
			if (statusEntry.protectedScore > synced) return translate("已核验 ") + formatNumber(statusEntry.protectedScore) + translate(" 分") + " · " + translate("待同步 · 记录已保存");
			let statusChosenValue = synced ? "已核验 " + formatNumber(synced) + " 分" : "等待首次同步";
			return statusEntry.connected ? statusChosenValue + (this.name ? " · 最高分自动上榜" : " · 取名后上榜") : "等待重连 · " + statusChosenValue;
		}
		signal() {
			let __erByIdResult = window.__erById("syncStatus");
			__erByIdResult && (__erByIdResult.textContent = this.status());
			let element = byId("points");
			element.dataset.sync = this.message || !this.run ? "local" : this.run.connected ? "live" : "retry";
		}
		drawPreview(preview) {
			let element = byId("leaders"), element2 = byId("boardNote"), previewItems = preview.slice(0, 10);
			this.targets = preview;
			element.replaceChildren();
			element.classList.toggle("split", previewItems.length > 5);
			element.classList.toggle("short", previewItems.length <= 3);
			for (let previewItem of previewItems) {
				let previewFallbackValue = previewItem.mine || previewItem.nickname === this.name, makeElResult = makeEl("span", "", element);
				makeElResult.className = "topRow" + (previewFallbackValue ? " mine" : "") + (previewItem.rank <= 3 ? " place" + previewItem.rank : "");
				makeEl("i", String(previewItem.rank), makeElResult);
				let makeElResult2 = makeEl("b", "", makeElResult);
				makeElResult2.textContent = previewItem.nickname;
				makeEl("strong", formatNumber(previewItem.best), makeElResult);
			}
			element.hidden = !previewItems.length;
			element2.hidden = !!previewItems.length;
			previewItems.length || (setText("rankStatus", "榜首虚位以待"), setText("rankHint", this.name ? "完成一局，拿下第一名！" : "填写昵称，完成一局即可上榜"));
			this.revision++;
			this.previewUntil = Date.now() + 18e4;
		}
		async readBoard(board, board2 = false) {
			let boardChosenValue = board ? "week" : "all", timestamp = Date.now(), version = this.version, alphaValue = this.panelCache.get(boardChosenValue);
			if (alphaValue && timestamp - alphaValue.time < (board2 ? 12e4 : 2e4) && !eventWindowEnd() && (!board || Math.floor((alphaValue.time + 288e6) / 6048e5) === Math.floor((timestamp + 288e6) / 6048e5))) return alphaValue.data;
			if (board2 && !eventWindowEnd() && !version) {
				let factor = dataObjectHelper14(false, true, true);
				if (factor && timestamp - factor.at < 12e4) return {
					...factor,
					cached: true
				};
			}
			let boardTotal = "pair:" + version, lengthValue = this.pendingReads.get(boardTotal);
			if (lengthValue) {
				try {
					await lengthValue;
				} catch {}
				let factor = this.panelCache.get(boardChosenValue);
				if (factor && version === this.version) return factor.data;
				let colorValue = dataObjectHelper14(board, false, board2);
				if (colorValue) return colorValue;
				throw Error(rankingOfflineText);
			}
			let finallyResult = this.fetchBoard(board, board2, version).then((resolvedValue) => (!resolvedValue.stamp && version === this.version && this.panelCache.set(boardChosenValue, {
				time: Date.now(),
				data: resolvedValue
			}), resolvedValue)).finally(() => this.pendingReads.delete(boardTotal));
			return this.pendingReads.set(boardTotal, finallyResult), finallyResult;
		}
		async fetchBoard(fetchBoard, fetchBoard2, fetchBoard3) {
			this.notice();
			try {
				let fetchBoardChosenValue = this.player && (this.name || !fetchBoard2) ? {
					action: "list",
					scope: fetchBoard ? "week" : "all",
					token: this.player.token,
					next: this.name ? replayVersionTag(this.profile.base) : undefined
				} : undefined, count = await helperFunction44(fetchBoardChosenValue, fetchBoard2, fetchBoard, true), { other: countValue, next: countValue2, ...countValue3 } = count;
				if (!Array.isArray(countValue3.rows) || countValue3.rows.some((localValue) => !localValue || typeof localValue.nickname != "string" || !Number.isSafeInteger(localValue.best) || !Number.isSafeInteger(localValue.rank))) throw Error(rankingOfflineText);
				return fetchBoard3 === this.version && (countValue2 && this.player && fetchBoardChosenValue?.token === this.player.token && helperFunction41(this.player.token, countValue2), fetchBoardChosenValue?.token && countValue3.me && countValue?.me && count.period && helperFunction42(fetchBoardChosenValue.token, {
					period: count.period,
					best: fetchBoard ? countValue.me.best : countValue3.me.best,
					weekly: fetchBoard ? countValue3.me.best : countValue.me.best
				}), countValue && Array.isArray(countValue.rows) && (this.panelCache.set(fetchBoard ? "all" : "week", {
					time: Date.now(),
					data: countValue
				}), saveRankingSnapshot(countValue.rows, !fetchBoard), fetchBoard2 && this.panelCache.set("all", {
					time: Date.now(),
					data: countValue3
				})), saveRankingSnapshot(countValue3.rows, fetchBoard, fetchBoard2 && !countValue)), countValue3;
			} catch (radius) {
				if (radius instanceof DailyQuotaError) {
					let alphaValue = this.panelCache.get(fetchBoard ? "week" : "all");
					if (alphaValue) return {
						...alphaValue.data,
						cached: true
					};
					let options = dataObjectHelper14(fetchBoard, false, fetchBoard2);
					if (options) return {
						...options,
						cached: true
					};
				}
				this.notice();
				await localValue9Helper(!fetchBoard2);
				let count = dataObjectHelper14(fetchBoard, false, fetchBoard2);
				if (!count) throw Error(eventWindowEnd() ? "本周榜将在北京时间 8 点后恢复 · 对局记录暂存本机" : rankingOfflineText);
				return count;
			}
		}
		availability(availability, availability2 = false) {
			let __erQueryResult = window.__erQuery("#leaderboard .rankHead em");
			__erQueryResult && (__erQueryResult.textContent = availability ? translate("快照") : "TOP 10");
			let firstChild = window.__erQuery("#leaderboard .rankFoot").firstChild;
			if (firstChild && (firstChild.textContent = availability ? translate("更新至") + " " + availability + " · " + translate(eventWindowEnd() ? "计分维护中" : "排行榜快照") : translate("完整榜单与我的排名")), window.__erQuery(".rankFoot").classList.toggle("maintenance", !!eventWindowEnd()), window.clearTimeout(this.boardTimer), this.boardTimer = 0, availability2 && !eventWindowEnd()) {
				__erQueryResult && (__erQueryResult.textContent = "TOP 10");
				firstChild && (firstChild.textContent = (availability ? availability + " · " : "") + translate("完整榜单与我的排名"));
				window.__erQuery(".rankFoot").classList.remove("maintenance");
				return;
			}
			if (!availability) {
				this.refreshFails = 0;
				return;
			}
			let availabilityFallbackValue = eventWindowEnd() || readQuotaUntil();
			!availabilityFallbackValue && this.refreshFails >= 2 || (this.boardTimer = window.setTimeout(() => {
				this.previewUntil = 0;
				document.hidden || (this.notice(), this.updated());
			}, availabilityFallbackValue ? Math.min(3e5, availabilityFallbackValue - Date.now() + 2e3 + Math.random() * 3e4) : [8e3, 6e4][this.refreshFails++] + Math.random() * 1800));
		}
		preview() {
			setText("rankStatus", "最高分 " + formatNumber(this.profile.scoreRush));
		}
		refreshLabels() {
			this.badge();
			this.preview();
		}
		badge() {
			setText("callsign", this.name || this.player?.pendingName || translate(this.player?.best ? "取名上榜" : "输入昵称"));
			byId("commander").setAttribute("aria-label", this.name ? "修改昵称，当前为" + this.name : "输入昵称");
		}
		identity() {
			if (this.player) return this.player;
			let loadRankingIdentityResult = loadRankingIdentity();
			if (loadRankingIdentityResult) return this.player = loadRankingIdentityResult;
			let identityTotal = rankingKey + ".joining", identityTextValue = "";
			try {
				identityTextValue = __dyStore.getItem(identityTotal) || "";
			} catch {}
			let identityChosenValue = /^[a-f0-9]{64}$/.test(identityTextValue) ? identityTextValue : joinedTextHelper2();
			return this.player = {
				token: identityChosenValue,
				nickname: "",
				best: 0
			}, this.remember(), this.player;
		}
		remember() {
			try {
				return __dyStore.setItem(rankingKey, JSON.stringify(this.player)), true;
			} catch {
				return false;
			}
		}
		alias() {
			let aliasFallbackValue = !this.name && this.player?.best;
			return (aliasFallbackValue ? "<p class=\"pendingScore\">已核验最高分 <strong>" + formatNumber(aliasFallbackValue) + "</strong>　取名后上榜</p>" : "") + "<form id=\"nameForm\" class=\"nameForm\"><label for=\"nickname\">公开昵称</label><input id=\"nickname\" name=\"nickname\" type=\"text\" maxlength=\"24\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" enterkeyhint=\"done\" placeholder=\"输入昵称\" required><p>1 至 12 个字符，可用中文、字母、数字、空格、点、横线和下划线。</p><p class=\"nameNotice\">联网游玩可先打后取名，取名后公开已核验的最高分。" + (eventWindowEnd() ? "维护期间先暂存操作与昵称，恢复后自动核验。如已关页，请在 30 天内用原浏览器重新打开游戏。" : "") + "无法核验的成绩不上榜。昵称、最高分、里程、击破首领数和主力组合会公开。玩家身份保存在当前浏览器，改名保留最高分。清除网站数据或更换浏览器会丢失身份。</p><div id=\"nameError\" role=\"status\"></div><div class=\"bar-actions\"><button type=\"button\" class=\"second\" data-action=\"back\">" + (this.name ? "取消" : "暂不填写") + "</button><button type=\"submit\" class=\"go\">" + (eventWindowEnd() ? "暂存昵称" : this.name ? "保存昵称" : aliasFallbackValue ? "确认上榜" : "加入排行榜") + "</button></div></form>";
		}
		edit(callback) {
			let element2 = byId("nickname"), element3 = byId("nameForm");
			element2.placeholder = translate("输入昵称");
			element2.value = this.player?.pendingName || this.name;
			this.nameIssue && setText("nameError", this.nameIssue);
			element3.onsubmit = async (event) => {
				if (event.preventDefault(), this.registering) return;
				let replaceResult = element2.value.normalize("NFKC").trim().replace(/ +/g, " ");
				if (!/^[A-Za-z0-9\u00C0-\u024F\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF][A-Za-z0-9\u00C0-\u024F\u0300-\u036F\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF ._-]{0,11}$/.test(replaceResult)) {
					setText("nameError", rankingErrors.name);
					return;
				}
				if (replaceResult === this.name && !this.player?.pendingName) {
					callback(!!this.player?.best);
					return;
				}
				let element = element3.querySelector("button[type=submit]");
				this.registering = true;
				window.__erSetDisabled(element, true);
				element.textContent = "保存中…";
				setText("nameError", "");
				try {
					eventWindowEnd() || await this.waitBriefly();
					let identityResult = this.identity();
					if (eventWindowEnd()) {
						let pendingName = identityResult.pendingName;
						if (identityResult.pendingName = replaceResult, !this.remember()) throw identityResult.pendingName = pendingName, Error("请允许保存站点数据。");
						this.syncName();
						this.badge();
						element3.isConnected && callback(false);
						return;
					}
					if (!this.remember()) throw Error("请允许浏览器保存本地数据后再加入排行榜。");
					let lengthValue = await helperFunction44({
						action: "join",
						token: identityResult.token,
						nickname: replaceResult,
						next: replayVersionTag(this.profile.base)
					});
					if (identityResult.nickname = lengthValue.nickname, identityResult.best = Math.max(identityResult.best, lengthValue.best), delete identityResult.pendingName, this.nameIssue = "", this.lastBest = lengthValue.best, this.lastRank = lengthValue.rank, this.player = identityResult, this.message = "", this.badge(), this.previewUntil = 0, this.revision++, this.version++, this.panelCache.clear(), !this.remember()) throw Error("昵称已登记，但浏览器无法保存身份。请检查本地存储。");
					try {
						__dyStore.removeItem(rankingKey + ".joining");
					} catch {}
					helperFunction41(identityResult.token, lengthValue.next);
					lengthValue.top?.length && (saveRankingSnapshot(lengthValue.top, false, true), this.drawPreview(lengthValue.top), this.availability(), this.notice());
					this.publishVisitor();
					element3.isConnected && callback(lengthValue.rank > 0);
				} catch (options) {
					element3.isConnected && (setText("nameError", errorText(options)), element.textContent = "重新保存");
				} finally {
					window.__erSetDisabled(element, false);
					this.registering = false;
				}
			};
			element2.focus({ preventScroll: true });
		}
		leave() {
			let leaveEntry = this.run;
			this.run = undefined;
			leaveEntry && (leaveEntry.backedUp && (!leaveEntry.connected || !leaveEntry.waiting) ? (leaveEntry.close(), this.restoreSaved()) : this.submitting ? this.submitting.finally(() => leaveEntry.close()) : leaveEntry.close());
		}
		async connect(connect) {
			if (this.leave(), connect && !connect.scoreTicket && this.submitting && await this.waitBriefly(), this.message = "", this.lastBest = this.lastRank = 0, this.verified = false, this.submitting = undefined, navigator.onLine === false && !eventWindowEnd() && !connect && (this.name || Date.now() < parseResult4)) {
				this.message = "本局离线，仅保存本地成绩。";
				return;
			}
			let identityResult = this.identity(), connectIndex = this.pendingReads.get("pair:" + this.version);
			!connect && identityResult.nickname && connectIndex && await Promise.race([connectIndex.catch(() => {}), new Promise((resolvePromise) => window.setTimeout(resolvePromise, 750))]);
			let gameClass = this.run = new GameClass30(identityResult.token, this.profile.base, (connect) => {
				this.run === gameClass && (this.message = connect ? rankingErrors.invalid : "开局未能联网，本局仅保存在本机。", this.signal());
			}, (connect) => {
				this.run === gameClass && (identityResult.best = Math.max(identityResult.best, connect), this.signal());
			});
			if (connect?.paused) {
				let { state: paused, evidence: paused2 } = connect.paused;
				if (paused2 && gameClass.continueRoad(connect.seed, paused, paused2, !!identityResult.nickname)) return connect.seed;
				this.message = "本局仅保存在本机";
				gameClass.close();
				this.run = undefined;
				return;
			}
			if (connect && !connect.scoreTicket?.startsWith("v1.")) {
				if (await gameClass.resumeSlot(UnitEntity.restore(connect), !identityResult.nickname)) return connect.seed;
				this.message = "旧存档没有完整操作，仅记本地成绩。新开一局可上榜。";
				gameClass.close();
				this.run = undefined;
				return;
			}
			try {
				let connectFallbackValue = !identityResult.nickname && !identityResult.pendingName && loadRankingIdentity()?.token === identityResult.token, openResult = await gameClass.open(connect?.scoreTicket || "", !identityResult.nickname, connectFallbackValue);
				return gameClass.top?.length && (saveRankingSnapshot(gameClass.top, false, true), this.drawPreview(gameClass.top), this.availability(), this.notice()), openResult;
			} catch {
				gameClass.close(false);
				return;
			}
		}
		begin(begin, begin2) {
			let player = this.player;
			this.previewHigh = this.recordAt = player?.best || 0;
			this.previous = begin.score;
			this.nextHint = this.flashUntil = this.noticeUntil = 0;
			this.link = "";
			byId("chase").hidden = true;
			this.nextTarget(Math.max(begin.score, this.recordAt));
			this.run?.bind(begin) || (begin.scoreTicket = "");
			this.signal();
		}
		record(record, record2, record3 = null) {
			let radius = this.run, player = this.player;
			if (!radius || !player) return;
			record2 === "end" && (this.verified = false);
			let recordChosenValue = record2 === "end" ? undefined : this.profile.saves.find((save) => save.saveId === record.saveId);
			recordChosenValue && (recordChosenValue.scoreTicket = "");
			this.submitting = radius.submit(record, record2, record3).then((resolvedValue) => {
				if (resolvedValue && (resolvedValue.ticket && recordChosenValue && this.profile.saves.includes(recordChosenValue) && (recordChosenValue.scoreTicket = record.scoreTicket = resolvedValue.ticket, saveProfile(this.profile)), resolvedValue.result)) {
					let result = resolvedValue.result;
					player.best = Math.max(player.best, result.best);
					this.run === radius && (this.verified = record2 === "end", this.lastRank = result.rank, this.lastBest = result.best);
					this.badge();
					this.remember();
					resolvedValue.top?.length && this.run === radius ? (this.version++, this.panelCache.clear(), saveRankingSnapshot(resolvedValue.top, false, true), this.drawPreview(resolvedValue.top), this.availability(), this.notice(), !byId("curtain").hidden && document.getElementById("league") && this.populate()) : this.updated(true);
				}
			});
		}
		panel() {
			return "<div id=\"league\"><div class=\"boardSwitch\"><button aria-pressed=\"" + !this.week + "\" data-action=\"overall\">总榜</button><button aria-pressed=\"" + this.week + "\" data-action=\"week\">本周</button><button id=\"shareTable\" disabled>分享前十</button></div><div class=\"boardMe\" id=\"boardMe\">正在查询排名…</div><div id=\"boardRows\" aria-live=\"polite\"></div><p class=\"boardTip\">" + (this.week ? "北京时间周一重置 · 只计本周新开对局" : "个人最高分 · 同分并列 · 前 50 名") + "</p><div class=\"bar-actions\"><button class=\"second\" data-action=\"alias\">" + (this.name ? "修改昵称" : "输入昵称") + "</button><button class=\"second\" data-action=\"reloadBoard\">刷新</button><button class=\"go\" data-action=\"back\">返回</button></div></div>";
		}
		async populate() {
			let element3 = byId("league"), element4 = byId("boardMe"), element5 = byId("boardRows"), week = this.week;
			window.clearTimeout(this.boardTimer);
			try {
				await this.waitBriefly();
				let version = this.version, readBoardResult = await this.readBoard(week);
				if (!element3.isConnected || version !== this.version) return;
				if (!Array.isArray(readBoardResult.rows)) throw Error(rankingOfflineText);
				week || this.drawPreview(readBoardResult.rows);
				this.availability(readBoardResult.stamp, readBoardResult.cached);
				let element = element3.querySelector(".boardTip");
				element && readBoardResult.cached ? element.textContent = translate("排行榜快照") : element && !readBoardResult.stamp && (element.textContent = week ? "北京时间周一重置 · 只计本周新开对局" : "个人最高分 · 同分并列 · 前 50 名");
				let element2 = byId("shareTable");
				if (window.__erSetDisabled(element2, true), readBoardResult.rows.length && !readBoardResult.stamp && !readBoardResult.cached) {
					let element = byId("shareTable");
					window.__erSetDisabled(element, false);
					element.onclick = () => {
						helperFunction43({
							place: readBoardResult.rows[0],
							table: readBoardResult.rows,
							week: week
						});
					};
				}
				let height = readBoardResult.me;
				height && !readBoardResult.cached && this.player && (this.player.nickname = height.nickname, week || (this.player.best = height.best), this.remember(), this.badge());
				element4.replaceChildren();
				let makeElResult = makeEl("div", "", element4);
				if (readBoardResult.stamp) {
					makeEl("small", readBoardResult.stamp + " · 排行榜快照", makeElResult);
					makeEl("b", readBoardResult.cached ? this.name && !week && this.lastRank ? "我的排名 · 第 " + formatNumber(this.lastRank) + " 名" : "排行榜快照" : eventWindowEnd() ? "实时计分维护中 · 可继续游戏" : "实时服务暂不可用", makeElResult);
					this.player?.pendingName && (makeEl("small", "", makeElResult).textContent = translate("待登记") + " · " + this.player.pendingName);
					let element = element3.querySelector(".boardTip");
					element && !readBoardResult.cached && (element.textContent = eventWindowEnd() ? "操作暂存本机 · 恢复后分批核验" : "快照保留前 50 名 · 恢复后自动核验");
				} else {
					if (makeEl("small", "", makeElResult).textContent = height ? translate("我的排名") + "  ·  " + height.nickname : translate("访客模式"), makeEl("b", height?.rank ? "第 " + formatNumber(height.rank) + " 名" : height ? "等待首次成绩" : readBoardResult.pending ? "取名即可上榜" : "输入昵称即可参与", makeElResult), !height && readBoardResult.pending) {
						let makeElResult = makeEl("div", "", element4);
						makeEl("small", "已核验最高分", makeElResult);
						makeEl("b", formatNumber(readBoardResult.pending), makeElResult);
						this.player && !week && (this.player.best = readBoardResult.pending, this.remember(), this.badge());
					}
					if (height) {
						let makeElResult = makeEl("div", "", element4);
						makeEl("small", "个人最高分", makeElResult);
						makeEl("b", formatNumber(height.best), makeElResult);
					}
					height?.rank && (this.shareRow(height, week, element4, true), week || (this.lastBest = height.best, this.lastRank = height.rank));
					let queuedResult = GameClass30.queued();
					!this.name && queuedResult && !eventWindowEnd() && makeEl("p", rankingText(1), element4);
					let populateFallbackValue = this.nameIssue || this.message || (!this.name && queuedResult ? "" : queuedResult && Date.now() < (Date.now() >= eventStart2 ? eventEnd2 : eventStart) + 604e3 ? "恢复后十分钟内分批补传，请保留本机记录。" : this.run?.waiting ? "正在核验，断线后自动续传。" : queuedResult ? "本机有待核验记录，请保留网站数据。" : "");
					populateFallbackValue && makeEl("p", populateFallbackValue, element4);
				}
				element5.replaceChildren();
				readBoardResult.rows.length || (makeEl("p", "还没有上榜成绩，完成一局来拿首位！", element5).className = "boardEmpty");
				for (let localValue of readBoardResult.rows) {
					let makeElResult = makeEl("div", "", element5);
					makeElResult.className = "boardRow" + (localValue.mine ? " mine" : "") + (localValue.rank <= 3 ? " medal medal" + localValue.rank : "");
					makeEl("span", String(localValue.rank), makeElResult);
					let makeElResult2 = makeEl("div", "", makeElResult);
					makeEl("b", "", makeElResult2).textContent = localValue.nickname + (localValue.mine ? "  ·  " + translate("我") : "");
					makeEl("small", formatNumber(localValue.meters) + " m　首领 ×" + localValue.bosses, makeElResult2);
					let point = joinedTextHelper(localValue.build);
					point && (makeEl("small", point, makeElResult2).className = "buildTag");
					let makeElResult3 = makeEl("div", "", makeElResult);
					makeEl("strong", formatNumber(localValue.best), makeElResult3);
					!readBoardResult.stamp && localValue.rank <= 3 && this.shareRow(localValue, week, makeElResult3);
				}
			} catch (count) {
				element3.isConnected && (element4.textContent = errorText(count), element5.textContent = eventWindowEnd() ? "请保留网站数据，恢复后用原浏览器打开，自动补传核验。" : "请稍后刷新，暂时无法获取在线成绩。");
			}
		}
	};
	function fallbackHelper6(timeValue) {
		return !!timeValue && (/Android|iPhone|iPad|iPod|Mobile/i.test(timeValue.userAgent) || timeValue.platform === "MacIntel" && timeValue.maxTouchPoints > 1 || timeValue.maxTouchPoints > 0 && typeof window.matchMedia == "function" && window.matchMedia("(pointer:coarse)").matches);
	}
	function motionForRound(motionForRound2) {
		return motionForRound2.round >= 9 && motionForRound2.round <= 33 ? motionForRound2.round - 9 : motionForRound2.round >= 34 ? motionIndex(motionForRound2.round, motionForRound2.duel.profile.motion) : 25 + (motionForRound2.round || 1);
	}
