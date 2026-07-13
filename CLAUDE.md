# CLAUDE.md — Landing Page MGX Academy

Contexto do projeto para o Claude Code. Leia antes de editar.

## O que é este projeto
Landing page de lançamento da **MGX Academy** — uma **plataforma de educação contínua para o terceiro setor** ("Netflix de cursos para OSCs"). Público: dirigentes e gestores de OSC, conselheiros e contadores do terceiro setor.

**IMPORTANTE — a página NÃO é uma página de vendas de um curso.** Ela vende a **visão da plataforma**: um ecossistema que cresce curso a curso, construído em público. O visitante deve pensar "vale a pena entrar agora porque isso vai ficar cada vez maior".

**O FUNIL REAL (contexto de negócio — NÃO aparece na copy):** há uma formação híbrida (evento) da MGX; ao final, o Guilherme apresenta a Academy → a pessoa entra no site. MAS **a página é escrita de forma genérica**: serve igualmente para quem veio do evento e para quem chegou por qualquer outro canal, e continua fazendo sentido depois que o conteúdo for liberado. **Não mencionar o evento/formação presencial na copy** ("participou do encontro" etc. é proibido — quem não foi se sente excluído e a página envelhece).

**A frase que define tudo:** "A MGX Academy não está lançando um curso. Está lançando uma plataforma. O primeiro treinamento é só a primeira experiência dentro dela."

**PONTO CRÍTICO DE HONESTIDADE:** a plataforma está EM CONSTRUÇÃO e **o conteúdo do primeiro treinamento ainda não existe** (nem os próximos cursos). A página assume isso com naturalidade — vende a ideia e o "entrar no início", não finge estar pronta. Por isso: **nada de módulos, carga horária, número de aulas ou certificado do treinamento**; a palavra **"gratuito" é usada com parcimônia** (preferir "sem custo", e só onde importa); a Lista Fundadora é **o verdadeiro produto da página**.

**Objetivos da página (nesta ordem — e só isso):**
1. **Apresentar a plataforma**: hero ("O começo de uma nova plataforma de educação para o Terceiro Setor"), ecossistema em 10 blocos, manifesto.
2. **Criar gatilhos honestos**: construção em público, entrar no início, catálogo-roadmap "O que está sendo construído" (5 cards: Primeiro treinamento · Em preparação [destaque] / Nova formação · Em planejamento / Biblioteca · Em construção / Especialistas · Novos convidados / Comunidade · No horizonte), seção "Estamos apenas começando".
3. **Captar leads**: TODO CTA principal leva à Lista Fundadora (`#lista`). Não há link de Kiwify nesta fase — o aviso de liberação vai por e-mail/WhatsApp para a base.
4. **UMA seção sobre o primeiro treinamento** (`#treinamento`): tema (captação de recursos para OSCs), sem custo, em preparação, aviso no dia — e mais nada. Não espalhar o treinamento pelo resto da página.

**Quem está por trás**: a Academy é liderada pelo **Guilherme Paraense** (fundador, foto em `public/guilherme.jpg` com fallback para iniciais) + **especialistas convidados** por área (cards genéricos "Em breve" — não inventar nomes de pessoas que ainda não existem).

**REGRAS DE COPY (importantes — não regredir):**
- **Sem datas específicas** de lançamento (nada de anos ou prazos). Preferir "em desenvolvimento", "em breve", "passo a passo".
- **Não prometer cursos com nome/tema** que ainda não foram definidos — usar placeholders elegantes ("Nova formação", "Em planejamento").
- **Não descrever o conteúdo do treinamento** (módulos, horas, aulas, certificado) enquanto ele não existir de fato.
- **"Gratuito" com muita parcimônia** — o FAQ responde "Quanto custa?" com "não custa nada/sem custo", sem martelar a palavra.
- **Tom humano e conversado**, sem clichê de infoproduto, sem urgência fake, sem promessas vazias. Se um texto parecer "bonito, mas vazio", reescrever.
- **Um único produto: a plataforma.** Formação, biblioteca, cursos e especialistas são conteúdos DELA — nunca tratar o treinamento como "o produto".

Gatilhos usados com sobriedade: antecipação, pertencimento, construção em público, exclusividade da lista fundadora, autoridade — **sem urgência fake**. A entrega do treinamento será externa (**Kiwify**), mas **nesta fase a página não linka para a Kiwify**: o cadastro acontece no próprio site e o link de acesso será enviado por e-mail/WhatsApp quando o treinamento for liberado. Não há venda direta — nada de preço, garantia ou parcelamento na página.

## Stack e arquitetura
Projeto em **React 18 + TypeScript + Vite**, estilizado com **Tailwind CSS v4** e animado com **Framer Motion**. (A versão antiga era um HTML único; o arquivo `MGX_Academy_Pagina_de_Vendas.html` ficou mantido **apenas como referência de conteúdo/copy** — não é mais o site.)

- `index.html` — shell do Vite (monta `#root`, carrega Google Fonts).
- `src/main.tsx` — entrypoint React.
- `src/index.css` — Tailwind (`@import "tailwindcss"`) + tokens de marca em `@theme` + utilitários de assinatura (pinstripe, cantos, shine, etc.).
- `src/App.tsx` — compõe as seções na ordem.
- `src/data/content.ts` — **toda a copy e os dados ficam aqui** (textos, módulos, depoimentos, preço, FAQ…). É o primeiro lugar para editar conteúdo.
- `src/components/` — uma seção por arquivo; subpasta `ui/` com primitivos reutilizáveis (`Button`, `Reveal`, `SectionHead`, `Eyebrow`, `CountUp`, `Icon`).

### Como rodar
- `npm install` (uma vez)
- `npm run dev` — desenvolvimento em `http://localhost:5173`
- `npm run build` — type-check + build de produção em `/dist`
- `npm run preview` — serve o build

## Regras importantes
- **Centralize conteúdo em `src/data/content.ts`.** Não cravar textos soltos nos componentes quando puderem morar nos dados.
- **Não use localStorage/sessionStorage.**
- **Respeite os tokens do tema** (definidos em `@theme` no `index.css`) em vez de cravar cores/hex soltos. Use as classes utilitárias do Tailwind com os nomes da marca (`bg-navy-deep`, `text-gold`, `bg-paper-2`, etc.).
- **Tom institucional e sóbrio, NÃO apelativo.** O público é do setor público/terceiro setor e desconfia de marketing exagerado. Autoridade e credibilidade primeiro — sem urgência fake, contadores regressivos, "vagas acabando", excesso de emoji ou exclamação.
- Toda animação deve respeitar `prefers-reduced-motion` (os utilitários e o componente `Reveal` já tratam).
- Mantenha a página **responsiva** (mobile-first; breakpoints do Tailwind `sm`/`md`/`lg`).
- Português do Brasil.

## Identidade visual (tokens em `@theme` no `index.css`)
- Azul-marinho: `--color-navy-deep:#0B1A38`, `--color-navy:#14264B`, `--color-navy-soft:#1C3160`
- Dourado (destaque/CTAs): `--color-gold:#D4A23C`, `--color-gold-bright:#E9C173`
- Fundos claros: `--color-paper:#F6F3EC`, `--color-paper-2:#EEEADF`
- Texto: `--color-ink:#16203A`, secundário `--color-muted:#5B6478`
- Tipografia: **Spectral** (títulos, serif) + **Inter** (corpo)
- Assinaturas da marca (utilitários em `index.css`): molduras de canto (`.corner` + `.corner-tl/tr/bl/br`), textura de listras diagonais (`.bg-pinstripe`), fina régua dourada no topo de blocos escuros (`.rule-gold-top`), texto dourado em gradiente (`.gold-text`), brilho de varredura nos CTAs (`.btn-shine`). **Não** use barras/listras genéricas além dessas.

## Estrutura das seções (ordem em `App.tsx`)
Preloader (intro de marca) → Header (sticky, com scroll-spy; CTA "Quero fazer parte" → `#lista`) → Hero (`#topo`, "O começo de uma nova plataforma…" + linha sobre o primeiro treinamento sem custo; sem faixa de números) → Marquee de credibilidade → **Como funciona** (`#como-funciona`, 4 passos genéricos: entre na lista → receba avisos → acesse no seu ritmo → acompanhe a evolução) → **A plataforma** (`#plataforma`, paper-2, ecossistema em 10 blocos) → **Manifesto** (navy: "por que a MGX Academy existe", com placeholder de foto real) → **Catálogo** (`#catalogo`, navy: fileira-roadmap única "O que está sendo construído", 5 cards com o Primeiro treinamento em destaque) → **Primeiro treinamento** (`#treinamento`, `Formation.tsx`: a ÚNICA seção dedicada ao treinamento — 3 pontos + card CTA → `#lista`) → **Quem está por trás** (`#quem-somos`, card do fundador com foto + 5 cards de área "Em breve") → Depoimentos → **Visão** ("Estamos apenas começando", `Vision.tsx`) → **Lista Fundadora** (`#lista`, 6 benefícios + formulário de 5 campos) → FAQ → CTA final ("Quero fazer parte desde o início" + "Entenda como funciona") → Rodapé. Há também a barra de progresso de scroll (topo), o CTA fixo no rodapé mobile e os dots de navegação lateral (desktop).

## O que ainda falta editar (pontos marcados no código com `EDITAR`)
1. **Formulário da Lista Fundadora** — `WAITLIST_FORM_ACTION` em `src/data/content.ts` (hoje vazio: o form só mostra confirmação local). Apontar para o provedor de e-mail real (Mailchimp/RD/Brevo/Kiwify) e remover o `preventDefault` em `src/components/Waitlist.tsx`. **É o item mais crítico: sem ele, os leads não são salvos.**
2. **Quando o conteúdo da formação for liberado** — disparar e-mail/WhatsApp para a base com o link da Kiwify; atualizar o card `formationCard` (status "Disponível") e, aí sim, descrever o conteúdo real (módulos/horas) e reapontar CTAs.
3. **Foto do fundador** — salvar a foto real do Guilherme como `public/guilherme.jpg` (o componente `Team.tsx` já a usa automaticamente; sem o arquivo, mostra as iniciais).
4. **Foto do manifesto** — trocar o placeholder em `src/components/Manifesto.tsx` por foto real de bastidores (humanização).
5. **Roadmap do catálogo** — quando os próximos conteúdos forem definidos, evoluir os cards genéricos em `roadmap` (`src/data/content.ts`).
6. **Vídeo da prévia** — `src` do iframe em `src/components/VideoModal.tsx` (hoje é placeholder do YouTube).
7. **Depoimentos** — substituir `〔Nome〕`/`〔Organização〕` em `testimonials`.
8. **Rodapé** — contato (WhatsApp/e-mail) e CNPJ reais em `src/components/Footer.tsx`.
9. **Logo** — opcional: trocar o wordmark "MGX Academy" do `Header.tsx` pelo logo oficial (`<img src="/logo-mgx.png">`, colocando o arquivo em `public/`).

## Como ajudar
- O usuário pedirá mudanças em linguagem simples ("troca o preço", "põe o logo", "deixa o topo mais escuro"). Conteúdo quase sempre está em `src/data/content.ts`; estilo/layout, no componente da seção (nome autoexplicativo em `src/components/`).
- Ao mexer no visual, **respeite os tokens do tema** e os utilitários de assinatura — não introduza cores ou padrões fora do sistema.
- Depois de alterar, rode `npm run build` para garantir que o TypeScript continua passando.
