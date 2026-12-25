// 《无尽公路》抖音版主包入口：Feed 场景静态加载，详情场景动态 import() 分包加载。
// 共享 UI 合成层在 ui-canvas.js（index.html 同步加载），两场景共用绘制/命中逻辑。
import { createFeed } from "./scenes/feed.js";

const feed = createFeed();
let detail = null;
let current = feed;

async function enterDetailScene() {
  if (!detail) {
    const mod = await import("./scenes/detail.js");
    detail = mod.createDetail();
  }
  current = detail;
  window.__ER_SCENES = { current: current.scene, feed, detail };
}

window.__ER_SCENES = { current: feed.scene, feed, detail: null };

// Feed 首屏就绪：唯一来源。首屏 Canvas 合成层随 index 同步加载，load 后再报就绪。
const ready = dy.deferFeedReady();
window.addEventListener("load", () => {
  Promise.resolve(window.__erArchiveReady).then(() => {
    setTimeout(() => { try { ready(); } catch (e) {} }, 900);
  });
}, { once: true });

if (window.dy && typeof dy.onLifecycleChange === "function") {
  dy.onLifecycleChange((info) => {
    const scene = info && info.scene;
    if (scene === "detail") enterDetailScene();
    else if (scene === "feed") {
      current = feed;
      window.__ER_SCENES = { current: feed.scene, feed, detail };
    }
  });
}
