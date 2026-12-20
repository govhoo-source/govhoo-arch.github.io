/* ============================================================
   familybondlaw.com 交互脚本
   依据手册 2.6：仅允许三类交互——卡片悬停(CSS)、平滑滚动(CSS)、
   折叠问答展开收起；另含移动端汉堡菜单与文章分类筛选。
   禁止：轮播、跑马灯、自动弹窗、视差滚动、进入动画。
   ============================================================ */
(function () {
  "use strict";

  /* ---- 移动端汉堡菜单 ---- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // 点击导航项后收起
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    // 点击菜单与按钮以外的页面区域时收起（继续浏览当前页）
    document.addEventListener("click", function (e) {
      if (!menu.classList.contains("open")) return;
      if (menu.contains(e.target) || toggle.contains(e.target)) return;
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }

  /* ---- 顶部栏目条：横滑 + 当前栏目自动滚入可见区 ---- */
  // 栏目条本身已用 CSS overflow-x:auto 支持手指横滑；
  // 这里补两点：①加载时把高亮栏目滚到可见位置（深层页也能看到自己在哪栏）；
  // ②点某个栏目后平滑居中，滑动手感更自然。
  var strip = document.querySelector(".nav-strip-track");
  if (strip) {
    var active = strip.querySelector(".strip-active");
    if (active) {
      // 用 rAF 等布局稳定后再滚，避免首次定位偏移
      requestAnimationFrame(function () {
        var target = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
        strip.scrollLeft = Math.max(0, target);
      });
    }
    strip.addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (!link || !strip.contains(link)) return;
      // 跳转前先把点中的栏目平滑居中，过渡更顺
      var target = link.offsetLeft - (strip.clientWidth - link.offsetWidth) / 2;
      strip.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
    });
  }

  /* ---- 手机端：左右滑整页切换栏目（头条/App 式） ----
     从栏目条 DOM 读取有序栏目，横向滑动超过阈值时跳到上一个/下一个栏目页。
     注意：只在一定条件下触发，避免误伤——
       ① 起点在栏目条/汉堡/下拉菜单内不触发（栏目条自身要横滑）；
       ② 起点在表格、代码块等横向可滚动元素内不触发；
       ③ 垂直方向位移大于水平方向时不触发（正常上下滚动）；
       ④ 水平位移小于阈值、或历时过长（像长按/拖动）不触发；
       ⑤ 左右边缘各留 24px 不触发（避开系统返回/边缘手势）。   */
  (function () {
    var stripEl = document.querySelector(".nav-strip-track");
    if (!stripEl) return;
    // 列 = 栏目顺序，取 a 的 href 与其所属 li；当前 = .strip-active
    var links = Array.prototype.slice.call(stripEl.querySelectorAll("a"));
    if (!links.length) return;
    var currentIdx = -1;
    for (var i = 0; i < links.length; i++) {
      if (links[i].classList.contains("strip-active")) { currentIdx = i; break; }
    }
    if (currentIdx < 0) return; // 静态页（如 404）无当前栏目，禁用

    var menuEl = document.querySelector(".nav-menu");
    var toggleEl = document.querySelector(".nav-toggle");
    var startX = 0, startY = 0, startTime = 0, tracking = false;

    var THRESHOLD = 60;      // 水平位移阈值 px
    var EDGE = 24;           // 左右边缘豁免 px
    var MAX_RATIO = 0.7;     // |dy|/|dx| 超过此值视为竖向滚动
    var MAX_DURATION = 800;  // 超过此时长视为拖动/长按 ms

    function inExcludedZone(el) {
      // 向上查找，命中栏目条/汉堡/下拉菜单/横向滚动容器则不接管手势
      var node = el;
      while (node && node !== document.body) {
        if (node.nodeType !== 1) { node = node.parentNode; continue; }
        if (node.closest && (
          node.closest(".nav-strip, .nav-toggle, .nav-menu") ||
          node.closest("table, pre, code, .table-scroll, [data-no-swipe]")
        )) return true;
        node = node.parentNode;
      }
      return false;
    }

    document.addEventListener("touchstart", function (e) {
      if (menuEl && menuEl.classList.contains("open")) return; // 菜单展开时禁用
      if (e.touches.length !== 1) return;
      var t = e.touches[0];
      if (t.clientX < EDGE || t.clientX > window.innerWidth - EDGE) return;
      if (inExcludedZone(e.target)) return;
      startX = t.clientX; startY = t.clientY; startTime = Date.now(); tracking = true;
    }, { passive: true });

    document.addEventListener("touchend", function (e) {
      if (!tracking) return;
      tracking = false;
      if (!e.changedTouches.length) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - startX;
      var dy = t.clientY - startY;
      var dt = Date.now() - startTime;
      if (Math.abs(dx) < THRESHOLD) return;
      if (Math.abs(dy) / Math.abs(dx) > MAX_RATIO) return;
      if (dt > MAX_DURATION) return;
      var target = currentIdx + (dx < 0 ? 1 : -1); // 左滑→下一栏，右滑→上一栏
      if (target < 0 || target >= links.length) return;
      var href = links[target].getAttribute("href");
      if (href) window.location.href = href;
    }, { passive: true });
  })();

  /* ---- 折叠问答（2.5.4）：默认全部收起，整行可点击 ---- */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      if (item) item.classList.toggle("open");
    });
  });

  /* ---- 文章分类筛选（5.7）：默认全部，选中态用 aria-selected ---- */
  var tabs = document.querySelectorAll(".filter-tab");
  var cards = document.querySelectorAll("[data-cluster]");
  if (tabs.length && cards.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var val = tab.getAttribute("data-filter");
        tabs.forEach(function (t) { t.setAttribute("aria-selected", "false"); });
        tab.setAttribute("aria-selected", "true");
        cards.forEach(function (card) {
          var show = (val === "all") || (card.getAttribute("data-cluster") === val);
          card.style.display = show ? "" : "none";
        });
      });
    });
  }
})();
