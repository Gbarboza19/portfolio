import mdrInicio from "./imagens/mdr-inicio.webp";
import mdrProposta from "./imagens/mdr-proposta.webp";
import mdrVistoria from "./imagens/mdr-vistoria.webp";

export const contato = {
  github: "https://github.com/Gbarboza19",
  linkedin: "https://www.linkedin.com/in/gabriel-martins-barboza-737644350",
  email: "gmb1902@gmail.com",
  telefone: "(11) 98222-5009",
};

export const habilidades = [
  { area: "Dados", itens: ["Power BI", "Power Query", "DAX", "Banco de dados"] },
  { area: "Programação", itens: ["Python", "JavaScript", "Java", "C"] },
  { area: "Web e aplicativos", itens: ["React", "React Native", "HTML", "CSS", "Vite"] },
  { area: "Suporte e hardware", itens: ["Atendimento a usuários", "Arduino", "Inglês no trabalho"] },
];

export const resumo = [
  { titulo: "Formação", texto: "Ciência da Computação na FEI, conclusão em 2028" },
  { titulo: "Experiência", texto: "Help Desk Junior na GSB Solutions, com atendimento em inglês" },
  { titulo: "Procuro", texto: "Estágio em desenvolvimento, dados ou suporte de TI" },
];

export const trajetoria = [
  {
    periodo: "Fevereiro a novembro de 2026",
    titulo: "Help Desk Junior",
    local: "GSB Solutions",
    texto: "Suporte a usuários de outros países, com comunicação em inglês com clientes e colegas.",
  },
  {
    periodo: "Conclusão prevista para 2028",
    titulo: "Ciência da Computação",
    local: "FEI",
    texto: "Projetos em React, React Native, Python e JavaScript.",
  },
  {
    periodo: "Concluído em 2024",
    titulo: "Técnico em Mecatrônica",
    local: "ETECLG",
    texto: "TCC: carrinho de carga com Arduino, controlado por aplicativo.",
  },
];

export const indicadores = [
  { nome: "Receita líquida", valor: "R$ 1,33 mi" },
  { nome: "Margem real", valor: "41,6%" },
  { nome: "Assinantes ativos", valor: "730" },
  { nome: "Churn mensal médio", valor: "7,8%" },
];

export const analises = [
  {
    nome: "Margem por canal",
    conclusao: "O Marketplace vende com os maiores descontos e fica com a menor margem.",
    barras: [
      { nome: "Site", valor: 43.8 },
      { nome: "App", valor: 42.0 },
      { nome: "Marketplace", valor: 36.3, destaque: true },
    ],
  },
  {
    nome: "Devoluções por categoria",
    conclusao: "Moda concentra as devoluções, e o principal motivo é tamanho errado.",
    barras: [
      { nome: "Moda", valor: 18.3, destaque: true },
      { nome: "Eletrônicos", valor: 6.8 },
      { nome: "Casa", valor: 4.0 },
      { nome: "Beleza", valor: 2.5 },
    ],
  },
  {
    nome: "Cancelamento por plano",
    conclusao: "Todo mês, o plano Básico perde mais que o dobro de assinantes do Premium.",
    barras: [
      { nome: "Básico", valor: 11.0, destaque: true },
      { nome: "Plus", valor: 5.5 },
      { nome: "Premium", valor: 4.6 },
    ],
  },
];

export const projetos = [
  {
    id: "vendas",
    nome: "Vendas, margem e churn",
    tipo: "Painel em Power BI",
    visual: "analise",
    problema:
      "Uma loja virtual vê o faturamento crescer, mas não sabe quanto sobra depois de descontos e devoluções, nem por que os assinantes cancelam.",
    solucao:
      "Painel de 3 páginas para a gestão comercial, com limpeza dos dados no Power Query, modelo estrela e medidas DAX de margem, churn e retenção.",
    resultados: [
      "Receita líquida de R$ 1,33 milhão em 2025, 15,5% acima de 2024",
      "Só 65% dos assinantes continuam ativos após o mês 3",
      "Preço é o motivo de 40% dos cancelamentos",
    ],
    ferramentas: ["Power BI", "Power Query", "DAX", "Python"],
    link: "https://github.com/Gbarboza19/vendas-margem-churn",
  },
  {
    id: "mdr",
    nome: "MDR Serviços",
    tipo: "Aplicativo para celular, feito em grupo na FEI",
    visual: "telas",
    telas: [
      { imagem: mdrInicio, descricao: "Tela inicial do aplicativo MDR Serviços" },
      { imagem: mdrProposta, descricao: "Formulário para solicitar uma proposta" },
      { imagem: mdrVistoria, descricao: "Nível digital usado na vistoria" },
    ],
    problema:
      "Os pedidos de orçamento da MDR, que atende condomínios, chegavam por WhatsApp ou telefone, sem registro nem acompanhamento.",
    solucao:
      "Aplicativo em que o síndico pede a proposta, recebe um protocolo e acompanha o andamento. Na vistoria, o celular funciona como nível digital.",
    resultados: [
      "10 telas com navegação por abas",
      "Banco de dados no aparelho, com 3 tabelas relacionadas",
      "Uso do acelerômetro, da câmera e da vibração",
    ],
    participacao: "Minha parte: criei o código e as interações do aplicativo.",
    ferramentas: ["React Native", "Expo", "SQLite"],
    link: "https://github.com/Gbarboza19/mdr-app",
  },
  {
    id: "robo",
    nome: "Robô Saltador",
    tipo: "Jogo para navegador",
    visual: "jogo",
    problema: "Projeto da faculdade para praticar lógica de programação e animação na web.",
    solucao:
      "Jogo em JavaScript puro, com personagem e cenário desenhados no Canvas. Dá para jogar aqui mesmo.",
    resultados: [
      "Velocidade que aumenta com o tempo",
      "Detecção de colisão entre o robô e as caixas",
      "Recorde salvo no navegador",
    ],
    ferramentas: ["JavaScript", "Canvas", "HTML", "CSS"],
    link: "https://github.com/Gbarboza19/FullStack/tree/main/PROJETO_JOGO",
  },
  {
    id: "carrinho",
    nome: "Carrinho de carga",
    tipo: "TCC do técnico em Mecatrônica, na ETECLG",
    visual: "nenhum",
    problema: "Mover cargas pesadas dentro de uma fábrica exige esforço e expõe pessoas a risco.",
    solucao:
      "Protótipo em tamanho reduzido de um carrinho que transporta a carga e é controlado a distância.",
    resultados: ["Controle por aplicativo, via Bluetooth", "Programação feita no Arduino IDE"],
    ferramentas: ["Arduino", "Bluetooth"],
    link: "",
  },
];
