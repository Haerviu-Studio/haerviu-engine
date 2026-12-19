/* HAERVIU ENGINE — menu */
document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu");
    const navLinks = document.querySelector(".nav-links");
    if (!menuButton || !navLinks) return;

    const close = () => {
        navLinks.classList.remove("open");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = navLinks.classList.toggle("open");
        menuButton.textContent = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
    document.addEventListener("click", (event) => {
        if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) close();
    });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });

    let here = location.pathname.split("/").pop() || "index.html";
    if (here.startsWith("h707")) here = "h707.html";
    navLinks.querySelectorAll("a").forEach((a) => {
        if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
    });
});

/* H707 pages — show a placeholder while a screenshot is missing */
document.querySelectorAll(".shot img").forEach((img) => {
    const miss = () => img.closest(".shot").classList.add("missing");
    if (img.complete && img.naturalWidth === 0) miss();
    else img.addEventListener("error", miss);
});

/* H 707 — bandeau App Store, seulement sur iPhone / iPad (18 déc. 2026) */
(function () {
    const ua = navigator.userAgent || "";
    const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (!ios) return;
    try { if (sessionStorage.getItem("h707-banner-closed")) return; } catch (e) {}
    const T = {
        en: ["H 707 for iPhone & iPad", "Drive your Roland MC-707 and TR-8S", "Get"],
        fr: ["H 707 pour iPhone et iPad", "Pilote ta Roland MC-707 et ta TR-8S", "Obtenir"],
        de: ["H 707 für iPhone & iPad", "Steuere deine Roland MC-707 und TR-8S", "Laden"],
        es: ["H 707 para iPhone y iPad", "Controla tu Roland MC-707 y TR-8S", "Obtener"],
        it: ["H 707 per iPhone e iPad", "Controlla la tua Roland MC-707 e TR-8S", "Ottieni"],
        ja: ["H 707 for iPhone & iPad", "Roland MC-707 と TR-8S を操作", "入手"],
        ko: ["H 707 for iPhone & iPad", "Roland MC-707과 TR-8S를 제어", "받기"],
        nl: ["H 707 voor iPhone en iPad", "Bedien je Roland MC-707 en TR-8S", "Download"],
        pt: ["H 707 para iPhone e iPad", "Controle sua Roland MC-707 e TR-8S", "Obter"],
        sv: ["H 707 för iPhone och iPad", "Styr din Roland MC-707 och TR-8S", "Hämta"],
        zh: ["H 707 iPhone 和 iPad 版", "控制你的 Roland MC-707 和 TR-8S", "获取"]
    };
    const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    const t = T[lang] || T.en;
    const url = "https://apps.apple.com/app/id6846604212";
    const css = document.createElement("style");
    css.textContent = ".h707-bar{position:fixed;left:10px;right:10px;bottom:10px;z-index:9999;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:rgba(14,15,20,.96);border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 30px rgba(0,0,0,.5);color:#f5f5f7;font:14px/1.25 -apple-system,BlinkMacSystemFont,sans-serif}.h707-bar img{width:44px;height:44px;border-radius:10px;flex:none}.h707-bar .h707-t{flex:1;min-width:0}.h707-bar b{display:block;font-size:14px}.h707-bar span{display:block;font-size:12px;color:#9da2b0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h707-bar a.h707-get{flex:none;padding:9px 16px;border-radius:999px;background:#0a84ff;color:#fff;font-weight:700;text-decoration:none}.h707-bar button{flex:none;background:none;border:0;color:#9da2b0;font-size:20px;padding:0 2px;cursor:pointer}";
    document.head.appendChild(css);
    const bar = document.createElement("div");
    bar.className = "h707-bar";
    bar.setAttribute("role", "complementary");
    bar.innerHTML = '<img src="/images/h707-app-icon.png" alt="">' +
        '<div class="h707-t"><b></b><span></span></div>' +
        '<a class="h707-get" target="_blank" rel="noopener"></a>' +
        '<button type="button" aria-label="Close">×</button>';
    bar.querySelector("b").textContent = t[0];
    bar.querySelector("span").textContent = t[1];
    const get = bar.querySelector("a.h707-get");
    get.textContent = t[2];
    get.href = url;
    get.addEventListener("click", () => {
        if (window.goatcounter && window.goatcounter.count) {
            window.goatcounter.count({ path: "clic-appstore-bandeau-" + lang, title: "Clic App Store (bandeau iPhone)", event: true });
        }
    });
    bar.querySelector("button").addEventListener("click", () => {
        bar.remove();
        try { sessionStorage.setItem("h707-banner-closed", "1"); } catch (e) {}
    });
    const add = () => document.body.appendChild(bar);
    if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();

/* H 707 — bandeau Windows / Android : « prévu en 2027, être prévenu » (19 déc. 2026) */
(function () {
    const ua = navigator.userAgent || "";
    const test = /[?&]h707bar=other\b/.test(location.search);
    const other = test || /Android|Windows/i.test(ua);
    if (!other) return;
    try { if (!test && sessionStorage.getItem("h707-other-closed")) return; } catch (e) {}
    const T = {
        en: ["H 707 runs on Mac, iPhone and iPad", "Windows and Android: coming in 2027", "Notify me", "Notify me when H 707 is out for Windows / Android", "Hi, please let me know when H 707 is available for Windows / Android. Thanks!"],
        fr: ["H 707 fonctionne sur Mac, iPhone et iPad", "Windows et Android : prévus en 2027", "Me prévenir", "Prévenez-moi pour H 707 sur Windows / Android", "Bonjour, prévenez-moi quand H 707 sortira sur Windows / Android. Merci !"],
        de: ["H 707 läuft auf Mac, iPhone und iPad", "Windows und Android: geplant für 2027", "Benachrichtigen", "Bitte benachrichtigen: H 707 für Windows / Android", "Hallo, bitte sagt mir Bescheid, wenn H 707 für Windows / Android erscheint. Danke!"],
        es: ["H 707 funciona en Mac, iPhone y iPad", "Windows y Android: previstos para 2027", "Avisarme", "Avisadme cuando salga H 707 para Windows / Android", "Hola, avisadme cuando H 707 esté disponible para Windows / Android. ¡Gracias!"],
        it: ["H 707 funziona su Mac, iPhone e iPad", "Windows e Android: previsti nel 2027", "Avvisami", "Avvisatemi per H 707 su Windows / Android", "Ciao, avvisatemi quando H 707 sarà disponibile per Windows / Android. Grazie!"],
        ja: ["H 707 は Mac・iPhone・iPad に対応", "Windows と Android は 2027 年に予定", "通知を受け取る", "H 707 Windows / Android 版の通知希望", "H 707 の Windows / Android 版が出たら教えてください。よろしくお願いします。"],
        ko: ["H 707은 Mac, iPhone, iPad에서 작동합니다", "Windows와 Android: 2027년 예정", "알림 받기", "H 707 Windows / Android 출시 알림 요청", "안녕하세요, H 707 Windows / Android 버전이 나오면 알려 주세요. 감사합니다!"],
        nl: ["H 707 werkt op Mac, iPhone en iPad", "Windows en Android: gepland voor 2027", "Laat het me weten", "Laat me weten wanneer H 707 voor Windows / Android uitkomt", "Hallo, laat me weten wanneer H 707 voor Windows / Android beschikbaar is. Bedankt!"],
        pt: ["H 707 funciona no Mac, iPhone e iPad", "Windows e Android: previstos para 2027", "Avise-me", "Avise-me quando o H 707 sair para Windows / Android", "Olá, me avisem quando o H 707 estiver disponível para Windows / Android. Obrigado!"],
        sv: ["H 707 fungerar på Mac, iPhone och iPad", "Windows och Android: planerat till 2027", "Meddela mig", "Meddela mig när H 707 finns för Windows / Android", "Hej, meddela mig när H 707 finns för Windows / Android. Tack!"],
        zh: ["H 707 支持 Mac、iPhone 和 iPad", "Windows 和 Android 版：计划于 2027 年推出", "通知我", "H 707 Windows / Android 版上线时请通知我", "你好，H 707 推出 Windows / Android 版时请通知我。谢谢！"]
    };
    const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    const t = T[lang] || T.en;
    const css = document.createElement("style");
    css.textContent = ".h707-obar{position:fixed;left:10px;right:10px;bottom:10px;z-index:9999;display:flex;align-items:center;gap:10px;max-width:640px;margin:0 auto;padding:10px 12px;border-radius:16px;background:rgba(14,15,20,.96);border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 30px rgba(0,0,0,.5);color:#f5f5f7;font:14px/1.25 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}.h707-obar img{width:44px;height:44px;border-radius:10px;flex:none}.h707-obar .h707-t{flex:1;min-width:0}.h707-obar b{display:block;font-size:14px}.h707-obar span{display:block;font-size:12px;color:#9da2b0}.h707-obar a.h707-get{flex:none;padding:9px 16px;border-radius:999px;background:#0a84ff;color:#fff;font-weight:700;text-decoration:none;white-space:nowrap}.h707-obar button{flex:none;background:none;border:0;color:#9da2b0;font-size:20px;padding:0 2px;cursor:pointer}";
    document.head.appendChild(css);
    const bar = document.createElement("div");
    bar.className = "h707-obar";
    bar.setAttribute("role", "complementary");
    bar.innerHTML = '<img src="/images/h707-app-icon.png" alt="">' +
        '<div class="h707-t"><b></b><span></span></div>' +
        '<a class="h707-get"></a>' +
        '<button type="button" aria-label="Close">×</button>';
    bar.querySelector("b").textContent = t[0];
    bar.querySelector("span").textContent = t[1];
    const get = bar.querySelector("a.h707-get");
    get.textContent = t[2];
    get.href = "mailto:contact@haerviuengine.com?subject=" + encodeURIComponent(t[3]) + "&body=" + encodeURIComponent(t[4]);
    get.addEventListener("click", () => {
        if (window.goatcounter && window.goatcounter.count) {
            window.goatcounter.count({ path: "prevenir-windows-android-" + lang, title: "Me prévenir Windows / Android", event: true });
        }
    });
    bar.querySelector("button").addEventListener("click", () => {
        bar.remove();
        try { sessionStorage.setItem("h707-other-closed", "1"); } catch (e) {}
    });
    const add = () => document.body.appendChild(bar);
    if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
