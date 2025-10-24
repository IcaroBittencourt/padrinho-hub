'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import CTAButton from '@/components/CTAButton';
import Link from 'next/link';

type Mission = {
  id: string;
  name: string;
  multiplier: string;
  duration: string;
  initialBankroll: number;
  targetBankroll: number;
  steps: MissionStep[];
  maxLoss: number;
  pauseIntervals: string[];
  description: string;
  difficulty: 'Moderada' | 'Agressiva' | 'Extrema';
};

type MissionStep = {
  id: string;
  description: string;
  target: string;
  completed: boolean;
};

// Dados mockados das missões
const missions: Mission[] = [
  {
    id: '1',
    name: 'Missão x2 em 24h',
    multiplier: 'x2',
    duration: '24h',
    initialBankroll: 100,
    targetBankroll: 200,
    maxLoss: 30,
    pauseIntervals: ['A cada 50 reais ganhos', 'Após perder 15 reais'],
    difficulty: 'Moderada',
    description: 'Duplicar banca com risco controlado',
    steps: [
      { id: '1', description: 'Alcançar R$ 130', target: '30%', completed: false },
      { id: '2', description: 'Alcançar R$ 160', target: '60%', completed: false },
      { id: '3', description: 'Alcançar R$ 200', target: '100%', completed: false },
    ],
  },
  {
    id: '2',
    name: 'Missão x3 em 48h',
    multiplier: 'x3',
    duration: '48h',
    initialBankroll: 50,
    targetBankroll: 150,
    maxLoss: 20,
    pauseIntervals: ['A cada 30 reais ganhos', 'Após perder 10 reais'],
    difficulty: 'Moderada',
    description: 'Triplicar banca em dois dias',
    steps: [
      { id: '1', description: 'Alcançar R$ 75', target: '25%', completed: false },
      { id: '2', description: 'Alcançar R$ 100', target: '50%', completed: false },
      { id: '3', description: 'Alcançar R$ 125', target: '75%', completed: false },
      { id: '4', description: 'Alcançar R$ 150', target: '100%', completed: false },
    ],
  },
  {
    id: '3',
    name: 'Missão x5 agressiva',
    multiplier: 'x5',
    duration: '72h',
    initialBankroll: 100,
    targetBankroll: 500,
    maxLoss: 40,
    pauseIntervals: ['A cada 80 reais ganhos', 'Após perder 25 reais'],
    difficulty: 'Agressiva',
    description: 'Multiplicar banca x5 com risco elevado',
    steps: [
      { id: '1', description: 'Alcançar R$ 200', target: '25%', completed: false },
      { id: '2', description: 'Alcançar R$ 300', target: '50%', completed: false },
      { id: '3', description: 'Alcançar R$ 400', target: '75%', completed: false },
      { id: '4', description: 'Alcançar R$ 500', target: '100%', completed: false },
    ],
  },
];

// Missão ativa mockada
const activeMission: Mission & { progress: number } = {
  ...missions[1],
  progress: 45,
  steps: missions[1].steps.map((step, i) => ({
    ...step,
    completed: i < 2,
  })),
};

export default function AlavancagemPage() {
  const [showMissionModal, setShowMissionModal] = useState(false);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  const handleStartMission = (mission: Mission) => {
    setSelectedMission(mission);
    setShowMissionModal(true);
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
          title="Alavancagem"
          subtitle="Missões guiadas para multiplicar sua banca."
        />

        {/* Missão ativa */}
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4 text-accent-green">
            🚀 Missão Ativa
          </h2>

          <div className="bg-card rounded-xl p-6 border border-accent-green/30">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-bold uppercase tracking-wide mb-2">
                  {activeMission.name}
                </h3>
                <p className="text-muted">
                  R$ {activeMission.initialBankroll} → R$ {activeMission.targetBankroll}
                </p>
              </div>
              <Badge variant="green">PROGRESSO {activeMission.progress}%</Badge>
            </div>

            {/* Barra de progresso */}
            <div className="mb-6">
              <div className="w-full bg-background rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-accent-blue to-accent-green h-full transition-all duration-500"
                  style={{ width: `${activeMission.progress}%` }}
                />
              </div>
            </div>

            {/* Steps do plano */}
            <div className="space-y-3 mb-6">
              <h4 className="text-sm uppercase tracking-wider text-accent-blue mb-2">
                Plano de Execução
              </h4>
              {activeMission.steps.map((step) => (
                <div
                  key={step.id}
                  className={`flex items-center gap-3 p-3 rounded-lg ${
                    step.completed ? 'bg-accent-green/10' : 'bg-background'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      step.completed ? 'bg-accent-green text-black' : 'bg-card border border-accent-blue/30'
                    }`}
                  >
                    {step.completed ? '✓' : ''}
                  </div>
                  <span className={step.completed ? 'text-white' : 'text-muted'}>
                    {step.description}
                  </span>
                  <span className="ml-auto text-sm text-muted">{step.target}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted mb-1">Perda Máxima</p>
                <p className="font-bold">R$ {activeMission.maxLoss}</p>
              </div>
              <div>
                <p className="text-muted mb-1">Tempo Restante</p>
                <p className="font-bold">32h 15min</p>
              </div>
            </div>
          </div>
        </div>

        {/* Missões disponíveis */}
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
            Missões Disponíveis
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {missions.map((mission) => (
              <div
                key={mission.id}
                className="bg-card rounded-xl p-6 border border-accent-blue/20 hover:border-accent-blue/50 transition-all duration-300"
              >
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold text-accent-blue mb-2">
                    {mission.multiplier}
                  </div>
                  <h3 className="text-lg font-bold uppercase tracking-wide mb-1">
                    {mission.name}
                  </h3>
                  <p className="text-sm text-muted">{mission.description}</p>
                </div>

                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Duração:</span>
                    <span className="font-semibold">{mission.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Banca inicial:</span>
                    <span className="font-semibold">R$ {mission.initialBankroll}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Meta:</span>
                    <span className="font-semibold text-accent-green">R$ {mission.targetBankroll}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Dificuldade:</span>
                    <Badge
                      variant={mission.difficulty === 'Extrema' ? 'red' : mission.difficulty === 'Agressiva' ? 'yellow' : 'blue'}
                      className="text-xs"
                    >
                      {mission.difficulty}
                    </Badge>
                  </div>
                </div>

                <CTAButton
                  onClick={() => handleStartMission(mission)}
                  variant="primary"
                  className="w-full"
                >
                  Iniciar Missão
                </CTAButton>
              </div>
            ))}
          </div>
        </div>

        {/* Aviso responsável */}
        <div className="mt-12 p-6 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
          <p className="text-sm text-center text-yellow-500">
            ⚠️ <strong>Jogue com responsabilidade.</strong> Resultados passados não garantem ganhos futuros.
            Estabeleça limites e nunca arrisque mais do que pode perder.
          </p>
        </div>

        {/* Modal de confirmação */}
        {showMissionModal && selectedMission && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setShowMissionModal(false)}
          >
            <div
              className="bg-card rounded-xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold uppercase tracking-wide mb-4">
                Iniciar {selectedMission.name}?
              </h2>
              <p className="text-muted mb-6">
                Você está prestes a iniciar uma missão de alavancagem {selectedMission.multiplier}.
                Certifique-se de ter R$ {selectedMission.initialBankroll} disponíveis.
              </p>
              <div className="flex gap-4">
                <CTAButton
                  onClick={() => setShowMissionModal(false)}
                  variant="secondary"
                  className="flex-1"
                >
                  Cancelar
                </CTAButton>
                <CTAButton
                  onClick={() => {
                    alert('Missão iniciada! (simulação)');
                    setShowMissionModal(false);
                  }}
                  variant="purple"
                  className="flex-1"
                >
                  Confirmar
                </CTAButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

