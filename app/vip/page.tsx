'use client';

import SectionHeader from '@/components/SectionHeader';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import CTAButton from '@/components/CTAButton';
import StatPill from '@/components/StatPill';
import Link from 'next/link';

type VIPIndication = {
  id: string;
  time: string;
  slot: string;
  rationale: string;
  utmUrl: string;
};

type LiveReplay = {
  id: string;
  title: string;
  date: string;
  duration: string;
  thumbnail: string;
  views: number;
};

// Dados mockados
const nextLive = {
  date: '25 de Outubro, 2025',
  time: '20:00',
  topic: 'Análise ao vivo dos melhores slots da semana',
};

const vipIndications: VIPIndication[] = [
  {
    id: '1',
    time: 'Hoje, 14:30',
    slot: 'Fortune Rabbit',
    rationale: 'Padrão de pagamento identificado nas últimas 2h',
    utmUrl: 'https://exemplo.com/slots/fortune-rabbit?utm_source=padrinhohub&utm_medium=vip&utm_campaign=fortune-rabbit&utm_content=indicacao_vip',
  },
  {
    id: '2',
    time: 'Hoje, 16:45',
    slot: 'Gates of Olympus',
    rationale: 'Volatilidade favorável detectada',
    utmUrl: 'https://exemplo.com/slots/gates-olympus?utm_source=padrinhohub&utm_medium=vip&utm_campaign=gates-olympus&utm_content=indicacao_vip',
  },
  {
    id: '3',
    time: 'Hoje, 19:00',
    slot: 'Sweet Bonanza',
    rationale: 'Janela de bônus aberta baseada em histórico',
    utmUrl: 'https://exemplo.com/slots/sweet-bonanza?utm_source=padrinhohub&utm_medium=vip&utm_campaign=sweet-bonanza&utm_content=indicacao_vip',
  },
];

const replays: LiveReplay[] = [
  {
    id: '1',
    title: 'Estratégias Avançadas - Fortune Tiger',
    date: '20/10/2025',
    duration: '1h 45min',
    thumbnail: '🎬',
    views: 1234,
  },
  {
    id: '2',
    title: 'Sessão ao Vivo - Multiplicadores Altos',
    date: '18/10/2025',
    duration: '2h 10min',
    thumbnail: '🎬',
    views: 2456,
  },
  {
    id: '3',
    title: 'Análise de Padrões - Slots Fortune',
    date: '15/10/2025',
    duration: '1h 30min',
    thumbnail: '🎬',
    views: 1876,
  },
];

export default function VIPPage() {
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

        {/* Header com badge VIP */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-5xl">👑</span>
            <Badge variant="yellow" className="text-sm">VIP</Badge>
          </div>
          <SectionHeader
            title="Grupo LIVE VIP + Indicações VIP"
            subtitle="Conteúdo exclusivo do Padrinho ao vivo."
          />
        </div>

        {/* Próxima Live */}
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
            <span>📹</span>
            <span>Próxima Live</span>
          </h2>

          <div className="bg-gradient-to-r from-accent-purple/20 to-accent-blue/20 rounded-xl p-6 md:p-8 border border-accent-blue/30">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted uppercase tracking-wide mb-2">Data e Hora</p>
                <p className="text-2xl font-bold mb-1">{nextLive.date}</p>
                <p className="text-3xl font-bold text-accent-green">{nextLive.time}</p>
              </div>
              <div>
                <p className="text-sm text-muted uppercase tracking-wide mb-2">Tema</p>
                <p className="text-lg">{nextLive.topic}</p>
              </div>
            </div>

            <CTAButton
              onClick={() => alert('Entrando na live... (simulação)')}
              variant="purple"
              icon="🎥"
              className="mt-6"
            >
              Entrar na Live
            </CTAButton>
          </div>
        </div>

        {/* Indicações VIP */}
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
            <span>💎</span>
            <span>Indicações VIP</span>
          </h2>

          <div className="space-y-4">
            {vipIndications.map((indication) => (
              <div
                key={indication.id}
                className="bg-card rounded-xl p-6 border border-yellow-500/30 hover:border-yellow-500/50 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <StatPill icon="🕐" label={indication.time} />
                      <Badge variant="yellow">VIP</Badge>
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-wide mb-2">
                      {indication.slot}
                    </h3>
                    <p className="text-muted text-sm">{indication.rationale}</p>
                  </div>

                  <CTAButton
                    href={indication.utmUrl}
                    variant="purple"
                    icon="🎰"
                    className="w-full md:w-auto"
                  >
                    Abrir no Jogo
                  </CTAButton>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Replays */}
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
            <span>🎬</span>
            <span>Replays</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {replays.map((replay) => (
              <div
                key={replay.id}
                className="bg-card rounded-xl overflow-hidden border border-accent-blue/20 hover:border-accent-blue/50 transition-all duration-300 cursor-pointer group"
              >
                <div className="aspect-video bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                  {replay.thumbnail}
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-2 line-clamp-2">{replay.title}</h3>
                  <div className="flex justify-between text-sm text-muted">
                    <span>{replay.date}</span>
                    <span>{replay.duration}</span>
                  </div>
                  <div className="mt-2">
                    <StatPill icon="👁️" label={`${replay.views.toLocaleString('pt-BR')} views`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Placeholder para chat */}
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
            <span>💬</span>
            <span>Chat da Comunidade</span>
          </h2>

          <div className="bg-card rounded-xl p-8 border border-accent-blue/20 text-center">
            <div className="mb-6">
              <span className="text-6xl">💬</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Conecte seu Telegram ou Discord</h3>
            <p className="text-muted mb-6">
              Participe das discussões ao vivo com outros membros VIP
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton
                onClick={() => alert('Conectando Telegram... (simulação)')}
                variant="primary"
                icon="✈️"
              >
                Conectar Telegram
              </CTAButton>
              <CTAButton
                onClick={() => alert('Conectando Discord... (simulação)')}
                variant="secondary"
                icon="🎮"
              >
                Conectar Discord
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

