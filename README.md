# Sistema de Gestão Pedagógica

Uma base inicial em **Next.js + TypeScript**, pronta para importar na Vercel e personalizar. A tela inicial já traz um painel responsivo em português com visão geral, atividades recentes e próximos eventos. Os dados exibidos são exemplos estáticos, para você substituir conforme desenvolver o sistema.

## Abrir na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e entre com sua conta.
2. Escolha **Import Git Repository** e conecte o GitHub, se ainda não estiver conectado.
3. Selecione `CobbNha/SISTEMA-DE-GESTAO-PEDAGOGICA` e clique em **Deploy**. A Vercel detecta Next.js automaticamente; não é necessário configurar comando de build ou variáveis de ambiente neste início.

O repositório está privado. Caso não apareça na lista, autorize o acesso da Vercel a esse repositório nas configurações de integração do GitHub.

## Começar a desenvolver

Requisitos locais: Node.js 20.9 ou superior e npm.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A página principal está em `app/page.tsx` e os estilos globais em `app/globals.css`.

Antes de publicar alterações, você pode validar com:

```bash
npm run typecheck
npm run build
```

## Próximos passos sugeridos

- Definir os perfis de acesso (gestão, professores e secretaria).
- Escolher e configurar o banco de dados e a autenticação.
- Trocar os dados de demonstração por dados reais e criar as telas de turmas, estudantes e calendário.

Nenhuma integração de banco de dados ou autenticação está configurada ainda.