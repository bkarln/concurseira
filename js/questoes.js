(function () {
  const R = "Conteúdo original da primeira versão, conferido em 28/12/2026";
  const D = "2026-12-28";

  function q(item) {
    return Object.assign({
      origem: "original",
      escolaridade: "medio",
      explicacao: { revisadoPor: R, revisadoEm: D }
    }, item, {
      explicacao: Object.assign({ revisadoPor: R, revisadoEm: D }, item.explicacao)
    });
  }

  window.CONCURSEIRA_DATA.questoes = [
    q({
      id: "pt-c-1", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Uma questão diz: “Assinale a alternativa correta sobre o texto.” A estudante lê só o último parágrafo e marca a primeira opção que parece familiar.",
      alternativas: [
        "Ela acertou o caminho, porque a última frase sempre traz a resposta.",
        "Ela pulou o comando: precisa ver o que foi pedido e conferir no texto inteiro.",
        "O comando não importa quando a banca é conhecida.",
        "Basta marcar a alternativa mais longa."
      ],
      gabarito: 1,
      explicacao: { texto: "O comando diz o que a questão pede. Ler só o fim do texto e marcar a opção familiar troca o pedido da banca por um hábito. A alternativa correta descreve esse erro." }
    }),
    q({
      id: "pt-c-2", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Quando o comando pede a alternativa incorreta, a estudante deve marcar a frase que está de acordo com o texto.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Se o comando pede a incorreta, a resposta é a frase que não se sustenta. Marcar a frase correta inverte o pedido." }
    }),
    q({
      id: "pt-c-3", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "FGV",
      formato: "multipla",
      comando: "Assinale a opção que indica o primeiro passo.",
      enunciado: "Antes de escolher uma alternativa, o que a estudante deve fazer?",
      alternativas: [
        "Ler o comando e dizer, com as próprias palavras, o que foi pedido.",
        "Começar pela alternativa D, porque as bancas escondem o gabarito no fim.",
        "Ignorar palavras como “exceto” e “não”.",
        "Responder pelo título do texto, sem ler o enunciado."
      ],
      gabarito: 0,
      explicacao: { texto: "O primeiro passo é ler o comando. Palavras como “exceto” mudam a resposta. Começar pela última letra ou pelo título não substitui o pedido da questão." }
    }),
    q({
      id: "pt-c-4", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "IBAM",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Destacar o comando ajuda a perceber se a questão pede a correta, a incorreta ou o sentido de um trecho.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. O comando define o tipo de resposta. Sem esse destaque, a estudante pode acertar o conteúdo e ainda assim marcar a opção errada." }
    }),
    q({
      id: "pt-c-5", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "FGV",
      formato: "multipla",
      comando: "Assinale a opção que descreve o cuidado certo.",
      enunciado: "O comando diz: “Assinale a alternativa que NÃO está de acordo com o texto.” A estudante encontra três frases fiéis ao texto e uma que troca a data.",
      alternativas: [
        "Ela marca uma frase fiel, porque o texto a confirma.",
        "Ela marca a frase que troca a data, porque o comando pede o que não está de acordo.",
        "Ela ignora a palavra NÃO, porque o assunto já é conhecido.",
        "Ela marca a alternativa mais curta."
      ],
      gabarito: 1,
      explicacao: { texto: "A palavra NÃO muda o pedido. A resposta é a frase que não se sustenta no texto. Marcar uma frase fiel inverte o comando." }
    }),
    q({
      id: "pt-c-6", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Avança SP",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Se o comando pede o sentido de um trecho, a estudante pode responder com o título do texto, mesmo quando o trecho diz outra coisa.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O comando aponta o trecho. O título não substitui o sentido pedido." }
    }),

    q({
      id: "pt-i-1", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Texto: “A prefeitura abriu inscrição para auxiliar administrativo. O prazo termina na sexta-feira. Quem perder a data não entra neste edital.”",
      alternativas: [
        "A inscrição fica aberta depois da sexta-feira.",
        "O texto fala de um cargo de auxiliar administrativo e de um prazo.",
        "O texto informa o salário do cargo.",
        "Qualquer pessoa entra no edital mesmo depois do prazo."
      ],
      gabarito: 1,
      explicacao: { texto: "O texto cita auxiliar administrativo e o prazo de sexta-feira. Não fala de salário, e diz o contrário de inscrição depois do prazo." }
    }),
    q({
      id: "pt-i-2", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Texto: “O atendimento ao público começa às 9h e termina às 16h.” O item afirma: “O atendimento termina às 17h.”",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O texto diz 16h. Trocar o horário cria uma informação que o texto não traz." }
    }),
    q({
      id: "pt-i-3", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "FGV",
      formato: "multipla",
      comando: "Assinale a opção que o texto autoriza.",
      enunciado: "Texto: “A câmara publicou o edital no site oficial. O aviso no mural é só um lembrete.”",
      alternativas: [
        "O mural substitui o site oficial.",
        "O edital foi publicado no site oficial, e o mural apenas lembra.",
        "Não houve publicação.",
        "O texto diz que o edital saiu só no jornal."
      ],
      gabarito: 1,
      explicacao: { texto: "O texto separa publicação e lembrete. A opção correta repete essa relação. As outras inventam mural como substituto, ausência de publicação ou jornal." }
    }),
    q({
      id: "pt-i-4", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Avança SP",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Texto: “Leve documento com foto no dia da prova.” O item afirma: “O texto pede documento com foto.”",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Ele repete o pedido do texto, sem acrescentar outro documento." }
    }),
    q({
      id: "pt-i-5", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "IBAM",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Texto: “O recurso deve ser entregue até as 17h. Depois desse horário, o setor não recebe o pedido neste dia.”",
      alternativas: [
        "O setor recebe o recurso às 18h no mesmo dia.",
        "O setor não recebe o recurso depois das 17h neste dia.",
        "O texto informa o valor da taxa.",
        "O prazo do recurso é de trinta dias."
      ],
      gabarito: 1,
      explicacao: { texto: "O texto fixa o corte às 17h. As outras opções inventam recebimento depois do horário, taxa ou prazo de trinta dias." }
    }),
    q({
      id: "pt-i-6", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Vunesp",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Texto: “A lista de aprovados sai no site da câmara. O cartaz no corredor só reproduz o aviso.” O item afirma: “O cartaz no corredor substitui a publicação no site da câmara.”",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O texto diz que o cartaz só reproduz o aviso. Ele não substitui a publicação no site." }
    }),

    q({
      id: "rl-p-1", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A frase “O edital foi publicado” pode ser verdadeira ou falsa. Por isso, ela é uma proposição.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Proposição é frase declarativa que pode ser julgada verdadeira ou falsa." }
    }),
    q({
      id: "rl-p-2", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa que apresenta uma proposição.",
      enunciado: "Qual frase pode ser classificada como verdadeira ou falsa?",
      alternativas: [
        "Feche a porta.",
        "Que horas são?",
        "O concurso tem prova objetiva.",
        "Estude mais!"
      ],
      gabarito: 2,
      explicacao: { texto: "“O concurso tem prova objetiva” pode ser verdadeiro ou falso. Ordem, pergunta e exclamação não são proposições." }
    }),
    q({
      id: "rl-p-3", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A pergunta “Você já se inscreveu?” é uma proposição, porque fala de inscrição.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Pergunta não se classifica como verdadeira ou falsa. O assunto da frase não basta." }
    }),
    q({
      id: "rl-p-4", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "IBAM",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A negação de “A prova começa às 8h” é:",
      alternativas: [
        "A prova começa às 9h.",
        "A prova não começa às 8h.",
        "A prova é fácil.",
        "Comece a prova."
      ],
      gabarito: 1,
      explicacao: { texto: "Negar uma proposição é afirmar que ela não ocorre. Trocar o horário, mudar o assunto ou dar uma ordem não é a negação." }
    }),
    q({
      id: "rl-p-5", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Avança SP",
      formato: "multipla",
      comando: "Assinale a alternativa que apresenta uma proposição.",
      enunciado: "Qual frase pode ser classificada como verdadeira ou falsa?",
      alternativas: [
        "Entregue o documento.",
        "Onde fica o protocolo?",
        "A inscrição foi confirmada.",
        "Que dia corrido!"
      ],
      gabarito: 2,
      explicacao: { texto: "“A inscrição foi confirmada” pode ser verdadeira ou falsa. Ordem, pergunta e exclamação não são proposições." }
    }),
    q({
      id: "rl-p-6", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A negação de “O prazo está aberto” é “O prazo não está aberto”.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Negar a proposição é afirmar que ela não ocorre." }
    }),

    q({
      id: "rl-pct-1", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Uma taxa de inscrição custa R$ 80,00. A estudante tem desconto de 10%. Quanto ela paga?",
      alternativas: ["R$ 8,00", "R$ 70,00", "R$ 72,00", "R$ 88,00"],
      gabarito: 2,
      explicacao: { texto: "10% de 80 é 8. Com desconto, ela paga 80 − 8 = 72. R$ 8,00 é só o desconto. R$ 70,00 tira 10 reais, não 10%." }
    }),
    q({
      id: "rl-pct-2", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "50% de 40 vagas corresponde a 20 vagas.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. 50% é a metade. A metade de 40 é 20." }
    }),
    q({
      id: "rl-pct-3", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "FGV",
      formato: "multipla",
      comando: "Assinale a opção correta.",
      enunciado: "De 200 candidatos, 25% faltaram. Quantos faltaram?",
      alternativas: ["25", "50", "75", "150"],
      gabarito: 1,
      explicacao: { texto: "25% de 200 é um quarto de 200, ou seja, 50. 150 é quem compareceu, se 50 faltaram." }
    }),
    q({
      id: "rl-pct-4", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Avança SP",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "10% de 50 é igual a 10.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. 10% de 50 é 5. O número 10 seria 20% de 50." }
    }),
    q({
      id: "rl-pct-5", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "De 80 candidatos, 25% foram aprovados na primeira fase. Quantos foram aprovados?",
      alternativas: ["25", "20", "40", "55"],
      gabarito: 1,
      explicacao: { texto: "25% é um quarto. Um quarto de 80 é 20. O número 25 só repete a porcentagem. 55 é quem não foi aprovado, se 25 tivessem passado." }
    }),
    q({
      id: "rl-pct-6", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "IBAM",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "20% de 50 é igual a 20.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. 20% de 50 é 10. O número 20 seria 40% de 50." }
    }),

    q({
      id: "inf-s-1", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A estudante recebe um e-mail pedindo a senha do portal de inscrição, com um link parecido com o site da banca.",
      alternativas: [
        "Ela deve enviar a senha, porque o e-mail citou o concurso.",
        "Ela não deve enviar a senha e deve abrir o site da banca pelo endereço que já conhece.",
        "Senha pode ser compartilhada se o prazo estiver acabando.",
        "Todo link em e-mail de concurso é seguro."
      ],
      gabarito: 1,
      explicacao: { texto: "Pedido de senha por e-mail e link parecido são sinais de golpe. O caminho seguro é não enviar a senha e entrar pelo endereço já conhecido." }
    }),
    q({
      id: "inf-s-2", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Compartilhar a senha do computador do trabalho com um colega é uma prática segura, desde que o colega seja da mesma equipe.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Senha é pessoal. Compartilhar tira o controle de quem acessou o sistema." }
    }),
    q({
      id: "inf-s-3", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "FGV",
      formato: "multipla",
      comando: "Assinale a opção correta.",
      enunciado: "Qual senha é a mais adequada para uma conta de estudo?",
      alternativas: [
        "123456",
        "O próprio nome da estudante",
        "Uma senha longa, diferente das outras contas, que ela não anota em local público",
        "A mesma senha do e-mail e do banco"
      ],
      gabarito: 2,
      explicacao: { texto: "Senha longa e exclusiva reduz o estrago se uma conta vazar. Sequência óbvia, nome e senha repetida facilitam o acesso indevido." }
    }),
    q({
      id: "inf-s-4", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "IBAM",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Antes de clicar em um link recebido, vale conferir se o endereço corresponde ao site oficial.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Conferir o endereço evita página falsa que imita a banca ou o órgão." }
    }),
    q({
      id: "inf-s-5", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Avança SP",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A estudante usa um computador da biblioteca para entrar no portal de inscrição.",
      alternativas: [
        "Ela pode deixar a sessão aberta, porque a biblioteca é um lugar público.",
        "Ela deve sair da conta e fechar o navegador ao terminar.",
        "Ela deve anotar a senha no caderno da biblioteca.",
        "Ela pode emprestar o login para a pessoa da mesa ao lado."
      ],
      gabarito: 1,
      explicacao: { texto: "Em computador compartilhado, sair da conta evita que outra pessoa use o acesso. Sessão aberta, senha anotada e login emprestado abrem o risco." }
    }),
    q({
      id: "inf-s-6", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Um antivírus atualizado dispensa a estudante de conferir o endereço de um link recebido por mensagem.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Antivírus ajuda, mas não substitui conferir o endereço. Link falso ainda pode levar a página que pede senha." }
    }),

    q({
      id: "inf-a-1", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A estudante salvou o comprovante na nuvem e vai anexá-lo na inscrição.",
      alternativas: [
        "Salvar na nuvem dispensa conferir o nome e o conteúdo do arquivo enviado.",
        "Ela deve abrir o arquivo e confirmar que é o comprovante certo antes de enviar.",
        "Qualquer arquivo com nome parecido serve.",
        "A nuvem troca sozinha o arquivo errado pelo certo."
      ],
      gabarito: 1,
      explicacao: { texto: "A nuvem guarda o arquivo. Ela não confere se o anexo é o documento pedido. A estudante precisa abrir e confirmar." }
    }),
    q({
      id: "inf-a-2", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Um arquivo salvo apenas na área de trabalho de um computador emprestado fica garantido para a estudante depois que ela sai da máquina.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Computador emprestado pode ser limpo ou usado por outra pessoa. Sem cópia sob controle dela, o arquivo pode sumir." }
    }),
    q({
      id: "inf-a-3", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "FGV",
      formato: "multipla",
      comando: "Assinale a opção correta.",
      enunciado: "O edital pede o arquivo em PDF. A estudante só tem o documento em outro formato.",
      alternativas: [
        "Ela envia qualquer formato, porque a banca converte tudo.",
        "Ela gera o PDF, confere se abre e só então anexa.",
        "Ela muda só a extensão do nome, sem converter o arquivo.",
        "Ela envia uma foto tremida da tela."
      ],
      gabarito: 1,
      explicacao: { texto: "O formato pedido precisa ser o do arquivo, não só o nome. Gerar o PDF e abrir para conferir evita anexo ilegível ou recusado." }
    }),
    q({
      id: "inf-a-4", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Avança SP",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Guardar uma cópia do comprovante de inscrição ajuda se o site falhar depois do envio.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. A cópia não substitui a inscrição, mas permite conferir o que foi enviado se a página falhar." }
    }),
    q({
      id: "inf-a-5", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A estudante baixou o comprovante, e o arquivo ficou na pasta de downloads com um nome genérico.",
      alternativas: [
        "Ela anexa o primeiro arquivo da pasta, sem abrir.",
        "Ela abre o arquivo, confere o conteúdo e o nome, e só então anexa.",
        "Ela muda só a data do arquivo e envia.",
        "A pasta de downloads escolhe sozinha o comprovante certo."
      ],
      gabarito: 1,
      explicacao: { texto: "Nome genérico não garante o conteúdo. Abrir e conferir evita enviar arquivo errado." }
    }),
    q({
      id: "inf-a-6", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "IBAM",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Trocar só a extensão do nome de um arquivo, sem converter o conteúdo, já gera o PDF pedido pelo edital.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. A extensão no nome não converte o arquivo. O PDF precisa ser gerado de verdade." }
    }),

    q({
      id: "dc-37-1", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A administração pública direta e indireta obedece aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência.",
      gabarito: "Certo",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está certo. O art. 37, caput, da Constituição lista esses cinco princípios para a administração direta e indireta." }
    }),
    q({
      id: "dc-37-2", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Um servidor escolhe atender primeiro o pedido de um parente, deixando a fila de lado.",
      alternativas: [
        "A conduta respeita a impessoalidade.",
        "A conduta fere a impessoalidade, porque o atendimento público não pode privilegiar pessoa determinada.",
        "Parentesco autoriza furar a fila no serviço público.",
        "Impessoalidade vale só para empresas privadas."
      ],
      gabarito: 1,
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "Impessoalidade impede tratar alguém com privilégio ou perseguição. Atender o parente antes da fila fere esse princípio." }
    }),
    q({
      id: "dc-37-3", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Publicidade, no art. 37, significa que o ato administrativo pode ficar só no conhecimento de quem o praticou.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está errado. Publicidade exige transparência do ato, com as ressalvas que a própria Constituição admite. Guardar o ato só para quem o praticou contraria o princípio." }
    }),
    q({
      id: "dc-37-4", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "IBAM",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Qual princípio exige que a administração atue conforme a lei?",
      alternativas: ["Legalidade", "Somente a eficiência", "Apenas a publicidade", "Nenhum princípio constitucional"],
      gabarito: 0,
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "Legalidade prende a administração à lei. Eficiência e publicidade são outros princípios do mesmo artigo e não substituem essa exigência." }
    }),
    q({
      id: "dc-37-5", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Avança SP",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A prefeitura publica no site o resultado do concurso, com a lista de aprovados.",
      alternativas: [
        "A publicação fere a publicidade, porque o resultado deveria ficar secreto.",
        "A publicação atende a publicidade, porque torna o ato conhecido, nas hipóteses da Constituição.",
        "Publicidade vale só para empresas privadas.",
        "O resultado pode ficar só com a comissão, sem qualquer divulgação."
      ],
      gabarito: 1,
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "Publicidade pede transparência do ato, com as ressalvas da Constituição. Publicar o resultado no site segue esse princípio. Guardar o resultado só com a comissão o contraria." }
    }),
    q({
      id: "dc-37-6", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Vunesp",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Moralidade, no art. 37, autoriza o servidor a agir de modo desonesto, desde que o ato seja rápido.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está errado. Moralidade pede atuação honesta. Rapidez não autoriza conduta desonesta." }
    }),

    q({
      id: "dc-cp-1", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A investidura em cargo ou emprego público depende de aprovação prévia em concurso público, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.",
      gabarito: "Certo",
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "O item está certo. É o texto do art. 37, II. A ressalva é o cargo em comissão de livre nomeação e exoneração." }
    }),
    q({
      id: "dc-cp-2", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Para um cargo efetivo de auxiliar administrativo em prefeitura, a regra constitucional é:",
      alternativas: [
        "Nomeação livre, sem concurso.",
        "Aprovação prévia em concurso público de provas ou de provas e títulos.",
        "Sorteio entre os moradores do bairro.",
        "Indicação exclusiva do vereador do distrito."
      ],
      gabarito: 1,
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "Cargo efetivo depende de concurso de provas ou de provas e títulos, conforme o art. 37, II. Nomeação livre fica na ressalva do cargo em comissão." }
    }),
    q({
      id: "dc-cp-3", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Todo cargo em comissão também exige concurso público, sem qualquer ressalva na Constituição.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "O item está errado. O art. 37, II, ressalva as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração." }
    }),
    q({
      id: "dc-cp-4", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "Avança SP",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "O prazo de validade do concurso público é de até:",
      alternativas: [
        "seis meses, sem prorrogação",
        "dois anos, prorrogável uma vez por igual período",
        "dez anos, sem regra de prorrogação",
        "prazo livre, definido só pelo candidato"
      ],
      gabarito: 1,
      lei: "Constituição Federal, art. 37, III",
      explicacao: { texto: "O art. 37, III, fixa validade de até dois anos, prorrogável uma vez por igual período." }
    }),
    q({
      id: "dc-cp-5", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "IBAM",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A validade de um concurso público foi fixada em dois anos. A administração quer prorrogar.",
      alternativas: [
        "Pode prorrogar uma vez, por igual período.",
        "Pode prorrogar quantas vezes quiser.",
        "Não pode prorrogar em nenhuma hipótese.",
        "A prorrogação depende só da vontade do candidato."
      ],
      gabarito: 0,
      lei: "Constituição Federal, art. 37, III",
      explicacao: { texto: "O art. 37, III, permite validade de até dois anos, prorrogável uma vez por igual período. Não há prorrogação livre nem vedação absoluta." }
    }),
    q({
      id: "dc-cp-6", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A aprovação em concurso público, por si só, já equivale à posse no cargo efetivo, mesmo sem os demais atos de investidura.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "O item está errado. O concurso é condição prévia de investidura. A aprovação não substitui os demais atos, como a nomeação e a posse." }
    }),

    q({
      id: "da-a-1", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Se o agente usa o ato administrativo para fim diverso do interesse público previsto na lei, há desvio de finalidade.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Finalidade é o fim público do ato. Usar o ato para outro fim caracteriza desvio de finalidade." }
    }),
    q({
      id: "da-a-2", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A prefeita remove uma servidora para cidade distante só para puni-la, sem necessidade do serviço.",
      alternativas: [
        "O ato é válido, porque remoção nunca se controla.",
        "Há indício de desvio de finalidade, porque a remoção serviu de punição disfarçada.",
        "Punição disfarçada é finalidade pública.",
        "Só o Poder Judiciário pode praticar ato administrativo."
      ],
      gabarito: 1,
      explicacao: { texto: "Remoção existe para atender o serviço. Usá-la só para punir desvia a finalidade do ato." }
    }),
    q({
      id: "da-a-3", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A finalidade do ato administrativo pode ser o interesse particular do agente, desde que o formulário esteja preenchido.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. A finalidade é pública. Interesse particular do agente não substitui esse fim, mesmo com formulário completo." }
    }),
    q({
      id: "da-a-4", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "IBAM",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Entre os elementos do ato administrativo, a finalidade corresponde:",
      alternativas: [
        "ao resultado de interesse público que a lei quer alcançar",
        "ao nome do prédio onde o ato foi assinado",
        "à vontade particular de favorecer um amigo",
        "ao horário do cafezinho da repartição"
      ],
      gabarito: 0,
      explicacao: { texto: "Finalidade é o resultado de interesse público previsto na lei. Local, favor pessoal e rotina interna não definem esse elemento." }
    }),
    q({
      id: "da-a-5", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Avança SP",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "A autoridade aplica sanção prevista em lei, mas o faz só para prejudicar um desafeto, sem relação com a infração.",
      alternativas: [
        "O ato é válido, porque a sanção existe na lei.",
        "Há indício de desvio de finalidade, porque a sanção serviu a perseguição pessoal.",
        "Perseguir desafeto é finalidade pública.",
        "Só o particular pratica ato administrativo."
      ],
      gabarito: 1,
      explicacao: { texto: "A sanção pode existir na lei e, ainda assim, ser usada para fim diverso do interesse público. Perseguir desafeto desvia a finalidade do ato." }
    }),
    q({
      id: "da-a-6", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Vunesp",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A competência da autoridade basta para validar o ato, mesmo quando a finalidade buscada é o interesse particular do agente.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Competência e finalidade são exigências distintas. Autoridade competente não autoriza fim particular." }
    }),

    q({
      id: "da-l-1", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A licitação busca selecionar a proposta apta a gerar o resultado mais vantajoso para a administração e trata os interessados com isonomia, nos termos da lei.",
      gabarito: "Certo",
      lei: "Lei 14.133/2021, art. 11",
      explicacao: { texto: "O item está certo. A Lei 14.133/2021 coloca entre os objetivos da licitação o resultado mais vantajoso e o tratamento isonômico." }
    }),
    q({
      id: "da-l-2", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Na licitação, isonomia significa:",
      alternativas: [
        "escolher sempre a empresa do amigo do gestor",
        "tratar os interessados de forma igual, nas condições da lei",
        "dispensar qualquer regra de edital",
        "proibir a participação de qualquer empresa"
      ],
      gabarito: 1,
      lei: "Lei 14.133/2021, art. 5º",
      explicacao: { texto: "Isonomia é igualdade de tratamento entre os interessados, dentro da lei. Favoritismo, dispensa de regra e proibição geral contrariam essa ideia." }
    }),
    q({
      id: "da-l-3", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "A administração pode ignorar o edital e escolher o licitante pelo critério que o gestor preferir no dia da sessão.",
      gabarito: "Errado",
      lei: "Lei 14.133/2021, art. 5º",
      explicacao: { texto: "O item está errado. O edital vincula a administração e os licitantes. O critério de julgamento precisa estar previamente definido." }
    }),
    q({
      id: "da-l-4", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Avança SP",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "O edital de licitação serve para:",
      alternativas: [
        "esconder as regras até o fim da sessão",
        "divulgar as regras do certame para os interessados",
        "substituir a Constituição",
        "garantir a vitória de uma empresa já escolhida"
      ],
      gabarito: 1,
      explicacao: { texto: "O edital torna públicas as regras do certame. Ele não esconde critério nem garante vencedor antecipado." }
    }),
    q({
      id: "da-l-5", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "FGV",
      formato: "multipla",
      comando: "Assinale a opção correta.",
      enunciado: "Duas empresas pedem o mesmo esclarecimento sobre o edital. A comissão responde só a uma delas, em conversa reservada.",
      alternativas: [
        "A conduta respeita a isonomia, porque uma resposta já basta.",
        "A conduta fere a isonomia, porque os interessados devem receber o mesmo tratamento nas condições da lei.",
        "Conversa reservada substitui o edital.",
        "Isonomia vale só depois da assinatura do contrato."
      ],
      gabarito: 1,
      lei: "Lei 14.133/2021, art. 5º",
      explicacao: { texto: "Isonomia pede tratamento igual aos interessados. Responder só a uma empresa, em reserva, quebra essa igualdade." }
    }),
    q({
      id: "da-l-6", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "IBAM",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "O resultado mais vantajoso autoriza a administração a escolher o licitante sem seguir o critério publicado no edital.",
      gabarito: "Errado",
      lei: "Lei 14.133/2021, arts. 5º e 11",
      explicacao: { texto: "O item está errado. A busca do resultado vantajoso ocorre dentro das regras previamente divulgadas. O critério do edital não pode ser abandonado no dia da sessão." }
    }),

    q({
      id: "et-d-1", materia: "etica", habilidade: "et-dever", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "O servidor deve tratar o público com urbanidade e não pode usar o cargo para obter vantagem pessoal.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Urbanidade e vedação de vantagem pessoal são deveres básicos de quem ocupa cargo público." }
    }),
    q({
      id: "et-d-2", materia: "etica", habilidade: "et-dever", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Uma pessoa chega ao balcão sem entender o formulário. A conduta adequada do servidor é:",
      alternativas: [
        "responder com grosseria para a fila andar",
        "explicar o formulário com respeito e dentro da regra do serviço",
        "pedir um favor pessoal em troca da informação",
        "mandar a pessoa embora sem dizer o motivo"
      ],
      gabarito: 1,
      explicacao: { texto: "Urbanidade pede tratamento respeitoso. Grosseria, troca de favor e recusa sem explicação afastam o dever do atendimento." }
    }),
    q({
      id: "et-d-3", materia: "etica", habilidade: "et-dever", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Usar o carro oficial para uma viagem particular de fim de semana é compatível com o dever do servidor.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Bem público serve à finalidade pública. Uso particular do carro oficial desvia esse dever." }
    }),
    q({
      id: "et-d-4", materia: "etica", habilidade: "et-dever", bancaEstilo: "IBAM",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "O servidor toma conhecimento de um erro no processo e pode corrigi-lo pelo caminho previsto.",
      alternativas: [
        "Deve esconder o erro para não se incomodar.",
        "Deve seguir o caminho previsto para corrigir o erro.",
        "Pode cobrar para corrigir.",
        "Só corrige se a pessoa for conhecida."
      ],
      gabarito: 1,
      explicacao: { texto: "O dever é corrigir pelo caminho previsto. Esconder, cobrar ou atender só conhecido quebra a ética do serviço." }
    }),
    q({
      id: "et-d-5", materia: "etica", habilidade: "et-dever", bancaEstilo: "Avança SP",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "No fim do expediente, ainda há uma pessoa na fila com dúvida sobre o documento que falta.",
      alternativas: [
        "O servidor manda a pessoa voltar outro dia, sem explicar o que falta.",
        "O servidor informa, com respeito, qual documento falta e como entregá-lo.",
        "O servidor pede um favor pessoal para informar.",
        "O servidor atende só se a pessoa for conhecida."
      ],
      gabarito: 1,
      explicacao: { texto: "Urbanidade pede tratamento respeitoso e informação dentro da regra. Recusa sem explicação, troca de favor e atendimento só a conhecido afastam o dever." }
    }),
    q({
      id: "et-d-6", materia: "etica", habilidade: "et-dever", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "O servidor pode usar o crachá funcional para obter desconto em loja particular, porque o crachá identifica o cargo.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O crachá identifica o cargo para o serviço. Usá-lo para vantagem pessoal em loja particular desvia o dever." }
    }),

    q({
      id: "et-p-1", materia: "etica", habilidade: "et-presente", bancaEstilo: "Cebraspe",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Aceitar presente de quem tem interesse em decisão do servidor compromete a impessoalidade, mesmo quando o presente parece pequeno.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Vantagem ligada ao cargo compromete a impessoalidade. O tamanho do presente não apaga o vínculo com a decisão." }
    }),
    q({
      id: "et-p-2", materia: "etica", habilidade: "et-presente", bancaEstilo: "Vunesp",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Uma empresa que aguarda licença oferece um almoço caro ao servidor que analisa o pedido.",
      alternativas: [
        "Ele pode aceitar, porque almoço não é dinheiro.",
        "Ele deve recusar, porque a oferta se liga à decisão que ele vai tomar.",
        "Ele deve aceitar e decidir a favor da empresa.",
        "Presente de empresa nunca se relaciona com o cargo."
      ],
      gabarito: 1,
      explicacao: { texto: "A oferta vem de quem depende da decisão. Recusar protege a impessoalidade. O formato almoço não muda o vínculo com o cargo." }
    }),
    q({
      id: "et-p-3", materia: "etica", habilidade: "et-presente", bancaEstilo: "FGV",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Se o presente for entregue depois da decisão, ele nunca gera problema ético.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Vantagem posterior ainda pode retribuir a decisão ou abrir expectativa para a próxima. O momento não limpa o problema." }
    }),
    q({
      id: "et-p-4", materia: "etica", habilidade: "et-presente", bancaEstilo: "Avança SP",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Qual atitude preserva a impessoalidade?",
      alternativas: [
        "Receber vantagem de quem será fiscalizado",
        "Decidir o pedido pelo critério do cargo, sem vantagem pessoal",
        "Pedir presente para acelerar o processo",
        "Atender primeiro quem oferece brinde"
      ],
      gabarito: 1,
      explicacao: { texto: "Impessoalidade pede decisão pelo critério do cargo. Vantagem, pedido de presente e preferência por quem oferece brinde quebram essa regra." }
    }),
    q({
      id: "et-p-5", materia: "etica", habilidade: "et-presente", bancaEstilo: "IBAM",
      formato: "multipla",
      comando: "Assinale a alternativa correta.",
      enunciado: "Um interessado oferece ingressos de show ao servidor que vai analisar o pedido na semana seguinte.",
      alternativas: [
        "O servidor pode aceitar, porque ingresso não é dinheiro.",
        "O servidor deve recusar, porque a oferta se liga à análise que ele vai fazer.",
        "O servidor deve aceitar e decidir a favor do interessado.",
        "Ingresso de show nunca se relaciona com o cargo."
      ],
      gabarito: 1,
      explicacao: { texto: "A oferta vem de quem depende da decisão. Recusar protege a impessoalidade. O formato ingresso não muda o vínculo com o cargo." }
    }),
    q({
      id: "et-p-6", materia: "etica", habilidade: "et-presente", bancaEstilo: "Vunesp",
      formato: "certo_errado",
      comando: "Julgue o item.",
      enunciado: "Pedir vantagem para acelerar um processo é compatível com a impessoalidade, se o pedido for atendido no mesmo dia.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Pedir vantagem liga o cargo a interesse pessoal. A pressa do atendimento não apaga esse problema." }
    }),

    q({
      id: "fund-pt-c-1", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "A questão diz: “Assinale a alternativa correta.” O que a estudante deve marcar?",
      alternativas: [
        "A frase que está de acordo com o que foi pedido.",
        "Qualquer frase, mesmo que esteja errada.",
        "Somente a última alternativa da lista.",
        "Nada, porque o comando não importa."
      ],
      gabarito: 0,
      explicacao: { texto: "O comando pede a alternativa correta. A estudante marca a frase que atende esse pedido. As outras opções ignoram o comando." }
    }),
    q({
      id: "fund-pt-c-2", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Se o comando pede a alternativa incorreta, a estudante deve marcar a frase que está certa.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Quando o comando pede a incorreta, a resposta é a frase que não se sustenta. Marcar a frase certa inverte o pedido." }
    }),
    q({
      id: "fund-pt-c-3", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a opção que indica o primeiro passo.",
      enunciado: "Antes de escolher a resposta, o que a estudante faz primeiro?",
      alternativas: [
        "Lê o comando e vê o que a questão pede.",
        "Marca a letra D sem ler.",
        "Pula a palavra “não”.",
        "Responde só pelo título."
      ],
      gabarito: 0,
      explicacao: { texto: "O primeiro passo é ler o comando. Sem isso, a estudante pode marcar uma opção que não responde ao pedido." }
    }),
    q({
      id: "fund-pt-i-1", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "IBAM",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "Texto: “A prova começa às 8 horas.” O que o texto diz?",
      alternativas: [
        "A prova começa às 9 horas.",
        "A prova começa às 8 horas.",
        "A prova foi cancelada.",
        "O texto fala do salário do cargo."
      ],
      gabarito: 1,
      explicacao: { texto: "O texto informa o horário de início: 8 horas. As outras opções mudam o horário, inventam cancelamento ou falam de salário, que o texto não traz." }
    }),
    q({
      id: "fund-pt-i-2", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Texto: “Leve caneta azul.” O item afirma: “O texto pede caneta azul.”",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Ele só repete o que o texto pede, sem acrescentar outro material." }
    }),
    q({
      id: "fund-pt-i-3", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Vunesp",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Texto: “A inscrição termina na segunda-feira.” O item afirma: “A inscrição termina na terça-feira.”",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O texto diz segunda-feira. Trocar o dia cria uma informação que o texto não traz." }
    }),

    q({
      id: "fund-rl-p-1", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa que apresenta uma proposição.",
      enunciado: "Qual frase pode ser verdadeira ou falsa?",
      alternativas: [
        "Feche a janela.",
        "Que horas são?",
        "A sala está aberta.",
        "Estude agora!"
      ],
      gabarito: 2,
      explicacao: { texto: "“A sala está aberta” pode ser verdadeira ou falsa. Ordem, pergunta e exclamação não são proposições." }
    }),
    q({
      id: "fund-rl-p-2", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "A frase “O edital saiu hoje” pode ser verdadeira ou falsa. Por isso, ela é uma proposição.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Proposição é frase que pode ser julgada verdadeira ou falsa." }
    }),
    q({
      id: "fund-rl-p-3", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "FGV",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "A pergunta “Você trouxe o documento?” é uma proposição.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Pergunta não se classifica como verdadeira ou falsa." }
    }),
    q({
      id: "fund-rl-pct-1", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "IBAM",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "Quanto é 10% de 50?",
      alternativas: ["10", "5", "50", "15"],
      gabarito: 1,
      explicacao: { texto: "10% de 50 é 50 dividido por 10, ou seja, 5. O número 10 seria 20% de 50." }
    }),
    q({
      id: "fund-rl-pct-2", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "50% de 20 é igual a 10.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. 50% é a metade. A metade de 20 é 10." }
    }),
    q({
      id: "fund-rl-pct-3", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Avança SP",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "Quanto é 25% de 40?",
      alternativas: ["25", "4", "10", "20"],
      gabarito: 2,
      explicacao: { texto: "25% é um quarto. Um quarto de 40 é 10. O número 20 seria a metade, ou 50%." }
    }),

    q({
      id: "fund-inf-s-1", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "A senha do e-mail da estudante deve ser:",
      alternativas: [
        "Passada para qualquer colega.",
        "Só dela, sem entregar a outra pessoa.",
        "Igual ao próprio nome.",
        "Escrita no mural da sala."
      ],
      gabarito: 1,
      explicacao: { texto: "Senha é pessoal. Entregar a outra pessoa, usar o próprio nome ou deixar a senha à vista facilita o acesso indevido." }
    }),
    q({
      id: "fund-inf-s-2", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Se um e-mail pede a senha do portal de inscrição, a estudante deve enviar a senha.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Pedido de senha por e-mail é sinal de golpe. A senha não se envia por esse caminho." }
    }),
    q({
      id: "fund-inf-s-3", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a opção correta.",
      enunciado: "Antes de clicar em um link recebido, o que vale fazer?",
      alternativas: [
        "Clicar logo, sem olhar o endereço.",
        "Conferir se o endereço é o do site que ela já conhece.",
        "Enviar a senha junto com o clique.",
        "Encaminhar o link para toda a turma."
      ],
      gabarito: 1,
      explicacao: { texto: "Conferir o endereço evita página falsa. Clicar sem olhar, enviar senha ou espalhar o link aumenta o risco." }
    }),
    q({
      id: "fund-inf-a-1", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Antes de enviar um arquivo, vale abrir e conferir se é o documento pedido.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Abrir o arquivo evita enviar documento errado ou ilegível." }
    }),
    q({
      id: "fund-inf-a-2", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "O edital pede o arquivo em PDF. O que a estudante deve enviar?",
      alternativas: [
        "Qualquer arquivo, mesmo sem ser PDF.",
        "O documento no formato PDF, depois de conferir se abre.",
        "Só uma foto tremida da tela.",
        "Um arquivo vazio, só com o nome certo."
      ],
      gabarito: 1,
      explicacao: { texto: "O formato pedido é o do arquivo. Gerar o PDF e abrir para conferir evita anexo recusado." }
    }),
    q({
      id: "fund-inf-a-3", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Guardar uma cópia do comprovante de inscrição ajuda se o site falhar depois.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. A cópia permite conferir o que foi enviado se a página falhar." }
    }),

    q({
      id: "fund-dc-37-1", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "A administração pública deve agir conforme a lei. Esse princípio se chama:",
      alternativas: ["Legalidade", "Sorteio", "Favor pessoal", "Silêncio"],
      gabarito: 0,
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "Legalidade prende a administração à lei. Sorteio, favor pessoal e silêncio não são esse princípio." }
    }),
    q({
      id: "fund-dc-37-2", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "A administração pública deve seguir legalidade, impessoalidade, moralidade, publicidade e eficiência.",
      gabarito: "Certo",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está certo. O art. 37, caput, lista esses cinco princípios." }
    }),
    q({
      id: "fund-dc-37-3", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "FGV",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Publicidade quer dizer que o ato pode ficar só com quem o praticou.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está errado. Publicidade pede transparência do ato, com as ressalvas da Constituição. Guardar o ato só para quem o praticou contraria o princípio." }
    }),
    q({
      id: "fund-dc-cp-1", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Em regra, cargo efetivo depende de concurso público.",
      gabarito: "Certo",
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "O item está certo. A investidura em cargo ou emprego público depende de concurso, com a ressalva do cargo em comissão de livre nomeação e exoneração." }
    }),
    q({
      id: "fund-dc-cp-2", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "O prazo de validade do concurso público é de até:",
      alternativas: [
        "seis meses, sem prorrogação",
        "dois anos, prorrogável uma vez por igual período",
        "dez anos",
        "prazo escolhido só pelo candidato"
      ],
      gabarito: 1,
      lei: "Constituição Federal, art. 37, III",
      explicacao: { texto: "O art. 37, III, fixa validade de até dois anos, prorrogável uma vez por igual período." }
    }),
    q({
      id: "fund-dc-cp-3", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Todo cargo em comissão também exige concurso, sem qualquer ressalva na Constituição.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "O item está errado. O art. 37, II, ressalva o cargo em comissão declarado em lei de livre nomeação e exoneração." }
    }),

    q({
      id: "fund-da-a-1", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "O ato administrativo deve buscar:",
      alternativas: [
        "O interesse público previsto na lei.",
        "Só o interesse particular do servidor.",
        "Um favor para um amigo.",
        "Nenhum fim."
      ],
      gabarito: 0,
      explicacao: { texto: "A finalidade do ato é pública. Interesse particular, favor a amigo e ausência de fim não atendem esse elemento." }
    }),
    q({
      id: "fund-da-a-2", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Se o servidor usa o ato para um fim pessoal, e não para o interesse público, há desvio de finalidade.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Usar o ato para fim diverso do interesse público caracteriza desvio de finalidade." }
    }),
    q({
      id: "fund-da-a-3", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "FGV",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "O ato pode ter como fim o interesse particular do agente, se o papel estiver preenchido.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Formulário completo não troca a finalidade pública pelo interesse particular do agente." }
    }),
    q({
      id: "fund-da-l-1", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "IBAM",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "O edital de licitação serve para:",
      alternativas: [
        "Esconder as regras até o fim.",
        "Mostrar as regras do certame aos interessados.",
        "Garantir a vitória de uma empresa já escolhida.",
        "Substituir a Constituição."
      ],
      gabarito: 1,
      explicacao: { texto: "O edital torna públicas as regras. Ele não esconde critério nem garante vencedor antecipado." }
    }),
    q({
      id: "fund-da-l-2", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Na licitação, os interessados devem ser tratados de forma igual, nas condições da lei.",
      gabarito: "Certo",
      lei: "Lei 14.133/2021, art. 5º",
      explicacao: { texto: "O item está certo. Isonomia é igualdade de tratamento entre os interessados, dentro da lei." }
    }),
    q({
      id: "fund-da-l-3", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "O gestor pode ignorar o edital e escolher o vencedor pelo critério que preferir no dia.",
      gabarito: "Errado",
      lei: "Lei 14.133/2021, art. 5º",
      explicacao: { texto: "O item está errado. O edital vincula a administração. O critério precisa estar definido antes." }
    }),

    q({
      id: "fund-et-d-1", materia: "etica", habilidade: "et-dever", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "No atendimento, o servidor deve:",
      alternativas: [
        "Tratar a pessoa com respeito.",
        "Gritar para a fila andar.",
        "Pedir presente.",
        "Atender só quem conhece."
      ],
      gabarito: 0,
      explicacao: { texto: "Urbanidade pede tratamento respeitoso. Grosseria, pedido de presente e atendimento só a conhecido afastam o dever." }
    }),
    q({
      id: "fund-et-d-2", materia: "etica", habilidade: "et-dever", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "O servidor não pode usar o cargo para obter vantagem pessoal.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. O cargo serve ao interesse público. Vantagem pessoal pelo cargo quebra esse dever." }
    }),
    q({
      id: "fund-et-d-3", materia: "etica", habilidade: "et-dever", bancaEstilo: "FGV",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "Usar o carro oficial para passeio particular no fim de semana é correto.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Bem público serve à finalidade pública. Passeio particular desvia esse uso." }
    }),
    q({
      id: "fund-et-p-1", materia: "etica", habilidade: "et-presente", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "fundamental",
      comando: "Julgue o item.",
      enunciado: "O servidor não deve aceitar presente de quem espera uma decisão dele.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Presente ligado à decisão compromete a impessoalidade." }
    }),
    q({
      id: "fund-et-p-2", materia: "etica", habilidade: "et-presente", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "Uma empresa que espera licença oferece um almoço caro ao servidor que analisa o pedido. O que ele deve fazer?",
      alternativas: [
        "Aceitar, porque almoço não é dinheiro.",
        "Recusar, porque a oferta se liga à decisão.",
        "Aceitar e decidir a favor da empresa.",
        "Pedir um almoço ainda mais caro."
      ],
      gabarito: 1,
      explicacao: { texto: "A oferta vem de quem depende da decisão. Recusar protege a impessoalidade. O formato almoço não muda o vínculo com o cargo." }
    }),
    q({
      id: "fund-et-p-3", materia: "etica", habilidade: "et-presente", bancaEstilo: "Avança SP",
      formato: "multipla", escolaridade: "fundamental",
      comando: "Assinale a alternativa correta.",
      enunciado: "Qual atitude preserva a impessoalidade?",
      alternativas: [
        "Receber vantagem de quem será atendido.",
        "Decidir o pedido pelo critério do cargo, sem vantagem pessoal.",
        "Pedir presente para acelerar o processo.",
        "Atender primeiro quem oferece brinde."
      ],
      gabarito: 1,
      explicacao: { texto: "Impessoalidade pede decisão pelo critério do cargo. Vantagem, pedido de presente e preferência por quem oferece brinde quebram essa regra." }
    }),

    q({
      id: "tec-pt-c-1", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "O comando diz: “Assinale a alternativa incorreta sobre o texto.” A estudante encontra três frases fiéis ao texto e uma que troca o prazo.",
      alternativas: [
        "Ela deve marcar uma das frases fiéis, porque são verdadeiras.",
        "Ela deve marcar a frase que troca o prazo, porque o comando pede a incorreta.",
        "Ela pode ignorar o comando se já conhece o assunto.",
        "Ela deve marcar a frase mais longa."
      ],
      gabarito: 1,
      explicacao: { texto: "O comando pede a incorreta. A frase que troca o prazo não se sustenta no texto. Marcar uma frase fiel inverte o pedido." }
    }),
    q({
      id: "tec-pt-c-2", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Quando o comando pede o sentido de um trecho, a estudante pode responder com uma opinião geral, mesmo que o trecho diga outra coisa.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Se o comando pede o sentido de um trecho, a resposta precisa sair desse trecho. Opinião geral não substitui o pedido." }
    }),
    q({
      id: "tec-pt-c-3", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a opção que descreve o cuidado certo.",
      enunciado: "O comando traz a palavra “exceto”. Qual cuidado a estudante deve ter?",
      alternativas: [
        "Tratar “exceto” como se não mudasse o pedido.",
        "Perceber que a resposta é a opção que fica de fora da regra apresentada.",
        "Marcar sempre a primeira alternativa.",
        "Ler só as alternativas e pular o comando."
      ],
      gabarito: 1,
      explicacao: { texto: "“Exceto” muda o pedido: a resposta é o que não entra na regra. Ignorar essa palavra, marcar a primeira letra ou pular o comando leva ao erro." }
    }),
    q({
      id: "tec-pt-i-1", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "IBAM",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa que o texto autoriza.",
      enunciado: "Texto: “O protocolo recebe documentos até as 15h. Depois desse horário, o pedido fica para o dia útil seguinte.”",
      alternativas: [
        "Documento entregue às 16h é analisado no mesmo dia.",
        "Documento entregue depois das 15h fica para o dia útil seguinte.",
        "O protocolo funciona 24 horas.",
        "O texto informa a taxa do pedido."
      ],
      gabarito: 1,
      explicacao: { texto: "O texto fixa o corte às 15h e manda o pedido posterior para o dia útil seguinte. As outras opções inventam análise no mesmo dia, funcionamento contínuo ou taxa." }
    }),
    q({
      id: "tec-pt-i-2", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Texto: “O crachá é obrigatório na entrada. Visitante sem crachá aguarda na recepção.” O item afirma: “Visitante sem crachá entra direto no setor.”",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O texto manda o visitante sem crachá aguardar na recepção. Entrar direto contradiz o texto." }
    }),
    q({
      id: "tec-pt-i-3", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Vunesp",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Texto: “A lista de convocados sai no site da prefeitura. O mural interno só reproduz o aviso.” O item afirma: “A lista de convocados sai no site da prefeitura.”",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Ele repete o canal indicado no texto, sem transformar o mural em publicação principal." }
    }),

    q({
      id: "tec-rl-p-1", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "A frase “O técnico conferiu o lote” é uma proposição, porque pode ser verdadeira ou falsa.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. A frase declara um fato que pode ser julgado verdadeiro ou falso." }
    }),
    q({
      id: "tec-rl-p-2", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa que apresenta uma proposição.",
      enunciado: "Qual frase pode ser classificada como verdadeira ou falsa?",
      alternativas: [
        "Arquive o processo agora.",
        "O relatório foi entregue no prazo.",
        "Onde está o carimbo?",
        "Que fila longa!"
      ],
      gabarito: 1,
      explicacao: { texto: "“O relatório foi entregue no prazo” pode ser verdadeiro ou falso. Ordem, pergunta e exclamação não são proposições." }
    }),
    q({
      id: "tec-rl-p-3", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "A negação de “O sistema está disponível” é:",
      alternativas: [
        "O sistema está lento.",
        "O sistema não está disponível.",
        "Ligue o sistema.",
        "O sistema é novo."
      ],
      gabarito: 1,
      explicacao: { texto: "Negar a proposição é afirmar que ela não ocorre. Trocar o estado, dar ordem ou mudar o assunto não é a negação." }
    }),
    q({
      id: "tec-rl-pct-1", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "IBAM",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "Um lote tem 80 peças. 15% foram separadas para conferência. Quantas peças foram separadas?",
      alternativas: ["15", "12", "8", "65"],
      gabarito: 1,
      explicacao: { texto: "10% de 80 é 8, e 5% de 80 é 4. Então 15% de 80 é 12. O número 15 só repete a porcentagem. 65 é o restante, se 15 peças tivessem saído." }
    }),
    q({
      id: "tec-rl-pct-2", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "20% de 150 protocolos corresponde a 30 protocolos.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. 10% de 150 é 15, então 20% é 30." }
    }),
    q({
      id: "tec-rl-pct-3", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "5% de 200 é igual a 5.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. 1% de 200 é 2, então 5% de 200 é 10. O número 5 seria 2,5% de 200." }
    }),

    q({
      id: "tec-inf-s-1", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "No computador do setor, um técnico vê um aviso pedindo para instalar um programa enviado por mensagem de remetente desconhecido.",
      alternativas: [
        "Instala o programa, porque o aviso parece urgente.",
        "Não instala e informa o responsável pelo suporte, sem abrir o anexo.",
        "Encaminha a mensagem para todos os colegas.",
        "Desliga o antivírus para a instalação andar mais rápido."
      ],
      gabarito: 1,
      explicacao: { texto: "Programa de remetente desconhecido pode ser golpe. O caminho seguro é não instalar, não abrir o anexo e avisar o suporte." }
    }),
    q({
      id: "tec-inf-s-2", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Deixar a sessão aberta no computador compartilhado do setor, ao sair para o intervalo, é uma prática segura.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Sessão aberta em máquina compartilhada permite que outra pessoa use o acesso do técnico." }
    }),
    q({
      id: "tec-inf-s-3", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a opção correta.",
      enunciado: "Qual conduta protege o acesso ao sistema interno?",
      alternativas: [
        "Anotar a senha em um papel colado no monitor.",
        "Usar senha exclusiva e bloquear a tela ao se afastar.",
        "Repetir a mesma senha em todas as contas pessoais e do trabalho.",
        "Emprestar o login quando o colega esquecer o dele."
      ],
      gabarito: 1,
      explicacao: { texto: "Senha exclusiva e tela bloqueada reduzem o uso indevido. Papel no monitor, senha repetida e login emprestado abrem o acesso." }
    }),
    q({
      id: "tec-inf-a-1", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Salvar o relatório na pasta compartilhada dispensa conferir se a versão enviada é a final.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. A pasta guarda o arquivo. Ela não confirma se a versão enviada é a final." }
    }),
    q({
      id: "tec-inf-a-2", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "O setor pede a planilha em formato aberto pelo sistema interno. O técnico só tem o arquivo em outro formato.",
      alternativas: [
        "Ele só troca a extensão do nome e envia.",
        "Ele converte o arquivo, abre para conferir e só então envia.",
        "Ele envia uma foto da tela, mesmo ilegível.",
        "Ele apaga o arquivo original antes de converter."
      ],
      gabarito: 1,
      explicacao: { texto: "O formato pedido precisa ser o do arquivo. Converter, abrir e conferir evita anexo que o sistema não lê. Trocar só a extensão não converte o conteúdo." }
    }),
    q({
      id: "tec-inf-a-3", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Manter uma cópia do arquivo enviado ajuda a conferir o conteúdo se o sistema falhar depois do envio.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. A cópia não substitui o envio, mas permite conferir o que foi mandado se o sistema falhar." }
    }),

    q({
      id: "tec-dc-37-1", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Impessoalidade impede que o atendimento no setor privilegie pessoa determinada em razão de amizade.",
      gabarito: "Certo",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está certo. Impessoalidade veda privilégio ou perseguição. Amizade não autoriza atendimento preferencial." }
    }),
    q({
      id: "tec-dc-37-2", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "Um técnico atrasa de propósito o pedido de quem ele não gosta e adianta o de um conhecido. Qual princípio é ferido de forma mais direta?",
      alternativas: [
        "Impessoalidade",
        "Somente a regra de horário do cafezinho",
        "Nenhum princípio, porque o técnico tem liberdade total",
        "Apenas uma norma de empresa privada"
      ],
      gabarito: 0,
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "Atrasar um pedido por antipatia e adiantar o de um conhecido trata pessoas de modo desigual. Isso fere a impessoalidade." }
    }),
    q({
      id: "tec-dc-37-3", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "FGV",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Eficiência autoriza o técnico a descumprir a lei, desde que o serviço ande mais rápido.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está errado. Eficiência pede bom desempenho dentro da lei. Ela não autoriza descumprir a legalidade." }
    }),
    q({
      id: "tec-dc-cp-1", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "IBAM",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "Para o cargo efetivo de técnico administrativo, a regra constitucional é:",
      alternativas: [
        "Nomeação livre, sem concurso.",
        "Aprovação prévia em concurso público de provas ou de provas e títulos.",
        "Sorteio entre os inscritos no cadastro da prefeitura.",
        "Indicação exclusiva do chefe do setor."
      ],
      gabarito: 1,
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "Cargo efetivo depende de concurso de provas ou de provas e títulos. Nomeação livre fica na ressalva do cargo em comissão." }
    }),
    q({
      id: "tec-dc-cp-2", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "A validade do concurso público é de até dois anos, prorrogável uma vez por igual período.",
      gabarito: "Certo",
      lei: "Constituição Federal, art. 37, III",
      explicacao: { texto: "O item está certo. É a regra do art. 37, III." }
    }),
    q({
      id: "tec-dc-cp-3", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Cargo em comissão declarado em lei de livre nomeação e exoneração segue a mesma exigência de concurso do cargo efetivo, sem ressalva.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "O item está errado. O art. 37, II, ressalva as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração." }
    }),

    q({
      id: "tec-da-a-1", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "O chefe transfere o técnico de setor só para constrangê-lo, sem necessidade do serviço.",
      alternativas: [
        "O ato é válido, porque transferência nunca se controla.",
        "Há indício de desvio de finalidade, porque a transferência serviu de punição disfarçada.",
        "Constranger o servidor é finalidade pública.",
        "Só empresa privada pratica ato administrativo."
      ],
      gabarito: 1,
      explicacao: { texto: "Transferência existe para atender o serviço. Usá-la só para constranger desvia a finalidade do ato." }
    }),
    q({
      id: "tec-da-a-2", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "A finalidade do ato administrativo é o interesse público previsto na lei, e não o interesse particular de quem pratica o ato.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Finalidade é o fim público do ato. Interesse particular de quem o pratica não substitui esse fim." }
    }),
    q({
      id: "tec-da-a-3", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "FGV",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Se o formulário do ato está completo, o fim pode ser favorecer um conhecido do técnico.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Formulário completo não autoriza fim particular. A finalidade continua sendo pública." }
    }),
    q({
      id: "tec-da-l-1", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "IBAM",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "Na licitação, isonomia significa:",
      alternativas: [
        "Escolher a empresa indicada por amizade.",
        "Tratar os interessados de forma igual, nas condições da lei.",
        "Dispensar as regras do edital.",
        "Impedir qualquer empresa de participar."
      ],
      gabarito: 1,
      lei: "Lei 14.133/2021, art. 5º",
      explicacao: { texto: "Isonomia é igualdade de tratamento entre os interessados, dentro da lei. Favoritismo, dispensa de regra e proibição geral contrariam essa ideia." }
    }),
    q({
      id: "tec-da-l-2", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "A licitação busca selecionar a proposta apta a gerar o resultado mais vantajoso para a administração, nos termos da lei.",
      gabarito: "Certo",
      lei: "Lei 14.133/2021, art. 11",
      explicacao: { texto: "O item está certo. A Lei 14.133/2021 coloca o resultado mais vantajoso entre os objetivos da licitação." }
    }),
    q({
      id: "tec-da-l-3", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "O técnico da comissão pode mudar o critério de julgamento no dia da sessão, mesmo que o edital já tenha fixado outro critério.",
      gabarito: "Errado",
      lei: "Lei 14.133/2021, art. 5º",
      explicacao: { texto: "O item está errado. O edital vincula a administração. O critério de julgamento precisa estar previamente definido." }
    }),

    q({
      id: "tec-et-d-1", materia: "etica", habilidade: "et-dever", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "Um usuário não entende o andamento do pedido. A conduta adequada do técnico é:",
      alternativas: [
        "Responder com grosseria para encerrar logo.",
        "Explicar o andamento com respeito e dentro da regra do serviço.",
        "Pedir um favor pessoal em troca da informação.",
        "Mandar o usuário embora sem dizer o motivo."
      ],
      gabarito: 1,
      explicacao: { texto: "Urbanidade pede tratamento respeitoso. Grosseria, troca de favor e recusa sem explicação afastam o dever do atendimento." }
    }),
    q({
      id: "tec-et-d-2", materia: "etica", habilidade: "et-dever", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "O técnico deve tratar o público com urbanidade e não pode usar o cargo para obter vantagem pessoal.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Urbanidade e vedação de vantagem pessoal são deveres de quem ocupa cargo público." }
    }),
    q({
      id: "tec-et-d-3", materia: "etica", habilidade: "et-dever", bancaEstilo: "FGV",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Levar para casa o material de expediente do setor, para uso particular, é compatível com o dever do servidor.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Material do setor serve ao serviço. Uso particular desvia esse dever." }
    }),
    q({
      id: "tec-et-p-1", materia: "etica", habilidade: "et-presente", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "tecnico",
      comando: "Julgue o item.",
      enunciado: "Aceitar brinde de quem tem interesse em decisão do técnico compromete a impessoalidade, mesmo quando o brinde parece pequeno.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Vantagem ligada ao cargo compromete a impessoalidade. O tamanho do brinde não apaga o vínculo com a decisão." }
    }),
    q({
      id: "tec-et-p-2", materia: "etica", habilidade: "et-presente", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "Um fornecedor que aguarda o laudo oferece um vale-presente ao técnico responsável pela análise.",
      alternativas: [
        "O técnico pode aceitar, porque vale-presente não é dinheiro em espécie.",
        "O técnico deve recusar, porque a oferta se liga à análise que ele vai fazer.",
        "O técnico deve aceitar e emitir o laudo a favor do fornecedor.",
        "Presente de fornecedor nunca se relaciona com o cargo."
      ],
      gabarito: 1,
      explicacao: { texto: "A oferta vem de quem depende do laudo. Recusar protege a impessoalidade. O formato vale-presente não muda o vínculo com o cargo." }
    }),
    q({
      id: "tec-et-p-3", materia: "etica", habilidade: "et-presente", bancaEstilo: "Avança SP",
      formato: "multipla", escolaridade: "tecnico",
      comando: "Assinale a alternativa correta.",
      enunciado: "Qual atitude preserva a impessoalidade na análise técnica?",
      alternativas: [
        "Receber vantagem de quem será fiscalizado.",
        "Concluir o laudo pelo critério do cargo, sem vantagem pessoal.",
        "Pedir brinde para acelerar a análise.",
        "Atender primeiro quem oferece presente."
      ],
      gabarito: 1,
      explicacao: { texto: "Impessoalidade pede conclusão pelo critério do cargo. Vantagem, pedido de brinde e preferência por quem oferece presente quebram essa regra." }
    }),

    q({
      id: "sup-pt-c-1", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção que descreve o procedimento correto.",
      enunciado: "O comando pede a alternativa incorreta. O texto afirma que o recurso cabe em cinco dias úteis. Uma alternativa diz que o prazo é de cinco dias úteis; outra diz que o prazo é de cinco dias corridos.",
      alternativas: [
        "Marcar a alternativa dos cinco dias úteis, porque ela coincide com o texto.",
        "Marcar a alternativa dos cinco dias corridos, porque o comando pede a incorreta e essa frase não se sustenta no texto.",
        "Marcar qualquer uma, porque as duas falam em cinco dias.",
        "Ignorar o comando e responder pelo conhecimento prévio do candidato."
      ],
      gabarito: 1,
      explicacao: { texto: "Há dois passos: conferir o texto e aplicar o comando. O texto fala em dias úteis, então a frase dos dias corridos é a incorreta. Como o comando pede a incorreta, essa é a resposta. Coincidir com o texto seria o caminho se o comando pedisse a correta." }
    }),
    q({
      id: "sup-pt-c-2", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Se o comando pede a alternativa correta e o texto autoriza só uma leitura, a estudante ainda pode marcar outra opção quando essa outra opção parece mais completa do que o texto.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O comando pede a correta, e a correta precisa caber no texto. Opção mais completa, mas sem apoio no texto, acrescenta informação e não atende o pedido." }
    }),
    q({
      id: "sup-pt-c-3", materia: "portugues", habilidade: "pt-comando", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a alternativa correta.",
      enunciado: "O comando pede o sentido de um trecho. A estudante entende o texto inteiro, mas o trecho citado restringe a regra a um caso. Qual caminho respeita o comando?",
      alternativas: [
        "Responder com a regra geral do texto, mesmo que o trecho citado seja mais estreito.",
        "Responder com o sentido do trecho citado, conferindo se ele restringe a regra geral.",
        "Ignorar o trecho, porque o texto inteiro sempre prevalece sobre o comando.",
        "Escolher a alternativa que amplia a regra para todos os casos."
      ],
      gabarito: 1,
      explicacao: { texto: "O comando aponta o trecho. Se esse trecho restringe a regra, a resposta segue a restrição. Trocar o trecho pela regra geral, ou ampliar o que o texto limitou, sai do pedido." }
    }),
    q({
      id: "sup-pt-i-1", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção que o texto autoriza.",
      enunciado: "Texto: “O recurso deve ser protocolado no setor de origem. O envio por e-mail só vale quando o edital autorizar esse meio. Neste certame, o edital não autorizou o e-mail.”",
      alternativas: [
        "O recurso pode ser enviado por e-mail, porque o texto cita esse meio.",
        "Neste certame, o recurso deve ser protocolado no setor de origem, porque o edital não autorizou o e-mail.",
        "O texto dispensa qualquer protocolo.",
        "O e-mail substitui o edital em qualquer certame."
      ],
      gabarito: 1,
      explicacao: { texto: "O texto põe uma condição: e-mail só vale se o edital autorizar. Em seguida, diz que neste certame o edital não autorizou. A conclusão autorizada é o protocolo no setor de origem. Citar o e-mail não basta para liberá-lo." }
    }),
    q({
      id: "sup-pt-i-2", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Texto: “A nomeação depende da aprovação e da entrega dos documentos no prazo. A aprovação, sozinha, não gera posse.” O item afirma: “Quem foi aprovado toma posse mesmo sem entregar os documentos, porque a aprovação já basta.”",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O texto exige aprovação e entrega dos documentos, e diz que a aprovação sozinha não gera posse. O item apaga a segunda condição." }
    }),
    q({
      id: "sup-pt-i-3", materia: "portugues", habilidade: "pt-interpretacao", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Texto: “A publicação no diário oficial inicia o prazo. A notícia no portal apenas divulga o ato já publicado.” O item afirma: “O prazo começa com a publicação no diário oficial, e a notícia no portal não substitui essa publicação.”",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Ele junta as duas frases do texto: o prazo nasce da publicação no diário, e a notícia no portal só divulga o ato já publicado." }
    }),

    q({
      id: "sup-rl-p-1", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "A frase “O parecer foi juntado e o prazo foi cumprido” é uma proposição composta, porque une duas declarações que podem ser julgadas verdadeiras ou falsas.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Cada parte pode ser verdadeira ou falsa, e o “e” une as duas. Por isso a frase é proposição composta." }
    }),
    q({
      id: "sup-rl-p-2", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "Considere a proposição: “O edital foi publicado e o prazo está aberto.” Qual é a negação adequada dessa proposição?",
      alternativas: [
        "O edital não foi publicado e o prazo não está aberto.",
        "O edital não foi publicado ou o prazo não está aberto.",
        "O edital foi publicado ou o prazo está aberto.",
        "Publique o edital e abra o prazo."
      ],
      gabarito: 1,
      explicacao: { texto: "A negação de “A e B” é “não A ou não B”. Negar as duas partes ao mesmo tempo com “e” é mais forte do que a negação pedida. Trocar “e” por “ou”, sem negar as partes, também não nega a frase. A última opção é uma ordem, não uma proposição." }
    }),
    q({
      id: "sup-rl-p-3", materia: "raciocinio", habilidade: "rl-proposicao", bancaEstilo: "Vunesp",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a alternativa correta.",
      enunciado: "Qual conjunto traz só proposições?",
      alternativas: [
        "“O prazo acabou.” e “Feche o protocolo.”",
        "“O prazo acabou.” e “O recurso foi protocolado.”",
        "“O prazo acabou?” e “O recurso foi protocolado.”",
        "“Que prazo curto!” e “O recurso foi protocolado.”"
      ],
      gabarito: 1,
      explicacao: { texto: "As duas frases da alternativa correta podem ser verdadeiras ou falsas. Ordem, pergunta e exclamação não são proposições, mesmo quando a outra frase do par é." }
    }),
    q({
      id: "sup-rl-pct-1", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "A taxa de inscrição era R$ 80,00. Houve aumento de 25% e, sobre o novo valor, desconto de 10%. Quanto a estudante paga depois do desconto?",
      alternativas: ["R$ 72,00", "R$ 90,00", "R$ 100,00", "R$ 88,00"],
      gabarito: 1,
      explicacao: { texto: "25% de 80 é 20, então o valor sobe para 100. 10% de 100 é 10, e 100 − 10 = 90. R$ 72,00 aplica o desconto sobre a taxa antiga. R$ 100,00 para no aumento. R$ 88,00 tira 10 reais, não 10%." }
    }),
    q({
      id: "sup-rl-pct-2", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Se 40% de um grupo de 250 candidatos faltou, então 150 candidatos compareceram.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. 40% de 250 é 100. Quem compareceu é 250 − 100 = 150. O item pede o complemento, não só a porcentagem." }
    }),
    q({
      id: "sup-rl-pct-3", materia: "raciocinio", habilidade: "rl-porcentagem", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Um valor de R$ 200,00 sobe 10% e, em seguida, cai 10% sobre o novo valor. O resultado final é R$ 200,00.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. 10% de 200 é 20, então o valor vai a 220. 10% de 220 é 22, e 220 − 22 = 198. A queda percentual incide sobre o valor já aumentado, por isso o resultado não volta a 200." }
    }),

    q({
      id: "sup-inf-s-1", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "A analista recebe um e-mail com o nome do órgão, um link parecido com o portal interno e o pedido para “revalidar a senha em dez minutos”. Qual conduta cobre os dois riscos do caso?",
      alternativas: [
        "Abrir o link e revalidar a senha, porque o prazo é curto e o nome do órgão aparece no e-mail.",
        "Não abrir o link, não informar a senha e entrar no portal pelo endereço já conhecido, avisando o suporte.",
        "Encaminhar o e-mail aos colegas para que cada um teste o link.",
        "Trocar a senha no próprio link, porque isso já confirma se a página é verdadeira."
      ],
      gabarito: 1,
      explicacao: { texto: "O caso junta urgência falsa e endereço parecido. Recusar o link e a senha corta o golpe; entrar pelo endereço conhecido e avisar o suporte fecha o cuidado. Testar o link ou digitar a senha na página suspeita mantém o risco." }
    }),
    q({
      id: "sup-inf-s-2", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Se a senha for longa, a analista pode compartilhá-la com a equipe, porque o tamanho da senha já impede o uso indevido.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Senha longa ajuda, mas não substitui o caráter pessoal do acesso. Compartilhar tira o controle de quem entrou no sistema." }
    }),
    q({
      id: "sup-inf-s-3", materia: "informatica", habilidade: "inf-seguranca", bancaEstilo: "Vunesp",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Conferir o endereço do link e recusar pedido de senha por e-mail são cuidados que se somam: um não dispensa o outro.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. O endereço falso e o pedido de senha são riscos distintos. Cuidar de um só deixa o outro aberto." }
    }),
    q({
      id: "sup-inf-a-1", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "IBAM",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a alternativa correta.",
      enunciado: "O edital pede PDF e limita o tamanho do arquivo. A analista tem o documento na nuvem, em outro formato, e uma versão antiga em PDF.",
      alternativas: [
        "Ela envia a versão antiga em PDF, porque o formato já atende, mesmo desatualizada.",
        "Ela gera o PDF atual, confere se abre, se o conteúdo é o pedido e se o tamanho cabe no limite, e só então anexa.",
        "Ela só troca a extensão do arquivo da nuvem e envia.",
        "Ela envia o arquivo da nuvem no formato original, porque a banca converte e atualiza o conteúdo."
      ],
      gabarito: 1,
      explicacao: { texto: "Há mais de um requisito: formato, conteúdo atual e tamanho. PDF antigo atende o formato e falha no conteúdo. Trocar só a extensão não converte o arquivo. A banca não atualiza o documento pela candidata." }
    }),
    q({
      id: "sup-inf-a-2", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Arquivo salvo na nuvem e arquivo conferido depois de aberto são a mesma garantia: se está na nuvem, o anexo já é o documento certo.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. A nuvem guarda o arquivo. Conferir o anexo exige abrir e ver se o conteúdo, a versão e o formato são os pedidos." }
    }),
    q({
      id: "sup-inf-a-3", materia: "informatica", habilidade: "inf-arquivo", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Guardar cópia do comprovante e conferir o arquivo antes do envio são cuidados diferentes: a cópia ajuda depois da falha, e a conferência evita o anexo errado.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. A conferência age antes do envio. A cópia ajuda a reconstruir o que foi mandado se o sistema falhar. Um cuidado não substitui o outro." }
    }),

    q({
      id: "sup-dc-37-1", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "A dirigente acelera um processo fora da lei para “ganhar eficiência” e, no mesmo ato, atende primeiro o pedido de um parente. Quais princípios do art. 37 são feridos de forma mais direta?",
      alternativas: [
        "Somente a publicidade, porque o ato não foi publicado.",
        "Legalidade e impessoalidade: o ato sai da lei e privilegia pessoa determinada.",
        "Nenhum, porque eficiência autoriza qualquer meio.",
        "Somente a moralidade de empresa privada, sem relação com o art. 37."
      ],
      gabarito: 1,
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "Sair da lei fere a legalidade. Atender o parente primeiro fere a impessoalidade. Eficiência não autoriza meio ilegal, e o caso não se resume à falta de publicação." }
    }),
    q({
      id: "sup-dc-37-2", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "A eficiência, no art. 37, autoriza a administração a afastar a legalidade sempre que o resultado parecer mais rápido.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está errado. Os princípios do caput convivem. Eficiência pede bom desempenho, sem autorizar o abandono da legalidade." }
    }),
    q({
      id: "sup-dc-37-3", materia: "constitucional", habilidade: "dc-art37", bancaEstilo: "Vunesp",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Publicidade e impessoalidade podem ser exigidas no mesmo ato: o ato precisa ser transparente, nas hipóteses da Constituição, e não pode privilegiar pessoa determinada.",
      gabarito: "Certo",
      lei: "Constituição Federal, art. 37, caput",
      explicacao: { texto: "O item está certo. Os princípios do art. 37 não se excluem. Um ato pode ter de atender publicidade e impessoalidade ao mesmo tempo." }
    }),
    q({
      id: "sup-dc-cp-1", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "Um órgão pretende preencher cargo efetivo de analista e, no mesmo edital, fala em cargo em comissão de livre nomeação declarado em lei. Qual leitura respeita o art. 37, II?",
      alternativas: [
        "Os dois cargos dispensam concurso, porque o órgão é o mesmo.",
        "O cargo efetivo depende de concurso; a ressalva de livre nomeação alcança o cargo em comissão declarado em lei, não o cargo efetivo.",
        "O cargo em comissão sempre exige concurso, e o cargo efetivo pode ser de livre nomeação.",
        "A validade do concurso substitui a exigência de concurso para o cargo efetivo."
      ],
      gabarito: 1,
      lei: "Constituição Federal, art. 37, II",
      explicacao: { texto: "O art. 37, II, exige concurso para cargo ou emprego público e ressalva o cargo em comissão de livre nomeação e exoneração. A ressalva não se transfere ao cargo efetivo, e a validade do certame é regra do inciso III, não substituto do concurso." }
    }),
    q({
      id: "sup-dc-cp-2", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "A aprovação em concurso público de cargo efetivo, dentro do prazo de validade, dispensa a observância dos princípios do art. 37 na nomeação.",
      gabarito: "Errado",
      lei: "Constituição Federal, art. 37, caput e II",
      explicacao: { texto: "O item está errado. O concurso é condição de investidura no cargo efetivo. A nomeação continua sujeita aos princípios do caput, como legalidade e impessoalidade." }
    }),
    q({
      id: "sup-dc-cp-3", materia: "constitucional", habilidade: "dc-concurso", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "O prazo de validade de até dois anos, prorrogável uma vez por igual período, não transforma cargo efetivo em cargo de livre nomeação.",
      gabarito: "Certo",
      lei: "Constituição Federal, art. 37, II e III",
      explicacao: { texto: "O item está certo. O inciso III trata da validade do concurso. Ele não afasta a exigência de concurso do inciso II para o cargo efetivo." }
    }),

    q({
      id: "sup-da-a-1", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "Há necessidade real de remover uma servidora para outra unidade. A autoridade escolhe justamente a servidora que criticou a gestão, e o processo registra a crítica como motivo da escolha.",
      alternativas: [
        "O ato é válido, porque existia necessidade do serviço, qualquer que fosse o critério da escolha.",
        "A necessidade do serviço não apaga o desvio: se a escolha serviu para retaliar a crítica, a finalidade da remoção foi desviada.",
        "Retaliar crítica é finalidade pública quando a remoção é possível.",
        "Desvio de finalidade só existe quando o formulário está incompleto."
      ],
      gabarito: 1,
      explicacao: { texto: "A remoção pode ser cabível em tese e, ainda assim, ser usada para fim diverso do interesse público. Se a escolha retalia a crítica, há desvio de finalidade. Formulário completo não corrige esse vício." }
    }),
    q({
      id: "sup-da-a-2", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Ainda que o ato tenha sido praticado pela autoridade competente, o uso do ato para fim pessoal caracteriza desvio de finalidade.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Competência e finalidade são exigências distintas. Autoridade competente não autoriza fim pessoal." }
    }),
    q({
      id: "sup-da-a-3", materia: "administrativo", habilidade: "da-ato", bancaEstilo: "Vunesp",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Se o resultado prático agrada a um particular, o ato sempre tem desvio de finalidade, mesmo quando o fim buscado foi o interesse público previsto na lei.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Desvio de finalidade olha o fim buscado, não o simples fato de alguém ter sido beneficiado. Se o fim foi o interesse público da lei, o benefício particular reflexo não basta para o desvio." }
    }),
    q({
      id: "sup-da-l-1", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "Na sessão, a comissão percebe que o edital fixou um critério de julgamento e que outro critério, aplicado na hora, favoreceria uma empresa conhecida do gestor. Qual conduta respeita a licitação?",
      alternativas: [
        "Trocar o critério na sessão, porque o resultado mais vantajoso autoriza qualquer escolha posterior.",
        "Manter o critério do edital, porque a busca do resultado vantajoso e a isonomia ocorrem dentro das regras previamente divulgadas.",
        "Dispensar o edital, porque isonomia vale só depois da assinatura do contrato.",
        "Escolher a empresa conhecida, porque conhecimento pessoal substitui o julgamento."
      ],
      gabarito: 1,
      lei: "Lei 14.133/2021, arts. 5º e 11",
      explicacao: { texto: "Resultado vantajoso e isonomia não autorizam mudar o critério depois da divulgação. O edital vincula o julgamento. Favorecer empresa conhecida quebra a igualdade entre os interessados." }
    }),
    q({
      id: "sup-da-l-2", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "A busca do resultado mais vantajoso autoriza a administração a tratar um licitante com privilégio, se esse licitante parecer mais eficiente.",
      gabarito: "Errado",
      lei: "Lei 14.133/2021, arts. 5º e 11",
      explicacao: { texto: "O item está errado. Resultado vantajoso e isonomia caminham juntos. Vantajosidade não justifica privilégio fora das condições da lei e do edital." }
    }),
    q({
      id: "sup-da-l-3", materia: "administrativo", habilidade: "da-licitacao", bancaEstilo: "Avança SP",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "O edital divulga as regras, e o julgamento precisa seguir o critério previamente fixado, mesmo quando outro critério pareça mais conveniente no dia da sessão.",
      gabarito: "Certo",
      lei: "Lei 14.133/2021, art. 5º",
      explicacao: { texto: "O item está certo. Conveniência posterior não substitui o critério publicado. O edital vincula a administração e os licitantes." }
    }),

    q({
      id: "sup-et-d-1", materia: "etica", habilidade: "et-dever", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "A analista percebe um erro no processo de um conhecido e sabe o caminho interno para corrigi-lo. O conhecido pede que ela “deixe passar” e oferece ajuda pessoal depois.",
      alternativas: [
        "Deixar passar, porque urbanidade inclui atender o pedido de conhecido.",
        "Seguir o caminho previsto para corrigir o erro, sem aceitar a ajuda pessoal oferecida.",
        "Corrigir só se a ajuda pessoal for entregue antes.",
        "Esconder o erro e aceitar a ajuda, porque o processo é de conhecido."
      ],
      gabarito: 1,
      explicacao: { texto: "O dever junta dois cuidados: corrigir pelo caminho previsto e recusar vantagem pessoal. Urbanidade não autoriza deixar o erro passar, e a ajuda oferecida liga o cargo a interesse particular." }
    }),
    q({
      id: "sup-et-d-2", materia: "etica", habilidade: "et-dever", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Tratar o público com urbanidade dispensa a servidora de recusar vantagem pessoal, porque o bom atendimento já cumpre todo o dever ético.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. Urbanidade e vedação de vantagem pessoal são deveres distintos. Cumprir um não dispensa o outro." }
    }),
    q({
      id: "sup-et-d-3", materia: "etica", habilidade: "et-dever", bancaEstilo: "Vunesp",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Usar bem público em fim particular continua indevido mesmo quando a servidora alega urgência pessoal e promete repor o bem depois.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Bem público serve à finalidade pública. Urgência pessoal e promessa de reposição não transformam o uso particular em uso do serviço." }
    }),
    q({
      id: "sup-et-p-1", materia: "etica", habilidade: "et-presente", bancaEstilo: "FGV",
      formato: "multipla", escolaridade: "superior",
      comando: "Assinale a opção correta.",
      enunciado: "A empresa entrega um presente depois de a servidora já ter deferido o pedido, e diz que o presente é “só um agradecimento”. Qual leitura preserva a impessoalidade?",
      alternativas: [
        "Aceitar, porque a decisão já ocorreu e o presente não pode mais influenciá-la.",
        "Recusar, porque vantagem posterior ainda pode retribuir a decisão ou abrir expectativa para o próximo pedido.",
        "Aceitar e registrar o presente como se fosse material do setor.",
        "Pedir um presente maior, porque o agradecimento confirma que a decisão foi correta."
      ],
      gabarito: 1,
      explicacao: { texto: "O momento posterior não limpa o vínculo com o cargo. O presente ainda pode retribuir o deferimento ou criar expectativa futura. Registrar como material do setor ou pedir valor maior agrava o problema." }
    }),
    q({
      id: "sup-et-p-2", materia: "etica", habilidade: "et-presente", bancaEstilo: "Cebraspe",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Se o presente for de pequeno valor, a servidora pode aceitá-lo de quem aguarda a sua decisão, porque a impessoalidade só se preocupa com vantagem alta.",
      gabarito: "Errado",
      explicacao: { texto: "O item está errado. O tamanho da vantagem não apaga o vínculo com a decisão. Presente pequeno de quem depende do ato também compromete a impessoalidade." }
    }),
    q({
      id: "sup-et-p-3", materia: "etica", habilidade: "et-presente", bancaEstilo: "IBAM",
      formato: "certo_errado", escolaridade: "superior",
      comando: "Julgue o item.",
      enunciado: "Recusar o presente e decidir pelo critério do cargo são cuidados que se somam: a recusa protege a imparcialidade, e a decisão pelo critério impede o privilégio.",
      gabarito: "Certo",
      explicacao: { texto: "O item está certo. Recusar a vantagem e aplicar o critério do cargo enfrentam o mesmo risco por lados diferentes. Um cuidado não substitui o outro." }
    })
  ];
})();
