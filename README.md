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
    - O backend utilizará clean architecture, ddd, e clean code. Utilizará também fastify, drizzleorm, zod