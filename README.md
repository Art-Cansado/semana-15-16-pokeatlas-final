# PokéAtlas — Entregável 8 — Semana 15/16

**Repositório:** [https://github.com/Art-Cansado/semana-15-16-pokeatlas-final](https://github.com/Art-Cansado/semana-15-16-pokeatlas-final)

Explore Pokémon, consulte características e monte uma coleção de favoritos. Projeto final de Desenvolvimento de Interfaces Dinâmicas e Reativas, desenvolvido por Arthur Gabriel.

**Aplicação online:** [https://pokeatlas-arthur.vercel.app/](https://pokeatlas-arthur.vercel.app/)

**Status:** publicado em produção na Vercel, sem exigir login para visitar. Código-fonte disponível neste repositório; o link da aplicação online está acima.

## O projeto

PokéAtlas é uma SPA responsiva com busca por nome ou número, páginas de detalhes, favoritos salvos no navegador e temas claro e escuro. A interface apresenta feedback de carregamento, falha de rede e resultado não encontrado. O projeto integra os fundamentos trabalhados nas atividades anteriores em uma aplicação organizada.

## Funcionalidades

- Navegação entre Início, Explorar, Favoritos e Sobre, com links ativos.
- Busca na PokeAPI e detalhes em `/pokemon/:id`.
- Nome, ID, tipos, imagem, peso, altura, atributos base e habilidades.
- Favoritos locais com adição, remoção e estado vazio.
- Tema compartilhado com Context API e preferência em localStorage.
- Cancelamento de chamadas anteriores e no unmount.
- Alternativa textual para imagem indisponível, labels e feedback de formulário.

## Telas

Capturas reais da aplicação publicada. Desktop: 1363 px de largura. Mobile: layout responsivo a 454 px de largura CSS, conferido no navegador.

### Desktop

![PokéAtlas no desktop](docs/screenshots/desktop.jpg)

### Mobile

<img src="docs/screenshots/mobile.jpg" alt="PokéAtlas em largura móvel de 454 pixels CSS" width="360" />

## Tecnologias

React com componentes funcionais e hooks; Vite; JavaScript; React Router DOM 7; Tailwind CSS 3.4.17; Fetch API; Context API; localStorage; ESLint.

## Rodar localmente

Requisitos: Node.js 22.12+ ou 24 LTS, npm e internet para a API e as ilustrações. Não exige chave de API.

```bash
npm ci
npm run dev
```

Abra o endereço que o Vite exibir. Para conferir o código e a versão de produção:

```bash
npm run lint
npm run build
npm run preview
```

## Organização

| Pasta | Conteúdo |
| --- | --- |
| src/components | Elementos de interface e layout reutilizáveis |
| src/pages | Home, Explorar, Detalhes, Favoritos, Sobre e 404 |
| src/services | Fetch, validação e erros HTTP |
| src/contexts | Tema e favoritos compartilhados |
| src/hooks | Acesso aos contexts e gerenciamento de requisições |

BrowserRouter envolve o App. Layout mantém Header, Footer e Outlet. As páginas compartilham estado via contexts; serviços não dependem de componentes visuais. Tema e favoritos usam chaves separadas de armazenamento. Os favoritos armazenam apenas os dados necessários à coleção, sem salvar o JSON inteiro da API.

## Rotas

| Caminho | Página |
| --- | --- |
| / | Início com Pokémon em destaque |
| /explorar | Busca por nome ou número |
| /pokemon/:id | Detalhes dinâmicos |
| /favoritos | Coleção local |
| /sobre | Projeto e créditos |
| Outros caminhos | Página não encontrada |

## API e resiliência

Serviço público: `https://pokeapi.co/api/v2/pokemon/{nome-ou-id}`. O código verifica response.ok, trata 404 separadamente e usa try/catch para falhas de rede ou JSON. AbortController evita que chamadas antigas substituam resultados novos. Peso e altura são convertidos para kg e m. A falha de uma imagem não impede a leitura dos dados. A API e as imagens dependem da disponibilidade dos serviços externos.

## Publicar na Vercel

1. Envie esta pasta para seu próprio repositório GitHub, sem node_modules ou dist.
2. Importe o repositório na Vercel e mantenha o preset Vite.
3. Use `npm run build` e diretório de saída `dist`; selecione Node.js 24 se necessário.
4. Publique e registre o endereço público no início deste README e na entrega.

O `vercel.json` fornece fallback para index.html, preservando os assets. Não é preciso criar variáveis de ambiente.

## Publicar na Netlify

Conecte o repositório, use `npm run build` e publique `dist`. `netlify.toml` contém essa configuração. `public/_redirects` contém `/* /index.html 200` e é copiado para dist pelo Vite, permitindo acessar e atualizar rotas internas diretamente.

## Verificações da publicação

Conferido no endereço público: carregamento inicial; busca de Eevee e Bulbasaur; estado não encontrado; limpeza; acesso e atualização de `/pokemon/25`; adição e remoção de favorito; persistência do favorito e do tema após recarregar; ausência de rolagem horizontal em 1363 e 454 px de largura CSS.

O build de produção foi executado na Vercel com ESLint sem avisos. Os testes automatizados locais cobriram também falha de rede, cancelamento de respostas antigas e recuperação de armazenamento inválido.

### Roteiro para repetir a conferência

- Abrir o endereço público em janela sem autenticação.
- Acessar `/pokemon/25` diretamente e atualizar; deve renderizar os detalhes.
- Navegar pelo menu e pelo histórico, conferindo o link ativo.
- Pesquisar um nome real, um inexistente e simular falha de rede.
- Adicionar e remover favorito, recarregar e conferir persistência.
- Alternar o tema, navegar e recarregar.
- Conferir em desktop e celular, incluindo ausência de rolagem horizontal.
- Conferir as capturas incluídas e o link público no início deste README.

## Limitações

Sem backend próprio, login ou sincronização entre dispositivos. Limpar os dados do navegador remove favoritos e tema. Quando localStorage está bloqueado, a interface funciona na sessão sem garantir persistência. Não é uma aplicação offline. As buscas usam nomes oficiais em inglês ou números.

## Reflexão

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto publicado permite que outra pessoa use o resultado e veja como as decisões de código aparecem na experiência real. Isso demonstra capacidade de concluir o ciclo de desenvolvimento, cuidar da navegação, lidar com erros e entregar algo acessível. A documentação mostra como executar, manter e avaliar o trabalho, tornando mais fácil para recrutadores e equipes compreenderem o projeto.

O README geralmente é a apresentação inicial do repositório: reúne o problema, a solução, as tecnologias, as imagens e o link da aplicação. Ele orienta uma avaliação rápida antes da leitura do código. Um texto claro e honesto ajuda a comunicar o valor e os limites do projeto; publicação e documentação complementam a qualidade da implementação, sem substituí-la.

## Créditos e referências

Dados e ilustrações: [PokeAPI](https://pokeapi.co/docs/v2). Pokémon e personagens pertencem aos respectivos titulares; aplicação educacional.

- [React](https://react.dev/)
- [React Router](https://reactrouter.com/start/declarative/routing)
- [Tailwind CSS 3](https://v3.tailwindcss.com/docs/guides/vite)
- [Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- [Vite na Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)
