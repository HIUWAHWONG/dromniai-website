const page = document.body.dataset.page || "";
const LANGS = [["en", "English", "EN"], ["es", "Español", "ES"], ["pt", "Português", "PT"], ["ru", "Русский", "RU"], ["ja", "日本語", "JA"], ["id", "Bahasa Indonesia", "ID"], ["zh-hant", "繁體中文", "繁中"]];
const _seg = location.pathname.split("/")[1] || "";
const LANG = LANGS.some(l => l[0] === _seg && _seg !== "en") ? _seg : "en";
const P = LANG === "en" ? "" : "/" + LANG;
const basePath = LANG === "en" ? location.pathname : location.pathname.replace(new RegExp("^/" + LANG + "(/|$)"), "/");
const I18N = {
  es: {"Home":"Inicio","About":"Empresa","Platforms":"Plataformas","Technology":"Tecnología","Markets":"Mercados","Manufacturing":"Fabricación","Our Team":"Equipo","News":"Noticias","Contact":"Contacto"},
  pt: {"Home":"Início","About":"Empresa","Platforms":"Plataformas","Technology":"Tecnologia","Markets":"Mercados","Manufacturing":"Fabricação","Our Team":"Equipe","News":"Notícias","Contact":"Contato","Skip to main content":"Ir para o conteúdo principal","Dromni home":"Página inicial da Dromni","Researching, developing, and manufacturing high-performance AI robotic platforms in the United States.":"Pesquisamos, desenvolvemos e fabricamos plataformas robóticas de IA de alto desempenho nos Estados Unidos.","Contact Information":"Informações de contato","Privacy Policy":"Política de privacidade","Staff Mail":"E-mail da equipe","All rights reserved.":"Todos os direitos reservados.","Language":"Idioma","Show image":"Mostrar imagem","Previous image":"Imagem anterior","Next image":"Próxima imagem","LEGAL":"Dromni, o logotipo Dromni e os nomes dos produtos são marcas da Dromni Intelligence Technology. As renderizações são ilustrativas; as especificações podem mudar sem aviso prévio."},
  ru: {"Home":"Главная","About":"О компании","Platforms":"Платформы","Technology":"Технологии","Markets":"Рынки","Manufacturing":"Производство","Our Team":"Команда","News":"Новости","Contact":"Контакты","Skip to main content":"Перейти к основному содержанию","Dromni home":"Главная Dromni","Researching, developing, and manufacturing high-performance AI robotic platforms in the United States.":"Исследуем, разрабатываем и производим высокопроизводительные робототехнические платформы с ИИ в США.","Contact Information":"Контактная информация","Privacy Policy":"Политика конфиденциальности","Staff Mail":"Почта сотрудников","All rights reserved.":"Все права защищены.","Language":"Язык","Show image":"Показать изображение","Previous image":"Предыдущее изображение","Next image":"Следующее изображение","LEGAL":"Dromni, логотип Dromni и названия продуктов являются товарными знаками Dromni Intelligence Technology. Визуализации носят иллюстративный характер; характеристики могут быть изменены без предварительного уведомления."},
  ja: {"Home":"ホーム","About":"会社概要","Platforms":"製品","Technology":"テクノロジー","Markets":"市場","Manufacturing":"製造","Our Team":"チーム","News":"ニュース","Contact":"お問い合わせ","Skip to main content":"本文へスキップ","Dromni home":"Dromni ホーム","Researching, developing, and manufacturing high-performance AI robotic platforms in the United States.":"米国で高性能な AI ロボティクスプラットフォームを研究・開発・製造しています。","Contact Information":"連絡先","Privacy Policy":"プライバシーポリシー","Staff Mail":"社員メール","All rights reserved.":"All rights reserved.","Language":"言語","Show image":"画像を表示","Previous image":"前の画像","Next image":"次の画像","LEGAL":"Dromni、Dromni ロゴおよび製品名は Dromni Intelligence Technology の商標です。レンダリングはイメージであり、仕様は予告なく変更されることがあります。"},
  id: {"Home":"Beranda","About":"Tentang","Platforms":"Platform","Technology":"Teknologi","Markets":"Pasar","Manufacturing":"Manufaktur","Our Team":"Tim","News":"Berita","Contact":"Kontak","Skip to main content":"Langsung ke konten utama","Dromni home":"Beranda Dromni","Researching, developing, and manufacturing high-performance AI robotic platforms in the United States.":"Meneliti, mengembangkan, dan memproduksi platform robotik AI berkinerja tinggi di Amerika Serikat.","Contact Information":"Informasi kontak","Privacy Policy":"Kebijakan privasi","Staff Mail":"Email staf","All rights reserved.":"Hak cipta dilindungi undang-undang.","Language":"Bahasa","Show image":"Tampilkan gambar","Previous image":"Gambar sebelumnya","Next image":"Gambar berikutnya","LEGAL":"Dromni, logo Dromni, dan nama produk adalah merek dagang Dromni Intelligence Technology. Render bersifat ilustratif; spesifikasi dapat berubah tanpa pemberitahuan."},
  "zh-hant": {"Home":"首頁","About":"關於我們","Platforms":"產品平台","Technology":"技術","Markets":"市場","Manufacturing":"製造中心","Our Team":"團隊","News":"新聞","Contact":"聯絡我們","Skip to main content":"跳至主要內容","Dromni home":"Dromni 首頁","Researching, developing, and manufacturing high-performance AI robotic platforms in the United States.":"在美國研發與製造高效能 AI 機器人平台。","Contact Information":"聯絡資訊","Privacy Policy":"隱私權政策","Staff Mail":"員工信箱","All rights reserved.":"版權所有。","Language":"語言","Show image":"顯示圖片","Previous image":"上一張","Next image":"下一張","LEGAL":"Dromni、Dromni 標誌及產品名稱為 Dromni Intelligence Technology 之商標。效果圖僅供參考，規格如有變更，恕不另行通知。"}
};
const T = (en, es) => (LANG === "en" ? en : LANG === "es" ? es : ((I18N[LANG] || {})[en] || en));
const LEGAL_EN = "Dromni, the Dromni logo and product names are trademarks of Dromni Intelligence Technology. Renderings are illustrative; specifications are subject to change without notice.";

const headerTarget = document.querySelector("[data-site-header]");
if (headerTarget) {
    const NL = {
        es: {"UAV · DR Series":"UAV · Serie DR","UGV · DU Series":"UGV · Serie DU",Products:"Productos","All platforms":"Todas las plataformas",Technology:"Tecnología","OMAC & DDOP":"OMAC y DDOP","Manufacturing Center":"Centro de Fabricación",Company:"Empresa",About:"Sobre Dromni","Our Team":"Nuestro equipo",Markets:"Mercados",News:"Noticias",Contact:"Contacto",Home:"Inicio","Heavy-lift UAV":"UAV de carga pesada","Transport UAV":"UAV de transporte","Agricultural UAV":"UAV agrícola","Firefighting UAV":"UAV contra incendios","Multi-function UAV":"UAV multifunción","Spraying UGV":"UGV de pulverización","Autonomous UGV":"UGV autónomo","Software and autonomy":"Software y autonomía","New Jersey factory":"Fábrica en Nueva Jersey","Who we are":"Quiénes somos","Leadership and people":"Liderazgo y equipo","Where we operate":"Dónde operamos","Company updates":"Novedades"},
        pt: {"UAV · DR Series":"UAV · Série DR","UGV · DU Series":"UGV · Série DU",Products:"Produtos","All platforms":"Todas as plataformas",Technology:"Tecnologia","OMAC & DDOP":"OMAC e DDOP","Manufacturing Center":"Centro de Fabricação",Company:"Empresa",About:"Sobre a Dromni","Our Team":"Nossa equipe",Markets:"Mercados",News:"Notícias",Contact:"Contato",Home:"Início","Heavy-lift UAV":"UAV de carga pesada","Transport UAV":"UAV de transporte","Agricultural UAV":"UAV agrícola","Firefighting UAV":"UAV de combate a incêndio","Multi-function UAV":"UAV multifunção","Spraying UGV":"UGV de pulverização","Autonomous UGV":"UGV autônomo","Software and autonomy":"Software e autonomia","New Jersey factory":"Fábrica em Nova Jersey","Who we are":"Quem somos","Leadership and people":"Liderança e equipe","Where we operate":"Onde atuamos","Company updates":"Novidades"},
        ru: {"UAV · DR Series":"БПЛА · Серия DR","UGV · DU Series":"НРТК · Серия DU",Products:"Продукты","All platforms":"Все платформы",Technology:"Технологии","OMAC & DDOP":"OMAC и DDOP","Manufacturing Center":"Производственный центр",Company:"Компания",About:"О Dromni","Our Team":"Команда",Markets:"Рынки",News:"Новости",Contact:"Контакты",Home:"Главная","Heavy-lift UAV":"Тяжёлый БПЛА","Transport UAV":"Транспортный БПЛА","Agricultural UAV":"Сельскохозяйственный БПЛА","Firefighting UAV":"Пожарный БПЛА","Multi-function UAV":"Многофункциональный БПЛА","Spraying UGV":"Опрыскивающий робот","Autonomous UGV":"Автономный наземный робот","Software and autonomy":"ПО и автономность","New Jersey factory":"Завод в Нью-Джерси","Who we are":"Кто мы","Leadership and people":"Руководство и команда","Where we operate":"Где мы работаем","Company updates":"Новости компании"},
        ja: {"UAV · DR Series":"UAV · DRシリーズ","UGV · DU Series":"UGV · DUシリーズ",Products:"製品","All platforms":"すべての製品",Technology:"テクノロジー","OMAC & DDOP":"OMAC と DDOP","Manufacturing Center":"製造センター",Company:"会社情報",About:"Dromni について","Our Team":"チーム",Markets:"市場",News:"ニュース",Contact:"お問い合わせ",Home:"ホーム","Heavy-lift UAV":"大型UAV","Transport UAV":"輸送UAV","Agricultural UAV":"農業UAV","Firefighting UAV":"消防UAV","Multi-function UAV":"多機能UAV","Spraying UGV":"散布UGV","Autonomous UGV":"自律走行UGV","Software and autonomy":"ソフトウェアと自律制御","New Jersey factory":"ニュージャージー工場","Who we are":"私たちについて","Leadership and people":"経営陣とメンバー","Where we operate":"展開地域","Company updates":"お知らせ"},
        id: {"UAV · DR Series":"UAV · Seri DR","UGV · DU Series":"UGV · Seri DU",Products:"Produk","All platforms":"Semua platform",Technology:"Teknologi","OMAC & DDOP":"OMAC & DDOP","Manufacturing Center":"Pusat Manufaktur",Company:"Perusahaan",About:"Tentang Dromni","Our Team":"Tim kami",Markets:"Pasar",News:"Berita",Contact:"Kontak",Home:"Beranda","Heavy-lift UAV":"UAV angkut berat","Transport UAV":"UAV transportasi","Agricultural UAV":"UAV pertanian","Firefighting UAV":"UAV pemadam kebakaran","Multi-function UAV":"UAV multifungsi","Spraying UGV":"UGV penyemprot","Autonomous UGV":"UGV otonom","Software and autonomy":"Perangkat lunak dan otonomi","New Jersey factory":"Pabrik New Jersey","Who we are":"Siapa kami","Leadership and people":"Pimpinan dan tim","Where we operate":"Wilayah operasi","Company updates":"Kabar perusahaan"},
        "zh-hant": {"UAV · DR Series":"無人機 · DR 系列","UGV · DU Series":"無人車 · DU 系列",Products:"產品",'All platforms':"所有產品平台",Technology:"技術","OMAC & DDOP":"OMAC 與 DDOP","Manufacturing Center":"製造中心",Company:"公司",About:"關於 Dromni","Our Team":"團隊",Markets:"市場",News:"新聞",Contact:"聯絡我們",Home:"首頁","Heavy-lift UAV":"重載無人機","Transport UAV":"運輸無人機","Agricultural UAV":"農業無人機","Firefighting UAV":"消防無人機","Multi-function UAV":"多功能無人機","Spraying UGV":"噴灑無人車","Autonomous UGV":"自主無人車","Software and autonomy":"軟體與自主系統","New Jersey factory":"紐澤西工廠","Who we are":"認識我們","Leadership and people":"領導團隊","Where we operate":"營運地區","Company updates":"公司動態"}
    };
    const L = (k) => (LANG === "en" ? k : ((NL[LANG] || {})[k] || k));
    const path = basePath;
    const menu = [
        { label: L("Home"), href: P + "/", match: ["/"] },
        { label: L("Products"), href: P + "/platforms/", match: ["/platforms/", "/dr800/", "/dr450/", "/dr400/", "/drf400/", "/dr240/", "/du1350/", "/du450/"], wide: true, items: [
            [L("All platforms"), "", "/platforms/", "all"],
            ["DR800", L("Heavy-lift UAV"), "/dr800/", "dr800"],
            ["DR450", L("Transport UAV"), "/dr450/", "dr450"],
            ["DR 400", L("Multi-function UAV"), "/dr400/", "dr400"],
            ["DRF400", L("Firefighting UAV"), "/drf400/", "drf400"],
            ["DR240", L("Agricultural UAV"), "/dr240/", "dr240"],
            ["DU1350", L("Autonomous UGV"), "/du1350/", "du1350"],
            ["DU450", L("Spraying UGV"), "/du450/", "du450"],
        ]},
        { label: L("Technology"), href: P + "/technology/", match: ["/technology/", "/manufacturing/"], items: [
            [L("OMAC & DDOP"), L("Software and autonomy"), "/technology/"],
            [L("Manufacturing Center"), L("New Jersey factory"), "/manufacturing/"],
        ]},
        { label: L("Company"), href: P + "/about-the-company/", match: ["/about-the-company/", "/our-team/", "/markets/", "/news/"], items: [
            [L("About"), L("Who we are"), "/about-the-company/"],
            [L("Our Team"), L("Leadership and people"), "/our-team/"],
            [L("Markets"), L("Where we operate"), "/markets/"],
            [L("News"), L("Company updates"), "/news/"],
        ]},
    ];
    const chev = '<svg class="nav-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg>';
    const navigation = menu.map((m, i) => {
        const on = m.match.some(x => x === "/" ? path === "/" : path.startsWith(x));
        const cur = on ? ' aria-current="page"' : "";
        if (!m.items) return `<li><a class="nav-link" href="${m.href}"${cur}>${m.label}</a></li>`;
        const one = ([t, d, h, key]) => {
            const here = (h.split("#")[0] === path && !h.includes("#")) ? ' aria-current="page"' : "";
            const thumb = key && key !== "all" ? `<img src="/images/2026/nav/${key}.webp" alt="" loading="lazy">` : (key === "all" ? '<span class="nav-all">⟶</span>' : "");
            return `<li><a class="sub-link${key === "all" ? " sub-all" : ""}" href="${P}${h}"${here}>${thumb}<span><b>${t}</b>${d ? `<small>${d}</small>` : ""}</span></a></li>`;
        };
        let sub;
        if (m.wide) {
            const air = m.items.filter(x => x[0].startsWith("DR")), ground = m.items.filter(x => x[0].startsWith("DU"));
            sub = one(m.items[0]) + `<li class="sub-col"><p class="sub-head">${L("UAV · DR Series")}</p><ul>${air.map(one).join("")}</ul></li><li class="sub-col"><p class="sub-head">${L("UGV · DU Series")}</p><ul>${ground.map(one).join("")}</ul></li>`;
        } else sub = m.items.map(one).join("");
        return `<li class="has-sub${m.wide ? " sub-wide" : ""}"><a class="nav-link" href="${m.href}"${cur} aria-haspopup="true" aria-expanded="false">${m.label}${chev}</a><button class="sub-toggle" type="button" aria-label="${m.label}" aria-expanded="false">${chev}</button><div class="sub-panel"><ul>${sub}</ul></div></li>`;
    }).join("") + `<li class="nav-cta-item"><a class="nav-cta" href="${P}/contact/"${path.startsWith("/contact/") ? ' aria-current="page"' : ""}>${L("Contact")}</a></li>`;

    headerTarget.innerHTML = `
        <a class="skip-link" href="#main-content">${T("Skip to main content", "Ir al contenido principal")}</a>
        <header class="site-header">
            <div class="container header-inner">
                <a class="brand" href="${P}/" aria-label="${T("Dromni home", "Inicio de Dromni")}">
                    <img src="/images/2026/dromni-logo-white.png?v=1" alt="Dromni">
                </a>
                <button class="menu-toggle" type="button" aria-label="${T("Toggle navigation", "Abrir o cerrar navegación")}" aria-expanded="false" aria-controls="site-navigation">
                    <span></span>
                </button>
                <nav class="site-nav" id="site-navigation" aria-label="Primary navigation">
                    <ul class="nav-list">${navigation}</ul>
                </nav>
                <div class="lang-menu">
                    <button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${T("Language", "Idioma")}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg><span>${LANGS.find(l => l[0] === LANG)[2]}</span></button>
                    <ul class="lang-list" role="menu">${LANGS.map(l => `<li><a role="menuitem" href="${l[0] === "en" ? "" : "/" + l[0]}${basePath}${location.hash}" lang="${l[0]}" hreflang="${l[0]}"${l[0] === LANG ? ' aria-current="true"' : ""}>${l[1]}</a></li>`).join("")}</ul>
                </div>
            </div>
        </header>
    `;
}

const footerTarget = document.querySelector("[data-site-footer]");
if (footerTarget) {
    footerTarget.innerHTML = `
        <footer class="site-footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-brand">
                        <a href="${P}/" aria-label="${T("Dromni home", "Inicio de Dromni")}">
                            <img src="/images/2026/dromni-logo-white.png?v=1" alt="Dromni">
                        </a>
                    </div>
                    <div class="footer-tagline">
                        <p>${T("Researching, developing, and manufacturing high-performance AI robotic platforms in the United States.", "Investigamos, desarrollamos y fabricamos plataformas robóticas de IA de alto rendimiento en Estados Unidos.")}</p>
                    </div>
                    <div class="footer-contact">
                        <h2>${T("Contact Information", "Información de contacto")}</h2>
                        <p><strong>William Hou</strong><br>
                            <a href="tel:+19179335655">(917) 933-5655</a><br>
                            <a href="mailto:william@dromniai.com">william@dromniai.com</a>
                        </p>
                    </div>
                </div>
                <div class="footer-bar">
                    <span>&copy; <span data-current-year></span> Dromni Intelligence Technology. ${T("All rights reserved.", "Todos los derechos reservados.")}</span>
                    <span class="footer-links"><a href="${P}/privacy/">${T("Privacy Policy", "Política de privacidad")}</a><a href="/mail" target="_blank" rel="noopener">${T("Staff Mail", "Correo del personal")}</a></span>
                </div>
                <p class="footer-legal">${LANG === "en" ? LEGAL_EN : LANG === "es" ? "Dromni, el logotipo de Dromni y los nombres de productos son marcas de Dromni Intelligence Technology. Las representaciones son ilustrativas; las especificaciones pueden cambiar sin previo aviso." : I18N[LANG].LEGAL}</p>
            </div>
        </footer>
    `;
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});

const langMenu = document.querySelector(".lang-menu");
if (langMenu) {
    const lb = langMenu.querySelector(".lang-btn");
    const close = () => { langMenu.classList.remove("open"); lb.setAttribute("aria-expanded", "false"); };
    lb.addEventListener("click", (e) => { e.stopPropagation(); const o = langMenu.classList.toggle("open"); lb.setAttribute("aria-expanded", String(o)); });
    document.addEventListener("click", (e) => { if (!langMenu.contains(e.target)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

const closeMenu = () => {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
};

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const opening = menuToggle.getAttribute("aria-expanded") !== "true";
        menuToggle.setAttribute("aria-expanded", String(opening));
        navigation.classList.toggle("is-open", opening);
        document.body.classList.toggle("menu-open", opening);
    });

    navigation.addEventListener("click", (event) => {
        const tg = event.target.closest(".sub-toggle");
        if (tg) { const li = tg.closest(".has-sub"); const o = li.classList.toggle("sub-open"); tg.setAttribute("aria-expanded", String(o)); return; }
        if (event.target.closest("a")) closeMenu();
    });
    navigation.querySelectorAll(".has-sub").forEach((li) => {
        const a = li.querySelector(".nav-link");
        li.addEventListener("mouseenter", () => a.setAttribute("aria-expanded", "true"));
        li.addEventListener("mouseleave", () => a.setAttribute("aria-expanded", "false"));
        li.addEventListener("focusout", (e) => { if (!li.contains(e.relatedTarget)) li.classList.remove("kb-open"); });
        a.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); li.classList.add("kb-open"); const f = li.querySelector(".sub-link"); if (f) f.focus(); } });
        li.addEventListener("keydown", (e) => { if (e.key === "Escape") { li.classList.remove("kb-open"); a.focus(); } });
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });
}

// Product image galleries: auto crossfade, pause on hover, dots + arrows
document.querySelectorAll("[data-gal]").forEach((gal) => {
    const imgs = [...gal.querySelectorAll("img")];
    if (imgs.length < 2) { imgs[0] && imgs[0].classList.add("on"); return; }
    let i = 0, timer = null;
    const dots = document.createElement("div");
    dots.className = "gal-dots";
    imgs.forEach((_, k) => {
        const b = document.createElement("button");
        b.type = "button"; b.setAttribute("aria-label", `${T("Show image", "Mostrar imagen")} ${k + 1}`);
        b.addEventListener("click", () => { show(k); restart(); });
        dots.appendChild(b);
    });
    const mk = (cls, label, txt, step) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = `gal-nav ${cls}`; b.setAttribute("aria-label", label); b.textContent = txt;
        b.addEventListener("click", (e) => { e.preventDefault(); show(i + step); restart(); });
        return b;
    };
    gal.append(dots, mk("prev", T("Previous image", "Imagen anterior"), "‹", -1), mk("next", T("Next image", "Imagen siguiente"), "›", 1));
    function show(n) {
        i = (n + imgs.length) % imgs.length;
        imgs.forEach((im, k) => im.classList.toggle("on", k === i));
        [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
        const nxt = imgs[(i + 1) % imgs.length]; if (nxt.loading === "lazy") nxt.loading = "eager";
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function start() { if (!reduce && !timer) timer = setInterval(() => show(i + 1), 5000 + Math.random() * 1500); }
    function stop() { clearInterval(timer); timer = null; }
    function restart() { stop(); start(); }
    gal.addEventListener("mouseenter", stop); gal.addEventListener("mouseleave", start);
    show(0);
    if ("IntersectionObserver" in window) {
        new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? start() : stop())), { threshold: 0.3 }).observe(gal);
    } else { start(); }
});

// Markets: highlight a region on the map when its card is hovered
document.querySelectorAll(".region[data-r]").forEach((card) => {
    const paths = document.querySelectorAll(`.world-map .m-${card.dataset.r}`);
    card.addEventListener("mouseenter", () => paths.forEach((p) => p.classList.add("lit")));
    card.addEventListener("mouseleave", () => paths.forEach((p) => p.classList.remove("lit")));
});

const prodBar = document.querySelector("[data-prod-bar]");
if (prodBar) {
    const hero = document.querySelector(".prod-hero");
    const cta = document.querySelector(".cta-band");
    const upd = () => {
        const past = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 600;
        const atEnd = cta ? cta.getBoundingClientRect().top < window.innerHeight : false;
        prodBar.classList.toggle("show", past && !atEnd);
    };
    window.addEventListener("scroll", upd, { passive: true }); upd();
}
