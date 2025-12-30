# Tasking

Projeto simples para trabalhar com APIs básicas e banco de dados PostgreSQL.

## Sobre

Aplicação de gerenciamento de tarefas construída com Next.js, Prisma e PostgreSQL. Interface retro estilo Windows 95.

## Configuração do Banco de Dados

### 1. Criar o banco de dados PostgreSQL

```bash
# Conecte-se ao PostgreSQL
psql -U seu_usuario

# Crie o banco de dados
CREATE DATABASE tasking;
```

### 2. Executar o script SQL

```bash
# Execute o arquivo database.sql
psql -U seu_usuario -d tasking -f database.sql
```

Ou execute diretamente no psql:

```sql
\i database.sql
```

### 3. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/tasking"
```

## Instalação

```bash
npm install
```

## Executar o projeto

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Tecnologias

- Next.js
- React
- Prisma ORM
- PostgreSQL
- TypeScript
- Tailwind CSS
