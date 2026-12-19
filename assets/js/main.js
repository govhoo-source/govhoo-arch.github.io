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
