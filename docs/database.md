# Modelo inicial de dados

Use colecções separadas para entidades que crescem ou têm ciclos de vida próprios. Referencie por identificadores estudantes, matrículas, pagamentos, notas e presenças; só incorpore dados pequenos quando as consultas e regras de actualização o justificarem.

## Colecções candidatas

`users`, `roles`, `permissions`, `students`, `teachers`, `academicYears`, `courses`, `cohorts`, `subjects`, `classes`, `enrollments`, `teachingAssignments`, `assessments`, `grades`, `attendanceSessions`, `attendanceRecords`, `feePlans`, `charges`, `payments`, `debtAgreements`, `installments`, `graduationProcesses`, `teacherObservations`, `projects`, `events`, `followUpPlans`, `notifications`, `auditLogs` e `systemSettings`.

## Regras para detalhar antes de implementar

- Definir identificadores institucionais e índices únicos (por exemplo, número de estudante e utilizador).
- Definir relações e índices de consulta para ano lectivo, curso, ciclo, turma e estudante.
- Documentar regras de cálculo e estados antes de persistir notas, assiduidade ou saldos financeiros.
- Manter histórico/auditoria para alterações sensíveis; evitar eliminação definitiva de registos oficiais.
- Nunca guardar credenciais, documentos de estudantes ou dados financeiros em GitHub. Armazenar ficheiros em serviço privado e guardar apenas metadados e referências com controlo de acesso.

Este documento é uma proposta inicial, não um esquema MongoDB definitivo. Confirmar as regras institucionais e as consultas necessárias antes de criar modelos e migrações.
