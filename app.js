document.addEventListener('DOMContentLoaded', () => {
    let allGroups = [];

    // Carrega os dados do JSON e exibe todos os cards inicialmente
    fetch('grupos.json')
        .then(response => response.json())
        .then(data => {
            allGroups = data;
            displayCards(allGroups);
        })
        .catch(error => console.error('Erro ao carregar o arquivo JSON:', error));

    // Adiciona evento de clique ao botão de busca
    document.getElementById('botao-busca').addEventListener('click', buscarGrupo);
    
    // Permite buscar com a tecla Enter também
    document.getElementById('busca').addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            buscarGrupo();
        }
    });

    // Função para exibir os cards na tela
    function displayCards(groups) {
        const cardsContainer = document.getElementById('cards');
        cardsContainer.innerHTML = ''; // Limpa os resultados anteriores

        if (groups.length === 0) {
            cardsContainer.innerHTML = '<p>Nenhum grupo encontrado.</p>';
            return;
        }

        groups.forEach(grupo => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="cardPrincipal">
                <img src="${grupo.foto}" alt="Foto do grupo ${grupo.nome}">
                <h2>${grupo.nome}</h2>
                <div id="grupoInfo">
                <p><strong>Empresa:</strong> ${grupo.empresa}</p>
                <p><strong>Debut:</strong> ${grupo.debut}</p>
                <p><strong>Fandom:</strong> ${grupo.fandom}</p>
                <p><strong>Curiosidade:</strong> ${grupo.curiosidade}</p>
                </div>
                </div>
                <buttom  class="instagram-btn">
                <a href="${grupo.instagram}" target="_blank" lass="instagram-btn">IR PARA O INSTAGRAM</a>
                </buttom>
            `;
            cardsContainer.appendChild(card);
        });
    }

    // Função de busca
    function buscarGrupo() {
        const termoBusca = document.getElementById('busca').value;
        
        // Normaliza o termo de busca: remove espaços e converte para minúsculas
        const termoNormalizado = termoBusca.toLowerCase().replace(/\s/g, '');

        const resultados = allGroups.filter(grupo => {
            // Normaliza o nome do grupo para comparação
            const nomeGrupoNormalizado = grupo.nome.toLowerCase().replace(/\s/g, '');
            return nomeGrupoNormalizado.includes(termoNormalizado);
        });

        displayCards(resultados);
    }
});