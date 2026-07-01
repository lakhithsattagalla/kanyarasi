import { useState } from 'react';
import axios from 'axios';
import { FaPaperPlane, FaCommentMedical } from 'react-icons/fa';

const ChatPage = () => {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/agent/chat', { symptoms: message, location: 'rural area', context: 'chat' }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      setResponse(res.data.summary || 'No summary received');
    } catch (error) {
      setResponse('The AI assistant could not respond right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-5 flex items-center gap-3 text-brand-600"><FaCommentMedical className="text-2xl" /><h1 className="text-3xl font-semibold text-slate-900">Citizen assistant</h1></div>
        <p className="text-slate-600">Describe symptoms in plain language. The planning agent will coordinate symptom analysis, hospital lookup, government scheme recommendations, and health education support.</p>
      </div>
      <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea className="min-h-[180px] w-full rounded-[24px] border border-slate-200 bg-slate-50 p-4" placeholder="Example: I have fever and cough for two days, plus fatigue." value={message} onChange={(e) => setMessage(e.target.value)} />
          <button className="flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 font-semibold text-white" disabled={loading}>{loading ? 'Thinking...' : <> <FaPaperPlane /> Ask AI Guardian</>}</button>
        </form>
        <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          <div className="mb-2 font-semibold text-slate-900">AI response</div>
          <div className="whitespace-pre-line">{response || 'No response yet. Provide symptoms to get guidance.'}</div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
