import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import ThemeToggle from './components/ThemeToggle';

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    const html = document.documentElement;
    theme === 'dark' ? html.classList.add('dark') : html.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="h-screen flex">
      <Sidebar />
      <div className="flex-1 p-4">
        <div className="flex justify-end mb-2">
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
        <Routes>
          <Route path="/" element={<div className="text-center mt-20">Start a new chat.</div>} />
          <Route path="/chat/:sessionId" element={<ChatWindow />} />
        </Routes>
      </div>
    </div>
  );
}
