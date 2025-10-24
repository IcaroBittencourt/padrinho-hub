# 🚀 Configuração do Ambiente de Desenvolvimento

## Variáveis de Ambiente

Este projeto usa variáveis de ambiente para configuração. Siga as instruções abaixo:

### 1. Copiar o arquivo de exemplo
```bash
cp .env.example .env
```

### 2. Variáveis Disponíveis

| Variável | Descrição | Padrão |
|----------|-----------|---------|
| `PORT` | Porta do servidor de desenvolvimento | `3000` |
| `HOSTNAME` | Host do servidor | `localhost` |
| `NEXT_PUBLIC_APP_NAME` | Nome da aplicação (visível no browser) | `Padrinho Hub` |
| `NEXT_PUBLIC_APP_URL` | URL base da aplicação | `http://localhost:3000` |
| `NODE_ENV` | Ambiente de execução | `development` |
| `NEXT_TELEMETRY_DISABLED` | Desabilitar telemetria do Next.js | `1` |

> **Nota:** Variáveis com prefixo `NEXT_PUBLIC_*` são expostas no browser e podem ser acessadas no código do cliente.

## Scripts Disponíveis

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento com configurações do .env (recomendado)
npm run dev

# Iniciar sem ler o .env (usa padrões do Next.js)
npm run dev:simple

# Iniciar em modo debug (com inspector do Node.js)
npm run dev:debug

# Iniciar em uma porta específica (ignora .env)
npm run dev:port
```

> **Nota:** O script `npm run dev` agora lê automaticamente as configurações do arquivo `.env`, incluindo PORT e HOSTNAME!

### Produção

```bash
# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

### Manutenção

```bash
# Executar linter
npm run lint

# Limpar cache e arquivos temporários
npm run clean
```

## Personalizando a Porta

Você pode alterar a porta de várias formas:

### Opção 1: Editar o arquivo .env
```env
PORT=4000
```

### Opção 2: Variável de ambiente temporária
```bash
# Windows PowerShell
$env:PORT=4000; npm run dev

# Linux/Mac
PORT=4000 npm run dev
```

## Recursos do Next.js 15

Este projeto usa **Next.js 15** com os seguintes recursos habilitados:

### Turbopack
- ⚡ Compilação até 700x mais rápida que Webpack
- 🔥 Hot Module Replacement (HMR) extremamente rápido
- 📦 Já habilitado por padrão no script `npm run dev`

### React 19
- Server Components
- Server Actions
- Melhorias de performance
- Novos hooks e funcionalidades

## Estrutura de Configuração

### `next.config.ts`
Configurações principais do Next.js:
- ✅ React Strict Mode habilitado
- ✅ Compressão habilitada
- ✅ Variáveis de ambiente públicas configuradas
- ✅ Configuração de imagens remotas

### `.gitignore`
Arquivos ignorados pelo Git:
- ✅ Arquivos `.env` (segurança)
- ✅ `node_modules/`
- ✅ `.next/` (build)
- ✅ Logs e arquivos temporários

## Acessando Variáveis de Ambiente no Código

### No Servidor (Server Components, API Routes)
```typescript
// Todas as variáveis estão disponíveis
const apiKey = process.env.API_KEY;
const appName = process.env.NEXT_PUBLIC_APP_NAME;
```

### No Cliente (Client Components)
```typescript
// Apenas variáveis com prefixo NEXT_PUBLIC_*
const appName = process.env.NEXT_PUBLIC_APP_NAME;
const appUrl = process.env.NEXT_PUBLIC_APP_URL;
```

## Troubleshooting

### Porta já em uso
Se a porta 3000 estiver ocupada:
1. Altere a variável `PORT` no arquivo `.env`
2. Ou execute: `$env:PORT=4000; npm run dev`

### Mudanças no .env não refletem
1. Pare o servidor (`Ctrl+C`)
2. Execute: `npm run clean`
3. Inicie novamente: `npm run dev`

### Turbopack com problemas
Se encontrar problemas com Turbopack, use o webpack clássico:
```bash
next dev
```

## Dicas de Performance

1. **Use Turbopack**: Já habilitado por padrão
2. **Limpe o cache**: Execute `npm run clean` periodicamente
3. **React Strict Mode**: Ajuda a encontrar bugs em desenvolvimento
4. **Telemetria desabilitada**: Melhora ligeiramente a performance

## Links Úteis

- [Documentação Next.js 15](https://nextjs.org/docs)
- [Turbopack](https://turbo.build/pack)
- [React 19](https://react.dev/blog/2024/12/05/react-19)
- [Variáveis de Ambiente no Next.js](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)

