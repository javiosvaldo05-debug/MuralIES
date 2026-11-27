(function () {

    const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

    function escapeHtml(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function pad(value) {
        return String(value).padStart(2, "0");
    }

    function iso(year, month, day) {
        return year + "-" + pad(month + 1) + "-" + pad(day);
    }

    function dateForItem(item, year) {
        if (!item.recurrente) return item.date;
        const parts = String(item.date || "").split("-");
        return parts.length === 3 ? year + "-" + parts[1] + "-" + parts[2] : item.date;
    }

    function typeClass(tipo) {
        return "chip-" + String(tipo || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function createCalendar(container, options) {
        const settings = options || {};
        const today = new Date();
        const state = {
            year: today.getFullYear(),
            month: today.getMonth(),
            selected: null,
            data: settings.data || {}
        };

        function items() {
            return window.MuralStore.getCalendarItems(state.data);
        }

        function detailDate() {
            return state.selected || iso(today.getFullYear(), today.getMonth(), today.getDate());
        }

        function renderDetail(allItems) {
            const key = detailDate();
            const found = allItems.filter(function (item) {
                return dateForItem(item, state.year) === key;
            });
            const fecha = new Date(key + "T12:00:00");
            const titulo = state.selected
                ? fecha.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })
                : "Hoy";
            let html = '<div class="calendar-detail-head"><span class="calendar-detail-title">' + escapeHtml(titulo) + "</span>";

            if (state.selected) {
                html += '<button type="button" class="calendar-clear" data-calendar-clear>Ver hoy</button>';
            }

            html += "</div>";

            if (!found.length) {
                html += '<p class="calendar-empty">No hay registros para esta fecha.</p>';
                return html;
            }

            html += '<div class="calendar-detail-list">';
            found.forEach(function (item) {
                html += '<span class="detail-item ' + typeClass(item.tipo) + '">' + escapeHtml(item.titulo) + "</span>";
            });
            html += "</div>";
            return html;
        }

        function render() {
            const allItems = items();
            const offset = (new Date(state.year, state.month, 1).getDay() + 6) % 7;
            const total = new Date(state.year, state.month + 1, 0).getDate();
            const todayKey = iso(today.getFullYear(), today.getMonth(), today.getDate());
            let cells = "";

            for (let blank = 0; blank < offset; blank += 1) {
                cells += '<div class="calendar-cell is-empty"></div>';
            }

            for (let day = 1; day <= total; day += 1) {
                const key = iso(state.year, state.month, day);
                const found = allItems.filter(function (item) {
                    return dateForItem(item, state.year) === key;
                });
                let classes = "calendar-cell";
                if (found.length) classes += " has-items";
                if (key === todayKey) classes += " is-today";
                if (key === state.selected) classes += " is-selected";

                let chips = "";
                found.slice(0, 2).forEach(function (item) {
                    chips += '<span class="calendar-chip ' + typeClass(item.tipo) + '" title="' + escapeHtml(item.titulo) + '">' + escapeHtml(item.titulo) + "</span>";
                });

                if (found.length > 2) {
                    chips += '<span class="calendar-more">+' + (found.length - 2) + "</span>";
                }

                cells += '<button type="button" class="' + classes + '" data-date="' + key + '" aria-label="' + key + ', ' + found.length + ' registros">' +
                    '<span class="calendar-day">' + day + "</span>" +
                    '<span class="calendar-chips">' + chips + "</span>" +
                    "</button>";
            }

            container.innerHTML =
                '<div class="calendar">' +
                    '<div class="calendar-head">' +
                        '<div><p class="eyebrow">Agenda</p><h3 class="calendar-title">' + MESES[state.month] + " " + state.year + "</h3></div>" +
                        '<div class="calendar-controls">' +
                            '<button type="button" class="calendar-nav" data-calendar-prev aria-label="Mes anterior">‹</button>' +
                            '<button type="button" class="calendar-nav" data-calendar-today>Hoy</button>' +
                            '<button type="button" class="calendar-nav" data-calendar-next aria-label="Mes siguiente">›</button>' +
                        "</div>" +
                    "</div>" +
                    '<div class="calendar-grid">' +
                        DIAS.map(function (name) { return '<div class="calendar-weekday">' + name + "</div>"; }).join("") +
                        cells +
                    "</div>" +
                    '<div class="calendar-detail">' + renderDetail(allItems) + "</div>" +
                "</div>";
        }

        container.addEventListener("click", function (event) {
            const target = event.target;

            if (target.closest("[data-calendar-prev]")) {
                state.month -= 1;
                if (state.month < 0) {
                    state.month = 11;
                    state.year -= 1;
                }
                state.selected = null;
                render();
                return;
            }

            if (target.closest("[data-calendar-next]")) {
                state.month += 1;
                if (state.month > 11) {
                    state.month = 0;
                    state.year += 1;
                }
                state.selected = null;
                render();
                return;
            }

            if (target.closest("[data-calendar-today]")) {
                state.year = today.getFullYear();
                state.month = today.getMonth();
                state.selected = null;
                render();
                return;
            }

            if (target.closest("[data-calendar-clear]")) {
                state.selected = null;
                render();
                return;
            }

            const cell = target.closest("[data-date]");
            if (cell) {
                state.selected = cell.getAttribute("data-date");
                render();
                if (typeof settings.onDayClick === "function") settings.onDayClick(state.selected);
            }
        });

        render();

        return {
            setData: function (data) {
                state.data = data || {};
                render();
            }
        };
    }

    window.MuralCalendar = { create: createCalendar };

})();
