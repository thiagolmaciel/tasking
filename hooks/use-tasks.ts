import { useState, useEffect } from 'react';
import type { Task } from '@/types/task';
import { sortTasks } from '@/lib/task-utils';
import { toast } from '@/lib/toast';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/tasks')
      .then(response => response.json())
      .then(data => {
        setTasks(sortTasks(data));
        setLoading(false);
      })
      .catch(error => {
        console.error('Erro ao carregar tarefas:', error);
        setLoading(false);
      });
  }, []);

  const updateTasks = (newTasks: Task[]) => {
    setTasks(sortTasks(newTasks));
  };

  const addTask = (task: Task) => {
    updateTasks([...tasks, task]);
  };

  const updateTask = (updatedTask: Task) => {
    updateTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const deleteTask = (taskId: string) => {
    updateTasks(tasks.filter(t => t.id !== taskId));
  };

  const completeTask = (task: Task) => {
    fetch(`/api/tasks/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: true }),
    })
      .then(response => {
        if (response.ok) {
          updateTask({ ...task, completed: true });
          toast.success('Tarefa completada com sucesso!');
        } else {
          toast.error('Erro ao completar tarefa');
        }
      })
      .catch(error => {
        toast.error('Erro ao completar tarefa');
        console.error('Erro ao completar tarefa:', error);
      });
  };

  return {
    tasks,
    loading,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    updateTasks,
  };
}

