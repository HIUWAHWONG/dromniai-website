const page = document.body.dataset.page || "";

const headerTarget = document.querySelector("[data-site-header]");
if (headerTarget) {
    const links = [
        ["home", "/", "Home"],
        ["about", "/about-the-company/", "About"],
        ["platforms", "/platforms/", "Platforms"],
        ["technology", "/technology/", "Technology"],
        ["markets", "/markets/", "Markets"],
        ["manufacturing", "/manufacturing/", "Manufacturing"],
        ["team", "/our-team/", "Our Team"],
        ["contact", "/#contact", "Contact"],
    ];

    const navigation = links
        .map(([key, href, label]) => {
            const current = key === page ? ' aria-current="page"' : "";
            return `<li><a class="nav-link" href="${href}"${current}>${label}</a></li>`;
        })
        .join("");

    headerTarget.innerHTML = `
        <a class="skip-link" href="#main-content">Skip to main content</a>
        <header class="site-header">
            <div class="container header-inner">
                <a class="brand" href="/" aria-label="Dromni home">
                    <img src="/images/2026/dromni-logo-white.png?v=1" alt="Dromni">
                </a>
                <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="site-navigation">
                    <span></span>
                </button>
                <nav class="site-nav" id="site-navigation" aria-label="Primary navigation">
                    <ul class="nav-list">${navigation}</ul>
                </nav>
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
                        <a href="/" aria-label="Dromni home">
                            <img src="/images/2026/dromni-logo-white.png?v=1" alt="Dromni">
                        </a>
                    </div>
                    <div class="footer-tagline">
                        <p>Researching, developing, and manufacturing high-performance AI robotic platforms in the United States.</p>
                    </div>
                    <div class="footer-contact">
                        <h2>Contact Information</h2>
                        <p><strong>William Hou</strong><br>
                            <a href="tel:+19179335655">(917) 933-5655</a><br>
                            <a href="mailto:william@dromniai.com">william@dromniai.com</a>
                        </p>
                    </div>
                </div>
                <div class="footer-bar">
                    <span>&copy; <span data-current-year></span> dromniai.com</span>
                    <span class="footer-links"><a href="/privacy/">Privacy Policy</a><a href="/mail" target="_blank" rel="noopener">Staff Mail</a></span>
                </div>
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
        b.type = "button"; b.setAttribute("aria-label", `Show image ${k + 1}`);
        b.addEventListener("click", () => { show(k); restart(); });
        dots.appendChild(b);
    });
    const mk = (cls, label, txt, step) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = `gal-nav ${cls}`; b.setAttribute("aria-label", label); b.textContent = txt;
        b.addEventListener("click", (e) => { e.preventDefault(); show(i + step); restart(); });
        return b;
    };
    gal.append(dots, mk("prev", "Previous image", "‹", -1), mk("next", "Next image", "›", 1));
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
