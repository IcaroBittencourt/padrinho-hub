'use client';

import SectionHeader from '@/components/SectionHeader';
import Card from '@/components/Card';
import CTAButton from '@/components/CTAButton';
import StatPill from '@/components/StatPill';
import Link from 'next/link';

type UpcomingLive = {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  isLive?: boolean;
};

// Dados mockados
const upcomingLives: UpcomingLive[] = [
  {
    id: '1',
    title: 'Análise de Slots Fortune',
    date: '26 de Outubro',
    time: '19:00',
    description: 'Análise completa dos padrões e estratégias para a série Fortune',
    isLive: false,
  },
  {
    id: '2',
    title: 'Sessão Tira-Dúvidas',
    date: '28 de Outubro',
    time: '20:30',
    description: 'Respondo todas as suas perguntas sobre slots e estratégias',
    isLive: false,
  },
  {
    id: '3',
    title: 'Slots com Multiplicadores Altos',
    date: '30 de Outubro',
    time: '21:00',
    description: 'Focando em slots que pagam acima de x500',
    isLive: false,
  },
];

export default function LiveAbertaPage() {
  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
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
          title="Live Aberta"
          subtitle="Acompanhe o Padrinho ao vivo e descubra as jogadas."
        />

        {/* Player ao vivo */}
        <div className="mb-12">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span>Ao Vivo Agora</span>
          </h2>

          <div className="bg-card rounded-xl overflow-hidden border border-accent-blue/30">
            {/* Placeholder do player */}
            <div className="aspect-video bg-gradient-to-br from-accent-purple/20 via-accent-blue/20 to-accent-green/20 flex flex-col items-center justify-center">
              <div className="text-center space-y-4">
                <span className="text-8xl">📹</span>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Live em Andamento</h3>
                  <p className="text-muted">Player de vídeo (iframe mockado)</p>
                </div>
                <div className="flex items-center gap-6 text-muted">
                  <StatPill icon="👥" label="2.543 assistindo" className="text-sm" />
                  <StatPill icon="❤️" label="1.234 curtidas" className="text-sm" />
                </div>
              </div>
            </div>

            {/* Informações da live */}
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">
                Análise ao Vivo - Melhores Slots da Semana
              </h3>
              <p className="text-muted mb-4">
                Acompanhe as melhores oportunidades e aprenda estratégias em tempo real com o Padrinho.
              </p>

              <div className="flex flex-wrap gap-4">
                <CTAButton variant="primary" icon="💬">
                  Chat ao Vivo
                </CTAButton>
                <CTAButton variant="secondary" icon="🔔">
                  Ativar Notificações
                </CTAButton>
                <CTAButton variant="secondary" icon="👑">
                  Upgrade para VIP
                </CTAButton>
              </div>
            </div>
          </div>
        </div>

        {/* Agenda de lives */}
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
            <span>📅</span>
            <span>Próximas Lives</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingLives.map((live) => (
              <Card
                key={live.id}
                title={live.title}
                description={live.description}
                icon="📹"
                badge={
                  <div className="flex flex-col gap-2">
                    <StatPill icon="📅" label={live.date} />
                    <StatPill icon="🕐" label={live.time} />
                  </div>
                }
              />
            ))}
          </div>
        </div>

        {/* CTA para VIP */}
        <div className="bg-gradient-to-r from-yellow-500/20 to-accent-purple/20 rounded-xl p-8 border border-yellow-500/30 text-center">
          <span className="text-6xl mb-4 block">👑</span>
          <h2 className="text-2xl font-bold uppercase tracking-wide mb-3">
            Quer Participar da Próxima Live VIP?
          </h2>
          <p className="text-muted mb-6 max-w-2xl mx-auto">
            Membros VIP têm acesso a lives exclusivas com análises mais profundas,
            chat direto com o Padrinho e indicações em tempo real.
          </p>
          <CTAButton
            href="/vip"
            variant="purple"
            icon="👑"
          >
            Conhecer Plano VIP
          </CTAButton>
        </div>
      </div>
    </main>
  );
}

