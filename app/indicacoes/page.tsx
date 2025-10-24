'use client';

import SectionHeader from '@/components/SectionHeader';
import CTAButton from '@/components/CTAButton';
import StatPill from '@/components/StatPill';
import Badge from '@/components/Badge';
import Link from 'next/link';

// Tipo para os dados dos slots
type SlotPick = {
  id: string;
  name: 'Fortune Tiger' | 'Fortune Snake' | 'Fortune Dragon';
  slug: string;
  description: string;
  playedToday: number;
  lastWinAgo: string;
  imageUrl: string;
  utmUrl: string;
};

// Base URL para os jogos (pode vir de .env)
const BASE_URL = process.env.NEXT_PUBLIC_GAME_BASE_URL || 'https://exemplo.com/slots';

// Dados mockados dos slots
const slotPicks: SlotPick[] = [
  {
    id: '1',
    name: 'Fortune Tiger',
    slug: 'fortune-tiger',
    description: 'Pagando forte nos bônus hoje.',
    playedToday: 2134,
    lastWinAgo: '2h',
    imageUrl: '/slots/fortune-tiger.png',
    utmUrl: `${BASE_URL}/fortune-tiger?utm_source=padrinhohub&utm_medium=top3&utm_campaign=fortune-tiger&utm_content=btn_jogar`,
  },
  {
    id: '2',
    name: 'Fortune Snake',
    slug: 'fortune-snake',
    description: 'Melhor retorno nas últimas 12h.',
    playedToday: 1876,
    lastWinAgo: '1h',
    imageUrl: '/slots/fortune-snake.png',
    utmUrl: `${BASE_URL}/fortune-snake?utm_source=padrinhohub&utm_medium=top3&utm_campaign=fortune-snake&utm_content=btn_jogar`,
  },
  {
    id: '3',
    name: 'Fortune Dragon',
    slug: 'fortune-dragon',
    description: 'Alta chance de multiplicador x1000.',
    playedToday: 3245,
    lastWinAgo: '30min',
    imageUrl: '/slots/fortune-dragon.png',
    utmUrl: `${BASE_URL}/fortune-dragon?utm_source=padrinhohub&utm_medium=top3&utm_campaign=fortune-dragon&utm_content=btn_jogar`,
  },
];

// Componente do card de slot
function SlotPickCard({ slot }: { slot: SlotPick }) {
  return (
    <div className="bg-card rounded-xl p-6 border border-accent-blue/20 hover:border-accent-purple/50 transition-all duration-300">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Thumbnail do slot */}
        <div className="flex-shrink-0">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 flex items-center justify-center border border-accent-blue/30">
            <span className="text-5xl">{getSlotEmoji(slot.name)}</span>
          </div>
        </div>

        {/* Conteúdo do slot */}
        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-2xl font-bold uppercase tracking-wide text-yellow-400 mb-2">
              {slot.name}
            </h3>
            <p className="text-muted leading-relaxed">{slot.description}</p>
          </div>

          {/* Estatísticas */}
          <div className="flex flex-wrap gap-2">
            <StatPill icon="📈" label={`${slot.playedToday.toLocaleString('pt-BR')} jogaram hoje`} />
            <StatPill icon="🎯" label={`Última forra há ${slot.lastWinAgo}`} />
          </div>

          {/* Botão de ação */}
          <CTAButton
            href={slot.utmUrl}
            variant="purple"
            icon="🎰"
            className="w-full md:w-auto"
          >
            Jogar Agora
          </CTAButton>
        </div>
      </div>
    </div>
  );
}

// Helper para pegar emoji do slot
function getSlotEmoji(name: string): string {
  const emojis: Record<string, string> = {
    'Fortune Tiger': '🐯',
    'Fortune Snake': '🐍',
    'Fortune Dragon': '🐉',
  };
  return emojis[name] || '🎰';
}

export default function IndicacoesPage() {
  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Botão voltar */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted hover:text-accent-blue transition-colors mb-6"
        >
          <span>←</span>
          <span>Voltar</span>
        </Link>

        {/* Header */}
        <SectionHeader
          title="Top 3 Indicações do Dia"
          subtitle="Os slots mais quentes do momento, escolhidos pelo Padrinho."
        />

        {/* Bloco chamativo */}
        <div className="bg-gradient-to-r from-accent-purple/20 to-accent-blue/20 rounded-xl p-6 mb-8 border border-accent-green/30">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🔥</span>
            <div>
              <p className="text-sm text-muted uppercase tracking-wide mb-1">
                Chance de Forra Máxima Hoje
              </p>
              <p className="text-3xl font-bold text-accent-green">x3.000</p>
            </div>
          </div>
        </div>

        {/* Lista de slots */}
        <div className="space-y-6 mb-8">
          {slotPicks.map((slot) => (
            <SlotPickCard key={slot.id} slot={slot} />
          ))}
        </div>

        {/* Rodapé com dúvidas */}
        <div className="text-center">
          <Link
            href="#"
            className="text-accent-blue hover:text-accent-blue/80 text-sm underline"
          >
            Dúvidas? Veja como jogar com o Padrinho
          </Link>
        </div>
      </div>
    </main>
  );
}

