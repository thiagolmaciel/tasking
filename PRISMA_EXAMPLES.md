# Guia de Uso do Prisma com PostgreSQL

Este documento contém exemplos práticos de como usar o Prisma Client para interagir com o banco de dados PostgreSQL no projeto Tasking.

## Importando o Prisma Client

Primeiro, importe o cliente Prisma que já está configurado:

```typescript
import { prisma } from '@/lib/prisma';
```

## Modelo de Dados

O modelo `Task` possui os seguintes campos:

- `id`: String (chave primária)
- `title`: String (obrigatório, máximo 255 caracteres)
- `description`: String (opcional)
- `completed`: Boolean (padrão: false)
- `createdAt`: DateTime (gerado automaticamente)

## Operações CRUD

### 1. Criar uma Tarefa (CREATE)

#### Criar uma tarefa simples:
```typescript
const novaTarefa = await prisma.task.create({
  data: {
    id: crypto.randomUUID(), // ou use outra forma de gerar ID
    title: "Completar documentação",
    description: "Escrever documentação completa para a API",
    completed: false,
  },
});
```

#### Criar uma tarefa sem descrição:
```typescript
const tarefaSimples = await prisma.task.create({
  data: {
    id: crypto.randomUUID(),
    title: "Revisar código",
  },
});
```

#### Criar múltiplas tarefas:
```typescript
const tarefas = await prisma.task.createMany({
  data: [
    {
      id: crypto.randomUUID(),
      title: "Tarefa 1",
      description: "Descrição da tarefa 1",
    },
    {
      id: crypto.randomUUID(),
      title: "Tarefa 2",
      description: "Descrição da tarefa 2",
    },
  ],
});
```

### 2. Ler Tarefas (READ)

#### Buscar todas as tarefas:
```typescript
const todasTarefas = await prisma.task.findMany();
```

#### Buscar tarefas com filtros:
```typescript
// Buscar apenas tarefas completadas
const tarefasCompletadas = await prisma.task.findMany({
  where: {
    completed: true,
  },
});

// Buscar apenas tarefas pendentes
const tarefasPendentes = await prisma.task.findMany({
  where: {
    completed: false,
  },
});
```

#### Buscar uma tarefa por ID:
```typescript
const tarefa = await prisma.task.findUnique({
  where: {
    id: "id-da-tarefa",
  },
});
```

#### Buscar tarefas com ordenação:
```typescript
// Ordenar por data de criação (mais recentes primeiro)
const tarefasOrdenadas = await prisma.task.findMany({
  orderBy: {
    createdAt: 'desc',
  },
});

// Ordenar por título (alfabética)
const tarefasPorTitulo = await prisma.task.findMany({
  orderBy: {
    title: 'asc',
  },
});
```

#### Buscar tarefas com paginação:
```typescript
// Buscar primeiras 10 tarefas
const primeiraPagina = await prisma.task.findMany({
  take: 10,
  skip: 0,
  orderBy: {
    createdAt: 'desc',
  },
});

// Buscar próxima página (tarefas 11-20)
const segundaPagina = await prisma.task.findMany({
  take: 10,
  skip: 10,
  orderBy: {
    createdAt: 'desc',
  },
});
```

#### Buscar tarefas com busca por texto:
```typescript
// Buscar tarefas que contenham "documentação" no título
const tarefasEncontradas = await prisma.task.findMany({
  where: {
    title: {
      contains: "documentação",
      mode: 'insensitive', // busca case-insensitive (se suportado)
    },
  },
});
```

#### Contar tarefas:
```typescript
// Contar todas as tarefas
const totalTarefas = await prisma.task.count();

// Contar tarefas completadas
const tarefasCompletadasCount = await prisma.task.count({
  where: {
    completed: true,
  },
});
```

### 3. Atualizar Tarefas (UPDATE)

#### Atualizar uma tarefa completa:
```typescript
const tarefaAtualizada = await prisma.task.update({
  where: {
    id: "id-da-tarefa",
  },
  data: {
    title: "Novo título",
    description: "Nova descrição",
    completed: true,
  },
});
```

#### Atualizar apenas alguns campos:
```typescript
// Marcar tarefa como completada
const tarefaCompletada = await prisma.task.update({
  where: {
    id: "id-da-tarefa",
  },
  data: {
    completed: true,
  },
});

// Atualizar apenas o título
const tarefaTituloAtualizado = await prisma.task.update({
  where: {
    id: "id-da-tarefa",
  },
  data: {
    title: "Título atualizado",
  },
});
```

#### Atualizar múltiplas tarefas:
```typescript
// Marcar todas as tarefas como completadas
const tarefasAtualizadas = await prisma.task.updateMany({
  where: {
    completed: false,
  },
  data: {
    completed: true,
  },
});
```

#### Atualizar ou criar (upsert):
```typescript
const tarefa = await prisma.task.upsert({
  where: {
    id: "id-da-tarefa",
  },
  update: {
    title: "Título atualizado",
    completed: true,
  },
  create: {
    id: "id-da-tarefa",
    title: "Nova tarefa",
    description: "Descrição da nova tarefa",
  },
});
```

### 4. Deletar Tarefas (DELETE)

#### Deletar uma tarefa:
```typescript
const tarefaDeletada = await prisma.task.delete({
  where: {
    id: "id-da-tarefa",
  },
});
```

#### Deletar múltiplas tarefas:
```typescript
// Deletar todas as tarefas completadas
const tarefasDeletadas = await prisma.task.deleteMany({
  where: {
    completed: true,
  },
});

// Deletar todas as tarefas
const todasDeletadas = await prisma.task.deleteMany({});
```

## Exemplos de Funções Úteis

### Função para criar uma tarefa:
```typescript
async function criarTarefa(titulo: string, descricao?: string) {
  const tarefa = await prisma.task.create({
    data: {
      id: crypto.randomUUID(),
      title: titulo,
      description: descricao,
      completed: false,
    },
  });
  return tarefa;
}

// Uso:
const novaTarefa = await criarTarefa("Minha tarefa", "Descrição opcional");
```

### Função para buscar tarefas pendentes:
```typescript
async function buscarTarefasPendentes() {
  return await prisma.task.findMany({
    where: {
      completed: false,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
```

### Função para marcar tarefa como completada:
```typescript
async function completarTarefa(id: string) {
  return await prisma.task.update({
    where: { id },
    data: { completed: true },
  });
}
```

### Função para buscar tarefas com paginação:
```typescript
async function buscarTarefasPaginadas(
  pagina: number = 1,
  itensPorPagina: number = 10
) {
  const skip = (pagina - 1) * itensPorPagina;
  
  const [tarefas, total] = await Promise.all([
    prisma.task.findMany({
      take: itensPorPagina,
      skip: skip,
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.task.count(),
  ]);

  return {
    tarefas,
    total,
    pagina,
    totalPaginas: Math.ceil(total / itensPorPagina),
  };
}

// Uso:
const resultado = await buscarTarefasPaginadas(1, 10);
console.log(resultado.tarefas); // Array de tarefas
console.log(resultado.total); // Total de tarefas
console.log(resultado.totalPaginas); // Total de páginas
```

### Função para buscar estatísticas:
```typescript
async function obterEstatisticas() {
  const [total, completadas, pendentes] = await Promise.all([
    prisma.task.count(),
    prisma.task.count({ where: { completed: true } }),
    prisma.task.count({ where: { completed: false } }),
  ]);

  return {
    total,
    completadas,
    pendentes,
    percentualCompletado: total > 0 ? (completadas / total) * 100 : 0,
  };
}

// Uso:
const stats = await obterEstatisticas();
console.log(`Total: ${stats.total}`);
console.log(`Completadas: ${stats.completadas}`);
console.log(`Pendentes: ${stats.pendentes}`);
console.log(`Percentual: ${stats.percentualCompletado.toFixed(2)}%`);
```

### Função para buscar tarefas criadas em um período:
```typescript
async function buscarTarefasPorPeriodo(
  dataInicio: Date,
  dataFim: Date
) {
  return await prisma.task.findMany({
    where: {
      createdAt: {
        gte: dataInicio, // maior ou igual
        lte: dataFim,    // menor ou igual
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

// Uso:
const hoje = new Date();
const semanaPassada = new Date(hoje.getTime() - 7 * 24 * 60 * 60 * 1000);
const tarefasSemana = await buscarTarefasPorPeriodo(semanaPassada, hoje);
```

## Tratamento de Erros

Sempre trate erros ao usar o Prisma:

```typescript
async function buscarTarefaPorId(id: string) {
  try {
    const tarefa = await prisma.task.findUnique({
      where: { id },
    });
    
    if (!tarefa) {
      throw new Error('Tarefa não encontrada');
    }
    
    return tarefa;
  } catch (error) {
    console.error('Erro ao buscar tarefa:', error);
    throw error;
  }
}
```

## Transações

Para operações que precisam ser atômicas (todas ou nenhuma):

```typescript
async function criarTarefasEmLote(tarefas: Array<{ title: string; description?: string }>) {
  return await prisma.$transaction(
    tarefas.map((tarefa) =>
      prisma.task.create({
        data: {
          id: crypto.randomUUID(),
          title: tarefa.title,
          description: tarefa.description,
        },
      })
    )
  );
}
```

## Exemplo Completo: API Route

Aqui está um exemplo completo de como usar o Prisma em uma API route do Next.js:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/tasks - Buscar todas as tarefas
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const completed = searchParams.get('completed');
    
    const where = completed !== null 
      ? { completed: completed === 'true' }
      : {};
    
    const tarefas = await prisma.task.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });
    
    return NextResponse.json(tarefas);
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao buscar tarefas' },
      { status: 500 }
    );
  }
}

// POST /api/tasks - Criar nova tarefa
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const novaTarefa = await prisma.task.create({
      data: {
        id: crypto.randomUUID(),
        title: body.title,
        description: body.description,
        completed: false,
      },
    });
    
    return NextResponse.json(novaTarefa, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao criar tarefa' },
      { status: 500 }
    );
  }
}
```

## Dicas Importantes

1. **Sempre feche a conexão em aplicações de longa duração**: O Prisma gerencia conexões automaticamente, mas em scripts você pode usar `await prisma.$disconnect()`.

2. **Use índices**: O schema já tem índices em `completed` e `createdAt` para melhor performance.

3. **Validação**: Sempre valide os dados antes de inserir no banco.

4. **Type Safety**: O Prisma gera tipos TypeScript automaticamente. Use-os para type safety:
   ```typescript
   import type { Task } from '@/app/generated/prisma/client';
   ```

5. **Logs**: Em desenvolvimento, o Prisma está configurado para logar queries. Isso ajuda a debugar.

## Recursos Adicionais

- [Documentação oficial do Prisma](https://www.prisma.io/docs)
- [Prisma Client API Reference](https://www.prisma.io/docs/reference/api-reference/prisma-client-reference)

