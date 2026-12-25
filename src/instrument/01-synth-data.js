/* ===== 《无尽公路》instrument 模块组：构建时按序拼接（build.py），共享同一IIFE作用域 ===== */
"use strict";
(() => {
	var sineTable8192 = new Float32Array(8192);
	for (let e = 0; e < sineTable8192.length; e++) sineTable8192[e] = Math.sin(e * Math.PI / 4096);
	var sineLookup = (e) => sineTable8192[e * 8192 & 8191], instrumentDurations = {
		pad: 3.6,
		keys: 2.3,
		wire: 1.75,
		glass: 2.4,
		reed: 2,
		pluck: 1.2,
		bass: .95,
		kick: .31,
		snare: .34,
		hat: .135,
		tom: .43,
		rim: .21,
		clap: .36,
		drive: .96,
		strings: 2.7,
		brass: 1.25
	};
	function midiNoteFor(e) {
		return e === "bass" || e === "drive" ? 40 : e === "pad" ? 57 : 64;
	}
	function synthInstrument(e) {
		let t = e === "kick" || e === "snare" || e === "hat" || e === "tom" || e === "rim" || e === "clap", r = !t && e !== "bass" && e !== "drive", s = Math.floor(instrumentDurations[e] * 22050), a = new Float32Array(s), o = r ? new Float32Array(s) : a, l = 440 * 2 ** ((midiNoteFor(e) - 69) / 12), i = 1739565, m = 0, f = 0, h = 0, u = 0, w = e === "bass" ? .16 : e === "hat" ? .71 : e === "pad" ? .28 : .43, c = e === "pad" ? .127 : e === "reed" ? .048 : e === "strings" ? .07 : e === "brass" ? .029 : t ? .0035 : .009, g = 1, d = 1, b = 1, k = Math.exp(-1 / (22050 * {
			kick: .054,
			tom: .081,
			snare: .069,
			hat: .031,
			pad: 3.7,
			keys: .59,
			wire: .38,
			glass: .52,
			pluck: .197,
			reed: 1.05,
			bass: .231,
			drive: .257,
			strings: 1.89,
			brass: .54,
			rim: .044,
			clap: .069
		}[e])), _ = Math.exp(-1 / (22050 * .073)), C = Math.exp(-1 / (22050 * .018)), P = instrumentDurations[e];
		for (let x = 0; x < s; x++) {
			let M = x / 22050, p = M * l;
			i ^= i << 13;
			i ^= i >>> 17;
			i ^= i << 5;
			let W = i / 2147483648;
			f += .63 * (W - f);
			m += .23 * (f - m);
			let G = f - m, R = 0, T = 0;
			switch (e) {
				case "pad": {
					let A = .15 * sineLookup(.38 * M), B = sineLookup(.9971 * p + .019 * sineLookup(.77 * M)), L = sineLookup(1.003 * p + .016 * sineLookup(.51 * M));
					R = .51 * sineLookup(p) + (.26 + A) * B + (.26 - A) * L + .16 * sineLookup(2.002 * p) + .12 * sineLookup(3 * p + .04 * sineLookup(M));
					T = .26 * (B - L) + .07 * sineLookup(1.997 * p + .31);
					break;
				}
				case "keys":
					R = .86 * sineLookup(p + (.04 + .17 * d) * sineLookup(2.002 * p)) + .21 * sineLookup(2.001 * p) + .12 * d * sineLookup(4.03 * p);
					T = .13 * sineLookup(1.002 * p + .2) + .051 * sineLookup(.998 * p);
					break;
				case "glass":
					R = .76 * sineLookup(p) + .27 * sineLookup(2.006 * p) + .32 * d * sineLookup(3.01 * p) + .16 * d * sineLookup(5.37 * p);
					T = .14 * sineLookup(.997 * p + .2) + .05 * sineLookup(2 * p + .11);
					break;
				case "wire":
					R = .72 * sineLookup(p + .085 * sineLookup(2 * p)) + .31 * sineLookup(p * 1.008 + .1) + .36 * d * sineLookup(3 * p) + .27 * sineLookup(2.003 * p) + .14 * b * G;
					T = .21 * sineLookup(1.006 * p + .1) - .14 * sineLookup(.998 * p);
					break;
				case "pluck":
					R = .78 * sineLookup(p + .064 * b) + .32 * sineLookup(2.001 * p) + d * (.23 * sineLookup(3.004 * p) + .21 * sineLookup(4.008 * p)) + .26 * G * b;
					T = .095 * sineLookup(.999 * p + .22);
					break;
				case "reed": {
					let A = p + .023 * sineLookup(M * 4.9) * (1 - d);
					R = .83 * sineLookup(A) + .17 * sineLookup(3 * A) + .1 * sineLookup(2 * A) + m * .1;
					T = .11 * sineLookup(1.002 * A + .13);
					break;
				}
				case "strings": {
					let A = p + .018 * sineLookup(M * 5.19), B = sineLookup(A * 1.005) + .43 * sineLookup(A * 2.01) + .26 * sineLookup(A * 3.015) + .14 * sineLookup(A * 4.02), L = sineLookup(A * .995) + .45 * sineLookup(A * 1.99) + .21 * sineLookup(A * 2.985) + .13 * sineLookup(A * 3.98);
					R = .43 * (B + L) + .22 * sineLookup(A) + .1 * m;
					T = .29 * (B - L);
					break;
				}
				case "brass": {
					let A = p - .029 * (1 - b), B = .068 + .064 * d;
					R = .67 * sineLookup(A + B * sineLookup(A)) + .39 * sineLookup(A * 2.002) + .22 * sineLookup(A * 3) + .16 * sineLookup(4 * A) * d;
					T = .18 * sineLookup(.996 * A + .064);
					break;
				}
				case "drive":
					R = .57 * sineLookup(p) + .38 * sineLookup(p * 2.003) + .26 * sineLookup(3 * p) + .24 * sineLookup(4 * p) + .17 * sineLookup(5 * p) + .14 * sineLookup(6 * p) * d;
					break;
				case "bass":
					R = .64 * sineLookup(p + .039 * (1 - b)) + .405 * sineLookup(2 * p) + .24 * sineLookup(3 * p) + d * .23 * sineLookup(4 * p);
					break;
				case "kick":
					h += (66 + 100 * b) / 22050;
					R = sineLookup(h) + .28 * sineLookup(2 * h) + .32 * b * f;
					break;
				case "rim":
					R = .52 * sineLookup(614 * M + .036 * sineLookup(403 * M)) + .45 * sineLookup(832 * M) + .46 * G + .39 * f;
					break;
				case "clap":
					R = (.95 * f + .9 * G) * (.85 + .45 * d * sineLookup(74 * M));
					break;
				case "snare":
					R = .47 * sineLookup(177 * M + .071 * (1 - b)) * d + 1.24 * f + .55 * G * (1 + .42 * sineLookup(64 * M));
					break;
				case "tom":
					h += (127 + 68 * d) / 22050;
					R = .92 * sineLookup(h) + .24 * sineLookup(1.499 * h) + .26 * f * d;
					break;
				case "hat":
					R = 1.51 * G + .28 * (W - f);
					break;
			}
			let E = g * Math.min(1, M / c) * Math.min(1, (P - M) / (P * .21));
			u += w * (R - u);
			a[x] = (u + T) * E;
			r && (o[x] = (u - T) * E);
			g *= k;
			d *= _;
			b *= C;
		}
		if (r) for (let x = 1237; x < s; x++) {
			let M = Math.min(1, (s - x) / 2460);
			a[x] += (o[x - 1237] * .18 + (x >= 3151 ? a[x - 3151] * .13 : 0)) * M;
			o[x] += ((x >= 1553 ? a[x - 1553] * .19 : 0) + (x >= 3757 ? o[x - 3757] * .12 : 0)) * M;
		}
		return r ? [a, o] : [a];
	}
	var slotKeys = [
		"gun",
		"troop",
		"ammo",
		"side",
		"suit",
		"pet"
	];
	var slotCatalogRaw = {
		gun: [
			[
				"rifle",
				"蓝隼步枪",
				"稳定连射",
				"none",
				0
			],
			[
				"scatter",
				"裂光霰枪",
				"每枪扇形散射",
				"heat",
				0
			],
			[
				"gatling",
				"蜂巢机炮",
				"密集高速连射",
				"swarm",
				0
			],
			[
				"rail",
				"贯星磁轨",
				"直线贯穿整列",
				"frost",
				1
			],
			[
				"arc",
				"雷暴电枪",
				"击中后弹射",
				"volt",
				3
			],
			[
				"nova",
				"陨星重炮",
				"落点范围爆炸",
				"heat",
				6
			],
			[
				"prism",
				"棱镜双铳",
				"双束交叉扫射",
				"volt",
				11
			],
			[
				"seeker",
				"群星脉冲",
				"追踪移动目标",
				"swarm",
				18
			],
			[
				"glacier",
				"冰河光束",
				"穿透并冻结",
				"frost",
				30
			]
		],
		troop: [
			[
				"gunner",
				"突击兵",
				"士兵射速 +25%",
				"heat",
				0
			],
			[
				"ranger",
				"猎隼兵",
				"集火精英目标",
				"volt",
				0
			],
			[
				"medic",
				"救援兵",
				"每两门自动补员",
				"frost",
				2
			],
			[
				"sapper",
				"机械师",
				"副武器冷却缩短",
				"swarm",
				8
			],
			[
				"veteran",
				"重甲卫队",
				"每次少损失至多 2 人",
				"heat",
				26
			]
		],
		ammo: [
			[
				"fire",
				"熔火弹",
				"点燃并溅射",
				"heat",
				0
			],
			[
				"ice",
				"霜裂弹",
				"减速并易伤",
				"frost",
				0
			],
			[
				"spark",
				"电链弹",
				"触发连锁电击",
				"volt",
				2
			],
			[
				"split",
				"分裂弹",
				"概率迸出碎片",
				"swarm",
				5
			],
			[
				"through",
				"相位弹",
				"额外穿透敌人",
				"frost",
				15
			],
			[
				"core",
				"超载弹",
				"概率双倍暴击",
				"volt",
				32
			]
		],
		side: [
			[
				"orbit",
				"浮游双炮",
				"双翼自动射击",
				"swarm",
				0
			],
			[
				"plasma",
				"熔岩肩炮",
				"抛射熔岩球",
				"heat",
				0
			],
			[
				"tesla",
				"电磁线圈",
				"定时释放连锁",
				"volt",
				4
			],
			[
				"disk",
				"霜环飞盘",
				"横向冰刃扫荡",
				"frost",
				12
			],
			[
				"drill",
				"脉冲钻头",
				"贯穿高血目标",
				"volt",
				25
			]
		],
		suit: [
			[
				"plate",
				"战术重甲",
				"获得两层护甲",
				"heat",
				0
			],
			[
				"aegis",
				"再生护盾",
				"每两门恢复 1 盾",
				"frost",
				0
			],
			[
				"dash",
				"迅捷甲",
				"闪避时产生电击",
				"volt",
				4
			],
			[
				"hive",
				"蜂群装甲",
				"受击召来援军",
				"swarm",
				13
			],
			[
				"reactor",
				"反应装甲",
				"受击释放冲击波",
				"heat",
				28
			]
		],
		pet: [
			[
				"wolf",
				"机械战犬",
				"扑击前排目标",
				"heat",
				0
			],
			[
				"chopper",
				"猎鹰武装机",
				"空中扫射",
				"swarm",
				0
			],
			[
				"titan",
				"泰坦机甲",
				"重拳震击",
				"volt",
				2
			],
			[
				"warden",
				"霜盾卫士",
				"减速并补充护盾",
				"frost",
				7
			],
			[
				"dragon",
				"焰翼飞龙",
				"持续喷射火焰",
				"heat",
				16
			],
			[
				"wisp",
				"星云机群",
				"三架空中僚机",
				"swarm",
				35
			]
		]
	}, slotCatalog = Object.fromEntries(slotKeys.map((e) => [e, slotCatalogRaw[e].map(([t, r, s, a, o], l) => ({
		id: t,
		name: r,
		note: s,
		tag: a,
		unlock: o,
		slot: e,
		index: l
	}))])), allModules = slotKeys.flatMap((e) => slotCatalog[e]), moduleById = Object.fromEntries(allModules.map((e) => [e.id, e]));
	var weaponAudioProfiles = {
		rifle: {
			gap: .242,
			scale: 1,
			pellets: 1,
			speed: 61,
			tint: 16766043
		},
		scatter: {
			gap: .42,
			scale: .91,
			pellets: 3,
			speed: 54,
			tint: 16745792
		},
		gatling: {
			gap: .124,
			scale: .66,
			pellets: 1,
			speed: 73,
			tint: 12251205
		},
		rail: {
			gap: .52,
			scale: 2.66,
			pellets: 1,
			speed: 111,
			tint: 3537149
		},
		arc: {
			gap: .285,
			scale: 1.24,
			pellets: 1,
			speed: 64,
			tint: 11829759
		},
		nova: {
			gap: .69,
			scale: 3.37,
			pellets: 1,
			speed: 41,
			tint: 16738947
		},
		prism: {
			gap: .276,
			scale: .86,
			pellets: 2,
			speed: 79,
			tint: 16414966
		},
		seeker: {
			gap: .31,
			scale: 1.27,
			pellets: 1,
			speed: 44,
			tint: 5373879
		},
		glacier: {
			gap: .32,
			scale: 1.56,
			pellets: 1,
			speed: 96,
			tint: 6593279
		}
	}, weaponSoundKeys = [
		...Object.keys(weaponAudioProfiles),
		"disk",
		"plasma"
	], weaponSoundIndex = Object.fromEntries(weaponSoundKeys.map((e, t) => [e, t]));
	var chapterNames = [
		"突破封锁",
		"虫群奔袭",
		"钢铁壁垒",
		"空中来袭",
		"精英追猎",
		"核心决战"
	], difficultyNames = [
		"先遣",
		"强袭",
		"风暴",
		"极限"
	];
	var totalStages = 10 * chapterNames.length * difficultyNames.length;
	var sampleBankB64 = {}, sampleCache = {};
	function decodeSample(e) {
		let t = sampleCache[e];
		if (t) return t;
		let r = atob(sampleBankB64[e]), s = new Float32Array(r.length);
		for (let a = 0; a < s.length; a++) {
			let o = r.charCodeAt(a) << 24 >> 24;
			s[a] = Math.sign(o) * (64 ** (Math.abs(o) / 127) - 1) / 63;
		}
		return sampleCache[e] = s, s;
	}
