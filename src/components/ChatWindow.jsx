"" 
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchSession, askQuestion, sendFeedback } from '../api';
import TableAnswer from './TableAnswer';

export default function ChatWindow(){
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(()=>{ if(id){ fetchSession(id).then(setSession).catch(()=>{}) } },[id]);

  async function onAsk(e){
    e.preventDefault();
    if(!q) return;
    setLoading(true);
    await askQuestion(id, q);
    setQ('');
    const s = await fetchSession(id);
    setSession(s);
    setLoading(false);
  }

  if(!id) return <div>Select or create a session.</div>;
  if(!session) return <div>Loading session...</div>;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-4">
        <div className="mb-4">
          <div className="text-sm text-gray-500">Session: {session.title} ({session.id})</div>
        </div>

        {session.history.map(m => (
          <div key={m.id} className="mb-6">
            <div className="font-medium">Q: {m.question}</div>
            <div className="mt-2">
              <TableAnswer response={m.response} />
            </div>
            <div className="mt-2 flex gap-2 items-center">
              <button onClick={()=>sendFeedback(id,m.id,'like')}>👍</button>
              <button onClick={()=>sendFeedback(id,m.id,'dislike')}>👎</button>
              <div className="text-xs text-gray-500">{m.feedback || ''}</div>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={onAsk} className="p-4 border-t bg-white dark:bg-gray-800">
        <div className="flex gap-2">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Ask something..." className="flex-1 p-2 rounded border" />
          <button className="px-4 py-2 bg-blue-500 text-white rounded" disabled={loading}>{loading? '...' : 'Ask'}</button>
        </div>
      </form>
    </div>
  );
}
