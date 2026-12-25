	/* ===== 渲染状态与帧数据解码 ===== */
	function xb() {
		return {
			...Dn(),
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
	var yR = new Nf(), gb = [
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
	var yw = [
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
	function bb(i, e, t, n, s) {
		s.length = t;
		for (let r = 0; r < t; r++) {
			let a = s[r] = n[r] ?? (n[r] = {
				next: 0,
				hits: 0,
				damage: 0
			});
			a.kind = yw[i[e++]];
			a.weight = i[e++];
			a.color = i[e++];
			a.x = i[e++];
			a.d = i[e++];
			a.tx = i[e++];
			a.td = i[e++];
			a.r = i[e++];
			a.t = i[e++];
			a.duration = i[e++];
		}
	}
