# 🎬 CineRadar

O **CineRadar** é um aplicativo web moderno para navegar e pesquisar filmes em tempo real. O projeto utiliza a API do The Movie Database (TMDB) para exibir as capas, títulos e avaliações dos filmes mais populares, em cartaz e top avaliados.

Este projeto foi desenvolvido para fins de estudo, focando na manipulação do DOM com JavaScript Vanilla e consumo de APIs externas.

---

## ✨ Funcionalidades

- 🍿 **Listagem Dinâmica:** Exibe filmes populares automaticamente ao carregar a página.
- 🔍 **Busca em Tempo Real:** Barra de pesquisa para encontrar qualquer filme pelo título.
- 📱 **Design Responsivo:** Layout que se adapta a computadores, tablets e celulares.
- 🌗 **Interface Dark Mode:** Visual moderno e confortável para o usuário.
- 📂 **Filtros por Categoria:** Navegação entre filmes populares, em cartaz e melhor avaliados.

---

## 🚀 Tecnologias Utilizadas

O projeto foi construído "do zero" usando as tecnologias fundamentais da web:

* **HTML5:** Estrutura semântica dos elementos.
* **CSS3:** Estilização avançada com Flexbox, Grid e variáveis.
* **JavaScript (ES6+):** Consumo da API com `fetch`, funções assíncronas (`async/await`) e manipulação dinâmica do HTML.
* **TMDB API:** Fonte de dados para informações de filmes.

---

## 🛠️ Como rodar o projeto

1.  **Clone este repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/cineradar.git](https://github.com/seu-usuario/cineradar.git)
    ```

2.  **Obtenha uma chave da API:**
    - Crie uma conta em [TheMovieDB.org](https://www.themoviedb.org/).
    - Vá em Configurações > API e gere sua chave.

3.  **Configure a chave no código:**
    - Abra o arquivo `script.js`.
    - Substitua a variável `API_KEY` pela sua chave:
      ```javascript
      const API_KEY = 'SUA_CHAVE_AQUI';
      ```

4.  **Abra o projeto:**
    - Basta abrir o arquivo `index.html` em qualquer navegador.

---

---

## ⚠️ Nota Importante: Chave da API e Modo de Demonstração

Atualmente, o projeto conta com um **sistema de fallback (segurança)**. Se não for inserida uma chave válida do TMDB, o site entrará automaticamente no **Modo de Demonstração**, exibindo uma lista de filmes pré-definida com imagens reais para garantir que o layout seja visualizado corretamente.

Se estiver a ter dificuldades em criar uma conta no TMDB (erros no site ou no formulário), o código continuará a funcionar para fins de exibição de portfólio.

---

---
Desenvolvido com 🍿 por [Vinícius Soares]