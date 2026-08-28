const cerca = document.getElementById('cerca');
cerca.addEventListener('submit', async function(event){
    event.preventDefault();
    const query = document.getElementById('input').value;
    allResults = await cercaSerie(query);
    daMostrare = 4;
    mostraSerie(allResults);
});

const caricaAltri = document.getElementById('carica-altri');
caricaAltri.addEventListener('click', function(){
    daMostrare += 4;
    mostraSerie(allResults);
    document.getElementById('container').lastElementChild.scrollIntoView({ behavior: "smooth"});
});

const preferitiButton = document.getElementById('mostra-preferiti');
preferitiButton.addEventListener('click', mostraPreferiti);