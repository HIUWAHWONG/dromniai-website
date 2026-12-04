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
    const links = [
        ["home", P + "/", T("Home", "Inicio")],
        ["about", P + "/about-the-company/", T("About", "Empresa")],
        ["platforms", P + "/platforms/", T("Platforms", "Plataformas")],
        ["technology", P + "/technology/", T("Technology", "Tecnología")],
        ["markets", P + "/markets/", T("Markets", "Mercados")],
        ["manufacturing", P + "/manufacturing/", T("Manufacturing", "Fabricación")],
        ["team", P + "/our-team/", T("Our Team", "Equipo")],
        ["news", P + "/news/", T("News", "Noticias")],
        ["contact", P + "/contact/", T("Contact", "Contacto")],
    ];

    const navigation = links
        .map(([key, href, label]) => {
            const current = key === page ? ' aria-current="page"' : "";
            return `<li><a class="nav-link" href="${href}"${current}>${label}</a></li>`;
        })
        .join("");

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
        if (event.target.closest("a")) closeMenu();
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
