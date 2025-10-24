#!/usr/bin/env node

/**
 * Script para iniciar o servidor de desenvolvimento com configurações do .env
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// Carregar variáveis do .env
function loadEnv() {
  const envPath = path.join(process.cwd(), '.env');
  
  if (!fs.existsSync(envPath)) {
    console.log('⚠️  Arquivo .env não encontrado. Usando configurações padrão.');
    return {
      PORT: '3000',
      HOSTNAME: 'localhost'
    };
  }

  const envFile = fs.readFileSync(envPath, 'utf8');
  const env = {};
  
  envFile.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    
    const [key, ...valueParts] = trimmed.split('=');
    if (key && valueParts.length > 0) {
      env[key.trim()] = valueParts.join('=').trim();
    }
  });

  return env;
}

// Carregar configurações
const env = loadEnv();
const port = process.env.PORT || env.PORT || '3000';
const hostname = process.env.HOSTNAME || env.HOSTNAME || 'localhost';

console.log('🚀 Iniciando servidor de desenvolvimento...');
console.log(`📍 Porta: ${port}`);
console.log(`🌐 Host: ${hostname}`);
console.log('⚡ Usando Turbopack para compilação rápida\n');

// Construir comando
const args = ['dev', '--turbopack', '-p', port, '-H', hostname];

// Adicionar flag de debug se solicitado
if (process.argv.includes('--debug')) {
  process.env.NODE_OPTIONS = '--inspect';
  console.log('🐛 Modo debug habilitado\n');
}

// Iniciar Next.js
const next = spawn('next', args, {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, ...env }
});

next.on('error', (error) => {
  console.error('❌ Erro ao iniciar o servidor:', error);
  process.exit(1);
});

next.on('close', (code) => {
  if (code !== 0) {
    console.log(`\n⚠️  Servidor encerrado com código ${code}`);
  }
  process.exit(code);
});

// Capturar Ctrl+C
process.on('SIGINT', () => {
  console.log('\n👋 Encerrando servidor...');
  next.kill('SIGINT');
});

