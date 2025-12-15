// Alternância de tema (claro/escuro)
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  // Carregar tema salvo
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    body.classList.remove("dark-theme");
    body.classList.add("light-theme");
    if (themeToggle) themeToggle.textContent = "☀️";
  } else {
    body.classList.add("dark-theme");
    if (themeToggle) themeToggle.textContent = "🌙";
  }

  // Botão de tema
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = body.classList.toggle("light-theme");
      body.classList.toggle("dark-theme", !isLight);
      localStorage.setItem("theme", isLight ? "light" : "dark");
      themeToggle.textContent = isLight ? "☀️" : "🌙";
    });
  }

  // Destacar link ativo da navegação ao clicar
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Simulação de envio de formulário de contato
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const mensagem = form.mensagem.value.trim();

      if (!nome || !email || !mensagem) {
        if (formStatus) {
          formStatus.textContent = "Por favor, preencha todos os campos.";
          formStatus.style.color = "var(--danger)";
        }
        return;
      }

      // Aqui você poderia integrar com um backend ou serviço de email.
      // Por enquanto, apenas mostra uma mensagem de sucesso.
      if (formStatus) {
        formStatus.textContent =
          "Obrigado pela mensagem! Em breve retornarei o contato.";
        formStatus.style.color = "var(--accent)";
      }

      form.reset();
    });
  }
});
