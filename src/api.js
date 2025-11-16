"" 
import axios from 'axios';
const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000' });

export async function fetchSessions(){ const r = await API.get('/api/sessions'); return r.data.sessions; }
export async function startSession(title){ const r = await API.post('/api/session', { title }); return r.data.session; }
export async function askQuestion(sessionId, question){ const r = await API.post(`/api/session/${sessionId}/ask`, { question }); return r.data.message; }
export async function fetchSession(sessionId){ const r = await API.get(`/api/session/${sessionId}`); return r.data.session; }
export async function sendFeedback(sessionId, messageId, feedback){ const r = await API.post(`/api/session/${sessionId}/feedback`, { messageId, feedback }); return r.data; }
