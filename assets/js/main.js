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
