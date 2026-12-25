/* 《无尽公路》抖音版 DOM→Canvas UI 合成层
 * 原 DOM 仅作状态存储（容器内无布局/不显示），16 屏全部在此逐屏复刻绘制；
 * 绘制与触摸命中共用同一套布局矩形。玩法/数值/相机/配色不改。
 * 默认决策（可改）：昵称预设名点选、分享海报去掉、公榜玩家名脱敏、滑杆点选档位。
 * 调试：URL 带 ?erui=dom 时停用本层（回原 DOM，仅供像素对比取证）。 */
(function () {
"use strict";
if (/[?&]erui=dom\b/.test(location.search || "")) return;
var byId = function (id) { return window.__erById ? window.__erById(id) : null; };
var cv = window.__erCanvas ? window.__erCanvas() : byId("uicv");
window.__ER_UI_CV = cv;
var ctx = cv.getContext("2d", { alpha: true });
var style = window.__erCreate ? window.__erCreate("style") : document.createElement("style");
style.textContent =
  "#uicv{position:fixed;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}" +
  "#world{opacity:1}" +
  ".chrome,#curtain,#boot,#hangar,#vignette{visibility:hidden!important}";
window.__erSafeEl(document.head || document.documentElement).appendChild(style);

/* ---------- 基础状态 ---------- */
var W = 720, H = 1560, DPR = 1, U = 10;           // U 对应原 CSS --u
var scene = "detail", sceneKnown = false;           // feed | detail
var safe = { top: 0, bottom: 0, left: 0, right: 0 }, avoid = [];
var hits = [], scrollY = 0, scrollMax = 0, lastMode = "", pressed = null;
var expanded = {};                                  // details 展开态
var aliasPick = "";                                 // 昵称预设点选
var pendingAfterDetail = null, detailTimer = 0;
var FONT = '"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",system-ui,sans-serif';
var DIGITS = '"Bahnschrift","Arial Black",Arial,sans-serif';
var C = { ink: "#06162c", panel: "#112943", low: "#0a1a30", gold: "#ffce38", blue: "#44ddff",
  text: "#f3f9ff", dim: "#aec7df", faint: "#8fb3d9", line: "#4e7090" };
var PRESET_NAMES = ["无尽队长", "公路之王", "星尘骑士", "蓝隼先锋", "苍港守卫", "雷霆车手",
  "夜行者", "破晓者", "钢铁雄心", "疾风少年", "猎手座", "远征军"];
var SHARE_IDS = { shareResult: 1, shareTable: 1, claimResult: 0 };

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function txt(id) { var e = byId(id); return e ? (e.textContent || "").trim() : ""; }
function shown(id) { var e = byId(id); return !!e && !e.hidden; }
function isZh() { var t = txt("startText"); return !t || /[一-鿿]/.test(t); }
function maskName(n) {
  n = String(n || "").trim(); if (!n) return n;
  var ch = Array.from(n); return ch.length <= 1 ? n + "**" : ch[0] + "**";
}
function resize() {
  W = innerWidth || 720; H = innerHeight || 1560;
  DPR = clamp(devicePixelRatio || 1, 1, 1.5); /* 全屏纹理上传限流: 像素-44% */
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  U = clamp(Math.min(H / 100, W * 0.0139), 6, 16);
  dirty = true;
}
addEventListener("resize", resize); resize();

/* ---------- dy 场景 / 安全区 ---------- */
try {
  if (typeof dy !== "undefined" && dy.enterDetail) { scene = "feed"; }
  if (typeof dy !== "undefined" && dy.onLifecycleChange) {
    dy.onLifecycleChange(function (s) {
      var sc = s && s.scene;
      if (sc === "detail" || sc === "feed") {
        scene = sc; sceneKnown = true; dirty = true;
        if (sc === "detail" && pendingAfterDetail) {
          var fn = pendingAfterDetail; pendingAfterDetail = null;
          clearTimeout(detailTimer); setTimeout(fn, 60);
        }
      }
    });
  }
  if (typeof dy !== "undefined" && dy.watchSafeArea) {
    dy.watchSafeArea(function (snap) {
      if (!snap) return;
      var a = snap.safeArea || snap;
      if (a) {
        safe.top = a.top || 0; safe.left = a.left || 0;
        safe.bottom = a.height != null ? Math.max(0, H - (a.top || 0) - a.height)
          : (a.bottom != null && a.bottom < H / 2 ? a.bottom : 0);
        safe.right = a.width != null ? Math.max(0, W - (a.left || 0) - a.width)
          : (a.right != null && a.right < W / 2 ? a.right : 0);
      }
      avoid = (snap.avoidAreas || []).map(function (r) {
        return { x: r.left != null ? r.left : r.x || 0, y: r.top != null ? r.top : r.y || 0,
          w: r.width || 0, h: r.height || 0 };
      }).filter(function (r) { return r.w > 0 && r.h > 0; });
      dirty = true;
    });
  }
} catch (e) { /* 浏览器预览无 dy：detail 全功能 */ }
function enterDetailThen(fn) {
  if (scene === "detail") { fn(); return; }
  pendingAfterDetail = fn;
  try { var __p = dy.enterDetail(); if (__p && __p.catch) __p.catch(function () { if (pendingAfterDetail) { pendingAfterDetail = null; fn(); } }); }
  catch (e) { pendingAfterDetail = null; fn(); return; }
  clearTimeout(detailTimer);
  detailTimer = setTimeout(function () {   // 宿主未回 scene 时兜底执行，不丢点击
    if (pendingAfterDetail) { var f = pendingAfterDetail; pendingAfterDetail = null; scene = "detail"; f(); }
  }, 1500);
}
function avoidAdjust(r) {                  // 交互矩形避开 avoidAreas：上移最小距离
  for (var i = 0; i < avoid.length; i++) {
    var a = avoid[i];
    if (r.x < a.x + a.w && r.x + r.w > a.x && r.y < a.y + a.h && r.y + r.h > a.y) {
      r = { x: r.x, y: Math.max(safe.top, a.y - r.h - 6), w: r.w, h: r.h };
    }
  }
  return r;
}
function hit(r, fn, label) { hits.push({ x: r.x, y: r.y, w: r.w, h: r.h, fn: fn, label: label || "" }); return r; }
function clickEl(el) { if (el && !(window.__erIsDisabled ? window.__erIsDisabled(el) : el.disabled)) { try { el.click(); } catch (e) {} } dirty = true; }
function clickId(id) { clickEl(byId(id)); }

/* ---------- 绘制原语（原 CSS 渐变/切角/描边复刻） ---------- */
var dirty = true;
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function anglePath(x, y, w, h, c) {           // --angle 切角
  c = c || 11; ctx.beginPath();
  ctx.moveTo(x + c, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h - c);
  ctx.lineTo(x + w - c, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + c); ctx.closePath();
}
function grad(x, y, w, h, stops, diag) {
  var g = diag ? ctx.createLinearGradient(x, y, x + w, y + h) : ctx.createLinearGradient(x, y, x, y + h);
  stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g;
}
function panel(x, y, w, h, r, fill, stroke) {
  rr(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
}
function font(size, weight, digits) {
  ctx.font = (weight || 800) + " " + size + "px " + (digits ? DIGITS : FONT);
}
function text(str, x, y, size, color, align, weight, digits) {
  if (str == null || str === "") return 0;
  font(size, weight, digits); ctx.fillStyle = color || C.text;
  ctx.textAlign = align || "left"; ctx.textBaseline = "middle";
  ctx.fillText(String(str), x, y); return ctx.measureText(String(str)).width;
}
function textShadow(str, x, y, size, color, align, weight) {
  ctx.save(); ctx.shadowColor = "rgba(2,21,43,.85)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 2;
  var w = text(str, x, y, size, color, align, weight); ctx.restore(); return w;
}
function wrapLines(str, size, maxW, weight) {
  font(size, weight); var lines = [], cur = "";
  String(str || "").split("\n").forEach(function (para) {
    cur = "";
    var tokens = para.match(/[A-Za-z0-9][A-Za-z0-9'._%+-]*|\s+|./g) || [];
    tokens.forEach(function (tok) {
      if (cur && ctx.measureText(cur + tok).width > maxW) {
        lines.push(cur.replace(/\s+$/, ""));
        cur = tok.trim() ? tok : "";
        while (ctx.measureText(cur).width > maxW && cur.length > 1) {
          var cut = cur.length - 1;
          while (cut > 1 && ctx.measureText(cur.slice(0, cut)).width > maxW) cut--;
          lines.push(cur.slice(0, cut)); cur = cur.slice(cut);
        }
      } else cur += tok;
    });
    lines.push(cur);
  });
  return lines.filter(function (l, i, a) { return l !== "" || a.length === 1; });
}
function para(str, x, y, maxW, size, color, lh, align, weight) {
  var lines = wrapLines(str, size, maxW, weight);
  lines.forEach(function (l, i) {
    text(l, align === "center" ? x + maxW / 2 : x, y + lh * (i + 0.5), size, color, align || "left", weight || 700);
  });
  return lines.length * lh;
}
function fitSize(str, maxW, size, weight, digits) {
  font(size, weight, digits);
  var w = ctx.measureText(String(str)).width;
  return w > maxW ? Math.max(10, size * maxW / w) : size;
}

/* 图片缓存：原素材直用 */
var imgCache = {};
function img(src) {
  if (!src) return null;
  if (!imgCache[src]) {
    var im = new Image(); im.onload = function () { dirty = true; }; im.src = src;
    imgCache[src] = im;
  }
  var i = imgCache[src]; return (i.naturalWidth || i.width) ? i : null;
}
var SPRITE_SPECIAL = { "talents-6": "assets/talents-6-e78dcb877b72.jpg",
  "chassis-v6": "assets/chassis-v6-d3e1a1121d10.png", cover: "assets/cover-835e07450db7.jpg" };
function spriteSrc(id) { return SPRITE_SPECIAL[id] || ("assets/sprites/" + id + ".png"); }
function elImgSrc(el) {
  if (!el) return "";
  var s = el.getAttribute && el.getAttribute("src");
  if (s) return s;
  var lazy = el.dataset && (el.dataset.lazy || el.dataset.id);
  return lazy ? spriteSrc(lazy) : "";
}
function drawImgContain(src, x, y, w, h) {
  var im = img(src); if (!im) return false;
  var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
  var k = Math.min(w / iw, h / ih), dw = iw * k, dh = ih * k;
  ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); return true;
}
function drawImgCover(src, x, y, w, h, posX, posY) {
  var im = img(src); if (!im) return false;
  var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
  var k = Math.max(w / iw, h / ih), sw = w / k, sh = h / k;
  ctx.drawImage(im, (iw - sw) * (posX == null ? 0.5 : posX), (ih - sh) * (posY == null ? 0.5 : posY), sw, sh, x, y, w, h);
  return true;
}

/* SVG glyph 图标：读原 symbol path，Path2D 绘制 */
var glyphPaths = {};
function glyph(name, x, y, size, color) {
  if (!(name in glyphPaths)) {
    var sym = byId("i-" + name) || byId("em-" + name), d = "";
    if (sym) { var p = sym.querySelector ? sym.querySelector("path") : null; d = p ? (p.getAttribute("d") || "") : ""; }
    try { glyphPaths[name] = d && typeof Path2D !== "undefined" ? new Path2D(d) : null; }
    catch (e) { glyphPaths[name] = null; }
  }
  var path = glyphPaths[name]; ctx.save(); ctx.translate(x - size / 2, y - size / 2);
  ctx.scale(size / 24, size / 24); ctx.fillStyle = color || "#fff";
  if (path) ctx.fill(path);
  else { ctx.beginPath(); ctx.arc(12, 12, 7, 0, 6.29); ctx.fill(); }
  ctx.restore();
}
function star(x, y, r, color) {
  ctx.save(); ctx.translate(x, y); ctx.beginPath();
  for (var i = 0; i < 10; i++) {
    var a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath(); ctx.fillStyle = color || C.gold; ctx.fill(); ctx.restore();
}

/* ---------- 轻量 HTML 解析（弹窗 innerHTML → 节点树） ---------- */
function decodeEnt(s) {
  return String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
}
function parseHTML(html) {
  var root = { tag: "#root", cls: [], attrs: {}, children: [] }, stack = [root];
  var re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:\s+[a-zA-Z-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/g, m;
  var VOID = { img: 1, input: 1, br: 1, hr: 1, use: 1, path: 1, circle: 1, rect: 1, ellipse: 1 };
  while ((m = re.exec(html || ""))) {
    if (m[5] != null) {
      var t = decodeEnt(m[5]);
      if (t.trim()) stack[stack.length - 1].children.push({ tag: "#text", text: t, cls: [], attrs: {}, children: [] });
      continue;
    }
    var tag = m[2].toLowerCase();
    if (m[1] === "/") {
      for (var i = stack.length - 1; i > 0; i--) if (stack[i].tag === tag) { stack.length = i; break; }
      continue;
    }
    var attrs = {}, are = /([a-zA-Z-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g, am;
    while ((am = are.exec(m[3] || ""))) attrs[am[1]] = decodeEnt(am[2] != null ? am[2] : am[3] != null ? am[3] : am[4] != null ? am[4] : "");
    var node = { tag: tag, attrs: attrs, cls: (attrs["class"] || "").split(/\s+/).filter(Boolean), children: [] };
    stack[stack.length - 1].children.push(node);
    if (!VOID[tag] && m[4] !== "/") stack.push(node);
  }
  return root.children;
}
function nodeText(n) {
  if (!n) return "";
  if (n.tag === "#text") return n.text;
  if (n.tag === "br") return "\n";
  return n.children.map(nodeText).join("");
}
function hasCls(n, c) { return n.cls && n.cls.indexOf(c) >= 0; }
function styleVar(n, name) {
  var s = (n.attrs && n.attrs.style) || "", m = s.match(new RegExp(name + "\\s*:\\s*([^;]+)"));
  return m ? m[1].trim() : "";
}
function styleColor(n) {
  var s = (n.attrs && n.attrs.style) || "", m = s.match(/(?:^|;)color\s*:\s*([^;]+)/);
  return m ? m[1].trim() : "";
}
/* 内联片段：b/strong/em/i/small/span/svg/img 混排 */
function segments(n, base) {
  var out = [];
  (function walk(node, st) {
    if (node.tag === "#text") { if (node.text.trim()) out.push({ t: node.text.replace(/\s+/g, " "), st: st }); return; }
    if (node.tag === "br") { out.push({ t: "\n", st: st }); return; }
    if (node.tag === "svg") {
      var use = node.children.filter(function (c) { return c.tag === "use"; })[0];
      var href = use ? (use.attrs.href || "") : "";
      out.push({ icon: href.replace("#i-", "").replace("#em-", ""), st: st }); return;
    }
    if (node.tag === "img") { out.push({ img: node.attrs.src || (node.attrs["data-lazy"] ? spriteSrc(node.attrs["data-lazy"]) : ""), st: st }); return; }
    var s2 = { size: st.size, color: styleColor(node) || st.color, weight: st.weight };
    if (node.tag === "b" || node.tag === "strong" || node.tag === "h2") s2.weight = 900;
    if (node.tag === "small") { s2.size = st.size * 0.82; s2.color = styleColor(node) || "#b9d6f2"; }
    if (node.tag === "em" || node.tag === "i") s2.color = styleColor(node) || "#7ef0c9";
    node.children.forEach(function (c) { walk(c, s2); });
  })(n, base);
  return out;
}
function segWidth(segs) {
  var w = 0;
  segs.forEach(function (s) {
    if (s.icon) w += s.st.size * 1.25;
    else if (s.img) w += s.st.size * 1.6;
    else { font(s.st.size, s.st.weight); w += ctx.measureText(s.t).width; }
  });
  return w;
}
function drawSegs(segs, x, y, align, maxW) {
  var w = segWidth(segs), cx = align === "center" ? x + (maxW - w) / 2 : align === "right" ? x + maxW - w : x;
  segs.forEach(function (s) {
    if (s.icon) { glyph(s.icon, cx + s.st.size * 0.55, y, s.st.size * 1.1, s.st.color); cx += s.st.size * 1.25; }
    else if (s.img) { drawImgContain(s.img, cx, y - s.st.size * 0.8, s.st.size * 1.6, s.st.size * 1.6); cx += s.st.size * 1.6; }
    else { cx += text(s.t, cx, y, s.st.size, s.st.color, "left", s.st.weight); }
  });
  return w;
}
function inlineBlock(n, x, y, w, size, color, align, weight, lh) {
  var segs = segments(n, { size: size, color: color, weight: weight || 800 });
  var plain = segs.map(function (s) { return s.t || ""; }).join("");
  if (segWidth(segs) <= w && plain.indexOf("\n") < 0) {
    drawSegs(segs, x, y + (lh || size * 1.45) / 2, align || "left", w);
    return lh || size * 1.45;
  }
  return para(plain.replace(/\n/g, " "), x, y, w, size, color, lh || size * 1.45, align, weight);
}

/* ---------- 按钮（.go 金 / .second 蓝 / .tohome 链接） ---------- */
function drawButton(r, label, kind, opts) {
  opts = opts || {};
  if (kind === "go") label = String(label || "").replace(/[»›>]+\s*$/, "").trim();
  var dis = opts.disabled, press = pressed === opts.id;
  ctx.save();
  if (press && !dis) { ctx.translate(r.x + r.w / 2, r.y + r.h / 2); ctx.scale(0.965, 0.965); ctx.translate(-r.x - r.w / 2, -r.y - r.h / 2); }
  if (kind === "go") {
    ctx.shadowColor = "rgba(4,18,40,.55)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
    anglePath(r.x, r.y, r.w, r.h, Math.min(30, r.h * 0.28));
    ctx.fillStyle = dis ? "#5a6b80" : grad(r.x, r.y, r.w, r.h, [[0, "#ffe259"], [0.55, "#ffc21f"], [1, "#ff9a1f"]]);
    ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    anglePath(r.x, r.y + r.h - 5, r.w, 5, 2); ctx.fillStyle = dis ? "#46536a" : "#e56a00"; ctx.fill();
  } else if (kind === "second") {
    anglePath(r.x, r.y, r.w, r.h, Math.min(12, r.h * 0.22));
    ctx.fillStyle = dis ? "#22344c" : grad(r.x, r.y, r.w, r.h, [[0, "#2c537e"], [1, "#16304f"]], true);
    ctx.fill(); ctx.strokeStyle = dis ? "#3a4f6e" : "#7fc4ee"; ctx.lineWidth = 1.4; ctx.stroke();
  } else if (kind === "chip") {
    panel(r.x, r.y, r.w, r.h, 8, opts.active ? "#ffd34d" : "#1b3a5c", opts.active ? "#ffe89a" : "#4a7396");
  } else {
    panel(r.x, r.y, r.w, r.h, 9, grad(r.x, r.y, r.w, r.h, [[0, "#224163"], [1, "#142a43"]], true), "#3d6488");
  }
  var fs = opts.fontSize || clamp(r.h * 0.36, 13, 30);
  var col = kind === "go" || (kind === "chip" && opts.active) ? "#132033" : dis ? "#7d93ad" : "#eaf6ff";
  if (opts.segs) drawSegs(opts.segs, r.x + 6, r.y + r.h / 2, "center", r.w - 12);
  else {
    fs = fitSize(label, r.w - (kind === "go" ? 44 : 20), fs, 900);
    if (kind === "go") { ctx.save(); ctx.translate(r.x + r.w / 2, r.y + r.h / 2); ctx.transform(1, 0, -0.18, 1, 0, 0); ctx.translate(-r.x - r.w / 2, -r.y - r.h / 2); }
    var tw = text(label, r.x + r.w / 2 - (kind === "go" ? 16 : 0), r.y + r.h / 2, fs, col, "center", 900);
    if (kind === "go") ctx.restore();
    if (kind === "go") glyph("angle", r.x + r.w / 2 + tw / 2 + 8, r.y + r.h / 2, fs * 0.95, col);
  }
  ctx.restore();
  if (opts.onTap && !dis) hit(avoidAdjust(r), opts.onTap, label);
  return r;
}
function bezel(r, icon, label, onTap, active) {
  panel(r.x, r.y, r.w, r.h, r.h * 0.22,
    grad(r.x, r.y, r.w, r.h, [[0, "#233e60"], [1, "#0b203d"]], true), "#b6f1ff");
  ctx.save(); rr(r.x, r.y, r.w, r.h, r.h * 0.22); (window.__erClip || function (c) { try { c.clip(); } catch (e) {} })(ctx);
  ctx.fillStyle = "rgba(129,200,255,.18)"; ctx.fillRect(r.x, r.y, r.w, r.h * 0.32); ctx.restore();
  if (icon === "globe") {
    ctx.save(); ctx.strokeStyle = "#eaf6ff"; ctx.lineWidth = 2;
    var gx = r.x + r.w / 2, gy = r.y + r.h / 2, gr = r.h * 0.26;
    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 6.29); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(gx, gy, gr * 0.45, gr, 0, 0, 6.29); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx - gr, gy); ctx.lineTo(gx + gr, gy); ctx.stroke(); ctx.restore();
  } else if (icon) glyph(icon, label ? r.x + r.h * 0.52 : r.x + r.w / 2, r.y + r.h / 2, r.h * 0.52, "#eaf6ff");
  if (label) text(label, r.x + r.h * 0.95, r.y + r.h / 2, fitSize(label, r.w - r.h, r.h * 0.4, 900), "#eaf6ff", "left", 900);
  if (onTap) hit(avoidAdjust(r), onTap, label || icon);
}

/* ---------- 弹窗整页屏：通用节点布局 ---------- */
var FS = 22;   // 弹窗基准字号，随屏宽
function em(v) { return v * FS; }
function measure(fn) {
  var savedHits = hits;
  hits = [];
  ctx.save();
  // 抖音容器可能忽略 clip()，测量时把绘制移到画布外。
  ctx.translate(-2 * W, 0);
  try {
    return fn();
  } finally {
    ctx.restore();
    hits = savedHits;
  }
}
function btnKind(n) {
  if (hasCls(n, "go")) return "go";
  if (hasCls(n, "second")) return "second";
  return "plain";
}
function btnTap(n) {
  var action = n.attrs["data-action"], id = n.attrs.id;
  if (n.attrs.disabled != null) return null;
  if (id && SHARE_IDS[id]) return null;
  if (hasCls(n, "shareRank")) return null;
  return function () {
    if (n.attrs.type === "submit") { submitAlias(); return; }
    if (action) { window.__ER_MENU_BUTTON?.(action, id); return; }
    if (id) clickId(id);
  };
}
function isShareBtn(n) {
  return (n.attrs.id && SHARE_IDS[n.attrs.id]) || hasCls(n, "shareRank");
}
function layoutChildren(n, x, y, w, gap) {
  var cy = y;
  n.children.forEach(function (c) {
    if (c.tag === "#text" && !c.text.trim()) return;
    cy += layoutNode(c, x, cy, w) + (gap == null ? em(0.5) : gap);
  });
  return cy - y - (n.children.length ? (gap == null ? em(0.5) : gap) : 0);
}
function cardBg(x, y, w, h, tint) {
  panel(x, y, w, h, 10, grad(x, y, w, h, [[0, "#122e4e"], [1, "#0a1e36"]], true), "#2c4a6b");
  if (tint) { ctx.fillStyle = tint; ctx.fillRect(x + 10, y, w - 20, 3); }
}
function layoutNode(n, x, y, w) {
  if (hasCls(n, "wideView")) return 0;
  if (n.tag === "#text") return para(n.text.trim(), x, y, w, FS, C.text, em(1.45));
  if (n.tag === "br") return em(0.6);
  var cls = n.cls.join(" ");
  /* 按钮行 */
  if (hasCls(n, "bar-actions") || hasCls(n, "auditions")) {
    var btns = n.children.filter(function (c) { return c.tag === "button" && !isShareBtn(c); });
    if (!btns.length) return 0;
    var bh = em(2.5), bw = (w - em(0.6) * (btns.length - 1)) / btns.length;
    btns.forEach(function (b, i) {
      drawButton({ x: x + i * (bw + em(0.6)), y: y, w: bw, h: bh },
        nodeText(b).trim(), btnKind(b),
        { disabled: b.attrs.disabled != null, id: b.attrs["data-action"] || b.attrs.id, onTap: btnTap(b) });
    });
    return bh;
  }
  if (hasCls(n, "pauseButtons")) {
    var pb = n.children.filter(function (c) { return c.tag === "button"; });
    var ph = em(2.5), pw = (w - em(0.6)) / 2, rows = Math.ceil(pb.length / 2);
    pb.forEach(function (b, i) {
      drawButton({ x: x + (i % 2) * (pw + em(0.6)), y: y + Math.floor(i / 2) * (ph + em(0.55)), w: pw, h: ph },
        nodeText(b).trim(), btnKind(b), { id: b.attrs["data-action"], onTap: btnTap(b) });
    });
    return rows * ph + (rows - 1) * em(0.55);
  }
  /* 分段切换 */
  if (hasCls(n, "tabs") || hasCls(n, "boardSwitch") || hasCls(n, "quality")) {
    var tabs = n.children.filter(function (c) { return c.tag === "button" && !isShareBtn(c); });
    var th = em(2.15), tw = (w - em(0.45) * (tabs.length - 1)) / tabs.length;
    tabs.forEach(function (b, i) {
      var active = hasCls(b, "active") || b.attrs["aria-pressed"] === "true";
      drawButton({ x: x + i * (tw + em(0.45)), y: y, w: tw, h: th }, nodeText(b).trim(), "chip",
        { active: active, fontSize: FS * 0.95, id: b.attrs["data-action"], onTap: btnTap(b) });
    });
    return th;
  }
  /* 账户/携带条 */
  if (hasCls(n, "carry")) {
    var chh2 = em(3.4);
    panel(x, y, w, chh2, 8, "#07182d", "#274561");
    var cLeft = n.children[0], cRight = n.children[1];
    if (cLeft) {
      var cb = cLeft.children.filter(function (c) { return c.tag === "b"; })[0];
      var csm = cLeft.children.filter(function (c) { return c.tag === "small"; })[0];
      text(cb ? nodeText(cb).trim() : "", x + em(0.8), y + em(1.0), FS * 1.02, "#fff", "left", 900);
      if (csm) text(nodeText(csm).trim(), x + em(0.8), y + em(2.35),
        fitSize(nodeText(csm).trim(), w * 0.6, FS * 0.82, 700), "#b9d6f2", "left", 700);
    }
    if (cRight) {
      var coin = cRight.children.filter(function (c) { return hasCls(c, "coin"); })[0];
      var rsm = cRight.children.filter(function (c) { return c.tag === "small"; })[0];
      text(coin ? nodeText(coin).trim() : "", x + w - em(0.8), y + em(1.0), FS, "#ffdd47", "right", 900);
      if (rsm) text(nodeText(rsm).trim(), x + w - em(0.8), y + em(2.35), FS * 0.82, C.dim, "right", 700);
    }
    return chh2;
  }
  if (hasCls(n, "account")) {
    var ah = em(2.6);
    panel(x, y, w, ah, 8, "#07182d", "#274561");
    var left = n.children[0], right = n.children[1];
    if (left) inlineBlock(left, x + em(0.8), y + em(0.35), w * 0.62, FS, "#ffdd47", "left", 900, em(1.9));
    if (right) {
      var rt = nodeText(right).trim();
      text(rt, x + w - em(0.8), y + ah / 2, fitSize(rt, w * 0.34, FS * 0.8, 700), C.dim, "right", 700);
    }
    return ah;
  }
  /* 英雄面板 brief/pauseHead/endCheck/runHero */
  if (hasCls(n, "brief") || hasCls(n, "pauseHead") || hasCls(n, "endCheck") || hasCls(n, "runHero")) {
    var hh = em(5.6);
    panel(x, y, w, hh, 12, grad(x, y, w, hh, [[0, "#092039"], [1, "#133e63"]], true), "#72bce1");
    var imgN = n.children.filter(function (c) { return c.tag === "img"; })[0];
    if (imgN) drawImgContain(imgN.attrs.src || spriteSrc(imgN.attrs["data-lazy"] || ""), x + w - em(4.4), y + em(0.3), em(4), hh - em(0.6));
    var texts = [];
    (function collect(node) {
      node.children.forEach(function (c) {
        if (c.tag === "img") return;
        if (c.tag === "#text") { if (c.text.trim()) texts.push({ t: c.text.trim(), big: false }); }
        else if (c.tag === "h2" || c.tag === "strong" || hasCls(c, "runScore")) texts.push({ t: nodeText(c).trim(), big: true });
        else collect(c);
      });
    })(n);
    var ty = y + em(0.55);
    texts.slice(0, 4).forEach(function (t) {
      if (t.big) { text(t.t, x + em(0.9), ty + em(0.85), fitSize(t.t, w - em(6), FS * 1.9, 900, true), "#fff", "left", 900, true); ty += em(1.8); }
      else { text(t.t, x + em(0.9), ty + em(0.5), fitSize(t.t, w - em(6), FS * 0.88, 800), "#b9d6f2", "left", 800); ty += em(1.05); }
    });
    return hh;
  }
  /* 统计格 */
  if (hasCls(n, "summary") || hasCls(n, "runNumbers")) {
    var cells = n.children.filter(function (c) { return c.tag !== "#text"; });
    var cols = Math.min(cells.length, 4) || 1, cw = w / cols, chh = em(3.1);
    cells.forEach(function (c, i) {
      var cx = x + (i % cols) * cw, cy2 = y + Math.floor(i / cols) * chh;
      var b = c.children.filter(function (k) { return k.tag === "b"; })[0];
      var label = nodeText(c).replace(b ? nodeText(b) : "", "").trim();
      text(label, cx + cw / 2, cy2 + em(0.75), FS * 0.8, C.faint, "center", 800);
      text(b ? nodeText(b).trim() : nodeText(c).trim(), cx + cw / 2, cy2 + em(1.95), FS * 1.35, "#fff", "center", 900, true);
    });
    return Math.ceil(cells.length / cols) * chh;
  }
  if (hasCls(n, "loadout")) {
    var items = n.children.filter(function (c) { return c.tag !== "#text"; });
    if (!items.length) return 0;
    var lw = (w - em(0.5) * (items.length - 1)) / items.length, lh2 = em(4.4);
    items.forEach(function (c, i) {
      var cx = x + i * (lw + em(0.5));
      cardBg(cx, y, lw, lh2, styleVar(c, "--tint"));
      var im = c.children.filter(function (k) { return k.tag === "img"; })[0];
      if (im) drawImgContain(im.attrs.src || spriteSrc(im.attrs["data-lazy"] || ""), cx + lw * 0.18, y + em(0.25), lw * 0.64, em(2.5));
      var bt = c.children.filter(function (k) { return k.tag === "b"; })[0];
      var label = bt ? nodeText(bt).trim() : nodeText(c).trim();
      para(label, cx + 4, y + em(2.85), lw - 8, FS * 0.72, "#eaf6ff", em(0.95), "center", 800);
    });
    return lh2;
  }
  if (hasCls(n, "badges")) {
    var chips = n.children.filter(function (c) { return c.tag !== "#text"; });
    var cx3 = x, cy3 = y, rowH = em(1.7);
    chips.forEach(function (c) {
      var label = nodeText(c).trim(); font(FS * 0.8, 800);
      var cw2 = ctx.measureText(label).width + em(1.1);
      if (cx3 + cw2 > x + w && cx3 > x) { cx3 = x; cy3 += rowH + em(0.4); }
      panel(cx3, cy3, cw2, rowH, rowH / 2, "#0d2745", "#33587c");
      text(label, cx3 + cw2 / 2, cy3 + rowH / 2, FS * 0.8, styleColor(c) || "#d9efff", "center", 800);
      cx3 += cw2 + em(0.45);
    });
    return chips.length ? cy3 - y + rowH : 0;
  }
  /* 行卡片 labrow/growthRow */
  if (hasCls(n, "labrow") || hasCls(n, "growthRow")) {
    var rh = em(3.6);
    cardBg(x, y, w, rh, styleVar(n, "--tint"));
    var im2 = n.children.filter(function (c) { return c.tag === "img"; })[0];
    if (im2) drawImgContain(im2.attrs.src || spriteSrc(im2.attrs["data-lazy"] || ""), x + em(0.5), y + em(0.4), em(3.4), rh - em(0.8));
    var mid = n.children.filter(function (c) { return c.tag === "div"; })[0];
    var upBtn = n.children.filter(function (c) { return c.tag === "button"; })[0];
    var midW = w - em(4.6) - (upBtn ? em(6.4) : em(0.6));
    if (mid) {
      var lines = mid.children.filter(function (c) { return c.tag !== "#text" && !hasCls(c, "steps"); });
      var ly = y + em(0.45);
      lines.slice(0, 2).forEach(function (ln, i) {
        ly += inlineBlock(ln, x + em(4.4), ly, midW, i === 0 ? FS * 1.02 : FS * 0.85,
          i === 0 ? "#fff" : "#b9d6f2", "left", i === 0 ? 900 : 700, em(1.25));
      });
      var steps = mid.children.filter(function (c) { return hasCls(c, "steps"); })[0];
      if (steps) {
        var pips = steps.children, pw2 = Math.min(em(2.2), (midW - em(0.3) * pips.length) / Math.max(1, pips.length));
        pips.forEach(function (p, i) {
          ctx.fillStyle = hasCls(p, "lit") ? C.gold : "#0a1c33";
          ctx.fillRect(x + em(4.4) + i * (pw2 + em(0.3)), y + rh - em(0.85), pw2, em(0.32));
        });
      }
    }
    if (upBtn) {
      drawButton({ x: x + w - em(6.1), y: y + (rh - em(2.1)) / 2, w: em(5.6), h: em(2.1) },
        nodeText(upBtn).trim(), "plain",
        { disabled: upBtn.attrs.disabled != null, fontSize: FS * 0.85, id: upBtn.attrs["data-action"], onTap: btnTap(upBtn),
          segs: segments(upBtn, { size: FS * 0.85, color: upBtn.attrs.disabled != null ? "#7d93ad" : "#ffe259", weight: 900 }) });
    }
    return rh;
  }
  if (hasCls(n, "earnedSkill")) {
    var eh = em(2.9); panel(x, y, w, eh, 8, "#051a31", "#274561");
    var b2 = n.children.filter(function (c) { return c.tag === "b"; })[0];
    var sm = n.children.filter(function (c) { return c.tag === "small"; })[0];
    if (b2) text(nodeText(b2).trim(), x + em(0.8), y + em(0.85), FS, "#fff", "left", 900);
    if (sm) para(nodeText(sm).trim(), x + em(0.8), y + em(1.45), w - em(1.6), FS * 0.82, C.dim, em(1.1));
    return eh;
  }
  /* 组合/图鉴说明卡 */
  if (hasCls(n, "combinations") || hasCls(n, "buildRead") || hasCls(n, "fieldbook")) {
    var inner = measure(function () { return layoutChildren(n, x + em(0.85), y + em(0.7), w - em(1.7), em(0.35)); });
    cardBg(x, y, w, inner + em(1.4));
    layoutChildren(n, x + em(0.85), y + em(0.7), w - em(1.7), em(0.35));
    return inner + em(1.4);
  }
  if (n.tag === "details") {
    var sum = n.children.filter(function (c) { return c.tag === "summary"; })[0];
    var key = nodeText(sum).trim(), open = !!expanded[key];
    var sh = em(2.3);
    drawButton({ x: x, y: y, w: w, h: sh }, (open ? "▾ " : "▸ ") + key, "plain",
      { fontSize: FS * 0.92, onTap: function () { expanded[key] = !open; dirty = true; } });
    if (!open) return sh;
    var rest = { tag: "div", cls: [], attrs: {}, children: n.children.filter(function (c) { return c.tag !== "summary"; }) };
    return sh + em(0.5) + layoutChildren(rest, x, y + sh + em(0.5), w, em(0.5));
  }
  /* 排行榜行 */
  if (hasCls(n, "boardRow")) {
    var bh2 = em(3.9);
    panel(x, y, w, bh2, 8, "#0a1f38", "#223f5e");
    var rank = n.children.filter(function (c) { return c.tag === "span"; })[0];
    var rn = rank ? nodeText(rank).trim() : "";
    var medal = hasCls(n, "medal1") ? "#ffcf4a" : hasCls(n, "medal2") ? "#d7e6f5" : hasCls(n, "medal3") ? "#e8a06a" : "";
    if (medal) { ctx.beginPath(); ctx.moveTo(x + em(0.7), y + em(0.8)); ctx.lineTo(x + em(2.3), y + em(0.8));
      ctx.lineTo(x + em(2.05), y + em(2.5)); ctx.lineTo(x + em(1.5), y + em(2.95)); ctx.lineTo(x + em(0.95), y + em(2.5));
      ctx.closePath(); ctx.fillStyle = medal; ctx.fill(); }
    text(rn, x + em(1.5), y + bh2 / 2 - em(0.25), FS * 1.15, medal ? "#132033" : "#9fc3e8", "center", 900, true);
    var midDiv = n.children.filter(function (c) { return c.tag === "div"; })[0];
    if (midDiv) {
      var nm = midDiv.children.filter(function (c) { return c.tag === "b"; })[0];
      var subs = midDiv.children.filter(function (c) { return c.tag === "small"; });
      text(maskName(nm ? nodeText(nm) : ""), x + em(3.1), y + em(0.95), FS * 1.05, "#fff", "left", 900);
      subs.forEach(function (s, i) {
        text(nodeText(s).trim(), x + em(3.1), y + em(2.0 + i * 0.95), FS * 0.8,
          hasCls(s, "buildTag") ? "#6ff2d8" : "#9fc3e8", "left", 700);
      });
    }
    var scoreDiv = n.children.filter(function (c) { return c.tag === "div"; })[1];
    if (scoreDiv) text(nodeText(scoreDiv).trim(), x + w - em(0.8), y + bh2 / 2, FS * 1.1, "#ffe2a8", "right", 900, true);
    return bh2;
  }
  if (hasCls(n, "boardMe")) {
    var mh = em(3.6);
    panel(x, y, w, mh, 10, grad(x, y, w, mh, [[0, "#14507e"], [1, "#0d3358"]], true), "#56c8ee");
    var lines2 = [];
    (function collect2(node) {
      node.children.forEach(function (c) {
        if (c.tag === "#text") { if (c.text.trim()) lines2.push(c.text.trim()); }
        else if (c.children.every(function (k) { return k.tag === "#text"; })) lines2.push(nodeText(c).trim());
        else collect2(c);
      });
    })(n);
    lines2.filter(Boolean).slice(0, 3).forEach(function (l, i) {
      text(l, x + w / 2, y + em(0.85 + i * 1.05), i === lines2.length - 1 ? FS * 1.15 : FS * 0.85,
        i === lines2.length - 1 ? "#ffd34d" : "#cfeaff", "center", 900);
    });
    return mh;
  }
  /* 设置行 / 滑杆点选档位 */
  if (n.tag === "label" || hasCls(n, "optrow")) {
    var input = n.children.filter(function (c) { return c.tag === "input"; })[0];
    var labelN = n.children.filter(function (c) { return c.tag === "span" && !hasCls(c, "switch"); })[0];
    var label = labelN ? nodeText(labelN).trim()
      : n.children.filter(function (c) { return c.tag === "#text"; }).map(function (c) { return c.text; }).join("").trim();
    if (input && input.attrs.type === "range") return layoutSlider(n, input, label, x, y, w);
    if (n.tag === "button" || hasCls(n, "optrow")) {
      var oh = em(2.5);
      panel(x, y, w, oh, 8, "rgba(13,33,56,.55)", "rgba(44,74,107,.45)");
      text(label, x + em(0.8), y + oh / 2, FS, "#eaf6ff", "left", 800);
      var sw = n.children.filter(function (c) { return hasCls(c, "switch"); })[0];
      var q = n.children.filter(function (c) { return hasCls(c, "quality"); })[0];
      var sel = n.children.filter(function (c) { return c.tag === "select"; })[0];
      if (sw) {
        var on = hasCls(sw, "on"), swW = em(3.6);
        panel(x + w - swW - em(0.6), y + (oh - em(1.7)) / 2, swW, em(1.7), 6, on ? "#2fd8b0" : "#32435a");
        text(nodeText(sw).trim(), x + w - swW / 2 - em(0.6), y + oh / 2, FS * 0.85, "#fff", "center", 900);
      }
      if (q) layoutNode(q, x + w * 0.42, y + (oh - em(2.15)) / 2, w * 0.58 - em(0.5));
      if (sel) {
        var opts = sel.children.filter(function (c) { return c.tag === "option"; });
        var cur = opts.filter(function (o) { return o.attrs.selected != null; })[0] || opts[0];
        drawButton({ x: x + w * 0.52, y: y + em(0.3), w: w * 0.48 - em(0.5), h: oh - em(0.6) },
          (cur ? nodeText(cur).trim() : "") + " ▾", "plain", { fontSize: FS * 0.85, onTap: function () {
            var el = byId("body") && byId("body").querySelector ? byId("body").querySelector("select") : null;
            if (el && el.options && el.options.length) {
              el.selectedIndex = (el.selectedIndex + 1) % el.options.length;
              try { el.dispatchEvent(new Event("change", { bubbles: true })); } catch (e) {}
            }
            dirty = true;
          } });
      }
      if (n.tag === "button") hit({ x: x, y: y, w: w, h: oh }, btnTap(n), label);
      return oh;
    }
  }
  /* 图鉴 */
  if (hasCls(n, "arsenal")) return layoutChildren(n, x, y, w, em(0.7));
  if (hasCls(n, "rack")) {
    var parts = n.children.filter(function (c) { return c.tag === "button"; });
    var cols2 = W > H ? 4 : 3, pw3 = (w - em(0.55) * (cols2 - 1)) / cols2, ph2 = em(5.2);
    parts.forEach(function (p, i) {
      var cx = x + (i % cols2) * (pw3 + em(0.55)), cy = y + Math.floor(i / cols2) * (ph2 + em(0.55));
      cardBg(cx, cy, pw3, ph2, styleVar(p, "--tint"));
      if (hasCls(p, "active")) { rr(cx, cy, pw3, ph2, 10); ctx.strokeStyle = C.gold; ctx.lineWidth = 2.4; ctx.stroke(); }
      var im3 = p.children.filter(function (c) { return c.tag === "img"; })[0];
      if (im3) drawImgContain(im3.attrs.src || spriteSrc(im3.attrs["data-lazy"] || ""), cx + pw3 * 0.14, cy + em(0.3), pw3 * 0.72, em(3.1));
      var sp = p.children.filter(function (c) { return c.tag === "span"; })[0];
      text(sp ? nodeText(sp).trim() : "", cx + pw3 / 2, cy + ph2 - em(0.85), fitSize(sp ? nodeText(sp).trim() : "", pw3 - 8, FS * 0.82, 800), "#eaf6ff", "center", 800);
      var chk = p.children.filter(function (c) { return c.tag === "b"; })[0];
      if (chk) text("✓", cx + pw3 - em(0.8), cy + em(0.8), FS, "#6ff2a8", "center", 900);
      hit({ x: cx, y: cy, w: pw3, h: ph2 }, btnTap(p), sp ? nodeText(sp).trim() : "");
    });
    return Math.ceil(parts.length / cols2) * (ph2 + em(0.55)) - em(0.55);
  }
  if (hasCls(n, "spec")) {
    var inner2 = measure(function () { return layoutChildren(n, x + em(1), y + em(0.8), w - em(2), em(0.45)); });
    panel(x, y, w, inner2 + em(1.6), 10, grad(x, y, w, inner2 + em(1.6), [[0, "#071a31"], [1, "#142d47"]], true), "#33587c");
    ctx.fillStyle = styleVar(n, "--tint") || C.blue; ctx.fillRect(x + 12, y, w - 24, 3);
    layoutChildren(n, x + em(1), y + em(0.8), w - em(2), em(0.45));
    return inner2 + em(1.6);
  }
  if (hasCls(n, "showcase")) {
    var shh = em(9.5);
    var rg = ctx.createRadialGradient(x + w / 2, y + shh / 2, 10, x + w / 2, y + shh / 2, w * 0.55);
    rg.addColorStop(0, "rgba(68,180,255,.28)"); rg.addColorStop(1, "rgba(68,180,255,0)");
    ctx.fillStyle = rg; ctx.fillRect(x, y, w, shh);
    var im4 = n.children.filter(function (c) { return c.tag === "img"; })[0];
    if (im4) drawImgContain(im4.attrs.src || spriteSrc(im4.attrs["data-lazy"] || ""), x + w * 0.22, y + em(0.4), w * 0.56, shh - em(1.4));
    var emN = n.children.filter(function (c) { return c.tag === "em"; })[0];
    if (emN) text(nodeText(emN).trim(), x + w / 2, y + shh - em(0.55), FS * 0.8, C.faint, "center", 700);
    return shh;
  }
  if (hasCls(n, "specrow")) {
    var spL = n.children.filter(function (c) { return c.tag === "span"; })[0];
    var spR = n.children.filter(function (c) { return c.tag === "small"; })[0];
    text(spL ? nodeText(spL).trim() : "", x, y + em(0.7), FS * 0.95, "#b9d6f2", "left", 800);
    if (spR) text(nodeText(spR).trim(), x + w, y + em(0.7), FS * 0.85, "#7ef0c9", "right", 800);
    return em(1.4);
  }
  if (hasCls(n, "bars")) {
    var cy4 = y;
    n.children.forEach(function (row) {
      var sp2 = row.children.filter(function (c) { return c.tag === "span"; })[0];
      var bar = row.children.filter(function (c) { return c.tag === "i"; })[0];
      var val = row.children.filter(function (c) { return c.tag === "b"; })[0];
      text(sp2 ? nodeText(sp2).trim() : "", x, cy4 + em(0.7), fitSize(sp2 ? nodeText(sp2).trim() : "", em(5), FS * 0.85, 800), C.dim, "left", 800);
      var bx = x + em(5.2), bw2 = w - em(8.2);
      panel(bx, cy4 + em(0.35), bw2, em(0.7), em(0.35), "#0a1c33");
      var pct = 0;
      if (bar && bar.children[0]) { var wm = (bar.children[0].attrs.style || "").match(/width:\s*([\d.]+)%/); pct = wm ? +wm[1] / 100 : 0; }
      if (pct > 0) panel(bx, cy4 + em(0.35), bw2 * clamp(pct, 0, 1), em(0.7), em(0.35), C.blue);
      text(val ? nodeText(val).trim() : "", x + w, cy4 + em(0.7), FS * 0.85, "#fff", "right", 900, true);
      cy4 += em(1.5);
    });
    return cy4 - y;
  }
  /* 宝箱选卡 */
  if (hasCls(n, "choices")) {
    var cards = n.children.filter(function (c) { return c.tag === "button"; });
    var portrait = H > W, gap = em(0.6);
    if (portrait) {
      var cy5 = y;
      cards.forEach(function (c) { cy5 += layoutChoiceCard(c, x, cy5, w) + gap; });
      return cy5 - y - gap;
    }
    var cw3 = (w - gap * (cards.length - 1)) / cards.length, maxH = 0;
    cards.forEach(function (c, i) { maxH = Math.max(maxH, measure(function () { return layoutChoiceCard(c, 0, 0, cw3); })); });
    cards.forEach(function (c, i) { layoutChoiceCard(c, x + i * (cw3 + gap), y, cw3, maxH); });
    return maxH;
  }
  /* 通用按钮 */
  if (n.tag === "button") {
    if (isShareBtn(n)) return 0;
    if (hasCls(n, "tohome")) {
      var th2 = em(2.2), label2 = nodeText(n).trim();
      text(label2, x + w / 2, y + th2 / 2, FS * 0.92, "#bccfe9", "center", 800);
      font(FS * 0.92, 800); var tw2 = ctx.measureText(label2).width;
      ctx.strokeStyle = "#bccfe9"; ctx.beginPath();
      ctx.moveTo(x + w / 2 - tw2 / 2, y + th2 / 2 + FS * 0.62); ctx.lineTo(x + w / 2 + tw2 / 2, y + th2 / 2 + FS * 0.62); ctx.stroke();
      hit({ x: x + w / 2 - tw2 / 2 - 16, y: y, w: tw2 + 32, h: th2 }, btnTap(n), label2);
      return th2;
    }
    if (n.children.some(function (c) { return c.tag === "img"; })) {   // journeys 存档行
      var jh = em(3.9); cardBg(x, y, w, jh);
      var im5 = n.children.filter(function (c) { return c.tag === "img"; })[0];
      drawImgContain(im5.attrs.src || spriteSrc(im5.attrs["data-lazy"] || ""), x + em(0.5), y + em(0.4), em(3.6), jh - em(0.8));
      var sp3 = n.children.filter(function (c) { return c.tag === "span"; })[0];
      if (sp3) {
        var bb = sp3.children.filter(function (c) { return c.tag === "b"; })[0];
        var ss = sp3.children.filter(function (c) { return c.tag === "small"; })[0];
        text(bb ? nodeText(bb).trim() : "", x + em(4.6), y + em(1.15), FS * 1.02, "#fff", "left", 900);
        if (ss) text(nodeText(ss).trim(), x + em(4.6), y + em(2.6), fitSize(nodeText(ss).trim(), w - em(6.4), FS * 0.82, 700), C.dim, "left", 700);
      }
      glyph("angle", x + w - em(1.1), y + jh / 2, FS * 1.1, "#9fc3e8");
      hit({ x: x, y: y, w: w, h: jh }, btnTap(n), nodeText(n).trim());
      return jh;
    }
    var bh3 = em(2.5);
    drawButton({ x: x, y: y, w: w, h: bh3 }, nodeText(n).trim(), btnKind(n),
      { disabled: n.attrs.disabled != null, id: n.attrs["data-action"] || n.attrs.id, onTap: btnTap(n) });
    return bh3;
  }
  /* 段落类 */
  if (n.tag === "p" || hasCls(n, "lead") || hasCls(n, "fine") || hasCls(n, "boardTip") ||
      hasCls(n, "qualityHint") || hasCls(n, "saveError") || hasCls(n, "defenseRecord") ||
      hasCls(n, "listenStage") || hasCls(n, "tagline") || hasCls(n, "pendingScore") ||
      hasCls(n, "nameNotice") || hasCls(n, "lastStrike")) {
    var isLead = hasCls(n, "lead") || hasCls(n, "pendingScore");
    var col = hasCls(n, "saveError") ? "#ffb3a8" : isLead ? "#d9efff" : C.dim;
    if (hasCls(n, "lastStrike")) {
      var lh3 = em(3.4); panel(x, y, w, lh3, 10, "#3a1626", "#a84a6e");
      layoutChildren(n, x + em(0.85), y + em(0.5), w - em(1.7), em(0.3));
      return lh3;
    }
    return para(nodeText(n).trim(), x, y, w, isLead ? FS : FS * 0.86, col, em(1.4),
      hasCls(n, "boardTip") ? "center" : "left", isLead ? 800 : 700);
  }
  if (n.tag === "h2") return inlineBlock(n, x, y, w, FS * 1.45, "#fff", "left", 900, em(1.9));
  if (n.tag === "h1") return inlineBlock(n, x, y, w, FS * 1.7, "#fff", "left", 900, em(2.1));
  if (n.tag === "img") { drawImgContain(n.attrs.src || spriteSrc(n.attrs["data-lazy"] || ""), x, y, w, em(6)); return em(6); }
  if (n.tag === "input") return 0;   // 自由输入禁用（昵称走预设点选）
  if (n.tag === "form" && hasCls(n, "nameForm")) return layoutAliasForm(n, x, y, w);
  if (hasCls(n, "config") || hasCls(n, "viewOptions") || hasCls(n, "soundOptions") ||
      hasCls(n, "mixControls") || hasCls(n, "research") || hasCls(n, "journeys") ||
      hasCls(n, "studyRows") || hasCls(n, "ownedSkills") || n.tag === "div" || n.tag === "section" ||
      n.tag === "form" || n.tag === "span") {
    /* 纯内联容器：无块级子元素时按一行/段落 */
    var blockKids = n.children.some(function (c) {
      return ["div", "section", "button", "p", "form", "details", "label", "h2"].indexOf(c.tag) >= 0;
    });
    if (!blockKids && nodeText(n).trim()) {
      return inlineBlock(n, x, y, w, FS * 0.95, styleColor(n) || C.text, "left", 800, em(1.4));
    }
    return layoutChildren(n, x, y, w, em(0.5));
  }
  return layoutChildren(n, x, y, w, em(0.5));
}

/* 滑杆 → 点选档位（点轨道定档，± 微调） */
function layoutSlider(n, input, label, x, y, w) {
  var h = em(2.6), min = +input.attrs.min || 0, max = +input.attrs.max || 100;
  var step = +input.attrs.step || 5, val = +input.attrs.value || 0;
  var out = n.children.filter(function (c) { return c.tag === "output"; })[0];
  var outTxt = out ? nodeText(out).trim() : val + "%";
  panel(x, y, w, h, 8, "rgba(13,33,56,.55)", "rgba(44,74,107,.45)");
  text(label, x + em(0.8), y + h / 2, fitSize(label, w * 0.3, FS * 0.95, 800), "#eaf6ff", "left", 800);
  var tx = x + w * 0.34, tw = w * 0.48, ty = y + h / 2;
  panel(tx, ty - 3, tw, 6, 3, "#33587c");
  var pct = clamp((val - min) / (max - min), 0, 1);
  panel(tx, ty - 3, tw * pct, 6, 3, C.gold);
  ctx.beginPath(); ctx.arc(tx + tw * pct, ty, em(0.52), 0, 6.29);
  ctx.fillStyle = "#ffe259"; ctx.fill(); ctx.strokeStyle = "#8a5a00"; ctx.lineWidth = 2; ctx.stroke();
  text(outTxt, x + w - em(0.7), ty, FS * 0.9, "#ffe2a8", "right", 900, true);
  function setVal(v) {
    v = clamp(Math.round(v / step) * step, min, max);
    var body = byId("body");
    var el = body && body.querySelector ? body.querySelector('[data-opt="' + input.attrs["data-opt"] + '"]') : null;
    if (el) {
      el.value = v;
      try { el.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
    }
    dirty = true;
  }
  hit({ x: tx - 14, y: y, w: tw + 28, h: h }, function (px) {
    setVal(min + clamp((px - tx) / tw, 0, 1) * (max - min));
  }, label);
  return h;
}
/* 昵称：预设名点选（禁自由输入） */
function submitAlias() {
  var inp = byId("nickname"), form = byId("nameForm");
  var name = aliasPick || (inp && inp.value) || "";
  if (!name) {
    var err = byId("nameError");
    if (err) err.textContent = isZh() ? "请先点选一个预设昵称" : "Pick a preset name first";
    dirty = true; return;
  }
  if (inp) inp.value = name;
  if (form) {
    try { form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); }
    catch (e) { if (form.onsubmit) form.onsubmit({ preventDefault: function () {} }); }
  }
  dirty = true;
}
function layoutAliasForm(n, x, y, w) {
  var cy = y;
  var label = n.children.filter(function (c) { return c.tag === "label"; })[0];
  text((label ? nodeText(label).trim() : "") + (isZh() ? "（点选预设）" : " (pick one)"),
    x, cy + em(0.7), FS, "#eaf6ff", "left", 900);
  cy += em(1.6);
  var inp = byId("nickname");
  var current = aliasPick || (inp && inp.value) || "";
  var boxH = em(2.7);
  panel(x, cy, w, boxH, 10, "#07182d", "#56c8ee");
  text(current || (isZh() ? "尚未选择" : "Not selected"), x + w / 2, cy + boxH / 2,
    FS * 1.2, current ? "#ffe259" : C.faint, "center", 900);
  cy += boxH + em(0.7);
  var cols = 3, cw = (w - em(0.55) * (cols - 1)) / cols, ch = em(2.3);
  PRESET_NAMES.forEach(function (name, i) {
    var cx = x + (i % cols) * (cw + em(0.55)), cyy = cy + Math.floor(i / cols) * (ch + em(0.55));
    drawButton({ x: cx, y: cyy, w: cw, h: ch }, name, "chip",
      { active: current === name, fontSize: FS * 0.92, onTap: function () { aliasPick = name; dirty = true; } });
  });
  cy += Math.ceil(PRESET_NAMES.length / cols) * (ch + em(0.55));
  n.children.forEach(function (c) {
    if (c.tag === "p") cy += layoutNode(c, x, cy, w) + em(0.45);
  });
  var errTxt = txt("nameError");
  if (errTxt) { cy += para(errTxt, x, cy, w, FS * 0.88, "#ffb3a8", em(1.35)) + em(0.4); }
  var bar = n.children.filter(function (c) { return hasCls(c, "bar-actions"); })[0];
  if (bar) cy += layoutNode(bar, x, cy, w);
  return cy - y;
}
/* 宝箱选卡 */
function layoutChoiceCard(n, x, y, w, fixedH) {
  var shade = styleVar(n, "--shade") || C.blue;
  var inner = measure(function () { return choiceInner(n, x, y, w); });
  var h = fixedH || inner;
  panel(x, y, w, h, 12, grad(x, y, w, h, [[0, "#1a3a5e"], [1, "#0b1930"]], true), shade);
  ctx.fillStyle = shade; ctx.fillRect(x + 14, y, w - 28, 3);
  choiceInner(n, x, y, w);
  hit({ x: x, y: y, w: w, h: h }, btnTap(n), nodeText(n).trim().slice(0, 24));
  return h;
}
function choiceInner(n, x, y, w) {
  var pad = em(0.85), cy = y + em(0.7), iw = w - pad * 2;
  var header = n.children.filter(function (c) { return c.tag === "header"; })[0];
  if (header) {
    var parts = header.children.filter(function (c) { return c.tag !== "#text"; });
    if (parts[0]) text(nodeText(parts[0]).trim(), x + pad, cy + em(0.6), FS * 0.9, "#9fc3e8", "left", 900);
    var last = parts[parts.length - 1];
    if (last && last !== parts[0]) text(nodeText(last).trim(), x + w - pad, cy + em(0.6), FS * 0.85,
      styleColor(last) || "#7ef0c9", "right", 800);
    cy += em(1.35);
  }
  var painting = n.children.filter(function (c) { return hasCls(c, "painting"); })[0];
  var perk = n.children.filter(function (c) { return hasCls(c, "perkText"); })[0];
  var portrait = H > W;
  var imgSize = portrait ? em(6.2) : Math.min(iw * 0.92, em(8.5));
  if (painting) {
    var tile = painting.children.filter(function (c) { return c.tag === "canvas"; })[0];
    var px = portrait ? x + pad : x + (w - imgSize) / 2;
    if (tile) {
      var im = img(spriteSrc("talents-6"));
      if (im) {
        var tw = (im.naturalWidth || im.width) / 6, idx = +tile.attrs["data-tile"] || 0;
        ctx.save(); rr(px, cy, imgSize, imgSize, 10); (window.__erClip || function (c) { try { c.clip(); } catch (e) {} })(ctx);
        ctx.drawImage(im, (idx % 6) * tw + 3, Math.floor(idx / 6) * tw + 3, tw - 6, tw - 6, px, cy, imgSize, imgSize);
        ctx.restore();
      } else if (tile.attrs["data-icon"]) drawImgContain(spriteSrc(tile.attrs["data-icon"]), px, cy, imgSize, imgSize);
    } else drawImgContain(spriteSrc("form-support-1"), px, cy, imgSize, imgSize);
    var grades = painting.children.filter(function (c) { return hasCls(c, "grades"); })[0];
    if (grades) grades.children.forEach(function (g, i) {
      ctx.fillStyle = hasCls(g, "active") ? C.gold : "#33587c";
      ctx.fillRect(px + i * em(1.15), cy + imgSize - em(0.55), em(0.95), em(0.3));
    });
  }
  var tx = portrait ? x + pad + imgSize + em(0.8) : x + pad;
  var twd = portrait ? iw - imgSize - em(0.8) : iw;
  var ty = cy;
  if (perk) {
    perk.children.forEach(function (c) {
      if (c.tag === "b") ty += inlineBlock(c, tx, ty, twd, FS * 1.18, "#fff", portrait ? "left" : "center", 900, em(1.5));
      else if (c.tag === "p") ty += para(nodeText(c).trim(), tx, ty, twd, FS * 0.88, "#cce7ff", em(1.3), portrait ? "left" : "center", 700);
      else if (c.tag === "div") ty += inlineBlock(c, tx, ty, twd, FS * 0.9, "#ffe2a8", portrait ? "left" : "center", 900, em(1.35));
      else if (c.tag === "small") ty += para(nodeText(c).trim(), tx, ty, twd, FS * 0.8, "#7ef0c9", em(1.2), portrait ? "left" : "center", 700);
    });
  }
  cy = Math.max(cy + imgSize, ty) + em(0.55);
  var strong = n.children.filter(function (c) { return c.tag === "strong"; })[0];
  if (strong) {
    drawButton({ x: x + pad, y: cy, w: iw, h: em(2.3) }, nodeText(strong).trim(), "go", { fontSize: FS });
    cy += em(2.3);
  }
  return cy - y + em(0.75);
}
/* 弹窗屏（整页） */
var popupBodyRect = null;
function drawPopup() {
  var mode = (byId("popup") && byId("popup").className) || "";
  if (mode !== lastMode) { lastMode = mode; scrollY = 0; }
  FS = (mode === "board" || mode === "alias") ? clamp(H * 0.0195, 14, 18)
    : mode === "armory" ? clamp(Math.min(H * 0.0202, W * 0.0166), 13, 21)
    : mode === "guide" ? clamp(W * 0.0264, 14, 19)
    : mode === "settings" ? clamp(W * 0.0257, 14, 18.5)
    : clamp(W * 0.033, 14, 26);
  /* 背景：原 home 模糊感以暗罩+封面低透明近似 */
  ctx.fillStyle = "rgba(3,12,30,.80)"; ctx.fillRect(0, 0, W, H);
  var pwCap = { board: 560, alias: 560, armory: 960, settings: 650, guide: 650, result: 680,
    pause: 480, base: 660, saves: 635, confirm: 406, draft: 970, paths: 890, book: 890 }[mode] || 890;
  var pw = Math.min(W * 0.94, pwCap), px = (W - pw) / 2;
  var bodyHTML = byId("body") ? (byId("body").innerHTML || "") : "";
  var nodes = parseHTML(bodyHTML);
  var pad = clamp(H * 0.03, 16, 34);
  var headH = em(4.4);
  var contentH = measure(function () {
    return layoutChildren({ children: nodes }, px + pad, 0, pw - pad * 2, em(0.55));
  });
  var maxH = H - safe.top - safe.bottom - H * 0.04;
  var ph = Math.min(maxH, headH + contentH + pad * 1.4);
  var py = safe.top + (H - safe.top - safe.bottom - ph) / 2;
  ctx.save();
  ctx.shadowColor = "rgba(3,10,28,.6)"; ctx.shadowBlur = 34; ctx.shadowOffsetY = 14;
  panel(px, py, pw, ph, 15, grad(px, py, pw, ph, [[0, "#0e2c4e"], [0.36, "#091f38"], [0.82, "#07182c"], [1, "#0a213e"]], true), "#4e7090");
  ctx.restore();
  ctx.fillStyle = "#67e6ff"; ctx.fillRect(px + 16, py, pw - 32, 3);
  /* 标题 */
  text(txt("sub"), px + pad, py + pad * 0.72, FS * 0.8, "#6fd8f2", "left", 800);
  var title = txt("popupTitle");
  ctx.save(); ctx.translate(px + pad, py + pad * 0.72 + em(1.55)); ctx.transform(1, 0, -0.14, 1, 0, 0);
  text(title, 0, 0, fitSize(title, pw - pad * 2 - em(3.4), FS * 1.6, 900), "#fff", "left", 900); ctx.restore();
  if (shown("close")) {
    var cr = { x: px + pw - pad - em(2.5), y: py + pad * 0.55, w: em(2.5), h: em(2.5) };
    bezel(cr, "close", "", function () { window.__ER_MENU_BUTTON?.(undefined, "close"); });
  }
  var bodyY = py + headH, bodyH = ph - headH - pad * 0.7;
  popupBodyRect = { x: px, y: bodyY, w: pw, h: bodyH };
  scrollMax = Math.max(0, contentH - bodyH);
  scrollY = clamp(scrollY, 0, scrollMax);
  ctx.save(); ctx.beginPath(); ctx.rect(px + 2, bodyY, pw - 4, bodyH); (window.__erClip || function (c) { try { c.clip(); } catch (e) {} })(ctx);
  var savedHits = hits.length;
  layoutChildren({ children: nodes }, px + pad, bodyY - scrollY, pw - pad * 2, em(0.55));
  for (var i = savedHits; i < hits.length; i++) hits[i].scroll = true;
  ctx.restore();
  if (scrollMax > 0) {
    var barH = Math.max(36, bodyH * bodyH / contentH);
    panel(px + pw - 9, bodyY + (bodyH - barH) * (scrollY / scrollMax), 5, barH, 2.5, "#456a8b");
  }
}

/* ---------- 主界面 / Feed ---------- */
function drawCoverBg(dim) {
  var portrait = H > W;
  ctx.fillStyle = "#061730"; ctx.fillRect(0, 0, W, H);
  if (portrait) {
    /* 原 CSS 竖屏: .poster{height:67%;object-position:74% center} */
    if (!drawImgCover(spriteSrc("cover"), 0, 0, W, H * 0.67, 0.74, 0.5)) {
      ctx.fillStyle = grad(0, 0, W, H, [[0, "#1b4a7a"], [1, "#0a1c33"]]); ctx.fillRect(0, 0, W, H);
    }
    /* .coverMist 竖屏渐变原值 */
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "rgba(0,17,38,.36)"); g.addColorStop(0.13, "rgba(0,17,38,0)");
    g.addColorStop(0.35, "rgba(0,17,38,0)"); g.addColorStop(0.49, "rgba(7,26,57,.42)");
    g.addColorStop(0.67, "#061730"); g.addColorStop(1, "#061730");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  } else {
    if (!drawImgCover(spriteSrc("cover"), 0, 0, W, H, 0.65, 0.38)) {
      ctx.fillStyle = grad(0, 0, W, H, [[0, "#1b4a7a"], [1, "#0a1c33"]]); ctx.fillRect(0, 0, W, H);
    }
    var g2 = ctx.createLinearGradient(0, H * 0.42, 0, H);
    g2.addColorStop(0, "rgba(6,22,44,0)"); g2.addColorStop(0.55, "rgba(6,22,44,.42)"); g2.addColorStop(1, "rgba(4,16,34,.94)");
    ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
  }
  if (dim) { ctx.fillStyle = "rgba(4,16,34," + dim + ")"; ctx.fillRect(0, 0, W, H); }
  /* cinders 火星 */
  var t = performance.now() / 1000;
  ctx.fillStyle = "rgba(255,190,90,.75)";
  for (var i = 0; i < 26; i++) {
    var cx = ((i * 31.371) % 99) / 100 * W + Math.sin(t * 0.7 + i) * 6;
    var cy = H - ((t * (26 + (i % 13) * 4) + i * 173) % (H * 0.72));
    ctx.globalAlpha = 0.25 + 0.5 * ((i * 37) % 10) / 10;
    ctx.beginPath(); ctx.arc(cx, cy, 0.9 + (i % 3) * 0.5, 0, 6.29); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawTools(inCombat) {
  var portrait = H > W;
  var top = Math.max(safe.top + 6, portrait && !inCombat ? H * 0.02 : 2.65 * U);
  var bh = 6.12 * U;
  var gap = 1.1 * U;
  var items = [];
  if (!inCombat && byId("language")) items.push({ id: "language", icon: "globe" });
  if (inCombat && shown("pause")) items.push({ id: "pause", icon: "pause" });
  if (!inCombat && shown("map")) items.push({ id: "map", icon: "map", label: txt("map") });
  if (shown("sound")) items.push({ id: "sound", icon: (byId("soundIcon") && byId("soundIcon").getAttribute("href") || "").indexOf("mute") >= 0 ? "mute" : "audio" });
  if (shown("settings")) items.push({ id: "settings", icon: "settings" });
  var totalW = items.reduce(function (s, it) { return s + (it.label ? bh * 2.1 : bh) + gap; }, -gap);
  var x = W - Math.max(safe.right + 6, portrait && !inCombat ? W * 0.031 : 3.18 * U) - totalW;
  items.forEach(function (it) {
    var w = it.label ? bh * 2.1 : bh;
    bezel({ x: x, y: top, w: w, h: bh }, it.icon, it.label, function () {
      if (scene === "feed" && !inCombat) enterDetailThen(function () { clickId(it.id); });
      else clickId(it.id);
    });
    x += w + gap;
  });
}
function drawHome() {
  drawCoverBg(0);
  var portrait = H > W;
  var top = Math.max(safe.top + 6, portrait ? H * 0.0186 : 2.65 * U);
  /* 指挥官档案 */
  var callsign = txt("callsign"), stars = txt("stars");
  font(2.1 * U, 900);
  var profW = Math.min(W * 0.40, (portrait ? 13.5 * U : 9.5 * U) + ctx.measureText(callsign).width);
  var prof = avoidAdjust({ x: Math.max(safe.left + 6, portrait ? W * 0.031 : 3.18 * U), y: top, w: profW, h: 6.12 * U });
  panel(prof.x, prof.y, prof.w, prof.h, prof.h * 0.22,
    grad(prof.x, prof.y, prof.w, prof.h, [[0, "#233e60"], [1, "#0b203d"]], true), "#b6f1ff");
  drawImgContain(elImgSrc(byId("pilot")) || spriteSrc("pilot0"), prof.x + 2, prof.y + 2, prof.h * 0.95, prof.h - 4);
  text(callsign, prof.x + prof.h * 1.02, prof.y + prof.h * 0.34, fitSize(callsign, prof.w - prof.h * 1.15, 2.05 * U, 900), "#fff", "left", 900);
  star(prof.x + prof.h * 1.18, prof.y + prof.h * 0.72, 1.05 * U, C.gold);
  text(stars + " " + (isZh() ? "积分" : "Credits"), prof.x + prof.h * 1.48, prof.y + prof.h * 0.72, 1.75 * U, "#ffdf5b", "left", 900);
  hit(prof, function () {
    if (scene === "feed") enterDetailThen(function () { clickId("commander"); });
    else clickId("commander");
  }, callsign);
  drawTools(false);
  /* Logo */
  var logoY = portrait ? H * 0.525 : H * 0.30;
  ctx.save();
  ctx.translate(W / 2, logoY);
  textShadow("E N D L E S S   R O A D", 0, -8.9 * U, 2.9 * U, "#eaf6ff", "center", 900);
  ctx.strokeStyle = C.gold; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-19 * U, -8.9 * U); ctx.lineTo(-13.5 * U, -8.9 * U);
  ctx.moveTo(13.5 * U, -8.9 * U); ctx.lineTo(19 * U, -8.9 * U); ctx.stroke();
  var logoSize = portrait ? Math.min(W * 0.85, H * 0.46) * 0.228 : H * 0.17;
  ctx.transform(1, -0.035, -0.176, 1, 0, 0); /* skew(-10deg) rotate(-2deg) */
  font(logoSize, 900);
  var w1 = ctx.measureText("无尽").width, w2 = ctx.measureText("公路").width;
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(0,20,50,.55)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 7;
  ctx.strokeStyle = "#23609b"; ctx.lineWidth = logoSize * 0.114;
  ctx.strokeText("无尽", -(w1 + w2) / 2, 0); ctx.strokeText("公路", -(w1 + w2) / 2 + w1, 0);
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.fillStyle = grad(0, -logoSize * 0.55, 0, logoSize * 0.55, [[0, "#ffffff"], [0.21, "#ffffff"], [0.49, "#e5f9ff"], [0.5, "#a6ddfe"], [0.77, "#ecfbff"], [1, "#ecfbff"]]);
  ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.fillText("无尽", -(w1 + w2) / 2, 0);
  ctx.fillStyle = grad(0, -logoSize * 0.55, 0, logoSize * 0.55, [[0, "#fffba4"], [0.15, "#fffba4"], [0.46, "#ffdc39"], [0.47, "#ffac11"], [0.83, "#ff6800"], [1, "#ff6800"]]);
  ctx.strokeStyle = "#973700"; ctx.lineWidth = logoSize * 0.057;
  ctx.strokeText("公路", -(w1 + w2) / 2 + w1, 0);
  ctx.fillText("公路", -(w1 + w2) / 2 + w1, 0);
  ctx.restore();
  /* 行动区 */
  var deck = Math.min(W * 0.85, H * 0.46);
  var playW = portrait ? deck : Math.min(W * 0.44, 62 * U), playH = portrait ? deck * 0.17 : 10.5 * U;
  var playX = (W - playW) / 2, playY = portrait ? H * 0.605 : H * 0.62;
  var tileGap = portrait ? deck * 0.033 : 2.2 * U, tileH = portrait ? deck * 0.126 : 12.1 * U;
  if (portrait) {
    var actionH = playH + tileGap + tileH;
    for (var i = 0; i < avoid.length; i++) {
      var area = avoid[i];
      if (area.x >= W * 0.65 && area.y < playY + actionH && area.y + area.h > playY) {
        playW = Math.min(playW, area.x - playX - 6);
      }
    }
    playY = avoidAdjust({ x: playX, y: playY, w: playW, h: actionH }).y;
  }
  var mission = txt("homeLocation") + (txt("homeStars") ? " · " + txt("homeStars") : "");
  var tagW = Math.max(24 * U, mission.length * 2.2 * U);
  ctx.save(); ctx.translate(W / 2, playY - 1.6 * U);
  ctx.beginPath(); ctx.moveTo(-tagW / 2 + 8, -2.1 * U); ctx.lineTo(tagW / 2, -2.1 * U);
  ctx.lineTo(tagW / 2 - 8, 2.1 * U); ctx.lineTo(-tagW / 2, 2.1 * U); ctx.closePath();
  ctx.fillStyle = "#102c4a"; ctx.fill(); ctx.strokeStyle = "#56c8ee"; ctx.lineWidth = 1.2; ctx.stroke();
  text(mission, 0, 0, 2.15 * U, "#eaf6ff", "center", 900); ctx.restore();
  var play = { x: playX, y: playY, w: playW, h: playH };
  if (!portrait) play = avoidAdjust(play);
  drawButton(play, txt("startText") || "开始游戏", "go", {
    fontSize: portrait ? H * 0.036 : 4.37 * U, id: "play",
    onTap: function () { enterDetailThen(function () { clickId("play"); }); }
  });
  var tileY = playY + playH + tileGap;
  var tileW = portrait ? (playW - tileGap) / 2 : 13.4 * U;
  var tiles = [
    { id: "archives", img: elImgSrc(byId("homegun")), label: txt("resumeLabel") },
    { id: "growth", img: elImgSrc(byId("homerival")), label: (byId("growth") ? nodeText(parseHTML(byId("growth").innerHTML)[0] || { children: [] }) : "") || txt("growth") }
  ];
  tiles.forEach(function (t, i) {
    var tx = portrait ? playX + i * (tileW + tileGap)
      : W / 2 + (i === 0 ? -playW / 2 - tileW - 3 * U : playW / 2 + 3 * U);
    var ty = portrait ? tileY : playY - 0.8 * U;
    var r = { x: tx, y: ty, w: tileW, h: tileH };
    if (!portrait) r = avoidAdjust(r);
    panel(r.x, r.y, r.w, r.h, 12, grad(r.x, r.y, r.w, r.h, [[0, "#1d4a73"], [1, "#0e2a47"]], true), i ? "#56c8ee" : "#4a7396");
    drawImgContain(t.img, r.x + r.w * 0.04, r.y - r.h * 0.14, r.w * 0.5, r.h * 1.28);
    text(t.label, r.x + r.w * 0.72, r.y + r.h / 2, fitSize(t.label, r.w * 0.52, 2.7 * U, 900), "#fff", "center", 900);
    hit(r, function () {
      if (scene === "feed") enterDetailThen(function () { clickId(t.id); });
      else clickId(t.id);
    }, t.label);
  });
  var helpY = portrait ? tileY + tileH + deck * 0.045 : H - Math.max(safe.bottom + 10, 3.2 * U);
  font(2.15 * U, 800);
  glyph("drag", W / 2 - ctx.measureText(txt("tutorial")).width / 2 - 1.2 * U, helpY, 2.6 * U, C.gold);
  textShadow(txt("tutorial"), W / 2 + 1.5 * U, helpY, 2.15 * U, "#eaf6ff", "center", 800);
  if (portrait) {
    var lw = W * 0.94;
    drawLeaderPanel((W - lw) / 2, helpY + deck * 0.077, lw, deck * 0.502);
    return;
  }
  var panelRight = W - Math.max(safe.right + 10, 3 * U);
  var actionRight = (W + playW) / 2 + tileW + 5 * U;
  var sideWidth = Math.min(W * 0.31, 450, panelRight - actionRight);
  if (sideWidth >= 27 * U) {
    drawLeaderPanel(panelRight - sideWidth, Math.max(safe.top + 12 * U, H * 0.14), sideWidth, H * 0.68);
  } else {
    var panelTop = playY + Math.max(playH, tileH) + 2 * U;
    var panelWidth = Math.min(W * 0.31, 450);
    drawLeaderPanel(panelRight - panelWidth, panelTop, panelWidth, H - safe.bottom - panelTop - 2 * U);
  }
}
function drawLeaderPanel(x, y, w, h) {
  if (h < 12 * U) return;
  panel(x, y, w, h, 14, "rgba(7,28,51,.94)", "#739fbc");
  ctx.save(); rr(x, y, w, h, 14); (window.__erClip || function (c) { try { c.clip(); } catch (e) {} })(ctx);
  ctx.strokeStyle = "rgba(90,140,190,.055)"; ctx.lineWidth = 6;
  for (var sx2 = x - h; sx2 < x + w; sx2 += 22) {
    ctx.beginPath(); ctx.moveTo(sx2, y + h); ctx.lineTo(sx2 + h * 0.55, y); ctx.stroke();
  }
  ctx.fillStyle = "#efc066"; ctx.fillRect(x, y, w, 2);
  ctx.fillStyle = "#112e4d"; ctx.fillRect(x, y, w, 5.2 * U);
  ctx.restore();
  var head = byId("leaderboard");
  var rankHead = head && head.querySelector ? head.querySelector(".rankHead") : null;
  var title = rankHead ? (rankHead.querySelector("b") || {}).textContent || "" : "";
  var badge = rankHead ? (rankHead.querySelector("em") || {}).textContent || "" : "";
  text("🏆", x + 3.2 * U, y + 2.7 * U, 3.4 * U, C.gold, "center", 900);
  text(title.trim(), x + 6 * U, y + 2.7 * U, 2.9 * U, "#fff", "left", 900);
  if (badge.trim()) {
    font(1.9 * U, 900); var bw = ctx.measureText(badge.trim()).width + 3 * U;
    text(badge.trim(), x + w - bw / 2 - 2 * U, y + 2.7 * U, 1.9 * U, "#ffe196", "center", 900);
  }
  ctx.strokeStyle = "#33587c"; ctx.beginPath(); ctx.moveTo(x + 2 * U, y + 5.2 * U); ctx.lineTo(x + w - 2 * U, y + 5.2 * U); ctx.stroke();
  var leadersHTML = byId("leaders") ? byId("leaders").innerHTML : "";
  var rows = parseHTML(leadersHTML).filter(function (n) { return hasCls(n, "topRow"); });
  var footH = 4.4 * U, listY = y + 5.6 * U, listH = h - 5.6 * U - footH;
  if (rows.length && !shown("boardNote")) {
    var cols = w > 52 * U ? 2 : 1, perCol = Math.ceil(rows.length / cols);
    var rowH = Math.min(4.6 * U, listH / perCol);
    rows.forEach(function (row, i) {
      var cx = x + Math.floor(i / perCol) * (w / cols), cy = listY + (i % perCol) * rowH;
      var rank = row.children.filter(function (c) { return c.tag === "i"; })[0];
      var name = row.children.filter(function (c) { return c.tag === "b"; })[0];
      var score = row.children.filter(function (c) { return c.tag === "strong"; })[0];
      var rn = rank ? nodeText(rank).trim() : String(i + 1);
      var medal = rn === "1" ? "#ffcf4a" : rn === "2" ? "#d7e6f5" : rn === "3" ? "#e8a06a" : "";
      if (medal) panel(cx + 1.6 * U, cy + rowH * 0.14, 3.4 * U, rowH * 0.72, 5, medal);
      text(rn, cx + 3.3 * U, cy + rowH / 2, 2.1 * U, medal ? "#132033" : "#9fc3e8", "center", 900, true);
      text(maskName(name ? nodeText(name) : ""), cx + 5.8 * U, cy + rowH / 2, 2.05 * U, "#eaf6ff", "left", 800);
      var scCol = rn === "1" ? "#ffce38" : rn === "2" ? "#eaf6ff" : rn === "3" ? "#ff9a5c" : "#b9d6f2";
      text(score ? nodeText(score).trim() : "", cx + w / cols - 2 * U, cy + rowH / 2, 2.05 * U, scCol, "right", 900, true);
    });
  } else {
    text(txt("rankStatus"), x + w / 2, y + h / 2 - 1.6 * U, 2.6 * U, "#ffe259", "center", 900);
    if (txt("rankHint")) text(txt("rankHint"), x + w / 2, y + h / 2 + 2.2 * U, 2 * U, C.dim, "center", 700);
  }
  var foot = head && head.querySelector ? head.querySelector(".rankFoot") : null;
  var footTxt = foot ? (foot.textContent || "").trim() : "";
  ctx.fillStyle = "#102a45"; ctx.fillRect(x + 1, y + h - footH, w - 2, footH - 1);
  text(footTxt, x + w / 2 - 1.2 * U, y + h - footH / 2 + 0.1 * U, fitSize(footTxt, w - 8 * U, 2.15 * U, 900), "#b4d2ea", "center", 900);
  glyph("angle", x + w - 4.4 * U, y + h - footH / 2 + 0.1 * U, 2.2 * U, C.gold);
  hit({ x: x, y: y, w: w, h: h }, function () {
    if (scene === "feed") enterDetailThen(function () { clickId("leaderboard"); });
    else clickId("leaderboard");
  }, title.trim());
}

/* ---------- 战斗 HUD ---------- */
function scaleXOf(id) {
  var e = byId(id); if (!e || !e.style) return 0;
  var m = String(e.style.transform || "").match(/scaleX\(([\d.]+)\)/);
  return m ? clamp(+m[1], 0, 1) : 0;
}
function drawHUD() {
  var top = Math.max(safe.top + 6, 2.65 * U);
  drawTools(true);
  /* 左上状态 */
  var sx = Math.max(safe.left + 6, 3 * U), sw = Math.min(W * 0.34, 30 * U), sh = 6.5 * U;
  panel(sx, top, sw, sh, 10, "rgba(8,27,59,.88)", "#33587c");
  drawImgContain(elImgSrc(byId("crewArt")) || spriteSrc("pilot0"), sx + 2, top + 2, sh * 0.92, sh - 4);
  var hp = scaleXOf("lifeBar");
  var bx = sx + sh * 1.02, bw = sw - sh * 1.25;
  ctx.save(); ctx.translate(bx, top + 1.5 * U); ctx.transform(1, 0, -0.23, 1, 0, 0);
  panel(0, 0, bw, 1.9 * U, 4, "#0a1c33");
  panel(0, 0, bw * scaleXOf("hpTrail"), 1.9 * U, 4, "#ff8a7a");
  panel(0, 0, bw * hp, 1.9 * U, 4, hp <= 0.3 ? "#ff5a4a" : hp <= 0.6 ? "#ffb84a" : "#4ae08a");
  ctx.restore();
  text(txt("lifeNumber"), bx + bw / 2, top + 2.45 * U, 1.85 * U, "#fff", "center", 900, true);
  if (txt("lifeChange")) text(txt("lifeChange"), sx + sh * 0.5, top - 1.2 * U, 2.2 * U, "#ff8a7a", "center", 900);
  glyph("shield", bx + 1.1 * U, top + 5.1 * U, 2.2 * U, "#7fd8ff");
  var shieldBar = byId("shieldBar");
  var cells = shieldBar && shieldBar.children ? shieldBar.children.length : 6;
  for (var i = 0; i < cells; i++) {
    var on = shieldBar && shieldBar.children[i] && shieldBar.children[i].classList &&
      shieldBar.children[i].classList.contains("on");
    ctx.save(); ctx.translate(bx + 2.6 * U + i * (bw * 0.11), top + 4.35 * U); ctx.transform(1, 0, -0.21, 1, 0, 0);
    panel(0, 0, bw * 0.085, 1.5 * U, 3, on ? "#56c8ee" : "#1c3552"); ctx.restore();
  }
  if (txt("men")) text(txt("men"), sx + sw - 1.2 * U, top + 5.1 * U, 1.8 * U, "#b9d6f2", "right", 900);
  if (shown("troopRank") && txt("troopRank"))
    textShadow(txt("troopRank"), sx + sw / 2, top + sh + 2 * U, 1.9 * U, "#ffe259", "center", 900);
  /* 中上目标 */
  var portrait = H > W;
  var ow = portrait ? Math.min(W * 0.8, 54 * U) : Math.min(W * 0.52, 46 * U);
  var ox = (W - ow) / 2, oy = portrait ? Math.max(safe.top + 68, H * 0.0947) : Math.max(safe.top + 4, 2.21 * U);
  anglePath(ox, oy, ow, 7.6 * U, 11);
  ctx.fillStyle = grad(ox, oy, ow, 7.6 * U, [[0, "rgba(16,44,74,.93)"], [1, "rgba(7,25,50,.93)"]], true); ctx.fill();
  text(txt("where"), ox + 2.2 * U, oy + 2.1 * U, 2.26 * U, "#fff", "left", 900, true);
  text(txt("zoneName"), ox + ow / 2, oy + 2.1 * U, 2.26 * U, "#ffe259", "center", 900);
  text(txt("doors"), ox + ow - 2.2 * U, oy + 2.1 * U, 2.1 * U, "#9fc3e8", "right", 900);
  ctx.strokeStyle = "#33587c"; ctx.beginPath(); ctx.moveTo(ox + 2 * U, oy + 3.9 * U); ctx.lineTo(ox + ow - 2 * U, oy + 3.9 * U); ctx.stroke();
  ["flankLeft", "bounty", "flankRight"].forEach(function (id, i) {
    var el = byId(id); if (!el) return;
    var b = el.querySelector ? el.querySelector("b") : null;
    var it = el.querySelector ? el.querySelector("i") : null;
    var cx = ox + ow * (i === 0 ? 0.18 : i === 1 ? 0.5 : 0.82);
    text(b ? b.textContent.trim() : "", cx, oy + 5.15 * U, 1.85 * U, i === 1 ? "#ffe259" : "#cce7ff", "center", 900);
    text(it ? it.textContent.trim() : "", cx, oy + 6.85 * U, 1.6 * U, "#8fb3d9", "center", 800);
  });
  /* 分数 */
  var score = txt("score");
  font(2.6 * U, 900, true);
  var pw = ctx.measureText(score).width + 9 * U;
  var px2 = W - 17.21 * U - pw;
  if (!portrait && px2 < ox + ow + U) px2 = ox + ow + U;
  anglePath(px2, top + 0.9 * U, pw, 4.8 * U, 10);
  ctx.fillStyle = "rgba(8,27,59,.88)"; ctx.fill();
  star(px2 + 2.6 * U, top + 3.3 * U, 1.5 * U, C.gold);
  text(score, px2 + 4.8 * U, top + 3.3 * U, 2.6 * U, "#fff", "left", 900, true);
  /* 任务条 job */
  if (shown("job")) {
    var jw = Math.min(W * 0.92, 64 * U), jx = (W - jw) / 2, jy = oy + 8.6 * U;
    panel(jx, jy, jw, 5.4 * U, 8, "rgba(6,25,41,.93)", "#33587c");
    text(txt("jobTitle"), jx + 2 * U, jy + 1.9 * U, 2 * U, "#ffdc51", "left", 900);
    text(txt("jobGoal"), jx + jw - 2 * U, jy + 1.9 * U, fitSize(txt("jobGoal"), jw * 0.55, 1.9 * U, 800), "#eaf6ff", "right", 800);
    panel(jx + 2 * U, jy + 3.9 * U, jw - 4 * U, 0.85 * U, 4, "#0a1c33");
    panel(jx + 2 * U, jy + 3.9 * U, (jw - 4 * U) * scaleXOf("jobBar"), 0.85 * U, 4, "#ffdc51");
  }
  /* Boss 条 */
  if (shown("boss")) {
    var bw2 = Math.min(W * 0.72, 58 * U), bx2 = (W - bw2) / 2, by2 = oy + (shown("job") ? 15 : 8.8) * U;
    anglePath(bx2, by2, bw2, 5.6 * U, 11);
    ctx.fillStyle = "rgba(45,17,37,.92)"; ctx.fill();
    drawImgContain(elImgSrc(byId("bossArt")), bx2 + 1 * U, by2 + 0.4 * U, 5 * U, 4.8 * U);
    text(txt("bossName"), bx2 + 7 * U, by2 + 1.7 * U, fitSize(txt("bossName"), bw2 - 16 * U, 2.09 * U, 900), "#ffecce", "left", 900);
    text(txt("remaining"), bx2 + bw2 - 2 * U, by2 + 1.7 * U, 2 * U, "#ffb3a8", "right", 900, true);
    panel(bx2 + 7 * U, by2 + 3.6 * U, bw2 - 9 * U, 1.15 * U, 5, "#2a0f1e");
    panel(bx2 + 7 * U, by2 + 3.6 * U, (bw2 - 9 * U) * scaleXOf("bossHP"), 1.15 * U, 5, "#ff5a7a");
  }
  /* 连击 */
  if (shown("combo") && txt("chain")) {
    var cx2 = Math.max(safe.left + 6, 3.07 * U), cy2 = (portrait ? H * 0.1462 : 13.84 * U) + safe.top;
    ctx.save(); ctx.translate(cx2, cy2); ctx.transform(1, 0, -0.12, 1, 0, 0);
    textShadow(txt("chain"), 0, 0, 4.4 * U, "#ffe259", "left", 900);
    font(4.4 * U, 900, true);
    var chw = ctx.measureText(txt("chain")).width;
    var comboLabel = isZh() ? "连击" : "Combo";
    textShadow(comboLabel, chw + 0.8 * U, 0.4 * U, 2.2 * U, "#fff", "left", 900);
    font(2.2 * U, 900);
    textShadow(txt("multi"), chw + 1.6 * U + ctx.measureText(comboLabel).width, 0.4 * U, 2.6 * U, "#7ef0c9", "left", 900);
    panel(0, 3.1 * U, 13 * U, 0.95 * U, 4, "rgba(8,27,59,.85)");
    panel(0, 3.1 * U, 13 * U * scaleXOf("comboBar"), 0.95 * U, 4, C.gold);
    ctx.restore();
  }
  /* 战场信息 fieldStats / chase */
  if (txt("fieldStats")) {
    var fsTxt = txt("fieldStats").replace(/\s+/g, " ");
    font(1.85 * U, 800);
    var fw = Math.min(W * 0.77, ctx.measureText(fsTxt).width + 4 * U);
    var fx = W - Math.max(safe.right + 6, 3.2 * U) - fw, fy = Math.max(safe.top + 10 * U, 13 * U);
    anglePath(fx, fy, fw, 4.4 * U, 8); ctx.fillStyle = "rgba(6,28,52,.86)"; ctx.fill();
    text(fsTxt, fx + fw / 2, fy + 2.2 * U, fitSize(fsTxt, fw - 3 * U, 1.85 * U, 800), "#ecf7ff", "center", 800);
  }
  if (shown("chase") && txt("chase")) {
    var chTxt = txt("chase").replace(/\s+/g, " ");
    font(1.95 * U, 850);
    var chw2 = ctx.measureText(chTxt).width + 4 * U;
    var chx = W - Math.max(safe.right + 8, 3.2 * U) - chw2, chy = 19 * U + safe.top;
    panel(chx, chy, chw2, 4.6 * U, 6, "rgba(6,25,50,.92)", "#56dfff");
    text(chTxt, chx + chw2 / 2, chy + 2.3 * U, 1.95 * U, "#94f0ff", "center", 850);
  }
  /* 左下武器 + 装备带 */
  var rigY = H - Math.max(safe.bottom + 8, 2.88 * U) - (H > W ? 18.2 * U : 8.5 * U);
  var rigX = Math.max(safe.left + 6, 3 * U);
  if (shown("insight") && txt("insight")) {
    var ins = txt("insight").replace(/\s+/g, " ");
    font(1.8 * U, 800);
    var iw = Math.min(W * 0.8, ctx.measureText(ins).width + 4 * U);
    panel(rigX, rigY - 5.6 * U, iw, 4.6 * U, 8, "rgba(6,25,50,.9)", "#33587c");
    text(ins, rigX + 2 * U, rigY - 3.3 * U, fitSize(ins, iw - 3 * U, 1.8 * U, 800), "#eaf6ff", "left", 800);
  }
  var gunW = Math.min(W * 0.42, 34 * U);
  anglePath(rigX, rigY, gunW, 8.5 * U, 11);
  ctx.fillStyle = grad(rigX, rigY, gunW, 8.5 * U, [[0, "rgba(36,101,146,.96)"], [0.68, "rgba(7,27,55,.95)"]], true); ctx.fill();
  ctx.fillStyle = "#76eaff"; ctx.fillRect(rigX + 12, rigY, gunW - 24, 3);
  drawImgContain(elImgSrc(byId("gunArt")), rigX + 0.6 * U, rigY + 0.8 * U, 11 * U, 6.9 * U);
  if (shown("gunLv") && txt("gunLv"))
    text(txt("gunLv"), rigX + 2 * U, rigY + 1.8 * U, 1.9 * U, "#ffe259", "left", 900);
  text(txt("gun"), rigX + 12.4 * U, rigY + 2.9 * U, fitSize(txt("gun"), gunW - 13.4 * U, 2.5 * U, 900), "#fff", "left", 900);
  glyph("stock", rigX + 13.4 * U, rigY + 6.1 * U, 2.1 * U, "#9fc3e8");
  text(txt("rounds") + " " + txt("bullets"), rigX + 15 * U, rigY + 6.1 * U,
    fitSize(txt("rounds") + " " + txt("bullets"), gunW - 16 * U, 1.95 * U, 800), "#b9d6f2", "left", 800);
  var gearIds = ["troop", "ammo", "side", "suit", "pet"];
  var gx = portrait ? rigX : rigX + gunW + 0.8 * U;
  var gearY = portrait ? rigY + 9.1 * U : rigY;
  if (portrait) { /* 竖屏装备带在武器下方，整体上移 */ }
  gearIds.forEach(function (g) {
    if (!shown("gear-" + g)) return;
    var gw = portrait ? W * 0.1333 : 9.2 * U;
    var gh = portrait ? gw * 0.92 : 8.5 * U;
    if (!portrait && gx + gw > W - 16 * U) return;
    panel(gx, gearY, gw, gh, 9, "rgba(13,39,69,.92)", "#33587c");
    drawImgContain(elImgSrc(byId("gear-art-" + g)), gx + gw * 0.12, gearY + 0.4 * U, gw * 0.76, gh * 0.58);
    text(txt("gear-title-" + g), gx + gw / 2, gearY + gh - 1.5 * U, fitSize(txt("gear-title-" + g), gw - 6, 1.7 * U, 800), "#eaf6ff", "center", 800);
    if (shown("gear-rank-" + g) && txt("gear-rank-" + g))
      text(txt("gear-rank-" + g), gx + gw - 1.4 * U, gearY + 1.6 * U, 1.8 * U, "#ffe259", "center", 900);
    gx += gw + 0.6 * U;
  });
  /* 专精 pathDock / railDock */
  if (shown("pathDock") && txt("pathDock")) {
    var pd = txt("pathDock").replace(/\s+/g, " ");
    font(1.85 * U, 850);
    var pdw = Math.min(W * 0.7, ctx.measureText(pd).width + 4 * U);
    panel(rigX, rigY - 11.4 * U, pdw, 4.6 * U, 8, "rgba(6,25,50,.9)", "#33587c");
    text(pd, rigX + 2 * U, rigY - 9.1 * U, fitSize(pd, pdw - 3 * U, 1.85 * U, 850), "#ffe2a8", "left", 850);
  }
  if (shown("railDock") && (txt("specTitle") || txt("tacticText"))) {
    var rw = Math.min(W * 0.78, 54 * U), rx = (W - rw) / 2, ry = H - Math.max(safe.bottom + 8, 1.7 * U) - 8.6 * U;
    panel(rx, ry, rw, 8.6 * U, 10, "rgba(6,25,50,.93)", "#56c8ee");
    text(txt("specTitle"), rx + rw / 2, ry + 2.4 * U, 2.2 * U, "#ffe259", "center", 900);
    para(txt("tacticText"), rx + 2 * U, ry + 4.2 * U, rw - 4 * U, 1.9 * U, "#eaf6ff", 2.6 * U, "center", 800);
  }
  /* 提示 hint */
  if (shown("hint") && txt("hintCopy")) {
    var hintTxt = txt("hintCopy") + (txt("hintClock") ? "  " + txt("hintClock") : "");
    font(2.24 * U, 850);
    var hw = Math.min(W * 0.94, ctx.measureText(hintTxt).width + 7 * U);
    var hx = (W - hw) / 2, hy = H - Math.max(safe.bottom + 10, H * 0.132) - 5.6 * U;
    anglePath(hx, hy, hw, 5.6 * U, 10); ctx.fillStyle = "rgba(5,25,54,.88)"; ctx.fill();
    ctx.fillStyle = "#ffc629"; ctx.fillRect(hx, hy + 6, 4, 5.6 * U - 12);
    text(hintTxt, hx + hw / 2, hy + 2.8 * U, fitSize(hintTxt, hw - 4 * U, 2.24 * U, 850), "#fff", "center", 850);
  }
  /* 技能按钮 */
  var skillEl = byId("skill");
  var pct = 0;
  if (skillEl && skillEl.style && skillEl.style.getPropertyValue)
    pct = clamp(parseFloat(skillEl.style.getPropertyValue("--pct")) / 100 || 0, 0, 1);
  var sr = 6.5 * U;
  var scx = W - Math.max(safe.right + 8, 4.05 * U) - sr;
  var scy = H - Math.max(safe.bottom + 8, H * 0.0522) - sr;
  var srect = avoidAdjust({ x: scx - sr, y: scy - sr, w: sr * 2, h: sr * 2 });
  scx = srect.x + sr; scy = srect.y + sr;
  ctx.beginPath(); ctx.arc(scx, scy, sr, 0, 6.29);
  ctx.fillStyle = "rgba(13,36,66,.92)"; ctx.fill();
  ctx.beginPath(); ctx.arc(scx, scy, sr - 3, -Math.PI / 2, -Math.PI / 2 + 6.283 * pct);
  ctx.strokeStyle = pct >= 1 ? "#ffe259" : "#ffd343"; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(scx, scy, sr, 0, 6.29);
  ctx.strokeStyle = "#eefbff"; ctx.lineWidth = 3; ctx.stroke();
  glyph("wing", scx, scy - 2.5 * U, 4.6 * U, pct >= 1 ? "#ffe259" : "#9fc3e8");
  text(txt("streak"), scx, scy + 1.5 * U, 2.5 * U, "#fff", "center", 900, true);
  text(txt("fireText"), scx, scy + 4.3 * U, 2 * U, "#b9d6f2", "center", 900);
  hit(srect, function () { clickId("skill"); }, txt("fireText"));
}
/* 启动屏 */
function drawBoot() {
  ctx.fillStyle = grad(0, 0, W, H, [[0, "#102c4a"], [1, "#06162c"]]); ctx.fillRect(0, 0, W, H);
  text("ENDLESS ROAD", W / 2, H * 0.42, 3 * U, "#6fd8f2", "center", 900);
  text("无尽公路", W / 2, H * 0.42 + 8 * U, 9 * U, "#fff", "center", 900);
  var bw = Math.min(W * 0.56, 40 * U), bx = (W - bw) / 2, by = H * 0.42 + 14 * U;
  panel(bx, by, bw, 1.1 * U, 5, "#1c3552");
  var p = (performance.now() / 1400) % 1;
  panel(bx, by, bw * p, 1.1 * U, 5, C.gold);
}

/* ---------- 输入：命中与绘制同布局；Feed 仅单击 ---------- */
var downInfo = null;
function pointOf(e, active) {
  var kind = e.changedTouches ? "touch" : "pointer";
  if (active && active.kind !== kind) return null;
  var source = e;
  if (kind === "touch") {
    source = active ? Array.from(e.changedTouches).find(function (touch) {
      return touch.identifier === active.id;
    }) : e.changedTouches[0];
  }
  if (!source) return null;
  var id = kind === "touch" ? source.identifier : source.pointerId;
  if (active && active.id !== id) return null;
  return { x: source.clientX, y: source.clientY, kind: kind, id: id };
}
function hitAt(x, y) {
  for (var i = hits.length - 1; i >= 0; i--) {
    var h = hits[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
      if (h.scroll && popupBodyRect &&
          (y < popupBodyRect.y || y > popupBodyRect.y + popupBodyRect.h)) continue;
      return h;
    }
  }
  return null;
}
function onDown(e) {
  if (downInfo) {
    if (downInfo.hit) { e.preventDefault(); e.stopPropagation(); }
    return;
  }
  if (e.isPrimary === false || typeof e.button === "number" && e.button !== 0) return;
  var p = pointOf(e);
  if (!p) return;
  var h = hitAt(p.x, p.y);
  downInfo = { x: p.x, y: p.y, kind: p.kind, id: p.id, t: performance.now(), hit: h, scroll0: scrollY, moved: false };
  if (h) { pressed = h.label; dirty = true; e.preventDefault(); e.stopPropagation(); }
  else if (shown("curtain")) { e.preventDefault(); e.stopPropagation(); }
  else if (scene === "feed") { e.preventDefault(); e.stopPropagation(); }
}
function onMove(e) {
  if (!downInfo) return;
  var p = pointOf(e, downInfo);
  if (!p) return;
  var dyPx = p.y - downInfo.y;
  if (Math.abs(p.x - downInfo.x) + Math.abs(dyPx) > 12) downInfo.moved = true;
  if (shown("curtain") && scrollMax > 0 && downInfo.moved) {
    scrollY = clamp(downInfo.scroll0 - dyPx, 0, scrollMax); dirty = true;
    e.preventDefault(); e.stopPropagation();
  } else if (downInfo.hit) { e.preventDefault(); e.stopPropagation(); }
}
function onUp(e) {
  if (!downInfo) return;
  var p = pointOf(e, downInfo);
  if (!p) return;
  var info = downInfo;
  clearPress();
  var dt = performance.now() - info.t;
  if (info.hit && !info.moved && dt < 800) {
    var h = hitAt(p.x, p.y);
    if (h === info.hit || (h && h.label === info.hit.label)) {
      e.preventDefault(); e.stopPropagation();
      try { info.hit.fn(p.x, p.y); } catch (err) {}
      dirty = true;
    }
  }
}
function clearPress() {
  downInfo = null; pressed = null; dirty = true;
}
["touchstart", "pointerdown"].forEach(function (t) {
  addEventListener(t, onDown, { capture: true, passive: false });
});
["touchmove", "pointermove"].forEach(function (t) {
  addEventListener(t, onMove, { capture: true, passive: false });
});
["touchend", "pointerup"].forEach(function (t) {
  addEventListener(t, onUp, { capture: true, passive: false });
});
["touchcancel", "pointercancel"].forEach(function (t) {
  addEventListener(t, function (e) {
    if (downInfo && pointOf(e, downInfo)) clearPress();
  }, { capture: true });
});
addEventListener("blur", clearPress);
addEventListener("wheel", function (e) {
  if (shown("curtain") && scrollMax > 0) {
    scrollY = clamp(scrollY + e.deltaY, 0, scrollMax); dirty = true; e.preventDefault();
  }
}, { passive: false });

/* ---------- 主循环：签名变化才重绘，保 60fps ---------- */
var lastSig = "";
function signature() {
  var parts = [scene, W, H, safe.top, safe.bottom, scrollY];
  if (shown("boot")) parts.push("boot", Math.floor(performance.now() / 120));
  else if (shown("curtain")) {
    parts.push("popup", byId("popup") ? byId("popup").className : "",
      txt("popupTitle"), txt("sub"),
      byId("body") ? (byId("body").innerHTML || "").length : 0,
      byId("body") ? (byId("body").textContent || "").slice(0, 400) : "",
      aliasPick, JSON.stringify(expanded), pressed || "");
    /* 榜单/结果异步填充：boardRows 与 runStanding 变化也要重绘 */
    parts.push(byId("boardRows") ? (byId("boardRows").textContent || "").length : 0,
      txt("runStanding"), txt("nameError"), txt("syncStatus"), txt("listening"));
  } else if (shown("match")) {
    parts.push("hud", txt("lifeNumber"), scaleXOf("lifeBar").toFixed(3), txt("men"),
      txt("where"), txt("zoneName"), txt("doors"), txt("score"), txt("chain"), txt("multi"),
      scaleXOf("comboBar").toFixed(2), txt("gun"), txt("rounds"), txt("bullets"),
      txt("bossName"), txt("remaining"), shown("boss"), shown("job"), txt("jobTitle"), txt("jobGoal"),
      scaleXOf("jobBar").toFixed(2), txt("streak"), txt("fieldStats"), txt("hintCopy"), txt("hintClock"),
      txt("insight"), txt("pathDock"), txt("specTitle"), txt("tacticText"), txt("chase"),
      txt("troopRank"), txt("lifeChange"), pressed || "");
    var sb = byId("shieldBar");
    if (sb && sb.children) for (var i = 0; i < sb.children.length; i++)
      parts.push(sb.children[i].classList && sb.children[i].classList.contains("on") ? 1 : 0);
    ["troop", "ammo", "side", "suit", "pet"].forEach(function (g) {
      parts.push(shown("gear-" + g) ? txt("gear-title-" + g) + txt("gear-rank-" + g) : "");
    });
    var sk = byId("skill");
    parts.push(sk && sk.style && sk.style.getPropertyValue ? sk.style.getPropertyValue("--pct") : "");
  } else {
    parts.push("home", txt("callsign"), txt("stars"), txt("startText"), txt("homeLocation"),
      txt("rankStatus"), txt("rankHint"),
      byId("leaders") ? (byId("leaders").textContent || "").length : 0,
      pressed || "", Math.floor(performance.now() / 200));
  }
  return parts.join("|");
}
var lastUiDrawAt = 0;
function frame() {
  requestAnimationFrame(frame);
  var sig = signature();
  if (!dirty && sig === lastSig) return;
  /* HUD/主页重绘+全屏纹理上传是手机主线程大头: 限 15fps, 按压反馈不延迟 */
  var nowMs = performance.now();
  if (!pressed && nowMs - lastUiDrawAt < 66) return;
  lastUiDrawAt = nowMs;
  dirty = false; lastSig = sig;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);
  hits = []; popupBodyRect = null;
  try {
    if (shown("boot")) drawBoot();
    else if (shown("curtain")) { try { ctx.filter = "blur(7px)"; } catch (e) {} drawHomeBackdropOnly(); try { ctx.filter = "none"; } catch (e) {} drawPopup(); }
    else if (shown("match")) { drawVignette(); drawHUD(); }
    else drawHome();
  } catch (e) { /* 单帧异常不拖垮主循环 */ }
  window.__ER_UI_SEQ = (window.__ER_UI_SEQ || 0) + 1; /* douyin: overlay texture dirty */
}
function drawVignette() {
  var g = ctx.createRadialGradient(W / 2, H * 0.42, Math.min(W, H) * 0.32, W / 2, H * 0.42, Math.max(W, H) * 0.72);
  g.addColorStop(0, "rgba(9,35,88,0)"); g.addColorStop(0.82, "rgba(0,19,50,.18)"); g.addColorStop(1, "rgba(4,22,44,.42)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function drawHomeBackdropOnly() {
  if (shown("match")) { drawVignette(); drawHUD(); }
  else drawHome();
  hits = [];   /* 弹窗打开时底层不可点 */
}
requestAnimationFrame(frame);
window.__ER_UI = { version: 1, scene: function () { return scene; },
  hits: function () { return hits.map(function (h) { return h.label; }); },
  redraw: function () { dirty = true; } };
})();
