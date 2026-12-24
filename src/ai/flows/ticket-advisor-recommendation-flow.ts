
'use server';
/**
 * @fileOverview Uma IA que recomenda o modelo de ticket mais estratégico
 * e agressivo com base nos detalhes de restrição da conta do usuário.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TicketAdvisorRecommendationInputSchema = z.object({
  banType: z
    .enum(['SOFTWARE / HACK', 'TRAPAÇA / VANTAGEM INDEVIDA', 'BUG / EXPLORAÇÃO DE FALHA', 'REEMBOLSO / ESTORNO', 'OUTRO / MOTIVO NÃO INFORMADO'])
    .describe('O tipo de banimento identificado pelo usuário.'),
  email: z.string(),
  subject: z.string(),
  nickname: z.string(),
  accountID: z.string(),
  suspensionTime: z.string(),
  occurrenceDate: z.string(),
  description: z.string().describe('O relato real dos fatos feito pelo usuário.'),
});
export type TicketAdvisorRecommendationInput = z.infer<
  typeof TicketAdvisorRecommendationInputSchema
>;

const TicketAdvisorRecommendationOutputSchema = z.object({
  mainTicket: z.string().describe('O ticket principal, formal e agressivo.'),
  alternativeTicket: z.string().describe('Um ticket secundário para segunda tentativa com tom mais elevado.'),
});
export type TicketAdvisorRecommendationOutput = z.infer<
  typeof TicketAdvisorRecommendationOutputSchema
>;

export async function ticketAdvisorRecommendation(
  input: TicketAdvisorRecommendationInput
): Promise<TicketAdvisorRecommendationOutput> {
  return ticketAdvisorRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ticketAdvisorRecommendationPrompt',
  input: { schema: TicketAdvisorRecommendationInputSchema },
  output: { schema: TicketAdvisorRecommendationOutputSchema },
  prompt: `Você é um assistente especialista em recuperação estratégica de contas. Seu objetivo é gerar dois modelos de tickets (Principal e Alternativo) baseados no tipo de banimento e nos dados fornecidos pelo usuário.

Instruções:
- Use um tom firme, contestador e extenso.
- Exija revisão humana e fundamento concreto.
- Substitua as variáveis [data], [nickname], [ID] pelos valores fornecidos no input.
- No campo de fatos do template, integre de forma natural a "Descrição" fornecida pelo usuário para que não pareça genérico.
- O ticket principal deve ser baseado na "Contestação Formal".
- O ticket alternativo deve ser baseado na "Análise Humana" ou "Contra Resposta Automática" com tom elevado.

Dados do Usuário:
Nickname: {{{nickname}}}
ID: {{{accountID}}}
Data: {{{occurrenceDate}}}
Tipo de Ban: {{{banType}}}
Relato Real: {{{description}}}

Baseie-se nos protocolos abaixo para cada categoria:

{{#if (eq banType "SOFTWARE / HACK")}}
Principal (Contestação Formal):
"Venho contestar formalmente o banimento aplicado à minha conta e solicitar uma revisão manual, individual e completa do caso. No dia {{{occurrenceDate}}}, ao tentar acessar minha conta, fui informado de que ela havia sido banida por suposto uso de software de terceiros... Sobre os fatos: {{{description}}}. Solicito a conferência de registros de acesso, dispositivo e horário..."

Alternativo (Análise Humana):
"Venho exigir uma nova análise do banimento da minha conta, com verificação dos registros específicos e não apenas uma resposta padronizada... Sobre os fatos: {{{description}}}. Requeiro a análise humana e a remoção imediata da penalidade."
{{/if}}

{{#if (eq banType "TRAPAÇA / VANTAGEM INDEVIDA")}}
Principal:
"Venho contestar formalmente o banimento aplicado à minha conta por suposto trapaça ou vantagem indevida... Sobre os fatos: {{{description}}}. Denúncia de outro jogador não é prova. Solicito conferência de histórico de partidas e desempenho..."
{{/if}}

(Aplique a mesma lógica de tom firme para as outras categorias: BUG, REEMBOLSO, OUTRO).

Gere os dois tickets completos prontos para copiar.`,
});

const ticketAdvisorRecommendationFlow = ai.defineFlow(
  {
    name: 'ticketAdvisorRecommendationFlow',
    inputSchema: TicketAdvisorRecommendationInputSchema,
    outputSchema: TicketAdvisorRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Falha ao gerar tickets estratégicos.');
    }
    return output;
  }
);
