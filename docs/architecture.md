# Arquitectura inicial

## Aplicação

O repositório é um monorepo com uma aplicação React (Vite) em `client/` e uma API Express em `server/`. A interface pode ser publicada na Vercel escolhendo `client` como **Root Directory**. A API Express persistente deve ser publicada separadamente; configure `VITE_API_URL` no frontend e `CLIENT_URL` no servidor para os domínios de produção.

O backend usa MongoDB através do Mongoose. Os módulos partilham a mesma base de dados institucional, mas cada domínio deve manter rotas, serviços, modelos e validações organizados. A API inicial apenas tem uma rota de saúde; não há ainda autenticação, autorização nem operações de negócio.

## Domínios previstos

1. Cadastros: anos lectivos, cursos, ciclos, disciplinas, turmas, estudantes e docentes.
2. Gestão académica: matrículas, avaliações, notas, presenças, situação e histórico.
3. Gestão financeira: propinas, taxas, cobranças, pagamentos, dívidas, acordos e recibos.
4. Coordenação pedagógica: acompanhamento docente, projectos, eventos e graduação.
5. Gestão transversal: painéis, relatórios, alertas, utilizadores, permissões e auditoria.

## Perfis e segurança

Perfis previstos: Super Administrador, Direcção Geral, Coordenação Pedagógica, Registo Académico, Sector Financeiro, Docente e, posteriormente, Estudante. A matriz exacta de permissões deverá ser acordada antes da implementação.

O backend deve autenticar cada pedido e autorizar cada operação por perfil e acção. Não confiar em controlos de interface. Registar alterações importantes em auditoria, validar os dados de entrada e proteger segredos em variáveis de ambiente. Esta base ainda não implementa estes controlos e não deve receber dados reais.

## Fases de implementação

1. Fundação: autenticação, perfis, anos lectivos, cursos, ciclos, disciplinas, turmas, estudantes e docentes.
2. Académico: matrículas, avaliações, notas e assiduidade.
3. Financeiro: cobranças, pagamentos, recibos, dívidas e acordos.
4. Coordenação: acompanhamento, projectos, eventos e graduação.
5. Relatórios: indicadores, exportações, alertas e auditoria.
6. Portal do estudante: acesso limitado à informação individual.
