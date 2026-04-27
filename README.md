Este projeto foi desenvolvido como parte da disciplina de **Implementação de Sistemas**. O objetivo foi criar uma plataforma interativa de quizzes que priorizasse a experiência do usuário (UX), a performance e a aplicação de boas práticas de desenvolvimento web frontend.

## 🚀 Sobre o Projeto
O **QuizMania** é uma aplicação web funcional, focada em entregar uma interface limpa e intuitiva para usuários que desejam testar seus conhecimentos em diversas áreas. O projeto utiliza manipulação dinâmica do DOM (Document Object Model) para oferecer uma navegação fluida sem necessidade de recarregamento de página.

## 🛠️ Funcionalidades Implementadas
* **Busca em Tempo Real (Live Search):** Filtro dinâmico que permite encontrar quizzes instantaneamente conforme o usuário digita.
* **Paginação Dinâmica (Lazy Loading):** Sistema de "Ver mais" que otimiza a performance ao carregar apenas 8 cards por vez, escalável para centenas de quizzes.
* **Alternância de Tema (Dark/Light Mode):** Implementação de tema com persistência de dados via `localStorage`, garantindo uma melhor experiência visual em ambientes com pouca luz.
* **Design Responsivo:** Interface construída com CSS moderno, adaptável a dispositivos móveis e desktops.
* **Ranking Interativo:** Exibição estruturada de pontuações, simulando a gamificação da plataforma.

## 💻 Tecnologias Utilizadas
* **HTML5:** Estruturação semântica do conteúdo.
* **CSS3:** Estilização, layout (Flexbox/Grid), variáveis de cor (root) e transições.
* **JavaScript (ES6+):** Lógica de filtragem, paginação, manipulação de DOM e eventos de sistema.

## 📂 Estrutura do Projeto
```text
/
├── css/
│   └── style.css      # Estilização completa e temas (Dark/Light)
├── js/
│   └── main.js        # Lógica da aplicação (Filtros, Renderização, Temas)
├── index.html         # Estrutura principal da página
└── README.md          # Documentação do projeto
```

## 🚀 Como Rodar
1. Clone este repositório para sua máquina local.
2. Certifique-se de ter um navegador web instalado (Chrome, Firefox, Edge, etc.).
3. Abra o arquivo `index.html` diretamente no seu navegador.
4. *Opcional:* Se você utiliza o VS Code, utilize a extensão **Live Server** para uma melhor experiência de desenvolvimento.

## 📝 Autor
Desenvolvido por **Andrew Bispo**

---
