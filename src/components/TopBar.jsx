"" 
import React from 'react';

export default function TopBar({ theme, setTheme }){
  return (
    <header className="flex items-center justify-between p-3 border-b bg-white dark:bg-gray-800">
      <div className="font-semibold">Chat Mock</div>
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={theme==='dark'} onChange={e=>setTheme(e.target.checked? 'dark':'light')} />
          Dark
        </label>
      </div>
    </header>
  );
}
