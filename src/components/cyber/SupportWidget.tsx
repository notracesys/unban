
'use client';

import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SupportWidget({ lang }: { lang: string }) {
  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <Button 
        asChild
        size="icon" 
        className="w-14 h-14 rounded-2xl bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/40 border-2 border-white/10 transition-all hover:scale-110 active:scale-90"
      >
        <a href="https://t.me/unbanstrategy" target="_blank" rel="noopener noreferrer">
          <MessageCircle className="w-7 h-7 text-white" />
        </a>
      </Button>
    </div>
  );
}
