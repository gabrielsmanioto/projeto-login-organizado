# Projeto Login

Sistema web desenvolvido para praticar programação backend e frontend, com funcionalidades de cadastro e login de usuários.

## Tecnologias utilizadas

- **Node.js** – ambiente de execução JavaScript.
- **Express** – criação do servidor e gerenciamento de rotas.
- **EJS** – criação das páginas dinâmicas.
- **PostgreSQL** – banco de dados.
- **Sequelize** – conexão e comunicação com o banco de dados.
- **CSS** – estilização das páginas.

## Funcionalidades

- Tela inicial.
- Cadastro de usuários.
- Login de usuários.
- Gerenciamento de rotas.
- Conexão com banco de dados PostgreSQL.

## Estrutura do projeto

```text
projeto_login/
│
├── controller/
│   └── autoController.js
│
├── database/
│   └── bd.js
│
├── models/
│   └── user.js
│
├── public/
│   ├── imagens
│   └── arquivos CSS
│
├── routers/
│   └── router.js
│
├── views/
│   ├── cadastro.ejs
│   ├── home.ejs
│   ├── inicio.ejs
│   └── login.ejs
│
├── app.js
├── package.json
└── .gitignore
```

## Como executar

1. Clone o repositório.
2. Instale as dependências com `npm install`.
3. Configure as variáveis de ambiente do PostgreSQL.
4. Configure o banco de dados.
5. Execute o comando de inicialização definido no `package.json`.

## Objetivo

Projeto desenvolvido com o objetivo de aprimorar os conhecimentos em JavaScript, Node.js, Express, banco de dados e desenvolvimento de aplicações web.

**Status:** Projeto de estudo.
