'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import Card from '@/components/Card';
import CTAButton from '@/components/CTAButton';
import Badge from '@/components/Badge';
import Link from 'next/link';

type WinScreenshot = {
  id: string;
  user: string;
  game: string;
  multiplier: string;
  amount: string;
  date: string;
};

// Dados mockados do Hall da Fama
const hallOfFame: WinScreenshot[] = [
  {
    id: '1',
    user: 'Carlos M.',
    game: 'Fortune Tiger',
    multiplier: 'x1.240',
    amount: 'R$ 12.400',
    date: '24/10/2025',
  },
  {
    id: '2',
    user: 'Ana P.',
    game: 'Sweet Bonanza',
    multiplier: 'x856',
    amount: 'R$ 4.280',
    date: '23/10/2025',
  },
  {
    id: '3',
    user: 'Roberto S.',
    game: 'Gates of Olympus',
    multiplier: 'x2.150',
    amount: 'R$ 21.500',
    date: '22/10/2025',
  },
  {
    id: '4',
    user: 'Juliana F.',
    game: 'Fortune Dragon',
    multiplier: 'x680',
    amount: 'R$ 3.400',
    date: '21/10/2025',
  },
  {
    id: '5',
    user: 'Pedro L.',
    game: 'Fortune Snake',
    multiplier: 'x1.420',
    amount: 'R$ 7.100',
    date: '20/10/2025',
  },
  {
    id: '6',
    user: 'Mariana B.',
    game: 'Fortune Rabbit',
    multiplier: 'x945',
    amount: 'R$ 9.450',
    date: '19/10/2025',
  },
];

const rules = [
  'Respeite todos os membros da comunidade',
  'Não compartilhe links externos sem autorização',
  'Evite spam e mensagens repetitivas',
  'Compartilhe suas vitórias e estratégias',
  'Ajude outros membros com dúvidas',
  'Siga as orientações dos moderadores',
  'Jogue sempre com responsabilidade',
  'Não prometa ganhos garantidos',
];

export default function ComunidadePage() {
  const [showRules, setShowRules] = useState(false);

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
          title="Comunidade"
          subtitle="Entre no maior grupo de slots do Brasil!"
        />

        {/* Cards de entrada */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Telegram */}
          <div className="bg-card rounded-xl p-8 border border-accent-blue/30 hover:border-accent-blue/50 transition-all duration-300">
            <div className="text-center mb-6">
              <span className="text-7xl mb-4 block">✈️</span>
              <h3 className="text-2xl font-bold uppercase tracking-wide mb-2">
                Grupo Telegram
              </h3>
              <p className="text-muted mb-4">
                Mais de 50.000 membros ativos compartilhando estratégias e vitórias
              </p>
              <Badge variant="green" className="text-sm">
                12.345 ONLINE AGORA
              </Badge>
            </div>

            <div className="space-y-3 mb-6 text-sm">
              <div className="flex items-center gap-2 text-muted">
                <span>✓</span>
                <span>Indicações diárias gratuitas</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <span>✓</span>
                <span>Análises de slots em tempo real</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <span>✓</span>
                <span>Comunidade ativa 24/7</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <span>✓</span>
                <span>Suporte de moderadores</span>
              </div>
            </div>

            <CTAButton
              onClick={() => alert('Abrindo Telegram... (simulação)')}
              variant="primary"
              icon="✈️"
              className="w-full"
            >
              Entrar no Telegram
            </CTAButton>
          </div>

          {/* Discord */}
          <div className="bg-card rounded-xl p-8 border border-accent-purple/30 hover:border-accent-purple/50 transition-all duration-300">
            <div className="text-center mb-6">
              <span className="text-7xl mb-4 block">🎮</span>
              <h3 className="text-2xl font-bold uppercase tracking-wide mb-2">
                Servidor Discord
              </h3>
              <p className="text-muted mb-4">
                Canais organizados por slot, estratégia e muito mais
              </p>
              <Badge variant="purple" className="text-sm">
                8.765 ONLINE AGORA
              </Badge>
            </div>

            <div className="space-y-3 mb-6 text-sm">
              <div className="flex items-center gap-2 text-muted">
                <span>✓</span>
                <span>Canais temáticos por jogo</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <span>✓</span>
                <span>Eventos e torneios exclusivos</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <span>✓</span>
                <span>Voz e vídeo para lives</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <span>✓</span>
                <span>Bots de estatísticas</span>
              </div>
            </div>

            <CTAButton
              onClick={() => alert('Abrindo Discord... (simulação)')}
              variant="purple"
              icon="🎮"
              className="w-full"
            >
              Entrar no Discord
            </CTAButton>
          </div>
        </div>

        {/* Hall da Fama */}
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
            <span>🏆</span>
            <span>Hall da Fama</span>
          </h2>
          <p className="text-muted mb-6">
            Confira as maiores vitórias da nossa comunidade
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hallOfFame.map((win) => (
              <div
                key={win.id}
                className="bg-card rounded-xl overflow-hidden border border-accent-green/30 hover:border-accent-green/50 transition-all duration-300"
              >
                {/* Placeholder da screenshot */}
                <div className="aspect-video bg-gradient-to-br from-accent-green/20 to-accent-blue/20 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-6xl">🎰</span>
                    <p className="text-sm text-muted mt-2">Screenshot da Vitória</p>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-bold text-lg">{win.user}</p>
                      <p className="text-sm text-muted">{win.game}</p>
                    </div>
                    <Badge variant="green" className="text-xs">
                      {win.multiplier}
                    </Badge>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="text-2xl font-bold text-accent-green">
                      {win.amount}
                    </p>
                    <p className="text-xs text-muted">{win.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regras */}
        <div className="mb-8">
          <Card
            title="Regras da Comunidade"
            description="Leia e siga nossas diretrizes para manter um ambiente saudável"
            icon="📋"
            onClick={() => setShowRules(!showRules)}
            badge={
              <Badge variant="blue">
                {showRules ? 'OCULTAR' : 'MOSTRAR'} REGRAS
              </Badge>
            }
          />

          {showRules && (
            <div className="mt-4 bg-card rounded-xl p-6 border border-accent-blue/20">
              <ul className="space-y-3">
                {rules.map((rule, index) => (
                  <li key={index} className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-blue/20 text-accent-blue flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="text-muted">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* CTA Final */}
        <div className="bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 rounded-xl p-8 border border-accent-blue/30 text-center">
          <span className="text-6xl mb-4 block">🚀</span>
          <h2 className="text-2xl font-bold uppercase tracking-wide mb-3">
            Pronto para Fazer Parte?
          </h2>
          <p className="text-muted mb-6 max-w-2xl mx-auto">
            Junte-se a milhares de players que já estão lucrando com as estratégias
            do Padrinho Hub. É grátis e você pode sair quando quiser!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton
              onClick={() => alert('Abrindo Telegram... (simulação)')}
              variant="primary"
              icon="✈️"
            >
              Entrar no Telegram
            </CTAButton>
            <CTAButton
              onClick={() => alert('Abrindo Discord... (simulação)')}
              variant="purple"
              icon="🎮"
            >
              Entrar no Discord
            </CTAButton>
          </div>
        </div>
      </div>
    </main>
  );
}

