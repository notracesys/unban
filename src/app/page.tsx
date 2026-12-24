'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  Terminal, 
  ArrowRight, 
  Copy, 
  ExternalLink, 
  CheckCircle2,
  ChevronLeft,
  AlertTriangle,
  Swords,
  Bug,
  Banknote,
  HelpCircle,
  ShieldAlert,
  Info,
  History
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { BAN_CATEGORIES, PROMPTS, type BanCategory, type PromptTemplate } from '@/lib/prompts-data';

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
    subject: 'Solicitação de Verificação de Acesso à Conta'
  });

  const getFinalText = () => {
    if (!selectedPrompt) return '';
    let text = selectedPrompt.template;
    text = text.replace(/\[data\]/g, formData.date || '___/___/___');
    text = text.replace(/\[nickname\]/g, formData.nickname || '___________');
    text = text.replace(/\[ID\]/g, formData.id || '___________');
    text = text.replace(/\[fatos\]/g, formData.facts || '(Descreva o que aconteceu)');
    return text;
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copiado!', description: `${label} pronto para colar no suporte.` });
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
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center cyber-grid selection:bg-primary/30">
      <div className="scanline" />
      
      {/* Header Direto */}
      <header className="w-full h-16 flex items-center justify-between px-6 sticky top-0 z-50 bg-background/60 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-4">
          {step !== 'category' && (
            <button 
              onClick={() => {
                if (step === 'strategy') setStep('category');
                if (step === 'form') setStep('strategy');
                if (step === 'result') setStep('form');
              }} 
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-primary active:scale-90 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 relative">
              <Image src="/logo.png" alt="Ravena" fill className="object-contain" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white italic">RAVENA <span className="text-primary">RECOVERY</span></span>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[8px] font-bold text-primary uppercase">Recuperação Ativa</span>
        </div>
      </header>

      <div className="w-full max-w-md flex-1 flex flex-col pt-4">
        
        {/* Passo 1: Motivo */}
        {step === 'category' && (
          <div className="space-y-4 px-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="warning-banner rounded-lg">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Aviso: Selecione o motivo real para ver os prompts certos.</span>
            </div>

            <div className="py-2">
              <h1 className="text-xl font-black text-white uppercase italic leading-none">Tipo do seu<br/><span className="text-primary text-3xl">Banimento</span></h1>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Escolha abaixo para liberar os textos de ajuda.</p>
            </div>

            <div className="grid gap-2 pb-10">
              {Object.entries(BAN_CATEGORIES).map(([key, data]) => (
                <button 
                  key={key}
                  onClick={() => { setSelectedCategory(key as BanCategory); setStep('strategy'); }}
                  className="w-full p-4 rounded-xl tactical-card flex items-center justify-between group active:scale-[0.98]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                      {getIconForCategory(data.icon)}
                    </div>
                    <div className="text-left">
                      <span className="text-[11px] font-black uppercase italic text-white/90 block leading-tight">{data.title}</span>
                      <span className="text-[8px] text-muted-foreground font-bold uppercase tracking-tighter">Ver Prompts</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-primary opacity-30 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Passo 2: Escolha do Prompt */}
        {step === 'strategy' && selectedCategory && (
          <div className="space-y-4 px-6 animate-in fade-in slide-in-from-right-2 duration-500">
            <div className="bg-blue-600 text-white warning-banner rounded-lg">
              <Info className="w-4 h-4 shrink-0" />
              <span>Dica: Use "Análise Humana" se o suporte já te respondeu como robô.</span>
            </div>

            <div className="py-2">
              <h2 className="text-xl font-black text-white uppercase italic leading-none">Escolha o<br/><span className="text-primary text-3xl">Prompt</span></h2>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Clique no texto que você quer usar no seu ticket.</p>
            </div>

            <div className="grid gap-2 max-h-[65vh] overflow-y-auto pr-1 custom-scrollbar pb-20">
              {PROMPTS[selectedCategory].map((p) => (
                <button 
                  key={p.id}
                  onClick={() => { setSelectedPrompt(p); setStep('form'); }}
                  className="w-full p-4 rounded-xl tactical-card text-left space-y-1 active:scale-[0.98]"
                >
                  <h3 className="text-[10px] font-black text-primary uppercase italic">{p.title}</h3>
                  <p className="text-[9px] text-muted-foreground leading-relaxed font-medium uppercase">{p.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Passo 3: Dados Pessoais */}
        {step === 'form' && (
          <div className="space-y-4 px-6 animate-in fade-in slide-in-from-right-2 duration-500 pb-20">
             <div className="danger-banner rounded-lg">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Cuidado: Se colocar dados errados, a Garena vai ignorar seu pedido.</span>
            </div>

            <div className="py-2">
              <h2 className="text-xl font-black text-white uppercase italic leading-none">Seus Dados da<br/><span className="text-primary text-3xl">Conta</span></h2>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Essas informações vão preencher o texto escolhido.</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">Seu E-mail de Contato</label>
                <Input 
                  placeholder="E-mail onde quer receber a resposta..."
                  className="h-12 bg-white/[0.03] border-white/5 rounded-xl px-4 text-xs focus:border-primary/50"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">Nickname Exato</label>
                  <Input 
                    placeholder="Seu Nick..."
                    className="h-12 bg-white/[0.03] border-white/5 rounded-xl px-4 text-xs focus:border-primary/50"
                    value={formData.nickname}
                    onChange={e => setFormData({...formData, nickname: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">ID da Conta</label>
                  <Input 
                    placeholder="Número do ID..."
                    className="h-12 bg-white/[0.03] border-white/5 rounded-xl px-4 text-xs focus:border-primary/50"
                    value={formData.id}
                    onChange={e => setFormData({...formData, id: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">Data do Banimento</label>
                <Input 
                  placeholder="DD/MM/AAAA"
                  className="h-12 bg-white/[0.03] border-white/5 rounded-xl px-4 text-xs focus:border-primary/50"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">O que aconteceu?</label>
                <Textarea 
                  placeholder="Conte o que você estava fazendo antes de ser banido..."
                  className="min-h-[100px] bg-white/[0.03] border-white/5 rounded-xl p-4 text-[10px] leading-relaxed resize-none focus:border-primary/50"
                  value={formData.facts}
                  onChange={e => setFormData({...formData, facts: e.target.value})}
                />
              </div>

              <Button 
                onClick={() => setStep('result')}
                disabled={!formData.nickname || !formData.id || !formData.date || !formData.facts}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95 disabled:opacity-20 text-[10px]"
              >
                MONTAR MEU TICKET AGORA
              </Button>
            </div>
          </div>
        )}

        {/* Passo 4: Resultado Final */}
        {step === 'result' && (
          <div className="space-y-4 px-6 animate-in zoom-in-95 duration-500 pb-20">
            <div className="bg-green-600 text-white warning-banner rounded-lg">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Tudo certo! Copie as informações abaixo para o suporte oficial.</span>
            </div>

            <div className="text-center py-2">
              <h2 className="text-xl font-black text-white uppercase italic leading-none">Seu Ticket<br/><span className="text-primary text-3xl">Pronto</span></h2>
              <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Siga os passos abaixo para enviar para a Garena.</p>
            </div>

            {/* Simulação Visual do Suporte */}
            <div className="bg-[#f4f4f4] rounded-2xl overflow-hidden shadow-2xl border border-black/10 text-gray-800">
              <div className="p-4 bg-white border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-tighter">Página de Suporte Garena</h3>
                <span className="text-[10px] text-gray-400">Modelo Mobile</span>
              </div>
              <div className="p-5 space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-gray-400">Assunto <span className="text-red-500">*</span></label>
                  <div className="p-3 bg-gray-100 border border-gray-200 rounded-lg flex justify-between items-center text-[10px] font-bold">
                    {formData.subject}
                    <button onClick={() => copyToClipboard(formData.subject, 'Assunto')} className="text-pink-600 active:scale-90"><Copy className="w-4 h-4" /></button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Nickname <span className="text-red-500">*</span></label>
                    <div className="p-3 bg-gray-100 border border-gray-200 rounded-lg text-[10px]">{formData.nickname}</div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">ID <span className="text-red-500">*</span></label>
                    <div className="p-3 bg-gray-100 border border-gray-200 rounded-lg text-[10px]">{formData.id}</div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-gray-400">Descrição <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="p-3 bg-gray-50 border border-gray-300 rounded-lg min-h-[180px] text-[10px] leading-relaxed whitespace-pre-wrap">
                      {getFinalText()}
                    </div>
                    <button 
                      onClick={() => copyToClipboard(getFinalText(), 'Descrição')}
                      className="absolute bottom-3 right-3 bg-pink-600 hover:bg-pink-700 text-white text-[9px] h-8 px-4 font-black uppercase rounded-full shadow-lg flex items-center gap-2 active:scale-95"
                    >
                      COPIAR TEXTO <Copy className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Orientações Finais */}
            <div className="space-y-3">
              <div className="p-5 tactical-card rounded-2xl border-primary/20 space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <History className="w-5 h-5" />
                  <h4 className="text-[10px] font-black uppercase tracking-widest italic">Tempo de Espera</h4>
                </div>
                <div className="space-y-3">
                   <p className="text-[9px] text-muted-foreground font-medium uppercase leading-relaxed">
                    A Garena leva em média <span className="text-white font-bold">7 dias</span> para responder. Algumas contas demoram até <span className="text-white font-bold">14 dias</span>. Aguardar é o segredo do sucesso.
                  </p>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-[8px] text-primary font-black uppercase">Importante:</p>
                    <p className="text-[9px] text-white/70 font-bold uppercase mt-1">Verifique seu e-mail ({formData.email}) diariamente.</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-600/20 border border-yellow-600/40 p-4 rounded-xl">
                 <p className="text-[9px] text-yellow-500 font-bold uppercase leading-tight">
                  Garantia Ravena: Se em 8 dias a Garena não responder ou não resolver, devolvemos seu dinheiro.
                </p>
              </div>

              <Button 
                asChild
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 transition-all active:scale-95 text-[10px] flex items-center justify-center gap-3"
              >
                <a href="https://ffsuporte.garena.com/support/tickets/new" target="_blank" rel="noopener noreferrer">
                  ABRIR SITE OFICIAL DA GARENA <ExternalLink className="w-4 h-4" />
                </a>
              </Button>

              <button 
                onClick={() => window.open('https://t.me/unbanstrategy', '_blank')}
                className="w-full py-3 text-[9px] text-muted-foreground uppercase font-black tracking-[0.3em] hover:text-white transition-colors"
              >
                [ TENHO DÚVIDAS - SUPORTE RAVENA ]
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="py-6 opacity-20 text-[7px] font-black uppercase tracking-[0.5em] text-center w-full">
        EQUIPE DA RAVENA // RECOVERY SYSTEM 2024
      </footer>
    </main>
  );
}
