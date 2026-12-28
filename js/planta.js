/* Tela "Planta 3D": roda dentro do Aurora o mesmo cart\u00e3o usado no dashboard do Home Assistant.
   O desenho do apartamento e a lista de aparelhos s\u00e3o lidos do HA na hora de abrir;
   nada disso fica neste reposit\u00f3rio, que \u00e9 p\u00fablico. */
(function () {
  "use strict";
  var TAG = "apartamento-planta-interativa";
  // \u00cdcones: Material Design Icons (Apache 2.0)
  var ICONS = {
    "air-conditioner": "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z",
    "ceiling-fan": "M8 3V5H11V10.27C10.38 10.63 10 11.29 10 12V13H14V12C14 11.29 13.62 10.63 13 10.27V5H16V3H8M6 12C3.79 12 2 12.67 2 13.5S3.79 15 6 15 10 14.33 10 13.5 8.21 12 6 12M18 12C15.79 12 14 12.67 14 13.5S15.79 15 18 15 22 14.33 22 13.5 20.21 12 18 12M10 14V15C10 15.72 10.38 16.38 11 16.73C11.62 17.09 12.38 17.09 13 16.73C13.62 16.38 14 15.71 14 15V14H10Z",
    "ceiling-light": "M8,9H11V4H13V9H16L20,17H4L8,9M14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18H14Z",
    "door": "M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z",
    "floor-lamp": "M15,2L17,9H7L9,2M11,10H13V20H16V22H8V20H11V10Z",
    "led-strip-variant": "M2.95 3L2 6.91L19.34 11.25L20.29 7.34L2.95 3M6.09 6.89L4.16 6.41L4.64 4.46L6.57 4.94L6.09 6.89M9.94 7.86L8 7.38L8.5 5.42L10.42 5.91L9.94 7.86M13.8 8.82L11.87 8.34L12.35 6.39L14.27 6.87L13.8 8.82M17.65 9.79L15.72 9.31L16.2 7.35L18.13 7.84L17.65 9.79M4.66 12.75L3.71 16.66L21.05 21L22 17.1L4.66 12.75M7.8 16.65L5.88 16.16L6.35 14.21L8.28 14.69L7.8 16.65M11.65 17.61L9.73 17.13L10.2 15.18L12.13 15.66L11.65 17.61M15.5 18.58L13.58 18.09L14.06 16.14L16 16.62L15.5 18.58M19.36 19.54L17.43 19.06L17.91 17.11L19.84 17.59L19.36 19.54M6.25 12.11L11 10.2L17.75 11.89L13 13.8L6.25 12.11Z",
    "lightbulb": "M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z",
    "lightbulb-on": "M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z",
    "projector": "M16,6C14.87,6 13.77,6.35 12.84,7H4C2.89,7 2,7.89 2,9V15C2,16.11 2.89,17 4,17H5V18A1,1 0 0,0 6,19H8A1,1 0 0,0 9,18V17H15V18A1,1 0 0,0 16,19H18A1,1 0 0,0 19,18V17H20C21.11,17 22,16.11 22,15V9C22,7.89 21.11,7 20,7H19.15C18.23,6.35 17.13,6 16,6M16,7.5A3.5,3.5 0 0,1 19.5,11A3.5,3.5 0 0,1 16,14.5A3.5,3.5 0 0,1 12.5,11A3.5,3.5 0 0,1 16,7.5M4,9H8V10H4V9M16,9A2,2 0 0,0 14,11A2,2 0 0,0 16,13A2,2 0 0,0 18,11A2,2 0 0,0 16,9M4,11H8V12H4V11M4,13H8V14H4V13Z",
    "robot-vacuum": "M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z",
    "speaker": "M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z",
    "tablet-dashboard": "M19,18H5V6H19M21,4H3C1.89,4 1,4.89 1,6V18A2,2 0 0,0 3,20H21A2,2 0 0,0 23,18V6C23,4.89 22.1,4 21,4M7,8H13V13H7V8M14,8H17V10H14V8M17,11V16H14V11H17M7,14H13V16H7V14Z",
    "television": "M21,17H3V5H21M21,3H3A2,2 0 0,0 1,5V17A2,2 0 0,0 3,19H8V21H16V19H21A2,2 0 0,0 23,17V5A2,2 0 0,0 21,3Z",
    "track-light": "M6,1V3H9V6.4L4.11,4.38L1.43,10.84L6.97,13.14L11.94,16.82L13.79,17.59L17.62,8.35L15.77,7.58L11,6.87V3H14V1H6M21.81,6.29L19.5,7.25L20.26,9.1L22.57,8.14L21.81,6.29M19.78,13.57L19,15.42L21.79,16.57L22.55,14.72L19.78,13.57M16.19,18.93L14.34,19.69L15.3,22L17.15,21.23L16.19,18.93Z",
    "circle-medium": "M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z",
    "power": "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13",
    "thermometer": "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",
    "water-percent": "M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z"
  };

  if (window.customElements && !customElements.get("ha-icon")) {
    customElements.define("ha-icon", class extends HTMLElement {
      static get observedAttributes() { return ["icon"]; }
      attributeChangedCallback() { this.draw(); }
      connectedCallback() { this.draw(); }
      draw() {
        var p = ICONS[(this.getAttribute("icon") || "").replace("mdi:", "").replace("google-home", "speaker")] || ICONS["circle-medium"];
        this.style.display = "inline-flex";
        this.innerHTML = '<svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);fill:currentColor"><path d="' + p + '"/></svg>';
      }
    });
  }

  // Ajustes para ver de longe e para aliviar a TV (sem desfoque sobre o 3D).
  var CSS =
    "*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}" +
    "header,footer,.room-head,.devices,#command-status{display:none!important}" +
    ".floorplan{border:0!important;border-radius:0!important}" +
    ".scene{height:940px!important;margin:0!important}" +
    ".room{font-size:19px!important;padding:6px 14px!important;background:#141315e0!important}" +
    ".room .info ha-icon{--mdc-icon-size:18px!important}" +
    ".pin:not(.object),.pin.robot{width:50px!important;height:50px!important}" +
    ".pin ha-icon{--mdc-icon-size:28px!important}" +
    ".pin::after,.dock::after{display:none!important}" +
    ".pin.tv-foco{outline:5px solid #fff!important;outline-offset:4px;z-index:20!important;box-shadow:0 0 34px 8px #8caaffcc!important}";

  var api, card = null, wanted = [], focus = null, timer = null, open = false, scriptReady = null;
  var $ = function (id) { return document.getElementById(id); };

  function holdsCard(url) {
    if (url.indexOf(TAG) !== -1) return true;
    var parts = url.match(/[A-Za-z0-9+\/_=-]{400,}/g) || [];
    return parts.some(function (b) {
      try { return atob(b.replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "")).indexOf(TAG) !== -1; } catch (e) { return false; }
    });
  }
  function addScript(url) {
    return new Promise(function (ok, fail) {
      var s = document.createElement("script");
      s.src = url;
      s.onload = function () { ok(); };
      s.onerror = function () { s.remove(); fail(new Error("a TV n\u00e3o carregou o desenho")); };
      document.head.appendChild(s);
    });
  }
  function loadCard() {
    if (customElements.get(TAG)) return Promise.resolve();
    if (scriptReady) return scriptReady;
    scriptReady = api.ask({ type: "lovelace/resources" }).then(function (list) {
      var urls = (list || []).map(function (r) { return String(r.url || ""); });
      var url = urls.filter(holdsCard)[0] || urls.filter(function (u) { return u.length > 2000; })[0];
      if (!url) throw new Error("o cart\u00e3o da planta n\u00e3o est\u00e1 no Home Assistant");
      if (!/^(https?:|data:)/.test(url)) url = api.base + "/" + url.replace(/^\//, "");
      return addScript(url);
    }).then(function () {
      if (!customElements.get(TAG)) throw new Error("o desenho n\u00e3o iniciou nesta TV");
    });
    scriptReady.catch(function () { scriptReady = null; });
    return scriptReady;
  }
  function findCard(node) {
    if (!node || typeof node !== "object") return null;
    if (node.type === "custom:" + TAG) return node;
    var keys = Object.keys(node);
    for (var i = 0; i < keys.length; i++) { var f = findCard(node[keys[i]]); if (f) return f; }
    return null;
  }

  function hass() {
    return {
      states: api.states(),
      callWS: api.ask,
      callService: function (domain, service, data, target) {
        return api.ask({ type: "call_service", domain: domain, service: service, service_data: data || {}, target: target });
      }
    };
  }

  function show(options) {
    api = options;
    open = true;
    $("planta").className = "show";
    message("Abrindo a planta\u2026");
    wanted = [];
    Promise.all([loadCard(), api.ask({ type: "lovelace/config", url_path: api.dashboard })]).then(function (r) {
      if (!open || card) return;
      var cfg = findCard(r[1]);
      if (!cfg) throw new Error("n\u00e3o achei a planta no dashboard " + api.dashboard);
      cfg = JSON.parse(JSON.stringify(cfg));
      // A TV desenha com menos pixels que a tela tem, para girar sem travar.
      try { Object.defineProperty(window, "devicePixelRatio", { value: api.quality || 1, configurable: true }); } catch (e) {}
      card = document.createElement(TAG);
      card.syncTvTimer = function () {}; // sem a cintila\u00e7\u00e3o das TVs, que redesenharia o 3D sem parar
      card.setConfig(cfg);
      wanted = cfg.devices.map(function (d) { return d.entity; });
      $("planta-cena").appendChild(card);
      var st = document.createElement("style"); st.textContent = CSS;
      card.shadowRoot.appendChild(st);
      card.hass = hass();
      message("");
      setFocus($("planta-barra").querySelector("button"));
      requestAnimationFrame(function () { if (open && pins().length) setFocus(firstPin()); });
      timer = setInterval(refresh, 500);
    }).catch(function (e) {
      if (open) message("N\u00e3o consegui abrir a planta: " + (e && e.message || "erro") + ". Aperte Voltar.");
    });
  }
  function hide() {
    open = false;
    clearInterval(timer); timer = null;
    setFocus(null);
    if (card) {
      var c = card.shadowRoot.querySelector("#model"), gl = null;
      card.remove();
      try { gl = c.getContext("webgl"); } catch (e) {}
      if (gl && gl.getExtension("WEBGL_lose_context")) gl.getExtension("WEBGL_lose_context").loseContext();
      card = null;
    }
    $("planta").className = "";
  }
  function message(t) { $("planta-msg").textContent = t; $("planta-msg").style.display = t ? "" : "none"; }

  function changed(id) { if (card && (!id || wanted.indexOf(id) !== -1 || /_(tempo|area)_de_limpeza$/.test(id))) card.hass = hass(); }

  /* ---------- Controle remoto ---------- */
  function pins() {
    return card && card.markers ? card.markers.map(function (m) { return m.pin; }).filter(function (p) { return !p.hidden && p.offsetWidth; }) : [];
  }
  function marker(pin) { return card && (card.markers || []).filter(function (m) { return m.pin === pin; })[0]; }
  function center(el) { var r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  function firstPin() {
    var best = null, score = Infinity;
    pins().forEach(function (p) {
      var c = center(p), d = Math.hypot(c[0] - window.innerWidth / 2, c[1] - window.innerHeight * 0.45);
      if (d < score) { score = d; best = p; }
    });
    return best;
  }
  function setFocus(el) {
    if (focus) focus.classList.remove("tv-foco", "focus");
    focus = el || null;
    if (focus) focus.classList.add(marker(focus) ? "tv-foco" : "focus");
    label();
  }
  function label() {
    var m = focus && marker(focus), name = "Planta 3D", info = "Setas escolhem \u00b7 OK liga ou desliga";
    if (m) {
      name = m.name;
      info = (m.pin.getAttribute("aria-label") || "").split(" \u00b7 ").pop();
    }
    $("planta-nome").textContent = name;
    $("planta-estado").textContent = info;
    $("planta-estado").className = m && m.pin.dataset.active === "true" ? "on" : "";
  }
  function refresh() {
    if (focus && marker(focus) && focus.hidden) setFocus(firstPin() || $("planta-barra").querySelector("button"));
    else label();
    var s = card && card.shadowRoot.querySelector("#command-status");
    if (s && s.textContent) { api.toast(s.textContent); s.textContent = ""; }
  }
  function move(dir) {
    var bar = Array.prototype.slice.call($("planta-barra").querySelectorAll("button"));
    if (!focus) { setFocus(firstPin() || bar[0]); return; }
    var inBar = bar.indexOf(focus);
    if (inBar !== -1 && (dir === "L" || dir === "R")) {
      var next = bar[inBar + (dir === "R" ? 1 : -1)]; if (next) setFocus(next); return;
    }
    if (inBar !== -1 && dir === "D") return;
    var a = center(focus), best = null, bestScore = Infinity;
    pins().forEach(function (p) {
      if (p === focus) return;
      var b = center(p), dx = b[0] - a[0], dy = b[1] - a[1];
      var main = dir === "L" ? -dx : dir === "R" ? dx : dir === "U" ? -dy : dy;
      var cross = Math.abs(dir === "L" || dir === "R" ? dy : dx);
      if (main < 6 || (inBar === -1 && cross > main * 2.5)) return;
      var score = main + cross * 1.8;
      if (score < bestScore) { bestScore = score; best = p; }
    });
    if (best) setFocus(best);
    else if (dir === "D") setFocus(bar.reduce(function (x, y) { return Math.abs(center(y)[0] - a[0]) < Math.abs(center(x)[0] - a[0]) ? y : x; }));
  }
  function ok() {
    if (!focus) return;
    var m = marker(focus);
    if (!m) { focus.click(); return; }
    if (m.entity.indexOf("binary_sensor.") === 0) { api.toast(m.name + ": " + $("planta-estado").textContent); return; }
    card.command(m);
  }
  function key(code) {
    var d = { 37: "L", 38: "U", 39: "R", 40: "D" }[code];
    if (d) move(d); else if (code === 13) ok();
  }

  /* ---------- Bot\u00f5es da barra ---------- */
  function press(id) { var b = card && card.shadowRoot.querySelector("#" + id); if (b) b.click(); }
  function turn(k) {
    var c = card && card.shadowRoot.querySelector("#model"); if (!c) return;
    for (var i = 0; i < 3; i++) c.dispatchEvent(new KeyboardEvent("keydown", { key: k }));
  }
  var topView = false;
  var ACTIONS = {
    voltar: function () { api.back(); },
    esquerda: function () { turn("ArrowLeft"); },
    direita: function () { turn("ArrowRight"); },
    mais: function () { press("plus"); },
    menos: function () { press("minus"); },
    vista: function () { topView = !topView; press(topView ? "top" : "orbit"); },
    nomes: function () { press("names"); }
  };
  Array.prototype.forEach.call($("planta-barra").querySelectorAll("button"), function (b) {
    b.onclick = function () { ACTIONS[b.getAttribute("data-acao")](); };
    b.onmouseover = function () { setFocus(b); };
  });

  window.AuroraPlanta = { show: function (o) { topView = false; show(o); }, hide: hide, key: key, changed: changed };
})();
