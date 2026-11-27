document.addEventListener("DOMContentLoaded", async function () {

    const tvMode = new URLSearchParams(window.location.search).get("tv") === "1";

    if (!tvMode && !window.MuralStore.isReadOnly()) {
        const sessionOk = await window.MuralStore.verifySession();
        if (!sessionOk && !window.MuralStore.isAuthenticated()) {
            window.location.href = "../Admin/Admin.html";
            return;
        }
    }

    if (tvMode) window.MuralStore.setReadOnly(true);

    const user = window.MuralStore.getUser() || "Modo visual";
    let data = await window.MuralStore.getAll();
    const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    const carouselIndex = { efemerides: 0, eventos: 0, avisos: 0 };
    const carouselCounts = { efemerides: 0, eventos: 0, avisos: 0 };
    let fotoObjectUrl = "";

    if (tvMode) document.body.classList.add("tv-mode");

    function aplicarLayoutPantalla() {
        const activo = tvMode || window.innerWidth >= 1600;
        document.documentElement.classList.toggle("no-scroll", activo);
        document.body.classList.toggle("no-scroll", activo);
        document.querySelector(".mural-shell").classList.toggle("tv-layout", activo);
    }

    aplicarLayoutPantalla();
    window.addEventListener("resize", aplicarLayoutPantalla);

    const canEdit = !tvMode && window.MuralStore.isAuthenticated() && !window.MuralStore.isReadOnly();

    document.getElementById("userEmail").textContent = canEdit ? user : "Modo lectura";
    document.getElementById("btnEditar").hidden = !canEdit;
    document.getElementById("btnLogout").hidden = !canEdit;
    document.getElementById("btnLoginMural").hidden = canEdit;

    const logoUrl = (window.MURAL_CONFIG || {}).logoUrl || "";
    if (logoUrl) {
        document.getElementById("heroLogo").classList.add("has-logo");
        document.getElementById("heroImage").src = logoUrl;
        document.getElementById("heroImage").hidden = false;
        document.getElementById("heroLogoText").hidden = true;
    }

    function actualizarFechaHora() {
        const now = new Date();
        const fecha = now.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        const hora = now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
        document.getElementById("fechaHora").textContent = fecha + " · " + hora;
    }

    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);

    document.getElementById("btnLogout").addEventListener("click", async function () {
        await window.MuralStore.logout();
        window.location.href = "../Admin/Admin.html";
    });

    function pad(value) {
        return String(value).padStart(2, "0");
    }

    function escapeHtml(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function diaDelAnio(date) {
        const start = Date.UTC(date.getFullYear(), 0, 0);
        const target = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
        return Math.round((target - start) / 86400000);
    }

    function fechaLegible(value) {
        if (!value) return "—";
        const date = new Date(value + "T12:00:00");
        return date.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
    }

    function mesLegible(value) {
        if (!value) return "Captura un MVP del mes para verlo aquí.";
        const parts = String(value).split("-");
        return MESES[Number(parts[1]) - 1] + " " + parts[0];
    }

    async function renderHighlights() {
        const dia = diaDelAnio(new Date());
        const mensaje = data.mensajes.find(function (record) {
            return Number(record.diaDelAnio) === dia;
        }) || data.mensajes[data.mensajes.length - 1];

        if (mensaje) {
            document.getElementById("mensajeDia").textContent = mensaje.mensaje || "";
            document.getElementById("mensajeFecha").textContent = "Día " + mensaje.diaDelAnio + " del año · " + fechaLegible(mensaje.fecha);
        } else {
            document.getElementById("mensajeFecha").textContent = "Captura los 365 mensajes desde el formulario.";
        }

        const now = new Date();
        const mes = now.getFullYear() + "-" + pad(now.getMonth() + 1);
        const vip = data.vip.find(function (record) {
            return record.mes === mes && record.foto;
        }) || data.vip.find(function (record) {
            return record.foto;
        }) || data.vip[data.vip.length - 1];

        const image = document.getElementById("vipImagen");

        if (fotoObjectUrl) {
            URL.revokeObjectURL(fotoObjectUrl);
            fotoObjectUrl = "";
        }

        if (!vip) {
            image.removeAttribute("src");
            image.hidden = true;
            return;
        }

        document.getElementById("vipNombre").textContent = vip.persona || "";
        document.getElementById("vipMes").textContent = mesLegible(vip.mes);

        const foto = await window.MuralStore.loadFoto(vip.foto);
        if (foto) {
            if (foto.indexOf("blob:") === 0) fotoObjectUrl = foto;
            image.src = foto;
            image.hidden = false;
        } else {
            image.removeAttribute("src");
            image.hidden = true;
        }
    }

    function renderBoard() {
        const prioridades = { Alta: 0, Media: 1, Baja: 2 };
        const vistas = {
            cumpleanos: {
                sort: function (a, b) { return String(a.fecha || "").slice(5).localeCompare(String(b.fecha || "").slice(5)); },
                view: function (record) { return { title: record.nombre, meta: [fechaLegible(record.fecha)], description: "" }; }
            },
            efemerides: {
                sort: function (a, b) { return String(b.fecha || "").localeCompare(String(a.fecha || "")); },
                view: function (record) { return { title: record.titulo, meta: [fechaLegible(record.fecha)], description: record.descripcion }; }
            },
            eventos: {
                sort: function (a, b) { return String(a.fecha || "").localeCompare(String(b.fecha || "")) || String(a.hora || "").localeCompare(String(b.hora || "")); },
                view: function (record) { return { title: record.titulo, meta: [fechaLegible(record.fecha), record.hora], description: record.descripcion }; }
            },
            avisos: {
                sort: function (a, b) { return (prioridades[a.prioridad] || 9) - (prioridades[b.prioridad] || 9); },
                view: function (record) {
                    return {
                        title: record.comunicado,
                        meta: ["Vigencia: " + fechaLegible(record.vigenciaDesde) + " al " + fechaLegible(record.vigenciaHasta), "Prioridad: " + record.prioridad],
                        description: ""
                    };
                }
            }
        };

        const mesActual = pad(new Date().getMonth() + 1);
        const porMes = { cumpleanos: true, efemerides: true };
        const esTv = document.body.classList.contains("tv-mode") || document.querySelector(".mural-shell").classList.contains("tv-layout");
        const carrusel = { efemerides: true, eventos: true, avisos: true };
        const limite = esTv
            ? { cumpleanos: 4, efemerides: 1, eventos: 1, avisos: 1 }
            : { cumpleanos: 12, efemerides: 12, eventos: 12, avisos: 12 };

        Object.keys(vistas).forEach(function (module) {
            const container = document.querySelector('[data-mural-list="' + module + '"]');
            let records = data[module].slice();

            if (porMes[module]) {
                records = records.filter(function (record) {
                    return String(record.fecha || "").slice(5, 7) === mesActual;
                });
            }

            records.sort(vistas[module].sort);

            document.getElementById("count-" + module).textContent = records.length;

            if (!records.length) {
                carouselCounts[module] = 0;
                container.classList.remove("mini-carousel");
                container.innerHTML = porMes[module]
                    ? '<p class="mini-empty">Sin registros este mes.</p>'
                    : '<p class="mini-empty">Sin registros por ahora.</p>';
                return;
            }

            const activo = carrusel[module] ? carouselIndex[module] % records.length : 0;
            carouselCounts[module] = carrusel[module] ? records.length : 0;
            container.classList.toggle("mini-carousel", Boolean(carrusel[module] && records.length > 1));

            const visibles = carrusel[module] ? records : records.slice(0, limite[module]);
            const items = visibles.map(function (record) {
                const view = vistas[module].view(record);
                const meta = view.meta.filter(Boolean).map(function (item) {
                    return "<span>" + escapeHtml(item) + "</span>";
                }).join("");

                return '<div class="mini-item">' +
                    "<strong>" + escapeHtml(view.title || "Sin título") + "</strong>" +
                    meta +
                    (view.description ? "<p>" + escapeHtml(view.description) + "</p>" : "") +
                    "</div>";
            }).join("");

            container.innerHTML = carrusel[module]
                ? '<div class="mini-track" style="transform:translateX(-' + (activo * 100) + '%)">' + items + "</div>"
                : items;

            if (carrusel[module] && records.length > 1) {
                const dots = records.map(function (item, index) {
                    return '<span class="mini-dot' + (index === activo ? " is-active" : "") + '"></span>';
                }).join("");
                container.insertAdjacentHTML("beforeend", '<div class="mini-dots">' + dots + "</div>");
            }
        });
        renderCarousel();
    }

    function renderCarousel() {
        Object.keys(carouselIndex).forEach(function (module) {
            const count = carouselCounts[module];
            const container = document.querySelector('[data-mural-list="' + module + '"]');
            if (!container || !count) return;

            const activo = carouselIndex[module] % count;
            const track = container.querySelector(".mini-track");
            if (track) track.style.transform = "translateX(-" + (activo * 100) + "%)";

            container.querySelectorAll(".mini-dot").forEach(function (dot, index) {
                dot.classList.toggle("is-active", index === activo);
            });
        });
    }

    await renderHighlights();
    renderBoard();

    const calendar = window.MuralCalendar.create(document.getElementById("calendarioMural"), { data: data });

    async function refresh() {
        try {
            data = await window.MuralStore.getAll();
            await renderHighlights();
            renderBoard();
            calendar.setData(data);
        } catch (error) {
            return;
        }
    }

    let pending = null;

    function scheduleRefresh() {
        if (pending) clearTimeout(pending);
        pending = setTimeout(function () {
            pending = null;
            refresh();
        }, 250);
    }

    const seconds = Number((window.MURAL_CONFIG || {}).refreshSeconds);
    const refreshMs = Math.max(5, Number.isFinite(seconds) ? seconds : 15) * 1000;
    const carouselSeconds = Number((window.MURAL_CONFIG || {}).carouselSeconds);
    const carouselMs = Math.max(2, Number.isFinite(carouselSeconds) ? carouselSeconds : 6) * 1000;

    setInterval(refresh, refreshMs);

    setInterval(function () {
        Object.keys(carouselIndex).forEach(function (module) {
            carouselIndex[module] += 1;
        });
        renderCarousel();
    }, carouselMs);

    const apiBase = String((window.MURAL_CONFIG || {}).apiBaseUrl || "").replace(/\/$/, "");
    if (!apiBase && typeof EventSource === "function") {
        const stream = new EventSource("/api/events");
        stream.addEventListener("changed", scheduleRefresh);
    }

});
