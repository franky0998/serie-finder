async function cercaSerie(query){
    try{
        const url = `https://api.tvmaze.com/search/shows?q=${query}`;
        const risposta = await fetch(url);
        const dati = await risposta.json();
        //console.log(dati);
        return dati;
    } catch(errore){
        console.error('Errore nella chiamata: ', errore);
    }
}
