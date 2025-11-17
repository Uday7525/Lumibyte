import React from 'react';

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <button className="p-2 border rounded"
      onClick={()=>setTheme(theme==='dark'?'light':'dark')}>
      {theme==='dark'?'Light':'Dark'}
    </button>
  );
}
