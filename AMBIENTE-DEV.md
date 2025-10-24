# 🎯 Guia Rápido - Ambiente de Desenvolvimento

## ✅ Configurações Realizadas

### 1. Arquivos Criados

#### `.env`
Arquivo com suas configurações locais (não versionado no Git):
```env
PORT=3000
HOSTNAME=localhost
NEXT_PUBLIC_APP_NAME=Padrinho Hub
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
NEXT_TELEMETRY_DISABLED=1
```

#### `.env.example`
Template com instruções para outros desenvolvedores.

#### `scripts/dev-server.js`
Script customizado que:
- ✅ Lê automaticamente as configurações do `.env`
- ✅ Exibe informações úteis ao iniciar
- ✅ Suporta modo debug
- ✅ Funciona em Windows, Linux e Mac

### 2. Scripts NPM Atualizados

```bash
# Servidor de desenvolvimento (LÊ .env automaticamente)
npm run dev

# Servidor simples (ignora .env)
npm run dev:simple

# Modo debug
npm run dev:debug

# Porta específica (4000)
npm run dev:port

# Limpar cache
npm run clean
```

### 3. Configurações do Next.js

O arquivo `next.config.ts` foi atualizado com:
- ✅ React Strict Mode
- ✅ Compressão habilitada
- ✅ Configuração de variáveis de ambiente
- ✅ Preparado para imagens remotas

## 🚀 Como Usar

### Primeira Vez

1. **Instale as dependências** (se ainda não instalou):
```bash
npm install
```

2. **Verifique o arquivo .env**:
```bash
cat .env
```

3. **Inicie o servidor**:
```bash
npm run dev
```

Você verá algo assim:
```
🚀 Iniciando servidor de desenvolvimento...
📍 Porta: 3000
🌐 Host: localhost
⚡ Usando Turbopack para compilação rápida
```

4. **Acesse no navegador**:
```
http://localhost:3000
```

### Mudando a Porta

Edite o arquivo `.env` e mude o valor de `PORT`:
```env
PORT=4000
```

Depois reinicie o servidor.

### Modo Debug

Para debugar com o Chrome DevTools:
```bash
npm run dev:debug
```

Depois acesse: `chrome://inspect`

## 📦 Novas Dependências

Foram instaladas:
- **cross-env**: Compatibilidade de variáveis de ambiente entre sistemas
- **rimraf**: Remoção de arquivos/pastas multiplataforma

## 🔍 Verificando se Está Funcionando

1. **Verifique os processos Node**:
```powershell
Get-Process node
```

2. **Teste a porta**:
```powershell
Test-NetConnection -ComputerName localhost -Port 3000
```

3. **Acesse no navegador**:
```
http://localhost:3000
```

## 🛠️ Troubleshooting

### "Porta já em uso"
```bash
# Mude a porta no .env
PORT=4000
```

### "Erro ao ler .env"
```bash
# Verifique se o arquivo existe
ls .env

# Se não existir, copie o exemplo
copy .env.example .env
```

### "Turbopack não funciona"
```bash
# Use o modo simples
npm run dev:simple
```

### "Mudanças no .env não funcionam"
```bash
# Limpe o cache e reinicie
npm run clean
npm run dev
```

## 🎨 Recursos Habilitados

- ⚡ **Turbopack**: Compilação ultra-rápida
- 🔥 **Hot Module Replacement**: Atualizações instantâneas
- 📦 **React 19**: Última versão com Server Components
- 🎯 **Next.js 15**: Framework mais recente
- 🔒 **TypeScript**: Tipagem estática
- 💅 **Tailwind CSS**: Estilização moderna

## 📚 Documentação Completa

Para mais detalhes, consulte:
- `SETUP.md` - Documentação completa de configuração
- `README.md` - Informações gerais do projeto
- [Next.js Docs](https://nextjs.org/docs)

## ✨ Dicas

1. Use `npm run dev` sempre que possível (lê o .env)
2. Mantenha o `.env` fora do Git (já configurado)
3. Use `npm run clean` se algo estranho acontecer
4. O Turbopack é MUITO mais rápido que Webpack
5. Variáveis `NEXT_PUBLIC_*` são visíveis no browser

---

**Pronto para começar? Execute:**
```bash
npm run dev
```

**E acesse:** http://localhost:3000

