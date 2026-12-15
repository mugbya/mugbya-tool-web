/* ==========================================================================
   mugbya 工具箱 · 页面渲染
   ==========================================================================
   数据来自 assets/tools.js（window.MUGBYA），本文件只负责渲染与交互。
   ========================================================================== */

(function () {
  "use strict";

  var DATA = window.MUGBYA;

  var STATUS = {
    live: { label: "已上线", cls: "live" },
    oss: { label: "开源", cls: "oss" },
    infra: { label: "基础设施", cls: "infra" }
  };

  var ICONS = {
    download:
      '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    logs:
      '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>',
    wave: '<path d="M3 12h2l2-6 4 12 3-9 2 3h5"/>',
    key:
      '<circle cx="8" cy="8" r="4"/><path d="m11 11 9 9"/><path d="m17 17 2-2"/><path d="m14 14 2-2"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'
  };

  /* ------------------------------------------------------------------------
     工具函数
     ------------------------------------------------------------------------ */

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
  }

  function iconSvg(key) {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      (ICONS[key] || ICONS.pen) +
      "</svg>"
    );
  }

  function statusBadge(tool) {
    var meta = STATUS[tool.status] || STATUS.oss;
    var label = tool.statusLabel || meta.label;
    return (
      '<span class="status status--' +
      meta.cls +
      '"><span class="status-dot" aria-hidden="true"></span>' +
      escapeHtml(label) +
      "</span>"
    );
  }

  function tagRow(tool) {
    var tags = tool.tags || [];
    if (!tags.length) return "";
    return (
      '<div class="tag-row">' +
      tags
        .slice(0, 5)
        .map(function (tag) {
          return '<span class="tag">' + escapeHtml(tag) + "</span>";
        })
        .join("") +
      "</div>"
    );
  }

  function linkButtons(tool) {
    var links = tool.links || [];
    if (!links.length) {
      return '<span class="no-link">暂无公开链接</span>';
    }

    return links
      .map(function (link, index) {
        var primary = index === 0;
        return (
          '<a class="btn btn-sm ' +
          (primary ? "btn-primary" : "btn-ghost") +
          '" href="' +
          escapeHtml(link.href) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(link.label) +
          '<span class="btn-arrow" aria-hidden="true">↗</span></a>'
        );
      })
      .join("");
  }

  function primaryHref(tool) {
    var links = tool.links || [];
    return links.length ? links[0].href : "#tools";
  }

  /* ------------------------------------------------------------------------
     渲染
     ------------------------------------------------------------------------ */

  function renderShell() {
    var site = DATA.site || {};
    var github = site.github || "https://github.com/mugbya";
    var repo = site.repo || github;

    setText("eyebrow-text", site.eyebrow || "MUGBYA · TOOLBOX");
    setText("hero-title-lead", site.titleLead || "做过的软件，");
    setText("hero-title-accent", site.titleAccent || "都在这里。");
    setText("hero-intro", site.intro || "");
    setText("footer-updated", site.updated || "—");
    setText("footer-year", new Date().getFullYear());

    ["hero-github", "footer-github"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.href = github;
    });

    var repoLink = document.getElementById("footer-repo");
    if (repoLink) repoLink.href = repo;

    var repoCount = DATA.tools.filter(function (tool) {
      return (tool.links || []).some(function (link) {
        return link.type === "github";
      });
    }).length;

    var directions = DATA.categories.filter(function (category) {
      return DATA.tools.some(function (tool) {
        return tool.category === category.id;
      });
    }).length;

    setText("stat-tools", DATA.tools.length);
    setText("stat-repos", repoCount);
    setText("stat-directions", directions);
    setText("hero-total", DATA.tools.length);
  }

  function renderQuickList() {
    var list = document.getElementById("quick-list");
    if (!list) return;

    var featured = DATA.tools.filter(function (tool) {
      return tool.featured;
    });

    list.innerHTML = featured
      .map(function (tool, index) {
        var number = String(index + 1).padStart(2, "0");
        return (
          '<li><a href="' +
          escapeHtml(primaryHref(tool)) +
          '" target="_blank" rel="noopener noreferrer">' +
          '<span class="quick-index">' +
          number +
          "</span>" +
          "<span class=\"quick-copy\"><strong>" +
          escapeHtml(tool.name) +
          "</strong><small>" +
          escapeHtml(tool.subtitle) +
          "</small></span>" +
          '<span class="quick-arrow" aria-hidden="true">↗</span>' +
          "</a></li>"
        );
      })
      .join("");
  }

  function toolCard(tool, index) {
    var number = String(index + 1).padStart(2, "0");
    var note = tool.note
      ? '<p class="tool-note">' + escapeHtml(tool.note) + "</p>"
      : "";

    return (
      '<article class="featured-card reveal" style="--accent:' +
      escapeHtml(tool.accent || "#8b5cf6") +
      ";--i:" +
      index +
      '">' +
      '<span class="featured-index" aria-hidden="true">' +
      number +
      "</span>" +
      '<div class="card-top">' +
      '<span class="tool-icon tool-icon--lg">' +
      iconSvg(tool.icon) +
      "</span>" +
      statusBadge(tool) +
      "</div>" +
      '<div class="featured-head">' +
      "<h3>" +
      escapeHtml(tool.name) +
      "</h3>" +
      '<p class="tool-subtitle">' +
      escapeHtml(tool.subtitle) +
      "</p>" +
      "</div>" +
      '<p class="featured-tagline">' +
      escapeHtml(tool.tagline) +
      "</p>" +
      '<p class="tool-desc">' +
      escapeHtml(tool.description) +
      "</p>" +
      tagRow(tool) +
      note +
      '<div class="card-actions">' +
      linkButtons(tool) +
      "</div>" +
      "</article>"
    );
  }

  function reveal() {
    var items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!items.length) return;

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    items.forEach(function (item, index) {
      if (reduceMotion) {
        item.classList.add("is-visible");
        return;
      }
      window.setTimeout(function () {
        item.classList.add("is-visible");
      }, Math.min(index, 12) * 45);
    });
  }

  function renderTools() {
    var grid = document.getElementById("tool-grid");
    if (!grid) return;

    grid.innerHTML = DATA.tools.map(toolCard).join("");
    reveal();
  }

  function bindTheme() {
    var toggle = document.getElementById("theme-toggle");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!toggle) return;

    function syncMeta(theme) {
      if (meta) meta.setAttribute("content", theme === "light" ? "#f6f7fb" : "#0a0c11");
    }

    syncMeta(document.documentElement.dataset.theme || "dark");

    toggle.addEventListener("click", function () {
      var next =
        document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("mugbya-theme", next);
      } catch (err) {
        /* 忽略 localStorage 失败 */
      }
      syncMeta(next);
      toggle.setAttribute(
        "aria-label",
        next === "light" ? "切换为深色主题" : "切换为浅色主题"
      );
    });
  }

  function showLoadError(message) {
    var grid = document.getElementById("tool-grid");
    if (grid) {
      grid.innerHTML = '<p class="load-error">' + escapeHtml(message) + "</p>";
    }
    var quick = document.getElementById("quick-list");
    if (quick) quick.innerHTML = "";
  }

  function init() {
    if (!DATA || !Array.isArray(DATA.tools) || !DATA.tools.length) {
      showLoadError("工具数据没有加载成功，请检查 assets/tools.js 是否存在。");
      return;
    }

    renderShell();
    renderQuickList();
    renderTools();
    bindTheme();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
