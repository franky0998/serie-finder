let allResults = [];
let daMostrare = 4;


function mostraSerie(risultati){
    const contenitore = document.getElementById('container');
    contenitore.innerHTML = '';

    if(!risultati.length){
        contenitore.textContent = 'Nessuna serie trovata';
        return;
    }
    risultati.slice(0, daMostrare).forEach(function(elemento){
        const card = creaCard(elemento);
        contenitore.appendChild(card);
    });
    const bottoneCaricaAltri = document.getElementById('carica-altri');
    if (daMostrare < risultati.length) {
        bottoneCaricaAltri.style.display = 'block';
    } else {
        bottoneCaricaAltri.style.display = 'none';
    }
    const preferiti = document.getElementById('lista-preferiti');
    preferiti.style.display = 'none';
    const dettaglio =  document.getElementById('dettaglio');
    dettaglio.style.display = 'none';
    contenitore.style.display = 'grid';
}

function creaCard(elemento){
    const card = document.createElement('div');
    card.className = 'card';
    const titolo = document.createElement('h2');
    titolo.textContent = elemento.show.name;
    const immagine = document.createElement('img');
    const imgUrl = elemento.show.image?.medium || 'https://placehold.co/210x295?text=No+Image';
    immagine.src = imgUrl;
    const descrizione = document.createElement('p');
    const elementoTemp = document.createElement('div');
    elementoTemp.innerHTML = elemento.show.summary;
    const testoPulito = elementoTemp.textContent;
    descrizione.textContent = testoPulito;

    const bottonePreferiti = document.createElement('button');
    if (isPreferito(elemento.show.id)){
        bottonePreferiti.textContent = '⭐ Nei preferiti';
    }else{
        bottonePreferiti.textContent = '🎬 Aggiungi ai preferiti';
    }
    bottonePreferiti.addEventListener('click', function(event){
        event.stopPropagation();
        if(isPreferito(elemento.show.id)){
            rimuoviPreferito(elemento.show.id);
            bottonePreferiti.textContent = '🎬 Aggiungi ai preferiti';
        }else{
            aggiungiPreferito(elemento);
            bottonePreferiti.textContent = '⭐ Nei preferiti';
        }
    } );

    card.appendChild(titolo);
    card.appendChild(immagine);
    card.appendChild(descrizione);
    card.appendChild(bottonePreferiti);

    card.addEventListener('click', function(){
        mostraDettaglio(elemento)
    });

    return card;
}

function mostraDettaglio(elemento){
    const dettaglio = document.getElementById('dettaglio');
    dettaglio.innerHTML = '';

    const titolo = document.createElement('h3');
    titolo.textContent = elemento.show.name;

    const immagine = document.createElement('img');
    immagine.src = elemento.show.image?.medium || 'https://placehold.co/210x295?text=No+Image';

    const trama = document.createElement('p');
    const elementoTemp = document.createElement('div');
    elementoTemp.innerHTML = elemento.show.summary;
    const testoPulito = elementoTemp.textContent;
    trama.textContent = testoPulito;

    const generi = document.createElement('p');
    generi.textContent = elemento.show.genres.join(', ');

    const media = document.createElement('p');
    media.textContent = `Valutazione: ${elemento.show.rating.average || 'N/D'}`;

    dettaglio.appendChild(titolo);
    dettaglio.appendChild(immagine);
    dettaglio.appendChild(trama);
    dettaglio.appendChild(generi);
    dettaglio.appendChild(media);

    dettaglio.style.display = 'block';
    dettaglio.scrollIntoView({ behavior: 'smooth' });
}

function mostraPreferiti(){
    const preferiti = document.getElementById('lista-preferiti');
    preferiti.innerHTML= '';
    const dati = getPreferiti();
    if(!dati.length){
        preferiti.textContent = 'Nessuna serie nei preferiti';
    }else{
        dati.forEach(function(elemento){
            const card = creaCard(elemento);
            preferiti.appendChild(card);
        });
    }
    const contenitore = document.getElementById('container');
    contenitore.style.display = 'none';
    const dettaglio =  document.getElementById('dettaglio');
    const btn = document.getElementById('carica-altri');
    btn.style.display = 'none';
    dettaglio.style.display = 'none';
    preferiti.style.display = 'grid';
}