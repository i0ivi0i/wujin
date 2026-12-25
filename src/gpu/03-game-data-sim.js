	/* ===== 模块 gpu/03-game-data-sim.js：游戏数据表、Boss/门/敌人模拟 ===== */
	var clamp = (i, e, t) => Math.max(e, Math.min(t, i)), lerp = (i, e, t) => i + (e - i) * t, dampLerp = (i, e, t, n) => lerp(i, e, 1 - Math.exp(-t * n)), pickRandom = (i, e) => i[Math.min(i.length - 1, Math.floor(e() * i.length))];
	function seededRng(i) {
		let e = i >>> 0;
		return () => {
			e = e + 1831565813 >>> 0;
			let t = Math.imul(e ^ e >>> 15, 1 | e);
			return t ^= t + Math.imul(t ^ t >>> 7, 61 | t), ((t ^ t >>> 14) >>> 0) / 4294967296;
		};
	}
	/* ===== Three.js r180 内嵌段结束 / 游戏模拟与渲染段恢复（抢救标记）===== */
	var slotKeys = [
		"gun",
		"troop",
		"ammo",
		"side",
		"suit",
		"pet"
	], tagInfo = {
		heat: [
			"熔火",
			"#ff9147",
			"击破引发二次爆炸"
		],
		volt: [
			"雷霆",
			"#c9a0ff",
			"间歇触发连锁电弧"
		],
		frost: [
			"极寒",
			"#70efff",
			"冻结附近目标，易伤提高"
		],
		swarm: [
			"蜂群",
			"#a4fc7c",
			"召来一对额外的支援机"
		],
		none: [
			"基础",
			"#e9f6ff",
			"标准配置"
		]
	}, Sf = {
		gun: "主武器",
		troop: "士兵",
		ammo: "子弹",
		side: "副武器",
		suit: "装甲",
		pet: "召唤物"
	}, X5 = {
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
	}, slotCatalog = Object.fromEntries(slotKeys.map((i) => [i, X5[i].map(([e, t, n, s, r], a) => ({
		id: e,
		name: t,
		note: n,
		tag: s,
		unlock: r,
		slot: i,
		index: a
	}))])), j5 = slotKeys.flatMap((i) => slotCatalog[i]), moduleById = Object.fromEntries(j5.map((i) => [i.id, i])), i2 = () => ({
		gun: "rifle",
		troop: "",
		ammo: "",
		side: "",
		suit: "",
		pet: ""
	}), makeEffect = (i, e, t) => ({
		field: i,
		op: e,
		n: t
	}), Y5 = 24, K5 = 6, bo = {
		men: "士兵",
		rounds: "子弹",
		force: "威力",
		rate: "射速",
		reach: "射程",
		effect: "弹射",
		squadPower: "军团威力",
		squadRounds: "士兵弹量",
		squadRank: "全军晋阶",
		maxHP: "生命上限",
		hp: "恢复生命",
		supply: "空中支援",
		armor: "护甲",
		companion: "召唤强化",
		mount: "副武强化",
		shell: "机甲强化"
	}, ca = (i) => "slot" in i ? tagInfo[i.tag][1] : isPenaltyEffect(i) ? "#fe4b40" : i.op === "×" ? "#22f5ac" : "#3bd6ff", isPenaltyEffect = (i) => "op" in i && (i.op === "−" || i.op === "÷"), n2 = (i) => "op" in i && isPenaltyEffect(i) ? makeEffect(i.field, i.op === "÷" ? "×" : "+", i.n) : i, ha = (i) => "slot" in i ? i.name : i.op + i.n + ([
		"force",
		"rate",
		"squadPower"
	].includes(i.field) && (i.op === "+" || i.op === "−") ? "%" : ""), ap = (i) => "slot" in i ? Sf[i.slot] + " · " + i.note : bo[i.field] + " " + ha(i), statCaps = {
		men: Y5,
		rounds: K5,
		rate: 240,
		force: 1e9,
		reach: 12,
		effect: 6,
		squadPower: 1e9,
		squadRounds: 4,
		squadRank: 1e9,
		maxHP: 1e8,
		hp: 1e8,
		supply: 1e8,
		armor: 6,
		companion: 1e8,
		mount: 1e8,
		shell: 1e8
	};
	function s2(i, e, t = statCaps[e.field]) {
		let n = e.op === "+" ? i + e.n : e.op === "−" ? i - e.n : e.op === "×" ? i * e.n : Math.ceil(i / e.n);
		return clamp(n, e.field === "force" || e.field === "rate" || e.field === "squadPower" ? 50 : e.field === "rounds" || e.field === "squadRounds" ? 1 : 0, t);
	}
	var Tf = {
		gatling: "三连射",
		rifle: "双连射",
		scatter: "扇形散射",
		rail: "贯穿弹",
		arc: "连锁电弧",
		nova: "范围爆炸",
		prism: "交叉双束",
		seeker: "追踪弹",
		glacier: "冰冻穿透"
	}, weaponAudioProfiles = {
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
	}, Af = [
		...Object.keys(weaponAudioProfiles),
		"disk",
		"plasma"
	], op = Object.fromEntries(Af.map((i, e) => [i, e])), zl = {
		fire: 16741681,
		ice: 6614015,
		spark: 13081087,
		split: 12451650,
		through: 4325336,
		core: 16732556
	};
	var vo = [
		{
			name: "苍港高架",
			theme: "bay",
			sky: 2524394,
			haze: 16772562,
			sea: 1476282,
			stone: 6916516,
			accent: 16758568,
			sun: 16772028
		},
		{
			name: "赤岩矿区",
			theme: "desert",
			sky: 4825062,
			haze: 16765849,
			sea: 15304252,
			stone: 10436647,
			accent: 16759353,
			sun: 16768414
		},
		{
			name: "极地前哨",
			theme: "ice",
			sky: 5274325,
			haze: 14351615,
			sea: 3698349,
			stone: 12179954,
			accent: 123391,
			sun: 12778239
		},
		{
			name: "霓虹街区",
			theme: "city",
			sky: 1644112,
			haze: 8870576,
			sea: 2957393,
			stone: 3883874,
			accent: 16728703,
			sun: 16749525
		},
		{
			name: "浮空群岛",
			theme: "forest",
			sky: 2592206,
			haze: 12516321,
			sea: 490374,
			stone: 5015688,
			accent: 9437026,
			sun: 16774335
		},
		{
			name: "余烬熔炉",
			theme: "lava",
			sky: 5255254,
			haze: 16155473,
			sea: 15685417,
			stone: 5324108,
			accent: 16740913,
			sun: 16750653
		},
		{
			name: "沙海日落",
			theme: "desert",
			sky: 8211109,
			haze: 16755825,
			sea: 11946562,
			stone: 9521994,
			accent: 16734069,
			sun: 16756824
		},
		{
			name: "永夜冻原",
			theme: "ice",
			sky: 1055831,
			haze: 3647151,
			sea: 804730,
			stone: 5277626,
			accent: 3210988,
			sun: 7854842
		},
		{
			name: "风暴海堤",
			theme: "bay",
			sky: 3164565,
			haze: 7515093,
			sea: 1390454,
			stone: 3891836,
			accent: 16764731,
			sun: 6392572
		},
		{
			name: "天穹轨道",
			theme: "orbit",
			sky: 725044,
			haze: 4736940,
			sea: 1183542,
			stone: 5592198,
			accent: 12159999,
			sun: 11571711
		},
		{
			name: "日冕天桥",
			theme: "corona",
			sky: 2364227,
			haze: 16750940,
			sea: 5315925,
			stone: 5653105,
			accent: 16764784,
			sun: 16761702
		}
	], r2 = [
		"突破封锁",
		"虫群奔袭",
		"钢铁壁垒",
		"空中来袭",
		"精英追猎",
		"核心决战"
	], a2 = [
		"先遣",
		"强袭",
		"风暴",
		"极限"
	], Qm = [
		"巨钳堡垒",
		"重装铁卫",
		"风暴母舰",
		"裂地巨兽",
		"天眼主脑"
	], e2 = 10 * r2.length * a2.length, Z5 = [
		"精准通过 4 道门",
		"击破 75 个单位",
		"破解 1 道红门",
		"召唤 2 次火力支援",
		"保持 15 连击",
		"剩余至少 12 人"
	];
	function stageInfo(i) {
		let e = i % e2, t = i >= e2 ? 10 : Math.floor(e / 6) % 10, n = Math.floor(e / 60), s = e % 6, r = (t + s * 2 + (s === 5 ? 1 : 0) + n) % Qm.length;
		return {
			level: i,
			zone: t,
			map: vo[t],
			tier: n,
			part: s,
			boss: r,
			bossName: Qm[r],
			name: r2[s],
			section: a2[n],
			target: Z5[s],
			strength: 1 + .042 * t + .09 * s + .324 * n
		};
	}
	var J5 = (i) => {
		let e = zl[i] || 13213951, t = new W(), n = moduleById[i].index, s = n === 3 ? 4 : n === 0 ? 3 : n === 2 ? 2 : 1;
		for (let r = 0; r < s; r++) {
			let a = (r - (s - 1) / 2) * .43, o = -Math.abs(a) * .58;
			t.tube([
				a,
				o,
				0
			], .187, .58, se, [
				0,
				0,
				0
			], .187, 12).tube([
				a,
				o + .16,
				0
			], .172, .35, e, [
				0,
				0,
				0
			], .17, 12, 1.45).tube([
				a,
				o + .42,
				0
			], .168, .24, e, [
				0,
				0,
				0
			], n === 4 ? .17 : .047, 7, 1.83).tube([
				a,
				o + .57,
				0
			], n === 4 ? .17 : .046, .091, ae, [
				0,
				0,
				0
			], .011, 7, 1.68).tube([
				a,
				o - .29,
				0
			], .202, .086, Oe).tube([
				a,
				o - .226,
				0
			], .196, .047, e, [
				0,
				0,
				0
			], .196, 12, 2.31);
			for (let c = 0; c < 6; c++) {
				let l = Math.PI * c / 3, h = .178 * Math.cos(l), f = .178 * Math.sin(l);
				t.box([
					a + f,
					o - .062,
					h
				], [
					.071,
					.246,
					.041
				], c % 2 ? e : ee, .15, [
					0,
					l,
					0
				], 1.33);
			}
		}
		for (let r = 0; r < (n === 1 ? 2 : n === 4 ? 3 : n === 5 ? 4 : 0); r++) t.hoop([
			0,
			-.25 + .165 * r,
			0
		], .37 + .043 * Math.sin(r), .021, e, [
			Be,
			.31,
			.16 + .05 * r
		], 2.18, 42);
		return t.done();
	}, $5 = () => new wt({
		depthTest: false,
		depthWrite: false,
		uniforms: {
			t: { value: 0 },
			tint: { value: new De(4443135) },
			ratio: { value: 2 }
		},
		vertexShader: "varying vec2 imageUV;void main(){imageUV=uv;gl_Position=vec4(position.xy,0.,1.);}",
		fragmentShader: `
 varying vec2 imageUV;
 uniform float ratio,t;
 uniform vec3 tint;
 float mark(float d,float w){return 1.-smoothstep(w,w+max(.001,fwidth(d)),abs(d));}
 void main(){
   vec2 uv=imageUV,p=uv-.5;p.x*=ratio;
   vec3 col=vec3(.0027,.011,.032)+vec3(.015,.041,.073)*exp(-2.3*dot(p,p));
   col+=tint*.055*exp(-4.7*dot(p,p));
   vec2 lines=abs(fract(p*9.)-.5);
   col+=vec3(.04,.21,.31)*.14*(1.-smoothstep(.003,.016,min(lines.x,lines.y)));
   vec2 d=vec2(p.x,(uv.y-.131)*6.81);
   float r=length(d);
   float a=atan(d.y,d.x)+t*.396;
   float ring=mark(r-.59,.003)*.6+mark(r-.526,.006)*smoothstep(-.33,-.14,sin(3.*a))*.29;
   ring+=mark(r-.417,.006)*(.12+.7*pow(max(0.,sin(a*52.)),6.));
   float halo=.086*exp(-abs(r-.53)*21.);
   col+=tint*(ring+halo+max(0.,.49-r)*.21);
   col+=vec3(.16,.66,.93)*.084*(1.-smoothstep(.0,.008,abs(p.x-.24*cos(t*1.15))))*smoothstep(.51,.085,abs(p.y));
   col*=.52+.48*(1.-smoothstep(.051,.75,abs(p.x)/ratio));
   col*=.78+.22*sin(uv.y*3.14159);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
 }`.replace("smoothstep(.51,.085,abs(p.y))", "(1.-smoothstep(.085,.51,abs(p.y)))")
	}), Ef = class {
		constructor(e, t, n) {
			this.field = e;
			this.didDraw = t;
			this.fail = n;
			this.scene = new Yr();
			this.cam = new $r(-2, 2, 1, -1, .05, 55);
			this.spindle = new Bn();
			this.hub = new Bn();
			this.plate = $5();
			this.lit = Nn().clone();
			this.crystals = new Map();
			this.motors = [];
			this.angle = 0;
			this.goal = 0;
			this.pose = 0;
			this.rotating = false;
			this.dragAt = -1;
			this.first = 0;
			this.prev = 0;
			this.timer = 0;
			this.serial = 0;
			this.size = new z();
			this.uid = "";
			this.draw = () => {
				if (this.uid) try {
					let e = performance.now(), t = (e - this.first) * .001, n = Math.min(.05, (e - this.prev) * .001);
					this.prev = e;
					let s = this.rotating, r = s && this.dragAt === -1 ? .335 * Math.sin(t * .835) : 0;
					this.angle += (this.goal + r - this.angle) * (1 - Math.exp(-n * 24));
					this.spindle.rotation.y = this.angle;
					this.plate.uniforms.t.value = t;
					this.lit.uniforms.phase.value = t;
					for (let a of this.motors) a(t);
					this.field.renderer.render(this.scene, this.cam);
					this.serial && (this.didDraw(this.serial), this.serial = 0);
					(s || Math.abs(this.goal - this.angle) > .002) && (this.timer = self.setTimeout(this.draw, 1e3 / 30));
				} catch {
					let e = this.serial;
					this.stop();
					this.fail(e);
				}
			};
			this.lit.uniforms.sunDir.value.set(-.6, .81, .89).normalize();
			this.lit.uniforms.sunTint.value.setHex(16773087);
			this.lit.uniforms.skyTint.value.setHex(7002111);
			for (let r of [
				"night",
				"bossHeat",
				"surge"
			]) this.lit.uniforms[r].value = 0;
			this.lit.uniforms.pulse.value.setScalar(0);
			let s = new Mt(new Ct(2, 2), this.plate);
			s.renderOrder = -8;
			s.frustumCulled = false;
			this.scene.add(s, this.spindle);
			this.spindle.add(this.hub);
			this.cam.position.set(0, 1.82, 8.2);
			this.cam.lookAt(0, 0, 0);
		}
		part(e, t = 0, n = 0, s = 0, r = 0, a = 0, o = 0, c = 1) {
			let l = this.field.batch.bins.get(e)?.mesh.geometry || this.crystals.get(e);
			if (!l) throw new Error("Unlisted model " + e);
			let h = new Mt(l, this.lit);
			return h.position.set(t, n, s), h.rotation.set(a, r, o, "YXZ"), h.scale.setScalar(c), this.hub.add(h), h;
		}
		populate(e) {
			let t = moduleById[e], n = t.slot;
			if (this.hub.clear(), this.hub.position.set(0, 0, 0), this.hub.rotation.set(0, 0, 0), this.spindle.rotation.set(0, 0, 0), this.spindle.position.setScalar(0), this.motors.length = 0, this.pose = 2.54, this.plate.uniforms.tint.value.set(t.tag === "none" ? "#46dcff" : tagInfo[t.tag][1]), n === "troop" || n === "suit") {
				let r = n === "troop" ? t.index + 1 : 0;
				this.part("suit" + r, 0, .635);
				this.part("leader" + r, 0, 1.426, -.054, 0, -.067);
				let a = this.part("scarf", -.035, 1.177, .127, 0, -.13, 0, .73);
				this.motors.push((o) => {
					a.rotation.y = .132 * Math.sin(o * 3.28);
				});
				n === "suit" && this.part(e, 0, .635);
				n === "troop" && this.part([
					"scatter",
					"rail",
					"rifle",
					"arc",
					"gatling"
				][t.index], .412, 1.03, -.23, -.06, .068, -.053, .86);
				for (let o of [-1, 1]) this.part("thigh", o * .167, .642, o * .068, 0, -.08 * o), this.part("foot", o * .176, .344, o * .091, -o * .17);
			} else {
				n === "ammo" && !this.crystals.has(e) && this.crystals.set(e, J5(e));
				this.part(e);
				n === "gun" && (this.pose = -1.892, this.hub.rotation.x = .119);
				n === "ammo" && (this.pose = -.46);
				n === "side" && (this.pose = -2.141);
				e === "dragon" && (this.pose = 2.69);
				for (let r of [-1, 1]) {
					if (e === "wolf") for (let a of [-.342, .327]) this.part("wolfLeg", r * .264, .676, a, 0, r * a * .29);
					if ((e === "warden" || e === "titan") && this.part(e + "Leg", .324 * r, .908, 0, 0, r * .077), e === "dragon") {
						let a = this.part(r === 1 ? "wing" : "wingL", .086 * r, .076);
						this.motors.push((o) => a.rotation.z = r * (Math.sin(o * 2.51) * .21 - .08));
					}
					if (e === "chopper" || e === "wisp") {
						let a = this.part("rotor", r * .958, .23, 0, 0, 0, 0, .639);
						this.motors.push((o) => a.rotation.y = o * 9.5 * r);
					}
				}
			}
			let s = new Fn().setFromObject(this.hub, true);
			s.getSize(this.size);
			this.hub.position.copy(s.getCenter(new z())).negate();
			this.goal = this.angle = this.pose;
		}
		start(e) {
			if (!e.id) {
				this.stop();
				return;
			}
			clearTimeout(this.timer);
			try {
				this.uid !== e.id && (this.populate(e.id), this.dragAt = -1, this.first = this.prev = performance.now());
				this.uid = e.id;
				this.serial = e.seq;
				this.rotating = e.animate;
				let t = e.w / e.h, n = this.size, s = Math.hypot(n.x, n.z), r = Math.max((n.y + .227 * s) * 1.146, s * 1.138 / t);
				this.plate.uniforms.ratio.value = t;
				this.cam.left = -r * t * .5;
				this.cam.right = -this.cam.left;
				this.cam.bottom = -r * .5;
				this.cam.top = r * .5;
				this.cam.updateProjectionMatrix();
				this.field.renderer.setDrawingBufferSize(e.w, e.h, 1);
				this.draw();
			} catch {
				this.stop();
				this.fail(e.seq);
			}
		}
		turn(e) {
			this.uid && (this.goal += e, this.dragAt = performance.now(), this.rotating || (clearTimeout(this.timer), this.draw()));
		}
		stop() {
			clearTimeout(this.timer);
			this.uid = "";
			this.hub.clear();
			this.motors.length = 0;
			this.field.resize();
		}
		get active() {
			return this.uid !== "";
		}
	};
	var h2 = [
		{
			name: "钢翼督战官",
			skill: "侧翼扫荡",
			motif: 25,
			road: "B",
			finisher: "",
			final: "",
			guide: ""
		},
		{
			name: "合金卫城",
			skill: "双壁合围",
			motif: 26,
			road: "C",
			finisher: "",
			final: "",
			guide: ""
		},
		{
			name: "赤轨双锋",
			skill: "折返扫射",
			motif: 27,
			road: "AD",
			finisher: "",
			final: "",
			guide: ""
		}
	], Hl = [];
	function registerBoss(i, e, t, n = "", s = "", r = "", a = "") {
		Hl.push({
			name: i,
			skill: e,
			motif: t,
			road: n,
			finisher: s,
			final: r,
			guide: a
		});
	}
	registerBoss("陨火领主", "熔星坠落", 0);
	registerBoss("暗羽猎手", "暗箭穿廊", 1);
	registerBoss("环海机械蛇", "蛇形绞杀", 2);
	registerBoss("裂谷装甲列车", "双轨冲撞", 3);
	registerBoss("双生镜像", "镜像交锋", 4);
	registerBoss("蜂群母舰", "蜂群俯冲", 5);
	registerBoss("逐影猎兽", "背袭突进", 6, "T", "追影扑杀", "T", "先引诱，锁定后撤离");
	registerBoss("极寒哨兵", "霜环封路", 7, "H", "冰心圣域", "H", "进中路，留在绿区蓄盾");
	registerBoss("天雷巨像", "落雷连锁", 8, "BD", "双极雷跃", "BD", "先左内，再右内");
	registerBoss("日蚀主脑", "日蚀扫线", 9, "AC", "逐日横扫", "ACE", "从左经中路移到右边");
	registerBoss("沙漏先知", "流沙回旋", 10, "TB", "逆时沙暴", "TE", "诱导落沙，再撤至右侧");
	registerBoss("赤潮舰长", "潮汐对撞", 11, "OC", "潮眼逆流", "OHO", "靠外，回中蓄盾，再散开");
	registerBoss("碎星织女", "星线穿梭", 12, "vD", "星桥裂变", "DvD", "右内起步，到左边接星再撤回右内");
	registerBoss("磁极卫士", "极性翻转", 13, "EC", "磁场倒置", "EA", "从最右横穿到最左");
	registerBoss("黑曜主教", "棱镜折射", 14, "IB", "折光迷宫", "IBC", "双缝择一，转左内再回中");
	registerBoss("熔钟守望者", "钟摆撞击", 15, "CB", "三响摆锤", "CAB", "先中再左，回撤半格");
	registerBoss("岚翼祭司", "旋风卷袭", 16, "EL", "回旋风墙", "ELD", "从右到左蓄盾，再转右内");
	registerBoss("白夜幽灵", "残影追猎", 17, "AT", "双重残像", "ATD", "左侧引诱，锁定后转右内");
	registerBoss("山岳巨匠", "岩柱合围", 18, "CI", "裂谷震波", "CIE", "中间起步，钻缝再靠右");
	registerBoss("潮音鲸王", "深海回响", 19, "RH", "深渊合鸣", "RHA", "右路蓄盾，回中蓄盾，再靠左");
	registerBoss("烬羽女皇", "燃羽交织", 20, "BE", "焚空折翼", "BEH", "左内穿到右侧，回中蓄盾");
	registerBoss("虚空摆渡者", "裂隙换岸", 21, "OA", "渡界折返", "OAE", "先靠边，再左进右出");
	registerBoss("夜幕司令", "暗幕追星", 22, "DT", "星落无声", "DTL", "右内引诱，锁定后左侧蓄盾");
	registerBoss("极光仲裁者", "虹桥断层", 23, "LB", "极光折线", "LBED", "左侧蓄盾，向右推进再回撤");
	registerBoss("终焉指挥官", "断空三奏", 24, "AH", "终焉四重奏", "AHEB", "从左回中蓄盾，右进左退");
	var Q5 = [
		"最左",
		"左内",
		"中路",
		"右内",
		"最右"
	], lp = [
		-4.37,
		-2.26,
		0,
		2.26,
		4.37
	], Ol = "ABCDElbhdrvwxyz", e_ = [
		"陨火",
		"暗羽",
		"双轨",
		"雷鸣",
		"逐影",
		"岩壁",
		"潮音",
		"极冰",
		"磁环",
		"岚翼",
		"日蚀",
		"棱光",
		"赤潮",
		"星丝",
		"烬羽"
	], hp = [
		0,
		1,
		3,
		8,
		6,
		18,
		19,
		7,
		13,
		16,
		9,
		14,
		11,
		12,
		20
	], kf = (i) => Ol.indexOf(i);
	function f2(i) {
		return i === "H" ? 2 : i === "L" ? 0 : i === "R" ? 4 : kf(i) % 5;
	}
	function u2(i) {
		if (i === "T") return "引开追踪";
		if (i === "O") return "两边择一";
		if (i === "I") return "穿双缝";
		let e = kf(i);
		return Q5[f2(i)] + (e < 0 || e >= 5 && e < 10 ? "蓄盾" : e >= 10 ? "接星再撤" : "");
	}
	var t_ = new Set([...h2, ...Hl].flatMap((i) => [i.road, i.final]).map((i) => i.replace(/H/g, "h").replace(/L/g, "l").replace(/R/g, "r")));
	function o2(i) {
		return t_.has(i) ? i + "T" : i;
	}
	function i_(i) {
		let e = i - 9 - Hl.length, t = 2, n = 36;
		for (; e >= n;) e -= n, t++, n *= 12;
		let s = (e * 71 + 17) % (n * 5), r = [s % 15];
		for (s = Math.floor(s / 15); r.length < t;) {
			let f = s % 12, u = r[r.length - 1] % 5;
			r.push(5 * Math.floor(f / 4) + (u + 1 + f % 4) % 5);
			s = Math.floor(s / 12);
		}
		let a = o2(r.map((f) => Ol[f]).join("")), o = o2(r.slice().reverse().map((f) => Ol[(Math.floor(f / 5) + 1) % 3 * 5 + 4 - f % 5]).join("")), c = r.map((f) => e_[f]), l = c[0] + c[1] + (t === 2 ? "使" : t === 3 ? "王" : "主") + "·" + i, h = c.join("·") + (a.endsWith("T") ? "·追影" : "");
		return {
			name: l,
			skill: h,
			motif: hp[r[0]],
			road: a,
			finisher: "逆序·" + c.slice().reverse().join("") + (o.endsWith("T") ? "·追影" : ""),
			final: o,
			guide: o.split("").map(u2).join(" → ")
		};
	}
	var l2 = 0, c2;
	function getBoss(i) {
		if (!(i < 6)) return i < 9 ? h2[i - 6] : i === l2 ? c2 : (l2 = i, c2 = Hl[i - 9] ?? i_(i));
	}
	function bestLaneSpot(i, e, t) {
		let n = 0, s = 1 / 0, r = i.slice().sort((o, c) => o - c), a = -5.65;
		for (let o = 0; o <= r.length; o++) {
			let c = o === r.length ? 5.65 : r[o] - e;
			if (c - a > .75) {
				let l = clamp(t, a + Math.min(1.2, (c - a) / 2), c - Math.min(1.2, (c - a) / 2)), h = Math.abs(t - l) + Math.abs(l) * .12 - Math.min(3, c - a) * .28;
				h < s && (n = l, s = h);
			}
			a = Math.max(a, r[o] + e);
		}
		return n;
	}
	function d2(i, e, t) {
		let n = [clamp(i, -5.25, 5.25)], s = 1.75;
		return {
			spots: n,
			radius: s,
			safe: bestLaneSpot(n, s, i),
			power: e,
			ttl: t,
			time: t
		};
	}
	function p2(i) {
		return i.star !== undefined && !i.touched && i.ttl > .78;
	}
	function m2(i, e, t, n, s, r) {
		return {
			style: i,
			spots: e,
			radius: t,
			ttl: n,
			time: n,
			heavy: true,
			power: 7,
			fatal: r,
			safe: bestLaneSpot(e, t, s)
		};
	}
	function n_(i, e, t, n) {
		let s = clamp(t, -4.32, 4.32), r = s < 0 ? -1 : 1, a = e % 2 ? 1 : -1, o = (l, h) => m2(i, l, h, n ? 1.57 : e === 0 ? 2.15 : 1.68, t, false), c;
		switch (i) {
			case 0:
				c = o(e % 2 ? [s, -r * 3.76] : [s], 1.94);
				break;
			case 1:
				c = o([r * 4.23, r * .74], 1.65);
				c.next = o([-r * 4.23, -r * .74], 1.65);
				break;
			case 2:
				c = o([-4 * a, 0], 1.64);
				(n || e % 2) && (c.next = o([0, 4 * a], 1.64));
				break;
			case 3:
				c = e % 2 ? o([-3.1, 3.1], 2.09) : o([0], 2.66);
				break;
			case 4: {
				let l = Math.max(1.94, Math.abs(s));
				c = o([-l, l], 1.46);
				(n || e % 2) && (c.next = o([0], 1.46));
				break;
			}
			default: c = o([
				-4,
				0,
				4
			], 1.16);
		}
		return c.next && (c.step = 1, c.total = 2, c.next.step = 2, c.next.total = 2, c.next.ttl = c.next.time = 1.45, c.next.safe = bestLaneSpot(c.next.spots, c.next.radius, c.safe)), c;
	}
	function cp(i, e, t, n, s, r) {
		let a = kf(i), o = f2(i), c = a >= 5 && a < 10 || i === "H" || i === "L" || i === "R", l = a >= 10, h = n && s ? 3.35 : l ? 2.68 : n ? r ? 1.96 : 2.18 : c || i === "T" ? 2.08 : 1.56, f = (d, m) => m2(e, d, m, h, t, s), u;
		if (i === "T") u = f([clamp(t, -4.45, 4.45)], 2.17), u.tracking = n && s ? 1.25 : .54;
		else if (l) u = f([lp[o]], 1.82), u.star = lp[o], u.safe = bestLaneSpot(u.spots, u.radius, u.star);
		else if (i === "I") u = f([
			-5.5,
			0,
			5.5
		], 1.61);
		else if (i === "O") u = f([0], 2.76);
		else {
			let d = o < 2 ? -1 : 1, m = c ? -.14 : 0;
			o === 2 ? u = f([-3.66, 3.66], 2.32 + m) : o === 1 || o === 3 ? u = f([
				5.51 * d,
				-.98 * d,
				-4.65 * d
			], 1.99 + m) : u = f([.62 * d, -3.76 * d], 2.26 + m);
			u.safe = lp[o];
			c && (u.hold = s ? .58 : .38, u.charge = 0);
		}
		return u.label = u2(i), u;
	}
	function Vl(i, e, t, n, s = false) {
		let r = getBoss(i);
		if (!r.road) return n_(r.motif, e, t, n);
		let a = i === 6 ? t >= 0 ? "B" : "D" : i === 7 ? e % 2 ? "O" : "C" : i === 8 ? e % 2 ? "EB" : "AD" : s ? r.final : r.road, o = a.length, c = i < 9 + Hl.length, l = r.road.endsWith("T") ? r.road.slice(0, -1) : r.road, h, f;
		for (let u = 0; u < o; u++) {
			let d = a[u], m = c ? r.motif : d === "T" ? 6 : hp[kf(l[s ? l.length - 1 - u : u])], g = cp(d, m, f?.safe ?? t, u === 0, s, n);
			i < 9 && (g.time += i === 6 ? .42 : .21, g.ttl = g.time);
			g.step = u + 1;
			g.total = o;
			f ? f.next = g : h = g;
			f = g;
		}
		if (!c && i >= 45 && e % 2 === 1 && o < 4 && !a.includes("T")) {
			let u = cp("T", 6, h.safe, false, s, n);
			u.next = h.next;
			h.next = u;
			let d = 1;
			for (let m = h; m; m = m.next) m.step = d++, m.total = o + 1;
		}
		return h;
	}
	function x2(i, e, t, n) {
		let s, r, a = n > 1 && n % 4 === 3;
		for (let o = 0; o < i.length; o++) {
			let c = i[o], l = Ol.indexOf(c), h = a && l >= 0 ? Ol[Math.floor(l / 5) * 5 + 4 - l % 5] : a && c === "L" ? "R" : a && c === "R" ? "L" : c, f = cp(h, o === 0 ? t : l >= 0 ? hp[Math.max(0, l)] : t, r?.safe ?? e, o === 0, false, true);
			f.total = i.length;
			f.step = o + 1;
			r ? r.next = f : s = f;
			r = f;
		}
		return s;
	}
	function js(i) {
		let e = i.time;
		for (let t = i.next; t; t = t.next) e += t.time;
		return e;
	}
	function g2(i, e, t) {
		if (i.tracking && (i.spots[0] = clamp(e, -4.45, 4.45), i.tracking = Math.max(0, i.tracking - t), i.tracking || (i.safe = bestLaneSpot(i.spots, i.radius, e), i.label = "已锁定")), i.star !== undefined && !i.touched && Math.abs(e - i.star) <= .96 && (i.touched = true), i.hold) {
			let n = true;
			for (let s of i.spots) if (Math.abs(s - e) < i.radius) {
				n = false;
				break;
			}
			i.charge = n ? Math.min(i.hold, (i.charge || 0) + t) : 0;
		}
	}
	var roadHalfWidth = 5.65, simStep = 1 / 120;
	function fp(i, e, t, n) {
		let s = i.x - e, r = i.v + t * s, a = Math.exp(-t * n);
		i.x = e + (s + r * n) * a;
		i.v = (i.v - r * t * n) * a;
	}
	var Rf = class {
		constructor() {
			this.x = 0;
			this.v = 0;
			this.target = 0;
			this.dir = 0;
			this.bank = 0;
			this.keyTime = 0;
			this.prev = 0;
			this.lean = 0;
		}
		command(e) {
			this.target = clamp(e, -roadHalfWidth, roadHalfWidth);
			this.dir = 0;
		}
		steer(e) {
			this.dir !== e && (e === 0 && (this.target = clamp(this.x + this.v * .021, -roadHalfWidth, roadHalfWidth)), this.dir = e, this.keyTime = 0);
		}
		stop() {
			this.dir = 0;
			this.target = this.x;
			this.v = 0;
			this.keyTime = 0;
		}
		step(e) {
			if (this.prev = this.x, this.dir) {
				this.keyTime += e;
				let s = lerp(15, 24, Math.min(1, this.keyTime / .16));
				this.target = clamp(this.x + this.dir * s * .042, -roadHalfWidth, roadHalfWidth);
			}
			let t = this.target - this.x, n = this.x + clamp(t, -1.68, 1.68);
			fp(this, n, Math.abs(t) > .36 ? 50 : 39, e);
			Math.abs(this.x) > roadHalfWidth && (this.x = clamp(this.x, -roadHalfWidth, roadHalfWidth), this.v = 0);
			this.lean = this.bank;
			this.bank += (clamp(this.v / 27, -1, 1) - this.bank) * (1 - Math.exp(-18 * e));
		}
	};
	function Cf(i, e, t) {
		return {
			x: e,
			px: e,
			z: 0,
			pz: 0,
			kick: 0,
			flash: 0,
			cool: .008 + i % 7 * .028,
			born: t,
			seed: i * .61803398875 % 1,
			yaw: 0,
			rise: t > 0 ? .42 : 0
		};
	}
	function s_(i, e, t, n, s = -1) {
		if (!i) return {
			x: t,
			z: 0,
			row: 0
		};
		if (s === 0) {
			let y = i % 2 ? 1 : -1, v = i - 1 >> 1, b = v % 6, _ = Math.floor(v / 6), S = 1.03 + b * .625 + _ * 1.14, w = 2.76 + b * .623 - _ * .19;
			return {
				x: t * .115 + y * (S + .048 * n),
				z: w,
				row: b
			};
		}
		let r = e <= 5 ? e - 1 : e <= 9 ? 4 : e <= 13 ? 5 : e <= 19 ? 6 : 8, a = Math.floor((i - 1) / r), o = (i - 1) % r, c = Math.min(e - 1 - a * r, r), l = e === 3 ? 2.54 : r <= 3 ? 1.24 : r < 6 ? 1.057 : r < 8 ? .991 : .952, h = clamp((Math.abs(t) - 2.39) / 2.88, 0, 1), f = l * (1 - .073 * h), d = 5.85 - (r - 1) * f * .5, m = Math.sign(t) * Math.min(d, Math.abs(t)), g = (o - (c - 1) * .5) * f, x = m + g, p = 3.57 + Math.max(0, 1.6 - Math.abs(x - t)) * .17 + a * .89 + Math.abs(n) * a * .044;
		return {
			x,
			z: p,
			row: a
		};
	}
	var r_ = Array.from({ length: 10 }, (i, e) => 1 - Math.exp(-simStep * (37 / (1 + e * .28)))), a_ = 1 - Math.exp(-11 * simStep), o_ = Math.exp(-18 * simStep);
	function yo(i, e, t, n, s, r, a = false, o = -1) {
		let c = s_(e, t, n, s, o);
		i.px = i.x;
		i.pz = i.z;
		let l = a || e === 0 ? 1 : r === simStep ? r_[c.row] : 1 - Math.exp(-r * (37 / (1 + c.row * .28)));
		i.x = lerp(i.x, c.x, l);
		i.z = lerp(i.z, c.z, a ? 1 : r === simStep ? a_ : 1 - Math.exp(-11 * r));
		a && (i.px = i.x, i.pz = i.z);
		i.flash = Math.max(0, i.flash - r);
		i.kick *= r === simStep ? o_ : Math.exp(-18 * r);
		i.rise = Math.max(0, i.rise - r);
	}
	var enemyRadius = .412, up = (i) => i.rad * .69, enemyOuterRadius = (i) => up(i) + enemyRadius, _o = (i) => i.x + i.vx * (i.d / i.spd), Pf = class {
		constructor() {
			this.zones = [];
			this.pool = [];
			this.target = 0;
		}
		add(e, t, n, s) {
			if (e + t < -roadHalfWidth || e - t > roadHalfWidth || n < 0) return;
			let r = this.zones.length, a = this.pool[r] ?? (this.pool[r] = {
				x: e,
				r: t,
				eta: n,
				kind: s
			});
			a.x = e;
			a.r = t;
			a.eta = n;
			a.kind = s;
			this.zones.push(a);
		}
		scan(e) {
			if (this.zones.length = 0, this.first = undefined, this.target = e.x, e.end || e.clearedRound) return;
			let t = e.warning;
			if (t) for (let r of t.spots) this.add(r, t.radius, t.ttl, "zone");
			for (let r of e.hazards) {
				if (r.spd <= 0) continue;
				let a = r.d / r.spd;
				a + Math.max(0, r.wait) <= 1.46 && this.add(_o(r), enemyOuterRadius(r), a + Math.max(0, r.wait), "shot");
			}
			for (let r of e.enemies) {
				if (r.kind === "node" || r.kind === "cache" || r.hp <= 0 || r.speed <= 0 || r.d <= 0) continue;
				let a = r.d / (r.speed * (r.cold > 0 ? .66 : 1));
				if (a > (r.kind === "block" ? 1.34 : .45)) continue;
				let o = r.x + r.dx * a;
				(r.kind === "block" || Math.abs(e.x - o) < r.r + 1.09) && this.add(o, r.r + enemyRadius, a, r.kind === "block" ? "block" : "bot");
			}
			let n;
			for (let r of this.zones) Math.abs(e.x - r.x) < r.r && (!n || r.eta < n.eta) && (n = r);
			if (t && p2(t)) {
				this.target = t.star;
				this.first = this.zones[0];
				return;
			}
			if (t && t.safe !== undefined && !t.tracking) {
				let r = this.zones.find((a) => a.kind === "zone" && Math.abs(e.x - a.x) < a.r);
				if (r) {
					this.first = r;
					this.target = t.safe;
					return;
				}
			}
			if (t?.tracking && n?.kind === "zone" || (this.first = n, !n)) return;
			let s = 1 / 0;
			for (let r of this.zones) for (let a = -1; a <= 1; a += 2) {
				let o = Math.max(-roadHalfWidth, Math.min(roadHalfWidth, r.x + a * (r.r + .38))), c = false;
				for (let h of this.zones) if ((h.kind === "zone" || h.eta <= n.eta + .48) && Math.abs(o - h.x) < h.r + .07) {
					c = true;
					break;
				}
				if (c) continue;
				let l = Math.abs(o - e.x) + Math.abs(o) * .061;
				l < s && (s = l, this.target = o);
			}
		}
	};
	var l_ = [
		[
			18,
			15,
			16,
			6,
			1
		],
		[
			14,
			22,
			21,
			5,
			16
		],
		[
			19,
			12,
			16,
			6,
			22
		],
		[
			21,
			18,
			13,
			5,
			15
		],
		[
			12,
			14,
			9,
			22,
			13
		],
		[
			20,
			1,
			21,
			14,
			16
		],
		[
			17,
			22,
			18,
			2,
			16
		],
		[
			23,
			19,
			0,
			15,
			21
		],
		[
			24,
			13,
			14,
			21,
			15
		],
		[
			21,
			4,
			22,
			10,
			14
		],
		[
			15,
			21,
			18,
			4,
			22
		],
		[
			16,
			19,
			23,
			5,
			20
		]
	], c_ = [
		"熔核裂变",
		"剪翼回旋",
		"双首突咬",
		"重轨冲锋",
		"棱镜换位",
		"蜂群分击",
		"追影跃袭",
		"双核冰封",
		"折线引雷",
		"日冕折返",
		"逆转沙漏",
		"漂流潮汐"
	], b2 = [
		"轮刃",
		"焰弹",
		"蜂机",
		"冰棱"
	], v2 = [
		16760648,
		16738364,
		15438591,
		6811647
	], y2 = (i) => c_[i];
	function pp(i) {
		return i === 1 ? 2 : 3;
	}
	function mp(i, e, t) {
		let n = l_[i], s = pp(e), r = Math.floor(t / s), a = t % s, o = (e - 1 + r * 2) % n.length, c = n[o], l = n[(o + 1 + (Math.floor((e - 1) / 5) + r) % 4) % n.length], h = a === 0 ? i : a === 1 ? c : l, f = a === 0 ? c : a === 1 && s === 3 ? l : -1, u = (i * 3 + e + r + a) % 4;
		return {
			id: h,
			step: a,
			total: s,
			next: f,
			wing: u,
			mod: (e - 1 + r + i) % 4
		};
	}
	function _2(i, e, t) {
		let n = mp(i, e, t);
		return {
			rank: e,
			step: n.step,
			total: n.total,
			next: n.next,
			main: n.step === 0,
			mod: n.mod,
			wing: n.wing,
			paired: false,
			port: (e + i + t) % 2 ? 1 : -1,
			target: 0
		};
	}
	function M2(i) {
		let e = [];
		if (i.id === 3 || i.id === 6 || i.id === 17) e.push({
			x: i.at,
			r: i.id === 3 ? 1.94 : 1.31
		});
		else if (i.id === 15) e.push({
			x: i.from,
			r: 1.21
		});
		else for (let t of i.parts) t.decoy || e.push({
			x: t.tx,
			r: t.r + enemyRadius
		});
		return e;
	}
	function dp(i, e) {
		let t = i.slice().sort((a, o) => a.x - a.r - (o.x - o.r)), n = -roadHalfWidth, s = 1 / 0, r;
		for (let a = 0; a <= t.length; a++) {
			let o = t[a], c = o ? Math.min(o.x - o.r, roadHalfWidth) : roadHalfWidth;
			if (c - n >= 1.04) {
				let l = clamp(e, n + .52, c - .52), h = Math.abs(l - e) - .15 * Math.min(c - n, 2.5);
				h < s && (r = l, s = h);
			}
			o && (n = Math.max(n, o.x + o.r));
		}
		return r;
	}
	function w2(i) {
		!i.up || i.up.gap !== undefined || i.id !== 22 || i.parts.every((e) => e.gone || i.age >= e.delay - .65) && (i.up.gap = dp(M2(i), i.from));
	}
	var h_ = new Set([
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		12,
		14,
		15,
		16,
		17,
		18,
		20,
		21
	]);
	function S2(i) {
		let e = i.up;
		if (!e || !h_.has(i.id)) return;
		let t = M2(i), n = i.id === 3 || i.id === 6 || i.id === 17 || i.id === 15, s = i.time - (n ? .39 : .16), r = [
			.46,
			.56,
			.5,
			.41
		][e.wing], a = e.rank > 1 || i.id === 3 ? 2 : 1, o = e.port;
		for (let c = 0; c < a; c++) {
			let l = c ? -o : o, h = [
				(2.52 + e.mod * .42) * l,
				l * 4.71,
				l * 1.62,
				-l * 3.69,
				0,
				-l * 5.12
			];
			for (let f of h) {
				if (t.some((b) => Math.abs(b.x - f) < b.r + r - .12)) continue;
				let u = {
					x: f,
					r: r + enemyRadius
				}, d = dp([...t, u], i.from);
				if (d === undefined) continue;
				let m = i.mx + l * 2.85, g = i.my + 1.4, x = i.md - .62, p = .84 + c * .26, y = s - .42 + c * .24 - p, v = {
					x: m,
					y: g,
					d: x,
					sx: m,
					sy: g,
					sd: x,
					tx: f,
					clock: 0,
					delay: p,
					life: y,
					r,
					hp: 1,
					last: -5,
					index: i.parts.length,
					decoy: false,
					gone: false,
					port: l
				};
				i.parts.push(v);
				e.gap = d;
				e.paired = true;
				t.push(u);
				break;
			}
		}
		!e.paired && t.length > 1 && (e.gap = dp(t, i.from));
	}
	function T2(i, e) {
		let t = e.clock = clamp((i.age - e.delay) / e.life, 0, 1), n = e.port, s = i.up.wing, r = Math.sin(t * Math.PI), a = Math.sin(t * Math.PI * 2) * r;
		e.x = clamp(e.sx + (e.tx - e.sx) * t + n * (s === 2 ? a * 1.73 : s === 3 ? -r * 1.9 : r * 1.19), -6.24, 6.24);
		e.y = e.sy + (.86 - e.sy) * t + r * (s === 1 ? 2.86 : s === 2 ? .14 : 1.12);
		e.d = e.sd * (1 - t);
	}
	var { abs: absFn6, min: xp, sin: Sr, cos: A2, PI: PI2 } = Math, f_ = [
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		4,
		8,
		1,
		10,
		11,
		6,
		0,
		2,
		5,
		9,
		1,
		7,
		8
	], fa = (i, e) => f_[i - 9] ?? (e * 5 + i + Math.floor(i / 9) * 3) % 12, u_ = [
		[0, 18],
		[
			1,
			14,
			22
		],
		[2, 19],
		[3],
		[4, 12],
		[5, 20],
		[6, 17],
		[7, 23],
		[
			8,
			13,
			24
		],
		[9, 21],
		[10, 15],
		[11, 16]
	], d_ = [
		"熔核陨石",
		"暗羽齐射",
		"蛇首突咬",
		"列车冲锋",
		"真假棱镜",
		"蜂群出舱",
		"猎兽飞扑",
		"冰封脉冲",
		"雷塔过载",
		"日冕射线",
		"沙漏时停",
		"潮汐巨浪",
		"星丝织网",
		"磁极牵引",
		"折光飞刃",
		"熔钟摆锤",
		"双翼龙卷",
		"幽影扑袭",
		"碎岩崩落",
		"深海声呐",
		"烬羽回旋",
		"裂隙星环",
		"夜幕追星",
		"极光共振",
		"雷霆协奏"
	], p_ = [
		16745800,
		14981887,
		4325335,
		16763717,
		16743663,
		16764485,
		16736587,
		9431807,
		12691967,
		16759362,
		16764014,
		5432063,
		16675530,
		6676479,
		11179775,
		16746321,
		6291438,
		11837951,
		16750426,
		7663103,
		16740675,
		12618239,
		9678335,
		7012276,
		16769636
	], isBossA = (i) => i === 3 || i === 6 || i === 17, Gl = (i) => i === 9 || i === 15, isBossC = (i) => i === 8 || i === 13 || i === 24, ua = (i) => i === 7 || i === 11 || i === 19 || i === 23;
	function m_(i) {
		switch (i) {
			case 0:
			case 18: return "集火碎岩或绕开";
			case 1:
			case 14:
			case 20: return "穿过飞刃间隙";
			case 2: return "打断亮节或躲开蛇首";
			case 3: return "避开车头或打掉车钩";
			case 4: return "打亮镜，忽略残像";
			case 5: return "迎击蜂群或侧移";
			case 6:
			case 17: return "锁定后躲开飞扑";
			case 7: return "拾取暖芯抵御冰封";
			case 8: return "靠近电塔导走雷电";
			case 9: return "穿过光束，切勿停留";
			case 10: return "停稳，让沙漏翻转";
			case 11: return "拾取浮标越过浪头";
			case 12: return "击碎两端的线轴";
			case 13: return "反向拉断磁链";
			case 15: return "避开摆锤落点";
			case 16: return "绕开龙卷风";
			case 19: return "声波到来时留在泡内";
			case 21: return "避开出口的星环";
			case 22: return "追星锁定后横移";
			case 23: return "依次接取两枚光芯";
			default: return "依次接通两座雷塔";
		}
	}
	function gp(i, e = i.round, t = i.duel.profile.motion) {
		if (i.revision < 794 || e < 34) return 0;
		let n = fa(e, t);
		return 1 + i.hullWins[n] + +(e === i.round + 1 && i.round >= 34 && n === fa(i.round, i.duel.profile.motion));
	}
	var x_ = (i) => i.id === 23 || i.id === 24 || i.up?.main && (i.id === 7 || i.id === 8);
	function g_(i) {
		if (i.up?.main) {
			if (i.id === 9) return "光束折返 · 快速穿过";
			if (i.id === 10) return i.phase ? "保持静止" : "先触碰金钟，再停稳";
			if (i.id === 7) return "依次拾取两枚暖芯";
			if (i.id === 8) return "依次接通两座雷塔";
			if (i.id === 2) return "打断双首或穿过缺口";
			if (i.id === 11) return "追上漂流浮标";
		}
		return m_(i.id);
	}
	function b_(i, e, t, n = 0) {
		let s = fa(i, e), r = u_[s];
		if (n) return {
			body: s,
			id: mp(s, n, t).id
		};
		let a = i <= 33 ? i - 9 : r[(i + e) % r.length];
		return {
			body: s,
			id: r[(r.indexOf(a) + t) % r.length]
		};
	}
	function spawnGatePair(i, e, t, n, s, r, a, o, c = false) {
		let l = {
			x: e,
			y: t,
			d: n,
			sx: e,
			sy: t,
			sd: n,
			tx: clamp(s, -5.4, 5.4),
			clock: 0,
			delay: a,
			life: i.time - a - .16,
			r,
			hp: o,
			last: -5,
			index: i.parts.length,
			decoy: c,
			gone: false
		};
		i.parts.push(l);
	}
	var v_ = (i) => i < 0 ? -1 : 1;
	function bp(i, e, t, n = gp(i)) {
		let { id: s, body: r } = b_(i.round, i.duel.profile.motion, t, n), a = n ? _2(r, n, t) : undefined, o = !!a?.main, c = i.round >= 15 && (t % 3 === 1 || i.half), l = absFn6(i.x) < .5 ? (t + i.round) % 2 ? 1 : -1 : -v_(i.x), h = clamp(i.x, -4.66, 4.66), f = l * (3.42 + .22 * (t % 3)), u = isBossA(s) ? 1.34 : Gl(s) ? 1.15 : isBossC(s) || ua(s) || s === 10 ? 1.1 : .91, d = o && (s === 7 || s === 8 || s === 10) ? 4.48 : o && s === 9 ? 5.04 : (s === 23 || s === 24 ? 4.18 : s === 9 || s === 5 || s === 12 ? 3.65 : s === 10 || s === 13 ? 2.94 : 3.26) + (c ? .16 : 0), m = {
			mx: e.x,
			my: e.y,
			md: e.d,
			id: s,
			body: r,
			up: a,
			name: o ? y2(r) : d_[s],
			tint: p_[s],
			cycle: t,
			side: l,
			ultimate: c,
			age: 0,
			arm: u,
			time: d,
			from: h,
			to: f,
			at: h,
			front: 14,
			charge: 0,
			ward: true,
			success: false,
			fired: false,
			phase: 0,
			parts: []
		};
		a && (o && ((s === 7 || s === 8 || s === 11) && (m.to = l * (2.37 + a.mod * .47)), s === 10 && (m.to = l * (2.86 + .21 * a.mod)), s === 9 && a.mod % 2 === 1 && (m.side *= -1, m.at = -m.side * 4.47)), a.target = m.to);
		let g = e.d, x = e.y, p = e.x;
		if (s === 0 || s === 18) {
			let y = o || s === 18 || c ? 3 : 1;
			for (let v = 0; v < y; v++) {
				let b = v === 0 ? 0 : v === 1 ? -1 : 1;
				spawnGatePair(m, p + b * (o ? .32 : 2.15), x + .3 + absFn6(b), g - 1.66, h + b * 3.54, y === 1 ? 1.04 : .74, u + v * .24, 2);
			}
		} else if (s === 1 || s === 14 || s === 20 || s === 22) {
			let y = s === 22 ? 2 : o || c || s === 20 ? 5 : 3;
			for (let v = 0; v < y; v++) {
				let b = (v % 2 ? 1 : -1) * (o && a.mod % 2 ? -1 : 1), _ = v - (y - 1) * .5, S = s === 22 ? h : a && y === 5 ? clamp(h, -.54, .54) + [
					-5.08,
					-2.81,
					0,
					2.81,
					5.08
				][v] : clamp(h, -1.28, 1.28) + _ * 2.34;
				spawnGatePair(m, p + (s === 20 ? 1.16 : 2.04) * b, x + .2, g - 1.54, S, .36, u + (s === 22 ? .64 * v : .13 * v), 0);
			}
		} else if (s === 2) spawnGatePair(m, p - (o ? l * 1.04 : 0), x - .3, g - 2.5, h, 1.07, u, 2), o && spawnGatePair(m, p + l * 1.42, x + .18, g - 1.87, h + l * 3.87, .91, u + .36, 1);
		else if (s === 4 || s === 12) {
			let y = (i.seed + t + i.round) % 3, v = s === 4 ? 3 : 2;
			for (let b = 0; b < v; b++) {
				let _ = s === 4 ? b - 1 : b ? 1 : -1;
				spawnGatePair(m, p + _ * 1.96, x, g - 1.6, s === 4 ? h : _ * 2.62, .7, 1.96 + b * .08, 1, s === 4 && b !== y);
			}
		} else if (s === 5 || s === 16 || s === 21) {
			let y = s === 5 ? o && a.mod % 2 ? 4 : 5 : s === 16 ? 2 : 3;
			for (let v = 0; v < y; v++) {
				let b = v - (y - 1) * .5, _ = s === 5 ? clamp(h, -.58, .58) + (y === 4 ? [
					-4.89,
					-1.58,
					1.58,
					4.89
				] : [
					-5.14,
					-2.96,
					0,
					2.96,
					5.14
				])[v] : s === 16 ? h + b * 3.63 : clamp(h, -1.22, 1.22) + b * 3.23;
				spawnGatePair(m, p + b * (s === 5 ? 1.16 : 3.6), x, g - (s === 5 ? 2.38 : 1.04), _, s === 16 ? .87 : .54, u + v * (s === 5 ? .21 : .16), s === 5 ? 1 : 0);
			}
		} else s === 3 ? spawnGatePair(m, h, 1.19, g - 2.08, h, .83, .28, 2) : s === 17 || s === 6 && o ? spawnGatePair(m, -h, 1, g - 2, -h, 1.21, u, 0, true) : s === 13 ? m.to = l * 4.12 : (s === 9 || s === 15) && (m.at = -l * 4.47);
		return a && S2(m), {
			weapon: m,
			spots: [],
			time: d,
			ttl: d,
			power: 6,
			radius: 0,
			heavy: true,
			pursuit: m.name
		};
	}
	function E2(i, e, t) {
		let n = bp(i, i.boss, i.bossPhase, 0), s = n.weapon;
		s.id = 22;
		s.tint = 13406463;
		s.name = n.pursuit = "残影追弹";
		s.parts = [];
		s.arm = 1.08;
		s.time = n.ttl = n.time = 3.48;
		s.ward = false;
		s.ultimate = false;
		for (let r of t ? [e, t] : [e]) spawnGatePair(s, r.x, r.y, r.d - .61, i.x, .47, s.arm + .55 * s.parts.length, 1), s.parts[s.parts.length - 1].emitter = r.id, r.nextPulse = 8;
		return n;
	}
	function k2(i) {
		return i.up?.wingHit ? "避开副炮或击碎弹体" : g_(i);
	}
	function vp(i) {
		if (i.up?.paired) {
			let e = i.time - (isBossA(i.id) || i.id === 15 ? .39 : .16);
			for (let t of i.parts) t.port && !t.gone && (e = xp(e, t.delay + t.life));
			return Math.max(0, e - i.age);
		}
		return i.id === 9 ? Math.max(0, (i.fired ? i.time - .39 : i.arm) - i.age) : isBossA(i.id) || !i.parts.length ? Math.max(0, i.time - .39 - i.age) : Math.max(0, i.time - .16 - i.age);
	}
	var smoothstep = (i) => i * i * (3 - 2 * i);
	function R2(i, e) {
		let t = e.id;
		if (e.up?.paired) for (let a of e.parts) a.port && e.age < a.delay && (a.sx = i.x + a.port * 2.85, a.sy = i.y + 1.4, a.sd = i.d - .62);
		if (!isBossA(t)) {
			if (t !== 4 && t !== 12 && t !== 21) for (let a of e.parts) !a.port && !a.emitter && !a.gone && e.age < a.delay && (a.sx += i.x - e.mx, a.sy += i.y - e.my, a.sd += i.d - e.md);
			e.mx = i.x;
			e.my = i.y;
			e.md = i.d;
			return;
		}
		let n = clamp(e.age / .83, 0, 1), s = clamp((e.age - e.arm) / (e.time - e.arm - .39), 0, 1), r = t !== 3 ? Sr(PI2 * s) * 4.35 : 0;
		if (i.x = lerp(i.x, e.at, smoothstep(n)), t === 6 && e.up?.main && (i.x += e.side * (1.73 + .34 * e.up.mod) * Sr(s * PI2)), i.d = lerp(i.d, t === 3 ? 3 : 2.84, s * s), i.y = lerp(i.y, t === 3 ? 1.76 : 1.36, n) + r, t === 3) {
			let a = e.parts[0];
			a.x = i.x + e.side * 1.48;
			a.y = 1.25;
			a.d = Math.max(.06, i.d - 3.28);
		}
	}
	function y_(i, e) {
		let t = i.id, n = e.index, s = i.age, r = e.clock = clamp((s - e.delay) / e.life, 0, 1), a = Sr(PI2 * r), o = n % 2 ? 1 : -1, c = t === 4 || t === 12 || t === 21, l = e.sx, h = e.sy, f = e.sd;
		if (c) {
			let m = smoothstep(clamp(s / .62, 0, 1)), g = t === 4 && i.up?.main ? i.up.port * smoothstep(clamp((s - .5) / .91, 0, 1)) * 2 * PI2 / 3 : 0, x = g ? 3.84 * Sr((n - 1) * 2 * PI2 / 3 + g) : t === 4 ? (n - 1) * 3.52 : t === 12 ? o * 3.62 : (n - 1) * 3.14;
			g && (h += 1.4 * A2((n - 1) * 2 * PI2 / 3 + g));
			l = lerp(l, x, m);
			f = lerp(f, 8.44, m);
			h = lerp(h, 1.37 + .28 * A2(s * 4 + n), m);
		}
		let u = 0, d = 0;
		(t === 0 || t === 18) && (d = 4.42 * a, i.up?.main && (u = (e.sx - e.tx) * r * (1 - smoothstep(clamp((r - .21) / .39, 0, 1)))));
		(t === 1 || t === 20) && (u = o * a * (t === 20 ? 2.24 : 1.15), d = a * 1.25);
		t === 1 && i.up?.main && (u += o * 2.14 * Sr(r * PI2 * 2) * a);
		t === 2 && (u = 1.86 * Sr(s * 4 + n * PI2 + (i.up?.mod ?? 0) * .83) * a);
		t === 5 && (u = o * (i.up?.main ? 1.85 : .94) * Sr(r * PI2 * 2) * a, d = (i.up?.main && n % 2 ? 2.9 : 1.04) * a);
		t === 14 && (u = o * 2.18 * a);
		t === 16 && (u = o * 1.44 * a);
		t === 21 && (u = o * 1.83 * a);
		t === 4 && e.decoy && (d = 2.63 * a);
		t === 12 && (u = o * .74 * a);
		e.x = clamp(lerp(l, e.tx, r) + u, -6.25, 6.25);
		e.y = lerp(h, .94, r) + d;
		e.d = f * (1 - r);
	}
	function If(i, e, t, n) {
		return absFn6(i - t) < n && absFn6(e - t) < n;
	}
	function __(i, e) {
		let t = e.id;
		if (t === 11 && e.up?.main) {
			let s = smoothstep(clamp(e.age / 1.55, 0, 1));
			e.to = e.up.target + (.5 - s) * 2.37 * e.side * e.up.port;
		}
		let n = absFn6(i.x - e.to) < (t === 19 ? 1.57 : 1.23);
		if (t === 19) {
			e.charge = n ? 1 : 0;
			return;
		}
		if (t === 10) {
			if (e.up?.main && !e.phase) {
				n && (e.phase = 1, i.fx("loot", e.to, 1, .74, 1, 16763991));
				return;
			}
			e.charge = absFn6(i.steer.v) < .65 ? xp(1, e.charge + simStep / .46) : 0;
			return;
		}
		t === 13 ? e.charge = clamp((i.x - e.from) / (e.to - e.from - e.side * .82), 0, 1) : isBossC(t) ? e.charge = n ? xp(1, e.charge + simStep / .29) : 0 : e.charge = n ? 1 : 0;
		!(e.charge < 1) && (i.fx("shock", e.to, 1.3, .63, 1.26, 9043950, "", "intercept"), x_(e) && !e.phase ? (e.phase++, e.to = e.up?.main && t === 8 ? -e.side * (2.17 + .43 * e.up.mod) : -e.to, e.charge = 0) : e.success = true);
	}
	function C2(i, e, t) {
		let n = e.weapon, s = n.id;
		if (n.age += simStep, e.ttl = Math.max(0, n.time - n.age), n.age >= n.arm && (n.fired = true, n.ward = false), n.success) return "break";
		let r = n.time - .39, a = clamp((n.age - n.arm) / (r - n.arm), 0, 1);
		if (n.front = 15 * (1 - a), n.up?.paired) {
			for (let c of n.parts) if (!(!c.port || c.gone) && (T2(n, c), c.clock >= 1)) {
				if (c.gone = true, If(t, i.x, c.tx, c.r + enemyRadius)) return n.up.wingHit = true, n.name = b2[n.up.wing] + " · " + n.name, "hit";
				i.fx("bullet", c.tx, 0, .8, 1, 12451071, "", "dodge");
			}
		}
		if (isBossA(s)) return s === 3 && n.parts[0].gone ? "break" : n.age < r ? undefined : If(t, i.x, n.at, s === 3 ? 1.94 : 1.31) ? "hit" : "evade";
		if (isBossC(s) || ua(s) || s === 10) return __(i, n), n.success ? "break" : n.age < r ? undefined : n.charge >= 1 ? "break" : "hit";
		if (s === 15) return n.at = lerp(n.from, n.side * 4.73, Sr((1 - a) * PI2 * .77)), n.age < r ? undefined : If(t, i.x, n.from, 1.21) ? "hit" : "evade";
		if (s === 9) {
			n.at = n.side * lerp(-4.47, 4.47, smoothstep(n.up?.main ? 1 - absFn6(2 * a - 1) : a));
			let c = n.fired && a < 1 && absFn6(i.x - n.at) < .67;
			return n.charge = clamp(n.charge + (c ? simStep / .36 : -simStep / .19), 0, 1), n.charge >= 1 ? "hit" : n.age >= r ? "evade" : undefined;
		}
		let o = 0;
		for (let c of n.parts) if (!(c.gone || c.port)) {
			if (c.emitter && n.age < c.delay) {
				let l = i.enemies.find((h) => h.id === c.emitter && h.hp > 0);
				if (!l) {
					c.gone = true;
					c.hp = -1;
					continue;
				}
				c.sx = l.x;
				c.sy = l.y;
				c.sd = l.d - .61;
			}
			if (s === 22 && !c.clock && n.age < c.delay - .65 && (c.tx = clamp(i.x, -4.8, 4.8)), y_(n, c), c.clock >= 1) {
				if (c.gone = true, !c.decoy && If(t, i.x, c.x, c.r + enemyRadius)) return "hit";
				c.decoy || i.fx("bullet", c.x, 0, .8, 1, 12451071, "", "dodge");
			} else c.decoy || o++;
		}
		if (n.up && s === 22 && w2(n), !o) return n.parts.some((c) => c.hp < 0) ? "break" : "evade";
	}
	function P2(i, e) {
		if (i.age < (i.id === 4 || i.id === 12 ? .73 : .46)) return;
		let t;
		for (let n of i.parts) n.gone || n.decoy || n.hp <= 0 || n.d < 1 || absFn6(n.x - e) > 1.35 || (!t || n.d < t.d) && (t = n);
		return t;
	}
	function I2(i, e, t, n, s) {
		return t.gone || t.hp <= 0 || t.d + n.r + t.r < s || t.d - t.r - n.r > n.d || absFn6(t.x - n.x) > t.r + n.r || absFn6(t.y - n.y) > t.r + n.r ? false : (e.age - t.last < .115 || (t.last = e.age, --t.hp === 0 ? (t.gone = true, t.hp = -1, i.fx("shock", t.x, t.d, t.y, 1.37, 6679551, "", "intercept")) : i.fx("hit", t.x, t.d, t.y, .78, 16769710)), true);
	}
	var { abs: absFn3, max: Ar, sin: M_, PI: Wl } = Math, ql = (i) => clamp(i, 0, 1), yp = (i) => {
		let e = ql(i);
		return e * e * (3 - 2 * e);
	};
	function D2(i, e) {
		let t = e.kind === "boss", n = e.kind === "drone";
		i.x = e.x;
		i.y = t ? e.y + .1 : n ? e.y : e.kind === "skitter" ? .65 : e.y + .18;
		i.d = Ar(.18, e.d - (t ? 2.22 : n ? .64 : e.elite ? 1.12 : .76));
	}
	function L2(i, e, t) {
		let n = {
			id: i.id,
			x: 0,
			y: 0,
			d: 0,
			duration: e,
			spread: t,
			boss: i.kind === "boss"
		};
		return D2(n, i), n;
	}
	function B2(i, e) {
		let t = e.origin;
		if (!t || !t.id) return;
		let n = i.boss?.id === t.id ? i.boss : undefined;
		if (!n) {
			for (let s of i.enemies) if (s.id === t.id) {
				n = s;
				break;
			}
		}
		n && n.hp > 0 && n.d > .6 ? D2(t, n) : t.id = 0;
	}
	function So(i) {
		let e = i.origin, t = _o(i), n = i.d / i.spd + Ar(0, i.wait);
		if (!e) return {
			x: i.x,
			y: .818,
			d: i.d,
			tx: t,
			eta: n,
			vx: i.vx / i.spd,
			vy: 0,
			release: 1
		};
		let s = ql(1 - i.wait / .34), r = ql(1 - i.d / (i.spd * e.duration)), a = .123 * s * s + .877 * r, o = ql(a / .69), c = 1 - (1 - o) ** 3, l = t - e.spread, h = lerp(e.x, l, a) + e.spread * c, f = (l - e.x + e.spread * 3 * (1 - o) ** 2 / .69) / Ar(.45, e.d);
		return {
			x: h,
			y: lerp(e.y, .74, a),
			d: e.d * (1 - a),
			tx: t,
			eta: n,
			vx: f,
			vy: (.74 - e.y) / Ar(.45, e.d),
			release: s
		};
	}
	var isEliteA = (i) => i === 0 || i === 18, isEliteB = (i) => i === 1 || i === 14 || i === 20, da = (i) => i.r + enemyRadius, w_ = (i) => i === 3 ? 1.94 : 1.31, _p = (i, e) => i.id !== 22 || !!e.port || i.age >= e.delay - .65;
	function Df(i, e) {
		let t = i.id, n = e.index;
		if (isEliteB(t) && !e.port) {
			let s = (n % 2 ? 1 : -1) * (i.up?.main && i.up.mod % 2 ? -1 : 1), r = i.up?.main || i.ultimate || t === 20 ? 2 : 1, a = n - r;
			return {
				x: e.sx - s * (t === 20 ? 1.16 : 2.04) + a * (r === 2 ? 1.81 : 3.58),
				y: e.sy + (a ? 2.06 + .17 * absFn3(a) : .55),
				d: e.sd - (a ? .55 : 2.34)
			};
		}
		if (isEliteA(t) && !e.port) {
			let s = n === 0 ? 0 : n === 1 ? -1 : 1;
			return {
				x: e.sx + s * (i.up?.main ? 1.67 : .04),
				y: e.sy + (s ? 1.25 : -.81),
				d: e.sd - (s ? 1.27 : 1.76)
			};
		}
		return {
			x: e.sx,
			y: e.sy,
			d: e.sd
		};
	}
	function To(i, e) {
		let t = i.id, n = e.clock;
		if (isEliteB(t) && !e.port) {
			let s = Df(i, e), r = yp(n / .69), a = lerp(s.x, e.tx, r), o = lerp(s.y, .82, n) + .32 * M_(Wl * n), c = ql(n / .69), l = (e.tx - s.x) * 6 * c * (1 - c) / (.69 * s.d);
			return {
				x: a,
				y: o,
				d: s.d * (1 - n),
				vx: l,
				vy: (.82 - s.y + .32 * Wl * Math.cos(Wl * n)) / s.d
			};
		}
		if (isEliteA(t) && !e.port) {
			let s = Df(i, e), r = 1 - yp(n / .23), a = e.x + (s.x - e.sx) * r, o = Ar(.91 * e.r, e.y + (s.y - e.sy) * r);
			return {
				x: a,
				y: o,
				d: e.d + (s.d - e.sd) * r,
				vx: (e.tx - e.sx) / e.sd,
				vy: (.94 - e.sy + 4.42 * Wl * Math.cos(Wl * n)) / e.sd
			};
		}
		return {
			x: e.x,
			y: e.y,
			d: e.d,
			vx: (e.tx - e.sx) / Ar(1, e.sd),
			vy: (.94 - e.sy) / Ar(1, e.sd)
		};
	}
	function Js(i, e, t, n) {
		let s = 1.08 + n * .57;
		return i + Ar(0, 2 * s - i) ** 2 / (4 * s) * yp((n + .48 - absFn3(e - t)) / .48);
	}
	function F2(i) {
		let e = i.warning?.weapon;
		if (e) {
			if (isBossA(e.id) && absFn3(e.at - i.x) < w_(e.id) || Gl(e.id) && absFn3((e.id === 15 ? e.from : e.at) - i.x) < (e.id === 15 ? 1.21 : .67)) return true;
			for (let t of e.parts) if (!t.gone && !t.decoy && (!isBossA(e.id) || t.port) && _p(e, t) && absFn3(t.tx - i.x) < da(t)) return true;
		}
		for (let t of i.hazards) if (t.spd > 0 && absFn3(_o(t) - i.x) < enemyOuterRadius(t)) return true;
		return false;
	}
	var Lf = (i) => clamp(i, 0, 1);
	function Xl(i) {
		let e = Lf(i);
		return e * e * (3 - 2 * e);
	}
	function Ff(i) {
		return !i.weapon && !i.flank && i.spots.length > 0 && (i.weather === 2 || i.weather === 6 || i.weather === undefined);
	}
	var Bf = class {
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
		start(e, t) {
			let n = this.u = Lf(1 - t.ttl / t.time), s = e.boss, r = this.old > n || this.old === 1 / 0;
			r && (this.side = t.spots[0] < 0 ? 1 : -1);
			this.old = n;
			let a = 1 - Xl(n / .214), o = Xl((n - .52) / .48);
			this.bank = this.side * (a * .49 - o * .72);
			this.x0 = s ? s.x : this.side * (1.85 + 6.6 * a - 11.9 * o);
			this.y0 = s ? s.y + .22 : 4.1 + a * .77 + o * 2.36;
			this.d0 = s ? s.d - 2.36 : 17.8 + 9.6 * a + o * 5;
			this.power = Xl(n / .23) * (1 - Xl((n - .29) / .23));
			(n <= .25 || r) && (this.x = this.x0, this.y = this.y0, this.d = this.d0);
		}
		shot(e, t, n) {
			let s = this.u, r = t.spots[n], a = t.spots.length, o = 0;
			for (let A = 0; A < a; A++) t.spots[A] < r && o++;
			let c = Math.min(1.16, 3.3 / Math.max(1, a - 1)), l = (o - (a - 1) * .5) * c, h = this.x + l, f = this.y - .13, u = Math.max(1, this.d - 1.21), d = t.style === 0 || t.weather === 2, m = t.style === 8 || t.style === 9, g = Lf((s - .25) / .75), x = d ? 2.56 : m ? 0 : .54, p = Xl(g / .71), y = Lf(g / .71), v = lerp(h, r, p), b = lerp(f, d ? .91 : .64, g) + x * Math.sin(g * Math.PI), _ = Js(u * (1 - g), v, e.x, t.radius), S = (r - h) * 6 * y * (1 - y) / (.71 * u), w = (x * Math.PI * Math.cos(g * Math.PI) + (d ? .91 : .64) - f) / u;
			return {
				x0: h,
				y0: f,
				d0: u,
				x: v,
				y: b,
				d: _,
				u: g,
				vx: S,
				vy: w,
				goal: r,
				meteor: d,
				beam: m,
				dx: l
			};
		}
	};
	function S_(i) {
		let e = Math.max(0, Math.min(1, (1 / Math.max(.016, i) - 5) / 19));
		return .153 + .947 * e * e * (3 - 2 * e);
	}
	function U2(i, e) {
		if (e.src === 3) return -1;
		let t = e.gun;
		if (t === "nova" || t === "plasma") return 1;
		if (t === "glacier") return 2;
		if (t === "arc") return 3;
		if (t === "seeker" || t === "disk" || t === "prism") return 4;
		if (t === "rail") return 5;
		if (e.src !== 0) return -1;
		let n = i.kit;
		return n.fire && n.ice ? i.rounds > 7 ? 0 : (e.coat || 0) % 5 === 0 ? 1 : 0 : n.spark ? 3 : n.ice ? 2 : n.fire ? 1 : n.split ? 4 : n.through ? 5 : 0;
	}
	var jl = [
		16756261,
		16740374,
		4704767,
		3443455,
		1628100,
		4633343
	], Yl = [
		16775364,
		16773240,
		15138815,
		14744063,
		13303792,
		16056319
	];
	function N2(i, e) {
		return e.src === 3 ? "wing" : e.gun === "arc" || e.src === 0 && i.kit.spark ? "volt" : e.gun === "glacier" || e.gun === "rail" || e.src === 0 && i.kit.ice && !i.kit.fire ? "frost" : e.gun === "nova" || e.gun === "plasma" || e.src === 0 && i.kit.fire ? "ember" : e.src === 0 ? "metal" : "wing";
	}
	var z2 = {
		volt: 5749247,
		frost: 5824511,
		ember: 16748582,
		metal: 16762448,
		wing: 8765151
	}, Uf = class {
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
		start(e) {
			this.seen.fill(0);
			this.gap = e.firedGap || e.reload;
			this.gate = e.gate ? e.gate.d - .94 : 1 / 0;
			this.cover = S_(this.gap);
			this.joined = this.cover >= 1;
			this.slots = e.firedSlots || Math.max(1, e.rounds * e.gun.pellets);
			this.every = this.cover < .16 ? 1 : this.cover < .47 ? 2 : this.cover < .73 ? 3 : this.cover < 1 ? 5 : 0;
		}
		sample(e, t, n, s, r) {
			let a = (e.coat || 0) % this.slots, o = a & -2, c = e.vd * this.gap, l = a, h = false, f = 1 / 0, u = e.vx / e.vd;
			if (e.src === 0) {
				let x = Math.min(o + 2, this.slots);
				for (let p = o; p < x; p++) {
					if (!this.seen[p]) continue;
					let y = this.d[p] - s;
					if (y < .01 || y > c * 1.6 + .15 || this.types[p] !== e.style || s < this.gate && this.d[p] >= this.gate) continue;
					let v = Math.abs(this.x[p] - this.slope[p] * y - t), b = Math.abs(this.y[p] - n), _ = v + .32 * b + .7 * Math.abs(this.slope[p] - u);
					_ < f && v < .37 + .14 * y && b < .36 + .42 * y && (l = p, f = _, h = true);
				}
				!h && this.seen[a] && Math.abs(this.d[a] - s) < .01 && (a ^ 1) < x && (l = a ^ 1);
			}
			this.lane = l;
			let d = this.d[l] - s, m = this.seen[l];
			this.front = e.src === 0 && !h;
			let g = this.every;
			if (this.body = e.src !== 0 || this.front || !!g && m % g === 0, this.sx = t, this.sy = n, this.sd = s, h && this.joined) {
				this.sx = this.tailX[l];
				this.sy = this.y[l];
				this.sd = this.d[l];
				let x = this.sx - .5 * (this.slope[l] + u) * d - t;
				this.ex = t + (s < 3 || Math.abs(x) > .52 ? 0 : Math.max(-.135, Math.min(.135, x * .56)));
				this.ey = n;
				this.ed = s;
			} else {
				let x = e.src === 0 ? Math.min((h ? Math.min(c, d) : c) * this.cover, 4.18) : e.src === 3 ? .56 : 1.24, p = Math.max(0, Math.min(x, s - .92));
				this.ex = t - p * u;
				this.ey = n - p * r / e.vd;
				this.ed = s - p;
			}
			e.src === 0 && (this.tailX[l] = h && this.joined ? this.ex : t, this.seen[l] = h ? m + 1 : 1, this.x[l] = t, this.y[l] = n, this.d[l] = s, this.types[l] = e.style, this.slope[l] = u);
		}
	}, Nf = class {
		constructor() {
			this.left = new Int32Array(5);
			this.count = new Int32Array(5);
			this.threshold = new Int32Array(5);
			this.dense = false;
			this.stream = 0;
			this.lanes = new Uint8Array(60);
			this.layout = 0;
		}
		start(e, t, n, s = 1, r) {
			if (this.stream = 0, this.dense = e.length > 18 || !!r && (r.firedSlots || r.gun.pellets * r.rounds) > 8, !this.dense) return;
			let a = this.count, o = this.left;
			a.fill(0);
			for (let c = 0; c < e.length; c++) a[e[c].src]++;
			if (o[0] = t ? 124 : 178, o[1] = t ? 22 : 30, o[2] = t ? 19 : 28, o[3] = t ? Math.max(36, Math.round(53 * s)) : 72, o[4] = 37, r) {
				this.stream = r.firedSlots || Math.max(1, r.gun.pellets * r.rounds);
				let c = Math.ceil(this.stream / 2), l = Math.min(c, t ? this.stream > 24 ? 3 : 4 : 5), h = c * 8 + l;
				if (this.layout !== h) {
					this.layout = h;
					this.lanes.fill(0);
					for (let f = 0; f < l; f++) {
						let u = Math.round(f * (c - 1) / Math.max(1, l - 1)) * 2;
						this.lanes[u] = this.lanes[u + 1] = 1;
					}
				}
				o[0] = t ? 254 : 320;
			}
			for (let c = 0; c < 5; c++) this.threshold[c] = a[c] > o[c] ? Math.round(61440 * o[c] / a[c]) : 65536;
		}
		keep(e) {
			if (!this.dense) return true;
			if (this.stream && e.src === 0) return !this.lanes[(e.coat || 0) % this.stream] || !this.left[0] ? false : (this.left[0]--, true);
			let t = e.src, n = this.threshold[t];
			return n === 65536 ? true : !this.left[t] || Math.imul(e.seq, 2654435761) >>> 16 >= n ? false : (this.left[t]--, true);
		}
	}, oneConst = 1, twoConst = 2, fourConst = 4, eightConst = 8, zf = 16, Mp = 32, wp = 64, Kl = 128;
	function Of(i) {
		return i === "nova" || i === "plasma" ? oneConst : i === "glacier" ? twoConst : i === "arc" ? fourConst : i === "rail" ? zf : i === "seeker" || i === "prism" || i === "disk" ? eightConst : 0;
	}
	function O2(i) {
		let e = i.kit;
		return (e.fire ? oneConst : 0) | (e.ice ? twoConst : 0) | (e.spark ? fourConst : 0) | (e.split ? eightConst : 0) | (e.through ? zf : 0) | (e.core ? Mp : 0) | (i.modules.length ? wp : 0);
	}
	function Sp(i, e) {
		let t = i | e;
		return t & wp || t & t - 1 ? t : 0;
	}
	function H2(i, e, t) {
		if (t.src === 0) return e;
		if (t.src !== 4 || !(i & wp)) return 0;
		let n = Of(t.gun), s = n & oneConst ? i & twoConst : n & twoConst ? i & fourConst : n & fourConst ? i & oneConst : 0;
		return n | s | Kl;
	}
	function V2(i, e) {
		if (e.src === 3) return "leadPin";
		let t = e.gun, n = i.kit;
		if (t === "seeker") return "cluster";
		if (t === "nova" || t === "plasma") return n.ice && n.fire ? "breachShell" : "bomb";
		if (t === "glacier" || t === "rail") return "lance";
		if (t === "arc" || t === "disk" || t === "prism") return "triBlade";
		if (e.src !== 0) return "slug";
		let s = e.coat || 0;
		return i.rounds > 3 && s % 5 !== 0 ? "slug" : n.fire && n.ice ? "breachShell" : n.split ? "cluster" : n.ice || n.through ? "lance" : n.fire ? "bomb" : n.spark ? "triBlade" : "slug";
	}
	function G2(i, e, t) {
		return (i === "leadPin" ? .46 : i === "slug" ? .83 : i === "triBlade" ? .6 : i === "lance" ? .52 : i === "breachShell" ? .435 : .416) * (1 - .17 * clamp((e - 14) / 32, 0, 1) - .11 * clamp((e - 46) / 70, 0, 1) - .08 * clamp((e - 116) / 140, 0, 1));
	}
	function Zl(i, e) {
		let t = clamp((i - 1.24) / Math.max(1, e - 1.24), 0, 1);
		return 4 * t * (1 - t) * Math.min(1.82, e * .135);
	}
	var { min: minFn3, max: maxFn6, sin: sinFn13, cos: Er, abs: W2, PI: Hf } = Math, q2 = new z(0, 1, 0), T_ = new z(), Tp = new sn(), A_ = new sn(), E_ = new At(), k_ = new z(), R_ = new z(), kr = (i) => clamp(i, 0, 1), Jl = (i) => 1 - (1 - kr(i)) ** 3, $l = 16755750, Ap = 16775110, Ql = 10287871, X2 = (i) => i === "nova" || i === "plasma", hash01 = (i) => (Math.imul(i + 736, 2654435761) >>> 0) / 4294967296;
	function pushInstance(i, e, t, n, s, r, a, o, c, l, h = 0, f) {
		Tp.setFromUnitVectors(q2, T_.set(r, a, -o).normalize());
		h && Tp.multiply(A_.setFromAxisAngle(q2, h));
		i.push(e, E_.compose(k_.set(t, n, -s), Tp, R_.set(c, l, c)), f);
	}
	function Ep(i, e, t, n, s, r, a, o, c) {
		let l = 1 / Math.max(.01, Math.hypot(s, r, a));
		pushInstance(i, "fx-plume", e - s * l * o * .52, t - r * l * o * .52, n - a * l * o * .52, s, r, a, o * .27, o * 1.31, 0, c);
		i.at("light", e, t, -n, o * .93, o * .93, 1, 0, -.57, 0, c);
	}
	var Vf = class {
		constructor(e) {
			this.b = e;
			this.strikes = [];
			this.last = -10;
			this.kit = 0;
			this.main = 0;
			this.slots = 1;
			this.cages = 0;
			this.payload = 0;
			this.amount = 0;
			this.fullness = 0;
			this.rich = 0;
			this.pairD = -1;
			this.lo = 0;
			this.hi = 0;
			this.loY = 0;
			this.hiY = 0;
			this.limit = 0;
			this.gaps = 0;
			this.pulse = 0;
			this.wake = new Uf();
			this.glints = 0;
			this.arcs = 0;
			this.wisps = 0;
			this.warnings = false;
			this.distance = 0;
			this.raid = new Bf();
		}
		band(e, t, n) {
			if (!(n < 2.48 || n > this.limit || !this.gaps)) if (this.pairD < 0 || Math.abs(n - this.pairD) > .24) {
				if (this.hi - this.lo > .28 && this.pairD > 0) return;
				this.lo = this.hi = e;
				this.loY = this.hiY = t;
				this.pairD = n;
			} else e < this.lo ? (this.lo = e, this.loY = t) : e > this.hi && (this.hi = e, this.hiY = t);
		}
		bridge(e, t, n) {
			let s = this.hi - this.lo;
			if (this.pairD < 0 || s < .29 || s > 3.78 || t <= .08 || !this.gaps) return;
			let r = (this.hi + this.lo) * .5, a = (this.hiY + this.loY) * .5, o = this.pairD, c = Math.min(1, s * .86 + .16), l = (this.warnings ? .57 : .94) * Math.min(1, t), h = (this.main & fourConst) !== 0, f = h ? 3783935 : 7008511, u = Math.floor(n * 11);
			for (let d of [-1, 1]) {
				let m = d < 0 ? this.lo : this.hi, g = d < 0 ? this.loY : this.hiY, x = .52 + .21 * sinFn13(this.pulse * 6.28), p = m + d * x * c;
				if (e.push(m, g, -o, p, g + .23 * c, -o + .66 * c, .146 * c, f, l, 7.2, 15794175), e.push(p, g + .23 * c, -o + .66 * c, m + d * .2 * c, g + .1, -o + 1.37 * c, .168 * c, f, l, 0, 15532031), this.main & twoConst && pushInstance(this.b, "prong", p, g + .21, -.68 * c + o, -d * .29, -.06, 1, .35 * c, .45 * c, n * 4), h) {
					let y = (hash01(u + 3 * d) - .45) * .34, v = m + (r - m) * .42, b = g + (a - g) * .6 + .13 + y;
					e.push(m, g, -o, v, b, -o + .15, .089, 6868223, l, 7.2, 16121855);
					e.push(v, b, -o + .15, r, a + .21, -o + .31, .109, 3844863, l, 7.2, 15532031);
				}
			}
		}
		reset() {
			this.raid.reset();
			this.strikes.length = 0;
			this.last = -10;
		}
		push(e, t, n, s, r, a = -1, o = 0, c = false) {
			this.strikes.length >= 9 && this.strikes.shift();
			this.strikes.push({
				kind: e,
				x: t,
				y: n,
				d: s,
				age: 0,
				size: r,
				stamp: a,
				recipe: o,
				critical: c
			});
		}
		effect(e) {
			if (e.k === "bullet" && e.reaction === "dodge" && e.color === 12451071) {
				this.push("dust", e.x, .14, 0, .68);
				return;
			}
			if (e.k === "shock" && e.reaction === "intercept") {
				this.push("break", e.x, e.y, e.d, .63);
				return;
			}
			if (e.k === "guard" || e.k === "loss") {
				e.reaction && e.reaction !== "penalty" && this.push("smash", e.x, .71, .3, .6);
				return;
			}
			if (e.k !== "frag" && e.k !== "hit" || e.d < 1 || e.d > 40 || e.k === "hit" && e.owner !== 0 && e.owner !== 4) return;
			let t = e.text, n = e.owner === 0 || e.owner === 4, s = e.k !== "hit" || !n ? -1 : t === "arc" ? 3 : t === "nova" || t === "plasma" ? 1 : t === "glacier" ? 2 : t === "seeker" || t === "prism" || t === "disk" ? 4 : t === "rail" ? 5 : this.payload, r = s >= 0 ? Sp(this.kit, Of(t)) : 0, a = s === 1, o = s === 2 || s !== 3 && e.surface === "glass" && !a ? "ice" : a ? "fire" : e.k === "frag" ? "dust" : "break", c = s >= 0 ? maxFn6(.8, e.d - minFn3(1.22, e.n * .81)) : e.d, l = a ? .79 : e.k === "frag" ? Math.min(.76, .42 + e.n * .14) : .39;
			for (let h = this.strikes.length - 1; h >= 0; h--) {
				let f = this.strikes[h];
				if (f.age > .085) break;
				if (Math.abs(f.x - e.x) < 1.15 && Math.abs(f.d - c) < 1.3) {
					s >= 0 && (f.stamp = s, f.d = c, f.recipe = r, f.critical ||= !!e.critical);
					(a || f.kind === "break" || f.kind === "dust" && o === "ice") && (f.kind = o);
					f.size = maxFn6(f.size, l);
					return;
				}
			}
			this.push(o, e.x, e.y, c, l, s, r, !!e.critical);
		}
		start(e, t, n) {
			this.warnings = !!(e.warning || e.hazards.length);
			this.kit = O2(e);
			this.main = Sp(this.kit, Of(e.load.gun));
			this.pairD = -1;
			this.hi = this.lo = 0;
			this.pulse = e.elapsed * 2.35 % 1;
			this.gaps = this.main & fourConst || this.main & twoConst && this.main & eightConst ? 1 : 0;
			this.limit = minFn3(4.3 + this.pulse * 9.65, e.gate ? e.gate.d - .85 : 18, e.boss ? e.boss.d - 1.55 : 18);
			this.slots = e.firedSlots || 1;
			this.cages = t > 110 ? n ? 4 : 6 : n ? 9 : 14;
			this.payload = e.kit.fire && e.kit.ice ? 0 : e.kit.spark ? 3 : e.kit.ice ? 2 : e.kit.fire ? 1 : e.kit.split ? 4 : e.kit.through ? 5 : 0;
			this.amount = t;
			this.fullness = clamp((t - 58) / 124, 0, 1);
			this.wake.start(e);
			this.glints = n ? 16 : 26;
			this.arcs = n ? 4 : 7;
			this.wisps = n ? 8 : 15;
			this.rich = t > 100 ? n ? 2 : 4 : n ? 6 : 10;
			this.distance = e.engagement;
			e.boss && (this.distance = minFn3(this.distance, e.boss.d));
			for (let s of e.enemies) s.d > 3 && s.hp > 0 && W2(s.x - e.x) < 2.8 && (this.distance = minFn3(this.distance, s.d));
		}
		fly(e, t, n, s, r, a, o, c, l) {
			let h = this.b, f = V2(e, t), u = t.seq || 0, d = this.amount > 95, g = f !== "slug" && f !== "leadPin" && f !== "triBlade" && this.rich > 0 && r < 20 && (!d || u % 4 === 0), x = G2(f, this.amount, this.warnings), p = f === "bomb" || f === "breachShell", y = g ? f : p ? "shellLite" : f === "lance" ? "icicle" : f === "cluster" ? "triBlade" : f, v = g ? x * (f === "lance" ? 1.12 : 1) : p ? x * 1.37 : f === "lance" ? x * 1.45 : f === "cluster" ? x * 1.36 : x, b = t.vx, _ = t.vd, S = t.vy;
			if (p) {
				let Ae = X2(t.gun) || this.amount < 82 ? 1 : .17, j = Ae * Zl(r, this.distance);
				S += _ * (Ae * Zl(r + .18, this.distance) - j) / .18;
				s += j;
			}
			let w = this.wake, A = t.src === 0;
			w.sample(t, n, s, r, S);
			let T = U2(e, t), M = N2(e, t), k = T < 0 ? z2[M] : jl[T], I = w.front, B = T === 3 || !!(A && e.kit.spark && I && u % 3 === 0), D = A ? (.258 - .064 * this.fullness) * (T === 1 ? 1.23 : T === 3 ? 1.28 : T === 2 ? 1.14 : 1) : t.src === 3 ? .068 : .104, L = (A ? 1 - .165 * this.fullness : t.src === 3 ? .34 : .58) * (1 - .28 * kr((r - 21) * .14)), F = A && w.joined && !I, q = T < 0 ? 15859711 : Yl[T], U = o > .08 ? H2(this.kit, this.main, t) : 0;
			A && U && this.gaps && this.band(n, s, r);
			let J = t.coat || 0, ie = J >> 1 === 0, fe = U !== 0 && (!A || this.slots < 5 || ie);
			if (w.sd - w.ed > .04 && (A || t.src === 4 || !d)) if (fe) {
				let Ae = F ? 1 : 0, j = U, H = U & Kl ? d ? .64 : .92 : 1, Z = F ? 1.86 : 1.12, he = 8 + j * 2 + Ae + (a * Z + (w.lane >> 1) * .159) % 1, Se = (A ? D : .239) * (d ? 1.75 : 1.47) * H, $e = A ? L * .99 : d ? .72 : .97, C = U & oneConst ? 16745489 : U & twoConst ? 2137828 : U & fourConst ? 5399292 : U & eightConst ? 48060 : 16759602, _e = U & twoConst && U & fourConst && !(U & oneConst) ? 8484351 : U & twoConst ? 6810623 : U & fourConst ? 6669311 : U & eightConst ? 11730935 : U & Kl ? 9562879 : 16772501;
				if (F) l.stroke(w.lane, w.sx, w.sy, w.sd, w.ex, w.ey, w.ed, Se, C, $e, he, _e);
				else {
					let Ee = minFn3(r - .94, maxFn6(w.sd - w.ed, t.src === 4 ? d ? 1.7 : 2.92 : minFn3(3.82, _ * (e.firedGap || e.reload) * .49)));
					if (Ee > .04) {
						let He = p ? s - t.vy / _ * Ee + (X2(t.gun) || !d ? 1 : .17) * (Zl(r - Ee, this.distance) - Zl(r, this.distance)) : s - S / _ * Ee;
						l.push(n, s, -r, n - Ee * b / _, He, -r + Ee, Se, C, $e, he, _e);
					}
				}
			} else {
				let Ae = U !== 0 && A, j = Ae ? D * .91 : D, H = Ae ? L * .94 : L, Z = o > .06 ? (a * (T === 3 ? 1.1 : F ? 4.35 : 2.67) + (T === 3 ? (t.coat || 0) * .217 : (w.lane >> 1) * .061)) % 1 : .35, he = A && o > .08 ? 8 + T * 2 + Number(F) + Z : 6 + Number(F) + Z;
				F && o > .08 ? c.stroke(w.lane, w.sx, w.sy, w.sd, w.ex, w.ey, w.ed, j, k, H, he, q) : c.push(w.sx, w.sy, -w.sd, w.ex, w.ey, -w.ed, j, k, H * (o > .08 ? 1 : .48), he, q);
			}
			if (o > .08 && r < 31 && (I || A && u % 7 === 0 || !d && t.src === 4)) {
				if (this.glints > 0) {
					this.glints--;
					let Ae = (I ? 1.62 : .92) * (1 - .28 * this.fullness);
					h.at("light", n, s, -r, Ae, Ae, 1, 0, -.59, 0, k);
				}
				B && this.arcs > 0 ? (this.arcs--, this.ion(c, n, s, r, b / _, S / _, u, a, I)) : T > 0 && T !== 3 && this.wisps > 0 && (this.wisps--, this.wisp(T === 1 ? "ember" : T === 2 ? "frost" : T === 4 ? "wing" : "metal", n, s, r, b / _, S / _, a, u));
			}
			if (!w.body) return;
			if (fe && this.cages && r > 1.85 && r < 24 && (!d || I || t.src === 4)) {
				this.cages--;
				let Ae = a * 6.2 + r * .58 + J * 2.4, j = (d ? .328 : .452) * (U & Kl ? 1.04 : 1), H = U & oneConst ? "meltCage" : U & eightConst ? "forkCage" : "ionCage";
				if (f === "slug" || f === "leadPin" || f === "triBlade" || f === "lance" && !g) {
					pushInstance(h, H, n, s, r, b, S, _, j, j * 1.28, Ae);
					return;
				}
				let Z = j * .74;
				pushInstance(h, H, n - b / _ * Z, s - S / _ * Z, r - Z, b, S, _, j * 1.09, j * .71, Ae);
			}
			if (A && o > .08 && r < 31 && (!d || I && u % 3 === 0) && r > (T === 5 ? 3.1 : 1.7)) {
				let Ae = (1 - .21 * this.fullness) * (this.warnings ? .86 : 1), j = (T === 2 ? 1.67 : T === 5 ? 2.42 : T === 1 ? .94 : .83) * Ae, H = p ? .32 : .13, Z = n - b / _ * H, he = s - S / _ * H, Me = r - H, Se = Z - b / _ * j, $e = he - S / _ * j;
				if (T === 4 || T === 2 || T === 5) {
					let C = (T === 5 ? .19 : T === 4 ? .195 : .345) * Ae;
					for (let _e = -1; _e <= 1; _e += 2) {
						let Ee = T === 5 || T === 4 ? .19 * Ae : 0;
						c.push(Z + _e * Ee, he, -Me, Se + _e * C, $e + .013, -Me + j, .093 * Ae, k, .96, 0, q);
					}
				} else T === 1 ? c.push(Z, he, -Me, Se, $e, -Me + j * 1.32, .241 * Ae, 16742922, .97, 0, 16774036) : T === 0 && c.push(Z, he, -Me, Se, $e, -Me + j, .155 * Ae, k, .97, 0, q);
			}
			g && this.rich--;
			let ce = f === "triBlade" || f === "cluster" ? a * 9 + u : f === "lance" ? .63 : p ? r * .42 + u : 0;
			if (pushInstance(h, y, n, s, r, b, S, _, v, v * (f === "slug" && d ? 1.24 : 1), ce), f === "slug" && I && r < 24 && o > .06 && pushInstance(h, "spark", n - b * .009, s - S * .009, r - _ * .009, b, S, _, .081, .51, 0, Ap), !g || o < .08) return;
			let Ne = v * 1.15 / Math.max(1, Math.hypot(b, S, _)), ut = p ? $l : Ql;
			if (Ep(h, n - b * Ne, s - S * Ne, r - _ * Ne, b, S, _, x * .83, ut), !this.warnings && (h.at("shadow", n, .043, -r, x * 1.44, 1, x * 1.91), p)) for (let Ae = 0; Ae < 3; Ae++) {
				let j = .94 + .33 * Ae, H = C_(Ae, r) * x;
				h.at("fx-mist", n - b * Ne * j, s - S * Ne * j, -r + _ * Ne * j, H, H, H, 0, 0, r);
			}
		}
		ion(e, t, n, s, r, a, o, c, l) {
			let h = this.b, f = 1, u = Math.floor(c * 14) + o * 17, d = Math.min(s - .84, l ? 3.42 : 2.2);
			if (d < .42) return;
			let m = o & 1 ? 1 : -1, g = t, x = n, p = s;
			for (let y = 1; y <= 5; y++) {
				let v = y * .2, b = v * d, _ = y === 5 ? 0 : (y % 2 ? 1 : -1) * (.213 + .22 * hash01(u * 5 + y)) * f * m, S = t - b * r + _, w = n - b * a + _ * .42, A = s - b;
				if (e.push(g, x, -p, S, w, -A, .107 * f, 5815551, .96 * f, 7.14, 15269887), y === 2 || y === 4) {
					let T = S + m * (.21 + .24 * hash01(u + y)) * f;
					e.push(S, w, -A, T, w + .14, -A + .28, .051 * f, 10214655, .88 * f, 6.3, 16580607);
					h.at("spark", T, w + .14, -A + .28, .046 * f, .071 * f, .053 * f, c * 5, 0, c, 11534335);
				}
				g = S;
				x = w;
				p = A;
			}
		}
		wisp(e, t, n, s, r, a, o, c) {
			let l = this.b, h = 1;
			for (let f = 0; f < 2; f++) {
				let u = c * 1.37 + f * Hf + o * 6, d = .3 + (o * 3 + c * .32 + f * .5) % 1 * .83, m = t - r * d + Er(u) * d * .27 * h, g = n - a * d + sinFn13(u) * d * .23 * h;
				e === "ember" ? l.at("fx-hot", m, g, -s + d, .065 * h, .058 * h, .121 * h, u, 0, o, f ? $l : Ap) : e === "frost" ? pushInstance(l, "prong", m, g, s - d, r, a, 1, .169 * h, .156 * h, u) : l.at("spark", m, g, -s + d, .043 * h, .056 * h, .143 * h, u, 0, o, Ql);
			}
		}
		draw(e, t, n, s, r, a) {
			if (s > 0) {
				this.gaps && this.bridge(a, s, n);
				let c = e.fusion.cast;
				c && c.at !== this.last && (this.last = c.at, c.combo.recipe.shape === "ring" && this.push(c.combo.recipe.bonus === "break" ? "smash" : "fire", c.x, c.y, c.d, 1.07));
				c && e.elapsed - c.at < .29 && this.combination(c, e.elapsed - c.at);
			}
			let o = 0;
			for (let c = 0; c < this.strikes.length; c++) {
				let l = this.strikes[c];
				l.age += t;
				!(l.age > .65) && (this.strikes[o++] = l, s > 0 && this.strikes.length - c <= (this.warnings ? 2 : r ? 4 : 7) && this.burst(l, s, r, a));
			}
			this.strikes.length = o;
			this.inbound(e, n);
		}
		combination(e, t) {
			if (e.d < 2 || this.warnings && t > .12) return;
			let n = this.b, s = e.combo.recipe.shape, r = Jl(t / .31), a = Math.min(this.warnings ? 2 : 9, e.lines.length);
			for (let o = 0; o < a; o++) {
				let c = e.lines[o], l = s === "relay" ? kr((t - o * .025) * 7) : r, h = c.x + (c.tx - c.x) * l, f = c.d + (c.td - c.d) * l, u = c.y + (c.ty - c.y) * l, d = c.tx - c.x, m = c.td - c.d;
				if (f < 2.3 || l <= 0) continue;
				let g = (this.warnings ? .21 : .398) * (1 - .49 * l), x = s === "rail" || s === "cross" ? "lance" : s === "fork" || s === "relay" ? "wingDart" : e.combo.recipe.bonus === "slow" ? "prong" : "shellLite";
				pushInstance(n, x, h, u, f, d, c.ty - c.y, m, g, g, t * 13 + o);
				this.warnings || n.at("light", h, u, -f, g * 1.47, g * 1.47, 1, 0, -.6, 0, x === "shellLite" ? $l : Ql);
			}
		}
		burst(e, t, n, s) {
			let { x: r, y: a, d: o, age: c, kind: l } = e, h = this.b, f = this.warnings, u = e.size * minFn3(1, t) * (f ? .53 : 1), d = e.recipe, m = d & oneConst ? 1 : d & twoConst ? 2 : d & fourConst ? 3 : d & eightConst ? 4 : d & zf ? 5 : e.stamp;
			if (m >= 0 && c < .171) {
				let S = c / .171, w = 1 - S, A = (.74 + u * 1.64) * (.88 + .32 * Jl(S * 1.93)) * (f ? .73 : 1);
				if (s.push(r, a, -o + .12, r, a, -o + .12, A, jl[m], (f ? .62 : .98) * Math.min(1, t), 24 + m + S, Yl[m]), d && c < .145) {
					let M = (d & Mp && e.critical ? 1.6 : 1) * A * (f ? .45 : .78), k = r + S * 1.75, I = f ? 2 : d & eightConst ? 5 : 3;
					for (let B = 0; B < I; B++) {
						let D = k + 2 * Hf * B / I, L = Er(D), F = sinFn13(D), q = o - .22 - B * .027, U = (.35 + S * .83) * M, J = (.09 + .21 * S) * M;
						d & twoConst ? pushInstance(h, "prong", r + L * U, a + F * U * .75, q, L, F, .14, .35 * M * w, .39 * M * w, D) : s.push(r + L * U, a + F * U * .73, -q, r + L * J, a + F * J * .73, -q, .114 * M * w, d & eightConst ? 3473368 : 16768352, w, 0, 16776170);
					}
				}
				if ((m === 3 || d & fourConst) && c < .114 && !f) {
					let T = .83 + u * .86;
					for (let M = 0; M < 3; M++) {
						let k = M * 2.094 + r * .6, I = Er(k), B = sinFn13(k), D = r + I * T * .59 - B * .14, L = a + B * T * .51 + I * .14;
						s.push(r, a, -o + .13, D, L, -o + .14, .098, jl[3], w, 7.1, Yl[3]);
						s.push(D, L, -o + .14, r + I * T, a + B * T, -o + .2, .077, jl[3], w, 7.1, Yl[3]);
					}
				}
			}
			let g = l === "smash", x = l === "ice" || g || !!(d & twoConst), p = g ? .127 : 0, y = c - p;
			if (x && c < .48) {
				let S = Jl(c / .09) * (1 - kr((c - (g ? .134 : .245)) / .21)) * u;
				for (let w = 0; w < (f ? 3 : n ? 6 : 9); w++) {
					let A = w * 2.4, T = .77 + .52 * hash01(w);
					pushInstance(h, "prong", r + Er(A) * S, .086, -sinFn13(A) * S + o, Er(A) * .55, .86, sinFn13(A) * .52, S * .87, S * T, A);
				}
			}
			if (y < 0) return;
			let v = l === "fire" || g || l === "dust" || !!(d & oneConst), b = 1 - kr(y / .45), _ = u * Jl(y / .085) * b;
			if (v && b > 0) {
				let S = f ? 3 : n ? 4 : 7;
				for (let w = 0; w < S; w++) {
					let A = w * 2.4 + r, T = hash01(w + 57), M = _ * (.79 + T * .42), k = r + Er(A) * u * (.39 + 2 * y), I = -o + sinFn13(A) * u * (.61 + y), B = a * .57 + u * (.24 + T * .97 + y * 1.9);
					h.at(y < .204 ? "fx-cloud" : "fx-smoke", k, B, I, M, M * .93, M, A, y, A);
					y < .211 && h.at("fx-flame", k - .09, B - .11, I + .15, M * .91, M * .83, M * .93, A, A, 0);
				}
				if (!f) {
					let w = u * (.36 + 2.9 * Jl(y / .44));
					for (let A = 0; A < 5; A++) h.at("fx-arc", r, .12, -o, w * b + .57 * w, w * b, w * b + .57 * w, A * 1.257 + y, 0, 0, 16766856);
				}
			}
			if (c < .29) {
				let S = u * 3.38 * (1 - c / .29);
				h.at("light", r, a, -o + .26, S, S, 1, 0, -.59, 0, v ? $l : Ql);
			}
			if (y < .411) for (let S = 0; S < (f ? 4 : n ? 7 : 13); S++) {
				let w = S * 2.4 + r, A = hash01(S + 61), T = (.4 + y * (3 + 5 * A)) * u, M = Er(w), k = sinFn13(w), I = a + (y * (3.54 + 6.2 * A) - y * y * 16) * u;
				if (I < .06) continue;
				let B = u * (1 - y / .42);
				S % 4 === 0 ? pushInstance(h, x ? "prong" : "shellFlake", r + M * T, I, o + k * T, M, sinFn13(c * 27), k, .39 * B, .26 * B, w + c * 7, x ? 15073279 : 7355189) : pushInstance(h, "spark", r + M * T, I, o + k * T, M, .6 - c * 2, k, .081 * B, .56 * B, 0, x ? Ql : S % 2 ? Ap : $l);
			}
		}
		floor(e, t, n, s) {
			let r = this.b, a = clamp(t, .29, 5.7), o = maxFn6(.6, n);
			r.at("threatPath", e, .066, -o * .5, a * 2, 1, o);
			let c = Math.min(4, 1 + Math.floor(o / 2.85));
			for (let h of [-1, 1]) for (let f = 0; f < c; f++) {
				let u = clamp(a * .48, .25, .5);
				r.at("roadStud", e + a * h, .079, -(f + .23) * o / c, u, u, u);
			}
			let l = 1 - kr(s);
			r.at("light", e, .12, -o * l, a * 2.4, .63, .9, 0, -1.47, 0, 16738851);
		}
		contactLight(e, t, n, s = false) {
			let r = 2.29 * t, a = 1 - kr(n / (s ? 2.91 : 1.83));
			this.b.at("landing", e, .073, .09, r, 1, r * (s ? .92 : .91), 0, 0, 0, 16777215);
			let o = 1.76 + 2.82 * a;
			this.b.at("emberCast", e, .055, .38 - o * .5, r * .81, 1, o);
			let c = t * (.48 + a * 1.66);
			this.b.at("heat", e, .087, 0, c, 1, c * .76, 0, 0, 0, 16757388);
		}
		shade(e, t, n, s, r) {
			if (n < .36 || n > 15) return;
			let a = s * (2.68 + Math.min(1, t * .21));
			this.b.at("shadow", e, .046, -n, a, 1, a * 1.43);
			let o = a * (r ? 1.16 : .87) / (1 + .12 * t);
			this.b.at("heat", e, .056, -n, o, 1, o * 1.64, 0, 0, 0, r ? 16751201 : 14967859);
		}
		attackPass(e, t, n) {
			let s = this.b, r = this.raid;
			if (r.start(e, t), !e.boss) {
				s.at("raider", r.x0, r.y0, -r.d0, 1, 1, 1, r.bank * .63, .08, r.bank * .4);
				s.at("shadow", r.x0, .04, -r.d0, 5.36, 1, 2.62);
				for (let a of [-1, 1]) {
					let o = r.x0 + a * 1.82;
					s.at("flareHot", o, r.y0, -r.d0 - .76, 1.08, 1.24, 1, 0, -.55, 0, 16733227);
					s.at("fx-plume", o, r.y0, -r.d0 - 1.52, .29, 1.77, .29, 0, Hf * .5, 0, 16749862);
				}
			}
			for (let a = 0; a < t.spots.length; a++) {
				let o = r.shot(e, t, a), { x: c, y: l, d: h, x0: f, y0: u, d0: d, vx: m, vy: g, u: x } = o, y = clamp(t.radius * .45, .51, .87) * (.24 + .76 * kr(r.u / .24));
				if (r.u < .46) {
					let v = r.power * (o.meteor ? 2.64 : 1.92);
					s.at("flareHot", r.x0 + o.dx, r.y0, -r.d0 + 1.24, v, v, 1, 0, -.52, 0, 16764002);
				}
				if (o.beam) {
					let v = -d * (1 - x);
					s.segment("tracer", f, u, -d, c, l, v, x > 0 ? .17 : .04, 16738863);
					x > 0 && s.segment("tracer", f, u + .09, -d, c, l + .09, v, .066, 16771492);
					s.at("flareHot", c, l, v, 1.34, 1.34, 1, 0, -.6, 0, 16759623);
				} else if (o.meteor) {
					if (s.at("cinder", c, l, -h, y, y, y, n * 2.7, n * 3.6, 0), s.at("flareHot", c, l, -h, y * 3.5, y * 3.5, 1, 0, -.6, 0, 16749112), x > 0) for (let v = 1; v <= 5; v++) {
						let b = v * .39, _ = (.57 - v * .064) * y;
						s.at(v < 3 ? "fx-flame" : "fx-smoke", c - b * m + .11 * sinFn13(n * 12 + v), maxFn6(l - b * g, _ + .08), -h - b, _, _, _ * 1.38, n, v, n);
					}
				} else if (pushInstance(s, t.heavy ? "hunter" : "dive", c, l, h, m, g, -1, y * 1.16, y * 1.24, n * 4), x > 0) {
					let v = y * 1.48 / Math.hypot(1, m, g);
					pushInstance(s, "fx-plume", c - v * m, l - v * g, h + v, m, g, -1, y * .33, y * 1.86, 0, 16740387);
					pushInstance(s, "fx-flame", c - m * v * .86, l - g * v * .86, h + v * .86, m, g, -1, y * .24, y * .67);
					s.at("flareHot", c, l, -h - v, y * 2.12, y * 2.12, 1, 0, -.62, 0, 16752213);
				}
				x > 0 && this.shade(c, l, h, y, o.meteor);
				this.contactLight(o.goal, t.radius, t.ttl, o.meteor);
			}
		}
		inbound(e, t) {
			let n = this.b;
			for (let o of e.hazards) {
				if (o.spd <= 0 || o.d < 0) continue;
				let c = up(o), l = So(o), h = l.vx, f = l.vy, { x: u, y: d, release: m } = l, g = Js(l.d, u, e.x, enemyOuterRadius(o)), x = o.origin;
				l.eta <= 1.38 && this.contactLight(l.tx, enemyOuterRadius(o), l.eta);
				this.shade(u, d, l.d, c, false);
				let p = maxFn6(.78, c * 1.93) * (.14 + .86 * m);
				m > .27 && pushInstance(n, o.rad > .58 ? "hunter" : "dive", u, d, g, h, f, -1, p, p, t * 4);
				let y = .81 * p / Math.hypot(1, h, f);
				if (x && m < 1 && x.id) {
					let v = .46 + .81 * m, b = x.boss ? 1.44 : 1;
					n.at("flareHot", x.x, x.y, -x.d + .08, 2 * b * v, 2 * b * v, 1, 0, -.52, 0, 16757609);
					n.at("ring", x.x, x.y, -x.d + .06, b * (.53 - .19 * m), 1, b * (.53 - .19 * m), 0, 1.57, t, 16758335);
					n.segment("tracer", x.x, x.y, -x.d, u, d, -g, .064, 16764027);
				}
				if (m > .24) {
					let v = y * 1.89;
					pushInstance(n, "fx-plume", u - h * v, d - f * v, g + v, h, f, -1, .22 * m, 1.12 * m, t, 16741422);
					pushInstance(n, "fx-flame", u - h * v, d - f * v, g + v, h, f, -1, .14 * m, .54 * m);
					n.at("flareHot", u - h * y, d - f * y, -g - y, 1.18, 1.18, 1, 0, -.54, 0, 16752707);
				}
			}
			let s = e.warning;
			if (!s) {
				this.raid.reset();
				return;
			}
			let r = s.weapon;
			if (!r) {
				if (Ff(s)) this.attackPass(e, s, t);
				else for (let o of s.spots) this.floor(o, s.radius, 15, 1 - s.ttl / s.time);
				return;
			}
			this.raid.reset();
			isBossA(r.id) && this.floor(r.at, r.id === 3 ? 1.94 : 1.31, 14, 1 - vp(r) / r.time);
			r.id === 15 && this.floor(r.from, 1.21, 4.6, 1 - vp(r) / r.time);
			r.id === 9 && this.floor(r.at, .67, 4.6, r.charge);
			let a = isBossC(r.id) || ua(r.id) || r.id === 10;
			for (let o of r.parts) {
				if (o.gone || o.decoy || !o.port && a) continue;
				if (o.port || !isBossA(r.id)) {
					let l = To(r, o), h = isEliteA(r.id) && !o.port;
					!(r.id === 22 && r.parts.some((u) => u.index < o.index && !u.gone && W2(u.tx - o.tx) < .2)) && _p(r, o) && this.contactLight(o.tx, da(o), o.delay + o.life - r.age, h);
					o.clock > 0 && this.shade(l.x, l.y, l.d, o.r, h);
				}
				if (!o.port && (isEliteA(r.id) || isEliteB(r.id) || r.id === 22 || r.id === 2 || r.id === 5)) continue;
				let c = o.clock;
				if (c === 0) {
					let l = clamp((r.age - o.delay + .65) * 2.12, .21, 1.35);
					n.at("light", o.x, o.y, -o.d + .16, l * 2.36, l * 2.36, 1, 0, -.3, 0, 16736539);
					for (let h = 0; h < 4; h++) {
						let f = t * 5 + h * Hf * .5, u = o.r * (1.95 - l * .66);
						n.at("spark", o.x + u * Er(f), o.y + u * sinFn13(f), -o.d + .26, .064, .16, .083, 0, 0, f, 16770212);
					}
				}
				if (c > 0 && o.d > 0) {
					let l = 1 - c;
					if (n.at("light", o.x, o.y, -o.d + .12, o.r * 3.3, o.r * 3.3, 1, 0, -.52, 0, 16732693), o.d > 1.4 && l > .025) {
						let h = (o.sx - o.x) / Math.max(.7, o.sd - o.d);
						for (let f = 1; f <= 3; f++) {
							let u = f * .39, d = (1 - f * .19) * o.r;
							n.at(f === 1 ? "fx-flame" : "fx-smoke", o.x + h * u, o.y + .045 * f, -o.d - u, d, d, d * 1.4, t, f, t);
						}
					}
				}
			}
		}
	};
	function C_(i, e) {
		return (.19 - .032 * i) * (.9 + .12 * Math.sin(e * 3 + i));
	}
	var { PI: PI, cos: cosFn, sin: sinFn12, abs: kp } = Math, ec = 2 * PI, sidesLR7 = [-1, 1], upAxis3 = [
		Be,
		0,
		0
	], zeroVec = [
		0,
		0,
		0
	], colorF = 6881267, colorBright = 16762946, tc = 16738095;
	function Y2(i) {
		let e = (d, m, g = 8) => i.define(d, m.done(), g, true, false, false), t = new W(true);
		t.fin([
			[
				0,
				0,
				1.92
			],
			[
				-.62,
				0,
				-.28
			],
			[
				0,
				0,
				-1.7
			],
			[
				.62,
				0,
				-.28
			]
		], 4469109, [
			0,
			.16,
			0
		]);
		for (let d of sidesLR7) t.fin([
			[
				0,
				.16,
				1.72
			],
			[
				d * .58,
				.16,
				-.28
			],
			[
				d * .19,
				.16,
				-.68
			]
		], ae, [
			0,
			.11,
			0
		], 2.2), t.fin([
			[
				d * .1,
				.03,
				.2
			],
			[
				d * 1.04,
				.07,
				-1.02
			],
			[
				d * .13,
				.05,
				-.7
			]
		], 10625708, [
			0,
			.14,
			0
		], 1.9);
		t.bar([
			0,
			.34,
			-1.5
		], [
			0,
			.34,
			1.62
		], .125, ae, .032, 6, 3.7);
		e("quill", t);
		let n = new W(true);
		n.ball([
			0,
			0,
			0
		], [
			.83,
			.86,
			.88
		], 16740893, zeroVec, 2, 7);
		for (let d = 0; d < 8; d++) {
			let m = d * PI / 4;
			n.box([
				.6 * sinFn12(m),
				.6 * cosFn(m),
				.25 * sinFn12(4.3 * m)
			], [
				.59,
				.53,
				.93
			], d % 2 ? 5251641 : 8072485, .22, [
				m * .12,
				0,
				-m
			]);
		}
		e("cinder", n);
		let s = new W(true);
		s.ball([
			0,
			0,
			0
		], [
			.75,
			.68,
			.94
		], 2236733);
		s.tube([
			0,
			0,
			.63
		], .53, .58, 16747036, upAxis3, .4, 6, 1.4).ball([
			0,
			.13,
			.9
		], [
			.25,
			.26,
			.25
		], ae, zeroVec, 2.4);
		for (let d of sidesLR7) s.bar([
			d * .32,
			.16,
			.22
		], [
			d * 1.24,
			.09,
			-.15
		], .21, te, .16), s.hoop([
			d * 1.11,
			.21,
			-.13
		], .61, .134, te, upAxis3), s.box([
			d * .4,
			-.23,
			.64
		], [
			.094,
			.18,
			.73
		], Oe, .1);
		e("hiveDrone", s);
		let r = new W(true);
		for (let d of sidesLR7) r.tube([
			0,
			d * .71,
			0
		], .86, 1.44, ae, d === 1 ? zeroVec : [
			0,
			0,
			PI
		], .055, 5, 1.53), r.bar([
			-.65,
			0,
			.46
		], [
			0,
			d * 1.44,
			0
		], .068, ae, .045, 6, 2.9);
		r.hoop([
			0,
			0,
			0
		], 1, .09, Oe, upAxis3);
		e("facet", r, 24);
		let a = new W(true);
		a.box([
			0,
			.22,
			0
		], [
			1.78,
			1.1,
			1.8
		], 1402734, .21);
		a.box([
			0,
			-.37,
			.35
		], [
			1.28,
			.31,
			1.53
		], ee, .18);
		for (let d of sidesLR7) a.box([
			d * .48,
			.33,
			.88
		], [
			.46,
			.17,
			.16
		], 11206623, .1, [
			0,
			0,
			d * .28
		], 3.5), a.bar([
			d * .61,
			.02,
			.86
		], [
			d * .5,
			-.75,
			1.37
		], .175, ae, .025), a.bar([
			d * .59,
			.55,
			-.14
		], [
			d * 1.05,
			1.14,
			-.72
		], .22, 4718537, .029, 6, 1.5);
		e("viper", a, 2);
		let o = new W(true);
		o.tube([
			0,
			0,
			0
		], .83, .92, 1065311, upAxis3, .9, 9);
		o.tube([
			0,
			0,
			.27
		], .92, .23, 4451022, upAxis3, .86, 9, 1.83);
		o.fin([
			[
				-.24,
				.65,
				-.28
			],
			[
				0,
				1.32,
				-.58
			],
			[
				.24,
				.65,
				-.28
			]
		], Oe, [
			0,
			0,
			.41
		]);
		e("vertebra", o, 30);
		let c = new W(true);
		c.tube([
			0,
			.21,
			0
		], .72, .36, ee, zeroVec, .5, 8).tube([
			0,
			1.09,
			0
		], .18, 1.77, Oe);
		for (let d = 0; d < 4; d++) c.tube([
			0,
			.69 + d * .32,
			0
		], .46, .135, 6488057, zeroVec, .46, 10, 2.2);
		c.ball([
			0,
			1.98,
			0
		], [
			.36,
			.36,
			.36
		], ae, zeroVec, 1.83);
		e("conductor", c, 3);
		let l = new W(true);
		l.hoop([
			0,
			.33,
			0
		], .62, .22, 16741927, upAxis3, 1.36);
		for (let d = 0; d < 4; d++) {
			let m = d * Be;
			l.box([
				.62 * sinFn12(m),
				.33,
				.62 * cosFn(m)
			], [
				.33,
				.43,
				.45
			], ae, .18, [
				0,
				m,
				0
			]);
		}
		e("lifebuoy", l, 2);
		let h = new W(true);
		h.hoop([
			0,
			0,
			0
		], .83, .15, te).ball([
			0,
			0,
			0
		], [
			.64,
			.64,
			.64
		], 7872824);
		h.tube([
			0,
			0,
			.64
		], .42, .26, 16751159, upAxis3, .34, 8, 2.34);
		for (let d = 0; d < 8; d++) {
			let m = d * PI / 4;
			h.box([
				.95 * sinFn12(m),
				.95 * cosFn(m),
				0
			], [
				.24,
				.42,
				.48
			], ee, .08, [
				0,
				0,
				-m
			]);
		}
		e("hammerOrb", h, 3);
		let f = new W(true);
		f.tube([
			0,
			0,
			-.32
		], .73, 1, ue, upAxis3, .65, 8).tube([
			0,
			0,
			.17
		], .71, .18, Oe, upAxis3, .69, 8).tube([
			0,
			0,
			.31
		], .53, .14, ue, upAxis3, .54, 8).tube([
			0,
			0,
			.39
		], .34, .16, ae, upAxis3, .31, 8, 3.2);
		for (let d = 0; d < 3; d++) {
			let m = d * ec / 3;
			f.box([
				.74 * sinFn12(m),
				.74 * cosFn(m),
				0
			], [
				.42,
				.33,
				1.61
			], ee, .1, [
				0,
				0,
				-m
			]).box([
				.74 * sinFn12(m),
				.74 * cosFn(m),
				.83
			], [
				.27,
				.16,
				.16
			], ae, 0, [
				0,
				0,
				-m
			], 2.4);
		}
		e("hardpoint", f, 12);
		let u = new W(true);
		u.hoop([
			0,
			0,
			0
		], .65, .12, ae, zeroVec, 1.94);
		u.tube([
			0,
			0,
			0
		], .45, .22, ue, upAxis3, .32, 8);
		for (let d = 0; d < 8; d++) {
			let m = d * PI / 4;
			u.bar([
				.27 * sinFn12(m),
				.27 * cosFn(m),
				0
			], [
				1.12 * sinFn12(m + .42),
				1.12 * cosFn(m + .42),
				0
			], .19, ae, .01, 4, 1.84);
		}
		e("rimShot", u, 2);
	}
	function Gf(i, e, t, n, s, r, a, o, c) {
		let l = e, h = t, f = n;
		for (let u = 1; u <= 11; u++) {
			let d = u / 11, m = sinFn12(d * PI), g = lerp(e, s, d) + m * .34 * sinFn12(u * 5.42 + c * 26), x = lerp(t, r, d) + m * .31 * cosFn(u * 3.5 + c * 33), p = lerp(n, a, d);
			i.segment("tracer", l, h, -f, g, x, -p, .113, o);
			i.segment("tracer", l, h + .041, -f, g, x + .041, -p, .047, 16776148);
			l = g;
			h = x;
			f = p;
		}
	}
	function P_(i, e, t, n) {
		let s = e.id, r = e.age, a = e.tint, o = e.to, c = clamp(r / e.arm, 0, 1);
		if (isBossC(s)) {
			let l = s === 13 ? 16742120 : colorF;
			for (let h of sidesLR7) {
				let f = t.x + h * 2.1, u = t.y + 2.39;
				i.at("light", f, u, -t.d, .76 + c, .76 + c, .8, 0, 0, 0, a);
				Gf(i, f, u, t.d, t.x, t.y + .14, t.d - 2.16, a, r + h);
			}
			i.at("conductor", o, .03, -1.98);
			for (let h = 0; h < 4; h++) i.at("fx-arc", o, .126, -1.98, 1.6, 1.2, 1.6, h * Be + r * 1.7, 0, 0, colorF);
			if (i.at("ring", o, .08, -1.98, 1.24, 1, 1.24, 0, 0, 0, colorF), i.at("ring", o, .13, -1.98, 1.25 - e.charge * .8, 1, 1.25 - e.charge * .8, 0, 0, 0, ae), s === 13) {
				let h = 1 - e.charge;
				i.segment("tracer", t.x, t.y, -t.d, n, 1, -.3, .128, l);
				for (let f = 0; f < 8; f++) {
					let u = f / 8, d = lerp(n, t.x, u);
					i.at("hammerOrb", d, 1 + u * (t.y - 1), -lerp(.4, t.d, u), .18 + .16 * h, .21 + .11 * h, .21, 0, 0, r * 3, l);
				}
			} else if (e.fired) {
				let h = lerp(n, t.x, e.front / 15);
				Gf(i, t.x, t.y + .14, t.d - 2.16, h, 1.18, e.front, a, r);
				i.at("light", h, 1.18, -e.front, 2.31, 2.31, 1, 0, 0, 0, a);
				i.at("spark", h, 1.18, -e.front, .51, .94, .6, r * 7, 0, r * 12, ae);
				i.at("ring", h, 1.18, -e.front, .74, 1, .74, 0, Be, r, a);
			}
			e.charge > 0 && Gf(i, t.x, t.y, t.d, o, 2.04, 1.98, colorF, -r);
		} else if (ua(s)) {
			s === 19 ? i.at("shell", o, 1.02, -.04, 1.61, 2.05, 1.61) : s === 11 ? i.at("lifebuoy", o, .38 + .16 * sinFn12(r * 6), -2.3, .94, .94, .94, 0, 0, .22 * sinFn12(r * 6)) : i.at("facet", o, 1.12 + .12 * sinFn12(r * 5), -2.4, .63, .71, .63, r * 3, 0, 0, s === 7 ? colorBright : colorF);
			i.at("ring", o, .12, s === 19 ? 0 : -2.4, s === 19 ? 1.57 : 1.23, 1, s === 19 ? 1.57 : 1.23, 0, 0, 0, s === 7 ? colorBright : colorF);
			for (let l of sidesLR7) i.at("ring", t.x, t.y, -t.d + 2.16, 1 + c, 1, 1 + c, r * l, Be, r, a);
			if (!e.fired) return;
			if (s === 19) for (let l = 0; l < 4; l++) {
				let h = 15 - e.front - l * .82;
				h > .04 && i.at("ring", t.x * (1 - h / 15), .14, -15, h, 1, h, 0, 0, 0, l === 0 ? ae : a);
			}
			else for (let l = -8; l <= 8; l++) {
				let h = .74 * l, f = sinFn12(r * 8 + l * .61);
				s === 11 ? (i.at("ring", h, .62, -e.front - .39 * f, .68, 1, .83, .13, Be, r, a), i.at("tracer", h, .44, -e.front - .39 * f, .78, .59 + .2 * f, .29, .11, .09, .09, 1415903), i.at("light", h, .69, -e.front - .39 * f, 1.55, 1.82, 1, 0, 0, 0, a), i.at("spark", h, 1 + .19 * f, -e.front, .22, .23, .35, 0, r, 0, ae)) : i.at("facet", h, .41 + .17 * f, -e.front - .19 * f, .33, .72 + .21 * f, .34, r, .14, .18 * sinFn12(l), l % 2 ? a : ae);
			}
		} else {
			i.at("ring", t.x, t.y, -t.d + 1.75, 2.06, 1, 2.06, 0, Be, 0, a);
			for (let h = 0; h < 12; h++) {
				let f = h * PI / 6, u = 1.85;
				i.at("tracer", t.x + u * sinFn12(f), t.y + u * cosFn(f), -t.d + 1.79, .12, .38, .11, 0, 0, -f, a);
				let d = (h / 12 + r * .83) % 1;
				i.at("spark", t.x + .75 * cosFn(f) * (kp(d - .5) + .1), t.y + 3 * (.5 - d), -t.d + 1.35, .13, .17, .13, r, 0, 0, colorBright);
			}
			let l = ec * r / (e.time - .39);
			i.segment("tracer", t.x, t.y, -t.d + 1.94, t.x + 1.63 * sinFn12(l), t.y + 1.63 * cosFn(l), -t.d + 1.94, .143, ae);
			e.fired && i.at("ring", 0, .12, -e.front, 6.35, 1, .48, 0, 0, 0, colorBright);
		}
	}
	function I_(i, e, t) {
		let n = e.id, s = e.age, r = e.tint, a = e.at;
		if (n === 3) {
			for (let c of sidesLR7) {
				let l = a + c * 1.61;
				i.segment("tracer", l, .07, 1, l, .07, -19, .108, 13807221);
				for (let h = 0; h < 9; h++) i.at("tracer", l, .1, -2 * h, .48, .081, .12, 0, 0, 0, colorBright);
				for (let h = 0; h < 6; h++) i.at("spark", t.x + c * (1.84 + h * .11), .33 + .35 * kp(sinFn12(h + s * 7)), -t.d + 2.1 - h * .56, .146, .18, .63, 0, 0, 0, colorBright);
			}
			let o = e.parts[0];
			if (!o.gone) {
				i.at("hammerOrb", o.x, o.y, -o.d, .695, .695, .695, 0, 0, s * 3, colorBright);
				for (let c of sidesLR7) {
					i.at("claw", o.x + c * .57, o.y, -o.d + .05, .32, .32, .42, 0, 0, c * .4);
					for (let l = 0; l < 7; l++) {
						let h = l / 7;
						i.at("shellFlake", lerp(t.x, o.x, h) + c * .11, lerp(t.y, o.y, h), -lerp(t.d, o.d, h), .27, .25, .81, l * .4, .1, s + l, 16761702);
					}
				}
			}
		} else {
			let o = -t.d + 1.67;
			for (let c of sidesLR7) {
				for (let l = 0; l < 4; l++) {
					let h = (s * 1.42 + .25 * l) % 1;
					i.at("fx-arc", a, .08, -1.2 - 6 * h, .91 + h, .44, .62, PI * .5 + h, .1, c * 1.3, tc);
				}
				for (let l = -1; l <= 1; l++) {
					let h = t.x + c * (1.08 + l * .33);
					i.segment("tracer", h, t.y - .14, o, h + c * .24, t.y - .98, o + 1.29, .115, r);
				}
				i.at("ring", a, .08, -.13, 1.34, 1, 1.34, 0, 0, 0, s < 1.22 ? colorBright : r);
				(n === 17 || e.up?.main && n === 6) && i.at("crestBlade", -a + c * .88, 1.12, o, .77, 1.19, .7, 0, 0, -c * .95, 6912946);
			}
		}
	}
	function D_(i, e, t) {
		let n = t.up, s = v2[n.wing], r = t.age, a = Math.min(1, Math.max(0, (e.d - 4) * .24));
		for (let o of sidesLR7) {
			let c = e.x + o * 2.85, l = e.y + 1.4, h = -e.d + .62, f = t.parts.find((y) => y.port === o), u = f && !f.gone && f.clock === 0, m = a * (u ? .87 : .61);
			if (m > .03) {
				i.segment("tracer", e.x + o * 1.14, e.y + .43, h - .64, c, l, h, .116, s);
				i.at("hardpoint", c, l, h, m, m, m, 0, 0, o * (r * 1.92 + .68), s);
				i.at("light", c, l, h + m * .52, m * (u ? 2.9 : 1.17), m * (u ? 2.9 : 1.17), 1, 0, 0, 0, s);
				for (let y = 0; y < Math.min(3, n.rank); y++) {
					let v = o * (r * 1.9 + y * ec / 3);
					i.at("spark", c + sinFn12(v) * m * 1.23, l + cosFn(v) * m * 1.23, h + .13, .112, .25, .12, 0, 0, -v, s);
				}
			}
			if (!f || f.gone || f.clock === 0) continue;
			let g = f, x = g.r, p = o * r * 13;
			if (n.wing === 0) i.at("rimShot", g.x, g.y, -g.d, x, x, x, .24 * o, .18, p, s);
			else if (n.wing === 1) pushInstance(i, "hunter", g.x, g.y, g.d, g.tx - g.sx, -.28, -g.sd, x * 1.3, x * 1.34, r * 4), Ep(i, g.x, g.y, g.d + x, g.tx - g.sx, -.28, -g.sd, x * 1.86, tc);
			else if (n.wing === 2) {
				i.at("hiveDrone", g.x, g.y, -g.d, .46, .46, .46, .19 * cosFn(r * 6), .1, .33 * sinFn12(r * 6), s);
				for (let y of sidesLR7) i.at("tracer", g.x + y * .46, g.y + .14, -g.d, .72, .04, .07, r * 33, 0, 0, ae);
			} else i.at("facet", g.x, g.y, -g.d, x, x * 1.6, x, r * 5, 1.17, p, s);
			i.at("light", g.x, g.y, -g.d + .13, x * 2.6, x * 2.6, 1, 0, 0, 0, s);
			for (let y = 0; y < 3; y++) {
				let v = Math.sin(r * 14 + y * ec / 3) * x * .36;
				i.segment("tracer", g.x + v, g.y + .043 * y, -g.d, g.x + (g.sx - g.x) * .11 + v, g.y + .36, -g.d - 1.54 - y * .26, .069, y ? s : ae);
			}
		}
	}
	function j2(i, e) {
		return Math.max(e + .07, i);
	}
	function L_(i, e, t) {
		let n = e.id, s = e.age;
		if (!(!isEliteB(n) && !isEliteA(n) && n !== 22 && n !== 5 && n !== 2)) for (let r of e.parts) {
			if (r.port || r.decoy || r.gone) continue;
			let a = Df(e, r), o = isEliteA(n), c = isEliteB(n), l = r.clock === 0, h = clamp(1 - (s - r.delay) / .22, 0, 1);
			if (!l && !h) continue;
			let f = a.x, u = a.y, d = a.d, m = l ? clamp(1 + (s - r.delay) / .86, .03, 1) : h, g = o ? .97 : c ? .66 : n === 5 ? .41 : .61, x = o ? tc : c ? 16730162 : e.tint;
			if (!r.emitter && l && (o || c)) {
				let p = f - t.x;
				i.segment("tracer", t.x + p * .81, t.y + (u - t.y) * .56, -t.d + .16, f, u, -d - .43, .34, 2568522);
				i.segment("tracer", t.x + p * .84, t.y + (u - t.y) * .67, -t.d + .41, f, u, -d - .38, .095, x);
				i.at("hardpoint", f, u, -d - .39 * g, g, g, g, 0, 0, s * .74, x);
			}
			if (i.at("flareHot", f, u, -d + .72, g * (1.8 + 1.68 * m), g * (1.8 + 1.68 * m), 1, 0, -.54, 0, 16756339), !l) i.at("ring", f, u, -d + .38, g * (1.68 - h), 1, g * (1.68 - h), 0, Be, 0, 16764519), i.at("spark", f, u, -d + .34, g * h * .64, g * h * .63, g * h * 1.52, 0, 0, s, ae);
			else for (let p = 0; p < 4; p++) {
				let y = s * 4 + p * Be, v = g * (1.47 - m * .56);
				i.at("spark", f + cosFn(y) * v, u + sinFn12(y) * v, -d + .49, .066, .19, .12, 0, 0, y, 16770464);
			}
		}
	}
	function K2(i, e, t, n) {
		let s = n.id, r = n.age, a = n.tint;
		if (n.up && (D_(i, t, n), n.up.main && s === 10 && !n.phase && (i.at("ring", n.to, .088, -1.82, 1.22, 1, 1.22, 0, 0, 0, colorBright), i.at("hammerOrb", n.to, 1.05, -1.82, .57, .57, .57, 0, 0, r * 3), i.at("light", n.to, 1.05, -1.52, 1.78, 1.78, 1, 0, 0, 0, colorBright))), L_(i, n, t), isBossA(s)) {
			I_(i, n, t);
			return;
		}
		if (ua(s) || isBossC(s) || s === 10) {
			P_(i, n, t, e.x);
			return;
		}
		if (Gl(s)) {
			let o = s === 15 ? 1.06 : .96, c = -t.d + (s === 15 ? 1 : 2.32);
			if (i.at("ring", t.x, t.y, c, 1 + .5 * sinFn12(r * 4), 1, 1 + .5 * sinFn12(r * 4), 0, Be, r, a), s === 9) {
				if (n.fired) for (let l = 0; l < 7; l++) {
					let h = (l + r * 6) % 7 / 7;
					i.at("fx-arc", lerp(t.x, n.at, h), lerp(t.y, o, h), lerp(c, .05, h), .53, .46, .53, r * 4 + h, Be, 0, colorBright);
				}
				if (i.segment("tracer", t.x, t.y, c, n.at, o, .05, n.fired ? .36 : .048, tc), i.segment("tracer", t.x, t.y + .19, c, n.at, o + .19, .05, n.fired ? .126 : .03, ae), n.fired) for (let l = 0; l < 12; l++) {
					let h = (l / 12 + r * 1.62) % 1, f = lerp(t.x, n.at, h), u = lerp(t.y, o, h), d = lerp(c, .05, h);
					i.at("light", f, u, d, .94, 1.27, 1, 0, 0, 0, 16744742);
					l % 4 === 0 && i.at("ring", f, u, d, .38, 1, .38, 0, Be, 0, a);
				}
				for (let l = 0; l < 5; l++) i.at("spark", n.at + .34 * sinFn12(r * 11 + l * 3), o + .32 * cosFn(l + r * 7), .07, .14, .35, .18, r, 0, 0, a);
			} else {
				let l = o + Math.min(2.4, n.front * .34), h = -n.front * .68;
				i.segment("tracer", t.x, t.y, c, n.at, l, h, .122, te);
				for (let f = 0; f < 9; f++) {
					let u = f / 9;
					i.at("ring", lerp(t.x, n.at, u), lerp(t.y, l, u), lerp(c, h, u), .15, 1, .22, f % 2 * Be, Be, 0, te);
				}
				i.at("hammerOrb", n.at, l, h, .96, .96, .96, 0, 0, r * 2);
				i.at("ring", n.from, .1, 0, 1.21, 1, 1.21, 0, 0, r, colorBright);
			}
			s === 9 && i.at("light", n.at, o, .3, 1.6, 1.6, 1, 0, 0, 0, a);
			return;
		}
		for (let o of n.parts) {
			if (o.gone || o.port) continue;
			let c = To(n, o), l = c.x, h = c.y, f = o.r, u = o.index, d = o.clock, m = Js(c.d, l, e.x, da(o)), g = -m;
			if (s === 0 || s === 18) {
				let x = clamp((r - o.delay + .85) / .85, 0, 1), p = f * (d > 0 ? .91 : .21 + .7 * x);
				i.at("cinder", l, h, g + .15 * (1 - clamp(d * 7, 0, 1)), p, p, p, r * 3, r * 4, 0);
				i.at("flareHot", l, h, g + .02, p * 3.35, p * 3.35, 1, 0, -.58, 0, 16750387);
				for (let y = 0; y < 4; y++) {
					let v = r * 2.8 + y * Be;
					i.at("fx-flame", l + p * .83 * cosFn(v), h + p * .84 * sinFn12(v), g + .27 * p, p * .24, p * .24, p * .21, r, y, v);
				}
				if (d > 0) {
					let y = 1 / Math.hypot(c.vx, c.vy, 1);
					for (let v = 1; v <= 6; v++) {
						let b = .42 * v * y, _ = f * (.69 - v * .082);
						i.at("spark", l - c.vx * b + .082 * sinFn12(v + r * 10), j2(h - c.vy * b, _), g - b, _, _, _ * 1.45, 0, 0, r, v % 2 ? colorBright : tc);
					}
					for (let v = 0; v < 3; v++) {
						let b = (v / 3 + r * 2) % 1, _ = f * (.24 + b * .3), S = (.78 + b * 1.77) * y;
						i.at(b < .48 ? "fx-flame" : "fx-smoke", l - c.vx * S + .14 * cosFn(v * 7 + r * 9), j2(h - c.vy * S, _), g - S, _, _, _, r, v, r);
					}
				}
			} else if (isEliteB(s) || s === 22) {
				let x = clamp(f * 1.51, .61, .94) * (d > 0 ? 1 : clamp((r - o.delay + .73) / .86, .13, .87)), p = c.vx, y = c.vy;
				if (s === 14 ? i.at("quill", l, h, g, x, x, x, Math.atan2(-p, 1), .12, (u % 2 ? 1 : -1) * .52 * sinFn12(r * 5), a) : pushInstance(i, s === 22 ? "hunter" : "dive", l, h, m, p, y, -1, x, x * 1.12, r * (s === 1 ? 4 : 3)), d > 0) {
					let v = .79 * x / Math.hypot(p, y, 1), b = v * 2.98;
					pushInstance(i, "fx-plume", l - b * p, h - b * y, m + b, p, y, -1, x * .31, x * 1.96, r, 16741926);
					pushInstance(i, "fx-flame", l - v * p * 1.63, h - v * y * 1.63, m + v * 1.63, p, y, -1, x * .23, x * .91);
					i.at("flareHot", l - v * p, h - v * y, g - v, x * 2.3, x * 2.3, 1, 0, -.61, 0, 16757094);
				}
			} else if (s === 2) {
				for (let x = 0; x < 14; x++) {
					let p = x / 14, y = lerp(t.x, l, p) + 1.86 * sinFn12(r * 4 + p * PI * 2 + u * PI) * sinFn12(PI * p), v = lerp(t.y, h, p) + .54 * sinFn12(PI * 3 * p + r * 4) * sinFn12(p * PI);
					i.at("vertebra", y, v, lerp(-t.d, g, p), .61, .61, .49 + kp(t.d - o.d) * .061, .45 * cosFn(p * ec + r * 4));
				}
				i.at("viper", l, h, g, 1, 1, 1, .27 * sinFn12(r * 4), .16, 0);
				i.at("spark", l, h + .75, g + .81, .32, .45, .36, r, 0, 0, colorBright);
				i.at("light", l, h + .75, g + .81, 1.54, 1.72, 1, 0, 0, 0, colorBright);
			} else if (s === 4 || s === 12) {
				let x = !o.decoy;
				i.at("facet", l, h, g, .79, .87, .79, r * 2.35, 0, .11 * sinFn12(r * 3), x ? 16741071 : 8555183);
				x && d < .6 && (s === 12 ? Gf(i, t.x, t.y, t.d, l, h, o.d, 16750587, r + u) : i.segment("tracer", t.x, t.y, -t.d + 1.18, l, h, g, .096, colorBright), i.at("ring", l, h, g, .99, 1, .99, 0, Be, r, colorBright));
			} else if (s === 5) {
				i.at("hiveDrone", l, h, g, .58, .58, .58, .17 * cosFn(r * 3), .19, .24 * sinFn12(u + r * 7));
				for (let x of sidesLR7) i.at("tracer", l + x * .65, h + .15, g, .75, .064, .09, r * 34 * x, 0, 0, ae);
			} else if (s === 16) {
				for (let x = 0; x < 6; x++) {
					let p = r * 7 + x * 1.047, y = .52 + .073 * x;
					i.at("shellFlake", l + y * sinFn12(p), .61 + .41 * x, g + y * cosFn(p), .49, .31, .29, p, p, r * 6, 4215404);
				}
				for (let x = 0; x < 9; x++) {
					let p = x / 9, y = l + .22 * sinFn12(r * 11 - p * 5);
					i.at("ring", y, .3 + p * 2.82, g, .28 + p * .64, 1, .28 + p * .68, r + x, .19, .23, x % 3 ? a : ae);
				}
			} else if (s === 21) {
				let x = (u - 1) * 3.14;
				i.at("ring", x, 1.32, -8.42, .94, 1, 1.27, 0, Be, r, a);
				i.at("hammerOrb", l, h, g, .48, .48, .48, 0, r, r * 6, a);
			} else i.at("quill", l, h, g, .46 * 1.39, .64, .65, Math.atan2(o.tx - o.sx, o.sd), .12, (u % 2 ? 1 : -1) * .65 * sinFn12(r * 5), a), d > 0 && (i.segment("tracer", l, h + .12, g, l + (o.sx - l) * .15, h + .22, g - 2.7, .126, a), i.at("spark", l, h + .16, g + .68, .18, .19, .47, r, 0, r, a));
			d > 0 && !isEliteA(s) && !isEliteB(s) && s !== 22 && i.segment("tracer", l, h, g, l + .06 * (o.sx - l), h + .08, g - 1.48, .082, a);
			i.at("light", l, h, g + .14, f * 2.61, f * 2.36, 1, 0, 0, 0, o.decoy ? 6121369 : a);
		}
	}
	function statCapFor(i, e) {
		if (i.rules !== 790) return statCaps[e];
		switch (e) {
			case "rounds": return Math.min(16, 4 + Math.ceil(i.round / 4));
			case "rate": return Math.min(820, 220 + Math.floor(i.round / 2) * 24);
			case "reach": return Math.min(23, 9 + Math.floor(i.round / 3));
			case "squadRounds": return Math.min(7, 3 + Math.ceil(i.round / 11));
			case "effect": return Math.min(8, 4 + Math.floor(i.round / 6));
			default: return statCaps[e];
		}
	}
	var bossCountCap = (i) => i.rules === 790 ? 44 : 28;
	function Z2(i, e, t, n) {
		let s = e / (t * .01 * (n ? 1.42 : 1));
		return i.rules === 790 && s < .032 ? .021 + .011 * (s / .032) ** 1.55 : s;
	}
	var Wf = [
		0,
		1,
		2,
		4,
		8,
		16,
		32,
		64,
		128
	], wn = [
		[
			"新兵",
			"单列点射",
			1604839,
			8575487
		],
		[
			"斥候",
			"交替齐射",
			572618,
			8585193
		],
		[
			"先锋",
			"穿阵光矛",
			10403289,
			2281471
		],
		[
			"雷卫",
			"跳跃电弧",
			8341976,
			15572991
		],
		[
			"破阵",
			"双翼贯穿",
			15370275,
			16768614
		],
		[
			"炽卫",
			"熔核爆裂",
			13509716,
			16749397
		],
		[
			"霜骑",
			"寒潮穿透",
			32692,
			4651770
		],
		[
			"星卫",
			"巡航追踪",
			12159553,
			16433734
		],
		[
			"天穹",
			"相位合击",
			6896334,
			6619110
		]
	];
	var sectorPalette = [
		3311848,
		1755069,
		5609185,
		8736977,
		15618625,
		16100133
	];
	function J2(i) {
		if (i.warning) return true;
		for (let e of i.hazards) if (e.d < 9 && Math.abs(e.x - i.x) < 3.3) return true;
		return false;
	}
	function ic(i) {
		return i < 1 ? 0 : i < 2 ? 1 : i < 4 ? 2 : i < 8 ? 3 : i < 16 ? 4 : i < 32 ? 5 : i < 64 ? 6 : i < 128 ? 7 : 8;
	}
	function qf(i, e, t) {
		let n = Wf[e + 1];
		return !n || !t || i === Wf[e] ? 0 : Math.min(t, Math.ceil(t * (i - Wf[e]) / (n - Wf[e])));
	}
	function B_(i, e) {
		let t = e === "gun" ? i.gearLevel.gun : e === "mech" ? i.gearLevel.suit + i.shell : e === "pet" ? i.gearLevel.pet + i.companion : i.gearLevel.side + i.mount;
		return Math.max(i.levels[e], t);
	}
	function talentTier(i, e) {
		let t = B_(i, e);
		return t < 2 ? 0 : t < 3 ? 1 : t < 5 ? 2 : t < 8 ? 3 : t < 12 ? 4 : 5;
	}
	function $2(i, e, t) {
		if (i < 2) return "rifle";
		let n = e + t & 7;
		return n !== 0 && !(i >= 4 && n === 4) && !(i >= 7 && n === 2) ? "rifle" : i === 8 ? n === 0 ? "arc" : n === 4 ? "glacier" : "nova" : i === 7 ? "seeker" : i === 6 ? "glacier" : i === 5 ? "nova" : i === 3 ? "arc" : "rail";
	}
	function makeTalent(i, e, t, n, s, r) {
		return {
			key: i,
			path: e,
			name: t,
			effect: r[0],
			icon: n,
			art: s,
			tiers: r
		};
	}
	var Q2 = [
		makeTalent("trident", "gun", "三叉星芒", "prism", 0, [
			"主武器展开双翼，每 4 轮追加两束贯穿光。",
			"改为每 3 轮，三束光交叉穿阵。",
			"每 2 轮展开五束贯穿光，枪口长出晶冠。"
		]),
		makeTalent("polarity", "gun", "冰火双相", "glacier", 2, [
			"每 5 轮交替留下冰场或火池。",
			"每 4 轮同时落下冰场和火池。",
			"每 3 轮冰火交叠，追加一道爆裂光柱。"
		]),
		makeTalent("skate", "gun", "折返弹道", "rail", 3, [
			"横移后停步，两翼向落点前方交叉扫射。",
			"交叉射线冻结目标，再扫一次。",
			"停步打出三重交叉，追加贯穿中线。"
		]),
		makeTalent("oath", "troop", "不灭军团", "veteran", 5, [
			"受击时士兵损失减半，零头累计。",
			"士兵损失仅剩四分之一，零头累计。",
			"本局全军永不减员，惩罚门也不能带走士兵。"
		]),
		makeTalent("echoRanks", "troop", "镜像列兵", "gunner", 6, [
			"每 6 轮，两列士兵的幻影突向前方。",
			"每 5 轮，增至四列并抛出冰环。",
			"每 4 轮，全线六列幻影突击，穿过敌阵。"
		]),
		makeTalent("standard", "troop", "凯旋战旗", "ranger", 8, [
			"每次晋阶补 1 层护甲，震开前排。",
			"晋阶再补 10 生命，震荡扩大。",
			"晋阶再进入 2 秒超频，追加三列冲击。"
		]),
		makeTalent("mirrorplate", "mech", "镜面壁垒", "plate", 13, [
			"消耗护甲时清空敌弹，向前反射冲击。",
			"反射两次，并回复 8 生命。",
			"反射三次，每两次挡伤补 1 层护甲。"
		]),
		makeTalent("piston", "mech", "火箭重拳", "titan", 10, [
			"每次机甲震荡向前打出一记贯穿重拳。",
			"双拳交替夹击，震裂目标身后。",
			"双拳击穿战场，落点再引爆三次。"
		]),
		makeTalent("well", "mech", "黑洞装甲", "reactor", 12, [
			"每 6 秒产生一个黑洞，减速并碾压敌群。",
			"间隔 5 秒，黑洞消失时爆破。",
			"每 4 秒双黑洞对撞，贯通整条战线。"
		]),
		makeTalent("hatch", "pet", "雏龙孵化", "dragon", 15, [
			"伙伴每 6 次攻击，召来一轮龙焰。",
			"每 5 次攻击，双龙从两翼吐息。",
			"每 4 次攻击，三片龙焰持续灼烧。"
		]),
		makeTalent("packmark", "pet", "狼群印记", "wolf", 16, [
			"每逢击破奖励，伙伴召来兽群夹击。",
			"再出现两头追击兽，冻结前排。",
			"狼群三连击，额外回复 15 生命。"
		]),
		makeTalent("glowwing", "pet", "不死鸟", "warden", 18, [
			"首次濒死复苏，回复 15% 生命，每个宝箱重置。",
			"复苏回复 25%，展开火翼清弹。",
			"复苏回复 40%，并获得 3 层护甲。"
		]),
		makeTalent("eclipse", "side", "月刃回旋", "disk", 21, [
			"副武器每 5 次攻击掷出回旋刃。",
			"每 4 次攻击，左右双刃追击。",
			"每 3 次攻击，三刃回旋后横扫敌阵。"
		]),
		makeTalent("saturn", "side", "卫星拦截", "orbit", 24, [
			"每 5 秒拦下 1 枚来弹并反击。",
			"每 4 秒拦下 2 枚，反射电弧。",
			"每 3 秒拦下 3 枚，追加一轮电暴。"
		]),
		makeTalent("auger", "side", "螺旋双钻", "drill", 23, [
			"副武器每 6 次攻击打出双轨螺旋。",
			"每 5 次攻击再穿透中心一列。",
			"每 4 次攻击，双钻会合并引爆。"
		]),
		makeTalent("orbital", "support", "天基光柱", "npc-jet", 28, [
			"自动空袭落下时追加轨道光柱。",
			"左右各追加一道光柱。",
			"三道光柱连成一道灼烧火墙。"
		]),
		makeTalent("reserves", "support", "补给降落伞", "medic", 26, [
			"每次主动支援恢复 12 生命。",
			"再补 1 层护甲和 20% 能量。",
			"双倍补给，并立刻触发一次空袭。"
		]),
		makeTalent("cyclone", "support", "风暴编队", "chopper", 29, [
			"每 6 秒两架战机交叉扫射。",
			"每 5 秒再补一道横扫，冻结前排。",
			"每 4 秒编队往返突击，清空敌弹。"
		]),
		makeTalent("marrow", "life", "生命熔炉", "medic", 33, [
			"每次击破奖励，生命上限与当前生命 +3。",
			"每次改为 +4，释放生命震荡。",
			"每次改为 +5，额外回复 1% 最大生命。"
		]),
		makeTalent("ironblood", "life", "逆鳞之心", "core", 32, [
			"损失生命时按最大生命向两侧反击。",
			"每次再反击一轮，血量越低威力越强。",
			"三轮反击，并清除身前的敌弹。"
		]),
		makeTalent("reservoir", "life", "溢出护盾", "aegis", 30, [
			"每累计溢出 36 点治疗，转化为 1 层护甲。",
			"只需溢出 24 点治疗。",
			"只需溢出 16 点，转化时再发出脉冲。"
		])
	];
	function makeEvent(i, e, t, n, s) {
		return {
			at: i,
			name: e,
			action: t,
			names: n.split(" "),
			threat: s
		};
	}
	var xa = [
		makeEvent(10, "裂光海", "分裂成三束折光，扫过敌阵", "三相日轮 银翼突阵 钻石外壳 霜牙分身 双星折跃 极昼航线 光合作用", "镜鳐绕行，侧翼聚拢"),
		makeEvent(20, "引力井", "展开漩涡减速敌群，再向内爆破", "坍缩之眼 重力围城 深渊磁极 虚空蛛巢 漩涡飞轮 黑潮空投 引力虹吸", "甲虫列阵，横向封锁"),
		makeEvent(32, "雷云塔", "落下三列雷暴，向两翼放电", "天穹电轨 雷矛哨兵 雷鸣之锤 云端雷兽 九霄电环 暴雨中队 雷霆心跳", "雷塔停步，射出散弹"),
		makeEvent(44, "永霜带", "竖起两道交错冰墙，冻结横队", "极光十字 冰甲方阵 冻原要塞 寒羽归巢 冰海回轮 白夜轰鸣 霜愈之种", "冰轮变速，追击空隙"),
		makeEvent(56, "陨石雨", "落下五颗燃烧的流星", "流火天幕 陨铁先锋 焚星炉心 烈阳幼龙 星落连弩 晨星舰队 余烬新生", "彗星兽向中路急冲"),
		makeEvent(68, "无声峡谷", "左右兽影夹击后由中心突围", "穿山光弩 暗影骑兵 断谷巨臂 长牙兽王 追魂飞梭 低空掠影 血色潮汐", "巨蝎抛出两只幼体"),
		makeEvent(80, "日蚀湾", "三片月刃持续切割，再放出光环", "日食之眼 弧月战团 断月甲胄 啸月之灵 星环潮汐 日冕飞阵 月相赐福", "环卫机轮转，护送前锋"),
		makeEvent(92, "脉冲城", "三道波纹依次扫过近中远处", "谐振晶炮 震荡前线 共鸣地核 堵路巨犀 脉冲双环 破云音爆 动脉波动", "脉冲机发射两轮点射"),
		makeEvent(104, "镜像界", "两翼射线反射成菱形包围圈", "万象镜面 镜中铁骑 反物质盾 双生灵兽 四极影刃 极光投影 镜湖重生", "幻影蝶交错换位"),
		makeEvent(116, "终星核", "中心光柱引爆两翼，再落下星雨", "超新星核 破晓军魂 创世巨神 星界凤凰 终焉之轮 黎明天网 世界之心", "星核巨像带队突围")
	], F_ = {
		gun: "追加贯穿光",
		troop: "召来两翼突击",
		mech: "近处再震荡",
		pet: "附带冰域",
		side: "双刃追击",
		support: "补充支援能量",
		life: "回复生命并反震"
	}, ex = (i) => xa.flatMap((e, t) => i.map((n, s) => ({
		key: "relic" + t + "_" + s,
		path: n,
		name: e.names[s],
		icon: [
			"prism",
			"ranger",
			"titan",
			"wolf",
			"disk",
			"npc-jet",
			"medic"
		][s],
		art: t === 9 && s === 0 ? 35 : s * 5 + ([
			2,
			0,
			3,
			1,
			4,
			2,
			1,
			4,
			0,
			3
		][t] + s) % 5,
		chapter: t,
		since: e.at,
		effect: e.action + "。" + F_[n] + "。"
	})));
	function tx(i) {
		let e = -1;
		for (let t = 0; t < xa.length && i > xa[t].at; t++) e = t;
		return e;
	}
	var U_ = {
		gun: "贯星轨道",
		troop: "先锋连队",
		mech: "地脉装甲",
		pet: "雷纹契约",
		side: "双月飞盘",
		support: "净空机群",
		life: "心脉共振"
	};
	function makeBuild(i, e, t, n, s, r) {
		return {
			title: i,
			icon: e,
			color: t,
			detail: n,
			final: s,
			ultimate: r
		};
	}
	var Rp = {
		gun: [makeBuild("折光游侠", "prism", "#45eeff", "肩部展开晶翼，三束折射光横切敌阵。", "七曜棱镜", "折射扩大成七束，中心再分裂出横向光刃。"), makeBuild("陨星猎手", "nova", "#ffb047", "背部升起熔核，连续标记两处落星。", "恒星风暴", "五颗陨星连落，在着陆区留下持续灼烧。")],
		troop: [makeBuild("疾风先锋", "ranger", "#6fffe1", "全队亮起青色翼旗，左右两路先锋斜线冲锋。", "千骑破阵", "增至四路冲锋，随后中央纵队贯穿战场。"), makeBuild("寒铁卫队", "veteran", "#90bcff", "前排换装冰蓝盾徽，沿路展开减速冰墙。", "永冻堡垒", "三重冰墙逐排推进，冻住命中的敌群。")],
		mech: [makeBuild("雷铸巨像", "tesla", "#c699ff", "双肩树起导电角，落雷后向两侧分叉。", "天罚雷神", "连续雷击三处，每次都能沿横向传导。"), makeBuild("引力重装", "reactor", "#6bf4ff", "背部磁环旋转，目标脚下形成持续减速力场。", "双星引擎", "两处力场同时压制，能量桥贯穿两个中心。")],
		pet: [makeBuild("焰翼龙群", "dragon", "#ff994e", "召来一只火翼兽，周期喷吐三道扇形火焰。", "赤焰双生", "另一侧再召来一只火翼兽，交叉吐息并留下火池。"), makeBuild("追月狼群", "wolf", "#baff73", "青绿狼灵沿两条路线朝目标飞扑。", "群狼夜行", "三只狼灵分四路撕开敌阵，再跃向后排。")],
		side: [makeBuild("环月卫星", "disk", "#87e6ff", "双侧装配环刃，向前投放一组持续旋切的月轮。", "月蚀星环", "三轮在敌阵交错旋切，外圈附加冰冻。"), makeBuild("猎隼阵列", "drill", "#ffa065", "两翼展开定向浮游炮，锁定精英交叉集火。", "天网封锁", "增至四翼，交叉集火后再追击纵深目标。")],
		support: [makeBuild("星标指挥", "npc-jet", "#83afff", "蓝色侦察机在上空巡航，依次轰击三处地标。", "北斗天阵", "七个地标接力引爆，照亮整条战线。"), makeBuild("风暴航队", "chopper", "#5affde", "两艘绿色飞行器掠过，一道电幕横扫前排。", "极光舰队", "三道电幕交替横扫，命中后减速并放电。")],
		life: [makeBuild("翠心守卫", "medic", "#58ffae", "双肩长出护翼，生命脉冲扩大并回复生命。", "常青之盾", "双重脉冲清场，每次恢复生命和一层护甲。"), makeBuild("赤心斗士", "core", "#ff9577", "脊背展开赤色晶刺，损失生命会强化反震。", "不屈之心", "三次连续反震，低血量时冲击更强。")]
	}, makeSynergy = (i, e, t, n, s, r, a) => ({
		a: i,
		b: e,
		id: t,
		name: n,
		desc: s,
		icon: r,
		color: a
	}), Cp = [
		makeSynergy("gun", "troop", "salute", "百步齐鸣", "弧形散射与两翼突击交汇。", "scatter", "#ffd25e"),
		makeSynergy("gun", "mech", "railcut", "裂地光轨", "纵向光轨犁开地面，沿线爆发三次震荡。", "rail", "#ffd479"),
		makeSynergy("gun", "pet", "comet", "追星兽群", "兽影飞扑后，星火在目标背后分裂。", "wolf", "#dafe62"),
		makeSynergy("gun", "side", "iris", "万花镜", "四束侧光向焦点汇聚，再沿十字折返。", "prism", "#94f4ff"),
		makeSynergy("gun", "support", "beacon", "天基点名", "锁定精英，先导光束引来连续两次天击。", "nova", "#ffd656"),
		makeSynergy("troop", "mech", "fort", "壁垒推进", "步兵掩护机甲推进，冰墙通过后重拳落地。", "plate", "#88d9ff"),
		makeSynergy("troop", "pet", "hunt", "围猎号角", "狼灵封锁两翼，中央猎群冲向敌阵。", "ranger", "#a2ff9d"),
		makeSynergy("troop", "side", "cross", "交叉防线", "两组交叉光刃横跨战线，拦截一颗来弹。", "orbit", "#80f6ed"),
		makeSynergy("troop", "support", "drop", "空降突击", "空投连续冲击两处落点，同时招募两人。", "chopper", "#61edfa"),
		makeSynergy("mech", "pet", "frost", "霜兽践踏", "兽影引发冰震，随后在原地留下冻结场。", "warden", "#8deaff"),
		makeSynergy("mech", "side", "forgebeam", "磁轨熔断", "双列磁轨穿过持续灼烧的中央熔池。", "drill", "#ffa379"),
		makeSynergy("mech", "support", "dome", "雷暴护航", "雷区落下时拦截能量弹，并给队长补一层盾。", "aegis", "#9cafff"),
		makeSynergy("pet", "side", "pack", "蜂巢追击", "旋刃锁住前排，伙伴从两侧追猎。", "wisp", "#abff78"),
		makeSynergy("pet", "support", "sunbird", "不死鸟", "空中落下火羽，展开扇形烈焰。", "dragon", "#ffae4b"),
		makeSynergy("side", "support", "orbitfall", "月落长空", "横扫航线，在左右两端留下旋转冰轮。", "disk", "#8cbfff"),
		makeSynergy("gun", "life", "vein", "贯心弹幕", "以最大生命增强三道贯穿弹幕。", "rail", "#58ffa6"),
		makeSynergy("troop", "life", "marching", "军团医护", "阵前释放治疗冲击并补员。", "medic", "#6ee9ae"),
		makeSynergy("mech", "life", "briar", "荆棘装甲", "震荡时回复一层护甲。", "plate", "#82ffc0"),
		makeSynergy("pet", "life", "leech", "汲取兽群", "兽群冲锋，为队长汲取生命。", "wolf", "#a6ff78"),
		makeSynergy("side", "life", "petal", "生命飞轮", "飞轮扫过目标，回复少量生命。", "disk", "#67ffc5"),
		makeSynergy("support", "life", "rain", "再生空投", "支援空投造成震荡并充能。双修成型后，空袭留下由生命驱动的拦截带。", "core", "#57ffad")
	];
	function Pp(i) {
		return Cp.filter((e) => i[e.a] >= 2 && i[e.b] >= 2);
	}
	var Ip = (i, e) => i[e] ? Rp[e][i[e] - 1] : undefined;
	function Xf(i, e, t) {
		let n = Ip(e, t);
		return i[t] >= 5 && n ? i[t] >= 8 ? n.final : n.title : i[t] >= 3 ? U_[t] : "";
	}
	function Dp(i, e, t) {
		let n = i[t];
		return n < 3 ? 0 : n < 5 || !e[t] ? 1 : e[t] + (n < 8 ? 1 : 3);
	}
	var nx = (i) => 16 - 2 * Math.min(3, Math.max(0, i)), buildSlots = [
		"gun",
		"troop",
		"mech",
		"pet",
		"side",
		"support",
		"life"
	], Rr = {
		gun: {
			title: "主武器",
			icon: "gatling",
			color: "#ffcb44",
			summary: "威力、射速、射程、弹量和弹射都可积累。"
		},
		troop: {
			title: "士兵",
			icon: "gunner",
			color: "#54e8f5",
			summary: "招募士兵，单独提高士兵的弹量、威力和军阶。"
		},
		mech: {
			title: "机甲",
			icon: "titan",
			color: "#c899ff",
			summary: "穿戴外骨骼，定时释放冲击波。"
		},
		pet: {
			title: "召唤物",
			icon: "dragon",
			color: "#9ff686",
			summary: "伙伴自主攻击，成长后增派僚机。"
		},
		side: {
			title: "副武器",
			icon: "orbit",
			color: "#ff925f",
			summary: "侧翼自动开火，追加追踪弹。"
		},
		support: {
			title: "空中支援",
			icon: "npc-jet",
			color: "#6da9ff",
			summary: "呼叫自动空袭，手动支援仍可独立使用。"
		},
		life: {
			title: "生命",
			icon: "medic",
			color: "#66f1a5",
			summary: "提升生命上限、恢复生命，以最大生命驱动脉冲。"
		}
	};
	function makePathNode(i, e, t, n, s) {
		return {
			key: i,
			path: e,
			name: t,
			effect: n,
			icon: s
		};
	}
	var N_ = [
		{
			key: "flankLine",
			path: "troop",
			name: "雁翼夹击",
			effect: "横排展开为双翼，向同一目标交叉射击。",
			icon: "ranger",
			art: 8,
			basic: true,
			since: 5
		},
		makePathNode("focus", "gun", "孤胆超载", "队长每发威力额外提升 55%，不需要士兵。", "rail"),
		makePathNode("burst", "gun", "追光连击", "每三轮再发一组追踪弹。满 4 组后继续提高威力。", "seeker"),
		makePathNode("pierce", "gun", "贯穿核心", "主弹多穿透 1 个目标，队长对精英与首领额外增伤 35%。", "through"),
		makePathNode("rally", "troop", "集结号令", "增援 12 名士兵，立即获得 1 次全军晋阶。", "gunner"),
		makePathNode("banner", "troop", "王牌军团", "士兵威力额外提升 45%，增援 7 人。", "veteran"),
		makePathNode("rescue", "troop", "补员运输", "增援 5 人。每过两道门补充 2 名士兵。", "medic"),
		makePathNode("pulse", "mech", "震荡引擎", "机甲冲击波额外增伤 65%，冲击范围扩大。", "reactor"),
		makePathNode("aegis", "mech", "反应壁垒", "额外获得 2 盾。每个宝箱额外回复 1 盾。", "aegis"),
		makePathNode("smash", "mech", "裂地重击", "冲击波命中时追加一次区域打击，威力随等级提升。", "titan"),
		makePathNode("nest", "pet", "编队召唤", "增加 1 架随行僚机。满 4 架后继续提升火力。", "wisp"),
		makePathNode("bond", "pet", "同调契约", "伙伴攻击额外增伤 65%，出击间隔缩短。", "dragon"),
		makePathNode("echo", "pet", "共鸣脉冲", "伙伴出手时，在目标处追加一次范围冲击。", "wolf"),
		makePathNode("twin", "side", "双翼齐射", "每次副武器攻击再追加两束追踪弹，最多四对。", "orbit"),
		makePathNode("cycle", "side", "高速回路", "副武器攻击频率提升 35%，最高三倍，此后继续增加威力。", "tesla"),
		makePathNode("heavy", "side", "聚能矩阵", "副武器额外增伤 75%，主武器不受影响。", "plasma"),
		makePathNode("wing", "support", "密集空袭", "加快自动空袭，最短间隔 3.9 秒。首次空袭提前。", "npc-jet"),
		makePathNode("boost", "support", "超频续航", "主动支援的超频延长 1 秒，支援充能速度提升。", "core"),
		makePathNode("resupply", "support", "空投护盾", "主动支援额外补 1 盾，立刻获得 1 盾。", "plate"),
		makePathNode("pin", "gun", "定星射线", "每 4 轮向目标打出一道长直光痕。", "rail"),
		makePathNode("scatterfire", "gun", "扇形脉冲", "每 6 轮向前方展开五道扇形弹流。", "scatter"),
		makePathNode("crossfire", "gun", "交错棱镜", "每 7 轮让两道光线在目标处交叉。", "prism"),
		makePathNode("brake", "gun", "急停回击", "快速横移后停步，向落点前方释放冰环。", "ice"),
		makePathNode("ember", "gun", "余火印记", "每 5 轮在命中区域留下持续燃烧的火圈。", "fire"),
		makePathNode("duelist", "gun", "决斗时刻", "主武器对首领和护盾核心额外增伤 45%。", "nova"),
		makePathNode("flank", "gun", "侧向追猎", "每 8 轮从道路两侧分别追击敌人。", "seeker"),
		makePathNode("snare", "gun", "电弧跳弹", "每 9 轮在三个邻近目标间引发连锁放电。", "arc"),
		makePathNode("tempo", "gun", "疾速节拍", "每 20 次击破进入短暂超频。", "gatling"),
		makePathNode("wedge", "troop", "楔阵突击", "每 4 秒从两翼向前排中线发起夹击。", "ranger"),
		makePathNode("reserve", "troop", "后备梯队", "每个宝箱增援 5 名士兵，满编时计入训练。", "gunner"),
		makePathNode("cadet", "troop", "精准征召", "精准过门额外招募 3 名士兵。", "medic"),
		makePathNode("volley", "troop", "全线齐射", "每 6 轮由士兵向前方发出三列光矢。", "rifle"),
		makePathNode("laststand", "troop", "战地重组", "首次损失时补回 4 名，每个宝箱重置。", "plate"),
		makePathNode("march", "troop", "行军雷鼓", "每次晋阶对前方敌人释放一道横向冲击。", "sapper"),
		makePathNode("watch", "troop", "斥候标记", "每 5 秒冻结一群敌人，优先选择精英。", "glacier"),
		makePathNode("battery", "troop", "协同供能", "每次过门，随行人数越多，额外充能越多。", "core"),
		makePathNode("bastion", "troop", "钢铁队列", "普通碰撞每次少损失 1 名士兵，至少损失 1 名。", "veteran"),
		makePathNode("impact", "mech", "过载铁拳", "机甲每次震荡对中心目标追加单点打击。", "titan"),
		makePathNode("riposte", "mech", "碎甲反击", "消耗护甲时前方产生扇形冲击。", "reactor"),
		makePathNode("forge", "mech", "装甲锻炉", "每精准通过 3 道门回复 1 层护甲。", "plate"),
		makePathNode("magnet", "mech", "磁力陷阱", "每 4 秒展开一片持续减速的磁场。", "tesla"),
		makePathNode("ram", "mech", "冲压引擎", "快速横移后停步，向前方冲出一道重锤波。", "dash"),
		makePathNode("cryo", "mech", "冷却液", "冲击波会冻结附近目标，使其减速并易伤。", "warden"),
		makePathNode("quench", "mech", "急速散热", "提高机甲震荡频率，最短间隔 0.55 秒。", "aegis"),
		makePathNode("seismic", "mech", "地震余波", "每 3 次震荡沿战线留下三段裂地冲击。", "nova"),
		makePathNode("anchor", "mech", "镇场巨像", "首领登场后向核心释放一次大范围重击。", "drill"),
		makePathNode("hound", "pet", "猎犬突袭", "每 4 秒追加一次沿地面追击的兽影。", "wolf"),
		makePathNode("brood", "pet", "雏龙吐息", "伙伴每 5 次出击向扇形区域喷射火焰。", "dragon"),
		makePathNode("tundra", "pet", "霜羽之巢", "伙伴每 4 次出击在目标身边留下冰域。", "warden"),
		makePathNode("feast", "pet", "生命回响", "每击破 80 个目标，队长回复 8 点生命。", "medic"),
		makePathNode("clockwork", "pet", "机械蜂巢", "僚机攻击间隔缩短，至少有一架护航。", "wisp"),
		makePathNode("whistle", "pet", "集结哨", "每次过门，伙伴立即再次出击并对前方放电。", "chopper"),
		makePathNode("pounce", "pet", "合围捕猎", "每 6 秒两只兽影交叉冲击最近的目标。", "titan"),
		makePathNode("fang", "pet", "破冰利齿", "所有攻击对冻结目标额外增伤 30%。", "ice"),
		makePathNode("phoenix", "pet", "涅槃火羽", "每次主动支援后，伙伴召来两处火雨。", "fire"),
		makePathNode("moon", "side", "回旋月刃", "副武器每 4 次开火生成一圈旋转月刃。", "disk"),
		makePathNode("prongs", "side", "分叉闪电", "副武器每 5 次开火向两翼释放电弧。", "tesla"),
		makePathNode("converge", "side", "交叉锁定", "每 3 秒从道路两侧发出交叉追击光束。", "prism"),
		makePathNode("mine", "side", "灼热信标", "每 4 秒在前排布置持续灼烧的信标。", "plasma"),
		makePathNode("salvage", "side", "能量回收", "每次副武器开火回复少量支援能量。", "core"),
		makePathNode("sunder", "side", "螺旋凿击", "副武器每 6 次开火纵向贯穿一列敌人。", "drill"),
		makePathNode("escort", "side", "护航拦截", "每隔 5 秒拦截一颗来袭能量弹。", "orbit"),
		makePathNode("mirror", "side", "镜像接力", "每次精准过门，由两翼各发射一道穿透光束。", "through"),
		makePathNode("arcdisc", "side", "极光飞轮", "每 6 秒放出一对冻结敌人的旋转光轮。", "glacier"),
		makePathNode("salvo", "support", "同步轰炸", "每次主动支援额外打击三处敌阵。", "npc-jet"),
		makePathNode("relay", "support", "能量中继", "每次精准过门额外充能 15%。", "core"),
		makePathNode("medevac", "support", "空中医疗", "首次支援回复 14 点生命，每个宝箱重置。", "medic"),
		makePathNode("strafe", "support", "巡航扫击", "每 5 秒从左至右扫过敌方前排。", "chopper"),
		makePathNode("blackout", "support", "脉冲封锁", "自动空袭会冻结轰炸范围内的敌人。", "ice"),
		{
			...makePathNode("refuel", "support", "快速返航", "手动支援每级缩短 2 秒冷却，最低 10 秒。", "dash"),
			since: 2,
			tiers: [
				"手动支援冷却缩短至 14 秒。",
				"手动支援冷却缩短至 12 秒。",
				"手动支援冷却缩短至 10 秒。"
			]
		},
		makePathNode("flare", "support", "援军信号", "每击破 35 个目标，召来一次定点空袭。", "nova"),
		makePathNode("thunder", "support", "雷暴云团", "每 6 秒在敌阵上空制造持续放电区。", "arc"),
		makePathNode("response", "support", "应急调度", "每次护甲或生命受损时充能 24%。", "hive"),
		makePathNode("heart", "life", "巨人之心", "生命上限再加 45，并回复等量生命。", "medic"),
		makePathNode("patch", "life", "急救储备", "额外回复 45 点生命，补 1 层护甲。", "aegis"),
		makePathNode("sap", "life", "生命汲取", "每击破 30 个目标回复 4 点生命。", "wolf"),
		makePathNode("rind", "life", "钢筋铁骨", "受到的生命伤害减少 10%，可叠至 40%。", "plate"),
		makePathNode("renew", "life", "细胞再生", "每过两道门恢复 6 点生命。", "medic"),
		makePathNode("thorn", "life", "荆棘血脉", "生命受损时向前释放反击震荡。", "reactor"),
		makePathNode("courage", "life", "背水一战", "生命不足一半，主武器威力提高 40%。", "core"),
		makePathNode("breath", "life", "极限呼吸", "擦身躲避攻击时回复 4 点生命。", "dash"),
		makePathNode("reflex", "life", "自愈中枢", "首次低于三成血自动回复 24 点，每个宝箱重置。", "hive"),
		makePathNode("mend", "life", "坚韧意志", "每个宝箱额外回复 18 点生命。", "warden"),
		makePathNode("stream", "life", "脉动之力", "每 5 轮射出按生命上限增强的光束。", "rail"),
		makePathNode("rest", "life", "完美修复", "精准过门额外回复 4 点生命。", "medic")
	];
	function makeBasicTalent(i, e, t, n, s, r, a, o, c = false) {
		return {
			key: i,
			path: e,
			name: t,
			effect: n,
			icon: s,
			art: r,
			basic: true,
			stat: a,
			amount: o,
			entry: c
		};
	}
	function makeKitTalent(i, e, t, n, s) {
		return {
			key: "kit_" + i,
			path: e,
			name: t,
			effect: n,
			icon: i,
			art: s,
			basic: true,
			item: i,
			entry: true
		};
	}
	var z_ = [
		makeBasicTalent("moreShot", "gun", "子弹 +1", "每次开火多射一发。", "split", 0, "rounds", 1),
		makeBasicTalent("moreRate", "gun", "射速 +30%", "主枪开火更快。", "gatling", 3, "rate", 30),
		makeBasicTalent("moreReach", "gun", "射程 +4", "能更早打到远处的敌人。", "rail", 2, "reach", 4),
		makeBasicTalent("moreForce", "gun", "威力 +45%", "提高每颗主弹的伤害。", "nova", 1, "force", 45),
		makeBasicTalent("moreTeam", "troop", "增援 8 人", "士兵跟随你自动射击，满编后转为训练。", "gunner", 6, "men", 8, true),
		makeBasicTalent("moreTeamShot", "troop", "士兵弹量 +1", "每名士兵每轮多射一发。", "ranger", 7, "squadRounds", 1),
		makeBasicTalent("moreTeamHit", "troop", "士兵威力 +50%", "所有士兵的子弹都更强。", "veteran", 8, "squadPower", 50),
		makeBasicTalent("moreTeamRank", "troop", "全军升一阶", "提升整队战斗力，补充 2 名士兵。", "veteran", 9, "squadRank", 1),
		makeKitTalent("wolf", "pet", "召唤战犬", "战犬扑向前排，撞伤附近的敌人。", 16),
		makeKitTalent("dragon", "pet", "召唤飞龙", "飞龙在身旁自动喷射火球。", 15),
		makeBasicTalent("morePet", "pet", "伙伴火力 +2", "所有伙伴的火力提高两级。", "chopper", 17, "companion", 2),
		makeBasicTalent("swiftPet", "pet", "伙伴出击加快", "主要伙伴的攻击频率提高 25%。", "wisp", 19, "companion", 1),
		makeKitTalent("orbit", "side", "加装双炮", "身旁两门小炮自动追击敌人。", 20),
		makeKitTalent("plasma", "side", "加装肩炮", "自动发射熔岩球，炸开一片敌人。", 23),
		makeBasicTalent("moreSide", "side", "副武火力 +2", "所有副武器的火力提高两级。", "drill", 22, "mount", 2),
		makeBasicTalent("swiftSide", "side", "副武开火加快", "主要副武器的攻击频率提高 25%。", "tesla", 24, "mount", 1),
		makeKitTalent("plate", "mech", "穿上重甲", "机甲定时砸击敌人，立即获得 2 层护甲。", 10),
		makeKitTalent("aegis", "mech", "装上再生盾", "获得机甲和 1 层护甲，每过两门再补 1 层。", 13),
		makeBasicTalent("moreMech", "mech", "机甲威力 +2", "砸击威力提高两级。", "titan", 12, "shell", 2),
		makeBasicTalent("swiftMech", "mech", "机甲加速", "机甲砸击频率提高 25%。", "reactor", 11, "shell", 1),
		makeBasicTalent("startAir", "support", "呼叫轰炸机", "轰炸机定时出击，自动轰炸前方。", "npc-jet", 25, "supply", 1, true),
		makeBasicTalent("moreAir", "support", "空袭威力 +2", "自动轰炸威力提高两级。", "npc-jet", 28, "supply", 2),
		makeBasicTalent("fastAir", "support", "轰炸机加速", "自动轰炸频率加成 +25%，最短间隔 3.9 秒。", "chopper", 29, "supply", 1),
		makeBasicTalent("chargeAir", "support", "支援就绪", "手动支援立刻就绪，轰炸机自动出击。", "core", 27, "supply", 1, true),
		makeBasicTalent("moreLife", "life", "生命上限 +40", "最大生命和当前生命都增加 40。", "medic", 30, "maxHP", 40),
		makeBasicTalent("healLife", "life", "急救 +70", "立即回复最多 70 点生命。", "medic", 31, "hp", 70),
		makeBasicTalent("guardLife", "life", "护甲 +3", "获得 3 层护甲，抵挡普通伤害。", "plate", 32, "armor", 3),
		makeBasicTalent("bulkLife", "life", "补给背包", "生命上限和当前生命 +20，再补 1 层护甲。", "aegis", 34, "maxHP", 20)
	], sx = buildSlots.flatMap((i, e) => Rp[i].map((t, n) => ({
		key: "route_" + i + n,
		path: i,
		name: t.title,
		icon: t.icon,
		effect: t.detail,
		art: e === 0 ? n === 0 ? 2 : 1 : [
			2,
			6,
			12,
			15,
			20,
			25,
			30
		][e] + n,
		branch: n + 1
	}))), Lp = [
		...z_,
		...N_,
		...Q2,
		...sx,
		...ex(buildSlots)
	], talentByKey = Object.fromEntries(Lp.map((i) => [i.key, i])), emptyBuildLevels = () => ({
		gun: 0,
		troop: 0,
		mech: 0,
		pet: 0,
		side: 0,
		support: 0,
		life: 0
	}), rx = () => ({
		gun: "rifle",
		troop: "gunner",
		ammo: "fire",
		side: "orbit",
		suit: "plate",
		pet: "dragon"
	});
	var O_ = () => ({
		rounds: 0,
		life: 0,
		force: 0,
		armor: 0,
		charge: 0
	}), jf = () => ({ base: O_() }), H_ = [
		1,
		3,
		6,
		10,
		15,
		33,
		56,
		88
	], Bp = (i) => i < 88 ? H_.findIndex((e) => i < e) : Math.floor((Math.sqrt(1 + 8 * (i - 52)) - 1) / 2);
	function Co(i, e, t, n, s = false) {
		let r = buildSlots.filter((c) => !n.includes(c)), a = r.map((c) => {
			let l = t.reduce((f, u, d) => f + (u === c ? .35 + .65 * (d + 1) / t.length : 0), 0), h = (c === "gun" ? 1.42 : c === "troop" || c === "life" ? 1.06 : .72) + .74 * Math.sqrt(Math.min(45, e[c])) + 1.05 * l;
			return {
				k: c,
				w: s ? 1 : h
			};
		}), o = i() * a.reduce((c, l) => c + l.w, 0);
		for (let c of a) if (o -= c.w, o <= 0) return c.k;
		return r[0];
	}
	function Fp(i) {
		let e = buildSlots.filter((t) => i[t] > 0);
		return e.length === 1 && i[e[0]] >= 4 ? e[0] : undefined;
	}
	function V_(i) {
		return i.branch || i.key === "flankLine" ? 1 : i.basic ? i.stat === "force" || i.stat === "maxHP" ? 1 / 0 : 3 : i.tiers ? 3 : i.chapter !== undefined ? 1 / 0 : [
			"fang",
			"feast",
			"brood",
			"relay",
			"anchor",
			"sunder",
			"arcdisc",
			"tundra",
			"whistle",
			"mirror",
			"mark",
			"medevac",
			"forge",
			"blackout",
			"riposte",
			"courage",
			"impact",
			"watch",
			"ram",
			"laststand",
			"brake",
			"boost"
		].includes(i.key) ? 1 : i.key === "rind" ? 4 : 3;
	}
	var ix = new Set([
		"focus",
		"pierce",
		"oath",
		"rally",
		"banner",
		"rescue",
		"pulse",
		"aegis",
		"nest",
		"bond",
		"twin",
		"cycle",
		"heavy",
		"wing",
		"boost",
		"resupply",
		"heart",
		"patch",
		"renew",
		"rind"
	]);
	function ax(i, e, t, n, s = [], r = [], a = [], o = false, c = {}, l) {
		let h = seededRng(i ^ Math.imul(e, 39217) ^ Math.imul(n, 193331)), f = xa.some((w) => w.at === e) && !n, u = (w) => w === "gun" || w === "life" || (w === "troop" && l ? l.soldiers > 0 : t[w] > 0), d = buildSlots.slice().sort((w, A) => m(A) - m(w));
		function m(w) {
			return (l?.lastPick === w ? 5 : 0) + Math.sqrt(t[w]) + a.slice(-9).reduce((A, T, M) => A + (T === w ? 1 + M * .26 : 0), 0);
		}
		let g = (w) => {
			let A = w.path;
			return w.branch || s.includes(w.key) || (c[w.key] || 0) >= V_(w) || (w.since || 0) > e ? false : w.key === "flankLine" ? !!l && l.soldiers >= 2 : w.key === "refuel" ? !!l?.casts || t.support > 0 : !u(A) && !w.entry ? false : w.basic ? !(w.stat === "reach" && l && l.engagement >= bossCountCap(l) || w.stat === "rate" && l?.rules === 790 && l.rate > statCapFor(l, "rate") - 5 || w.stat && l && w.stat !== "men" && (w.stat === "hp" ? l.hp >= l.maxHP : l[w.stat] >= statCapFor(l, w.stat)) || w.item && l?.rank(w.item) && e < 3) : e === 1 || e === 2 && (!ix.has(w.key) || !t[A]) || w.key === "fang" && l && !l.rank("ice") && !l.rank("warden") && !l.skill("tundra") && !l.skill("cryo") && l.load.gun !== "glacier" || c.oath >= 3 && ["bastion", "laststand"].includes(w.key) ? false : e > 3 || ix.has(w.key) || !!w.tiers;
		}, x = Lp.filter(g), p = [], y = new Set(), v = (w) => {
			p.push(w);
			w.chapter !== undefined && y.add(w.chapter);
		}, b = d.find((w) => u(w) && t[w] && x.some((A) => A.path === w)), _ = l && d.find((w) => u(w) && t[w] >= 11 && !l.forms[w] && (w === b || e % 4 === 0 && !r.includes("route_" + w + "0")) && !r.slice(-6).includes("route_" + w + "0"));
		if (e >= 3 && !n && !f && _) for (let w of sx) w.path === _ && v(w);
		let S = Lp.filter((w) => w.tiers).filter((w) => c[w.key] > 0 && c[w.key] < 3 && x.includes(w)).sort((w, A) => r.indexOf(w.key) - r.indexOf(A.key)).find((w) => r.length - r.indexOf(w.key) > 4);
		for (; p.length < 3;) {
			let w = buildSlots.filter((q) => !p.some((U) => U.path === q) && x.some((U) => U.path === q));
			if (!w.length) throw Error("No distinct reward left");
			let A = (q) => q && w.includes(q) ? q : undefined, T = e >= 3, M = w.filter((q) => u(q) && t[q] > 0), k;
			if (p.length || (k = A(b)), !k && p.length === 2 && p[0].branch && (k = A(b)), !k && e === 2 && !n && p.length === 2 && l?.casts && x.some((q) => q.key === "refuel") && (k = A("support")), !k && S && !f && (k = A(S.path)), !k && o && p.length === 2 && h() < .82 && (k = A("life")), !k && e === 2 && !n && u("troop") && t.troop && (k = A("troop")), !k && e <= 2 && p.length === 1) {
				let q = w.filter((U) => !u(U) && U !== "troop");
				q.length && (k = q[Math.floor(h() * q.length)]);
			}
			if (!k && T && p.length < 2 && M.length && h() < .82) {
				let q = buildSlots.filter((U) => !M.includes(U));
				k = Co(h, t, a, q);
			}
			if (!k) {
				let q = w.filter((J) => x.some((ie) => ie.path === J && !r.includes(ie.key))), U = T && p.length === 2 && q.length && h() < .68 ? q : w;
				k = Co(h, t, a, buildSlots.filter((J) => !U.includes(J)), e <= 2 || h() < .64);
			}
			let I = x.filter((q) => q.path === k), B = I.filter((q) => q.chapter === undefined || !y.has(q.chapter)), D = B.length ? B : I, L = D.filter((q) => !r.includes(q.key)), F = f && !p.length ? D.find((q) => q.since === e) : undefined;
			if (!F && S && D.includes(S) && (F = S), !F && e === 2 && !n && l?.casts && k === "support" && (F = D.find((q) => q.key === "refuel")), !F && !n && e >= 2 && e <= 5 && k === "troop" && !c.oath && (F = D.find((q) => q.key === "oath")), !F) {
				let q = L.length ? L : D, U = e === 1 || !u(k) || e === 2 && h() < .65 || e <= 5 && h() < .28, J = q.filter((fe) => !!fe.basic === U), ie = J.length ? J : q;
				F = L.length ? ie[Math.floor(h() * ie.length)] : ie.slice().sort((fe, ce) => r.indexOf(fe.key) - r.indexOf(ce.key))[0];
			}
			v(F);
		}
		e === 5 && !n && l && l.soldiers >= 2 && !c.flankLine && !p.some((w) => w.key === "flankLine") && (p[2] = talentByKey.flankLine);
		for (let { key: w } of p) {
			let A = r.indexOf(w);
			A >= 0 && r.splice(A, 1);
			r.push(w);
		}
		return p.map((w) => w.key);
	}
	function ox(i) {
		let t = i.round === 1 ? Math.min(i.passed, 16) * 3 + i.defense.rewards + (i.clearedRound ? 16 : 0) : Math.floor(i.passed / 10) + i.defense.rewards + (i.clearedRound ? 8 : 0);
		return Math.max(t, i.t >= 3 ? 1 : 0);
	}
	function Po(i) {
		let e = i - 1;
		return 1 + 1.82 * e + .365 * e * e + .037 * e * e * e;
	}
	function nc(i) {
		let e = i - 1;
		return (i % 20 === 9 ? 240 : 0) + e % 10 * 6 + (Math.floor(e / 10) + e) % 6 + Math.min(3, Math.floor(e / 5)) * 60;
	}
	var G_ = [
		"陨火落点",
		"山谷横风",
		"穿云箭雨",
		"雷轨交错",
		"冰面滑移",
		"逆向磁暴",
		"蜂群俯冲",
		"熔岩潮汐",
		"裂隙折返",
		"碎星追猎",
		"交替脉冲",
		"星门回响"
	];
	function Up(i, e, t) {
		if (e < 6) return;
		let n = seededRng(t ^ Math.imul(21787, e)), s = [], r = 0, a = 0, o = Math.min(12, 3 + Math.max(0, Math.floor((e - 7) / 2)));
		for (let c = e >= 9 ? 1 : 0; c < i.gates.length - 1; c++) {
			let l = i.gates[c].time, h = i.gates[c + 1].time - l, f = l + .31 + n() * .34;
			if (f < r || i.incidents.some((x) => x.time - 3 < f && x.end + 3 > f) || i.lockStops?.includes(l)) continue;
			let d = a === 0 ? e === 6 ? 0 : e === 7 ? 1 : e === 8 ? 2 : o - 1 : a < 3 ? (e + a) % 3 : Math.floor(n() * o), m = n() < .5 ? -1 : 1, g = h < 8 ? 1 : e < 9 ? 2 : e >= 18 && c % 2 === 0 ? 3 : 2;
			s.push({
				time: f,
				kind: d,
				flip: m,
				beats: g
			});
			r = f + 12 + n() * 5;
			a++;
		}
		i.fronts = s;
		i.raids = i.raids.filter((c) => s.every((l) => c < l.time - 2 || c > l.time + l.beats * 1.75 + .45));
	}
	function lx(i, e, t, n, s = 1, r = 0) {
		let a = r % 2 ? -e : e, o = clamp(t, -4.65, 4.65), c = [o], l = 1.54, h = 0, f = 0;
		switch (i) {
			case 0:
				n >= 7 && c.push(o > 0 ? -3.67 : 3.67);
				break;
			case 1:
				h = a;
				c = [a * 4.27, 0];
				l = 1.43;
				break;
			case 2:
				c = r % 2 ? [-2.87, 2.87] : [
					-4.47,
					0,
					4.47
				];
				l = 1.29;
				break;
			case 3:
				c = [
					a * 5.05,
					a * 1.61,
					-a * 1.61
				];
				l = 1.42;
				break;
			case 4:
				h = -a;
				c = [a * .57, -4.38 * a];
				l = 1.64;
				break;
			case 5:
				h = a;
				c = [a * 2.51, -a * 3.36];
				l = 1.93;
				break;
			case 6:
				f = .46;
				c = [o];
				l = 2.32;
				break;
			case 7:
				c = [a * 4.43, a * .54];
				l = 2.06;
				break;
			case 8:
				c = r === 1 ? [o] : [a * 3.25, -a * 2.26];
				l = 1.78;
				break;
			case 9:
				f = .57;
				c = [o];
				l = 2.16;
				break;
			case 10:
				c = r % 2 ? [0] : [-4.13, 4.13];
				l = r % 2 ? 2.69 : 2.29;
				break;
			case 11:
				c = [
					a * 3.79,
					0,
					-a * 3.79
				];
				l = 1.14;
				break;
		}
		let u = (h ? 1.91 : f ? 1.82 : 1.61) - Math.min(.18, (n - 6) * .012), d = bestLaneSpot(c, l, t), m = {
			weather: i,
			wind: h,
			tracking: f,
			style: i === 0 || i === 9 ? 0 : i === 2 || i === 6 ? 1 : i === 3 ? 8 : i === 7 ? 4 : 2,
			spots: c,
			safe: d,
			radius: l,
			heavy: true,
			time: u,
			ttl: u,
			power: 5,
			label: G_[i],
			step: r + 1,
			total: s
		};
		return r + 1 < s && (m.next = lx(i >= 8 && (n + r) % 2 === 0 ? (i + 3) % 8 : i, e, d, n, s, r + 1)), m;
	}
	function Yf(i, e) {
		let t = i.warning = lx(e.kind, e.flip, i.x, i.round, e.beats);
		i.hazards.length = 0;
		i.fx("alarm", i.x, 0, 1, 1, 16748601, t.label);
	}
	function cx(i) {
		let e = i.warning;
		if (!e?.wind) return;
		let t = 1 - e.ttl / e.time;
		if (t < .23 || t > .78) return;
		let n = Math.sin((t - .23) * Math.PI / .55), s = e.weather === 5 && t > .51 ? -1 : 1;
		i.steer.target = clamp(i.steer.target + e.wind * s * n * (e.weather === 4 ? 3.45 : 4.8) * simStep, -5.65, 5.65);
	}
