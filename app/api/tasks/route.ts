import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { prisma } = await import("@/lib/prisma");
    const tasks = await prisma.task.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(tasks);
  } catch (error) {
    console.error('Erro no GET:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor', details: error instanceof Error ? error.message : 'Erro desconhecido' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { prisma } = await import("@/lib/prisma");
    const body = await request.json();

    const createdTask = await prisma.task.create({
      data: {
        id: crypto.randomUUID(),
        title: body.title,
        description: body.description || null,
        completed: false,
      },
    });
    
    return NextResponse.json(createdTask, { status: 201 });
  } catch (error) {
    console.error('Erro no POST:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao criar tarefa',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}  
