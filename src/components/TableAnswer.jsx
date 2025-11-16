"" 
import React from 'react';

export default function TableAnswer({ response }){
  if(!response) return null;
  const { title, description, table } = response;
  return (
    <div className="p-3 bg-white dark:bg-gray-700 rounded shadow-sm">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-500 mb-2">{description}</div>
      {table && (
        <div className="overflow-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr>
                {table.columns.map((c,i)=> <th key={i} className="border px-2 py-1 text-left">{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r,ri)=> (
                <tr key={ri} className="hover:bg-gray-100 dark:hover:bg-gray-600">
                  {r.map((cell,ci)=> <td key={ci} className="border px-2 py-1">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
