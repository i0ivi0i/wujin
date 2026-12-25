// Detail 场景：完整玩法（战斗拖动选门、HUD、基地强化/战斗记录/排行榜/选卡等整页屏）。
// 与 Feed 共享同一游戏实例与 ui-canvas.js 合成层；冷启动直接进 detail 时
// ui-canvas 按 lifecycle scene=detail 启用全手势与全部入口。
export function createDetail() {
  return {
    label: "无尽公路",
    scene: "detail",
    gestures: ["tap", "drag", "scroll"],
  };
}
