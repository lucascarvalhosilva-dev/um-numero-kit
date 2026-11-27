// Carrossel 28/11/2026 · A conta · "Quanto rendeu o seu FGTS em 2025" · leitor zero
// Números e fontes (consultados em 27/11/2026):
//  Rendimento total do FGTS em 2025: 6,9% (3% ao ano + TR + distribuição de lucro) · Conselho Curador do FGTS, 28/07/2026 (via Agência Brasil, 31/07/2026, e Agência Estado/O Povo, 28/07/2026)
//  Lucro distribuído: R$ 13,04 bilhões, 89% do lucro de 2025, a 138,2 milhões de trabalhadores · mesma fonte
//  Fator de distribuição: 0,01868341 sobre o saldo de 31/12/2025 · mesma fonte; R$ 1.000 x 0,01868341 = R$ 18,68 (script; na tela, fator arredondado 0,01868 x 1.000 = 18,68)
//  Crédito até 31 de agosto do ano seguinte; distribuição autorizada pelo Conselho Curador · Lei 13.446/2017 (art. 13, §5º, da Lei 8.036/1990), planalto.gov.br
//  Remuneração = 3% ao ano + TR + parte do lucro; piso IPCA; abaixo dele, o Conselho Curador define a compensação · STF, ADI 5090, julgada em 12/06/2024 (noticias.stf.jus.br)
//  IPCA 2025: 4,26% · IBGE, divulgado em 09/01/2026 (via Agência Gov)
//  Conta: R$ 10.000 parados o ano todo: x 1,069 = R$ 10.690; x 1,0426 = R$ 10.426; diferença R$ 264; ganho real 2,5% · script
window.CARR = {
  tema: 'A conta: quanto rendeu o seu FGTS',
  slides: [
    { tipo: 'capa', ordem: 'frase', selo: 'A CONTA · FGTS',
      frase: 'Quanto rendeu, em 2025, o dinheiro do seu FGTS',
      num: '6,9%', legenda_num: 'NO ANO, SOMANDO TUDO', faixa: 'DESLIZE E VEJA A CONTA', fonte: 'CONSELHO CURADOR DO FGTS · JUL/2026' },
    { tipo: 'texto', titulo: 'O FGTS é uma poupança com trava',
      corpo: 'Todo mês, o patrão deposita uma parte do seu salário numa conta no seu nome. Você só saca nos casos da lei, como demissão sem justa causa.',
      visual: { tipo: 'selo', texto: 'A CHAVE É DA LEI' } },
    { tipo: 'texto', titulo: 'De onde vem o rendimento',
      corpo: 'O saldo cresce somando três partes:',
      visual: { tipo: 'fluxo', itens: ['3% AO ANO, FIXO', 'MAIS A TR, TAXA DO BANCO CENTRAL', 'MAIS PARTE DO LUCRO DO FUNDO', 'O RENDIMENTO DO ANO'], cor_ultimo: 'blue' } },
    { tipo: 'texto', titulo: 'Quem decide o lucro',
      corpo: 'O fundo empresta o dinheiro e tem lucro. O Conselho Curador, que administra o fundo, decide quanto volta para as contas: do lucro de 2025, 89%, ou R$ 13,04 bilhões.',
      visual: { tipo: 'selo', texto: 'A 138,2 MILHÕES DE PESSOAS' },
      fonte: 'CONSELHO CURADOR DO FGTS · 28/07/2026' },
    { tipo: 'texto', titulo: 'A regra que mudou em 2024',
      corpo: 'O STF decidiu: o rendimento do FGTS tem de cobrir, no mínimo, a inflação. Se ficar abaixo, o Conselho Curador define como compensar.',
      visual: { tipo: 'selo', texto: 'PISO: A INFLAÇÃO (IPCA)' },
      fonte: 'STF · ADI 5090 · 12/06/2024' },
    { tipo: 'conta', titulo: 'A conta de 2025',
      corpo: 'Pense em R$ 10.000 parados no FGTS o ano inteiro:',
      num: 'R$ 10.690', linhas: ['EMPATE COM A INFLAÇÃO (4,26%): R$ 10.426', 'ACIMA DA INFLAÇÃO: R$ 264 (2,5%)', 'SEM DEPÓSITOS NEM SAQUES NO ANO'],
      fonte: 'CONSELHO CURADOR DO FGTS · IBGE (IPCA) · 2025' },
    { tipo: 'texto', titulo: 'Quanto do lucro caiu na sua conta',
      corpo: 'Multiplique o seu saldo de 31/12/2025 por 0,01868. O crédito sai no FGTS, não na conta-corrente.',
      visual: { tipo: 'equacao', partes: ['R$ 1.000', '0,01868', 'R$ 18,68'], sinais: ['×', '='] },
      fonte: 'CONSELHO CURADOR DO FGTS · JUL/2026' },
    { tipo: 'lista', rotulo: 'PARA SALVAR', titulo: 'Como ler o seu extrato',
      itens: ['"CRED DIST RESULTADO": é a sua parte do lucro do ano.',
              'O lucro de cada ano cai até 31 de agosto do ano seguinte.',
              'Rendeu menos que a inflação? Pela decisão do STF, o Conselho Curador define a compensação.'] },
    { tipo: 'cta', titulo: 'Siga o Um Número',
      corpo: 'Em 2027 sai o lucro de 2026, e mostramos a conta de novo. Siga para não perder.',
      acao: 'SEGUIR @UM.NUMERO_', visual: { tipo: 'selo', texto: 'ATÉ 31 DE AGOSTO DE 2027' } }
  ]
};
