import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import ChatInput from './ChatInput';
import TableResponse from './TableResponse';

export default function ChatWindow() {
  const { sessionId } = useParams();
  const [messages, setMessages] = useState([]);
  const bottom = useRef();

  useEffect(() => {
    fetch(`http://localhost:5000/api/session/${sessionId}`)
      .then(r => r.json())
      .then(data => setMessages(data.conversation || []));
  }, [sessionId]);

  useEffect(() => bottom.current?.scrollIntoView({ behavior:'smooth'}), [messages]);

  const send = async text => {
    const res = await fetch(`http://localhost:5000/api/chat/${sessionId}`, {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ question:text })
    });
    const reply = await res.json();
    setMessages(p=>[...p,{role:'user',text},reply]);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-auto p-4 text-white">
        {messages.map((m,i)=>(
          <div key={i} className={`mb-4 ${m.role==='assistant'?'text-left':'text-right'}`}>
            <div className="inline-block max-w-2xl p-3 rounded bg-gray-50 dark:bg-gray-800">
              <div>{m.text}</div>
              {m.table && <TableResponse table={m.table} />}
            </div>
          </div>
        ))}
        <div ref={bottom} />
      </div>
      <ChatInput onSend={send} />
    </div>
  );
}
