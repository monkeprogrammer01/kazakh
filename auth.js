// Табыстар мен формаларды таңдау
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

// Переключение вкладок
loginTab.addEventListener("click", () => {
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
});

registerTab.addEventListener("click", () => {
    registerTab.classList.add("active");
    loginTab.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
});

// Имитация базы пользователей в localStorage
let users = JSON.parse(localStorage.getItem("taspa_users") || "[]");

// Регистрация
document.getElementById("register-submit").addEventListener("click", () => {
    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value.trim();
    const role = document.getElementById("register-role").value;

    if (!name || !email || !password) {
        document.getElementById("register-msg").textContent = "Барлық өрістерді толтырыңыз";
        return;
    }

    if (users.find(u => u.email === email)) {
        document.getElementById("register-msg").textContent = "Бұл пошта бұрын тіркелген";
        return;
    }

    users.push({ name, email, password, role });
    localStorage.setItem("taspa_users", JSON.stringify(users));
    document.getElementById("register-msg").textContent = "Тіркелу сәтті өтті! Енді кіріңіз";
    document.getElementById("register-form").reset();
});

// Логин
document.getElementById("login-submit").addEventListener("click", () => {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();
    const role = document.getElementById("login-role").value;

    const user = users.find(u => u.email === email && u.password === password && u.role === role);
    if (!user) {
        document.getElementById("login-msg").textContent = "Пошта немесе құпия сөз дұрыс емес";
        return;
    }

    localStorage.setItem("taspa_current_user", JSON.stringify(user));
    document.getElementById("login-msg").textContent = "Кіру сәтті өтті!";
    setTimeout(() => { window.location.href = "index.html"; }, 1000);
});
