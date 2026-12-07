/* ==========================================================================
   BeatRoom – script del sito
   --------------------------------------------------------------------------
   Qui c'è solo la configurazione. Tutti i testi visibili (compresi errori e
   conferma del form) si modificano in index.html.
   ========================================================================== */

/* ##########################################################################
   >>> CHIAVE WEB3FORMS <<<
   Per cambiarla, sostituisci il codice tra le virgolette con la nuova
   access key (lasciando le virgolette).
   ########################################################################## */
var WEB3FORMS_ACCESS_KEY = "593ec1b5-c27c-4b68-8b37-f3402198eb8c";

/* ID del video YouTube: la parte finale del link https://youtu.be/… */
var YOUTUBE_VIDEO_ID = "vh6hhyZKvVw";

/* -------------------------------------------------------------------------- */

(function () {
  "use strict";

  var WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function keyIsSet() {
    var key = (WEB3FORMS_ACCESS_KEY || "").trim();
    return key.length > 0 && key.indexOf("INCOLLA_QUI") === -1;
  }

  /* ---------- Ingresso delle sezioni ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length || reduceMotion.matches || !("IntersectionObserver" in window)) return;
    // ciò che è già sullo schermo all'apertura resta visibile subito (niente attesa per il titolo)
    var pending = [];
    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      else pending.push(el);
    });
    if (!pending.length) return;
    items = pending;
    root.classList.add("motion-ok");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Video YouTube ---------- */
  function initVideo() {
    var wrap = document.querySelector("[data-video]");
    if (!wrap) return;
    var frame = wrap.querySelector(".video-frame");
    var mount = wrap.querySelector(".video-player");
    var audioBtn = wrap.querySelector(".audio-btn");

    var player = null;
    var ready = false;
    var failed = false;
    var started = false;
    var pageLoaded = document.readyState === "complete";
    var isNear = false;
    var inView = false;
    var audioOn = false;
    var wantsAudio = false;
    var pausedByScript = false;
    var userPaused = false;
    var timeout = null;

    if (audioBtn) audioBtn.hidden = false;

    // Anello di focus sul video quando ci si entra da tastiera: quando il focus
    // passa dentro l'iframe di YouTube la pagina riceve solo un "blur".
    var usingKeyboard = false;
    document.addEventListener("keydown", function () { usingKeyboard = true; }, true);
    document.addEventListener("pointerdown", function () { usingKeyboard = false; }, true);
    window.addEventListener("blur", function () {
      setTimeout(function () {
        var el = document.activeElement;
        if (usingKeyboard && el && el.tagName === "IFRAME" && frame.contains(el)) {
          wrap.classList.add("has-focus");
        }
      }, 0);
    });
    window.addEventListener("focus", function () { wrap.classList.remove("has-focus"); });

    function fail() {
      if (failed) return;
      failed = true;
      clearTimeout(timeout);
      wrap.classList.remove("is-ready");
      wrap.classList.add("is-fallback");
      if (player && typeof player.destroy === "function") {
        try { player.destroy(); } catch (e) { /* niente */ }
      }
      if (audioBtn) audioBtn.hidden = true;
    }

    function loadApi(callback) {
      if (window.YT && window.YT.Player) { callback(); return; }
      var previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (typeof previous === "function") previous();
        callback();
      };
      var script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = fail;
      document.head.appendChild(script);
    }

    function createPlayer() {
      if (started || failed) return;
      started = true;
      timeout = setTimeout(function () { if (!ready) fail(); }, 15000);
      loadApi(function () {
        if (failed) return;
        try {
          player = new window.YT.Player(mount, {
            host: "https://www.youtube-nocookie.com",
            videoId: YOUTUBE_VIDEO_ID,
            width: "100%",
            height: "100%",
            playerVars: {
              autoplay: 0,
              mute: 1,
              playsinline: 1,
              rel: 0,
              controls: 1,
              iv_load_policy: 3,
              hl: "it",
              origin: window.location.origin
            },
            events: { onReady: onReady, onStateChange: onStateChange, onError: fail }
          });
        } catch (e) {
          fail();
        }
      });
    }

    // Il player di YouTube parte solo dopo che la pagina è stata disegnata
    // (load + primo paint), così non rallenta la comparsa di titolo e testi.
    var painted = false;
    function markPainted() {
      if (painted) return;
      painted = true;
      scheduleCreate();
    }
    try {
      if (performance.getEntriesByName("first-contentful-paint").length) {
        painted = true;
      } else {
        var paintObserver = new PerformanceObserver(function (list) {
          if (list.getEntriesByName("first-contentful-paint").length) {
            paintObserver.disconnect();
            markPainted();
          }
        });
        paintObserver.observe({ type: "paint", buffered: true });
        setTimeout(markPainted, 3000); // rete di sicurezza per i browser senza questo dato
      }
    } catch (e) {
      painted = true;
    }

    function scheduleCreate() {
      if (!pageLoaded || !isNear || !painted) return;
      if ("requestIdleCallback" in window) window.requestIdleCallback(createPlayer, { timeout: 1500 });
      else setTimeout(createPlayer, 200);
    }

    function play() {
      pausedByScript = false;
      player.playVideo();
    }

    function onReady() {
      if (failed) return;
      ready = true;
      clearTimeout(timeout);
      var iframe = player.getIframe();
      iframe.setAttribute("title", wrap.getAttribute("data-video-title") || "Video");
      wrap.classList.add("is-ready");
      if (wantsAudio) { enableAudio(); return; }
      player.mute();
      if (inView && autoplayAllowed()) play();
    }

    // chi ha chiesto "riduci movimento" nel sistema non riceve l'avvio automatico
    function autoplayAllowed() {
      return !reduceMotion.matches;
    }

    function onStateChange(event) {
      // 1 = in riproduzione, 2 = in pausa
      if (event.data === 1) userPaused = false;
      if (event.data === 2 && !pausedByScript) userPaused = true;
    }

    function enableAudio() {
      audioOn = true;
      wantsAudio = false;
      userPaused = false;
      player.unMute();
      player.setVolume(100);
      player.seekTo(0, true);
      player.playVideo();
      hideAudioButton();
    }

    function hideAudioButton() {
      if (!audioBtn || audioBtn.hidden) return;
      var hadFocus = document.activeElement === audioBtn;
      audioBtn.classList.add("is-leaving");
      if (hadFocus) {
        // da tastiera il focus passa al player; col mouse non serve (e non mostra l'anello)
        if (usingKeyboard) {
          try { player.getIframe().focus(); } catch (e) { /* niente */ }
        } else {
          audioBtn.blur();
        }
      }
      setTimeout(function () { audioBtn.hidden = true; }, reduceMotion.matches ? 0 : 320);
    }

    if (audioBtn) {
      audioBtn.addEventListener("click", function () {
        if (ready) { enableAudio(); return; }
        wantsAudio = true;
        audioBtn.setAttribute("aria-busy", "true");
        createPlayer();
      });
    }

    if (!("IntersectionObserver" in window)) {
      isNear = true;
      inView = true;
    } else {
      // carica il player quando il video si avvicina allo schermo
      var nearObserver = new IntersectionObserver(
        function (entries) {
          if (entries[entries.length - 1].isIntersecting) {
            isNear = true;
            nearObserver.disconnect();
            scheduleCreate();
          }
        },
        { rootMargin: "300px 0px" }
      );
      nearObserver.observe(frame);

      // parte (muto) quando è visibile almeno al 50%, si ferma quando esce
      var viewObserver = new IntersectionObserver(
        function (entries) {
          inView = entries[entries.length - 1].intersectionRatio >= 0.5;
          if (!ready || failed || audioOn) return;
          if (inView && !userPaused && autoplayAllowed()) {
            play();
          } else if (!inView && player.getPlayerState() === 1) {
            pausedByScript = true;
            player.pauseVideo();
          }
        },
        { threshold: [0, 0.5] }
      );
      viewObserver.observe(frame);
    }

    if (pageLoaded) scheduleCreate();
    else window.addEventListener("load", function () { pageLoaded = true; scheduleCreate(); }, { once: true });
  }

  /* ---------- Form investitori ---------- */
  function initForm() {
    var form = document.getElementById("form-investitori");
    if (!form) return;
    var fields = Array.prototype.slice.call(form.querySelectorAll("[data-validate]"));
    var submitBtn = form.querySelector('[type="submit"]');
    var labelIdle = submitBtn.querySelector(".btn-label");
    var labelBusy = submitBtn.querySelector(".btn-label-busy");
    var alertBox = document.getElementById("form-alert");
    var statusBox = document.getElementById("form-status");
    var errorTemplate = document.getElementById("testo-errore-invio");
    var success = document.getElementById("form-success");
    var honeypot = form.querySelector('[name="botcheck"]');
    var attempted = false;
    var sending = false;

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var PHONE_RE = /^\+?[0-9\s().\/-]{6,24}$/;

    function errorFor(field) {
      return document.getElementById(field.id + "-errore");
    }

    function setError(field, message) {
      var el = errorFor(field);
      if (message) {
        field.setAttribute("aria-invalid", "true");
        if (el) { el.textContent = message; el.hidden = false; }
      } else {
        field.removeAttribute("aria-invalid");
        if (el) { el.textContent = ""; el.hidden = true; }
      }
    }

    function validate(field) {
      var message = "";
      if (field.type === "checkbox") {
        if (field.required && !field.checked) message = field.getAttribute("data-msg-required");
      } else {
        var value = field.value.trim();
        if (!value) {
          if (field.required) message = field.getAttribute("data-msg-required");
        } else if (field.type === "email" && !EMAIL_RE.test(value)) {
          message = field.getAttribute("data-msg-invalid");
        } else if (field.type === "tel" && (!PHONE_RE.test(value) || value.replace(/\D/g, "").length < 6)) {
          message = field.getAttribute("data-msg-invalid");
        }
      }
      setError(field, message);
      return !message;
    }

    fields.forEach(function (field) {
      var live = function () {
        if (attempted || field.getAttribute("aria-invalid") === "true") validate(field);
      };
      field.addEventListener("input", live);
      field.addEventListener("change", live);
      field.addEventListener("blur", function () {
        if (field.type !== "checkbox" && field.value.trim()) validate(field);
      });
    });

    function setLoading(on) {
      sending = on;
      form.setAttribute("aria-busy", on ? "true" : "false");
      submitBtn.setAttribute("aria-disabled", on ? "true" : "false");
      labelIdle.hidden = on;
      labelBusy.hidden = !on;
      // annuncio per gli screen reader ("Invio in corso…")
      if (statusBox) statusBox.textContent = on ? labelBusy.textContent.trim() : "";
    }

    function clearAlert() {
      alertBox.textContent = "";
    }

    function showAlert() {
      clearAlert();
      alertBox.appendChild(errorTemplate.content.cloneNode(true));
    }

    function showSuccess() {
      form.hidden = true;
      success.hidden = false;
      success.focus();
    }

    function collect() {
      var data = {};
      new FormData(form).forEach(function (value, key) {
        var v = typeof value === "string" ? value.trim() : value;
        if (v !== "") data[key] = v;
      });
      data.access_key = WEB3FORMS_ACCESS_KEY.trim();
      return data;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (sending) return;
      attempted = true;
      clearAlert();

      var firstInvalid = null;
      fields.forEach(function (field) {
        if (!validate(field) && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // honeypot compilato: quasi certamente un bot, non inviamo nulla
      if (honeypot && honeypot.checked) return;

      if (!keyIsSet()) {
        console.warn("BeatRoom: manca la chiave Web3Forms. Incollala in assets/js/main.js (WEB3FORMS_ACCESS_KEY).");
        showAlert();
        return;
      }

      setLoading(true);
      fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(collect())
      })
        .then(function (response) {
          return response
            .json()
            .catch(function () { return {}; })
            .then(function (json) {
              if (!response.ok || !json.success) throw new Error(json.message || "HTTP " + response.status);
            });
        })
        .then(function () {
          setLoading(false);
          form.reset();
          showSuccess();
        })
        .catch(function (error) {
          console.warn("BeatRoom: invio non riuscito.", error);
          setLoading(false);
          showAlert();
        });
    });
  }

  initReveal();
  initVideo();
  initForm();
})();
