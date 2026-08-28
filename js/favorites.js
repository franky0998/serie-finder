function getPreferiti(){
    const dati = localStorage.getItem('preferiti');
    if(!dati){
        return [];
    }else{
        return JSON.parse(dati);
    }
}

function aggiungiPreferito(elemento){
    const dati = getPreferiti();
    dati.push(elemento);
    localStorage.setItem('preferiti',JSON.stringify(dati));
}

function isPreferito(id){
    const dati = getPreferiti();
    return dati.some(function(elemento){
        return elemento.show.id === id;
    });
}

function rimuoviPreferito(id){
    const dati = getPreferiti();
    const nuoviDati = dati.filter(function(elemento){
        return elemento.show.id !== id
    });
    localStorage.setItem('preferiti', JSON.stringify(nuoviDati));
}