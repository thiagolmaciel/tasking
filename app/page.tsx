'use client';
import { useEffect, useState } from 'react';
import type { Task } from '@/types/task';
import { Button } from '@/components/ui/button';
import AddTaskForm from '@/components/tasks/add-task-form';
import EditTaskForm from '@/components/tasks/edit-task-form';
import { Navbar } from '@/components/navbar';
import { FaEdit, FaTrash, FaCheck, FaSmile } from 'react-icons/fa';
import DeleteTaskConfirm from '@/components/tasks/delete-task-confirm';
import TaskDetailModal from '@/components/tasks/task-detail-modal';
import { toast } from '@/lib/toast';
export default function Home() {  
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const tasksPerPage = 7;
  
  useEffect(() => {
    fetch('/api/tasks')
      .then(response => response.json())
      .then(data => {
        // Ordenar: não completadas primeiro, depois completadas (ambas por data decrescente)
        const sorted = [...data].sort((a, b) => {
          // Se uma está completada e a outra não, a não completada vem primeiro
          if (a.completed && !b.completed) return 1;
          if (!a.completed && b.completed) return -1;
          // Se ambas têm o mesmo status, ordenar por data decrescente
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        setTasks(sorted);
      });
  }, []);

  const totalPages = Math.ceil(tasks.length / tasksPerPage);
  const startIndex = (currentPage - 1) * tasksPerPage;
  const endIndex = startIndex + tasksPerPage;
  const currentTasks = tasks.slice(startIndex, endIndex);

  const handleDelete = (task: Task) => {
    setTaskToDelete(task);
  };

  const confirmDelete = () => {
    if (!taskToDelete) return;
    
    fetch(`/api/tasks/${taskToDelete.id}`, {
      method: 'DELETE',
    })
    .then(response => {
      if (response.ok) {
        const newTasks = tasks.filter(t => t.id !== taskToDelete.id);
        // Reordenar após deletar
        const sorted = newTasks.sort((a, b) => {
          if (a.completed && !b.completed) return 1;
          if (!a.completed && b.completed) return -1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        setTasks(sorted);
        setTaskToDelete(null);
        toast.success('Tarefa excluída com sucesso!');
        
        // Ajustar página se necessário
        const newTotalPages = Math.ceil(sorted.length / tasksPerPage);
        if (currentPage > newTotalPages && newTotalPages > 0) {
          setCurrentPage(newTotalPages);
        }
      } else {
        toast.error('Erro ao excluir tarefa');
      }
    })
    .catch(error => {
      toast.error('Erro ao excluir tarefa');
      console.error('Erro ao deletar tarefa:', error);
    });
  };

  const handleEdit = (task: Task) => {
    setTaskToEdit(task);
  };

  const handleComplete = (task: Task) => {
    fetch(`/api/tasks/${task.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        completed: true,
      }),
    })
    .then(response => {
      if (response.ok) {
        // Atualizar o estado local e reordenar
        const updatedTasks = tasks.map(t => 
          t.id === task.id ? { ...t, completed: true } : t
        );
        // Reordenar: não completadas primeiro, depois completadas
        const sorted = updatedTasks.sort((a, b) => {
          if (a.completed && !b.completed) return 1;
          if (!a.completed && b.completed) return -1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        setTasks(sorted);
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

  return (
    <>
      <Navbar />
      <main className="min-h-screen p-8 max-w-5xl mx-auto">
        <div className='flex justify-between items-center mb-4'>
          <p>Aqui você pode gerir suas tarefas</p>
          <Button onClick={() => setIsAddTaskOpen(!isAddTaskOpen)}>Adicionar Tarefa</Button>
        </div>
      {isAddTaskOpen ? <AddTaskForm onClose={() => setIsAddTaskOpen(false)} onTaskAdded={(task) => {
        const newTasks = [...tasks, task];
        // Reordenar após adicionar nova tarefa
        const sorted = newTasks.sort((a, b) => {
          if (a.completed && !b.completed) return 1;
          if (!a.completed && b.completed) return -1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        setTasks(sorted);
      }} /> : null}
      {taskToEdit ? <EditTaskForm task={taskToEdit} onClose={() => setTaskToEdit(null)} onTaskUpdated={(updatedTask) => {
        const newTasks = tasks.map(t => t.id === updatedTask.id ? updatedTask : t);
        // Reordenar após editar tarefa
        const sorted = newTasks.sort((a, b) => {
          if (a.completed && !b.completed) return 1;
          if (!a.completed && b.completed) return -1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        setTasks(sorted);
      }} /> : null}
      {taskToDelete ? <DeleteTaskConfirm taskTitle={taskToDelete.title} onClose={() => setTaskToDelete(null)} onConfirm={confirmDelete} /> : null}
      {selectedTask ? <TaskDetailModal task={selectedTask} onClose={() => setSelectedTask(null)} /> : null}
 
        {tasks.length === 0 ? (
          <div className='flex flex-col items-center justify-center py-16 gap-4'>
            <FaSmile className='text-6xl' style={{ color: 'hsl(var(--foreground))' }} />
            <p className='text-xl' style={{ fontFamily: 'var(--font-vt323), monospace' }}>Crie sua tarefa!</p>
          </div>
        ) : (
          <div className='flex flex-col gap-3'>
            {currentTasks.map((task) => (
             <div key={task.id} className='terminal-block' onClick={() => setSelectedTask(task)}>
              <div className='terminal-header'>
                <div className='terminal-title-section'>
                  <span className='terminal-title'>{task.title}</span>
                  <span className='terminal-date'>{new Date(task.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</span>
                </div>
                <div className='terminal-header-right'>
                  {task.completed ? (
                    <span className='terminal-completed'>finalizado</span>
                  ) : (
                    <button className='terminal-button terminal-complete-btn' type='button' onClick={(e) => { e.stopPropagation(); handleComplete(task); }}><FaCheck /></button>
                  )}
                  <div className='terminal-actions' onClick={(e) => e.stopPropagation()}>
                    <button className='terminal-button' type='button' onClick={() => handleEdit(task)}><FaEdit /></button>
                    <button className='terminal-button' type='button' onClick={() => handleDelete(task)}><FaTrash /></button>
                  </div>
                </div>
              </div>
              <div className='terminal-body'>
                <pre className='terminal-text'>{task.description || 'No description'}</pre>
              </div>
             </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className='flex justify-center items-center gap-2 mt-6'>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`terminal-button ${currentPage === page ? 'terminal-button-active' : ''}`}
                type='button'
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
