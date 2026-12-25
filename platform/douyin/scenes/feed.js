// Feed 场景：主界面即 Feed 可玩层，仅独立单击。
// 自绘主入口 = 原「开始游戏」按钮（就地取材），单击 dy.enterDetail() 后开局；
// 其余入口单击先 enterDetail 再打开对应整页屏（Feed 内不弹业务面板）。
// 绘制/命中/状态与 detail 共享 ui-canvas.js 合成层，本文件只管 Feed 策略。
export function createFeed() {
  return {
    label: "无尽公路",
    scene: "feed",
    gestures: ["tap"],
    mainEntry: "play", // 自绘主入口按钮 id，点击走 dy.enterDetail()
  };
}
