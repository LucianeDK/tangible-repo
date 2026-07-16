const nomeSelect = document.getElementById('nome-select');
const iframeContainer = document.querySelector('.iframe-container');
const loader = document.getElementById('loader');
function ocultarLoader() {
  document.getElementById("loader").style.display = "none";
}
  nomeSelect.addEventListener('change', function () {
  const valorSelecionado = this.value;

  if (valorSelecionado) {
    loader.style.display = 'block'; // Mostra o loader

    const iframe = document.createElement('iframe');
    iframe.id = 'tabelaIframe';
    iframe.src = `https://site.com.br/${valorSelecionado}`;
    iframe.width = '100%';
    iframe.height = '600';
    iframe.style.border = 'none';

    iframe.onload = ocultarLoader;

    iframeContainer.innerHTML = '';
    iframeContainer.appendChild(iframe);
  } else {
    iframeContainer.innerHTML = '';
    loader.style.display = 'none';
  }
});

// Seleciona automaticamente a primeira opção ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
  if (nomeSelect.options.length > 0) {
    nomeSelect.selectedIndex = 0; // Seleciona a primeira opção
    nomeSelect.dispatchEvent(new Event('change')); // Dispara o evento para carregar o iframe
  }
});
