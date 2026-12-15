# Wanderer

> Near-Earth objects. Last seven days.

Aplicação web que lista os asteroides que passaram perto da Terra nos últimos 7 dias, usando a API **NeoWs** da NASA.

Desenvolvida como desafio técnico do processo seletivo de Front-End da **Olos Tecnologia**.

🔭 **Acesse:** https://wanderer-peach.vercel.app

---

## Sobre o nome

Os gregos antigos chamavam de _planētēs_ ("andarilhos") os corpos que vagavam entre as estrelas fixas do céu. O **Wanderer** acompanha os andarilhos de hoje: os asteroides que passam perto da Terra.

## Funcionalidades

**Pedidas no desafio**

- Lista dos asteroides dos últimos 7 dias (hoje e os 6 dias anteriores)
- Filtro por data: botões para cada um dos 7 dias e um botão "All"
- Busca pelo nome do asteroide, sem diferenciar maiúsculas de minúsculas
- Cada card mostra:
  - nome do asteroide
  - diâmetro estimado mínimo e máximo, em quilômetros
  - distância em que passou da Terra, em quilômetros
  - aviso **"Potentially hazardous"** quando o asteroide é potencialmente perigoso

**Extras**

- **Comparação de tamanho com objetos reais** (ônibus escolar, Cristo Redentor, Torre Eiffel, Pão de Açúcar, Everest...), para tornar números como "0,27 km" fáceis de imaginar
- **Ordenação** por distância, tamanho ou data
- **Resumo** da lista exibida: total, quantos são perigosos e qual passou mais perto
- **Estados de tela tratados**: carregando (skeleton), erro com botão "Try again" e "nenhum resultado" com botão "Clear filters"
- **Layout responsivo** para computador e celular
- **Acessibilidade**: rótulos para leitores de tela, foco visível no teclado e animações desligadas para quem ativou `prefers-reduced-motion` no sistema
- **Testes automáticos** das regras de negócio e da comunicação com a API

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org) (versão LTS).

```bash
# 1. Instalar as dependências
npm install

# 2. (Opcional) Configurar a chave da NASA
cp .env.example .env
# edite o .env e coloque sua chave gerada em https://api.nasa.gov

# 3. Rodar em modo de desenvolvimento
npm run dev
```

Sem uma chave própria, o app usa a `DEMO_KEY` pública da NASA, que tem um limite baixo de requisições.

### Scripts

| Comando           | O que faz                                     |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Roda o app localmente                         |
| `npm run build`   | Verifica os tipos e gera a versão de produção |
| `npm run preview` | Serve a versão de produção localmente         |
| `npm test`        | Roda os testes                                |
| `npm run lint`    | Procura erros e más práticas no código        |
| `npm run format`  | Formata o código com o Prettier               |

## Tecnologias e justificativas

| Tecnologia                   | Por quê                                                                                                                                                                                                                                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React**                    | Exigido pelo desafio. A tela é dividida em componentes pequenos, cada um com uma responsabilidade.                                                                                                                                                                                                        |
| **TypeScript**               | A resposta da NASA é grande e cheia de níveis. Os tipos descrevem tanto o formato da NASA quanto o formato usado no app, e o editor aponta erros (campo inexistente, texto no lugar de número) antes de o código rodar.                                                                                   |
| **Vite**                     | Ferramenta oficial recomendada para criar projetos React: rápida e com configuração mínima.                                                                                                                                                                                                               |
| **Tailwind CSS v4**          | Framework de estilo exigido pelo desafio. Fornece o reset de estilos, as classes utilitárias e os tokens de design (cores e fontes, no bloco `@theme`). Os componentes usam classes com nomes semânticos (`.asteroid-card`, `.hazard-badge`) definidas no `index.css`, para manter o JSX curto e legível. |
| **lucide-react**             | Dois ícones (busca e alerta) em SVG, leves e acessíveis.                                                                                                                                                                                                                                                  |
| **Vitest + Testing Library** | Testes rápidos e integrados ao Vite. Cobrem as funções de lógica, o serviço da API e o hook de carregamento.                                                                                                                                                                                              |
| **Oxlint + Prettier**        | O Oxlint (que já vem no template do Vite) aponta erros e más práticas; o Prettier padroniza a formatação.                                                                                                                                                                                                 |

**O que ficou de fora, de propósito**

- **Back-end:** a NASA já fornece os dados; o app busca direto do navegador.
- **Redux:** o estado do app é pequeno e fica em poucos lugares; `useState` resolve com menos complexidade.
- **Biblioteca de requisições (React Query, Axios):** há uma única chamada à API; `fetch` com um hook próprio é suficiente e mais fácil de acompanhar.

## Estrutura de pastas

```
src/
├── components/        # Peças da interface (o que aparece na tela)
│   ├── AsteroidCatalog.tsx   # Controles + lista; guarda busca, dia e ordenação
│   ├── AsteroidToolbar.tsx   # Busca, ordenação e botões de dia
│   ├── AsteroidCard.tsx      # Card de um asteroide
│   ├── CatalogStates.tsx     # Carregando, erro e "nenhum resultado"
│   ├── MissionStats.tsx      # Números de destaque da semana
│   ├── ObservationIntro.tsx  # Título e satélite
│   ├── Satellite.tsx         # Ilustração do satélite em SVG
│   ├── SiteHeader.tsx        # Barra do topo
│   ├── BrandMark.tsx         # Logo em SVG
│   └── Starfield.tsx         # Fundo de estrelas (feito em CSS)
├── hooks/
│   └── useAsteroids.ts       # Carrega os dados e controla carregamento/erro
├── services/
│   └── nasaApi.ts            # Comunicação com a API da NASA
├── types/
│   ├── asteroid.ts           # Formato de um asteroide no app
│   └── nasa.ts               # Formato da resposta da NASA
├── utils/                    # Funções puras (fáceis de testar)
│   ├── dates.ts              # Período dos últimos 7 dias
│   ├── mapAsteroid.ts        # Converte o formato da NASA para o do app
│   ├── filterAsteroids.ts    # Busca, filtro por dia, ordenação e resumo
│   ├── format.ts             # Formatação de números e datas
│   └── sizeComparison.ts     # Comparação de tamanho com objetos reais
├── App.tsx                   # Monta a página
├── main.tsx                  # Ponto de entrada
└── index.css                 # Estilos (Tailwind + estilos do projeto)
```

Os testes ficam ao lado de cada arquivo, com o final `.test.ts`.

## Como os dados fluem

1. Ao abrir a página, o hook `useAsteroids` calcula o período dos últimos 7 dias.
2. O serviço `fetchAsteroids` chama o endpoint `feed` da NASA com esse período e a chave da API.
3. A NASA devolve os asteroides agrupados por dia. O serviço junta tudo numa lista só e converte cada item com `mapAsteroid` (por exemplo, a distância chega como texto e vira número).
4. O hook guarda a lista no estado do React, junto com os estados de carregamento e erro.
5. A busca, o filtro por dia e a ordenação são aplicados no navegador, sobre a lista já carregada, sem novas chamadas à API.
6. Os componentes desenham um card para cada asteroide.

## Decisões e limitações

- **Datas em UTC:** a NASA organiza os dias em UTC; usar UTC evita que o dia mude conforme o fuso horário de quem abre o site.
- **Filtro local:** como os 7 dias são carregados de uma vez, filtrar no navegador é instantâneo e economiza requisições.
- **Chave da API visível no navegador:** por ser uma aplicação somente front-end, a variável `VITE_NASA_API_KEY` é incluída no código que o navegador baixa. Para a chave gratuita da NASA o risco é baixo (no máximo, alguém consumiria o limite de requisições). Em produção, o ideal seria um back-end intermediário para protegê-la.
- **Interface em inglês:** coerente com o nome do projeto e com os termos usados pela NASA.

## Processo de desenvolvimento

Este projeto foi feito com **desenvolvimento assistido por IA**.

1. **Protótipo com o Lovable:** descrevi a aplicação que imaginava (funcionalidades, acesso aos dados da NASA e layout) e o Lovable gerou o código inicial.
2. **Migração com o Claude:** com o apoio do Claude, o código foi migrado para um projeto Vite limpo, sem o template de servidor e sem os componentes não usados. Também foi reorganizado para ficar mais legível, documentado com comentários em português, coberto por testes e publicado na Vercel.

As decisões do projeto foram minhas: o conceito e o nome, as funcionalidades extras, a direção visual e as escolhas técnicas (TypeScript, sem back-end, filtro local, datas em UTC). Ao longo do processo, venho estudando cada parte do código para entender como tudo funciona.

---

Dados: [NASA Open APIs — Asteroids NeoWs](https://api.nasa.gov)
