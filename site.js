const page = document.body.dataset.page || "";
const LANG = location.pathname.startsWith("/es/") || location.pathname === "/es" ? "es" : "en";
const P = LANG === "es" ? "/es" : "";
const T = (en, es) => (LANG === "es" ? es : en);
const enPath = LANG === "es" ? location.pathname.replace(/^\/es(\/|$)/, "/") : location.pathname;
const esPath = "/es" + (enPath === "/" ? "/" : enPath);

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
                <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="site-navigation">
                    <span></span>
                </button>
                <nav class="site-nav" id="site-navigation" aria-label="Primary navigation">
                    <ul class="nav-list">${navigation}</ul>
                </nav>
                <div class="lang-switch" role="group" aria-label="${T("Language", "Idioma")}">
                    <a href="${enPath}${location.hash}" lang="en" hreflang="en"${LANG === "en" ? ' aria-current="true"' : ""}>EN</a>
                    <a href="${esPath}${location.hash}" lang="es" hreflang="es"${LANG === "es" ? ' aria-current="true"' : ""}>ES</a>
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
                <p class="footer-legal">${T("Dromni, the Dromni logo and product names are trademarks of Dromni Intelligence Technology. Renderings are illustrative; specifications are subject to change without notice.", "Dromni, el logotipo de Dromni y los nombres de productos son marcas de Dromni Intelligence Technology. Las representaciones son ilustrativas; las especificaciones pueden cambiar sin previo aviso.")}</p>
            </div>
        </footer>
    `;
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});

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
