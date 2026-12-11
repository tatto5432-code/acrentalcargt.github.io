(function () {
    "use strict";

    const WHATSAPP = "50230156804";

    /*
     * PRECIOS DEL COTIZADOR (quetzales por día, "desde")
     * Si cambias un precio, cámbialo también en index.html (secciones de vehículos).
     * La llave es el value de cada opción de "Tipo de vehículo".
     */
    const PRECIOS = {
        "Sedán": 350,
        "Pickup": 550,
        "Van o microbús": 700
    };

    const i18n = window.I18N;
    const t = i18n.t;

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    /* NAVBAR: efecto al hacer scroll */

    const nav = document.getElementById("navbar");
    const menuBtn = document.getElementById("menuBtn");

    function onScroll() {
        nav.classList.toggle("scrolled", window.scrollY > 50);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* NAVBAR: menú móvil */

    function setMenu(open) {
        nav.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
    }

    menuBtn.addEventListener("click", () => {
        setMenu(!nav.classList.contains("open"));
    });

    document.querySelectorAll("#menu a").forEach(link => {
        link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") setMenu(false);
    });

    /* RESEÑAS (datos en js/reviews.js) */

    const reviews = (Array.isArray(window.REVIEWS) ? window.REVIEWS : []).map(r => ({
        nombre: String(r.nombre || "Cliente").trim(),
        fecha: r.fecha,
        vehiculo: r.vehiculo ? String(r.vehiculo).trim() : "",
        texto: r.texto ? String(r.texto).trim() : "",
        estrellas: Math.max(1, Math.min(5, Math.round(Number(r.estrellas) || 5)))
    }));

    // Las más recientes primero
    reviews.sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || "")));

    const reviewsSection = document.getElementById("resenas");
    const reviewsLink = document.getElementById("resenasLink");
    const reviewsGrid = document.getElementById("reviewsGrid");
    const reviewsSummary = document.getElementById("reviewsSummary");
    const VISIBLES = 6;
    let reviewsExpanded = false;

    function starsText(n) {
        return "★".repeat(n) + "☆".repeat(5 - n);
    }

    // "2026-11-15" -> "Noviembre 2026" (sin usar Date para evitar desfases de zona horaria)
    function mesAnio(fecha) {
        const m = /^(\d{4})-(\d{2})/.exec(String(fecha || ""));
        if (!m) return fecha ? String(fecha) : "";
        const mes = t("months")[Number(m[2]) - 1];
        return mes ? mes.charAt(0).toUpperCase() + mes.slice(1) + " " + m[1] : "";
    }

    function renderReviews() {
        reviewsSummary.textContent = "";
        reviewsGrid.textContent = "";
        const oldMore = document.querySelector(".reviews-more-wrap");
        if (oldMore) oldMore.remove();

        // Resumen: promedio y total
        const avg = reviews.reduce((s, r) => s + r.estrellas, 0) / reviews.length;
        const avgTxt = avg.toFixed(1).replace(".0", "");
        const summaryStars = el("div", "summary-stars", starsText(Math.round(avg)));
        summaryStars.setAttribute("role", "img");
        summaryStars.setAttribute("aria-label", t("reviewsAvgLabel", { avg: avgTxt }));
        const count = el("div", "summary-count", reviews.length === 1
            ? t("reviewsBasedOnOne")
            : t("reviewsBasedOn", { n: reviews.length }));
        const summaryText = el("div", "summary-text");
        summaryText.append(summaryStars, count);
        if (t("reviewsOriginal")) summaryText.append(el("div", "summary-note", t("reviewsOriginal")));
        reviewsSummary.append(el("div", "summary-score", avgTxt), summaryText);

        reviews.forEach((r, i) => {
            const card = el("article", "review-card fade visible");
            if (i >= VISIBLES && !reviewsExpanded) card.hidden = true;

            const head = el("div", "review-head");
            head.append(el("span", "review-avatar", r.nombre.charAt(0).toUpperCase()));
            const who = el("div", "review-who");
            who.append(el("div", "review-author", r.nombre));
            const cuando = mesAnio(r.fecha);
            if (cuando) who.append(el("div", "review-date", cuando));
            head.append(who);

            const starsEl = el("div", "review-stars", starsText(r.estrellas));
            starsEl.setAttribute("role", "img");
            starsEl.setAttribute("aria-label", t("reviewStarsLabel", { n: r.estrellas }));

            card.append(head, starsEl);

            if (r.texto) {
                const p = el("p", "review-text", "“" + r.texto + "”");
                p.lang = "es";
                card.append(p);
            }

            if (r.vehiculo) {
                const veh = el("div", "review-vehicle");
                veh.append(el("span", null, t("reviewRented")), el("strong", null, r.vehiculo));
                card.append(veh);
            }

            reviewsGrid.appendChild(card);
        });

        // Botón para ver el resto
        const extras = [...reviewsGrid.children].filter(c => c.hidden);
        if (extras.length) {
            const more = el("button", "btn btn-secondary reviews-more", t("reviewsMore", { n: extras.length }));
            more.type = "button";
            more.setAttribute("aria-controls", "reviewsGrid");
            more.addEventListener("click", () => {
                reviewsExpanded = true;
                extras.forEach(card => { card.hidden = false; });
                wrap.remove();
                extras[0].setAttribute("tabindex", "-1");
                extras[0].focus({ preventScroll: true });
            });

            const wrap = el("div", "reviews-more-wrap");
            wrap.setAttribute("data-i18n-skip", "");
            wrap.append(more);
            reviewsGrid.after(wrap);
        }
    }

    if (reviews.length) {
        renderReviews();
        i18n.onChange(renderReviews);
    } else {
        reviewsSection.hidden = true;
        reviewsLink.hidden = true;
    }

    /* ANIMACIONES AL HACER SCROLL */

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".fade:not(.visible)").forEach(node => observer.observe(node));

    /* FORMULARIO Y COTIZADOR */

    const form = document.getElementById("bookingForm");
    const nombreEl = document.getElementById("nombre");
    const inicioEl = document.getElementById("fechaInicio");
    const finEl = document.getElementById("fechaFin");
    const tipoEl = document.getElementById("tipoVehiculo");
    const errorEl = document.getElementById("formError");
    const quoteEl = document.getElementById("quoteBox");

    function toISO(d) {
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return d.getFullYear() + "-" + m + "-" + day;
    }

    // Fechas "AAAA-MM-DD" -> texto, sin usar la zona horaria (evita desfases de un día)
    function formatFecha(iso) {
        const [y, m, d] = iso.split("-");
        if (i18n.lang === "en") {
            return t("months")[Number(m) - 1].slice(0, 3) + " " + Number(d) + ", " + y;
        }
        return d + "/" + m + "/" + y;
    }

    // Días de renta: diferencia entre fechas; el mismo día cuenta como 1
    function contarDias(inicio, fin) {
        const a = inicio.split("-").map(Number);
        const b = fin.split("-").map(Number);
        const diff = Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
        return Math.max(1, diff);
    }

    function quetzales(n) {
        return "Q" + n.toLocaleString("en-US");
    }

    function textoDias(n) {
        return n + " " + (n === 1 ? t("day") : t("days"));
    }

    function tipoTexto() {
        const opt = tipoEl.options[tipoEl.selectedIndex];
        return opt ? opt.text.trim() : tipoEl.value;
    }

    const today = toISO(new Date());
    inicioEl.min = today;
    finEl.min = today;

    // Devuelve el estimado o null si faltan datos
    function estimado() {
        const inicio = inicioEl.value;
        const fin = finEl.value;
        const precio = PRECIOS[tipoEl.value];
        if (!inicio || !fin || !precio || fin < inicio || inicio < today) return null;
        const dias = contarDias(inicio, fin);
        return { dias, precio, total: dias * precio };
    }

    function renderQuote() {
        const q = estimado();
        quoteEl.textContent = "";
        if (!q) {
            quoteEl.hidden = true;
            return;
        }

        const head = el("div", "quote-head");
        head.append(el("span", "quote-title", t("quoteTitle")),
            el("span", "quote-days", textoDias(q.dias) + " · " + tipoTexto()));

        const amount = el("div", "quote-amount");
        amount.append(el("small", null, t("from")), document.createTextNode(quetzales(q.total)));

        const calc = el("div", "quote-calc", quetzales(q.precio) + " × " + textoDias(q.dias));
        const note = el("p", "quote-note", t("quoteNote"));

        quoteEl.append(head, amount, calc, note);
        quoteEl.hidden = false;
    }

    inicioEl.addEventListener("change", () => {
        finEl.min = inicioEl.value || today;
        if (finEl.value && finEl.value < finEl.min) finEl.value = "";
        renderQuote();
    });
    finEl.addEventListener("change", renderQuote);
    tipoEl.addEventListener("change", renderQuote);

    i18n.onChange(() => {
        errorEl.textContent = "";
        renderQuote();
        setMenu(nav.classList.contains("open"));
    });

    form.addEventListener("submit", e => {
        e.preventDefault();
        errorEl.textContent = "";

        const nombre = nombreEl.value.trim();
        const inicio = inicioEl.value;
        const fin = finEl.value;

        if (!nombre || !inicio || !fin || !tipoEl.value) {
            errorEl.textContent = t("errRequired");
            return;
        }

        if (inicio < today) {
            errorEl.textContent = t("errPast");
            return;
        }

        if (fin < inicio) {
            errorEl.textContent = t("errOrder");
            return;
        }

        const q = estimado();
        const mensaje = t("msgForm", {
            nombre: nombre,
            tipo: tipoTexto(),
            inicio: formatFecha(inicio),
            fin: formatFecha(fin),
            dias: textoDias(q.dias),
            total: quetzales(q.total)
        });

        const url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje);

        // Sin "noopener" en window.open: con esa opción siempre devuelve null y no se puede
        // saber si el navegador bloqueó la ventana. Se corta el vínculo con opener a mano.
        const win = window.open(url, "_blank");
        if (win) {
            win.opener = null;
        } else {
            window.location.href = url;
        }
    });

    /* IDIOMA: aplicar al final, cuando ya existe todo el contenido */

    i18n.init();
    setMenu(false);

})();
