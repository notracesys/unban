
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
  History,
  Calendar as CalendarIcon,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { BAN_CATEGORIES, PROMPTS, type BanCategory, type PromptTemplate } from '@/lib/prompts-data';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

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
    suspensionTime: 'Permanente',
    subject: 'Solicitação de Verificação de Acesso à Conta'
  });

  const [dateValue, setDateValue] = useState<Date | undefined>(undefined);

  const handleDateChange = (value: string) => {
    const numericValue = value.replace(/\D/g, '');
    let formattedDate = numericValue;
    
    if (numericValue.length > 2) {
      formattedDate = `${numericValue.slice(0, 2)}/${numericValue.slice(2)}`;
    }
    if (numericValue.length > 4) {
      formattedDate = `${numericValue.slice(0, 2)}/${numericValue.slice(2, 4)}/${numericValue.slice(4, 8)}`;
    }
    
    setFormData({ ...formData, date: formattedDate });
  };

  const handleCalendarSelect = (date: Date | undefined) => {
    if (date) {
      setDateValue(date);
      setFormData({ ...formData, date: format(date, 'dd/MM/yyyy') });
    }
  };

  const getFinalText = () => {
    if (!selectedPrompt) return '';
    let text = selectedPrompt.template;
    text = text.replace(/\[data\]/g, formData.date || '___/___/___');
    text = text.replace(/\[nickname\]/g, formData.nickname || '___________');
    text = text.replace(/\[ID\]/g, formData.id || '___________');
    text = text.replace(/\[fatos\]/g, formData.facts || '(Descreva o que aconteceu)');
    text = text.replace(/\[descreva .*?\]/g, formData.facts || '(Descreva o que aconteceu)');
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
          <span className="text-[8px] font-bold text-primary uppercase">Auditando</span>
        </div>
      </header>

      <div className="w-full max-w-md flex-1 flex flex-col pt-4">
        
        {step === 'category' && (
          <div className="space-y-4 px-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="warning-banner rounded-lg">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Aviso: Selecione o motivo do banimento para liberar os modelos.</span>
            </div>

            <div className="py-2">
              <h1 className="text-xl font-black text-white uppercase italic leading-none">Tipo do seu<br/><span className="text-primary text-3xl">Banimento</span></h1>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Identificação da restrição aplicada.</p>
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

        {step === 'strategy' && selectedCategory && (
          <div className="space-y-4 px-6 animate-in fade-in slide-in-from-right-2 duration-500">
            <div className="bg-blue-600 text-white warning-banner rounded-lg">
              <Info className="w-4 h-4 shrink-0" />
              <span>Dica: Use "Análise Humana" se já recebeu resposta automática.</span>
            </div>

            <div className="py-2">
              <h2 className="text-xl font-black text-white uppercase italic leading-none">Escolha a<br/><span className="text-primary text-3xl">Abordagem</span></h2>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-1">8 modelos agressivos da Equipe da Ravena.</p>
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

        {step === 'form' && (
          <div className="space-y-4 px-6 animate-in fade-in slide-in-from-right-2 duration-500 pb-20">
             <div className="danger-banner rounded-lg">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Atenção: Dados errados resultam no descarte da revisão.</span>
            </div>

            <div className="py-2">
              <h2 className="text-xl font-black text-white uppercase italic leading-none">Dados para<br/><span className="text-primary text-3xl">o Ticket</span></h2>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Personalize seu prompt estratégico.</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">E-mail de Contato</label>
                <Input 
                  type="email"
                  placeholder="Seu melhor e-mail..."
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

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">Tempo de Suspensão</label>
                  <Input 
                    placeholder="Ex: Permanente"
                    className="h-12 bg-white/[0.03] border-white/5 rounded-xl px-4 text-xs focus:border-primary/50"
                    value={formData.suspensionTime}
                    onChange={e => setFormData({...formData, suspensionTime: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">Data do Ocorrido</label>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="DD/MM/AAAA"
                      maxLength={10}
                      className="h-12 bg-white/[0.03] border-white/5 rounded-xl px-4 text-xs focus:border-primary/50 flex-1"
                      value={formData.date}
                      onChange={e => handleDateChange(e.target.value)}
                    />
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="h-12 w-12 p-0 rounded-xl bg-white/5 border-white/5 text-primary">
                          <CalendarIcon className="h-5 w-5" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-background border-primary/20" align="end">
                        <Calendar
                          mode="single"
                          selected={dateValue}
                          onSelect={handleCalendarSelect}
                          initialFocus
                          locale={ptBR}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic ml-1">Relato dos Fatos (O que houve?)</label>
                <Textarea 
                  placeholder="Descreva o que aconteceu: dispositivo, apps abertos, última partida..."
                  className="min-h-[100px] bg-white/[0.03] border-white/5 rounded-xl p-4 text-[10px] leading-relaxed resize-none focus:border-primary/50"
                  value={formData.facts}
                  onChange={e => setFormData({...formData, facts: e.target.value})}
                />
              </div>

              <Button 
                onClick={() => {
                   if (!formData.date.includes('/')) {
                     toast({ title: 'Atenção', description: 'Por favor, insira a data no formato DD/MM/AAAA', variant: 'destructive' });
                     return;
                   }
                   setStep('result');
                }}
                disabled={!formData.nickname || !formData.id || !formData.date || !formData.facts || !formData.email}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95 disabled:opacity-20 text-[10px]"
              >
                ESTRUTURAR TICKET AGORA
              </Button>
            </div>
          </div>
        )}

        {step === 'result' && (selectedCategory && selectedPrompt) && (
          <div className="space-y-4 px-6 animate-in zoom-in-95 duration-500 pb-20">
            <div className="bg-green-600 text-white warning-banner rounded-lg">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Prompt estruturado! Copie os campos para o site da Garena.</span>
            </div>

            <div className="text-center py-2">
              <h2 className="text-xl font-black text-white uppercase italic leading-none">Guia de<br/><span className="text-primary text-3xl">Preenchimento</span></h2>
              <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Replique cada dado no formulário oficial abaixo.</p>
            </div>

            <div className="bg-[#fcfcfc] rounded-2xl overflow-hidden shadow-2xl border border-black/10 text-[#333]">
              <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-[11px] font-bold text-gray-800">Novo Ticket de Suporte</h3>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
              </div>
              
              <div className="p-5 space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Requester (Seu E-mail) <span className="text-red-500">*</span></label>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded flex justify-between items-center text-[10px] font-semibold">
                    {formData.email}
                    <button onClick={() => copyToClipboard(formData.email, 'E-mail')} className="text-primary active:scale-90"><Copy className="w-3.5 h-3.5" /></button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Assunto <span className="text-red-500">*</span></label>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded flex justify-between items-center text-[10px] font-semibold">
                    {formData.subject}
                    <button onClick={() => copyToClipboard(formData.subject, 'Assunto')} className="text-primary active:scale-90"><Copy className="w-3.5 h-3.5" /></button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Nick no jogo <span className="text-red-500">*</span></label>
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded flex justify-between items-center text-[10px]">
                      {formData.nickname}
                      <button onClick={() => copyToClipboard(formData.nickname, 'Nickname')} className="text-primary active:scale-90"><Copy className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Número de ID <span className="text-red-500">*</span></label>
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded flex justify-between items-center text-[10px]">
                      {formData.id}
                      <button onClick={() => copyToClipboard(formData.id, 'ID')} className="text-primary active:scale-90"><Copy className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Tempo de suspensão <span className="text-red-500">*</span></label>
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded flex justify-between items-center text-[10px]">
                      {formData.suspensionTime}
                      <button onClick={() => copyToClipboard(formData.suspensionTime, 'Tempo')} className="text-primary active:scale-90"><Copy className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Data do ocorrido <span className="text-red-500">*</span></label>
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded flex justify-between items-center text-[10px]">
                      {formData.date}
                      <button onClick={() => copyToClipboard(formData.date, 'Data')} className="text-primary active:scale-90"><Copy className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Descrição (Prompt Estratégico) <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="p-3 bg-white border border-gray-200 rounded min-h-[200px] text-[10px] leading-relaxed whitespace-pre-wrap font-medium overflow-y-auto max-h-[300px]">
                      {getFinalText()}
                    </div>
                    <button 
                      onClick={() => copyToClipboard(getFinalText(), 'Descrição')}
                      className="absolute bottom-3 right-3 bg-primary hover:bg-primary/90 text-white text-[9px] h-8 px-4 font-black uppercase rounded-full shadow-lg flex items-center gap-2 active:scale-95 transition-all"
                    >
                      COPIAR PROMPT <Copy className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-5 tactical-card rounded-2xl border-primary/20 space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <History className="w-5 h-5" />
                  <h4 className="text-[10px] font-black uppercase tracking-widest italic">Prazos e Garantia</h4>
                </div>
                <div className="space-y-3">
                   <p className="text-[9px] text-muted-foreground font-medium uppercase leading-relaxed">
                    A análise humana pela Garena leva de <span className="text-white font-bold">7 a 14 dias</span>. Não envie novos tickets antes deste prazo.
                  </p>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-[8px] text-primary font-black uppercase">Segurança:</p>
                    <p className="text-[9px] text-white/70 font-bold uppercase mt-1">Garantia de 8 dias para resposta ou reembolso total pela Equipe da Ravena.</p>
                  </div>
                </div>
              </div>

              <Button 
                asChild
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 transition-all active:scale-95 text-[10px] flex items-center justify-center gap-3"
              >
                <a href="https://ffsuporte.garena.com/support/tickets/new" target="_blank" rel="noopener noreferrer">
                  ABRIR SITE OFICIAL GARENA <ExternalLink className="w-4 h-4" />
                </a>
              </Button>

              <button 
                onClick={() => window.open('https://t.me/unbanstrategy', '_blank')}
                className="w-full py-3 text-[9px] text-muted-foreground uppercase font-black tracking-[0.3em] hover:text-white transition-colors"
              >
                [ SUPORTE RAVENA ]
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="py-6 opacity-20 text-[7px] font-black uppercase tracking-[0.5em] text-center w-full">
        EQUIPE DA RAVENA // STRATEGIC SYSTEM 2024
      </footer>
    </main>
  );
}

