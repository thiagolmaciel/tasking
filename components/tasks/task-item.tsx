'use client';

import type { Task } from '@/types/task';
import { FaEdit, FaTrash, FaCheck } from 'react-icons/fa';

interface TaskItemProps {
  task: Task;
  onComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onClick: (task: Task) => void;
}

export function TaskItem({ task, onComplete, onEdit, onDelete, onClick }: TaskItemProps) {
  return (
    <div key={task.id} className='terminal-block' onClick={() => onClick(task)}>
      <div className='terminal-header'>
        <div className='terminal-title-section'>
          <span className='terminal-title'>{task.title}</span>
          <span className='terminal-date'>
            {new Date(task.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}
          </span>
        </div>
        <div className='terminal-header-right'>
          {task.completed ? (
            <span className='terminal-completed'>finalizado</span>
          ) : (
            <button 
              className='terminal-button terminal-complete-btn' 
              type='button' 
              onClick={(e) => { e.stopPropagation(); onComplete(task); }}
            >
              <FaCheck />
            </button>
          )}
          <div className='terminal-actions' onClick={(e) => e.stopPropagation()}>
            <button className='terminal-button' type='button' onClick={() => onEdit(task)}>
              <FaEdit />
            </button>
            <button className='terminal-button' type='button' onClick={() => onDelete(task)}>
              <FaTrash />
            </button>
          </div>
        </div>
      </div>
      <div className='terminal-body'>
        <pre className='terminal-text'>{task.description || 'No description'}</pre>
      </div>
    </div>
  );
}

