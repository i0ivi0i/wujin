	/* Shared viewport math for the interface and 3D renderer. */
	function smoothstepUi(value) {
		const x = clamp(value, 0, 1);
		return x * x * (3 - 2 * x);
	}
	function railTransition(run) {
		if (!run.rail?.on) return 0;
		if (run.round >= 7) return 1;
		return run.rail.locks < 6 ? 0 : smoothstepUi((run.t - run.rail.lockAt - .43) / 3.24);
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
	function renderPixelScale(t, e, s, i, r, n) {
		let a = Math.max(1, t * e);
		if (r) {
			let h = Math.min(Math.sqrt(mobilePixelBudgets[i] / a), mobileScaleCaps[i]), f = Math.min(h, Math.max(1, s)), c = Math.min(f, h * mobileRenderSteps[3]);
			return Math.max(c, f * n);
		}
		let o = [
			92e4,
			205e4,
			41e5
		][i];
		return Math.min(Math.sqrt(o / a), i === 0 ? 1.15 : i === 1 ? 1.6 : 2.1, Math.max(1, s) * (i === 2 ? 1.16 : 1)) * n;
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
		viewport(e, s) {
			this.vw = e;
			this.vh = s;
		}
		get width() {
			return this.vw || innerWidth;
		}
		get height() {
			return this.vh || innerHeight;
		}
		project(e, s, i) {
			let r = this.camera.position, n = e - r.x, a = s - r.y, o = -i - r.z, l = n * this.cy - o * this.sy, h = n * this.sy + o * this.cy, f = a * this.ax + h * this.sx, c = a * this.sx - h * this.ax, u = this.focal / Math.max(.01, c);
			return {
				x: this.width * .5 + (this.cz * l + this.sz * f) * u,
				y: this.height * .5 + (this.sz * l - this.cz * f) * u,
				visible: c > .19 && c < 315
			};
		}
		screenSpan() {
			return Math.abs(this.project(5.65, 0, 0).x - this.project(-5.65, 0, 0).x);
		}
		tapX(e, s) {
			let i = this.project(0, 0, s).x, r = this.project(3.15, 0, s).x - i;
			return clamp((e - i) / Math.max(2, r) * 3.15, -5.65, 5.65);
		}
		reset(e = false) {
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
			this.intro = e ? 1 : 0;
			this.offset = 0;
			this.forward = 0;
		}
		kick(e, s = 0) {
			this.jolt = Math.min(.33, this.jolt + e);
			this.pull = Math.min(3.1, this.pull + s);
		}
		update(e, s, i, r = false) {
			this.time += i;
			let n = e.x, a = this.width / this.height, o = clamp((1.04 - a) / .642, 0, 1), l = s.tracking, h = r ? 1 : 0;
			this.intro = dampLerp(this.intro, h, 7.64, i);
			let f = this.intro, c = !!e.boss && !e.end;
			this.boss = dampLerp(this.boss, c ? 1 : 0, 3.35, i);
			this.boom = dampLerp(this.boom, e.end === "won" ? 1 : 0, 3.7, i);
			this.accel = dampLerp(this.accel, e.overdrive ? 1 : 0, 5.25, i);
			this.bank = dampLerp(this.bank, e.steer.bank, 9.1, i);
			this.zoom = dampLerp(this.zoom, clamp((e.men - 1) / 19, 0, 1), 4.26, i);
			this.outboard = dampLerp(this.outboard, e.wingLine && e.men >= 20 ? 1 : 0, 4.76, i);
			this.side = dampLerp(this.side, n, 29, i);
			moveSquad(this.cx, this.side + e.steer.v * .031, 22.2, i);
			let u = 1 - f, d = l * u, p = e.boss ? Math.sin(Math.PI * clamp(e.boss.age / 1.46, 0, 1)) ** 2 * d : 0, m = clamp((a - 1.18) / .6, 0, 1), A = this.width >= 960 ? clamp((a - 1.04) / .3, 0, 1) : 0, v = (s.view ?? .75) * A * A * (3 - 2 * A) * u, g = r ? 0 : railTransition(e), b = e.round === 7 && e.rail?.on ? Math.sin(Math.PI * e.rail.deck) : 0, k = 2.8 * v + 1.1 * b * d + lerp(47.8, 60.2, o) + (e.rail?.on && !r ? 4.2 * o : 0) - p * 1.12 + this.zoom * 3.9 + this.boss * 2.1 + (.71 * this.accel + this.pull * .4) * d - f * 1.72, w = .5 / Math.tan(cameraRadians(k * .5)), B = e.rail?.on && !r, x = B ? g * (1 - e.rail.deck) : 0, D = v * (.075 - .031 * this.zoom) + (B ? .65 + .024 * o - .014 * this.boss : lerp(.666 + .012 * o - .044 * this.zoom - .012 * this.boss + .044 * this.boom + .017 * p, .686 - .124 * this.zoom, f)), E = cameraRadians(v * (B ? 11.5 : 13.8) + (B ? 28.4 + o * 6.9 + e.rail.deck * 1.72 - p * .95 : lerp(30.6 + 13.8 * o - .86 * m + .48 * this.zoom + .51 * this.boss - .93 * p, 28.62 + 15.75 * o - 1.28 * m, f)));
			this.heading = E - Math.atan((D - .5) / w);
			let y = lerp(1.057, .874 - .084 * this.zoom, o) + (r ? .042 : 0), Q = lerp(15.68 + this.zoom * 1.68, 10.63, f) + this.boss * 1.14 - this.boom * 1.23, j = v * (B ? 5.7 : 6.95) + (B ? Math.max(17.24 + this.boss, 14.26 * w / (a * .9)) + x * 4.1 : Math.max(Q, 13.27 * w / (a * y))) * (1 + .091 * this.outboard * o * u), T = clamp(1.05 - o * .762, .27, 1), M = .022 * this.jolt * s.fx, S = .27 * p * T + f * 1.15 * Math.sin(this.time * .56) + this.cx.x * (.21 - .095 * v) * d * T, R = Math.cos(E) * j, I = .009 * Math.sin(this.time * 6.07) * d, W = this.camera.position, X = this.camera.rotation, te = B && e.round === 6 ? o * (1 - g) : 0;
			W.x = -1.45 * te + x * 2.73 + S + Math.sin(this.time * 136) * M;
			W.y = Math.sin(E) * j + I + Math.cos(this.time * 139) * M;
			W.z = R + this.pull * .056 * l;
			X.x = -this.heading + this.jolt * .003 * Math.cos(this.time * 102) * s.fx;
			X.y = -Math.atan2(2.11 * te, R) + this.cx.x * (.003 - .002 * v) * d * T + p * .012 * T + f * .071 * Math.sin(this.time * .56);
			X.z = B ? -this.bank * .009 * d * T + this.jolt * .004 * Math.sin(this.time * 89) * s.fx : 0;
			this.sy = Math.sin(X.y);
			this.cy = Math.cos(X.y);
			this.sx = Math.sin(X.x);
			this.ax = Math.cos(X.x);
			this.sz = Math.sin(X.z);
			this.cz = Math.cos(X.z);
			this.focal = this.height * w;
			this.camera.aspect = a;
			this.camera.fov = k;
			this.jolt *= Math.exp(-16.42 * i);
			this.pull *= Math.exp(-6.65 * i);
		}
	};
