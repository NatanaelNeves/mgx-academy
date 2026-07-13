/* ============================================================
   Conteúdo central da landing page MGX Academy.
   Pontos a editar antes de publicar estão marcados com EDITAR.

   O FUNIL REAL: formação híbrida (evento) → a pessoa entra no
   site → conhece a plataforma → entra na Lista Fundadora (nome,
   e-mail, WhatsApp, na própria página) → é avisada quando o
   conteúdo da formação for liberado (dias após o evento) →
   acompanha os próximos lançamentos da plataforma.

   REGRAS DE COPY (não regredir):
   - A plataforma está EM CONSTRUÇÃO e a página assume isso com
     naturalidade. Não fingir que está pronta.
   - O conteúdo do primeiro treinamento AINDA NÃO EXISTE: nada de
     módulos, horas, número de aulas ou certificado.
   - Não prometer cursos/temas específicos nem datas.
   - "Gratuito" não é o diferencial — usar com muita parcimônia.
     O diferencial é: plataforma, continuidade, construção em
     público, entrar no início.
   - Um único produto: a MGX Academy. Todo o resto é conteúdo dela.
   - Todo CTA principal leva à Lista Fundadora (#lista).
   ============================================================ */

import type { IconName } from "../components/ui/Icon";

// EDITAR: endpoint do provedor de e-mail para a Lista Fundadora
// (ex.: Mailchimp, RD Station, Brevo ou formulário da Kiwify).
// Enquanto estiver vazio, o formulário só mostra a confirmação local.
export const WAITLIST_FORM_ACTION = "";

export const trustLogos = ["Petrobras", "Abrinq", "UNESCO", "Criança Esperança"];

// ============ COMO FUNCIONA (genérico — serve para qualquer visitante) ============

export const howSteps: { title: string; text: string }[] = [
  {
    title: "Entre na Lista Fundadora",
    text: "Deixe seu nome, e-mail e WhatsApp aqui no site. Leva um minuto.",
  },
  {
    title: "Receba os avisos",
    text: "A cada conteúdo liberado, você fica sabendo primeiro — sem spam.",
  },
  {
    title: "Acesse no seu ritmo",
    text: "Entre na plataforma e aproveite os conteúdos quando e onde quiser.",
  },
  {
    title: "Acompanhe a evolução",
    text: "Novas formações e materiais serão adicionados continuamente.",
  },
];

// ============ MANIFESTO — por que a MGX Academy existe ============

export const manifesto = {
  paragraphs: [
    "O Terceiro Setor produz um impacto enorme na sociedade, mas quem está à frente das organizações quase sempre aprende sozinho. Conteúdo confiável, atualizado e que sirva para a realidade de uma OSC ainda é difícil de encontrar.",
    "A MGX Academy nasceu porque acreditamos que quem trabalha no Terceiro Setor merece um lugar onde possa aprender continuamente, encontrar materiais úteis e acompanhar novas formações — sem precisar caçar informação em dezenas de lugares diferentes.",
    "Estamos dando os primeiros passos dessa construção, em público, ao lado de quem vive o setor todos os dias. Os primeiros conteúdos estão sendo preparados — e quem entrar agora será avisado antes de todo mundo quando cada novidade for ao ar.",
  ],
  signature: "— Guilherme Paraense, fundador da MGX Academy",
  chips: [
    "Feita por quem vive o setor",
    "Construída em público",
    "Você acompanha desde o início",
  ],
};

// ============ A PLATAFORMA — o que está sendo montado ============

export const ecosystem: { icon: IconName; label: string }[] = [
  { icon: "book", label: "Cursos completos" },
  { icon: "clock", label: "Treinamentos rápidos" },
  { icon: "template", label: "Biblioteca de modelos" },
  { icon: "projects", label: "Templates e documentos" },
  { icon: "calculator", label: "Ferramentas práticas" },
  { icon: "handshake", label: "Eventos e formações presenciais" },
  { icon: "spark", label: "Especialistas convidados" },
  { icon: "users", label: "Comunidade" },
  { icon: "certificate", label: "Certificados" },
  { icon: "growth", label: "Atualizações constantes" },
];

// ============ CATÁLOGO (plataforma em construção) ============

// Roadmap honesto: comunica construção sem prometer nada específico.
// O primeiro item (featured) é o treinamento que abrirá a plataforma.
export const roadmap: {
  icon: IconName;
  tag: string;
  status: string;
  desc: string;
  featured?: boolean;
}[] = [
  {
    icon: "book",
    tag: "Primeiro treinamento",
    status: "Em preparação",
    desc: "Será liberado sem custo. Quem está na lista recebe o acesso primeiro.",
    featured: true,
  },
  {
    icon: "growth",
    tag: "Nova formação",
    status: "Em planejamento",
    desc: "Estamos trabalhando nos próximos conteúdos da plataforma.",
  },
  {
    icon: "template",
    tag: "Biblioteca",
    status: "Em construção",
    desc: "Modelos, documentos e ferramentas serão adicionados continuamente.",
  },
  {
    icon: "spark",
    tag: "Especialistas",
    status: "Novos convidados",
    desc: "Estamos reunindo profissionais que vivem o Terceiro Setor.",
  },
  {
    icon: "users",
    tag: "Comunidade",
    status: "No horizonte",
    desc: "Um espaço para organizações trocarem experiências entre si.",
  },
];

// ============ PRIMEIRO TREINAMENTO (#treinamento) — a única seção sobre ele ============

export const firstTraining = {
  eyebrow: "Primeiro conteúdo · em preparação",
  title: "Um treinamento completo para abrir a plataforma",
  text: "O primeiro conteúdo da MGX Academy será um treinamento sobre captação de recursos para OSCs — e será liberado sem custo. Está sendo preparado agora; assim que for publicado, quem está na Lista Fundadora recebe o acesso antes da divulgação pública.",
  points: [
    "Liberado sem custo, como primeira experiência da plataforma",
    "Aviso por e-mail e WhatsApp no dia da liberação",
    "Assista no seu ritmo, de onde quiser",
  ],
  ctaTitle: "Quer ser avisado?",
  ctaText:
    "Entre na Lista Fundadora e receba o link de acesso assim que o treinamento for publicado — junto com as novidades da construção da plataforma.",
  ctaButton: "Quero ser avisado",
};

// ============ QUEM ESTÁ POR TRÁS ============

export const behindIntro =
  "A MGX Academy nasceu da experiência prática de quem vive diariamente os desafios da gestão do Terceiro Setor. O projeto é liderado por Guilherme Paraense, profissional com atuação direta em organizações da sociedade civil desde 2008 — e vai crescer com especialistas convidados de diferentes áreas, anunciados a cada novo conteúdo.";

// Foto: salvar a imagem real como public/guilherme.jpg (o componente
// usa a foto se ela existir e cai para as iniciais se não existir).
export const founder = {
  initials: "GP",
  name: "Guilherme Paraense",
  role: "Fundador · CRA/CE 09806",
  bio: "Administrador e bacharel em Contabilidade, com MBA em Administração Financeira (Unifor) e pós em Licitações e Contratações Públicas. Trabalha com OSCs desde 2008, é especialista na plataforma Transferegov e sócio-fundador da MGX Consultoria.",
  photo: "public\guilherme.jpg",
};

// Áreas que terão especialistas convidados — de forma genérica,
// sem apresentar pessoas que ainda não estão confirmadas.
export const guestAreas: { icon: IconName; area: string }[] = [
  { icon: "target", area: "Captação de Recursos" },
  { icon: "scale", area: "Prestação de Contas" },
  { icon: "calculator", area: "Contabilidade" },
  { icon: "monitor", area: "Comunicação" },
  { icon: "shield", area: "Governança" },
];

// EDITAR: substituir pelos depoimentos reais (nome, organização, cargo, iniciais).
export const testimonials = [
  {
    quote:
      "Organizamos a documentação e conseguimos nosso primeiro edital depois de anos tentando. O método deu clareza ao que era só tentativa.",
    name: "〔Nome〕",
    org: "〔Organização〕",
    role: "Dirigente de OSC",
    initials: "〔〕",
    highlight: "1º edital aprovado",
  },
  {
    quote:
      "A parte de prestação de contas tirou um peso enorme. Pela primeira vez encerramos uma parceria sem medo de glosa.",
    name: "〔Nome〕",
    org: "〔Organização〕",
    role: "Coordenadora financeira",
    initials: "〔〕",
    highlight: "Parceria sem glosa",
  },
  {
    quote:
      "Saímos de uma única fonte de recurso para três frentes de captação rodando ao mesmo tempo. Mudou o jogo da nossa OSC.",
    name: "〔Nome〕",
    org: "〔Organização〕",
    role: "Gestor de projetos",
    initials: "〔〕",
    highlight: "3 frentes de captação",
  },
];

// ============ VISÃO — "estamos apenas começando" ============

export const vision: { icon: IconName; text: string }[] = [
  { icon: "book", text: "Novos cursos e formações em desenvolvimento" },
  { icon: "clock", text: "Treinamentos sendo adicionados continuamente" },
  { icon: "download", text: "Biblioteca de materiais e documentos crescendo" },
  { icon: "template", text: "Templates e modelos prontos para usar" },
  { icon: "calculator", text: "Ferramentas práticas de gestão" },
  { icon: "handshake", text: "Eventos e formações presenciais" },
  { icon: "users", text: "Uma comunidade de OSCs trocando experiências" },
  { icon: "spark", text: "Cada novidade anunciada primeiro à Lista Fundadora" },
];

// ============ LISTA FUNDADORA (o centro da página) ============

export const waitlist = {
  eyebrow: "Lista Fundadora",
  title: "Faça parte da MGX Academy desde o início",
  text: "Você está conhecendo a Academy no início da sua história. Quem entra agora acompanha toda a evolução da plataforma — dos primeiros conteúdos às próximas formações — e recebe cada novidade antes de todo mundo.",
  benefits: [
    {
      icon: "spark" as IconName,
      text: "Novidades antes de todo mundo",
    },
    {
      icon: "clock" as IconName,
      text: "Acesso aos conteúdos assim que forem publicados",
    },
    {
      icon: "handshake" as IconName,
      text: "Convites para novas formações",
    },
    {
      icon: "download" as IconName,
      text: "Materiais exclusivos",
    },
    {
      icon: "growth" as IconName,
      text: "Atualizações da construção da plataforma",
    },
    {
      icon: "checklist" as IconName,
      text: "Participação nas próximas novidades",
    },
  ],
  fields: {
    name: "Nome completo",
    email: "Melhor e-mail",
    whatsapp: "WhatsApp",
    org: "Nome da organização (opcional)",
    role: "Cargo (opcional)",
  },
  button: "Quero fazer parte desde o início",
  success:
    "Que bom ter você aqui! A partir de agora, você recebe cada novidade da Academy em primeira mão — inclusive o aviso no dia em que o primeiro conteúdo for liberado.",
  privacy: "Sem spam. Seus dados ficam seguros e você sai da lista quando quiser.",
};

// ============ FAQ ============

export const faqs = [
  {
    q: "O que é a MGX Academy?",
    a: "Uma plataforma de educação continuada para o terceiro setor, em construção. A ideia é simples: um lugar que vai reunir formações, cursos, modelos de documentos e ferramentas — e que cresce com o tempo, ao lado de quem entra agora.",
  },
  {
    q: "A plataforma já está no ar?",
    a: "Está sendo construída — e preferimos assumir isso com naturalidade a fingir que está pronta. Os primeiros conteúdos estão em preparação, e quem está na Lista Fundadora acompanha cada liberação em primeira mão.",
  },
  {
    q: "Qual será o primeiro conteúdo?",
    a: "Um treinamento sobre captação de recursos para OSCs, que será liberado sem custo. Quem está na Lista Fundadora recebe o link de acesso assim que ele for publicado.",
  },
  {
    q: "Quanto custa?",
    a: "O cadastro na Lista Fundadora não custa nada, e o primeiro treinamento será liberado sem custo. As próximas formações e cursos serão anunciados um a um, sempre primeiro para os membros fundadores.",
  },
  {
    q: "Como vou saber das novidades?",
    a: "Avisamos por e-mail e WhatsApp todo mundo que está na Lista Fundadora — por isso pedimos esses contatos no cadastro. Sem spam: só o que importa.",
  },
  {
    q: "O que ganho entrando agora?",
    a: "Você acompanha o nascimento da plataforma, recebe os conteúdos assim que forem publicados, ganha convites para as novas formações e participa das decisões sobre o que vem a seguir. Entrar cedo é justamente a vantagem.",
  },
  {
    q: "A plataforma serve para qualquer OSC?",
    a: "Serve para organizações da sociedade civil de qualquer área e tamanho — e também para conselheiros, contadores e consultores que trabalham com o terceiro setor.",
  },
];
