// --- CONFIGURAÇÃO ---
const API_KEY = 'SUA_CHAVE_API_AQUI'; // Deixe assim enquanto não tiver a chave
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

// FILMES COM IMAGENS REAIS (Links diretos para teste)
const filmesExemplo = [
    { 
        title: "Batman", 
        vote_average: 8.3, 
        image: "https://m.media-amazon.com/images/S/pv-target-images/3de84cca07fc963b66a01a5465c2638066119711e89c707ce952555783dd4b4f.jpg" 
    },
    { 
        title: "Duna: Parte 2", 
        vote_average: 8.9, 
        image: "https://br.web.img3.acsta.net/pictures/23/05/26/17/47/1900372.jpg" 
    },
    { 
        title: "Oppenheimer", 
        vote_average: 8.4, 
        image: "https://ingresso-a.akamaihd.net/prd/img/movie/oppenheimer/fed7c21c-3ff4-49f3-95c6-5ce58c1e1432.webp" 
    },
    { 
        title: "Spider-Man: Across the Spider-Verse", 
        vote_average: 9.1, 
        image: "https://m.media-amazon.com/images/I/914u7nCeSkL.jpg" 
    },
    { 
        title: "Interestelar", 
        vote_average: 8.7, 
        image: "https://m.media-amazon.com/images/M/MV5BMmUwMmFlMzktYWVlNy00N2I0LWFhMTYtZWI2ZTM4N2I3ZTk0XkEyXkFqcGc@._V1_.jpg" 
    },
    { 
        title: "Matrix", 
        vote_average: 8.7, 
        image: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg" 
    }
];

const listaElemento = document.getElementById('lista-filmes');

async function buscarFilmes(tipo = 'popular') {
    // Se não tiver chave, ele entra no modo de demonstração
    if (API_KEY === 'SUA_CHAVE_API_AQUI' || API_KEY === '') {
        renderizarFilmes(filmesExemplo, true);
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/movie/${tipo}?api_key=${API_KEY}&language=pt-BR`);
        const data = await response.json();
        renderizarFilmes(data.results, false);
    } catch (error) {
        renderizarFilmes(filmesExemplo, true);
    }
}

function renderizarFilmes(filmes, isDemo) {
    listaElemento.innerHTML = "";

    filmes.forEach(filme => {
        const item = document.createElement('div');
        item.classList.add('item');

        // Se for demo, usa o link direto. Se for API, monta a URL do TMDB.
        const foto = isDemo ? filme.image : (IMG_URL + filme.poster_path);

        item.innerHTML = `
            <img src="${foto}" alt="${filme.title}">
            <div class="item-content">
                <h3>${filme.title}</h3>
                <span class="rating">⭐ ${filme.vote_average.toFixed(1)}</span>
            </div>
        `;
        listaElemento.appendChild(item);
    });
}

buscarFilmes();