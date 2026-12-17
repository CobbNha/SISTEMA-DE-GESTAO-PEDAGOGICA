# Sistema de Gestão Pedagógica — ISPOTEC

Base inicial de uma plataforma institucional modular para o ISPOTEC, organizada como monorepo MERN:

- `client/`: interface React com Vite.
- `server/`: API Node.js + Express e ligação MongoDB com Mongoose.
- `docs/`: decisões iniciais de arquitetura, dados e desenvolvimento.

O painel inicial é uma estrutura visual; ainda não guarda dados, não tem autenticação e não deve ser usado com dados reais de estudantes.

## Importar a interface na Vercel

1. Abra [vercel.com/new](https://vercel.com/new) e escolha **Import Git Repository**.
2. Autorize a Vercel a aceder ao repositório privado, se solicitado.
3. Importe `CobbNha/SISTEMA-DE-GESTAO-PEDAGOGICA`.
4. Em **Root Directory**, escolha `client` e mantenha a deteção automática do Vite.
5. Clique em **Deploy**. Não são necessárias variáveis de ambiente para o painel inicial.

A Vercel publicará o frontend. A API Express e o MongoDB são componentes separados e precisam de hospedagem/configuração próprias antes de a interface usar dados reais. O frontend já pode ser ligado à API através de `VITE_API_URL`.

## Executar localmente

Requisitos: Node.js 20.19 ou superior e npm.

```bash
npm install
npm run dev:client
```

O frontend abre em [http://localhost:5173](http://localhost:5173). Para iniciar a API, copie `server/.env.example` para `server/.env`, configure uma URI MongoDB de desenvolvimento e, noutro terminal, execute:

```bash
npm run dev:server
```

A API ficará em [http://localhost:4000](http://localhost:4000); o endpoint de verificação é `/api/health`.

## Estrutura

```text
client/src/
  components/       componentes partilhados
  layouts/          estrutura institucional
  modules/          funcionalidades organizadas por domínio
  services/         comunicação com a API
server/src/
  config/           configuração e ligação à base de dados
  middleware/       middleware da API
  modules/          domínios institucionais
  routes/           rotas HTTP
docs/               arquitetura e decisões técnicas
```

## Desenvolvimento

```bash
npm run build
```

Consulte [docs/architecture.md](docs/architecture.md) e [docs/database.md](docs/database.md) antes de acrescentar módulos. Nunca coloque credenciais, chaves, dados reais de estudantes ou documentos financeiros no GitHub.
