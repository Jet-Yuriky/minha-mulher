
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

// Atualiza o ano automaticamente
document.getElementById("year").textContent =
  new Date().getFullYear();

// Botão da surpresa final
surpriseBtn.addEventListener("click", () => {

  surpriseMessage.classList.add("show");

  surpriseBtn.textContent = "Surpresa revelada ❤️";
  surpriseBtn.disabled = true;
  surpriseBtn.style.opacity = ".7";

  // Chuva de corações!
  createHearts(24);

});

// Função para criar corações flutuantes
function createHearts(amount = 1) {

  for (let i = 0; i < amount; i++) {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent =
      Math.random() > 0.35 ? "♥" : "♡";

    heart.style.left =
      Math.random() * 100 + "vw";

    heart.style.fontSize =
      (12 + Math.random() * 22) + "px";

    heart.style.animationDuration =
      (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    // Remove o coração depois da animação
    setTimeout(() => {
      heart.remove();
    }, 8500);

  }

}

// Pequenos corações aparecem de tempos em tempos
setInterval(() => {
  createHearts(1);
}, 1800);
