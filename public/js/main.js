const quizData = [
    { title: "Geografia", desc: "Viaje pelo mundo!", icon: "🌍" },
    { title: "Cultura Pop", desc: "Filmes e Séries!", icon: "🎬" },
    { title: "Tecnologia", desc: "Hackeie o sistema!", icon: "💻" },
    { title: "História", desc: "Volte no tempo!", icon: "📜" },
    { title: "Games", desc: "Level up máximo!", icon: "🎮" },
    { title: "Música", desc: "Sinta o ritmo!", icon: "🎵" },
    { title: "Esportes", desc: "Entre no jogo!", icon: "⚽" },
    { title: "Ciência", desc: "Desvende o universo!", icon: "🧪" },
    { title: "Astronomia", desc: "Explore as estrelas!", icon: "🚀" },
    { title: "Animes", desc: "Seu estilo Otaku!", icon: "👺" },
    { title: "Literatura", desc: "Mergulhe nas histórias!", icon: "📚" },
    { title: "Gastronomia", desc: "Mestre cuca!", icon: "🍕" },
    { title: "Natureza", desc: "Vida selvagem!", icon: "🦁" },
    { title: "Arte", desc: "Pinte o sete!", icon: "🎨" },
    { title: "Idiomas", desc: "Fale com o mundo!", icon: "🗣️" },
    { title: "Psicologia", desc: "Entenda a mente!", icon: "🧠" },
    { title: "Saúde", desc: "Cuide de você!", icon: "🍎" },
    { title: "Viagens", desc: "Destinos incríveis!", icon: "✈️" },
    { title: "Mitologia", desc: "Deuses e lendas!", icon: "⚡" },
    { title: "Programação", desc: "Code com sabedoria!", icon: "⌨️" }
];

document.addEventListener('DOMContentLoaded', () => {
    // Seletores DOM
    const quizGrid = document.getElementById('quizGrid');
    const searchInput = document.getElementById('searchInput');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const themeToggle = document.getElementById('themeToggle');

    let visibleCount = 8;

    // --- Lógica do Modo Escuro ---
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark-mode') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');

        // Salva a preferência
        localStorage.setItem('theme', isDark ? 'dark-mode' : '');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
    });

    // --- Lógica de Renderização e Filtro ---
    function renderQuizzes(filter = "") {
        // Filtra os dados
        const filteredData = quizData.filter(q =>
            q.title.toLowerCase().includes(filter.toLowerCase()) ||
            q.desc.toLowerCase().includes(filter.toLowerCase())
        );

        // Pega apenas a fatia dos itens que devem aparecer
        const itemsToShow = filteredData.slice(0, visibleCount);

        // Renderiza o grid
        quizGrid.innerHTML = itemsToShow.length > 0
            ? itemsToShow.map(q => `
                <div class="quiz-card">
                    <div style="font-size: 3rem;">${q.icon}</div>
                    <h3>${q.title}</h3>
                    <p>${q.desc}</p>
                    <button class="play-btn">Jogar Agora!</button>
                </div>
            `).join('')
            : `<p style="text-align: center; width: 100%;">Ops! Nenhum quiz encontrado.</p>`;

        // Gerencia botão "Ver mais"
        loadMoreBtn.style.display = (itemsToShow.length < filteredData.length) ? 'block' : 'none';
    }

    // --- Eventos de Interação ---
    loadMoreBtn.addEventListener('click', () => {
        visibleCount += 8;
        renderQuizzes(searchInput.value);
    });

    searchInput.addEventListener('input', (e) => {
        visibleCount = 8; // Reseta para 8 ao buscar
        renderQuizzes(e.target.value);
    });

    // Render inicial
    renderQuizzes();
});