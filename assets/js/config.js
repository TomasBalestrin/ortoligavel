/* =============================================================
   ORTOLIGÁVEL — Configuração central
   Troque os valores entre [colchetes] pelos dados reais.
   Nada mais no site precisa ser editado à mão.
   ============================================================= */

window.ORTO = {
  dominio: "https://www.ortoligavel.com.br",

  email: "ortoligavelsantos@gmail.com",
  cro: "CRO/SP 7381",
  responsavelTecnico: "Dr. Claudio Figueiredo, CRO/SP 49.549",
  // Instagram do rodapé geral: aponta para a unidade matriz (Santos).
  instagram: "https://www.instagram.com/ortoligavel_santos/",
  horario: "Segunda: 09:00 às 18:00<br>Terça a Quinta: 09:00 às 19:00<br>Sexta: 09:00 às 17:00",

  unidades: [
    {
      id: "santos",
      cidade: "Santos",
      uf: "SP",
      regiao: "Baixada Santista",
      endereco: "Al. Armênio Mendes, 66 - Sl 1801, Aparecida, Santos/SP",
      // Só a rua, para o streetAddress do Schema.org (sem repetir cidade/UF).
      enderecoRua: "Al. Armênio Mendes, 66 - Sl 1801, Aparecida",
      bairro: "Aparecida",
      cep: "11030-000",
      telefone: null,
      whatsapp: "5513996545599",
      instagram: "https://www.instagram.com/ortoligavel_santos/",
      mapsUrl: "https://maps.app.goo.gl/TQcSu36hFRZuCHhk9",
      geo: { lat: "-23.9784737", lng: "-46.3090658" }
    }
    // Unidade João Pessoa removida do site a pedido da clínica.
    // Dados mantidos aqui comentados caso queiram reativar no futuro:
    // {
    //   id: "joao-pessoa",
    //   cidade: "João Pessoa",
    //   uf: "PB",
    //   regiao: "Paraíba",
    //   endereco: "Av. Gen. Edson Ramalho, 190, Manaíra",
    //   bairro: "Manaíra",
    //   cep: "58038-100",
    //   telefone: null,
    //   whatsapp: "558398129665",
    //   instagram: "https://www.instagram.com/ortoligaveljoaopessoa/",
    //   mapsUrl: "https://maps.app.goo.gl/F9qsGNn9K3KWmg448",
    //   geo: { lat: "-7.1094678", lng: "-34.8268212" }
    // }
  ],

  // Link único de contato do WhatsApp (bethel.bio): registra o clique e
  // encaminha ao WhatsApp da clínica, já com a mensagem pronta. Usado por
  // todos os botões do site. Deixe vazio para voltar ao wa.me direto,
  // montado a partir do whatsapp de cada unidade.
  linkWhatsapp: "https://bethel.bio/ortoligavel",

  // Mensagem de reserva, usada só quando linkWhatsapp está vazio
  // (no link acima, o texto já vem definido pelo próprio bethel.bio).
  msgWhatsapp: "Olá! Vim pelo site e gostaria de agendar uma avaliação."
};
