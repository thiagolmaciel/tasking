'use client';

import React from 'react'
import { createPortal } from 'react-dom'
import type { Task } from '@/types/task'

interface TaskDetailModalProps {
  task: Task;
  onClose: () => void;
}

const TaskDetailModal = ({ task, onClose }: TaskDetailModalProps) => {
  const modalContent = (
    <>
      <div className='fixed inset-0 bg-black/70 p-4' onClick={onClose} style={{ zIndex: 10000 }}></div>
      <div className="win95-alert-window" style={{ 
        maxWidth: '700px', 
        maxHeight: '90vh',
        overflow: 'auto',
        zIndex: 10001 
      }} onClick={(e) => e.stopPropagation()}>
        <div className="win95-alert-titlebar">
          <span className="win95-alert-title">{task.title}</span>
          <button className="win95-alert-close" onClick={onClose}>✕</button>
        </div>
        <div className="win95-alert-body" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '16px' }}>
          <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 sm:gap-6'>
            <div className='flex-1'>
              <p style={{ fontWeight: 'bold', marginBottom: '12px', fontFamily: 'var(--font-vt323), monospace', fontSize: '1.25rem' }}>Data de criação:</p>
              <p style={{ margin: 0, fontFamily: 'var(--font-vt323), monospace', fontSize: '1.125rem' }}>
                {new Date(task.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}
              </p>
            </div>
            <div className='flex-1'>
              <p style={{ fontWeight: 'bold', marginBottom: '12px', fontFamily: 'var(--font-vt323), monospace', fontSize: '1.25rem' }}>Status:</p>
              <p style={{ margin: 0, fontFamily: 'var(--font-vt323), monospace', fontSize: '1.125rem' }}>
                {task.completed ? 'Finalizado' : 'Pendente'}
              </p>
            </div>
          </div>
          <div>
            <p style={{ fontWeight: 'bold', marginBottom: '12px', fontFamily: 'var(--font-vt323), monospace', fontSize: '1.25rem' }}>Descrição:</p>
            <p style={{ 
              fontFamily: 'var(--font-vt323), monospace',
              margin: 0,
              padding: 0,
              fontSize: '1.125rem',
              lineHeight: '1.6',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word'
            }}>{task.description || 'Sem descrição'}</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
            <button 
              className="terminal-button" 
              type="button" 
              onClick={onClose}
              style={{ padding: '6px 16px', fontSize: '1.125rem' }}
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </>
  );

  if (typeof window !== 'undefined') {
    return createPortal(modalContent, document.body);
  }
  return null;
}

export default TaskDetailModal

