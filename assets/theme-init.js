(function () {
  try {
    var saved = localStorage.getItem("mugbya-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    }
  } catch (err) {
    /* localStorage 不可用时保持默认深色主题 */
  }
})();
