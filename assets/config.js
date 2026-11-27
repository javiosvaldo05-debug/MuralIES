window.MURAL_CONFIG = {
    enabled: true,
    apiBaseUrl: window.MURAL_API_BASE || localStorage.getItem("mural:apiBase") || "http://10.112.32.177:8000",
    adminEmail: "admin@email.com",
    adminPassword: "secret",
    logoUrl: "../assets/images/logo.png?v=20261125a",
    refreshSeconds: 15,
    carouselSeconds: 60,
    tokenKey: "mural:token",
    endpoints: {
        csrf: "/sanctum/csrf-cookie",
        login: "/api/login",
        logout: "/api/logout",
        me: "/api/me",
        colaboradores: "/api/colaboradores?per_page=100",
        colaborador: function (id) { return "/api/colaboradores/" + encodeURIComponent(id); },
        colaboradorFotografia: function (id) { return "/api/colaboradores/" + encodeURIComponent(id) + "/fotografia"; },
        colaboradorMvp: function (id) { return "/api/colaboradores/" + encodeURIComponent(id) + "/mvp"; },
        efemerides: "/api/efemerides?per_page=100",
        efemeride: function (id) { return "/api/efemerides/" + encodeURIComponent(id); },
        eventos: "/api/eventos-importantes?per_page=100",
        evento: function (id) { return "/api/eventos-importantes/" + encodeURIComponent(id); },
        avisos: "/api/avisos?per_page=100",
        aviso: function (id) { return "/api/avisos/" + encodeURIComponent(id); },
        reuniones: "/api/reuniones?per_page=100",
        reunion: function (id) { return "/api/reuniones/" + encodeURIComponent(id); },
        mensajes: "/api/mensajes-del-dia?per_page=100",
        mensaje: function (id) { return "/api/mensajes-del-dia/" + encodeURIComponent(id); }
    },
    apiModules: {
        vip: "colaboradores",
        cumpleanos: "colaboradores",
        efemerides: "efemerides",
        eventos: "eventos",
        avisos: "avisos",
        reuniones: "reuniones",
        mensajes: "mensajes"
    }
};
