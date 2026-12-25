	/* ===== 模块 instrument/02-pcm-builder.js：PCM构建器、环境声/武器声渲染 ===== */
	var sampleRate = 24e3, samplesPerMs = sampleRate / 1e3, sineTableSize = 16384, sineTableMask = sineTableSize - 1, sinePhaseScale = sineTableSize / (2 * Math.PI), sineTable = new Float32Array(sineTableSize);
	for (let e = 0; e < sineTableSize; e++) sineTable[e] = Math.sin(e / sinePhaseScale);
	var scratchBuffer = new Float32Array(0), PcmBuilder = class {
		constructor(t, r, s = false) {
			this.variant = r;
			this.flight = s;
			this.data = new Float32Array(t * samplesPerMs);
			this.seed = Math.imul(103893 + r * 96371, 1994990661);
			scratchBuffer.length < this.data.length && (scratchBuffer = new Float32Array(this.data.length));
		}
		grain(t, r, s, a = 1, o = .048) {
			let l = decodeSample(t), i = r * samplesPerMs, m = a * (2 / 3) * (1 + o * ((this.variant * 7 + r * 3) % 11 - 5) / 5), f = Math.min(this.data.length - i, Math.floor((l.length - 1) / m)), h = 0;
			for (let u = 0; u < f; u++) {
				let w = u * m, c = w | 0, g = (l[c] + (l[c + 1] - l[c]) * (w - c)) * Math.min(1, (f - u) / 195);
				scratchBuffer[u] = g;
				h += g * g;
			}
			this.layer(r, f, s, h);
		}
		flick(t, r, s = 30) {
			let a = s * samplesPerMs, o = 0, l = 0, i = 0, m = this.seed, f = 0;
			for (let h = 0; h < a; h++) {
				m ^= m << 13;
				m ^= m >>> 17;
				m ^= m << 5;
				o += .76 * (m / 2147483648 - o);
				l += .42 * (o - l);
				i += .68 * (o - l - i);
				let u = h / a, w = Math.min(1, h / 43), c = i * w * w * (3 - 2 * w) * (1 - u) * (1 - u);
				scratchBuffer[h] = c;
				f += c * c;
			}
			this.seed = m;
			this.layer(t, a, r, f);
		}
		stream(t, r, s, a, o, l = 0) {
			let i = r * samplesPerMs, m = sineTableSize / sampleRate, f = 0, h = 0, u = 0, w = 0, c = this.seed, g = 0, d = 0, b = 1 + (this.variant * 7 % 13 - 6) * .0041, k = Math.exp(-3.64 / i), _ = (s - a) * b, C = 1;
			for (let P = 0; P < i; P++) {
				let x = P / i, M = Math.min(1, P / (samplesPerMs * (5 + l * 5)));
				c ^= c << 13;
				c ^= c >>> 17;
				c ^= c << 5;
				g += .048 * (c / 2147483648 - g);
				d += .033 * (g - d);
				_ *= k;
				let p = (a + _ + 13 * d) * m;
				f += p;
				h += p * 1.413;
				u += p * .583;
				let W = sineTable[h + sinePhaseScale * g * .84 & sineTableMask], G = sineTable[f + sinePhaseScale * (.64 - x * .6) * W & sineTableMask], R = sineTable[u + sinePhaseScale * d & sineTableMask], E = (G * (.72 - .4 * x) + W * .22 + R * .38 + 2.35 * (g - d)) * M * M * (3 - 2 * M) * C * (1 - x);
				scratchBuffer[P] = E;
				w += E * E;
				C *= 1 - 1.52 / i;
			}
			this.seed = c;
			this.layer(t, i, o, w);
		}
		tone(t, r, s, a, o, l = 2, i = .08, m = 0) {
			this.flight && (o *= 1.53, s *= 1.075, a *= .87, l = Math.min(l * 1.14, r * .4), i *= .42);
			let f = r * samplesPerMs, h = l * samplesPerMs, u = Math.pow(a / s, 1 / f), w = sineTableSize * m / sampleRate, c = i * sinePhaseScale, g = s * sineTableSize / sampleRate, d = this.seed * 38e-11 * sinePhaseScale, b = 0;
			for (let k = 0; k < f; k++) {
				let _ = k < h ? k / h : 1 - (k - h) / (f - h);
				d += g;
				g *= u;
				let P = sineTable[d + c * sineTable[d * 1.58 & sineTableMask] & sineTableMask] * _ * _ * (m ? .7 + .3 * sineTable[sineTableSize / 4 + w * k & sineTableMask] : 1);
				b += P * P;
				scratchBuffer[k] = P;
			}
			this.layer(t, f, o, b);
		}
		air(t, r, s, a, o, l = 1, i = 1.08, m = 0) {
			this.flight && (o *= .65, l = Math.min(r * .51, l * 1.22));
			let f = r * samplesPerMs, h = l * samplesPerMs, u = 2 * Math.sin(Math.PI * s / sampleRate), w = 0, c = 0, g = 0, d = 0, b = 0, k = this.seed, _ = sineTableSize * m / sampleRate, C = (2 * Math.sin(Math.PI * a / sampleRate) - u) / f;
			for (let P = 0; P < f; P++) {
				k ^= k << 13;
				k ^= k >>> 17;
				k ^= k << 5;
				w += u * c;
				c += u * (k / 2147483648 - w - i * c);
				u += C;
				let x = P < h ? P / h : 1 - (P - h) / (f - h);
				g += .46 * (c - g);
				d += .52 * (g - d);
				let M = d * x * x * (m ? .63 + .37 * sineTable[sineTableSize / 4 + _ * P & sineTableMask] : 1);
				b += M * M;
				scratchBuffer[P] = M;
			}
			this.seed = k;
			this.layer(t, f, o, b);
		}
		layer(t, r, s, a) {
			let o = t * samplesPerMs, l = s / Math.sqrt(a + 1e-12);
			for (let i = 0; i < r; i++) this.data[o + i] += scratchBuffer[i] * l;
		}
		finish() {
			let t = this.data, r = 0;
			for (let a = 0; a < t.length; a++) r += t[a] * t[a];
			let s = 1 / Math.sqrt(r + 1e-12);
			for (let a = 0; a < t.length; a++) t[a] *= s;
			return t;
		}
	}, ambienceRecipes = {
		coastWind: [1580, (e) => {
			e.air(0, 1550, 514, 824, .7, 445, .69);
			e.air(184, 1360, 1150, 608, .34, 522, .66);
			e.air(10, 1395, 329, 257, .26, 375, .57);
		}],
		railWind: [1440, (e) => {
			e.air(0, 1395, 399, 231, .59, 324, .61, 13);
			e.air(89, 1301, 940, 373, .43, 421, .53);
			for (let t = 0; t < 4; t++) e.air(140 + t * 212, 208, 765, 312, .16, 28, .49);
		}],
		highWind: [1690, (e) => {
			e.air(0, 1645, 624, 326, .57, 532, .36);
			e.air(348, 1291, 817, 1190, .29, 405, .44);
			e.air(63, 1507, 376, 558, .42, 367, .35);
		}],
		rifle: [151, (e) => {
			e.grain("old_rifle", 0, 1, 1, .018);
			e.air(1, 42, 2200, 1070, .28, 3, .62);
			e.tone(4, 46, 743, 294, .145, 4, .08);
		}],
		scatter: [264, (e) => {
			e.grain("old_scatter", 0, 1, 1, .017);
			e.flick(0, .12, 31);
			e.air(2, 62, 2070, 827, .42, 5, .52);
			e.air(11, 59, 1880, 944, .29, 5, .48);
		}],
		gatling: [108, (e) => {
			e.grain("old_gatling", 0, 1, 1, .018);
			e.air(1, 33, 1670, 770, .31, 3, .58);
		}],
		rail: [298, (e) => {
			e.grain("old_rail", 0, 1, 1, .017);
			e.flick(1, .22, 28);
			e.air(4, 74, 1850, 650, .42, 5, .5);
			e.tone(6, 59, 837, 288, .165, 5, .11);
		}],
		arc: [163, (e) => {
			e.grain("old_arc", 0, 1, 1, .018);
			e.air(0, 48, 2185, 904, .32, 4, .55);
		}],
		nova: [392, (e) => {
			e.flick(3, .075, 52);
			e.air(3, 139, 2410, 850, .43, 23, .51);
			e.grain("jet", 1, .43, 1.14);
			e.grain("steam", 4, .48, 1.14);
			e.air(0, 159, 854, 1530, .36, 17, .54);
			e.air(1, 266, 869, 319, .57, 47, .48);
			e.air(3, 279, 1635, 496, .63, 42, .48);
			e.air(12, 348, 1421, 287, .45, 79, .43);
			e.air(39, 351, 593, 243, .38, 88, .65);
		}],
		prism: [187, (e) => {
			e.grain("old_prism", 0, 1, 1, .018);
			e.air(1, 46, 2430, 1310, .38, 3, .5);
			e.air(12, 52, 1780, 805, .21, 5, .55);
		}],
		seeker: [208, (e) => {
			e.grain("old_seeker", 0, 1, 1, .018);
			e.air(2, 72, 1880, 1082, .37, 6, .46);
		}],
		glacier: [219, (e) => {
			e.grain("old_glacier", 0, 1, 1, .018);
			e.flick(0, .18);
			e.air(3, 63, 2460, 1351, .33, 6, .5);
		}],
		fire: [215, (e) => {
			e.air(0, 194, 576, 207, .78, 32, .74, 24);
			e.air(4, 211, 1223, 224, .56, 40, .69);
			e.tone(1, 137, 264, 105, .41, 20, .51, 29);
		}],
		ice: [202, (e) => {
			e.air(0, 197, 1682, 821, .61, 23, .37);
			e.air(5, 191, 992, 634, .55, 26, .24);
			e.tone(4, 129, 777, 473, .37, 17, .17);
		}],
		spark: [123, (e) => {
			for (let t of [
				0,
				32,
				66
			]) e.tone(t, 42, 548 + t * 3, 231, .48, 6, .92, 72), e.air(t + 3, 38, 1462, 671, .37, 6, .61);
			e.air(0, 114, 804, 322, .48, 13, .57, 48);
		}],
		split: [142, (e) => {
			e.air(1, 44, 1024, 266, .49, 6, .51);
			e.air(36, 58, 1673, 642, .52, 8, .47);
			e.tone(40, 64, 532, 185, .47, 9, .24);
			e.air(72, 67, 702, 262, .64, 11, .57);
		}],
		through: [152, (e) => {
			e.air(0, 146, 1432, 308, .79, 21, .28);
			e.tone(0, 96, 841, 141, .63, 9, .1);
			e.air(0, 151, 511, 174, .46, 25, .52);
		}],
		core: [164, (e) => {
			e.tone(0, 96, 329, 142, .51, 8, .26);
			e.air(2, 71, 1878, 836, .37, 4, .49);
			e.tone(8, 101, 221, 386, .47, 23, .17);
			e.air(1, 148, 741, 318, .59, 19, .74, 24);
		}],
		flyover: [1056, (e) => {
			e.grain("jet", 54, .51, .78);
			e.grain("steam", 227, .48, .44);
			e.air(0, 604, 290, 852, .46, 103, .79, 41);
			e.tone(0, 502, 153, 315, .35, 95, .84, 41);
			e.air(78, 832, 1578, 292, .78, 126, .58);
			e.air(93, 853, 723, 166, .71, 115, .65, 32);
			e.tone(103, 759, 421, 117, .5, 81, .53, 39);
			e.air(145, 478, 483, 203, .39, 25);
		}],
		sortie: [704, (e) => {
			e.air(0, 538, 735, 174, .74, 112, .54, 54);
			e.tone(6, 603, 546, 147, .63, 91, .76, 48);
			e.air(80, 373, 864, 1278, .31, 79, .86, 51);
			e.air(44, 660, 1550, 320, .52, 66, .78);
		}],
		drones: [164, (e) => {
			e.air(0, 154, 653, 1070, .52, 17, .63, 43);
			e.tone(4, 107, 576, 313, .4, 7, .56, 51);
			e.air(29, 133, 524, 278, .37, 23);
		}],
		wolf: [234, (e) => {
			e.air(0, 143, 620, 1838, .63, 41, .47);
			e.tone(11, 130, 199, 113, .37, 17, .74);
			e.air(55, 44, 1854, 592, .55, 2);
			e.grain("old_hit", 55, .37, .95);
			e.air(60, 108, 610, 236, .52, 4);
			e.air(91, 65, 968, 561, .34, 3);
		}],
		chopper: [340, (e) => {
			e.air(0, 313, 527, 239, .64, 29, .62, 39);
			e.tone(1, 332, 195, 164, .35, 29, .71, 39);
			for (let t of [
				13,
				72,
				131
			]) e.air(t, 37, 1477, 387, .37, 1);
		}],
		titan: [373, (e) => {
			e.flick(1, .42, 34);
			e.grain("old_hit", 1, .47, .83);
			e.air(0, 69, 1236, 479, .62, 3);
			e.tone(2, 136, 266, 86, .63, 4, .81);
			e.air(28, 215, 758, 189, .56, 7, .62, 25);
			e.tone(14, 113, 234, 108, .53, 6, .18);
			e.air(59, 144, 1290, 448, .44, 5);
		}],
		warden: [282, (e) => {
			e.air(0, 242, 1875, 680, .66, 31, .54);
			e.tone(2, 126, 264, 359, .46, 22, .18);
			e.tone(24, 204, 530, 487, .34, 20, .27);
			e.air(36, 243, 696, 314, .53, 31, .51, 28);
		}],
		dragon: [461, (e) => {
			e.air(0, 322, 524, 880, .46, 41, .69, 34);
			e.flick(13, .31, 38);
			e.air(21, 440, 1497, 289, .79, 83, .63);
			e.tone(5, 219, 238, 113, .36, 26, .67, 31);
			for (let t of [
				14,
				57,
				86,
				133
			]) e.air(t, 29, 1431, 773, .13, 2);
		}],
		wisp: [292, (e) => {
			for (let t = 0; t < 3; t++) e.tone(46 * t, 176, 283 + t * 84, 392 + t * 102, .49, 12, .28), e.air(46 * t, 142, 378 + t * 118, 877, .29, 18, .57);
			e.air(6, 214, 1247, 361, .51, 12);
		}],
		disc: [147, (e) => {
			e.air(0, 147, 1794, 611, .68, 21, .39, 23);
			e.tone(3, 123, 431, 278, .44, 12, .41, 26);
		}],
		slip: [170, (e) => {
			e.air(0, 161, 1109, 2358, .65, 49, .42);
			e.air(8, 150, 1772, 902, .52, 63, .64);
		}],
		evade: [317, (e) => {
			e.air(0, 172, 962, 2030, .58, 44, .4);
			e.air(9, 174, 893, 1912, .57, 56, .67);
			e.air(74, 234, 525, 1422, .53, 51, .54);
			e.tone(74, 237, 678, 976, .24, 43, .09);
		}],
		latch: [128, (e) => {
			e.air(0, 94, 953, 344, .63, 5, .68);
			e.tone(8, 119, 316, 429, .47, 9, .25);
		}],
		stepUp: [462, (e) => e.grain("old_gate", 0, 1)],
		unlock: [279, (e) => {
			e.air(0, 69, 1218, 456, .52, 4, .78);
			e.air(16, 86, 977, 281, .44, 4, .63);
			e.tone(31, 165, 263, 414, .49, 17, .22);
			e.air(47, 224, 594, 1310, .58, 57, .55);
		}],
		install: [261, (e) => {
			e.air(0, 71, 1013, 391, .38, 4);
			e.air(9, 224, 473, 1423, .46, 42, .46);
			e.tone(12, 136, 231, 342, .53, 11, .14);
			e.tone(54, 203, 391, 533, .55, 13, .09);
		}],
		promote: [420, (e) => e.grain("old_rank", 0, 1)],
		evolve: [740, (e) => e.grain("old_growth", 0, 1)],
		recover: [264, (e) => {
			e.air(0, 248, 423, 819, .44, 44, .66);
			e.tone(0, 167, 232, 343, .41, 17, .09);
			e.tone(57, 195, 386, 491, .41, 23, .08);
		}],
		collect: [207, (e) => {
			e.air(1, 149, 564, 1154, .37, 22, .64);
			e.tone(0, 123, 335, 471, .61, 13, .06);
			e.tone(42, 158, 525, 648, .5, 15, .1);
		}],
		ready: [520, (e) => e.grain("old_charge", 0, 1)],
		surplus: [270, (e) => {
			e.air(0, 253, 351, 1163, .73, 77, .45);
			e.tone(8, 211, 208, 361, .42, 46, .13);
		}],
		chest: [387, (e) => {
			e.air(0, 55, 1312, 731, .44, 4);
			e.air(18, 213, 474, 1306, .57, 47, .52);
			e.tone(26, 201, 288, 396, .58, 17, .11);
			e.tone(105, 269, 534, 587, .61, 21, .07);
		}],
		arrival: [621, (e) => {
			e.air(0, 367, 807, 227, .65, 37, .65, 17);
			e.tone(2, 251, 297, 127, .48, 19, .31);
			e.air(48, 393, 722, 219, .39, 54, .63);
			e.tone(68, 388, 327, 136, .49, 57, .21);
		}],
		victory: [792, (e) => {
			e.grain("old_frag", 2, .61, .94);
			e.flick(0, .24, 32);
			e.air(0, 94, 1466, 528, .48, 6, .67);
			e.tone(4, 121, 312, 117, .47, 8, .32);
			e.air(13, 313, 997, 327, .47, 21, .56);
			e.air(128, 602, 374, 1341, .53, 162, .57);
			e.tone(172, 395, 201, 249, .39, 23, .1);
			e.tone(237, 495, 339, 371, .43, 19, .12);
			e.tone(293, 486, 478, 496, .36, 25, .11);
		}],
		danger: [311, (e) => {
			e.tone(0, 167, 329, 318, .66, 9, .19);
			e.tone(121, 188, 246, 241, .71, 9, .2);
			e.air(0, 245, 473, 180, .36, 21, .77);
		}],
		fatal: [418, (e) => {
			for (let t of [
				0,
				111,
				222
			]) e.tone(t, 138, t === 222 ? 329.63 : 440, t === 222 ? 329.63 : 440, .59, 9, .14), e.air(t, 160, 513, 156, .38, 9);
			e.tone(177, 235, 162, 94, .47, 16, .36);
		}],
		meteor: [440, (e) => {
			e.air(0, 424, 1342, 185, .7, 241, .51);
			e.tone(1, 429, 354, 72, .67, 195, .68);
			e.air(38, 401, 480, 126, .83, 229, .81, 27);
		}],
		arrows: [300, (e) => {
			for (let t = 0; t < 3; t++) {
				let r = t * 54;
				e.air(r, 181, 2020 - t * 312, 331, .54, 40, .43);
				e.tone(r + 4, 103, 756 - t * 96, 266, .26, 24, .17);
			}
		}],
		surge: [357, (e) => {
			e.air(0, 336, 199, 684, .87, 151, .7);
			e.tone(12, 337, 104, 214, .52, 120, .66, 28);
			e.air(40, 313, 623, 175, .52, 188, .61);
		}],
		frost: [350, (e) => {
			e.tone(0, 344, 541, 394, .53, 123, .19);
			e.tone(14, 323, 806, 593, .31, 146, .27);
			e.air(0, 328, 1543, 1096, .8, 136, .51, 24);
		}],
		thunder: [305, (e) => {
			e.air(0, 214, 980, 1732, .54, 89, .64, 69);
			for (let t of [
				38,
				92,
				157,
				201
			]) e.air(t, 37, 2013, 286, .36, 2);
			e.tone(92, 212, 294, 125, .69, 49, .93, 38);
		}],
		sweep: [318, (e) => {
			e.air(0, 303, 384, 2126, .65, 119, .46);
			e.air(22, 281, 1723, 248, .64, 132, .65);
			e.tone(0, 314, 214, 510, .47, 93, .27);
		}],
		impact: [341, (e) => {
			e.air(0, 287, 756, 257, .67, 156, .63, 26);
			e.flick(157, .33, 39);
			e.tone(0, 317, 262, 135, .57, 171, .37);
			e.air(88, 243, 798, 277, .55, 103);
		}],
		incoming: [178, (e) => {
			e.air(0, 159, 519, 1270, .52, 22, .63);
			e.tone(1, 166, 354, 231, .59, 19, .29);
		}],
		kick: [237, (e) => {
			e.tone(0, 212, 113, 58, .86, 5);
			e.tone(0, 226, 181, 124, .36, 6);
			e.air(1, 78, 414, 166, .24, 4);
		}],
		rim: [149, (e) => {
			e.air(1, 147, 941, 426, .55, 7);
			e.air(8, 118, 1644, 821, .44, 9);
		}],
		tick: [51, (e) => {
			e.air(0, 49, 2022, 863, .51, 5, .82);
		}]
	};
	function renderAmbience(e, t = 0) {
		let [r, s] = ambienceRecipes[e], a = new PcmBuilder(r, t, !!weaponAudioProfiles[e] || slotCatalog.ammo.some((o) => o.id === e));
		return s(a), a.finish();
	}
	function applyStereoWidener(e, t, r) {
		if (e.numberOfChannels !== 2) return;
		let s = e.getChannelData(0), a = e.getChannelData(1), o = e.length, l = r % 4 * 13, i = 307 + l, m = 503 - l, f = 811 + l, h = 1279 - l;
		for (let u = 0; u < o; u++) {
			let w = Math.min(1, (o - u) / 650), c = u > i ? s[u - i] : 0, g = u > m ? a[u - m] : 0, d = u > f ? s[u - f] : 0, b = u > h ? a[u - h] : 0, k = (.68 * c - .47 * g + .41 * d - .31 * b) * t * w, _ = s[u];
			s[u] = _ + k;
			a[u] = _ + (.79 * g - .53 * d - .27 * c + .35 * b) * t * w;
		}
	}
	function pcmToAudioBuffer(e, t, r, s = false, a = false) {
		let o = r === "sortie" || r === "flyover", l = r === "prism", i = o || l || r === "scatter", m = e.createBuffer(i || a ? 2 : 1, t.length, sampleRate), f = m.getChannelData(0), h = m.numberOfChannels === 2 ? m.getChannelData(1) : undefined, u = 0;
		for (let c = 0; c < t.length; c++) u += t[c] * t[c];
		let w = .02 * Math.sqrt(sampleRate / Math.max(1e-12, u));
		for (let c = 0; c < t.length; c++) {
			let g = t[c] * w;
			f[c] = g / Math.sqrt(1 + (a ? 8 : 1.6) * g * g);
		}
		if (a && h && applyStereoWidener(m, t.length < 5e3 ? .12 : .17, t.length % 7), h && i) for (let c = t.length - 1; c >= 0; c--) {
			let g = f[c], d = o ? g * (s ? -.38 : .38) * (1 - 2 * Math.min(1, c / (samplesPerMs * 514))) : c > samplesPerMs * 4 ? f[c - samplesPerMs * 4] * (l ? .37 * sineTable[sineTableSize / 4 + Math.min(1, c / (samplesPerMs * 71)) * sineTableSize * .5 & sineTableMask] : .29) : 0;
			f[c] = g + d;
			h[c] = (a ? h[c] : g) - d;
		}
		return m;
	}
	function renderWeaponBuffer(e, t, r = false) {
		return pcmToAudioBuffer(e, renderAmbience(t), t, r);
	}
	function airSwell(e, t, r, s, a = 1, o = 0) {
		let l = t * .27;
		e.air(0, t, r * .65 + 1460, s * .66 + 1250, a * .45, l * .72, .43, o);
		e.air(6, t - 8, r * .82 + 940, s * .72 + 770, a * .27, l, .61);
		e.air(11, t - 15, r * .55 + 1750, s * .4 + 2020, a * .38, l * 1.15, .29);
	}
	function toneGlide(e, t, r, s, a, o = .985) {
		let l = s * [
			1,
			1.046,
			.963,
			1.015
		][e.variant % 4], i = 1 + (o - 1) * .78;
		e.tone(t, r, l * 1.14, l * i, .38 * a, r * .2, .064);
		e.air(t + 2, r - 5, l * 1.62, l * i * 1.34, .6 * a, r * .3, .25);
		e.air(t + 5, r - 7, l * 1.86, l * 1.76, .5 * a, r * .22, .18);
	}
	function sparkleArpeggio(e, t, r) {
		for (let s = 0; s < 7; s++) {
			let a = 1267 + (s * 317 + e.variant * 113) % 819, o = t + s * 9;
			e.air(o, 78 + s * 5, a * 1.2, a * .89, .21 * r, 16 + s, .19);
			e.tone(o + 3, 78 + s * 4, a, a * (s % 2 ? .88 : 1.067), r * (.102 - s * .01), 18 + s, .024);
		}
	}
	function cueBright(e) {
		airSwell(e, 244, 1230, 1930, .84);
		toneGlide(e, 4, 215, 854, .71, 1.48);
		e.tone(11, 212, 744, 974, .28, 52, .04);
		e.air(15, 226, 1276, 2276, .37, 51, .22);
	}
	function cueDark(e) {
		airSwell(e, 229, 1666, 731, .82, 27);
		toneGlide(e, 2, 229, 679, .69, .65);
		e.air(13, 201, 1457, 541, .54, 52, .37, 31);
		e.tone(11, 186, 903, 633, .27, 41, .08, 33);
	}
