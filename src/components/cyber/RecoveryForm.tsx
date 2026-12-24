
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
  Info,
  ShieldAlert
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function RecoveryForm({ lang }: { lang: string }) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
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
    // Simula o processamento da auditoria
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="w-full space-y-8 animate-in zoom-in-95 duration-500 pb-24">
        <div className="glass-card rounded-[2.5rem] p-8 sm:p-12 border-primary/30 shadow-[0_0_80px_rgba(236,72,153,0.15)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
          
          <div className="text-center mb-10">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 rounded-[2.5rem] bg-primary/10 border-2 border-primary/50 flex items-center justify-center text-primary pink-glow">
                <CheckCircle2 className="w-12 h-12" />
              </div>
            </div>
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2 text-glow">
              RELATÓRIO RECEBIDO
            </h2>
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Auditoria Técnica em Andamento</p>
          </div>

          <div className="space-y-8">
            <div className="p-6 bg-white/[0.02] border border-white/10 rounded-3xl space-y-6">
              <div className="space-y-4">
                <p className="text-sm text-white font-medium leading-relaxed">
                  A <span className="text-primary font-black">Equipe do Gaspar</span> recebeu seus dados e vai gerar um modelo de ticket <span className="text-primary font-bold">100% estruturado</span> para você enviar ao suporte.
                </p>
                
                <div className="flex items-start gap-3 p-4 bg-primary/5 border border-primary/20 rounded-2xl">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Fique atento! Assim que o suporte responder, você receberá todas as instruções e o protocolo de contra-resposta diretamente no seu e-mail cadastrado.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 border-t border-white/5 pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-[11px] text-white/80 font-bold uppercase tracking-widest">Prazos Estratégicos</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  • O tempo mínimo de resposta do suporte é de <span className="text-white font-bold">7 dias</span>.<br/>
                  • Tivemos casos de sucesso onde a conta foi recuperada em <span className="text-white font-bold">14 dias</span>. A paciência é parte fundamental do método.
                </p>
              </div>

              <div className="p-4 bg-primary/10 border border-primary/30 rounded-2xl flex items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-primary" />
                <p className="text-[10px] text-primary font-black uppercase leading-tight tracking-wider">
                  GARANTIA TOTAL: Se em 8 dias a conta não for desbanida, devolvemos seu dinheiro integralmente.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              <Button 
                asChild
                className="h-16 w-full bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] rounded-2xl pink-glow active:scale-95 transition-all text-xs flex items-center justify-center gap-3"
              >
                <a href="https://t.me/unbanstrategy" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" /> Dúvidas? Falar com Suporte VIP
                </a>
              </Button>
              <Button 
                variant="ghost"
                onClick={() => setSubmitted(false)}
                className="h-12 text-[9px] text-muted-foreground hover:text-white uppercase font-black tracking-widest opacity-50"
              >
                Enviar Novo Relatório
              </Button>
            </div>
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
            PROTOCOLO DE AUDITORIA V.4.0
          </span>
        </div>
        <h2 className="text-2xl font-black text-white uppercase italic tracking-tight leading-tight">Prepare sua Recuperação</h2>
        <p className="text-[10px] text-muted-foreground font-medium uppercase leading-relaxed max-w-xs">
          Nossa equipe analisará seu caso individualmente. Preencha os dados com 100% de veracidade.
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
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">E-mail de Contato</h3>
              <p className="text-[9px] text-muted-foreground font-medium opacity-60 uppercase tracking-tighter">Onde você receberá seu ticket estruturado.</p>
            </div>
          </div>
          <Input 
            required
            type="email"
            placeholder="Digite seu melhor e-mail..."
            className="h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 text-white rounded-xl px-6 text-xs transition-all font-mono"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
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
              <h3 className="text-xs font-black text-white uppercase italic tracking-tight">Relato dos Fatos</h3>
              <p className="text-[9px] text-muted-foreground font-medium opacity-60 uppercase tracking-tighter">O que aconteceu? Dispositivo, aplicativos, etc.</p>
            </div>
          </div>
          <Textarea 
            required
            placeholder="Descreva detalhadamente o ocorrido para nossa equipe técnica..."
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
              <> <Loader2 className="w-5 h-5 animate-spin" /> PROCESSANDO AUDITORIA... </>
            ) : (
              <> <Send className="w-4 h-4" /> ENVIAR PARA A EQUIPE DO GASPAR </>
            )}
          </Button>
          <div className="mt-4 flex flex-col items-center gap-1">
             <div className="flex items-center gap-2 opacity-30">
              <Activity className="w-3 h-3 text-primary" />
              <span className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">
                Data Transmission Secured // 256-bit AES
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
