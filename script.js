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

/* H 707 — l'achat commencé reste dans le panier Gumroad : prévenir avant l'essai gratuit (25 déc. 2026) */
(function () {
    const KEY = "h707-buy-clicked", DAYS = 30;
    const T = {
        en: ["Free trial: check your cart", "You opened the H 707 purchase earlier, so it may still be in your Gumroad cart. On the next page, click “Remove” next to “H 707” and keep only the free trial. The total must be 0.", "Continue to the free trial", "Cancel"],
        fr: ["Essai gratuit : vérifie ton panier", "Tu as ouvert l'achat de H 707 : il est peut-être encore dans ton panier Gumroad. Sur la page suivante, clique sur « Remove » à côté de « H 707 » et garde seulement l'essai gratuit. Le total doit être à 0.", "Continuer vers l'essai gratuit", "Annuler"],
        de: ["Kostenlos testen: Warenkorb prüfen", "Du hast den Kauf von H 707 bereits geöffnet, er liegt vielleicht noch in deinem Gumroad-Warenkorb. Klicke auf der nächsten Seite neben „H 707“ auf „Remove“ und behalte nur die kostenlose Testversion. Die Summe muss 0 sein.", "Weiter zur Testversion", "Abbrechen"],
        es: ["Prueba gratis: revisa tu carrito", "Has abierto antes la compra de H 707 y puede seguir en tu carrito de Gumroad. En la página siguiente, haz clic en «Remove» junto a «H 707» y deja solo la prueba gratis. El total debe ser 0.", "Continuar con la prueba gratis", "Cancelar"],
        it: ["Prova gratuita: controlla il carrello", "Hai già aperto l'acquisto di H 707: potrebbe essere ancora nel tuo carrello Gumroad. Nella pagina successiva, fai clic su “Remove” accanto a “H 707” e lascia solo la prova gratuita. Il totale deve essere 0.", "Continua con la prova gratuita", "Annulla"],
        pt: ["Teste grátis: confira seu carrinho", "Você já abriu a compra do H 707 e ela ainda pode estar no seu carrinho do Gumroad. Na próxima página, clique em “Remove” ao lado de “H 707” e deixe só o teste grátis. O total deve ser 0.", "Continuar para o teste grátis", "Cancelar"],
        nl: ["Gratis proberen: controleer je winkelwagen", "Je hebt de aankoop van H 707 al geopend, dus die staat misschien nog in je Gumroad-winkelwagen. Klik op de volgende pagina op “Remove” naast “H 707” en houd alleen de gratis proefversie over. Het totaal moet 0 zijn.", "Verder naar de proefversie", "Annuleren"],
        sv: ["Prova gratis: kontrollera varukorgen", "Du har redan öppnat köpet av H 707, så det kan ligga kvar i din Gumroad-varukorg. Klicka på ”Remove” bredvid ”H 707” på nästa sida och behåll bara den kostnadsfria testversionen. Summan ska vara 0.", "Fortsätt till testversionen", "Avbryt"],
        ja: ["無料体験：カートをご確認ください", "先ほど H 707 の購入画面を開いたため、Gumroad のカートに残っている可能性があります。次のページで「H 707」の横の「Remove」をクリックし、無料体験版だけを残してください。合計が 0 になっていれば大丈夫です。", "無料体験へ進む", "キャンセル"],
        ko: ["무료 체험: 장바구니를 확인하세요", "앞서 H 707 구매 화면을 열었기 때문에 Gumroad 장바구니에 남아 있을 수 있습니다. 다음 페이지에서 “H 707” 옆의 “Remove”를 클릭하고 무료 체험판만 남겨 두세요. 합계가 0이어야 합니다.", "무료 체험으로 계속", "취소"],
        zh: ["免费试用：请检查购物车", "你之前打开过 H 707 的购买页面，它可能还在你的 Gumroad 购物车里。请在下一页点击“H 707”旁边的“Remove”，只保留免费试用版。总价应为 0。", "继续免费试用", "取消"]
    };
    const read = () => { try { return Number(localStorage.getItem(KEY)) || 0; } catch (e) { return 0; } };
    const onClick = (event) => {
        const a = event.target.closest && event.target.closest("a[href]");
        if (!a || event.button > 1) return;
        if (/gumroad\.com\/l\/h707(?:[?#]|$)/.test(a.href)) {
            try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
            return;
        }
        if (!/gumroad\.com\/checkout\?.*product=expbs/.test(a.href)) return;
        if (Date.now() - read() > DAYS * 864e5) return;
        event.preventDefault();
        event.stopPropagation();
        show(a.href);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);

    function show(url) {
        if (document.querySelector(".h707-cart")) return;
        const t = T[(document.documentElement.lang || "en").slice(0, 2).toLowerCase()] || T.en;
        const d = document.createElement("dialog");
        d.className = "h707-cart";
        d.setAttribute("aria-labelledby", "h707-cart-title");
        d.innerHTML = '<style>.h707-cart{max-width:460px;width:calc(100% - 32px);box-sizing:border-box;margin:auto;padding:28px;border:1px solid var(--line);border-radius:22px;background:#0e1118;color:var(--text);font:inherit}.h707-cart::backdrop{background:rgba(0,0,0,.72)}.h707-cart h2{margin:0 0 12px;font-size:22px;line-height:1.25;letter-spacing:-.01em}.h707-cart p{margin:0 0 22px;font-size:15px;line-height:1.55;color:#b9bdc9}.h707-cart div{display:flex;flex-wrap:wrap;gap:10px}.h707-cart .button{cursor:pointer;font-family:inherit}.h707-cart button.button{background:transparent;color:var(--text)}</style>' +
            '<h2 id="h707-cart-title"></h2><p></p><div><a class="button neon-button"></a><button type="button" class="button"></button></div>';
        d.querySelector("h2").textContent = t[0];
        d.querySelector("p").textContent = t[1];
        const go = d.querySelector("a"), no = d.querySelector("button");
        go.textContent = t[2];
        no.textContent = t[3];
        go.addEventListener("click", () => { d.close(); location.href = url; });
        go.href = "#";
        go.addEventListener("click", (e) => e.preventDefault());
        no.addEventListener("click", () => d.close());
        d.addEventListener("close", () => d.remove());
        document.body.appendChild(d);
        d.showModal();
    }
})();
