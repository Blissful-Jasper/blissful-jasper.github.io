(function () {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then(function (registrations) {
      registrations.forEach(function (registration) {
        registration.unregister();
      });
    });
  }

  var root = document.documentElement;
  var storedTheme = null;
  try { storedTheme = localStorage.getItem("theme"); } catch (e) {}
  if (storedTheme) {
    root.setAttribute("data-theme", storedTheme);
  }

  var navToggle = document.querySelector(".nav-toggle");
  var navPanel = document.querySelector(".nav-panel");
  if (navToggle && navPanel) {
    navToggle.addEventListener("click", function () {
      var open = navPanel.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  var themeToggle = document.querySelector("[data-theme-toggle]");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") ||
        (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  var toTop = document.querySelector(".to-top");
  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle("is-visible", window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var search = document.querySelector("[data-post-search]");
  var category = document.querySelector("[data-post-category]");
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-post-chip]"));
  var posts = Array.prototype.slice.call(document.querySelectorAll("[data-post-card]"));
  var count = document.querySelector("[data-post-count]");
  var moreButton = document.querySelector("[data-post-more]");
  var emptyState = document.querySelector("[data-post-empty]");
  var PAGE = 20;
  var limit = PAGE;
  var activeChip = "";

  function normalize(value) {
    return (value || "").toString().toLowerCase();
  }

  function filterPosts() {
    if (!posts.length) return;
    var query = normalize(search && search.value).trim();
    var selected = normalize(category ? category.value : activeChip);
    var matched = 0;

    posts.forEach(function (card) {
      var haystack = normalize(card.getAttribute("data-title") + " " + card.getAttribute("data-tags") + " " + card.textContent);
      var cardCategory = normalize(card.getAttribute("data-category"));
      var matchQuery = !query || haystack.indexOf(query) !== -1;
      var matchCategory = !selected || cardCategory === selected;
      var show = matchQuery && matchCategory;
      if (show) matched += 1;
      card.hidden = !show || (moreButton ? matched > limit : false);
    });

    if (count) count.textContent = matched;
    if (moreButton) {
      var remaining = matched - limit;
      moreButton.hidden = remaining <= 0;
      moreButton.textContent = "Show more (" + Math.max(remaining, 0) + ")";
    }
    if (emptyState) emptyState.hidden = matched !== 0;
  }

  function resetAndFilter() {
    limit = PAGE;
    filterPosts();
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeChip = chip.getAttribute("data-post-chip") || "";
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      resetAndFilter();
    });
  });

  if (moreButton) {
    moreButton.addEventListener("click", function () {
      limit += PAGE;
      filterPosts();
    });
  }

  if (search) search.addEventListener("input", resetAndFilter);
  if (category) category.addEventListener("change", resetAndFilter);

  // Deep links such as blog.html?section=文献阅读 or ?q=kelvin
  try {
    var params = new URLSearchParams(window.location.search);
    var section = params.get("section");
    if (section) {
      chips.forEach(function (c) { if (c.getAttribute("data-post-chip") === section) c.click(); });
    }
    if (params.get("q") && search) search.value = params.get("q");
  } catch (e) {}

  filterPosts();

  // Long formulas: let display and over-wide inline math scroll sideways on
  // narrow screens instead of stretching the page.
  function fitMath() {
    var nodes = document.querySelectorAll(".prose mjx-container");
    Array.prototype.forEach.call(nodes, function (node) {
      if (node.getAttribute("display") === "true") return;
      var column = node.closest(".prose");
      if (!column) return;
      node.classList.remove("math-wide");
      if (node.getBoundingClientRect().width > column.clientWidth) node.classList.add("math-wide");
    });
  }
  if (document.querySelector(".prose")) {
    var waitMath = function (tries) {
      if (window.MathJax && MathJax.startup && MathJax.startup.promise) {
        MathJax.startup.promise.then(fitMath);
      } else if (tries > 0) {
        setTimeout(function () { waitMath(tries - 1); }, 300);
      }
    };
    waitMath(40);
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(fitMath, 200);
    });
  }

  var toc = document.querySelector("[data-toc]");
  var tocContent = document.querySelector("[data-toc-content]");
  if (toc && tocContent) {
    var headings = Array.prototype.slice.call(tocContent.querySelectorAll("h2, h3"));
    if (headings.length) {
      headings.forEach(function (heading, index) {
        if (!heading.id) {
          heading.id = "section-" + (index + 1);
        }
        var link = document.createElement("a");
        link.href = "#" + heading.id;
        link.textContent = heading.textContent;
        link.className = heading.tagName.toLowerCase() === "h3" ? "toc-h3" : "toc-h2";
        toc.appendChild(link);
      });
    } else {
      toc.hidden = true;
    }
  }
})();
