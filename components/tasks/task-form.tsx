'use client';

import React from 'react';
import { toast } from '@/lib/toast';
import type { Task } from '@/types/task';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface TaskFormProps {
  task?: Task;
  onClose: () => void;
  onSuccess: (task: Task) => void;
}

export function TaskForm({ task, onClose, onSuccess }: TaskFormProps) {
  const isEdit = !!task;
  const url = isEdit ? `/api/tasks/${task.id}` : '/api/tasks';
  const method = isEdit ? 'PUT' : 'POST';
  const title = isEdit ? 'Editar Tarefa' : 'Adicionar Tarefa';
  const buttonText = isEdit ? 'Salvar' : 'Adicionar';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;

    if (!title) {
      toast.error('Título é obrigatório');
      return;
    }
    if (!description) {
      toast.error('Descrição é obrigatória');
      return;
    }

    const body = { title, description };

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
      .then(response => response.json())
      .then((data: Task) => {
        toast.success(isEdit ? 'Tarefa atualizada com sucesso!' : 'Tarefa adicionada com sucesso!');
        onSuccess(data);
        onClose();
      })
      .catch(error => {
        toast.error(isEdit ? 'Erro ao atualizar tarefa' : 'Erro ao adicionar tarefa');
        console.error(`Erro ao ${isEdit ? 'atualizar' : 'adicionar'} tarefa:`, error);
      });
  };

  const textareaStyle = {
    fontFamily: 'var(--font-vt323), monospace',
    fontSize: '1.125rem',
    padding: '8px',
    resize: 'vertical' as const,
    minHeight: '100px'
  };

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/70 p-4' style={{ zIndex: 10000 }}>
      <Card className='max-w-md w-full' style={{ zIndex: 10001, maxHeight: '90vh', overflow: 'auto' }}>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className='flex flex-col gap-2'>
            <Input 
              type="text" 
              name="title" 
              placeholder="Título" 
              required 
              defaultValue={task?.title} 
            />
            <textarea
              name="description"
              placeholder="Descrição"
              className='win95-input'
              rows={6}
              defaultValue={task?.description || ''}
              style={textareaStyle}
            />
            <div className='flex justify-end gap-2'>
              <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
              <Button type="submit">{buttonText}</Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}

