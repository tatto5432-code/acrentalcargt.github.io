(function () {
    "use strict";

    const WHATSAPP = "50230156804";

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
        menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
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

    const reviews = Array.isArray(window.REVIEWS) ? window.REVIEWS : [];
    const reviewsSection = document.getElementById("resenas");
    const reviewsLink = document.getElementById("resenasLink");
    const reviewsGrid = document.getElementById("reviewsGrid");

    const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
        "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    function starsText(n) {
        return "★".repeat(n) + "☆".repeat(5 - n);
    }

    // "2026-11-15" -> "Noviembre 2026" (sin usar Date para evitar desfases de zona horaria)
    function mesAnio(fecha) {
        const m = /^(\d{4})-(\d{2})/.exec(String(fecha || ""));
        if (!m) return fecha ? String(fecha) : "";
        const mes = MESES[Number(m[2]) - 1];
        return mes ? mes.charAt(0).toUpperCase() + mes.slice(1) + " " + m[1] : "";
    }

    if (reviews.length) {

        const clean = reviews.map(r => ({
            nombre: String(r.nombre || "Cliente").trim(),
            fecha: r.fecha,
            vehiculo: r.vehiculo ? String(r.vehiculo).trim() : "",
            texto: r.texto ? String(r.texto).trim() : "",
            estrellas: Math.max(1, Math.min(5, Math.round(Number(r.estrellas) || 5)))
        }));

        // Las más recientes primero
        clean.sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || "")));

        // Resumen: promedio y total
        const avg = clean.reduce((s, r) => s + r.estrellas, 0) / clean.length;
        const avgTxt = avg.toFixed(1).replace(".0", "");
        const summary = document.getElementById("reviewsSummary");
        const score = el("div", "summary-score", avgTxt);
        const summaryStars = el("div", "summary-stars", starsText(Math.round(avg)));
        summaryStars.setAttribute("role", "img");
        summaryStars.setAttribute("aria-label", avgTxt + " de 5 estrellas en promedio");
        const count = el("div", "summary-count",
            "Basado en " + clean.length + (clean.length === 1 ? " reseña" : " reseñas") + " de clientes");
        const summaryText = el("div", "summary-text");
        summaryText.append(summaryStars, count);
        summary.append(score, summaryText);

        clean.forEach(r => {
            const card = el("article", "review-card fade");

            const head = el("div", "review-head");
            head.append(el("span", "review-avatar", r.nombre.charAt(0).toUpperCase()));
            const who = el("div", "review-who");
            who.append(el("div", "review-author", r.nombre));
            const cuando = mesAnio(r.fecha);
            if (cuando) who.append(el("div", "review-date", cuando));
            head.append(who);

            const starsEl = el("div", "review-stars", starsText(r.estrellas));
            starsEl.setAttribute("role", "img");
            starsEl.setAttribute("aria-label", r.estrellas + " de 5 estrellas");

            card.append(head, starsEl);

            if (r.texto) card.append(el("p", "review-text", "“" + r.texto + "”"));

            if (r.vehiculo) {
                const veh = el("div", "review-vehicle");
                veh.append(el("span", null, "Rentó: "), el("strong", null, r.vehiculo));
                card.append(veh);
            }

            reviewsGrid.appendChild(card);
        });

        // Mostrar solo las primeras y un botón para ver el resto
        const VISIBLES = 6;
        const extras = [...reviewsGrid.children].slice(VISIBLES);

        if (extras.length) {
            extras.forEach(card => { card.hidden = true; });

            const more = el("button", "btn btn-secondary reviews-more",
                "Ver " + extras.length + " reseñas más");
            more.type = "button";
            more.setAttribute("aria-controls", "reviewsGrid");
            more.addEventListener("click", () => {
                extras.forEach(card => { card.hidden = false; });
                more.remove();
                extras[0].setAttribute("tabindex", "-1");
                extras[0].focus({ preventScroll: true });
            });

            const wrap = el("div", "reviews-more-wrap");
            wrap.append(more);
            reviewsGrid.after(wrap);
        }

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

    document.querySelectorAll(".fade").forEach(el => observer.observe(el));

    /* FORMULARIO DE COTIZACIÓN */

    const form = document.getElementById("bookingForm");
    const inicioEl = document.getElementById("fechaInicio");
    const finEl = document.getElementById("fechaFin");
    const errorEl = document.getElementById("formError");

    function toISO(d) {
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return d.getFullYear() + "-" + m + "-" + day;
    }

    // Las fechas "YYYY-MM-DD" se leen como fecha local para evitar el desfase de un día por zona horaria.
    function formatFecha(iso) {
        const [y, m, d] = iso.split("-");
        return d + "/" + m + "/" + y;
    }

    const today = toISO(new Date());
    inicioEl.min = today;
    finEl.min = today;

    inicioEl.addEventListener("change", () => {
        finEl.min = inicioEl.value || today;
        if (finEl.value && finEl.value < finEl.min) finEl.value = "";
    });

    function showError(msg) {
        errorEl.textContent = msg;
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        showError("");

        const nombre = document.getElementById("nombre").value.trim();
        const inicio = inicioEl.value;
        const fin = finEl.value;
        const tipo = document.getElementById("tipoVehiculo").value;

        if (!nombre || !inicio || !fin || !tipo) {
            showError("Por favor completa todos los campos.");
            return;
        }

        if (inicio < today) {
            showError("La fecha de inicio no puede ser anterior a hoy.");
            return;
        }

        if (fin < inicio) {
            showError("La fecha final no puede ser anterior a la fecha de inicio.");
            return;
        }

        const mensaje = encodeURIComponent(
            "Hola, mi nombre es " + nombre + ". Deseo cotizar un vehículo tipo " + tipo +
            " desde " + formatFecha(inicio) + " hasta " + formatFecha(fin) + "."
        );

        const win = window.open(
            "https://wa.me/" + WHATSAPP + "?text=" + mensaje,
            "_blank",
            "noopener,noreferrer"
        );

        if (!win) {
            window.location.href = "https://wa.me/" + WHATSAPP + "?text=" + mensaje;
        }
    });

})();
