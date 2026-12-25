	/* 界面与 3D 渲染共用的视口算法。 */
	function smoothstepUi(value) {
		const clampedValue = clamp(value, 0, 1);
		return clampedValue * clampedValue * (3 - 2 * clampedValue);
	}
	function railTransition(railTransition2) {
		if (!railTransition2.rail?.on) return 0;
		if (railTransition2.round >= 7) return 1;
		return railTransition2.rail.locks < 6 ? 0 : smoothstepUi((railTransition2.t - railTransition2.rail.lockAt - .43) / 3.24);
	}
	const mobilePixelBudgets = [
		66e4,
		21e5,
		37e5
	], mobileScaleCaps = [
		1.35,
		2.4,
		3
	], mobileRenderSteps = [
		1,
		.91,
		.8,
		.7
	];
	function renderPixelScale(pixelScale, pixelScale2, pixelScale3, pixelScale4, pixelScale5, pixelScale6) {
		let pixelScaleComputedValue4 = Math.max(1, pixelScale * pixelScale2);
		if (pixelScale5) {
			let pixelScaleComputedValue = Math.min(Math.sqrt(mobilePixelBudgets[pixelScale4] / pixelScaleComputedValue4), mobileScaleCaps[pixelScale4]), pixelScaleComputedValue2 = Math.min(pixelScaleComputedValue, Math.max(1, pixelScale3)), pixelScaleComputedValue3 = Math.min(pixelScaleComputedValue2, pixelScaleComputedValue * mobileRenderSteps[3]);
			return Math.max(pixelScaleComputedValue3, pixelScaleComputedValue2 * pixelScale6);
		}
		let pixelScaleItem = [
			92e4,
			205e4,
			41e5
		][pixelScale4];
		return Math.min(Math.sqrt(pixelScaleItem / pixelScaleComputedValue4), pixelScale4 === 0 ? 1.15 : pixelScale4 === 1 ? 1.6 : 2.1, Math.max(1, pixelScale3) * (pixelScale4 === 2 ? 1.16 : 1)) * pixelScale6;
	}

	const cameraRadians = (degrees) => degrees * Math.PI / 180;
	const CameraRig = class {
		constructor() {
			this.vw = 0;
			this.vh = 0;
			this.camera = {
				position: {
					x: 0,
					y: 0,
					z: 10
				},
				rotation: {
					x: 0,
					y: 0,
					z: 0
				},
				fov: 48,
				aspect: 1
			};
			this.sy = 0;
			this.cy = 1;
			this.sx = 0;
			this.ax = 1;
			this.sz = 0;
			this.cz = 1;
			this.focal = 1;
			this.cx = {
				x: 0,
				v: 0
			};
			this.side = 0;
			this.bank = 0;
			this.zoom = 0;
			this.outboard = 0;
			this.boom = 0;
			this.boss = 0;
			this.intro = 1;
			this.accel = 0;
			this.jolt = 0;
			this.pull = 0;
			this.heading = 0;
			this.forward = 0;
			this.offset = 0;
			this.time = 0;
		}
		viewport(viewport, viewport2) {
			this.vw = viewport;
			this.vh = viewport2;
		}
		get width() {
			return this.vw || innerWidth;
		}
		get height() {
			return this.vh || innerHeight;
		}
		project(project, project2, project3) {
			let position = this.camera.position, projectDifference = project - position.x, projectDifference2 = project2 - position.y, projectDifference3 = -project3 - position.z, projectDifference4 = projectDifference * this.cy - projectDifference3 * this.sy, projectTotal = projectDifference * this.sy + projectDifference3 * this.cy, projectTotal2 = projectDifference2 * this.ax + projectTotal * this.sx, projectDifference5 = projectDifference2 * this.sx - projectTotal * this.ax, projectRatio = this.focal / Math.max(.01, projectDifference5);
			return {
				x: this.width * .5 + (this.cz * projectDifference4 + this.sz * projectTotal2) * projectRatio,
				y: this.height * .5 + (this.sz * projectDifference4 - this.cz * projectTotal2) * projectRatio,
				visible: projectDifference5 > .19 && projectDifference5 < 315
			};
		}
		screenSpan() {
			return Math.abs(this.project(5.65, 0, 0).x - this.project(-5.65, 0, 0).x);
		}
		tapX(tapX, tapX2) {
			let xCoord = this.project(0, 0, tapX2).x, tapXDifference = this.project(3.15, 0, tapX2).x - xCoord;
			return clamp((tapX - xCoord) / Math.max(2, tapXDifference) * 3.15, -5.65, 5.65);
		}
		reset(reset = false) {
			this.cx = {
				x: 0,
				v: 0
			};
			this.side = 0;
			this.bank = 0;
			this.boom = 0;
			this.boss = 0;
			this.accel = 0;
			this.outboard = 0;
			this.jolt = 0;
			this.pull = 0;
			this.zoom = 0;
			this.intro = reset ? 1 : 0;
			this.offset = 0;
			this.forward = 0;
		}
		kick(kick, kick2 = 0) {
			this.jolt = Math.min(.33, this.jolt + kick);
			this.pull = Math.min(3.1, this.pull + kick2);
		}
		update(update, update2, update3, update4 = false) {
			this.time += update3;
			let updateXCoord = update.x, updateRatio = this.width / this.height, clampedValue = clamp((1.04 - updateRatio) / .642, 0, 1), tracking = update2.tracking, updateChosenValue = update4 ? 1 : 0;
			this.intro = dampLerp(this.intro, updateChosenValue, 7.64, update3);
			let intro = this.intro, updateFallbackValue = !!update.boss && !update.end;
			this.boss = dampLerp(this.boss, updateFallbackValue ? 1 : 0, 3.35, update3);
			this.boom = dampLerp(this.boom, update.end === "won" ? 1 : 0, 3.7, update3);
			this.accel = dampLerp(this.accel, update.overdrive ? 1 : 0, 5.25, update3);
			this.bank = dampLerp(this.bank, update.steer.bank, 9.1, update3);
			this.zoom = dampLerp(this.zoom, clamp((update.men - 1) / 19, 0, 1), 4.26, update3);
			this.outboard = dampLerp(this.outboard, update.wingLine && update.men >= 20 ? 1 : 0, 4.76, update3);
			this.side = dampLerp(this.side, updateXCoord, 29, update3);
			moveSquad(this.cx, this.side + update.steer.v * .031, 22.2, update3);
			let updateDifference = 1 - intro, updateProduct = tracking * updateDifference, updateChosenValue2 = update.boss ? Math.sin(Math.PI * clamp(update.boss.age / 1.46, 0, 1)) ** 2 * updateProduct : 0, clampedValue2 = clamp((updateRatio - 1.18) / .6, 0, 1), updateChosenValue3 = this.width >= 960 ? clamp((updateRatio - 1.04) / .3, 0, 1) : 0, updateProduct2 = (update2.view ?? .75) * updateChosenValue3 * updateChosenValue3 * (3 - 2 * updateChosenValue3) * updateDifference, updateChosenValue4 = update4 ? 0 : railTransition(update), updateChosenValue5 = update.round === 7 && update.rail?.on ? Math.sin(Math.PI * update.rail.deck) : 0, updateDifference2 = 2.8 * updateProduct2 + 1.1 * updateChosenValue5 * updateProduct + lerp(47.8, 60.2, clampedValue) + (update.rail?.on && !update4 ? 4.2 * clampedValue : 0) - updateChosenValue2 * 1.12 + this.zoom * 3.9 + this.boss * 2.1 + (.71 * this.accel + this.pull * .4) * updateProduct - intro * 1.72, updateRatio2 = .5 / Math.tan(cameraRadians(updateDifference2 * .5)), updateFallbackValue2 = update.rail?.on && !update4, updateChosenValue6 = updateFallbackValue2 ? updateChosenValue4 * (1 - update.rail.deck) : 0, updateTotal = updateProduct2 * (.075 - .031 * this.zoom) + (updateFallbackValue2 ? .65 + .024 * clampedValue - .014 * this.boss : lerp(.666 + .012 * clampedValue - .044 * this.zoom - .012 * this.boss + .044 * this.boom + .017 * updateChosenValue2, .686 - .124 * this.zoom, intro)), cameraRadiansResult = cameraRadians(updateProduct2 * (updateFallbackValue2 ? 11.5 : 13.8) + (updateFallbackValue2 ? 28.4 + clampedValue * 6.9 + update.rail.deck * 1.72 - updateChosenValue2 * .95 : lerp(30.6 + 13.8 * clampedValue - .86 * clampedValue2 + .48 * this.zoom + .51 * this.boss - .93 * updateChosenValue2, 28.62 + 15.75 * clampedValue - 1.28 * clampedValue2, intro)));
			this.heading = cameraRadiansResult - Math.atan((updateTotal - .5) / updateRatio2);
			let updateTotal2 = lerp(1.057, .874 - .084 * this.zoom, clampedValue) + (update4 ? .042 : 0), updateDifference3 = lerp(15.68 + this.zoom * 1.68, 10.63, intro) + this.boss * 1.14 - this.boom * 1.23, updateTotal3 = updateProduct2 * (updateFallbackValue2 ? 5.7 : 6.95) + (updateFallbackValue2 ? Math.max(17.24 + this.boss, 14.26 * updateRatio2 / (updateRatio * .9)) + updateChosenValue6 * 4.1 : Math.max(updateDifference3, 13.27 * updateRatio2 / (updateRatio * updateTotal2))) * (1 + .091 * this.outboard * clampedValue * updateDifference), clampedValue3 = clamp(1.05 - clampedValue * .762, .27, 1), updateProduct3 = .022 * this.jolt * update2.fx, updateTotal4 = .27 * updateChosenValue2 * clampedValue3 + intro * 1.15 * Math.sin(this.time * .56) + this.cx.x * (.21 - .095 * updateProduct2) * updateProduct * clampedValue3, updateProduct4 = Math.cos(cameraRadiansResult) * updateTotal3, updateProduct5 = .009 * Math.sin(this.time * 6.07) * updateProduct, position = this.camera.position, rotation = this.camera.rotation, updateChosenValue7 = updateFallbackValue2 && update.round === 6 ? clampedValue * (1 - updateChosenValue4) : 0;
			position.x = -1.45 * updateChosenValue7 + updateChosenValue6 * 2.73 + updateTotal4 + Math.sin(this.time * 136) * updateProduct3;
			position.y = Math.sin(cameraRadiansResult) * updateTotal3 + updateProduct5 + Math.cos(this.time * 139) * updateProduct3;
			position.z = updateProduct4 + this.pull * .056 * tracking;
			rotation.x = -this.heading + this.jolt * .003 * Math.cos(this.time * 102) * update2.fx;
			rotation.y = -Math.atan2(2.11 * updateChosenValue7, updateProduct4) + this.cx.x * (.003 - .002 * updateProduct2) * updateProduct * clampedValue3 + updateChosenValue2 * .012 * clampedValue3 + intro * .071 * Math.sin(this.time * .56);
			rotation.z = updateFallbackValue2 ? -this.bank * .009 * updateProduct * clampedValue3 + this.jolt * .004 * Math.sin(this.time * 89) * update2.fx : 0;
			this.sy = Math.sin(rotation.y);
			this.cy = Math.cos(rotation.y);
			this.sx = Math.sin(rotation.x);
			this.ax = Math.cos(rotation.x);
			this.sz = Math.sin(rotation.z);
			this.cz = Math.cos(rotation.z);
			this.focal = this.height * updateRatio2;
			this.camera.aspect = updateRatio;
			this.camera.fov = updateDifference2;
			this.jolt *= Math.exp(-16.42 * update3);
			this.pull *= Math.exp(-6.65 * update3);
		}
	};
