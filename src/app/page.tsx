
'use client';

import Image from 'next/image';
import { 
  ShieldAlert, 
  Activity,
  ArrowDown,
  Info,
  Lock
} from 'lucide-react';
import { translations, type Language } from '@/lib/translations';
import { SupportWidget } from '@/components/cyber/SupportWidget';
import { RecoveryForm } from '@/components/cyber/RecoveryForm';

export default function Home() {
  const language: Language = 'pt';
  const t = translations[language];

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center selection:bg-primary/30 overflow-x-hidden cyber-grid">
      <div className="scanline" />
      
      {/* Header Imersivo */}
      <header className="w-full flex flex-col items-center text-center relative pt-20 pb-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none opacity-60" />
        
        <div className="relative z-10 px-6 space-y-8">
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="absolute -inset-6 border border-primary/10 rounded-full animate-[spin_15s_linear_infinite] opacity-30" />
              <div className="absolute -inset-4 border-t-2 border-r-2 border-primary/30 rounded-full animate-[spin_6s_linear_infinite]" />
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
              
              <div className="w-32 h-32 bg-black/40 border border-white/10 rounded-[3rem] flex items-center justify-center relative z-10 pink-glow backdrop-blur-2xl animate-float overflow-hidden shadow-[0_0_60px_rgba(236,72,153,0.4)]">
                <Image 
                  src="/logo.png" 
                  alt="Logo Equipe Ravena" 
                  fill
                  className="relative z-20 object-cover drop-shadow-[0_0_20px_rgba(236,72,153,0.8)] transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-white uppercase italic leading-[0.8] text-glow text-center">
              {t.hero.title}<br />
              <span className="text-primary">{t.hero.titleAccent}</span>
            </h1>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto font-medium opacity-80">
              Protocolo de Preparação Técnica para Recuperação de Contas.
            </p>
          </div>
          
          <div className="pt-8 flex flex-col items-center gap-3">
            <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full flex items-center gap-2">
              <Lock className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-black text-primary uppercase tracking-widest">Auditoria Técnica Exclusiva</span>
            </div>
            <ArrowDown className="w-6 h-6 text-primary animate-bounce mt-4" />
          </div>
        </div>
      </header>

      {/* Tutorial / Guia do Método */}
      <section className="w-full max-w-2xl px-6 mb-12 space-y-8">
        <div className="glass-card rounded-3xl p-8 space-y-6 border-white/5">
          <div className="flex items-center gap-3 text-primary">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Info className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black uppercase tracking-wider italic">Como funciona a Auditoria</h3>
          </div>
          <div className="grid gap-4">
            <div className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 items-start">
              <span className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-black text-xs shrink-0">1</span>
              <p className="text-[11px] text-muted-foreground font-medium leading-relaxed">
                Preencha o formulário abaixo com os dados reais da sua conta. <span className="text-white font-bold">A veracidade dos fatos</span> é o que permite nossa equipe técnica agir.
              </p>
            </div>
            <div className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 items-start">
              <span className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-black text-xs shrink-0">2</span>
              <p className="text-[11px] text-muted-foreground font-medium leading-relaxed">
                Após o envio, a <span className="text-white font-bold">Equipe da Ravena</span> iniciará a auditoria do seu caso para estruturar o ticket de contestação perfeito.
              </p>
            </div>
            <div className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 items-start">
              <span className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-black text-xs shrink-0">3</span>
              <p className="text-[11px] text-muted-foreground font-medium leading-relaxed">
                Você receberá as instruções estratégicas e o modelo de ticket no seu e-mail. Respeite o prazo de <span className="text-primary font-bold">7 a 14 dias</span> para o suporte.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário Único Vertical */}
      <section className="w-full max-w-4xl px-4 pb-24 relative z-10">
        <RecoveryForm lang={language} />
      </section>

      {/* Footer / Security */}
      <div className="w-full max-w-2xl px-6 pb-24 text-center">
        <div className="relative group p-10 rounded-[2.5rem] glass-card border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-center gap-3 text-primary">
              <ShieldAlert className="w-8 h-8" />
              <h3 className="text-xl font-black uppercase tracking-wider italic">Segurança & Garantia</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed font-medium max-w-md mx-auto">
              Seus dados são protegidos por criptografia de ponta a ponta. A auditoria é realizada manualmente por especialistas da Ravena.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 border border-primary/20 rounded-2xl text-primary font-black text-xs uppercase tracking-[0.2em] pink-glow">
              <Activity className="w-4 h-4" />
              Garantia de Reembolso Total em 8 dias
            </div>
          </div>
        </div>
      </div>

      <footer className="w-full border-t border-white/5 py-16 flex flex-col items-center opacity-30">
        <span className="text-[10px] text-muted-foreground tracking-[0.5em] font-black uppercase px-6 text-center">
          © 2024 UNBAN STRATEGY // RAVENA ELITE SYSTEMS
        </span>
      </footer>
      
      <SupportWidget lang={language} />
    </main>
  );
}
