document.addEventListener("DOMContentLoaded", function () {

    const loginPanel = document.getElementById("loginPanel");
    const adminPanel = document.getElementById("adminPanel");

    let shown = false;

    function showAdmin() {
        if (shown) return;
        shown = true;
        loginPanel.hidden = true;
        adminPanel.hidden = false;
        document.body.classList.remove("login-page");
        window.MuralFormularios.init();
    }

    document.body.classList.add("login-page");
    window.MuralLogin.init({ onSuccess: showAdmin });

    window.MuralStore.verifySession().then(function (ok) {
        if (ok && window.MuralStore.isAuthenticated()) showAdmin();
    }).catch(function () {
        return;
    });

});
