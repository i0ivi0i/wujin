	/* ===== 模块 gpu/03-game-data-sim.js：游戏数据表、Boss/门/敌人模拟 ===== */
	var clamp = (clamp2, clamp3, clamp4) => Math.max(clamp3, Math.min(clamp4, clamp2)), lerp = (lerp2, lerp3, lerp4) => lerp2 + (lerp3 - lerp2) * lerp4, dampLerp = (dampLerp2, dampLerp3, dampLerp4, dampLerp5) => lerp(dampLerp2, dampLerp3, 1 - Math.exp(-dampLerp4 * dampLerp5)), pickRandom = (randomItems, callback) => randomItems[Math.min(randomItems.length - 1, Math.floor(callback() * randomItems.length))];
	function seededRng(seededRng2) {
		let seededRngComputedValue2 = seededRng2 >>> 0;
		return () => {
			seededRngComputedValue2 = seededRngComputedValue2 + 1831565813 >>> 0;
			let seededRngComputedValue = Math.imul(seededRngComputedValue2 ^ seededRngComputedValue2 >>> 15, 1 | seededRngComputedValue2);
			return seededRngComputedValue ^= seededRngComputedValue + Math.imul(seededRngComputedValue ^ seededRngComputedValue >>> 7, 61 | seededRngComputedValue), ((seededRngComputedValue ^ seededRngComputedValue >>> 14) >>> 0) / 4294967296;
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
	}, dataObject33 = {
		gun: "主武器",
		troop: "士兵",
		ammo: "子弹",
		side: "副武器",
		suit: "装甲",
		pet: "召唤物"
	}, dataObject34 = {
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
	}, slotCatalog = Object.fromEntries(slotKeys.map((slotKey) => [slotKey, dataObject34[slotKey].map(([sourceItems, sourceItems2, sourceItems3, sourceItems4, sourceItems5], index) => ({
		id: sourceItems,
		name: sourceItems2,
		note: sourceItems3,
		tag: sourceItems4,
		unlock: sourceItems5,
		slot: slotKey,
		index: index
	}))])), items70 = slotKeys.flatMap((slotKey) => slotCatalog[slotKey]), moduleById = Object.fromEntries(items70.map((item) => [item.id, item])), handler39 = () => ({
		gun: "rifle",
		troop: "",
		ammo: "",
		side: "",
		suit: "",
		pet: ""
	}), makeEffect = (effect, effect2, effect3) => ({
		field: effect,
		op: effect2,
		n: effect3
	}), constantValue33 = 24, constantValue34 = 6, dataObject35 = {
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
	}, handler40 = (textValue13) => "slot" in textValue13 ? tagInfo[textValue13.tag][1] : isPenaltyEffect(textValue13) ? "#fe4b40" : textValue13.op === "×" ? "#22f5ac" : "#3bd6ff", isPenaltyEffect = (penaltyEffect) => "op" in penaltyEffect && (penaltyEffect.op === "−" || penaltyEffect.op === "÷"), handler41 = (textValue13) => "op" in textValue13 && isPenaltyEffect(textValue13) ? makeEffect(textValue13.field, textValue13.op === "÷" ? "×" : "+", textValue13.n) : textValue13, handler42 = (textValue13) => "slot" in textValue13 ? textValue13.name : textValue13.op + textValue13.n + ([
		"force",
		"rate",
		"squadPower"
	].includes(textValue13.field) && (textValue13.op === "+" || textValue13.op === "−") ? "%" : ""), handler43 = (textValue13) => "slot" in textValue13 ? dataObject33[textValue13.slot] + " · " + textValue13.note : dataObject35[textValue13.field] + " " + handler42(textValue13), statCaps = {
		men: constantValue33,
		rounds: constantValue34,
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
	function clampedHelper3(numericValue22, entry, timeValue = statCaps[entry.field]) {
		let chosenValue = entry.op === "+" ? numericValue22 + entry.n : entry.op === "−" ? numericValue22 - entry.n : entry.op === "×" ? numericValue22 * entry.n : Math.ceil(numericValue22 / entry.n);
		return clamp(chosenValue, entry.field === "force" || entry.field === "rate" || entry.field === "squadPower" ? 50 : entry.field === "rounds" || entry.field === "squadRounds" ? 1 : 0, timeValue);
	}
	var dataObject36 = {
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
	}, items71 = [
		...Object.keys(weaponAudioProfiles),
		"disk",
		"plasma"
	], items72 = Object.fromEntries(items71.map((item, index) => [item, index])), dataObject37 = {
		fire: 16741681,
		ice: 6614015,
		spark: 13081087,
		split: 12451650,
		through: 4325336,
		core: 16732556
	};
	var handler44 = (index) => {
		let fallbackValue = dataObject37[index] || 13213951, meshBuilder = new MeshBuilder(), index2 = moduleById[index].index, chosenValue = index2 === 3 ? 4 : index2 === 0 ? 3 : index2 === 2 ? 2 : 1;
		for (let numericValue22 = 0; numericValue22 < chosenValue; numericValue22++) {
			let product6 = (numericValue22 - (chosenValue - 1) / 2) * .43, product7 = -Math.abs(product6) * .58;
			meshBuilder.tube([
				product6,
				product7,
				0
			], .187, .58, constantValue19, [
				0,
				0,
				0
			], .187, 12).tube([
				product6,
				product7 + .16,
				0
			], .172, .35, fallbackValue, [
				0,
				0,
				0
			], .17, 12, 1.45).tube([
				product6,
				product7 + .42,
				0
			], .168, .24, fallbackValue, [
				0,
				0,
				0
			], index2 === 4 ? .17 : .047, 7, 1.83).tube([
				product6,
				product7 + .57,
				0
			], index2 === 4 ? .17 : .046, .091, constantValue21, [
				0,
				0,
				0
			], .011, 7, 1.68).tube([
				product6,
				product7 - .29,
				0
			], .202, .086, constantValue20).tube([
				product6,
				product7 - .226,
				0
			], .196, .047, fallbackValue, [
				0,
				0,
				0
			], .196, 12, 2.31);
			for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
				let ratio = Math.PI * numericValue22 / 3, product3 = .178 * Math.cos(ratio), product5 = .178 * Math.sin(ratio);
				meshBuilder.box([
					product6 + product5,
					product7 - .062,
					product3
				], [
					.071,
					.246,
					.041
				], numericValue22 % 2 ? fallbackValue : constantValue18, .15, [
					0,
					ratio,
					0
				], 1.33);
			}
		}
		for (let numericValue22 = 0; numericValue22 < (index2 === 1 ? 2 : index2 === 4 ? 3 : index2 === 5 ? 4 : 0); numericValue22++) meshBuilder.hoop([
			0,
			-.25 + .165 * numericValue22,
			0
		], .37 + .043 * Math.sin(numericValue22), .021, fallbackValue, [
			ratio2,
			.31,
			.16 + .05 * numericValue22
		], 2.18, 42);
		return meshBuilder.done();
	}, handler45 = () => new threeNamespace26({
		depthTest: false,
		depthWrite: false,
		uniforms: {
			t: { value: 0 },
			tint: { value: new threeNamespace20(4443135) },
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
	}), GameClass35 = class {
		constructor(entry, timeValue, count) {
			this.field = entry;
			this.didDraw = timeValue;
			this.fail = count;
			this.scene = new threeNamespace30();
			this.cam = new threeNamespace46(-2, 2, 1, -1, .05, 55);
			this.spindle = new threeNamespace28();
			this.hub = new threeNamespace28();
			this.plate = handler45();
			this.lit = shaderMaterialHelper2().clone();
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
			this.size = new threeNamespace13();
			this.uid = "";
			this.draw = () => {
				if (this.uid) try {
					let timestamp2 = performance.now(), drawProduct = (timestamp2 - this.first) * .001, drawComputedValue = Math.min(.05, (timestamp2 - this.prev) * .001);
					this.prev = timestamp2;
					let rotating = this.rotating, drawChosenValue = rotating && this.dragAt === -1 ? .335 * Math.sin(drawProduct * .835) : 0;
					this.angle += (this.goal + drawChosenValue - this.angle) * (1 - Math.exp(-drawComputedValue * 24));
					this.spindle.rotation.y = this.angle;
					this.plate.uniforms.t.value = drawProduct;
					this.lit.uniforms.phase.value = drawProduct;
					for (let motor of this.motors) motor(drawProduct);
					this.field.renderer.render(this.scene, this.cam);
					this.serial && (this.didDraw(this.serial), this.serial = 0);
					(rotating || Math.abs(this.goal - this.angle) > .002) && (this.timer = self.setTimeout(this.draw, 1e3 / 30));
				} catch {
					let serial = this.serial;
					this.stop();
					this.fail(serial);
				}
			};
			this.lit.uniforms.sunDir.value.set(-.6, .81, .89).normalize();
			this.lit.uniforms.sunTint.value.setHex(16773087);
			this.lit.uniforms.skyTint.value.setHex(7002111);
			for (let item of [
				"night",
				"bossHeat",
				"surge"
			]) this.lit.uniforms[item].value = 0;
			this.lit.uniforms.pulse.value.setScalar(0);
			let mesh = new threeNamespace24(new threeNamespace40(2, 2), this.plate);
			mesh.renderOrder = -8;
			mesh.frustumCulled = false;
			this.scene.add(mesh, this.spindle);
			this.spindle.add(this.hub);
			this.cam.position.set(0, 1.82, 8.2);
			this.cam.lookAt(0, 0, 0);
		}
		part(part, part2 = 0, part3 = 0, part4 = 0, part5 = 0, part6 = 0, part7 = 0, part8 = 1) {
			let partFallbackValue = this.field.batch.bins.get(part)?.mesh.geometry || this.crystals.get(part);
			if (!partFallbackValue) throw new Error("Unlisted model " + part);
			let mesh = new threeNamespace24(partFallbackValue, this.lit);
			return mesh.position.set(part2, part3, part4), mesh.rotation.set(part6, part5, part7, "YXZ"), mesh.scale.setScalar(part8), this.hub.add(mesh), mesh;
		}
		populate(populate) {
			let moduleById2 = moduleById[populate], slot = moduleById2.slot;
			if (this.hub.clear(), this.hub.position.set(0, 0, 0), this.hub.rotation.set(0, 0, 0), this.spindle.rotation.set(0, 0, 0), this.spindle.position.setScalar(0), this.motors.length = 0, this.pose = 2.54, this.plate.uniforms.tint.value.set(moduleById2.tag === "none" ? "#46dcff" : tagInfo[moduleById2.tag][1]), slot === "troop" || slot === "suit") {
				let populateChosenValue = slot === "troop" ? moduleById2.index + 1 : 0;
				this.part("suit" + populateChosenValue, 0, .635);
				this.part("leader" + populateChosenValue, 0, 1.426, -.054, 0, -.067);
				let partResult = this.part("scarf", -.035, 1.177, .127, 0, -.13, 0, .73);
				this.motors.push((populate) => {
					partResult.rotation.y = .132 * Math.sin(populate * 3.28);
				});
				slot === "suit" && this.part(populate, 0, .635);
				slot === "troop" && this.part([
					"scatter",
					"rail",
					"rifle",
					"arc",
					"gatling"
				][moduleById2.index], .412, 1.03, -.23, -.06, .068, -.053, .86);
				for (let populateItem of [-1, 1]) this.part("thigh", populateItem * .167, .642, populateItem * .068, 0, -.08 * populateItem), this.part("foot", populateItem * .176, .344, populateItem * .091, -populateItem * .17);
			} else {
				slot === "ammo" && !this.crystals.has(populate) && this.crystals.set(populate, handler44(populate));
				this.part(populate);
				slot === "gun" && (this.pose = -1.892, this.hub.rotation.x = .119);
				slot === "ammo" && (this.pose = -.46);
				slot === "side" && (this.pose = -2.141);
				populate === "dragon" && (this.pose = 2.69);
				for (let populateItem2 of [-1, 1]) {
					if (populate === "wolf") for (let populateItem of [-.342, .327]) this.part("wolfLeg", populateItem2 * .264, .676, populateItem, 0, populateItem2 * populateItem * .29);
					if ((populate === "warden" || populate === "titan") && this.part(populate + "Leg", .324 * populateItem2, .908, 0, 0, populateItem2 * .077), populate === "dragon") {
						let partResult = this.part(populateItem2 === 1 ? "wing" : "wingL", .086 * populateItem2, .076);
						this.motors.push((populate) => partResult.rotation.z = populateItem2 * (Math.sin(populate * 2.51) * .21 - .08));
					}
					if (populate === "chopper" || populate === "wisp") {
						let partResult = this.part("rotor", populateItem2 * .958, .23, 0, 0, 0, 0, .639);
						this.motors.push((populate) => partResult.rotation.y = populate * 9.5 * populateItem2);
					}
				}
			}
			let setFromObjectResult = new threeNamespace17().setFromObject(this.hub, true);
			setFromObjectResult.getSize(this.size);
			this.hub.position.copy(setFromObjectResult.getCenter(new threeNamespace13())).negate();
			this.goal = this.angle = this.pose;
		}
		start(start) {
			if (!start.id) {
				this.stop();
				return;
			}
			clearTimeout(this.timer);
			try {
				this.uid !== start.id && (this.populate(start.id), this.dragAt = -1, this.first = this.prev = performance.now());
				this.uid = start.id;
				this.serial = start.seq;
				this.rotating = start.animate;
				let startRatio = start.w / start.h, size = this.size, startComputedValue = Math.hypot(size.x, size.z), startComputedValue2 = Math.max((size.y + .227 * startComputedValue) * 1.146, startComputedValue * 1.138 / startRatio);
				this.plate.uniforms.ratio.value = startRatio;
				this.cam.left = -startComputedValue2 * startRatio * .5;
				this.cam.right = -this.cam.left;
				this.cam.bottom = -startComputedValue2 * .5;
				this.cam.top = startComputedValue2 * .5;
				this.cam.updateProjectionMatrix();
				this.field.renderer.setDrawingBufferSize(start.w, start.h, 1);
				this.draw();
			} catch {
				this.stop();
				this.fail(start.seq);
			}
		}
		turn(turn) {
			this.uid && (this.goal += turn, this.dragAt = performance.now(), this.rotating || (clearTimeout(this.timer), this.draw()));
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
	var items73 = [
		"最左",
		"左内",
		"中路",
		"右内",
		"最右"
	], items74 = [
		-4.37,
		-2.26,
		0,
		2.26,
		4.37
	], textValue14 = "ABCDElbhdrvwxyz", items75 = [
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
	], handler46 = (index) => textValue14.indexOf(index);
	function chosenHelper47(textValue13) {
		return textValue13 === "H" ? 2 : textValue13 === "L" ? 0 : textValue13 === "R" ? 4 : handler46(textValue13) % 5;
	}
	function totalHelper10(textValue13) {
		if (textValue13 === "T") return "引开追踪";
		if (textValue13 === "O") return "两边择一";
		if (textValue13 === "I") return "穿双缝";
		let entry = handler46(textValue13);
		return items73[chosenHelper47(textValue13)] + (entry < 0 || entry >= 5 && entry < 10 ? "蓄盾" : entry >= 10 ? "接星再撤" : "");
	}
	var localValue17 = new Set([...bossCatalog, ...extraBosses].flatMap((item) => [item.road, item.final]).map((item) => item.replace(/H/g, "h").replace(/L/g, "l").replace(/R/g, "r")));
	function chosenHelper48(numericValue22) {
		return localValue17.has(numericValue22) ? numericValue22 + "T" : numericValue22;
	}
	function bestLaneSpot(bestLaneSpot2, bestLaneSpot3, bestLaneSpot4) {
		let bestLaneSpotConstantValue = 0, bestLaneSpotRatio = 1 / 0, sortResult = bestLaneSpot2.slice().sort((leftItem, rightItem) => leftItem - rightItem), bestLaneSpotComputedValue = -5.65;
		for (let bestLaneSpotConstantValue = 0; bestLaneSpotConstantValue <= sortResult.length; bestLaneSpotConstantValue++) {
			let bestLaneSpotChosenValue = bestLaneSpotConstantValue === sortResult.length ? 5.65 : sortResult[bestLaneSpotConstantValue] - bestLaneSpot3;
			if (bestLaneSpotChosenValue - bestLaneSpotComputedValue > .75) {
				let clampedValue = clamp(bestLaneSpot4, bestLaneSpotComputedValue + Math.min(1.2, (bestLaneSpotChosenValue - bestLaneSpotComputedValue) / 2), bestLaneSpotChosenValue - Math.min(1.2, (bestLaneSpotChosenValue - bestLaneSpotComputedValue) / 2)), bestLaneSpotDifference = Math.abs(bestLaneSpot4 - clampedValue) + Math.abs(clampedValue) * .12 - Math.min(3, bestLaneSpotChosenValue - bestLaneSpotComputedValue) * .28;
				bestLaneSpotDifference < bestLaneSpotRatio && (bestLaneSpotConstantValue = clampedValue, bestLaneSpotRatio = bestLaneSpotDifference);
			}
			bestLaneSpotComputedValue = Math.max(bestLaneSpotComputedValue, sortResult[bestLaneSpotConstantValue] + bestLaneSpot3);
		}
		return bestLaneSpotConstantValue;
	}
	function dataObjectHelper15(index, entry, timeValue) {
		let items68 = [clamp(index, -5.25, 5.25)], constantValue17 = 1.75;
		return {
			spots: items68,
			radius: constantValue17,
			safe: bestLaneSpot(items68, constantValue17, index),
			power: entry,
			ttl: timeValue,
			time: timeValue
		};
	}
	function fallbackHelper7(index) {
		return index.star !== undefined && !index.touched && index.ttl > .78;
	}
	function dataObjectHelper16(index, entry, timeValue, count, state, radius) {
		return {
			style: index,
			spots: entry,
			radius: timeValue,
			ttl: count,
			time: count,
			heavy: true,
			power: 7,
			fatal: radius,
			safe: bestLaneSpot(entry, timeValue, state)
		};
	}
	function colorValueHelper(index, numericValue22, timeValue, count) {
		let clampedValue = clamp(timeValue, -4.32, 4.32), chosenValue = clampedValue < 0 ? -1 : 1, chosenValue2 = numericValue22 % 2 ? 1 : -1, handler37 = (lengthValue, height) => dataObjectHelper16(index, lengthValue, height, count ? 1.57 : numericValue22 === 0 ? 2.15 : 1.68, timeValue, false), colorValue;
		switch (index) {
			case 0:
				colorValue = handler37(numericValue22 % 2 ? [clampedValue, -chosenValue * 3.76] : [clampedValue], 1.94);
				break;
			case 1:
				colorValue = handler37([chosenValue * 4.23, chosenValue * .74], 1.65);
				colorValue.next = handler37([-chosenValue * 4.23, -chosenValue * .74], 1.65);
				break;
			case 2:
				colorValue = handler37([-4 * chosenValue2, 0], 1.64);
				(count || numericValue22 % 2) && (colorValue.next = handler37([0, 4 * chosenValue2], 1.64));
				break;
			case 3:
				colorValue = numericValue22 % 2 ? handler37([-3.1, 3.1], 2.09) : handler37([0], 2.66);
				break;
			case 4: {
				let computedValue = Math.max(1.94, Math.abs(clampedValue));
				colorValue = handler37([-computedValue, computedValue], 1.46);
				(count || numericValue22 % 2) && (colorValue.next = handler37([0], 1.46));
				break;
			}
			default: colorValue = handler37([
				-4,
				0,
				4
			], 1.16);
		}
		return colorValue.next && (colorValue.step = 1, colorValue.total = 2, colorValue.next.step = 2, colorValue.next.total = 2, colorValue.next.ttl = colorValue.next.time = 1.45, colorValue.next.safe = bestLaneSpot(colorValue.next.spots, colorValue.next.radius, colorValue.safe)), colorValue;
	}
	function uCoordHelper(textValue13, entry, timeValue, count, state, radius) {
		let alphaValue = handler46(textValue13), options = chosenHelper47(textValue13), fallbackValue = alphaValue >= 5 && alphaValue < 10 || textValue13 === "H" || textValue13 === "L" || textValue13 === "R", conditionFlag2 = alphaValue >= 10, chosenValue = count && state ? 3.35 : conditionFlag2 ? 2.68 : count ? radius ? 1.96 : 2.18 : fallbackValue || textValue13 === "T" ? 2.08 : 1.56, handler37 = (distance, measure) => dataObjectHelper16(entry, distance, measure, chosenValue, timeValue, state), uCoord;
		if (textValue13 === "T") uCoord = handler37([clamp(timeValue, -4.45, 4.45)], 2.17), uCoord.tracking = count && state ? 1.25 : .54;
		else if (conditionFlag2) uCoord = handler37([items74[options]], 1.82), uCoord.star = items74[options], uCoord.safe = bestLaneSpot(uCoord.spots, uCoord.radius, uCoord.star);
		else if (textValue13 === "I") uCoord = handler37([
			-5.5,
			0,
			5.5
		], 1.61);
		else if (textValue13 === "O") uCoord = handler37([0], 2.76);
		else {
			let chosenValue = options < 2 ? -1 : 1, chosenValue2 = fallbackValue ? -.14 : 0;
			options === 2 ? uCoord = handler37([-3.66, 3.66], 2.32 + chosenValue2) : options === 1 || options === 3 ? uCoord = handler37([
				5.51 * chosenValue,
				-.98 * chosenValue,
				-4.65 * chosenValue
			], 1.99 + chosenValue2) : uCoord = handler37([.62 * chosenValue, -3.76 * chosenValue], 2.26 + chosenValue2);
			uCoord.safe = items74[options];
			fallbackValue && (uCoord.hold = state ? .58 : .38, uCoord.charge = 0);
		}
		return uCoord.label = totalHelper10(textValue13), uCoord;
	}
	function heightHelper(numericValue23, numericValue22, numericValue24, count, state = false) {
		let getBossResult = getBoss(numericValue23);
		if (!getBossResult.road) return colorValueHelper(getBossResult.motif, numericValue22, numericValue24, count);
		let chosenValue2 = numericValue23 === 6 ? numericValue24 >= 0 ? "B" : "D" : numericValue23 === 7 ? numericValue22 % 2 ? "O" : "C" : numericValue23 === 8 ? numericValue22 % 2 ? "EB" : "AD" : state ? getBossResult.final : getBossResult.road, localValue15 = chosenValue2.length, conditionFlag2 = numericValue23 < 9 + extraBosses.length, chosenValue3 = getBossResult.road.endsWith("T") ? getBossResult.road.slice(0, -1) : getBossResult.road, height, factor;
		for (let numericValue22 = 0; numericValue22 < localValue15; numericValue22++) {
			let item = chosenValue2[numericValue22], chosenValue = conditionFlag2 ? getBossResult.motif : item === "T" ? 6 : items75[handler46(chosenValue3[state ? chosenValue3.length - 1 - numericValue22 : numericValue22])], greenChannel = uCoordHelper(item, chosenValue, factor?.safe ?? numericValue24, numericValue22 === 0, state, count);
			numericValue23 < 9 && (greenChannel.time += numericValue23 === 6 ? .42 : .21, greenChannel.ttl = greenChannel.time);
			greenChannel.step = numericValue22 + 1;
			greenChannel.total = localValue15;
			factor ? factor.next = greenChannel : height = greenChannel;
			factor = greenChannel;
		}
		if (!conditionFlag2 && numericValue23 >= 45 && numericValue22 % 2 === 1 && localValue15 < 4 && !chosenValue2.includes("T")) {
			let uCoord = uCoordHelper("T", 6, height.safe, false, state, count);
			uCoord.next = height.next;
			height.next = uCoord;
			let constantValue17 = 1;
			for (let measure = height; measure; measure = measure.next) measure.step = constantValue17++, measure.total = localValue15 + 1;
		}
		return height;
	}
	function stateHelper2(items68, entry, timeValue, numericValue22) {
		let state, radius, fallbackValue = numericValue22 > 1 && numericValue22 % 4 === 3;
		for (let numericValue22 = 0; numericValue22 < items68.length; numericValue22++) {
			let item = items68[numericValue22], indexOfResult = textValue14.indexOf(item), chosenValue = fallbackValue && indexOfResult >= 0 ? textValue14[Math.floor(indexOfResult / 5) * 5 + 4 - indexOfResult % 5] : fallbackValue && item === "L" ? "R" : fallbackValue && item === "R" ? "L" : item, factor = uCoordHelper(chosenValue, numericValue22 === 0 ? timeValue : indexOfResult >= 0 ? items75[Math.max(0, indexOfResult)] : timeValue, radius?.safe ?? entry, numericValue22 === 0, false, true);
			factor.total = items68.length;
			factor.step = numericValue22 + 1;
			radius ? radius.next = factor : state = factor;
			radius = factor;
		}
		return state;
	}
	function timeHelper(index) {
		let time = index.time;
		for (let next = index.next; next; next = next.next) time += next.time;
		return time;
	}
	function helperFunction48(index, numericValue22, numericValue23) {
		if (index.tracking && (index.spots[0] = clamp(numericValue22, -4.45, 4.45), index.tracking = Math.max(0, index.tracking - numericValue23), index.tracking || (index.safe = bestLaneSpot(index.spots, index.radius, numericValue22), index.label = "已锁定")), index.star !== undefined && !index.touched && Math.abs(numericValue22 - index.star) <= .96 && (index.touched = true), index.hold) {
			let flagValue3 = true;
			for (let spot of index.spots) if (Math.abs(spot - numericValue22) < index.radius) {
				flagValue3 = false;
				break;
			}
			index.charge = flagValue3 ? Math.min(index.hold, (index.charge || 0) + numericValue23) : 0;
		}
	}
	var roadHalfWidth = 5.65, simStep = 1 / 120;
	var GameClass36 = class {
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
		command(command) {
			this.target = clamp(command, -roadHalfWidth, roadHalfWidth);
			this.dir = 0;
		}
		steer(steer) {
			this.dir !== steer && (steer === 0 && (this.target = clamp(this.x + this.v * .021, -roadHalfWidth, roadHalfWidth)), this.dir = steer, this.keyTime = 0);
		}
		stop() {
			this.dir = 0;
			this.target = this.x;
			this.v = 0;
			this.keyTime = 0;
		}
		step(step) {
			if (this.prev = this.x, this.dir) {
				this.keyTime += step;
				let lerpResult = lerp(15, 24, Math.min(1, this.keyTime / .16));
				this.target = clamp(this.x + this.dir * lerpResult * .042, -roadHalfWidth, roadHalfWidth);
			}
			let stepDifference = this.target - this.x, stepTotal = this.x + clamp(stepDifference, -1.68, 1.68);
			moveSquad(this, stepTotal, Math.abs(stepDifference) > .36 ? 50 : 39, step);
			Math.abs(this.x) > roadHalfWidth && (this.x = clamp(this.x, -roadHalfWidth, roadHalfWidth), this.v = 0);
			this.lean = this.bank;
			this.bank += (clamp(this.v / 27, -1, 1) - this.bank) * (1 - Math.exp(-18 * step));
		}
	};
	function dataObjectHelper17(numericValue22, entry, numericValue23) {
		return {
			x: entry,
			px: entry,
			z: 0,
			pz: 0,
			kick: 0,
			flash: 0,
			cool: .008 + numericValue22 % 7 * .028,
			born: numericValue23,
			seed: numericValue22 * .61803398875 % 1,
			yaw: 0,
			rise: numericValue23 > 0 ? .42 : 0
		};
	}
	function dataObjectHelper18(numericValue22, numericValue23, numericValue24, numericValue25, numericValue26 = -1) {
		if (!numericValue22) return {
			x: numericValue24,
			z: 0,
			row: 0
		};
		if (numericValue26 === 0) {
			let chosenValue = numericValue22 % 2 ? 1 : -1, computedValue = numericValue22 - 1 >> 1, remainder = computedValue % 6, computedValue2 = Math.floor(computedValue / 6), total2 = 1.03 + remainder * .625 + computedValue2 * 1.14, difference = 2.76 + remainder * .623 - computedValue2 * .19;
			return {
				x: numericValue24 * .115 + chosenValue * (total2 + .048 * numericValue25),
				z: difference,
				row: remainder
			};
		}
		let chosenValue = numericValue23 <= 5 ? numericValue23 - 1 : numericValue23 <= 9 ? 4 : numericValue23 <= 13 ? 5 : numericValue23 <= 19 ? 6 : 8, computedValue = Math.floor((numericValue22 - 1) / chosenValue), remainder = (numericValue22 - 1) % chosenValue, computedValue2 = Math.min(numericValue23 - 1 - computedValue * chosenValue, chosenValue), chosenValue2 = numericValue23 === 3 ? 2.54 : chosenValue <= 3 ? 1.24 : chosenValue < 6 ? 1.057 : chosenValue < 8 ? .991 : .952, clampedValue = clamp((Math.abs(numericValue24) - 2.39) / 2.88, 0, 1), product3 = chosenValue2 * (1 - .073 * clampedValue), difference = 5.85 - (chosenValue - 1) * product3 * .5, product5 = Math.sign(numericValue24) * Math.min(difference, Math.abs(numericValue24)), product6 = (remainder - (computedValue2 - 1) * .5) * product3, total2 = product5 + product6, total3 = 3.57 + Math.max(0, 1.6 - Math.abs(total2 - numericValue24)) * .17 + computedValue * .89 + Math.abs(numericValue25) * computedValue * .044;
		return {
			x: total2,
			z: total3,
			row: computedValue
		};
	}
	var items76 = Array.from({ length: 10 }, (index, numericValue22) => 1 - Math.exp(-simStep * (37 / (1 + numericValue22 * .28)))), difference = 1 - Math.exp(-11 * simStep), computedValue = Math.exp(-18 * simStep);
	function helperFunction49(index, numericValue22, timeValue, count, state, numericValue23, alphaValue = false, options = -1) {
		let colorValue = dataObjectHelper18(numericValue22, timeValue, count, state, options);
		index.px = index.x;
		index.pz = index.z;
		let chosenValue = alphaValue || numericValue22 === 0 ? 1 : numericValue23 === simStep ? items76[colorValue.row] : 1 - Math.exp(-numericValue23 * (37 / (1 + colorValue.row * .28)));
		index.x = lerp(index.x, colorValue.x, chosenValue);
		index.z = lerp(index.z, colorValue.z, alphaValue ? 1 : numericValue23 === simStep ? difference : 1 - Math.exp(-11 * numericValue23));
		alphaValue && (index.px = index.x, index.pz = index.z);
		index.flash = Math.max(0, index.flash - numericValue23);
		index.kick *= numericValue23 === simStep ? computedValue : Math.exp(-18 * numericValue23);
		index.rise = Math.max(0, index.rise - numericValue23);
	}
	var enemyRadius = .412, handler47 = (index) => index.rad * .69, enemyOuterRadius = (enemyOuterRadius2) => handler47(enemyOuterRadius2) + enemyRadius, handler48 = (index) => index.x + index.vx * (index.d / index.spd), GameClass37 = class {
		constructor() {
			this.zones = [];
			this.pool = [];
			this.target = 0;
		}
		add(numericValue22, numericValue23, numericValue24, state) {
			if (numericValue22 + numericValue23 < -roadHalfWidth || numericValue22 - numericValue23 > roadHalfWidth || numericValue24 < 0) return;
			let localValue15 = this.zones.length, fallbackValue = this.pool[localValue15] ?? (this.pool[localValue15] = {
				x: numericValue22,
				r: numericValue23,
				eta: numericValue24,
				kind: state
			});
			fallbackValue.x = numericValue22;
			fallbackValue.r = numericValue23;
			fallbackValue.eta = numericValue24;
			fallbackValue.kind = state;
			this.zones.push(fallbackValue);
		}
		scan(scan) {
			if (this.zones.length = 0, this.first = undefined, this.target = scan.x, scan.end || scan.clearedRound) return;
			let warning = scan.warning;
			if (warning) for (let spot of warning.spots) this.add(spot, warning.radius, warning.ttl, "zone");
			for (let hazard of scan.hazards) {
				if (hazard.spd <= 0) continue;
				let scanRatio = hazard.d / hazard.spd;
				scanRatio + Math.max(0, hazard.wait) <= 1.46 && this.add(handler48(hazard), enemyOuterRadius(hazard), scanRatio + Math.max(0, hazard.wait), "shot");
			}
			for (let enemy of scan.enemies) {
				if (enemy.kind === "node" || enemy.kind === "cache" || enemy.hp <= 0 || enemy.speed <= 0 || enemy.d <= 0) continue;
				let scanRatio = enemy.d / (enemy.speed * (enemy.cold > 0 ? .66 : 1));
				if (scanRatio > (enemy.kind === "block" ? 1.34 : .45)) continue;
				let scanTotal = enemy.x + enemy.dx * scanRatio;
				(enemy.kind === "block" || Math.abs(scan.x - scanTotal) < enemy.r + 1.09) && this.add(scanTotal, enemy.r + enemyRadius, scanRatio, enemy.kind === "block" ? "block" : "bot");
			}
			let count;
			for (let zone of this.zones) Math.abs(scan.x - zone.x) < zone.r && (!count || zone.eta < count.eta) && (count = zone);
			if (warning && fallbackHelper7(warning)) {
				this.target = warning.star;
				this.first = this.zones[0];
				return;
			}
			if (warning && warning.safe !== undefined && !warning.tracking) {
				let foundItem = this.zones.find((zone) => zone.kind === "zone" && Math.abs(scan.x - zone.x) < zone.r);
				if (foundItem) {
					this.first = foundItem;
					this.target = warning.safe;
					return;
				}
			}
			if (warning?.tracking && count?.kind === "zone" || (this.first = count, !count)) return;
			let scanRatio = 1 / 0;
			for (let zone of this.zones) for (let scanComputedValue2 = -1; scanComputedValue2 <= 1; scanComputedValue2 += 2) {
				let scanComputedValue = Math.max(-roadHalfWidth, Math.min(roadHalfWidth, zone.x + scanComputedValue2 * (zone.r + .38))), scanFlagValue = false;
				for (let zone of this.zones) if ((zone.kind === "zone" || zone.eta <= count.eta + .48) && Math.abs(scanComputedValue - zone.x) < zone.r + .07) {
					scanFlagValue = true;
					break;
				}
				if (scanFlagValue) continue;
				let scanTotal = Math.abs(scanComputedValue - scan.x) + Math.abs(scanComputedValue) * .061;
				scanTotal < scanRatio && (scanRatio = scanTotal, this.target = scanComputedValue);
			}
		}
	};
	var items77 = [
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
	], items78 = [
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
	], items79 = [
		"轮刃",
		"焰弹",
		"蜂机",
		"冰棱"
	], items80 = [
		16760648,
		16738364,
		15438591,
		6811647
	], handler49 = (index) => items78[index];
	function chosenHelper49(numericValue22) {
		return numericValue22 === 1 ? 2 : 3;
	}
	function dataObjectHelper19(numericValue22, numericValue23, numericValue24) {
		let item = items77[numericValue22], state = chosenHelper49(numericValue23), computedValue = Math.floor(numericValue24 / state), remainder = numericValue24 % state, remainder2 = (numericValue23 - 1 + computedValue * 2) % item.length, item2 = item[remainder2], item3 = item[(remainder2 + 1 + (Math.floor((numericValue23 - 1) / 5) + computedValue) % 4) % item.length], chosenValue = remainder === 0 ? numericValue22 : remainder === 1 ? item2 : item3, chosenValue2 = remainder === 0 ? item2 : remainder === 1 && state === 3 ? item3 : -1, remainder3 = (numericValue22 * 3 + numericValue23 + computedValue + remainder) % 4;
		return {
			id: chosenValue,
			step: remainder,
			total: state,
			next: chosenValue2,
			wing: remainder3,
			mod: (numericValue23 - 1 + computedValue + numericValue22) % 4
		};
	}
	function dataObjectHelper20(numericValue22, numericValue23, numericValue24) {
		let count = dataObjectHelper19(numericValue22, numericValue23, numericValue24);
		return {
			rank: numericValue23,
			step: count.step,
			total: count.total,
			next: count.next,
			main: count.step === 0,
			mod: count.mod,
			wing: count.wing,
			paired: false,
			port: (numericValue23 + numericValue22 + numericValue24) % 2 ? 1 : -1,
			target: 0
		};
	}
	function items68Helper(index) {
		let items68 = [];
		if (index.id === 3 || index.id === 6 || index.id === 17) items68.push({
			x: index.at,
			r: index.id === 3 ? 1.94 : 1.31
		});
		else if (index.id === 15) items68.push({
			x: index.from,
			r: 1.21
		});
		else for (let part of index.parts) part.decoy || items68.push({
			x: part.tx,
			r: part.r + enemyRadius
		});
		return items68;
	}
	function radiusHelper(index, numericValue22) {
		let sortResult = index.slice().sort((leftItem, rightItem) => leftItem.x - leftItem.r - (rightItem.x - rightItem.r)), computedValue = -roadHalfWidth, ratio = 1 / 0, radius;
		for (let constantValue17 = 0; constantValue17 <= sortResult.length; constantValue17++) {
			let item = sortResult[constantValue17], chosenValue = item ? Math.min(item.x - item.r, roadHalfWidth) : roadHalfWidth;
			if (chosenValue - computedValue >= 1.04) {
				let clampedValue = clamp(numericValue22, computedValue + .52, chosenValue - .52), difference = Math.abs(clampedValue - numericValue22) - .15 * Math.min(chosenValue - computedValue, 2.5);
				difference < ratio && (radius = clampedValue, ratio = difference);
			}
			item && (computedValue = Math.max(computedValue, item.x + item.r));
		}
		return radius;
	}
	function helperFunction50(index) {
		!index.up || index.up.gap !== undefined || index.id !== 22 || index.parts.every((part) => part.gone || index.age >= part.delay - .65) && (index.up.gap = radiusHelper(items68Helper(index), index.from));
	}
	var localValue18 = new Set([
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
	function helperFunction51(index) {
		let entry = index.up;
		if (!entry || !localValue18.has(index.id)) return;
		let timeValue = items68Helper(index), fallbackValue = index.id === 3 || index.id === 6 || index.id === 17 || index.id === 15, difference3 = index.time - (fallbackValue ? .39 : .16), item3 = [
			.46,
			.56,
			.5,
			.41
		][entry.wing], chosenValue = entry.rank > 1 || index.id === 3 ? 2 : 1, port = entry.port;
		for (let numericValue22 = 0; numericValue22 < chosenValue; numericValue22++) {
			let chosenValue = numericValue22 ? -port : port, items68 = [
				(2.52 + entry.mod * .42) * chosenValue,
				chosenValue * 4.71,
				chosenValue * 1.62,
				-chosenValue * 3.69,
				0,
				-chosenValue * 5.12
			];
			for (let item2 of items68) {
				if (timeValue.some((item) => Math.abs(item.x - item2) < item.r + item3 - .12)) continue;
				let dataObject27 = {
					x: item2,
					r: item3 + enemyRadius
				}, distance = radiusHelper([...timeValue, dataObject27], index.from);
				if (distance === undefined) continue;
				let total2 = index.mx + chosenValue * 2.85, total3 = index.my + 1.4, difference = index.md - .62, total4 = .84 + numericValue22 * .26, difference2 = difference3 - .42 + numericValue22 * .24 - total4, dataObject28 = {
					x: total2,
					y: total3,
					d: difference,
					sx: total2,
					sy: total3,
					sd: difference,
					tx: item2,
					clock: 0,
					delay: total4,
					life: difference2,
					r: item3,
					hp: 1,
					last: -5,
					index: index.parts.length,
					decoy: false,
					gone: false,
					port: chosenValue
				};
				index.parts.push(dataObject28);
				entry.gap = distance;
				entry.paired = true;
				timeValue.push(dataObject27);
				break;
			}
		}
		!entry.paired && timeValue.length > 1 && (entry.gap = radiusHelper(timeValue, index.from));
	}
	function helperFunction52(index, entry) {
		let clampedValue = entry.clock = clamp((index.age - entry.delay) / entry.life, 0, 1), port = entry.port, wing = index.up.wing, computedValue = Math.sin(clampedValue * Math.PI), product3 = Math.sin(clampedValue * Math.PI * 2) * computedValue;
		entry.x = clamp(entry.sx + (entry.tx - entry.sx) * clampedValue + port * (wing === 2 ? product3 * 1.73 : wing === 3 ? -computedValue * 1.9 : computedValue * 1.19), -6.24, 6.24);
		entry.y = entry.sy + (.86 - entry.sy) * clampedValue + computedValue * (wing === 1 ? 2.86 : wing === 2 ? .14 : 1.12);
		entry.d = entry.sd * (1 - clampedValue);
	}
	var { abs: absFn6, min: math48, sin: math49, cos: math50, PI: math51 } = Math, items81 = [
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
	], handler50 = (numericValue22, numericValue23) => items81[numericValue22 - 9] ?? (numericValue23 * 5 + numericValue22 + Math.floor(numericValue22 / 9) * 3) % 12, items82 = [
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
	], items83 = [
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
	], items84 = [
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
	], isBossA = (bossA) => bossA === 3 || bossA === 6 || bossA === 17, handler51 = (numericValue22) => numericValue22 === 9 || numericValue22 === 15, isBossC = (bossC) => bossC === 8 || bossC === 13 || bossC === 24, handler52 = (numericValue22) => numericValue22 === 7 || numericValue22 === 11 || numericValue22 === 19 || numericValue22 === 23;
	function helperFunction53(index) {
		switch (index) {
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
	function totalHelper11(index, numericValue22 = index.round, timeValue = index.duel.profile.motion) {
		if (index.revision < 794 || numericValue22 < 34) return 0;
		let count = handler50(numericValue22, timeValue);
		return 1 + index.hullWins[count] + +(numericValue22 === index.round + 1 && index.round >= 34 && count === handler50(index.round, index.duel.profile.motion));
	}
	var handler53 = (index) => index.id === 23 || index.id === 24 || index.up?.main && (index.id === 7 || index.id === 8);
	function helperFunction53Helper(index) {
		if (index.up?.main) {
			if (index.id === 9) return "光束折返 · 快速穿过";
			if (index.id === 10) return index.phase ? "保持静止" : "先触碰金钟，再停稳";
			if (index.id === 7) return "依次拾取两枚暖芯";
			if (index.id === 8) return "依次接通两座雷塔";
			if (index.id === 2) return "打断双首或穿过缺口";
			if (index.id === 11) return "追上漂流浮标";
		}
		return helperFunction53(index.id);
	}
	function dataObjectHelper21(numericValue22, numericValue23, numericValue24, count = 0) {
		let state = handler50(numericValue22, numericValue23), item = items82[state];
		if (count) return {
			body: state,
			id: dataObjectHelper19(state, count, numericValue24).id
		};
		let chosenValue = numericValue22 <= 33 ? numericValue22 - 9 : item[(numericValue22 + numericValue23) % item.length];
		return {
			body: state,
			id: item[(item.indexOf(chosenValue) + numericValue24) % item.length]
		};
	}
	function spawnGatePair(gatePair, gatePair2, gatePair3, gatePair4, gatePair5, gatePair6, gatePair7, gatePair8, gatePair9 = false) {
		let gatePairDataObject = {
			x: gatePair2,
			y: gatePair3,
			d: gatePair4,
			sx: gatePair2,
			sy: gatePair3,
			sd: gatePair4,
			tx: clamp(gatePair5, -5.4, 5.4),
			clock: 0,
			delay: gatePair7,
			life: gatePair.time - gatePair7 - .16,
			r: gatePair6,
			hp: gatePair8,
			last: -5,
			index: gatePair.parts.length,
			decoy: gatePair9,
			gone: false
		};
		gatePair.parts.push(gatePairDataObject);
	}
	var handler54 = (numericValue22) => numericValue22 < 0 ? -1 : 1;
	function dataObjectHelper22(index, entry, numericValue22, count = totalHelper11(index)) {
		let { id: state, body: radius } = dataObjectHelper21(index.round, index.duel.profile.motion, numericValue22, count), chosenValue3 = count ? dataObjectHelper20(radius, count, numericValue22) : undefined, negatedFlag = !!chosenValue3?.main, fallbackValue = index.round >= 15 && (numericValue22 % 3 === 1 || index.half), chosenValue = absFn6(index.x) < .5 ? (numericValue22 + index.round) % 2 ? 1 : -1 : -handler54(index.x), clampedValue = clamp(index.x, -4.66, 4.66), product3 = chosenValue * (3.42 + .22 * (numericValue22 % 3)), chosenValue4 = isBossA(state) ? 1.34 : handler51(state) ? 1.15 : isBossC(state) || handler52(state) || state === 10 ? 1.1 : .91, chosenValue2 = negatedFlag && (state === 7 || state === 8 || state === 10) ? 4.48 : negatedFlag && state === 9 ? 5.04 : (state === 23 || state === 24 ? 4.18 : state === 9 || state === 5 || state === 12 ? 3.65 : state === 10 || state === 13 ? 2.94 : 3.26) + (fallbackValue ? .16 : 0), dataObject27 = {
			mx: entry.x,
			my: entry.y,
			md: entry.d,
			id: state,
			body: radius,
			up: chosenValue3,
			name: negatedFlag ? handler49(radius) : items83[state],
			tint: items84[state],
			cycle: numericValue22,
			side: chosenValue,
			ultimate: fallbackValue,
			age: 0,
			arm: chosenValue4,
			time: chosenValue2,
			from: clampedValue,
			to: product3,
			at: clampedValue,
			front: 14,
			charge: 0,
			ward: true,
			success: false,
			fired: false,
			phase: 0,
			parts: []
		};
		chosenValue3 && (negatedFlag && ((state === 7 || state === 8 || state === 11) && (dataObject27.to = chosenValue * (2.37 + chosenValue3.mod * .47)), state === 10 && (dataObject27.to = chosenValue * (2.86 + .21 * chosenValue3.mod)), state === 9 && chosenValue3.mod % 2 === 1 && (dataObject27.side *= -1, dataObject27.at = -dataObject27.side * 4.47)), chosenValue3.target = dataObject27.to);
		let entryDistance = entry.d, entryYCoord = entry.y, entryXCoord = entry.x;
		if (state === 0 || state === 18) {
			let chosenValue2 = negatedFlag || state === 18 || fallbackValue ? 3 : 1;
			for (let numericValue22 = 0; numericValue22 < chosenValue2; numericValue22++) {
				let chosenValue = numericValue22 === 0 ? 0 : numericValue22 === 1 ? -1 : 1;
				spawnGatePair(dataObject27, entryXCoord + chosenValue * (negatedFlag ? .32 : 2.15), entryYCoord + .3 + absFn6(chosenValue), entryDistance - 1.66, clampedValue + chosenValue * 3.54, chosenValue2 === 1 ? 1.04 : .74, chosenValue4 + numericValue22 * .24, 2);
			}
		} else if (state === 1 || state === 14 || state === 20 || state === 22) {
			let chosenValue2 = state === 22 ? 2 : negatedFlag || fallbackValue || state === 20 ? 5 : 3;
			for (let numericValue22 = 0; numericValue22 < chosenValue2; numericValue22++) {
				let product3 = (numericValue22 % 2 ? 1 : -1) * (negatedFlag && chosenValue3.mod % 2 ? -1 : 1), difference = numericValue22 - (chosenValue2 - 1) * .5, chosenValue = state === 22 ? clampedValue : chosenValue3 && chosenValue2 === 5 ? clamp(clampedValue, -.54, .54) + [
					-5.08,
					-2.81,
					0,
					2.81,
					5.08
				][numericValue22] : clamp(clampedValue, -1.28, 1.28) + difference * 2.34;
				spawnGatePair(dataObject27, entryXCoord + (state === 20 ? 1.16 : 2.04) * product3, entryYCoord + .2, entryDistance - 1.54, chosenValue, .36, chosenValue4 + (state === 22 ? .64 * numericValue22 : .13 * numericValue22), 0);
			}
		} else if (state === 2) spawnGatePair(dataObject27, entryXCoord - (negatedFlag ? chosenValue * 1.04 : 0), entryYCoord - .3, entryDistance - 2.5, clampedValue, 1.07, chosenValue4, 2), negatedFlag && spawnGatePair(dataObject27, entryXCoord + chosenValue * 1.42, entryYCoord + .18, entryDistance - 1.87, clampedValue + chosenValue * 3.87, .91, chosenValue4 + .36, 1);
		else if (state === 4 || state === 12) {
			let remainder = (index.seed + numericValue22 + index.round) % 3, chosenValue = state === 4 ? 3 : 2;
			for (let numericValue22 = 0; numericValue22 < chosenValue; numericValue22++) {
				let chosenValue = state === 4 ? numericValue22 - 1 : numericValue22 ? 1 : -1;
				spawnGatePair(dataObject27, entryXCoord + chosenValue * 1.96, entryYCoord, entryDistance - 1.6, state === 4 ? clampedValue : chosenValue * 2.62, .7, 1.96 + numericValue22 * .08, 1, state === 4 && numericValue22 !== remainder);
			}
		} else if (state === 5 || state === 16 || state === 21) {
			let chosenValue2 = state === 5 ? negatedFlag && chosenValue3.mod % 2 ? 4 : 5 : state === 16 ? 2 : 3;
			for (let numericValue22 = 0; numericValue22 < chosenValue2; numericValue22++) {
				let difference = numericValue22 - (chosenValue2 - 1) * .5, chosenValue = state === 5 ? clamp(clampedValue, -.58, .58) + (chosenValue2 === 4 ? [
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
				])[numericValue22] : state === 16 ? clampedValue + difference * 3.63 : clamp(clampedValue, -1.22, 1.22) + difference * 3.23;
				spawnGatePair(dataObject27, entryXCoord + difference * (state === 5 ? 1.16 : 3.6), entryYCoord, entryDistance - (state === 5 ? 2.38 : 1.04), chosenValue, state === 16 ? .87 : .54, chosenValue4 + numericValue22 * (state === 5 ? .21 : .16), state === 5 ? 1 : 0);
			}
		} else state === 3 ? spawnGatePair(dataObject27, clampedValue, 1.19, entryDistance - 2.08, clampedValue, .83, .28, 2) : state === 17 || state === 6 && negatedFlag ? spawnGatePair(dataObject27, -clampedValue, 1, entryDistance - 2, -clampedValue, 1.21, chosenValue4, 0, true) : state === 13 ? dataObject27.to = chosenValue * 4.12 : (state === 9 || state === 15) && (dataObject27.at = -chosenValue * 4.47);
		return chosenValue3 && helperFunction51(dataObject27), {
			weapon: dataObject27,
			spots: [],
			time: chosenValue2,
			ttl: chosenValue2,
			power: 6,
			radius: 0,
			heavy: true,
			pursuit: dataObject27.name
		};
	}
	function countHelper(index, entry, timeValue) {
		let count = dataObjectHelper22(index, index.boss, index.bossPhase, 0), weapon = count.weapon;
		weapon.id = 22;
		weapon.tint = 13406463;
		weapon.name = count.pursuit = "残影追弹";
		weapon.parts = [];
		weapon.arm = 1.08;
		weapon.time = count.ttl = count.time = 3.48;
		weapon.ward = false;
		weapon.ultimate = false;
		for (let item of timeValue ? [entry, timeValue] : [entry]) spawnGatePair(weapon, item.x, item.y, item.d - .61, index.x, .47, weapon.arm + .55 * weapon.parts.length, 1), weapon.parts[weapon.parts.length - 1].emitter = item.id, item.nextPulse = 8;
		return count;
	}
	function chosenHelper50(index) {
		return index.up?.wingHit ? "避开副炮或击碎弹体" : helperFunction53Helper(index);
	}
	function chosenHelper51(index) {
		if (index.up?.paired) {
			let difference = index.time - (isBossA(index.id) || index.id === 15 ? .39 : .16);
			for (let part of index.parts) part.port && !part.gone && (difference = math48(difference, part.delay + part.life));
			return Math.max(0, difference - index.age);
		}
		return index.id === 9 ? Math.max(0, (index.fired ? index.time - .39 : index.arm) - index.age) : isBossA(index.id) || !index.parts.length ? Math.max(0, index.time - .39 - index.age) : Math.max(0, index.time - .16 - index.age);
	}
	var smoothstep = (smoothstep2) => smoothstep2 * smoothstep2 * (3 - 2 * smoothstep2);
	function helperFunction54(index, entry) {
		let entryIdentifier = entry.id;
		if (entry.up?.paired) for (let part of entry.parts) part.port && entry.age < part.delay && (part.sx = index.x + part.port * 2.85, part.sy = index.y + 1.4, part.sd = index.d - .62);
		if (!isBossA(entryIdentifier)) {
			if (entryIdentifier !== 4 && entryIdentifier !== 12 && entryIdentifier !== 21) for (let part of entry.parts) !part.port && !part.emitter && !part.gone && entry.age < part.delay && (part.sx += index.x - entry.mx, part.sy += index.y - entry.my, part.sd += index.d - entry.md);
			entry.mx = index.x;
			entry.my = index.y;
			entry.md = index.d;
			return;
		}
		let clampedValue = clamp(entry.age / .83, 0, 1), clampedValue2 = clamp((entry.age - entry.arm) / (entry.time - entry.arm - .39), 0, 1), chosenValue = entryIdentifier !== 3 ? math49(math51 * clampedValue2) * 4.35 : 0;
		if (index.x = lerp(index.x, entry.at, smoothstep(clampedValue)), entryIdentifier === 6 && entry.up?.main && (index.x += entry.side * (1.73 + .34 * entry.up.mod) * math49(clampedValue2 * math51)), index.d = lerp(index.d, entryIdentifier === 3 ? 3 : 2.84, clampedValue2 * clampedValue2), index.y = lerp(index.y, entryIdentifier === 3 ? 1.76 : 1.36, clampedValue) + chosenValue, entryIdentifier === 3) {
			let part = entry.parts[0];
			part.x = index.x + entry.side * 1.48;
			part.y = 1.25;
			part.d = Math.max(.06, index.d - 3.28);
		}
	}
	function helperFunction55(index, entry) {
		let indexIdentifier = index.id, index2 = entry.index, state = index.age, clampedValue = entry.clock = clamp((state - entry.delay) / entry.life, 0, 1), alphaValue = math49(math51 * clampedValue), chosenValue3 = index2 % 2 ? 1 : -1, fallbackValue = indexIdentifier === 4 || indexIdentifier === 12 || indexIdentifier === 21, lengthValue = entry.sx, height = entry.sy, factor = entry.sd;
		if (fallbackValue) {
			let smoothstepResult = smoothstep(clamp(state / .62, 0, 1)), chosenValue = indexIdentifier === 4 && index.up?.main ? index.up.port * smoothstep(clamp((state - .5) / .91, 0, 1)) * 2 * math51 / 3 : 0, chosenValue2 = chosenValue ? 3.84 * math49((index2 - 1) * 2 * math51 / 3 + chosenValue) : indexIdentifier === 4 ? (index2 - 1) * 3.52 : indexIdentifier === 12 ? chosenValue3 * 3.62 : (index2 - 1) * 3.14;
			chosenValue && (height += 1.4 * math50((index2 - 1) * 2 * math51 / 3 + chosenValue));
			lengthValue = lerp(lengthValue, chosenValue2, smoothstepResult);
			factor = lerp(factor, 8.44, smoothstepResult);
			height = lerp(height, 1.37 + .28 * math50(state * 4 + index2), smoothstepResult);
		}
		let numericValue22 = 0, numericValue23 = 0;
		(indexIdentifier === 0 || indexIdentifier === 18) && (numericValue23 = 4.42 * alphaValue, index.up?.main && (numericValue22 = (entry.sx - entry.tx) * clampedValue * (1 - smoothstep(clamp((clampedValue - .21) / .39, 0, 1)))));
		(indexIdentifier === 1 || indexIdentifier === 20) && (numericValue22 = chosenValue3 * alphaValue * (indexIdentifier === 20 ? 2.24 : 1.15), numericValue23 = alphaValue * 1.25);
		indexIdentifier === 1 && index.up?.main && (numericValue22 += chosenValue3 * 2.14 * math49(clampedValue * math51 * 2) * alphaValue);
		indexIdentifier === 2 && (numericValue22 = 1.86 * math49(state * 4 + index2 * math51 + (index.up?.mod ?? 0) * .83) * alphaValue);
		indexIdentifier === 5 && (numericValue22 = chosenValue3 * (index.up?.main ? 1.85 : .94) * math49(clampedValue * math51 * 2) * alphaValue, numericValue23 = (index.up?.main && index2 % 2 ? 2.9 : 1.04) * alphaValue);
		indexIdentifier === 14 && (numericValue22 = chosenValue3 * 2.18 * alphaValue);
		indexIdentifier === 16 && (numericValue22 = chosenValue3 * 1.44 * alphaValue);
		indexIdentifier === 21 && (numericValue22 = chosenValue3 * 1.83 * alphaValue);
		indexIdentifier === 4 && entry.decoy && (numericValue23 = 2.63 * alphaValue);
		indexIdentifier === 12 && (numericValue22 = chosenValue3 * .74 * alphaValue);
		entry.x = clamp(lerp(lengthValue, entry.tx, clampedValue) + numericValue22, -6.25, 6.25);
		entry.y = lerp(height, .94, clampedValue) + numericValue23;
		entry.d = factor * (1 - clampedValue);
	}
	function fallbackHelper8(numericValue22, numericValue23, numericValue24, count) {
		return absFn6(numericValue22 - numericValue24) < count && absFn6(numericValue23 - numericValue24) < count;
	}
	function helperFunction56(index, entry) {
		let entryIdentifier = entry.id;
		if (entryIdentifier === 11 && entry.up?.main) {
			let smoothstepResult = smoothstep(clamp(entry.age / 1.55, 0, 1));
			entry.to = entry.up.target + (.5 - smoothstepResult) * 2.37 * entry.side * entry.up.port;
		}
		let conditionFlag2 = absFn6(index.x - entry.to) < (entryIdentifier === 19 ? 1.57 : 1.23);
		if (entryIdentifier === 19) {
			entry.charge = conditionFlag2 ? 1 : 0;
			return;
		}
		if (entryIdentifier === 10) {
			if (entry.up?.main && !entry.phase) {
				conditionFlag2 && (entry.phase = 1, index.fx("loot", entry.to, 1, .74, 1, 16763991));
				return;
			}
			entry.charge = absFn6(index.steer.v) < .65 ? math48(1, entry.charge + simStep / .46) : 0;
			return;
		}
		entryIdentifier === 13 ? entry.charge = clamp((index.x - entry.from) / (entry.to - entry.from - entry.side * .82), 0, 1) : isBossC(entryIdentifier) ? entry.charge = conditionFlag2 ? math48(1, entry.charge + simStep / .29) : 0 : entry.charge = conditionFlag2 ? 1 : 0;
		!(entry.charge < 1) && (index.fx("shock", entry.to, 1.3, .63, 1.26, 9043950, "", "intercept"), handler53(entry) && !entry.phase ? (entry.phase++, entry.to = entry.up?.main && entryIdentifier === 8 ? -entry.side * (2.17 + .43 * entry.up.mod) : -entry.to, entry.charge = 0) : entry.success = true);
	}
	function helperFunction57(index, entry, timeValue) {
		let weapon = entry.weapon, weaponIdentifier = weapon.id;
		if (weapon.age += simStep, entry.ttl = Math.max(0, weapon.time - weapon.age), weapon.age >= weapon.arm && (weapon.fired = true, weapon.ward = false), weapon.success) return "break";
		let difference = weapon.time - .39, clampedValue = clamp((weapon.age - weapon.arm) / (difference - weapon.arm), 0, 1);
		if (weapon.front = 15 * (1 - clampedValue), weapon.up?.paired) {
			for (let part of weapon.parts) if (!(!part.port || part.gone) && (helperFunction52(weapon, part), part.clock >= 1)) {
				if (part.gone = true, fallbackHelper8(timeValue, index.x, part.tx, part.r + enemyRadius)) return weapon.up.wingHit = true, weapon.name = items79[weapon.up.wing] + " · " + weapon.name, "hit";
				index.fx("bullet", part.tx, 0, .8, 1, 12451071, "", "dodge");
			}
		}
		if (isBossA(weaponIdentifier)) return weaponIdentifier === 3 && weapon.parts[0].gone ? "break" : weapon.age < difference ? undefined : fallbackHelper8(timeValue, index.x, weapon.at, weaponIdentifier === 3 ? 1.94 : 1.31) ? "hit" : "evade";
		if (isBossC(weaponIdentifier) || handler52(weaponIdentifier) || weaponIdentifier === 10) return helperFunction56(index, weapon), weapon.success ? "break" : weapon.age < difference ? undefined : weapon.charge >= 1 ? "break" : "hit";
		if (weaponIdentifier === 15) return weapon.at = lerp(weapon.from, weapon.side * 4.73, math49((1 - clampedValue) * math51 * .77)), weapon.age < difference ? undefined : fallbackHelper8(timeValue, index.x, weapon.from, 1.21) ? "hit" : "evade";
		if (weaponIdentifier === 9) {
			weapon.at = weapon.side * lerp(-4.47, 4.47, smoothstep(weapon.up?.main ? 1 - absFn6(2 * clampedValue - 1) : clampedValue));
			let fallbackValue = weapon.fired && clampedValue < 1 && absFn6(index.x - weapon.at) < .67;
			return weapon.charge = clamp(weapon.charge + (fallbackValue ? simStep / .36 : -simStep / .19), 0, 1), weapon.charge >= 1 ? "hit" : weapon.age >= difference ? "evade" : undefined;
		}
		let constantValue17 = 0;
		for (let part of weapon.parts) if (!(part.gone || part.port)) {
			if (part.emitter && weapon.age < part.delay) {
				let foundItem = index.enemies.find((enemy) => enemy.id === part.emitter && enemy.hp > 0);
				if (!foundItem) {
					part.gone = true;
					part.hp = -1;
					continue;
				}
				part.sx = foundItem.x;
				part.sy = foundItem.y;
				part.sd = foundItem.d - .61;
			}
			if (weaponIdentifier === 22 && !part.clock && weapon.age < part.delay - .65 && (part.tx = clamp(index.x, -4.8, 4.8)), helperFunction55(weapon, part), part.clock >= 1) {
				if (part.gone = true, !part.decoy && fallbackHelper8(timeValue, index.x, part.x, part.r + enemyRadius)) return "hit";
				part.decoy || index.fx("bullet", part.x, 0, .8, 1, 12451071, "", "dodge");
			} else part.decoy || constantValue17++;
		}
		if (weapon.up && weaponIdentifier === 22 && helperFunction50(weapon), !constantValue17) return weapon.parts.some((part) => part.hp < 0) ? "break" : "evade";
	}
	function timeValueHelper3(index, numericValue22) {
		if (index.age < (index.id === 4 || index.id === 12 ? .73 : .46)) return;
		let timeValue;
		for (let part of index.parts) part.gone || part.decoy || part.hp <= 0 || part.d < 1 || absFn6(part.x - numericValue22) > 1.35 || (!timeValue || part.d < timeValue.d) && (timeValue = part);
		return timeValue;
	}
	function chosenHelper52(index, entry, timeValue, count, state) {
		return timeValue.gone || timeValue.hp <= 0 || timeValue.d + count.r + timeValue.r < state || timeValue.d - timeValue.r - count.r > count.d || absFn6(timeValue.x - count.x) > timeValue.r + count.r || absFn6(timeValue.y - count.y) > timeValue.r + count.r ? false : (entry.age - timeValue.last < .115 || (timeValue.last = entry.age, --timeValue.hp === 0 ? (timeValue.gone = true, timeValue.hp = -1, index.fx("shock", timeValue.x, timeValue.d, timeValue.y, 1.37, 6679551, "", "intercept")) : index.fx("hit", timeValue.x, timeValue.d, timeValue.y, .78, 16769710)), true);
	}
	var { abs: absFn3, max: math52, sin: math53, PI: math54 } = Math, handler55 = (index) => clamp(index, 0, 1), handler56 = (index) => {
		let entry = handler55(index);
		return entry * entry * (3 - 2 * entry);
	};
	function helperFunction58(index, entry) {
		let conditionFlag2 = entry.kind === "boss", conditionFlag3 = entry.kind === "drone";
		index.x = entry.x;
		index.y = conditionFlag2 ? entry.y + .1 : conditionFlag3 ? entry.y : entry.kind === "skitter" ? .65 : entry.y + .18;
		index.d = math52(.18, entry.d - (conditionFlag2 ? 2.22 : conditionFlag3 ? .64 : entry.elite ? 1.12 : .76));
	}
	function dataObject27Helper(index, entry, timeValue) {
		let dataObject27 = {
			id: index.id,
			x: 0,
			y: 0,
			d: 0,
			duration: entry,
			spread: timeValue,
			boss: index.kind === "boss"
		};
		return helperFunction58(dataObject27, index), dataObject27;
	}
	function helperFunction59(index, entry) {
		let origin = entry.origin;
		if (!origin || !origin.id) return;
		let chosenValue = index.boss?.id === origin.id ? index.boss : undefined;
		if (!chosenValue) {
			for (let enemy of index.enemies) if (enemy.id === origin.id) {
				chosenValue = enemy;
				break;
			}
		}
		chosenValue && chosenValue.hp > 0 && chosenValue.d > .6 ? helperFunction58(origin, chosenValue) : origin.id = 0;
	}
	function dataObjectHelper23(index) {
		let origin = index.origin, timeValue = handler48(index), total2 = index.d / index.spd + math52(0, index.wait);
		if (!origin) return {
			x: index.x,
			y: .818,
			d: index.d,
			tx: timeValue,
			eta: total2,
			vx: index.vx / index.spd,
			vy: 0,
			release: 1
		};
		let state = handler55(1 - index.wait / .34), radius = handler55(1 - index.d / (index.spd * origin.duration)), total3 = .123 * state * state + .877 * radius, options = handler55(total3 / .69), difference = 1 - (1 - options) ** 3, difference2 = timeValue - origin.spread, total4 = lerp(origin.x, difference2, total3) + origin.spread * difference, ratio = (difference2 - origin.x + origin.spread * 3 * (1 - options) ** 2 / .69) / math52(.45, origin.d);
		return {
			x: total4,
			y: lerp(origin.y, .74, total3),
			d: origin.d * (1 - total3),
			tx: timeValue,
			eta: total2,
			vx: ratio,
			vy: (.74 - origin.y) / math52(.45, origin.d),
			release: state
		};
	}
	var isEliteA = (eliteA) => eliteA === 0 || eliteA === 18, isEliteB = (eliteB) => eliteB === 1 || eliteB === 14 || eliteB === 20, handler57 = (index) => index.r + enemyRadius, handler58 = (numericValue22) => numericValue22 === 3 ? 1.94 : 1.31, handler59 = (index, entry) => index.id !== 22 || !!entry.port || index.age >= entry.delay - .65;
	function dataObjectHelper24(index, entry) {
		let indexIdentifier = index.id, index2 = entry.index;
		if (isEliteB(indexIdentifier) && !entry.port) {
			let product3 = (index2 % 2 ? 1 : -1) * (index.up?.main && index.up.mod % 2 ? -1 : 1), chosenValue = index.up?.main || index.ultimate || indexIdentifier === 20 ? 2 : 1, difference = index2 - chosenValue;
			return {
				x: entry.sx - product3 * (indexIdentifier === 20 ? 1.16 : 2.04) + difference * (chosenValue === 2 ? 1.81 : 3.58),
				y: entry.sy + (difference ? 2.06 + .17 * absFn3(difference) : .55),
				d: entry.sd - (difference ? .55 : 2.34)
			};
		}
		if (isEliteA(indexIdentifier) && !entry.port) {
			let chosenValue = index2 === 0 ? 0 : index2 === 1 ? -1 : 1;
			return {
				x: entry.sx + chosenValue * (index.up?.main ? 1.67 : .04),
				y: entry.sy + (chosenValue ? 1.25 : -.81),
				d: entry.sd - (chosenValue ? 1.27 : 1.76)
			};
		}
		return {
			x: entry.sx,
			y: entry.sy,
			d: entry.sd
		};
	}
	function dataObjectHelper25(index, entry) {
		let indexIdentifier = index.id, clock = entry.clock;
		if (isEliteB(indexIdentifier) && !entry.port) {
			let state = dataObjectHelper24(index, entry), radius = handler56(clock / .69), lerpResult = lerp(state.x, entry.tx, radius), total2 = lerp(state.y, .82, clock) + .32 * math53(math54 * clock), colorValue = handler55(clock / .69), ratio = (entry.tx - state.x) * 6 * colorValue * (1 - colorValue) / (.69 * state.d);
			return {
				x: lerpResult,
				y: total2,
				d: state.d * (1 - clock),
				vx: ratio,
				vy: (.82 - state.y + .32 * math54 * Math.cos(math54 * clock)) / state.d
			};
		}
		if (isEliteA(indexIdentifier) && !entry.port) {
			let state = dataObjectHelper24(index, entry), difference = 1 - handler56(clock / .23), total2 = entry.x + (state.x - entry.sx) * difference, options = math52(.91 * entry.r, entry.y + (state.y - entry.sy) * difference);
			return {
				x: total2,
				y: options,
				d: entry.d + (state.d - entry.sd) * difference,
				vx: (entry.tx - entry.sx) / entry.sd,
				vy: (.94 - entry.sy + 4.42 * math54 * Math.cos(math54 * clock)) / entry.sd
			};
		}
		return {
			x: entry.x,
			y: entry.y,
			d: entry.d,
			vx: (entry.tx - entry.sx) / math52(1, entry.sd),
			vy: (.94 - entry.sy) / math52(1, entry.sd)
		};
	}
	function totalHelper12(numericValue22, numericValue23, numericValue24, numericValue25) {
		let total2 = 1.08 + numericValue25 * .57;
		return numericValue22 + math52(0, 2 * total2 - numericValue22) ** 2 / (4 * total2) * handler56((numericValue25 + .48 - absFn3(numericValue23 - numericValue24)) / .48);
	}
	function flagHelper4(index) {
		let entry = index.warning?.weapon;
		if (entry) {
			if (isBossA(entry.id) && absFn3(entry.at - index.x) < handler58(entry.id) || handler51(entry.id) && absFn3((entry.id === 15 ? entry.from : entry.at) - index.x) < (entry.id === 15 ? 1.21 : .67)) return true;
			for (let part of entry.parts) if (!part.gone && !part.decoy && (!isBossA(entry.id) || part.port) && handler59(entry, part) && absFn3(part.tx - index.x) < handler57(part)) return true;
		}
		for (let hazard of index.hazards) if (hazard.spd > 0 && absFn3(handler48(hazard) - index.x) < enemyOuterRadius(hazard)) return true;
		return false;
	}
	var handler60 = (index) => clamp(index, 0, 1);
	function productHelper5(index) {
		let entry = handler60(index);
		return entry * entry * (3 - 2 * entry);
	}
	function fallbackHelper9(index) {
		return !index.weapon && !index.flank && index.spots.length > 0 && (index.weather === 2 || index.weather === 6 || index.weather === undefined);
	}
	var GameClass38 = class {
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
		start(start, start2) {
			let count = this.u = handler60(1 - start2.ttl / start2.time), boss = start.boss, startFallbackValue = this.old > count || this.old === 1 / 0;
			startFallbackValue && (this.side = start2.spots[0] < 0 ? 1 : -1);
			this.old = count;
			let startDifference = 1 - productHelper5(count / .214), options = productHelper5((count - .52) / .48);
			this.bank = this.side * (startDifference * .49 - options * .72);
			this.x0 = boss ? boss.x : this.side * (1.85 + 6.6 * startDifference - 11.9 * options);
			this.y0 = boss ? boss.y + .22 : 4.1 + startDifference * .77 + options * 2.36;
			this.d0 = boss ? boss.d - 2.36 : 17.8 + 9.6 * startDifference + options * 5;
			this.power = productHelper5(count / .23) * (1 - productHelper5((count - .29) / .23));
			(count <= .25 || startFallbackValue) && (this.x = this.x0, this.y = this.y0, this.d = this.d0);
		}
		shot(shot, shot2, shot3) {
			let uCoord = this.u, spot = shot2.spots[shot3], localValue15 = shot2.spots.length, shotNumericValue = 0;
			for (let shotConstantValue = 0; shotConstantValue < localValue15; shotConstantValue++) shot2.spots[shotConstantValue] < spot && shotNumericValue++;
			let shotComputedValue = Math.min(1.16, 3.3 / Math.max(1, localValue15 - 1)), shotProduct = (shotNumericValue - (localValue15 - 1) * .5) * shotComputedValue, shotTotal = this.x + shotProduct, shotDifference = this.y - .13, shotComputedValue2 = Math.max(1, this.d - 1.21), shotFallbackValue = shot2.style === 0 || shot2.weather === 2, shotFallbackValue2 = shot2.style === 8 || shot2.style === 9, greenChannel = handler60((uCoord - .25) / .75), shotChosenValue = shotFallbackValue ? 2.56 : shotFallbackValue2 ? 0 : .54, point = productHelper5(greenChannel / .71), yCoord = handler60(greenChannel / .71), lerpResult = lerp(shotTotal, spot, point), shotTotal2 = lerp(shotDifference, shotFallbackValue ? .91 : .64, greenChannel) + shotChosenValue * Math.sin(greenChannel * Math.PI), shotValue = totalHelper12(shotComputedValue2 * (1 - greenChannel), lerpResult, shot.x, shot2.radius), shotRatio = (spot - shotTotal) * 6 * yCoord * (1 - yCoord) / (.71 * shotComputedValue2), shotRatio2 = (shotChosenValue * Math.PI * Math.cos(greenChannel * Math.PI) + (shotFallbackValue ? .91 : .64) - shotDifference) / shotComputedValue2;
			return {
				x0: shotTotal,
				y0: shotDifference,
				d0: shotComputedValue2,
				x: lerpResult,
				y: shotTotal2,
				d: shotValue,
				u: greenChannel,
				vx: shotRatio,
				vy: shotRatio2,
				goal: spot,
				meteor: shotFallbackValue,
				beam: shotFallbackValue2,
				dx: shotProduct
			};
		}
	};
	function totalHelper13(index) {
		let computedValue = Math.max(0, Math.min(1, (1 / Math.max(.016, index) - 5) / 19));
		return .153 + .947 * computedValue * computedValue * (3 - 2 * computedValue);
	}
	function chosenHelper53(index, entry) {
		if (entry.src === 3) return -1;
		let timeValue = entry.gun;
		if (timeValue === "nova" || timeValue === "plasma") return 1;
		if (timeValue === "glacier") return 2;
		if (timeValue === "arc") return 3;
		if (timeValue === "seeker" || timeValue === "disk" || timeValue === "prism") return 4;
		if (timeValue === "rail") return 5;
		if (entry.src !== 0) return -1;
		let count = index.kit;
		return count.fire && count.ice ? index.rounds > 7 ? 0 : (entry.coat || 0) % 5 === 0 ? 1 : 0 : count.spark ? 3 : count.ice ? 2 : count.fire ? 1 : count.split ? 4 : count.through ? 5 : 0;
	}
	var items85 = [
		16756261,
		16740374,
		4704767,
		3443455,
		1628100,
		4633343
	], items86 = [
		16775364,
		16773240,
		15138815,
		14744063,
		13303792,
		16056319
	];
	function chosenHelper54(index, entry) {
		return entry.src === 3 ? "wing" : entry.gun === "arc" || entry.src === 0 && index.kit.spark ? "volt" : entry.gun === "glacier" || entry.gun === "rail" || entry.src === 0 && index.kit.ice && !index.kit.fire ? "frost" : entry.gun === "nova" || entry.gun === "plasma" || entry.src === 0 && index.kit.fire ? "ember" : entry.src === 0 ? "metal" : "wing";
	}
	var dataObject38 = {
		volt: 5749247,
		frost: 5824511,
		ember: 16748582,
		metal: 16762448,
		wing: 8765151
	}, GameClass39 = class {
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
		start(start) {
			this.seen.fill(0);
			this.gap = start.firedGap || start.reload;
			this.gate = start.gate ? start.gate.d - .94 : 1 / 0;
			this.cover = totalHelper13(this.gap);
			this.joined = this.cover >= 1;
			this.slots = start.firedSlots || Math.max(1, start.rounds * start.gun.pellets);
			this.every = this.cover < .16 ? 1 : this.cover < .47 ? 2 : this.cover < .73 ? 3 : this.cover < 1 ? 5 : 0;
		}
		sample(sample, sample2, sample3, sample4, sample5) {
			let sampleRemainder = (sample.coat || 0) % this.slots, sampleComputedValue2 = sampleRemainder & -2, sampleProduct = sample.vd * this.gap, sampleRemainderValue = sampleRemainder, sampleFlagValue = false, sampleRatio = 1 / 0, sampleRatio2 = sample.vx / sample.vd;
			if (sample.src === 0) {
				let sampleComputedValue = Math.min(sampleComputedValue2 + 2, this.slots);
				for (let point = sampleComputedValue2; point < sampleComputedValue; point++) {
					if (!this.seen[point]) continue;
					let sampleDifference = this.d[point] - sample4;
					if (sampleDifference < .01 || sampleDifference > sampleProduct * 1.6 + .15 || this.types[point] !== sample.style || sample4 < this.gate && this.d[point] >= this.gate) continue;
					let sampleComputedValue = Math.abs(this.x[point] - this.slope[point] * sampleDifference - sample2), sampleComputedValue2 = Math.abs(this.y[point] - sample3), sampleTotal = sampleComputedValue + .32 * sampleComputedValue2 + .7 * Math.abs(this.slope[point] - sampleRatio2);
					sampleTotal < sampleRatio && sampleComputedValue < .37 + .14 * sampleDifference && sampleComputedValue2 < .36 + .42 * sampleDifference && (sampleRemainderValue = point, sampleRatio = sampleTotal, sampleFlagValue = true);
				}
				!sampleFlagValue && this.seen[sampleRemainder] && Math.abs(this.d[sampleRemainder] - sample4) < .01 && (sampleRemainder ^ 1) < sampleComputedValue && (sampleRemainderValue = sampleRemainder ^ 1);
			}
			this.lane = sampleRemainderValue;
			let sampleDifference2 = this.d[sampleRemainderValue] - sample4, seen = this.seen[sampleRemainderValue];
			this.front = sample.src === 0 && !sampleFlagValue;
			let every = this.every;
			if (this.body = sample.src !== 0 || this.front || !!every && seen % every === 0, this.sx = sample2, this.sy = sample3, this.sd = sample4, sampleFlagValue && this.joined) {
				this.sx = this.tailX[sampleRemainderValue];
				this.sy = this.y[sampleRemainderValue];
				this.sd = this.d[sampleRemainderValue];
				let sampleDifference = this.sx - .5 * (this.slope[sampleRemainderValue] + sampleRatio2) * sampleDifference2 - sample2;
				this.ex = sample2 + (sample4 < 3 || Math.abs(sampleDifference) > .52 ? 0 : Math.max(-.135, Math.min(.135, sampleDifference * .56)));
				this.ey = sample3;
				this.ed = sample4;
			} else {
				let sampleChosenValue = sample.src === 0 ? Math.min((sampleFlagValue ? Math.min(sampleProduct, sampleDifference2) : sampleProduct) * this.cover, 4.18) : sample.src === 3 ? .56 : 1.24, sampleComputedValue = Math.max(0, Math.min(sampleChosenValue, sample4 - .92));
				this.ex = sample2 - sampleComputedValue * sampleRatio2;
				this.ey = sample3 - sampleComputedValue * sample5 / sample.vd;
				this.ed = sample4 - sampleComputedValue;
			}
			sample.src === 0 && (this.tailX[sampleRemainderValue] = sampleFlagValue && this.joined ? this.ex : sample2, this.seen[sampleRemainderValue] = sampleFlagValue ? seen + 1 : 1, this.x[sampleRemainderValue] = sample2, this.y[sampleRemainderValue] = sample3, this.d[sampleRemainderValue] = sample4, this.types[sampleRemainderValue] = sample.style, this.slope[sampleRemainderValue] = sampleRatio2);
		}
	}, GameClass40 = class {
		constructor() {
			this.left = new Int32Array(5);
			this.count = new Int32Array(5);
			this.threshold = new Int32Array(5);
			this.dense = false;
			this.stream = 0;
			this.lanes = new Uint8Array(60);
			this.layout = 0;
		}
		start(startItems, start, start2, start3 = 1, start4) {
			if (this.stream = 0, this.dense = startItems.length > 18 || !!start4 && (start4.firedSlots || start4.gun.pellets * start4.rounds) > 8, !this.dense) return;
			let count = this.count, left = this.left;
			count.fill(0);
			for (let startConstantValue = 0; startConstantValue < startItems.length; startConstantValue++) count[startItems[startConstantValue].src]++;
			if (left[0] = start ? 124 : 178, left[1] = start ? 22 : 30, left[2] = start ? 19 : 28, left[3] = start ? Math.max(36, Math.round(53 * start3)) : 72, left[4] = 37, start4) {
				this.stream = start4.firedSlots || Math.max(1, start4.gun.pellets * start4.rounds);
				let startComputedValue = Math.ceil(this.stream / 2), startComputedValue2 = Math.min(startComputedValue, start ? this.stream > 24 ? 3 : 4 : 5), startTotal = startComputedValue * 8 + startComputedValue2;
				if (this.layout !== startTotal) {
					this.layout = startTotal;
					this.lanes.fill(0);
					for (let startNumericValue = 0; startNumericValue < startComputedValue2; startNumericValue++) {
						let startProduct = Math.round(startNumericValue * (startComputedValue - 1) / Math.max(1, startComputedValue2 - 1)) * 2;
						this.lanes[startProduct] = this.lanes[startProduct + 1] = 1;
					}
				}
				left[0] = start ? 254 : 320;
			}
			for (let startNumericValue = 0; startNumericValue < 5; startNumericValue++) this.threshold[startNumericValue] = count[startNumericValue] > left[startNumericValue] ? Math.round(61440 * left[startNumericValue] / count[startNumericValue]) : 65536;
		}
		keep(keep) {
			if (!this.dense) return true;
			if (this.stream && keep.src === 0) return !this.lanes[(keep.coat || 0) % this.stream] || !this.left[0] ? false : (this.left[0]--, true);
			let keepSource = keep.src, threshold = this.threshold[keepSource];
			return threshold === 65536 ? true : !this.left[keepSource] || Math.imul(keep.seq, 2654435761) >>> 16 >= threshold ? false : (this.left[keepSource]--, true);
		}
	}, oneConst = 1, twoConst = 2, fourConst = 4, eightConst = 8, constantValue35 = 16, constantValue36 = 32, constantValue37 = 64, constantValue38 = 128;
	function chosenHelper55(textValue13) {
		return textValue13 === "nova" || textValue13 === "plasma" ? oneConst : textValue13 === "glacier" ? twoConst : textValue13 === "arc" ? fourConst : textValue13 === "rail" ? constantValue35 : textValue13 === "seeker" || textValue13 === "prism" || textValue13 === "disk" ? eightConst : 0;
	}
	function computedHelper6(index) {
		let entry = index.kit;
		return (entry.fire ? oneConst : 0) | (entry.ice ? twoConst : 0) | (entry.spark ? fourConst : 0) | (entry.split ? eightConst : 0) | (entry.through ? constantValue35 : 0) | (entry.core ? constantValue36 : 0) | (index.modules.length ? constantValue37 : 0);
	}
	function chosenHelper56(index, entry) {
		let computedValue = index | entry;
		return computedValue & constantValue37 || computedValue & computedValue - 1 ? computedValue : 0;
	}
	function computedHelper7(index, entry, timeValue) {
		if (timeValue.src === 0) return entry;
		if (timeValue.src !== 4 || !(index & constantValue37)) return 0;
		let count = chosenHelper55(timeValue.gun), chosenValue = count & oneConst ? index & twoConst : count & twoConst ? index & fourConst : count & fourConst ? index & oneConst : 0;
		return count | chosenValue | constantValue38;
	}
	function chosenHelper57(index, entry) {
		if (entry.src === 3) return "leadPin";
		let timeValue = entry.gun, count = index.kit;
		if (timeValue === "seeker") return "cluster";
		if (timeValue === "nova" || timeValue === "plasma") return count.ice && count.fire ? "breachShell" : "bomb";
		if (timeValue === "glacier" || timeValue === "rail") return "lance";
		if (timeValue === "arc" || timeValue === "disk" || timeValue === "prism") return "triBlade";
		if (entry.src !== 0) return "slug";
		let fallbackValue = entry.coat || 0;
		return index.rounds > 3 && fallbackValue % 5 !== 0 ? "slug" : count.fire && count.ice ? "breachShell" : count.split ? "cluster" : count.ice || count.through ? "lance" : count.fire ? "bomb" : count.spark ? "triBlade" : "slug";
	}
	function productHelper6(textValue13, numericValue22, timeValue) {
		return (textValue13 === "leadPin" ? .46 : textValue13 === "slug" ? .83 : textValue13 === "triBlade" ? .6 : textValue13 === "lance" ? .52 : textValue13 === "breachShell" ? .435 : .416) * (1 - .17 * clamp((numericValue22 - 14) / 32, 0, 1) - .11 * clamp((numericValue22 - 46) / 70, 0, 1) - .08 * clamp((numericValue22 - 116) / 140, 0, 1));
	}
	function productHelper7(numericValue22, numericValue23) {
		let clampedValue = clamp((numericValue22 - 1.24) / Math.max(1, numericValue23 - 1.24), 0, 1);
		return 4 * clampedValue * (1 - clampedValue) * Math.min(1.82, numericValue23 * .135);
	}
	var { min: minFn3, max: maxFn6, sin: sinFn13, cos: math55, abs: math56, PI: math57 } = Math, vector37 = new threeNamespace13(0, 1, 0), vector38 = new threeNamespace13(), quaternion2 = new threeNamespace12(), quaternion3 = new threeNamespace12(), matrix43 = new threeNamespace18(), vector39 = new threeNamespace13(), vector310 = new threeNamespace13(), handler61 = (index) => clamp(index, 0, 1), handler62 = (index) => 1 - (1 - handler61(index)) ** 3, constantValue39 = 16755750, constantValue40 = 16775110, constantValue41 = 10287871, handler63 = (textValue13) => textValue13 === "nova" || textValue13 === "plasma", hash01 = (hash012) => (Math.imul(hash012 + 736, 2654435761) >>> 0) / 4294967296;
	function pushInstance(pushInstance2, pushInstance3, pushInstance4, pushInstance5, pushInstance6, pushInstance7, pushInstance8, pushInstance9, pushInstance10, pushInstance11, pushInstance12 = 0, pushInstance13) {
		quaternion2.setFromUnitVectors(vector37, vector38.set(pushInstance7, pushInstance8, -pushInstance9).normalize());
		pushInstance12 && quaternion2.multiply(quaternion3.setFromAxisAngle(vector37, pushInstance12));
		pushInstance2.push(pushInstance3, matrix43.compose(vector39.set(pushInstance4, pushInstance5, -pushInstance6), quaternion2, vector310.set(pushInstance10, pushInstance11, pushInstance10)), pushInstance13);
	}
	function helperFunction60(index, numericValue22, numericValue23, numericValue24, numericValue25, numericValue26, numericValue27, numericValue28, colorValue) {
		let ratio = 1 / Math.max(.01, Math.hypot(numericValue25, numericValue26, numericValue27));
		pushInstance(index, "fx-plume", numericValue22 - numericValue25 * ratio * numericValue28 * .52, numericValue23 - numericValue26 * ratio * numericValue28 * .52, numericValue24 - numericValue27 * ratio * numericValue28 * .52, numericValue25, numericValue26, numericValue27, numericValue28 * .27, numericValue28 * 1.31, 0, colorValue);
		index.at("light", numericValue22, numericValue23, -numericValue24, numericValue28 * .93, numericValue28 * .93, 1, 0, -.57, 0, colorValue);
	}
	var GameClass41 = class {
		constructor(entry) {
			this.b = entry;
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
			this.wake = new GameClass39();
			this.glints = 0;
			this.arcs = 0;
			this.wisps = 0;
			this.warnings = false;
			this.distance = 0;
			this.raid = new GameClass38();
		}
		band(band, band2, band3) {
			if (!(band3 < 2.48 || band3 > this.limit || !this.gaps)) if (this.pairD < 0 || Math.abs(band3 - this.pairD) > .24) {
				if (this.hi - this.lo > .28 && this.pairD > 0) return;
				this.lo = this.hi = band;
				this.loY = this.hiY = band2;
				this.pairD = band3;
			} else band < this.lo ? (this.lo = band, this.loY = band2) : band > this.hi && (this.hi = band, this.hiY = band2);
		}
		bridge(bridge, bridge2, bridge3) {
			let bridgeDifference = this.hi - this.lo;
			if (this.pairD < 0 || bridgeDifference < .29 || bridgeDifference > 3.78 || bridge2 <= .08 || !this.gaps) return;
			let bridgeProduct2 = (this.hi + this.lo) * .5, bridgeProduct3 = (this.hiY + this.loY) * .5, pairD = this.pairD, bridgeComputedValue = Math.min(1, bridgeDifference * .86 + .16), bridgeProduct4 = (this.warnings ? .57 : .94) * Math.min(1, bridge2), bridgeConditionFlag = (this.main & fourConst) !== 0, bridgeChosenValue3 = bridgeConditionFlag ? 3783935 : 7008511, bridgeComputedValue2 = Math.floor(bridge3 * 11);
			for (let bridgeItem of [-1, 1]) {
				let bridgeChosenValue = bridgeItem < 0 ? this.lo : this.hi, bridgeChosenValue2 = bridgeItem < 0 ? this.loY : this.hiY, bridgeTotal = .52 + .21 * sinFn13(this.pulse * 6.28), bridgeTotal2 = bridgeChosenValue + bridgeItem * bridgeTotal * bridgeComputedValue;
				if (bridge.push(bridgeChosenValue, bridgeChosenValue2, -pairD, bridgeTotal2, bridgeChosenValue2 + .23 * bridgeComputedValue, -pairD + .66 * bridgeComputedValue, .146 * bridgeComputedValue, bridgeChosenValue3, bridgeProduct4, 7.2, 15794175), bridge.push(bridgeTotal2, bridgeChosenValue2 + .23 * bridgeComputedValue, -pairD + .66 * bridgeComputedValue, bridgeChosenValue + bridgeItem * .2 * bridgeComputedValue, bridgeChosenValue2 + .1, -pairD + 1.37 * bridgeComputedValue, .168 * bridgeComputedValue, bridgeChosenValue3, bridgeProduct4, 0, 15532031), this.main & twoConst && pushInstance(this.b, "prong", bridgeTotal2, bridgeChosenValue2 + .21, -.68 * bridgeComputedValue + pairD, -bridgeItem * .29, -.06, 1, .35 * bridgeComputedValue, .45 * bridgeComputedValue, bridge3 * 4), bridgeConditionFlag) {
					let bridgeProduct = (hash01(bridgeComputedValue2 + 3 * bridgeItem) - .45) * .34, bridgeTotal = bridgeChosenValue + (bridgeProduct2 - bridgeChosenValue) * .42, bridgeTotal2 = bridgeChosenValue2 + (bridgeProduct3 - bridgeChosenValue2) * .6 + .13 + bridgeProduct;
					bridge.push(bridgeChosenValue, bridgeChosenValue2, -pairD, bridgeTotal, bridgeTotal2, -pairD + .15, .089, 6868223, bridgeProduct4, 7.2, 16121855);
					bridge.push(bridgeTotal, bridgeTotal2, -pairD + .15, bridgeProduct2, bridgeProduct3 + .21, -pairD + .31, .109, 3844863, bridgeProduct4, 7.2, 15532031);
				}
			}
		}
		reset() {
			this.raid.reset();
			this.strikes.length = 0;
			this.last = -10;
		}
		push(push, push2, push3, push4, push5, push6 = -1, push7 = 0, push8 = false) {
			this.strikes.length >= 9 && this.strikes.shift();
			this.strikes.push({
				kind: push,
				x: push2,
				y: push3,
				d: push4,
				age: 0,
				size: push5,
				stamp: push6,
				recipe: push7,
				critical: push8
			});
		}
		effect(effect) {
			if (effect.k === "bullet" && effect.reaction === "dodge" && effect.color === 12451071) {
				this.push("dust", effect.x, .14, 0, .68);
				return;
			}
			if (effect.k === "shock" && effect.reaction === "intercept") {
				this.push("break", effect.x, effect.y, effect.d, .63);
				return;
			}
			if (effect.k === "guard" || effect.k === "loss") {
				effect.reaction && effect.reaction !== "penalty" && this.push("smash", effect.x, .71, .3, .6);
				return;
			}
			if (effect.k !== "frag" && effect.k !== "hit" || effect.d < 1 || effect.d > 40 || effect.k === "hit" && effect.owner !== 0 && effect.owner !== 4) return;
			let text = effect.text, effectFallbackValue = effect.owner === 0 || effect.owner === 4, effectChosenValue = effect.k !== "hit" || !effectFallbackValue ? -1 : text === "arc" ? 3 : text === "nova" || text === "plasma" ? 1 : text === "glacier" ? 2 : text === "seeker" || text === "prism" || text === "disk" ? 4 : text === "rail" ? 5 : this.payload, effectChosenValue2 = effectChosenValue >= 0 ? chosenHelper56(this.kit, chosenHelper55(text)) : 0, effectConditionFlag = effectChosenValue === 1, effectChosenValue3 = effectChosenValue === 2 || effectChosenValue !== 3 && effect.surface === "glass" && !effectConditionFlag ? "ice" : effectConditionFlag ? "fire" : effect.k === "frag" ? "dust" : "break", effectChosenValue4 = effectChosenValue >= 0 ? maxFn6(.8, effect.d - minFn3(1.22, effect.n * .81)) : effect.d, effectChosenValue5 = effectConditionFlag ? .79 : effect.k === "frag" ? Math.min(.76, .42 + effect.n * .14) : .39;
			for (let effectDifference = this.strikes.length - 1; effectDifference >= 0; effectDifference--) {
				let strike = this.strikes[effectDifference];
				if (strike.age > .085) break;
				if (Math.abs(strike.x - effect.x) < 1.15 && Math.abs(strike.d - effectChosenValue4) < 1.3) {
					effectChosenValue >= 0 && (strike.stamp = effectChosenValue, strike.d = effectChosenValue4, strike.recipe = effectChosenValue2, strike.critical ||= !!effect.critical);
					(effectConditionFlag || strike.kind === "break" || strike.kind === "dust" && effectChosenValue3 === "ice") && (strike.kind = effectChosenValue3);
					strike.size = maxFn6(strike.size, effectChosenValue5);
					return;
				}
			}
			this.push(effectChosenValue3, effect.x, effect.y, effectChosenValue4, effectChosenValue5, effectChosenValue, effectChosenValue2, !!effect.critical);
		}
		start(start, start2, start3) {
			this.warnings = !!(start.warning || start.hazards.length);
			this.kit = computedHelper6(start);
			this.main = chosenHelper56(this.kit, chosenHelper55(start.load.gun));
			this.pairD = -1;
			this.hi = this.lo = 0;
			this.pulse = start.elapsed * 2.35 % 1;
			this.gaps = this.main & fourConst || this.main & twoConst && this.main & eightConst ? 1 : 0;
			this.limit = minFn3(4.3 + this.pulse * 9.65, start.gate ? start.gate.d - .85 : 18, start.boss ? start.boss.d - 1.55 : 18);
			this.slots = start.firedSlots || 1;
			this.cages = start2 > 110 ? start3 ? 4 : 6 : start3 ? 9 : 14;
			this.payload = start.kit.fire && start.kit.ice ? 0 : start.kit.spark ? 3 : start.kit.ice ? 2 : start.kit.fire ? 1 : start.kit.split ? 4 : start.kit.through ? 5 : 0;
			this.amount = start2;
			this.fullness = clamp((start2 - 58) / 124, 0, 1);
			this.wake.start(start);
			this.glints = start3 ? 16 : 26;
			this.arcs = start3 ? 4 : 7;
			this.wisps = start3 ? 8 : 15;
			this.rich = start2 > 100 ? start3 ? 2 : 4 : start3 ? 6 : 10;
			this.distance = start.engagement;
			start.boss && (this.distance = minFn3(this.distance, start.boss.d));
			for (let enemy of start.enemies) enemy.d > 3 && enemy.hp > 0 && math56(enemy.x - start.x) < 2.8 && (this.distance = minFn3(this.distance, enemy.d));
		}
		fly(entry, timeValue, numericValue23, numericValue24, numericValue25, numericValue22, numericValue26, colorValue, lengthValue) {
			let blueChannel = this.b, factor = chosenHelper57(entry, timeValue), fallbackValue = timeValue.seq || 0, conditionFlag2 = this.amount > 95, fallbackValue2 = factor !== "slug" && factor !== "leadPin" && factor !== "triBlade" && this.rich > 0 && numericValue25 < 20 && (!conditionFlag2 || fallbackValue % 4 === 0), xCoord = productHelper6(factor, this.amount, this.warnings), fallbackValue3 = factor === "bomb" || factor === "breachShell", chosenValue = fallbackValue2 ? factor : fallbackValue3 ? "shellLite" : factor === "lance" ? "icicle" : factor === "cluster" ? "triBlade" : factor, chosenValue2 = fallbackValue2 ? xCoord * (factor === "lance" ? 1.12 : 1) : fallbackValue3 ? xCoord * 1.37 : factor === "lance" ? xCoord * 1.45 : factor === "cluster" ? xCoord * 1.36 : xCoord, blueChannel2 = timeValue.vx, localValue15 = timeValue.vd, localValue16 = timeValue.vy;
			if (fallbackValue3) {
				let chosenValue = handler63(timeValue.gun) || this.amount < 82 ? 1 : .17, product3 = chosenValue * productHelper7(numericValue25, this.distance);
				localValue16 += localValue15 * (chosenValue * productHelper7(numericValue25 + .18, this.distance) - product3) / .18;
				numericValue24 += product3;
			}
			let wake = this.wake, conditionFlag3 = timeValue.src === 0;
			wake.sample(timeValue, numericValue23, numericValue24, numericValue25, localValue16);
			let localValue17 = chosenHelper53(entry, timeValue), localValue18 = chosenHelper54(entry, timeValue), chosenValue5 = localValue17 < 0 ? dataObject38[localValue18] : items85[localValue17], front = wake.front, fallbackValue4 = localValue17 === 3 || !!(conditionFlag3 && entry.kit.spark && front && fallbackValue % 3 === 0), chosenValue7 = conditionFlag3 ? (.258 - .064 * this.fullness) * (localValue17 === 1 ? 1.23 : localValue17 === 3 ? 1.28 : localValue17 === 2 ? 1.14 : 1) : timeValue.src === 3 ? .068 : .104, product5 = (conditionFlag3 ? 1 - .165 * this.fullness : timeValue.src === 3 ? .34 : .58) * (1 - .28 * handler61((numericValue25 - 21) * .14)), fallbackValue5 = conditionFlag3 && wake.joined && !front, chosenValue6 = localValue17 < 0 ? 15859711 : items86[localValue17], chosenValue8 = numericValue26 > .08 ? computedHelper7(this.kit, this.main, timeValue) : 0;
			conditionFlag3 && chosenValue8 && this.gaps && this.band(numericValue23, numericValue24, numericValue25);
			let fallbackValue6 = timeValue.coat || 0, conditionFlag4 = fallbackValue6 >> 1 === 0, fallbackValue7 = chosenValue8 !== 0 && (!conditionFlag3 || this.slots < 5 || conditionFlag4);
			if (wake.sd - wake.ed > .04 && (conditionFlag3 || timeValue.src === 4 || !conditionFlag2)) if (fallbackValue7) {
				let chosenValue = fallbackValue5 ? 1 : 0, innerIndex = chosenValue8, chosenValue2 = chosenValue8 & constantValue38 ? conditionFlag2 ? .64 : .92 : 1, chosenValue3 = fallbackValue5 ? 1.86 : 1.12, total2 = 8 + innerIndex * 2 + chosenValue + (numericValue22 * chosenValue3 + (wake.lane >> 1) * .159) % 1, product3 = (conditionFlag3 ? chosenValue7 : .239) * (conditionFlag2 ? 1.75 : 1.47) * chosenValue2, chosenValue4 = conditionFlag3 ? product5 * .99 : conditionFlag2 ? .72 : .97, chosenValue5 = chosenValue8 & oneConst ? 16745489 : chosenValue8 & twoConst ? 2137828 : chosenValue8 & fourConst ? 5399292 : chosenValue8 & eightConst ? 48060 : 16759602, chosenValue6 = chosenValue8 & twoConst && chosenValue8 & fourConst && !(chosenValue8 & oneConst) ? 8484351 : chosenValue8 & twoConst ? 6810623 : chosenValue8 & fourConst ? 6669311 : chosenValue8 & eightConst ? 11730935 : chosenValue8 & constantValue38 ? 9562879 : 16772501;
				if (fallbackValue5) lengthValue.stroke(wake.lane, wake.sx, wake.sy, wake.sd, wake.ex, wake.ey, wake.ed, product3, chosenValue5, chosenValue4, total2, chosenValue6);
				else {
					let minFn3Result = minFn3(numericValue25 - .94, maxFn6(wake.sd - wake.ed, timeValue.src === 4 ? conditionFlag2 ? 1.7 : 2.92 : minFn3(3.82, localValue15 * (entry.firedGap || entry.reload) * .49)));
					if (minFn3Result > .04) {
						let chosenValue = fallbackValue3 ? numericValue24 - timeValue.vy / localValue15 * minFn3Result + (handler63(timeValue.gun) || !conditionFlag2 ? 1 : .17) * (productHelper7(numericValue25 - minFn3Result, this.distance) - productHelper7(numericValue25, this.distance)) : numericValue24 - localValue16 / localValue15 * minFn3Result;
						lengthValue.push(numericValue23, numericValue24, -numericValue25, numericValue23 - minFn3Result * blueChannel2 / localValue15, chosenValue, -numericValue25 + minFn3Result, product3, chosenValue5, chosenValue4, total2, chosenValue6);
					}
				}
			} else {
				let fallbackValue = chosenValue8 !== 0 && conditionFlag3, chosenValue = fallbackValue ? chosenValue7 * .91 : chosenValue7, chosenValue2 = fallbackValue ? product5 * .94 : product5, chosenValue3 = numericValue26 > .06 ? (numericValue22 * (localValue17 === 3 ? 1.1 : fallbackValue5 ? 4.35 : 2.67) + (localValue17 === 3 ? (timeValue.coat || 0) * .217 : (wake.lane >> 1) * .061)) % 1 : .35, chosenValue4 = conditionFlag3 && numericValue26 > .08 ? 8 + localValue17 * 2 + Number(fallbackValue5) + chosenValue3 : 6 + Number(fallbackValue5) + chosenValue3;
				fallbackValue5 && numericValue26 > .08 ? colorValue.stroke(wake.lane, wake.sx, wake.sy, wake.sd, wake.ex, wake.ey, wake.ed, chosenValue, chosenValue5, chosenValue2, chosenValue4, chosenValue6) : colorValue.push(wake.sx, wake.sy, -wake.sd, wake.ex, wake.ey, -wake.ed, chosenValue, chosenValue5, chosenValue2 * (numericValue26 > .08 ? 1 : .48), chosenValue4, chosenValue6);
			}
			if (numericValue26 > .08 && numericValue25 < 31 && (front || conditionFlag3 && fallbackValue % 7 === 0 || !conditionFlag2 && timeValue.src === 4)) {
				if (this.glints > 0) {
					this.glints--;
					let product3 = (front ? 1.62 : .92) * (1 - .28 * this.fullness);
					blueChannel.at("light", numericValue23, numericValue24, -numericValue25, product3, product3, 1, 0, -.59, 0, chosenValue5);
				}
				fallbackValue4 && this.arcs > 0 ? (this.arcs--, this.ion(colorValue, numericValue23, numericValue24, numericValue25, blueChannel2 / localValue15, localValue16 / localValue15, fallbackValue, numericValue22, front)) : localValue17 > 0 && localValue17 !== 3 && this.wisps > 0 && (this.wisps--, this.wisp(localValue17 === 1 ? "ember" : localValue17 === 2 ? "frost" : localValue17 === 4 ? "wing" : "metal", numericValue23, numericValue24, numericValue25, blueChannel2 / localValue15, localValue16 / localValue15, numericValue22, fallbackValue));
			}
			if (!wake.body) return;
			if (fallbackValue7 && this.cages && numericValue25 > 1.85 && numericValue25 < 24 && (!conditionFlag2 || front || timeValue.src === 4)) {
				this.cages--;
				let total2 = numericValue22 * 6.2 + numericValue25 * .58 + fallbackValue6 * 2.4, product3 = (conditionFlag2 ? .328 : .452) * (chosenValue8 & constantValue38 ? 1.04 : 1), chosenValue = chosenValue8 & oneConst ? "meltCage" : chosenValue8 & eightConst ? "forkCage" : "ionCage";
				if (factor === "slug" || factor === "leadPin" || factor === "triBlade" || factor === "lance" && !fallbackValue2) {
					pushInstance(blueChannel, chosenValue, numericValue23, numericValue24, numericValue25, blueChannel2, localValue16, localValue15, product3, product3 * 1.28, total2);
					return;
				}
				let product5 = product3 * .74;
				pushInstance(blueChannel, chosenValue, numericValue23 - blueChannel2 / localValue15 * product5, numericValue24 - localValue16 / localValue15 * product5, numericValue25 - product5, blueChannel2, localValue16, localValue15, product3 * 1.09, product3 * .71, total2);
			}
			if (conditionFlag3 && numericValue26 > .08 && numericValue25 < 31 && (!conditionFlag2 || front && fallbackValue % 3 === 0) && numericValue25 > (localValue17 === 5 ? 3.1 : 1.7)) {
				let product5 = (1 - .21 * this.fullness) * (this.warnings ? .86 : 1), product6 = (localValue17 === 2 ? 1.67 : localValue17 === 5 ? 2.42 : localValue17 === 1 ? .94 : .83) * product5, chosenValue = fallbackValue3 ? .32 : .13, difference = numericValue23 - blueChannel2 / localValue15 * chosenValue, difference2 = numericValue24 - localValue16 / localValue15 * chosenValue, difference3 = numericValue25 - chosenValue, difference4 = difference - blueChannel2 / localValue15 * product6, difference5 = difference2 - localValue16 / localValue15 * product6;
				if (localValue17 === 4 || localValue17 === 2 || localValue17 === 5) {
					let product3 = (localValue17 === 5 ? .19 : localValue17 === 4 ? .195 : .345) * product5;
					for (let computedValue = -1; computedValue <= 1; computedValue += 2) {
						let chosenValue = localValue17 === 5 || localValue17 === 4 ? .19 * product5 : 0;
						colorValue.push(difference + computedValue * chosenValue, difference2, -difference3, difference4 + computedValue * product3, difference5 + .013, -difference3 + product6, .093 * product5, chosenValue5, .96, 0, chosenValue6);
					}
				} else localValue17 === 1 ? colorValue.push(difference, difference2, -difference3, difference4, difference5, -difference3 + product6 * 1.32, .241 * product5, 16742922, .97, 0, 16774036) : localValue17 === 0 && colorValue.push(difference, difference2, -difference3, difference4, difference5, -difference3 + product6, .155 * product5, chosenValue5, .97, 0, chosenValue6);
			}
			fallbackValue2 && this.rich--;
			let chosenValue3 = factor === "triBlade" || factor === "cluster" ? numericValue22 * 9 + fallbackValue : factor === "lance" ? .63 : fallbackValue3 ? numericValue25 * .42 + fallbackValue : 0;
			if (pushInstance(blueChannel, chosenValue, numericValue23, numericValue24, numericValue25, blueChannel2, localValue16, localValue15, chosenValue2, chosenValue2 * (factor === "slug" && conditionFlag2 ? 1.24 : 1), chosenValue3), factor === "slug" && front && numericValue25 < 24 && numericValue26 > .06 && pushInstance(blueChannel, "spark", numericValue23 - blueChannel2 * .009, numericValue24 - localValue16 * .009, numericValue25 - localValue15 * .009, blueChannel2, localValue16, localValue15, .081, .51, 0, constantValue40), !fallbackValue2 || numericValue26 < .08) return;
			let ratio = chosenValue2 * 1.15 / Math.max(1, Math.hypot(blueChannel2, localValue16, localValue15)), chosenValue4 = fallbackValue3 ? constantValue39 : constantValue41;
			if (helperFunction60(blueChannel, numericValue23 - blueChannel2 * ratio, numericValue24 - localValue16 * ratio, numericValue25 - localValue15 * ratio, blueChannel2, localValue16, localValue15, xCoord * .83, chosenValue4), !this.warnings && (blueChannel.at("shadow", numericValue23, .043, -numericValue25, xCoord * 1.44, 1, xCoord * 1.91), fallbackValue3)) for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
				let total2 = .94 + .33 * numericValue22, product3 = productHelper8(numericValue22, numericValue25) * xCoord;
				blueChannel.at("fx-mist", numericValue23 - blueChannel2 * ratio * total2, numericValue24 - localValue16 * ratio * total2, -numericValue25 + localValue15 * ratio * total2, product3, product3, product3, 0, 0, numericValue25);
			}
		}
		ion(entry, numericValue23, numericValue24, numericValue25, numericValue26, numericValue27, numericValue22, numericValue28, lengthValue) {
			let blueChannel = this.b, numericValue29 = 1, total5 = Math.floor(numericValue28 * 14) + numericValue22 * 17, computedValue = Math.min(numericValue25 - .84, lengthValue ? 3.42 : 2.2);
			if (computedValue < .42) return;
			let chosenValue2 = numericValue22 & 1 ? 1 : -1, numericValue23Value = numericValue23, numericValue24Value = numericValue24, numericValue25Value = numericValue25;
			for (let numericValue22 = 1; numericValue22 <= 5; numericValue22++) {
				let product3 = numericValue22 * .2, product5 = product3 * computedValue, chosenValue = numericValue22 === 5 ? 0 : (numericValue22 % 2 ? 1 : -1) * (.213 + .22 * hash01(total5 * 5 + numericValue22)) * numericValue29 * chosenValue2, total3 = numericValue23 - product5 * numericValue26 + chosenValue, total4 = numericValue24 - product5 * numericValue27 + chosenValue * .42, difference = numericValue25 - product5;
				if (entry.push(numericValue23Value, numericValue24Value, -numericValue25Value, total3, total4, -difference, .107 * numericValue29, 5815551, .96 * numericValue29, 7.14, 15269887), numericValue22 === 2 || numericValue22 === 4) {
					let total2 = total3 + chosenValue2 * (.21 + .24 * hash01(total5 + numericValue22)) * numericValue29;
					entry.push(total3, total4, -difference, total2, total4 + .14, -difference + .28, .051 * numericValue29, 10214655, .88 * numericValue29, 6.3, 16580607);
					blueChannel.at("spark", total2, total4 + .14, -difference + .28, .046 * numericValue29, .071 * numericValue29, .053 * numericValue29, numericValue28 * 5, 0, numericValue28, 11534335);
				}
				numericValue23Value = total3;
				numericValue24Value = total4;
				numericValue25Value = difference;
			}
		}
		wisp(wisp, wisp2, wisp3, wisp4, wisp5, wisp6, wisp7, wisp8) {
			let blueChannel = this.b, wispNumericValue2 = 1;
			for (let wispNumericValue = 0; wispNumericValue < 2; wispNumericValue++) {
				let wispTotal = wisp8 * 1.37 + wispNumericValue * math57 + wisp7 * 6, wispTotal2 = .3 + (wisp7 * 3 + wisp8 * .32 + wispNumericValue * .5) % 1 * .83, wispTotal3 = wisp2 - wisp5 * wispTotal2 + math55(wispTotal) * wispTotal2 * .27 * wispNumericValue2, wispTotal4 = wisp3 - wisp6 * wispTotal2 + sinFn13(wispTotal) * wispTotal2 * .23 * wispNumericValue2;
				wisp === "ember" ? blueChannel.at("fx-hot", wispTotal3, wispTotal4, -wisp4 + wispTotal2, .065 * wispNumericValue2, .058 * wispNumericValue2, .121 * wispNumericValue2, wispTotal, 0, wisp7, wispNumericValue ? constantValue39 : constantValue40) : wisp === "frost" ? pushInstance(blueChannel, "prong", wispTotal3, wispTotal4, wisp4 - wispTotal2, wisp5, wisp6, 1, .169 * wispNumericValue2, .156 * wispNumericValue2, wispTotal) : blueChannel.at("spark", wispTotal3, wispTotal4, -wisp4 + wispTotal2, .043 * wispNumericValue2, .056 * wispNumericValue2, .143 * wispNumericValue2, wispTotal, 0, wisp7, constantValue41);
			}
		}
		draw(draw, draw2, draw3, draw4, draw5, draw6) {
			if (draw4 > 0) {
				this.gaps && this.bridge(draw6, draw4, draw3);
				let cast = draw.fusion.cast;
				cast && cast.at !== this.last && (this.last = cast.at, cast.combo.recipe.shape === "ring" && this.push(cast.combo.recipe.bonus === "break" ? "smash" : "fire", cast.x, cast.y, cast.d, 1.07));
				cast && draw.elapsed - cast.at < .29 && this.combination(cast, draw.elapsed - cast.at);
			}
			let drawConstantValue = 0;
			for (let drawNumericValue = 0; drawNumericValue < this.strikes.length; drawNumericValue++) {
				let strike = this.strikes[drawNumericValue];
				strike.age += draw2;
				!(strike.age > .65) && (this.strikes[drawConstantValue++] = strike, draw4 > 0 && this.strikes.length - drawNumericValue <= (this.warnings ? 2 : draw5 ? 4 : 7) && this.burst(strike, draw4, draw5, draw6));
			}
			this.strikes.length = drawConstantValue;
			this.inbound(draw, draw3);
		}
		combination(combination, combination2) {
			if (combination.d < 2 || this.warnings && combination2 > .12) return;
			let blueChannel = this.b, shape = combination.combo.recipe.shape, radius = handler62(combination2 / .31), combinationComputedValue = Math.min(this.warnings ? 2 : 9, combination.lines.length);
			for (let combinationNumericValue = 0; combinationNumericValue < combinationComputedValue; combinationNumericValue++) {
				let line = combination.lines[combinationNumericValue], combinationChosenValue = shape === "relay" ? handler61((combination2 - combinationNumericValue * .025) * 7) : radius, combinationTotal = line.x + (line.tx - line.x) * combinationChosenValue, combinationTotal2 = line.d + (line.td - line.d) * combinationChosenValue, combinationTotal3 = line.y + (line.ty - line.y) * combinationChosenValue, combinationDifference = line.tx - line.x, combinationDifference2 = line.td - line.d;
				if (combinationTotal2 < 2.3 || combinationChosenValue <= 0) continue;
				let combinationProduct = (this.warnings ? .21 : .398) * (1 - .49 * combinationChosenValue), combinationChosenValue2 = shape === "rail" || shape === "cross" ? "lance" : shape === "fork" || shape === "relay" ? "wingDart" : combination.combo.recipe.bonus === "slow" ? "prong" : "shellLite";
				pushInstance(blueChannel, combinationChosenValue2, combinationTotal, combinationTotal3, combinationTotal2, combinationDifference, line.ty - line.y, combinationDifference2, combinationProduct, combinationProduct, combination2 * 13 + combinationNumericValue);
				this.warnings || blueChannel.at("light", combinationTotal, combinationTotal3, -combinationTotal2, combinationProduct * 1.47, combinationProduct * 1.47, 1, 0, -.6, 0, combinationChosenValue2 === "shellLite" ? constantValue39 : constantValue41);
			}
		}
		burst(burst, burst2, burst3, burst4) {
			let { x: burstValue2, y: burstValue3, d: burstValue4, age: burstValue5, kind: burstValue } = burst, blueChannel = this.b, warnings = this.warnings, burstProduct3 = burst.size * minFn3(1, burst2) * (warnings ? .53 : 1), recipe = burst.recipe, burstChosenValue = recipe & oneConst ? 1 : recipe & twoConst ? 2 : recipe & fourConst ? 3 : recipe & eightConst ? 4 : recipe & constantValue35 ? 5 : burst.stamp;
			if (burstChosenValue >= 0 && burstValue5 < .171) {
				let burstRatio = burstValue5 / .171, burstDifference2 = 1 - burstRatio, burstProduct = (.74 + burstProduct3 * 1.64) * (.88 + .32 * handler62(burstRatio * 1.93)) * (warnings ? .73 : 1);
				if (burst4.push(burstValue2, burstValue3, -burstValue4 + .12, burstValue2, burstValue3, -burstValue4 + .12, burstProduct, items85[burstChosenValue], (warnings ? .62 : .98) * Math.min(1, burst2), 24 + burstChosenValue + burstRatio, items86[burstChosenValue]), recipe && burstValue5 < .145) {
					let burstProduct3 = (recipe & constantValue36 && burst.critical ? 1.6 : 1) * burstProduct * (warnings ? .45 : .78), burstTotal2 = burstValue2 + burstRatio * 1.75, burstChosenValue = warnings ? 2 : recipe & eightConst ? 5 : 3;
					for (let burstNumericValue = 0; burstNumericValue < burstChosenValue; burstNumericValue++) {
						let burstTotal = burstTotal2 + 2 * math57 * burstNumericValue / burstChosenValue, burstValue = math55(burstTotal), sinFn13Result = sinFn13(burstTotal), burstDifference = burstValue4 - .22 - burstNumericValue * .027, burstProduct = (.35 + burstRatio * .83) * burstProduct3, burstProduct2 = (.09 + .21 * burstRatio) * burstProduct3;
						recipe & twoConst ? pushInstance(blueChannel, "prong", burstValue2 + burstValue * burstProduct, burstValue3 + sinFn13Result * burstProduct * .75, burstDifference, burstValue, sinFn13Result, .14, .35 * burstProduct3 * burstDifference2, .39 * burstProduct3 * burstDifference2, burstTotal) : burst4.push(burstValue2 + burstValue * burstProduct, burstValue3 + sinFn13Result * burstProduct * .73, -burstDifference, burstValue2 + burstValue * burstProduct2, burstValue3 + sinFn13Result * burstProduct2 * .73, -burstDifference, .114 * burstProduct3 * burstDifference2, recipe & eightConst ? 3473368 : 16768352, burstDifference2, 0, 16776170);
					}
				}
				if ((burstChosenValue === 3 || recipe & fourConst) && burstValue5 < .114 && !warnings) {
					let burstTotal3 = .83 + burstProduct3 * .86;
					for (let burstNumericValue = 0; burstNumericValue < 3; burstNumericValue++) {
						let burstTotal = burstNumericValue * 2.094 + burstValue2 * .6, burstValue = math55(burstTotal), sinFn13Result = sinFn13(burstTotal), burstDifference = burstValue2 + burstValue * burstTotal3 * .59 - sinFn13Result * .14, burstTotal2 = burstValue3 + sinFn13Result * burstTotal3 * .51 + burstValue * .14;
						burst4.push(burstValue2, burstValue3, -burstValue4 + .13, burstDifference, burstTotal2, -burstValue4 + .14, .098, items85[3], burstDifference2, 7.1, items86[3]);
						burst4.push(burstDifference, burstTotal2, -burstValue4 + .14, burstValue2 + burstValue * burstTotal3, burstValue3 + sinFn13Result * burstTotal3, -burstValue4 + .2, .077, items85[3], burstDifference2, 7.1, items86[3]);
					}
				}
			}
			let burstConditionFlag = burstValue === "smash", burstFallbackValue = burstValue === "ice" || burstConditionFlag || !!(recipe & twoConst), burstChosenValue2 = burstConditionFlag ? .127 : 0, burstDifference = burstValue5 - burstChosenValue2;
			if (burstFallbackValue && burstValue5 < .48) {
				let burstProduct2 = handler62(burstValue5 / .09) * (1 - handler61((burstValue5 - (burstConditionFlag ? .134 : .245)) / .21)) * burstProduct3;
				for (let burstNumericValue = 0; burstNumericValue < (warnings ? 3 : burst3 ? 6 : 9); burstNumericValue++) {
					let burstProduct = burstNumericValue * 2.4, burstTotal = .77 + .52 * hash01(burstNumericValue);
					pushInstance(blueChannel, "prong", burstValue2 + math55(burstProduct) * burstProduct2, .086, -sinFn13(burstProduct) * burstProduct2 + burstValue4, math55(burstProduct) * .55, .86, sinFn13(burstProduct) * .52, burstProduct2 * .87, burstProduct2 * burstTotal, burstProduct);
				}
			}
			if (burstDifference < 0) return;
			let burstFallbackValue2 = burstValue === "fire" || burstConditionFlag || burstValue === "dust" || !!(recipe & oneConst), burstDifference2 = 1 - handler61(burstDifference / .45), burstProduct2 = burstProduct3 * handler62(burstDifference / .085) * burstDifference2;
			if (burstFallbackValue2 && burstDifference2 > 0) {
				let burstChosenValue = warnings ? 3 : burst3 ? 4 : 7;
				for (let burstNumericValue = 0; burstNumericValue < burstChosenValue; burstNumericValue++) {
					let burstTotal = burstNumericValue * 2.4 + burstValue2, hash01Flag = hash01(burstNumericValue + 57), burstProduct = burstProduct2 * (.79 + hash01Flag * .42), burstTotal2 = burstValue2 + math55(burstTotal) * burstProduct3 * (.39 + 2 * burstDifference), burstTotal3 = -burstValue4 + sinFn13(burstTotal) * burstProduct3 * (.61 + burstDifference), burstTotal4 = burstValue3 * .57 + burstProduct3 * (.24 + hash01Flag * .97 + burstDifference * 1.9);
					blueChannel.at(burstDifference < .204 ? "fx-cloud" : "fx-smoke", burstTotal2, burstTotal4, burstTotal3, burstProduct, burstProduct * .93, burstProduct, burstTotal, burstDifference, burstTotal);
					burstDifference < .211 && blueChannel.at("fx-flame", burstTotal2 - .09, burstTotal4 - .11, burstTotal3 + .15, burstProduct * .91, burstProduct * .83, burstProduct * .93, burstTotal, burstTotal, 0);
				}
				if (!warnings) {
					let burstProduct = burstProduct3 * (.36 + 2.9 * handler62(burstDifference / .44));
					for (let burstNumericValue = 0; burstNumericValue < 5; burstNumericValue++) blueChannel.at("fx-arc", burstValue2, .12, -burstValue4, burstProduct * burstDifference2 + .57 * burstProduct, burstProduct * burstDifference2, burstProduct * burstDifference2 + .57 * burstProduct, burstNumericValue * 1.257 + burstDifference, 0, 0, 16766856);
				}
			}
			if (burstValue5 < .29) {
				let burstProduct = burstProduct3 * 3.38 * (1 - burstValue5 / .29);
				blueChannel.at("light", burstValue2, burstValue3, -burstValue4 + .26, burstProduct, burstProduct, 1, 0, -.59, 0, burstFallbackValue2 ? constantValue39 : constantValue41);
			}
			if (burstDifference < .411) for (let burstNumericValue = 0; burstNumericValue < (warnings ? 4 : burst3 ? 7 : 13); burstNumericValue++) {
				let burstTotal = burstNumericValue * 2.4 + burstValue2, hash01Flag = hash01(burstNumericValue + 61), burstProduct = (.4 + burstDifference * (3 + 5 * hash01Flag)) * burstProduct3, burstValue = math55(burstTotal), sinFn13Result = sinFn13(burstTotal), burstTotal2 = burstValue3 + (burstDifference * (3.54 + 6.2 * hash01Flag) - burstDifference * burstDifference * 16) * burstProduct3;
				if (burstTotal2 < .06) continue;
				let burstProduct2 = burstProduct3 * (1 - burstDifference / .42);
				burstNumericValue % 4 === 0 ? pushInstance(blueChannel, burstFallbackValue ? "prong" : "shellFlake", burstValue2 + burstValue * burstProduct, burstTotal2, burstValue4 + sinFn13Result * burstProduct, burstValue, sinFn13(burstValue5 * 27), sinFn13Result, .39 * burstProduct2, .26 * burstProduct2, burstTotal + burstValue5 * 7, burstFallbackValue ? 15073279 : 7355189) : pushInstance(blueChannel, "spark", burstValue2 + burstValue * burstProduct, burstTotal2, burstValue4 + sinFn13Result * burstProduct, burstValue, .6 - burstValue5 * 2, sinFn13Result, .081 * burstProduct2, .56 * burstProduct2, 0, burstFallbackValue ? constantValue41 : burstNumericValue % 2 ? constantValue40 : constantValue39);
			}
		}
		floor(floor, floor2, floor3, floor4) {
			let blueChannel = this.b, clampedValue2 = clamp(floor2, .29, 5.7), maxFn6Result = maxFn6(.6, floor3);
			blueChannel.at("threatPath", floor, .066, -maxFn6Result * .5, clampedValue2 * 2, 1, maxFn6Result);
			let floorComputedValue = Math.min(4, 1 + Math.floor(maxFn6Result / 2.85));
			for (let floorItem of [-1, 1]) for (let floorNumericValue = 0; floorNumericValue < floorComputedValue; floorNumericValue++) {
				let clampedValue = clamp(clampedValue2 * .48, .25, .5);
				blueChannel.at("roadStud", floor + clampedValue2 * floorItem, .079, -(floorNumericValue + .23) * maxFn6Result / floorComputedValue, clampedValue, clampedValue, clampedValue);
			}
			let floorDifference = 1 - handler61(floor4);
			blueChannel.at("light", floor, .12, -maxFn6Result * floorDifference, clampedValue2 * 2.4, .63, .9, 0, -1.47, 0, 16738851);
		}
		contactLight(contactLight, contactLight2, contactLight3, contactLight4 = false) {
			let contactLightProduct = 2.29 * contactLight2, contactLightDifference = 1 - handler61(contactLight3 / (contactLight4 ? 2.91 : 1.83));
			this.b.at("landing", contactLight, .073, .09, contactLightProduct, 1, contactLightProduct * (contactLight4 ? .92 : .91), 0, 0, 0, 16777215);
			let contactLightTotal = 1.76 + 2.82 * contactLightDifference;
			this.b.at("emberCast", contactLight, .055, .38 - contactLightTotal * .5, contactLightProduct * .81, 1, contactLightTotal);
			let contactLightProduct2 = contactLight2 * (.48 + contactLightDifference * 1.66);
			this.b.at("heat", contactLight, .087, 0, contactLightProduct2, 1, contactLightProduct2 * .76, 0, 0, 0, 16757388);
		}
		shade(shade, shade2, shade3, shade4, shade5) {
			if (shade3 < .36 || shade3 > 15) return;
			let shadeProduct = shade4 * (2.68 + Math.min(1, shade2 * .21));
			this.b.at("shadow", shade, .046, -shade3, shadeProduct, 1, shadeProduct * 1.43);
			let shadeRatio = shadeProduct * (shade5 ? 1.16 : .87) / (1 + .12 * shade2);
			this.b.at("heat", shade, .056, -shade3, shadeRatio, 1, shadeRatio * 1.64, 0, 0, 0, shade5 ? 16751201 : 14967859);
		}
		attackPass(attackPass, attackPass2, attackPass3) {
			let blueChannel = this.b, raid = this.raid;
			if (raid.start(attackPass, attackPass2), !attackPass.boss) {
				blueChannel.at("raider", raid.x0, raid.y0, -raid.d0, 1, 1, 1, raid.bank * .63, .08, raid.bank * .4);
				blueChannel.at("shadow", raid.x0, .04, -raid.d0, 5.36, 1, 2.62);
				for (let attackPassItem of [-1, 1]) {
					let attackPassTotal = raid.x0 + attackPassItem * 1.82;
					blueChannel.at("flareHot", attackPassTotal, raid.y0, -raid.d0 - .76, 1.08, 1.24, 1, 0, -.55, 0, 16733227);
					blueChannel.at("fx-plume", attackPassTotal, raid.y0, -raid.d0 - 1.52, .29, 1.77, .29, 0, math57 * .5, 0, 16749862);
				}
			}
			for (let attackPassConstantValue = 0; attackPassConstantValue < attackPass2.spots.length; attackPassConstantValue++) {
				let shotResult = raid.shot(attackPass, attackPass2, attackPassConstantValue), { x: shotResultValue, y: shotResultValue2, d: shotResultValue3, x0: shotResultValue4, y0: shotResultValue5, d0: shotResultValue6, vx: shotResultValue7, vy: shotResultValue8, u: shotResultValue9 } = shotResult, attackPassProduct3 = clamp(attackPass2.radius * .45, .51, .87) * (.24 + .76 * handler61(raid.u / .24));
				if (raid.u < .46) {
					let attackPassProduct = raid.power * (shotResult.meteor ? 2.64 : 1.92);
					blueChannel.at("flareHot", raid.x0 + shotResult.dx, raid.y0, -raid.d0 + 1.24, attackPassProduct, attackPassProduct, 1, 0, -.52, 0, 16764002);
				}
				if (shotResult.beam) {
					let attackPassProduct = -shotResultValue6 * (1 - shotResultValue9);
					blueChannel.segment("tracer", shotResultValue4, shotResultValue5, -shotResultValue6, shotResultValue, shotResultValue2, attackPassProduct, shotResultValue9 > 0 ? .17 : .04, 16738863);
					shotResultValue9 > 0 && blueChannel.segment("tracer", shotResultValue4, shotResultValue5 + .09, -shotResultValue6, shotResultValue, shotResultValue2 + .09, attackPassProduct, .066, 16771492);
					blueChannel.at("flareHot", shotResultValue, shotResultValue2, attackPassProduct, 1.34, 1.34, 1, 0, -.6, 0, 16759623);
				} else if (shotResult.meteor) {
					if (blueChannel.at("cinder", shotResultValue, shotResultValue2, -shotResultValue3, attackPassProduct3, attackPassProduct3, attackPassProduct3, attackPass3 * 2.7, attackPass3 * 3.6, 0), blueChannel.at("flareHot", shotResultValue, shotResultValue2, -shotResultValue3, attackPassProduct3 * 3.5, attackPassProduct3 * 3.5, 1, 0, -.6, 0, 16749112), shotResultValue9 > 0) for (let attackPassNumericValue = 1; attackPassNumericValue <= 5; attackPassNumericValue++) {
						let attackPassProduct = attackPassNumericValue * .39, attackPassProduct2 = (.57 - attackPassNumericValue * .064) * attackPassProduct3;
						blueChannel.at(attackPassNumericValue < 3 ? "fx-flame" : "fx-smoke", shotResultValue - attackPassProduct * shotResultValue7 + .11 * sinFn13(attackPass3 * 12 + attackPassNumericValue), maxFn6(shotResultValue2 - attackPassProduct * shotResultValue8, attackPassProduct2 + .08), -shotResultValue3 - attackPassProduct, attackPassProduct2, attackPassProduct2, attackPassProduct2 * 1.38, attackPass3, attackPassNumericValue, attackPass3);
					}
				} else if (pushInstance(blueChannel, attackPass2.heavy ? "hunter" : "dive", shotResultValue, shotResultValue2, shotResultValue3, shotResultValue7, shotResultValue8, -1, attackPassProduct3 * 1.16, attackPassProduct3 * 1.24, attackPass3 * 4), shotResultValue9 > 0) {
					let attackPassRatio = attackPassProduct3 * 1.48 / Math.hypot(1, shotResultValue7, shotResultValue8);
					pushInstance(blueChannel, "fx-plume", shotResultValue - attackPassRatio * shotResultValue7, shotResultValue2 - attackPassRatio * shotResultValue8, shotResultValue3 + attackPassRatio, shotResultValue7, shotResultValue8, -1, attackPassProduct3 * .33, attackPassProduct3 * 1.86, 0, 16740387);
					pushInstance(blueChannel, "fx-flame", shotResultValue - shotResultValue7 * attackPassRatio * .86, shotResultValue2 - shotResultValue8 * attackPassRatio * .86, shotResultValue3 + attackPassRatio * .86, shotResultValue7, shotResultValue8, -1, attackPassProduct3 * .24, attackPassProduct3 * .67);
					blueChannel.at("flareHot", shotResultValue, shotResultValue2, -shotResultValue3 - attackPassRatio, attackPassProduct3 * 2.12, attackPassProduct3 * 2.12, 1, 0, -.62, 0, 16752213);
				}
				shotResultValue9 > 0 && this.shade(shotResultValue, shotResultValue2, shotResultValue3, attackPassProduct3, shotResult.meteor);
				this.contactLight(shotResult.goal, attackPass2.radius, attackPass2.ttl, shotResult.meteor);
			}
		}
		inbound(inbound, inbound2) {
			let blueChannel = this.b;
			for (let hazard of inbound.hazards) {
				if (hazard.spd <= 0 || hazard.d < 0) continue;
				let colorValue = handler47(hazard), lengthValue = dataObjectHelper23(hazard), height = lengthValue.vx, factor = lengthValue.vy, { x: lengthValueValue, y: lengthValueValue2, release: lengthValueValue3 } = lengthValue, greenChannel = totalHelper12(lengthValue.d, lengthValueValue, inbound.x, enemyOuterRadius(hazard)), origin = hazard.origin;
				lengthValue.eta <= 1.38 && this.contactLight(lengthValue.tx, enemyOuterRadius(hazard), lengthValue.eta);
				this.shade(lengthValueValue, lengthValueValue2, lengthValue.d, colorValue, false);
				let inboundProduct = maxFn6(.78, colorValue * 1.93) * (.14 + .86 * lengthValueValue3);
				lengthValueValue3 > .27 && pushInstance(blueChannel, hazard.rad > .58 ? "hunter" : "dive", lengthValueValue, lengthValueValue2, greenChannel, height, factor, -1, inboundProduct, inboundProduct, inbound2 * 4);
				let inboundRatio = .81 * inboundProduct / Math.hypot(1, height, factor);
				if (origin && lengthValueValue3 < 1 && origin.id) {
					let inboundTotal = .46 + .81 * lengthValueValue3, inboundChosenValue = origin.boss ? 1.44 : 1;
					blueChannel.at("flareHot", origin.x, origin.y, -origin.d + .08, 2 * inboundChosenValue * inboundTotal, 2 * inboundChosenValue * inboundTotal, 1, 0, -.52, 0, 16757609);
					blueChannel.at("ring", origin.x, origin.y, -origin.d + .06, inboundChosenValue * (.53 - .19 * lengthValueValue3), 1, inboundChosenValue * (.53 - .19 * lengthValueValue3), 0, 1.57, inbound2, 16758335);
					blueChannel.segment("tracer", origin.x, origin.y, -origin.d, lengthValueValue, lengthValueValue2, -greenChannel, .064, 16764027);
				}
				if (lengthValueValue3 > .24) {
					let inboundProduct = inboundRatio * 1.89;
					pushInstance(blueChannel, "fx-plume", lengthValueValue - height * inboundProduct, lengthValueValue2 - factor * inboundProduct, greenChannel + inboundProduct, height, factor, -1, .22 * lengthValueValue3, 1.12 * lengthValueValue3, inbound2, 16741422);
					pushInstance(blueChannel, "fx-flame", lengthValueValue - height * inboundProduct, lengthValueValue2 - factor * inboundProduct, greenChannel + inboundProduct, height, factor, -1, .14 * lengthValueValue3, .54 * lengthValueValue3);
					blueChannel.at("flareHot", lengthValueValue - height * inboundRatio, lengthValueValue2 - factor * inboundRatio, -greenChannel - inboundRatio, 1.18, 1.18, 1, 0, -.54, 0, 16752707);
				}
			}
			let warning = inbound.warning;
			if (!warning) {
				this.raid.reset();
				return;
			}
			let weapon = warning.weapon;
			if (!weapon) {
				if (fallbackHelper9(warning)) this.attackPass(inbound, warning, inbound2);
				else for (let spot of warning.spots) this.floor(spot, warning.radius, 15, 1 - warning.ttl / warning.time);
				return;
			}
			this.raid.reset();
			isBossA(weapon.id) && this.floor(weapon.at, weapon.id === 3 ? 1.94 : 1.31, 14, 1 - chosenHelper51(weapon) / weapon.time);
			weapon.id === 15 && this.floor(weapon.from, 1.21, 4.6, 1 - chosenHelper51(weapon) / weapon.time);
			weapon.id === 9 && this.floor(weapon.at, .67, 4.6, weapon.charge);
			let inboundFallbackValue = isBossC(weapon.id) || handler52(weapon.id) || weapon.id === 10;
			for (let part2 of weapon.parts) {
				if (part2.gone || part2.decoy || !part2.port && inboundFallbackValue) continue;
				if (part2.port || !isBossA(weapon.id)) {
					let lengthValue = dataObjectHelper25(weapon, part2), inboundFallbackValue = isEliteA(weapon.id) && !part2.port;
					!(weapon.id === 22 && weapon.parts.some((part) => part.index < part2.index && !part.gone && math56(part.tx - part2.tx) < .2)) && handler59(weapon, part2) && this.contactLight(part2.tx, handler57(part2), part2.delay + part2.life - weapon.age, inboundFallbackValue);
					part2.clock > 0 && this.shade(lengthValue.x, lengthValue.y, lengthValue.d, part2.r, inboundFallbackValue);
				}
				if (!part2.port && (isEliteA(weapon.id) || isEliteB(weapon.id) || weapon.id === 22 || weapon.id === 2 || weapon.id === 5)) continue;
				let clock = part2.clock;
				if (clock === 0) {
					let clampedValue = clamp((weapon.age - part2.delay + .65) * 2.12, .21, 1.35);
					blueChannel.at("light", part2.x, part2.y, -part2.d + .16, clampedValue * 2.36, clampedValue * 2.36, 1, 0, -.3, 0, 16736539);
					for (let inboundNumericValue = 0; inboundNumericValue < 4; inboundNumericValue++) {
						let inboundTotal = inbound2 * 5 + inboundNumericValue * math57 * .5, inboundProduct = part2.r * (1.95 - clampedValue * .66);
						blueChannel.at("spark", part2.x + inboundProduct * math55(inboundTotal), part2.y + inboundProduct * sinFn13(inboundTotal), -part2.d + .26, .064, .16, .083, 0, 0, inboundTotal, 16770212);
					}
				}
				if (clock > 0 && part2.d > 0) {
					let inboundDifference = 1 - clock;
					if (blueChannel.at("light", part2.x, part2.y, -part2.d + .12, part2.r * 3.3, part2.r * 3.3, 1, 0, -.52, 0, 16732693), part2.d > 1.4 && inboundDifference > .025) {
						let inboundRatio = (part2.sx - part2.x) / Math.max(.7, part2.sd - part2.d);
						for (let inboundNumericValue = 1; inboundNumericValue <= 3; inboundNumericValue++) {
							let inboundProduct = inboundNumericValue * .39, inboundProduct2 = (1 - inboundNumericValue * .19) * part2.r;
							blueChannel.at(inboundNumericValue === 1 ? "fx-flame" : "fx-smoke", part2.x + inboundRatio * inboundProduct, part2.y + .045 * inboundNumericValue, -part2.d - inboundProduct, inboundProduct2, inboundProduct2, inboundProduct2 * 1.4, inbound2, inboundNumericValue, inbound2);
						}
					}
				}
			}
		}
	};
	function productHelper8(numericValue22, numericValue23) {
		return (.19 - .032 * numericValue22) * (.9 + .12 * Math.sin(numericValue23 * 3 + numericValue22));
	}
	var { PI: math58, cos: cosFn, sin: sinFn12, abs: math59 } = Math, product6 = 2 * math58, sidesLR7 = [-1, 1], upAxis3 = [
		ratio2,
		0,
		0
	], zeroVec = [
		0,
		0,
		0
	], colorF = 6881267, colorBright = 16762946, constantValue42 = 16738095;
	function helperFunction61(index) {
		let handler37 = (distance, measure, greenChannel = 8) => index.define(distance, measure.done(), greenChannel, true, false, false), meshBuilder = new MeshBuilder(true);
		meshBuilder.fin([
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
		for (let sidesLR72 of sidesLR7) meshBuilder.fin([
			[
				0,
				.16,
				1.72
			],
			[
				sidesLR72 * .58,
				.16,
				-.28
			],
			[
				sidesLR72 * .19,
				.16,
				-.68
			]
		], constantValue21, [
			0,
			.11,
			0
		], 2.2), meshBuilder.fin([
			[
				sidesLR72 * .1,
				.03,
				.2
			],
			[
				sidesLR72 * 1.04,
				.07,
				-1.02
			],
			[
				sidesLR72 * .13,
				.05,
				-.7
			]
		], 10625708, [
			0,
			.14,
			0
		], 1.9);
		meshBuilder.bar([
			0,
			.34,
			-1.5
		], [
			0,
			.34,
			1.62
		], .125, constantValue21, .032, 6, 3.7);
		handler37("quill", meshBuilder);
		let meshBuilder2 = new MeshBuilder(true);
		meshBuilder2.ball([
			0,
			0,
			0
		], [
			.83,
			.86,
			.88
		], 16740893, zeroVec, 2, 7);
		for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
			let ratio = numericValue22 * math58 / 4;
			meshBuilder2.box([
				.6 * sinFn12(ratio),
				.6 * cosFn(ratio),
				.25 * sinFn12(4.3 * ratio)
			], [
				.59,
				.53,
				.93
			], numericValue22 % 2 ? 5251641 : 8072485, .22, [
				ratio * .12,
				0,
				-ratio
			]);
		}
		handler37("cinder", meshBuilder2);
		let meshBuilder3 = new MeshBuilder(true);
		meshBuilder3.ball([
			0,
			0,
			0
		], [
			.75,
			.68,
			.94
		], 2236733);
		meshBuilder3.tube([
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
		], constantValue21, zeroVec, 2.4);
		for (let sidesLR72 of sidesLR7) meshBuilder3.bar([
			sidesLR72 * .32,
			.16,
			.22
		], [
			sidesLR72 * 1.24,
			.09,
			-.15
		], .21, constantValue27, .16), meshBuilder3.hoop([
			sidesLR72 * 1.11,
			.21,
			-.13
		], .61, .134, constantValue27, upAxis3), meshBuilder3.box([
			sidesLR72 * .4,
			-.23,
			.64
		], [
			.094,
			.18,
			.73
		], constantValue20, .1);
		handler37("hiveDrone", meshBuilder3);
		let meshBuilder4 = new MeshBuilder(true);
		for (let sidesLR72 of sidesLR7) meshBuilder4.tube([
			0,
			sidesLR72 * .71,
			0
		], .86, 1.44, constantValue21, sidesLR72 === 1 ? zeroVec : [
			0,
			0,
			math58
		], .055, 5, 1.53), meshBuilder4.bar([
			-.65,
			0,
			.46
		], [
			0,
			sidesLR72 * 1.44,
			0
		], .068, constantValue21, .045, 6, 2.9);
		meshBuilder4.hoop([
			0,
			0,
			0
		], 1, .09, constantValue20, upAxis3);
		handler37("facet", meshBuilder4, 24);
		let meshBuilder5 = new MeshBuilder(true);
		meshBuilder5.box([
			0,
			.22,
			0
		], [
			1.78,
			1.1,
			1.8
		], 1402734, .21);
		meshBuilder5.box([
			0,
			-.37,
			.35
		], [
			1.28,
			.31,
			1.53
		], constantValue18, .18);
		for (let sidesLR72 of sidesLR7) meshBuilder5.box([
			sidesLR72 * .48,
			.33,
			.88
		], [
			.46,
			.17,
			.16
		], 11206623, .1, [
			0,
			0,
			sidesLR72 * .28
		], 3.5), meshBuilder5.bar([
			sidesLR72 * .61,
			.02,
			.86
		], [
			sidesLR72 * .5,
			-.75,
			1.37
		], .175, constantValue21, .025), meshBuilder5.bar([
			sidesLR72 * .59,
			.55,
			-.14
		], [
			sidesLR72 * 1.05,
			1.14,
			-.72
		], .22, 4718537, .029, 6, 1.5);
		handler37("viper", meshBuilder5, 2);
		let meshBuilder6 = new MeshBuilder(true);
		meshBuilder6.tube([
			0,
			0,
			0
		], .83, .92, 1065311, upAxis3, .9, 9);
		meshBuilder6.tube([
			0,
			0,
			.27
		], .92, .23, 4451022, upAxis3, .86, 9, 1.83);
		meshBuilder6.fin([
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
		], constantValue20, [
			0,
			0,
			.41
		]);
		handler37("vertebra", meshBuilder6, 30);
		let meshBuilder7 = new MeshBuilder(true);
		meshBuilder7.tube([
			0,
			.21,
			0
		], .72, .36, constantValue18, zeroVec, .5, 8).tube([
			0,
			1.09,
			0
		], .18, 1.77, constantValue20);
		for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) meshBuilder7.tube([
			0,
			.69 + numericValue22 * .32,
			0
		], .46, .135, 6488057, zeroVec, .46, 10, 2.2);
		meshBuilder7.ball([
			0,
			1.98,
			0
		], [
			.36,
			.36,
			.36
		], constantValue21, zeroVec, 1.83);
		handler37("conductor", meshBuilder7, 3);
		let meshBuilder8 = new MeshBuilder(true);
		meshBuilder8.hoop([
			0,
			.33,
			0
		], .62, .22, 16741927, upAxis3, 1.36);
		for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
			let product3 = numericValue22 * ratio2;
			meshBuilder8.box([
				.62 * sinFn12(product3),
				.33,
				.62 * cosFn(product3)
			], [
				.33,
				.43,
				.45
			], constantValue21, .18, [
				0,
				product3,
				0
			]);
		}
		handler37("lifebuoy", meshBuilder8, 2);
		let meshBuilder9 = new MeshBuilder(true);
		meshBuilder9.hoop([
			0,
			0,
			0
		], .83, .15, constantValue27).ball([
			0,
			0,
			0
		], [
			.64,
			.64,
			.64
		], 7872824);
		meshBuilder9.tube([
			0,
			0,
			.64
		], .42, .26, 16751159, upAxis3, .34, 8, 2.34);
		for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
			let ratio = numericValue22 * math58 / 4;
			meshBuilder9.box([
				.95 * sinFn12(ratio),
				.95 * cosFn(ratio),
				0
			], [
				.24,
				.42,
				.48
			], constantValue18, .08, [
				0,
				0,
				-ratio
			]);
		}
		handler37("hammerOrb", meshBuilder9, 3);
		let meshBuilder10 = new MeshBuilder(true);
		meshBuilder10.tube([
			0,
			0,
			-.32
		], .73, 1, constantValue17, upAxis3, .65, 8).tube([
			0,
			0,
			.17
		], .71, .18, constantValue20, upAxis3, .69, 8).tube([
			0,
			0,
			.31
		], .53, .14, constantValue17, upAxis3, .54, 8).tube([
			0,
			0,
			.39
		], .34, .16, constantValue21, upAxis3, .31, 8, 3.2);
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
			let ratio = numericValue22 * product6 / 3;
			meshBuilder10.box([
				.74 * sinFn12(ratio),
				.74 * cosFn(ratio),
				0
			], [
				.42,
				.33,
				1.61
			], constantValue18, .1, [
				0,
				0,
				-ratio
			]).box([
				.74 * sinFn12(ratio),
				.74 * cosFn(ratio),
				.83
			], [
				.27,
				.16,
				.16
			], constantValue21, 0, [
				0,
				0,
				-ratio
			], 2.4);
		}
		handler37("hardpoint", meshBuilder10, 12);
		let meshBuilder11 = new MeshBuilder(true);
		meshBuilder11.hoop([
			0,
			0,
			0
		], .65, .12, constantValue21, zeroVec, 1.94);
		meshBuilder11.tube([
			0,
			0,
			0
		], .45, .22, constantValue17, upAxis3, .32, 8);
		for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
			let ratio = numericValue22 * math58 / 4;
			meshBuilder11.bar([
				.27 * sinFn12(ratio),
				.27 * cosFn(ratio),
				0
			], [
				1.12 * sinFn12(ratio + .42),
				1.12 * cosFn(ratio + .42),
				0
			], .19, constantValue21, .01, 4, 1.84);
		}
		handler37("rimShot", meshBuilder11, 2);
	}
	function helperFunction62(index, entry, timeValue, count, state, radius, alphaValue, options, numericValue23) {
		let entryValue = entry, timeValueValue = timeValue, countValue = count;
		for (let numericValue22 = 1; numericValue22 <= 11; numericValue22++) {
			let ratio = numericValue22 / 11, sinFn12Result = sinFn12(ratio * math58), total2 = lerp(entry, state, ratio) + sinFn12Result * .34 * sinFn12(numericValue22 * 5.42 + numericValue23 * 26), total3 = lerp(timeValue, radius, ratio) + sinFn12Result * .31 * cosFn(numericValue22 * 3.5 + numericValue23 * 33), lerpResult = lerp(count, alphaValue, ratio);
			index.segment("tracer", entryValue, timeValueValue, -countValue, total2, total3, -lerpResult, .113, options);
			index.segment("tracer", entryValue, timeValueValue + .041, -countValue, total2, total3 + .041, -lerpResult, .047, 16776148);
			entryValue = total2;
			timeValueValue = total3;
			countValue = lerpResult;
		}
	}
	function helperFunction63(index, entry, timeValue, count) {
		let entryIdentifier = entry.id, radius = entry.age, tint = entry.tint, options = entry.to, clampedValue = clamp(radius / entry.arm, 0, 1);
		if (isBossC(entryIdentifier)) {
			let chosenValue = entryIdentifier === 13 ? 16742120 : colorF;
			for (let sidesLR72 of sidesLR7) {
				let total2 = timeValue.x + sidesLR72 * 2.1, total3 = timeValue.y + 2.39;
				index.at("light", total2, total3, -timeValue.d, .76 + clampedValue, .76 + clampedValue, .8, 0, 0, 0, tint);
				helperFunction62(index, total2, total3, timeValue.d, timeValue.x, timeValue.y + .14, timeValue.d - 2.16, tint, radius + sidesLR72);
			}
			index.at("conductor", options, .03, -1.98);
			for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) index.at("fx-arc", options, .126, -1.98, 1.6, 1.2, 1.6, numericValue22 * ratio2 + radius * 1.7, 0, 0, colorF);
			if (index.at("ring", options, .08, -1.98, 1.24, 1, 1.24, 0, 0, 0, colorF), index.at("ring", options, .13, -1.98, 1.25 - entry.charge * .8, 1, 1.25 - entry.charge * .8, 0, 0, 0, constantValue21), entryIdentifier === 13) {
				let difference = 1 - entry.charge;
				index.segment("tracer", timeValue.x, timeValue.y, -timeValue.d, count, 1, -.3, .128, chosenValue);
				for (let numericValue22 = 0; numericValue22 < 8; numericValue22++) {
					let ratio = numericValue22 / 8, lerpResult = lerp(count, timeValue.x, ratio);
					index.at("hammerOrb", lerpResult, 1 + ratio * (timeValue.y - 1), -lerp(.4, timeValue.d, ratio), .18 + .16 * difference, .21 + .11 * difference, .21, 0, 0, radius * 3, chosenValue);
				}
			} else if (entry.fired) {
				let lerpResult = lerp(count, timeValue.x, entry.front / 15);
				helperFunction62(index, timeValue.x, timeValue.y + .14, timeValue.d - 2.16, lerpResult, 1.18, entry.front, tint, radius);
				index.at("light", lerpResult, 1.18, -entry.front, 2.31, 2.31, 1, 0, 0, 0, tint);
				index.at("spark", lerpResult, 1.18, -entry.front, .51, .94, .6, radius * 7, 0, radius * 12, constantValue21);
				index.at("ring", lerpResult, 1.18, -entry.front, .74, 1, .74, 0, ratio2, radius, tint);
			}
			entry.charge > 0 && helperFunction62(index, timeValue.x, timeValue.y, timeValue.d, options, 2.04, 1.98, colorF, -radius);
		} else if (handler52(entryIdentifier)) {
			entryIdentifier === 19 ? index.at("shell", options, 1.02, -.04, 1.61, 2.05, 1.61) : entryIdentifier === 11 ? index.at("lifebuoy", options, .38 + .16 * sinFn12(radius * 6), -2.3, .94, .94, .94, 0, 0, .22 * sinFn12(radius * 6)) : index.at("facet", options, 1.12 + .12 * sinFn12(radius * 5), -2.4, .63, .71, .63, radius * 3, 0, 0, entryIdentifier === 7 ? colorBright : colorF);
			index.at("ring", options, .12, entryIdentifier === 19 ? 0 : -2.4, entryIdentifier === 19 ? 1.57 : 1.23, 1, entryIdentifier === 19 ? 1.57 : 1.23, 0, 0, 0, entryIdentifier === 7 ? colorBright : colorF);
			for (let sidesLR72 of sidesLR7) index.at("ring", timeValue.x, timeValue.y, -timeValue.d + 2.16, 1 + clampedValue, 1, 1 + clampedValue, radius * sidesLR72, ratio2, radius, tint);
			if (!entry.fired) return;
			if (entryIdentifier === 19) for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
				let difference = 15 - entry.front - numericValue22 * .82;
				difference > .04 && index.at("ring", timeValue.x * (1 - difference / 15), .14, -15, difference, 1, difference, 0, 0, 0, numericValue22 === 0 ? constantValue21 : tint);
			}
			else for (let computedValue = -8; computedValue <= 8; computedValue++) {
				let product3 = .74 * computedValue, sinFn12Result = sinFn12(radius * 8 + computedValue * .61);
				entryIdentifier === 11 ? (index.at("ring", product3, .62, -entry.front - .39 * sinFn12Result, .68, 1, .83, .13, ratio2, radius, tint), index.at("tracer", product3, .44, -entry.front - .39 * sinFn12Result, .78, .59 + .2 * sinFn12Result, .29, .11, .09, .09, 1415903), index.at("light", product3, .69, -entry.front - .39 * sinFn12Result, 1.55, 1.82, 1, 0, 0, 0, tint), index.at("spark", product3, 1 + .19 * sinFn12Result, -entry.front, .22, .23, .35, 0, radius, 0, constantValue21)) : index.at("facet", product3, .41 + .17 * sinFn12Result, -entry.front - .19 * sinFn12Result, .33, .72 + .21 * sinFn12Result, .34, radius, .14, .18 * sinFn12(computedValue), computedValue % 2 ? tint : constantValue21);
			}
		} else {
			index.at("ring", timeValue.x, timeValue.y, -timeValue.d + 1.75, 2.06, 1, 2.06, 0, ratio2, 0, tint);
			for (let numericValue23 = 0; numericValue23 < 12; numericValue23++) {
				let ratio = numericValue23 * math58 / 6, numericValue22 = 1.85;
				index.at("tracer", timeValue.x + numericValue22 * sinFn12(ratio), timeValue.y + numericValue22 * cosFn(ratio), -timeValue.d + 1.79, .12, .38, .11, 0, 0, -ratio, tint);
				let remainder = (numericValue23 / 12 + radius * .83) % 1;
				index.at("spark", timeValue.x + .75 * cosFn(ratio) * (math59(remainder - .5) + .1), timeValue.y + 3 * (.5 - remainder), -timeValue.d + 1.35, .13, .17, .13, radius, 0, 0, colorBright);
			}
			let ratio = product6 * radius / (entry.time - .39);
			index.segment("tracer", timeValue.x, timeValue.y, -timeValue.d + 1.94, timeValue.x + 1.63 * sinFn12(ratio), timeValue.y + 1.63 * cosFn(ratio), -timeValue.d + 1.94, .143, constantValue21);
			entry.fired && index.at("ring", 0, .12, -entry.front, 6.35, 1, .48, 0, 0, 0, colorBright);
		}
	}
	function helperFunction64(index, entry, timeValue) {
		let entryIdentifier = entry.id, state = entry.age, tint = entry.tint, alphaValue = entry.at;
		if (entryIdentifier === 3) {
			for (let sidesLR72 of sidesLR7) {
				let total2 = alphaValue + sidesLR72 * 1.61;
				index.segment("tracer", total2, .07, 1, total2, .07, -19, .108, 13807221);
				for (let numericValue22 = 0; numericValue22 < 9; numericValue22++) index.at("tracer", total2, .1, -2 * numericValue22, .48, .081, .12, 0, 0, 0, colorBright);
				for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) index.at("spark", timeValue.x + sidesLR72 * (1.84 + numericValue22 * .11), .33 + .35 * math59(sinFn12(numericValue22 + state * 7)), -timeValue.d + 2.1 - numericValue22 * .56, .146, .18, .63, 0, 0, 0, colorBright);
			}
			let part = entry.parts[0];
			if (!part.gone) {
				index.at("hammerOrb", part.x, part.y, -part.d, .695, .695, .695, 0, 0, state * 3, colorBright);
				for (let sidesLR72 of sidesLR7) {
					index.at("claw", part.x + sidesLR72 * .57, part.y, -part.d + .05, .32, .32, .42, 0, 0, sidesLR72 * .4);
					for (let numericValue22 = 0; numericValue22 < 7; numericValue22++) {
						let ratio = numericValue22 / 7;
						index.at("shellFlake", lerp(timeValue.x, part.x, ratio) + sidesLR72 * .11, lerp(timeValue.y, part.y, ratio), -lerp(timeValue.d, part.d, ratio), .27, .25, .81, numericValue22 * .4, .1, state + numericValue22, 16761702);
					}
				}
			}
		} else {
			let total3 = -timeValue.d + 1.67;
			for (let sidesLR72 of sidesLR7) {
				for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
					let remainder = (state * 1.42 + .25 * numericValue22) % 1;
					index.at("fx-arc", alphaValue, .08, -1.2 - 6 * remainder, .91 + remainder, .44, .62, math58 * .5 + remainder, .1, sidesLR72 * 1.3, constantValue42);
				}
				for (let computedValue = -1; computedValue <= 1; computedValue++) {
					let total2 = timeValue.x + sidesLR72 * (1.08 + computedValue * .33);
					index.segment("tracer", total2, timeValue.y - .14, total3, total2 + sidesLR72 * .24, timeValue.y - .98, total3 + 1.29, .115, tint);
				}
				index.at("ring", alphaValue, .08, -.13, 1.34, 1, 1.34, 0, 0, 0, state < 1.22 ? colorBright : tint);
				(entryIdentifier === 17 || entry.up?.main && entryIdentifier === 6) && index.at("crestBlade", -alphaValue + sidesLR72 * .88, 1.12, total3, .77, 1.19, .7, 0, 0, -sidesLR72 * .95, 6912946);
			}
		}
	}
	function helperFunction65(index, entry, timeValue) {
		let count = timeValue.up, item = items80[count.wing], radius = timeValue.age, computedValue = Math.min(1, Math.max(0, (entry.d - 4) * .24));
		for (let sidesLR72 of sidesLR7) {
			let total2 = entry.x + sidesLR72 * 2.85, total3 = entry.y + 1.4, total4 = -entry.d + .62, foundItem = timeValue.parts.find((part) => part.port === sidesLR72), fallbackValue = foundItem && !foundItem.gone && foundItem.clock === 0, product5 = computedValue * (fallbackValue ? .87 : .61);
			if (product5 > .03) {
				index.segment("tracer", entry.x + sidesLR72 * 1.14, entry.y + .43, total4 - .64, total2, total3, total4, .116, item);
				index.at("hardpoint", total2, total3, total4, product5, product5, product5, 0, 0, sidesLR72 * (radius * 1.92 + .68), item);
				index.at("light", total2, total3, total4 + product5 * .52, product5 * (fallbackValue ? 2.9 : 1.17), product5 * (fallbackValue ? 2.9 : 1.17), 1, 0, 0, 0, item);
				for (let numericValue22 = 0; numericValue22 < Math.min(3, count.rank); numericValue22++) {
					let product3 = sidesLR72 * (radius * 1.9 + numericValue22 * product6 / 3);
					index.at("spark", total2 + sinFn12(product3) * product5 * 1.23, total3 + cosFn(product3) * product5 * 1.23, total4 + .13, .112, .25, .12, 0, 0, -product3, item);
				}
			}
			if (!foundItem || foundItem.gone || foundItem.clock === 0) continue;
			let foundItemValue = foundItem, foundItemValueRadius = foundItemValue.r, product3 = sidesLR72 * radius * 13;
			if (count.wing === 0) index.at("rimShot", foundItemValue.x, foundItemValue.y, -foundItemValue.d, foundItemValueRadius, foundItemValueRadius, foundItemValueRadius, .24 * sidesLR72, .18, product3, item);
			else if (count.wing === 1) pushInstance(index, "hunter", foundItemValue.x, foundItemValue.y, foundItemValue.d, foundItemValue.tx - foundItemValue.sx, -.28, -foundItemValue.sd, foundItemValueRadius * 1.3, foundItemValueRadius * 1.34, radius * 4), helperFunction60(index, foundItemValue.x, foundItemValue.y, foundItemValue.d + foundItemValueRadius, foundItemValue.tx - foundItemValue.sx, -.28, -foundItemValue.sd, foundItemValueRadius * 1.86, constantValue42);
			else if (count.wing === 2) {
				index.at("hiveDrone", foundItemValue.x, foundItemValue.y, -foundItemValue.d, .46, .46, .46, .19 * cosFn(radius * 6), .1, .33 * sinFn12(radius * 6), item);
				for (let sidesLR72 of sidesLR7) index.at("tracer", foundItemValue.x + sidesLR72 * .46, foundItemValue.y + .14, -foundItemValue.d, .72, .04, .07, radius * 33, 0, 0, constantValue21);
			} else index.at("facet", foundItemValue.x, foundItemValue.y, -foundItemValue.d, foundItemValueRadius, foundItemValueRadius * 1.6, foundItemValueRadius, radius * 5, 1.17, product3, item);
			index.at("light", foundItemValue.x, foundItemValue.y, -foundItemValue.d + .13, foundItemValueRadius * 2.6, foundItemValueRadius * 2.6, 1, 0, 0, 0, item);
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
				let product3 = Math.sin(radius * 14 + numericValue22 * product6 / 3) * foundItemValueRadius * .36;
				index.segment("tracer", foundItemValue.x + product3, foundItemValue.y + .043 * numericValue22, -foundItemValue.d, foundItemValue.x + (foundItemValue.sx - foundItemValue.x) * .11 + product3, foundItemValue.y + .36, -foundItemValue.d - 1.54 - numericValue22 * .26, .069, numericValue22 ? item : constantValue21);
			}
		}
	}
	function computedHelper8(index, numericValue22) {
		return Math.max(numericValue22 + .07, index);
	}
	function helperFunction66(index, entry, timeValue) {
		let entryIdentifier = entry.id, state = entry.age;
		if (!(!isEliteB(entryIdentifier) && !isEliteA(entryIdentifier) && entryIdentifier !== 22 && entryIdentifier !== 5 && entryIdentifier !== 2)) for (let part of entry.parts) {
			if (part.port || part.decoy || part.gone) continue;
			let alphaValue = dataObjectHelper24(entry, part), isEliteAFlag = isEliteA(entryIdentifier), isEliteBFlag = isEliteB(entryIdentifier), conditionFlag2 = part.clock === 0, clampedValue = clamp(1 - (state - part.delay) / .22, 0, 1);
			if (!conditionFlag2 && !clampedValue) continue;
			let alphaValueXCoord = alphaValue.x, alphaValueYCoord = alphaValue.y, alphaValueDistance = alphaValue.d, chosenValue = conditionFlag2 ? clamp(1 + (state - part.delay) / .86, .03, 1) : clampedValue, chosenValue2 = isEliteAFlag ? .97 : isEliteBFlag ? .66 : entryIdentifier === 5 ? .41 : .61, chosenValue3 = isEliteAFlag ? constantValue42 : isEliteBFlag ? 16730162 : entry.tint;
			if (!part.emitter && conditionFlag2 && (isEliteAFlag || isEliteBFlag)) {
				let difference = alphaValueXCoord - timeValue.x;
				index.segment("tracer", timeValue.x + difference * .81, timeValue.y + (alphaValueYCoord - timeValue.y) * .56, -timeValue.d + .16, alphaValueXCoord, alphaValueYCoord, -alphaValueDistance - .43, .34, 2568522);
				index.segment("tracer", timeValue.x + difference * .84, timeValue.y + (alphaValueYCoord - timeValue.y) * .67, -timeValue.d + .41, alphaValueXCoord, alphaValueYCoord, -alphaValueDistance - .38, .095, chosenValue3);
				index.at("hardpoint", alphaValueXCoord, alphaValueYCoord, -alphaValueDistance - .39 * chosenValue2, chosenValue2, chosenValue2, chosenValue2, 0, 0, state * .74, chosenValue3);
			}
			if (index.at("flareHot", alphaValueXCoord, alphaValueYCoord, -alphaValueDistance + .72, chosenValue2 * (1.8 + 1.68 * chosenValue), chosenValue2 * (1.8 + 1.68 * chosenValue), 1, 0, -.54, 0, 16756339), !conditionFlag2) index.at("ring", alphaValueXCoord, alphaValueYCoord, -alphaValueDistance + .38, chosenValue2 * (1.68 - clampedValue), 1, chosenValue2 * (1.68 - clampedValue), 0, ratio2, 0, 16764519), index.at("spark", alphaValueXCoord, alphaValueYCoord, -alphaValueDistance + .34, chosenValue2 * clampedValue * .64, chosenValue2 * clampedValue * .63, chosenValue2 * clampedValue * 1.52, 0, 0, state, constantValue21);
			else for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
				let total2 = state * 4 + numericValue22 * ratio2, product3 = chosenValue2 * (1.47 - chosenValue * .56);
				index.at("spark", alphaValueXCoord + cosFn(total2) * product3, alphaValueYCoord + sinFn12(total2) * product3, -alphaValueDistance + .49, .066, .19, .12, 0, 0, total2, 16770464);
			}
		}
	}
	function helperFunction67(index2, entry, timeValue, count) {
		let countIdentifier = count.id, radius2 = count.age, tint = count.tint;
		if (count.up && (helperFunction65(index2, timeValue, count), count.up.main && countIdentifier === 10 && !count.phase && (index2.at("ring", count.to, .088, -1.82, 1.22, 1, 1.22, 0, 0, 0, colorBright), index2.at("hammerOrb", count.to, 1.05, -1.82, .57, .57, .57, 0, 0, radius2 * 3), index2.at("light", count.to, 1.05, -1.52, 1.78, 1.78, 1, 0, 0, 0, colorBright))), helperFunction66(index2, count, timeValue), isBossA(countIdentifier)) {
			helperFunction64(index2, count, timeValue);
			return;
		}
		if (handler52(countIdentifier) || isBossC(countIdentifier) || countIdentifier === 10) {
			helperFunction63(index2, count, timeValue, entry.x);
			return;
		}
		if (handler51(countIdentifier)) {
			let chosenValue = countIdentifier === 15 ? 1.06 : .96, total3 = -timeValue.d + (countIdentifier === 15 ? 1 : 2.32);
			if (index2.at("ring", timeValue.x, timeValue.y, total3, 1 + .5 * sinFn12(radius2 * 4), 1, 1 + .5 * sinFn12(radius2 * 4), 0, ratio2, radius2, tint), countIdentifier === 9) {
				if (count.fired) for (let numericValue22 = 0; numericValue22 < 7; numericValue22++) {
					let ratio = (numericValue22 + radius2 * 6) % 7 / 7;
					index2.at("fx-arc", lerp(timeValue.x, count.at, ratio), lerp(timeValue.y, chosenValue, ratio), lerp(total3, .05, ratio), .53, .46, .53, radius2 * 4 + ratio, ratio2, 0, colorBright);
				}
				if (index2.segment("tracer", timeValue.x, timeValue.y, total3, count.at, chosenValue, .05, count.fired ? .36 : .048, constantValue42), index2.segment("tracer", timeValue.x, timeValue.y + .19, total3, count.at, chosenValue + .19, .05, count.fired ? .126 : .03, constantValue21), count.fired) for (let numericValue22 = 0; numericValue22 < 12; numericValue22++) {
					let remainder = (numericValue22 / 12 + radius2 * 1.62) % 1, lerpResult = lerp(timeValue.x, count.at, remainder), lerpResult2 = lerp(timeValue.y, chosenValue, remainder), lerpResult3 = lerp(total3, .05, remainder);
					index2.at("light", lerpResult, lerpResult2, lerpResult3, .94, 1.27, 1, 0, 0, 0, 16744742);
					numericValue22 % 4 === 0 && index2.at("ring", lerpResult, lerpResult2, lerpResult3, .38, 1, .38, 0, ratio2, 0, tint);
				}
				for (let numericValue22 = 0; numericValue22 < 5; numericValue22++) index2.at("spark", count.at + .34 * sinFn12(radius2 * 11 + numericValue22 * 3), chosenValue + .32 * cosFn(numericValue22 + radius2 * 7), .07, .14, .35, .18, radius2, 0, 0, tint);
			} else {
				let total2 = chosenValue + Math.min(2.4, count.front * .34), product3 = -count.front * .68;
				index2.segment("tracer", timeValue.x, timeValue.y, total3, count.at, total2, product3, .122, constantValue27);
				for (let numericValue22 = 0; numericValue22 < 9; numericValue22++) {
					let ratio = numericValue22 / 9;
					index2.at("ring", lerp(timeValue.x, count.at, ratio), lerp(timeValue.y, total2, ratio), lerp(total3, product3, ratio), .15, 1, .22, numericValue22 % 2 * ratio2, ratio2, 0, constantValue27);
				}
				index2.at("hammerOrb", count.at, total2, product3, .96, .96, .96, 0, 0, radius2 * 2);
				index2.at("ring", count.from, .1, 0, 1.21, 1, 1.21, 0, 0, radius2, colorBright);
			}
			countIdentifier === 9 && index2.at("light", count.at, chosenValue, .3, 1.6, 1.6, 1, 0, 0, 0, tint);
			return;
		}
		for (let part of count.parts) {
			if (part.gone || part.port) continue;
			let colorValue = dataObjectHelper25(count, part), colorValueXCoord = colorValue.x, colorValueYCoord = colorValue.y, radius = part.r, index = part.index, clock = part.clock, measure = totalHelper12(colorValue.d, colorValueXCoord, entry.x, handler57(part)), computedValue = -measure;
			if (countIdentifier === 0 || countIdentifier === 18) {
				let clampedValue = clamp((radius2 - part.delay + .85) / .85, 0, 1), product3 = radius * (clock > 0 ? .91 : .21 + .7 * clampedValue);
				index2.at("cinder", colorValueXCoord, colorValueYCoord, computedValue + .15 * (1 - clamp(clock * 7, 0, 1)), product3, product3, product3, radius2 * 3, radius2 * 4, 0);
				index2.at("flareHot", colorValueXCoord, colorValueYCoord, computedValue + .02, product3 * 3.35, product3 * 3.35, 1, 0, -.58, 0, 16750387);
				for (let numericValue22 = 0; numericValue22 < 4; numericValue22++) {
					let total2 = radius2 * 2.8 + numericValue22 * ratio2;
					index2.at("fx-flame", colorValueXCoord + product3 * .83 * cosFn(total2), colorValueYCoord + product3 * .84 * sinFn12(total2), computedValue + .27 * product3, product3 * .24, product3 * .24, product3 * .21, radius2, numericValue22, total2);
				}
				if (clock > 0) {
					let ratio = 1 / Math.hypot(colorValue.vx, colorValue.vy, 1);
					for (let numericValue22 = 1; numericValue22 <= 6; numericValue22++) {
						let product3 = .42 * numericValue22 * ratio, product5 = radius * (.69 - numericValue22 * .082);
						index2.at("spark", colorValueXCoord - colorValue.vx * product3 + .082 * sinFn12(numericValue22 + radius2 * 10), computedHelper8(colorValueYCoord - colorValue.vy * product3, product5), computedValue - product3, product5, product5, product5 * 1.45, 0, 0, radius2, numericValue22 % 2 ? colorBright : constantValue42);
					}
					for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) {
						let remainder = (numericValue22 / 3 + radius2 * 2) % 1, product3 = radius * (.24 + remainder * .3), product5 = (.78 + remainder * 1.77) * ratio;
						index2.at(remainder < .48 ? "fx-flame" : "fx-smoke", colorValueXCoord - colorValue.vx * product5 + .14 * cosFn(numericValue22 * 7 + radius2 * 9), computedHelper8(colorValueYCoord - colorValue.vy * product5, product3), computedValue - product5, product3, product3, product3, radius2, numericValue22, radius2);
					}
				}
			} else if (isEliteB(countIdentifier) || countIdentifier === 22) {
				let product5 = clamp(radius * 1.51, .61, .94) * (clock > 0 ? 1 : clamp((radius2 - part.delay + .73) / .86, .13, .87)), point = colorValue.vx, yCoord = colorValue.vy;
				if (countIdentifier === 14 ? index2.at("quill", colorValueXCoord, colorValueYCoord, computedValue, product5, product5, product5, Math.atan2(-point, 1), .12, (index % 2 ? 1 : -1) * .52 * sinFn12(radius2 * 5), tint) : pushInstance(index2, countIdentifier === 22 ? "hunter" : "dive", colorValueXCoord, colorValueYCoord, measure, point, yCoord, -1, product5, product5 * 1.12, radius2 * (countIdentifier === 1 ? 4 : 3)), clock > 0) {
					let ratio = .79 * product5 / Math.hypot(point, yCoord, 1), product3 = ratio * 2.98;
					pushInstance(index2, "fx-plume", colorValueXCoord - product3 * point, colorValueYCoord - product3 * yCoord, measure + product3, point, yCoord, -1, product5 * .31, product5 * 1.96, radius2, 16741926);
					pushInstance(index2, "fx-flame", colorValueXCoord - ratio * point * 1.63, colorValueYCoord - ratio * yCoord * 1.63, measure + ratio * 1.63, point, yCoord, -1, product5 * .23, product5 * .91);
					index2.at("flareHot", colorValueXCoord - ratio * point, colorValueYCoord - ratio * yCoord, computedValue - ratio, product5 * 2.3, product5 * 2.3, 1, 0, -.61, 0, 16757094);
				}
			} else if (countIdentifier === 2) {
				for (let numericValue22 = 0; numericValue22 < 14; numericValue22++) {
					let ratio = numericValue22 / 14, total2 = lerp(timeValue.x, colorValueXCoord, ratio) + 1.86 * sinFn12(radius2 * 4 + ratio * math58 * 2 + index * math58) * sinFn12(math58 * ratio), total3 = lerp(timeValue.y, colorValueYCoord, ratio) + .54 * sinFn12(math58 * 3 * ratio + radius2 * 4) * sinFn12(ratio * math58);
					index2.at("vertebra", total2, total3, lerp(-timeValue.d, computedValue, ratio), .61, .61, .49 + math59(timeValue.d - part.d) * .061, .45 * cosFn(ratio * product6 + radius2 * 4));
				}
				index2.at("viper", colorValueXCoord, colorValueYCoord, computedValue, 1, 1, 1, .27 * sinFn12(radius2 * 4), .16, 0);
				index2.at("spark", colorValueXCoord, colorValueYCoord + .75, computedValue + .81, .32, .45, .36, radius2, 0, 0, colorBright);
				index2.at("light", colorValueXCoord, colorValueYCoord + .75, computedValue + .81, 1.54, 1.72, 1, 0, 0, 0, colorBright);
			} else if (countIdentifier === 4 || countIdentifier === 12) {
				let negatedFlag = !part.decoy;
				index2.at("facet", colorValueXCoord, colorValueYCoord, computedValue, .79, .87, .79, radius2 * 2.35, 0, .11 * sinFn12(radius2 * 3), negatedFlag ? 16741071 : 8555183);
				negatedFlag && clock < .6 && (countIdentifier === 12 ? helperFunction62(index2, timeValue.x, timeValue.y, timeValue.d, colorValueXCoord, colorValueYCoord, part.d, 16750587, radius2 + index) : index2.segment("tracer", timeValue.x, timeValue.y, -timeValue.d + 1.18, colorValueXCoord, colorValueYCoord, computedValue, .096, colorBright), index2.at("ring", colorValueXCoord, colorValueYCoord, computedValue, .99, 1, .99, 0, ratio2, radius2, colorBright));
			} else if (countIdentifier === 5) {
				index2.at("hiveDrone", colorValueXCoord, colorValueYCoord, computedValue, .58, .58, .58, .17 * cosFn(radius2 * 3), .19, .24 * sinFn12(index + radius2 * 7));
				for (let sidesLR72 of sidesLR7) index2.at("tracer", colorValueXCoord + sidesLR72 * .65, colorValueYCoord + .15, computedValue, .75, .064, .09, radius2 * 34 * sidesLR72, 0, 0, constantValue21);
			} else if (countIdentifier === 16) {
				for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
					let total2 = radius2 * 7 + numericValue22 * 1.047, total3 = .52 + .073 * numericValue22;
					index2.at("shellFlake", colorValueXCoord + total3 * sinFn12(total2), .61 + .41 * numericValue22, computedValue + total3 * cosFn(total2), .49, .31, .29, total2, total2, radius2 * 6, 4215404);
				}
				for (let numericValue22 = 0; numericValue22 < 9; numericValue22++) {
					let ratio = numericValue22 / 9, total2 = colorValueXCoord + .22 * sinFn12(radius2 * 11 - ratio * 5);
					index2.at("ring", total2, .3 + ratio * 2.82, computedValue, .28 + ratio * .64, 1, .28 + ratio * .68, radius2 + numericValue22, .19, .23, numericValue22 % 3 ? tint : constantValue21);
				}
			} else if (countIdentifier === 21) {
				let product3 = (index - 1) * 3.14;
				index2.at("ring", product3, 1.32, -8.42, .94, 1, 1.27, 0, ratio2, radius2, tint);
				index2.at("hammerOrb", colorValueXCoord, colorValueYCoord, computedValue, .48, .48, .48, 0, radius2, radius2 * 6, tint);
			} else index2.at("quill", colorValueXCoord, colorValueYCoord, computedValue, .46 * 1.39, .64, .65, Math.atan2(part.tx - part.sx, part.sd), .12, (index % 2 ? 1 : -1) * .65 * sinFn12(radius2 * 5), tint), clock > 0 && (index2.segment("tracer", colorValueXCoord, colorValueYCoord + .12, computedValue, colorValueXCoord + (part.sx - colorValueXCoord) * .15, colorValueYCoord + .22, computedValue - 2.7, .126, tint), index2.at("spark", colorValueXCoord, colorValueYCoord + .16, computedValue + .68, .18, .19, .47, radius2, 0, radius2, tint));
			clock > 0 && !isEliteA(countIdentifier) && !isEliteB(countIdentifier) && countIdentifier !== 22 && index2.segment("tracer", colorValueXCoord, colorValueYCoord, computedValue, colorValueXCoord + .06 * (part.sx - colorValueXCoord), colorValueYCoord + .08, computedValue - 1.48, .082, tint);
			index2.at("light", colorValueXCoord, colorValueYCoord, computedValue + .14, radius * 2.61, radius * 2.36, 1, 0, 0, 0, part.decoy ? 6121369 : tint);
		}
	}
	function statCapFor(statCapFor2, statCapFor3) {
		if (statCapFor2.rules !== 790) return statCaps[statCapFor3];
		switch (statCapFor3) {
			case "rounds": return Math.min(16, 4 + Math.ceil(statCapFor2.round / 4));
			case "rate": return Math.min(820, 220 + Math.floor(statCapFor2.round / 2) * 24);
			case "reach": return Math.min(23, 9 + Math.floor(statCapFor2.round / 3));
			case "squadRounds": return Math.min(7, 3 + Math.ceil(statCapFor2.round / 11));
			case "effect": return Math.min(8, 4 + Math.floor(statCapFor2.round / 6));
			default: return statCaps[statCapFor3];
		}
	}
	var bossCountCap = (bossCountCap2) => bossCountCap2.rules === 790 ? 44 : 28;
	function chosenHelper58(index, numericValue22, numericValue23, count) {
		let ratio = numericValue22 / (numericValue23 * .01 * (count ? 1.42 : 1));
		return index.rules === 790 && ratio < .032 ? .021 + .011 * (ratio / .032) ** 1.55 : ratio;
	}
	var items87 = [
		0,
		1,
		2,
		4,
		8,
		16,
		32,
		64,
		128
	], items88 = [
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
	function flagHelper5(index) {
		if (index.warning) return true;
		for (let hazard of index.hazards) if (hazard.d < 9 && Math.abs(hazard.x - index.x) < 3.3) return true;
		return false;
	}
	function chosenHelper59(numericValue22) {
		return numericValue22 < 1 ? 0 : numericValue22 < 2 ? 1 : numericValue22 < 4 ? 2 : numericValue22 < 8 ? 3 : numericValue22 < 16 ? 4 : numericValue22 < 32 ? 5 : numericValue22 < 64 ? 6 : numericValue22 < 128 ? 7 : 8;
	}
	function chosenHelper60(numericValue22, numericValue23, numericValue24) {
		let item = items87[numericValue23 + 1];
		return !item || !numericValue24 || numericValue22 === items87[numericValue23] ? 0 : Math.min(numericValue24, Math.ceil(numericValue24 * (numericValue22 - items87[numericValue23]) / (item - items87[numericValue23])));
	}
	function computedHelper9(index, textValue13) {
		let chosenValue = textValue13 === "gun" ? index.gearLevel.gun : textValue13 === "mech" ? index.gearLevel.suit + index.shell : textValue13 === "pet" ? index.gearLevel.pet + index.companion : index.gearLevel.side + index.mount;
		return Math.max(index.levels[textValue13], chosenValue);
	}
	function talentTier(talentTier2, talentTier3) {
		let talentTierTimeValue = computedHelper9(talentTier2, talentTier3);
		return talentTierTimeValue < 2 ? 0 : talentTierTimeValue < 3 ? 1 : talentTierTimeValue < 5 ? 2 : talentTierTimeValue < 8 ? 3 : talentTierTimeValue < 12 ? 4 : 5;
	}
	function chosenHelper61(numericValue22, numericValue23, numericValue24) {
		if (numericValue22 < 2) return "rifle";
		let computedValue = numericValue23 + numericValue24 & 7;
		return computedValue !== 0 && !(numericValue22 >= 4 && computedValue === 4) && !(numericValue22 >= 7 && computedValue === 2) ? "rifle" : numericValue22 === 8 ? computedValue === 0 ? "arc" : computedValue === 4 ? "glacier" : "nova" : numericValue22 === 7 ? "seeker" : numericValue22 === 6 ? "glacier" : numericValue22 === 5 ? "nova" : numericValue22 === 3 ? "arc" : "rail";
	}
	function makeEvent(event, event2, event3, event4, event5) {
		return {
			at: event,
			name: event2,
			action: event3,
			names: event4.split(" "),
			threat: event5
		};
	}
	var items89 = [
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
	];
	function computedValueHelper3(index) {
		let computedValue = -1;
		for (let constantValue17 = 0; constantValue17 < items89.length && index > items89[constantValue17].at; constantValue17++) computedValue = constantValue17;
		return computedValue;
	}
	var dataObject39 = {
		gun: "贯星轨道",
		troop: "先锋连队",
		mech: "地脉装甲",
		pet: "雷纹契约",
		side: "双月飞盘",
		support: "净空机群",
		life: "心脉共振"
	};
	function makeBuild(build, build2, build3, build4, build5, build6) {
		return {
			title: build,
			icon: build2,
			color: build3,
			detail: build4,
			final: build5,
			ultimate: build6
		};
	}
	var dataObject40 = {
		gun: [makeBuild("折光游侠", "prism", "#45eeff", "肩部展开晶翼，三束折射光横切敌阵。", "七曜棱镜", "折射扩大成七束，中心再分裂出横向光刃。"), makeBuild("陨星猎手", "nova", "#ffb047", "背部升起熔核，连续标记两处落星。", "恒星风暴", "五颗陨星连落，在着陆区留下持续灼烧。")],
		troop: [makeBuild("疾风先锋", "ranger", "#6fffe1", "全队亮起青色翼旗，左右两路先锋斜线冲锋。", "千骑破阵", "增至四路冲锋，随后中央纵队贯穿战场。"), makeBuild("寒铁卫队", "veteran", "#90bcff", "前排换装冰蓝盾徽，沿路展开减速冰墙。", "永冻堡垒", "三重冰墙逐排推进，冻住命中的敌群。")],
		mech: [makeBuild("雷铸巨像", "tesla", "#c699ff", "双肩树起导电角，落雷后向两侧分叉。", "天罚雷神", "连续雷击三处，每次都能沿横向传导。"), makeBuild("引力重装", "reactor", "#6bf4ff", "背部磁环旋转，目标脚下形成持续减速力场。", "双星引擎", "两处力场同时压制，能量桥贯穿两个中心。")],
		pet: [makeBuild("焰翼龙群", "dragon", "#ff994e", "召来一只火翼兽，周期喷吐三道扇形火焰。", "赤焰双生", "另一侧再召来一只火翼兽，交叉吐息并留下火池。"), makeBuild("追月狼群", "wolf", "#baff73", "青绿狼灵沿两条路线朝目标飞扑。", "群狼夜行", "三只狼灵分四路撕开敌阵，再跃向后排。")],
		side: [makeBuild("环月卫星", "disk", "#87e6ff", "双侧装配环刃，向前投放一组持续旋切的月轮。", "月蚀星环", "三轮在敌阵交错旋切，外圈附加冰冻。"), makeBuild("猎隼阵列", "drill", "#ffa065", "两翼展开定向浮游炮，锁定精英交叉集火。", "天网封锁", "增至四翼，交叉集火后再追击纵深目标。")],
		support: [makeBuild("星标指挥", "npc-jet", "#83afff", "蓝色侦察机在上空巡航，依次轰击三处地标。", "北斗天阵", "七个地标接力引爆，照亮整条战线。"), makeBuild("风暴航队", "chopper", "#5affde", "两艘绿色飞行器掠过，一道电幕横扫前排。", "极光舰队", "三道电幕交替横扫，命中后减速并放电。")],
		life: [makeBuild("翠心守卫", "medic", "#58ffae", "双肩长出护翼，生命脉冲扩大并回复生命。", "常青之盾", "双重脉冲清场，每次恢复生命和一层护甲。"), makeBuild("赤心斗士", "core", "#ff9577", "脊背展开赤色晶刺，损失生命会强化反震。", "不屈之心", "三次连续反震，低血量时冲击更强。")]
	}, makeSynergy = (synergy, synergy2, synergy3, synergy4, synergy5, synergy6, synergy7) => ({
		a: synergy,
		b: synergy2,
		id: synergy3,
		name: synergy4,
		desc: synergy5,
		icon: synergy6,
		color: synergy7
	}), items90 = [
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
	function itemsHelper9(index) {
		return items90.filter((item) => index[item.a] >= 2 && index[item.b] >= 2);
	}
	var handler64 = (index, entry) => index[entry] ? dataObject40[entry][index[entry] - 1] : undefined;
	function chosenHelper62(index, entry, timeValue) {
		let count = handler64(entry, timeValue);
		return index[timeValue] >= 5 && count ? index[timeValue] >= 8 ? count.final : count.title : index[timeValue] >= 3 ? dataObject39[timeValue] : "";
	}
	function chosenHelper63(index, entry, timeValue) {
		let index2 = index[timeValue];
		return index2 < 3 ? 0 : index2 < 5 || !entry[timeValue] ? 1 : entry[timeValue] + (index2 < 8 ? 1 : 3);
	}
	var handler65 = (index) => 16 - 2 * Math.min(3, Math.max(0, index)), buildSlots = [
		"gun",
		"troop",
		"mech",
		"pet",
		"side",
		"support",
		"life"
	], dataObject41 = {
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
	function makePathNode(pathNode, pathNode2, pathNode3, pathNode4, pathNode5) {
		return {
			key: pathNode,
			path: pathNode2,
			name: pathNode3,
			effect: pathNode4,
			icon: pathNode5
		};
	}
	function makeKitTalent(kitTalent, kitTalent2, kitTalent3, kitTalent4, kitTalent5) {
		return {
			key: "kit_" + kitTalent,
			path: kitTalent2,
			name: kitTalent3,
			effect: kitTalent4,
			icon: kitTalent,
			art: kitTalent5,
			basic: true,
			item: kitTalent,
			entry: true
		};
	}
	var emptyBuildLevels = () => ({
		gun: 0,
		troop: 0,
		mech: 0,
		pet: 0,
		side: 0,
		support: 0,
		life: 0
	}), handler66 = () => ({
		gun: "rifle",
		troop: "gunner",
		ammo: "fire",
		side: "orbit",
		suit: "plate",
		pet: "dragon"
	});
	var items91 = [
		1,
		3,
		6,
		10,
		15,
		33,
		56,
		88
	], handler67 = (numericValue22) => numericValue22 < 88 ? items91.findIndex((item) => numericValue22 < item) : Math.floor((Math.sqrt(1 + 8 * (numericValue22 - 52)) - 1) / 2);
	function items68Helper2(callback, entry, timeValue, count, state = false) {
		let items68 = buildSlots.filter((buildSlot) => !count.includes(buildSlot)), items69 = items68.map((item2) => {
			let reduceResult = timeValue.reduce((accumulator, item, index) => accumulator + (item === item2 ? .35 + .65 * (index + 1) / timeValue.length : 0), 0), total2 = (item2 === "gun" ? 1.42 : item2 === "troop" || item2 === "life" ? 1.06 : .72) + .74 * Math.sqrt(Math.min(45, entry[item2])) + 1.05 * reduceResult;
			return {
				k: item2,
				w: state ? 1 : total2
			};
		}), product3 = callback() * items69.reduce((accumulator, item) => accumulator + item.w, 0);
		for (let item of items69) if (product3 -= item.w, product3 <= 0) return item.k;
		return items68[0];
	}
	function chosenHelper64(index) {
		let items68 = buildSlots.filter((buildSlot) => index[buildSlot] > 0);
		return items68.length === 1 && index[items68[0]] >= 4 ? items68[0] : undefined;
	}
	function chosenHelper65(event) {
		return event.branch || event.key === "flankLine" ? 1 : event.basic ? event.stat === "force" || event.stat === "maxHP" ? 1 / 0 : 3 : event.tiers ? 3 : event.chapter !== undefined ? 1 / 0 : [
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
		].includes(event.key) ? 1 : event.key === "rind" ? 4 : 3;
	}
	var localValue19 = new Set([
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
	function itemsHelper10(index, numericValue22, timeValue, count, state = [], text = [], alphaValue = [], options = false, colorValue = {}, lengthValue) {
		let seededRngResult = seededRng(index ^ Math.imul(numericValue22, 39217) ^ Math.imul(count, 193331)), fallbackValue = items89.some((item) => item.at === numericValue22) && !count, handler38 = (textValue13) => textValue13 === "gun" || textValue13 === "life" || (textValue13 === "troop" && lengthValue ? lengthValue.soldiers > 0 : timeValue[textValue13] > 0), sortResult = buildSlots.slice().sort((leftItem, rightItem) => totalHelper10(rightItem) - totalHelper10(leftItem));
		function totalHelper10(width) {
			return (lengthValue?.lastPick === width ? 5 : 0) + Math.sqrt(timeValue[width]) + alphaValue.slice(-9).reduce((accumulator, item, index) => accumulator + (item === width ? 1 + index * .26 : 0), 0);
		}
		let handler37 = (event) => {
			let path = event.path;
			return event.branch || state.includes(event.key) || (colorValue[event.key] || 0) >= chosenHelper65(event) || (event.since || 0) > numericValue22 ? false : event.key === "flankLine" ? !!lengthValue && lengthValue.soldiers >= 2 : event.key === "refuel" ? !!lengthValue?.casts || timeValue.support > 0 : !handler38(path) && !event.entry ? false : event.basic ? !(event.stat === "reach" && lengthValue && lengthValue.engagement >= bossCountCap(lengthValue) || event.stat === "rate" && lengthValue?.rules === 790 && lengthValue.rate > statCapFor(lengthValue, "rate") - 5 || event.stat && lengthValue && event.stat !== "men" && (event.stat === "hp" ? lengthValue.hp >= lengthValue.maxHP : lengthValue[event.stat] >= statCapFor(lengthValue, event.stat)) || event.item && lengthValue?.rank(event.item) && numericValue22 < 3) : numericValue22 === 1 || numericValue22 === 2 && (!localValue19.has(event.key) || !timeValue[path]) || event.key === "fang" && lengthValue && !lengthValue.rank("ice") && !lengthValue.rank("warden") && !lengthValue.skill("tundra") && !lengthValue.skill("cryo") && lengthValue.load.gun !== "glacier" || colorValue.oath >= 3 && ["bastion", "laststand"].includes(event.key) ? false : numericValue22 > 3 || localValue19.has(event.key) || !!event.tiers;
		}, items73 = items13.filter(handler37), items74 = [], localValue15 = new Set(), handler39 = (width) => {
			items74.push(width);
			width.chapter !== undefined && localValue15.add(width.chapter);
		}, foundItem = sortResult.find((item2) => handler38(item2) && timeValue[item2] && items73.some((item) => item.path === item2)), fallbackValue2 = lengthValue && sortResult.find((item) => handler38(item) && timeValue[item] >= 11 && !lengthValue.forms[item] && (item === foundItem || numericValue22 % 4 === 0 && !text.includes("route_" + item + "0")) && !text.slice(-6).includes("route_" + item + "0"));
		if (numericValue22 >= 3 && !count && !fallbackValue && fallbackValue2) for (let items122 of items12) items122.path === fallbackValue2 && handler39(items122);
		let foundItem2 = items13.filter((items132) => items132.tiers).filter((item) => colorValue[item.key] > 0 && colorValue[item.key] < 3 && items73.includes(item)).sort((leftItem, rightItem) => text.indexOf(leftItem.key) - text.indexOf(rightItem.key)).find((item) => text.length - text.indexOf(item.key) > 4);
		for (; items74.length < 3;) {
			let items69 = buildSlots.filter((buildSlot) => !items74.some((item) => item.path === buildSlot) && items73.some((item) => item.path === buildSlot));
			if (!items69.length) throw Error("No distinct reward left");
			let handler37 = (queueItem) => queueItem && items69.includes(queueItem) ? queueItem : undefined, conditionFlag2 = numericValue22 >= 3, items70 = items69.filter((item) => handler38(item) && timeValue[item] > 0), keyIndex;
			if (items74.length || (keyIndex = handler37(foundItem)), !keyIndex && items74.length === 2 && items74[0].branch && (keyIndex = handler37(foundItem)), !keyIndex && numericValue22 === 2 && !count && items74.length === 2 && lengthValue?.casts && items73.some((item) => item.key === "refuel") && (keyIndex = handler37("support")), !keyIndex && foundItem2 && !fallbackValue && (keyIndex = handler37(foundItem2.path)), !keyIndex && options && items74.length === 2 && seededRngResult() < .82 && (keyIndex = handler37("life")), !keyIndex && numericValue22 === 2 && !count && handler38("troop") && timeValue.troop && (keyIndex = handler37("troop")), !keyIndex && numericValue22 <= 2 && items74.length === 1) {
				let items68 = items69.filter((item) => !handler38(item) && item !== "troop");
				items68.length && (keyIndex = items68[Math.floor(seededRngResult() * items68.length)]);
			}
			if (!keyIndex && conditionFlag2 && items74.length < 2 && items70.length && seededRngResult() < .82) {
				let items68 = buildSlots.filter((buildSlot) => !items70.includes(buildSlot));
				keyIndex = items68Helper2(seededRngResult, timeValue, alphaValue, items68);
			}
			if (!keyIndex) {
				let items68 = items69.filter((item2) => items73.some((item) => item.path === item2 && !text.includes(item.key))), chosenValue = conditionFlag2 && items74.length === 2 && items68.length && seededRngResult() < .68 ? items68 : items69;
				keyIndex = items68Helper2(seededRngResult, timeValue, alphaValue, buildSlots.filter((buildSlot) => !chosenValue.includes(buildSlot)), numericValue22 <= 2 || seededRngResult() < .64);
			}
			let items68 = items73.filter((item) => item.path === keyIndex), items71 = items68.filter((item) => item.chapter === undefined || !localValue15.has(item.chapter)), chosenValue3 = items71.length ? items71 : items68, items72 = chosenValue3.filter((item) => !text.includes(item.key)), chosenValue = fallbackValue && !items74.length ? chosenValue3.find((item) => item.since === numericValue22) : undefined;
			if (!chosenValue && foundItem2 && chosenValue3.includes(foundItem2) && (chosenValue = foundItem2), !chosenValue && numericValue22 === 2 && !count && lengthValue?.casts && keyIndex === "support" && (chosenValue = chosenValue3.find((item) => item.key === "refuel")), !chosenValue && !count && numericValue22 >= 2 && numericValue22 <= 5 && keyIndex === "troop" && !colorValue.oath && (chosenValue = chosenValue3.find((item) => item.key === "oath")), !chosenValue) {
				let chosenValue = items72.length ? items72 : chosenValue3, fallbackValue = numericValue22 === 1 || !handler38(keyIndex) || numericValue22 === 2 && seededRngResult() < .65 || numericValue22 <= 5 && seededRngResult() < .28, items68 = chosenValue.filter((item) => !!item.basic === fallbackValue), chosenValue2 = items68.length ? items68 : chosenValue;
				chosenValue = items72.length ? chosenValue2[Math.floor(seededRngResult() * chosenValue2.length)] : chosenValue2.slice().sort((leftItem, rightItem) => text.indexOf(leftItem.key) - text.indexOf(rightItem.key))[0];
			}
			handler39(chosenValue);
		}
		numericValue22 === 5 && !count && lengthValue && lengthValue.soldiers >= 2 && !colorValue.flankLine && !items74.some((item) => item.key === "flankLine") && (items74[2] = talentByKey.flankLine);
		for (let { key: item } of items74) {
			let indexOfResult = text.indexOf(item);
			indexOfResult >= 0 && text.splice(indexOfResult, 1);
			text.push(item);
		}
		return items74.map((item) => item.key);
	}
	function computedHelper10(index) {
		let chosenValue = index.round === 1 ? Math.min(index.passed, 16) * 3 + index.defense.rewards + (index.clearedRound ? 16 : 0) : Math.floor(index.passed / 10) + index.defense.rewards + (index.clearedRound ? 8 : 0);
		return Math.max(chosenValue, index.t >= 3 ? 1 : 0);
	}
	function totalHelper14(numericValue22) {
		let difference = numericValue22 - 1;
		return 1 + 1.82 * difference + .365 * difference * difference + .037 * difference * difference * difference;
	}
	function totalHelper15(numericValue22) {
		let difference = numericValue22 - 1;
		return (numericValue22 % 20 === 9 ? 240 : 0) + difference % 10 * 6 + (Math.floor(difference / 10) + difference) % 6 + Math.min(3, Math.floor(difference / 5)) * 60;
	}
	var items92 = [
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
	function helperFunction68(index, numericValue22, timeValue) {
		if (numericValue22 < 6) return;
		let seededRngResult = seededRng(timeValue ^ Math.imul(21787, numericValue22)), items68 = [], constantValue17 = 0, numericValue23 = 0, computedValue = Math.min(12, 3 + Math.max(0, Math.floor((numericValue22 - 7) / 2)));
		for (let chosenValue4 = numericValue22 >= 9 ? 1 : 0; chosenValue4 < index.gates.length - 1; chosenValue4++) {
			let time = index.gates[chosenValue4].time, difference = index.gates[chosenValue4 + 1].time - time, total2 = time + .31 + seededRngResult() * .34;
			if (total2 < constantValue17 || index.incidents.some((incident) => incident.time - 3 < total2 && incident.end + 3 > total2) || index.lockStops?.includes(time)) continue;
			let chosenValue = numericValue23 === 0 ? numericValue22 === 6 ? 0 : numericValue22 === 7 ? 1 : numericValue22 === 8 ? 2 : computedValue - 1 : numericValue23 < 3 ? (numericValue22 + numericValue23) % 3 : Math.floor(seededRngResult() * computedValue), chosenValue2 = seededRngResult() < .5 ? -1 : 1, chosenValue3 = difference < 8 ? 1 : numericValue22 < 9 ? 2 : numericValue22 >= 18 && chosenValue4 % 2 === 0 ? 3 : 2;
			items68.push({
				time: total2,
				kind: chosenValue,
				flip: chosenValue2,
				beats: chosenValue3
			});
			constantValue17 = total2 + 12 + seededRngResult() * 5;
			numericValue23++;
		}
		index.fronts = items68;
		index.raids = index.raids.filter((raid) => items68.every((item) => raid < item.time - 2 || raid > item.time + item.beats * 1.75 + .45));
	}
	function dataObject27Helper2(numericValue22, entry, timeValue, numericValue23, state = 1, numericValue24 = 0) {
		let chosenValue = numericValue24 % 2 ? -entry : entry, clampedValue = clamp(timeValue, -4.65, 4.65), items68 = [clampedValue], constantValue17 = 1.54, constantValue18 = 0, constantValue19 = 0;
		switch (numericValue22) {
			case 0:
				numericValue23 >= 7 && items68.push(clampedValue > 0 ? -3.67 : 3.67);
				break;
			case 1:
				constantValue18 = chosenValue;
				items68 = [chosenValue * 4.27, 0];
				constantValue17 = 1.43;
				break;
			case 2:
				items68 = numericValue24 % 2 ? [-2.87, 2.87] : [
					-4.47,
					0,
					4.47
				];
				constantValue17 = 1.29;
				break;
			case 3:
				items68 = [
					chosenValue * 5.05,
					chosenValue * 1.61,
					-chosenValue * 1.61
				];
				constantValue17 = 1.42;
				break;
			case 4:
				constantValue18 = -chosenValue;
				items68 = [chosenValue * .57, -4.38 * chosenValue];
				constantValue17 = 1.64;
				break;
			case 5:
				constantValue18 = chosenValue;
				items68 = [chosenValue * 2.51, -chosenValue * 3.36];
				constantValue17 = 1.93;
				break;
			case 6:
				constantValue19 = .46;
				items68 = [clampedValue];
				constantValue17 = 2.32;
				break;
			case 7:
				items68 = [chosenValue * 4.43, chosenValue * .54];
				constantValue17 = 2.06;
				break;
			case 8:
				items68 = numericValue24 === 1 ? [clampedValue] : [chosenValue * 3.25, -chosenValue * 2.26];
				constantValue17 = 1.78;
				break;
			case 9:
				constantValue19 = .57;
				items68 = [clampedValue];
				constantValue17 = 2.16;
				break;
			case 10:
				items68 = numericValue24 % 2 ? [0] : [-4.13, 4.13];
				constantValue17 = numericValue24 % 2 ? 2.69 : 2.29;
				break;
			case 11:
				items68 = [
					chosenValue * 3.79,
					0,
					-chosenValue * 3.79
				];
				constantValue17 = 1.14;
				break;
		}
		let difference = (constantValue18 ? 1.91 : constantValue19 ? 1.82 : 1.61) - Math.min(.18, (numericValue23 - 6) * .012), bestLaneSpotResult = bestLaneSpot(items68, constantValue17, timeValue), dataObject27 = {
			weather: numericValue22,
			wind: constantValue18,
			tracking: constantValue19,
			style: numericValue22 === 0 || numericValue22 === 9 ? 0 : numericValue22 === 2 || numericValue22 === 6 ? 1 : numericValue22 === 3 ? 8 : numericValue22 === 7 ? 4 : 2,
			spots: items68,
			safe: bestLaneSpotResult,
			radius: constantValue17,
			heavy: true,
			time: difference,
			ttl: difference,
			power: 5,
			label: items92[numericValue22],
			step: numericValue24 + 1,
			total: state
		};
		return numericValue24 + 1 < state && (dataObject27.next = dataObject27Helper2(numericValue22 >= 8 && (numericValue23 + numericValue24) % 2 === 0 ? (numericValue22 + 3) % 8 : numericValue22, entry, bestLaneSpotResult, numericValue23, state, numericValue24 + 1)), dataObject27;
	}
	function helperFunction69(index, entry) {
		let timeValue = index.warning = dataObject27Helper2(entry.kind, entry.flip, index.x, index.round, entry.beats);
		index.hazards.length = 0;
		index.fx("alarm", index.x, 0, 1, 1, 16748601, timeValue.label);
	}
	function helperFunction70(index) {
		let warning = index.warning;
		if (!warning?.wind) return;
		let difference = 1 - warning.ttl / warning.time;
		if (difference < .23 || difference > .78) return;
		let computedValue = Math.sin((difference - .23) * Math.PI / .55), chosenValue = warning.weather === 5 && difference > .51 ? -1 : 1;
		index.steer.target = clamp(index.steer.target + warning.wind * chosenValue * computedValue * (warning.weather === 4 ? 3.45 : 4.8) * simStep, -5.65, 5.65);
	}
