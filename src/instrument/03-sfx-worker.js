	/* ===== 模块 instrument/03-sfx-worker.js：音效配方与Worker消息入口 ===== */
	// 音效配方表 + Worker入口：收到music/sfx请求后合成PCM回传主线程
	var sfxRecipes = {
		soft: [146, (e) => {
			airSwell(e, 108, 1752, 1323, .73);
			toneGlide(e, 2, 136, 1106, .43, .64);
		}],
		skitter: [121, (e) => {
			airSwell(e, 119, 1378, 1762, .86, 48);
			toneGlide(e, 4, 104, 954, .51, 1.14);
		}],
		rotor: [149, (e) => {
			airSwell(e, 146, 1534, 1172, .8, 53);
			toneGlide(e, 0, 142, 925, .43, .906);
			e.tone(5, 128, 1286, 1057, .12, 28, .08, 44);
		}],
		armor: [160, (e) => {
			airSwell(e, 148, 1570, 1192, .83);
			toneGlide(e, 1, 153, 834, .48, .916);
			e.air(13, 135, 2211, 1573, .115, 31, .55);
		}],
		shield: [182, (e) => {
			airSwell(e, 179, 1056, 1707);
			toneGlide(e, 3, 164, 868, .56, 1.14);
		}],
		glass: [192, (e) => {
			airSwell(e, 145, 1764, 1281, .74);
			toneGlide(e, 1, 142, 1276, .44);
			sparkleArpeggio(e, 8, .95);
		}],
		heavy: [182, (e) => {
			airSwell(e, 178, 1205, 932, .91, 33);
			toneGlide(e, 3, 165, 701, .58, .915);
			toneGlide(e, 19, 145, 949, .24, .979);
		}],
		core: [199, (e) => {
			airSwell(e, 194, 1614, 953, .91, 41);
			toneGlide(e, 1, 175, 747, .51, .884);
			toneGlide(e, 23, 162, 1150, .29, 1.069);
		}],
		crit: [215, (e) => {
			airSwell(e, 168, 1406, 1750, .75);
			toneGlide(e, 1, 166, 1192, .7, 1.21);
			sparkleArpeggio(e, 35, 1.07);
		}],
		spinOut: [257, (e) => {
			airSwell(e, 244, 1899, 892, .92, 48);
			toneGlide(e, 0, 199, 1081, .41, .79);
			sparkleArpeggio(e, 53, 1.18);
		}],
		unseal: [297, (e) => {
			cueBright(e);
			sparkleArpeggio(e, 57, 1.39);
			e.air(63, 223, 1973, 1236, .17, 53, .46);
		}],
		buckle: [264, (e) => {
			airSwell(e, 241, 1352, 901, .92);
			toneGlide(e, 2, 195, 812, .47, .948);
			sparkleArpeggio(e, 23, 1.44);
		}],
		break: [203, (e) => {
			airSwell(e, 160, 1581, 1104, .82);
			toneGlide(e, 2, 171, 1261, .82, .43);
			sparkleArpeggio(e, 21, 1.05);
		}],
		cascade: [210, (e) => {
			airSwell(e, 196, 1434, 1102, .83);
			toneGlide(e, 2, 167, 1021, .53, .72);
			sparkleArpeggio(e, 28, .86);
		}],
		crush: [307, (e) => {
			airSwell(e, 288, 1286, 862, 1.02, 21);
			toneGlide(e, 2, 231, 756, .51, .819);
			sparkleArpeggio(e, 43, 1.47);
			e.air(22, 267, 2076, 932, .17, 53, .47);
		}],
		rupture: [337, (e) => {
			airSwell(e, 317, 1832, 1185, 1.06);
			toneGlide(e, 0, 196, 878, .39, 1.105);
			sparkleArpeggio(e, 37, 1.56);
			e.air(57, 256, 2254, 1424, .22, 46, .58);
		}],
		guarded: [260, (e) => cueBright(e)],
		depleted: [343, (e) => {
			cueBright(e);
			sparkleArpeggio(e, 74, 1.32);
			e.air(74, 249, 2057, 903, .22, 54, .58);
		}],
		deflect: [264, (e) => {
			e.grain("flakes", 18, .66, 1.14);
			e.air(6, 85, 2500, 1680, .43, 8, .46);
			e.tone(20, 76, 1450, 1350, .47, 8, .045);
			e.tone(62, 108, 1850, 1680, .32, 9, .027);
			e.tone(103, 116, 1090, 1040, .25, 13, .031);
			sparkleArpeggio(e, 52, .69);
			e.air(74, 169, 2006, 1240, .22, 25, .4);
		}],
		zoneHit: [282, (e) => {
			cueDark(e);
			toneGlide(e, 14, 215, 611, .43, .72);
		}],
		collision: [239, (e) => cueDark(e)],
		barrier: [259, (e) => {
			cueDark(e);
			e.air(16, 235, 1618, 812, .21, 47, .53, 16);
		}],
		energy: [236, (e) => {
			airSwell(e, 226, 1803, 873, .99, 47);
			toneGlide(e, 6, 194, 881, .44, .79);
		}],
		heavyHit: [306, (e) => {
			cueDark(e);
			toneGlide(e, 29, 247, 542, .29, .879);
			e.air(34, 256, 1573, 850, .19, 62, .57, 19);
		}],
		pierced: [328, (e) => {
			cueDark(e);
			sparkleArpeggio(e, 34, 1.2);
			e.air(41, 268, 1808, 787, .21, 58, .52, 28);
		}],
		revive: [614, (e) => {
			airSwell(e, 336, 871, 1702);
			toneGlide(e, 49, 332, 622, .52, 1.083);
			toneGlide(e, 163, 408, 929, .41, 1.045);
			sparkleArpeggio(e, 190, .87);
		}],
		down: [668, (e) => {
			cueDark(e);
			e.air(48, 514, 1419, 510, .34, 96, .65);
			toneGlide(e, 49, 557, 566, .4, .806);
		}],
		penalty: [192, (e) => {
			airSwell(e, 180, 1315, 854);
			toneGlide(e, 5, 167, 733, .37, .916);
		}],
		low: [304, (e) => {
			toneGlide(e, 13, 269, 524, .33, .952);
			e.air(4, 283, 1294, 941, .42, 77, .5, 12);
		}],
		tap: [72, (e) => {
			e.air(0, 64, 1038, 526, .58, 3);
			e.tone(1, 68, 366, 293, .42, 6);
		}],
		rumble: [447, (e) => {
			e.grain("crack", 1, .46, 1.17);
			e.air(0, 255, 821, 242, .66, 12, .67);
			e.tone(9, 197, 246, 94, .48, 17, .24);
			e.air(46, 286, 771, 264, .41, 55, .6);
		}]
	}, sfxParams = {
		soft: [
			.47,
			1110,
			2320,
			37,
			-.38
		],
		skitter: [
			.4,
			1120,
			2400,
			34,
			.17
		],
		rotor: [
			.42,
			921,
			2030,
			46,
			-.36
		],
		armor: [
			.62,
			656,
			2160,
			48,
			-.23
		],
		shield: [
			.46,
			908,
			2120,
			51,
			.29
		],
		glass: [
			.45,
			1300,
			2540,
			38,
			.12
		],
		heavy: [
			.65,
			602,
			1840,
			52,
			-.27
		],
		core: [
			.63,
			673,
			1760,
			55,
			-.34
		],
		crit: [
			.65,
			1067,
			2460,
			42,
			.35
		],
		spinOut: [
			.48,
			1015,
			2220,
			57,
			-.42
		],
		unseal: [
			.46,
			909,
			2120,
			64,
			.23
		],
		buckle: [
			.63,
			689,
			2120,
			57,
			-.34
		],
		break: [
			.57,
			1200,
			2230,
			46,
			-.43
		],
		cascade: [
			.43,
			1080,
			2010,
			46,
			-.37
		],
		crush: [
			.67,
			658,
			1910,
			57,
			-.36
		],
		rupture: [
			.64,
			1180,
			2530,
			52,
			.24
		],
		guarded: [
			.36,
			962,
			2100,
			51,
			.28
		],
		depleted: [
			.42,
			1090,
			2230,
			54,
			.14
		],
		collision: [
			.39,
			771,
			1740,
			53,
			-.31
		],
		barrier: [
			.38,
			836,
			2120,
			55,
			-.28
		],
		energy: [
			.4,
			985,
			1890,
			49,
			-.37
		],
		heavyHit: [
			.46,
			654,
			1850,
			59,
			-.28
		],
		pierced: [
			.47,
			969,
			2350,
			52,
			-.33
		]
	};
	function renderSfxLayer(e, t, r) {
		let [, s, a, o, l] = t, i = new PcmBuilder(116, r), m = s * [
			1,
			.965,
			1.032,
			.986
		][r % 4], f = o * .15;
		return i.air(0, o, a, a * .68, .51, f, .51), i.air(2, o + 10, s * 1.3, s * .89, .41, f + 3, .39), i.tone(1, o, m, m * (1 + l), .64, f, .085), e === "armor" || e === "buckle" || e === "heavy" || e === "core" || e === "crush" ? (i.tone(3, o + 9, m * .94, m * .71, .63, f + 2, .14), i.tone(6, o + 11, m * 1.72, m * 1.94, .31, f + 4, .08), i.air(3, o + 19, 954, 629, .35, f + 2, .57)) : e === "break" || e === "cascade" || e === "spinOut" ? (i.tone(3, 78, 1386, 683, .52, 14, .09), i.tone(16, 78, 1154, 843, .32, 17, .07)) : (e === "crit" || e === "rupture" || e === "depleted" || e === "glass") && (i.tone(2, o + 16, m * 1.26, m * 1.54, .45, f + 3, .05), i.air(6, o + 17, 2610, 1678, .42, f + 6, .32), e === "crit" ? i.tone(13, 84, 914, 1478, .52, 16, .06) : (i.grain("flakes", 9, .45, 1.24), i.tone(14, 83, 1505, 1013, .33, 16, .075))), i.finish();
	}
	function renderSfx(e, t, r) {
		let [s, a] = sfxRecipes[t], o = new PcmBuilder(s, r);
		a(o);
		[
			"collision",
			"barrier",
			"zoneHit",
			"energy",
			"heavyHit",
			"pierced"
		].includes(t) && o.tone(70, 151, 488, 351, .63, 23, .042);
		let l = t !== "tap" && t !== "rumble", i = o.finish(), m = e.createBuffer(1, i.length, 24e3), f = m.getChannelData(0), h = sfxParams[t], u = h ? renderSfxLayer(t, h, r) : undefined, w = h?.[0] ?? 0, c = Math.sqrt(1 - w * w), g = (s < 200 ? 18 : 33) * 24, d = 0;
		for (let b = 0; b < i.length; b++) {
			let k = l ? Math.min(1, b / g) : 1, _ = i[b] * k * k * (3 - 2 * k), C = u && b < u.length ? u[b] : 0, P = u ? 2.36 * (C * w + _ * c) : _ * (l ? 1.83 : 3.13);
			d += .61 * (P - d);
			let x = (.28 * P + .72 * d) * Math.min(1, (i.length - b) / 64);
			f[b] = x / Math.sqrt(1 + (l ? 17 : 12) * x * x);
		}
		return m;
	}
	var musicInstruments = [
		"pad",
		"kick",
		"bass",
		"keys",
		"hat",
		"snare",
		"drive",
		"wire",
		"pluck",
		"strings",
		"tom",
		"brass",
		"glass",
		"reed",
		"clap",
		"rim"
	], ambienceKeys = [
		"coastWind",
		"railWind",
		"highWind",
		"flyover",
		"flyover-right",
		"sortie",
		"sortie-right",
		"evolve",
		"danger",
		"fatal",
		"chest",
		"install",
		"stepUp",
		"@break",
		"@soft",
		"@armor",
		"@rotor",
		"@shield",
		"@skitter",
		"@core",
		"@collision",
		"@energy",
		"@guarded",
		"@depleted",
		"@heavyHit",
		"@pierced",
		"@down"
	], channelBuffers = [], fakeAudioContext = { createBuffer(e, t, r) {
		return channelBuffers = Array.from({ length: e }, () => new Float32Array(t)), {
			numberOfChannels: e,
			length: t,
			sampleRate: r,
			getChannelData: (s) => channelBuffers[s]
		};
	} }, postPcm = (e, t, r) => postMessage({
		type: e,
		part: t,
		key: t,
		pcm: r
	}, { transfer: r.map((s) => s.buffer) });
	globalThis.onmessage = ({ data: e }) => {
		if (e.music) for (let t of musicInstruments) postPcm("music", t, synthInstrument(t));
		if (e.sfx) {
			Object.assign(sampleBankB64, e.fragments);
			let t = Object.hasOwnProperty.call(weaponAudioProfiles, e.gun) ? e.gun : "rifle";
			for (let r of new Set([
				"rifle",
				t,
				...slotCatalog.ammo.map((s) => s.id)
			])) {
				let s = r === t ? 11 : r === "rifle" ? 5 : 1;
				for (let a = 0; a < s; a++) {
					let o = renderAmbience(r, a);
					postMessage({
						type: "stem",
						key: r + a,
						pcm: o
					}, { transfer: [o.buffer] });
				}
			}
			for (let r of ambienceKeys) r[0] === "@" ? renderSfx(fakeAudioContext, r.slice(1), 0) : renderWeaponBuffer(fakeAudioContext, r.split("-")[0], r.endsWith("-right")), postPcm("cue", r[0] === "@" ? r.slice(1) + ":0" : r, channelBuffers);
		}
		postMessage(null);
	};
})();

