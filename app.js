    document.querySelectorAll("[data-open-app]").forEach(button => button.addEventListener("click", () => {
      document.body.classList.add("show-app");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    document.querySelector("[data-back-landing]").addEventListener("click", () => {
      document.body.classList.remove("show-app");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const passwordInput = document.querySelector("#login-password");
    const passwordToggle = document.querySelector(".password-toggle");
    passwordToggle.addEventListener("click", () => {
      const reveal = passwordInput.type === "password";
      passwordInput.type = reveal ? "text" : "password";
      passwordToggle.textContent = reveal ? "Sembunyikan" : "Lihat";
      passwordToggle.setAttribute("aria-pressed", String(reveal));
    });
    document.querySelector("#login-form").addEventListener("submit", event => {
      event.preventDefault();
      document.querySelector("#login-status").textContent = "Login belum tersedia karena autentikasi belum terhubung. Kamu bisa membuka dashboard contoh di bawah.";
    });
    const screenSections = [...document.querySelectorAll(".screen")];
    const navButtons = [...document.querySelectorAll("[data-screen]")];

    function showScreen(name) {
      screenSections.forEach(section => section.classList.toggle("active", section.id === name));
      navButtons.forEach(button => {
        const selected = button.dataset.screen === name;
        if (button.classList.contains("nav-item")) button.classList.toggle("active", selected);
        else button.classList.toggle("bg-gold", selected);
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    navButtons.forEach(button => {
      button.addEventListener("click", () => showScreen(button.dataset.screen));
    });

