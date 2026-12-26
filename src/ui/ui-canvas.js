/* 《无尽公路》抖音版 DOM→Canvas UI 合成层
 * 原 DOM 仅作状态存储（容器内无布局/不显示），16 屏全部在此逐屏复刻绘制；
 * 绘制与触摸命中共用同一套布局矩形。玩法/数值/相机/配色不改。
 * 默认决策（可改）：昵称预设名点选、分享海报去掉、公榜玩家名脱敏、滑杆点选档位。 */
(function () {
"use strict";
var byId = function (elementId) { return window.__erById ? window.__erById(elementId) : null; };
var uiCanvas = window.__erCanvas ? window.__erCanvas() : byId("uicv");
window.__ER_UI_CV = uiCanvas;
var uiCtx = uiCanvas.getContext("2d", { alpha: true });
var style = window.__erCreate ? window.__erCreate("style") : document.createElement("style");
style.textContent =
  "#uicv{position:fixed;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}" +
  "#world{opacity:1}" +
  ".chrome,#curtain,#boot,#hangar,#vignette{visibility:hidden!important}";
window.__erSafeEl(document.head || document.documentElement).appendChild(style);

/* ---------- 基础状态 ---------- */
var viewWidth = 720, viewHeight = 1560, uiDpr = 1, cssUnit = 10;           // U 对应原 CSS --u
var scene = "detail", sceneKnown = false;           // feed | detail
var safe = { top: 0, bottom: 0, left: 0, right: 0 }, avoid = [];
var hits = [], scrollY = 0, scrollMax = 0, lastMode = "", pressed = null;
var expanded = {};                                  // details 展开态
var aliasPick = "";                                 // 昵称预设点选
var pendingAfterDetail = null, detailTimer = 0;
var FONT = '"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",system-ui,sans-serif';
var DIGITS = '"Bahnschrift","Arial Black",Arial,sans-serif';
var palette = { ink: "#06162c", panel: "#112943", low: "#0a1a30", gold: "#ffce38", blue: "#44ddff",
  text: "#f3f9ff", dim: "#aec7df", faint: "#8fb3d9", line: "#4e7090" };
var PRESET_NAMES = ["无尽队长", "公路之王", "星尘骑士", "蓝隼先锋", "苍港守卫", "雷霆车手",
  "夜行者", "破晓者", "钢铁雄心", "疾风少年", "猎手座", "远征军"];
var SHARE_IDS = { shareResult: 1, shareTable: 1, claimResult: 0 };

function clamp(value, minValue, maxValue) { return Math.max(minValue, Math.min(maxValue, value)); }
function textOfId(elementId) { var element = byId(elementId); return element ? (element.textContent || "").trim() : ""; }
function shown(elementId) { var element = byId(elementId); return !!element && !element.hidden; }
function isZh() { var timeValue = textOfId("startText"); return !timeValue || /[一-鿿]/.test(timeValue); }
function maskName(rawName) {
  rawName = String(rawName || "").trim(); if (!rawName) return rawName;
  var maskNameItems = Array.from(rawName); return maskNameItems.length <= 1 ? rawName + "**" : maskNameItems[0] + "**";
}
function resize() {
  viewWidth = innerWidth || 720; viewHeight = innerHeight || 1560;
  /* 全屏纹理上传是帧稳大头: UI画布总像素封顶1.6MP/DPR2(原1.5放大2倍糊), 大屏自动降DPR保帧率 */
  uiDpr = clamp(Math.min(devicePixelRatio || 1, Math.sqrt(1600000 / Math.max(1, viewWidth * viewHeight))), 1, 2);
  uiCanvas.width = Math.round(viewWidth * uiDpr); uiCanvas.height = Math.round(viewHeight * uiDpr);
  cssUnit = clamp(Math.min(viewHeight / 100, viewWidth * 0.0139), 6, 16);
  dirty = true;
}
addEventListener("resize", resize); resize();

/* ---------- dy 场景 / 安全区 ---------- */
try {
  if (typeof dy !== "undefined" && dy.enterDetail) { scene = "feed"; }
  if (typeof dy !== "undefined" && dy.onLifecycleChange) {
    dy.onLifecycleChange(function (lifecycleEvent) {
      var fallbackValue = lifecycleEvent && lifecycleEvent.scene;
      if (fallbackValue === "detail" || fallbackValue === "feed") {
        scene = fallbackValue; sceneKnown = true; dirty = true;
        if (fallbackValue === "detail" && pendingAfterDetail) {
          var pendingAfterDetailValue = pendingAfterDetail; pendingAfterDetail = null;
          clearTimeout(detailTimer); setTimeout(pendingAfterDetailValue, 60);
        }
      }
    });
  }
  if (typeof dy !== "undefined" && dy.watchSafeArea) {
    dy.watchSafeArea(function (snap) {
      if (!snap) return;
      var fallbackValue = snap.safeArea || snap;
      if (fallbackValue) {
        safe.top = fallbackValue.top || 0; safe.left = fallbackValue.left || 0;
        safe.bottom = fallbackValue.height != null ? Math.max(0, viewHeight - (fallbackValue.top || 0) - fallbackValue.height)
          : (fallbackValue.bottom != null && fallbackValue.bottom < viewHeight / 2 ? fallbackValue.bottom : 0);
        safe.right = fallbackValue.width != null ? Math.max(0, viewWidth - (fallbackValue.left || 0) - fallbackValue.width)
          : (fallbackValue.right != null && fallbackValue.right < viewWidth / 2 ? fallbackValue.right : 0);
      }
      avoid = (snap.avoidAreas || []).map(function (item) {
        return { x: item.left != null ? item.left : item.x || 0, y: item.top != null ? item.top : item.y || 0,
          w: item.width || 0, h: item.height || 0 };
      }).filter(function (item) { return item.w > 0 && item.h > 0; });
      dirty = true;
    });
  }
} catch (entry) { /* 浏览器预览无 dy：detail 全功能 */ }
function enterDetailThen(callback) {
  if (scene === "detail") { callback(); return; }
  pendingAfterDetail = callback;
  try { var enterDetailResult = dy.enterDetail(); if (enterDetailResult && enterDetailResult.catch) enterDetailResult.catch(function () { if (pendingAfterDetail) { pendingAfterDetail = null; callback(); } }); }
  catch (enterDetailThenEntry) { pendingAfterDetail = null; callback(); return; }
  clearTimeout(detailTimer);
  detailTimer = setTimeout(function () {   // 宿主未回 scene 时兜底执行，不丢点击
    if (pendingAfterDetail) { var pendingAfterDetailValue = pendingAfterDetail; pendingAfterDetail = null; scene = "detail"; pendingAfterDetailValue(); }
  }, 1500);
}
function avoidAdjust(rect) {                  // 交互矩形避开 avoidAreas：上移最小距离
  for (var avoidAdjustConstantValue = 0; avoidAdjustConstantValue < avoid.length; avoidAdjustConstantValue++) {
    var avoid2 = avoid[avoidAdjustConstantValue];
    if (rect.x < avoid2.x + avoid2.w && rect.x + rect.w > avoid2.x && rect.y < avoid2.y + avoid2.h && rect.y + rect.h > avoid2.y) {
      rect = { x: rect.x, y: Math.max(safe.top, avoid2.y - rect.h - 6), w: rect.w, h: rect.h };
    }
  }
  return rect;
}
function feedPortrait() { return scene === "feed" && viewHeight > viewWidth; }
function feedRightInset() { return feedPortrait() ? Math.max(safe.right, viewWidth * 0.17) : safe.right; }
function feedAvailW() { return viewWidth - safe.left - feedRightInset(); }
function registerHit(rect, onTap, label) { hits.push({ x: rect.x, y: rect.y, w: rect.w, h: rect.h, fn: onTap, label: label || "" }); return rect; }
function clickEl(element) { if (element && !(window.__erIsDisabled ? window.__erIsDisabled(element) : element.disabled)) { try { element.click(); } catch (clickElEntry) {} } dirty = true; }
function clickId(elementId) { clickEl(byId(elementId)); }

/* ---------- 绘制原语（原 CSS 渐变/切角/描边复刻） ---------- */
var dirty = true;
function roundRectPath(x, y, width, height, radius) {
  radius = Math.min(radius, width / 2, height / 2); uiCtx.beginPath();
  uiCtx.moveTo(x + radius, y); uiCtx.arcTo(x + width, y, x + width, y + height, radius); uiCtx.arcTo(x + width, y + height, x, y + height, radius);
  uiCtx.arcTo(x, y + height, x, y, radius); uiCtx.arcTo(x, y, x + width, y, radius); uiCtx.closePath();
}
function anglePath(x, y, width, height, cutSize) {           // --angle 切角
  cutSize = cutSize || 11; uiCtx.beginPath();
  uiCtx.moveTo(x + cutSize, y); uiCtx.lineTo(x + width, y); uiCtx.lineTo(x + width, y + height - cutSize);
  uiCtx.lineTo(x + width - cutSize, y + height); uiCtx.lineTo(x, y + height); uiCtx.lineTo(x, y + cutSize); uiCtx.closePath();
}
function grad(x, y, width, height, stops, diag) {
  var gradient = diag ? uiCtx.createLinearGradient(x, y, x + width, y + height) : uiCtx.createLinearGradient(x, y, x, y + height);
  stops.forEach(function (stop) { gradient.addColorStop(stop[0], stop[1]); }); return gradient;
}
function panel(x, y, width, height, radius, fill, stroke) {
  roundRectPath(x, y, width, height, radius); uiCtx.fillStyle = fill; uiCtx.fill();
  if (stroke) { uiCtx.strokeStyle = stroke; uiCtx.lineWidth = 1.2; uiCtx.stroke(); }
}
function font(size, weight, digits) {
  uiCtx.font = (weight || 800) + " " + size + "px " + (digits ? DIGITS : FONT);
}
function text(content, x, y, size, color, align, weight, digits) {
  if (content == null || content === "") return 0;
  font(size, weight, digits); uiCtx.fillStyle = color || palette.text;
  uiCtx.textAlign = align || "left"; uiCtx.textBaseline = "middle";
  uiCtx.fillText(String(content), x, y); return uiCtx.measureText(String(content)).width;
}
function textShadow(content, x, y, size, color, align, weight) {
  uiCtx.save(); uiCtx.shadowColor = "rgba(2,21,43,.85)"; uiCtx.shadowBlur = 3; uiCtx.shadowOffsetY = 2;
  var textResult = text(content, x, y, size, color, align, weight); uiCtx.restore(); return textResult;
}
function wrapLines(content, size, maxW, weight) {
  font(size, weight); var lines = [], wrapLinesTextValue = "";
  String(content || "").split("\n").forEach(function (para) {
    wrapLinesTextValue = "";
    var tokens = para.match(/[A-Za-z0-9][A-Za-z0-9'._%+-]*|\s+|./g) || [];
    tokens.forEach(function (token) {
      if (wrapLinesTextValue && uiCtx.measureText(wrapLinesTextValue + token).width > maxW) {
        lines.push(wrapLinesTextValue.replace(/\s+$/, ""));
        wrapLinesTextValue = token.trim() ? token : "";
        while (uiCtx.measureText(wrapLinesTextValue).width > maxW && wrapLinesTextValue.length > 1) {
          var wrapLinesDifference = wrapLinesTextValue.length - 1;
          while (wrapLinesDifference > 1 && uiCtx.measureText(wrapLinesTextValue.slice(0, wrapLinesDifference)).width > maxW) wrapLinesDifference--;
          lines.push(wrapLinesTextValue.slice(0, wrapLinesDifference)); wrapLinesTextValue = wrapLinesTextValue.slice(wrapLinesDifference);
        }
      } else wrapLinesTextValue += token;
    });
    lines.push(wrapLinesTextValue);
  });
  return lines.filter(function (line, wrapLinesIndex, sourceItems) { return line !== "" || sourceItems.length === 1; });
}
function para(content, x, y, maxW, size, color, lineHeight, align, weight) {
  var lines = wrapLines(content, size, maxW, weight);
  lines.forEach(function (line, paraIndex) {
    text(line, align === "center" ? x + maxW / 2 : x, y + lineHeight * (paraIndex + 0.5), size, color, align || "left", weight || 700);
  });
  return lines.length * lineHeight;
}
function fitSize(content, maxW, size, weight, digits) {
  font(size, weight, digits);
  var width = uiCtx.measureText(String(content)).width;
  return width > maxW ? Math.max(10, size * maxW / width) : size;
}

/* 图片缓存：原素材直用 */
var imgCache = {};
function cachedImage(imageSrc) {
  if (!imageSrc) return null;
  if (!imgCache[imageSrc]) {
    var image = new Image(); image.onload = function () { dirty = true; }; image.src = imageSrc;
    imgCache[imageSrc] = image;
  }
  var imgCache2 = imgCache[imageSrc]; return (imgCache2.naturalWidth || imgCache2.width) ? imgCache2 : null;
}
var SPRITE_SPECIAL = { "talents-6": "assets/talents-6-e78dcb877b72.jpg",
  "chassis-v6": "assets/chassis-v6-d3e1a1121d10.png", cover: "assets/cover-835e07450db7.jpg" };
function spriteSrc(spriteName) { return SPRITE_SPECIAL[spriteName] || ("assets/sprites/" + spriteName + ".png"); }
function elImgSrc(element) {
  if (!element) return "";
  var elImgSrcFallbackValue = element.getAttribute && element.getAttribute("src");
  if (elImgSrcFallbackValue) return elImgSrcFallbackValue;
  var lazy = element.dataset && (element.dataset.lazy || element.dataset.id);
  return lazy ? spriteSrc(lazy) : "";
}
function drawImgContain(imageSrc, x, y, width, height) {
  var imgContainValue = cachedImage(imageSrc); if (!imgContainValue) return false;
  var imgContainFallbackValue = imgContainValue.naturalWidth || imgContainValue.width, imgContainFallbackValue2 = imgContainValue.naturalHeight || imgContainValue.height;
  var imgContainComputedValue = Math.min(width / imgContainFallbackValue, height / imgContainFallbackValue2), imgContainProduct = imgContainFallbackValue * imgContainComputedValue, imgContainProduct2 = imgContainFallbackValue2 * imgContainComputedValue;
  uiCtx.drawImage(imgContainValue, x + (width - imgContainProduct) / 2, y + (height - imgContainProduct2) / 2, imgContainProduct, imgContainProduct2); return true;
}
function drawImgCover(imageSrc, x, y, width, height, posX, posY) {
  var imgCoverValue = cachedImage(imageSrc); if (!imgCoverValue) return false;
  var imgCoverFallbackValue = imgCoverValue.naturalWidth || imgCoverValue.width, imgCoverFallbackValue2 = imgCoverValue.naturalHeight || imgCoverValue.height;
  var imgCoverComputedValue = Math.max(width / imgCoverFallbackValue, height / imgCoverFallbackValue2), imgCoverRatio = width / imgCoverComputedValue, imgCoverRatio2 = height / imgCoverComputedValue;
  uiCtx.drawImage(imgCoverValue, (imgCoverFallbackValue - imgCoverRatio) * (posX == null ? 0.5 : posX), (imgCoverFallbackValue2 - imgCoverRatio2) * (posY == null ? 0.5 : posY), imgCoverRatio, imgCoverRatio2, x, y, width, height);
  return true;
}

/* SVG glyph 图标：读原 symbol path，Path2D 绘制 */
var glyphPaths = {};
function glyph(name, centerX, centerY, size, color) {
  if (!(name in glyphPaths)) {
    var glyphFallbackValue = byId("i-" + name) || byId("em-" + name), glyphTextValue = "";
    if (glyphFallbackValue) { var glyphChosenValue = glyphFallbackValue.querySelector ? glyphFallbackValue.querySelector("path") : null; glyphTextValue = glyphChosenValue ? (glyphChosenValue.getAttribute("d") || "") : ""; }
    try { glyphPaths[name] = glyphTextValue && typeof Path2D !== "undefined" ? new Path2D(glyphTextValue) : null; }
    catch (glyphEntry) { glyphPaths[name] = null; }
  }
  var path = glyphPaths[name]; uiCtx.save(); uiCtx.translate(centerX - size / 2, centerY - size / 2);
  uiCtx.scale(size / 24, size / 24); uiCtx.fillStyle = color || "#fff";
  if (path) uiCtx.fill(path);
  else { uiCtx.beginPath(); uiCtx.arc(12, 12, 7, 0, 6.29); uiCtx.fill(); }
  uiCtx.restore();
}
function star(centerX, centerY, outerRadius, color) {
  uiCtx.save(); uiCtx.translate(centerX, centerY); uiCtx.beginPath();
  for (var starNumericValue = 0; starNumericValue < 10; starNumericValue++) {
    var starTotal = -Math.PI / 2 + starNumericValue * Math.PI / 5, starChosenValue = starNumericValue % 2 ? outerRadius * 0.45 : outerRadius;
    uiCtx[starNumericValue ? "lineTo" : "moveTo"](Math.cos(starTotal) * starChosenValue, Math.sin(starTotal) * starChosenValue);
  }
  uiCtx.closePath(); uiCtx.fillStyle = color || palette.gold; uiCtx.fill(); uiCtx.restore();
}

/* ---------- 轻量 HTML 解析（弹窗 innerHTML → 节点树） ---------- */
function decodeEnt(encodedText) {
  return String(encodedText).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
}
function parseHTML(html) {
  var root = { tag: "#root", cls: [], attrs: {}, children: [] }, stack = [root];
  var htmlValue = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:\s+[a-zA-Z-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/g, measure2;
  var VOID = { img: 1, input: 1, br: 1, hr: 1, use: 1, path: 1, circle: 1, rect: 1, ellipse: 1 };
  while ((measure2 = htmlValue.exec(html || ""))) {
    if (measure2[5] != null) {
      var decodeEntResult = decodeEnt(measure2[5]);
      if (decodeEntResult.trim()) stack[stack.length - 1].children.push({ tag: "#text", text: decodeEntResult, cls: [], attrs: {}, children: [] });
      continue;
    }
    var toLowerCaseResult = measure2[2].toLowerCase();
    if (measure2[1] === "/") {
      for (var htmlDifference = stack.length - 1; htmlDifference > 0; htmlDifference--) if (stack[htmlDifference].tag === toLowerCaseResult) { stack.length = htmlDifference; break; }
      continue;
    }
    var attrs = {}, htmlValue2 = /([a-zA-Z-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g, htmlValue3;
    while ((htmlValue3 = htmlValue2.exec(measure2[3] || ""))) attrs[htmlValue3[1]] = decodeEnt(htmlValue3[2] != null ? htmlValue3[2] : htmlValue3[3] != null ? htmlValue3[3] : htmlValue3[4] != null ? htmlValue3[4] : "");
    var node = { tag: toLowerCaseResult, attrs: attrs, cls: (attrs["class"] || "").split(/\s+/).filter(Boolean), children: [] };
    stack[stack.length - 1].children.push(node);
    if (!VOID[toLowerCaseResult] && measure2[4] !== "/") stack.push(node);
  }
  return root.children;
}
function nodeText(node) {
  if (!node) return "";
  if (node.tag === "#text") return node.text;
  if (node.tag === "br") return "\n";
  return node.children.map(nodeText).join("");
}
function hasCls(node, className) { return node.cls && node.cls.indexOf(className) >= 0; }
function styleVar(node, name) {
  var styleVarFallbackValue = (node.attrs && node.attrs.style) || "", matchResult = styleVarFallbackValue.match(new RegExp(name + "\\s*:\\s*([^;]+)"));
  return matchResult ? matchResult[1].trim() : "";
}
function styleColor(node) {
  var styleColorFallbackValue = (node.attrs && node.attrs.style) || "", matchResult = styleColorFallbackValue.match(/(?:^|;)color\s*:\s*([^;]+)/);
  return matchResult ? matchResult[1].trim() : "";
}
/* 内联片段：b/strong/em/i/small/span/svg/img 混排 */
function segments(rootNode, base) {
  var segmentsItems = [];
  (function walk(node, segments2) {
    if (node.tag === "#text") { if (node.text.trim()) segmentsItems.push({ t: node.text.replace(/\s+/g, " "), st: segments2 }); return; }
    if (node.tag === "br") { segmentsItems.push({ t: "\n", st: segments2 }); return; }
    if (node.tag === "svg") {
      var segmentsItem = node.children.filter(function (child) { return child.tag === "use"; })[0];
      var href = segmentsItem ? (segmentsItem.attrs.href || "") : "";
      segmentsItems.push({ icon: href.replace("#i-", "").replace("#em-", ""), st: segments2 }); return;
    }
    if (node.tag === "img") { segmentsItems.push({ img: node.attrs.src || (node.attrs["data-lazy"] ? spriteSrc(node.attrs["data-lazy"]) : ""), st: segments2 }); return; }
    var segmentsDataObject = { size: segments2.size, color: styleColor(node) || segments2.color, weight: segments2.weight };
    if (node.tag === "b" || node.tag === "strong" || node.tag === "h2") segmentsDataObject.weight = 900;
    if (node.tag === "small") { segmentsDataObject.size = segments2.size * 0.82; segmentsDataObject.color = styleColor(node) || "#b9d6f2"; }
    if (node.tag === "em" || node.tag === "i") segmentsDataObject.color = styleColor(node) || "#7ef0c9";
    node.children.forEach(function (child) { walk(child, segmentsDataObject); });
  })(rootNode, base);
  return segmentsItems;
}
function segWidth(segs) {
  var segWidthConstantValue = 0;
  segs.forEach(function (localValue) {
    if (localValue.icon) segWidthConstantValue += localValue.st.size * 1.25;
    else if (localValue.img) segWidthConstantValue += localValue.st.size * 1.6;
    else { font(localValue.st.size, localValue.st.weight); segWidthConstantValue += uiCtx.measureText(localValue.t).width; }
  });
  return segWidthConstantValue;
}
function drawSegs(segs, x, y, align, maxW) {
  var segWidthResult = segWidth(segs), segsChosenValue = align === "center" ? x + (maxW - segWidthResult) / 2 : align === "right" ? x + maxW - segWidthResult : x;
  segs.forEach(function (localValue) {
    if (localValue.icon) { glyph(localValue.icon, segsChosenValue + localValue.st.size * 0.55, y, localValue.st.size * 1.1, localValue.st.color); segsChosenValue += localValue.st.size * 1.25; }
    else if (localValue.img) { drawImgContain(localValue.img, segsChosenValue, y - localValue.st.size * 0.8, localValue.st.size * 1.6, localValue.st.size * 1.6); segsChosenValue += localValue.st.size * 1.6; }
    else { segsChosenValue += text(localValue.t, segsChosenValue, y, localValue.st.size, localValue.st.color, "left", localValue.st.weight); }
  });
  return segWidthResult;
}
function inlineBlock(node, x, y, maxWidth, size, color, align, weight, lineHeight) {
  var segs = segments(node, { size: size, color: color, weight: weight || 800 });
  var plain = segs.map(function (localValue) { return localValue.t || ""; }).join("");
  if (segWidth(segs) <= maxWidth && plain.indexOf("\n") < 0) {
    drawSegs(segs, x, y + (lineHeight || size * 1.45) / 2, align || "left", maxWidth);
    return lineHeight || size * 1.45;
  }
  return para(plain.replace(/\n/g, " "), x, y, maxWidth, size, color, lineHeight || size * 1.45, align, weight);
}

/* ---------- 按钮（.go 金 / .second 蓝 / .tohome 链接） ---------- */
function drawButton(button, label, kind, opts) {
  opts = opts || {};
  if (kind === "go") label = String(label || "").replace(/[»›>]+\s*$/, "").trim();
  var disabled = opts.disabled, press = pressed === opts.id;
  uiCtx.save();
  if (press && !disabled) { uiCtx.translate(button.x + button.w / 2, button.y + button.h / 2); uiCtx.scale(0.965, 0.965); uiCtx.translate(-button.x - button.w / 2, -button.y - button.h / 2); }
  if (kind === "go") {
    uiCtx.shadowColor = "rgba(4,18,40,.55)"; uiCtx.shadowBlur = 8; uiCtx.shadowOffsetY = 4;
    anglePath(button.x, button.y, button.w, button.h, Math.min(30, button.h * 0.28));
    uiCtx.fillStyle = disabled ? "#5a6b80" : grad(button.x, button.y, button.w, button.h, [[0, "#ffe259"], [0.55, "#ffc21f"], [1, "#ff9a1f"]]);
    uiCtx.fill(); uiCtx.shadowBlur = 0; uiCtx.shadowOffsetY = 0;
    anglePath(button.x, button.y + button.h - 5, button.w, 5, 2); uiCtx.fillStyle = disabled ? "#46536a" : "#e56a00"; uiCtx.fill();
  } else if (kind === "second") {
    anglePath(button.x, button.y, button.w, button.h, Math.min(12, button.h * 0.22));
    uiCtx.fillStyle = disabled ? "#22344c" : grad(button.x, button.y, button.w, button.h, [[0, "#2c537e"], [1, "#16304f"]], true);
    uiCtx.fill(); uiCtx.strokeStyle = disabled ? "#3a4f6e" : "#7fc4ee"; uiCtx.lineWidth = 1.4; uiCtx.stroke();
  } else if (kind === "chip") {
    panel(button.x, button.y, button.w, button.h, 8, opts.active ? "#ffd34d" : "#1b3a5c", opts.active ? "#ffe89a" : "#4a7396");
  } else {
    panel(button.x, button.y, button.w, button.h, 9, grad(button.x, button.y, button.w, button.h, [[0, "#224163"], [1, "#142a43"]], true), "#3d6488");
  }
  var buttonFallbackValue = opts.fontSize || clamp(button.h * 0.36, 13, 30);
  var buttonChosenValue = kind === "go" || (kind === "chip" && opts.active) ? "#132033" : disabled ? "#7d93ad" : "#eaf6ff";
  if (opts.segs) drawSegs(opts.segs, button.x + 6, button.y + button.h / 2, "center", button.w - 12);
  else {
    buttonFallbackValue = fitSize(label, button.w - (kind === "go" ? 44 : 20), buttonFallbackValue, 900);
    if (kind === "go") { uiCtx.save(); uiCtx.translate(button.x + button.w / 2, button.y + button.h / 2); uiCtx.transform(1, 0, -0.18, 1, 0, 0); uiCtx.translate(-button.x - button.w / 2, -button.y - button.h / 2); }
    var textResult = text(label, button.x + button.w / 2 - (kind === "go" ? 16 : 0), button.y + button.h / 2, buttonFallbackValue, buttonChosenValue, "center", 900);
    if (kind === "go") uiCtx.restore();
    if (kind === "go") glyph("angle", button.x + button.w / 2 + textResult / 2 + 8, button.y + button.h / 2, buttonFallbackValue * 0.95, buttonChosenValue);
  }
  uiCtx.restore();
  if (opts.onTap && !disabled) registerHit(feedPortrait() ? button : avoidAdjust(button), opts.onTap, label);
  return button;
}
function bezel(rect, icon, label, onTap, active) {
  panel(rect.x, rect.y, rect.w, rect.h, rect.h * 0.22,
    grad(rect.x, rect.y, rect.w, rect.h, [[0, "#233e60"], [1, "#0b203d"]], true), "#b6f1ff");
  uiCtx.save(); roundRectPath(rect.x, rect.y, rect.w, rect.h, rect.h * 0.22); (window.__erClip || function (bezel2) { try { bezel2.clip(); } catch (bezelEntry) {} })(uiCtx);
  uiCtx.fillStyle = "rgba(129,200,255,.18)"; uiCtx.fillRect(rect.x, rect.y, rect.w, rect.h * 0.32); uiCtx.restore();
  if (icon === "globe") {
    uiCtx.save(); uiCtx.strokeStyle = "#eaf6ff"; uiCtx.lineWidth = 2;
    var bezelTotal = rect.x + rect.w / 2, bezelTotal2 = rect.y + rect.h / 2, bezelProduct = rect.h * 0.26;
    uiCtx.beginPath(); uiCtx.arc(bezelTotal, bezelTotal2, bezelProduct, 0, 6.29); uiCtx.stroke();
    uiCtx.beginPath(); uiCtx.ellipse(bezelTotal, bezelTotal2, bezelProduct * 0.45, bezelProduct, 0, 0, 6.29); uiCtx.stroke();
    uiCtx.beginPath(); uiCtx.moveTo(bezelTotal - bezelProduct, bezelTotal2); uiCtx.lineTo(bezelTotal + bezelProduct, bezelTotal2); uiCtx.stroke(); uiCtx.restore();
  } else if (icon) glyph(icon, label ? rect.x + rect.h * 0.52 : rect.x + rect.w / 2, rect.y + rect.h / 2, rect.h * 0.52, "#eaf6ff");
  if (label) text(label, rect.x + rect.h * 0.95, rect.y + rect.h / 2, fitSize(label, rect.w - rect.h, rect.h * 0.4, 900), "#eaf6ff", "left", 900);
  if (onTap) registerHit(feedPortrait() ? rect : avoidAdjust(rect), onTap, label || icon);
}

/* ---------- 弹窗整页屏：通用节点布局 ---------- */
var popupFontSize = 22;   // 弹窗基准字号，随屏宽
function popupScale(scaleFactor) { return scaleFactor * popupFontSize; }
function measure(callback) {
  var savedHits = hits;
  hits = [];
  uiCtx.save();
  // 抖音容器可能忽略 clip()，测量时把绘制移到画布外。
  uiCtx.translate(-2 * viewWidth, 0);
  try {
    return callback();
  } finally {
    uiCtx.restore();
    hits = savedHits;
  }
}
function btnKind(node) {
  if (hasCls(node, "go")) return "go";
  if (hasCls(node, "second")) return "second";
  return "plain";
}
function btnTap(node) {
  var action = node.attrs["data-action"], identifier = node.attrs.id;
  if (node.attrs.disabled != null) return null;
  if (identifier && SHARE_IDS[identifier]) return null;
  if (hasCls(node, "shareRank")) return null;
  return function () {
    if (node.attrs.type === "submit") { submitAlias(); return; }
    if (action) { window.__ER_MENU_BUTTON?.(action, identifier); return; }
    if (identifier) clickId(identifier);
  };
}
function isShareBtn(shareBtn) {
  return (shareBtn.attrs.id && SHARE_IDS[shareBtn.attrs.id]) || hasCls(shareBtn, "shareRank");
}
function layoutChildren(parentNode, x, y, width, gap) {
  var layoutChildren4Value = y;
  parentNode.children.forEach(function (child) {
    if (child.tag === "#text" && !child.text.trim()) return;
    layoutChildren4Value += layoutNode(child, x, layoutChildren4Value, width) + (gap == null ? popupScale(0.5) : gap);
  });
  return layoutChildren4Value - y - (parentNode.children.length ? (gap == null ? popupScale(0.5) : gap) : 0);
}
function cardBg(x, y, width, height, tint) {
  panel(x, y, width, height, 10, grad(x, y, width, height, [[0, "#122e4e"], [1, "#0a1e36"]], true), "#2c4a6b");
  if (tint) { uiCtx.fillStyle = tint; uiCtx.fillRect(x + 10, y, width - 20, 3); }
}
function layoutNode(targetNode, x, y, layoutWidth) {
  if (hasCls(targetNode, "wideView")) return 0;
  if (targetNode.tag === "#text") return para(targetNode.text.trim(), x, y, layoutWidth, popupFontSize, palette.text, popupScale(1.45));
  if (targetNode.tag === "br") return popupScale(0.6);
  var joinedText = targetNode.cls.join(" ");
  /* 按钮行 */
  if (hasCls(targetNode, "bar-actions") || hasCls(targetNode, "auditions")) {
    var btns = targetNode.children.filter(function (child) { return child.tag === "button" && !isShareBtn(child); });
    if (!btns.length) return 0;
    var layoutNodeValue = popupScale(2.5), layoutNodeRatio = (layoutWidth - popupScale(0.6) * (btns.length - 1)) / btns.length;
    btns.forEach(function (localValue, layoutNodeIndex) {
      drawButton({ x: x + layoutNodeIndex * (layoutNodeRatio + popupScale(0.6)), y: y, w: layoutNodeRatio, h: layoutNodeValue },
        nodeText(localValue).trim(), btnKind(localValue),
        { disabled: localValue.attrs.disabled != null, id: localValue.attrs["data-action"] || localValue.attrs.id, onTap: btnTap(localValue) });
    });
    return layoutNodeValue;
  }
  if (hasCls(targetNode, "pauseButtons")) {
    var layoutNodeItems = targetNode.children.filter(function (child) { return child.tag === "button"; });
    var layoutNodeValue2 = popupScale(2.5), layoutNodeRatio2 = (layoutWidth - popupScale(0.6)) / 2, rows = Math.ceil(layoutNodeItems.length / 2);
    layoutNodeItems.forEach(function (layoutNodeItem, layoutNodeIndex) {
      drawButton({ x: x + (layoutNodeIndex % 2) * (layoutNodeRatio2 + popupScale(0.6)), y: y + Math.floor(layoutNodeIndex / 2) * (layoutNodeValue2 + popupScale(0.55)), w: layoutNodeRatio2, h: layoutNodeValue2 },
        nodeText(layoutNodeItem).trim(), btnKind(layoutNodeItem), { id: layoutNodeItem.attrs["data-action"], onTap: btnTap(layoutNodeItem) });
    });
    return rows * layoutNodeValue2 + (rows - 1) * popupScale(0.55);
  }
  /* 分段切换 */
  if (hasCls(targetNode, "tabs") || hasCls(targetNode, "boardSwitch") || hasCls(targetNode, "quality")) {
    var tabs = targetNode.children.filter(function (child) { return child.tag === "button" && !isShareBtn(child); });
    var layoutNodeValue3 = popupScale(2.15), layoutNodeRatio3 = (layoutWidth - popupScale(0.45) * (tabs.length - 1)) / tabs.length;
    tabs.forEach(function (localValue, layoutNodeIndex) {
      var active = hasCls(localValue, "active") || localValue.attrs["aria-pressed"] === "true";
      drawButton({ x: x + layoutNodeIndex * (layoutNodeRatio3 + popupScale(0.45)), y: y, w: layoutNodeRatio3, h: layoutNodeValue3 }, nodeText(localValue).trim(), "chip",
        { active: active, fontSize: popupFontSize * 0.95, id: localValue.attrs["data-action"], onTap: btnTap(localValue) });
    });
    return layoutNodeValue3;
  }
  /* 账户/携带条 */
  if (hasCls(targetNode, "carry")) {
    var chh2 = popupScale(3.4);
    panel(x, y, layoutWidth, chh2, 8, "#07182d", "#274561");
    var cLeft = targetNode.children[0], cRight = targetNode.children[1];
    if (cLeft) {
      var layoutNodeItem = cLeft.children.filter(function (child) { return child.tag === "b"; })[0];
      var layoutNodeItem2 = cLeft.children.filter(function (child) { return child.tag === "small"; })[0];
      text(layoutNodeItem ? nodeText(layoutNodeItem).trim() : "", x + popupScale(0.8), y + popupScale(1.0), popupFontSize * 1.02, "#fff", "left", 900);
      if (layoutNodeItem2) text(nodeText(layoutNodeItem2).trim(), x + popupScale(0.8), y + popupScale(2.35),
        fitSize(nodeText(layoutNodeItem2).trim(), layoutWidth * 0.6, popupFontSize * 0.82, 700), "#b9d6f2", "left", 700);
    }
    if (cRight) {
      var coin = cRight.children.filter(function (child) { return hasCls(child, "coin"); })[0];
      var layoutNodeItem3 = cRight.children.filter(function (child) { return child.tag === "small"; })[0];
      text(coin ? nodeText(coin).trim() : "", x + layoutWidth - popupScale(0.8), y + popupScale(1.0), popupFontSize, "#ffdd47", "right", 900);
      if (layoutNodeItem3) text(nodeText(layoutNodeItem3).trim(), x + layoutWidth - popupScale(0.8), y + popupScale(2.35), popupFontSize * 0.82, palette.dim, "right", 700);
    }
    return chh2;
  }
  if (hasCls(targetNode, "account")) {
    var layoutNodeValue4 = popupScale(2.6);
    panel(x, y, layoutWidth, layoutNodeValue4, 8, "#07182d", "#274561");
    var left = targetNode.children[0], right = targetNode.children[1];
    if (left) inlineBlock(left, x + popupScale(0.8), y + popupScale(0.35), layoutWidth * 0.62, popupFontSize, "#ffdd47", "left", 900, popupScale(1.9));
    if (right) {
      var trimResult = nodeText(right).trim();
      text(trimResult, x + layoutWidth - popupScale(0.8), y + layoutNodeValue4 / 2, fitSize(trimResult, layoutWidth * 0.34, popupFontSize * 0.8, 700), palette.dim, "right", 700);
    }
    return layoutNodeValue4;
  }
  /* 英雄面板 brief/pauseHead/endCheck/runHero */
  if (hasCls(targetNode, "brief") || hasCls(targetNode, "pauseHead") || hasCls(targetNode, "endCheck") || hasCls(targetNode, "runHero")) {
    var layoutNodeValue5 = popupScale(5.6);
    panel(x, y, layoutWidth, layoutNodeValue5, 12, grad(x, y, layoutWidth, layoutNodeValue5, [[0, "#092039"], [1, "#133e63"]], true), "#72bce1");
    var imgN = targetNode.children.filter(function (child) { return child.tag === "img"; })[0];
    if (imgN) drawImgContain(imgN.attrs.src || spriteSrc(imgN.attrs["data-lazy"] || ""), x + layoutWidth - popupScale(4.4), y + popupScale(0.3), popupScale(4), layoutNodeValue5 - popupScale(0.6));
    var texts = [];
    (function collect(node) {
      node.children.forEach(function (child) {
        if (child.tag === "img") return;
        if (child.tag === "#text") { if (child.text.trim()) texts.push({ t: child.text.trim(), big: false }); }
        else if (child.tag === "h2" || child.tag === "strong" || hasCls(child, "runScore")) texts.push({ t: nodeText(child).trim(), big: true });
        else collect(child);
      });
    })(targetNode);
    var layoutNodeTotal = y + popupScale(0.55);
    texts.slice(0, 4).forEach(function (layoutNodeItem) {
      if (layoutNodeItem.big) { text(layoutNodeItem.t, x + popupScale(0.9), layoutNodeTotal + popupScale(0.85), fitSize(layoutNodeItem.t, layoutWidth - popupScale(6), popupFontSize * 1.9, 900, true), "#fff", "left", 900, true); layoutNodeTotal += popupScale(1.8); }
      else { text(layoutNodeItem.t, x + popupScale(0.9), layoutNodeTotal + popupScale(0.5), fitSize(layoutNodeItem.t, layoutWidth - popupScale(6), popupFontSize * 0.88, 800), "#b9d6f2", "left", 800); layoutNodeTotal += popupScale(1.05); }
    });
    return layoutNodeValue5;
  }
  /* 统计格 */
  if (hasCls(targetNode, "summary") || hasCls(targetNode, "runNumbers")) {
    var cells = targetNode.children.filter(function (child) { return child.tag !== "#text"; });
    var cols = Math.min(cells.length, 4) || 1, layoutNodeRatio4 = layoutWidth / cols, layoutNodeValue6 = popupScale(3.1);
    cells.forEach(function (cell, layoutNodeIndex) {
      var layoutNodeTotal = x + (layoutNodeIndex % cols) * layoutNodeRatio4, layoutNodeTotal2 = y + Math.floor(layoutNodeIndex / cols) * layoutNodeValue6;
      var layoutNodeItem = cell.children.filter(function (child) { return child.tag === "b"; })[0];
      var label = nodeText(cell).replace(layoutNodeItem ? nodeText(layoutNodeItem) : "", "").trim();
      text(label, layoutNodeTotal + layoutNodeRatio4 / 2, layoutNodeTotal2 + popupScale(0.75), popupFontSize * 0.8, palette.faint, "center", 800);
      text(layoutNodeItem ? nodeText(layoutNodeItem).trim() : nodeText(cell).trim(), layoutNodeTotal + layoutNodeRatio4 / 2, layoutNodeTotal2 + popupScale(1.95), popupFontSize * 1.35, "#fff", "center", 900, true);
    });
    return Math.ceil(cells.length / cols) * layoutNodeValue6;
  }
  if (hasCls(targetNode, "loadout")) {
    var items = targetNode.children.filter(function (child) { return child.tag !== "#text"; });
    if (!items.length) return 0;
    var layoutNodeRatio5 = (layoutWidth - popupScale(0.5) * (items.length - 1)) / items.length, layoutNodeValue7 = popupScale(4.4);
    items.forEach(function (layoutNodeItem, layoutNodeIndex) {
      var layoutNodeTotal = x + layoutNodeIndex * (layoutNodeRatio5 + popupScale(0.5));
      cardBg(layoutNodeTotal, y, layoutNodeRatio5, layoutNodeValue7, styleVar(layoutNodeItem, "--tint"));
      var layoutNodeItem2 = layoutNodeItem.children.filter(function (child) { return child.tag === "img"; })[0];
      if (layoutNodeItem2) drawImgContain(layoutNodeItem2.attrs.src || spriteSrc(layoutNodeItem2.attrs["data-lazy"] || ""), layoutNodeTotal + layoutNodeRatio5 * 0.18, y + popupScale(0.25), layoutNodeRatio5 * 0.64, popupScale(2.5));
      var layoutNodeItem3 = layoutNodeItem.children.filter(function (child) { return child.tag === "b"; })[0];
      var label = layoutNodeItem3 ? nodeText(layoutNodeItem3).trim() : nodeText(layoutNodeItem).trim();
      para(label, layoutNodeTotal + 4, y + popupScale(2.85), layoutNodeRatio5 - 8, popupFontSize * 0.72, "#eaf6ff", popupScale(0.95), "center", 800);
    });
    return layoutNodeValue7;
  }
  if (hasCls(targetNode, "badges")) {
    var chips = targetNode.children.filter(function (child) { return child.tag !== "#text"; });
    var layoutNode3Value = x, layoutNode4Value = y, rowH = popupScale(1.7);
    chips.forEach(function (chip) {
      var label = nodeText(chip).trim(); font(popupFontSize * 0.8, 800);
      var layoutNodeTotal = uiCtx.measureText(label).width + popupScale(1.1);
      if (layoutNode3Value + layoutNodeTotal > x + layoutWidth && layoutNode3Value > x) { layoutNode3Value = x; layoutNode4Value += rowH + popupScale(0.4); }
      panel(layoutNode3Value, layoutNode4Value, layoutNodeTotal, rowH, rowH / 2, "#0d2745", "#33587c");
      text(label, layoutNode3Value + layoutNodeTotal / 2, layoutNode4Value + rowH / 2, popupFontSize * 0.8, styleColor(chip) || "#d9efff", "center", 800);
      layoutNode3Value += layoutNodeTotal + popupScale(0.45);
    });
    return chips.length ? layoutNode4Value - y + rowH : 0;
  }
  /* 行卡片 labrow/growthRow */
  if (hasCls(targetNode, "labrow") || hasCls(targetNode, "growthRow")) {
    var layoutNodeValue8 = popupScale(3.6);
    cardBg(x, y, layoutWidth, layoutNodeValue8, styleVar(targetNode, "--tint"));
    var layoutNodeItem4 = targetNode.children.filter(function (child) { return child.tag === "img"; })[0];
    if (layoutNodeItem4) drawImgContain(layoutNodeItem4.attrs.src || spriteSrc(layoutNodeItem4.attrs["data-lazy"] || ""), x + popupScale(0.5), y + popupScale(0.4), popupScale(3.4), layoutNodeValue8 - popupScale(0.8));
    var layoutNodeItem5 = targetNode.children.filter(function (child) { return child.tag === "div"; })[0];
    var upBtn = targetNode.children.filter(function (child) { return child.tag === "button"; })[0];
    var midW = layoutWidth - popupScale(4.6) - (upBtn ? popupScale(6.4) : popupScale(0.6));
    if (layoutNodeItem5) {
      var lines = layoutNodeItem5.children.filter(function (child) { return child.tag !== "#text" && !hasCls(child, "steps"); });
      var layoutNodeTotal2 = y + popupScale(0.45);
      lines.slice(0, 2).forEach(function (layoutNodeItem, layoutNodeIndex) {
        layoutNodeTotal2 += inlineBlock(layoutNodeItem, x + popupScale(4.4), layoutNodeTotal2, midW, layoutNodeIndex === 0 ? popupFontSize * 1.02 : popupFontSize * 0.85,
          layoutNodeIndex === 0 ? "#fff" : "#b9d6f2", "left", layoutNodeIndex === 0 ? 900 : 700, popupScale(1.25));
      });
      var steps = layoutNodeItem5.children.filter(function (child) { return hasCls(child, "steps"); })[0];
      if (steps) {
        var pips = steps.children, layoutNodeComputedValue = Math.min(popupScale(2.2), (midW - popupScale(0.3) * pips.length) / Math.max(1, pips.length));
        pips.forEach(function (localValue, layoutNodeIndex) {
          uiCtx.fillStyle = hasCls(localValue, "lit") ? palette.gold : "#0a1c33";
          uiCtx.fillRect(x + popupScale(4.4) + layoutNodeIndex * (layoutNodeComputedValue + popupScale(0.3)), y + layoutNodeValue8 - popupScale(0.85), layoutNodeComputedValue, popupScale(0.32));
        });
      }
    }
    if (upBtn) {
      drawButton({ x: x + layoutWidth - popupScale(6.1), y: y + (layoutNodeValue8 - popupScale(2.1)) / 2, w: popupScale(5.6), h: popupScale(2.1) },
        nodeText(upBtn).trim(), "plain",
        { disabled: upBtn.attrs.disabled != null, fontSize: popupFontSize * 0.85, id: upBtn.attrs["data-action"], onTap: btnTap(upBtn),
          segs: segments(upBtn, { size: popupFontSize * 0.85, color: upBtn.attrs.disabled != null ? "#7d93ad" : "#ffe259", weight: 900 }) });
    }
    return layoutNodeValue8;
  }
  if (hasCls(targetNode, "earnedSkill")) {
    var layoutNodeValue9 = popupScale(2.9); panel(x, y, layoutWidth, layoutNodeValue9, 8, "#051a31", "#274561");
    var layoutNodeItem6 = targetNode.children.filter(function (child) { return child.tag === "b"; })[0];
    var layoutNodeItem7 = targetNode.children.filter(function (child) { return child.tag === "small"; })[0];
    if (layoutNodeItem6) text(nodeText(layoutNodeItem6).trim(), x + popupScale(0.8), y + popupScale(0.85), popupFontSize, "#fff", "left", 900);
    if (layoutNodeItem7) para(nodeText(layoutNodeItem7).trim(), x + popupScale(0.8), y + popupScale(1.45), layoutWidth - popupScale(1.6), popupFontSize * 0.82, palette.dim, popupScale(1.1));
    return layoutNodeValue9;
  }
  /* 组合/图鉴说明卡 */
  if (hasCls(targetNode, "combinations") || hasCls(targetNode, "buildRead") || hasCls(targetNode, "fieldbook")) {
    var inner = measure(function () { return layoutChildren(targetNode, x + popupScale(0.85), y + popupScale(0.7), layoutWidth - popupScale(1.7), popupScale(0.35)); });
    cardBg(x, y, layoutWidth, inner + popupScale(1.4));
    layoutChildren(targetNode, x + popupScale(0.85), y + popupScale(0.7), layoutWidth - popupScale(1.7), popupScale(0.35));
    return inner + popupScale(1.4);
  }
  if (targetNode.tag === "details") {
    var layoutNodeItem8 = targetNode.children.filter(function (child) { return child.tag === "summary"; })[0];
    var trimResult2 = nodeText(layoutNodeItem8).trim(), open = !!expanded[trimResult2];
    var layoutNodeValue10 = popupScale(2.3);
    drawButton({ x: x, y: y, w: layoutWidth, h: layoutNodeValue10 }, (open ? "▾ " : "▸ ") + trimResult2, "plain",
      { fontSize: popupFontSize * 0.92, onTap: function () { expanded[trimResult2] = !open; dirty = true; } });
    if (!open) return layoutNodeValue10;
    var rest = { tag: "div", cls: [], attrs: {}, children: targetNode.children.filter(function (child) { return child.tag !== "summary"; }) };
    return layoutNodeValue10 + popupScale(0.5) + layoutChildren(rest, x, y + layoutNodeValue10 + popupScale(0.5), layoutWidth, popupScale(0.5));
  }
  /* 排行榜行 */
  if (hasCls(targetNode, "boardRow")) {
    var layoutNodeValue11 = popupScale(3.9);
    panel(x, y, layoutWidth, layoutNodeValue11, 8, "#0a1f38", "#223f5e");
    var rank = targetNode.children.filter(function (child) { return child.tag === "span"; })[0];
    var layoutNodeChosenValue = rank ? nodeText(rank).trim() : "";
    var medal = hasCls(targetNode, "medal1") ? "#ffcf4a" : hasCls(targetNode, "medal2") ? "#d7e6f5" : hasCls(targetNode, "medal3") ? "#e8a06a" : "";
    if (medal) { uiCtx.beginPath(); uiCtx.moveTo(x + popupScale(0.7), y + popupScale(0.8)); uiCtx.lineTo(x + popupScale(2.3), y + popupScale(0.8));
      uiCtx.lineTo(x + popupScale(2.05), y + popupScale(2.5)); uiCtx.lineTo(x + popupScale(1.5), y + popupScale(2.95)); uiCtx.lineTo(x + popupScale(0.95), y + popupScale(2.5));
      uiCtx.closePath(); uiCtx.fillStyle = medal; uiCtx.fill(); }
    text(layoutNodeChosenValue, x + popupScale(1.5), y + layoutNodeValue11 / 2 - popupScale(0.25), popupFontSize * 1.15, medal ? "#132033" : "#9fc3e8", "center", 900, true);
    var midDiv = targetNode.children.filter(function (child) { return child.tag === "div"; })[0];
    if (midDiv) {
      var layoutNodeItem9 = midDiv.children.filter(function (child) { return child.tag === "b"; })[0];
      var subs = midDiv.children.filter(function (child) { return child.tag === "small"; });
      text(maskName(layoutNodeItem9 ? nodeText(layoutNodeItem9) : ""), x + popupScale(3.1), y + popupScale(0.95), popupFontSize * 1.05, "#fff", "left", 900);
      subs.forEach(function (localValue, layoutNodeIndex) {
        text(nodeText(localValue).trim(), x + popupScale(3.1), y + popupScale(2.0 + layoutNodeIndex * 0.95), popupFontSize * 0.8,
          hasCls(localValue, "buildTag") ? "#6ff2d8" : "#9fc3e8", "left", 700);
      });
    }
    var scoreDiv = targetNode.children.filter(function (child) { return child.tag === "div"; })[1];
    if (scoreDiv) text(nodeText(scoreDiv).trim(), x + layoutWidth - popupScale(0.8), y + layoutNodeValue11 / 2, popupFontSize * 1.1, "#ffe2a8", "right", 900, true);
    return layoutNodeValue11;
  }
  if (hasCls(targetNode, "boardMe")) {
    var layoutNodeValue12 = popupScale(3.6);
    panel(x, y, layoutWidth, layoutNodeValue12, 10, grad(x, y, layoutWidth, layoutNodeValue12, [[0, "#14507e"], [1, "#0d3358"]], true), "#56c8ee");
    var lines2 = [];
    (function collect2(node) {
      node.children.forEach(function (child) {
        if (child.tag === "#text") { if (child.text.trim()) lines2.push(child.text.trim()); }
        else if (child.children.every(function (child) { return child.tag === "#text"; })) lines2.push(nodeText(child).trim());
        else collect2(child);
      });
    })(targetNode);
    lines2.filter(Boolean).slice(0, 3).forEach(function (layoutNodeItem, layoutNodeIndex) {
      text(layoutNodeItem, x + layoutWidth / 2, y + popupScale(0.85 + layoutNodeIndex * 1.05), layoutNodeIndex === lines2.length - 1 ? popupFontSize * 1.15 : popupFontSize * 0.85,
        layoutNodeIndex === lines2.length - 1 ? "#ffd34d" : "#cfeaff", "center", 900);
    });
    return layoutNodeValue12;
  }
  /* 设置行 / 滑杆点选档位 */
  if (targetNode.tag === "label" || hasCls(targetNode, "optrow")) {
    var input = targetNode.children.filter(function (child) { return child.tag === "input"; })[0];
    var labelN = targetNode.children.filter(function (child) { return child.tag === "span" && !hasCls(child, "switch"); })[0];
    var label = labelN ? nodeText(labelN).trim()
      : targetNode.children.filter(function (child) { return child.tag === "#text"; }).map(function (layoutNodeItem) { return layoutNodeItem.text; }).join("").trim();
    if (input && input.attrs.type === "range") return layoutSlider(targetNode, input, label, x, y, layoutWidth);
    if (targetNode.tag === "button" || hasCls(targetNode, "optrow")) {
      var layoutNodeValue13 = popupScale(2.5);
      panel(x, y, layoutWidth, layoutNodeValue13, 8, "rgba(13,33,56,.55)", "rgba(44,74,107,.45)");
      text(label, x + popupScale(0.8), y + layoutNodeValue13 / 2, popupFontSize, "#eaf6ff", "left", 800);
      var layoutNodeItem10 = targetNode.children.filter(function (child) { return hasCls(child, "switch"); })[0];
      var layoutNodeItem11 = targetNode.children.filter(function (child) { return hasCls(child, "quality"); })[0];
      var layoutNodeItem12 = targetNode.children.filter(function (child) { return child.tag === "select"; })[0];
      if (layoutNodeItem10) {
        var hasClsFlag = hasCls(layoutNodeItem10, "on"), layoutNodeValue14 = popupScale(3.6);
        panel(x + layoutWidth - layoutNodeValue14 - popupScale(0.6), y + (layoutNodeValue13 - popupScale(1.7)) / 2, layoutNodeValue14, popupScale(1.7), 6, hasClsFlag ? "#2fd8b0" : "#32435a");
        text(nodeText(layoutNodeItem10).trim(), x + layoutWidth - layoutNodeValue14 / 2 - popupScale(0.6), y + layoutNodeValue13 / 2, popupFontSize * 0.85, "#fff", "center", 900);
      }
      if (layoutNodeItem11) layoutNode(layoutNodeItem11, x + layoutWidth * 0.42, y + (layoutNodeValue13 - popupScale(2.15)) / 2, layoutWidth * 0.58 - popupScale(0.5));
      if (layoutNodeItem12) {
        var opts = layoutNodeItem12.children.filter(function (child) { return child.tag === "option"; });
        var layoutNodeFallbackValue = opts.filter(function (localValue) { return localValue.attrs.selected != null; })[0] || opts[0];
        drawButton({ x: x + layoutWidth * 0.52, y: y + popupScale(0.3), w: layoutWidth * 0.48 - popupScale(0.5), h: layoutNodeValue13 - popupScale(0.6) },
          (layoutNodeFallbackValue ? nodeText(layoutNodeFallbackValue).trim() : "") + " ▾", "plain", { fontSize: popupFontSize * 0.85, onTap: function () {
            var tapChosenValue = byId("body") && byId("body").querySelector ? byId("body").querySelector("select") : null;
            if (tapChosenValue && tapChosenValue.options && tapChosenValue.options.length) {
              tapChosenValue.selectedIndex = (tapChosenValue.selectedIndex + 1) % tapChosenValue.options.length;
              try { tapChosenValue.dispatchEvent(new Event("change", { bubbles: true })); } catch (tapEntry) {}
            }
            dirty = true;
          } });
      }
      if (targetNode.tag === "button") registerHit({ x: x, y: y, w: layoutWidth, h: layoutNodeValue13 }, btnTap(targetNode), label);
      return layoutNodeValue13;
    }
  }
  /* 图鉴 */
  if (hasCls(targetNode, "arsenal")) return layoutChildren(targetNode, x, y, layoutWidth, popupScale(0.7));
  if (hasCls(targetNode, "rack")) {
    var parts = targetNode.children.filter(function (child) { return child.tag === "button"; });
    var cols2 = viewWidth > viewHeight ? 4 : 3, layoutNodeRatio6 = (layoutWidth - popupScale(0.55) * (cols2 - 1)) / cols2, layoutNodeValue15 = popupScale(5.2);
    parts.forEach(function (part, layoutNodeIndex) {
      var layoutNodeTotal = x + (layoutNodeIndex % cols2) * (layoutNodeRatio6 + popupScale(0.55)), layoutNodeTotal2 = y + Math.floor(layoutNodeIndex / cols2) * (layoutNodeValue15 + popupScale(0.55));
      cardBg(layoutNodeTotal, layoutNodeTotal2, layoutNodeRatio6, layoutNodeValue15, styleVar(part, "--tint"));
      if (hasCls(part, "active")) { roundRectPath(layoutNodeTotal, layoutNodeTotal2, layoutNodeRatio6, layoutNodeValue15, 10); uiCtx.strokeStyle = palette.gold; uiCtx.lineWidth = 2.4; uiCtx.stroke(); }
      var layoutNodeItem = part.children.filter(function (child) { return child.tag === "img"; })[0];
      if (layoutNodeItem) drawImgContain(layoutNodeItem.attrs.src || spriteSrc(layoutNodeItem.attrs["data-lazy"] || ""), layoutNodeTotal + layoutNodeRatio6 * 0.14, layoutNodeTotal2 + popupScale(0.3), layoutNodeRatio6 * 0.72, popupScale(3.1));
      var layoutNodeItem2 = part.children.filter(function (child) { return child.tag === "span"; })[0];
      text(layoutNodeItem2 ? nodeText(layoutNodeItem2).trim() : "", layoutNodeTotal + layoutNodeRatio6 / 2, layoutNodeTotal2 + layoutNodeValue15 - popupScale(0.85), fitSize(layoutNodeItem2 ? nodeText(layoutNodeItem2).trim() : "", layoutNodeRatio6 - 8, popupFontSize * 0.82, 800), "#eaf6ff", "center", 800);
      var layoutNodeItem3 = part.children.filter(function (child) { return child.tag === "b"; })[0];
      if (layoutNodeItem3) text("✓", layoutNodeTotal + layoutNodeRatio6 - popupScale(0.8), layoutNodeTotal2 + popupScale(0.8), popupFontSize, "#6ff2a8", "center", 900);
      registerHit({ x: layoutNodeTotal, y: layoutNodeTotal2, w: layoutNodeRatio6, h: layoutNodeValue15 }, btnTap(part), layoutNodeItem2 ? nodeText(layoutNodeItem2).trim() : "");
    });
    return Math.ceil(parts.length / cols2) * (layoutNodeValue15 + popupScale(0.55)) - popupScale(0.55);
  }
  if (hasCls(targetNode, "spec")) {
    var inner2 = measure(function () { return layoutChildren(targetNode, x + popupScale(1), y + popupScale(0.8), layoutWidth - popupScale(2), popupScale(0.45)); });
    panel(x, y, layoutWidth, inner2 + popupScale(1.6), 10, grad(x, y, layoutWidth, inner2 + popupScale(1.6), [[0, "#071a31"], [1, "#142d47"]], true), "#33587c");
    uiCtx.fillStyle = styleVar(targetNode, "--tint") || palette.blue; uiCtx.fillRect(x + 12, y, layoutWidth - 24, 3);
    layoutChildren(targetNode, x + popupScale(1), y + popupScale(0.8), layoutWidth - popupScale(2), popupScale(0.45));
    return inner2 + popupScale(1.6);
  }
  if (hasCls(targetNode, "showcase")) {
    var layoutNodeValue16 = popupScale(9.5);
    var createRadialGradientResult = uiCtx.createRadialGradient(x + layoutWidth / 2, y + layoutNodeValue16 / 2, 10, x + layoutWidth / 2, y + layoutNodeValue16 / 2, layoutWidth * 0.55);
    createRadialGradientResult.addColorStop(0, "rgba(68,180,255,.28)"); createRadialGradientResult.addColorStop(1, "rgba(68,180,255,0)");
    uiCtx.fillStyle = createRadialGradientResult; uiCtx.fillRect(x, y, layoutWidth, layoutNodeValue16);
    var layoutNodeItem13 = targetNode.children.filter(function (child) { return child.tag === "img"; })[0];
    if (layoutNodeItem13) drawImgContain(layoutNodeItem13.attrs.src || spriteSrc(layoutNodeItem13.attrs["data-lazy"] || ""), x + layoutWidth * 0.22, y + popupScale(0.4), layoutWidth * 0.56, layoutNodeValue16 - popupScale(1.4));
    var layoutNodeItem14 = targetNode.children.filter(function (child) { return child.tag === "em"; })[0];
    if (layoutNodeItem14) text(nodeText(layoutNodeItem14).trim(), x + layoutWidth / 2, y + layoutNodeValue16 - popupScale(0.55), popupFontSize * 0.8, palette.faint, "center", 700);
    return layoutNodeValue16;
  }
  if (hasCls(targetNode, "specrow")) {
    var layoutNodeItem15 = targetNode.children.filter(function (child) { return child.tag === "span"; })[0];
    var layoutNodeItem16 = targetNode.children.filter(function (child) { return child.tag === "small"; })[0];
    text(layoutNodeItem15 ? nodeText(layoutNodeItem15).trim() : "", x, y + popupScale(0.7), popupFontSize * 0.95, "#b9d6f2", "left", 800);
    if (layoutNodeItem16) text(nodeText(layoutNodeItem16).trim(), x + layoutWidth, y + popupScale(0.7), popupFontSize * 0.85, "#7ef0c9", "right", 800);
    return popupScale(1.4);
  }
  if (hasCls(targetNode, "bars")) {
    var layoutNode4Value2 = y;
    targetNode.children.forEach(function (child) {
      var layoutNodeItem = child.children.filter(function (child) { return child.tag === "span"; })[0];
      var layoutNodeItem2 = child.children.filter(function (child) { return child.tag === "i"; })[0];
      var layoutNodeItem3 = child.children.filter(function (child) { return child.tag === "b"; })[0];
      text(layoutNodeItem ? nodeText(layoutNodeItem).trim() : "", x, layoutNode4Value2 + popupScale(0.7), fitSize(layoutNodeItem ? nodeText(layoutNodeItem).trim() : "", popupScale(5), popupFontSize * 0.85, 800), palette.dim, "left", 800);
      var layoutNodeTotal = x + popupScale(5.2), layoutNodeDifference = layoutWidth - popupScale(8.2);
      panel(layoutNodeTotal, layoutNode4Value2 + popupScale(0.35), layoutNodeDifference, popupScale(0.7), popupScale(0.35), "#0a1c33");
      var layoutNodeNumericValue = 0;
      if (layoutNodeItem2 && layoutNodeItem2.children[0]) { var matchResult = (layoutNodeItem2.children[0].attrs.style || "").match(/width:\s*([\d.]+)%/); layoutNodeNumericValue = matchResult ? +matchResult[1] / 100 : 0; }
      if (layoutNodeNumericValue > 0) panel(layoutNodeTotal, layoutNode4Value2 + popupScale(0.35), layoutNodeDifference * clamp(layoutNodeNumericValue, 0, 1), popupScale(0.7), popupScale(0.35), palette.blue);
      text(layoutNodeItem3 ? nodeText(layoutNodeItem3).trim() : "", x + layoutWidth, layoutNode4Value2 + popupScale(0.7), popupFontSize * 0.85, "#fff", "right", 900, true);
      layoutNode4Value2 += popupScale(1.5);
    });
    return layoutNode4Value2 - y;
  }
  /* 宝箱选卡 */
  if (hasCls(targetNode, "choices")) {
    var cards = targetNode.children.filter(function (child) { return child.tag === "button"; });
    var portrait = viewHeight > viewWidth, layoutNodeValue17 = popupScale(0.6);
    if (portrait) {
      var layoutNode4Value3 = y;
      cards.forEach(function (card) { layoutNode4Value3 += layoutChoiceCard(card, x, layoutNode4Value3, layoutWidth) + layoutNodeValue17; });
      return layoutNode4Value3 - y - layoutNodeValue17;
    }
    var layoutNodeRatio7 = (layoutWidth - layoutNodeValue17 * (cards.length - 1)) / cards.length, maxH = 0;
    cards.forEach(function (card, layoutNodeIndex) { maxH = Math.max(maxH, measure(function () { return layoutChoiceCard(card, 0, 0, layoutNodeRatio7); })); });
    cards.forEach(function (card, layoutNodeIndex) { layoutChoiceCard(card, x + layoutNodeIndex * (layoutNodeRatio7 + layoutNodeValue17), y, layoutNodeRatio7, maxH); });
    return maxH;
  }
  /* 通用按钮 */
  if (targetNode.tag === "button") {
    if (isShareBtn(targetNode)) return 0;
    if (hasCls(targetNode, "tohome")) {
      var layoutNodeValue18 = popupScale(2.2), label2 = nodeText(targetNode).trim();
      text(label2, x + layoutWidth / 2, y + layoutNodeValue18 / 2, popupFontSize * 0.92, "#bccfe9", "center", 800);
      font(popupFontSize * 0.92, 800); var width = uiCtx.measureText(label2).width;
      uiCtx.strokeStyle = "#bccfe9"; uiCtx.beginPath();
      uiCtx.moveTo(x + layoutWidth / 2 - width / 2, y + layoutNodeValue18 / 2 + popupFontSize * 0.62); uiCtx.lineTo(x + layoutWidth / 2 + width / 2, y + layoutNodeValue18 / 2 + popupFontSize * 0.62); uiCtx.stroke();
      registerHit({ x: x + layoutWidth / 2 - width / 2 - 16, y: y, w: width + 32, h: layoutNodeValue18 }, btnTap(targetNode), label2);
      return layoutNodeValue18;
    }
    if (targetNode.children.some(function (child) { return child.tag === "img"; })) {   // journeys 存档行
      var layoutNodeValue19 = popupScale(3.9); cardBg(x, y, layoutWidth, layoutNodeValue19);
      var layoutNodeItem17 = targetNode.children.filter(function (child) { return child.tag === "img"; })[0];
      drawImgContain(layoutNodeItem17.attrs.src || spriteSrc(layoutNodeItem17.attrs["data-lazy"] || ""), x + popupScale(0.5), y + popupScale(0.4), popupScale(3.6), layoutNodeValue19 - popupScale(0.8));
      var layoutNodeItem18 = targetNode.children.filter(function (child) { return child.tag === "span"; })[0];
      if (layoutNodeItem18) {
        var layoutNodeItem19 = layoutNodeItem18.children.filter(function (child) { return child.tag === "b"; })[0];
        var layoutNodeItem20 = layoutNodeItem18.children.filter(function (child) { return child.tag === "small"; })[0];
        text(layoutNodeItem19 ? nodeText(layoutNodeItem19).trim() : "", x + popupScale(4.6), y + popupScale(1.15), popupFontSize * 1.02, "#fff", "left", 900);
        if (layoutNodeItem20) text(nodeText(layoutNodeItem20).trim(), x + popupScale(4.6), y + popupScale(2.6), fitSize(nodeText(layoutNodeItem20).trim(), layoutWidth - popupScale(6.4), popupFontSize * 0.82, 700), palette.dim, "left", 700);
      }
      glyph("angle", x + layoutWidth - popupScale(1.1), y + layoutNodeValue19 / 2, popupFontSize * 1.1, "#9fc3e8");
      registerHit({ x: x, y: y, w: layoutWidth, h: layoutNodeValue19 }, btnTap(targetNode), nodeText(targetNode).trim());
      return layoutNodeValue19;
    }
    var layoutNodeValue20 = popupScale(2.5);
    drawButton({ x: x, y: y, w: layoutWidth, h: layoutNodeValue20 }, nodeText(targetNode).trim(), btnKind(targetNode),
      { disabled: targetNode.attrs.disabled != null, id: targetNode.attrs["data-action"] || targetNode.attrs.id, onTap: btnTap(targetNode) });
    return layoutNodeValue20;
  }
  /* 段落类 */
  if (targetNode.tag === "p" || hasCls(targetNode, "lead") || hasCls(targetNode, "fine") || hasCls(targetNode, "boardTip") ||
      hasCls(targetNode, "qualityHint") || hasCls(targetNode, "saveError") || hasCls(targetNode, "defenseRecord") ||
      hasCls(targetNode, "listenStage") || hasCls(targetNode, "tagline") || hasCls(targetNode, "pendingScore") ||
      hasCls(targetNode, "nameNotice") || hasCls(targetNode, "lastStrike")) {
    var isLead = hasCls(targetNode, "lead") || hasCls(targetNode, "pendingScore");
    var layoutNodeChosenValue2 = hasCls(targetNode, "saveError") ? "#ffb3a8" : isLead ? "#d9efff" : palette.dim;
    if (hasCls(targetNode, "lastStrike")) {
      var layoutNodeValue21 = popupScale(3.4); panel(x, y, layoutWidth, layoutNodeValue21, 10, "#3a1626", "#a84a6e");
      layoutChildren(targetNode, x + popupScale(0.85), y + popupScale(0.5), layoutWidth - popupScale(1.7), popupScale(0.3));
      return layoutNodeValue21;
    }
    return para(nodeText(targetNode).trim(), x, y, layoutWidth, isLead ? popupFontSize : popupFontSize * 0.86, layoutNodeChosenValue2, popupScale(1.4),
      hasCls(targetNode, "boardTip") ? "center" : "left", isLead ? 800 : 700);
  }
  if (targetNode.tag === "h2") return inlineBlock(targetNode, x, y, layoutWidth, popupFontSize * 1.45, "#fff", "left", 900, popupScale(1.9));
  if (targetNode.tag === "h1") return inlineBlock(targetNode, x, y, layoutWidth, popupFontSize * 1.7, "#fff", "left", 900, popupScale(2.1));
  if (targetNode.tag === "img") { drawImgContain(targetNode.attrs.src || spriteSrc(targetNode.attrs["data-lazy"] || ""), x, y, layoutWidth, popupScale(6)); return popupScale(6); }
  if (targetNode.tag === "input") return 0;   // 自由输入禁用（昵称走预设点选）
  if (targetNode.tag === "form" && hasCls(targetNode, "nameForm")) return layoutAliasForm(targetNode, x, y, layoutWidth);
  if (hasCls(targetNode, "config") || hasCls(targetNode, "viewOptions") || hasCls(targetNode, "soundOptions") ||
      hasCls(targetNode, "mixControls") || hasCls(targetNode, "research") || hasCls(targetNode, "journeys") ||
      hasCls(targetNode, "studyRows") || hasCls(targetNode, "ownedSkills") || targetNode.tag === "div" || targetNode.tag === "section" ||
      targetNode.tag === "form" || targetNode.tag === "span") {
    /* 纯内联容器：无块级子元素时按一行/段落 */
    var blockKids = targetNode.children.some(function (child) {
      return ["div", "section", "button", "p", "form", "details", "label", "h2"].indexOf(child.tag) >= 0;
    });
    if (!blockKids && nodeText(targetNode).trim()) {
      return inlineBlock(targetNode, x, y, layoutWidth, popupFontSize * 0.95, styleColor(targetNode) || palette.text, "left", 800, popupScale(1.4));
    }
    return layoutChildren(targetNode, x, y, layoutWidth, popupScale(0.5));
  }
  return layoutChildren(targetNode, x, y, layoutWidth, popupScale(0.5));
}

/* 滑杆 → 点选档位（点轨道定档，± 微调） */
function layoutSlider(layoutSlider2, input, label, layoutSlider3, layoutSlider4, layoutSlider5) {
  var height = popupScale(2.6), layoutSliderFallbackValue = +input.attrs.min || 0, layoutSliderFallbackValue2 = +input.attrs.max || 100;
  var step = +input.attrs.step || 5, layoutSliderFallbackValue3 = +input.attrs.value || 0;
  var layoutSliderItem = layoutSlider2.children.filter(function (child) { return child.tag === "output"; })[0];
  var outTxt = layoutSliderItem ? nodeText(layoutSliderItem).trim() : layoutSliderFallbackValue3 + "%";
  panel(layoutSlider3, layoutSlider4, layoutSlider5, height, 8, "rgba(13,33,56,.55)", "rgba(44,74,107,.45)");
  text(label, layoutSlider3 + popupScale(0.8), layoutSlider4 + height / 2, fitSize(label, layoutSlider5 * 0.3, popupFontSize * 0.95, 800), "#eaf6ff", "left", 800);
  var layoutSliderTotal = layoutSlider3 + layoutSlider5 * 0.34, layoutSliderProduct = layoutSlider5 * 0.48, layoutSliderTotal2 = layoutSlider4 + height / 2;
  panel(layoutSliderTotal, layoutSliderTotal2 - 3, layoutSliderProduct, 6, 3, "#33587c");
  var clampedValue = clamp((layoutSliderFallbackValue3 - layoutSliderFallbackValue) / (layoutSliderFallbackValue2 - layoutSliderFallbackValue), 0, 1);
  panel(layoutSliderTotal, layoutSliderTotal2 - 3, layoutSliderProduct * clampedValue, 6, 3, palette.gold);
  uiCtx.beginPath(); uiCtx.arc(layoutSliderTotal + layoutSliderProduct * clampedValue, layoutSliderTotal2, popupScale(0.52), 0, 6.29);
  uiCtx.fillStyle = "#ffe259"; uiCtx.fill(); uiCtx.strokeStyle = "#8a5a00"; uiCtx.lineWidth = 2; uiCtx.stroke();
  text(outTxt, layoutSlider3 + layoutSlider5 - popupScale(0.7), layoutSliderTotal2, popupFontSize * 0.9, "#ffe2a8", "right", 900, true);
  function setVal(localValue) {
    localValue = clamp(Math.round(localValue / step) * step, layoutSliderFallbackValue, layoutSliderFallbackValue2);
    var body = byId("body");
    var chosenValue = body && body.querySelector ? body.querySelector('[data-opt="' + input.attrs["data-opt"] + '"]') : null;
    if (chosenValue) {
      chosenValue.value = localValue;
      try { chosenValue.dispatchEvent(new Event("input", { bubbles: true })); } catch (valEntry) {}
    }
    dirty = true;
  }
  registerHit({ x: layoutSliderTotal - 14, y: layoutSlider4, w: layoutSliderProduct + 28, h: height }, function (layoutSlider2) {
    setVal(layoutSliderFallbackValue + clamp((layoutSlider2 - layoutSliderTotal) / layoutSliderProduct, 0, 1) * (layoutSliderFallbackValue2 - layoutSliderFallbackValue));
  }, label);
  return height;
}
/* 昵称：预设名点选（禁自由输入） */
function submitAlias() {
  var element = byId("nickname"), form = byId("nameForm");
  var name = aliasPick || (element && element.value) || "";
  if (!name) {
    var element2 = byId("nameError");
    if (element2) element2.textContent = isZh() ? "请先点选一个预设昵称" : "Pick a preset name first";
    dirty = true; return;
  }
  if (element) element.value = name;
  if (form) {
    try { form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); }
    catch (submitAliasEntry) { if (form.onsubmit) form.onsubmit({ preventDefault: function () {} }); }
  }
  dirty = true;
}
function layoutAliasForm(layoutAliasForm2, layoutAliasForm3, layoutAliasForm4, layoutAliasForm5) {
  var layoutAliasForm4Value = layoutAliasForm4;
  var label = layoutAliasForm2.children.filter(function (child) { return child.tag === "label"; })[0];
  text((label ? nodeText(label).trim() : "") + (isZh() ? "（点选预设）" : " (pick one)"),
    layoutAliasForm3, layoutAliasForm4Value + popupScale(0.7), popupFontSize, "#eaf6ff", "left", 900);
  layoutAliasForm4Value += popupScale(1.6);
  var element = byId("nickname");
  var current = aliasPick || (element && element.value) || "";
  var boxH = popupScale(2.7);
  panel(layoutAliasForm3, layoutAliasForm4Value, layoutAliasForm5, boxH, 10, "#07182d", "#56c8ee");
  text(current || (isZh() ? "尚未选择" : "Not selected"), layoutAliasForm3 + layoutAliasForm5 / 2, layoutAliasForm4Value + boxH / 2,
    popupFontSize * 1.2, current ? "#ffe259" : palette.faint, "center", 900);
  layoutAliasForm4Value += boxH + popupScale(0.7);
  var cols = 3, layoutAliasFormRatio = (layoutAliasForm5 - popupScale(0.55) * (cols - 1)) / cols, layoutAliasFormValue = popupScale(2.3);
  PRESET_NAMES.forEach(function (name, layoutAliasFormIndex) {
    var layoutAliasFormTotal = layoutAliasForm3 + (layoutAliasFormIndex % cols) * (layoutAliasFormRatio + popupScale(0.55)), layoutAliasFormTotal2 = layoutAliasForm4Value + Math.floor(layoutAliasFormIndex / cols) * (layoutAliasFormValue + popupScale(0.55));
    drawButton({ x: layoutAliasFormTotal, y: layoutAliasFormTotal2, w: layoutAliasFormRatio, h: layoutAliasFormValue }, name, "chip",
      { active: current === name, fontSize: popupFontSize * 0.92, onTap: function () { aliasPick = name; dirty = true; } });
  });
  layoutAliasForm4Value += Math.ceil(PRESET_NAMES.length / cols) * (layoutAliasFormValue + popupScale(0.55));
  layoutAliasForm2.children.forEach(function (child) {
    if (child.tag === "p") layoutAliasForm4Value += layoutNode(child, layoutAliasForm3, layoutAliasForm4Value, layoutAliasForm5) + popupScale(0.45);
  });
  var errTxt = textOfId("nameError");
  if (errTxt) { layoutAliasForm4Value += para(errTxt, layoutAliasForm3, layoutAliasForm4Value, layoutAliasForm5, popupFontSize * 0.88, "#ffb3a8", popupScale(1.35)) + popupScale(0.4); }
  var layoutAliasFormItem = layoutAliasForm2.children.filter(function (child) { return hasCls(child, "bar-actions"); })[0];
  if (layoutAliasFormItem) layoutAliasForm4Value += layoutNode(layoutAliasFormItem, layoutAliasForm3, layoutAliasForm4Value, layoutAliasForm5);
  return layoutAliasForm4Value - layoutAliasForm4;
}
/* 宝箱选卡 */
function layoutChoiceCard(layoutChoiceCard2, layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5, fixedH) {
  var shade = styleVar(layoutChoiceCard2, "--shade") || palette.blue;
  var inner = measure(function () { return choiceInner(layoutChoiceCard2, layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5); });
  var layoutChoiceCardFallbackValue = fixedH || inner;
  panel(layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5, layoutChoiceCardFallbackValue, 12, grad(layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5, layoutChoiceCardFallbackValue, [[0, "#1a3a5e"], [1, "#0b1930"]], true), shade);
  uiCtx.fillStyle = shade; uiCtx.fillRect(layoutChoiceCard3 + 14, layoutChoiceCard4, layoutChoiceCard5 - 28, 3);
  choiceInner(layoutChoiceCard2, layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5);
  registerHit({ x: layoutChoiceCard3, y: layoutChoiceCard4, w: layoutChoiceCard5, h: layoutChoiceCardFallbackValue }, btnTap(layoutChoiceCard2), nodeText(layoutChoiceCard2).trim().slice(0, 24));
  return layoutChoiceCardFallbackValue;
}
function choiceInner(choiceInner2, choiceInner3, choiceInner4, choiceInner5) {
  var choiceInnerValue = popupScale(0.85), choiceInnerTotal = choiceInner4 + popupScale(0.7), choiceInnerDifference = choiceInner5 - choiceInnerValue * 2;
  var header = choiceInner2.children.filter(function (child) { return child.tag === "header"; })[0];
  if (header) {
    var parts = header.children.filter(function (child) { return child.tag !== "#text"; });
    if (parts[0]) text(nodeText(parts[0]).trim(), choiceInner3 + choiceInnerValue, choiceInnerTotal + popupScale(0.6), popupFontSize * 0.9, "#9fc3e8", "left", 900);
    var last = parts[parts.length - 1];
    if (last && last !== parts[0]) text(nodeText(last).trim(), choiceInner3 + choiceInner5 - choiceInnerValue, choiceInnerTotal + popupScale(0.6), popupFontSize * 0.85,
      styleColor(last) || "#7ef0c9", "right", 800);
    choiceInnerTotal += popupScale(1.35);
  }
  var painting = choiceInner2.children.filter(function (child) { return hasCls(child, "painting"); })[0];
  var perk = choiceInner2.children.filter(function (child) { return hasCls(child, "perkText"); })[0];
  var portrait = viewHeight > viewWidth;
  var imgSize = portrait ? popupScale(6.2) : Math.min(choiceInnerDifference * 0.92, popupScale(8.5));
  if (painting) {
    var tile = painting.children.filter(function (child) { return child.tag === "canvas"; })[0];
    var choiceInnerChosenValue = portrait ? choiceInner3 + choiceInnerValue : choiceInner3 + (choiceInner5 - imgSize) / 2;
    if (tile) {
      var choiceInnerValue2 = cachedImage(spriteSrc("talents-6"));
      if (choiceInnerValue2) {
        var choiceInnerRatio = (choiceInnerValue2.naturalWidth || choiceInnerValue2.width) / 6, choiceInnerFallbackValue = +tile.attrs["data-tile"] || 0;
        uiCtx.save(); roundRectPath(choiceInnerChosenValue, choiceInnerTotal, imgSize, imgSize, 10); (window.__erClip || function (choiceInner2) { try { choiceInner2.clip(); } catch (choiceInnerEntry) {} })(uiCtx);
        uiCtx.drawImage(choiceInnerValue2, (choiceInnerFallbackValue % 6) * choiceInnerRatio + 3, Math.floor(choiceInnerFallbackValue / 6) * choiceInnerRatio + 3, choiceInnerRatio - 6, choiceInnerRatio - 6, choiceInnerChosenValue, choiceInnerTotal, imgSize, imgSize);
        uiCtx.restore();
      } else if (tile.attrs["data-icon"]) drawImgContain(spriteSrc(tile.attrs["data-icon"]), choiceInnerChosenValue, choiceInnerTotal, imgSize, imgSize);
    } else drawImgContain(spriteSrc("form-support-1"), choiceInnerChosenValue, choiceInnerTotal, imgSize, imgSize);
    var grades = painting.children.filter(function (child) { return hasCls(child, "grades"); })[0];
    if (grades) grades.children.forEach(function (child, choiceInnerIndex) {
      uiCtx.fillStyle = hasCls(child, "active") ? palette.gold : "#33587c";
      uiCtx.fillRect(choiceInnerChosenValue + choiceInnerIndex * popupScale(1.15), choiceInnerTotal + imgSize - popupScale(0.55), popupScale(0.95), popupScale(0.3));
    });
  }
  var choiceInnerChosenValue2 = portrait ? choiceInner3 + choiceInnerValue + imgSize + popupScale(0.8) : choiceInner3 + choiceInnerValue;
  var choiceInnerChosenValue3 = portrait ? choiceInnerDifference - imgSize - popupScale(0.8) : choiceInnerDifference;
  var choiceInnerTotalValue = choiceInnerTotal;
  if (perk) {
    perk.children.forEach(function (child) {
      if (child.tag === "b") choiceInnerTotalValue += inlineBlock(child, choiceInnerChosenValue2, choiceInnerTotalValue, choiceInnerChosenValue3, popupFontSize * 1.18, "#fff", portrait ? "left" : "center", 900, popupScale(1.5));
      else if (child.tag === "p") choiceInnerTotalValue += para(nodeText(child).trim(), choiceInnerChosenValue2, choiceInnerTotalValue, choiceInnerChosenValue3, popupFontSize * 0.88, "#cce7ff", popupScale(1.3), portrait ? "left" : "center", 700);
      else if (child.tag === "div") choiceInnerTotalValue += inlineBlock(child, choiceInnerChosenValue2, choiceInnerTotalValue, choiceInnerChosenValue3, popupFontSize * 0.9, "#ffe2a8", portrait ? "left" : "center", 900, popupScale(1.35));
      else if (child.tag === "small") choiceInnerTotalValue += para(nodeText(child).trim(), choiceInnerChosenValue2, choiceInnerTotalValue, choiceInnerChosenValue3, popupFontSize * 0.8, "#7ef0c9", popupScale(1.2), portrait ? "left" : "center", 700);
    });
  }
  choiceInnerTotal = Math.max(choiceInnerTotal + imgSize, choiceInnerTotalValue) + popupScale(0.55);
  var strong = choiceInner2.children.filter(function (child) { return child.tag === "strong"; })[0];
  if (strong) {
    drawButton({ x: choiceInner3 + choiceInnerValue, y: choiceInnerTotal, w: choiceInnerDifference, h: popupScale(2.3) }, nodeText(strong).trim(), "go", { fontSize: popupFontSize });
    choiceInnerTotal += popupScale(2.3);
  }
  return choiceInnerTotal - choiceInner4 + popupScale(0.75);
}
/* 弹窗屏（整页） */
var popupBodyRect = null;
function drawPopup() {
  var mode = (byId("popup") && byId("popup").className) || "";
  if (mode !== lastMode) { lastMode = mode; scrollY = 0; }
  popupFontSize = (mode === "board" || mode === "alias") ? clamp(viewHeight * 0.0195, 14, 18)
    : mode === "armory" ? clamp(Math.min(viewHeight * 0.0202, viewWidth * 0.0166), 13, 21)
    : mode === "guide" ? clamp(viewWidth * 0.0264, 14, 19)
    : mode === "settings" ? clamp(viewWidth * 0.0257, 14, 18.5)
    : clamp(viewWidth * 0.033, 14, 26);
  /* 背景：原 home 模糊感以暗罩+封面低透明近似 */
  uiCtx.fillStyle = "rgba(3,12,30,.80)"; uiCtx.fillRect(0, 0, viewWidth, viewHeight);
  var pwCap = { board: 560, alias: 560, armory: 960, settings: 650, guide: 650, result: 680,
    pause: 480, base: 660, saves: 635, confirm: 406, draft: 970, paths: 890, book: 890 }[mode] || 890;
  var popupComputedValue = Math.min(viewWidth * 0.94, pwCap, feedPortrait() ? feedAvailW() - 12 : viewWidth),
    popupRatio = feedPortrait() ? safe.left + (feedAvailW() - popupComputedValue) / 2 : (viewWidth - popupComputedValue) / 2;
  var bodyHTML = byId("body") ? (byId("body").innerHTML || "") : "";
  var nodes = parseHTML(bodyHTML);
  var clampedValue = clamp(viewHeight * 0.03, 16, 34);
  var headH = popupScale(4.4);
  var contentH = measure(function () {
    return layoutChildren({ children: nodes }, popupRatio + clampedValue, 0, popupComputedValue - clampedValue * 2, popupScale(0.55));
  });
  var maxH = viewHeight - safe.top - safe.bottom - viewHeight * 0.04;
  var popupComputedValue2 = Math.min(maxH, headH + contentH + clampedValue * 1.4);
  var popupTotal = safe.top + (viewHeight - safe.top - safe.bottom - popupComputedValue2) / 2;
  uiCtx.save();
  uiCtx.shadowColor = "rgba(3,10,28,.6)"; uiCtx.shadowBlur = 34; uiCtx.shadowOffsetY = 14;
  panel(popupRatio, popupTotal, popupComputedValue, popupComputedValue2, 15, grad(popupRatio, popupTotal, popupComputedValue, popupComputedValue2, [[0, "#0e2c4e"], [0.36, "#091f38"], [0.82, "#07182c"], [1, "#0a213e"]], true), "#4e7090");
  uiCtx.restore();
  uiCtx.fillStyle = "#67e6ff"; uiCtx.fillRect(popupRatio + 16, popupTotal, popupComputedValue - 32, 3);
  /* 标题 */
  text(textOfId("sub"), popupRatio + clampedValue, popupTotal + clampedValue * 0.72, popupFontSize * 0.8, "#6fd8f2", "left", 800);
  var title = textOfId("popupTitle");
  uiCtx.save(); uiCtx.translate(popupRatio + clampedValue, popupTotal + clampedValue * 0.72 + popupScale(1.55)); uiCtx.transform(1, 0, -0.14, 1, 0, 0);
  text(title, 0, 0, fitSize(title, popupComputedValue - clampedValue * 2 - popupScale(3.4), popupFontSize * 1.6, 900), "#fff", "left", 900); uiCtx.restore();
  if (shown("close")) {
    var popupDataObject = { x: popupRatio + popupComputedValue - clampedValue - popupScale(2.5), y: popupTotal + clampedValue * 0.55, w: popupScale(2.5), h: popupScale(2.5) };
    bezel(popupDataObject, "close", "", function () { window.__ER_MENU_BUTTON?.(undefined, "close"); });
  }
  var bodyY = popupTotal + headH, bodyH = popupComputedValue2 - headH - clampedValue * 0.7;
  popupBodyRect = { x: popupRatio, y: bodyY, w: popupComputedValue, h: bodyH };
  scrollMax = Math.max(0, contentH - bodyH);
  scrollY = clamp(scrollY, 0, scrollMax);
  uiCtx.save(); uiCtx.beginPath(); uiCtx.rect(popupRatio + 2, bodyY, popupComputedValue - 4, bodyH); (window.__erClip || function (popup) { try { popup.clip(); } catch (popupEntry) {} })(uiCtx);
  var savedHits = hits.length;
  layoutChildren({ children: nodes }, popupRatio + clampedValue, bodyY - scrollY, popupComputedValue - clampedValue * 2, popupScale(0.55));
  for (var savedHitsValue = savedHits; savedHitsValue < hits.length; savedHitsValue++) hits[savedHitsValue].scroll = true;
  uiCtx.restore();
  if (scrollMax > 0) {
    var barH = Math.max(36, bodyH * bodyH / contentH);
    panel(popupRatio + popupComputedValue - 9, bodyY + (bodyH - barH) * (scrollY / scrollMax), 5, barH, 2.5, "#456a8b");
  }
}

/* ---------- 主界面 / Feed ---------- */
function drawCoverBg(coverBg) {
  var portrait = viewHeight > viewWidth;
  uiCtx.fillStyle = "#061730"; uiCtx.fillRect(0, 0, viewWidth, viewHeight);
  if (portrait) {
    /* 原 CSS 竖屏: .poster{height:67%;object-position:74% center} */
    if (!drawImgCover(spriteSrc("cover"), 0, 0, viewWidth, viewHeight * 0.67, 0.74, 0.5)) {
      uiCtx.fillStyle = grad(0, 0, viewWidth, viewHeight, [[0, "#1b4a7a"], [1, "#0a1c33"]]); uiCtx.fillRect(0, 0, viewWidth, viewHeight);
    }
    /* .coverMist 竖屏渐变原值 */
    var createLinearGradientResult = uiCtx.createLinearGradient(0, 0, 0, viewHeight);
    createLinearGradientResult.addColorStop(0, "rgba(0,17,38,.36)"); createLinearGradientResult.addColorStop(0.13, "rgba(0,17,38,0)");
    createLinearGradientResult.addColorStop(0.35, "rgba(0,17,38,0)"); createLinearGradientResult.addColorStop(0.49, "rgba(7,26,57,.42)");
    createLinearGradientResult.addColorStop(0.67, "#061730"); createLinearGradientResult.addColorStop(1, "#061730");
    uiCtx.fillStyle = createLinearGradientResult; uiCtx.fillRect(0, 0, viewWidth, viewHeight);
  } else {
    if (!drawImgCover(spriteSrc("cover"), 0, 0, viewWidth, viewHeight, 0.65, 0.38)) {
      uiCtx.fillStyle = grad(0, 0, viewWidth, viewHeight, [[0, "#1b4a7a"], [1, "#0a1c33"]]); uiCtx.fillRect(0, 0, viewWidth, viewHeight);
    }
    var createLinearGradientResult2 = uiCtx.createLinearGradient(0, viewHeight * 0.42, 0, viewHeight);
    createLinearGradientResult2.addColorStop(0, "rgba(6,22,44,0)"); createLinearGradientResult2.addColorStop(0.55, "rgba(6,22,44,.42)"); createLinearGradientResult2.addColorStop(1, "rgba(4,16,34,.94)");
    uiCtx.fillStyle = createLinearGradientResult2; uiCtx.fillRect(0, 0, viewWidth, viewHeight);
  }
  if (coverBg) { uiCtx.fillStyle = "rgba(4,16,34," + coverBg + ")"; uiCtx.fillRect(0, 0, viewWidth, viewHeight); }
  /* cinders 火星 */
  var coverBgRatio = performance.now() / 1000;
  uiCtx.fillStyle = "rgba(255,190,90,.75)";
  for (var coverBgNumericValue = 0; coverBgNumericValue < 26; coverBgNumericValue++) {
    var coverBgTotal = ((coverBgNumericValue * 31.371) % 99) / 100 * viewWidth + Math.sin(coverBgRatio * 0.7 + coverBgNumericValue) * 6;
    var coverBgDifference = viewHeight - ((coverBgRatio * (26 + (coverBgNumericValue % 13) * 4) + coverBgNumericValue * 173) % (viewHeight * 0.72));
    uiCtx.globalAlpha = 0.25 + 0.5 * ((coverBgNumericValue * 37) % 10) / 10;
    uiCtx.beginPath(); uiCtx.arc(coverBgTotal, coverBgDifference, 0.9 + (coverBgNumericValue % 3) * 0.5, 0, 6.29); uiCtx.fill();
  }
  uiCtx.globalAlpha = 1;
}
function drawTools(inCombat) {
  var portrait = viewHeight > viewWidth;
  var toolsComputedValue = Math.max(safe.top + 6, portrait && !inCombat ? viewHeight * 0.02 : 2.65 * cssUnit);
  var toolsProduct = 6.12 * cssUnit;
  var toolsProduct2 = 1.1 * cssUnit;
  var items = [];
  if (!inCombat && byId("language")) items.push({ id: "language", icon: "globe" });
  if (inCombat && shown("pause")) items.push({ id: "pause", icon: "pause" });
  if (!inCombat && shown("map")) items.push({ id: "map", icon: "map", label: textOfId("map") });
  if (shown("sound")) items.push({ id: "sound", icon: (byId("soundIcon") && byId("soundIcon").getAttribute("href") || "").indexOf("mute") >= 0 ? "mute" : "audio" });
  if (shown("settings")) items.push({ id: "settings", icon: "settings" });
  var totalW = items.reduce(function (accumulator, toolsItem) { return accumulator + (toolsItem.label ? toolsProduct * 2.1 : toolsProduct) + toolsProduct2; }, -toolsProduct2);
  var toolsDifference = viewWidth - Math.max(safe.right + 6, scene === "feed" && portrait ? viewWidth * 0.17 + 6 : 0,
    portrait && !inCombat ? viewWidth * 0.031 : 3.18 * cssUnit) - totalW;
  items.forEach(function (toolsItem) {
    var toolsChosenValue = toolsItem.label ? toolsProduct * 2.1 : toolsProduct;
    bezel({ x: toolsDifference, y: toolsComputedValue, w: toolsChosenValue, h: toolsProduct }, toolsItem.icon, toolsItem.label, function () {
      if (scene === "feed" && !inCombat) enterDetailThen(function () { clickId(toolsItem.id); });
      else clickId(toolsItem.id);
    });
    toolsDifference += toolsChosenValue + toolsProduct2;
  });
}
function drawHome() {
  drawCoverBg(0);
  var portrait = viewHeight > viewWidth;
  /* Feed: 主页整排压进安全带(搜索/作者/互动列之间), 排行榜不再沉到作者区 */
  var feedHome = feedPortrait();
  var homeCenterX = feedHome ? safe.left + feedAvailW() / 2 : viewWidth / 2;
  var homeBandTop = safe.top, homeBandH = viewHeight - safe.top - safe.bottom;
  var homeComputedValue = Math.max(safe.top + 6, portrait ? viewHeight * 0.0186 : 2.65 * cssUnit);
  /* 指挥官档案 */
  var callsign = textOfId("callsign"), stars = textOfId("stars");
  font(2.1 * cssUnit, 900);
  var profW = Math.min(viewWidth * 0.40, (portrait ? 13.5 * cssUnit : 9.5 * cssUnit) + uiCtx.measureText(callsign).width);
  var prof = avoidAdjust({ x: Math.max(safe.left + 6, portrait ? viewWidth * 0.031 : 3.18 * cssUnit), y: homeComputedValue, w: profW, h: 6.12 * cssUnit });
  panel(prof.x, prof.y, prof.w, prof.h, prof.h * 0.22,
    grad(prof.x, prof.y, prof.w, prof.h, [[0, "#233e60"], [1, "#0b203d"]], true), "#b6f1ff");
  drawImgContain(elImgSrc(byId("pilot")) || spriteSrc("pilot0"), prof.x + 2, prof.y + 2, prof.h * 0.95, prof.h - 4);
  text(callsign, prof.x + prof.h * 1.02, prof.y + prof.h * 0.34, fitSize(callsign, prof.w - prof.h * 1.15, 2.05 * cssUnit, 900), "#fff", "left", 900);
  star(prof.x + prof.h * 1.18, prof.y + prof.h * 0.72, 1.05 * cssUnit, palette.gold);
  text(stars + " " + (isZh() ? "积分" : "Credits"), prof.x + prof.h * 1.48, prof.y + prof.h * 0.72, 1.75 * cssUnit, "#ffdf5b", "left", 900);
  registerHit(prof, function () {
    if (scene === "feed") enterDetailThen(function () { clickId("commander"); });
    else clickId("commander");
  }, callsign);
  drawTools(false);
  /* Logo */
  var logoY = feedHome ? homeBandTop + homeBandH * 0.34 : portrait ? viewHeight * 0.525 : viewHeight * 0.30;
  uiCtx.save();
  uiCtx.translate(homeCenterX, logoY);
  textShadow("E N D L E S S   R O A D", 0, -8.9 * cssUnit, 2.9 * cssUnit, "#eaf6ff", "center", 900);
  uiCtx.strokeStyle = palette.gold; uiCtx.lineWidth = 3;
  uiCtx.beginPath(); uiCtx.moveTo(-19 * cssUnit, -8.9 * cssUnit); uiCtx.lineTo(-13.5 * cssUnit, -8.9 * cssUnit);
  uiCtx.moveTo(13.5 * cssUnit, -8.9 * cssUnit); uiCtx.lineTo(19 * cssUnit, -8.9 * cssUnit); uiCtx.stroke();
  var logoSize = portrait ? Math.min(viewWidth * 0.85, viewHeight * 0.46) * 0.228 : viewHeight * 0.17;
  uiCtx.transform(1, -0.035, -0.176, 1, 0, 0); /* skew(-10deg) rotate(-2deg) */
  font(logoSize, 900);
  var width = uiCtx.measureText("无尽").width, width2 = uiCtx.measureText("公路").width;
  uiCtx.lineJoin = "round";
  uiCtx.shadowColor = "rgba(0,20,50,.55)"; uiCtx.shadowBlur = 10; uiCtx.shadowOffsetY = 7;
  uiCtx.strokeStyle = "#23609b"; uiCtx.lineWidth = logoSize * 0.114;
  uiCtx.strokeText("无尽", -(width + width2) / 2, 0); uiCtx.strokeText("公路", -(width + width2) / 2 + width, 0);
  uiCtx.shadowBlur = 0; uiCtx.shadowOffsetY = 0;
  uiCtx.fillStyle = grad(0, -logoSize * 0.55, 0, logoSize * 0.55, [[0, "#ffffff"], [0.21, "#ffffff"], [0.49, "#e5f9ff"], [0.5, "#a6ddfe"], [0.77, "#ecfbff"], [1, "#ecfbff"]]);
  uiCtx.textAlign = "left"; uiCtx.textBaseline = "middle";
  uiCtx.fillText("无尽", -(width + width2) / 2, 0);
  uiCtx.fillStyle = grad(0, -logoSize * 0.55, 0, logoSize * 0.55, [[0, "#fffba4"], [0.15, "#fffba4"], [0.46, "#ffdc39"], [0.47, "#ffac11"], [0.83, "#ff6800"], [1, "#ff6800"]]);
  uiCtx.strokeStyle = "#973700"; uiCtx.lineWidth = logoSize * 0.057;
  uiCtx.strokeText("公路", -(width + width2) / 2 + width, 0);
  uiCtx.fillText("公路", -(width + width2) / 2 + width, 0);
  uiCtx.restore();
  /* 行动区 */
  var deck = feedHome ? Math.min(feedAvailW() * 0.92, homeBandH * 0.62) : Math.min(viewWidth * 0.85, viewHeight * 0.46);
  var playW = portrait ? deck : Math.min(viewWidth * 0.44, 62 * cssUnit), playH = portrait ? deck * 0.17 : 10.5 * cssUnit;
  var playX = homeCenterX - playW / 2, playY = feedHome ? homeBandTop + homeBandH * 0.47 : portrait ? viewHeight * 0.605 : viewHeight * 0.62;
  var tileGap = portrait ? deck * 0.033 : 2.2 * cssUnit, tileH = portrait ? deck * 0.126 : 12.1 * cssUnit;
  if (portrait && !feedHome) {
    var actionH = playH + tileGap + tileH;
    for (var homeConstantValue = 0; homeConstantValue < avoid.length; homeConstantValue++) {
      var area = avoid[homeConstantValue];
      if (area.x >= viewWidth * 0.65 && area.y < playY + actionH && area.y + area.h > playY) {
        playW = Math.min(playW, area.x - playX - 6);
      }
    }
    playY = avoidAdjust({ x: playX, y: playY, w: playW, h: actionH }).y;
  }
  var mission = textOfId("homeLocation") + (textOfId("homeStars") ? " · " + textOfId("homeStars") : "");
  var tagW = Math.max(24 * cssUnit, mission.length * 2.2 * cssUnit);
  uiCtx.save(); uiCtx.translate(homeCenterX, playY - 1.6 * cssUnit);
  uiCtx.beginPath(); uiCtx.moveTo(-tagW / 2 + 8, -2.1 * cssUnit); uiCtx.lineTo(tagW / 2, -2.1 * cssUnit);
  uiCtx.lineTo(tagW / 2 - 8, 2.1 * cssUnit); uiCtx.lineTo(-tagW / 2, 2.1 * cssUnit); uiCtx.closePath();
  uiCtx.fillStyle = "#102c4a"; uiCtx.fill(); uiCtx.strokeStyle = "#56c8ee"; uiCtx.lineWidth = 1.2; uiCtx.stroke();
  text(mission, 0, 0, 2.15 * cssUnit, "#eaf6ff", "center", 900); uiCtx.restore();
  var play = { x: playX, y: playY, w: playW, h: playH };
  if (!portrait) play = avoidAdjust(play);
  drawButton(play, textOfId("startText") || "开始游戏", "go", {
    fontSize: portrait ? viewHeight * 0.036 : 4.37 * cssUnit, id: "play",
    onTap: function () { enterDetailThen(function () { clickId("play"); }); }
  });
  var tileY = playY + playH + tileGap;
  var tileW = portrait ? (playW - tileGap) / 2 : 13.4 * cssUnit;
  var tiles = [
    { id: "archives", img: elImgSrc(byId("homegun")), label: textOfId("resumeLabel") },
    { id: "growth", img: elImgSrc(byId("homerival")), label: (byId("growth") ? nodeText(parseHTML(byId("growth").innerHTML)[0] || { children: [] }) : "") || textOfId("growth") }
  ];
  tiles.forEach(function (tile, homeIndex) {
    var homeChosenValue = portrait ? playX + homeIndex * (tileW + tileGap)
      : viewWidth / 2 + (homeIndex === 0 ? -playW / 2 - tileW - 3 * cssUnit : playW / 2 + 3 * cssUnit);
    var homeChosenValue2 = portrait ? tileY : playY - 0.8 * cssUnit;
    var homeDataObject = { x: homeChosenValue, y: homeChosenValue2, w: tileW, h: tileH };
    if (!portrait) homeDataObject = avoidAdjust(homeDataObject);
    panel(homeDataObject.x, homeDataObject.y, homeDataObject.w, homeDataObject.h, 12, grad(homeDataObject.x, homeDataObject.y, homeDataObject.w, homeDataObject.h, [[0, "#1d4a73"], [1, "#0e2a47"]], true), homeIndex ? "#56c8ee" : "#4a7396");
    drawImgContain(tile.img, homeDataObject.x + homeDataObject.w * 0.04, homeDataObject.y - homeDataObject.h * 0.14, homeDataObject.w * 0.5, homeDataObject.h * 1.28);
    text(tile.label, homeDataObject.x + homeDataObject.w * 0.72, homeDataObject.y + homeDataObject.h / 2, fitSize(tile.label, homeDataObject.w * 0.52, 2.7 * cssUnit, 900), "#fff", "center", 900);
    registerHit(homeDataObject, function () {
      if (scene === "feed") enterDetailThen(function () { clickId(tile.id); });
      else clickId(tile.id);
    }, tile.label);
  });
  var helpY = portrait ? tileY + tileH + deck * 0.045 : viewHeight - Math.max(safe.bottom + 10, 3.2 * cssUnit);
  font(2.15 * cssUnit, 800);
  glyph("drag", homeCenterX - uiCtx.measureText(textOfId("tutorial")).width / 2 - 1.2 * cssUnit, helpY, 2.6 * cssUnit, palette.gold);
  textShadow(textOfId("tutorial"), homeCenterX + 1.5 * cssUnit, helpY, 2.15 * cssUnit, "#eaf6ff", "center", 800);
  if (portrait) {
    if (feedHome) {
      var leaderY = helpY + deck * 0.05;
      drawLeaderPanel(safe.left + 6, leaderY, feedAvailW() - 12, viewHeight - safe.bottom - leaderY - 6);
    } else {
      var homeProduct = viewWidth * 0.94;
      drawLeaderPanel((viewWidth - homeProduct) / 2, helpY + deck * 0.077, homeProduct, deck * 0.502);
    }
    return;
  }
  var panelRight = viewWidth - Math.max(safe.right + 10, 3 * cssUnit);
  var actionRight = (viewWidth + playW) / 2 + tileW + 5 * cssUnit;
  var sideWidth = Math.min(viewWidth * 0.31, 450, panelRight - actionRight);
  if (sideWidth >= 27 * cssUnit) {
    drawLeaderPanel(panelRight - sideWidth, Math.max(safe.top + 12 * cssUnit, viewHeight * 0.14), sideWidth, viewHeight * 0.68);
  } else {
    var panelTop = playY + Math.max(playH, tileH) + 2 * cssUnit;
    var panelWidth = Math.min(viewWidth * 0.31, 450);
    drawLeaderPanel(panelRight - panelWidth, panelTop, panelWidth, viewHeight - safe.bottom - panelTop - 2 * cssUnit);
  }
}
function drawLeaderPanel(leaderPanel, leaderPanel2, leaderPanel3, leaderPanel4) {
  if (leaderPanel4 < 12 * cssUnit) return;
  panel(leaderPanel, leaderPanel2, leaderPanel3, leaderPanel4, 14, "rgba(7,28,51,.94)", "#739fbc");
  uiCtx.save(); roundRectPath(leaderPanel, leaderPanel2, leaderPanel3, leaderPanel4, 14); (window.__erClip || function (leaderPanel) { try { leaderPanel.clip(); } catch (leaderPanelEntry) {} })(uiCtx);
  uiCtx.strokeStyle = "rgba(90,140,190,.055)"; uiCtx.lineWidth = 6;
  for (var leaderPanelDifference = leaderPanel - leaderPanel4; leaderPanelDifference < leaderPanel + leaderPanel3; leaderPanelDifference += 22) {
    uiCtx.beginPath(); uiCtx.moveTo(leaderPanelDifference, leaderPanel2 + leaderPanel4); uiCtx.lineTo(leaderPanelDifference + leaderPanel4 * 0.55, leaderPanel2); uiCtx.stroke();
  }
  uiCtx.fillStyle = "#efc066"; uiCtx.fillRect(leaderPanel, leaderPanel2, leaderPanel3, 2);
  uiCtx.fillStyle = "#112e4d"; uiCtx.fillRect(leaderPanel, leaderPanel2, leaderPanel3, 5.2 * cssUnit);
  uiCtx.restore();
  var head = byId("leaderboard");
  var rankHead = head && head.querySelector ? head.querySelector(".rankHead") : null;
  var title = rankHead ? (rankHead.querySelector("b") || {}).textContent || "" : "";
  var badge = rankHead ? (rankHead.querySelector("em") || {}).textContent || "" : "";
  text("🏆", leaderPanel + 3.2 * cssUnit, leaderPanel2 + 2.7 * cssUnit, 3.4 * cssUnit, palette.gold, "center", 900);
  text(title.trim(), leaderPanel + 6 * cssUnit, leaderPanel2 + 2.7 * cssUnit, 2.9 * cssUnit, "#fff", "left", 900);
  if (badge.trim()) {
    font(1.9 * cssUnit, 900); var leaderPanelTotal = uiCtx.measureText(badge.trim()).width + 3 * cssUnit;
    text(badge.trim(), leaderPanel + leaderPanel3 - leaderPanelTotal / 2 - 2 * cssUnit, leaderPanel2 + 2.7 * cssUnit, 1.9 * cssUnit, "#ffe196", "center", 900);
  }
  uiCtx.strokeStyle = "#33587c"; uiCtx.beginPath(); uiCtx.moveTo(leaderPanel + 2 * cssUnit, leaderPanel2 + 5.2 * cssUnit); uiCtx.lineTo(leaderPanel + leaderPanel3 - 2 * cssUnit, leaderPanel2 + 5.2 * cssUnit); uiCtx.stroke();
  var leadersHTML = byId("leaders") ? byId("leaders").innerHTML : "";
  var rows = parseHTML(leadersHTML).filter(function (leaderPanelItem) { return hasCls(leaderPanelItem, "topRow"); });
  var footH = 4.4 * cssUnit, listY = leaderPanel2 + 5.6 * cssUnit, listH = leaderPanel4 - 5.6 * cssUnit - footH;
  if (rows.length && !shown("boardNote")) {
    var cols = leaderPanel3 > 52 * cssUnit ? 2 : 1, perCol = Math.ceil(rows.length / cols);
    var rowH = Math.min(4.6 * cssUnit, listH / perCol);
    rows.forEach(function (localValue, leaderPanelIndex) {
      var leaderPanelTotal = leaderPanel + Math.floor(leaderPanelIndex / perCol) * (leaderPanel3 / cols), leaderPanelTotal2 = listY + (leaderPanelIndex % perCol) * rowH;
      var rank = localValue.children.filter(function (child) { return child.tag === "i"; })[0];
      var name = localValue.children.filter(function (child) { return child.tag === "b"; })[0];
      var score = localValue.children.filter(function (child) { return child.tag === "strong"; })[0];
      var leaderPanelChosenValue = rank ? nodeText(rank).trim() : String(leaderPanelIndex + 1);
      var medal = leaderPanelChosenValue === "1" ? "#ffcf4a" : leaderPanelChosenValue === "2" ? "#d7e6f5" : leaderPanelChosenValue === "3" ? "#e8a06a" : "";
      if (medal) panel(leaderPanelTotal + 1.6 * cssUnit, leaderPanelTotal2 + rowH * 0.14, 3.4 * cssUnit, rowH * 0.72, 5, medal);
      text(leaderPanelChosenValue, leaderPanelTotal + 3.3 * cssUnit, leaderPanelTotal2 + rowH / 2, 2.1 * cssUnit, medal ? "#132033" : "#9fc3e8", "center", 900, true);
      text(maskName(name ? nodeText(name) : ""), leaderPanelTotal + 5.8 * cssUnit, leaderPanelTotal2 + rowH / 2, 2.05 * cssUnit, "#eaf6ff", "left", 800);
      var scCol = leaderPanelChosenValue === "1" ? "#ffce38" : leaderPanelChosenValue === "2" ? "#eaf6ff" : leaderPanelChosenValue === "3" ? "#ff9a5c" : "#b9d6f2";
      text(score ? nodeText(score).trim() : "", leaderPanelTotal + leaderPanel3 / cols - 2 * cssUnit, leaderPanelTotal2 + rowH / 2, 2.05 * cssUnit, scCol, "right", 900, true);
    });
  } else {
    text(textOfId("rankStatus"), leaderPanel + leaderPanel3 / 2, leaderPanel2 + leaderPanel4 / 2 - 1.6 * cssUnit, 2.6 * cssUnit, "#ffe259", "center", 900);
    if (textOfId("rankHint")) text(textOfId("rankHint"), leaderPanel + leaderPanel3 / 2, leaderPanel2 + leaderPanel4 / 2 + 2.2 * cssUnit, 2 * cssUnit, palette.dim, "center", 700);
  }
  var foot = head && head.querySelector ? head.querySelector(".rankFoot") : null;
  var footTxt = foot ? (foot.textContent || "").trim() : "";
  uiCtx.fillStyle = "#102a45"; uiCtx.fillRect(leaderPanel + 1, leaderPanel2 + leaderPanel4 - footH, leaderPanel3 - 2, footH - 1);
  text(footTxt, leaderPanel + leaderPanel3 / 2 - 1.2 * cssUnit, leaderPanel2 + leaderPanel4 - footH / 2 + 0.1 * cssUnit, fitSize(footTxt, leaderPanel3 - 8 * cssUnit, 2.15 * cssUnit, 900), "#b4d2ea", "center", 900);
  glyph("angle", leaderPanel + leaderPanel3 - 4.4 * cssUnit, leaderPanel2 + leaderPanel4 - footH / 2 + 0.1 * cssUnit, 2.2 * cssUnit, palette.gold);
  registerHit({ x: leaderPanel, y: leaderPanel2, w: leaderPanel3, h: leaderPanel4 }, function () {
    if (scene === "feed") enterDetailThen(function () { clickId("leaderboard"); });
    else clickId("leaderboard");
  }, title.trim());
}

/* ---------- 战斗 HUD ---------- */
function scaleXOf(scaleXOf2) {
  var element = byId(scaleXOf2); if (!element || !element.style) return 0;
  var matchResult = String(element.style.transform || "").match(/scaleX\(([\d.]+)\)/);
  return matchResult ? clamp(+matchResult[1], 0, 1) : 0;
}
function drawHUD() {
  var hudComputedValue = Math.max(safe.top + 6, 2.65 * cssUnit);
  /* Feed 宿主框架（搜索栏/右侧互动列/底部作者区）占位：HUD 只在安全带内纵向排队，
   * 右侧预留互动列宽，面板居中于可用宽，避免与框架及彼此重叠。web/detail 不受影响。 */
  var feedHud = scene === "feed" && viewHeight > viewWidth;
  var hudRightInset = feedHud ? Math.max(safe.right, viewWidth * 0.17) : safe.right;
  var hudAvailW = viewWidth - safe.left - hudRightInset - 12;
  var hudCenterX = function (width) { return safe.left + 6 + Math.max(0, (hudAvailW - width) / 2); };
  drawTools(true);
  /* 左上状态 */
  var hudComputedValue2 = Math.max(safe.left + 6, 3 * cssUnit), hudComputedValue3 = Math.min(viewWidth * 0.34, 30 * cssUnit), hudProduct = 6.5 * cssUnit;
  panel(hudComputedValue2, hudComputedValue, hudComputedValue3, hudProduct, 10, "rgba(8,27,59,.88)", "#33587c");
  drawImgContain(elImgSrc(byId("crewArt")) || spriteSrc("pilot0"), hudComputedValue2 + 2, hudComputedValue + 2, hudProduct * 0.92, hudProduct - 4);
  var scaleXOfResult = scaleXOf("lifeBar");
  var hudTotal = hudComputedValue2 + hudProduct * 1.02, hudDifference = hudComputedValue3 - hudProduct * 1.25;
  uiCtx.save(); uiCtx.translate(hudTotal, hudComputedValue + 1.5 * cssUnit); uiCtx.transform(1, 0, -0.23, 1, 0, 0);
  panel(0, 0, hudDifference, 1.9 * cssUnit, 4, "#0a1c33");
  panel(0, 0, hudDifference * scaleXOf("hpTrail"), 1.9 * cssUnit, 4, "#ff8a7a");
  panel(0, 0, hudDifference * scaleXOfResult, 1.9 * cssUnit, 4, scaleXOfResult <= 0.3 ? "#ff5a4a" : scaleXOfResult <= 0.6 ? "#ffb84a" : "#4ae08a");
  uiCtx.restore();
  text(textOfId("lifeNumber"), hudTotal + hudDifference / 2, hudComputedValue + 2.45 * cssUnit, 1.85 * cssUnit, "#fff", "center", 900, true);
  if (textOfId("lifeChange")) text(textOfId("lifeChange"), hudComputedValue2 + hudProduct * 0.5, hudComputedValue - 1.2 * cssUnit, 2.2 * cssUnit, "#ff8a7a", "center", 900);
  glyph("shield", hudTotal + 1.1 * cssUnit, hudComputedValue + 5.1 * cssUnit, 2.2 * cssUnit, "#7fd8ff");
  var shieldBar = byId("shieldBar");
  var cells = shieldBar && shieldBar.children ? shieldBar.children.length : 6;
  for (var hudNumericValue = 0; hudNumericValue < cells; hudNumericValue++) {
    var hudFallbackValue = shieldBar && shieldBar.children[hudNumericValue] && shieldBar.children[hudNumericValue].classList &&
      shieldBar.children[hudNumericValue].classList.contains("on");
    uiCtx.save(); uiCtx.translate(hudTotal + 2.6 * cssUnit + hudNumericValue * (hudDifference * 0.11), hudComputedValue + 4.35 * cssUnit); uiCtx.transform(1, 0, -0.21, 1, 0, 0);
    panel(0, 0, hudDifference * 0.085, 1.5 * cssUnit, 3, hudFallbackValue ? "#56c8ee" : "#1c3552"); uiCtx.restore();
  }
  if (textOfId("men")) text(textOfId("men"), hudComputedValue2 + hudComputedValue3 - 1.2 * cssUnit, hudComputedValue + 5.1 * cssUnit, 1.8 * cssUnit, "#b9d6f2", "right", 900);
  if (shown("troopRank") && textOfId("troopRank"))
    textShadow(textOfId("troopRank"), hudComputedValue2 + hudComputedValue3 / 2, hudComputedValue + hudProduct + 2 * cssUnit, 1.9 * cssUnit, "#ffe259", "center", 900);
  /* 中上目标 */
  var portrait = viewHeight > viewWidth;
  var hudChosenValue3 = portrait ? Math.min(viewWidth * 0.8, 54 * cssUnit, feedHud ? hudAvailW : viewWidth) : Math.min(viewWidth * 0.52, 46 * cssUnit);
  var hudRatio = feedHud ? hudCenterX(hudChosenValue3) : (viewWidth - hudChosenValue3) / 2,
    hudChosenValue4 = feedHud ? hudComputedValue + 12.6 * cssUnit
      : portrait ? Math.max(safe.top + 68, viewHeight * 0.0947) : Math.max(safe.top + 4, 2.21 * cssUnit);
  var hudStackBottom = hudChosenValue4 + Math.max(7.6, shown("job") ? 14 : 0,
    shown("boss") ? (shown("job") ? 20.6 : 14.4) : 0) * cssUnit;
  anglePath(hudRatio, hudChosenValue4, hudChosenValue3, 7.6 * cssUnit, 11);
  uiCtx.fillStyle = grad(hudRatio, hudChosenValue4, hudChosenValue3, 7.6 * cssUnit, [[0, "rgba(16,44,74,.93)"], [1, "rgba(7,25,50,.93)"]], true); uiCtx.fill();
  text(textOfId("where"), hudRatio + 2.2 * cssUnit, hudChosenValue4 + 2.1 * cssUnit, 2.26 * cssUnit, "#fff", "left", 900, true);
  text(textOfId("zoneName"), hudRatio + hudChosenValue3 / 2, hudChosenValue4 + 2.1 * cssUnit, 2.26 * cssUnit, "#ffe259", "center", 900);
  text(textOfId("doors"), hudRatio + hudChosenValue3 - 2.2 * cssUnit, hudChosenValue4 + 2.1 * cssUnit, 2.1 * cssUnit, "#9fc3e8", "right", 900);
  uiCtx.strokeStyle = "#33587c"; uiCtx.beginPath(); uiCtx.moveTo(hudRatio + 2 * cssUnit, hudChosenValue4 + 3.9 * cssUnit); uiCtx.lineTo(hudRatio + hudChosenValue3 - 2 * cssUnit, hudChosenValue4 + 3.9 * cssUnit); uiCtx.stroke();
  ["flankLeft", "bounty", "flankRight"].forEach(function (hudItem, hudIndex) {
    var element = byId(hudItem); if (!element) return;
    var hudChosenValue = element.querySelector ? element.querySelector("b") : null;
    var hudChosenValue2 = element.querySelector ? element.querySelector("i") : null;
    var hudTotal = hudRatio + hudChosenValue3 * (hudIndex === 0 ? 0.18 : hudIndex === 1 ? 0.5 : 0.82);
    text(hudChosenValue ? hudChosenValue.textContent.trim() : "", hudTotal, hudChosenValue4 + 5.15 * cssUnit, 1.85 * cssUnit, hudIndex === 1 ? "#ffe259" : "#cce7ff", "center", 900);
    text(hudChosenValue2 ? hudChosenValue2.textContent.trim() : "", hudTotal, hudChosenValue4 + 6.85 * cssUnit, 1.6 * cssUnit, "#8fb3d9", "center", 800);
  });
  /* 分数 */
  var score = textOfId("score");
  font(2.6 * cssUnit, 900, true);
  var hudTotal2 = uiCtx.measureText(score).width + 9 * cssUnit;
  var hudDifference2 = feedHud ? viewWidth - hudRightInset - 6 - hudTotal2
    : viewWidth - 17.21 * cssUnit - hudTotal2;
  if (!portrait && hudDifference2 < hudRatio + hudChosenValue3 + cssUnit) hudDifference2 = hudRatio + hudChosenValue3 + cssUnit;
  var scoreY = hudComputedValue + (feedHud ? 7.2 : 0.9) * cssUnit;
  anglePath(hudDifference2, scoreY, hudTotal2, 4.8 * cssUnit, 10);
  uiCtx.fillStyle = "rgba(8,27,59,.88)"; uiCtx.fill();
  star(hudDifference2 + 2.6 * cssUnit, scoreY + 2.4 * cssUnit, 1.5 * cssUnit, palette.gold);
  text(score, hudDifference2 + 4.8 * cssUnit, scoreY + 2.4 * cssUnit, 2.6 * cssUnit, "#fff", "left", 900, true);
  /* 任务条 job */
  if (shown("job")) {
    var hudComputedValue4 = Math.min(viewWidth * 0.92, 64 * cssUnit, feedHud ? hudAvailW : viewWidth),
      hudRatio2 = feedHud ? hudCenterX(hudComputedValue4) : (viewWidth - hudComputedValue4) / 2, hudTotal3 = hudChosenValue4 + 8.6 * cssUnit;
    panel(hudRatio2, hudTotal3, hudComputedValue4, 5.4 * cssUnit, 8, "rgba(6,25,41,.93)", "#33587c");
    text(textOfId("jobTitle"), hudRatio2 + 2 * cssUnit, hudTotal3 + 1.9 * cssUnit, 2 * cssUnit, "#ffdc51", "left", 900);
    text(textOfId("jobGoal"), hudRatio2 + hudComputedValue4 - 2 * cssUnit, hudTotal3 + 1.9 * cssUnit, fitSize(textOfId("jobGoal"), hudComputedValue4 * 0.55, 1.9 * cssUnit, 800), "#eaf6ff", "right", 800);
    panel(hudRatio2 + 2 * cssUnit, hudTotal3 + 3.9 * cssUnit, hudComputedValue4 - 4 * cssUnit, 0.85 * cssUnit, 4, "#0a1c33");
    panel(hudRatio2 + 2 * cssUnit, hudTotal3 + 3.9 * cssUnit, (hudComputedValue4 - 4 * cssUnit) * scaleXOf("jobBar"), 0.85 * cssUnit, 4, "#ffdc51");
  }
  /* Boss 条 */
  if (shown("boss")) {
    var hudComputedValue5 = Math.min(viewWidth * 0.72, 58 * cssUnit, feedHud ? hudAvailW : viewWidth),
      hudRatio3 = feedHud ? hudCenterX(hudComputedValue5) : (viewWidth - hudComputedValue5) / 2, hudTotal4 = hudChosenValue4 + (shown("job") ? 15 : 8.8) * cssUnit;
    anglePath(hudRatio3, hudTotal4, hudComputedValue5, 5.6 * cssUnit, 11);
    uiCtx.fillStyle = "rgba(45,17,37,.92)"; uiCtx.fill();
    drawImgContain(elImgSrc(byId("bossArt")), hudRatio3 + 1 * cssUnit, hudTotal4 + 0.4 * cssUnit, 5 * cssUnit, 4.8 * cssUnit);
    text(textOfId("bossName"), hudRatio3 + 7 * cssUnit, hudTotal4 + 1.7 * cssUnit, fitSize(textOfId("bossName"), hudComputedValue5 - 16 * cssUnit, 2.09 * cssUnit, 900), "#ffecce", "left", 900);
    text(textOfId("remaining"), hudRatio3 + hudComputedValue5 - 2 * cssUnit, hudTotal4 + 1.7 * cssUnit, 2 * cssUnit, "#ffb3a8", "right", 900, true);
    panel(hudRatio3 + 7 * cssUnit, hudTotal4 + 3.6 * cssUnit, hudComputedValue5 - 9 * cssUnit, 1.15 * cssUnit, 5, "#2a0f1e");
    panel(hudRatio3 + 7 * cssUnit, hudTotal4 + 3.6 * cssUnit, (hudComputedValue5 - 9 * cssUnit) * scaleXOf("bossHP"), 1.15 * cssUnit, 5, "#ff5a7a");
  }
  /* 连击 */
  if (shown("combo") && textOfId("chain")) {
    var hudComputedValue6 = Math.max(safe.left + 6, 3.07 * cssUnit),
      hudTotal5 = feedHud ? hudStackBottom + 13 * cssUnit : (portrait ? viewHeight * 0.1462 : 13.84 * cssUnit) + safe.top;
    uiCtx.save(); uiCtx.translate(hudComputedValue6, hudTotal5); uiCtx.transform(1, 0, -0.12, 1, 0, 0);
    textShadow(textOfId("chain"), 0, 0, 4.4 * cssUnit, "#ffe259", "left", 900);
    font(4.4 * cssUnit, 900, true);
    var width = uiCtx.measureText(textOfId("chain")).width;
    var comboLabel = isZh() ? "连击" : "Combo";
    textShadow(comboLabel, width + 0.8 * cssUnit, 0.4 * cssUnit, 2.2 * cssUnit, "#fff", "left", 900);
    font(2.2 * cssUnit, 900);
    textShadow(textOfId("multi"), width + 1.6 * cssUnit + uiCtx.measureText(comboLabel).width, 0.4 * cssUnit, 2.6 * cssUnit, "#7ef0c9", "left", 900);
    panel(0, 3.1 * cssUnit, 13 * cssUnit, 0.95 * cssUnit, 4, "rgba(8,27,59,.85)");
    panel(0, 3.1 * cssUnit, 13 * cssUnit * scaleXOf("comboBar"), 0.95 * cssUnit, 4, palette.gold);
    uiCtx.restore();
  }
  /* 战场信息 fieldStats / chase */
  if (textOfId("fieldStats")) {
    var fsTxt = textOfId("fieldStats").replace(/\s+/g, " ");
    font(1.85 * cssUnit, 800);
    var hudComputedValue7 = Math.min(viewWidth * 0.77, uiCtx.measureText(fsTxt).width + 4 * cssUnit, feedHud ? hudAvailW : viewWidth);
    var hudDifference3 = feedHud ? hudCenterX(hudComputedValue7)
        : viewWidth - Math.max(safe.right + 6, 3.2 * cssUnit) - hudComputedValue7,
      hudComputedValue8 = feedHud ? hudStackBottom + 0.8 * cssUnit : Math.max(safe.top + 10 * cssUnit, 13 * cssUnit);
    anglePath(hudDifference3, hudComputedValue8, hudComputedValue7, 4.4 * cssUnit, 8); uiCtx.fillStyle = "rgba(6,28,52,.86)"; uiCtx.fill();
    text(fsTxt, hudDifference3 + hudComputedValue7 / 2, hudComputedValue8 + 2.2 * cssUnit, fitSize(fsTxt, hudComputedValue7 - 3 * cssUnit, 1.85 * cssUnit, 800), "#ecf7ff", "center", 800);
  }
  if (shown("chase") && textOfId("chase")) {
    var chTxt = textOfId("chase").replace(/\s+/g, " ");
    font(1.95 * cssUnit, 850);
    var chw2 = Math.min(uiCtx.measureText(chTxt).width + 4 * cssUnit, feedHud ? hudAvailW : viewWidth);
    var hudDifference4 = feedHud ? hudCenterX(Math.min(chw2, hudAvailW))
        : viewWidth - Math.max(safe.right + 8, 3.2 * cssUnit) - chw2,
      hudTotal6 = feedHud ? hudStackBottom + 6 * cssUnit : 19 * cssUnit + safe.top;
    panel(hudDifference4, hudTotal6, chw2, 4.6 * cssUnit, 6, "rgba(6,25,50,.92)", "#56dfff");
    text(chTxt, hudDifference4 + chw2 / 2, hudTotal6 + 2.3 * cssUnit, fitSize(chTxt, chw2 - 3 * cssUnit, 1.95 * cssUnit, 850), "#94f0ff", "center", 850);
  }
  /* 左下武器 + 装备带 */
  var rigY = viewHeight - Math.max(safe.bottom + 8, 2.88 * cssUnit) - (viewHeight > viewWidth ? 18.2 * cssUnit : 8.5 * cssUnit);
  var rigX = Math.max(safe.left + 6, 3 * cssUnit);
  if (shown("insight") && textOfId("insight")) {
    var replaceResult = textOfId("insight").replace(/\s+/g, " ");
    font(1.8 * cssUnit, 800);
    var hudComputedValue9 = Math.min(viewWidth * 0.8, uiCtx.measureText(replaceResult).width + 4 * cssUnit, feedHud ? hudAvailW : viewWidth);
    panel(rigX, rigY - 5.6 * cssUnit, hudComputedValue9, 4.6 * cssUnit, 8, "rgba(6,25,50,.9)", "#33587c");
    text(replaceResult, rigX + 2 * cssUnit, rigY - 3.3 * cssUnit, fitSize(replaceResult, hudComputedValue9 - 3 * cssUnit, 1.8 * cssUnit, 800), "#eaf6ff", "left", 800);
  }
  var gunW = Math.min(viewWidth * 0.42, 34 * cssUnit);
  anglePath(rigX, rigY, gunW, 8.5 * cssUnit, 11);
  uiCtx.fillStyle = grad(rigX, rigY, gunW, 8.5 * cssUnit, [[0, "rgba(36,101,146,.96)"], [0.68, "rgba(7,27,55,.95)"]], true); uiCtx.fill();
  uiCtx.fillStyle = "#76eaff"; uiCtx.fillRect(rigX + 12, rigY, gunW - 24, 3);
  drawImgContain(elImgSrc(byId("gunArt")), rigX + 0.6 * cssUnit, rigY + 0.8 * cssUnit, 11 * cssUnit, 6.9 * cssUnit);
  if (shown("gunLv") && textOfId("gunLv"))
    text(textOfId("gunLv"), rigX + 2 * cssUnit, rigY + 1.8 * cssUnit, 1.9 * cssUnit, "#ffe259", "left", 900);
  text(textOfId("gun"), rigX + 12.4 * cssUnit, rigY + 2.9 * cssUnit, fitSize(textOfId("gun"), gunW - 13.4 * cssUnit, 2.5 * cssUnit, 900), "#fff", "left", 900);
  glyph("stock", rigX + 13.4 * cssUnit, rigY + 6.1 * cssUnit, 2.1 * cssUnit, "#9fc3e8");
  text(textOfId("rounds") + " " + textOfId("bullets"), rigX + 15 * cssUnit, rigY + 6.1 * cssUnit,
    fitSize(textOfId("rounds") + " " + textOfId("bullets"), gunW - 16 * cssUnit, 1.95 * cssUnit, 800), "#b9d6f2", "left", 800);
  var gearIds = ["troop", "ammo", "side", "suit", "pet"];
  var hudChosenValue5 = portrait ? rigX : rigX + gunW + 0.8 * cssUnit;
  var gearY = portrait ? rigY + 9.1 * cssUnit : rigY;
  if (portrait) { /* 竖屏装备带在武器下方，整体上移 */ }
  gearIds.forEach(function (gearId) {
    if (!shown("gear-" + gearId)) return;
    var hudChosenValue = portrait ? viewWidth * 0.1333 : 9.2 * cssUnit;
    var hudChosenValue2 = portrait ? hudChosenValue * 0.92 : 8.5 * cssUnit;
    if (!portrait && hudChosenValue5 + hudChosenValue > viewWidth - 16 * cssUnit) return;
    panel(hudChosenValue5, gearY, hudChosenValue, hudChosenValue2, 9, "rgba(13,39,69,.92)", "#33587c");
    drawImgContain(elImgSrc(byId("gear-art-" + gearId)), hudChosenValue5 + hudChosenValue * 0.12, gearY + 0.4 * cssUnit, hudChosenValue * 0.76, hudChosenValue2 * 0.58);
    text(textOfId("gear-title-" + gearId), hudChosenValue5 + hudChosenValue / 2, gearY + hudChosenValue2 - 1.5 * cssUnit, fitSize(textOfId("gear-title-" + gearId), hudChosenValue - 6, 1.7 * cssUnit, 800), "#eaf6ff", "center", 800);
    if (shown("gear-rank-" + gearId) && textOfId("gear-rank-" + gearId))
      text(textOfId("gear-rank-" + gearId), hudChosenValue5 + hudChosenValue - 1.4 * cssUnit, gearY + 1.6 * cssUnit, 1.8 * cssUnit, "#ffe259", "center", 900);
    hudChosenValue5 += hudChosenValue + 0.6 * cssUnit;
  });
  /* 专精 pathDock / railDock */
  if (shown("pathDock") && textOfId("pathDock")) {
    var replaceResult2 = textOfId("pathDock").replace(/\s+/g, " ");
    font(1.85 * cssUnit, 850);
    var hudComputedValue10 = Math.min(viewWidth * 0.7, uiCtx.measureText(replaceResult2).width + 4 * cssUnit, feedHud ? hudAvailW : viewWidth);
    panel(rigX, rigY - 11.4 * cssUnit, hudComputedValue10, 4.6 * cssUnit, 8, "rgba(6,25,50,.9)", "#33587c");
    text(replaceResult2, rigX + 2 * cssUnit, rigY - 9.1 * cssUnit, fitSize(replaceResult2, hudComputedValue10 - 3 * cssUnit, 1.85 * cssUnit, 850), "#ffe2a8", "left", 850);
  }
  if (shown("railDock") && (textOfId("specTitle") || textOfId("tacticText"))) {
    var hudComputedValue11 = Math.min(viewWidth * 0.78, 54 * cssUnit, feedHud ? hudAvailW : viewWidth),
      hudRatio4 = feedHud ? hudCenterX(hudComputedValue11) : (viewWidth - hudComputedValue11) / 2,
      hudDifference5 = feedHud ? rigY - 20 * cssUnit : viewHeight - Math.max(safe.bottom + 8, 1.7 * cssUnit) - 8.6 * cssUnit;
    panel(hudRatio4, hudDifference5, hudComputedValue11, 8.6 * cssUnit, 10, "rgba(6,25,50,.93)", "#56c8ee");
    text(textOfId("specTitle"), hudRatio4 + hudComputedValue11 / 2, hudDifference5 + 2.4 * cssUnit, 2.2 * cssUnit, "#ffe259", "center", 900);
    para(textOfId("tacticText"), hudRatio4 + 2 * cssUnit, hudDifference5 + 4.2 * cssUnit, hudComputedValue11 - 4 * cssUnit, 1.9 * cssUnit, "#eaf6ff", 2.6 * cssUnit, "center", 800);
  }
  /* 提示 hint */
  if (shown("hint") && textOfId("hintCopy")) {
    var hintTxt = textOfId("hintCopy") + (textOfId("hintClock") ? "  " + textOfId("hintClock") : "");
    font(2.24 * cssUnit, 850);
    var hudComputedValue12 = Math.min(viewWidth * 0.94, uiCtx.measureText(hintTxt).width + 7 * cssUnit, feedHud ? hudAvailW : viewWidth);
    var hudRatio5 = feedHud ? hudCenterX(hudComputedValue12) : (viewWidth - hudComputedValue12) / 2, hudDifference6 = viewHeight - Math.max(safe.bottom + 10, viewHeight * 0.132) - 5.6 * cssUnit;
    anglePath(hudRatio5, hudDifference6, hudComputedValue12, 5.6 * cssUnit, 10); uiCtx.fillStyle = "rgba(5,25,54,.88)"; uiCtx.fill();
    uiCtx.fillStyle = "#ffc629"; uiCtx.fillRect(hudRatio5, hudDifference6 + 6, 4, 5.6 * cssUnit - 12);
    text(hintTxt, hudRatio5 + hudComputedValue12 / 2, hudDifference6 + 2.8 * cssUnit, fitSize(hintTxt, hudComputedValue12 - 4 * cssUnit, 2.24 * cssUnit, 850), "#fff", "center", 850);
  }
  /* 技能按钮 */
  var skillEl = byId("skill");
  var hudNumericValue2 = 0;
  if (skillEl && skillEl.style && skillEl.style.getPropertyValue)
    hudNumericValue2 = clamp(parseFloat(skillEl.style.getPropertyValue("--pct")) / 100 || 0, 0, 1);
  var hudProduct2 = (feedHud ? 5.2 : 6.5) * cssUnit;
  /* Feed 右侧互动列是整列避让区：火力支援贴其左侧、留在底部，绝不被 avoidAdjust 顶到头像列 */
  var hudDifference7 = viewWidth - (feedHud ? hudRightInset + 6 : Math.max(safe.right + 8, 4.05 * cssUnit)) - hudProduct2;
  var hudDifference8 = viewHeight - Math.max(safe.bottom + 8, viewHeight * 0.0522) - hudProduct2;
  var srect = feedHud ? { x: hudDifference7 - hudProduct2, y: hudDifference8 - hudProduct2, w: hudProduct2 * 2, h: hudProduct2 * 2 }
    : avoidAdjust({ x: hudDifference7 - hudProduct2, y: hudDifference8 - hudProduct2, w: hudProduct2 * 2, h: hudProduct2 * 2 });
  hudDifference7 = srect.x + hudProduct2; hudDifference8 = srect.y + hudProduct2;
  uiCtx.beginPath(); uiCtx.arc(hudDifference7, hudDifference8, hudProduct2, 0, 6.29);
  uiCtx.fillStyle = "rgba(13,36,66,.92)"; uiCtx.fill();
  uiCtx.beginPath(); uiCtx.arc(hudDifference7, hudDifference8, hudProduct2 - 3, -Math.PI / 2, -Math.PI / 2 + 6.283 * hudNumericValue2);
  uiCtx.strokeStyle = hudNumericValue2 >= 1 ? "#ffe259" : "#ffd343"; uiCtx.lineWidth = 5; uiCtx.stroke();
  uiCtx.beginPath(); uiCtx.arc(hudDifference7, hudDifference8, hudProduct2, 0, 6.29);
  uiCtx.strokeStyle = "#eefbff"; uiCtx.lineWidth = 3; uiCtx.stroke();
  glyph("wing", hudDifference7, hudDifference8 - 2.5 * cssUnit, 4.6 * cssUnit, hudNumericValue2 >= 1 ? "#ffe259" : "#9fc3e8");
  text(textOfId("streak"), hudDifference7, hudDifference8 + 1.5 * cssUnit, 2.5 * cssUnit, "#fff", "center", 900, true);
  text(textOfId("fireText"), hudDifference7, hudDifference8 + 4.3 * cssUnit, 2 * cssUnit, "#b9d6f2", "center", 900);
  registerHit(srect, function () { clickId("skill"); }, textOfId("fireText"));
}
/* 启动屏 */
function drawBoot() {
  uiCtx.fillStyle = grad(0, 0, viewWidth, viewHeight, [[0, "#102c4a"], [1, "#06162c"]]); uiCtx.fillRect(0, 0, viewWidth, viewHeight);
  text("ENDLESS ROAD", viewWidth / 2, viewHeight * 0.42, 3 * cssUnit, "#6fd8f2", "center", 900);
  text("无尽公路", viewWidth / 2, viewHeight * 0.42 + 8 * cssUnit, 9 * cssUnit, "#fff", "center", 900);
  var bootComputedValue = Math.min(viewWidth * 0.56, 40 * cssUnit), bootRatio = (viewWidth - bootComputedValue) / 2, bootTotal = viewHeight * 0.42 + 14 * cssUnit;
  panel(bootRatio, bootTotal, bootComputedValue, 1.1 * cssUnit, 5, "#1c3552");
  var bootRemainder = (performance.now() / 1400) % 1;
  panel(bootRatio, bootTotal, bootComputedValue * bootRemainder, 1.1 * cssUnit, 5, palette.gold);
}

/* ---------- 输入：命中与绘制同布局；Feed 仅单击 ---------- */
var downInfo = null;
function pointOf(pointOf2, active) {
  var kind = pointOf2.changedTouches ? "touch" : "pointer";
  if (active && active.kind !== kind) return null;
  var source = pointOf2;
  if (kind === "touch") {
    source = active ? Array.from(pointOf2.changedTouches).find(function (touch) {
      return touch.identifier === active.id;
    }) : pointOf2.changedTouches[0];
  }
  if (!source) return null;
  var pointOfChosenValue = kind === "touch" ? source.identifier : source.pointerId;
  if (active && active.id !== pointOfChosenValue) return null;
  return { x: source.clientX, y: source.clientY, kind: kind, id: pointOfChosenValue };
}
function hitAt(inputValue, inputValue2) {
  for (var difference = hits.length - 1; difference >= 0; difference--) {
    var localValue = hits[difference];
    if (inputValue >= localValue.x && inputValue <= localValue.x + localValue.w && inputValue2 >= localValue.y && inputValue2 <= localValue.y + localValue.h) {
      if (localValue.scroll && popupBodyRect &&
          (inputValue2 < popupBodyRect.y || inputValue2 > popupBodyRect.y + popupBodyRect.h)) continue;
      return localValue;
    }
  }
  return null;
}
function onDown(event) {
  if (downInfo) {
    if (downInfo.hit) { event.preventDefault(); event.stopPropagation(); }
    return;
  }
  if (event.isPrimary === false || typeof event.button === "number" && event.button !== 0) return;
  var pointOfResult = pointOf(event);
  if (!pointOfResult) return;
  var hitAtResult = hitAt(pointOfResult.x, pointOfResult.y);
  downInfo = { x: pointOfResult.x, y: pointOfResult.y, kind: pointOfResult.kind, id: pointOfResult.id, t: performance.now(), hit: hitAtResult, scroll0: scrollY, moved: false };
  if (hitAtResult) { pressed = hitAtResult.label; dirty = true; event.preventDefault(); event.stopPropagation(); }
  else if (shown("curtain")) { event.preventDefault(); event.stopPropagation(); }
  else if (scene === "feed") { event.preventDefault(); event.stopPropagation(); }
}
function onMove(event) {
  if (!downInfo) return;
  var pointOfResult = pointOf(event, downInfo);
  if (!pointOfResult) return;
  var dyPx = pointOfResult.y - downInfo.y;
  if (Math.abs(pointOfResult.x - downInfo.x) + Math.abs(dyPx) > 12) downInfo.moved = true;
  if (shown("curtain") && scrollMax > 0 && downInfo.moved) {
    scrollY = clamp(downInfo.scroll0 - dyPx, 0, scrollMax); dirty = true;
    event.preventDefault(); event.stopPropagation();
  } else if (downInfo.hit) { event.preventDefault(); event.stopPropagation(); }
}
function onUp(event) {
  if (!downInfo) return;
  var pointOfResult = pointOf(event, downInfo);
  if (!pointOfResult) return;
  var info = downInfo;
  clearPress();
  var difference = performance.now() - info.t;
  if (info.hit && !info.moved && difference < 800) {
    var hitAtResult = hitAt(pointOfResult.x, pointOfResult.y);
    if (hitAtResult === info.hit || (hitAtResult && hitAtResult.label === info.hit.label)) {
      event.preventDefault(); event.stopPropagation();
      try { info.hit.fn(pointOfResult.x, pointOfResult.y); } catch (error) {}
      dirty = true;
    }
  }
}
function clearPress() {
  downInfo = null; pressed = null; dirty = true;
}
["touchstart", "pointerdown"].forEach(function (item) {
  addEventListener(item, onDown, { capture: true, passive: false });
});
["touchmove", "pointermove"].forEach(function (item) {
  addEventListener(item, onMove, { capture: true, passive: false });
});
["touchend", "pointerup"].forEach(function (item) {
  addEventListener(item, onUp, { capture: true, passive: false });
});
["touchcancel", "pointercancel"].forEach(function (item) {
  addEventListener(item, function (inputValue) {
    if (downInfo && pointOf(inputValue, downInfo)) clearPress();
  }, { capture: true });
});
addEventListener("blur", clearPress);
addEventListener("wheel", function (event) {
  if (shown("curtain") && scrollMax > 0) {
    scrollY = clamp(scrollY + event.deltaY, 0, scrollMax); dirty = true; event.preventDefault();
  }
}, { passive: false });

/* ---------- 主循环：签名变化才重绘，保 60fps ---------- */
var lastSig = "";
function signature() {
  var parts = [scene, viewWidth, viewHeight, safe.top, safe.bottom, scrollY];
  if (shown("boot")) parts.push("boot", Math.floor(performance.now() / 120));
  else if (shown("curtain")) {
    parts.push("popup", byId("popup") ? byId("popup").className : "",
      textOfId("popupTitle"), textOfId("sub"),
      byId("body") ? (byId("body").innerHTML || "").length : 0,
      byId("body") ? (byId("body").textContent || "").slice(0, 400) : "",
      aliasPick, JSON.stringify(expanded), pressed || "");
    /* 榜单/结果异步填充：boardRows 与 runStanding 变化也要重绘 */
    parts.push(byId("boardRows") ? (byId("boardRows").textContent || "").length : 0,
      textOfId("runStanding"), textOfId("nameError"), textOfId("syncStatus"), textOfId("listening"));
  } else if (shown("match")) {
    parts.push("hud", textOfId("lifeNumber"), scaleXOf("lifeBar").toFixed(3), textOfId("men"),
      textOfId("where"), textOfId("zoneName"), textOfId("doors"), textOfId("score"), textOfId("chain"), textOfId("multi"),
      scaleXOf("comboBar").toFixed(2), textOfId("gun"), textOfId("rounds"), textOfId("bullets"),
      textOfId("bossName"), textOfId("remaining"), shown("boss"), shown("job"), textOfId("jobTitle"), textOfId("jobGoal"),
      scaleXOf("jobBar").toFixed(2), textOfId("streak"), textOfId("fieldStats"), textOfId("hintCopy"), textOfId("hintClock"),
      textOfId("insight"), textOfId("pathDock"), textOfId("specTitle"), textOfId("tacticText"), textOfId("chase"),
      textOfId("troopRank"), textOfId("lifeChange"), pressed || "");
    var element = byId("shieldBar");
    if (element && element.children) for (var signatureConstantValue = 0; signatureConstantValue < element.children.length; signatureConstantValue++)
      parts.push(element.children[signatureConstantValue].classList && element.children[signatureConstantValue].classList.contains("on") ? 1 : 0);
    ["troop", "ammo", "side", "suit", "pet"].forEach(function (signatureItem) {
      parts.push(shown("gear-" + signatureItem) ? textOfId("gear-title-" + signatureItem) + textOfId("gear-rank-" + signatureItem) : "");
    });
    var element2 = byId("skill");
    parts.push(element2 && element2.style && element2.style.getPropertyValue ? element2.style.getPropertyValue("--pct") : "");
  } else {
    parts.push("home", textOfId("callsign"), textOfId("stars"), textOfId("startText"), textOfId("homeLocation"),
      textOfId("rankStatus"), textOfId("rankHint"),
      byId("leaders") ? (byId("leaders").textContent || "").length : 0,
      pressed || "", Math.floor(performance.now() / 500));
  }
  return parts.join("|");
}
var lastUiDrawAt = 0;
function frame() {
  requestAnimationFrame(frame);
  /* 签名计算含大量DOM读, 与重绘同限10fps; dirty/按压立即响应不延迟 */
  var nowMs = performance.now();
  if (!dirty && !pressed && nowMs - lastUiDrawAt < 100) return;
  var signatureResult = signature();
  if (!dirty && signatureResult === lastSig) { lastUiDrawAt = nowMs; return; }
  /* HUD/主页重绘+全屏纹理上传是手机主线程大头: 限 10fps, 按压反馈不延迟 */
  if (!pressed && nowMs - lastUiDrawAt < 100) return;
  lastUiDrawAt = nowMs;
  dirty = false; lastSig = signatureResult;
  uiCtx.setTransform(uiDpr, 0, 0, uiDpr, 0, 0);
  uiCtx.clearRect(0, 0, viewWidth, viewHeight);
  hits = []; popupBodyRect = null;
  try {
    if (shown("boot")) drawBoot();
    else if (shown("curtain")) { try { uiCtx.filter = "blur(7px)"; } catch (frameEntry) {} drawHomeBackdropOnly(); try { uiCtx.filter = "none"; } catch (frameEntry) {} drawPopup(); }
    else if (shown("match")) { drawVignette(); drawHUD(); }
    else drawHome();
  } catch (frameEntry) { /* 单帧异常不拖垮主循环 */ }
  window.__ER_UI_SEQ = (window.__ER_UI_SEQ || 0) + 1; /* douyin: overlay texture dirty */
}
function drawVignette() {
  var createRadialGradientResult = uiCtx.createRadialGradient(viewWidth / 2, viewHeight * 0.42, Math.min(viewWidth, viewHeight) * 0.32, viewWidth / 2, viewHeight * 0.42, Math.max(viewWidth, viewHeight) * 0.72);
  createRadialGradientResult.addColorStop(0, "rgba(9,35,88,0)"); createRadialGradientResult.addColorStop(0.82, "rgba(0,19,50,.18)"); createRadialGradientResult.addColorStop(1, "rgba(4,22,44,.42)");
  uiCtx.fillStyle = createRadialGradientResult; uiCtx.fillRect(0, 0, viewWidth, viewHeight);
}
function drawHomeBackdropOnly() {
  if (shown("match")) { drawVignette(); drawHUD(); }
  else drawHome();
  hits = [];   /* 弹窗打开时底层不可点 */
}
requestAnimationFrame(frame);
window.__ER_UI = { version: 1, scene: function () { return scene; },
  hits: function () { return hits.map(function (localValue) { return localValue.label; }); },
  redraw: function () { dirty = true; } };
})();
