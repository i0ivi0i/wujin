	var Tr = class {
		constructor(e, s) {
			this.tag = {};
			this.waiting = [];
			this.stopped = false;
			let i = this.tag, r = () => {
				s && typeof e=="string" && e.startsWith("blob:") && URL.revokeObjectURL?.(e);
				};
			i.reply = (n) => {
				this.stopped || queueMicrotask(() => {
					this.stopped || this.onmessage?.({ data: n });
				});
			};
			i.onload = () => {
				if (r(), !this.stopped) {
					if (!i.draw) {
						this.onerror?.((globalThis.ErrorEvent ? new globalThis.ErrorEvent("error", { message: "3D module unavailable" }) : { type: "error", message: "3D module unavailable" }));
						return;
					}
					for (let n of this.waiting) i.draw(n);
					this.waiting.length = 0;
				}
			};
			i.onerror = () => {
				r();
				this.stopped || this.onerror?.((globalThis.ErrorEvent ? new globalThis.ErrorEvent("error", { message: "3D module download failed" }) : { type: "error", message: "3D module download failed" }));
			};
			if (e === "__gpu__") { try { __gpuMain(i); queueMicrotask(() => i.onload?.()); } catch (err) { queueMicrotask(() => this.onerror?.({ type: "error", message: String(err) })); } }
			else { i.src = e; window.__erSafeEl(document.head).append(i); }
		}
		postMessage(e) {
			this.stopped || (this.tag.draw ? this.tag.draw(e) : this.waiting.push(e));
		}
		terminate() {
			this.stopped = true;
			this.waiting.length = 0;
			this.tag.reply = this.tag.draw = undefined;
			
		}
	};
