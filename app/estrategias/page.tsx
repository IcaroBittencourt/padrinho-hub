'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import CTAButton from '@/components/CTAButton';
import Link from 'next/link';

type StrategyLevel = 'basico' | 'intermediario' | 'avancado';

type Strategy = {
  id: string;
  title: string;
  level: StrategyLevel;
  objective: string;
  steps: string[];
  risk: 'Baixo' | 'Médio' | 'Alto';
  duration: string;
  exitIndicators: string[];
  isHighlight?: boolean;
};

// Dados mockados das estratégias
const strategies: Strategy[] = [
  {
    id: '1',
    title: 'Gerenciar aposta após 10 giros sem bônus',
    level: 'basico',
    objective: 'Preservar banca em sequências negativas',
    steps: [
      'Conte 10 giros consecutivos sem bônus',
      'Reduza aposta em 50% por 5 giros',
      'Retorne à aposta normal após bônus ou 15 giros',
    ],
    risk: 'Baixo',
    duration: '15-20 min',
    exitIndicators: ['Bônus acionado', '15 giros completados', 'Banca abaixo de 20%'],
  },
  {
    id: '2',
    title: 'Evitar turbo em fases iniciais',
    level: 'basico',
    objective: 'Analisar padrão do slot antes de acelerar',
    steps: [
      'Jogue 20 giros normais',
      'Observe frequência de símbolos altos',
      'Ative turbo apenas se 3+ bônus pequenos',
    ],
    risk: 'Baixo',
    duration: '10-15 min',
    exitIndicators: ['Padrão identificado', 'Banca em risco'],
    isHighlight: true,
  },
  {
    id: '3',
    title: 'Reentrada controlada após bônus abaixo de 20x',
    level: 'intermediario',
    objective: 'Recuperar após bônus fraco',
    steps: [
      'Anote valor do bônus recebido',
      'Se < 20x, pause 2 minutos',
      'Recomece com 70% da aposta anterior',
      'Ajuste após 10 giros ou novo bônus',
    ],
    risk: 'Médio',
    duration: '20-30 min',
    exitIndicators: ['Bônus > 50x', 'Recuperação de 80%', 'Banca crítica'],
  },
  {
    id: '4',
    title: 'Janela de volatilidade: pausar após 3 bônus ruins',
    level: 'avancado',
    objective: 'Detectar ciclo negativo e esperar reset',
    steps: [
      'Registre multiplicadores dos últimos 3 bônus',
      'Se todos < 15x, pause 5 minutos',
      'Analise slots alternativos',
      'Retorne com aposta mínima por 10 giros',
    ],
    risk: 'Alto',
    duration: '30-45 min',
    exitIndicators: ['Bônus > 100x', 'Ciclo invertido', 'Tempo limite atingido'],
    isHighlight: true,
  },
];

export default function EstrategiasPage() {
  const [selectedLevel, setSelectedLevel] = useState<StrategyLevel>('basico');
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null);

  const filteredStrategies = strategies.filter((s) => s.level === selectedLevel);

  const levelLabels: Record<StrategyLevel, string> = {
    basico: 'Básico',
    intermediario: 'Intermediário',
    avancado: 'Avançado',
  };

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
          title="Estratégias Matadoras"
          subtitle="Táticas testadas pelo Padrinho para melhorar sua performance nos slots."
        />

        {/* Filtros (Tabs) */}
        <div className="flex flex-wrap gap-4 mb-8">
          {(['basico', 'intermediario', 'avancado'] as StrategyLevel[]).map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`
                px-6 py-3 rounded-lg font-semibold uppercase tracking-wide
                transition-all duration-300
                ${
                  selectedLevel === level
                    ? 'bg-accent-blue text-white'
                    : 'bg-card border border-accent-blue/30 text-muted hover:border-accent-blue'
                }
              `}
            >
              {levelLabels[level]}
            </button>
          ))}
        </div>

        {/* Lista de estratégias */}
        <div className="space-y-4">
          {filteredStrategies.map((strategy) => (
            <Card
              key={strategy.id}
              title={strategy.title}
              description={strategy.objective}
              icon="📊"
              onClick={() => setSelectedStrategy(strategy)}
              badge={
                <div className="flex gap-2">
                  <Badge variant="blue">{strategy.risk}</Badge>
                  <Badge variant="purple">{strategy.duration}</Badge>
                  {strategy.isHighlight && <Badge variant="green">DESTAQUE</Badge>}
                </div>
              }
            />
          ))}
        </div>

        {/* Modal/Drawer da estratégia */}
        {selectedStrategy && (
          <div
            className="fixed inset-0 bg-black/80 flex items-end md:items-center justify-center z-50 p-4"
            onClick={() => setSelectedStrategy(null)}
          >
            <div
              className="bg-card rounded-t-3xl md:rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold uppercase tracking-wide pr-4">
                  {selectedStrategy.title}
                </h2>
                <button
                  onClick={() => setSelectedStrategy(null)}
                  className="text-3xl text-muted hover:text-white transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                {/* Objetivo */}
                <div>
                  <h3 className="text-sm uppercase tracking-wider text-accent-blue mb-2">
                    Objetivo
                  </h3>
                  <p className="text-muted">{selectedStrategy.objective}</p>
                </div>

                {/* Passo a passo */}
                <div>
                  <h3 className="text-sm uppercase tracking-wider text-accent-blue mb-3">
                    Passo a Passo
                  </h3>
                  <ol className="space-y-2">
                    {selectedStrategy.steps.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-blue/20 text-accent-blue flex items-center justify-center text-sm font-bold">
                          {i + 1}
                        </span>
                        <span className="text-muted">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Risco e Duração */}
                <div className="flex gap-4">
                  <div className="flex-1">
                    <h3 className="text-sm uppercase tracking-wider text-accent-blue mb-2">
                      Risco
                    </h3>
                    <Badge variant={selectedStrategy.risk === 'Alto' ? 'red' : selectedStrategy.risk === 'Médio' ? 'yellow' : 'green'}>
                      {selectedStrategy.risk}
                    </Badge>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm uppercase tracking-wider text-accent-blue mb-2">
                      Duração
                    </h3>
                    <p className="text-muted">{selectedStrategy.duration}</p>
                  </div>
                </div>

                {/* Indicadores de saída */}
                <div>
                  <h3 className="text-sm uppercase tracking-wider text-accent-blue mb-3">
                    Indicadores de Saída
                  </h3>
                  <ul className="space-y-2">
                    {selectedStrategy.exitIndicators.map((indicator, i) => (
                      <li key={i} className="flex gap-2 items-start text-muted">
                        <span className="text-accent-green">•</span>
                        <span>{indicator}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Botão de ação */}
                <CTAButton
                  onClick={() => {
                    alert('Estratégia aplicada! (simulação)');
                    setSelectedStrategy(null);
                  }}
                  variant="purple"
                  className="w-full"
                >
                  Aplicar no slot atual
                </CTAButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

