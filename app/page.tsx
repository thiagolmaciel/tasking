'use client';

import { useState } from 'react';
import type { Task } from '@/types/task';
import { Button } from '@/components/ui/button';
import { TaskForm } from '@/components/tasks/task-form';
import { TaskItem } from '@/components/tasks/task-item';
import { EmptyState } from '@/components/tasks/empty-state';
import { Pagination } from '@/components/tasks/pagination';
import DeleteTaskConfirm from '@/components/tasks/delete-task-confirm';
import TaskDetailModal from '@/components/tasks/task-detail-modal';
import { useTasks } from '@/hooks/use-tasks';
import { toast } from '@/lib/toast';

const TASKS_PER_PAGE = 7;

export default function Home() {
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const { tasks, addTask, updateTask, deleteTask, completeTask, updateTasks } = useTasks();

  const totalPages = Math.ceil(tasks.length / TASKS_PER_PAGE);
  const startIndex = (currentPage - 1) * TASKS_PER_PAGE;
  const endIndex = startIndex + TASKS_PER_PAGE;
  const currentTasks = tasks.slice(startIndex, endIndex);

  const handleDelete = (task: Task) => {
    setTaskToDelete(task);
  };

  const confirmDelete = () => {
    if (!taskToDelete) return;

    fetch(`/api/tasks/${taskToDelete.id}`, { method: 'DELETE' })
      .then(response => {
        if (response.ok) {
          deleteTask(taskToDelete.id);
          setTaskToDelete(null);
          toast.success('Tarefa excluída com sucesso!');

          const newTotalPages = Math.ceil((tasks.length - 1) / TASKS_PER_PAGE);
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

  const handleTaskAdded = (task: Task) => {
    addTask(task);
  };

  const handleTaskUpdated = (updatedTask: Task) => {
    updateTask(updatedTask);
  };

  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto">
        <div className='flex justify-between items-center mb-4'>
          <p>Aqui você pode gerir suas tarefas</p>
          <Button onClick={() => setIsAddTaskOpen(!isAddTaskOpen)}>Adicionar Tarefa</Button>
        </div>

        {isAddTaskOpen && (
          <TaskForm
            onClose={() => setIsAddTaskOpen(false)}
            onSuccess={handleTaskAdded}
          />
        )}

        {taskToEdit && (
          <TaskForm
            task={taskToEdit}
            onClose={() => setTaskToEdit(null)}
            onSuccess={handleTaskUpdated}
          />
        )}

        {taskToDelete && (
          <DeleteTaskConfirm
            taskTitle={taskToDelete.title}
            onClose={() => setTaskToDelete(null)}
            onConfirm={confirmDelete}
          />
        )}

        {selectedTask && (
          <TaskDetailModal
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
          />
        )}

        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <div className='flex flex-col gap-3'>
            {currentTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onComplete={completeTask}
                onEdit={setTaskToEdit}
                onDelete={handleDelete}
                onClick={setSelectedTask}
              />
            ))}
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
    </main>
  );
}
