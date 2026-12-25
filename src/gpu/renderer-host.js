/* ===== 渲染宿主：Worker 不可用时内联运行 GPU 渲染（抖音容器路径） ===== */
	var WorkerHost = class {
		constructor(textValue13, state) {
			this.tag = {};
			this.waiting = [];
			this.stopped = false;
			let index = this.tag, handler37 = () => {
				state && typeof textValue13=="string" && textValue13.startsWith("blob:") && URL.revokeObjectURL?.(textValue13);
				};
			index.reply = (reply) => {
				this.stopped || queueMicrotask(() => {
					this.stopped || this.onmessage?.({ data: reply });
				});
			};
			index.onload = () => {
				if (handler37(), !this.stopped) {
					if (!index.draw) {
						this.onerror?.((globalThis.ErrorEvent ? new globalThis.ErrorEvent("error", { message: "3D module unavailable" }) : { type: "error", message: "3D module unavailable" }));
						return;
					}
					for (let waiting of this.waiting) index.draw(waiting);
					this.waiting.length = 0;
				}
			};
			index.onerror = () => {
				handler37();
				this.stopped || this.onerror?.((globalThis.ErrorEvent ? new globalThis.ErrorEvent("error", { message: "3D module download failed" }) : { type: "error", message: "3D module download failed" }));
			};
			if (textValue13 === "__gpu__") { try { __gpuMain(index); queueMicrotask(() => index.onload?.()); } catch (error) { queueMicrotask(() => this.onerror?.({ type: "error", message: String(error) })); } }
			else { index.src = textValue13; window.__erSafeEl(document.head).append(index); }
		}
		postMessage(postMessage) {
			this.stopped || (this.tag.draw ? this.tag.draw(postMessage) : this.waiting.push(postMessage));
		}
		terminate() {
			this.stopped = true;
			this.waiting.length = 0;
			this.tag.reply = this.tag.draw = undefined;
			
		}
	};
