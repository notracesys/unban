
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  ShieldAlert, 
  Terminal, 
  ArrowRight, 
  Copy, 
  ExternalLink, 
  CheckCircle2,
  ChevronLeft,
  Info,
  Lock,
  Activity,
  AlertTriangle,
  Swords,
  Bug,
  Banknote,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { BAN_CATEGORIES, PROMPTS, type BanCategory, type PromptTemplate } from '@/lib/prompts-data';
import { cn } from '@/lib/utils';

type Step = 'category' | 'strategy' | 'form' | 'result';

export default function Home() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>('category');
  const [selectedCategory, setSelectedCategory] = useState<BanCategory | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptTemplate | null>(null);
  
  const [formData, setFormData] = useState({
    email: '',
    nickname: '',
    id: '',
    date: '',
    facts: '',
    subject: 'Solicitação de Verificação Técnica de Acesso'
  });

  const getFinalText = () => {
    if (!selectedPrompt) return '';
    let text = selectedPrompt.template;
    text = text.replace(/\[data\]/g, formData.date || '___/___/___');
    text = text.replace(/\[nickname\]/g, formData.nickname || '___________');
    text = text.replace(/\[ID\]/g, formData.id || '___________');
    text = text.replace(/\[fatos\]/g, formData.facts || '(Descreva aqui o que aconteceu)');
    return text;
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copiado!', description: `${label} pronto para colar.` });
  };

  const getIconForCategory = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <Terminal className="w-5 h-5" />;
      case 'Swords': return <Swords className="w-5 h-5" />;
      case 'Bug': return <Bug className="w-5 h-5" />;
      case 'Banknote': return <Banknote className="w-5 h-5" />;
      case 'HelpCircle': return <HelpCircle className="w-5 h-5" />;
      default: return <Terminal className="w-5 h-5" />;
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center cyber-grid pb-24">
      <div className="scanline" />
      
      {/* Header Fixo Mobile */}
      <header className="w-full p-6 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3">
          {step !== 'category' && (
            <button onClick={() => setStep(step === 'strategy' ? 'category' : step === 'form' ? 'strategy' : 'form')} className="p-2 text-primary">
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          <div className="w-8 h-8 relative">
            <Image src="/logo.png" alt="Logo" fill className="object-contain" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary italic">RAVENA E.S.</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[8px] font-bold text-muted-foreground uppercase">Sistema Ativo</span>
        </div>
      </header>

      {/* Progresso */}
      <div className="w-full max-w-md px-6 pt-8 space-y-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[9px] font-black uppercase text-primary tracking-widest italic">Protocolo de Preparação</span>
          <span className="text-[9px] font-bold text-muted-foreground">Passo {step === 'category' ? '1' : step === 'strategy' ? '2' : step === 'form' ? '3' : 'Final'} de 4</span>
        </div>
        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500 shadow-[0_0_10px_#EC4899]" 
            style={{ width: `${step === 'category' ? 25 : step === 'strategy' ? 50 : step === 'form' ? 75 : 100}%` }}
          />
        </div>
      </div>

      <div className="w-full max-w-md px-6 pt-10">
        
        {/* Step 1: Categoria */}
        {step === 'category' && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-2">
              <h1 className="text-2xl font-black text-white uppercase italic leading-tight">Qual o motivo do<br/><span className="text-primary">Banimento?</span></h1>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Selecione para carregar os protocolos compatíveis.</p>
            </div>
            <div className="grid gap-3">
              {Object.entries(BAN_CATEGORIES).map(([key, data]) => (
                <button 
                  key={key}
                  onClick={() => { setSelectedCategory(key as BanCategory); setStep('strategy'); }}
                  className="w-full p-5 rounded-2xl glass-card border-white/5 flex items-center justify-between group active:scale-95 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      {getIconForCategory(data.icon)}
                    </div>
                    <span className="text-xs font-black uppercase italic tracking-tight text-white/90">{data.title}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Estratégia */}
        {step === 'strategy' && selectedCategory && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
              <h2 className="text-xl font-black text-white uppercase italic">Escolha sua <span className="text-primary">Estratégia</span></h2>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Protocolos agressivos da Equipe Ravena.</p>
            </div>
            <div className="grid gap-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              {PROMPTS[selectedCategory].map((p) => (
                <button 
                  key={p.id}
                  onClick={() => { setSelectedPrompt(p); setStep('form'); }}
                  className="w-full p-5 rounded-2xl glass-card border-white/10 text-left space-y-2 active:scale-95 transition-all"
                >
                  <h3 className="text-xs font-black text-primary uppercase italic">{p.title}</h3>
                  <p className="text-[10px] text-muted-foreground leading-relaxed font-medium">{p.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Formulário */}
        {step === 'form' && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
              <h2 className="text-xl font-black text-white uppercase italic">Personalize seu <span className="text-primary">Ticket</span></h2>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Dados reais garantem a revisão humana.</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="text-[9px] font-black text-primary uppercase tracking-[0.2em] italic">E-mail de Contato</label>
                <Input 
                  placeholder="Seu melhor e-mail..."
                  className="h-14 bg-white/[0.03] border-white/10 rounded-2xl px-6 text-xs font-mono focus:border-primary/50"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <label className="text-[9px] font-black text-primary uppercase tracking-[0.2em] italic">Nick no Jogo</label>
                  <Input 
                    placeholder="Nickname..."
                    className="h-14 bg-white/[0.03] border-white/10 rounded-2xl px-6 text-xs font-mono focus:border-primary/50"
                    value={formData.nickname}
                    onChange={e => setFormData({...formData, nickname: e.target.value})}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[9px] font-black text-primary uppercase tracking-[0.2em] italic">ID da Conta</label>
                  <Input 
                    placeholder="ID..."
                    className="h-14 bg-white/[0.03] border-white/10 rounded-2xl px-6 text-xs font-mono focus:border-primary/50"
                    value={formData.id}
                    onChange={e => setFormData({...formData, id: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[9px] font-black text-primary uppercase tracking-[0.2em] italic">Data do Ocorrido</label>
                <Input 
                  placeholder="DD/MM/AAAA"
                  className="h-14 bg-white/[0.03] border-white/10 rounded-2xl px-6 text-xs font-mono focus:border-primary/50"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <div className="space-y-4">
                <label className="text-[9px] font-black text-primary uppercase tracking-[0.2em] italic">Relato dos Fatos</label>
                <Textarea 
                  placeholder="Descreva o que realmente aconteceu..."
                  className="min-h-[120px] bg-white/[0.03] border-white/10 rounded-2xl p-6 text-xs leading-relaxed resize-none focus:border-primary/50"
                  value={formData.facts}
                  onChange={e => setFormData({...formData, facts: e.target.value})}
                />
              </div>

              <Button 
                onClick={() => setStep('result')}
                disabled={!formData.nickname || !formData.id || !formData.date || !formData.facts}
                className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest rounded-2xl pink-glow transition-all active:scale-95 disabled:opacity-20 text-xs"
              >
                GERAR TICKET FINAL
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Simulador Garena */}
        {step === 'result' && (
          <div className="space-y-8 animate-in zoom-in-95 duration-500 pb-20">
            <div className="text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Ticket Estruturado!</h2>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Agora siga o simulador abaixo.</p>
            </div>

            {/* Simulação da Garena */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200 text-gray-800">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-bold flex items-center gap-2">Como podemos te ajudar? <span className="text-gray-400 text-xs font-normal">ⓘ</span></h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-xs leading-relaxed text-gray-600">
                  Recebo a mensagem: Detectamos o uso de softwares/app/apk não-oficiais da Garena que violam nossos Termos de Serviço. Esta conta foi suspensa permanentemente.
                </div>
                
                <div className="space-y-6 text-xs">
                  <div className="space-y-2">
                    <label className="font-bold flex items-center justify-between">Requester <span className="text-red-500">*</span></label>
                    <div className="p-4 bg-gray-100 border border-gray-200 rounded-md font-mono text-gray-500 flex justify-between items-center">
                      {formData.email}
                      <button onClick={() => copyToClipboard(formData.email, 'E-mail')}><Copy className="w-4 h-4 text-blue-500" /></button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-bold flex items-center justify-between">Assunto <span className="text-red-500">*</span></label>
                    <div className="p-4 bg-gray-100 border border-gray-200 rounded-md font-mono text-gray-500 flex justify-between items-center">
                      {formData.subject}
                      <button onClick={() => copyToClipboard(formData.subject, 'Assunto')}><Copy className="w-4 h-4 text-blue-500" /></button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="font-bold">Nick no jogo <span className="text-red-500">*</span></label>
                      <div className="p-4 bg-gray-100 border border-gray-200 rounded-md font-mono text-gray-500">{formData.nickname}</div>
                    </div>
                    <div className="space-y-2">
                      <label className="font-bold">Número de ID <span className="text-red-500">*</span></label>
                      <div className="p-4 bg-gray-100 border border-gray-200 rounded-md font-mono text-gray-500">{formData.id}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-bold flex items-center justify-between">Descrição <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="p-4 bg-gray-50 border border-gray-300 rounded-lg min-h-[200px] text-[10px] leading-relaxed whitespace-pre-wrap">
                        {getFinalText()}
                      </div>
                      <Button 
                        onClick={() => copyToClipboard(getFinalText(), 'Descrição')}
                        className="absolute bottom-4 right-4 bg-blue-500 hover:bg-blue-600 text-white text-[9px] h-8 px-4 font-bold rounded-full"
                      >
                        COPIAR TUDO
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Orientações Finais */}
            <div className="space-y-4">
              <div className="p-6 glass-card border-primary/20 rounded-3xl space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Lock className="w-5 h-5" />
                  <h4 className="text-[11px] font-black uppercase tracking-widest italic">Instruções da Equipe Ravena</h4>
                </div>
                <ul className="text-[10px] text-muted-foreground space-y-3 font-medium">
                  <li className="flex gap-2">
                    <span className="text-primary font-bold">1.</span>
                    Clique no botão abaixo para abrir a página oficial da Garena.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary font-bold">2.</span>
                    Use o simulador acima como guia para preencher cada campo.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary font-bold">3.</span>
                    Após enviar, aguarde o prazo estratégico de <span className="text-white font-bold">7 a 14 dias</span> sem abrir novos tickets.
                  </li>
                </ul>
                <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                   <AlertTriangle className="w-4 h-4 text-primary" />
                   <p className="text-[9px] text-primary font-black uppercase tracking-tighter">Se em 8 dias não for desbanida, devolvemos seu dinheiro.</p>
                </div>
              </div>

              <Button 
                asChild
                className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest rounded-2xl pink-glow transition-all active:scale-95 text-xs flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(236,72,153,0.3)]"
              >
                <a href="https://ffsuporte.garena.com/support/tickets/new" target="_blank" rel="noopener noreferrer">
                  ABRIR TICKET OFICIAL <ExternalLink className="w-4 h-4" />
                </a>
              </Button>

              <Button 
                variant="ghost"
                asChild
                className="w-full text-[9px] text-muted-foreground uppercase font-black tracking-widest"
              >
                <a href="https://t.me/unbanstrategy" target="_blank" rel="noopener noreferrer">
                  DÚVIDAS? FALAR COM O SUPORTE VIP
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>

      <footer className="mt-12 opacity-20 text-[8px] font-black uppercase tracking-[0.5em] text-center w-full">
        © 2024 UNBAN STRATEGY // RAVENA ELITE SYSTEMS
      </footer>
    </main>
  );
}
