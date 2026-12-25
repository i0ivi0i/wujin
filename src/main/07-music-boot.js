	/* ===== 模块 main/07-music-boot.js：音乐曲目、音效映射、启动入口 ===== */
	var items58 = [
		0,
		2,
		4,
		5,
		7,
		9,
		11
	], scaleNotes = [
		0,
		2,
		3,
		5,
		7,
		8,
		10
	], items59 = [
		0,
		2,
		3,
		5,
		7,
		9,
		10
	], items60 = [
		0,
		2,
		4,
		5,
		7,
		9,
		10
	];
	function makeTrack(track, track2, track3, track4, track5, track6, track7, track8, track9) {
		return {
			key: track,
			bpm: track2,
			scale: track3,
			lead: track4,
			reply: track5,
			groove: track6,
			roots: track7,
			verse: track8.split(" "),
			chorus: track9.split(" ")
		};
	}
	var items61 = [
		[
			"0,8,11",
			"4,12",
			"0,2,6,7,10,14",
			"2,6,11,14"
		],
		[
			"0,3,8,11",
			"6,12",
			"0,3,6,8,11,14",
			"3,7,11,15"
		],
		[
			"0,7,10",
			"8",
			"0,6,10",
			"2,5,8,10,13"
		],
		[
			"0,4,8,12",
			"4,12",
			"2,6,9,12,14",
			"0,3,6,10,13"
		],
		[
			"0,6,9",
			"4,12",
			"0,5,9,12",
			"3,6,11,15"
		],
		[
			"0,3,6,10,14",
			"4,12",
			"0,3,6,8,10,14",
			"2,5,7,11,13,15"
		],
		[
			"0,8,11",
			"4,10,12",
			"0,4,7,11,13",
			"1,4,7,9,12,15"
		],
		[
			"0,5,8,14",
			"8",
			"0,2,5,8,11,14",
			"3,6,10,13"
		]
	].map((item) => item.map((item) => item.split(",").reduce((accumulator, item) => accumulator | 1 << Number(item), 0))), items62 = [
		makeTrack(62, 116, items58, "keys", "wire", 0, "04533014", "4-.207-- 6-42..1. 2.4-5--7 4---..23", "9--87.4. 6-4-2.34 5-.420.1 3-21.4--"),
		makeTrack(57, 124, items59, "pluck", "brass", 1, "03650346", "0.2.3-40 .32-..0. 6-4.032. 1--.4-..", "7.69-7.4 5--3.2.0 4.7-6.42 3---.2.1"),
		makeTrack(64, 132, scaleNotes, "glass", "strings", 2, "05260356", "7---.49- 5--.2... ..421-0- 6----.45", "9--b..97 8---.4.6 7-.452-- .12-4---"),
		makeTrack(61, 110, items59, "wire", "keys", 3, "06350316", ".24-..64 3.2..0.1 .53-4-2. 0--.12.4", ".7.649-- 6-.42.34 .53.72-1 0-.2.6--"),
		makeTrack(60, 101, items58, "reed", "pluck", 4, "31540354", "2---4.57 .9--.87. 5.42.1-- 4---...1", "5-7-9--8 7.4-..21 4--.5.42 1----..0"),
		makeTrack(59, 139, scaleNotes, "brass", "wire", 7, "05063254", "0-04.6.4 5..32-0. .24-2.4. 6--1.4..", "7.74.9.7 5-3.2-.. 3.57.a-9 8--.6.4-"),
		makeTrack(62, 106, items59, "pluck", "glass", 4, "03623460", ".024-..3 2--.4.65 6.4-2.31 0---..60", "74-6.9-7 5.43--2. .3.624-1 2---..4."),
		makeTrack(60, 112, scaleNotes, "strings", "glass", 2, "30562540", "5---.32- 4--..6-7 9--7..8- 6----...", "a---9.76 7-4.2-.. 6.42.34- 2---.1-0"),
		makeTrack(58, 130, items59, "strings", "wire", 6, "02650364", "0.43.2.0 2-4-7-.. 6-43.2-1 3--.40..", "7-.42.67 9--.7-42 63.47.a- 8--14-.."),
		makeTrack(61, 144, scaleNotes, "wire", "glass", 5, "05643265", "0.4.7-.4 5-3.2.0. .2-46--7 4--.101.", "9.7.46-7 5-47.a-9 6--47.86 5-324---"),
		makeTrack(63, 127, items60, "glass", "reed", 6, "06234530", "4-6.7.9- .876.4.. 2.4-3-6. 5-32..4-", "9--4.7.b a-6-4.21 2-.479-7 3-56.7--"),
		makeTrack(57, 128, scaleNotes, "pluck", "wire", 5, "06050326", "0.02.4.7 6.4..0.1 2.24.6.4 5--.3.21", "7.79.4.6 7-47.9.. 3.5-7-.6 4-1.2.4."),
		makeTrack(60, 136, items58, "strings", "glass", 6, "50432543", ".7-45-2. 4.72.4.5 9--7.4-2 3-54..2.", "9-4.78.9 b-97.4.. 5.3-42.1 4--.7---"),
		makeTrack(62, 146, scaleNotes, "brass", "strings", 7, "03560564", "0--4.2-0 3--.4.57 5-2..04- 6--.1.2.", "7.0.4-79 a--.7-4. 52.07-64 .1.34---")
	];
	function chosenHelper46(numericValue, entry) {
		return numericValue >= 6 && numericValue <= 8 ? numericValue + 5 : entry;
	}
	var dataObject22 = {
		road: 0,
		push: 5,
		boost: 9,
		boss: 22,
		final: 32
	}, items63 = [
		"snare",
		"tom",
		"rim",
		"clap",
		"rim",
		"tom",
		"rim",
		"hat",
		"snare",
		"clap",
		"hat",
		"snare",
		"clap",
		"tom"
	], items64 = [
		0,
		0,
		4,
		7,
		0,
		4,
		2,
		4
	], items65 = [
		0,
		2,
		4,
		7,
		9,
		7,
		4,
		2
	], items66 = [
		7,
		4,
		2,
		0,
		4,
		2,
		0,
		2
	], dataObject23 = {
		road: 1,
		push: .95,
		boost: .92,
		boss: .88,
		final: .84
	}, items67 = [
		1,
		.86,
		.91,
		.82,
		.94,
		.85,
		.98,
		.84
	];
	function textHelper2(timeValue) {
		if (timeValue.boss) return timeValue.half ? "final" : "boss";
		if (timeValue.overdrive > 0) return "boost";
		if (timeValue.rail?.boarding && timeValue.rail.deck < 1 || timeValue.incident || timeValue.warning || timeValue.route && timeValue.t > timeValue.route.bossAt - 7) return "push";
		let constantValue = 0;
		for (let item of timeValue.enemies || []) if (item && item.hp > 0 && item.d > 0 && item.d < 22 && (item.elite || ++constantValue >= 6)) return "push";
		return "road";
	}
	var GameClass32 = class {
		constructor(entry, state) {
			this.a = entry;
			this.kit = new Map();
			this.voices = new Set();
			this.riseAt = -1;
			this.rising = 0;
			this.roomBeat = 0;
			this.roomRoot = 0;
			this.previousLine = false;
			this.introUntil = -1;
			this.fightBar = -1;
			this.fightLine = false;
			this.bossRhythm = 0;
			this.resting = false;
			this.step = 0;
			this.next = 0;
			this.round = 0;
			this.sheet = -1;
			this.bpm = 0;
			this.cue = "road";
			this.until = 0;
			this.duck = 0;
			this.mix = -1;
			this.rhythm = 1;
			this.started = false;
			this.lastFocus = -1;
			this.base = 0;
			this.ended = (event) => this.voices.delete(event.target);
			this.bus = entry.createGain();
			window.__erParam(this.bus.gain).value = 0;
			this.focus = entry.createGain();
			window.__erParam(this.focus.gain).value = 1;
			this.layer = entry.createGain();
			this.layer.connect(this.bus);
			this.bus.connect(this.focus);
			this.focus.connect(state);
		}
		get holding() {
			return this.resting;
		}
		sample(sample) {
			let sampleState = this.kit.get(sample);
			if (sampleState) return sampleState;
			let sparkleArpeggioResult = sparkleArpeggio(this.a, sample);
			return sparkleArpeggioResult && this.kit.set(sample, sparkleArpeggioResult), sparkleArpeggioResult;
		}
		voice(voice, voice2, voice3, voice4, voice5) {
			let playInstrumentResult = AudioLayer.playInstrument(voice, voice2, voice3, voice4, voice5, this.layer, this.rhythm);
			playInstrumentResult && (playInstrumentResult.onended = this.ended, this.voices.add(playInstrumentResult));
		}
		level(level) {
			if (this.mix === level) return;
			this.mix = level;
			let currentTime = this.a.currentTime, gain = this.bus.gain;
			window.__erParam(gain).cancelScheduledValues(currentTime);
			window.__erParam(gain).setValueAtTime(gain.value, currentTime);
			window.__erParam(gain).linearRampToValueAtTime(level, currentTime + .04);
		}
		stop(stop = false) {
			for (let voice of this.voices) voice.stop(this.a.currentTime);
			this.voices.clear();
			(stop || this.resting) && (this.round = this.step = 0, this.rhythm = 1);
			window.__erParam(this.layer.gain).cancelScheduledValues(this.a.currentTime);
			window.__erParam(this.layer.gain).setValueAtTime(1, this.a.currentTime);
			this.resting = false;
			this.fightBar = this.introUntil = this.riseAt = -1;
			this.next = 0;
			this.until = this.duck = 0;
			this.started = false;
			this.lastFocus = -1;
		}
		dissolve(dissolve) {
			let currentTime = this.a.currentTime, gain = this.layer.gain, dissolveChosenValue = this.riseAt < 0 ? 1 : Math.min(1, (currentTime - this.riseAt) / this.rising), dissolveChosenValue2 = dissolveChosenValue < .49 ? .7 * dissolveChosenValue / .49 : .7 + .3 * (dissolveChosenValue - .49) / .51;
			window.__erParam(gain).cancelScheduledValues(currentTime);
			window.__erParam(gain).setValueAtTime(dissolveChosenValue2, currentTime);
			window.__erParam(gain).linearRampToValueAtTime(0, currentTime + dissolve);
			this.riseAt = currentTime;
			this.rising = dissolve;
			this.layer = this.a.createGain();
			window.__erParam(this.layer.gain).setValueAtTime(0, currentTime);
			window.__erParam(this.layer.gain).linearRampToValueAtTime(.7, currentTime + dissolve * .49);
			window.__erParam(this.layer.gain).linearRampToValueAtTime(1, currentTime + dissolve);
			this.layer.connect(this.bus);
		}
		breathe(breathe) {
			let currentTime = this.a.currentTime;
			if (!this.resting) {
				this.round = breathe.round;
				this.sheet = chosenHelper46(breathe.round, breathe.info?.zone ?? 0);
				let breatheComputedValue = Math.floor((breathe.round - 1) / 10);
				this.roomRoot = (Math.floor(Math.max(0, this.step - 1) / 16) + breatheComputedValue % 2 * 4) % 8;
				this.resting = true;
				this.started = true;
				this.next = currentTime + .008;
				this.roomBeat = 0;
				this.dissolve(.72);
				this.lastFocus = -1;
				this.duck = 0;
				let gain = this.focus.gain;
				window.__erParam(gain).cancelScheduledValues(currentTime);
				window.__erParam(gain).setValueAtTime(gain.value, currentTime);
				window.__erParam(gain).linearRampToValueAtTime(1, currentTime + .34);
			}
			this.next < currentTime - .21 && (this.next = currentTime + .012);
			let breatheItem = items62[this.sheet], breatheComputedValue = Math.floor((this.round - 1) / 10), breatheTotal = breatheItem.key + [
				0,
				2,
				-2,
				3,
				-1
			][breatheComputedValue % 5], breatheHandler = (breathe) => breatheTotal + breatheItem.scale[breathe % 7] + 12 * Math.floor(breathe / 7), breatheRatio = 60 / (breatheItem.bpm * .72);
			for (; this.next < currentTime + .33;) {
				let breatheComputedValue = Math.max(currentTime + .003, this.next), counterValue = this.roomBeat++, breatheRemainder = counterValue % 4, breatheComputedValue2 = Math.floor(counterValue / 4), NumberResult = Number(breatheItem.roots[(this.roomRoot + Math.floor(breatheComputedValue2 / 2)) % 8]);
				if (breatheRemainder % 2 === 0) {
					let breatheChosenValue = breatheRemainder === 0 ? [NumberResult, NumberResult + 4] : [NumberResult + 2, NumberResult + 7];
					for (let [entryPair, entryPair2] of breatheChosenValue.entries()) {
						let breatheValue = breatheHandler(entryPair2);
						for (; breatheValue > 63;) breatheValue -= 12;
						this.voice(entryPair ? "strings" : "pad", breatheComputedValue + .037 * entryPair, breatheValue, entryPair ? .0088 : .0148, breatheRatio * 3.38);
					}
				}
				if (breatheRemainder === 1 || breatheRemainder === 3 && breatheComputedValue2 % 2 === 1) {
					let replaceResult = (this.previousLine ? breatheItem.chorus : breatheItem.verse)[breatheComputedValue2 % 4].replace(/[^0-9ab]/g, "");
					if (replaceResult.length) {
						let point = breatheHandler(parseInt(replaceResult[(breatheComputedValue2 + breatheRemainder) % replaceResult.length], 12));
						point > 76 && (point -= 12);
						this.voice(breatheRemainder === 1 ? breatheItem.lead : "keys", breatheComputedValue, point, .012, breatheRatio * 1.77);
					}
				}
				this.next += breatheRatio;
			}
		}
		tick(tick, tick2 = 0) {
			if (tick.end) {
				this.started && this.release();
				return;
			}
			if (tick.choosing || tick.chest) {
				this.breathe(tick);
				return;
			}
			let currentTime = this.a.currentTime;
			if (this.next > currentTime + .155 && !tick.warning && this.round === tick.round) return;
			this.rhythm += (1 - .29 * tick2 - this.rhythm) * .22;
			let radius = textHelper2(tick), warning = tick.warning;
			this.bossRhythm = tick.boss ? ((tick.info?.boss || 0) + tick.round) % 4 : 0;
			let tickFallbackValue = !!warning && (!tick.boss || warning.ttl < .72 || !!warning.weapon && Math.abs(warning.weapon.age - warning.weapon.arm) < .14);
			this.follow(tick.round, tick.info?.zone ?? 0, radius, tickFallbackValue, tick.route?.pace?.mode === "reward", tick.t || 0);
		}
		release() {
			this.started = this.resting = false;
			this.level(0);
			this.step = this.round = this.next = 0;
		}
		preview(preview, preview2, preview3) {
			this.rhythm = 1;
			this.follow(preview, preview2, preview3 < 4 ? "road" : preview3 < 7 ? "push" : "boss", false, false, 0);
		}
		follow(follow, follow2, follow3, follow4, follow5, follow6) {
			let currentTime = this.a.currentTime, lengthValue = chosenHelper46(follow, follow2);
			(this.resting || this.round !== follow || this.sheet !== lengthValue) && (this.resting ? (this.dissolve(1.28), this.introUntil = currentTime + 1.26, this.resting = false, this.rhythm = 1, this.lastFocus = -1, this.step = 0, this.next = currentTime + .078, this.until = this.duck = 0) : this.stop(true), this.fightBar = -1, this.previousLine = false, this.round = follow, this.sheet = lengthValue, this.base = items62[lengthValue].bpm + Math.floor((follow - 1) / 10) % 3 * 2, this.bpm = this.base, this.cue = follow3, follow6 > 6 && (this.step = Math.floor(follow6 * this.base / 240) * 16));
			this.started = true;
			let followFallbackValue = follow3 === "boss" || follow3 === "final";
			followFallbackValue && this.fightBar < 0 && (this.fightBar = Math.floor(this.step / 16), this.fightLine = this.previousLine);
			follow4 && (this.duck = currentTime + (followFallbackValue ? .12 : .26));
			follow3 !== "road" ? (this.cue = follow3, this.until = currentTime + 1.6) : currentTime >= this.until && (this.cue = "road");
			let followChosenValue = currentTime < this.duck ? followFallbackValue ? .65 : .48 : dataObject23[this.cue];
			if (followChosenValue !== this.lastFocus) {
				let gain = this.focus.gain;
				window.__erParam(gain).cancelScheduledValues(currentTime);
				window.__erParam(gain).setValueAtTime(gain.value, currentTime);
				window.__erParam(gain).linearRampToValueAtTime(followChosenValue, currentTime + (followChosenValue < .6 ? .062 : .35));
				this.lastFocus = followChosenValue;
			}
			for ((!this.next || this.next < currentTime - .07) && (this.next = currentTime + .014); this.next < currentTime + .165;) {
				let followDifference = this.base + dataObject22[this.cue] - (follow5 && this.cue === "road" ? 5 : 0), followChosenValue = followFallbackValue ? 1.67 : .72;
				this.bpm += Math.max(-followChosenValue, Math.min(followChosenValue, followDifference - this.bpm));
				let followRatio = 15 / this.bpm;
				this.arrange(this.step++, Math.max(currentTime + .003, this.next), followRatio, follow5);
				this.next += followRatio;
			}
		}
		arrange(arrange, arrange2, arrange3, arrange4) {
			let arrangeItem = items62[this.sheet], scale = arrangeItem.scale, arrangeComputedValue = Math.floor((this.round - 1) / 10), arrangeTotal = arrangeItem.key + [
				0,
				2,
				-2,
				3,
				-1
			][arrangeComputedValue % 5], arrangeComputedValue2 = Math.floor(arrange / 16), arrangeRemainder = arrange % 16, arrangeRemainder2 = arrangeComputedValue2 % 4, arrangeComputedValue3 = Math.floor(arrangeComputedValue2 / 4), arrangeFallbackValue = this.cue === "boss" || this.cue === "final", arrangeConditionFlag = this.cue !== "road", arrangeFallbackValue2 = this.cue === "boost" || this.cue === "final", arrangeRemainder3 = (arrangeComputedValue3 + arrangeComputedValue * 3) % 8, arrangeFallbackValue3 = !arrangeFallbackValue && !arrangeConditionFlag && (arrangeRemainder3 === 3 || arrangeRemainder3 === 6 || arrange4 && arrangeRemainder2 === 3), arrangeChosenValue = arrangeFallbackValue ? this.fightLine : arrangeRemainder3 === 1 || arrangeRemainder3 === 4 || arrangeRemainder3 === 7;
			this.previousLine = arrangeChosenValue;
			let roots = arrangeItem.roots, NumberResult = Number(roots[(arrangeComputedValue2 + arrangeComputedValue % 2 * 4) % 8]), arrangeHandler = (arrange) => arrangeTotal + scale[arrange % 7] + 12 * Math.floor(arrange / 7), [arrangeItem2, arrangeItem3, arrangeItem4, arrangeItem5] = items61[arrangeItem.groove], arrangeComputedValue4 = 1 << arrangeRemainder, arrangeConditionFlag2 = arrangeRemainder % 4 === 0, arrangeTotal2 = arrange2 + (arrangeItem.groove === 4 && arrangeRemainder % 4 === 2 ? arrange3 * .22 : 0), arrangeDifference = arrangeHandler(NumberResult) - 24, arrangeFallbackValue4 = !arrangeFallbackValue && (this.sheet === 2 || this.sheet === 4 || this.sheet === 7 || this.sheet === 10), arrangeConditionFlag3 = this.sheet === 11, arrangeFallbackValue5 = arrangeFallbackValue || arrangeConditionFlag3 || this.sheet === 3 || this.sheet === 5 || this.sheet === 9 || this.sheet === 13, arrangeChosenValue2 = arrangeFallbackValue && arrangeRemainder2 % 2 === 0 ? "snare" : items63[this.sheet];
			if (arrangeRemainder === 0) {
				let arrangeItems = [
					NumberResult,
					NumberResult + 2,
					NumberResult + 4
				];
				!arrangeFallbackValue && (arrangeRemainder2 === 1 || arrangeRemainder2 === 3) && arrangeItems.push(NumberResult + 6);
				for (let [entryPair, entryPair2] of arrangeItems.entries()) {
					let queueItem = arrangeHandler(entryPair2);
					for (; queueItem > 63;) queueItem -= 12;
					this.voice(arrangeFallbackValue4 && arrangeRemainder2 % 2 ? "strings" : "pad", arrangeTotal2 + entryPair * .014, queueItem, (arrangeFallbackValue4 ? .021 : arrangeFallbackValue3 ? .024 : .018) * (entryPair === 3 ? .6 : 1), arrange3 * 17.4);
				}
			}
			let arrangeConditionFlag4 = arrangeTotal2 < this.introUntil;
			if (arrangeFallbackValue) {
				let arrangeDifference = arrangeHandler(NumberResult + [
					0,
					4,
					2,
					4
				][Math.floor(arrangeRemainder / 4)]) - 12;
				(arrangeRemainder % 4 === 2 || arrangeFallbackValue2 && arrangeRemainder % 4 === 1) && this.voice("pluck", arrangeTotal2 + .005, arrangeDifference, arrangeFallbackValue2 ? .033 : .029, arrange3 * 1.61);
				(arrangeRemainder === 3 + this.bossRhythm || arrangeRemainder === 14 || arrangeFallbackValue2 && arrangeRemainder === 11) && this.voice(this.bossRhythm === 2 ? "rim" : "tom", arrangeTotal2 + .01, 0, .043, .19);
				arrangeConditionFlag2 && arrangeRemainder !== 0 && this.voice("strings", arrangeTotal2, arrangeHandler(NumberResult + 2) - 12, .025, arrange3 * 2.61);
				arrangeRemainder === 15 && arrangeRemainder2 % 2 === 1 && this.voice("snare", arrangeTotal2, 0, .053, .16);
			}
			!arrangeConditionFlag4 && (!arrangeFallbackValue3 || arrangeRemainder === 0 || arrangeRemainder === 8) && ((arrangeItem2 & arrangeComputedValue4 || arrangeFallbackValue && arrangeRemainder === 8 || arrangeFallbackValue2 && arrangeRemainder === 12) && this.voice("kick", arrangeTotal2, 0, (arrangeConditionFlag2 ? .086 : .066) * (arrangeFallbackValue3 ? .58 : arrangeFallbackValue4 ? .66 : 1), .31), arrangeItem3 & arrangeComputedValue4 && !arrangeFallbackValue3 && (!arrangeFallbackValue4 || arrangeConditionFlag || arrangeRemainder2 === 1 || arrangeRemainder2 === 3) && this.voice(arrangeChosenValue2, arrangeTotal2 + .006, 0, (arrangeConditionFlag ? .068 : .054) * (arrangeChosenValue2 === "rim" ? .55 : arrangeChosenValue2 === "tom" ? .91 : 1), .32), arrangeConditionFlag3 && arrangeRemainder % 4 === 3 && this.voice("rim", arrangeTotal2, 0, arrangeRemainder % 8 === 7 ? .032 : .021, .085), arrangeFallbackValue && arrangeRemainder === 6 && this.voice("tom", arrangeTotal2, 0, .056, .25), !arrangeFallbackValue3 && (!arrangeFallbackValue4 || arrangeConditionFlag || arrangeRemainder === 6 || arrangeRemainder === 14) && (arrangeRemainder % 4 === 2 || arrangeConditionFlag && arrangeConditionFlag2 || arrangeFallbackValue2 && arrangeRemainder % 4 === 3) && this.voice("hat", arrangeTotal2 + .004, 0, (arrangeRemainder % 4 === 2 ? .056 : .032) * items67[(arrangeRemainder + arrangeRemainder2) % 8], .12));
			arrangeRemainder2 === 3 && (arrangeRemainder === 14 || arrangeFallbackValue2 && arrangeRemainder === 15) && !arrangeFallbackValue3 && this.voice("tom", arrangeTotal2, 0, arrangeConditionFlag ? .056 : .034, .24);
			let arrangeFallbackValue6 = arrangeItem4 & arrangeComputedValue4 && !arrangeFallbackValue3 && (!arrangeFallbackValue4 || arrangeConditionFlag || arrangeRemainder === 0 || arrangeRemainder >= 6 && arrangeRemainder <= 10);
			if (!arrangeConditionFlag4 && (arrangeFallbackValue6 || arrangeFallbackValue3 && (arrangeRemainder === 0 || arrangeRemainder === 9) || arrangeFallbackValue && arrangeConditionFlag2)) {
				let arrangeChosenValue = arrangeRemainder === 0 || arrangeRemainder === 8 ? 0 : items64[(arrangeRemainder + arrangeComputedValue2 + arrangeComputedValue) % 8], arrangeChosenValue2 = arrangeChosenValue === 0 ? arrangeDifference : arrangeHandler(NumberResult + arrangeChosenValue) - 24;
				this.voice(arrangeFallbackValue5 ? "drive" : "bass", arrangeTotal2, Math.min(61, arrangeChosenValue2), (arrangeConditionFlag2 ? .064 : .05) * (arrangeFallbackValue4 ? .76 : 1), arrange3 * (arrangeFallbackValue3 ? 6.8 : arrangeFallbackValue4 ? 3.97 : arrangeConditionFlag2 ? 2.32 : 1.61));
			}
			let arrangeChosenValue3 = (arrangeComputedValue3 + arrangeComputedValue) % 2 === 0 ? arrangeItem.reply : arrangeItem.lead;
			if (arrangeItem5 & arrangeComputedValue4 && (arrangeConditionFlag || arrangeFallbackValue3 || arrangeRemainder3 === 2 || arrangeRemainder3 === 5 || arrangeRemainder2 === 3)) {
				let arrangeChosenValue = (arrangeComputedValue3 + arrangeComputedValue) % 2 ? items66 : items65, zCoord = arrangeHandler(NumberResult + arrangeChosenValue[(Math.floor(arrangeRemainder / 2) + arrangeComputedValue2) % 8]);
				zCoord > 79 && (zCoord -= 12);
				this.voice(arrangeChosenValue3, arrangeTotal2, zCoord, arrangeFallbackValue3 ? .034 : arrangeFallbackValue ? .021 : .017, arrange3 * (arrangeFallbackValue3 ? 3 : 1.45));
			}
			if (arrangeFallbackValue && (arrangeRemainder === 0 || arrangeRemainder === 10 || arrangeFallbackValue2 && arrangeRemainder === 6) && this.voice("brass", arrangeTotal2, arrangeHandler(NumberResult + (arrangeRemainder === 0 ? 0 : 4)) - 12, .032, arrange3 * (arrangeRemainder === 0 ? 4.4 : 2.5)), arrangeRemainder % 2 || arrangeFallbackValue3 && arrangeRemainder2 !== 3) return;
			let arrangeRatio = arrangeRemainder / 2, arrangeItem6 = (arrangeChosenValue ? arrangeItem.chorus : arrangeItem.verse)[arrangeRemainder2], arrangeItem62 = arrangeItem6[arrangeRatio];
			if (arrangeItem62 === "-" || arrangeItem62 === ".") return;
			let arrangeNumericValue = 1;
			for (; arrangeItem6[arrangeRatio + arrangeNumericValue] === "-";) arrangeNumericValue++;
			let arrangeChosenValue4 = arrangeChosenValue !== !!(arrangeComputedValue % 2) ? arrangeItem.reply : arrangeItem.lead, arrangeHandlerResult = arrangeHandler(parseInt(arrangeItem62, 12)), arrangeProduct = (arrangeConditionFlag2 ? .047 : .04) * (arrangeFallbackValue ? 1.27 : 1) * (arrangeNumericValue > 1 ? 1.06 : 1);
			this.voice(arrangeChosenValue4, arrangeTotal2, arrangeHandlerResult, arrangeProduct, arrange3 * (2 * arrangeNumericValue + (arrangeFallbackValue4 ? 1.85 : .46)));
			arrangeFallbackValue2 && arrangeConditionFlag2 && this.voice("wire", arrangeTotal2 + .009, arrangeHandlerResult - 12, .018, arrange3 * 2.25);
			!arrangeConditionFlag && arrangeNumericValue >= 2 && arrangeRatio < 6 && this.voice(arrangeChosenValue4, arrangeTotal2 + 3 * arrange3, arrangeHandlerResult, .009, arrange3 * 2.4);
		}
	};
	var sfxCueMap = {
		rock: ["meteor", .38],
		dart: ["arrows", .25],
		shock: ["thunder", .27],
		rush: ["surge", .31],
		beam: ["sweep", .27],
		ice: ["frost", .305],
		heavy: ["impact", .285]
	};
	function helperFunction45(timeValue) {
		if (timeValue.style === 0) return sfxCueMap.rock;
		if (timeValue.style === 1 || timeValue.weather === 2 || timeValue.weather === 6) return sfxCueMap.dart;
		if (timeValue.wind || timeValue.tracking) return sfxCueMap.beam;
		switch (timeValue.style) {
			case 3:
			case 5:
			case 6:
			case 11:
			case 17:
			case 19: return sfxCueMap.rush;
			case 7:
			case 23: return sfxCueMap.ice;
			case 8:
			case 13:
			case 24: return sfxCueMap.shock;
			case 2:
			case 4:
			case 9:
			case 10:
			case 12:
			case 14:
			case 16:
			case 21:
			case 22:
			case 25:
			case 27: return sfxCueMap.beam;
			default: return sfxCueMap.heavy;
		}
	}
	var dataObject24 = {
		gun: "rail",
		troop: "scatter",
		mech: "titan",
		pet: "drones",
		side: "disc",
		support: "surge",
		life: "recover"
	}, dataObject25 = {
		orbit: "drones",
		drill: "through",
		disk: "disc",
		plasma: "fire",
		tesla: "spark"
	}, dataObject26 = {
		guarded: [
			"guarded",
			.83,
			.16
		],
		depleted: [
			"depleted",
			.97,
			.21
		],
		zoneHit: [
			"zoneHit",
			1.22,
			.26
		],
		collision: [
			"collision",
			1.13,
			.23
		],
		barrier: [
			"barrier",
			1.08,
			.22
		],
		energy: [
			"energy",
			1.01,
			.19
		],
		heavy: [
			"heavyHit",
			1.16,
			.26
		],
		pierced: [
			"pierced",
			1.21,
			.28
		],
		revive: [
			"revive",
			1.42,
			.47
		],
		down: [
			"down",
			1.51,
			.76
		],
		penalty: [
			"penalty",
			.52,
			.11
		]
	}, localValue14 = new Set([
		"wolf",
		"chopper",
		"titan",
		"warden",
		"dragon",
		"wisp"
	]), GameClass33 = class {
		constructor(entry) {
			this.settings = entry;
			this.mobile = false;
			this.lastCue = -1;
			this.lastFusion = -1;
			this.lastAccent = -1;
			this.launchRecovery = 0;
			this.activity = 0;
			this.activityAt = 0;
			this.lastKill = -1;
			this.lastFanfare = -5;
			this.killStreak = 0;
			this.protectedUntil = 0;
			this.autoAt = -1;
			this.clips = new Map();
			this.launches = new AudioEngine();
			this.bins = new Map();
			this.playing = new Set();
			this.rewardDeadline = 0;
			this.offhand = false;
			this.draftTimer = 0;
			this.cardUntil = 0;
			this.active = false;
			this.airAt = 0;
			this.side = 1;
			this.lastIntercept = -1;
			this.lastDodge = -1;
			this.lastWing = -2;
			this.wings = -1;
			this.announced = false;
			this.lastAlly = "";
			this.focusUntil = 0;
			this.dangerUntil = 0;
			this.hurtUntil = 0;
			this.lastFire = -1;
			this.lastShotAt = -1;
			this.grain = 0;
			this.series = 73891;
			this.impact = 0;
			this.lastStrike = -1;
			this.lastSkill = -1;
			this.lastAlert = -1;
			this.lastBreak = -1;
			this.lastHurt = -1;
			this.lastHint = -1;
			this.lastPrize = -1;
			this.lastAlarm = -1;
			this.lastFatal = -1;
			this.ended = (event) => {
				this.playing.delete(event.target);
			};
		}
		openPlayback() {
			try {
				let navigator2 = window.navigator;
				if (!/iPhone|iPod|iPad/i.test(navigator2.userAgent) && !(navigator2.platform === "MacIntel" && navigator2.maxTouchPoints > 1)) return;
				let audioSession = navigator2.audioSession;
				audioSession && audioSession.type !== "playback" && (audioSession.type = "playback", this.session = audioSession);
			} catch {}
		}
		releasePlayback() {
			try {
				this.session?.type === "playback" && (this.session.type = "auto");
			} catch {}
			this.session = undefined;
		}
		resetTimers() {
			if (this.focusUntil = this.hurtUntil = this.dangerUntil = 0, this.launchRecovery = this.protectedUntil = this.killStreak = 0, this.autoAt = this.lastKill = -1, this.lastFanfare = -5, this.launchesBus && this.ctx) {
				let gain = this.launchesBus.gain;
				window.__erParam(gain).cancelScheduledValues(this.ctx.currentTime);
				gain.value = 1;
			}
			this.cardUntil = 0;
			this.activity = this.activityAt = 0;
			this.lastFire = this.lastShotAt = this.lastStrike = this.lastSkill = this.lastAlert = this.lastBreak = -1;
			this.lastHurt = this.lastHint = this.lastPrize = this.lastAlarm = this.lastFatal = -1;
			this.airAt = 0;
			this.mark = undefined;
			this.announced = false;
			this.alarmNode = this.attackNode = this.secondary = undefined;
			this.lastCue = this.lastFusion = this.lastAccent = -1;
			this.lastMissile = undefined;
			this.lastIntercept = this.lastDodge = -1;
			this.lastWing = -2;
			this.wings = -1;
			this.lastAlly = "";
		}
		resetContext() {
			let context = this.ctx;
			this.score?.stop(true);
			this.score = undefined;
			this.ctx = undefined;
			this.mix = undefined;
			this.ambience = undefined;
			this.launchesBus = undefined;
			this.shots = this.impacts = undefined;
			this.keys = undefined;
			this.bins.clear();
			this.clips.clear();
			this.launches.clear();
			this.playing.clear();
			this.resetTimers();
			context && context.state !== "closed" && typeof context.close === "function" && context.close().catch(() => {});
		}
		create() {
			let createFallbackValue = window.AudioContext || window.webkitAudioContext;
			if (!createFallbackValue) return;
			this.mobile = fallbackHelper6(window.navigator);
			let createFallbackValue2 = this.ctx = new createFallbackValue(), createMasterChainResult = AudioLayer.createMasterChain(createFallbackValue2, this.settings, this.mobile);
			this.mix = createMasterChainResult.mix, this.ambience = createMasterChainResult.ambience, this.shots = createMasterChainResult.shots, this.impacts = createMasterChainResult.impacts, this.launchesBus = createMasterChainResult.launchesBus;
			this.score = new GameClass32(createFallbackValue2, this.mix);
			AudioLayer.init(createFallbackValue2);
			this.settings.sfx && this.warm(createFallbackValue2);
		}
		warm(warm) {
			AudioLayer.warm();
		}
		get running() {
			return !!this.ctx && (!this.ctx.state || this.ctx.state === "running");
		}
		wake(wake = true) {
			if (!(this.settings.sfx || this.settings.music) || document.hidden) return;
			wake && this.openPlayback();
			this.active = true;
			let wakeFallbackValue = !this.ctx || this.ctx.state === "closed";
			if (wakeFallbackValue) try {
				this.resetContext();
				this.create();
			} catch {
				this.resetContext();
			}
			let context = this.ctx;
			if (!context) {
				this.releasePlayback();
				return;
			}
			if (this.running || (typeof context.resume === "function" ? context.resume() : Promise.resolve()).then(() => {
				this.ctx === context && !this.active && this.silence();
			}).catch(() => {}), wakeFallbackValue || !this.running) {
				AudioLayer.init(context, { preload: true });
			}
		}
		begin(begin = false) {
			this.closeDraft();
			this.score?.holding || this.score?.stop(true);
			this.resetTimers();
			this.wake();
			!begin && this.active && this.settings.sfx && this.sample("tap", .28);
		}
		closeDraft() {
			this.draftTimer && window.clearInterval(this.draftTimer);
			this.draftTimer = 0;
		}
		endScore() {
			this.closeDraft();
			this.score?.release();
		}
		treasure(treasure, treasure2 = true) {
			if (this.closeDraft(), this.wake(), this.settings.music && (this.settings.musicGain ?? .3) > 0 && !document.hidden) {
				let treasureHandler = () => {
					if (!treasure.choosing || document.hidden || !this.active) {
						this.closeDraft();
						return;
					}
					this.running && this.settings.music && (this.score?.level(this.settings.musicGain ?? .3), this.score?.tick(treasure));
				};
				this.draftTimer = window.setInterval(treasureHandler, 116);
				treasureHandler();
			}
			treasure2 && this.active && this.settings.sfx && (this.detail("chest", .81), this.focusUntil = (this.ctx?.currentTime || 0) + .36);
		}
		selectCard(selectCard, selectCard2 = false) {
			if (selectCard2 || this.closeDraft(), this.wake(), !this.settings.sfx || !this.active || !this.ctx) return;
			let lastPick = selectCard.lastPick, selectCardChosenValue = lastPick ? [
				"gun",
				"troop",
				"mech",
				"pet",
				"side",
				"life",
				"support"
			].indexOf(lastPick) : 0;
			this.special(selectCard2 ? "shuffle" : "pick", Math.max(0, selectCardChosenValue), selectCard2 ? .43 : .69);
			selectCard2 || (this.cardUntil = this.ctx.currentTime + .32, this.room(this.ctx.currentTime, .24, .64));
		}
		levels() {
			if (!this.ctx || !this.shots || !this.impacts) return;
			let currentTime = this.ctx.currentTime, levelsChosenValue = this.settings.music ? this.settings.musicGain ?? .3 : 0;
			this.score?.level(levelsChosenValue);
			levelsChosenValue || this.score?.stop();
			this.ambience && (window.__erParam(this.ambience.gain).value = this.settings.sfx ? this.mobile ? .102 : .15 : 0);
			for (let [levelsItem, levelsItem2] of [[this.shots.gain, this.settings.gunGain ?? .75], [this.impacts.gain, this.settings.hitGain ?? .85]]) window.__erParam(levelsItem).cancelScheduledValues(currentTime), window.__erParam(levelsItem).setValueAtTime(levelsItem.value, currentTime), window.__erParam(levelsItem).linearRampToValueAtTime(levelsItem2, currentTime + .018);
		}
		previewMusic(previewMusic, previewMusic2, previewMusic3) {
			!this.settings.music || !this.settings.musicGain || !this.ctx || !this.running || (this.score?.level(this.settings.musicGain), this.score?.preview(previewMusic, previewMusic2, previewMusic3));
		}
		audition(audition) {
			if (!(this.settings.music || this.settings.sfx) || (this.releasePlayback(), this.resetContext(), this.wake(), !this.ctx)) return;
			if (!audition || !this.settings.sfx) {
				this.theme([
					440,
					554.37,
					659.25
				], .14, .084);
				return;
			}
			let context = this.ctx, auditionTotal2 = context.currentTime + .033, reload = audition.reload, auditionComputedValue = Math.max(2, Math.min(18, Math.ceil(.715 / reload))), alphaValue = audition.load.gun, fireLevelResult = this.fireLevel(reload, alphaValue), auditionItems = [
				"soft",
				"armor",
				"break",
				"rotor",
				"buckle"
			];
			for (let auditionNumericValue = 0; auditionNumericValue < auditionComputedValue * 2; auditionNumericValue++) {
				let auditionTotal = auditionTotal2 + Math.floor(auditionNumericValue / auditionComputedValue) * 1.18 + auditionNumericValue % auditionComputedValue * reload, shotResult = this.launches.shot(context, alphaValue, auditionNumericValue % 5, 0, audition.rounds, reload, 0);
				this.send(shotResult, fireLevelResult, 0, auditionTotal, false, true);
			}
			let auditionItems2 = [
				.095,
				.342,
				.61,
				1.285,
				1.78
			];
			for (let auditionNumericValue = 0; auditionNumericValue < auditionItems.length; auditionNumericValue++) this.send(this.contactClip(auditionItems[auditionNumericValue], 0), [
				.57,
				.58,
				.72,
				.5,
				.74
			][auditionNumericValue], auditionNumericValue < 3 ? -.19 : .19, auditionTotal2 + auditionItems2[auditionNumericValue], false, false, true);
		}
		silence() {
			this.closeDraft();
			this.score?.stop();
			this.active = false;
			this.pendingReward = undefined;
			this.lastFire = this.lastShotAt = -1;
			this.releasePlayback();
			for (let playing of this.playing) playing.stop();
			this.playing.clear();
			this.resetTimers();
			let context = this.ctx;
			context && context.state && context.state !== "closed" && context.state !== "suspended" && typeof context.suspend === "function" && context.suspend().then(() => {
				this.ctx === context && this.active && context.state === "suspended" && typeof context.resume === "function" && context.resume().catch(() => {});
			}).catch(() => {});
		}
		play(play, play2) {
			play.onended = this.ended;
			this.playing.add(play);
			play.start(play2);
		}
		place(place, place2) {
			return place2 ? this.impacts : this.mix;
		}
		contactClip(contactClip, contactClip2) {
			return AudioLayer.contactClip(contactClip, contactClip2);
		}
		balance(balance, balance2) {
			let currentTime = this.ctx.currentTime;
			this.activity *= Math.exp(-Math.min(8, (currentTime - this.activityAt) * 4.8));
			this.activityAt = currentTime;
			let balanceFallbackValue = balance === "danger" || balance === "fatal" || balance === "down" || balance === "revive" || balance === "evade" || balance === "zoneHit" || balance === "deflect" || balance === "collision" || balance === "energy" || balance === "barrier" || balance === "heavyHit" || balance === "pierced" || balance === "guarded" || balance === "depleted", balanceChosenValue = balanceFallbackValue ? balance2 * .85 : balance2 * .93, balanceComputedValue = Math.min(1.4, this.activity), balanceRatio = balanceChosenValue / Math.sqrt(1 + balanceComputedValue * (balanceFallbackValue ? .22 : 1.36));
			return this.activity += balanceRatio * balanceRatio, balanceRatio;
		}
		special(special, special2, special3, special4 = 0, special5 = 0, special6 = false, special7 = 0) {
			let context = this.ctx;
			if (!this.settings.sfx || !context || !this.mix || !this.active || !this.running && special !== "pick" && special !== "shuffle") return;
			let captainClipResult = AudioLayer.captainClip(special, special2, special5);
			return this.send(captainClipResult.buffer, this.balance(special, special3), special4, context.currentTime + special7, false, false, special6, captainClipResult.rate);
		}
		sample(sample, sample2, sample3 = 0, sample4 = 0, sample5 = 0, sample6 = false) {
			!this.ctx || !this.mix || !this.active || !this.running || this.send(this.contactClip(sample, sample4), this.balance(sample, sample2), sample3, this.ctx.currentTime + sample5, false, false, sample6);
		}
		room(room, room2, room3 = .79) {
			let radius = this.launchesBus?.gain;
			!radius || room + room2 < this.launchRecovery || (window.__erParam(radius).cancelScheduledValues(room), window.__erParam(radius).setValueAtTime(radius.value, room), window.__erParam(radius).linearRampToValueAtTime(room3, room + .014), window.__erParam(radius).setValueAtTime(room3, room + room2), window.__erParam(radius).linearRampToValueAtTime(1, room + room2 + .145), this.launchRecovery = room + room2);
		}
		detail(detail, detail2, detail3 = 0, detail4 = 0, detail5 = false, detail6 = false) {
			let context = this.ctx;
			if (!context || !this.mix || !this.active || !this.running) return;
			return this.send(AudioLayer.detailClip(detail, detail6), detail5 ? detail2 : this.balance(detail, detail2), detail3, detail4, detail5);
		}
		send(send, send2, send3, send4, send5 = false, send6 = false, send7 = false, send8 = 1) {
			let sendClipResult = AudioLayer.sendClip(this.ctx, this, send, send2, send3, send4, send5, send6, send7, { rate: send8 });
			return sendClipResult && (sendClipResult.onended = this.ended, this.playing.add(sendClipResult)), sendClipResult;
		}
		accent(accent, accent2, accent3, accent4) {
			let context = this.ctx;
			this.send(AudioLayer.accentClip(accent), this.balance(accent, accent3), accent2, context.currentTime + .008, false, false, accent4);
		}
		actionSound(actionSound, actionSound2) {
			if (actionSound.end || actionSound.choosing || !actionSound.hazards) return;
			if (actionSound2 - this.lastCue > .46 && actionSound2 >= this.hurtUntil && !actionSound.warning) {
				for (let hazard of actionSound.hazards) if (!(hazard === this.lastMissile || hazard.wait > 0 || hazard.spd <= 0 || hazard.d <= 0 || hazard.d / hazard.spd > .75 || Math.abs(hazard.x + hazard.vx * hazard.d / hazard.spd - actionSound.x) > 1.7)) {
					this.lastMissile = hazard;
					this.lastCue = actionSound2;
					this.room(actionSound2, .21, this.mobile ? .52 : .69);
					this.accent("incoming", hazard.x / 9, .53, false);
					return;
				}
			}
			let actionSoundIndex = actionSound.fusion?.cast;
			if (!actionSoundIndex || actionSoundIndex.at === this.lastFusion || (this.lastFusion = actionSoundIndex.at, actionSound.warning || actionSound.elapsed - actionSoundIndex.at > .15 || actionSound2 - this.lastCue < .32 || actionSound2 - this.lastAccent < .61 || actionSound2 < this.hurtUntil || actionSound2 < this.dangerUntil)) return;
			let shape = actionSoundIndex.combo.recipe.shape, actionSoundChosenValue = shape === "ring" ? "shatter" : shape === "fork" || shape === "relay" ? "fork" : shape === "rail" || shape === "cross" ? "needle" : shape === "fan" ? "release" : "burst";
			this.lastAccent = actionSound2;
			this.accent(actionSoundChosenValue, actionSoundIndex.x / 15, actionSound.boss ? .34 : .53, true);
		}
		note(note, note2, note3, note4 = 0) {
			let context = this.ctx;
			if (!context || !this.active || !this.mix || !this.running) return;
			AudioLayer.note(context, this, note, note2, note3, note4);
		}
		theme(theme, theme2 = .088, theme3 = .067) {
			let context = this.ctx;
			if (!context || !this.active || !this.mix || !this.running) return;
			AudioLayer.theme(context, this, theme, theme2, theme3);
		}
		tap() {
			this.settings.sfx && (this.wake(false), this.sample("tap", .225));
		}
		track(track) {
			track !== this.mark && (this.mark && (this.alarmNode && this.playing.has(this.alarmNode) && this.alarmNode.stop(), this.attackNode && this.playing.has(this.attackNode) && this.attackNode.stop(), this.secondary && this.playing.has(this.secondary) && this.secondary.stop(), this.dangerUntil = 0), this.mark = track, this.announced = this.offhand = false, this.alarmNode = this.attackNode = this.secondary = undefined);
		}
		tick(tick) {
			let context = this.ctx;
			if (!context || !this.active || (context.state && context.state !== "running")) return;
			if (this.pendingReward) {
				let pendingReward = this.pendingReward;
				this.pendingReward = undefined;
				performance.now() <= this.rewardDeadline && this.event(pendingReward, tick);
			}
			let currentTime = context.currentTime, warning = tick.warning;
			if (this.settings.sfx) {
				this.track(warning);
				this.actionSound(tick, currentTime);
				let lengthValue = warning?.weapon;
				if (lengthValue) {
					if (!this.announced && lengthValue.fired) {
						this.announced = true;
						let tickChosenValue = lengthValue.parts.some((part) => part.emitter) ? 25 : lengthValue.id, tickFallbackValue = lengthValue.parts.find((part) => !part.gone && !part.port)?.x ?? tick.boss?.x ?? 0;
						this.attackNode = this.special("launch", tickChosenValue, currentTime < this.hurtUntil ? .67 : lengthValue.ultimate ? 1.03 : .93, tickFallbackValue / 15, lengthValue.up ? 1 + lengthValue.up.rank % 3 : 0);
						this.room(currentTime, .25, this.mobile ? .54 : .76);
					}
					if (!this.offhand && lengthValue.up?.paired) {
						let foundItem = lengthValue.parts.find((part) => part.port && part.clock > 0 && !part.gone);
						foundItem && (this.offhand = true, this.secondary = this.special("side", lengthValue.up.wing, .48, foundItem.port * .28));
					}
				} else if (warning && !this.announced && warning.ttl > 0) {
					let [factor, colorValue] = helperFunction45(warning);
					if (warning.ttl <= colorValue) {
						this.announced = true;
						let tickFallbackValue = warning.spots[0] || 0;
						for (let spot of warning.spots) Math.abs(tick.x - spot) < Math.abs(tick.x - tickFallbackValue) && (tickFallbackValue = spot);
						(warning.radius === undefined || Math.abs(tick.x - tickFallbackValue) < warning.radius + .36) && (this.attackNode = tick.boss && !warning.fatal ? this.special("launch", motionForRound(tick), .79, tickFallbackValue / 15) : this.detail(factor, warning.fatal ? .67 : .38, tickFallbackValue / 15), this.room(currentTime, Math.min(.34, warning.ttl), .84));
					}
				}
				let tickFallbackValue = tick.stats?.wingmen ?? 0;
				tickFallbackValue > this.wings && this.wings >= 0 && currentTime - this.lastWing > 2.46 && currentTime - this.lastSkill > .68 && !warning && currentTime > this.focusUntil && currentTime > this.dangerUntil && currentTime > this.hurtUntil && currentTime - this.lastStrike > .09 && (this.lastWing = this.lastSkill = currentTime, this.detail("drones", .37));
				this.wings = tickFallbackValue;
			}
			let tickFallbackValue = this.settings.musicGain ?? .3;
			if (this.settings.music && tickFallbackValue) {
				tick.end || this.score?.level(tickFallbackValue);
				let tickChosenValue = this.settings.sfx && currentTime - this.lastFire < .42 ? this.settings.gunGain ?? .75 : 0, tickChosenValue2 = this.settings.sfx && currentTime - this.lastStrike < .36 ? this.settings.hitGain ?? .85 : 0;
				this.score?.tick(tick, Math.min(1, tickChosenValue * (tick.reload < .12 ? 1.3 : .83) + tickChosenValue2 * .32));
			}
			if (!this.settings.sfx || currentTime < this.airAt) return;
			if (!(!!tick.boss || tick.enemies?.some((tick) => tick.elite && tick.hp > 0 && tick.d < 21)) && !warning && !tick.chest && !tick.choosing && currentTime > this.focusUntil && currentTime > this.hurtUntil && currentTime > this.dangerUntil && currentTime >= this.airAt && tick.elapsed > .45) {
				let lengthValue = tick.rail?.on;
				this.airAt = currentTime + (lengthValue ? 3.3 : 4.7) + .48 * Math.sin(tick.elapsed);
				this.side = -this.side;
				this.detail(lengthValue ? "railWind" : tick.round >= 9 ? "highWind" : "coastWind", lengthValue ? .74 : .59, this.side * .19, currentTime, true);
			}
		}
		mixFrame(mixFrame, mixFrame2) {
			if (!this.settings.sfx || !this.active || !mixFrame.length) return;
			this.track(mixFrame2.warning);
			let mixFrameIndex, mixFrameComputedValue = -1, mixFrameComputedValue2 = -1, alphaValue, options, mixFrameComputedValue3 = -1, height, factor, colorValue, uCoord, distance, point, measure;
			for (let mixFrameItem of mixFrame) {
				let mixFrameNumericValue = 0;
				switch (mixFrameItem.k) {
					case "fire":
						this.event(mixFrameItem, mixFrame2);
						break;
					case "shock":
						mixFrameItem.reaction === "intercept" && (uCoord = mixFrameItem);
						break;
					case "bullet":
						mixFrameItem.reaction === "dodge" && (distance = mixFrameItem);
						break;
					case "clear":
					case "finish":
						(!colorValue || mixFrameItem.k === "finish") && (colorValue = mixFrameItem);
						break;
					case "alarm":
					case "boss":
						(!height || mixFrameItem.k === "alarm") && (height = mixFrameItem);
						break;
					case "guard":
					case "loss":
						if (mixFrameItem.reaction === "penalty") {
							measure = mixFrameItem;
							break;
						}
						mixFrameItem.reaction && dataObject26[mixFrameItem.reaction] && (!factor || mixFrameItem.k === "loss") && (factor = mixFrameItem);
						break;
					case "crack":
					case "hit":
					case "frag": {
						let mixFrameTotal = (mixFrameItem.k === "crack" ? 30 : mixFrameItem.k === "frag" ? mixFrameItem.n > 1.5 ? 20 : 13 : (mixFrameItem.critical ? 5 : 0) + (mixFrameItem.surface === "glass" ? 2 : mixFrameItem.surface === "heavy" ? 1 : 0)) + (mixFrame2.boss && (mixFrameItem.targetKind === "boss" || mixFrameItem.targetKind === "node") ? 10 : 0) + (mixFrameItem.owner === 0 ? 4 : mixFrameItem.owner === 4 ? 3 : mixFrameItem.owner === undefined ? 0 : 1);
						(mixFrameTotal > mixFrameComputedValue || mixFrameTotal === mixFrameComputedValue && mixFrameIndex && mixFrameItem.d < mixFrameIndex.d) && (mixFrameIndex = mixFrameItem, mixFrameComputedValue = mixFrameTotal);
						break;
					}
					case "pulse":
					case "fusion":
					case "pet":
					case "muzzle": {
						let mixFrameChosenValue = mixFrameItem.k === "pulse" && mixFrameItem.text === mixFrame2.mastery.main ? 8 : mixFrameItem.k === "fusion" ? 7 : mixFrameItem.k === "pulse" ? 6 : mixFrameItem.k === "pet" ? 4 : 2;
						mixFrameItem.text !== this.lastAlly && (mixFrameChosenValue += 2);
						mixFrameChosenValue > mixFrameComputedValue2 && (alphaValue = mixFrameItem, mixFrameComputedValue2 = mixFrameChosenValue);
						break;
					}
					case "beam":
						mixFrameItem.color === 16759085 && mixFrameComputedValue2 < 4 && (alphaValue = mixFrameItem, mixFrameComputedValue2 = 4);
						break;
					case "gate":
					case "growth":
						mixFrameNumericValue = mixFrameItem.peak ? 13 : mixFrameItem.text === "squadRank" ? 6 : 10;
						break;
					case "rail":
						mixFrameNumericValue = mixFrameItem.n === 6 || mixFrameItem.n === 8 || mixFrameItem.n === 9 ? 4 : 9;
						break;
					case "support":
						(!point || mixFrameItem.reaction === "engage") && (point = mixFrameItem);
						break;
					case "warn":
						(mixFrame2.boss || mixFrameItem.n >= 3) && (mixFrameNumericValue = 8);
						break;
					case "loot":
						mixFrameNumericValue = mixFrameItem.reaction === "rapid" ? 2 : 7;
						break;
					case "heal":
						mixFrameItem.n >= 12 && (mixFrameNumericValue = 3);
						break;
					case "charge":
					case "repair":
						mixFrameNumericValue = 5;
						break;
					case "perfect":
						mixFrameItem.reaction === "evade" && (distance = mixFrameItem);
						break;
					case "graze":
						!distance && mixFrameItem.reaction && (distance = mixFrameItem);
						break;
				}
				mixFrameNumericValue > mixFrameComputedValue3 && mixFrameNumericValue > 0 && (options = mixFrameItem, mixFrameComputedValue3 = mixFrameNumericValue);
			}
			if (colorValue?.k === "finish") {
				this.event(colorValue, mixFrame2);
				return;
			}
			if (colorValue && !factor) {
				this.event(colorValue, mixFrame2);
				return;
			}
			factor && this.event(factor, mixFrame2);
			height && this.event(height, mixFrame2);
			uCoord && this.event(uCoord, mixFrame2);
			point?.reaction === "engage" && this.event(point, mixFrame2);
			!(factor || uCoord) && (distance ? this.event(distance, mixFrame2) : height || (measure ? this.event(measure, mixFrame2) : options ? this.event(options, mixFrame2) : point?.reaction === "automatic" && this.event(point, mixFrame2)), mixFrameIndex && this.event(mixFrameIndex, mixFrame2), alphaValue && !height && !distance && !point && this.event(alphaValue, mixFrame2));
		}
		fireLevel(fireLevel, fireLevel2) {
			return (this.mobile && fireLevel < .087 ? .82 : 1) * (fireLevel2 === "nova" ? 1 : .98) * Math.sqrt(Math.min(.39, fireLevel)) * (.68 + .32 * Math.min(1, fireLevel / .163));
		}
		fire(fire, fire2, fire3) {
			let fireFallbackValue = fire.at ?? fire2.elapsed, fireDifference = fireFallbackValue - this.lastShotAt;
			if (!fireDifference) return;
			let fireChosenValue = this.lastFire < 0 || fireDifference <= 0 || fireDifference > .36 ? fire3 : clamp(this.lastFire + fireDifference, fire3, Math.max(fire3 + .054, this.lastFire + .021));
			this.lastShotAt = fireFallbackValue;
			this.lastFire = fireChosenValue;
			let clampedValue = clamp(fire.gap ?? fire2.reload, .026, .69), fireChosenValue2 = fire2.force >= 310 || fire.n >= 5 || fire2.gearLevel.gun >= 5 ? 2 : fire2.force >= 150 || fire.n > 1 ? 1 : 0, fireChosenValue3 = this.settings.music ? this.settings.musicGain ?? .3 : 0, fireProduct = this.fireLevel(clampedValue, fire.text) * (fire2.boss ? 1 - Math.min(.19, fireChosenValue3 * .64) : 1), fireChosenValue4 = clampedValue < .105 ? 11 : 5;
			this.series = Math.imul(this.series, 1664525) + 1013904223 >>> 0;
			this.grain = (this.grain + 1 + (this.series >>> 16) % (fireChosenValue4 - 1)) % fireChosenValue4;
			let shotResult = this.launches.shot(this.ctx, fire.text, this.grain, fireChosenValue2, fire.n, clampedValue, fire.ammoMix || 0, fire.linked);
			this.send(shotResult, fireProduct, 0, fireChosenValue, false, true);
		}
		event(event, event2) {
			let context = this.ctx;
			if (!context || !this.active || !this.settings.sfx) return;
			if (context.state && context.state !== "running") {
				event.k === "growth" && event.peak && (this.pendingReward = event, this.rewardDeadline = performance.now() + 450);
				return;
			}
			let currentTime = context.currentTime, eventRatio = event.x / 17, eventFallbackValue = currentTime < this.dangerUntil || !!event2.warning && event2.warning.ttl < .52, eventFallbackValue5 = eventFallbackValue || currentTime < this.hurtUntil || currentTime < this.focusUntil;
			switch (event.k) {
				case "fire":
					this.fire(event, event2, currentTime);
					return;
				case "finish":
					this.protectedUntil = this.focusUntil = currentTime + .8;
					this.sample("down", 1.32);
					return;
				case "clear":
					this.focusUntil = currentTime + .82;
					event2.round && this.special("finish", motionForRound(event2), 1);
					this.detail("victory", .78, 0, currentTime + .16);
					return;
				case "boss":
					currentTime - this.lastAlarm > .55 && (this.lastAlarm = currentTime, this.dangerUntil = currentTime + .49, this.special("entry", motionForRound(event2), 1.14));
					return;
				case "alarm": {
					this.track(event2.warning);
					let negatedFlag = !!event2.warning?.fatal;
					if (negatedFlag ? currentTime - this.lastFatal < .44 : currentTime - this.lastAlarm < .48) return;
					negatedFlag && (this.lastFatal = currentTime);
					this.lastAlarm = currentTime;
					this.dangerUntil = currentTime + (negatedFlag ? .49 : .27);
					let height = event2.warning?.weapon;
					if (height) {
						let eventChosenValue = height.parts.some((part) => part.emitter) ? 25 : height.id;
						this.alarmNode = this.special("charge", eventChosenValue, currentTime < this.hurtUntil ? .5 : .71, (event2.boss?.x ?? 0) / 16, height.up ? 1 + height.up.rank % 3 : 0);
					} else this.alarmNode = this.detail(negatedFlag ? "fatal" : "danger", currentTime < this.hurtUntil ? .76 : negatedFlag ? 1.32 : .95);
					this.room(currentTime, negatedFlag ? .34 : .2, negatedFlag ? .56 : .68);
					return;
				}
				case "loss":
				case "guard": {
					let reaction = event.reaction, eventFallbackValue = reaction && dataObject26[reaction];
					if (!eventFallbackValue) return;
					if (reaction === "penalty") {
						eventFallbackValue5 || (this.sample("penalty", .48), this.focusUntil = currentTime + .12);
						return;
					}
					if (currentTime - this.lastHurt < .09) return;
					this.lastHurt = currentTime;
					let [eventFallbackValueValue, eventFallbackValueValue2, eventFallbackValueValue3] = eventFallbackValue;
					this.hurtUntil = currentTime + eventFallbackValueValue3;
					this.protectedUntil = currentTime + eventFallbackValueValue3;
					this.room(currentTime, eventFallbackValueValue3, event.k === "guard" ? .71 : .59);
					this.sample(eventFallbackValueValue, eventFallbackValueValue2);
					event.low && reaction !== "revive" && reaction !== "down" && this.sample("low", .48, 0, 0, .172);
					return;
				}
				case "shock":
					if (event.reaction !== "intercept" || currentTime - this.lastIntercept < .19) return;
					this.lastIntercept = currentTime;
					this.sample("deflect", currentTime < this.hurtUntil ? .67 : 1.03, event.x / 14, 0, currentTime < this.hurtUntil ? .115 : 0);
					this.protectedUntil = Math.max(this.protectedUntil, currentTime + .11);
					return;
				case "bullet":
				case "perfect":
				case "graze": {
					let eventConditionFlag = event.reaction === "evade";
					if (!eventConditionFlag && event.reaction !== "dodge" && event.reaction !== "graze" && event.reaction !== "counter" || currentTime - this.lastDodge < .29 || currentTime < this.hurtUntil) return;
					this.lastDodge = currentTime;
					this.protectedUntil = currentTime + (eventConditionFlag ? .16 : .075);
					this.focusUntil = Math.max(this.focusUntil, currentTime + (eventConditionFlag ? .225 : .11));
					eventConditionFlag && this.room(currentTime, .155);
					this.detail(eventConditionFlag ? "evade" : "slip", eventConditionFlag ? eventFallbackValue ? .71 : .92 : .68, Math.sign(event2.steer?.v || 0) * .2);
					return;
				}
				case "growth":
				case "gate": {
					if (event.peak && currentTime < this.cardUntil || (event.peak && (this.pendingReward = undefined), currentTime - this.lastPrize < .19 || currentTime < this.hurtUntil || currentTime < this.dangerUntil)) return;
					this.lastPrize = currentTime;
					this.lastHint = currentTime;
					this.focusUntil = currentTime + (event.peak ? .36 : .16);
					this.room(currentTime, event.peak ? .26 : .12, .82);
					let eventFallbackValue = event.text === "squadRank" || event2.pulseType === "troop", eventChosenValue = event.peak ? "evolve" : eventFallbackValue ? "promote" : event.text === "hp" || event.text === "maxHP" ? "recover" : event2.pulseItem ? "install" : "stepUp";
					this.detail(eventChosenValue, event.peak ? 1.05 : .78);
					return;
				}
				case "crack":
					if (currentTime - this.lastBreak < .21 || currentTime < this.hurtUntil) return;
					this.lastBreak = this.lastStrike = currentTime;
					this.room(currentTime, .13, .72);
					event2.boss ? this.special("fracture", motionForRound(event2), eventFallbackValue ? .69 : 1.01, eventRatio, 0, true) : this.sample("rupture", eventFallbackValue ? .68 : event.n > 1.9 ? 1.19 : .98, eventRatio, 0, 0, true);
					return;
				case "hit":
				case "frag": {
					if (currentTime < this.protectedUntil || currentTime < this.dangerUntil || currentTime - this.lastBreak < .123) return;
					let eventConditionFlag = event.k === "frag", eventFallbackValue = eventConditionFlag && event.n > 1.5, eventFallbackValue2 = event.owner === 0 || event.owner === 4, targetKind = event.targetKind, eventFallbackValue3 = targetKind === "tank" || targetKind === "guard", eventConditionFlag2 = Math.abs(currentTime - this.lastFire) < .029;
					if (event2.boss && (targetKind === "node" || targetKind === "boss")) {
						if (!eventConditionFlag && currentTime - this.lastStrike < (eventFallbackValue2 ? .132 : .178) + this.impact % 3 * .022) return;
						let motionForRoundResult = motionForRound(event2), eventChosenValue = eventConditionFlag ? "fracture" : targetKind === "node" ? "plate" : "body";
						this.lastStrike = currentTime;
						let eventProduct = (eventConditionFlag ? .91 : event.critical ? .77 : eventFallbackValue2 ? .59 : .43) * (eventFallbackValue5 ? .66 : 1);
						this.special(eventChosenValue, motionForRoundResult, eventProduct, event.x / 13, eventConditionFlag ? 0 : this.impact++ % 4, true, eventConditionFlag2 ? .012 : 0);
						return;
					}
					let point, measure;
					if (eventConditionFlag) {
						if (currentTime - this.lastKill < (eventFallbackValue ? .151 : eventFallbackValue2 ? .16 : .216)) return;
						this.killStreak = currentTime - this.lastKill < .52 ? this.killStreak + 1 : 1;
						this.lastKill = currentTime;
						point = targetKind === "node" ? "rupture" : eventFallbackValue ? "crush" : targetKind === "drone" ? "spinOut" : targetKind === "guard" ? "unseal" : targetKind === "tank" ? "buckle" : this.killStreak >= 3 ? "cascade" : "break";
						measure = eventFallbackValue ? .91 : eventFallbackValue3 ? .74 : targetKind === "drone" ? .68 : this.killStreak >= 3 ? .49 : .59;
						currentTime - this.lastStrike < .057 && (measure *= .81);
					} else {
						if (currentTime - this.lastStrike < (eventFallbackValue2 || event.critical ? .165 : .285) || currentTime - this.lastKill < (eventFallbackValue2 ? .13 : .216)) return;
						point = event.critical ? "crit" : event.surface === "glass" ? "glass" : targetKind === "boss" ? "core" : targetKind === "drone" ? "rotor" : targetKind === "skitter" ? "skitter" : targetKind === "guard" ? "shield" : targetKind === "cache" ? "glass" : !event.surface || event.surface === "metal" ? "soft" : event.surface;
						measure = event.critical ? .71 : eventFallbackValue2 ? eventFallbackValue3 || targetKind === "boss" ? .63 : .5 : event.owner === undefined ? .2 : .32;
					}
					let eventFallbackValue4 = eventFallbackValue5 || currentTime - this.lastSkill < .09, clampedValue = clamp(1.12 - (event.d || 0) * .016, .74, 1);
					this.lastStrike = currentTime;
					let eventChosenValue = eventFallbackValue2 || eventFallbackValue || event.critical ? 1 : event.owner === undefined ? .52 : .69, eventProduct = measure * clampedValue * eventChosenValue * (eventFallbackValue4 ? eventConditionFlag ? .65 : .55 : 1);
					this.mobile && eventFallbackValue2 && currentTime >= this.launchRecovery && currentTime >= this.focusUntil && this.room(currentTime, .042, .71);
					this.sample(point, eventProduct, event.x / 11, this.impact++ % 4, eventConditionFlag2 ? .009 : 0, true);
					return;
				}
				case "support": {
					let eventConditionFlag = event.reaction === "automatic";
					if (eventConditionFlag && (eventFallbackValue5 || currentTime - this.autoAt < .85)) return;
					eventConditionFlag && (this.autoAt = currentTime);
					this.lastSkill = currentTime;
					this.focusUntil = Math.max(this.focusUntil, currentTime + (eventConditionFlag ? .2 : .4));
					eventConditionFlag || this.room(currentTime, .26, .83);
					this.detail(eventConditionFlag ? "sortie" : "flyover", eventConditionFlag ? .69 : eventFallbackValue ? .81 : 1.11, 0, currentTime, false, event.x <= 0);
					return;
				}
				case "rail":
					if (eventFallbackValue5) return;
					if (event.n === 1) {
						this.sample("rumble", .88);
						return;
					}
					if (event.n === 5 || event.n === 7) {
						this.sample("crush", .82, eventRatio, 0, 0, true);
						this.lastStrike = currentTime;
						return;
					}
					if (currentTime - this.lastSkill < .41) return;
					this.lastSkill = currentTime;
					event.n === 4 ? (this.detail("unlock", 1.03), this.focusUntil = currentTime + .24) : event.n === 3 ? this.sample("rupture", .74, eventRatio, 0, 0, true) : event.n === 2 && event2.round <= 8 ? this.detail("latch", .62) : this.detail(event.n === 6 ? "prism" : event.n === 8 ? "slip" : "sweep", .4, eventRatio);
					return;
				case "pulse":
				case "pet":
				case "muzzle":
				case "fusion":
				case "beam": {
					let eventFallbackValue = event.k === "pulse" || event.k === "fusion", eventChosenValue = event.k === "beam" ? "mech" : event.text, eventChosenValue2 = event.k === "pulse" ? dataObject24[eventChosenValue] : event.k === "fusion" ? "sweep" : event.k === "beam" ? "titan" : event.k === "pet" ? localValue14.has(eventChosenValue) ? eventChosenValue : undefined : dataObject25[eventChosenValue];
					if (!eventChosenValue2 || eventFallbackValue5 || currentTime - this.lastBreak < .17 || currentTime - this.lastKill < .065 && !eventFallbackValue || currentTime - this.lastSkill < (eventFallbackValue ? .54 : this.lastAlly === eventChosenValue ? 1.13 : .62) || event.k === "muzzle" && !event2.enemies?.length && !event2.boss) return;
					this.lastSkill = currentTime;
					this.lastAlly = eventChosenValue;
					this.detail(eventChosenValue2, eventFallbackValue ? .57 : event.k === "muzzle" ? .33 : eventChosenValue2 === "titan" || eventChosenValue2 === "dragon" ? .64 : .55, eventRatio);
					return;
				}
				case "warn":
					if (eventFallbackValue5 || currentTime - this.lastAlert < 1.08) return;
					this.lastAlert = currentTime;
					this.lastHint = currentTime;
					event2.boss ? this.special("launch", motionForRound(event2), .72, eventRatio) : this.detail("incoming", .72, eventRatio);
					return;
				case "loot":
				case "repair":
				case "charge":
				case "heal":
					if (eventFallbackValue5 || currentTime - this.lastHint < .74 || event.k === "heal" && event.n < 12) return;
					if (event.reaction === "rapid") {
						currentTime - this.lastFanfare > 4.6 && (this.lastFanfare = currentTime, this.detail("surplus", .55));
						return;
					}
					this.lastHint = currentTime;
					this.focusUntil = currentTime + .13;
					event.k === "charge" ? this.detail("ready", .53) : event.k === "repair" ? this.detail("unlock", .67) : this.detail(event.k === "heal" ? "recover" : "collect", event.k === "heal" ? .54 : .7);
					return;
			}
		}
	};
	var element = byId("scene");
	function helperFunction46() {
		let timeValue = helperFunction21(), gameClass = new GameClass23(element, timeValue), handler = () => {
			flagValue || (setHidden("boot", false), window.__erMark("gfReady"), flagValue = true);
		};
		Object.assign(window, { waitForEngine: gameClass.ready });
		let gameClass2 = new GameClass27(gameClass.rig, timeValue), gameClass3 = new GameClass33(timeValue), textValue = "home", numericValue = 0, timestamp = performance.now(), numericValue2 = 0, flagValue = false, flagValue2 = false, gameClass4 = new GameClass17(helperFunction20, () => textValue === "play" || textValue === "ending", () => gameClass.conserve);
		function helperFunction() {
			gameClass.resumeSampling();
			gameClass4.start();
		}
		let NumberResult = Number(new URL(location.href).searchParams.get("route")), handler2 = () => Math.floor(1e4 + Math.random() * 9e4), handler3 = () => new UnitEntity(NumberResult > 0 && NumberResult < 1e9 ? NumberResult : handler2(), timeValue), handler3Result = handler3(), handler4 = () => {}, localValue = new Set(), gameClass5 = new GameClass16(), constantValue = 0, constantValue2 = 0, numericValue3 = 0;
		function helperFunction2() {
			if (!constantValue && !constantValue2) return;
			window.clearTimeout(constantValue);
			window.clearInterval(constantValue2);
			constantValue = constantValue2 = 0;
			gameClass3.silence();
			let __erQueryResult = window.__erQuery("[data-action=listen]");
			__erQueryResult && (__erQueryResult.textContent = translate("试听配乐"));
			let __erByIdResult = window.__erById("listening");
			__erByIdResult && (__erByIdResult.hidden = true);
		}
		function helperFunction3() {
			if (!timeValue.music || !timeValue.musicGain) return;
			let chosenValue = constantValue2 ? numericValue3 + 1 : handler3Result.round;
			helperFunction2();
			numericValue3 = chosenValue;
			gameClass3.wake();
			let zone = stageInfo(totalHelper3(chosenValue)).zone, timestamp = performance.now(), __erQueryResult = window.__erQuery("[data-action=listen]");
			__erQueryResult && (__erQueryResult.textContent = translate("下一首"));
			let element = byId("listening");
			element.hidden = false;
			element.textContent = handler23(chosenValue);
			let handler = () => {
				let product = (performance.now() - timestamp) * .001;
				if (product > 11 || document.hidden || gameClass8.mode !== "settings" || !element.isConnected) {
					helperFunction2();
					return;
				}
				gameClass3.previewMusic(chosenValue, zone, product);
			};
			constantValue2 = window.setInterval(handler, 60);
			handler();
		}
		let gameClass6 = new GameClass31(timeValue), gameClass7 = new GameClass14();
		function helperFunction4(inputValue, inputValue2 = 0) {
			gameClass7.add(handler3Result, inputValue, inputValue2);
			gameClass6.run?.input(handler3Result, inputValue, inputValue2);
		}
		let flagValue3 = false, flagValue4 = true, flagValue5 = false, gameClass8 = new GameClass28(timeValue, gameClass6, {
			musicSample: helperFunction3,
			audition: () => {
				helperFunction2();
				gameClass3.audition(handler3Result);
				window.clearTimeout(constantValue);
				constantValue = window.setTimeout(() => {
					textValue !== "play" && textValue !== "ending" && gameClass3.silence();
					constantValue = 0;
				}, 2550);
			},
			preview: (preview) => {
				gameClass8.mode !== "settings" && helperFunction2();
				gameClass.preview(preview);
			},
			raster: () => gameClass.mobile ? gameClass.output : undefined,
			start: () => helperFunction10(),
			resumeSlot: (resumeSlot) => helperFunction10(resumeSlot),
			card: (card) => {
				textValue !== "draft" || !handler3Result.chooseCard(card, 795) || (helperFunction22(timeValue, handler3Result), gameClass6.record(handler3Result, "pick", card), gameClass8.saving = saveProfile(timeValue), gameClass7.start(handler3Result), helperFunction4(4, Number(handler3Result.assist)), flagValue2 ? (textValue = "play", gameClass8.close(), helperFunction6(), gameClass3.wake(), gameClass2.resize(), gameClass2.update(handler3Result), timestamp = performance.now(), numericValue = 0, gameClass5.reset(), helperFunction()) : helperFunction11(), gameClass3.selectCard(handler3Result));
			},
			reroll: () => {
				textValue !== "draft" || !chosenHelper31(timeValue, handler3Result) || (gameClass3.selectCard(handler3Result, true), gameClass6.record(handler3Result, "refresh"), gameClass8.saving = saveProfile(timeValue), gameClass8.open("draft", handler3Result));
			},
			saveHome: () => {
				if (textValue !== "pause") return;
				let homeValue = gameClass6.run;
				if (gameClass8.saving = gameClass7.save(timeValue, handler3Result, homeValue?.suspend(handler3Result)), !gameClass8.saving) {
					gameClass8.open("pause", handler3Result);
					return;
				}
				homeValue?.transferred();
				gameClass8.close();
				helperFunction9();
			},
			cash: () => {
				textValue !== "pause" && textValue !== "draft" || (handler3Result.reason = "主动结算", helperFunction15(), textValue = "report", gameClass8.open("result", handler3Result));
			},
			home: () => helperFunction9(),
			resume: () => helperFunction14(),
			configure: () => helperFunction8(),
			tap: () => gameClass3.tap()
		});
		window.__ER_MENU_BUTTON = (action, identifier) => gameClass8.pressButton(action, identifier);
		function helperFunction5(inputValue) {
			handler3Result.steer.command(inputValue);
			helperFunction4(0, handler3Result.steer.target);
		}
		function helperFunction6() {
			localValue.clear();
			handler4();
			handler3Result.steer.stop();
			helperFunction4(2);
		}
		function helperFunction7() {
			let fallbackValue = timeValue.music || timeValue.sfx;
			byId("soundIcon").setAttribute("href", fallbackValue ? "#i-audio" : "#i-mute");
			byId("sound").setAttribute("aria-label", fallbackValue ? "关闭声音" : "打开声音");
			(constantValue && !timeValue.sfx || constantValue2 && (!timeValue.music || !timeValue.musicGain)) && helperFunction2();
			fallbackValue ? gameClass3.levels() : gameClass3.silence();
		}
		function helperFunction8() {
			handler3Result.assist = timeValue.assist;
			helperFunction4(4, Number(handler3Result.assist));
			helperFunction7();
			gameClass.resize();
			textValue === "home" && gameClass2.home();
			textValue !== "home" && textValue !== "draft" && (gameClass2.resize(), gameClass.draw(handler3Result, 0, 1, false), gameClass2.draw(handler3Result, 0));
		}
		function helperFunction9() {
			gameClass6.leave();
			textValue = "home";
			gameClass4.stop();
			helperFunction6();
			handler3Result = handler3();
			gameClass.reset();
			gameClass.rig.reset(true);
			gameClass.draw(handler3Result, 0, 1, true);
			gameClass2.home();
			gameClass6.preview();
			gameClass3.silence();
			numericValue = 0;
			timestamp = performance.now();
		}
		async function helperFunction10(inputValue) {
			if (flagValue3) return;
			helperFunction6();
			gameClass8.close();
			let chosenValue = inputValue === undefined ? undefined : timeValue.saves[inputValue], takeResult = gameClass7.take(chosenValue);
			flagValue3 = true;
			gameClass3.wake();
			let element = byId("startText");
			try {
				if (chosenValue?.paused && !takeResult) {
					let translateResult = translate("继续上局");
					byId("entry").inert = true;
					byId("tools").inert = true;
					element.textContent = translateResult + " 0%";
					try {
						takeResult = await helperFunction23(chosenValue, (numericValue) => {
							element.textContent = translateResult + " " + numericValue + "%";
						});
					} catch {
						gameClass3.silence();
						gameClass8.open("saves");
						gameClass8.readError();
						return;
					}
				}
				await gameClass.ready;
			} finally {
				chosenValue?.paused && (byId("entry").inert = false, byId("tools").inert = false);
				flagValue3 = false;
				element.textContent = translate("开始游戏");
			}
			if (handler3Result = takeResult || (chosenValue ? UnitEntity.restore(chosenValue) : handler3()), gameClass7.start(handler3Result, chosenValue), gameClass6.begin(handler3Result, !!chosenValue), chosenValue && !handler3Result.choosing && handler3Result.mobilize() && helperFunction4(5, 795), handler3Result.assist = timeValue.assist, helperFunction4(4, Number(handler3Result.assist)), handler3Result.choosing) {
				flagValue2 = false;
				textValue = "draft";
				gameClass8.open("draft", handler3Result);
				gameClass3.treasure(handler3Result);
				return;
			}
			helperFunction11();
		}
		function helperFunction11() {
			let conditionFlag = textValue === "home";
			textValue = "play";
			gameClass8.close();
			helperFunction6();
			gameClass3.begin(handler3Result.events.some((event) => event.k === "growth" && event.peak));
			gameClass.reset();
			gameClass5.reset();
			(!conditionFlag || handler3Result.rail.on || handler3Result.elapsed) && gameClass.rig.reset();
			gameClass2.match();
			gameClass2.update(handler3Result);
			gameClass6.race(handler3Result);
			gameClass.start(handler3Result);
			flagValue5 = flagValue4 && conditionFlag && handler3Result.round === 1 && !handler3Result.elapsed;
			flagValue5 && (gameClass2.motion = .46);
			flagValue4 = false;
			numericValue = 0;
			timestamp = performance.now();
			helperFunction();
		}
		function helperFunction12() {
			flagValue2 = textValue === "play";
			textValue = "draft";
			helperFunction6();
			gameClass3.treasure(handler3Result);
			helperFunction22(timeValue, handler3Result);
			gameClass6.record(handler3Result, "bank");
			gameClass8.saving = saveProfile(timeValue);
			gameClass8.open("draft", handler3Result);
		}
		function helperFunction13() {
			textValue !== "play" || handler3Result.end || (textValue = "pause", gameClass4.stop(), helperFunction6(), gameClass6.run?.sync(handler3Result), gameClass3.silence(), gameClass8.open("pause", handler3Result));
		}
		function helperFunction14() {
			textValue === "pause" && (gameClass6.run?.reconnect(), textValue = "play", gameClass3.wake(), timestamp = performance.now(), numericValue = 0, gameClass5.reset(), helperFunction());
		}
		function helperFunction15() {
			textValue = "ending";
			numericValue2 = .94;
			helperFunction6();
			gameClass3.endScore();
			gameClass8.record = fallbackValueHelper(timeValue, handler3Result);
			gameClass8.saving = saveProfile(timeValue);
			gameClass6.record(handler3Result, "end");
		}
		function helperFunction16() {
			textValue === "home" && gameClass8.mode === "closed" && helperFunction10();
		}
		function helperFunction17() {
			textValue === "pause" ? (gameClass8.close(), helperFunction14()) : helperFunction13();
		}
		function helperFunction18() {
			let element = byId("language");
			element.querySelector("select")?.remove();
			window.__erInsertHTML(element, "beforeend", totalHelper5());
			translateTree(byId("entry"));
			translateTree(byId("tools"));
			translateTree(byId("match"));
		}
		document.addEventListener("change", (event) => {
			let __erSafeElResult = window.__erSafeEl(event.target);
			__erSafeElResult.tagName !== "SELECT" || !__erSafeElResult.hasAttribute("data-lang") || (helperFunction24(__erSafeElResult.value, true), helperFunction18(), helperFunction8(), gameClass8.mode === "settings" && gameClass8.relabel(), textValue === "home" && gameClass6.refreshLabels());
		});
		helperFunction18();
		byId("play").onclick = helperFunction16;
		byId("growth").onclick = () => gameClass8.open("base");
		byId("map").onclick = () => gameClass8.open("guide");
		byId("commander").onclick = () => gameClass8.open("alias");
		byId("leaderboard").onclick = () => gameClass8.open("saves");
		byId("archives").onclick = () => gameClass8.open("saves");
		byId("settings").onclick = () => gameClass8.open("settings");
		byId("pause").onclick = helperFunction17;
		byId("sound").onclick = () => {
			let onclickFallbackValue = timeValue.sfx || timeValue.music;
			onclickFallbackValue ? (timeValue.unmute = Number(timeValue.sfx) + 2 * Number(timeValue.music), timeValue.music = timeValue.sfx = false) : (timeValue.sfx = !!(timeValue.unmute & 1), timeValue.music = !!(timeValue.unmute & 2));
			gameClass8.saving = saveProfile(timeValue);
			helperFunction7();
			onclickFallbackValue || (gameClass3.wake(), gameClass3.tap(), textValue === "home" && window.setTimeout(() => {
				textValue === "home" && !constantValue2 && !constantValue && gameClass3.silence();
			}, 600));
		};
		let handler5 = () => {
			textValue === "play" && gameClass8.mode === "closed" && handler3Result.support() && helperFunction4(3);
		};
		handler4 = helperFunctionHelper(element, byId("skill"), gameClass.rig, () => textValue === "play" && gameClass8.mode === "closed" ? handler3Result : undefined, () => timeValue.sensitivity, helperFunction5, handler5);
		let handler6 = () => {
			let difference = Number(localValue.has("ArrowRight") || localValue.has("KeyD")) - Number(localValue.has("ArrowLeft") || localValue.has("KeyA"));
			handler3Result.steer.steer(difference);
			helperFunction4(1, difference);
		};
		window.addEventListener("keydown", (event) => {
			let code = event.code;
			if (!event.target?.closest?.("#posterDialog") && !(event.altKey || event.ctrlKey || event.metaKey || event.isComposing) && !(((typeof HTMLInputElement !== "undefined" && event.target instanceof HTMLInputElement) || (typeof HTMLSelectElement !== "undefined" && event.target instanceof HTMLSelectElement) || event.target?.tagName === "INPUT" || event.target?.tagName === "SELECT") && event.code !== "Escape") && !(event.target?.tagName === "A" && event.code === "Enter") && !(event.target?.tagName === "BUTTON" && textValue === "home" && ["Enter", "Space"].includes(code))) {
				if (gameClass8.mode !== "closed") {
					if (gameClass8.mode === "draft" && !event.repeat && [
						"Digit1",
						"Digit2",
						"Digit3",
						"KeyR"
					].includes(code)) {
						event.preventDefault();
						gameClass8.key(code);
						return;
					}
					code === "Escape" || code === "KeyP" && gameClass8.mode === "pause" ? (event.preventDefault(), event.repeat || gameClass8.back()) : !(event.target?.tagName === "BUTTON" && byId("curtain").contains(event.target)) && (code === "Space" || code === "Enter") && gameClass8.mode === "pause" && (event.preventDefault(), event.repeat || helperFunction17());
					return;
				}
				if (code === "Escape" || code === "KeyP") {
					event.preventDefault();
					event.repeat || helperFunction17();
					return;
				}
				if (code === "Space" || code === "Enter" && textValue === "home") {
					if (event.preventDefault(), event.repeat) return;
					textValue === "home" ? helperFunction16() : handler5();
					return;
				}
				if ([
					"KeyA",
					"KeyD",
					"ArrowLeft",
					"ArrowRight"
				].includes(code)) {
					if (event.preventDefault(), event.repeat) return;
					textValue === "home" && helperFunction16();
					textValue === "play" && (localValue.add(code), handler6());
				}
			}
		});
		window.addEventListener("keyup", (event) => {
			localValue.delete(event.code) && handler6();
		});
		let handler7 = () => {
			document.hidden || !(timeValue.sfx || timeValue.music) || (textValue === "play" && !gameClass3.running && gameClass3.wake(), textValue === "draft" && !gameClass3.running && gameClass3.treasure(handler3Result, false));
		};
		window.addEventListener("touchend", handler7, {
			capture: true,
			passive: true
		});
		window.addEventListener("pointerup", handler7, {
			capture: true,
			passive: true
		});
		window.addEventListener("focus", handler7);
		window.addEventListener("pageshow", handler7);
		let handler8 = () => {
			helperFunction6();
			textValue === "play" && helperFunction13();
		};
		window.addEventListener("blur", handler8);
		window.addEventListener("pagehide", () => {
			handler8();
			textValue === "draft" && gameClass3.silence();
		});
		document.addEventListener("visibilitychange", () => {
			document.hidden ? (helperFunction2(), handler8(), gameClass3.silence(), gameClass4.stop()) : (gameClass6.run?.reconnect(), timestamp = performance.now(), textValue === "ending" && helperFunction(), textValue === "home" && gameClass8.mode === "closed" && gameClass6.preview(), handler7());
		});
		let constantValue3 = 0;
		function helperFunction19() {
			gameClass.resize();
			textValue !== "home" && textValue !== "draft" && (gameClass2.resize(), textValue !== "play" && (gameClass.draw(handler3Result, 0, 1, false), gameClass2.draw(handler3Result, 0)));
		}
		window.addEventListener("resize", () => {
			window.clearTimeout(constantValue3);
			constantValue3 = window.setTimeout(helperFunction19, gameClass.mobile ? 95 : 40);
		});
		function helperFunction20(inputValue) {
			let computedValue = Math.max(timestamp, gameClass4.frameTime), advanceResult = gameClass5.advance((computedValue - timestamp) * .001);
			if (timestamp = computedValue, textValue === "play") {
				if (flagValue5) {
					gameClass.draw(handler3Result, Math.min(.04, advanceResult), 1, false, gameClass4.usingTimer);
					gameClass2.draw(handler3Result, Math.min(.04, advanceResult));
					flagValue5 = gameClass.rig.intro > .164;
					flagValue5 || (gameClass5.reset(), gameClass.resumeSampling());
					return;
				}
				for (numericValue += handler3Result.reflexTime > 0 && timeValue.fx > 0 ? advanceResult * .64 : advanceResult; numericValue >= simStep && !handler3Result.end && !handler3Result.choosing;) handler3Result.step(), numericValue -= simStep;
				gameClass6.run?.update(handler3Result);
				gameClass6.race(handler3Result);
				gameClass3.mixFrame(handler3Result.events, handler3Result);
				for (let event of handler3Result.events) event.k === "rail" ? (event.n === 7 || event.n === 5) && gameClass.rig.kick(.09 * timeValue.fx, .42 * timeValue.fx) : (gameClass.effect(event), gameClass2.event(event, handler3Result));
				handler3Result.events.length = 0;
				handler3Result.end || gameClass3.tick(handler3Result);
				gameClass.draw(handler3Result, advanceResult, clamp(numericValue / simStep, 0, 1), false, gameClass4.usingTimer);
				gameClass2.present(handler3Result, advanceResult, gameClass.underLoad);
				handler3Result.end ? helperFunction15() : handler3Result.choosing && helperFunction12();
				handler3Result.choosing && gameClass.prepareNext(handler3Result.round);
			} else textValue === "ending" && (gameClass.draw(handler3Result, advanceResult, 1, false), gameClass2.draw(handler3Result, advanceResult), numericValue2 -= advanceResult, numericValue2 <= 0 && (textValue = "report", gameClass8.open("result", handler3Result)));
			textValue === "play" && gameClass.finishFrame(inputValue);
		}
		helperFunction8();
		gameClass.rig.reset(true);
		gameClass.draw(handler3Result, 0, 1, true);
		handler();
		let handler9 = () => {
			gameClass.init(handler3Result.level);
			playSfx(timeValue);
			document.fonts?.load("900 18px BarlowHUD", "0123456789").catch(() => {});
		};
		document.readyState === "loading" ? (document.addEventListener("gf-code", handler9, { once: true }), document.addEventListener("DOMContentLoaded", handler9, { once: true })) : handler9();
	}
	function startGame() {
		try {
			helperFunction46();
		} catch (gameTimeValue) {
			console.error(gameTimeValue);
			var __bootEl = byId("boot"); __bootEl && (__bootEl.innerHTML = "<b>战场加载失败</b><p>请用支持硬件加速的 Chrome 或 Edge 打开。</p>");
		}
	}
	if (window.__erArchiveReady) {
		window.__erArchiveReady.then(() => {
			loadLanguagePreference();
			startGame();
		});
	} else startGame();
