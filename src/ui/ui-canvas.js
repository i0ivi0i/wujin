/* 《无尽公路》抖音版 DOM→Canvas UI 合成层
 * 原 DOM 仅作状态存储（容器内无布局/不显示），16 屏全部在此逐屏复刻绘制；
 * 绘制与触摸命中共用同一套布局矩形。玩法/数值/相机/配色不改。
 * 默认决策（可改）：昵称预设名点选、分享海报去掉、公榜玩家名脱敏、滑杆点选档位。 */
(function () {
"use strict";
var byId = function (byId2) { return window.__erById ? window.__erById(byId2) : null; };
var chosenValue = window.__erCanvas ? window.__erCanvas() : byId("uicv");
window.__ER_UI_CV = chosenValue;
var getContextResult = chosenValue.getContext("2d", { alpha: true });
var style = window.__erCreate ? window.__erCreate("style") : document.createElement("style");
style.textContent =
  "#uicv{position:fixed;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}" +
  "#world{opacity:1}" +
  ".chrome,#curtain,#boot,#hangar,#vignette{visibility:hidden!important}";
window.__erSafeEl(document.head || document.documentElement).appendChild(style);

/* ---------- 基础状态 ---------- */
var numericValue = 720, numericValue2 = 1560, numericValue3 = 1, numericValue4 = 10;           // U 对应原 CSS --u
var scene = "detail", sceneKnown = false;           // feed | detail
var safe = { top: 0, bottom: 0, left: 0, right: 0 }, avoid = [];
var hits = [], scrollY = 0, scrollMax = 0, lastMode = "", pressed = null;
var expanded = {};                                  // details 展开态
var aliasPick = "";                                 // 昵称预设点选
var pendingAfterDetail = null, detailTimer = 0;
var FONT = '"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",system-ui,sans-serif';
var DIGITS = '"Bahnschrift","Arial Black",Arial,sans-serif';
var dataObject = { ink: "#06162c", panel: "#112943", low: "#0a1a30", gold: "#ffce38", blue: "#44ddff",
  text: "#f3f9ff", dim: "#aec7df", faint: "#8fb3d9", line: "#4e7090" };
var PRESET_NAMES = ["无尽队长", "公路之王", "星尘骑士", "蓝隼先锋", "苍港守卫", "雷霆车手",
  "夜行者", "破晓者", "钢铁雄心", "疾风少年", "猎手座", "远征军"];
var SHARE_IDS = { shareResult: 1, shareTable: 1, claimResult: 0 };

function clamp(clamp2, clamp3, clamp4) { return Math.max(clamp3, Math.min(clamp4, clamp2)); }
function helperFunction(inputValue) { var element = byId(inputValue); return element ? (element.textContent || "").trim() : ""; }
function shown(shown2) { var element = byId(shown2); return !!element && !element.hidden; }
function isZh() { var timeValue = helperFunction("startText"); return !timeValue || /[一-鿿]/.test(timeValue); }
function maskName(maskName2) {
  maskName2 = String(maskName2 || "").trim(); if (!maskName2) return maskName2;
  var maskNameItems = Array.from(maskName2); return maskNameItems.length <= 1 ? maskName2 + "**" : maskNameItems[0] + "**";
}
function resize() {
  numericValue = innerWidth || 720; numericValue2 = innerHeight || 1560;
  /* 全屏纹理上传是帧稳大头: UI画布总像素封顶1.1MP, 大屏自动降DPR保帧率 */
  numericValue3 = clamp(Math.min(devicePixelRatio || 1, Math.sqrt(1100000 / Math.max(1, numericValue * numericValue2))), 1, 1.5);
  chosenValue.width = Math.round(numericValue * numericValue3); chosenValue.height = Math.round(numericValue2 * numericValue3);
  numericValue4 = clamp(Math.min(numericValue2 / 100, numericValue * 0.0139), 6, 16);
  dirty = true;
}
addEventListener("resize", resize); resize();

/* ---------- dy 场景 / 安全区 ---------- */
try {
  if (typeof dy !== "undefined" && dy.enterDetail) { scene = "feed"; }
  if (typeof dy !== "undefined" && dy.onLifecycleChange) {
    dy.onLifecycleChange(function (dataObject) {
      var fallbackValue = dataObject && dataObject.scene;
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
        safe.bottom = fallbackValue.height != null ? Math.max(0, numericValue2 - (fallbackValue.top || 0) - fallbackValue.height)
          : (fallbackValue.bottom != null && fallbackValue.bottom < numericValue2 / 2 ? fallbackValue.bottom : 0);
        safe.right = fallbackValue.width != null ? Math.max(0, numericValue - (fallbackValue.left || 0) - fallbackValue.width)
          : (fallbackValue.right != null && fallbackValue.right < numericValue / 2 ? fallbackValue.right : 0);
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
function avoidAdjust(avoidAdjust2) {                  // 交互矩形避开 avoidAreas：上移最小距离
  for (var avoidAdjustConstantValue = 0; avoidAdjustConstantValue < avoid.length; avoidAdjustConstantValue++) {
    var avoid2 = avoid[avoidAdjustConstantValue];
    if (avoidAdjust2.x < avoid2.x + avoid2.w && avoidAdjust2.x + avoidAdjust2.w > avoid2.x && avoidAdjust2.y < avoid2.y + avoid2.h && avoidAdjust2.y + avoidAdjust2.h > avoid2.y) {
      avoidAdjust2 = { x: avoidAdjust2.x, y: Math.max(safe.top, avoid2.y - avoidAdjust2.h - 6), w: avoidAdjust2.w, h: avoidAdjust2.h };
    }
  }
  return avoidAdjust2;
}
function helperFunction2(dataObject, inputValue, label) { hits.push({ x: dataObject.x, y: dataObject.y, w: dataObject.w, h: dataObject.h, fn: inputValue, label: label || "" }); return dataObject; }
function clickEl(clickEl2) { if (clickEl2 && !(window.__erIsDisabled ? window.__erIsDisabled(clickEl2) : clickEl2.disabled)) { try { clickEl2.click(); } catch (clickElEntry) {} } dirty = true; }
function clickId(clickId2) { clickEl(byId(clickId2)); }

/* ---------- 绘制原语（原 CSS 渐变/切角/描边复刻） ---------- */
var dirty = true;
function helperFunction3(numericValue, numericValue2, numericValue3, numericValue4, numericValue5) {
  numericValue5 = Math.min(numericValue5, numericValue3 / 2, numericValue4 / 2); getContextResult.beginPath();
  getContextResult.moveTo(numericValue + numericValue5, numericValue2); getContextResult.arcTo(numericValue + numericValue3, numericValue2, numericValue + numericValue3, numericValue2 + numericValue4, numericValue5); getContextResult.arcTo(numericValue + numericValue3, numericValue2 + numericValue4, numericValue, numericValue2 + numericValue4, numericValue5);
  getContextResult.arcTo(numericValue, numericValue2 + numericValue4, numericValue, numericValue2, numericValue5); getContextResult.arcTo(numericValue, numericValue2, numericValue + numericValue3, numericValue2, numericValue5); getContextResult.closePath();
}
function anglePath(anglePath2, anglePath3, anglePath4, anglePath5, anglePath6) {           // --angle 切角
  anglePath6 = anglePath6 || 11; getContextResult.beginPath();
  getContextResult.moveTo(anglePath2 + anglePath6, anglePath3); getContextResult.lineTo(anglePath2 + anglePath4, anglePath3); getContextResult.lineTo(anglePath2 + anglePath4, anglePath3 + anglePath5 - anglePath6);
  getContextResult.lineTo(anglePath2 + anglePath4 - anglePath6, anglePath3 + anglePath5); getContextResult.lineTo(anglePath2, anglePath3 + anglePath5); getContextResult.lineTo(anglePath2, anglePath3 + anglePath6); getContextResult.closePath();
}
function grad(grad2, grad3, grad4, grad5, stops, diag) {
  var gradChosenValue = diag ? getContextResult.createLinearGradient(grad2, grad3, grad2 + grad4, grad3 + grad5) : getContextResult.createLinearGradient(grad2, grad3, grad2, grad3 + grad5);
  stops.forEach(function (stop) { gradChosenValue.addColorStop(stop[0], stop[1]); }); return gradChosenValue;
}
function panel(panel2, panel3, panel4, panel5, panel6, fill, stroke) {
  helperFunction3(panel2, panel3, panel4, panel5, panel6); getContextResult.fillStyle = fill; getContextResult.fill();
  if (stroke) { getContextResult.strokeStyle = stroke; getContextResult.lineWidth = 1.2; getContextResult.stroke(); }
}
function font(size, weight, digits) {
  getContextResult.font = (weight || 800) + " " + size + "px " + (digits ? DIGITS : FONT);
}
function text(text2, text3, text4, size, color, align, weight, digits) {
  if (text2 == null || text2 === "") return 0;
  font(size, weight, digits); getContextResult.fillStyle = color || dataObject.text;
  getContextResult.textAlign = align || "left"; getContextResult.textBaseline = "middle";
  getContextResult.fillText(String(text2), text3, text4); return getContextResult.measureText(String(text2)).width;
}
function textShadow(textShadow2, textShadow3, textShadow4, size, color, align, weight) {
  getContextResult.save(); getContextResult.shadowColor = "rgba(2,21,43,.85)"; getContextResult.shadowBlur = 3; getContextResult.shadowOffsetY = 2;
  var textResult = text(textShadow2, textShadow3, textShadow4, size, color, align, weight); getContextResult.restore(); return textResult;
}
function wrapLines(wrapLines2, size, maxW, weight) {
  font(size, weight); var lines = [], wrapLinesTextValue = "";
  String(wrapLines2 || "").split("\n").forEach(function (para) {
    wrapLinesTextValue = "";
    var tokens = para.match(/[A-Za-z0-9][A-Za-z0-9'._%+-]*|\s+|./g) || [];
    tokens.forEach(function (token) {
      if (wrapLinesTextValue && getContextResult.measureText(wrapLinesTextValue + token).width > maxW) {
        lines.push(wrapLinesTextValue.replace(/\s+$/, ""));
        wrapLinesTextValue = token.trim() ? token : "";
        while (getContextResult.measureText(wrapLinesTextValue).width > maxW && wrapLinesTextValue.length > 1) {
          var wrapLinesDifference = wrapLinesTextValue.length - 1;
          while (wrapLinesDifference > 1 && getContextResult.measureText(wrapLinesTextValue.slice(0, wrapLinesDifference)).width > maxW) wrapLinesDifference--;
          lines.push(wrapLinesTextValue.slice(0, wrapLinesDifference)); wrapLinesTextValue = wrapLinesTextValue.slice(wrapLinesDifference);
        }
      } else wrapLinesTextValue += token;
    });
    lines.push(wrapLinesTextValue);
  });
  return lines.filter(function (line, wrapLinesIndex, sourceItems) { return line !== "" || sourceItems.length === 1; });
}
function para(para2, para3, para4, maxW, size, color, para5, align, weight) {
  var lines = wrapLines(para2, size, maxW, weight);
  lines.forEach(function (line, paraIndex) {
    text(line, align === "center" ? para3 + maxW / 2 : para3, para4 + para5 * (paraIndex + 0.5), size, color, align || "left", weight || 700);
  });
  return lines.length * para5;
}
function fitSize(fitSize2, maxW, size, weight, digits) {
  font(size, weight, digits);
  var width = getContextResult.measureText(String(fitSize2)).width;
  return width > maxW ? Math.max(10, size * maxW / width) : size;
}

/* 图片缓存：原素材直用 */
var imgCache = {};
function helperFunction4(inputValue) {
  if (!inputValue) return null;
  if (!imgCache[inputValue]) {
    var image = new Image(); image.onload = function () { dirty = true; }; image.src = inputValue;
    imgCache[inputValue] = image;
  }
  var imgCache2 = imgCache[inputValue]; return (imgCache2.naturalWidth || imgCache2.width) ? imgCache2 : null;
}
var SPRITE_SPECIAL = { "talents-6": "assets/talents-6-e78dcb877b72.jpg",
  "chassis-v6": "assets/chassis-v6-d3e1a1121d10.png", cover: "assets/cover-835e07450db7.jpg" };
function spriteSrc(spriteSrc2) { return SPRITE_SPECIAL[spriteSrc2] || ("assets/sprites/" + spriteSrc2 + ".png"); }
function elImgSrc(elImgSrc2) {
  if (!elImgSrc2) return "";
  var elImgSrcFallbackValue = elImgSrc2.getAttribute && elImgSrc2.getAttribute("src");
  if (elImgSrcFallbackValue) return elImgSrcFallbackValue;
  var lazy = elImgSrc2.dataset && (elImgSrc2.dataset.lazy || elImgSrc2.dataset.id);
  return lazy ? spriteSrc(lazy) : "";
}
function drawImgContain(imgContain, imgContain2, imgContain3, imgContain4, imgContain5) {
  var imgContainValue = helperFunction4(imgContain); if (!imgContainValue) return false;
  var imgContainFallbackValue = imgContainValue.naturalWidth || imgContainValue.width, imgContainFallbackValue2 = imgContainValue.naturalHeight || imgContainValue.height;
  var imgContainComputedValue = Math.min(imgContain4 / imgContainFallbackValue, imgContain5 / imgContainFallbackValue2), imgContainProduct = imgContainFallbackValue * imgContainComputedValue, imgContainProduct2 = imgContainFallbackValue2 * imgContainComputedValue;
  getContextResult.drawImage(imgContainValue, imgContain2 + (imgContain4 - imgContainProduct) / 2, imgContain3 + (imgContain5 - imgContainProduct2) / 2, imgContainProduct, imgContainProduct2); return true;
}
function drawImgCover(imgCover, imgCover2, imgCover3, imgCover4, imgCover5, posX, posY) {
  var imgCoverValue = helperFunction4(imgCover); if (!imgCoverValue) return false;
  var imgCoverFallbackValue = imgCoverValue.naturalWidth || imgCoverValue.width, imgCoverFallbackValue2 = imgCoverValue.naturalHeight || imgCoverValue.height;
  var imgCoverComputedValue = Math.max(imgCover4 / imgCoverFallbackValue, imgCover5 / imgCoverFallbackValue2), imgCoverRatio = imgCover4 / imgCoverComputedValue, imgCoverRatio2 = imgCover5 / imgCoverComputedValue;
  getContextResult.drawImage(imgCoverValue, (imgCoverFallbackValue - imgCoverRatio) * (posX == null ? 0.5 : posX), (imgCoverFallbackValue2 - imgCoverRatio2) * (posY == null ? 0.5 : posY), imgCoverRatio, imgCoverRatio2, imgCover2, imgCover3, imgCover4, imgCover5);
  return true;
}

/* SVG glyph 图标：读原 symbol path，Path2D 绘制 */
var glyphPaths = {};
function glyph(name, glyph2, glyph3, size, color) {
  if (!(name in glyphPaths)) {
    var glyphFallbackValue = byId("i-" + name) || byId("em-" + name), glyphTextValue = "";
    if (glyphFallbackValue) { var glyphChosenValue = glyphFallbackValue.querySelector ? glyphFallbackValue.querySelector("path") : null; glyphTextValue = glyphChosenValue ? (glyphChosenValue.getAttribute("d") || "") : ""; }
    try { glyphPaths[name] = glyphTextValue && typeof Path2D !== "undefined" ? new Path2D(glyphTextValue) : null; }
    catch (glyphEntry) { glyphPaths[name] = null; }
  }
  var path = glyphPaths[name]; getContextResult.save(); getContextResult.translate(glyph2 - size / 2, glyph3 - size / 2);
  getContextResult.scale(size / 24, size / 24); getContextResult.fillStyle = color || "#fff";
  if (path) getContextResult.fill(path);
  else { getContextResult.beginPath(); getContextResult.arc(12, 12, 7, 0, 6.29); getContextResult.fill(); }
  getContextResult.restore();
}
function star(star2, star3, star4, color) {
  getContextResult.save(); getContextResult.translate(star2, star3); getContextResult.beginPath();
  for (var starNumericValue = 0; starNumericValue < 10; starNumericValue++) {
    var starTotal = -Math.PI / 2 + starNumericValue * Math.PI / 5, starChosenValue = starNumericValue % 2 ? star4 * 0.45 : star4;
    getContextResult[starNumericValue ? "lineTo" : "moveTo"](Math.cos(starTotal) * starChosenValue, Math.sin(starTotal) * starChosenValue);
  }
  getContextResult.closePath(); getContextResult.fillStyle = color || dataObject.gold; getContextResult.fill(); getContextResult.restore();
}

/* ---------- 轻量 HTML 解析（弹窗 innerHTML → 节点树） ---------- */
function decodeEnt(decodeEnt2) {
  return String(decodeEnt2).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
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
function nodeText(nodeText2) {
  if (!nodeText2) return "";
  if (nodeText2.tag === "#text") return nodeText2.text;
  if (nodeText2.tag === "br") return "\n";
  return nodeText2.children.map(nodeText).join("");
}
function hasCls(localValue, localValue2) { return localValue.cls && localValue.cls.indexOf(localValue2) >= 0; }
function styleVar(styleVar2, name) {
  var styleVarFallbackValue = (styleVar2.attrs && styleVar2.attrs.style) || "", matchResult = styleVarFallbackValue.match(new RegExp(name + "\\s*:\\s*([^;]+)"));
  return matchResult ? matchResult[1].trim() : "";
}
function styleColor(styleColor2) {
  var styleColorFallbackValue = (styleColor2.attrs && styleColor2.attrs.style) || "", matchResult = styleColorFallbackValue.match(/(?:^|;)color\s*:\s*([^;]+)/);
  return matchResult ? matchResult[1].trim() : "";
}
/* 内联片段：b/strong/em/i/small/span/svg/img 混排 */
function segments(segments2, base) {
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
  })(segments2, base);
  return segmentsItems;
}
function segWidth(segs) {
  var segWidthConstantValue = 0;
  segs.forEach(function (localValue) {
    if (localValue.icon) segWidthConstantValue += localValue.st.size * 1.25;
    else if (localValue.img) segWidthConstantValue += localValue.st.size * 1.6;
    else { font(localValue.st.size, localValue.st.weight); segWidthConstantValue += getContextResult.measureText(localValue.t).width; }
  });
  return segWidthConstantValue;
}
function drawSegs(segs, segs2, segs3, align, maxW) {
  var segWidthResult = segWidth(segs), segsChosenValue = align === "center" ? segs2 + (maxW - segWidthResult) / 2 : align === "right" ? segs2 + maxW - segWidthResult : segs2;
  segs.forEach(function (localValue) {
    if (localValue.icon) { glyph(localValue.icon, segsChosenValue + localValue.st.size * 0.55, segs3, localValue.st.size * 1.1, localValue.st.color); segsChosenValue += localValue.st.size * 1.25; }
    else if (localValue.img) { drawImgContain(localValue.img, segsChosenValue, segs3 - localValue.st.size * 0.8, localValue.st.size * 1.6, localValue.st.size * 1.6); segsChosenValue += localValue.st.size * 1.6; }
    else { segsChosenValue += text(localValue.t, segsChosenValue, segs3, localValue.st.size, localValue.st.color, "left", localValue.st.weight); }
  });
  return segWidthResult;
}
function inlineBlock(inlineBlock2, inlineBlock3, inlineBlock4, inlineBlock5, size, color, align, weight, inlineBlock6) {
  var segs = segments(inlineBlock2, { size: size, color: color, weight: weight || 800 });
  var plain = segs.map(function (localValue) { return localValue.t || ""; }).join("");
  if (segWidth(segs) <= inlineBlock5 && plain.indexOf("\n") < 0) {
    drawSegs(segs, inlineBlock3, inlineBlock4 + (inlineBlock6 || size * 1.45) / 2, align || "left", inlineBlock5);
    return inlineBlock6 || size * 1.45;
  }
  return para(plain.replace(/\n/g, " "), inlineBlock3, inlineBlock4, inlineBlock5, size, color, inlineBlock6 || size * 1.45, align, weight);
}

/* ---------- 按钮（.go 金 / .second 蓝 / .tohome 链接） ---------- */
function drawButton(button, label, kind, opts) {
  opts = opts || {};
  if (kind === "go") label = String(label || "").replace(/[»›>]+\s*$/, "").trim();
  var disabled = opts.disabled, press = pressed === opts.id;
  getContextResult.save();
  if (press && !disabled) { getContextResult.translate(button.x + button.w / 2, button.y + button.h / 2); getContextResult.scale(0.965, 0.965); getContextResult.translate(-button.x - button.w / 2, -button.y - button.h / 2); }
  if (kind === "go") {
    getContextResult.shadowColor = "rgba(4,18,40,.55)"; getContextResult.shadowBlur = 8; getContextResult.shadowOffsetY = 4;
    anglePath(button.x, button.y, button.w, button.h, Math.min(30, button.h * 0.28));
    getContextResult.fillStyle = disabled ? "#5a6b80" : grad(button.x, button.y, button.w, button.h, [[0, "#ffe259"], [0.55, "#ffc21f"], [1, "#ff9a1f"]]);
    getContextResult.fill(); getContextResult.shadowBlur = 0; getContextResult.shadowOffsetY = 0;
    anglePath(button.x, button.y + button.h - 5, button.w, 5, 2); getContextResult.fillStyle = disabled ? "#46536a" : "#e56a00"; getContextResult.fill();
  } else if (kind === "second") {
    anglePath(button.x, button.y, button.w, button.h, Math.min(12, button.h * 0.22));
    getContextResult.fillStyle = disabled ? "#22344c" : grad(button.x, button.y, button.w, button.h, [[0, "#2c537e"], [1, "#16304f"]], true);
    getContextResult.fill(); getContextResult.strokeStyle = disabled ? "#3a4f6e" : "#7fc4ee"; getContextResult.lineWidth = 1.4; getContextResult.stroke();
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
    if (kind === "go") { getContextResult.save(); getContextResult.translate(button.x + button.w / 2, button.y + button.h / 2); getContextResult.transform(1, 0, -0.18, 1, 0, 0); getContextResult.translate(-button.x - button.w / 2, -button.y - button.h / 2); }
    var textResult = text(label, button.x + button.w / 2 - (kind === "go" ? 16 : 0), button.y + button.h / 2, buttonFallbackValue, buttonChosenValue, "center", 900);
    if (kind === "go") getContextResult.restore();
    if (kind === "go") glyph("angle", button.x + button.w / 2 + textResult / 2 + 8, button.y + button.h / 2, buttonFallbackValue * 0.95, buttonChosenValue);
  }
  getContextResult.restore();
  if (opts.onTap && !disabled) helperFunction2(avoidAdjust(button), opts.onTap, label);
  return button;
}
function bezel(bezel2, icon, label, onTap, active) {
  panel(bezel2.x, bezel2.y, bezel2.w, bezel2.h, bezel2.h * 0.22,
    grad(bezel2.x, bezel2.y, bezel2.w, bezel2.h, [[0, "#233e60"], [1, "#0b203d"]], true), "#b6f1ff");
  getContextResult.save(); helperFunction3(bezel2.x, bezel2.y, bezel2.w, bezel2.h, bezel2.h * 0.22); (window.__erClip || function (bezel2) { try { bezel2.clip(); } catch (bezelEntry) {} })(getContextResult);
  getContextResult.fillStyle = "rgba(129,200,255,.18)"; getContextResult.fillRect(bezel2.x, bezel2.y, bezel2.w, bezel2.h * 0.32); getContextResult.restore();
  if (icon === "globe") {
    getContextResult.save(); getContextResult.strokeStyle = "#eaf6ff"; getContextResult.lineWidth = 2;
    var bezelTotal = bezel2.x + bezel2.w / 2, bezelTotal2 = bezel2.y + bezel2.h / 2, bezelProduct = bezel2.h * 0.26;
    getContextResult.beginPath(); getContextResult.arc(bezelTotal, bezelTotal2, bezelProduct, 0, 6.29); getContextResult.stroke();
    getContextResult.beginPath(); getContextResult.ellipse(bezelTotal, bezelTotal2, bezelProduct * 0.45, bezelProduct, 0, 0, 6.29); getContextResult.stroke();
    getContextResult.beginPath(); getContextResult.moveTo(bezelTotal - bezelProduct, bezelTotal2); getContextResult.lineTo(bezelTotal + bezelProduct, bezelTotal2); getContextResult.stroke(); getContextResult.restore();
  } else if (icon) glyph(icon, label ? bezel2.x + bezel2.h * 0.52 : bezel2.x + bezel2.w / 2, bezel2.y + bezel2.h / 2, bezel2.h * 0.52, "#eaf6ff");
  if (label) text(label, bezel2.x + bezel2.h * 0.95, bezel2.y + bezel2.h / 2, fitSize(label, bezel2.w - bezel2.h, bezel2.h * 0.4, 900), "#eaf6ff", "left", 900);
  if (onTap) helperFunction2(avoidAdjust(bezel2), onTap, label || icon);
}

/* ---------- 弹窗整页屏：通用节点布局 ---------- */
var numericValue5 = 22;   // 弹窗基准字号，随屏宽
function helperFunction5(numericValue) { return numericValue * numericValue5; }
function measure(callback) {
  var savedHits = hits;
  hits = [];
  getContextResult.save();
  // 抖音容器可能忽略 clip()，测量时把绘制移到画布外。
  getContextResult.translate(-2 * numericValue, 0);
  try {
    return callback();
  } finally {
    getContextResult.restore();
    hits = savedHits;
  }
}
function btnKind(btnKind2) {
  if (hasCls(btnKind2, "go")) return "go";
  if (hasCls(btnKind2, "second")) return "second";
  return "plain";
}
function btnTap(btnTap2) {
  var action = btnTap2.attrs["data-action"], identifier = btnTap2.attrs.id;
  if (btnTap2.attrs.disabled != null) return null;
  if (identifier && SHARE_IDS[identifier]) return null;
  if (hasCls(btnTap2, "shareRank")) return null;
  return function () {
    if (btnTap2.attrs.type === "submit") { submitAlias(); return; }
    if (action) { window.__ER_MENU_BUTTON?.(action, identifier); return; }
    if (identifier) clickId(identifier);
  };
}
function isShareBtn(shareBtn) {
  return (shareBtn.attrs.id && SHARE_IDS[shareBtn.attrs.id]) || hasCls(shareBtn, "shareRank");
}
function layoutChildren(layoutChildren2, layoutChildren3, layoutChildren4, layoutChildren5, layoutChildren6) {
  var layoutChildren4Value = layoutChildren4;
  layoutChildren2.children.forEach(function (child) {
    if (child.tag === "#text" && !child.text.trim()) return;
    layoutChildren4Value += layoutNode(child, layoutChildren3, layoutChildren4Value, layoutChildren5) + (layoutChildren6 == null ? helperFunction5(0.5) : layoutChildren6);
  });
  return layoutChildren4Value - layoutChildren4 - (layoutChildren2.children.length ? (layoutChildren6 == null ? helperFunction5(0.5) : layoutChildren6) : 0);
}
function cardBg(cardBg2, cardBg3, cardBg4, cardBg5, tint) {
  panel(cardBg2, cardBg3, cardBg4, cardBg5, 10, grad(cardBg2, cardBg3, cardBg4, cardBg5, [[0, "#122e4e"], [1, "#0a1e36"]], true), "#2c4a6b");
  if (tint) { getContextResult.fillStyle = tint; getContextResult.fillRect(cardBg2 + 10, cardBg3, cardBg4 - 20, 3); }
}
function layoutNode(layoutNode2, layoutNode3, layoutNode4, layoutNode5) {
  if (hasCls(layoutNode2, "wideView")) return 0;
  if (layoutNode2.tag === "#text") return para(layoutNode2.text.trim(), layoutNode3, layoutNode4, layoutNode5, numericValue5, dataObject.text, helperFunction5(1.45));
  if (layoutNode2.tag === "br") return helperFunction5(0.6);
  var joinedText = layoutNode2.cls.join(" ");
  /* 按钮行 */
  if (hasCls(layoutNode2, "bar-actions") || hasCls(layoutNode2, "auditions")) {
    var btns = layoutNode2.children.filter(function (child) { return child.tag === "button" && !isShareBtn(child); });
    if (!btns.length) return 0;
    var layoutNodeValue = helperFunction5(2.5), layoutNodeRatio = (layoutNode5 - helperFunction5(0.6) * (btns.length - 1)) / btns.length;
    btns.forEach(function (localValue, layoutNodeIndex) {
      drawButton({ x: layoutNode3 + layoutNodeIndex * (layoutNodeRatio + helperFunction5(0.6)), y: layoutNode4, w: layoutNodeRatio, h: layoutNodeValue },
        nodeText(localValue).trim(), btnKind(localValue),
        { disabled: localValue.attrs.disabled != null, id: localValue.attrs["data-action"] || localValue.attrs.id, onTap: btnTap(localValue) });
    });
    return layoutNodeValue;
  }
  if (hasCls(layoutNode2, "pauseButtons")) {
    var layoutNodeItems = layoutNode2.children.filter(function (child) { return child.tag === "button"; });
    var layoutNodeValue2 = helperFunction5(2.5), layoutNodeRatio2 = (layoutNode5 - helperFunction5(0.6)) / 2, rows = Math.ceil(layoutNodeItems.length / 2);
    layoutNodeItems.forEach(function (layoutNodeItem, layoutNodeIndex) {
      drawButton({ x: layoutNode3 + (layoutNodeIndex % 2) * (layoutNodeRatio2 + helperFunction5(0.6)), y: layoutNode4 + Math.floor(layoutNodeIndex / 2) * (layoutNodeValue2 + helperFunction5(0.55)), w: layoutNodeRatio2, h: layoutNodeValue2 },
        nodeText(layoutNodeItem).trim(), btnKind(layoutNodeItem), { id: layoutNodeItem.attrs["data-action"], onTap: btnTap(layoutNodeItem) });
    });
    return rows * layoutNodeValue2 + (rows - 1) * helperFunction5(0.55);
  }
  /* 分段切换 */
  if (hasCls(layoutNode2, "tabs") || hasCls(layoutNode2, "boardSwitch") || hasCls(layoutNode2, "quality")) {
    var tabs = layoutNode2.children.filter(function (child) { return child.tag === "button" && !isShareBtn(child); });
    var layoutNodeValue3 = helperFunction5(2.15), layoutNodeRatio3 = (layoutNode5 - helperFunction5(0.45) * (tabs.length - 1)) / tabs.length;
    tabs.forEach(function (localValue, layoutNodeIndex) {
      var active = hasCls(localValue, "active") || localValue.attrs["aria-pressed"] === "true";
      drawButton({ x: layoutNode3 + layoutNodeIndex * (layoutNodeRatio3 + helperFunction5(0.45)), y: layoutNode4, w: layoutNodeRatio3, h: layoutNodeValue3 }, nodeText(localValue).trim(), "chip",
        { active: active, fontSize: numericValue5 * 0.95, id: localValue.attrs["data-action"], onTap: btnTap(localValue) });
    });
    return layoutNodeValue3;
  }
  /* 账户/携带条 */
  if (hasCls(layoutNode2, "carry")) {
    var chh2 = helperFunction5(3.4);
    panel(layoutNode3, layoutNode4, layoutNode5, chh2, 8, "#07182d", "#274561");
    var cLeft = layoutNode2.children[0], cRight = layoutNode2.children[1];
    if (cLeft) {
      var layoutNodeItem = cLeft.children.filter(function (child) { return child.tag === "b"; })[0];
      var layoutNodeItem2 = cLeft.children.filter(function (child) { return child.tag === "small"; })[0];
      text(layoutNodeItem ? nodeText(layoutNodeItem).trim() : "", layoutNode3 + helperFunction5(0.8), layoutNode4 + helperFunction5(1.0), numericValue5 * 1.02, "#fff", "left", 900);
      if (layoutNodeItem2) text(nodeText(layoutNodeItem2).trim(), layoutNode3 + helperFunction5(0.8), layoutNode4 + helperFunction5(2.35),
        fitSize(nodeText(layoutNodeItem2).trim(), layoutNode5 * 0.6, numericValue5 * 0.82, 700), "#b9d6f2", "left", 700);
    }
    if (cRight) {
      var coin = cRight.children.filter(function (child) { return hasCls(child, "coin"); })[0];
      var layoutNodeItem3 = cRight.children.filter(function (child) { return child.tag === "small"; })[0];
      text(coin ? nodeText(coin).trim() : "", layoutNode3 + layoutNode5 - helperFunction5(0.8), layoutNode4 + helperFunction5(1.0), numericValue5, "#ffdd47", "right", 900);
      if (layoutNodeItem3) text(nodeText(layoutNodeItem3).trim(), layoutNode3 + layoutNode5 - helperFunction5(0.8), layoutNode4 + helperFunction5(2.35), numericValue5 * 0.82, dataObject.dim, "right", 700);
    }
    return chh2;
  }
  if (hasCls(layoutNode2, "account")) {
    var layoutNodeValue4 = helperFunction5(2.6);
    panel(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue4, 8, "#07182d", "#274561");
    var left = layoutNode2.children[0], right = layoutNode2.children[1];
    if (left) inlineBlock(left, layoutNode3 + helperFunction5(0.8), layoutNode4 + helperFunction5(0.35), layoutNode5 * 0.62, numericValue5, "#ffdd47", "left", 900, helperFunction5(1.9));
    if (right) {
      var trimResult = nodeText(right).trim();
      text(trimResult, layoutNode3 + layoutNode5 - helperFunction5(0.8), layoutNode4 + layoutNodeValue4 / 2, fitSize(trimResult, layoutNode5 * 0.34, numericValue5 * 0.8, 700), dataObject.dim, "right", 700);
    }
    return layoutNodeValue4;
  }
  /* 英雄面板 brief/pauseHead/endCheck/runHero */
  if (hasCls(layoutNode2, "brief") || hasCls(layoutNode2, "pauseHead") || hasCls(layoutNode2, "endCheck") || hasCls(layoutNode2, "runHero")) {
    var layoutNodeValue5 = helperFunction5(5.6);
    panel(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue5, 12, grad(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue5, [[0, "#092039"], [1, "#133e63"]], true), "#72bce1");
    var imgN = layoutNode2.children.filter(function (child) { return child.tag === "img"; })[0];
    if (imgN) drawImgContain(imgN.attrs.src || spriteSrc(imgN.attrs["data-lazy"] || ""), layoutNode3 + layoutNode5 - helperFunction5(4.4), layoutNode4 + helperFunction5(0.3), helperFunction5(4), layoutNodeValue5 - helperFunction5(0.6));
    var texts = [];
    (function collect(node) {
      node.children.forEach(function (child) {
        if (child.tag === "img") return;
        if (child.tag === "#text") { if (child.text.trim()) texts.push({ t: child.text.trim(), big: false }); }
        else if (child.tag === "h2" || child.tag === "strong" || hasCls(child, "runScore")) texts.push({ t: nodeText(child).trim(), big: true });
        else collect(child);
      });
    })(layoutNode2);
    var layoutNodeTotal = layoutNode4 + helperFunction5(0.55);
    texts.slice(0, 4).forEach(function (layoutNodeItem) {
      if (layoutNodeItem.big) { text(layoutNodeItem.t, layoutNode3 + helperFunction5(0.9), layoutNodeTotal + helperFunction5(0.85), fitSize(layoutNodeItem.t, layoutNode5 - helperFunction5(6), numericValue5 * 1.9, 900, true), "#fff", "left", 900, true); layoutNodeTotal += helperFunction5(1.8); }
      else { text(layoutNodeItem.t, layoutNode3 + helperFunction5(0.9), layoutNodeTotal + helperFunction5(0.5), fitSize(layoutNodeItem.t, layoutNode5 - helperFunction5(6), numericValue5 * 0.88, 800), "#b9d6f2", "left", 800); layoutNodeTotal += helperFunction5(1.05); }
    });
    return layoutNodeValue5;
  }
  /* 统计格 */
  if (hasCls(layoutNode2, "summary") || hasCls(layoutNode2, "runNumbers")) {
    var cells = layoutNode2.children.filter(function (child) { return child.tag !== "#text"; });
    var cols = Math.min(cells.length, 4) || 1, layoutNodeRatio4 = layoutNode5 / cols, layoutNodeValue6 = helperFunction5(3.1);
    cells.forEach(function (cell, layoutNodeIndex) {
      var layoutNodeTotal = layoutNode3 + (layoutNodeIndex % cols) * layoutNodeRatio4, layoutNodeTotal2 = layoutNode4 + Math.floor(layoutNodeIndex / cols) * layoutNodeValue6;
      var layoutNodeItem = cell.children.filter(function (child) { return child.tag === "b"; })[0];
      var label = nodeText(cell).replace(layoutNodeItem ? nodeText(layoutNodeItem) : "", "").trim();
      text(label, layoutNodeTotal + layoutNodeRatio4 / 2, layoutNodeTotal2 + helperFunction5(0.75), numericValue5 * 0.8, dataObject.faint, "center", 800);
      text(layoutNodeItem ? nodeText(layoutNodeItem).trim() : nodeText(cell).trim(), layoutNodeTotal + layoutNodeRatio4 / 2, layoutNodeTotal2 + helperFunction5(1.95), numericValue5 * 1.35, "#fff", "center", 900, true);
    });
    return Math.ceil(cells.length / cols) * layoutNodeValue6;
  }
  if (hasCls(layoutNode2, "loadout")) {
    var items = layoutNode2.children.filter(function (child) { return child.tag !== "#text"; });
    if (!items.length) return 0;
    var layoutNodeRatio5 = (layoutNode5 - helperFunction5(0.5) * (items.length - 1)) / items.length, layoutNodeValue7 = helperFunction5(4.4);
    items.forEach(function (layoutNodeItem, layoutNodeIndex) {
      var layoutNodeTotal = layoutNode3 + layoutNodeIndex * (layoutNodeRatio5 + helperFunction5(0.5));
      cardBg(layoutNodeTotal, layoutNode4, layoutNodeRatio5, layoutNodeValue7, styleVar(layoutNodeItem, "--tint"));
      var layoutNodeItem2 = layoutNodeItem.children.filter(function (child) { return child.tag === "img"; })[0];
      if (layoutNodeItem2) drawImgContain(layoutNodeItem2.attrs.src || spriteSrc(layoutNodeItem2.attrs["data-lazy"] || ""), layoutNodeTotal + layoutNodeRatio5 * 0.18, layoutNode4 + helperFunction5(0.25), layoutNodeRatio5 * 0.64, helperFunction5(2.5));
      var layoutNodeItem3 = layoutNodeItem.children.filter(function (child) { return child.tag === "b"; })[0];
      var label = layoutNodeItem3 ? nodeText(layoutNodeItem3).trim() : nodeText(layoutNodeItem).trim();
      para(label, layoutNodeTotal + 4, layoutNode4 + helperFunction5(2.85), layoutNodeRatio5 - 8, numericValue5 * 0.72, "#eaf6ff", helperFunction5(0.95), "center", 800);
    });
    return layoutNodeValue7;
  }
  if (hasCls(layoutNode2, "badges")) {
    var chips = layoutNode2.children.filter(function (child) { return child.tag !== "#text"; });
    var layoutNode3Value = layoutNode3, layoutNode4Value = layoutNode4, rowH = helperFunction5(1.7);
    chips.forEach(function (chip) {
      var label = nodeText(chip).trim(); font(numericValue5 * 0.8, 800);
      var layoutNodeTotal = getContextResult.measureText(label).width + helperFunction5(1.1);
      if (layoutNode3Value + layoutNodeTotal > layoutNode3 + layoutNode5 && layoutNode3Value > layoutNode3) { layoutNode3Value = layoutNode3; layoutNode4Value += rowH + helperFunction5(0.4); }
      panel(layoutNode3Value, layoutNode4Value, layoutNodeTotal, rowH, rowH / 2, "#0d2745", "#33587c");
      text(label, layoutNode3Value + layoutNodeTotal / 2, layoutNode4Value + rowH / 2, numericValue5 * 0.8, styleColor(chip) || "#d9efff", "center", 800);
      layoutNode3Value += layoutNodeTotal + helperFunction5(0.45);
    });
    return chips.length ? layoutNode4Value - layoutNode4 + rowH : 0;
  }
  /* 行卡片 labrow/growthRow */
  if (hasCls(layoutNode2, "labrow") || hasCls(layoutNode2, "growthRow")) {
    var layoutNodeValue8 = helperFunction5(3.6);
    cardBg(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue8, styleVar(layoutNode2, "--tint"));
    var layoutNodeItem4 = layoutNode2.children.filter(function (child) { return child.tag === "img"; })[0];
    if (layoutNodeItem4) drawImgContain(layoutNodeItem4.attrs.src || spriteSrc(layoutNodeItem4.attrs["data-lazy"] || ""), layoutNode3 + helperFunction5(0.5), layoutNode4 + helperFunction5(0.4), helperFunction5(3.4), layoutNodeValue8 - helperFunction5(0.8));
    var layoutNodeItem5 = layoutNode2.children.filter(function (child) { return child.tag === "div"; })[0];
    var upBtn = layoutNode2.children.filter(function (child) { return child.tag === "button"; })[0];
    var midW = layoutNode5 - helperFunction5(4.6) - (upBtn ? helperFunction5(6.4) : helperFunction5(0.6));
    if (layoutNodeItem5) {
      var lines = layoutNodeItem5.children.filter(function (child) { return child.tag !== "#text" && !hasCls(child, "steps"); });
      var layoutNodeTotal2 = layoutNode4 + helperFunction5(0.45);
      lines.slice(0, 2).forEach(function (layoutNodeItem, layoutNodeIndex) {
        layoutNodeTotal2 += inlineBlock(layoutNodeItem, layoutNode3 + helperFunction5(4.4), layoutNodeTotal2, midW, layoutNodeIndex === 0 ? numericValue5 * 1.02 : numericValue5 * 0.85,
          layoutNodeIndex === 0 ? "#fff" : "#b9d6f2", "left", layoutNodeIndex === 0 ? 900 : 700, helperFunction5(1.25));
      });
      var steps = layoutNodeItem5.children.filter(function (child) { return hasCls(child, "steps"); })[0];
      if (steps) {
        var pips = steps.children, layoutNodeComputedValue = Math.min(helperFunction5(2.2), (midW - helperFunction5(0.3) * pips.length) / Math.max(1, pips.length));
        pips.forEach(function (localValue, layoutNodeIndex) {
          getContextResult.fillStyle = hasCls(localValue, "lit") ? dataObject.gold : "#0a1c33";
          getContextResult.fillRect(layoutNode3 + helperFunction5(4.4) + layoutNodeIndex * (layoutNodeComputedValue + helperFunction5(0.3)), layoutNode4 + layoutNodeValue8 - helperFunction5(0.85), layoutNodeComputedValue, helperFunction5(0.32));
        });
      }
    }
    if (upBtn) {
      drawButton({ x: layoutNode3 + layoutNode5 - helperFunction5(6.1), y: layoutNode4 + (layoutNodeValue8 - helperFunction5(2.1)) / 2, w: helperFunction5(5.6), h: helperFunction5(2.1) },
        nodeText(upBtn).trim(), "plain",
        { disabled: upBtn.attrs.disabled != null, fontSize: numericValue5 * 0.85, id: upBtn.attrs["data-action"], onTap: btnTap(upBtn),
          segs: segments(upBtn, { size: numericValue5 * 0.85, color: upBtn.attrs.disabled != null ? "#7d93ad" : "#ffe259", weight: 900 }) });
    }
    return layoutNodeValue8;
  }
  if (hasCls(layoutNode2, "earnedSkill")) {
    var layoutNodeValue9 = helperFunction5(2.9); panel(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue9, 8, "#051a31", "#274561");
    var layoutNodeItem6 = layoutNode2.children.filter(function (child) { return child.tag === "b"; })[0];
    var layoutNodeItem7 = layoutNode2.children.filter(function (child) { return child.tag === "small"; })[0];
    if (layoutNodeItem6) text(nodeText(layoutNodeItem6).trim(), layoutNode3 + helperFunction5(0.8), layoutNode4 + helperFunction5(0.85), numericValue5, "#fff", "left", 900);
    if (layoutNodeItem7) para(nodeText(layoutNodeItem7).trim(), layoutNode3 + helperFunction5(0.8), layoutNode4 + helperFunction5(1.45), layoutNode5 - helperFunction5(1.6), numericValue5 * 0.82, dataObject.dim, helperFunction5(1.1));
    return layoutNodeValue9;
  }
  /* 组合/图鉴说明卡 */
  if (hasCls(layoutNode2, "combinations") || hasCls(layoutNode2, "buildRead") || hasCls(layoutNode2, "fieldbook")) {
    var inner = measure(function () { return layoutChildren(layoutNode2, layoutNode3 + helperFunction5(0.85), layoutNode4 + helperFunction5(0.7), layoutNode5 - helperFunction5(1.7), helperFunction5(0.35)); });
    cardBg(layoutNode3, layoutNode4, layoutNode5, inner + helperFunction5(1.4));
    layoutChildren(layoutNode2, layoutNode3 + helperFunction5(0.85), layoutNode4 + helperFunction5(0.7), layoutNode5 - helperFunction5(1.7), helperFunction5(0.35));
    return inner + helperFunction5(1.4);
  }
  if (layoutNode2.tag === "details") {
    var layoutNodeItem8 = layoutNode2.children.filter(function (child) { return child.tag === "summary"; })[0];
    var trimResult2 = nodeText(layoutNodeItem8).trim(), open = !!expanded[trimResult2];
    var layoutNodeValue10 = helperFunction5(2.3);
    drawButton({ x: layoutNode3, y: layoutNode4, w: layoutNode5, h: layoutNodeValue10 }, (open ? "▾ " : "▸ ") + trimResult2, "plain",
      { fontSize: numericValue5 * 0.92, onTap: function () { expanded[trimResult2] = !open; dirty = true; } });
    if (!open) return layoutNodeValue10;
    var rest = { tag: "div", cls: [], attrs: {}, children: layoutNode2.children.filter(function (child) { return child.tag !== "summary"; }) };
    return layoutNodeValue10 + helperFunction5(0.5) + layoutChildren(rest, layoutNode3, layoutNode4 + layoutNodeValue10 + helperFunction5(0.5), layoutNode5, helperFunction5(0.5));
  }
  /* 排行榜行 */
  if (hasCls(layoutNode2, "boardRow")) {
    var layoutNodeValue11 = helperFunction5(3.9);
    panel(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue11, 8, "#0a1f38", "#223f5e");
    var rank = layoutNode2.children.filter(function (child) { return child.tag === "span"; })[0];
    var layoutNodeChosenValue = rank ? nodeText(rank).trim() : "";
    var medal = hasCls(layoutNode2, "medal1") ? "#ffcf4a" : hasCls(layoutNode2, "medal2") ? "#d7e6f5" : hasCls(layoutNode2, "medal3") ? "#e8a06a" : "";
    if (medal) { getContextResult.beginPath(); getContextResult.moveTo(layoutNode3 + helperFunction5(0.7), layoutNode4 + helperFunction5(0.8)); getContextResult.lineTo(layoutNode3 + helperFunction5(2.3), layoutNode4 + helperFunction5(0.8));
      getContextResult.lineTo(layoutNode3 + helperFunction5(2.05), layoutNode4 + helperFunction5(2.5)); getContextResult.lineTo(layoutNode3 + helperFunction5(1.5), layoutNode4 + helperFunction5(2.95)); getContextResult.lineTo(layoutNode3 + helperFunction5(0.95), layoutNode4 + helperFunction5(2.5));
      getContextResult.closePath(); getContextResult.fillStyle = medal; getContextResult.fill(); }
    text(layoutNodeChosenValue, layoutNode3 + helperFunction5(1.5), layoutNode4 + layoutNodeValue11 / 2 - helperFunction5(0.25), numericValue5 * 1.15, medal ? "#132033" : "#9fc3e8", "center", 900, true);
    var midDiv = layoutNode2.children.filter(function (child) { return child.tag === "div"; })[0];
    if (midDiv) {
      var layoutNodeItem9 = midDiv.children.filter(function (child) { return child.tag === "b"; })[0];
      var subs = midDiv.children.filter(function (child) { return child.tag === "small"; });
      text(maskName(layoutNodeItem9 ? nodeText(layoutNodeItem9) : ""), layoutNode3 + helperFunction5(3.1), layoutNode4 + helperFunction5(0.95), numericValue5 * 1.05, "#fff", "left", 900);
      subs.forEach(function (localValue, layoutNodeIndex) {
        text(nodeText(localValue).trim(), layoutNode3 + helperFunction5(3.1), layoutNode4 + helperFunction5(2.0 + layoutNodeIndex * 0.95), numericValue5 * 0.8,
          hasCls(localValue, "buildTag") ? "#6ff2d8" : "#9fc3e8", "left", 700);
      });
    }
    var scoreDiv = layoutNode2.children.filter(function (child) { return child.tag === "div"; })[1];
    if (scoreDiv) text(nodeText(scoreDiv).trim(), layoutNode3 + layoutNode5 - helperFunction5(0.8), layoutNode4 + layoutNodeValue11 / 2, numericValue5 * 1.1, "#ffe2a8", "right", 900, true);
    return layoutNodeValue11;
  }
  if (hasCls(layoutNode2, "boardMe")) {
    var layoutNodeValue12 = helperFunction5(3.6);
    panel(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue12, 10, grad(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue12, [[0, "#14507e"], [1, "#0d3358"]], true), "#56c8ee");
    var lines2 = [];
    (function collect2(node) {
      node.children.forEach(function (child) {
        if (child.tag === "#text") { if (child.text.trim()) lines2.push(child.text.trim()); }
        else if (child.children.every(function (child) { return child.tag === "#text"; })) lines2.push(nodeText(child).trim());
        else collect2(child);
      });
    })(layoutNode2);
    lines2.filter(Boolean).slice(0, 3).forEach(function (layoutNodeItem, layoutNodeIndex) {
      text(layoutNodeItem, layoutNode3 + layoutNode5 / 2, layoutNode4 + helperFunction5(0.85 + layoutNodeIndex * 1.05), layoutNodeIndex === lines2.length - 1 ? numericValue5 * 1.15 : numericValue5 * 0.85,
        layoutNodeIndex === lines2.length - 1 ? "#ffd34d" : "#cfeaff", "center", 900);
    });
    return layoutNodeValue12;
  }
  /* 设置行 / 滑杆点选档位 */
  if (layoutNode2.tag === "label" || hasCls(layoutNode2, "optrow")) {
    var input = layoutNode2.children.filter(function (child) { return child.tag === "input"; })[0];
    var labelN = layoutNode2.children.filter(function (child) { return child.tag === "span" && !hasCls(child, "switch"); })[0];
    var label = labelN ? nodeText(labelN).trim()
      : layoutNode2.children.filter(function (child) { return child.tag === "#text"; }).map(function (layoutNodeItem) { return layoutNodeItem.text; }).join("").trim();
    if (input && input.attrs.type === "range") return layoutSlider(layoutNode2, input, label, layoutNode3, layoutNode4, layoutNode5);
    if (layoutNode2.tag === "button" || hasCls(layoutNode2, "optrow")) {
      var layoutNodeValue13 = helperFunction5(2.5);
      panel(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue13, 8, "rgba(13,33,56,.55)", "rgba(44,74,107,.45)");
      text(label, layoutNode3 + helperFunction5(0.8), layoutNode4 + layoutNodeValue13 / 2, numericValue5, "#eaf6ff", "left", 800);
      var layoutNodeItem10 = layoutNode2.children.filter(function (child) { return hasCls(child, "switch"); })[0];
      var layoutNodeItem11 = layoutNode2.children.filter(function (child) { return hasCls(child, "quality"); })[0];
      var layoutNodeItem12 = layoutNode2.children.filter(function (child) { return child.tag === "select"; })[0];
      if (layoutNodeItem10) {
        var hasClsFlag = hasCls(layoutNodeItem10, "on"), layoutNodeValue14 = helperFunction5(3.6);
        panel(layoutNode3 + layoutNode5 - layoutNodeValue14 - helperFunction5(0.6), layoutNode4 + (layoutNodeValue13 - helperFunction5(1.7)) / 2, layoutNodeValue14, helperFunction5(1.7), 6, hasClsFlag ? "#2fd8b0" : "#32435a");
        text(nodeText(layoutNodeItem10).trim(), layoutNode3 + layoutNode5 - layoutNodeValue14 / 2 - helperFunction5(0.6), layoutNode4 + layoutNodeValue13 / 2, numericValue5 * 0.85, "#fff", "center", 900);
      }
      if (layoutNodeItem11) layoutNode(layoutNodeItem11, layoutNode3 + layoutNode5 * 0.42, layoutNode4 + (layoutNodeValue13 - helperFunction5(2.15)) / 2, layoutNode5 * 0.58 - helperFunction5(0.5));
      if (layoutNodeItem12) {
        var opts = layoutNodeItem12.children.filter(function (child) { return child.tag === "option"; });
        var layoutNodeFallbackValue = opts.filter(function (localValue) { return localValue.attrs.selected != null; })[0] || opts[0];
        drawButton({ x: layoutNode3 + layoutNode5 * 0.52, y: layoutNode4 + helperFunction5(0.3), w: layoutNode5 * 0.48 - helperFunction5(0.5), h: layoutNodeValue13 - helperFunction5(0.6) },
          (layoutNodeFallbackValue ? nodeText(layoutNodeFallbackValue).trim() : "") + " ▾", "plain", { fontSize: numericValue5 * 0.85, onTap: function () {
            var tapChosenValue = byId("body") && byId("body").querySelector ? byId("body").querySelector("select") : null;
            if (tapChosenValue && tapChosenValue.options && tapChosenValue.options.length) {
              tapChosenValue.selectedIndex = (tapChosenValue.selectedIndex + 1) % tapChosenValue.options.length;
              try { tapChosenValue.dispatchEvent(new Event("change", { bubbles: true })); } catch (tapEntry) {}
            }
            dirty = true;
          } });
      }
      if (layoutNode2.tag === "button") helperFunction2({ x: layoutNode3, y: layoutNode4, w: layoutNode5, h: layoutNodeValue13 }, btnTap(layoutNode2), label);
      return layoutNodeValue13;
    }
  }
  /* 图鉴 */
  if (hasCls(layoutNode2, "arsenal")) return layoutChildren(layoutNode2, layoutNode3, layoutNode4, layoutNode5, helperFunction5(0.7));
  if (hasCls(layoutNode2, "rack")) {
    var parts = layoutNode2.children.filter(function (child) { return child.tag === "button"; });
    var cols2 = numericValue > numericValue2 ? 4 : 3, layoutNodeRatio6 = (layoutNode5 - helperFunction5(0.55) * (cols2 - 1)) / cols2, layoutNodeValue15 = helperFunction5(5.2);
    parts.forEach(function (part, layoutNodeIndex) {
      var layoutNodeTotal = layoutNode3 + (layoutNodeIndex % cols2) * (layoutNodeRatio6 + helperFunction5(0.55)), layoutNodeTotal2 = layoutNode4 + Math.floor(layoutNodeIndex / cols2) * (layoutNodeValue15 + helperFunction5(0.55));
      cardBg(layoutNodeTotal, layoutNodeTotal2, layoutNodeRatio6, layoutNodeValue15, styleVar(part, "--tint"));
      if (hasCls(part, "active")) { helperFunction3(layoutNodeTotal, layoutNodeTotal2, layoutNodeRatio6, layoutNodeValue15, 10); getContextResult.strokeStyle = dataObject.gold; getContextResult.lineWidth = 2.4; getContextResult.stroke(); }
      var layoutNodeItem = part.children.filter(function (child) { return child.tag === "img"; })[0];
      if (layoutNodeItem) drawImgContain(layoutNodeItem.attrs.src || spriteSrc(layoutNodeItem.attrs["data-lazy"] || ""), layoutNodeTotal + layoutNodeRatio6 * 0.14, layoutNodeTotal2 + helperFunction5(0.3), layoutNodeRatio6 * 0.72, helperFunction5(3.1));
      var layoutNodeItem2 = part.children.filter(function (child) { return child.tag === "span"; })[0];
      text(layoutNodeItem2 ? nodeText(layoutNodeItem2).trim() : "", layoutNodeTotal + layoutNodeRatio6 / 2, layoutNodeTotal2 + layoutNodeValue15 - helperFunction5(0.85), fitSize(layoutNodeItem2 ? nodeText(layoutNodeItem2).trim() : "", layoutNodeRatio6 - 8, numericValue5 * 0.82, 800), "#eaf6ff", "center", 800);
      var layoutNodeItem3 = part.children.filter(function (child) { return child.tag === "b"; })[0];
      if (layoutNodeItem3) text("✓", layoutNodeTotal + layoutNodeRatio6 - helperFunction5(0.8), layoutNodeTotal2 + helperFunction5(0.8), numericValue5, "#6ff2a8", "center", 900);
      helperFunction2({ x: layoutNodeTotal, y: layoutNodeTotal2, w: layoutNodeRatio6, h: layoutNodeValue15 }, btnTap(part), layoutNodeItem2 ? nodeText(layoutNodeItem2).trim() : "");
    });
    return Math.ceil(parts.length / cols2) * (layoutNodeValue15 + helperFunction5(0.55)) - helperFunction5(0.55);
  }
  if (hasCls(layoutNode2, "spec")) {
    var inner2 = measure(function () { return layoutChildren(layoutNode2, layoutNode3 + helperFunction5(1), layoutNode4 + helperFunction5(0.8), layoutNode5 - helperFunction5(2), helperFunction5(0.45)); });
    panel(layoutNode3, layoutNode4, layoutNode5, inner2 + helperFunction5(1.6), 10, grad(layoutNode3, layoutNode4, layoutNode5, inner2 + helperFunction5(1.6), [[0, "#071a31"], [1, "#142d47"]], true), "#33587c");
    getContextResult.fillStyle = styleVar(layoutNode2, "--tint") || dataObject.blue; getContextResult.fillRect(layoutNode3 + 12, layoutNode4, layoutNode5 - 24, 3);
    layoutChildren(layoutNode2, layoutNode3 + helperFunction5(1), layoutNode4 + helperFunction5(0.8), layoutNode5 - helperFunction5(2), helperFunction5(0.45));
    return inner2 + helperFunction5(1.6);
  }
  if (hasCls(layoutNode2, "showcase")) {
    var layoutNodeValue16 = helperFunction5(9.5);
    var createRadialGradientResult = getContextResult.createRadialGradient(layoutNode3 + layoutNode5 / 2, layoutNode4 + layoutNodeValue16 / 2, 10, layoutNode3 + layoutNode5 / 2, layoutNode4 + layoutNodeValue16 / 2, layoutNode5 * 0.55);
    createRadialGradientResult.addColorStop(0, "rgba(68,180,255,.28)"); createRadialGradientResult.addColorStop(1, "rgba(68,180,255,0)");
    getContextResult.fillStyle = createRadialGradientResult; getContextResult.fillRect(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue16);
    var layoutNodeItem13 = layoutNode2.children.filter(function (child) { return child.tag === "img"; })[0];
    if (layoutNodeItem13) drawImgContain(layoutNodeItem13.attrs.src || spriteSrc(layoutNodeItem13.attrs["data-lazy"] || ""), layoutNode3 + layoutNode5 * 0.22, layoutNode4 + helperFunction5(0.4), layoutNode5 * 0.56, layoutNodeValue16 - helperFunction5(1.4));
    var layoutNodeItem14 = layoutNode2.children.filter(function (child) { return child.tag === "em"; })[0];
    if (layoutNodeItem14) text(nodeText(layoutNodeItem14).trim(), layoutNode3 + layoutNode5 / 2, layoutNode4 + layoutNodeValue16 - helperFunction5(0.55), numericValue5 * 0.8, dataObject.faint, "center", 700);
    return layoutNodeValue16;
  }
  if (hasCls(layoutNode2, "specrow")) {
    var layoutNodeItem15 = layoutNode2.children.filter(function (child) { return child.tag === "span"; })[0];
    var layoutNodeItem16 = layoutNode2.children.filter(function (child) { return child.tag === "small"; })[0];
    text(layoutNodeItem15 ? nodeText(layoutNodeItem15).trim() : "", layoutNode3, layoutNode4 + helperFunction5(0.7), numericValue5 * 0.95, "#b9d6f2", "left", 800);
    if (layoutNodeItem16) text(nodeText(layoutNodeItem16).trim(), layoutNode3 + layoutNode5, layoutNode4 + helperFunction5(0.7), numericValue5 * 0.85, "#7ef0c9", "right", 800);
    return helperFunction5(1.4);
  }
  if (hasCls(layoutNode2, "bars")) {
    var layoutNode4Value2 = layoutNode4;
    layoutNode2.children.forEach(function (child) {
      var layoutNodeItem = child.children.filter(function (child) { return child.tag === "span"; })[0];
      var layoutNodeItem2 = child.children.filter(function (child) { return child.tag === "i"; })[0];
      var layoutNodeItem3 = child.children.filter(function (child) { return child.tag === "b"; })[0];
      text(layoutNodeItem ? nodeText(layoutNodeItem).trim() : "", layoutNode3, layoutNode4Value2 + helperFunction5(0.7), fitSize(layoutNodeItem ? nodeText(layoutNodeItem).trim() : "", helperFunction5(5), numericValue5 * 0.85, 800), dataObject.dim, "left", 800);
      var layoutNodeTotal = layoutNode3 + helperFunction5(5.2), layoutNodeDifference = layoutNode5 - helperFunction5(8.2);
      panel(layoutNodeTotal, layoutNode4Value2 + helperFunction5(0.35), layoutNodeDifference, helperFunction5(0.7), helperFunction5(0.35), "#0a1c33");
      var layoutNodeNumericValue = 0;
      if (layoutNodeItem2 && layoutNodeItem2.children[0]) { var matchResult = (layoutNodeItem2.children[0].attrs.style || "").match(/width:\s*([\d.]+)%/); layoutNodeNumericValue = matchResult ? +matchResult[1] / 100 : 0; }
      if (layoutNodeNumericValue > 0) panel(layoutNodeTotal, layoutNode4Value2 + helperFunction5(0.35), layoutNodeDifference * clamp(layoutNodeNumericValue, 0, 1), helperFunction5(0.7), helperFunction5(0.35), dataObject.blue);
      text(layoutNodeItem3 ? nodeText(layoutNodeItem3).trim() : "", layoutNode3 + layoutNode5, layoutNode4Value2 + helperFunction5(0.7), numericValue5 * 0.85, "#fff", "right", 900, true);
      layoutNode4Value2 += helperFunction5(1.5);
    });
    return layoutNode4Value2 - layoutNode4;
  }
  /* 宝箱选卡 */
  if (hasCls(layoutNode2, "choices")) {
    var cards = layoutNode2.children.filter(function (child) { return child.tag === "button"; });
    var portrait = numericValue2 > numericValue, layoutNodeValue17 = helperFunction5(0.6);
    if (portrait) {
      var layoutNode4Value3 = layoutNode4;
      cards.forEach(function (card) { layoutNode4Value3 += layoutChoiceCard(card, layoutNode3, layoutNode4Value3, layoutNode5) + layoutNodeValue17; });
      return layoutNode4Value3 - layoutNode4 - layoutNodeValue17;
    }
    var layoutNodeRatio7 = (layoutNode5 - layoutNodeValue17 * (cards.length - 1)) / cards.length, maxH = 0;
    cards.forEach(function (card, layoutNodeIndex) { maxH = Math.max(maxH, measure(function () { return layoutChoiceCard(card, 0, 0, layoutNodeRatio7); })); });
    cards.forEach(function (card, layoutNodeIndex) { layoutChoiceCard(card, layoutNode3 + layoutNodeIndex * (layoutNodeRatio7 + layoutNodeValue17), layoutNode4, layoutNodeRatio7, maxH); });
    return maxH;
  }
  /* 通用按钮 */
  if (layoutNode2.tag === "button") {
    if (isShareBtn(layoutNode2)) return 0;
    if (hasCls(layoutNode2, "tohome")) {
      var layoutNodeValue18 = helperFunction5(2.2), label2 = nodeText(layoutNode2).trim();
      text(label2, layoutNode3 + layoutNode5 / 2, layoutNode4 + layoutNodeValue18 / 2, numericValue5 * 0.92, "#bccfe9", "center", 800);
      font(numericValue5 * 0.92, 800); var width = getContextResult.measureText(label2).width;
      getContextResult.strokeStyle = "#bccfe9"; getContextResult.beginPath();
      getContextResult.moveTo(layoutNode3 + layoutNode5 / 2 - width / 2, layoutNode4 + layoutNodeValue18 / 2 + numericValue5 * 0.62); getContextResult.lineTo(layoutNode3 + layoutNode5 / 2 + width / 2, layoutNode4 + layoutNodeValue18 / 2 + numericValue5 * 0.62); getContextResult.stroke();
      helperFunction2({ x: layoutNode3 + layoutNode5 / 2 - width / 2 - 16, y: layoutNode4, w: width + 32, h: layoutNodeValue18 }, btnTap(layoutNode2), label2);
      return layoutNodeValue18;
    }
    if (layoutNode2.children.some(function (child) { return child.tag === "img"; })) {   // journeys 存档行
      var layoutNodeValue19 = helperFunction5(3.9); cardBg(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue19);
      var layoutNodeItem17 = layoutNode2.children.filter(function (child) { return child.tag === "img"; })[0];
      drawImgContain(layoutNodeItem17.attrs.src || spriteSrc(layoutNodeItem17.attrs["data-lazy"] || ""), layoutNode3 + helperFunction5(0.5), layoutNode4 + helperFunction5(0.4), helperFunction5(3.6), layoutNodeValue19 - helperFunction5(0.8));
      var layoutNodeItem18 = layoutNode2.children.filter(function (child) { return child.tag === "span"; })[0];
      if (layoutNodeItem18) {
        var layoutNodeItem19 = layoutNodeItem18.children.filter(function (child) { return child.tag === "b"; })[0];
        var layoutNodeItem20 = layoutNodeItem18.children.filter(function (child) { return child.tag === "small"; })[0];
        text(layoutNodeItem19 ? nodeText(layoutNodeItem19).trim() : "", layoutNode3 + helperFunction5(4.6), layoutNode4 + helperFunction5(1.15), numericValue5 * 1.02, "#fff", "left", 900);
        if (layoutNodeItem20) text(nodeText(layoutNodeItem20).trim(), layoutNode3 + helperFunction5(4.6), layoutNode4 + helperFunction5(2.6), fitSize(nodeText(layoutNodeItem20).trim(), layoutNode5 - helperFunction5(6.4), numericValue5 * 0.82, 700), dataObject.dim, "left", 700);
      }
      glyph("angle", layoutNode3 + layoutNode5 - helperFunction5(1.1), layoutNode4 + layoutNodeValue19 / 2, numericValue5 * 1.1, "#9fc3e8");
      helperFunction2({ x: layoutNode3, y: layoutNode4, w: layoutNode5, h: layoutNodeValue19 }, btnTap(layoutNode2), nodeText(layoutNode2).trim());
      return layoutNodeValue19;
    }
    var layoutNodeValue20 = helperFunction5(2.5);
    drawButton({ x: layoutNode3, y: layoutNode4, w: layoutNode5, h: layoutNodeValue20 }, nodeText(layoutNode2).trim(), btnKind(layoutNode2),
      { disabled: layoutNode2.attrs.disabled != null, id: layoutNode2.attrs["data-action"] || layoutNode2.attrs.id, onTap: btnTap(layoutNode2) });
    return layoutNodeValue20;
  }
  /* 段落类 */
  if (layoutNode2.tag === "p" || hasCls(layoutNode2, "lead") || hasCls(layoutNode2, "fine") || hasCls(layoutNode2, "boardTip") ||
      hasCls(layoutNode2, "qualityHint") || hasCls(layoutNode2, "saveError") || hasCls(layoutNode2, "defenseRecord") ||
      hasCls(layoutNode2, "listenStage") || hasCls(layoutNode2, "tagline") || hasCls(layoutNode2, "pendingScore") ||
      hasCls(layoutNode2, "nameNotice") || hasCls(layoutNode2, "lastStrike")) {
    var isLead = hasCls(layoutNode2, "lead") || hasCls(layoutNode2, "pendingScore");
    var layoutNodeChosenValue2 = hasCls(layoutNode2, "saveError") ? "#ffb3a8" : isLead ? "#d9efff" : dataObject.dim;
    if (hasCls(layoutNode2, "lastStrike")) {
      var layoutNodeValue21 = helperFunction5(3.4); panel(layoutNode3, layoutNode4, layoutNode5, layoutNodeValue21, 10, "#3a1626", "#a84a6e");
      layoutChildren(layoutNode2, layoutNode3 + helperFunction5(0.85), layoutNode4 + helperFunction5(0.5), layoutNode5 - helperFunction5(1.7), helperFunction5(0.3));
      return layoutNodeValue21;
    }
    return para(nodeText(layoutNode2).trim(), layoutNode3, layoutNode4, layoutNode5, isLead ? numericValue5 : numericValue5 * 0.86, layoutNodeChosenValue2, helperFunction5(1.4),
      hasCls(layoutNode2, "boardTip") ? "center" : "left", isLead ? 800 : 700);
  }
  if (layoutNode2.tag === "h2") return inlineBlock(layoutNode2, layoutNode3, layoutNode4, layoutNode5, numericValue5 * 1.45, "#fff", "left", 900, helperFunction5(1.9));
  if (layoutNode2.tag === "h1") return inlineBlock(layoutNode2, layoutNode3, layoutNode4, layoutNode5, numericValue5 * 1.7, "#fff", "left", 900, helperFunction5(2.1));
  if (layoutNode2.tag === "img") { drawImgContain(layoutNode2.attrs.src || spriteSrc(layoutNode2.attrs["data-lazy"] || ""), layoutNode3, layoutNode4, layoutNode5, helperFunction5(6)); return helperFunction5(6); }
  if (layoutNode2.tag === "input") return 0;   // 自由输入禁用（昵称走预设点选）
  if (layoutNode2.tag === "form" && hasCls(layoutNode2, "nameForm")) return layoutAliasForm(layoutNode2, layoutNode3, layoutNode4, layoutNode5);
  if (hasCls(layoutNode2, "config") || hasCls(layoutNode2, "viewOptions") || hasCls(layoutNode2, "soundOptions") ||
      hasCls(layoutNode2, "mixControls") || hasCls(layoutNode2, "research") || hasCls(layoutNode2, "journeys") ||
      hasCls(layoutNode2, "studyRows") || hasCls(layoutNode2, "ownedSkills") || layoutNode2.tag === "div" || layoutNode2.tag === "section" ||
      layoutNode2.tag === "form" || layoutNode2.tag === "span") {
    /* 纯内联容器：无块级子元素时按一行/段落 */
    var blockKids = layoutNode2.children.some(function (child) {
      return ["div", "section", "button", "p", "form", "details", "label", "h2"].indexOf(child.tag) >= 0;
    });
    if (!blockKids && nodeText(layoutNode2).trim()) {
      return inlineBlock(layoutNode2, layoutNode3, layoutNode4, layoutNode5, numericValue5 * 0.95, styleColor(layoutNode2) || dataObject.text, "left", 800, helperFunction5(1.4));
    }
    return layoutChildren(layoutNode2, layoutNode3, layoutNode4, layoutNode5, helperFunction5(0.5));
  }
  return layoutChildren(layoutNode2, layoutNode3, layoutNode4, layoutNode5, helperFunction5(0.5));
}

/* 滑杆 → 点选档位（点轨道定档，± 微调） */
function layoutSlider(layoutSlider2, input, label, layoutSlider3, layoutSlider4, layoutSlider5) {
  var height = helperFunction5(2.6), layoutSliderFallbackValue = +input.attrs.min || 0, layoutSliderFallbackValue2 = +input.attrs.max || 100;
  var step = +input.attrs.step || 5, layoutSliderFallbackValue3 = +input.attrs.value || 0;
  var layoutSliderItem = layoutSlider2.children.filter(function (child) { return child.tag === "output"; })[0];
  var outTxt = layoutSliderItem ? nodeText(layoutSliderItem).trim() : layoutSliderFallbackValue3 + "%";
  panel(layoutSlider3, layoutSlider4, layoutSlider5, height, 8, "rgba(13,33,56,.55)", "rgba(44,74,107,.45)");
  text(label, layoutSlider3 + helperFunction5(0.8), layoutSlider4 + height / 2, fitSize(label, layoutSlider5 * 0.3, numericValue5 * 0.95, 800), "#eaf6ff", "left", 800);
  var layoutSliderTotal = layoutSlider3 + layoutSlider5 * 0.34, layoutSliderProduct = layoutSlider5 * 0.48, layoutSliderTotal2 = layoutSlider4 + height / 2;
  panel(layoutSliderTotal, layoutSliderTotal2 - 3, layoutSliderProduct, 6, 3, "#33587c");
  var clampedValue = clamp((layoutSliderFallbackValue3 - layoutSliderFallbackValue) / (layoutSliderFallbackValue2 - layoutSliderFallbackValue), 0, 1);
  panel(layoutSliderTotal, layoutSliderTotal2 - 3, layoutSliderProduct * clampedValue, 6, 3, dataObject.gold);
  getContextResult.beginPath(); getContextResult.arc(layoutSliderTotal + layoutSliderProduct * clampedValue, layoutSliderTotal2, helperFunction5(0.52), 0, 6.29);
  getContextResult.fillStyle = "#ffe259"; getContextResult.fill(); getContextResult.strokeStyle = "#8a5a00"; getContextResult.lineWidth = 2; getContextResult.stroke();
  text(outTxt, layoutSlider3 + layoutSlider5 - helperFunction5(0.7), layoutSliderTotal2, numericValue5 * 0.9, "#ffe2a8", "right", 900, true);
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
  helperFunction2({ x: layoutSliderTotal - 14, y: layoutSlider4, w: layoutSliderProduct + 28, h: height }, function (layoutSlider2) {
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
    layoutAliasForm3, layoutAliasForm4Value + helperFunction5(0.7), numericValue5, "#eaf6ff", "left", 900);
  layoutAliasForm4Value += helperFunction5(1.6);
  var element = byId("nickname");
  var current = aliasPick || (element && element.value) || "";
  var boxH = helperFunction5(2.7);
  panel(layoutAliasForm3, layoutAliasForm4Value, layoutAliasForm5, boxH, 10, "#07182d", "#56c8ee");
  text(current || (isZh() ? "尚未选择" : "Not selected"), layoutAliasForm3 + layoutAliasForm5 / 2, layoutAliasForm4Value + boxH / 2,
    numericValue5 * 1.2, current ? "#ffe259" : dataObject.faint, "center", 900);
  layoutAliasForm4Value += boxH + helperFunction5(0.7);
  var cols = 3, layoutAliasFormRatio = (layoutAliasForm5 - helperFunction5(0.55) * (cols - 1)) / cols, layoutAliasFormValue = helperFunction5(2.3);
  PRESET_NAMES.forEach(function (name, layoutAliasFormIndex) {
    var layoutAliasFormTotal = layoutAliasForm3 + (layoutAliasFormIndex % cols) * (layoutAliasFormRatio + helperFunction5(0.55)), layoutAliasFormTotal2 = layoutAliasForm4Value + Math.floor(layoutAliasFormIndex / cols) * (layoutAliasFormValue + helperFunction5(0.55));
    drawButton({ x: layoutAliasFormTotal, y: layoutAliasFormTotal2, w: layoutAliasFormRatio, h: layoutAliasFormValue }, name, "chip",
      { active: current === name, fontSize: numericValue5 * 0.92, onTap: function () { aliasPick = name; dirty = true; } });
  });
  layoutAliasForm4Value += Math.ceil(PRESET_NAMES.length / cols) * (layoutAliasFormValue + helperFunction5(0.55));
  layoutAliasForm2.children.forEach(function (child) {
    if (child.tag === "p") layoutAliasForm4Value += layoutNode(child, layoutAliasForm3, layoutAliasForm4Value, layoutAliasForm5) + helperFunction5(0.45);
  });
  var errTxt = helperFunction("nameError");
  if (errTxt) { layoutAliasForm4Value += para(errTxt, layoutAliasForm3, layoutAliasForm4Value, layoutAliasForm5, numericValue5 * 0.88, "#ffb3a8", helperFunction5(1.35)) + helperFunction5(0.4); }
  var layoutAliasFormItem = layoutAliasForm2.children.filter(function (child) { return hasCls(child, "bar-actions"); })[0];
  if (layoutAliasFormItem) layoutAliasForm4Value += layoutNode(layoutAliasFormItem, layoutAliasForm3, layoutAliasForm4Value, layoutAliasForm5);
  return layoutAliasForm4Value - layoutAliasForm4;
}
/* 宝箱选卡 */
function layoutChoiceCard(layoutChoiceCard2, layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5, fixedH) {
  var shade = styleVar(layoutChoiceCard2, "--shade") || dataObject.blue;
  var inner = measure(function () { return choiceInner(layoutChoiceCard2, layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5); });
  var layoutChoiceCardFallbackValue = fixedH || inner;
  panel(layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5, layoutChoiceCardFallbackValue, 12, grad(layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5, layoutChoiceCardFallbackValue, [[0, "#1a3a5e"], [1, "#0b1930"]], true), shade);
  getContextResult.fillStyle = shade; getContextResult.fillRect(layoutChoiceCard3 + 14, layoutChoiceCard4, layoutChoiceCard5 - 28, 3);
  choiceInner(layoutChoiceCard2, layoutChoiceCard3, layoutChoiceCard4, layoutChoiceCard5);
  helperFunction2({ x: layoutChoiceCard3, y: layoutChoiceCard4, w: layoutChoiceCard5, h: layoutChoiceCardFallbackValue }, btnTap(layoutChoiceCard2), nodeText(layoutChoiceCard2).trim().slice(0, 24));
  return layoutChoiceCardFallbackValue;
}
function choiceInner(choiceInner2, choiceInner3, choiceInner4, choiceInner5) {
  var choiceInnerValue = helperFunction5(0.85), choiceInnerTotal = choiceInner4 + helperFunction5(0.7), choiceInnerDifference = choiceInner5 - choiceInnerValue * 2;
  var header = choiceInner2.children.filter(function (child) { return child.tag === "header"; })[0];
  if (header) {
    var parts = header.children.filter(function (child) { return child.tag !== "#text"; });
    if (parts[0]) text(nodeText(parts[0]).trim(), choiceInner3 + choiceInnerValue, choiceInnerTotal + helperFunction5(0.6), numericValue5 * 0.9, "#9fc3e8", "left", 900);
    var last = parts[parts.length - 1];
    if (last && last !== parts[0]) text(nodeText(last).trim(), choiceInner3 + choiceInner5 - choiceInnerValue, choiceInnerTotal + helperFunction5(0.6), numericValue5 * 0.85,
      styleColor(last) || "#7ef0c9", "right", 800);
    choiceInnerTotal += helperFunction5(1.35);
  }
  var painting = choiceInner2.children.filter(function (child) { return hasCls(child, "painting"); })[0];
  var perk = choiceInner2.children.filter(function (child) { return hasCls(child, "perkText"); })[0];
  var portrait = numericValue2 > numericValue;
  var imgSize = portrait ? helperFunction5(6.2) : Math.min(choiceInnerDifference * 0.92, helperFunction5(8.5));
  if (painting) {
    var tile = painting.children.filter(function (child) { return child.tag === "canvas"; })[0];
    var choiceInnerChosenValue = portrait ? choiceInner3 + choiceInnerValue : choiceInner3 + (choiceInner5 - imgSize) / 2;
    if (tile) {
      var choiceInnerValue2 = helperFunction4(spriteSrc("talents-6"));
      if (choiceInnerValue2) {
        var choiceInnerRatio = (choiceInnerValue2.naturalWidth || choiceInnerValue2.width) / 6, choiceInnerFallbackValue = +tile.attrs["data-tile"] || 0;
        getContextResult.save(); helperFunction3(choiceInnerChosenValue, choiceInnerTotal, imgSize, imgSize, 10); (window.__erClip || function (choiceInner2) { try { choiceInner2.clip(); } catch (choiceInnerEntry) {} })(getContextResult);
        getContextResult.drawImage(choiceInnerValue2, (choiceInnerFallbackValue % 6) * choiceInnerRatio + 3, Math.floor(choiceInnerFallbackValue / 6) * choiceInnerRatio + 3, choiceInnerRatio - 6, choiceInnerRatio - 6, choiceInnerChosenValue, choiceInnerTotal, imgSize, imgSize);
        getContextResult.restore();
      } else if (tile.attrs["data-icon"]) drawImgContain(spriteSrc(tile.attrs["data-icon"]), choiceInnerChosenValue, choiceInnerTotal, imgSize, imgSize);
    } else drawImgContain(spriteSrc("form-support-1"), choiceInnerChosenValue, choiceInnerTotal, imgSize, imgSize);
    var grades = painting.children.filter(function (child) { return hasCls(child, "grades"); })[0];
    if (grades) grades.children.forEach(function (child, choiceInnerIndex) {
      getContextResult.fillStyle = hasCls(child, "active") ? dataObject.gold : "#33587c";
      getContextResult.fillRect(choiceInnerChosenValue + choiceInnerIndex * helperFunction5(1.15), choiceInnerTotal + imgSize - helperFunction5(0.55), helperFunction5(0.95), helperFunction5(0.3));
    });
  }
  var choiceInnerChosenValue2 = portrait ? choiceInner3 + choiceInnerValue + imgSize + helperFunction5(0.8) : choiceInner3 + choiceInnerValue;
  var choiceInnerChosenValue3 = portrait ? choiceInnerDifference - imgSize - helperFunction5(0.8) : choiceInnerDifference;
  var choiceInnerTotalValue = choiceInnerTotal;
  if (perk) {
    perk.children.forEach(function (child) {
      if (child.tag === "b") choiceInnerTotalValue += inlineBlock(child, choiceInnerChosenValue2, choiceInnerTotalValue, choiceInnerChosenValue3, numericValue5 * 1.18, "#fff", portrait ? "left" : "center", 900, helperFunction5(1.5));
      else if (child.tag === "p") choiceInnerTotalValue += para(nodeText(child).trim(), choiceInnerChosenValue2, choiceInnerTotalValue, choiceInnerChosenValue3, numericValue5 * 0.88, "#cce7ff", helperFunction5(1.3), portrait ? "left" : "center", 700);
      else if (child.tag === "div") choiceInnerTotalValue += inlineBlock(child, choiceInnerChosenValue2, choiceInnerTotalValue, choiceInnerChosenValue3, numericValue5 * 0.9, "#ffe2a8", portrait ? "left" : "center", 900, helperFunction5(1.35));
      else if (child.tag === "small") choiceInnerTotalValue += para(nodeText(child).trim(), choiceInnerChosenValue2, choiceInnerTotalValue, choiceInnerChosenValue3, numericValue5 * 0.8, "#7ef0c9", helperFunction5(1.2), portrait ? "left" : "center", 700);
    });
  }
  choiceInnerTotal = Math.max(choiceInnerTotal + imgSize, choiceInnerTotalValue) + helperFunction5(0.55);
  var strong = choiceInner2.children.filter(function (child) { return child.tag === "strong"; })[0];
  if (strong) {
    drawButton({ x: choiceInner3 + choiceInnerValue, y: choiceInnerTotal, w: choiceInnerDifference, h: helperFunction5(2.3) }, nodeText(strong).trim(), "go", { fontSize: numericValue5 });
    choiceInnerTotal += helperFunction5(2.3);
  }
  return choiceInnerTotal - choiceInner4 + helperFunction5(0.75);
}
/* 弹窗屏（整页） */
var popupBodyRect = null;
function drawPopup() {
  var mode = (byId("popup") && byId("popup").className) || "";
  if (mode !== lastMode) { lastMode = mode; scrollY = 0; }
  numericValue5 = (mode === "board" || mode === "alias") ? clamp(numericValue2 * 0.0195, 14, 18)
    : mode === "armory" ? clamp(Math.min(numericValue2 * 0.0202, numericValue * 0.0166), 13, 21)
    : mode === "guide" ? clamp(numericValue * 0.0264, 14, 19)
    : mode === "settings" ? clamp(numericValue * 0.0257, 14, 18.5)
    : clamp(numericValue * 0.033, 14, 26);
  /* 背景：原 home 模糊感以暗罩+封面低透明近似 */
  getContextResult.fillStyle = "rgba(3,12,30,.80)"; getContextResult.fillRect(0, 0, numericValue, numericValue2);
  var pwCap = { board: 560, alias: 560, armory: 960, settings: 650, guide: 650, result: 680,
    pause: 480, base: 660, saves: 635, confirm: 406, draft: 970, paths: 890, book: 890 }[mode] || 890;
  var popupComputedValue = Math.min(numericValue * 0.94, pwCap), popupRatio = (numericValue - popupComputedValue) / 2;
  var bodyHTML = byId("body") ? (byId("body").innerHTML || "") : "";
  var nodes = parseHTML(bodyHTML);
  var clampedValue = clamp(numericValue2 * 0.03, 16, 34);
  var headH = helperFunction5(4.4);
  var contentH = measure(function () {
    return layoutChildren({ children: nodes }, popupRatio + clampedValue, 0, popupComputedValue - clampedValue * 2, helperFunction5(0.55));
  });
  var maxH = numericValue2 - safe.top - safe.bottom - numericValue2 * 0.04;
  var popupComputedValue2 = Math.min(maxH, headH + contentH + clampedValue * 1.4);
  var popupTotal = safe.top + (numericValue2 - safe.top - safe.bottom - popupComputedValue2) / 2;
  getContextResult.save();
  getContextResult.shadowColor = "rgba(3,10,28,.6)"; getContextResult.shadowBlur = 34; getContextResult.shadowOffsetY = 14;
  panel(popupRatio, popupTotal, popupComputedValue, popupComputedValue2, 15, grad(popupRatio, popupTotal, popupComputedValue, popupComputedValue2, [[0, "#0e2c4e"], [0.36, "#091f38"], [0.82, "#07182c"], [1, "#0a213e"]], true), "#4e7090");
  getContextResult.restore();
  getContextResult.fillStyle = "#67e6ff"; getContextResult.fillRect(popupRatio + 16, popupTotal, popupComputedValue - 32, 3);
  /* 标题 */
  text(helperFunction("sub"), popupRatio + clampedValue, popupTotal + clampedValue * 0.72, numericValue5 * 0.8, "#6fd8f2", "left", 800);
  var title = helperFunction("popupTitle");
  getContextResult.save(); getContextResult.translate(popupRatio + clampedValue, popupTotal + clampedValue * 0.72 + helperFunction5(1.55)); getContextResult.transform(1, 0, -0.14, 1, 0, 0);
  text(title, 0, 0, fitSize(title, popupComputedValue - clampedValue * 2 - helperFunction5(3.4), numericValue5 * 1.6, 900), "#fff", "left", 900); getContextResult.restore();
  if (shown("close")) {
    var popupDataObject = { x: popupRatio + popupComputedValue - clampedValue - helperFunction5(2.5), y: popupTotal + clampedValue * 0.55, w: helperFunction5(2.5), h: helperFunction5(2.5) };
    bezel(popupDataObject, "close", "", function () { window.__ER_MENU_BUTTON?.(undefined, "close"); });
  }
  var bodyY = popupTotal + headH, bodyH = popupComputedValue2 - headH - clampedValue * 0.7;
  popupBodyRect = { x: popupRatio, y: bodyY, w: popupComputedValue, h: bodyH };
  scrollMax = Math.max(0, contentH - bodyH);
  scrollY = clamp(scrollY, 0, scrollMax);
  getContextResult.save(); getContextResult.beginPath(); getContextResult.rect(popupRatio + 2, bodyY, popupComputedValue - 4, bodyH); (window.__erClip || function (popup) { try { popup.clip(); } catch (popupEntry) {} })(getContextResult);
  var savedHits = hits.length;
  layoutChildren({ children: nodes }, popupRatio + clampedValue, bodyY - scrollY, popupComputedValue - clampedValue * 2, helperFunction5(0.55));
  for (var savedHitsValue = savedHits; savedHitsValue < hits.length; savedHitsValue++) hits[savedHitsValue].scroll = true;
  getContextResult.restore();
  if (scrollMax > 0) {
    var barH = Math.max(36, bodyH * bodyH / contentH);
    panel(popupRatio + popupComputedValue - 9, bodyY + (bodyH - barH) * (scrollY / scrollMax), 5, barH, 2.5, "#456a8b");
  }
}

/* ---------- 主界面 / Feed ---------- */
function drawCoverBg(coverBg) {
  var portrait = numericValue2 > numericValue;
  getContextResult.fillStyle = "#061730"; getContextResult.fillRect(0, 0, numericValue, numericValue2);
  if (portrait) {
    /* 原 CSS 竖屏: .poster{height:67%;object-position:74% center} */
    if (!drawImgCover(spriteSrc("cover"), 0, 0, numericValue, numericValue2 * 0.67, 0.74, 0.5)) {
      getContextResult.fillStyle = grad(0, 0, numericValue, numericValue2, [[0, "#1b4a7a"], [1, "#0a1c33"]]); getContextResult.fillRect(0, 0, numericValue, numericValue2);
    }
    /* .coverMist 竖屏渐变原值 */
    var createLinearGradientResult = getContextResult.createLinearGradient(0, 0, 0, numericValue2);
    createLinearGradientResult.addColorStop(0, "rgba(0,17,38,.36)"); createLinearGradientResult.addColorStop(0.13, "rgba(0,17,38,0)");
    createLinearGradientResult.addColorStop(0.35, "rgba(0,17,38,0)"); createLinearGradientResult.addColorStop(0.49, "rgba(7,26,57,.42)");
    createLinearGradientResult.addColorStop(0.67, "#061730"); createLinearGradientResult.addColorStop(1, "#061730");
    getContextResult.fillStyle = createLinearGradientResult; getContextResult.fillRect(0, 0, numericValue, numericValue2);
  } else {
    if (!drawImgCover(spriteSrc("cover"), 0, 0, numericValue, numericValue2, 0.65, 0.38)) {
      getContextResult.fillStyle = grad(0, 0, numericValue, numericValue2, [[0, "#1b4a7a"], [1, "#0a1c33"]]); getContextResult.fillRect(0, 0, numericValue, numericValue2);
    }
    var createLinearGradientResult2 = getContextResult.createLinearGradient(0, numericValue2 * 0.42, 0, numericValue2);
    createLinearGradientResult2.addColorStop(0, "rgba(6,22,44,0)"); createLinearGradientResult2.addColorStop(0.55, "rgba(6,22,44,.42)"); createLinearGradientResult2.addColorStop(1, "rgba(4,16,34,.94)");
    getContextResult.fillStyle = createLinearGradientResult2; getContextResult.fillRect(0, 0, numericValue, numericValue2);
  }
  if (coverBg) { getContextResult.fillStyle = "rgba(4,16,34," + coverBg + ")"; getContextResult.fillRect(0, 0, numericValue, numericValue2); }
  /* cinders 火星 */
  var coverBgRatio = performance.now() / 1000;
  getContextResult.fillStyle = "rgba(255,190,90,.75)";
  for (var coverBgNumericValue = 0; coverBgNumericValue < 26; coverBgNumericValue++) {
    var coverBgTotal = ((coverBgNumericValue * 31.371) % 99) / 100 * numericValue + Math.sin(coverBgRatio * 0.7 + coverBgNumericValue) * 6;
    var coverBgDifference = numericValue2 - ((coverBgRatio * (26 + (coverBgNumericValue % 13) * 4) + coverBgNumericValue * 173) % (numericValue2 * 0.72));
    getContextResult.globalAlpha = 0.25 + 0.5 * ((coverBgNumericValue * 37) % 10) / 10;
    getContextResult.beginPath(); getContextResult.arc(coverBgTotal, coverBgDifference, 0.9 + (coverBgNumericValue % 3) * 0.5, 0, 6.29); getContextResult.fill();
  }
  getContextResult.globalAlpha = 1;
}
function drawTools(inCombat) {
  var portrait = numericValue2 > numericValue;
  var toolsComputedValue = Math.max(safe.top + 6, portrait && !inCombat ? numericValue2 * 0.02 : 2.65 * numericValue4);
  var toolsProduct = 6.12 * numericValue4;
  var toolsProduct2 = 1.1 * numericValue4;
  var items = [];
  if (!inCombat && byId("language")) items.push({ id: "language", icon: "globe" });
  if (inCombat && shown("pause")) items.push({ id: "pause", icon: "pause" });
  if (!inCombat && shown("map")) items.push({ id: "map", icon: "map", label: helperFunction("map") });
  if (shown("sound")) items.push({ id: "sound", icon: (byId("soundIcon") && byId("soundIcon").getAttribute("href") || "").indexOf("mute") >= 0 ? "mute" : "audio" });
  if (shown("settings")) items.push({ id: "settings", icon: "settings" });
  var totalW = items.reduce(function (accumulator, toolsItem) { return accumulator + (toolsItem.label ? toolsProduct * 2.1 : toolsProduct) + toolsProduct2; }, -toolsProduct2);
  var toolsDifference = numericValue - Math.max(safe.right + 6, portrait && !inCombat ? numericValue * 0.031 : 3.18 * numericValue4) - totalW;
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
  var portrait = numericValue2 > numericValue;
  var homeComputedValue = Math.max(safe.top + 6, portrait ? numericValue2 * 0.0186 : 2.65 * numericValue4);
  /* 指挥官档案 */
  var callsign = helperFunction("callsign"), stars = helperFunction("stars");
  font(2.1 * numericValue4, 900);
  var profW = Math.min(numericValue * 0.40, (portrait ? 13.5 * numericValue4 : 9.5 * numericValue4) + getContextResult.measureText(callsign).width);
  var prof = avoidAdjust({ x: Math.max(safe.left + 6, portrait ? numericValue * 0.031 : 3.18 * numericValue4), y: homeComputedValue, w: profW, h: 6.12 * numericValue4 });
  panel(prof.x, prof.y, prof.w, prof.h, prof.h * 0.22,
    grad(prof.x, prof.y, prof.w, prof.h, [[0, "#233e60"], [1, "#0b203d"]], true), "#b6f1ff");
  drawImgContain(elImgSrc(byId("pilot")) || spriteSrc("pilot0"), prof.x + 2, prof.y + 2, prof.h * 0.95, prof.h - 4);
  text(callsign, prof.x + prof.h * 1.02, prof.y + prof.h * 0.34, fitSize(callsign, prof.w - prof.h * 1.15, 2.05 * numericValue4, 900), "#fff", "left", 900);
  star(prof.x + prof.h * 1.18, prof.y + prof.h * 0.72, 1.05 * numericValue4, dataObject.gold);
  text(stars + " " + (isZh() ? "积分" : "Credits"), prof.x + prof.h * 1.48, prof.y + prof.h * 0.72, 1.75 * numericValue4, "#ffdf5b", "left", 900);
  helperFunction2(prof, function () {
    if (scene === "feed") enterDetailThen(function () { clickId("commander"); });
    else clickId("commander");
  }, callsign);
  drawTools(false);
  /* Logo */
  var logoY = portrait ? numericValue2 * 0.525 : numericValue2 * 0.30;
  getContextResult.save();
  getContextResult.translate(numericValue / 2, logoY);
  textShadow("E N D L E S S   R O A D", 0, -8.9 * numericValue4, 2.9 * numericValue4, "#eaf6ff", "center", 900);
  getContextResult.strokeStyle = dataObject.gold; getContextResult.lineWidth = 3;
  getContextResult.beginPath(); getContextResult.moveTo(-19 * numericValue4, -8.9 * numericValue4); getContextResult.lineTo(-13.5 * numericValue4, -8.9 * numericValue4);
  getContextResult.moveTo(13.5 * numericValue4, -8.9 * numericValue4); getContextResult.lineTo(19 * numericValue4, -8.9 * numericValue4); getContextResult.stroke();
  var logoSize = portrait ? Math.min(numericValue * 0.85, numericValue2 * 0.46) * 0.228 : numericValue2 * 0.17;
  getContextResult.transform(1, -0.035, -0.176, 1, 0, 0); /* skew(-10deg) rotate(-2deg) */
  font(logoSize, 900);
  var width = getContextResult.measureText("无尽").width, width2 = getContextResult.measureText("公路").width;
  getContextResult.lineJoin = "round";
  getContextResult.shadowColor = "rgba(0,20,50,.55)"; getContextResult.shadowBlur = 10; getContextResult.shadowOffsetY = 7;
  getContextResult.strokeStyle = "#23609b"; getContextResult.lineWidth = logoSize * 0.114;
  getContextResult.strokeText("无尽", -(width + width2) / 2, 0); getContextResult.strokeText("公路", -(width + width2) / 2 + width, 0);
  getContextResult.shadowBlur = 0; getContextResult.shadowOffsetY = 0;
  getContextResult.fillStyle = grad(0, -logoSize * 0.55, 0, logoSize * 0.55, [[0, "#ffffff"], [0.21, "#ffffff"], [0.49, "#e5f9ff"], [0.5, "#a6ddfe"], [0.77, "#ecfbff"], [1, "#ecfbff"]]);
  getContextResult.textAlign = "left"; getContextResult.textBaseline = "middle";
  getContextResult.fillText("无尽", -(width + width2) / 2, 0);
  getContextResult.fillStyle = grad(0, -logoSize * 0.55, 0, logoSize * 0.55, [[0, "#fffba4"], [0.15, "#fffba4"], [0.46, "#ffdc39"], [0.47, "#ffac11"], [0.83, "#ff6800"], [1, "#ff6800"]]);
  getContextResult.strokeStyle = "#973700"; getContextResult.lineWidth = logoSize * 0.057;
  getContextResult.strokeText("公路", -(width + width2) / 2 + width, 0);
  getContextResult.fillText("公路", -(width + width2) / 2 + width, 0);
  getContextResult.restore();
  /* 行动区 */
  var deck = Math.min(numericValue * 0.85, numericValue2 * 0.46);
  var playW = portrait ? deck : Math.min(numericValue * 0.44, 62 * numericValue4), playH = portrait ? deck * 0.17 : 10.5 * numericValue4;
  var playX = (numericValue - playW) / 2, playY = portrait ? numericValue2 * 0.605 : numericValue2 * 0.62;
  var tileGap = portrait ? deck * 0.033 : 2.2 * numericValue4, tileH = portrait ? deck * 0.126 : 12.1 * numericValue4;
  if (portrait) {
    var actionH = playH + tileGap + tileH;
    for (var homeConstantValue = 0; homeConstantValue < avoid.length; homeConstantValue++) {
      var area = avoid[homeConstantValue];
      if (area.x >= numericValue * 0.65 && area.y < playY + actionH && area.y + area.h > playY) {
        playW = Math.min(playW, area.x - playX - 6);
      }
    }
    playY = avoidAdjust({ x: playX, y: playY, w: playW, h: actionH }).y;
  }
  var mission = helperFunction("homeLocation") + (helperFunction("homeStars") ? " · " + helperFunction("homeStars") : "");
  var tagW = Math.max(24 * numericValue4, mission.length * 2.2 * numericValue4);
  getContextResult.save(); getContextResult.translate(numericValue / 2, playY - 1.6 * numericValue4);
  getContextResult.beginPath(); getContextResult.moveTo(-tagW / 2 + 8, -2.1 * numericValue4); getContextResult.lineTo(tagW / 2, -2.1 * numericValue4);
  getContextResult.lineTo(tagW / 2 - 8, 2.1 * numericValue4); getContextResult.lineTo(-tagW / 2, 2.1 * numericValue4); getContextResult.closePath();
  getContextResult.fillStyle = "#102c4a"; getContextResult.fill(); getContextResult.strokeStyle = "#56c8ee"; getContextResult.lineWidth = 1.2; getContextResult.stroke();
  text(mission, 0, 0, 2.15 * numericValue4, "#eaf6ff", "center", 900); getContextResult.restore();
  var play = { x: playX, y: playY, w: playW, h: playH };
  if (!portrait) play = avoidAdjust(play);
  drawButton(play, helperFunction("startText") || "开始游戏", "go", {
    fontSize: portrait ? numericValue2 * 0.036 : 4.37 * numericValue4, id: "play",
    onTap: function () { enterDetailThen(function () { clickId("play"); }); }
  });
  var tileY = playY + playH + tileGap;
  var tileW = portrait ? (playW - tileGap) / 2 : 13.4 * numericValue4;
  var tiles = [
    { id: "archives", img: elImgSrc(byId("homegun")), label: helperFunction("resumeLabel") },
    { id: "growth", img: elImgSrc(byId("homerival")), label: (byId("growth") ? nodeText(parseHTML(byId("growth").innerHTML)[0] || { children: [] }) : "") || helperFunction("growth") }
  ];
  tiles.forEach(function (tile, homeIndex) {
    var homeChosenValue = portrait ? playX + homeIndex * (tileW + tileGap)
      : numericValue / 2 + (homeIndex === 0 ? -playW / 2 - tileW - 3 * numericValue4 : playW / 2 + 3 * numericValue4);
    var homeChosenValue2 = portrait ? tileY : playY - 0.8 * numericValue4;
    var homeDataObject = { x: homeChosenValue, y: homeChosenValue2, w: tileW, h: tileH };
    if (!portrait) homeDataObject = avoidAdjust(homeDataObject);
    panel(homeDataObject.x, homeDataObject.y, homeDataObject.w, homeDataObject.h, 12, grad(homeDataObject.x, homeDataObject.y, homeDataObject.w, homeDataObject.h, [[0, "#1d4a73"], [1, "#0e2a47"]], true), homeIndex ? "#56c8ee" : "#4a7396");
    drawImgContain(tile.img, homeDataObject.x + homeDataObject.w * 0.04, homeDataObject.y - homeDataObject.h * 0.14, homeDataObject.w * 0.5, homeDataObject.h * 1.28);
    text(tile.label, homeDataObject.x + homeDataObject.w * 0.72, homeDataObject.y + homeDataObject.h / 2, fitSize(tile.label, homeDataObject.w * 0.52, 2.7 * numericValue4, 900), "#fff", "center", 900);
    helperFunction2(homeDataObject, function () {
      if (scene === "feed") enterDetailThen(function () { clickId(tile.id); });
      else clickId(tile.id);
    }, tile.label);
  });
  var helpY = portrait ? tileY + tileH + deck * 0.045 : numericValue2 - Math.max(safe.bottom + 10, 3.2 * numericValue4);
  font(2.15 * numericValue4, 800);
  glyph("drag", numericValue / 2 - getContextResult.measureText(helperFunction("tutorial")).width / 2 - 1.2 * numericValue4, helpY, 2.6 * numericValue4, dataObject.gold);
  textShadow(helperFunction("tutorial"), numericValue / 2 + 1.5 * numericValue4, helpY, 2.15 * numericValue4, "#eaf6ff", "center", 800);
  if (portrait) {
    var homeProduct = numericValue * 0.94;
    drawLeaderPanel((numericValue - homeProduct) / 2, helpY + deck * 0.077, homeProduct, deck * 0.502);
    return;
  }
  var panelRight = numericValue - Math.max(safe.right + 10, 3 * numericValue4);
  var actionRight = (numericValue + playW) / 2 + tileW + 5 * numericValue4;
  var sideWidth = Math.min(numericValue * 0.31, 450, panelRight - actionRight);
  if (sideWidth >= 27 * numericValue4) {
    drawLeaderPanel(panelRight - sideWidth, Math.max(safe.top + 12 * numericValue4, numericValue2 * 0.14), sideWidth, numericValue2 * 0.68);
  } else {
    var panelTop = playY + Math.max(playH, tileH) + 2 * numericValue4;
    var panelWidth = Math.min(numericValue * 0.31, 450);
    drawLeaderPanel(panelRight - panelWidth, panelTop, panelWidth, numericValue2 - safe.bottom - panelTop - 2 * numericValue4);
  }
}
function drawLeaderPanel(leaderPanel, leaderPanel2, leaderPanel3, leaderPanel4) {
  if (leaderPanel4 < 12 * numericValue4) return;
  panel(leaderPanel, leaderPanel2, leaderPanel3, leaderPanel4, 14, "rgba(7,28,51,.94)", "#739fbc");
  getContextResult.save(); helperFunction3(leaderPanel, leaderPanel2, leaderPanel3, leaderPanel4, 14); (window.__erClip || function (leaderPanel) { try { leaderPanel.clip(); } catch (leaderPanelEntry) {} })(getContextResult);
  getContextResult.strokeStyle = "rgba(90,140,190,.055)"; getContextResult.lineWidth = 6;
  for (var leaderPanelDifference = leaderPanel - leaderPanel4; leaderPanelDifference < leaderPanel + leaderPanel3; leaderPanelDifference += 22) {
    getContextResult.beginPath(); getContextResult.moveTo(leaderPanelDifference, leaderPanel2 + leaderPanel4); getContextResult.lineTo(leaderPanelDifference + leaderPanel4 * 0.55, leaderPanel2); getContextResult.stroke();
  }
  getContextResult.fillStyle = "#efc066"; getContextResult.fillRect(leaderPanel, leaderPanel2, leaderPanel3, 2);
  getContextResult.fillStyle = "#112e4d"; getContextResult.fillRect(leaderPanel, leaderPanel2, leaderPanel3, 5.2 * numericValue4);
  getContextResult.restore();
  var head = byId("leaderboard");
  var rankHead = head && head.querySelector ? head.querySelector(".rankHead") : null;
  var title = rankHead ? (rankHead.querySelector("b") || {}).textContent || "" : "";
  var badge = rankHead ? (rankHead.querySelector("em") || {}).textContent || "" : "";
  text("🏆", leaderPanel + 3.2 * numericValue4, leaderPanel2 + 2.7 * numericValue4, 3.4 * numericValue4, dataObject.gold, "center", 900);
  text(title.trim(), leaderPanel + 6 * numericValue4, leaderPanel2 + 2.7 * numericValue4, 2.9 * numericValue4, "#fff", "left", 900);
  if (badge.trim()) {
    font(1.9 * numericValue4, 900); var leaderPanelTotal = getContextResult.measureText(badge.trim()).width + 3 * numericValue4;
    text(badge.trim(), leaderPanel + leaderPanel3 - leaderPanelTotal / 2 - 2 * numericValue4, leaderPanel2 + 2.7 * numericValue4, 1.9 * numericValue4, "#ffe196", "center", 900);
  }
  getContextResult.strokeStyle = "#33587c"; getContextResult.beginPath(); getContextResult.moveTo(leaderPanel + 2 * numericValue4, leaderPanel2 + 5.2 * numericValue4); getContextResult.lineTo(leaderPanel + leaderPanel3 - 2 * numericValue4, leaderPanel2 + 5.2 * numericValue4); getContextResult.stroke();
  var leadersHTML = byId("leaders") ? byId("leaders").innerHTML : "";
  var rows = parseHTML(leadersHTML).filter(function (leaderPanelItem) { return hasCls(leaderPanelItem, "topRow"); });
  var footH = 4.4 * numericValue4, listY = leaderPanel2 + 5.6 * numericValue4, listH = leaderPanel4 - 5.6 * numericValue4 - footH;
  if (rows.length && !shown("boardNote")) {
    var cols = leaderPanel3 > 52 * numericValue4 ? 2 : 1, perCol = Math.ceil(rows.length / cols);
    var rowH = Math.min(4.6 * numericValue4, listH / perCol);
    rows.forEach(function (localValue, leaderPanelIndex) {
      var leaderPanelTotal = leaderPanel + Math.floor(leaderPanelIndex / perCol) * (leaderPanel3 / cols), leaderPanelTotal2 = listY + (leaderPanelIndex % perCol) * rowH;
      var rank = localValue.children.filter(function (child) { return child.tag === "i"; })[0];
      var name = localValue.children.filter(function (child) { return child.tag === "b"; })[0];
      var score = localValue.children.filter(function (child) { return child.tag === "strong"; })[0];
      var leaderPanelChosenValue = rank ? nodeText(rank).trim() : String(leaderPanelIndex + 1);
      var medal = leaderPanelChosenValue === "1" ? "#ffcf4a" : leaderPanelChosenValue === "2" ? "#d7e6f5" : leaderPanelChosenValue === "3" ? "#e8a06a" : "";
      if (medal) panel(leaderPanelTotal + 1.6 * numericValue4, leaderPanelTotal2 + rowH * 0.14, 3.4 * numericValue4, rowH * 0.72, 5, medal);
      text(leaderPanelChosenValue, leaderPanelTotal + 3.3 * numericValue4, leaderPanelTotal2 + rowH / 2, 2.1 * numericValue4, medal ? "#132033" : "#9fc3e8", "center", 900, true);
      text(maskName(name ? nodeText(name) : ""), leaderPanelTotal + 5.8 * numericValue4, leaderPanelTotal2 + rowH / 2, 2.05 * numericValue4, "#eaf6ff", "left", 800);
      var scCol = leaderPanelChosenValue === "1" ? "#ffce38" : leaderPanelChosenValue === "2" ? "#eaf6ff" : leaderPanelChosenValue === "3" ? "#ff9a5c" : "#b9d6f2";
      text(score ? nodeText(score).trim() : "", leaderPanelTotal + leaderPanel3 / cols - 2 * numericValue4, leaderPanelTotal2 + rowH / 2, 2.05 * numericValue4, scCol, "right", 900, true);
    });
  } else {
    text(helperFunction("rankStatus"), leaderPanel + leaderPanel3 / 2, leaderPanel2 + leaderPanel4 / 2 - 1.6 * numericValue4, 2.6 * numericValue4, "#ffe259", "center", 900);
    if (helperFunction("rankHint")) text(helperFunction("rankHint"), leaderPanel + leaderPanel3 / 2, leaderPanel2 + leaderPanel4 / 2 + 2.2 * numericValue4, 2 * numericValue4, dataObject.dim, "center", 700);
  }
  var foot = head && head.querySelector ? head.querySelector(".rankFoot") : null;
  var footTxt = foot ? (foot.textContent || "").trim() : "";
  getContextResult.fillStyle = "#102a45"; getContextResult.fillRect(leaderPanel + 1, leaderPanel2 + leaderPanel4 - footH, leaderPanel3 - 2, footH - 1);
  text(footTxt, leaderPanel + leaderPanel3 / 2 - 1.2 * numericValue4, leaderPanel2 + leaderPanel4 - footH / 2 + 0.1 * numericValue4, fitSize(footTxt, leaderPanel3 - 8 * numericValue4, 2.15 * numericValue4, 900), "#b4d2ea", "center", 900);
  glyph("angle", leaderPanel + leaderPanel3 - 4.4 * numericValue4, leaderPanel2 + leaderPanel4 - footH / 2 + 0.1 * numericValue4, 2.2 * numericValue4, dataObject.gold);
  helperFunction2({ x: leaderPanel, y: leaderPanel2, w: leaderPanel3, h: leaderPanel4 }, function () {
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
  var hudComputedValue = Math.max(safe.top + 6, 2.65 * numericValue4);
  drawTools(true);
  /* 左上状态 */
  var hudComputedValue2 = Math.max(safe.left + 6, 3 * numericValue4), hudComputedValue3 = Math.min(numericValue * 0.34, 30 * numericValue4), hudProduct = 6.5 * numericValue4;
  panel(hudComputedValue2, hudComputedValue, hudComputedValue3, hudProduct, 10, "rgba(8,27,59,.88)", "#33587c");
  drawImgContain(elImgSrc(byId("crewArt")) || spriteSrc("pilot0"), hudComputedValue2 + 2, hudComputedValue + 2, hudProduct * 0.92, hudProduct - 4);
  var scaleXOfResult = scaleXOf("lifeBar");
  var hudTotal = hudComputedValue2 + hudProduct * 1.02, hudDifference = hudComputedValue3 - hudProduct * 1.25;
  getContextResult.save(); getContextResult.translate(hudTotal, hudComputedValue + 1.5 * numericValue4); getContextResult.transform(1, 0, -0.23, 1, 0, 0);
  panel(0, 0, hudDifference, 1.9 * numericValue4, 4, "#0a1c33");
  panel(0, 0, hudDifference * scaleXOf("hpTrail"), 1.9 * numericValue4, 4, "#ff8a7a");
  panel(0, 0, hudDifference * scaleXOfResult, 1.9 * numericValue4, 4, scaleXOfResult <= 0.3 ? "#ff5a4a" : scaleXOfResult <= 0.6 ? "#ffb84a" : "#4ae08a");
  getContextResult.restore();
  text(helperFunction("lifeNumber"), hudTotal + hudDifference / 2, hudComputedValue + 2.45 * numericValue4, 1.85 * numericValue4, "#fff", "center", 900, true);
  if (helperFunction("lifeChange")) text(helperFunction("lifeChange"), hudComputedValue2 + hudProduct * 0.5, hudComputedValue - 1.2 * numericValue4, 2.2 * numericValue4, "#ff8a7a", "center", 900);
  glyph("shield", hudTotal + 1.1 * numericValue4, hudComputedValue + 5.1 * numericValue4, 2.2 * numericValue4, "#7fd8ff");
  var shieldBar = byId("shieldBar");
  var cells = shieldBar && shieldBar.children ? shieldBar.children.length : 6;
  for (var hudNumericValue = 0; hudNumericValue < cells; hudNumericValue++) {
    var hudFallbackValue = shieldBar && shieldBar.children[hudNumericValue] && shieldBar.children[hudNumericValue].classList &&
      shieldBar.children[hudNumericValue].classList.contains("on");
    getContextResult.save(); getContextResult.translate(hudTotal + 2.6 * numericValue4 + hudNumericValue * (hudDifference * 0.11), hudComputedValue + 4.35 * numericValue4); getContextResult.transform(1, 0, -0.21, 1, 0, 0);
    panel(0, 0, hudDifference * 0.085, 1.5 * numericValue4, 3, hudFallbackValue ? "#56c8ee" : "#1c3552"); getContextResult.restore();
  }
  if (helperFunction("men")) text(helperFunction("men"), hudComputedValue2 + hudComputedValue3 - 1.2 * numericValue4, hudComputedValue + 5.1 * numericValue4, 1.8 * numericValue4, "#b9d6f2", "right", 900);
  if (shown("troopRank") && helperFunction("troopRank"))
    textShadow(helperFunction("troopRank"), hudComputedValue2 + hudComputedValue3 / 2, hudComputedValue + hudProduct + 2 * numericValue4, 1.9 * numericValue4, "#ffe259", "center", 900);
  /* 中上目标 */
  var portrait = numericValue2 > numericValue;
  var hudChosenValue3 = portrait ? Math.min(numericValue * 0.8, 54 * numericValue4) : Math.min(numericValue * 0.52, 46 * numericValue4);
  var hudRatio = (numericValue - hudChosenValue3) / 2, hudChosenValue4 = portrait ? Math.max(safe.top + 68, numericValue2 * 0.0947) : Math.max(safe.top + 4, 2.21 * numericValue4);
  anglePath(hudRatio, hudChosenValue4, hudChosenValue3, 7.6 * numericValue4, 11);
  getContextResult.fillStyle = grad(hudRatio, hudChosenValue4, hudChosenValue3, 7.6 * numericValue4, [[0, "rgba(16,44,74,.93)"], [1, "rgba(7,25,50,.93)"]], true); getContextResult.fill();
  text(helperFunction("where"), hudRatio + 2.2 * numericValue4, hudChosenValue4 + 2.1 * numericValue4, 2.26 * numericValue4, "#fff", "left", 900, true);
  text(helperFunction("zoneName"), hudRatio + hudChosenValue3 / 2, hudChosenValue4 + 2.1 * numericValue4, 2.26 * numericValue4, "#ffe259", "center", 900);
  text(helperFunction("doors"), hudRatio + hudChosenValue3 - 2.2 * numericValue4, hudChosenValue4 + 2.1 * numericValue4, 2.1 * numericValue4, "#9fc3e8", "right", 900);
  getContextResult.strokeStyle = "#33587c"; getContextResult.beginPath(); getContextResult.moveTo(hudRatio + 2 * numericValue4, hudChosenValue4 + 3.9 * numericValue4); getContextResult.lineTo(hudRatio + hudChosenValue3 - 2 * numericValue4, hudChosenValue4 + 3.9 * numericValue4); getContextResult.stroke();
  ["flankLeft", "bounty", "flankRight"].forEach(function (hudItem, hudIndex) {
    var element = byId(hudItem); if (!element) return;
    var hudChosenValue = element.querySelector ? element.querySelector("b") : null;
    var hudChosenValue2 = element.querySelector ? element.querySelector("i") : null;
    var hudTotal = hudRatio + hudChosenValue3 * (hudIndex === 0 ? 0.18 : hudIndex === 1 ? 0.5 : 0.82);
    text(hudChosenValue ? hudChosenValue.textContent.trim() : "", hudTotal, hudChosenValue4 + 5.15 * numericValue4, 1.85 * numericValue4, hudIndex === 1 ? "#ffe259" : "#cce7ff", "center", 900);
    text(hudChosenValue2 ? hudChosenValue2.textContent.trim() : "", hudTotal, hudChosenValue4 + 6.85 * numericValue4, 1.6 * numericValue4, "#8fb3d9", "center", 800);
  });
  /* 分数 */
  var score = helperFunction("score");
  font(2.6 * numericValue4, 900, true);
  var hudTotal2 = getContextResult.measureText(score).width + 9 * numericValue4;
  var hudDifference2 = numericValue - 17.21 * numericValue4 - hudTotal2;
  if (!portrait && hudDifference2 < hudRatio + hudChosenValue3 + numericValue4) hudDifference2 = hudRatio + hudChosenValue3 + numericValue4;
  anglePath(hudDifference2, hudComputedValue + 0.9 * numericValue4, hudTotal2, 4.8 * numericValue4, 10);
  getContextResult.fillStyle = "rgba(8,27,59,.88)"; getContextResult.fill();
  star(hudDifference2 + 2.6 * numericValue4, hudComputedValue + 3.3 * numericValue4, 1.5 * numericValue4, dataObject.gold);
  text(score, hudDifference2 + 4.8 * numericValue4, hudComputedValue + 3.3 * numericValue4, 2.6 * numericValue4, "#fff", "left", 900, true);
  /* 任务条 job */
  if (shown("job")) {
    var hudComputedValue4 = Math.min(numericValue * 0.92, 64 * numericValue4), hudRatio2 = (numericValue - hudComputedValue4) / 2, hudTotal3 = hudChosenValue4 + 8.6 * numericValue4;
    panel(hudRatio2, hudTotal3, hudComputedValue4, 5.4 * numericValue4, 8, "rgba(6,25,41,.93)", "#33587c");
    text(helperFunction("jobTitle"), hudRatio2 + 2 * numericValue4, hudTotal3 + 1.9 * numericValue4, 2 * numericValue4, "#ffdc51", "left", 900);
    text(helperFunction("jobGoal"), hudRatio2 + hudComputedValue4 - 2 * numericValue4, hudTotal3 + 1.9 * numericValue4, fitSize(helperFunction("jobGoal"), hudComputedValue4 * 0.55, 1.9 * numericValue4, 800), "#eaf6ff", "right", 800);
    panel(hudRatio2 + 2 * numericValue4, hudTotal3 + 3.9 * numericValue4, hudComputedValue4 - 4 * numericValue4, 0.85 * numericValue4, 4, "#0a1c33");
    panel(hudRatio2 + 2 * numericValue4, hudTotal3 + 3.9 * numericValue4, (hudComputedValue4 - 4 * numericValue4) * scaleXOf("jobBar"), 0.85 * numericValue4, 4, "#ffdc51");
  }
  /* Boss 条 */
  if (shown("boss")) {
    var hudComputedValue5 = Math.min(numericValue * 0.72, 58 * numericValue4), hudRatio3 = (numericValue - hudComputedValue5) / 2, hudTotal4 = hudChosenValue4 + (shown("job") ? 15 : 8.8) * numericValue4;
    anglePath(hudRatio3, hudTotal4, hudComputedValue5, 5.6 * numericValue4, 11);
    getContextResult.fillStyle = "rgba(45,17,37,.92)"; getContextResult.fill();
    drawImgContain(elImgSrc(byId("bossArt")), hudRatio3 + 1 * numericValue4, hudTotal4 + 0.4 * numericValue4, 5 * numericValue4, 4.8 * numericValue4);
    text(helperFunction("bossName"), hudRatio3 + 7 * numericValue4, hudTotal4 + 1.7 * numericValue4, fitSize(helperFunction("bossName"), hudComputedValue5 - 16 * numericValue4, 2.09 * numericValue4, 900), "#ffecce", "left", 900);
    text(helperFunction("remaining"), hudRatio3 + hudComputedValue5 - 2 * numericValue4, hudTotal4 + 1.7 * numericValue4, 2 * numericValue4, "#ffb3a8", "right", 900, true);
    panel(hudRatio3 + 7 * numericValue4, hudTotal4 + 3.6 * numericValue4, hudComputedValue5 - 9 * numericValue4, 1.15 * numericValue4, 5, "#2a0f1e");
    panel(hudRatio3 + 7 * numericValue4, hudTotal4 + 3.6 * numericValue4, (hudComputedValue5 - 9 * numericValue4) * scaleXOf("bossHP"), 1.15 * numericValue4, 5, "#ff5a7a");
  }
  /* 连击 */
  if (shown("combo") && helperFunction("chain")) {
    var hudComputedValue6 = Math.max(safe.left + 6, 3.07 * numericValue4), hudTotal5 = (portrait ? numericValue2 * 0.1462 : 13.84 * numericValue4) + safe.top;
    getContextResult.save(); getContextResult.translate(hudComputedValue6, hudTotal5); getContextResult.transform(1, 0, -0.12, 1, 0, 0);
    textShadow(helperFunction("chain"), 0, 0, 4.4 * numericValue4, "#ffe259", "left", 900);
    font(4.4 * numericValue4, 900, true);
    var width = getContextResult.measureText(helperFunction("chain")).width;
    var comboLabel = isZh() ? "连击" : "Combo";
    textShadow(comboLabel, width + 0.8 * numericValue4, 0.4 * numericValue4, 2.2 * numericValue4, "#fff", "left", 900);
    font(2.2 * numericValue4, 900);
    textShadow(helperFunction("multi"), width + 1.6 * numericValue4 + getContextResult.measureText(comboLabel).width, 0.4 * numericValue4, 2.6 * numericValue4, "#7ef0c9", "left", 900);
    panel(0, 3.1 * numericValue4, 13 * numericValue4, 0.95 * numericValue4, 4, "rgba(8,27,59,.85)");
    panel(0, 3.1 * numericValue4, 13 * numericValue4 * scaleXOf("comboBar"), 0.95 * numericValue4, 4, dataObject.gold);
    getContextResult.restore();
  }
  /* 战场信息 fieldStats / chase */
  if (helperFunction("fieldStats")) {
    var fsTxt = helperFunction("fieldStats").replace(/\s+/g, " ");
    font(1.85 * numericValue4, 800);
    var hudComputedValue7 = Math.min(numericValue * 0.77, getContextResult.measureText(fsTxt).width + 4 * numericValue4);
    var hudDifference3 = numericValue - Math.max(safe.right + 6, 3.2 * numericValue4) - hudComputedValue7, hudComputedValue8 = Math.max(safe.top + 10 * numericValue4, 13 * numericValue4);
    anglePath(hudDifference3, hudComputedValue8, hudComputedValue7, 4.4 * numericValue4, 8); getContextResult.fillStyle = "rgba(6,28,52,.86)"; getContextResult.fill();
    text(fsTxt, hudDifference3 + hudComputedValue7 / 2, hudComputedValue8 + 2.2 * numericValue4, fitSize(fsTxt, hudComputedValue7 - 3 * numericValue4, 1.85 * numericValue4, 800), "#ecf7ff", "center", 800);
  }
  if (shown("chase") && helperFunction("chase")) {
    var chTxt = helperFunction("chase").replace(/\s+/g, " ");
    font(1.95 * numericValue4, 850);
    var chw2 = getContextResult.measureText(chTxt).width + 4 * numericValue4;
    var hudDifference4 = numericValue - Math.max(safe.right + 8, 3.2 * numericValue4) - chw2, hudTotal6 = 19 * numericValue4 + safe.top;
    panel(hudDifference4, hudTotal6, chw2, 4.6 * numericValue4, 6, "rgba(6,25,50,.92)", "#56dfff");
    text(chTxt, hudDifference4 + chw2 / 2, hudTotal6 + 2.3 * numericValue4, 1.95 * numericValue4, "#94f0ff", "center", 850);
  }
  /* 左下武器 + 装备带 */
  var rigY = numericValue2 - Math.max(safe.bottom + 8, 2.88 * numericValue4) - (numericValue2 > numericValue ? 18.2 * numericValue4 : 8.5 * numericValue4);
  var rigX = Math.max(safe.left + 6, 3 * numericValue4);
  if (shown("insight") && helperFunction("insight")) {
    var replaceResult = helperFunction("insight").replace(/\s+/g, " ");
    font(1.8 * numericValue4, 800);
    var hudComputedValue9 = Math.min(numericValue * 0.8, getContextResult.measureText(replaceResult).width + 4 * numericValue4);
    panel(rigX, rigY - 5.6 * numericValue4, hudComputedValue9, 4.6 * numericValue4, 8, "rgba(6,25,50,.9)", "#33587c");
    text(replaceResult, rigX + 2 * numericValue4, rigY - 3.3 * numericValue4, fitSize(replaceResult, hudComputedValue9 - 3 * numericValue4, 1.8 * numericValue4, 800), "#eaf6ff", "left", 800);
  }
  var gunW = Math.min(numericValue * 0.42, 34 * numericValue4);
  anglePath(rigX, rigY, gunW, 8.5 * numericValue4, 11);
  getContextResult.fillStyle = grad(rigX, rigY, gunW, 8.5 * numericValue4, [[0, "rgba(36,101,146,.96)"], [0.68, "rgba(7,27,55,.95)"]], true); getContextResult.fill();
  getContextResult.fillStyle = "#76eaff"; getContextResult.fillRect(rigX + 12, rigY, gunW - 24, 3);
  drawImgContain(elImgSrc(byId("gunArt")), rigX + 0.6 * numericValue4, rigY + 0.8 * numericValue4, 11 * numericValue4, 6.9 * numericValue4);
  if (shown("gunLv") && helperFunction("gunLv"))
    text(helperFunction("gunLv"), rigX + 2 * numericValue4, rigY + 1.8 * numericValue4, 1.9 * numericValue4, "#ffe259", "left", 900);
  text(helperFunction("gun"), rigX + 12.4 * numericValue4, rigY + 2.9 * numericValue4, fitSize(helperFunction("gun"), gunW - 13.4 * numericValue4, 2.5 * numericValue4, 900), "#fff", "left", 900);
  glyph("stock", rigX + 13.4 * numericValue4, rigY + 6.1 * numericValue4, 2.1 * numericValue4, "#9fc3e8");
  text(helperFunction("rounds") + " " + helperFunction("bullets"), rigX + 15 * numericValue4, rigY + 6.1 * numericValue4,
    fitSize(helperFunction("rounds") + " " + helperFunction("bullets"), gunW - 16 * numericValue4, 1.95 * numericValue4, 800), "#b9d6f2", "left", 800);
  var gearIds = ["troop", "ammo", "side", "suit", "pet"];
  var hudChosenValue5 = portrait ? rigX : rigX + gunW + 0.8 * numericValue4;
  var gearY = portrait ? rigY + 9.1 * numericValue4 : rigY;
  if (portrait) { /* 竖屏装备带在武器下方，整体上移 */ }
  gearIds.forEach(function (gearId) {
    if (!shown("gear-" + gearId)) return;
    var hudChosenValue = portrait ? numericValue * 0.1333 : 9.2 * numericValue4;
    var hudChosenValue2 = portrait ? hudChosenValue * 0.92 : 8.5 * numericValue4;
    if (!portrait && hudChosenValue5 + hudChosenValue > numericValue - 16 * numericValue4) return;
    panel(hudChosenValue5, gearY, hudChosenValue, hudChosenValue2, 9, "rgba(13,39,69,.92)", "#33587c");
    drawImgContain(elImgSrc(byId("gear-art-" + gearId)), hudChosenValue5 + hudChosenValue * 0.12, gearY + 0.4 * numericValue4, hudChosenValue * 0.76, hudChosenValue2 * 0.58);
    text(helperFunction("gear-title-" + gearId), hudChosenValue5 + hudChosenValue / 2, gearY + hudChosenValue2 - 1.5 * numericValue4, fitSize(helperFunction("gear-title-" + gearId), hudChosenValue - 6, 1.7 * numericValue4, 800), "#eaf6ff", "center", 800);
    if (shown("gear-rank-" + gearId) && helperFunction("gear-rank-" + gearId))
      text(helperFunction("gear-rank-" + gearId), hudChosenValue5 + hudChosenValue - 1.4 * numericValue4, gearY + 1.6 * numericValue4, 1.8 * numericValue4, "#ffe259", "center", 900);
    hudChosenValue5 += hudChosenValue + 0.6 * numericValue4;
  });
  /* 专精 pathDock / railDock */
  if (shown("pathDock") && helperFunction("pathDock")) {
    var replaceResult2 = helperFunction("pathDock").replace(/\s+/g, " ");
    font(1.85 * numericValue4, 850);
    var hudComputedValue10 = Math.min(numericValue * 0.7, getContextResult.measureText(replaceResult2).width + 4 * numericValue4);
    panel(rigX, rigY - 11.4 * numericValue4, hudComputedValue10, 4.6 * numericValue4, 8, "rgba(6,25,50,.9)", "#33587c");
    text(replaceResult2, rigX + 2 * numericValue4, rigY - 9.1 * numericValue4, fitSize(replaceResult2, hudComputedValue10 - 3 * numericValue4, 1.85 * numericValue4, 850), "#ffe2a8", "left", 850);
  }
  if (shown("railDock") && (helperFunction("specTitle") || helperFunction("tacticText"))) {
    var hudComputedValue11 = Math.min(numericValue * 0.78, 54 * numericValue4), hudRatio4 = (numericValue - hudComputedValue11) / 2, hudDifference5 = numericValue2 - Math.max(safe.bottom + 8, 1.7 * numericValue4) - 8.6 * numericValue4;
    panel(hudRatio4, hudDifference5, hudComputedValue11, 8.6 * numericValue4, 10, "rgba(6,25,50,.93)", "#56c8ee");
    text(helperFunction("specTitle"), hudRatio4 + hudComputedValue11 / 2, hudDifference5 + 2.4 * numericValue4, 2.2 * numericValue4, "#ffe259", "center", 900);
    para(helperFunction("tacticText"), hudRatio4 + 2 * numericValue4, hudDifference5 + 4.2 * numericValue4, hudComputedValue11 - 4 * numericValue4, 1.9 * numericValue4, "#eaf6ff", 2.6 * numericValue4, "center", 800);
  }
  /* 提示 hint */
  if (shown("hint") && helperFunction("hintCopy")) {
    var hintTxt = helperFunction("hintCopy") + (helperFunction("hintClock") ? "  " + helperFunction("hintClock") : "");
    font(2.24 * numericValue4, 850);
    var hudComputedValue12 = Math.min(numericValue * 0.94, getContextResult.measureText(hintTxt).width + 7 * numericValue4);
    var hudRatio5 = (numericValue - hudComputedValue12) / 2, hudDifference6 = numericValue2 - Math.max(safe.bottom + 10, numericValue2 * 0.132) - 5.6 * numericValue4;
    anglePath(hudRatio5, hudDifference6, hudComputedValue12, 5.6 * numericValue4, 10); getContextResult.fillStyle = "rgba(5,25,54,.88)"; getContextResult.fill();
    getContextResult.fillStyle = "#ffc629"; getContextResult.fillRect(hudRatio5, hudDifference6 + 6, 4, 5.6 * numericValue4 - 12);
    text(hintTxt, hudRatio5 + hudComputedValue12 / 2, hudDifference6 + 2.8 * numericValue4, fitSize(hintTxt, hudComputedValue12 - 4 * numericValue4, 2.24 * numericValue4, 850), "#fff", "center", 850);
  }
  /* 技能按钮 */
  var skillEl = byId("skill");
  var hudNumericValue2 = 0;
  if (skillEl && skillEl.style && skillEl.style.getPropertyValue)
    hudNumericValue2 = clamp(parseFloat(skillEl.style.getPropertyValue("--pct")) / 100 || 0, 0, 1);
  var hudProduct2 = 6.5 * numericValue4;
  var hudDifference7 = numericValue - Math.max(safe.right + 8, 4.05 * numericValue4) - hudProduct2;
  var hudDifference8 = numericValue2 - Math.max(safe.bottom + 8, numericValue2 * 0.0522) - hudProduct2;
  var srect = avoidAdjust({ x: hudDifference7 - hudProduct2, y: hudDifference8 - hudProduct2, w: hudProduct2 * 2, h: hudProduct2 * 2 });
  hudDifference7 = srect.x + hudProduct2; hudDifference8 = srect.y + hudProduct2;
  getContextResult.beginPath(); getContextResult.arc(hudDifference7, hudDifference8, hudProduct2, 0, 6.29);
  getContextResult.fillStyle = "rgba(13,36,66,.92)"; getContextResult.fill();
  getContextResult.beginPath(); getContextResult.arc(hudDifference7, hudDifference8, hudProduct2 - 3, -Math.PI / 2, -Math.PI / 2 + 6.283 * hudNumericValue2);
  getContextResult.strokeStyle = hudNumericValue2 >= 1 ? "#ffe259" : "#ffd343"; getContextResult.lineWidth = 5; getContextResult.stroke();
  getContextResult.beginPath(); getContextResult.arc(hudDifference7, hudDifference8, hudProduct2, 0, 6.29);
  getContextResult.strokeStyle = "#eefbff"; getContextResult.lineWidth = 3; getContextResult.stroke();
  glyph("wing", hudDifference7, hudDifference8 - 2.5 * numericValue4, 4.6 * numericValue4, hudNumericValue2 >= 1 ? "#ffe259" : "#9fc3e8");
  text(helperFunction("streak"), hudDifference7, hudDifference8 + 1.5 * numericValue4, 2.5 * numericValue4, "#fff", "center", 900, true);
  text(helperFunction("fireText"), hudDifference7, hudDifference8 + 4.3 * numericValue4, 2 * numericValue4, "#b9d6f2", "center", 900);
  helperFunction2(srect, function () { clickId("skill"); }, helperFunction("fireText"));
}
/* 启动屏 */
function drawBoot() {
  getContextResult.fillStyle = grad(0, 0, numericValue, numericValue2, [[0, "#102c4a"], [1, "#06162c"]]); getContextResult.fillRect(0, 0, numericValue, numericValue2);
  text("ENDLESS ROAD", numericValue / 2, numericValue2 * 0.42, 3 * numericValue4, "#6fd8f2", "center", 900);
  text("无尽公路", numericValue / 2, numericValue2 * 0.42 + 8 * numericValue4, 9 * numericValue4, "#fff", "center", 900);
  var bootComputedValue = Math.min(numericValue * 0.56, 40 * numericValue4), bootRatio = (numericValue - bootComputedValue) / 2, bootTotal = numericValue2 * 0.42 + 14 * numericValue4;
  panel(bootRatio, bootTotal, bootComputedValue, 1.1 * numericValue4, 5, "#1c3552");
  var bootRemainder = (performance.now() / 1400) % 1;
  panel(bootRatio, bootTotal, bootComputedValue * bootRemainder, 1.1 * numericValue4, 5, dataObject.gold);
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
  var parts = [scene, numericValue, numericValue2, safe.top, safe.bottom, scrollY];
  if (shown("boot")) parts.push("boot", Math.floor(performance.now() / 120));
  else if (shown("curtain")) {
    parts.push("popup", byId("popup") ? byId("popup").className : "",
      helperFunction("popupTitle"), helperFunction("sub"),
      byId("body") ? (byId("body").innerHTML || "").length : 0,
      byId("body") ? (byId("body").textContent || "").slice(0, 400) : "",
      aliasPick, JSON.stringify(expanded), pressed || "");
    /* 榜单/结果异步填充：boardRows 与 runStanding 变化也要重绘 */
    parts.push(byId("boardRows") ? (byId("boardRows").textContent || "").length : 0,
      helperFunction("runStanding"), helperFunction("nameError"), helperFunction("syncStatus"), helperFunction("listening"));
  } else if (shown("match")) {
    parts.push("hud", helperFunction("lifeNumber"), scaleXOf("lifeBar").toFixed(3), helperFunction("men"),
      helperFunction("where"), helperFunction("zoneName"), helperFunction("doors"), helperFunction("score"), helperFunction("chain"), helperFunction("multi"),
      scaleXOf("comboBar").toFixed(2), helperFunction("gun"), helperFunction("rounds"), helperFunction("bullets"),
      helperFunction("bossName"), helperFunction("remaining"), shown("boss"), shown("job"), helperFunction("jobTitle"), helperFunction("jobGoal"),
      scaleXOf("jobBar").toFixed(2), helperFunction("streak"), helperFunction("fieldStats"), helperFunction("hintCopy"), helperFunction("hintClock"),
      helperFunction("insight"), helperFunction("pathDock"), helperFunction("specTitle"), helperFunction("tacticText"), helperFunction("chase"),
      helperFunction("troopRank"), helperFunction("lifeChange"), pressed || "");
    var element = byId("shieldBar");
    if (element && element.children) for (var signatureConstantValue = 0; signatureConstantValue < element.children.length; signatureConstantValue++)
      parts.push(element.children[signatureConstantValue].classList && element.children[signatureConstantValue].classList.contains("on") ? 1 : 0);
    ["troop", "ammo", "side", "suit", "pet"].forEach(function (signatureItem) {
      parts.push(shown("gear-" + signatureItem) ? helperFunction("gear-title-" + signatureItem) + helperFunction("gear-rank-" + signatureItem) : "");
    });
    var element2 = byId("skill");
    parts.push(element2 && element2.style && element2.style.getPropertyValue ? element2.style.getPropertyValue("--pct") : "");
  } else {
    parts.push("home", helperFunction("callsign"), helperFunction("stars"), helperFunction("startText"), helperFunction("homeLocation"),
      helperFunction("rankStatus"), helperFunction("rankHint"),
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
  getContextResult.setTransform(numericValue3, 0, 0, numericValue3, 0, 0);
  getContextResult.clearRect(0, 0, numericValue, numericValue2);
  hits = []; popupBodyRect = null;
  try {
    if (shown("boot")) drawBoot();
    else if (shown("curtain")) { try { getContextResult.filter = "blur(7px)"; } catch (frameEntry) {} drawHomeBackdropOnly(); try { getContextResult.filter = "none"; } catch (frameEntry) {} drawPopup(); }
    else if (shown("match")) { drawVignette(); drawHUD(); }
    else drawHome();
  } catch (frameEntry) { /* 单帧异常不拖垮主循环 */ }
  window.__ER_UI_SEQ = (window.__ER_UI_SEQ || 0) + 1; /* douyin: overlay texture dirty */
}
function drawVignette() {
  var createRadialGradientResult = getContextResult.createRadialGradient(numericValue / 2, numericValue2 * 0.42, Math.min(numericValue, numericValue2) * 0.32, numericValue / 2, numericValue2 * 0.42, Math.max(numericValue, numericValue2) * 0.72);
  createRadialGradientResult.addColorStop(0, "rgba(9,35,88,0)"); createRadialGradientResult.addColorStop(0.82, "rgba(0,19,50,.18)"); createRadialGradientResult.addColorStop(1, "rgba(4,22,44,.42)");
  getContextResult.fillStyle = createRadialGradientResult; getContextResult.fillRect(0, 0, numericValue, numericValue2);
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
