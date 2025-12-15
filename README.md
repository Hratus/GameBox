# 🎮 Jala GameBox

> Um site de avalição de jogos com um catálogo de jogos moderno e interativo que incentiva a sociabilidade e o engajamento entre alunos durante seus momentos de lazer.


## 📖 Sobre o Projeto

Pensando na comunidade de jogadores da Jala e na necessidade de encontrar
novos títulos de jogos, o **Jala GameBox** nasceu como um site de
avaliação de títulos com o objetivo de unir estudantes do curso e recomendar os
melhores games de acordo com a preferência do usuário.


O sistema foi desenhado para simular uma biblioteca digital (similar ao Letterbox), permitindo:
* Visualização de jogos em formato de grade (Grid).
* Detalhes técnicos e capas de jogos (como GTA V, Overwatch 2, RDR2).
* Visualização da página de cada jogo com suas respectivas avaliações
* Usuário pode avaliar jogos, fazer comentários e disponibilizar discord para encontrar amigos para a gameplay


## 🚀 Tecnologias Utilizadas

O projeto adota uma arquitetura **Monorepo** (Front e Back no mesmo repositório) ou estrutura de pastas separadas, utilizando a stack moderna de JavaScript:

### 🎨 Frontend (Interface)
* **React.js**: Biblioteca principal para construção da UI.
* **JavaScript (ES6+)**: Lógica do cliente.
* **CSS / Styled Components**: Estilização responsiva.

### ⚙️ Backend (API & Servidor)
* **Node.js**: Ambiente de execução.
* **Nest.js**: Framework para rotas de API e otimização do servidor.
* **Dotenv**: Gerenciamento de variáveis de ambiente.

---

## 📂 Estrutura de Pastas

```bash
/projeto-raiz
│
├── /jala-game-box_frontend   # Parte relacionada ao Front-End (React)
│   ├── /src
│   ├── /public
│   └── package.json
│
└── /jala-game-box_backend    # Parte relacionada ao Back-End (Node/Next)
    ├── .env                  
    └── package.json
```

## ⚡ Como Executar o Projeto
Para rodar o projeto em sua máquina, você precisará de dois terminais abertos (um para o back, outro para o front).

**Pré-requisitos**
* Node.js instalado.
* Git instalado.

### Passo 1: Configurando o Backend

1. Acesse a pasta do backend:

```bash
cd jala-game-box_backend
```
2. Instale as dependências:

```bash
npm install
```

3. **Importante:** Crie um arquivo .env na raiz desta pasta configurando suas chaves (Porta, Banco de dados, etc).

4. Inicie o servidor:

```bash
npm run dev
```

### Passo 2: Configurando o Frontend

1. Abra um novo terminal e acesse a pasta do frontend:

```bash
cd jala-game-box_frontend
```

2. Instale as dependências:

```bash
npm install
```
3. Inicie a aplicação:

```bash
npm start
# Ou, dependendo da configuração: npm run dev
```
Acesse o projeto no navegador (geralmente em http://localhost:3000).

## 🛠 Funcionalidades (Roadmap)
[x] Listagem de jogos em Grid.

[x] Jogos mais bem avaliados.

[x] Integração Front-Back.

[x] Sistema de Login/Registro.

[x] Filtro de jogos pelo nome.

[x] Avaliar jogos.

[x] Buscar amigos para jogar.

## 🤝 Contribuição

Contribuições são bem-vindas! Se você tiver uma ideia para melhorar o Jala Game Box:

1. Faça um fork do projeto.

2. Crie uma branch para sua feature (git checkout -b feature/NovaFeature).

3. Commit suas mudanças (git commit -m 'Adiciona Nova Feature').

4. Push para a branch (git push origin feature/NovaFeature).

5. Abra um Pull Request.

## 📝 Finalização

*Feito com carinho pela equipe Underground Project como o primeiro projeto em grupo no curso de Desenvolvimento de Software I, primeiro período da Jala University. Orientador: Rodrigo Braga*

- Bruna Monteiro
- Lucas Gonçalves
- Paulo Nascimento
- Pedro Hatus
- Uriel Marra
