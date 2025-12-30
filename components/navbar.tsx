'use client';

import { FaCrown } from 'react-icons/fa';

export function Navbar() {
  return (
    <nav 
      className="border-b backdrop-blur"
      style={{ backgroundColor: '#000080' }}
    >
      <div className="container flex h-14 max-w-5xl mx-auto items-center justify-between px-8">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-white">TASKING</h1>
          <FaCrown className="h-4 w-4 text-white" />
        </div>
      </div>
    </nav>
  );
}

