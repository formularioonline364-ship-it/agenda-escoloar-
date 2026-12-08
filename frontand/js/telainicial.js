document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const rememberCheckbox = document.getElementById("remember");
    const message = document.getElementById("message");

    // Recuperar e-mail salvo
    const savedEmail = localStorage.getItem("agendaEmail");

    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberCheckbox.checked = true;
    }

    // Mostrar ou esconder senha
    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "🙈";
            togglePassword.setAttribute("aria-label", "Esconder senha");

        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "👁";
            togglePassword.setAttribute("aria-label", "Mostrar senha");
        }

    });

    // Login demonstrativo
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        message.style.color = "#d04444";
        message.textContent = "";

        if (!email || !password) {
            message.textContent = "Preencha todos os campos.";
            return;
        }

        if (password.length < 6) {
            message.textContent =
                "A senha deve ter pelo menos 6 caracteres.";
            return;
        }

        // Salvar e-mail se selecionado
        if (rememberCheckbox.checked) {
            localStorage.setItem("agendaEmail", email);
        } else {
            localStorage.removeItem("agendaEmail");
        }

        message.style.color = "#15966b";
        message.textContent = "Entrando na sua agenda...";

        // Redirecionar para o dashboard
        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 800);

    });

    // Recuperação de senha
    document.getElementById("forgotPassword")
        .addEventListener("click", function (event) {

            event.preventDefault();

            alert(
                "A recuperação de senha será disponibilizada futuramente."
            );

        });

    // Cadastro
    document.getElementById("registerLink")
        .addEventListener("click", function (event) {

            event.preventDefault();

            alert(
                "A área de cadastro será desenvolvida futuramente."
            );

        });

    // Login com Google
    document.getElementById("googleButton")
        .addEventListener("click", function () {

            alert(
                "O acesso com Google será integrado futuramente."
            );

        });

});