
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

const COMMON_FACTS = "Sobre os fatos: [fatos]. Uma acusação dessa gravidade não pode ser sustentada apenas por uma resposta padrão. Se houve detecção, ela precisa corresponder a um registro concreto, com data e contexto verificáveis. Por isso, solicito a conferência de registros de acesso, dispositivo, horário das partidas, histórico de login e qualquer detecção específica associada à conta. Também peço que seja verificado se houve erro de associação, falha de detecção, interpretação fora de contexto ou qualquer inconsistência entre a penalidade aplicada e o histórico real da conta.";

const COMMON_QUESTIONS = "Além disso, solicito que sejam respondidos de forma objetiva os seguintes pontos: 1) qual conduta específica motivou o banimento; 2) em qual data e horário ela teria ocorrido; 3) quais registros foram utilizados para sustentar a decisão; e 4) se o caso passou por análise humana ou apenas por um sistema automático. Essas informações são essenciais para uma contestação justa e para corrigir um possível erro.";

const FOOTER = "\n\nNickname: [nickname]\nID da conta: [ID]\nData do banimento: [data]";

export const PROMPTS: Record<BanCategory, PromptTemplate[]> = {
  SOFTWARE_HACK: [
    {
      id: 1,
      title: 'Contestação Formal',
      description: 'Abordagem padrão com tom firme e técnico.',
      template: `Venho contestar formalmente o banimento aplicado à minha conta e solicitar uma revisão manual, individual e completa do caso.\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto uso de software de terceiros. Respostas genéricas não respondem à minha contestação. Elas apenas repetem a penalidade sem demonstrar que alguém verificou o caso. Minha conta possui histórico, progresso e itens acumulados, e uma decisão definitiva sobre ela não pode ser tratada como um caso qualquer.\n\n${COMMON_FACTS}\n\n${COMMON_QUESTIONS}\n\nDiante do exposto, solicito a remoção do banimento e a liberação imediata da conta. Caso a penalidade seja mantida, peço uma resposta objetiva informando o fundamento específico da decisão.${FOOTER}`
    },
    {
      id: 2,
      title: 'Contra Resposta Automática',
      description: 'Ideal para quando o suporte envia mensagens genéricas.',
      template: `Não aceito o encerramento deste caso com uma resposta automática. Solicito que um analista revise de verdade os registros da minha conta.\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto uso de software de terceiros. Se a decisão foi tomada por um sistema automático, solicito expressamente a intervenção de um analista humano.${FOOTER}`
    },
    {
      id: 5,
      title: 'Exigência de Análise Humana',
      description: 'Foco total na cobrança de um especialista real.',
      template: `Venho exigir uma nova análise do banimento da minha conta, com verificação dos registros específicos e não apenas uma resposta padronizada.\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto uso de software de terceiros. A manutenção do banimento exige mais do que uma frase padrão: exige conferência dos dados que supostamente justificam a penalidade.${FOOTER}`
    }
  ],
  TRAPACA: [
    {
      id: 1,
      title: 'Contestação Formal',
      description: 'Foco em contestar denúncias vazias.',
      template: `Venho contestar formalmente o banimento aplicado à minha conta e solicitar uma revisão manual, individual e completa do caso.\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto trapaça ou vantagem indevida em partida. Respostas genéricas não respondem à minha contestação. Elas apenas repetem a penalidade sem demonstrar que alguém verificou o caso.${FOOTER}`
    }
  ],
  BUG: [
    {
      id: 1,
      title: 'Contestação Formal',
      description: 'Diferencia erro do jogo de exploração intencional.',
      template: `Venho contestar formalmente o banimento aplicado à minha conta e solicitar uma revisão manual, individual e completa do caso.\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto exploração de bug ou falha do jogo. Respostas genéricas não respondem à minha contestação.${FOOTER}`
    }
  ],
  REEMBOLSO: [
    {
      id: 1,
      title: 'Contestação Formal',
      description: 'Foco em regularização financeira.',
      template: `Venho contestar formalmente o banimento aplicado à minha conta e solicitar uma revisão manual, individual e completa do caso.\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto irregularidade relacionada a compra, reembolso ou estorno.${FOOTER}`
    }
  ],
  OUTRO: [
    {
      id: 1,
      title: 'Contestação Formal',
      description: 'Cobrança de clareza sobre o motivo oculto.',
      template: `Venho contestar formalmente o banimento aplicado à minha conta e solicitar uma revisão manual, individual e completa do caso.\n\nNo dia [data], ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto infração não esclarecida.${FOOTER}`
    }
  ]
};
