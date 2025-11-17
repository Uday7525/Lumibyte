import React,{useState} from 'react';

export default function ChatInput({ onSend }) {
  const [text,setText]=useState('');

  const submit=e=>{
    e.preventDefault();
    if(!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <form onSubmit={submit} className="flex gap-2 p-2">
      <input className="flex-1 p-2 border rounded dark:bg-gray-700 dark:text-white"
        value={text}
        onChange={e=>setText(e.target.value)}
        placeholder="Enter message..."
      />
      <button className="px-4 bg-blue-600 text-white rounded">Send</button>
    </form>
  );
}
