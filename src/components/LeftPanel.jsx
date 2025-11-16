"" 
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function LeftPanel({ collapsed, sessions, onNewChat, onToggle }){
  const loc = useLocation();
  return (
    <aside className={`transition-all duration-200 ${collapsed? 'w-16': 'w-64'} bg-white dark:bg-gray-800 border-r`}>
      <div className="p-3 flex items-center justify-between">
        <div className="font-bold">{collapsed ? 'C' : 'Chats'}</div>
        <button onClick={onToggle} className="text-sm">{collapsed? '>' : '<'}</button>
      </div>

      <div className="p-3">
        <button onClick={onNewChat} className="w-full py-2 rounded bg-blue-500 text-white">New Chat</button>
      </div>

      <nav className="p-3 overflow-auto">
        {sessions.map(s => (
          <Link key={s.id} to={`/session/${s.id}`} className={`block p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${loc.pathname.includes(s.id)?'bg-gray-200 dark:bg-gray-700':''}`}>
            {collapsed ? s.id.slice(0,4) : s.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
