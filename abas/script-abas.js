document.addEventListener("DOMContentLoaded", function () {
    const botoes = document.querySelectorAll(".aba");
    const abas = document.querySelectorAll(".conteudo-aba > div");

    function mostrarAba(indice) {
      abas.forEach((aba, i) => {
        aba.style.display = i === indice ? "block" : "none";
      });

// Atualizar classe 'ativo' nos botões
      botoes.forEach((botao, i) => {
        if (i === indice) {
          botao.classList.add("ativo");
        } else {
          botao.classList.remove("ativo");
        }
      });
    }

    // Mostrar a primeira aba por padrão
    mostrarAba(0);

    botoes.forEach((botao, indice) => {
      botao.addEventListener("click", () => {
        mostrarAba(indice);
      });
    });
  });