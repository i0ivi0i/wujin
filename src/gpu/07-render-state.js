	/* ===== 渲染状态与帧数据解码 ===== */
	function dataObjectHelper32() {
		return {
			...handler13(),
			saves: [],
			credits: 0,
			earned: 0,
			runs: 0,
			seconds: 0,
			scoreRush: 0,
			deepest: 0,
			known: ["rifle"],
			music: true,
			musicGain: .3,
			unmute: 3,
			sfx: true,
			gunGain: .75,
			hitGain: .85,
			view: .75,
			sensitivity: 1,
			tracking: 1,
			fx: 1,
			quality: 1,
			autoQuality: true,
			assist: true
		};
	}
	var gameClass2 = new GameClass40(), items138 = [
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
	];
	var items139 = [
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
	function helperFunction116(index, entry, timeValue, count, items68) {
		items68.length = timeValue;
		for (let constantValue17 = 0; constantValue17 < timeValue; constantValue17++) {
			let fallbackValue = items68[constantValue17] = count[constantValue17] ?? (count[constantValue17] = {
				next: 0,
				hits: 0,
				damage: 0
			});
			fallbackValue.kind = items139[index[entry++]];
			fallbackValue.weight = index[entry++];
			fallbackValue.color = index[entry++];
			fallbackValue.x = index[entry++];
			fallbackValue.d = index[entry++];
			fallbackValue.tx = index[entry++];
			fallbackValue.td = index[entry++];
			fallbackValue.r = index[entry++];
			fallbackValue.t = index[entry++];
			fallbackValue.duration = index[entry++];
		}
	}
