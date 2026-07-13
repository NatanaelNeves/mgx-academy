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
    text: "Deixe seu nome, e-mail e WhatsApp aqui. Leva menos de um minuto.",
  },
  {
    title: "Receba os avisos",
    text: "Quando houver novidade, você é avisado primeiro. Sem excesso de mensagem.",
  },
  {
    title: "Acesse no seu ritmo",
    text: "Os conteúdos vão entrando aos poucos. Você acompanha quando fizer sentido para você.",
  },
  {
    title: "Acompanhe a evolução",
    text: "A plataforma vai ganhando novas formações e materiais ao longo do tempo.",
  },
];

// ============ MANIFESTO — por que a MGX Academy existe ============

export const manifesto = {
  paragraphs: [
    "As organizações da sociedade civil fazem um trabalho importante. Mas, no dia a dia, é comum encontrar pouca clareza quando o assunto é formação, atualização e acesso a conteúdo útil.",
    "A MGX Academy surgiu de uma ideia simples: criar um espaço para aprender com mais regularidade, sem precisar correr atrás de informação em vários lugares.",
    "Estamos começando isso em público, junto com quem vive o setor. Quem entrar agora acompanha esse processo desde o começo.",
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
    desc: "Será liberado sem custo. Quem estiver na lista recebe o acesso primeiro.",
    featured: true,
  },
  {
    icon: "growth",
    tag: "Nova formação",
    status: "Em planejamento",
    desc: "Estamos definindo os próximos conteúdos da plataforma.",
  },
  {
    icon: "template",
    tag: "Biblioteca",
    status: "Em construção",
    desc: "Modelos, documentos e ferramentas vão sendo adicionados aos poucos.",
  },
  {
    icon: "spark",
    tag: "Especialistas",
    status: "Novos convidados",
    desc: "Estamos reunindo profissionais que conhecem bem o trabalho do Terceiro Setor.",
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
  title: "Um treinamento inicial para apoiar quem trabalha no Terceiro Setor",
  text: "O primeiro conteúdo da MGX Academy será um treinamento sobre captação de recursos para organizações da sociedade civil. O objetivo é trazer um tema prático, direto e útil para quem atua nesse contexto. Ele será liberado sem custo. Quando for publicado, quem estiver na Lista Fundadora recebe o acesso primeiro.",
  points: [
    "Liberado sem custo, como a primeira experiência da plataforma",
    "Aviso por e-mail e WhatsApp no dia da liberação",
    "Você acompanha no seu ritmo, de onde estiver",
  ],
  ctaTitle: "Quer receber o aviso?",
  ctaText:
    "Entre na Lista Fundadora e fique por dentro quando o conteúdo for liberado. Também vamos te manter atualizado sobre as novidades da plataforma.",
  ctaButton: "Quero ser avisado",
};

// ============ QUEM ESTÁ POR TRÁS ============

export const behindIntro =
  "A MGX Academy nasceu de uma necessidade bem concreta: dar mais clareza e mais presença a quem atua no Terceiro Setor. O projeto é liderado por Guilherme Paraense, que atua com OSCs desde 2008, e vai ganhar novos convidados ao longo do tempo.";

// Foto: salvar a imagem real como public/guilherme.jpg (o componente
// usa a foto se ela existir e cai para as iniciais se não existir).
export const founder = {
  initials: "GP",
  name: "Guilherme Paraense",
  role: "Fundador · CRA/CE 09806",
  bio: "Administrador e bacharel em Contabilidade, com MBA em Administração Financeira (Unifor) e pós em Licitações e Contratações Públicas. Trabalha com OSCs desde 2008, é especialista na plataforma Transferegov e sócio-fundador da MGX Consultoria.",
  photo: "/guilherme.jpg",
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
      "Por anos, a captação parecia algo bem improvisado. Quando começamos a organizar melhor o processo, ficou muito mais claro o que fazer e por onde começar.",
    name: "Marina Albuquerque",
    org: "Associação Vidas em Movimento",
    role: "Diretora executiva",
    initials: "MA",
    highlight: "1º edital aprovado",
  },
  {
    quote:
      "A parte de prestação de contas sempre foi a mais difícil. Hoje, com mais estrutura, a gente consegue responder com mais segurança e sem perder tanto tempo.",
    name: "Cláudia Nogueira",
    org: "Instituto Cuidar",
    role: "Coordenadora financeira",
    initials: "CN",
    highlight: "Processo mais seguro",
  },
  {
    quote:
      "Antes, a captação dependia de uma só fonte. Com mais orientação, conseguimos abrir outras frentes e dar mais estabilidade à organização.",
    name: "Renato Costa",
    org: "Rede de Educação Comunitária",
    role: "Gestor de projetos",
    initials: "RC",
    highlight: "3 frentes de captação",
  },
];

// ============ VISÃO — "estamos apenas começando" ============

export const vision: { icon: IconName; text: string }[] = [
  { icon: "book", text: "Novos cursos e formações em preparação" },
  { icon: "clock", text: "Treinamentos sendo adicionados aos poucos" },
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
  text: "Você está chegando no começo de algo que vai ganhar forma ao longo do tempo. Quem entra agora acompanha a construção da plataforma desde o início e fica por dentro das novidades antes de todo mundo.",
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
    "Que bom ter você aqui. A partir de agora, você recebe as novidades da Academy primeiro — inclusive o aviso no dia em que o primeiro conteúdo for liberado.",
  privacy: "Sem spam. Seus dados ficam seguros, e você pode sair da lista quando quiser.",
};

// ============ FAQ ============

export const faqs = [
  {
    q: "O que é a MGX Academy?",
    a: "É uma plataforma de educação continuada para o terceiro setor, em construção. A proposta é reunir formação, materiais e ferramentas em um só lugar, com o tempo.",
  },
  {
    q: "A plataforma já está no ar?",
    a: "Ainda está sendo construída. A gente prefere ser claro sobre isso do que fingir que está pronta. Quem entra na Lista Fundadora acompanha cada novidade de perto.",
  },
  {
    q: "Qual será o primeiro conteúdo?",
    a: "O primeiro conteúdo será um treinamento sobre captação de recursos para OSCs, e ele será liberado sem custo. Quem estiver na lista recebe o aviso primeiro.",
  },
  {
    q: "Quanto custa?",
    a: "O cadastro na Lista Fundadora não custa nada, e o primeiro treinamento também será liberado sem custo. As próximas formações serão anunciadas aos poucos.",
  },
  {
    q: "Como vou saber das novidades?",
    a: "A gente avisa por e-mail e WhatsApp para quem estiver na Lista Fundadora. Sem excesso de mensagem: só o que for importante.",
  },
  {
    q: "O que ganho entrando agora?",
    a: "Você acompanha a plataforma desde o começo, recebe os conteúdos quando eles forem publicados e fica por dentro das próximas formações antes de todo mundo.",
  },
  {
    q: "A plataforma serve para qualquer OSC?",
    a: "Serve para organizações da sociedade civil de diferentes áreas e tamanhos, além de conselheiros, contadores e consultores que trabalham com o terceiro setor.",
  },
];
