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

// Feed 首屏就绪：唯一来源。绝不等 window load/云存档（发布容器 load 可能永不触发，
// 宿主会一直显示加载中）；首帧画出即报，1.5s 兜底，二者先到为准、只报一次。
const ready = dy.deferFeedReady();
let readySent = false;
function sendReady() {
  if (readySent) return;
  readySent = true;
  try { ready(); } catch (e) {}
}
requestAnimationFrame(() => requestAnimationFrame(sendReady));
setTimeout(sendReady, 1500);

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
