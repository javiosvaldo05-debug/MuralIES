(function () {

    let initialized = false;

    async function initFormularios() {

    if (!window.MuralStore.isAuthenticated()) {
        window.location.href = "../Admin/Admin.html";
        return;
    }

    if (initialized) return;
    initialized = true;

    const user = window.MuralStore.getUser() || "admin";

    const REFERENCE_YEAR = new Date().getFullYear();
    const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    const LABELS = {
        cumpleanos: "Guardar cumpleaños",
        efemerides: "Guardar efeméride",
        eventos: "Guardar evento",
        avisos: "Guardar aviso",
        vip: "Guardar MVP",
        mensajes: "Guardar mensaje",
        reuniones: "Guardar reunión"
    };

    const RENDERERS = {
        cumpleanos: function (record) {
            return { title: record.nombre || "Sin nombre", meta: [fechaLegible(record.fecha)], description: "" };
        },
        efemerides: function (record) {
            return { title: record.titulo || "Sin título", meta: [fechaLegible(record.fecha)], description: record.descripcion || "" };
        },
        eventos: function (record) {
            return { title: record.titulo || "Sin título", meta: [fechaLegible(record.fecha), record.hora], description: record.descripcion || "" };
        },
        avisos: function (record) {
            return {
                title: record.comunicado || "Sin comunicado",
                meta: ["Vigencia: " + fechaLegible(record.vigenciaDesde) + " al " + fechaLegible(record.vigenciaHasta), "Prioridad: " + (record.prioridad || "Media")],
                description: ""
            };
        },
        vip: function (record) {
            return {
                title: record.persona || "Sin persona",
                meta: [mesLegible(record.mes)],
                description: "",
                image: record.foto || ""
            };
        },
        mensajes: function (record) {
            return {
                title: "Día " + record.diaDelAnio + " · " + fechaLegible(record.fecha),
                meta: [],
                description: record.mensaje || ""
            };
        },
        reuniones: function (record) {
            return { title: record.titulo || "Sin título", meta: [fechaLegible(record.fecha), record.hora], description: record.descripcion || "" };
        }
    };

    let data = null;
    const editing = {};
    const defaults = {};
    const forms = Array.from(document.querySelectorAll("[data-form]"));
    const fechaMensaje = document.getElementById("menFecha");
    if (fechaMensaje) {
        fechaMensaje.min = REFERENCE_YEAR + "-01-01";
        fechaMensaje.max = REFERENCE_YEAR + "-12-31";
    }

    document.getElementById("userEmail").textContent = user;
    document.getElementById("btnLogout").addEventListener("click", async function () {
        await window.MuralStore.logout();
        window.location.href = "../Admin/Admin.html";
    });

    document.getElementById("btnVerMural").addEventListener("click", function () {
        window.MuralStore.setReadOnly(false);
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

    function fechaLegible(value) {
        if (!value) return "—";
        const date = new Date(value + "T12:00:00");
        return date.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
    }

    function mesLegible(value) {
        if (!value) return "—";
        const parts = String(value).split("-");
        return MESES[Number(parts[1]) - 1] + " " + parts[0];
    }

    function diaDelAnio(fecha) {
        const parts = String(fecha || "").split("-");
        if (parts.length !== 3) return 0;
        const start = Date.UTC(REFERENCE_YEAR, 0, 0);
        const target = Date.UTC(REFERENCE_YEAR, Number(parts[1]) - 1, Number(parts[2]));
        return Math.round((target - start) / 86400000);
    }

    function fechaDesdeDia(dia) {
        const date = new Date(Date.UTC(REFERENCE_YEAR, 0, dia));
        return REFERENCE_YEAR + "-" + pad(date.getUTCMonth() + 1) + "-" + pad(date.getUTCDate());
    }

    forms.forEach(function (form) {
        const module = form.dataset.form;
        defaults[module] = {};

        Array.from(form.elements).forEach(function (element) {
            if (element.name && element.type !== "file") {
                defaults[module][element.name] = element.value;
            }
        });
    });

    function resetForm(module, form) {
        Array.from(form.elements).forEach(function (element) {
            if (element.name && element.type !== "file") {
                element.value = defaults[module][element.name] || "";
            }
        });

        if (module === "vip") {
            document.getElementById("vipFotoFile").value = "";
            document.getElementById("vipPreview").hidden = true;
            document.getElementById("vipPreview").src = "";
        }

        if (module === "mensajes") {
            Array.from(document.querySelectorAll(".day-chip")).forEach(function (chip) {
                chip.classList.remove("is-active");
            });
        }

        editing[module] = null;
        form.querySelector('button[type="submit"]').textContent = LABELS[module];
    }

    async function fillForm(module, record) {
        const form = document.querySelector('[data-form="' + module + '"]');

        Object.keys(record).forEach(function (key) {
            const field = form.elements[key];
            if (field && field.type !== "file") field.value = record[key] || "";
        });

        if (module === "vip") {
            const select = document.getElementById("vipPersona");
            const match = data.cumpleanos.find(function (item) {
                return item.id && String(item.id) === String(record.colaboradorId);
            }) || data.cumpleanos.find(function (item) {
                return item.nombre === record.persona;
            });
            select.value = match ? match.id : "";
            document.getElementById("vipColaboradorId").value = match ? match.id : "";
            document.getElementById("vipFechaNacimiento").value = match ? match.fecha : "";

            const preview = document.getElementById("vipPreview");
            preview.src = await window.MuralStore.loadFoto(record.foto || "");
            preview.hidden = !record.foto;
        }

        if (module === "mensajes") {
            Array.from(document.querySelectorAll(".day-chip")).forEach(function (chip) {
                chip.classList.toggle("is-active", Number(chip.dataset.dia) === Number(record.diaDelAnio));
            });
        }

        editing[module] = record.id;
        form.querySelector('button[type="submit"]').textContent = "Actualizar registro";
        form.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    async function renderList(module, records) {
        const container = document.querySelector('[data-list="' + module + '"]');

        if (!records.length) {
            const title = module === "mensajes" ? "Sin mensajes personalizados" : "Sin registros todavía";
            const copy = module === "mensajes"
                ? "Los 365 mensajes ya están listos. Edita un día para personalizarlo."
                : "Los datos que guardes aparecerán aquí y en el mural.";
            container.innerHTML = '<div class="empty-state"><strong>' + title + "</strong><p>" + copy + "</p></div>";
            return;
        }

        container.innerHTML = records.map(function (record) {
            const view = RENDERERS[module](record);
            const meta = view.meta.filter(Boolean).map(function (item) {
                return "<span>" + escapeHtml(item) + "</span>";
            }).join("");

            const image = view.image
                ? '<img class="record-image" data-foto="' + escapeHtml(view.image) + '" alt="">'
                : "";

            return '<article class="record">' +
                image +
                '<div class="record-main">' +
                    '<h4 class="record-title">' + escapeHtml(view.title) + "</h4>" +
                    (meta ? '<div class="record-meta">' + meta + "</div>" : "") +
                    (view.description ? '<p class="record-description">' + escapeHtml(view.description) + "</p>" : "") +
                "</div>" +
                '<div class="record-actions">' +
                    '<button type="button" class="icon-btn" data-action="edit" data-id="' + escapeHtml(record.id) + '">Editar</button>' +
                    '<button type="button" class="icon-btn is-danger" data-action="delete" data-id="' + escapeHtml(record.id) + '">Eliminar</button>' +
                "</div>" +
            "</article>";
        }).join("");

        await Promise.all(Array.from(container.querySelectorAll("[data-foto]")).map(async function (image) {
            image.src = await window.MuralStore.loadFoto(image.dataset.foto);
        }));
    }

    function renderDayGrid() {
        const grid = document.getElementById("diaGrid");
        const saved = new Set(data.mensajes.map(function (record) {
            return Number(record.diaDelAnio);
        }));
        const custom = new Set(data.mensajes.filter(function (record) {
            return !record.predeterminado;
        }).map(function (record) {
            return Number(record.diaDelAnio);
        }));
        let html = "";

        MESES.forEach(function (name, month) {
            const days = new Date(REFERENCE_YEAR, month + 1, 0).getDate();
            html += '<div class="day-month">' + name + "</div>";

            for (let day = 1; day <= days; day += 1) {
                const fecha = REFERENCE_YEAR + "-" + pad(month + 1) + "-" + pad(day);
                const dia = diaDelAnio(fecha);
                let classes = "day-chip";
                if (saved.has(dia)) classes += custom.has(dia) ? " is-saved" : " is-default";
                html += '<button type="button" class="' + classes + '" data-dia="' + dia + '" data-fecha="' + fecha + '">' + day + "</button>";
            }
        });

        grid.innerHTML = html;
        document.getElementById("mensajeProgreso").textContent = custom.size
            ? "365 mensajes · " + custom.size + " personalizados"
            : "365 mensajes listos";
    }

    function renderVipOptions() {
        const select = document.getElementById("vipPersona");
        const current = select.value;
        const colaboradores = data.cumpleanos.slice().sort(function (a, b) {
            return String(a.nombre || "").localeCompare(String(b.nombre || ""), "es");
        });

        select.innerHTML = '<option value="">Selecciona un colaborador</option>' + colaboradores.map(function (record) {
            return '<option value="' + escapeHtml(record.id) + '">' + escapeHtml(record.nombre) + "</option>";
        }).join("");

        if (current && colaboradores.some(function (record) { return String(record.id) === String(current); })) {
            select.value = current;
        }
    }

    async function renderAll() {
        data = await window.MuralStore.getAll();

        renderVipOptions();

        document.querySelectorAll("[data-count]").forEach(function (element) {
            const module = element.dataset.count;
            const count = data[module].length;
            element.textContent = count + (count === 1 ? " registro" : " registros");
        });

        for (const module of Object.keys(RENDERERS)) {
            const records = module === "mensajes"
                ? data.mensajes.filter(function (record) { return !record.predeterminado; })
                : data[module];
            await renderList(module, records);
        }

        renderDayGrid();
    }

    document.querySelectorAll(".module-link").forEach(function (button) {
        button.addEventListener("click", function () {
            const target = button.dataset.target;

            document.querySelectorAll(".module-link").forEach(function (link) {
                link.classList.toggle("is-active", link === button);
            });

            document.querySelectorAll(".panel").forEach(function (panel) {
                panel.hidden = panel.id !== "panel-" + target;
            });
        });
    });

    forms.forEach(function (form) {
        const module = form.dataset.form;
        let submitting = false;

        form.addEventListener("submit", async function (event) {
            event.preventDefault();

            if (submitting) return;
            submitting = true;

            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) submitButton.disabled = true;

            try {
                const record = {};
                new FormData(form).forEach(function (value, key) {
                    record[key] = typeof value === "string" ? value.trim() : "";
                });

                if (editing[module]) record.id = editing[module];

                if (module === "vip") {
                    const colaborador = data.cumpleanos.find(function (item) {
                        return item.id && String(item.id) === String(record.persona);
                    });

                    if (!colaborador) {
                        window.alert("Selecciona un colaborador registrado en cumpleaños.");
                        return;
                    }

                    record.colaboradorId = colaborador.id;
                    record.id = colaborador.id;
                    record.persona = colaborador.nombre;
                    record.fechaNacimiento = colaborador.fecha;
                }

                if (module === "mensajes") {
                    record.diaDelAnio = diaDelAnio(record.fecha);

                    if (!record.diaDelAnio) {
                        window.alert("Selecciona una fecha válida.");
                        return;
                    }

                    const existing = data.mensajes.find(function (item) {
                        return Number(item.diaDelAnio) === record.diaDelAnio && String(item.id) !== String(record.id);
                    });

                    if (existing) record.id = existing.id;
                }

                await window.MuralStore.save(module, record);
                resetForm(module, form);
                await renderAll();
            } catch (error) {
                window.alert("No se pudo guardar en el servidor: " + error.message);
            } finally {
                submitting = false;
                if (submitButton) submitButton.disabled = false;
            }
        });

        form.addEventListener("reset", function (event) {
            event.preventDefault();
            resetForm(module, form);
        });
    });

    document.getElementById("vipFotoFile").addEventListener("change", function (event) {
        const file = event.target.files[0];

        if (!file) return;

        if (file.size > 2 * 1024 * 1024) {
            window.alert("La imagen debe pesar menos de 2 MB.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = function () {
            document.getElementById("vipFoto").value = reader.result;
            const preview = document.getElementById("vipPreview");
            preview.src = reader.result;
            preview.hidden = false;
        };
        reader.readAsDataURL(file);
    });

    document.getElementById("diaGrid").addEventListener("click", function (event) {
        const chip = event.target.closest("[data-dia]");
        if (!chip) return;

        const dia = Number(chip.dataset.dia);
        const form = document.querySelector('[data-form="mensajes"]');
        const existing = data.mensajes.find(function (record) {
            return Number(record.diaDelAnio) === dia;
        });

        form.elements.fecha.value = chip.dataset.fecha;
        form.elements.mensaje.value = existing ? existing.mensaje : "";

        Array.from(document.querySelectorAll(".day-chip")).forEach(function (item) {
            item.classList.toggle("is-active", item === chip);
        });

        editing.mensajes = existing ? existing.id : null;
        form.querySelector('button[type="submit"]').textContent = existing ? "Actualizar mensaje" : LABELS.mensajes;
        form.elements.mensaje.focus();
    });

    document.querySelectorAll("[data-list]").forEach(function (container) {
        const module = container.dataset.list;

        container.addEventListener("click", async function (event) {
            const button = event.target.closest("button[data-action]");
            if (!button) return;

            const id = button.dataset.id;
            const record = data[module].find(function (item) {
                return String(item.id) === String(id);
            });

            if (!record) return;

            if (button.dataset.action === "edit") {
                await fillForm(module, record);
                return;
            }

            if (window.confirm("¿Eliminar este registro?")) {
                try {
                    await window.MuralStore.remove(module, id);
                } catch (error) {
                    window.alert("No se pudo eliminar en el servidor: " + error.message);
                    return;
                }
                await renderAll();
            }
        });
    });

    await renderAll();
    }

    window.MuralFormularios = { init: initFormularios };

    document.addEventListener("DOMContentLoaded", function () {
        if (!document.getElementById("loginPanel")) initFormularios();
    });

})();
