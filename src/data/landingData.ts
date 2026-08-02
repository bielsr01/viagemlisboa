import { Destination, Experience, PackagePlan, Testimonial, FaqItem, GalleryItem } from '../types';

export const WHATSAPP_NUMBER = "5511999998888"; // Configurable agency WhatsApp number

export const DESTINATIONS: Destination[] = [
  {
    id: "lisboa-historica",
    title: "Lisboa Histórica",
    subtitle: "Alfama, Baixa & Chiado",
    description: "Caminhe pelas ruelas de pedras seculares, escute fado autêntico ao anoitecer e descubra os miradouros mais deslumbrantes da Europa.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    tag: "Clássico Exclusivo",
    duration: "3 a 5 Dias",
    highlights: ["Castelo de São Jorge", "Miradouro da Senhora do Monte", "Bondinho 28 Privativo", "Jantar de Fado em Alfama"]
  },
  {
    id: "sintra-romantica",
    title: "Sintra & Palácios",
    subtitle: "A Vila dos Reis e Poetas",
    description: "Um refúgio de contos de fadas com palácios extravagantes, jardins misteriosos e o ponto mais ocidental da Europa no Cabo da Roca.",
    imageUrl: "https://images.unsplash.com/photo-1590059201581-54a7d45763cb?q=80&w=1200&auto=format&fit=crop",
    tag: "Imperdível",
    duration: "1 a 2 Dias",
    highlights: ["Palácio da Pena VIP", "Quinta da Regaleira", "Cabo da Roca", "Almoço Gastronômico"]
  },
  {
    id: "cascais-riviera",
    title: "Cascais & Estoril",
    subtitle: "A Riviera Portuguesa",
    description: "Glamour à beira-mar, marinas de iates, praias de areia dourada e a brisa atlântica em um refúgio aristocrático.",
    imageUrl: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1200&auto=format&fit=crop",
    tag: "Litoral Premium",
    duration: "1 a 2 Dias",
    highlights: ["Boca do Inferno", "Marina de Cascais", "Praia do Guincho", "Clube de Golfe Privado"]
  },
  {
    id: "lisboa-moderna",
    title: "Lisboa Moderna",
    subtitle: "Parque das Nações & Tagus",
    description: "Arquitetura futurista, o espetacular Oceanário, gastronomia contemporânea e passeios em veleiro privativo no Rio Tejo.",
    imageUrl: "https://images.unsplash.com/photo-1548705085-101177834f47?q=80&w=1200&auto=format&fit=crop",
    tag: "Contemporâneo",
    duration: "2 Dias",
    highlights: ["Oceanário de Lisboa", "Ponte Vasco da Gama", "Teleférico do Tejo", "Restaurante Estrela Michelin"]
  },
  {
    id: "fatima-sagrada",
    title: "Santuário de Fátima",
    subtitle: "Fé, Paz e Espiritualidade",
    description: "Visita guiada privativa ao Santuário de Nossa Senhora de Fátima, Capelinha das Aparições, Vila de Aljustrel e almoço nas rotas dos vilarejos históricos.",
    imageUrl: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1200&auto=format&fit=crop",
    tag: "Experiência Espiritual",
    duration: "1 Dia",
    highlights: ["Capelinha das Aparições", "Basílica de N. Sra. do Rosário", "Guia Histórico Privado", "Transfer Executivo"]
  },
  {
    id: "porto-vinhas",
    title: "Extensão Porto & Douro",
    subtitle: "O Berço do Vinho do Porto",
    description: "Complete sua jornada em Portugal viajando de trem de alta velocidade para o Porto com cruzeiro pelo Rio Douro e vinícolas centenárias.",
    imageUrl: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=1200&auto=format&fit=crop",
    tag: "Combo Especial",
    duration: "3 Dias",
    highlights: ["Quinta de Vinhos no Douro", "Cruzeiro das 6 Pontes", "Livraria Lello VIP", "Caves Ferreira"]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    title: "Pastéis de Belém Recém-Saídos do Forno",
    category: "Gastronomia Tradicional",
    description: "Deguste a receita secreta de 1837 acompanhada de um café expresso na confeitaria histórica de Belém com acesso sem filas.",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "exp-2",
    title: "Noite de Fado Privativa com Jantar Harmonizado",
    category: "Cultura & Música",
    description: "Sinta a alma portuguesa em um clube de fado centenário no coração de Alfama com menu degustação de vinhos locais.",
    imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "exp-3",
    title: "Pôr do Sol em Veleiro Privativo no Tejo",
    category: "Exclusividade",
    description: "Navegue ao som de música lounge enquanto brinda com espumante português com vista privilegiada para o Cristo Rei e a Ponte 25 de Abril.",
    imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "exp-4",
    title: "Passeio Retrô no Elétrico 28 Privado",
    category: "Passeios Históricos",
    description: "Um trajeto exclusivo a bordo do charmoso bondinho amarelo percorrendo as colinas históricas sem multidões.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "exp-5",
    title: "Degustação de Vinhos Raros de Colares & Alentejo",
    category: "Sommelier VIP",
    description: "Sessão com sommelier renomado degustando os vinhos mais prestigiados de Portugal em uma adega subterrânea secular.",
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "exp-6",
    title: "Castelo de São Jorge & Miradouros Secretos",
    category: "Vistas Panorâmicas",
    description: "Acesso preferencial às muralhas medievais e miradouros escondidos com fotografias profissionais incluídas.",
    imageUrl: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=800&auto=format&fit=crop"
  }
];

export const PACKAGES: PackagePlan[] = [
  {
    id: "pacote-essencial",
    name: "Pacote Essencial Lisboa",
    priceFrom: "R$ 6.990",
    installments: "12x de R$ 582,50 sem juros",
    duration: "7 Dias / 6 Noites",
    hotel: "Hotel Boutique 4★ bem localizado (Bairro Alto ou Chiado)",
    breakfast: "Café da manhã continental diário",
    tours: "City Tour Histórico + Passeio para Sintra & Cascais",
    transfer: "Transfer privado Aeroporto / Hotel / Aeroporto",
    insurance: "Seguro Viagem Europa 30.000€ exigência Schengen",
    extras: [
      "Chip eSIM Europa com Internet Ilimitada",
      "Roteiro Digital Personalizado no Celular",
      "Suporte via WhatsApp 24/7 em Português"
    ]
  },
  {
    id: "pacote-premium",
    name: "Pacote Premium Lisboa Gold",
    badge: "O Mais Vendido",
    isPopular: true,
    priceFrom: "R$ 10.890",
    installments: "12x de R$ 907,50 sem juros",
    duration: "8 Dias / 7 Noites",
    hotel: "Hotel 5★ de Luxo (Four Seasons / Tivoli Avenida Liberdade)",
    breakfast: "Café da manhã estilo buffet gourmet",
    tours: "City Tour Privativo + Sintra Palácios VIP + Jantar de Fado",
    transfer: "Transfer em veículo Mercedes-Benz Classe E com motorista",
    insurance: "Seguro Viagem VIP Europa com cobertura médica expandida",
    extras: [
      "Fast Pass sem filas no Palácio da Pena & Castelo",
      "Passeio Privativo de Veleiro ao Pôr do Sol no Rio Tejo",
      "Voucher para Degustação de Pastéis de Belém",
      "Consultoria pré-viagem com Concierge exclusivo"
    ]
  },
  {
    id: "pacote-luxo",
    name: "Pacote Experiência Luxo & Quinta",
    badge: "Exclusivo VIP",
    priceFrom: "R$ 18.500",
    installments: "12x de R$ 1.541,60 sem juros",
    duration: "10 Dias / 9 Noites",
    hotel: "Hotéis 5★ LHW & Palácio Privado em Sintra (Palácio de Seteais)",
    breakfast: "Café da manhã à la carte e champagne de boas-vindas",
    tours: "Roteiro 100% sob medida com guia historiador privativo",
    transfer: "Motorista privativo dedicado à disposição durante toda a estadia",
    insurance: "Seguro Viagem Black com cancelamento por qualquer motivo",
    extras: [
      "Voo em Classe Executiva (opcional sob consulta)",
      "Reserva VIP em Restaurante Estrela Michelin (Belcanto)",
      "Voo panorâmico de Helicóptero sobre a costa de Cascais e Sintra",
      "Sessão fotográfica profissional de casal/família em Lisboa",
      "Concierge pessoal disponível 24 Horas"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dra. Patrícia & Marcelo Alencar",
    city: "São Paulo, SP",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    packageTaken: "Pacote Premium Lisboa Gold",
    date: "Julho de 2026",
    text: "Experiência simplesmente impecável! A equipe da Lissabon cuidou de cada detalhe, desde os transfers de luxo até a reserva de última hora no Belcanto. Lisboa é encantadora, mas viajar com esse nível de assessoria transformou nossa lua de mel em um sonho inesquecível."
  },
  {
    id: "test-2",
    name: "Roberto Siqueira e Família",
    city: "Rio de Janeiro, RJ",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    packageTaken: "Pacote Experiência Luxo",
    date: "Junho de 2026",
    text: "Viajamos em 6 pessoas (incluindo meus pais idosos e duas crianças). O motorista e o guia foram incrivelmente atenciosos e pacientes. Não pegamos nenhuma fila em Sintra e o hotel na Avenida da Liberdade era espetacular. Recomendarei para todos os meus amigos."
  },
  {
    id: "test-3",
    name: "Juliana & Fernando Mendes",
    city: "Belo Horizonte, MG",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    packageTaken: "Pacote Essencial Lisboa",
    date: "Maio de 2026",
    text: "O atendimento pelo WhatsApp tirou todas as nossas dúvidas antes de fechar. O roteiro entregue pelo app no celular tinha dicas preciosas de restaurantes que nenhum guia de turismo comum menciona. Nota 1000!"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Como funciona a solicitação de orçamento personalizado?",
    answer: "Após você clicar no botão 'Solicitar Orçamento no WhatsApp', nosso especialista em destinos de luxo entrará em contato direto para entender suas datas, preferências de hotelaria, estilo de viagem e tamanho do grupo. Em menos de 2 horas você receberá uma proposta detalhada sob medida."
  },
  {
    id: "faq-2",
    question: "Quais documentos são necessários para viajar para Portugal em 2026?",
    answer: "Cidadãos brasileiros necessitam de Passaporte válido com no mínimo 3 meses de validade após a data prevista de saída, comprovante de hospedagem ou carta convite, seguro viagem obrigatório (mínimo de 30.000€ para despesas médicas - já incluso em todos os nossos pacotes) e passagem de retorno. A partir de 2026, nosso concierge auxilia você com a autorização ETIAS se necessária."
  },
  {
    id: "faq-3",
    question: "Posso parcelar minha viagem? Quais são as formas de pagamento?",
    answer: "Sim! Oferecemos parcelamento facilitado em até 12x sem juros no cartão de crédito, além de descontos especiais para pagamentos via Pix ou transferência bancária. Também é possível combinar duas formas de pagamento."
  },
  {
    id: "faq-4",
    question: "Os passeios e hotéis podem ser alterados ou customizados?",
    answer: "Com certeza. Todos os nossos itinerários são flexíveis e 100% customizáveis. Se você deseja adicionar dias no Porto, visitar vinícolas no Douro, jogar golfe em Cascais ou ficar em hotéis específicos, adaptamos o pacote perfeitamente ao seu gosto."
  },
  {
    id: "faq-5",
    question: "Terei suporte em português durante a minha viagem em Portugal?",
    answer: "Sim! Você terá um canal exclusivo de atendimento via WhatsApp 24 horas por dia, 7 dias por semana, gerenciado por nossa equipe local em Lisboa. Qualquer emergência, alteração de reserva ou dúvida é resolvida imediatamente."
  },
  {
    id: "faq-6",
    question: "Qual é a melhor época do ano para visitar Lisboa?",
    answer: "Lisboa é um destino encantador durante os 12 meses do ano! A primavera (abril a junho) e o outono (setembro a novembro) oferecem clima ameno, céus limpos e dias ensolarados perfeitos para passear sem o calor excessivo do verão. O verão traz noites festivas quentes, e o inverno é ideal para amantes da gastronomia e vinhos."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Torre de Belém ao Entardecer",
    location: "Belém, Lisboa",
    imageUrl: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1000&auto=format&fit=crop",
    aspect: "tall"
  },
  {
    id: "gal-2",
    title: "Elétrico 28 nas Ruas de Alfama",
    location: "Alfama, Lisboa",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop",
    aspect: "wide"
  },
  {
    id: "gal-3",
    title: "Palácio Nacional da Pena",
    location: "Sintra",
    imageUrl: "https://images.unsplash.com/photo-1590059201581-54a7d45763cb?q=80&w=1000&auto=format&fit=crop",
    aspect: "square"
  },
  {
    id: "gal-4",
    title: "Santuário de N. Sra. de Fátima",
    location: "Fátima, Portugal",
    imageUrl: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1000&auto=format&fit=crop",
    aspect: "wide"
  },
  {
    id: "gal-5",
    title: "Vista Panorâmica do Miradouro",
    location: "Graça, Lisboa",
    imageUrl: "https://images.unsplash.com/photo-1548705085-101177834f47?q=80&w=1000&auto=format&fit=crop",
    aspect: "wide"
  },
  {
    id: "gal-6",
    title: "Ponte 25 de Abril e Rio Tejo",
    location: "Alcântara",
    imageUrl: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=1000&auto=format&fit=crop",
    aspect: "tall"
  },
  {
    id: "gal-7",
    title: "Vinho e Gastronomia Portuguesa",
    location: "Chiado",
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1000&auto=format&fit=crop",
    aspect: "square"
  }
];

export const TRUST_LOGOS = [
  { name: "Visa Gold", label: "Pagamento Seguro Visa" },
  { name: "Mastercard VIP", label: "Mastercard" },
  { name: "Pix Instantâneo", label: "Desconto no Pix" },
  { name: "Google Avaliações 4.9★", label: "Google 4.9★" },
  { name: "Booking.com Partner", label: "Booking.com" },
  { name: "Tripadvisor Excellence", label: "Tripadvisor 5★" },
  { name: "IATA Accredited Agency", label: "Certificado IATA" }
];
