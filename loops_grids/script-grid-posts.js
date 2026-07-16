/*Para rolar a página para cima, ao selecionar uma página*/
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('tangible-paginator-button')) {
      document.getElementById('overlay').style.display = 'flex';
        setTimeout(() => {
            window.scrollTo({
                top: 10,
                behavior: 'smooth'
            });
        }, 500);
          setTimeout(() => {
                document.getElementById('overlay').style.display = 'none';
            }, 1000);
    }
});