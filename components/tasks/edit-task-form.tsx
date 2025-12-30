import React from 'react'
import { toast } from '@/lib/toast'
import type { Task } from '@/types/task'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'

interface EditTaskFormProps {
  task: Task;
  onClose: () => void;
  onTaskUpdated: (task: Task) => void;
}

const EditTaskForm = ({ task, onClose, onTaskUpdated }: EditTaskFormProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    if(!title) {
      toast.error('Título é obrigatório');
      return;
    }
    const description = formData.get('description') as string;
    if(!description) {
      toast.error('Descrição é obrigatória');
      return;
    }
    
    fetch(`/api/tasks/${task.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: title,
        description: description,
      }),
    })
    .then(response => response.json())
    .then((data: Task) => {
      toast.success('Tarefa atualizada com sucesso!');
      onTaskUpdated(data);
      onClose();
    })
    .catch(error => {
      toast.error('Erro ao atualizar tarefa');
      console.error('Erro ao atualizar tarefa:', error);
    });
  }
  
  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/70 p-4' style={{ zIndex: 10000 }}>
      <Card className='max-w-md w-full' style={{ zIndex: 10001, maxHeight: '90vh', overflow: 'auto' }}>
        <CardHeader>
          <CardTitle>Editar Tarefa</CardTitle>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className='flex flex-col gap-2'>
            <Input type="text" name="title" placeholder="Título" required defaultValue={task.title} />
            <textarea 
              name="description" 
              placeholder="Descrição" 
              className='win95-input'
              rows={6}
              defaultValue={task.description || ''}
              style={{
                fontFamily: 'var(--font-vt323), monospace',
                fontSize: '1.125rem',
                padding: '8px',
                resize: 'vertical',
                minHeight: '100px'
              }}
            />
            <div className='flex justify-end gap-2'> 
              <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
              <Button type="submit">Salvar</Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}

export default EditTaskForm

