import type { ProjectCase } from "@/types/project";

export const gomesCachacaria: ProjectCase = {
  slug: "gomes-cachacaria",
  title: "Gomes Cachaçaria e Artesanato",
  subtitle: "E-commerce full-stack de cachaças artesanais, do catálogo ao controle de estoque.",
  period: { start: "2025-08", end: "2025-11" },
  context: "CESAR School",
  course: "Programação Orientada a Objetos",
  role: "Desenvolvedor Full-Stack (equipe de 4 integrantes)",
  stack: [
    { name: "Java", category: "backend" },
    { name: "Spring Boot", category: "backend" },
    { name: "JPA / Hibernate", category: "backend" },
    { name: "React", category: "frontend" },
    { name: "JavaScript", category: "frontend" },
    { name: "PostgreSQL", category: "database" },
    { name: "Render", category: "devops" },
    { name: "Figma", category: "tooling" },
    { name: "Trello", category: "tooling" },
  ],
  repoUrl: "https://github.com/aline-henriques/PROJETO-POO",
  featured: false,
  order: 2,

  problem:
    "Pequenos produtores artesanais costumam vender por canais informais, como redes sociais, indicação e planilhas, o que torna difícil acompanhar estoque, pedidos e histórico de clientes. Na disciplina de Programação Orientada a Objetos, nossa equipe recebeu o desafio de projetar uma solução real para esse cenário, aplicando os princípios de POO em um sistema completo.",
  solution:
    "Construímos um e-commerce com duas frentes: o front-office, onde o cliente navega pelo catálogo, se cadastra e faz pedidos, e o back-office, onde a loja gerencia produtos, controla o estoque e acompanha os pedidos e seu histórico. Atuei como desenvolvedor full-stack em uma equipe de 4 pessoas. Antes de escrever código, partimos de histórias de usuário e cenários de validação em BDD, prototipamos no Figma e entregamos o sistema em 4 incrementos documentados e testados.",
  architecture: {
    overview:
      "API REST em Java com Spring Boot, organizada em camadas, com persistência via JPA/Hibernate sobre PostgreSQL e um frontend em React que consome essa API. A modelagem orientada a objetos das entidades do domínio (produto, cliente, pedido e estoque) guiou tanto as classes Java quanto o esquema do banco.",
    components: [
      {
        name: "Frontend (React)",
        responsibility:
          "Telas de catálogo, cadastro de clientes, pedidos e painel administrativo, consumindo a API REST.",
      },
      {
        name: "Controllers (Spring Boot)",
        responsibility: "Expõem os endpoints REST e recebem as requisições do frontend.",
      },
      {
        name: "Serviços",
        responsibility:
          "Concentram as regras de negócio que relacionam pedidos, produtos e estoque.",
      },
      {
        name: "Persistência (JPA / Hibernate)",
        responsibility: "Mapeia as entidades do domínio para o PostgreSQL por meio de repositórios.",
      },
      {
        name: "Processo",
        responsibility:
          "Histórias de usuário, cenários BDD, protótipos no Figma e planejamento das entregas no Trello.",
      },
    ],
  },
  challenges: [
    {
      title: "Transformar requisitos em comportamento verificável",
      description:
        "Com 4 pessoas trabalhando em paralelo, um requisito como “o sistema deve controlar o estoque” podia significar coisas diferentes para cada um.",
      resolution:
        "Escrevemos histórias de usuário com cenários em BDD (Dado / Quando / Então) para cada funcionalidade. Esses cenários viraram o critério de aceite de cada entrega e a base dos testes de sistema.",
    },
    {
      title: "Evoluir em incrementos sem quebrar o que já funcionava",
      description:
        "O projeto foi avaliado em 4 entregas, cada uma adicionando funcionalidades sobre as anteriores.",
      resolution:
        "Planejamos o escopo de cada incremento no Trello, documentamos as entregas e executamos os testes de sistema a cada ciclo, garantindo que o que já estava pronto continuasse funcionando.",
    },
    {
      title: "Manter o código coeso com POO",
      description:
        "Misturar regra de negócio, acesso a dados e controllers deixaria o sistema difícil de evoluir entre as entregas.",
      resolution:
        "Adotamos arquitetura em camadas (controller, serviço e repositório) e modelamos as entidades com os princípios de orientação a objetos, deixando cada classe com uma responsabilidade clara.",
    },
  ],
  results: [
    {
      metric: "4",
      description: "entregas incrementais documentadas, cada uma validada com testes de sistema",
    },
    {
      metric: "2",
      description: "frentes completas: front-office para clientes e back-office para a gestão",
    },
    {
      description:
        "Requisitos especificados com histórias de usuário e cenários BDD, e interface prototipada no Figma.",
    },
  ],
  highlights: [
    "API REST em Spring Boot com JPA / Hibernate",
    "Arquitetura em camadas orientada a objetos",
    "BDD guiando requisitos e testes de sistema",
    "Trabalho em equipe com entregas incrementais",
  ],
};
