import { 
  Crown, 
  ClipboardList, 
  Sparkles, 
  Users, 
  Award, 
  MousePointerClick, 
  ShieldCheck, 
  Download, 
  Check 
} from "lucide-react";

export const LANDING_CONTENT = {
  // ATENÇÃO: Se tiver o link final da Hotmart substitua aqui dentro das aspas. 
  // Deixei o link padrão limpo sem colchetes para não quebrar.
  checkoutUrl: "https://pay.hotmart.com/Y83450904N?bid=1783476373454",
  garantiaDias: 7,
  
  contatos: {
    instagramUrl: "https://www.instagram.com/francielesv.cer",
    instagramUser: "@francielesv.cer",
    whatsappUrl: "https://api.whatsapp.com/message/G7WICKOCEYQSJ1?autoload=1&app_absent=0",
    whatsappDisplay: "(44) 9121-3273",
    email: "cativaeventos@hotmail.com",
    empresaNome: "Cativa Eventos"
  },

  hero: {
    eyebrow: "Formação Premium para Assessoras",
    title: "Torne-se uma Assessora de Eventos de autoridade no mercado.",
    subtitle: "Uma formação elegante, prática e completa para você conquistar clientes, conduzir eventos memoráveis e construir uma carreira sólida. Tenha acesso imediato a todo o método.",
    checks: [
      { icon: MousePointerClick, text: "Compra 100% online" },
      { icon: ShieldCheck, text: "Pagamento seguro" },
      { icon: Download, text: "Acesso imediato" },
      { icon: Check, text: "Início imediato" },
    ]
  },

  pilares: [
    {
      icon: Crown,
      title: "Posicionamento Profissional",
      desc: "Construa uma imagem sólida, elegante e reconhecida no mercado de eventos.",
    },
    {
      icon: ClipboardList,
      title: "Organização e Gestão",
      desc: "Domine cronogramas, checklists e processos que garantem eventos impecáveis.",
    },
    {
      icon: Sparkles,
      title: "Atendimento de Excelência",
      desc: "Encante clientes com um atendimento personalizado, sofisticado e memorável.",
    },
    {
      icon: Users,
      title: "Liderança Harmoniosa",
      desc: "Conduza equipes e fornecedores com firmeza, empatia e propósito.",
    },
    {
      icon: Award,
      title: "Autoridade no Mercado",
      desc: "Torne-se referência, cobre o seu valor e conquiste clientes de forma consistente.",
    },
  ],

  sobre: {
    eyebrow: "Sobre a Empresa",
    title: "Anos transformando eventos em experiências memoráveis.",
    desc1: "Somos uma empresa consolidada no mercado de eventos, com celebrações entregues com excelência e maestria. Ao longo dessa trajetória, desenvolvemos metodologias próprias que hoje compartilhamos com as próximas gerações de assessoras, por meio de cursos completos, acessíveis e 100% online.",
    desc2: "Você compra pelo site, paga por um Link de Pagamento seguro e recebe o acesso automaticamente. Sem burocracia. Apenas a experiência de alto padrão que você merece.",
    stats: [
      { n: "14+", l: "Anos de experiência" },
      { n: "200+", l: "Eventos realizados" },
      { n: "100s", l: "Profissionais impactadas" },
    ]
  },

  instrutora: {
    eyebrow: "A Instrutora",
    title: "Conheça quem vai transformar sua carreira.",
    nome: "Franciele Sv.",
    cargo: "Fundadora & Mentora",
    texto1: "Com uma trajetória sólida à frente de mais de 200 eventos de alto padrão, Franciele é especialista em cerimonial, planejamento e gestão de equipes. É reconhecida no mercado por sua elegância na condução e pelo olhar apurado para os detalhes.",
    texto2: "Movida pelo propósito de formar novas assessoras, dedica-se a compartilhar uma metodologia que une técnica, sensibilidade e posicionamento profissional — resultado de anos transformando momentos em memórias inesquecíveis.",
    certificacoesTitulo: "Certificações & Experience",
    lista: [
      "Especialista em Casamentos de Alto Padrão",
      "Mais de 200 Cerimonias Executados",
      "Mentora de Profissionais de Eventos"
    ]
  },

  beneficios: [
    "Aprenda na prática",
    "Desenvolva autoridade",
    "Atendimento premium",
    "Organização profissional",
    "Planejamento de eventos",
    "Gestão de fornecedores",
    "Técnicas de negociação",
    "Captação de clientes",
    "Liderança harmoniosa",
    "Aumento da confiança",
  ],

  passos: [
    { n: "01", title: "Escolha seu curso", desc: "Selecione a formação ideal para o seu momento." },
    { n: "02", title: "Clique no botão", desc: "Um clique é o suficiente para começar." },
    { n: "03", title: "Realize o pagamento", desc: "Pague com segurança na plataforma Hotmart." },
    { n: "04", title: "Receba o acesso", desc: "Liberação automática por e-mail em minutos." },
  ],

  perguntas: [
    { q: "Como recebo o acesso ao curso?", a: "Após a confirmação do pagamento, o acesso é liberado automaticamente e enviado para o seu e-mail em poucos minutos pela Hotmart." },
    { q: "Como funciona o pagamento?", a: "O pagamento é realizado através de um ambiente seguro da Hotmart, com opções em cartão de crédito, Pix e parcelamento." },
    { q: "Posso acessar pelo celular?", a: "Sim. A plataforma é totalmente responsiva e funciona perfeitamente em celular, tablet e computador." },
    { q: "O curso possui certificado?", a: "Sim. Ao conclusão do curso, você recebe um certificado digital que reforça sua autoridade no mercado." },
    { q: "Quanto tempo tenho de acesso?", a: "O prazo padrão de acesso é de 12 meses, com liberação para revisões ilimitadas nesse período." },
    { q: "Há suporte para dúvidas?", a: "Sim. Oferecemos suporte diretamente por e-mail para responder a todas as suas dúvidas sobre o conteúdo." },
  ]
};