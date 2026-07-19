# RF (Requisitos funcionais)

    - Deve ser possivel o usuário se cadastrar
    - Deve ser possível o usuário se autenticar
    - Deve ser possível o usuário criar um treino
    - Deve ser possível o usuário editar um treino
    - Deve ser possível o usuário deletar um treino
    - Deve ser possível o usuário listar todos os treinos criados

# RN (Regras de Negócio)

    - Não deverá haver emails duplicados. Cada usuário deverá ter seu próprio email
    - O usuário deve poder se autenticar somente a uma conta já existente, inserindo seu email e senha
    - O usuário poderá colocar os exercícios que desejar em um treino específico criado
    - Cada treino criado deverá ter um título único e obrigatório, descrição opcional e recorrência obrigatória
    - O usuário poderá alterar o nome de um treino ja existente, alterar os exercícios desse treino, sua descrição ou ocorrência

# RNF (Requesitos não funcionais)

    - O frontend utilizará nextjs e shadcn ui, junto com vitest para testes automatizados
    - O backend utilizará clean architecture, ddd, e clean code. Utilizará também fastify, prisma, zod

# API

A API MVP está em `apps/api`, usando Fastify, Prisma, Zod e SQLite. A separação é mantida entre domínio, casos de uso, repositórios e camada HTTP, sem introduzir abstrações além do necessário.

## Executar

```bash
cp apps/api/.env.example apps/api/.env
pnpm --filter api prisma:generate
pnpm --filter api prisma:migrate
pnpm --filter api dev
```

O servidor inicia em `http://localhost:3333`. Para produção, defina um `JWT_SECRET` seguro no `.env`.

## Rotas

| Método | Rota | Autenticação | Finalidade |
| --- | --- | --- | --- |
| `POST` | `/users` | Não | Cria uma conta (`name`, `email`, `password`) |
| `POST` | `/sessions` | Não | Autentica e retorna um JWT (`email`, `password`) |
| `GET` | `/workouts` | Bearer JWT | Lista os treinos do usuário |
| `POST` | `/workouts` | Bearer JWT | Cria um treino (`title`, `description?`, `recurrence`, `exercises`) |
| `PUT` | `/workouts/:workoutId` | Bearer JWT | Altera um ou mais campos do treino |
| `DELETE` | `/workouts/:workoutId` | Bearer JWT | Remove um treino |

Os títulos de treino são únicos por usuário. Cada treino pertence ao usuário autenticado, incluindo nas operações de consulta, alteração e remoção.
