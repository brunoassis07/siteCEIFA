/* =====================================================================
   CONTEÚDO DO SITE — IGREJA CEIFA
   ---------------------------------------------------------------------
   Programação, células, endereço, pastores e redes sociais ficam aqui.
   Edite este arquivo, salve e o site se atualiza sozinho.

   Regras rápidas:
   • Textos ficam entre aspas simples: 'assim'.
   • Cada item de uma lista termina com vírgula.
   • Para tirar um item, apague o bloco { ... } inteiro (com a vírgula).
   • Para adicionar, copie um bloco parecido e mude os textos.
   ===================================================================== */

const IGREJA = {

  /* ---------- DADOS GERAIS ---------- */
  nome: 'Igreja CEIFA',
  nomeCompleto: 'Comunidade de Integração da Família',
  endereco: 'Rua Conceição das Alagoas, 1048',
  cidade: 'Uberaba - MG',
  instagram: 'igrejaceifa.uberaba',   // sem o @

  // WhatsApp da secretaria (opcional). Só números, com 55 + DDD.
  // Deixe vazio '' para esconder o botão de WhatsApp.
  whatsapp: '',

  /* ---------- LIDERANÇA ---------- */
  pastores: [
    { nome: 'Pr. Geandri Veiga',  cargo: 'Pastor',  foto: 'img/pastor-geandri.png' },
    { nome: 'Pra. Kesley Veiga',  cargo: 'Pastora', foto: 'img/pastora-kesley.png' },
  ],

  /* ---------- PROGRAMAÇÃO DA SEMANA ----------
     dia: 0 = domingo, 1 = segunda, 2 = terça, 3 = quarta,
          4 = quinta, 5 = sexta, 6 = sábado
     hora: 'HH:MM'. Deixe sem hora quando o horário varia
     (ex.: células, que têm o horário de cada grupo mais abaixo).        */
  programacao: [
    { dia: 0, hora: '10:00', nome: 'Culto' },
    { dia: 0, hora: '18:30', nome: 'Culto' },
    { dia: 1, hora: '19:30', nome: 'Escola Bíblica' },
    { dia: 2,                nome: 'Células', detalhe: 'nas casas, veja os horários abaixo' },
    { dia: 3, hora: '19:30', nome: 'Culto' },
    { dia: 4,                nome: 'Células', detalhe: 'nas casas, veja os horários abaixo' },
    { dia: 6,                nome: 'Célula de Jovens e Adolescentes', detalhe: 'veja o horário abaixo' },
  ],

  // Aviso que aparece em destaque logo abaixo da programação
  avisoEspecial: {
    titulo: 'Culto de Santa Ceia',
    texto: 'Todo 1º domingo do mês celebramos juntos a Santa Ceia.',
  },

  /* ---------- CÉLULAS ----------
     dia: escreva igual em todas do mesmo dia (ex.: 'Terça'),
     é assim que o filtro do site agrupa as células.                     */
  celulas: [
    { nome: 'Renascer', dia: 'Terça',  hora: '19:30', endereco: 'Av. Alzira de Oliveira Machado, 239', bairro: 'Beija Flor 2' },
    { nome: 'Reino',    dia: 'Terça',  hora: '19:30', endereco: 'Rua Antônio Perez Paleo, 27',        bairro: 'Volta Grande' },
    { nome: 'Semear',   dia: 'Quinta', hora: '20:00', endereco: 'Rua Topázio, 574',                   bairro: 'Bairro Lourdes' },
    { nome: 'Kadosh',   dia: 'Quinta', hora: '20:00', endereco: 'Rua Miguel Pereira de Melo, 127',    bairro: 'Residencial Palmeiras' },
    { nome: 'HOPE',     dia: 'Quinta', hora: '20:00', endereco: 'Av. Guarapuava, 603',                bairro: 'Valim de Melo' },
    { nome: 'Peniel',   dia: 'Quinta', hora: '19:30', endereco: 'Rua Vinícius de Moraes, 167',        bairro: 'Bairro Universitário' },
    { nome: 'Ágape',    dia: 'Sábado', hora: '17:00', endereco: 'Rua Coronel Manoel Borges, 511, Apto 402', bairro: '', publico: 'Jovens e adolescentes' },
  ],
};
