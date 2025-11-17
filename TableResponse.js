import React from 'react';

export default function TableResponse({ table }) {
  if(!table) return null;
  return (
    <table className="min-w-full mt-2 border text-white">
      <thead>
        <tr>
          {table.columns.map((c,i)=>
            <th key={i} className="border px-2 py-1 bg-gray-200 dark:bg-gray-700 text-white">{c}</th>
          )}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((r,i)=>(
          <tr key={i}>
            {r.map((cell,j)=>(
              <td key={j} className="border px-2 py-1 text-white">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
