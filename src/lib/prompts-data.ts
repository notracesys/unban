
export type BanCategory = 'SOFTWARE_HACK' | 'TRAPACA' | 'BUG' | 'REEMBOLSO' | 'OUTRO';

export interface PromptTemplate {
  id: number;
  title: string;
  description: string;
  template: string;
}

export const BAN_CATEGORIES: Record<BanCategory, { title: string, icon: string }> = {
  SOFTWARE_HACK: { title: 'Software / Hack', icon: 'Terminal' },
  TRAPACA: { title: 'Trapaça / Vantagem', icon: 'Swords' },
  BUG: { title: 'Bug / Exploração', icon: 'Bug' },
  REEMBOLSO: { title: 'Reembolso / Estorno', icon: 'Banknote' },
  OUTRO: { title: 'Outro / Não Informado', icon: 'HelpCircle' },
};

const TITLES = [
  "1. Contestação formal",
  "2. Contra resposta automática",
  "3. Exigência de explicação concreta",
  "4. Revisão integral",
  "5. Análise humana",
  "6. Contestação com registros",
  "7. Histórico e contexto",
  "8. Fundamento da penalidade"
];

const DESCRIPTIONS = [
  "Abordagem técnica exigindo revisão manual contra detecção de software.",
  "Solicita intervenção humana se a primeira resposta foi robótica.",
  "Exige fundamentos concretos e não apenas frases padrão.",
  "Solicita a reabertura do caso com foco no histórico da conta.",
  "Tom firme exigindo conferência de dados por analista especialista.",
  "Pede que o caso seja encaminhado para auditoria humana imediata.",
  "Foca no histórico de uso e conformidade com as regras.",
  "Cobrança direta de fundamento técnico e proporcionalidade."
];

// Funções para gerar os corpos dos prompts com base nos textos fornecidos
const GET_SOFTWARE = (intro: string) => `${intro}\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto uso de software de terceiros. Respostas genéricas não respondem à minha contestação. Elas apenas repetem a penalidade sem demonstrar que alguém verificou o caso. Minha conta possui histórico, progresso e itens acumulados, e uma decisão definitiva sobre ela não pode ser tratada como um caso qualquer.\n\nSobre os fatos: [descreva com suas palavras o que realmente aconteceu: dispositivo usado, aplicativos abertos, horário e última partida antes do ban]. Uma acusação dessa gravidade não pode ser sustentada apenas por uma resposta padrão. Se houve detecção, ela precisa corresponder a um registro concreto, com data e contexto verificáveis. Por isso, solicito a conferência de registros de acesso, dispositivo, horário das partidas, histórico de login e qualquer detecção específica associada à conta. Também peço que seja verificado se houve erro de associação, falha de detecção, interpretação fora de contexto ou qualquer inconsistência entre a penalidade aplicada e o histórico real da conta.\n\nAlém disso, solicito que sejam respondidos de forma objetiva os seguintes pontos: 1) qual conduta específica motivou o banimento; 2) em qual data e horário ela teria ocorrido; 3) quais registros foram utilizados para sustentar a decisão; e 4) se o caso passou por análise humana ou apenas por um sistema automático. Essas informações são essenciais para uma contestação justa e para corrigir um possível erro.\n\nDiante do exposto, solicito a remoção do banimento e a liberação imediata da conta. Caso a penalidade seja mantida, peço uma resposta objetiva informando o fundamento específico da decisão.\n\nNickname: [nickname]\nID da conta: [ID]\nData do banimento: [data]`;

const GET_TRAPACA = (intro: string) => `${intro}\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto trapaça ou vantagem indevida em partida. Respostas genéricas não respondem à minha contestação. Elas apenas repetem a penalidade sem demonstrar que alguém verificou o caso. Minha conta possui histórico, progresso e itens acumulados, e uma decisão definitiva sobre ela não pode ser tratada como um caso qualquer.\n\nSobre os fatos: [descreva as partidas anteriores ao ban: modo, horário, desempenho aproximado e qualquer situação incomum que tenha acontecido]. Denúncia de outro jogador, partida boa ou desempenho acima da média não são prova de trapaça. A penalidade precisa estar ligada a uma conduta concreta e analisada no contexto da partida. Por isso, solicito a conferência de histórico das partidas sinalizadas, denúncias recebidas, registros de desempenho, dispositivo e horário dos acessos. Também peço que seja verificado se houve erro de associação, falha de detecção, interpretação fora de contexto ou qualquer inconsistência entre a penalidade aplicada e o histórico real da conta.\n\nAlém disso, solicito que sejam respondidos de forma objetiva os seguintes pontos: 1) qual conduta específica motivou o banimento; 2) em qual data e horário ela teria ocorrido; 3) quais registros foram utilizados para sustentar a decisão; e 4) se o caso passou por análise humana ou apenas por um sistema automático. Essas informações são essenciais para uma contestação justa e para corrigir um possível erro.\n\nDiante do exposto, solicito a remoção do banimento e a liberação imediata da conta. Caso a penalidade seja mantida, peço uma resposta objetiva informando o fundamento específico da decisão.\n\nNickname: [nickname]\nID da conta: [ID]\nData do banimento: [data]`;

const GET_BUG = (intro: string) => `${intro}\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto exploração de bug ou falha do jogo. Respostas genéricas não respondem à minha contestação. Elas apenas repetem a penalidade sem demonstrar que alguém verificou o caso. Minha conta possui histórico, progresso e itens acumulados, e uma decisão definitiva sobre ela não pode ser tratada como um caso qualquer.\n\nSobre os fatos: [descreva exatamente o que aconteceu na partida, se percebeu alguma falha, quanto tempo durou e se obteve algum benefício]. É indispensável separar falha do próprio jogo, acontecimento involuntário e exploração intencional. Sem essa distinção, a penalidade pune o jogador por um problema que pode ter sido gerado pelo sistema. Por isso, solicito a conferência de registro da partida sinalizada, horário, mapa/modo, ações realizadas e benefício supostamente obtido. Também peço que seja verificado se houve erro de associação, falha de detecção, interpretação fora de contexto ou qualquer inconsistência entre a penalidade aplicada e o histórico real da conta.\n\nAlém disso, solicito que sejam respondidos de forma objetiva os seguintes pontos: 1) qual conduta específica motivou o banimento; 2) em qual data e horário ela teria ocorrido; 3) quais registros foram utilizados para sustentar a decisão; e 4) se o caso passou por análise humana ou apenas por um sistema automático. Essas informações são essenciais para uma contestação justa e para corrigir um possível erro.\n\nDiante do exposto, solicito a remoção do banimento e a liberação imediata da conta. Caso a penalidade seja mantida, peço uma resposta objetiva informando o fundamento específico da decisão.\n\nNickname: [nickname]\nID da conta: [ID]\nData do banimento: [data]`;

const GET_REEMBOLSO = (intro: string) => `${intro}\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto irregularidade relacionada a compra, reembolso ou estorno. Respostas genéricas não respondem à minha contestação. Elas apenas repetem a penalidade sem demonstrar que alguém verificou o caso. Minha conta possui histórico, progresso e itens acumulados, e uma decisão definitiva sobre ela não pode ser tratada como um caso qualquer.\n\nSobre os fatos: [descreva a compra: data, valor, forma de pagamento, motivo do reembolso/estorno e se houve contato com o banco ou loja]. Uma pendência de pagamento precisa ser tratada com transparência e possibilidade real de regularização. Bloquear definitivamente a conta sem informar o valor, a transação e o caminho para resolver não resolve o problema de nenhuma das partes. Por isso, solicito a conferência de histórico da transação, comprovantes, itens entregues, valores pendentes e registros de pagamento da conta. Também peço que seja verificado se houve erro de associação, falha de detecção, interpretação fora de contexto ou qualquer inconsistência entre a penalidade aplicada e o histórico real da conta.\n\nAlém disso, solicito que sejam respondidos de forma objetiva os seguintes pontos: 1) qual conduta específica motivou o banimento; 2) em qual data e horário ela teria ocorrido; 3) quais registros foram utilizados para sustentar a decisão; e 4) se o caso passou por análise humana ou apenas por um sistema automático. Essas informações são essenciais para uma contestação justa e para corrigir um possível erro.\n\nDiante do exposto, solicito a remoção do banimento e a liberação imediata da conta. Caso a penalidade seja mantida, peço uma resposta objetiva informando o fundamento específico da decisão.\n\nNickname: [nickname]\nID da conta: [ID]\nData do banimento: [data]`;

const GET_OUTRO = (intro: string) => `${intro}\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto infração não esclarecida. Respostas genéricas não respondem à minha contestação. Elas apenas repetem a penalidade sem demonstrar que alguém verificou o caso. Minha conta possui histórico, progresso e itens acumulados, e uma decisão definitiva sobre ela não pode ser tratada como um caso qualquer.\n\nSobre os fatos: [descreva quando percebeu o ban, última partida, último acesso, dispositivo usado e qualquer aviso recebido]. Ninguém consegue se defender de uma acusação que não foi apresentada. Antes de manter uma penalidade permanente, é necessário informar qual conduta foi identificada e permitir uma contestação real. Por isso, solicito a conferência de motivo específico da penalidade, regra supostamente violada, registros de acesso, partidas sinalizadas e histórico da conta. Também peço que seja verificado se houve erro de associação, falha de detecção, interpretação fora de contexto ou qualquer inconsistência entre a penalidade aplicada e o histórico real da conta.\n\nAlém disso, solicito que sejam respondidos de forma objetiva os seguintes pontos: 1) qual conduta específica motivou o banimento; 2) em qual data e horário ela teria ocorrido; 3) quais registros foram utilizados para sustentar a decisão; e 4) se o caso passou por análise humana ou apenas por um sistema automático. Essas informações são essenciais para uma contestação justa e para corrigir um possível erro.\n\nDiante do exposto, solicito a remoção do banimento e a liberação imediata da conta. Caso a penalidade seja mantida, peço uma resposta objetiva informando o fundamento específico da decisão.\n\nNickname: [nickname]\nID da conta: [ID]\nData do banimento: [data]`;

const INTROS = [
  "Venho contestar formalmente o banimento aplicado à minha conta e solicitar uma revisão manual, individual e completa do caso.",
  "Não aceito o encerramento deste caso com uma resposta automática. Solicito que um analista revise de verdade os registros da minha conta.",
  "Estou abrindo esta contestação porque minha conta foi banida e, até agora, não recebi uma explicação concreta sobre o que teria acontecido.",
  "Solicito a reabertura e a revisão integral do meu caso. A penalidade aplicada é grave e não pode ser mantida sem análise individual.",
  "Venho exigir uma nova análise do banimento da minha conta, com verificação dos registros específicos e não apenas uma resposta padronizada.",
  "Esta é uma contestação formal contra a penalidade aplicada à minha conta. Peço que o caso seja encaminhado para revisão humana.",
  "Minha conta foi suspensa e preciso que o suporte analise o caso de forma individual, considerando o histórico completo e o contexto dos fatos.",
  "Solicito a revisão urgente do meu banimento. Não estou pedindo um favor: estou pedindo que a penalidade seja conferida com base nos registros reais da conta."
];

export const PROMPTS: Record<BanCategory, PromptTemplate[]> = {
  SOFTWARE_HACK: TITLES.map((t, i) => ({ id: i + 1, title: t, description: DESCRIPTIONS[i], template: GET_SOFTWARE(INTROS[i]) })),
  TRAPACA: TITLES.map((t, i) => ({ id: i + 101, title: t, description: DESCRIPTIONS[i], template: GET_TRAPACA(INTROS[i]) })),
  BUG: TITLES.map((t, i) => ({ id: i + 201, title: t, description: DESCRIPTIONS[i], template: GET_BUG(INTROS[i]) })),
  REEMBOLSO: TITLES.map((t, i) => ({ id: i + 301, title: t, description: DESCRIPTIONS[i], template: GET_REEMBOLSO(INTROS[i]) })),
  OUTRO: TITLES.map((t, i) => ({ id: i + 401, title: t, description: DESCRIPTIONS[i], template: GET_OUTRO(INTROS[i]) })),
};
