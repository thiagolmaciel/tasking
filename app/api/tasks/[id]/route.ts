import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const body = await request.json();
    const { id } = await params;
    const { prisma } = await import("@/lib/prisma");
    const updatedTask = await prisma.task.update({
      where: { id },
      data: body
    });
    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error('Erro no PUT:', error);
    return NextResponse.json(
      { error: 'Erro ao atualizar tarefa', details: error instanceof Error ? error.message : 'Erro desconhecido' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { prisma } = await import("@/lib/prisma");
    await prisma.task.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Erro no DELETE:', error);
    return NextResponse.json(
      { error: 'Erro ao deletar tarefa', details: error instanceof Error ? error.message : 'Erro desconhecido' },
      { status: 500 }
    );
  }
}
