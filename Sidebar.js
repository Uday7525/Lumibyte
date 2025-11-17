import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/sessions')
      .then(r => r.json())
      .then(setSessions)
      .catch(()=>{});
  }, []);

  const newChat = async () => {
    const res = await fetch('http://localhost:5000/api/new-chat');
    const data = await res.json();
    navigate(`/chat/${data.id}`);
  };

  return (
    <div className="w-72 dark:bg-gray-800 p-4 overflow-auto text-white h-full">
      <div className="flex justify-between mb-4 items-center dark:bg-gray-800 text-white p-2 rounded">
        <h2 className="font-bold">Sessions</h2>
        <button className="px-2 py-1 bg-blue-500 text-white rounded" onClick={newChat}>New</button>
      </div>
      <ul>
        {sessions.map(s => (
          <li key={s.id} className="mb-2">
            <Link className="block p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-white-300" to={`/chat/${s.id}`}>
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
