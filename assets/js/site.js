/* Maxair Charter — site behaviour: navigation, reveals, gallery, contact form. */
(function () {
  "use strict";

  var doc = document;
  var body = doc.body;

  /* ---------- Header state ---------- */
  var header = doc.querySelector(".site-header");
  if (header) {
    var setStuck = function () {
      header.classList.toggle("is-stuck", window.scrollY > 24);
    };
    setStuck();
    window.addEventListener("scroll", setStuck, { passive: true });
  }

  /* ---------- Mobile drawer ---------- */
  var toggle = doc.querySelector("[data-nav-toggle]");
  var drawer = doc.getElementById("mobile-nav");

  if (toggle && drawer) {
    var closeDrawer = function () {
      body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeDrawer();
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && body.classList.contains("nav-open")) closeDrawer();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeDrawer();
    });

    drawer.querySelectorAll("[data-drawer-sub]").forEach(function (button) {
      button.addEventListener("click", function () {
        var sub = doc.getElementById(button.getAttribute("aria-controls"));
        if (!sub) return;
        var open = sub.classList.toggle("is-open");
        button.setAttribute("aria-expanded", String(open));
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = doc.querySelectorAll(".reveal, [data-animate]");

  if (!("IntersectionObserver" in window)) {
    revealables.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );
    revealables.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Gallery lightbox ---------- */
  var galleryItems = Array.prototype.slice.call(doc.querySelectorAll("[data-lightbox]"));
  var lightbox = doc.getElementById("lightbox");

  if (galleryItems.length && lightbox) {
    var lightboxImg = lightbox.querySelector("img");
    var counter = lightbox.querySelector("[data-lightbox-counter]");
    var index = 0;
    var lastFocused = null;

    var show = function (next) {
      index = (next + galleryItems.length) % galleryItems.length;
      var source = galleryItems[index].querySelector("img");
      lightboxImg.src = source.getAttribute("data-full") || source.src;
      lightboxImg.alt = source.alt;
      if (counter) counter.textContent = index + 1 + " / " + galleryItems.length;
    };

    var open = function (start) {
      lastFocused = doc.activeElement;
      show(start);
      lightbox.classList.add("is-open");
      body.style.overflow = "hidden";
      lightbox.querySelector("[data-lightbox-close]").focus();
    };

    var close = function () {
      lightbox.classList.remove("is-open");
      body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    };

    galleryItems.forEach(function (item, i) {
      item.addEventListener("click", function () {
        open(i);
      });
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) close();
      if (event.target.closest("[data-lightbox-close]")) close();
      if (event.target.closest("[data-lightbox-prev]")) show(index - 1);
      if (event.target.closest("[data-lightbox-next]")) show(index + 1);
    });

    doc.addEventListener("keydown", function (event) {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    });
  }

  /* ---------- Contact form (opens a pre-filled email) ---------- */
  var form = doc.querySelector("[data-mailto-form]");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var get = function (key) {
        return (data.get(key) || "").toString().trim();
      };

      var lines = [
        "Name: " + get("name"),
        "Email: " + get("email"),
        "Phone: " + get("phone"),
        "Interested in: " + get("interest"),
        "Departing from: " + get("origin"),
        "Destination: " + get("destination"),
        "Travel date: " + get("date"),
        "Passengers: " + get("passengers"),
        "",
        get("message")
      ];

      var address = form.getAttribute("data-mailto-form");
      var subject = "Charter inquiry — " + (get("name") || "Website visitor");
      window.location.href =
        "mailto:" +
        address +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));

      var status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent =
          "Your email app should open with the request ready to send. If nothing happens, call (800) 833-1544 or email operations@maxaircharter.com.";
      }
    });
  }

  /* ---------- Footer year ---------- */
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
