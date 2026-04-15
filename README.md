# WorldExplorer

Portal de consulta de países desenvolvido com Next.js 14 e App Router, consumindo a [RestCountries API](https://restcountries.com).

## Funcionalidades

- Busca de países por nome
- Exibição de bandeira (emoji + imagem SVG), capital, população e região
- Página dedicada com sub-região, idiomas, moedas e fusos horários
- Rota `/sobre` com informações do projeto

## Configuração da variável de ambiente

Crie o arquivo `.env.local` na raiz do projeto com o seguinte conteúdo:

```
NEXT_PUBLIC_API_URL=https://restcountries.com/v3.1
```

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura do Projeto

```
worldexplorer/
├── app/
│   ├── page.tsx            - Tela principal com busca
│   ├── layout.tsx          - Layout raiz
│   ├── globals.css
│   ├── sobre/
│   │   └── page.tsx        - Rota /sobre
│   └── pais/
│       └── [name]/
│           └── page.tsx    - Rota dinâmica /pais/:name
├── components/
│   ├── CountryCard.tsx     - Exibe dados do país
│   └── SearchBar.tsx       - Campo de busca
├── .env.local
└── README.md
```

## Tecnologias

- [Next.js 14](https://nextjs.org/) — App Router
- [RestCountries API](https://restcountries.com) — Dados dos países (gratuita, sem autenticação)
