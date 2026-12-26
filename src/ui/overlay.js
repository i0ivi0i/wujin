/* 《无尽公路》屏幕合成层
 * 容器只有一块屏幕画布 = 第一块 #world（WebGL）。#scene/#ink/#uicv 均为离屏，
 * 原先 UI 画在 #uicv 上从未上屏，真机黑屏。此层按官方 Three.js 规范：
 * 主画布保持 WebGL，2D 层（ink HUD 标记 + uicv 界面）以 CanvasTexture
 * 全屏四边形叠加到同一渲染器。战斗帧在场景渲染后由 gpu 钩子调用；
 * 主页/启动/弹窗（场景不出帧时）由本层 rAF 清屏后叠加。 */
(function () {
  "use strict";
  var three = window.__T160;
  if (!three) return;
  var byId = function (elementId) { return window.__erById ? window.__erById(elementId) : null; };
  var inkCv = window.__ER_INK_CV || byId("ink"), uiCv = window.__ER_UI_CV || byId("uicv");
  if (!uiCv) return;

  var scene = new three.Scene();
  var orthographicCamera = new three.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  orthographicCamera.position.z = 1;
  function canvasTexture(canvas) {
    var layerTexture = new three.CanvasTexture(canvas);
    layerTexture.colorSpace = three.SRGBColorSpace;
    layerTexture.generateMipmaps = false;
    layerTexture.minFilter = three.LinearFilter;
    layerTexture.magFilter = three.LinearFilter;
    return layerTexture;
  }
  function layer(canvas, order) {
    if (!canvas) return null;
    var meshBasicMaterial = new three.MeshBasicMaterial({
      map: canvasTexture(canvas), transparent: true, depthTest: false, depthWrite: false
    });
    var mesh = new three.Mesh(new three.PlaneGeometry(2, 2), meshBasicMaterial);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    scene.add(mesh);
    return { material: meshBasicMaterial, mesh: mesh, width: canvas.width, height: canvas.height };
  }
  function updateTexture(slot, canvas, painted) {
    if (!slot || !canvas || !canvas.width || !canvas.height) return;
    var texture = slot.material.map;
    if (texture.image !== canvas || slot.width !== canvas.width || slot.height !== canvas.height) {
      // WebGL2 分配纹理后尺寸固定，切换 Feed 和详情页时需要重新分配。
      slot.material.map = canvasTexture(canvas);
      slot.width = canvas.width;
      slot.height = canvas.height;
      texture.dispose();
    } else if (painted) {
      texture.needsUpdate = true;
    }
  }
  var inkLayer = layer(inkCv, 1);
  var uiLayer = layer(uiCv, 2);
  var lastUiSeq = -1, lastDrawAt = 0;

  function shown(elementId) { var element = byId(elementId); return !!element && !element.hidden; }

  function draw(clear) {
    var gpuState = window.__ER_GPU;
    if (!gpuState || !gpuState.renderer) return false;
    var renderer = gpuState.renderer;
    var uiSeq = window.__ER_UI_SEQ || 0;
    updateTexture(uiLayer, uiCv, uiSeq !== lastUiSeq);
    lastUiSeq = uiSeq;
    /* ink 全屏纹理上传限 10fps, 防手机主线程被 texSubImage 占满; 非战斗不画ink层 */
    var timestamp = performance.now();
    if (inkLayer) inkLayer.mesh.visible = shown("match");
    var inkPainted = shown("match") && timestamp - (draw._inkAt || 0) >= 100;
    updateTexture(inkLayer, window.__ER_INK_CV || inkCv, inkPainted);
    if (inkPainted) draw._inkAt = timestamp;
    var prevAutoClear = renderer.autoClear;
    renderer.autoClear = false;
    try {
      if (clear) { renderer.setClearColor(0x061730, 1); renderer.clear(true, true, false); }
      renderer.render(scene, orthographicCamera);
    } catch (drawEntry) { /* 单帧异常不拖垮主循环 */ }
    renderer.autoClear = prevAutoClear;
    lastDrawAt = performance.now();
    return true;
  }

  /* 战斗帧钩子：gpu 场景渲染后立即叠加（index.html gpu 段调用） */
  window.__ER_OVERLAY = function () { draw(false); };

  /* 主页/启动/弹窗：场景不出帧时清屏叠加；战斗中场景持续出帧则不抢画，
   * 仅当超过 250ms 无场景帧（暂停/结算弹窗）才补画一帧（保留缓冲不清除，
   * 界面变化时才补，避免半透明层反复叠加变暗）。 */
  var lastSeqDrawn = -1;
  function frame() {
    requestAnimationFrame(frame);
    if (!window.__ER_GPU) return;
    var inMatch = shown("match") && !shown("curtain") && !shown("boot");
    if (inMatch) {
      if (performance.now() - lastDrawAt > 250 && (window.__ER_UI_SEQ || 0) !== lastSeqDrawn) {
        if (draw(true)) lastSeqDrawn /* preserve=false后补画须清屏, 暂停弹窗以深色底衬 */ = window.__ER_UI_SEQ || 0;
      }
      return;
    }
    if (draw(true)) lastSeqDrawn = window.__ER_UI_SEQ || 0;
  }
  requestAnimationFrame(frame);
  window.__ER_OVERLAY_STATE = function () {
    return { gpu: !!window.__ER_GPU, lastDrawAt: lastDrawAt, uiSeq: window.__ER_UI_SEQ || 0 };
  };
})();
