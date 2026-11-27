(function () {

    function initLogin(options) {

        const settings = options || {};
        const cfg = window.MURAL_CONFIG || {};
        const form = document.getElementById("loginForm");
        const emailInput = document.getElementById("email");
        const passwordInput = document.getElementById("password");
        const passwordToggle = document.getElementById("toggle_password");
        const loginButton = document.getElementById("btnIniciar");
        const muralButton = document.getElementById("btnMural");
        const errorBox = document.getElementById("loginError");

        emailInput.value = cfg.adminEmail || "";
        passwordInput.value = cfg.adminPassword || "";

        function showError(message) {
            errorBox.textContent = message;
            errorBox.hidden = false;
        }

        function hideError() {
            errorBox.hidden = true;
            errorBox.textContent = "";
        }

        passwordToggle.addEventListener("click", function () {
            const isVisible = passwordInput.type === "text";

            passwordInput.type = isVisible ? "password" : "text";
            passwordToggle.classList.toggle("is-visible", !isVisible);
            passwordToggle.setAttribute("aria-pressed", String(!isVisible));

            const label = isVisible ? "Mostrar contraseña" : "Ocultar contraseña";

            passwordToggle.setAttribute("aria-label", label);
            passwordToggle.setAttribute("title", label);
            passwordInput.focus();
        });

        form.addEventListener("submit", async function (event) {
            event.preventDefault();
            hideError();

            if (!form.reportValidity()) return;

            loginButton.disabled = true;
            loginButton.textContent = "Iniciando sesión...";

            try {
                await window.MuralStore.login(emailInput.value.trim(), passwordInput.value, true);

                if (typeof settings.onSuccess === "function") settings.onSuccess();
                else window.location.href = "../Admin/Admin.html";
            } catch (error) {
                const message = String((error && error.message) || "");
                const isNetworkError = error instanceof TypeError || message.toLowerCase().indexOf("fetch") !== -1;

                showError(isNetworkError
                    ? "No se pudo conectar con la API en " + (cfg.apiBaseUrl || "la URL configurada") + ". Revisa que el backend esté corriendo y que CORS permita este origen."
                    : (/^HTTP 4/.test(message)
                        ? "Correo o contraseña incorrectos."
                        : (message || "No se pudo iniciar sesión.")));

                loginButton.disabled = false;
                loginButton.textContent = "Iniciar sesión";
            }
        });

        muralButton.addEventListener("click", function () {
            window.MuralStore.setReadOnly(!window.MuralStore.isAuthenticated());
            window.location.href = "../Mural/Mural.html?tv=1";
        });
    }

    window.MuralLogin = { init: initLogin };

    document.addEventListener("DOMContentLoaded", function () {
        if (!document.getElementById("loginPanel")) initLogin();
    });

})();
