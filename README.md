# Receitas Zero Lactose

[receitas.santiago.dev.br](https://receitas.santiago.dev.br)

Um site estático para guardar as receitas que testei e de que gostei. Feito com Nuxt 4, Nuxt Content 3 e Tailwind CSS, hospedado no Cloudflare Pages.

Poderia ser uma nota no meu celular? Sim! Mas aí qual seria a graça?

## Desenvolvimento local

O projeto usa Node.js 24. Com o nvm instalado, rode os comandos na raiz do repositório.

```sh
nvm use
npm ci
npm run dev
```

A página inicial abre uma receita aleatória. Acesse [o menu local](http://localhost:3000/menu) para ver todas as receitas.

## Como adicionar uma receita

Crie um arquivo Markdown em `content/pt-BR/` e use as pastas para organizar o menu. O Nuxt Content gera o índice automaticamente a partir dos arquivos e usa o campo `title` como nome da receita.

Por exemplo, `content/pt-BR/doces/bolo-de-cenoura.md` aparece em **Doces** e fica disponível em `/doces/bolo-de-cenoura`.

```md
---
title: Bolo de Cenoura
---

### Ingredientes

- 3 cenouras

### Modo de preparo

Descasque e pique as cenouras.
```

## Geração e publicação

- `npm run generate` gera o site estático em `.output/public`.
- `npm run preview` gera o site e inicia uma prévia local com o Wrangler.
- `npm run deploy` gera o site e o publica no projeto `receitas-zero-lactose` do Cloudflare Pages. Para publicar, autentique o Wrangler na conta com acesso ao projeto.
