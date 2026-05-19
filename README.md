# Pokédex - AP2 de DAOC

**Aluno:** Braian Siebel
**Curso:** Análise e Desenvolvimento de Sistemas (ADS)
**Instituição:** ULBRA

Este repositório contém o código da Avaliação Prática 2 (AP2) da disciplina de Desenvolvimento de Aplicação Orientada a Componentes. 

O objetivo do projeto foi construir um catálogo interativo consumindo dados de uma API REST pública. Optei por fazer uma Pokédex simples, listando os 150 primeiros Pokémons. O projeto foca em componentização, uso de custom hooks e gerenciamento de estados locais.

## Tecnologias utilizadas
- React (via Vite)
- Tailwind CSS v4 para estilização e responsividade
- Hooks (`useState`, `useEffect`)
- Abstração de requisições com Custom Hook (`useFetch`)

## Como rodar o projeto
1. Descompacte a pasta do projeto.
2. Abra o terminal na raiz da pasta.
3. Rode `npm install` para instalar as dependências.
4. Rode `npm run dev` para iniciar o servidor de desenvolvimento.
5. Acesse o link gerado no terminal (por padrão, http://localhost:5173).

## Sobre a API
Foi utilizada a **PokeAPI** (https://pokeapi.co/), que é totalmente pública e não exige chave de autenticação.
- O endpoint principal utilizado para a listagem inicial foi: `https://pokeapi.co/api/v2/pokemon?limit=150`
- As imagens e os tipos (fogo, água, etc.) são renderizados dinamicamente dentro do componente `ItemCard`, puxando a URL individual que a API fornece na listagem geral.