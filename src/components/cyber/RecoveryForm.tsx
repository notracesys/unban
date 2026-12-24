
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Mail, 
  User, 
  Hash, 
  FileText, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Sparkles,
  Lock,
  Terminal,
  Activity,
  MessageCircle,
  Clock,
  ShieldCheck,
  ClipboardCheck,
  Copy,
  Info
} from 'lucide-react';
import { ticketAdvisorRecommendation, type TicketAdvisorRecommendationOutput } from '@/ai/flows/ticket-advisor-recommendation-flow';
import { useToast } from '@/hooks/use-toast';

export function RecoveryForm({ lang }: { lang: string }) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TicketAdvisorRecommendationOutput | null>(null);
  
  const [formData, setFormData] = useState({
    banType: '',
    email: '',
    subject: '',
    nickname: '',
    id: '',
    suspensionTime: '',
    occurrenceDate: '',
    reason: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.banType) {
      toast({ title: 'Erro', description: 'Selecione o tipo de banimento.', variant: 'destructive' });
      return;
    }
    
    setLoading(true);
    try {
      const recommendation = await ticketAdvisorRecommendation({
        banType: formData.banType as any,
        email: formData.email,
        subject: formData.subject,
        nickname: formData.nickname,
        accountID: formData.id,
        suspensionTime: formData.suspensionTime,
        occurrenceDate: formData.occurrenceDate,
        description: formData.reason
      });
      setResult(recommendation);
    } catch (error) {
      toast({ title: 'Erro de Auditoria', description: 'Não foi possível gerar os protocolos.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copiado!', description: 'Protocolo pronto para ser colado no suporte.' });
  };

  if (result) {
    return (
      <div className="w-full space-y-8 animate-in zoom-in-95 duration-500 pb-24">
        <div className="glass-card rounded-[2.5rem] p-8 sm:p-12 border-primary/30 shadow-[0_0_80px_rgba(236,72,153,0.15)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
          
          <div className="text-center mb-10">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-[2rem] bg-primary/10 border-2 border-primary/50 flex items-center justify-center text-primary pink-glow">
                <ClipboardCheck className="w-10 h-10" />
              </div>
            </div>
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2 text-glow">
              PROTOCOLOS GERADOS
            </h2>
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Auditoria Concluída com Sucesso</p>
          </div>

          <div className="space-y-8">
            {/* Ticket Principal */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-primary uppercase italic flex items-center gap-2">
                  <Terminal className="w-4 h-4" /> 01. TICKET PRINCIPAL (AGRESSIVO)
                </h3>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => copyToClipboard(result.mainTicket)}
                  className="h-8 text-[9px] text-primary hover:bg-primary/10 uppercase font-black"
                >
                  <Copy className="w-3 h-3 mr-2" /> Copiar Texto
                </Button>
              </div>
              <div className="p-6 bg-black/40 border border-white/5 rounded-3xl font-mono text-[10px] text-white/80 leading-relaxed max-h-[200px] overflow-y-auto custom-scrollbar whitespace-pre-wrap">
                {result.mainTicket}
              </div>
            </div>

            {/* Ticket Alternativo */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-white/60 uppercase italic flex items-center gap-2">
                  <Activity className="w-4 h-4" /> 02. SEGUNDA TENTATIVA (TOM ELEVADO)
                </h3>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => copyToClipboard(result.alternativeTicket)}
                  className="h-8 text-[9px] text-white/40 hover:bg-white/5 uppercase font-black"
                >
                  <Copy className="w-3 h-3 mr-2" /> Copiar Texto
                </Button>
              </div>
              <div className="p-6 bg-black/40 border border-white/5 rounded-3xl font-mono text-[10px] text-white/40 leading-relaxed max-h-[200px] overflow-y-auto custom-scrollbar whitespace-pre-wrap italic">
                {result.alternativeTicket}
              </div>
            </div>

            {/* Orientações Finais */}
            <div className="p-6 bg-primary/5 border border-primary/20 rounded-3xl space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <Info className="w-4 h-4" />
                <h4 className="text-[10px] font-black uppercase tracking-widest">Guia de Envio Estratégico</h4>
              </div>
              <div className="grid gap-3">
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  1. Copie o <span className="text-white font-bold">Ticket Principal</span> e envie agora no suporte oficial.<br/>
                  2. Aguarde a resposta. Se for automática, use o <span className="text-white font-bold">Ticket Alternativo</span> após 7 dias.<br/>
                  3. O tempo médio de recuperação é de <span className="text-primary font-bold">7 a 14 dias</span>.
                </p>
                <div className="pt-2 border-t border-white/5">
                  <p className="text-[10px] text-primary font-bold uppercase leading-tight">
                    GARANTIA: Se em 8 dias a conta não for liberada, garantimos o reembolso total.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4">
            <Button 
              asChild
              className="h-16 w-full bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] rounded-2xl pink-glow active:scale-95 transition-all text-xs flex items-center justify-center gap-3"
            >
              <a href="https://t.me/unbanstrategy" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" /> Dúvidas? Suporte VIP
              </a>
            </Button>
            <Button 
              variant="ghost"
              onClick={() => setResult(null)}
              className="h-12 text-[9px] text-muted-foreground hover:text-white uppercase font-black tracking-widest opacity-50"
            >
              Reiniciar Auditoria
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative glass-card rounded-[2.5rem] overflow-hidden border-white/10 p-6 sm:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.6)]">
      <div className="mb-12 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em] block text-glow">
            PROTOCOLO PRE-TICKET V.4.0
          </span>
        </div>
        <h2 className="text-2xl font-black text-white uppercase italic tracking-tight leading-tight">Prepare seu Ticket Estratégico</h2>
        <p className="text-[10px] text-muted-foreground font-medium uppercase leading-relaxed max-w-xs">
          Preencha os dados abaixo exatamente como constam na plataforma para gerar sua contestação personalizada.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        
        {/* Categoria do Banimento */}
        <div className="space-y-4 group">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-focus-within:bg-primary transition-all">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Tipo de Restrição</h3>
              <p className="text-[9px] text-muted-foreground font-medium opacity-60 uppercase tracking-tighter">Como a plataforma identificou você?</p>
            </div>
          </div>
          <Select onValueChange={(v) => setFormData({...formData, banType: v})}>
            <SelectTrigger className="h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl px-6 text-xs transition-all font-bold">
              <SelectValue placeholder="Selecione o motivo do banimento..." />
            </SelectTrigger>
            <SelectContent className="bg-background/95 border-white/10 backdrop-blur-xl">
              <SelectItem value="SOFTWARE / HACK">Software / Hack</SelectItem>
              <SelectItem value="TRAPAÇA / VANTAGEM INDEVIDA">Trapaça / Vantagem Indevida</SelectItem>
              <SelectItem value="BUG / EXPLORAÇÃO DE FALHA">Bug / Exploração de Falha</SelectItem>
              <SelectItem value="REEMBOLSO / ESTORNO">Reembolso / Estorno</SelectItem>
              <SelectItem value="OUTRO / MOTIVO NÃO INFORMADO">Outro / Motivo não informado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Requester */}
        <div className="space-y-4 group">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Mail className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Requester</h3>
              <p className="text-[9px] text-muted-foreground font-medium opacity-60 uppercase tracking-tighter">E-mail válido para resposta.</p>
            </div>
          </div>
          <Input 
            required
            type="email"
            placeholder="Digite seu e-mail..."
            className="h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl px-6 text-xs transition-all font-mono"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>

        {/* Assunto */}
        <div className="space-y-4 group">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Assunto</h3>
              <p className="text-[9px] text-muted-foreground font-medium opacity-60 uppercase tracking-tighter">Título do seu chamado técnico.</p>
            </div>
          </div>
          <Input 
            required
            placeholder="Ex: Verificação de acesso à conta..."
            className="h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl px-6 text-xs transition-all font-bold"
            value={formData.subject}
            onChange={e => setFormData({...formData, subject: e.target.value})}
          />
        </div>

        {/* Nick e ID em Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-4 group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <User className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Nick no Jogo</h3>
            </div>
            <Input 
              required
              placeholder="Nickname EXATO..."
              className="h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl px-6 text-xs transition-all font-mono"
              value={formData.nickname}
              onChange={e => setFormData({...formData, nickname: e.target.value})}
            />
          </div>
          <div className="space-y-4 group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <Hash className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Número de ID</h3>
            </div>
            <Input 
              required
              placeholder="ID da conta..."
              className="h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl px-6 text-xs transition-all font-mono"
              value={formData.id}
              onChange={e => setFormData({...formData, id: e.target.value})}
            />
          </div>
        </div>

        {/* Tempo e Data */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-4 group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Tempo de Suspensão</h3>
            </div>
            <Input 
              required
              placeholder="Ex: Permanente / 7 dias..."
              className="h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl px-6 text-xs transition-all font-bold"
              value={formData.suspensionTime}
              onChange={e => setFormData({...formData, suspensionTime: e.target.value})}
            />
          </div>
          <div className="space-y-4 group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <Activity className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Data do Ocorrido</h3>
            </div>
            <Input 
              required
              type="text"
              placeholder="DD/MM/AAAA"
              className="h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl px-6 text-xs transition-all font-mono"
              value={formData.occurrenceDate}
              onChange={e => setFormData({...formData, occurrenceDate: e.target.value})}
            />
          </div>
        </div>

        {/* Descrição */}
        <div className="space-y-4 group">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <FileText className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Descrição / Fatos Reais</h3>
              <p className="text-[9px] text-muted-foreground font-medium opacity-60 uppercase tracking-tighter">O que realmente aconteceu? Não omita detalhes.</p>
            </div>
          </div>
          <Textarea 
            required
            placeholder="Descreva o dispositivo usado, apps abertos, horário da última partida..."
            className="min-h-[160px] bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl p-6 text-xs leading-relaxed transition-all resize-none font-medium"
            value={formData.reason}
            onChange={e => setFormData({...formData, reason: e.target.value})}
          />
        </div>

        {/* Botão de Envio */}
        <div className="pt-8 border-t border-white/5">
          <Button 
            type="submit"
            disabled={loading || !formData.email || !formData.nickname || !formData.id || !formData.reason || !formData.banType}
            className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] rounded-2xl pink-glow transition-all active:scale-[0.98] disabled:opacity-30 flex items-center justify-center gap-3 text-xs"
          >
            {loading ? (
              <> <Loader2 className="w-5 h-5 animate-spin" /> GERANDO PROTOCOLOS... </>
            ) : (
              <> <Sparkles className="w-4 h-4" /> PREPARAR MEUS TICKETS AGORA </>
            )}
          </Button>
          <div className="mt-4 flex justify-center items-center gap-2 opacity-30">
            <Lock className="w-3 h-3 text-primary" />
            <span className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">
              Data Encryption Secured // AES-256
            </span>
          </div>
        </div>
      </form>
    </div>
  );
}
