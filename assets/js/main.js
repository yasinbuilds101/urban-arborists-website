/* Urban Arborists — main.js
   Vanilla JS: nav toggle, scroll reveals, stepping statements, mailto quote builder.
   Everything degrades to a working page without JS. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- nav */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("site-nav--open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });
  }

  /* ------------------------------------------------ hero strip: shutter on load (IO can't see a clipped element) */
  var strip = document.querySelector(".hero__strip");
  if (strip) {
    var openStrip = function () {
      strip.classList.add("is-in");
    };
    if (document.readyState === "complete") {
      setTimeout(openStrip, 80);
    } else {
      window.addEventListener("load", function () { setTimeout(openStrip, 80); });
    }
  }

  /* ---------------------------------------------------------------- reveals */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ------------------------------------------------- scene: stepping statements */
  var scene = document.querySelector(".scene");
  if (scene) {
    var statements = scene.querySelectorAll(".scene__list li");
    var figures = scene.querySelectorAll(".scene__figure");
    var markers = [];
    statements.forEach(function () { markers.push(document.createElement("div")); });

    if ("IntersectionObserver" in window) {
      var current = -1;
      var setActive = function (index) {
        if (index === current) return;
        current = index;
        statements.forEach(function (li, i) {
          li.classList.toggle("is-active", i === index);
        });
        figures.forEach(function (fig, i) {
          var show = i === index || (index === -1 && i === 0);
          fig.classList.toggle("is-in", show);
        });
      };
      markers.forEach(function (marker, i) {
        marker.style.cssText = "position:absolute;top:" + (12 + i * 19) + "%;height:19%;left:0;right:0;pointer-events:none;";
        scene.appendChild(marker);
        var so = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(i);
          });
        }, { rootMargin: "-45% 0px -45% 0px" });
        so.observe(marker);
      });
      setActive(0);
    }
  }

  /* ------------------------------------------------------- quote form (mailto) */
  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var service = data.get("service") || "General enquiry";
      var name = (data.get("name") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var suburb = (data.get("suburb") || "").toString().trim();
      var message = (data.get("message") || "").toString().trim();

      var missing = [];
      if (!name) missing.push("your name");
      if (!phone && !email) missing.push("a phone number or email");
      if (missing.length) {
        status("Please add " + missing.join(" and ") + " so we can get back to you.");
        return;
      }

      var subject = "Quote request — " + service + (name ? " (" + name + ")" : "");
      var lines = [
        "Hi Urban Arborists,",
        "",
        "I'd like a free quote for: " + service,
        name ? "Name: " + name : "",
        phone ? "Phone: " + phone : "",
        email ? "Email: " + email : "",
        suburb ? "Suburb: " + suburb : "",
        "",
        message ? "About the job: " + message : "",
        "",
        "(Sent from the urbanarborists.co.nz website)"
      ].filter(Boolean);

      var mailto = "mailto:office@urbanarborists.co.nz?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      status("Opening your email app with the details filled in.");
      window.location.href = mailto;
    });
  }
  function status(msg) {
    var el = document.getElementById("form-status");
    if (el) el.textContent = msg;
  }
})();
