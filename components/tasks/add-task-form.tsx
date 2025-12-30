import React from 'react'
import { toast } from '@/lib/toast'
import type { Task } from '@/types/task'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
const AddTaskForm = ({ onClose, onTaskAdded }: { onClose: () => void; onTaskAdded: (task: Task) => void }) => {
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
    
    fetch('/api/tasks', {
      method: 'POST',
      body: JSON.stringify({
        title: title,
        description: description,
      }),
    })
    .then(response => response.json())
    .then((data: Task) => {
      toast.success('Tarefa adicionada com sucesso!');
      onTaskAdded(data);
      onClose();
    })
    .catch(error => {
      toast.error('Erro ao adicionar tarefa');
      console.error('Erro ao adicionar tarefa:', error);
    });
  }
  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/70 p-4' style={{ zIndex: 10000 }}>
      <Card className='max-w-md w-full' style={{ zIndex: 10001, maxHeight: '90vh', overflow: 'auto' }}>
        <CardHeader>
          <CardTitle>Adicionar Tarefa</CardTitle>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className='flex flex-col gap-2'>
            <Input type="text" name="title" placeholder="Título" required />
            <textarea 
              name="description" 
              placeholder="Descrição" 
              className='win95-input'
              rows={6}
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
              <Button type="submit">Adicionar</Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}

export default AddTaskForm