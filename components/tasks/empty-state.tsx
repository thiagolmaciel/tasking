'use client';

import { FaSmile } from 'react-icons/fa';

export function EmptyState() {
  return (
    <div className='flex flex-col items-center justify-center py-16 gap-4'>
      <FaSmile className='text-6xl' style={{ color: 'hsl(var(--foreground))' }} />
      <p className='text-xl' style={{ fontFamily: 'var(--font-vt323), monospace' }}>Crie sua tarefa!</p>
    </div>
  );
}

