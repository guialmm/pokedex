# Pokédex

Uma Pokédex web moderna e dinâmica, construída com React + TypeScript, consumindo dados em tempo real da [PokéAPI](https://pokeapi.co).

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Funcionalidades

- **Listagem completa**: todos os Pokémon disponíveis na PokéAPI (incluindo formas alternativas, megas e variantes regionais), com scroll infinito.
- **Busca**: por nome ou número da Pokédex.
- **Filtro por tipo**: filtre a listagem por qualquer um dos 18 tipos.
- **Página de detalhes**: artwork oficial (com alternância para versão shiny), tipos, altura, peso, experiência base, habilidades, descrição e estatísticas base com barras animadas.
- **Cadeia de evolução**: visualização completa da linha evolutiva de cada Pokémon, com imagens, ramificações (ex: Eevee) e o método de evolução (nível, item, felicidade, etc.).
- **Navegação rápida**: botões de anterior/próximo para navegar entre Pokémon sem voltar à listagem.
- **Visual dinâmico**: cards e páginas com gradientes baseados no tipo do Pokémon, animações suaves com Framer Motion e tema escuro.

## 🛠️ Tecnologias

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com)
- [PokéAPI](https://pokeapi.co) como fonte de dados

## 🚀 Rodando localmente

```bash
npm install
npm run dev
```

O app estará disponível em `http://localhost:5173`.

### Outros scripts

```bash
npm run build    # build de produção
npm run preview  # preview do build de produção
npm run lint     # lint com oxlint
```

## 📁 Estrutura

```
src/
  api/          # camada de acesso à PokéAPI (fetch + cache simples)
  components/   # componentes reutilizáveis (card, badges, stats, evolução...)
  hooks/        # hooks customizados
  pages/        # páginas (Home e detalhes do Pokémon)
  types/        # tipos TypeScript dos dados da PokéAPI
  typeColors.ts # paleta de cores por tipo de Pokémon
```

## 📝 Nota

As descrições dos Pokémon são exibidas em inglês pois a PokéAPI não disponibiliza esse campo (`flavor_text_entries`) em português.

## Autor

**Guilherme Almeida**
[@guialmm](https://github.com/guialmm)
