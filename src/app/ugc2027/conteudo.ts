// Conteúdo do Checklist Glow up de creator UGC (15 itens, 5 blocos).
// Regras do texto: frases curtas, afirmativas, sem travessão, sem número inventado ([PREENCHER] onde precisa de dado).

export type Item = {
  n: number;
  titulo: string;
  porque: string;
  passos: string[];
  modeloTitulo: string;
  modelo: string;
  tabela?: { cab: string[]; linhas: string[][] };
};

export type Bloco = { titulo: string; itens: Item[] };

export const BLOCOS: Bloco[] = [
  {
    titulo: "Dê uma repaginada na sua vitrine",
    itens: [
      {
        n: 1,
        titulo: "Atualize seu portfólio com os melhores vídeos de 2026.",
        porque: "A marca decide em poucos segundos se te chama pra conversar. Quando o primeiro vídeo que ela vê é o seu melhor, a conversa já começa a seu favor.",
        passos: [
          "Abra todas as entregas de 2026 e separe as que você ainda assiste com orgulho.",
          "Escolha de 2 a 4 vídeos por nicho. Mais do que isso cansa quem está avaliando.",
          "Coloque primeiro o vídeo com o gancho mais forte e a melhor imagem.",
          "Em seguida, um vídeo de cada formato que você domina: falado, demonstração, unboxing.",
          "Em cada vídeo, escreva uma linha com marca, nicho e formato.",
        ],
        modeloTitulo: "Ordem de exibição",
        modelo: `1. Vídeo vitrine: seu melhor gancho, de qualquer nicho
2. Nicho principal: [NICHO] · 2 a 4 vídeos
3. Segundo nicho: [NICHO] · 2 a 4 vídeos
4. Um vídeo de cada formato que você domina
5. Prints de resultado (item 9)

Legenda de cada vídeo:
[MARCA] · [NICHO] · [FORMATO] · [DURAÇÃO]`,
      },
      {
        n: 2,
        titulo: "Reescreva sua bio pensando nas marcas que você quer atrair em 2027.",
        porque: "A bio é a primeira coisa que a marca lê quando cai no seu perfil. Uma bio clara mostra em uma olhada o que você faz, pra quem e como te contratar.",
        passos: [
          "Linha 1: o que você faz (creator UGC) + seus nichos.",
          "Linha 2: uma prova concreta (marcas atendidas, entregas ou um resultado real).",
          "Linha 3: o que a marca ganha contratando você.",
          "Linha 4: chamada pro contato ou pro portfólio.",
          "Leia em voz alta. Se couber num fôlego, está pronta.",
        ],
        modeloTitulo: "Fórmula + 2 exemplos",
        modelo: `Fórmula:
Creator UGC · [NICHO 1] e [NICHO 2]
[PROVA: nº de marcas, entregas ou resultado]
Vídeos que [O QUE A MARCA GANHA]
📩 Portfólio e contato aqui embaixo

Exemplo 1:
Creator UGC · beleza e skincare
[PREENCHER] marcas atendidas
Vídeos com cara de recomendação de amiga
📩 Portfólio e orçamento no link

Exemplo 2:
UGC de casa e cozinha
Demonstração real de produto, do jeito que se usa
Entregas prontas pra anúncio
📩 Fale comigo pelo link`,
      },
      {
        n: 3,
        titulo: "Atualize seus contatos e deixe mais fácil de achar.",
        porque: "Marca com pressa contrata quem ela consegue chamar primeiro. Contato em dois cliques deixa você na frente.",
        passos: [
          "Coloque o e-mail profissional no botão de contato do Instagram.",
          "Deixe o link do portfólio como primeiro link da bio.",
          "Repita o e-mail e o WhatsApp comercial dentro do portfólio, no topo e no fim.",
          "Teste cada link pelo celular de outra pessoa.",
        ],
        modeloTitulo: "Checklist de links",
        modelo: `[ ] Botão de e-mail no perfil do Instagram
[ ] Link do portfólio em primeiro na bio
[ ] WhatsApp comercial com mensagem pronta
[ ] E-mail no topo e no fim do portfólio
[ ] Perfil do TikTok com o mesmo link
[ ] Todos os links testados no celular de outra pessoa

Link de WhatsApp com mensagem pronta:
https://wa.me/55[DDD+NÚMERO]?text=Oi!%20Vim%20pelo%20seu%20portfólio`,
      },
    ],
  },
  {
    titulo: "Faça uma faxina estratégica",
    itens: [
      {
        n: 4,
        titulo: "Tire da vitrine os vídeos abaixo do seu nível de hoje (arquiva, não apaga).",
        porque: "A marca avalia você pelo vídeo mais fraco que ela encontra. Arquivar guarda a sua história e deixa à mostra só o seu nível atual.",
        passos: [
          "Passe pelo feed e pelos destaques com o olhar de uma marca.",
          "Marque os vídeos que batem em algum critério da lista abaixo.",
          "Arquive pelo próprio Instagram (fica salvo e você pode trazer de volta).",
          "Troque as capas dos destaques que ficaram e deixe todas no mesmo estilo.",
        ],
        modeloTitulo: "Critérios pra sair da vitrine",
        modelo: `Arquiva se o vídeo tem:
[ ] Imagem tremida, escura ou com som ruim
[ ] Gancho fraco nos 3 primeiros segundos
[ ] Marca que você prefere deixar no passado
[ ] Formato que você parou de oferecer
[ ] Visual bem diferente do seu estilo de hoje

Fica se o vídeo tem:
[ ] Resultado real (views, vendas, recompra)
[ ] Marca forte do seu nicho
[ ] Qualidade igual ou acima do seu melhor de 2026`,
      },
      {
        n: 5,
        titulo: "Organize seus brutos e entregas no Drive, uma pasta por marca.",
        porque: "Quando a marca pede uma versão nova ou um corte pra anúncio, você acha tudo em minutos. Isso vira agilidade, e agilidade vira recompra.",
        passos: [
          "Crie uma pasta principal chamada UGC.",
          "Dentro dela, uma pasta por ano e, dentro do ano, uma por marca.",
          "Em cada marca, separe Brutos, Edição e Entregue.",
          "Renomeie os arquivos finais no padrão abaixo.",
          "Guarde o roteiro aprovado e o briefing junto.",
        ],
        modeloTitulo: "Estrutura de pastas",
        modelo: `UGC/
  2026/
    [MARCA]/
      01_Briefing e roteiro
      02_Brutos
      03_Edição
      04_Entregue
  2027/
  Banco de b-roll/ (item 13)

Nome do arquivo final:
[MARCA]_[PRODUTO]_v[VERSÃO]_[DD-MM].mp4
Ex.: MARCA_serum_v2_15-12.mp4`,
      },
      {
        n: 6,
        titulo: "Feche as pendências de 2026: nota fiscal, pagamento atrasado, entrega em aberto.",
        porque: "Você entra em 2027 com a cabeça livre e o caixa em dia. E a marca lembra de você como a creator organizada.",
        passos: [
          "Liste todas as campanhas de 2026 numa planilha.",
          "Marque o que falta em cada uma: nota, pagamento ou entrega.",
          "Resolva primeiro as entregas, depois emita as notas.",
          "Mande a mensagem de cobrança pros pagamentos atrasados.",
          "Anote a data prometida e volte a chamar no dia seguinte, se precisar.",
        ],
        modeloTitulo: "Mensagem de cobrança educada",
        modelo: `Oi, [NOME]! Tudo bem?

Passando pra lembrar do pagamento da campanha [CAMPANHA], entregue em [DATA]. O valor combinado foi [VALOR], com vencimento em [DATA].

Já está tudo certinho por aqui: nota emitida e arquivos entregues. Consegue me confirmar a data do pagamento?

Obrigada! ✨`,
      },
    ],
  },
  {
    titulo: "Analise o que deu certo esse ano",
    itens: [
      {
        n: 7,
        titulo: "Liste as marcas que mais te renderam e as que voltaram a te contratar.",
        porque: "Marca que recontrata confia em você e fecha mais rápido. Saber quem são elas mostra onde vale investir a sua energia em 2027.",
        passos: [
          "Copie a tabela abaixo pra uma planilha.",
          "Preencha com todas as marcas de 2026.",
          "Ordene pela coluna de valor.",
          "Pinte de verde quem recontratou ou te indicou.",
          "Mande uma mensagem de fim de ano pras marcas verdes.",
        ],
        modeloTitulo: "Tabela de marcas",
        modelo: `Marca | Valor total | Recontratou? | Indicou alguém? | Contato
[MARCA] | [VALOR] | sim / não | sim / não | [E-MAIL]`,
        tabela: { cab: ["Marca", "Valor", "Recompra", "Indicação"], linhas: [["[MARCA]", "[VALOR]", "sim", "sim"], ["[MARCA]", "[VALOR]", "sim", "não"], ["[MARCA]", "[VALOR]", "não", "não"]] },
      },
      {
        n: 8,
        titulo: "Mapeie os formatos que as marcas aprovaram de primeira.",
        porque: "O formato aprovado sem ajuste é o seu ponto forte. Oferecer ele primeiro deixa a sua proposta mais certeira.",
        passos: [
          "Volte nas campanhas de 2026 e veja quais vídeos passaram sem pedido de ajuste.",
          "Marque os formatos na lista abaixo.",
          "Os dois mais marcados viram a abertura da sua próxima proposta.",
          "Coloque um exemplo de cada um no portfólio, logo no topo.",
        ],
        modeloTitulo: "Lista de formatos UGC",
        modelo: `[ ] Falado pra câmera (depoimento)
[ ] Demonstração de uso
[ ] Unboxing
[ ] Antes e depois
[ ] Rotina (arrume-se comigo, dia comigo)
[ ] Tutorial passo a passo
[ ] Esquete com personagem
[ ] Entrevista de rua
[ ] Narração com b-roll
[ ] Comparativo em tela dividida

Na proposta:
"Os formatos que mais funcionam comigo são [FORMATO 1] e [FORMATO 2]. Pra [MARCA], eu sugiro começar por [FORMATO], porque [MOTIVO]."`,
      },
      {
        n: 9,
        titulo: "Peça às marcas que rodaram seus vídeos em ads o print do resultado.",
        porque: "Resultado de anúncio é a prova que a marca mais valoriza. Um print real no portfólio vale mais que qualquer descrição.",
        passos: [
          "Liste as marcas que impulsionaram ou rodaram seus vídeos.",
          "Mande a mensagem abaixo pra cada uma.",
          "Peça autorização pra mostrar o print no portfólio.",
          "Esconda dados sensíveis (valor investido, se a marca pedir).",
          "Coloque o print ao lado do vídeo, com uma linha explicando o resultado.",
        ],
        modeloTitulo: "Mensagem pedindo o resultado",
        modelo: `Oi, [NOME]! Tudo bem?

Vi que o vídeo de [PRODUTO] rodou nos anúncios de vocês e fiquei muito feliz! Vocês conseguem me mandar um print do resultado (alcance, cliques ou vendas)?

Quero entender o que funcionou pra trazer ideias ainda melhores na próxima. E, se vocês autorizarem, adoraria mostrar no meu portfólio.

Obrigada! ✨`,
      },
    ],
  },
  {
    titulo: "Renove seu posicionamento",
    itens: [
      {
        n: 10,
        titulo: "Escolha os nichos em que você quer ser lembrada em 2027.",
        porque: "A marca contrata quem parece especialista no mundo dela. Poucos nichos bem escolhidos fazem você ser lembrada primeiro.",
        passos: [
          "Responda as perguntas abaixo pra cada nicho que você já atendeu.",
          "Fique com 2 ou 3 nichos que tiveram mais respostas sim.",
          "Ajuste bio (item 2) e portfólio (item 1) pra esses nichos.",
          "Use esses nichos pra montar a lista de marcas (item 15).",
        ],
        modeloTitulo: "Perguntas pra decidir",
        modelo: `Pra cada nicho, responda sim ou não:
[ ] Eu uso esse tipo de produto no dia a dia?
[ ] Eu gravo esse nicho com facilidade em casa?
[ ] Já tenho vídeos bons desse nicho no portfólio?
[ ] Tem muitas marcas desse nicho contratando UGC?
[ ] Eu gostaria de gravar isso toda semana em 2027?

Limite sugerido: 2 ou 3 nichos.`,
      },
      {
        n: 11,
        titulo: "Defina o formato que vai virar sua marca registrada.",
        porque: "Quando a marca vê um formato e lembra de você, você vira referência. Isso traz indicação e pedido direto.",
        passos: [
          "Olhe os formatos que você marcou no item 8.",
          "Escolha um que você gosta de gravar e que as marcas aprovaram.",
          "Dê um nome pra ele e mantenha a mesma estrutura em todos os vídeos.",
          "Grave 3 vídeos nesse formato pro seu perfil em janeiro.",
        ],
        modeloTitulo: "Exemplos de formato marca registrada",
        modelo: `Entrevista de rua: você pergunta pras pessoas e apresenta o produto como resposta.

Falado com câmera + locução + b-roll: você abre falando, depois a voz segue por cima de cenas do produto em uso.

Demonstração: o produto resolvendo algo na frente da câmera, do começo ao fim.

Meu formato:
Nome: [NOME DO FORMATO]
Estrutura: [GANCHO] → [CENA] → [RESULTADO] → [CHAMADA]`,
      },
      {
        n: 12,
        titulo: "Reveja seu valor por vídeo e monte pacotes.",
        porque: "Pacote deixa a decisão da marca mais fácil e aumenta o valor de cada contrato. Você para de negociar vídeo por vídeo.",
        passos: [
          "Defina o seu valor por vídeo, levando em conta tempo de gravação, edição e uso de imagem.",
          "Liste os extras que você entrega (gancho extra, foto, versão pra anúncio).",
          "Monte 3 pacotes do menor pro maior.",
          "Coloque um valor por item e o total com uma condição especial no pacote maior.",
        ],
        modeloTitulo: "Estrutura de pacote",
        modelo: `Pacote 1 · [NOME]
1 vídeo de até [DURAÇÃO] · [SEU VALOR]

Pacote 2 · [NOME]
2 vídeos · [SEU VALOR] cada
+ 2 ganchos extras · [SEU VALOR] cada
Total: [SEU VALOR]

Pacote 3 · [NOME]
3 vídeos + 3 ganchos extras + 5 fotos
Valor por item: [SEU VALOR]
Total com condição de pacote: [SEU VALOR]

Extras: uso em anúncio por [PRAZO] · [SEU VALOR]`,
      },
    ],
  },
  {
    titulo: "Facilite sua rotina de creator",
    itens: [
      {
        n: 13,
        titulo: "Monte um banco de b-roll (casa, rua, mãos, produto) pra usar nas campanhas.",
        porque: "Com b-roll pronto, você edita mais rápido e entrega vídeos mais ricos. Sobra tempo pra pegar mais campanhas.",
        passos: [
          "Escolha um dia com luz boa de manhã.",
          "Grave a lista abaixo, cada take com 5 a 10 segundos.",
          "Grave na vertical e, se der, também na horizontal.",
          "Salve na pasta Banco de b-roll (item 5), com o nome do take.",
        ],
        modeloTitulo: "20 takes pra gravar num dia",
        modelo: `Casa
1. Abrindo a cortina com luz entrando
2. Café sendo passado
3. Mãos na pia lavando o rosto
4. Cama sendo arrumada
5. Andando pela casa (de costas)

Rua
6. Passos na calçada
7. Entrando no carro ou no ônibus
8. Céu e prédios
9. Segurando um café na rua
10. Olhando a vitrine de uma loja

Mãos
11. Digitando no celular
12. Abrindo um pacote
13. Passando creme nas mãos
14. Escrevendo num caderno
15. Mexendo no cabelo

Produto
16. Produto sendo colocado na mesa
17. Close da embalagem girando
18. Textura do produto no dedo
19. Produto entrando na bolsa
20. Produto na prateleira com outros itens`,
      },
      {
        n: 14,
        titulo: "Use o Claude pra deixar prontos seus modelos de abordagem, proposta e roteiro.",
        porque: "Com modelos prontos, você responde marca no mesmo dia. Rapidez passa profissionalismo e fecha mais contrato.",
        passos: [
          "Abra o Claude (claude.ai) e crie um Projeto chamado UGC 2027.",
          "Cole nas instruções do projeto sua bio, seus nichos e seus pacotes.",
          "Use os 3 prompts abaixo, trocando o que está entre colchetes.",
          "Ajuste o resultado pro seu jeito de falar e salve como modelo.",
        ],
        modeloTitulo: "3 prompts prontos",
        modelo: `PROMPT 1 · ABORDAGEM DE MARCA
Sou creator UGC nos nichos [NICHOS]. Escreva uma mensagem curta de primeiro contato para a marca [MARCA], que vende [PRODUTO]. Tom próximo e profissional, em até 6 linhas. Cite um detalhe real da marca, diga em uma frase que tipo de vídeo eu faria pra ela e termine com uma pergunta simples. Meu portfólio: [LINK].

PROMPT 2 · PROPOSTA COM VALORES
Monte uma proposta para a marca [MARCA] com 3 pacotes. Use estes valores: [SEUS PACOTES E VALORES]. Para cada pacote: o que inclui, prazo de entrega, número de ajustes e uso de imagem. Termine com os próximos passos para fechar. Texto claro, em tópicos, pronto pra mandar por e-mail.

PROMPT 3 · ROTEIRO UGC
Crie um roteiro UGC de até [DURAÇÃO] segundos para [PRODUTO] da marca [MARCA]. Público: [PÚBLICO]. Briefing: [COLE O BRIEFING]. Estrutura: gancho nos 3 primeiros segundos, identificação, produto como descoberta, prova concreta e chamada leve. Me dê 3 opções de gancho e escreva só o que eu vou falar, em português do Brasil natural.`,
      },
      {
        n: 15,
        titulo: "Separe uma lista de 30 marcas pra abordar em janeiro.",
        porque: "Janeiro é quando muitas marcas planejam o ano. Quem chega com lista pronta aproveita esse começo.",
        passos: [
          "Use os seus nichos do item 10 como filtro.",
          "Procure marcas nos lugares da lista abaixo.",
          "Anote contato e status na tabela.",
          "Aborde 2 marcas por dia útil em janeiro, com o prompt 1 do item 14.",
        ],
        modeloTitulo: "Onde encontrar + tabela",
        modelo: `Onde encontrar marcas:
· Anúncios que aparecem no seu feed (toque em "Patrocinado")
· Biblioteca de anúncios da Meta
· Marcas marcadas por outras creators do seu nicho
· Prateleira das lojas que você frequenta
· TikTok Shop e marketplaces do seu nicho
· Marcas que você já usa em casa

Marca | Instagram | Contato | Status | Data
[MARCA] | @[PERFIL] | [E-MAIL] | a abordar / enviado / respondeu / fechou | [DATA]`,
        tabela: { cab: ["Marca", "Contato", "Status"], linhas: [["[MARCA]", "[E-MAIL]", "a abordar"], ["[MARCA]", "[E-MAIL]", "enviado"], ["[MARCA]", "[E-MAIL]", "respondeu"]] },
      },
    ],
  },
];
