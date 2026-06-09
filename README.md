<h1 align="center">📚 Catálogo de Livros</h1>

<p align="center">
  Aplicação <strong>Angular</strong> para cadastro e listagem de livros, desenvolvida como
  Trabalho Prático da disciplina <strong>DGT2809 – Aprofundamento em Desenvolvimento Front-End</strong>.
</p>

<p align="center">
  <img alt="Angular" src="https://img.shields.io/badge/Angular-16-DD0031?style=for-the-badge&logo=angular&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.1-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Bootstrap" src="https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white">
  <img alt="Licença" src="https://img.shields.io/badge/Licen%C3%A7a-MIT-blue?style=for-the-badge">
</p>

---

## 📑 Índice

- [Sobre o projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Como executar](#-como-executar)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Como o projeto funciona](#-como-o-projeto-funciona)
- [Rotas da aplicação](#-rotas-da-aplicação)
- [Persistência de dados](#-persistência-de-dados)
- [Possíveis melhorias](#-possíveis-melhorias)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 💡 Sobre o projeto

O **Catálogo de Livros** é uma *Single Page Application* (SPA) que permite **listar**, **cadastrar**
e **excluir** livros. Cada livro está vinculado a uma **editora** e pode ter **vários autores**.

O objetivo do trabalho é exercitar, na prática, os principais conceitos do framework Angular:

- 🧩 Criação de **serviços injetáveis** (injeção de dependência)
- 🖼️ Construção de **componentes** com TypeScript + templates HTML
- 📝 **Gerenciamento de formulários** com `FormsModule` e `ngModel`
- 🧭 **Navegação interna** (roteamento) com o Angular Router

---

## ✨ Funcionalidades

- ✅ Listagem dos livros em tabela estilizada com **Bootstrap**
- ✅ Exibição do **nome da editora** a partir do seu código
- ✅ Exibição dos **autores** em formato de lista
- ✅ **Exclusão** de um livro diretamente pela tabela
- ✅ **Cadastro** de novos livros com formulário validado (**HTML5 / `ngNativeValidate`**)
- ✅ **Menu de navegação** entre as telas
- ✅ **Persistência** dos dados no navegador via `localStorage` *(extra)*

<img width="1915" height="872" alt="image" src="https://github.com/user-attachments/assets/491955b2-a081-4427-804c-a87975972978" />

<img width="1918" height="791" alt="image" src="https://github.com/user-attachments/assets/832b4655-4ea9-483d-bf75-197e3e52f03d" />

---

## 🛠️ Tecnologias

| Categoria | Ferramenta |
|-----------|-----------|
| Framework | [Angular 16](https://angular.io/) |
| Linguagem | [TypeScript](https://www.typescriptlang.org/) |
| Estilização | [Bootstrap 5](https://getbootstrap.com/) |
| Runtime | [Node.js](https://nodejs.org/) |
| CLI | [Angular CLI](https://angular.io/cli) |

---

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:

- [**Node.js**](https://nodejs.org/) (versão LTS recomendada) — já inclui o `npm`
- [**Angular CLI**](https://angular.io/cli) *(opcional — o projeto já traz a CLI nas dependências)*

```bash
# Verifique as versões instaladas
node --version
npm --version
```

---

## 🚀 Como executar

```bash
# 1. Clone o repositório
git clone https://github.com/Barbysfn/Trabalho-Pratico-DGT2809-Aprofundamento-em-Desenvolvimento-Front-End.git

# 2. Entre na pasta do projeto
cd Trabalho-Pratico-DGT2809-Aprofundamento-em-Desenvolvimento-Front-End

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm start        # equivalente a: ng serve
```

Depois, abra o navegador em **[http://localhost:4200/](http://localhost:4200/)** 🎉

> 💡 O servidor recompila automaticamente sempre que um arquivo é alterado.

---

## 📁 Estrutura de pastas

```
livros-angular/
├── angular.json                # Configuração da Angular CLI
├── package.json                # Dependências e scripts
├── tsconfig*.json              # Configurações do TypeScript
└── src/
    ├── index.html              # HTML raiz (inclui o Bootstrap)
    ├── main.ts                 # Ponto de entrada (bootstrap do AppModule)
    ├── styles.css              # Estilos globais
    └── app/
        ├── app.module.ts               # Módulo raiz (declarações, imports, providers)
        ├── app-routing.module.ts       # Definição das rotas
        ├── app.component.*             # Menu de navegação + <router-outlet>
        ├── editora.ts                  # Classe (modelo) Editora
        ├── livro.ts                    # Classe (modelo) Livro
        ├── controle-editora.service.ts # Serviço de editoras
        ├── controle-livros.service.ts  # Serviço de livros (com localStorage)
        ├── livro-lista/                # Componente de listagem
        │   ├── livro-lista.component.ts
        │   └── livro-lista.component.html
        └── livro-dados/                # Componente de cadastro
            ├── livro-dados.component.ts
            └── livro-dados.component.html
```

---

## 🧠 Como o projeto funciona

### Modelos (entidades)

| Classe | Campos |
|--------|--------|
| `Editora` | `codEditora: number`, `nome: string` |
| `Livro` | `codigo: number`, `codEditora: number`, `titulo: string`, `resumo: string`, `autores: string[]` |

### Serviços (injetáveis)

- **`ControleEditoraService`** — guarda a lista de editoras e oferece:
  - `getEditoras()` → retorna todas as editoras
  - `getNomeEditora(codEditora)` → retorna o nome da editora pelo código (usando `filter`)
- **`ControleLivrosService`** — guarda a lista de livros e oferece:
  - `obterLivros()` → retorna todos os livros
  - `incluir(livro)` → gera um novo código (maior + 1) e adiciona o livro
  - `excluir(codigo)` → localiza (`findIndex`) e remove (`splice`) o livro

> Ambos os serviços são registrados em `providers` no `AppModule` e injetados nos
> componentes **via construtor**.

### Componentes

- **`LivroListaComponent`** — carrega editoras e livros no `ngOnInit`, exibe a tabela
  e expõe os métodos `excluir` e `obterNome` (em estilo *arrow function*).
- **`LivroDadosComponent`** — controla o formulário de cadastro com `ngModel`, monta
  o vetor de autores a partir do `textarea` (`split('\n')`) e, ao salvar, chama
  `incluir` e redireciona para a lista usando o `Router` (`navigateByUrl('/lista')`).

---

## 🧭 Rotas da aplicação

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/lista` | `LivroListaComponent` | Tabela com todos os livros |
| `/dados` | `LivroDadosComponent` | Formulário de cadastro de livro |
| `/` (padrão) | → redireciona para `/lista` | Rota inicial |

---

## 💾 Persistência de dados

Os dados são salvos no **`localStorage`** do navegador, sob a chave
`livros-angular:livros`. Isso significa que:

- 🔄 Os livros cadastrados **sobrevivem ao recarregar a página (F5)**;
- 🧹 Para voltar aos dados iniciais, basta limpar essa chave no
  *DevTools → Application → Local Storage* e recarregar.

> ℹ️ Não há banco de dados nem backend — a persistência é local, no próprio navegador,
> adequada ao escopo didático do trabalho.

---

## 🔮 Possíveis melhorias

- [ ] Edição de livros já cadastrados
- [ ] Integração com uma **API REST** (backend real) via `HttpClient`
- [ ] Busca e filtros na listagem
- [ ] Testes unitários com Jasmine/Karma
- [ ] Componentização da tabela e do formulário

---

## 👩‍💻 Autor

Desenvolvido como Trabalho Prático da disciplina **DGT2809 – Aprofundamento em
Desenvolvimento Front-End**.

> **Nome:** Bárbara Floripes
> **GitHub:** [@Barbysfn](https://github.com/Barbysfn)

---

## 📄 Licença

Este projeto está sob a licença **MIT** — sinta-se à vontade para estudar e reutilizar.

<p align="center">Feito com 💜 e Angular</p>
