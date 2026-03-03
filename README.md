# Teste Técnico - Automação E2E

Projeto de automação de testes E2E utilizando Cypress e TypeScript.

## 🚀 Tecnologias

- **Cypress** - Framework de testes E2E
- **TypeScript** - Tipagem estática
- **Node.js** - Ambiente de execução

## 📦 Instalação

```bash
npm install
```

## 🧪 Executar Testes

### Modo Interativo
```bash
npm run cypress:open
```

### Modo Headless
```bash
npm test
```

### Navegadores Específicos
```bash
npm run test:chrome
npm run test:firefox
npm run test:edge
```

## 📁 Estrutura

```
├── cypress/
│   ├── e2e/           # Testes E2E
│   ├── fixtures/      # Dados de teste
│   └── support/       # Comandos customizados
├── cypress.config.ts  # Configuração do Cypress
└── tsconfig.json      # Configuração do TypeScript
```

## 📝 Autor

José Roberto
