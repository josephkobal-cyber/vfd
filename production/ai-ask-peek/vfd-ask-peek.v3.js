/*!
 * VFD "Ask our AI receptionist" peek card + launcher  (v3)
 * v3 (5 Dec 2026): no longer waits for the cookie banner (many visitors never click it); while the banner is open the popup sits 16 px above it.
 *     Title: "Have a question about Virtual Front Desk? Ask our AI receptionist".
 * v2 (3 Dec 2026): launcher appears with the card (8 s / 40 % scroll), not at page load; chat answer is one line and can no longer overlap the input;
 *     greeting fades out before the answer fades in; orb centred in the launcher (flex, accounts for the 1 px border);
 *     launcher per Joe's reference: soft green glow around the orb, mint online dot without outline on the ring's top-right edge.
 * Design: Figma "VFD | UX-UI Showcase 2026" → AI Agent button (Agent floating card 3856:23295, Agent launcher 3854:1423)
 *
 * Behaviour (from the design annotations):
 *  - Launcher (orb + green online dot) sits bottom-right and appears together with the card. Click = open the VFD agent.
 *  - The card slides in above it after 8 s on the page or 40 % scroll; while the cookie banner is open it sits above the banner.
 *  - 5-second muted loop: a visitor types a question, the AI answers.
 *  - "Ask a question" opens the VFD agent (window.VfdAgent.open()).
 *  - Close (×) collapses to the launcher; the card does not come back in the same browser session.
 *  - Hidden while the agent panel is open (it opens bottom-left); removed when the agent widget reports it is off.
 *  - Sits above Crisp's chat bubble (bottom-right) on pages where Crisp is installed; on short screens (<700 px) the animation is dropped.
 *  - dataLayer events: agent_peek_shown, agent_peek_click, agent_peek_close (+ agent_launcher_click).
 *
 * Load on a page with:  <script src="https://cdn.virtualfrontdesk.com/widgets/vfd-ask-peek.v3.js" defer></script>
 * ES5-safe on purpose (same rule as the VFD Agent Loader).
 */
(function () {
  "use strict";
  if (window.__vfdAskPeek) return;
  window.__vfdAskPeek = true;

  var ORB = "https://cdn.virtualfrontdesk.com/widgets/vfd-ai-orb.webp";
  var SHOW_AFTER_MS = 8000;
  var SHOW_AT_SCROLL = 0.4;
  var LOOP_MS = 5000;
  var KEY = "vfdAskPeekClosed";
  var QUESTION = "Do you work with Microsoft Teams?";
  var ANSWER = "Yes, calls ring right in Teams.";

  function track(name) {
    try { (window.dataLayer = window.dataLayer || []).push({ event: name }); } catch (e) {}
  }
  function closedThisSession() {
    try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; }
  }
  function rememberClosed() {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
  }
  function agentState() {
    return document.documentElement.getAttribute("data-vfd-agent-state") || "";
  }
  function openAgent() {
    var tries = 0;
    (function go() {
      if (window.VfdAgent && typeof window.VfdAgent.open === "function") { window.VfdAgent.open(); return; }
      if (++tries < 30) setTimeout(go, 100);
    })();
  }
  function cookieBannerTop() {
    if (!cookieBannerOpen()) return null;
    return document.querySelector(".cky-consent-container").getBoundingClientRect().top;
  }
  function cookieBannerOpen() {
    var b = document.querySelector(".cky-consent-container");
    if (!b) return false;
    if (/\bcky-hide\b/.test(b.className)) return false;
    var r = b.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  var CSS = [
    ":host{all:initial}",
    "*{box-sizing:border-box}",
    ".wrap{position:fixed;right:24px;bottom:24px;z-index:2147480000;display:flex;flex-direction:column;align-items:flex-end;gap:14px;font-family:Manrope,system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased;pointer-events:none;transition:bottom .25s ease}",
    ".wrap.above-crisp{bottom:100px}",
    ".wrap[hidden]{display:none}",
    ".surface{border:1px solid rgba(255,255,255,.12);background:linear-gradient(180deg,rgba(255,255,255,.07) 0%,rgba(255,255,255,0) 100%),rgba(14,15,16,.96);box-shadow:0 0 80px rgba(20,184,120,.16),0 24px 64px rgba(0,0,0,.55)}",
    /* card */
    ".card{position:relative;pointer-events:auto;width:360px;max-width:calc(100vw - 32px);border-radius:24px;overflow:hidden;display:flex;flex-direction:column;opacity:0;transform:translateY(16px);transition:opacity .35s ease,transform .35s ease;visibility:hidden}",
    ".card.in{opacity:1;transform:none;visibility:visible}",
    ".media{position:relative;height:212px;overflow:hidden;background:linear-gradient(180deg,#0a291c 0%,#050808 100%)}",
    ".chat{position:absolute;left:56px;top:45px;width:336px;padding:15.9px 17.7px;border-radius:19.45px;background:rgba(255,255,255,.07);border:.88px solid rgba(255,255,255,.16);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);display:flex;flex-direction:column;gap:12.4px;transform-origin:20% 30%}",
    ".chat.zoom{animation:vfdzoom 5s ease-in-out infinite}",
    "@keyframes vfdzoom{0%{transform:scale(1)}50%{transform:scale(1.04)}100%{transform:scale(1)}}",
    ".hd{display:flex;align-items:center;gap:7px}",
    ".av{width:19.45px;height:19.45px;border-radius:50%;display:block}",
    ".who{font-size:11.5px;font-weight:500;color:#fff;line-height:normal}",
    ".msg{display:grid;font-size:15px;font-weight:500;line-height:1.35;max-width:270px}",
    ".msg span{grid-area:1/1;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".greet{color:rgba(255,255,255,.6);transition:opacity .2s ease .2s}",
    ".reply{color:#fff;opacity:0;transition:opacity .2s ease}",
    ".showreply .greet{opacity:0;transition-delay:0s}.showreply .reply{opacity:1;transition-delay:.2s}",
    ".typing{display:flex;align-items:center;gap:1.8px;padding:10.6px 14.1px;border-radius:26.5px;background:rgba(255,255,255,.1);min-height:40px}",
    ".typed{font-size:14.15px;font-weight:500;color:#fff;white-space:nowrap;line-height:normal}",
    ".cursor{width:1.77px;height:17.7px;background:#1ae595;animation:vfdblink 1s steps(1) infinite}",
    "@keyframes vfdblink{50%{opacity:0}}",
    ".tag{position:absolute;left:12px;top:12px;display:flex;align-items:center;gap:6px;padding:5px 10px 5px 8px;border-radius:20px;background:rgba(0,0,0,.5);font-size:11px;font-weight:600;color:#fff;line-height:normal}",
    ".tag svg{width:10px;height:10px;display:block}",
    ".x{position:absolute;right:10px;top:12px;width:28px;height:28px;border-radius:14px;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
    ".x svg{width:12px;height:12px;display:block}",
    ".x:hover{background:rgba(0,0,0,.7)}",
    ".track{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.15)}",
    ".bar{height:3px;width:0;background:#1ae595}",
    ".bar.run{animation:vfdbar 5s linear infinite}",
    "@keyframes vfdbar{from{width:0}to{width:100%}}",
    ".body{padding:18px 20px 20px;display:flex;flex-direction:column;gap:6px}",
    ".title{margin:0;font-size:17px;font-weight:600;line-height:1.3;color:#fff}",
    ".text{margin:0;font-size:13px;font-weight:500;line-height:1.5;color:rgba(255,255,255,.6)}",
    ".actions{padding-top:10px;display:flex}",
    ".ask{flex:1;border:0;cursor:pointer;border-radius:40px;background:#15b878;color:#000;font:600 15px/normal Manrope,system-ui,sans-serif;padding:13px 20px;transition:background .2s ease}",
    ".ask:hover{background:#1ae595}",
    /* launcher */
    ".launch{pointer-events:auto;position:relative;width:64px;height:64px;border-radius:32px;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}",
    ".launch .orb{width:44px;height:44px;border-radius:50%;display:block;flex:none;box-shadow:0 0 12px 2px rgba(110,231,170,.38)}",
    ".launch .dot{position:absolute;left:47px;top:2px;width:12px;height:12px;border-radius:50%;background:#6be3a0;display:block}",
    ".tip{position:absolute;right:76px;top:50%;transform:translateY(-50%);white-space:nowrap;padding:7px 12px;border-radius:10px;background:rgba(14,15,16,.96);border:1px solid rgba(255,255,255,.12);color:#fff;font-size:13px;font-weight:500;opacity:0;pointer-events:none;transition:opacity .2s ease}",
    ".launch:hover .tip,.launch:focus-visible .tip{opacity:1}",
    "button:focus-visible{outline:2px solid #1ae595;outline-offset:3px}",
    "@media (max-width:479px){.wrap{right:16px;bottom:16px}.wrap.above-crisp{bottom:92px}.tip{display:none}}",
    "@media (max-height:700px){.media{display:none}.card .x{top:12px;right:12px;background:rgba(255,255,255,.08)}.body{padding-right:52px}}",
    "@media (prefers-reduced-motion:reduce){.card,.wrap{transition:none}.chat.zoom,.bar.run,.cursor{animation:none}.bar{width:100%}}"
  ].join("");

  var PLAY = '<svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2.5 1.25L8.33333 5L2.5 8.75V1.25Z" fill="white" stroke-width="0.833333" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></svg>';
  var XICON = '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M9 3L3 9" stroke-linecap="round" stroke-linejoin="round" stroke="white"/><path d="M3 3L9 9" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></svg>';
  var DOT = '<span class="dot" aria-hidden="true"></span>';

  var HTML =
    '<div class="wrap" hidden>' +
      '<section class="card surface" role="complementary" aria-label="Ask our AI receptionist" aria-hidden="true">' +
        '<div class="media" aria-hidden="true">' +
          '<div class="chat">' +
            '<div class="hd"><img class="av" src="' + ORB + '" alt="" width="20" height="20"><span class="who">AI Assistant</span></div>' +
            '<div class="msg"><span class="greet">Hello, how can I help you?</span><span class="reply"></span></div>' +
            '<div class="typing"><span class="typed"></span><span class="cursor"></span></div>' +
          '</div>' +
          '<div class="tag">' + PLAY + '<span>See it in action · 5s</span></div>' +
          '<div class="track"><div class="bar"></div></div>' +
        '</div>' +
        '<button class="x" type="button" aria-label="Close">' + XICON + '</button>' +
        '<div class="body">' +
          '<p class="title">Have a question about Virtual Front Desk? Ask our AI receptionist</p>' +
          '<p class="text">Instant answers about pricing, devices and setup. No sign-up needed.</p>' +
          '<div class="actions"><button class="ask" type="button">Ask a question</button></div>' +
        '</div>' +
      '</section>' +
      '<button class="launch surface" type="button" aria-label="Ask our AI receptionist">' +
        '<img class="orb" src="' + ORB + '" alt="" width="44" height="44">' + DOT +
        '<span class="tip" aria-hidden="true">Ask our AI receptionist</span>' +
      '</button>' +
    '</div>';

  function init() {
    var host = document.createElement("div");
    host.id = "vfd-ask-peek";
    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    root.innerHTML = "<style>" + CSS + "</style>" + HTML;
    document.body.appendChild(host);

    var wrap = root.querySelector(".wrap");
    var card = root.querySelector(".card");
    var chat = root.querySelector(".chat");
    var msg = root.querySelector(".msg");
    var reply = root.querySelector(".reply");
    var typed = root.querySelector(".typed");
    var bar = root.querySelector(".bar");
    reply.textContent = ANSWER;

    var cardShown = false, loopTimer = null, typeTimer = null;

    function stopLoop() {
      clearTimeout(loopTimer); clearInterval(typeTimer);
      chat.className = "chat"; bar.className = "bar";
    }
    function runLoop() {
      stopLoop();
      if (reducedMotion()) { typed.textContent = ""; msg.className = "msg showreply"; return; }
      void bar.offsetWidth;
      chat.className = "chat zoom"; bar.className = "bar run";
      (function cycle() {
        msg.className = "msg"; typed.textContent = "";
        var i = 0;
        clearInterval(typeTimer);
        typeTimer = setInterval(function () {
          i++; typed.textContent = QUESTION.slice(0, i);
          if (i >= QUESTION.length) clearInterval(typeTimer);
        }, 2200 / QUESTION.length);
        loopTimer = setTimeout(function () {
          typed.textContent = ""; msg.className = "msg showreply";
          loopTimer = setTimeout(cycle, LOOP_MS - 2700);
        }, 2700);
      })();
    }
    function showCard() {
      if (cardShown || closedThisSession() || !canShow()) return;
      cardShown = true;
      card.setAttribute("aria-hidden", "false");
      card.className = "card surface in";
      runLoop();
      track("agent_peek_shown");
    }
    function hideCard() {
      card.className = "card surface";
      card.setAttribute("aria-hidden", "true");
      stopLoop();
    }
    function canShow() {
      var s = agentState();
      return s !== "off" && s !== "open";
    }

    root.querySelector(".x").addEventListener("click", function () {
      hideCard(); rememberClosed(); track("agent_peek_close");
    });
    root.querySelector(".ask").addEventListener("click", function () {
      track("agent_peek_click"); hideCard(); openAgent();
    });
    root.querySelector(".launch").addEventListener("click", function () {
      track("agent_launcher_click"); hideCard(); openAgent();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && /\bin\b/.test(card.className)) { hideCard(); rememberClosed(); track("agent_peek_close"); }
    });

    // Triggers: 8 s on page or 40 % scroll
    var wantCard = false;
    setTimeout(function () { wantCard = true; }, SHOW_AFTER_MS);
    function onScroll() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0 && window.pageYOffset / h >= SHOW_AT_SCROLL) { wantCard = true; window.removeEventListener("scroll", onScroll); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    // One light check per second keeps everything in sync with the agent, the cookie banner and Crisp.
    function sync() {
      var s = agentState();
      if (s === "off" || !wantCard) { wrap.hidden = true; return; }
      wrap.hidden = (s === "open");
      // Crisp's bubble lives in the same bottom-right corner; keep clear of it whenever Crisp is installed
      // (it loads only on first interaction, so checking for the bubble itself would make the launcher jump).
      wrap.className = "wrap" + (window.CRISP_WEBSITE_ID || window.$crisp ? " above-crisp" : "");
      // While the cookie banner is open, sit just above it (never on top of it).
      var bannerTop = cookieBannerTop();
      wrap.style.bottom = bannerTop === null ? "" : Math.max(16, Math.round(window.innerHeight - bannerTop) + 16) + "px";
      if (s === "open" && cardShown) hideCard();
      if (wantCard && !cardShown) showCard();
    }
    sync();
    setInterval(sync, 1000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
