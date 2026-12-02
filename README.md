# HerryPedia Books

O **HerryPedia Books** é uma aplicação desenvolvida com Ionic e Angular que permite consultar e visualizar os livros da saga Harry Potter. A aplicação utiliza a PotterAPI para obter informações sobre os livros, incluindo títulos, capas e anos de publicação.

## Funcionalidades

- **Buscar livros:** consulta os livros disponíveis na API.
- **Listagem:** exibe os livros encontrados com seus respectivos títulos e anos.
- **Detalhes:** permite selecionar um livro para visualizar sua capa e ano de publicação.
- **Carregamento:** apresenta um indicador enquanto os dados são buscados.
- **Tratamento de erros:** informa quando não é possível acessar a API e permite tentar novamente.

## Tecnologias utilizadas

- **Ionic:** construção da interface da aplicação.
- **Angular:** estruturação e gerenciamento da aplicação.
- **TypeScript:** desenvolvimento da lógica.
- **PotterAPI:** fornecimento dos dados dos livros.
- **RxJS:** gerenciamento das requisições e dos dados assíncronos.

## Como executar o projeto

É necessário ter o [Node.js](https://nodejs.org/) e o npm instalados.

1. Abra o terminal na pasta do projeto.
2. Instale as dependências:

```bash
npm install
```

3. Inicie a aplicação:

```bash
npm start
```

4. Acesse no navegador o endereço:

```text
http://localhost:4200
```

## Estrutura do projeto

```text
src/
 └── app/
     ├── home/       # Tela principal e interface
     ├── models/     # Modelos e interfaces dos livros
     ├── services/   # Serviço de comunicação com a API
     ├── app-routing.module.ts
     └── app.module.ts
```

## API utilizada

A aplicação consome a PotterAPI para obter os dados dos livros:

https://potterapi-fedeperin.vercel.app/en/books

---

**Projeto:** HerryPedia Books  
**Versão:** 0.0.1  
**Finalidade:** Consulta e visualização de livros da saga Harry Potter.
