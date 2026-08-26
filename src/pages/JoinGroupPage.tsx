import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { 
  KeyRound, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const JoinGroupPage: React.FC = () => {
  const { joinGroupTrip } = useApp();
  const navigate = useNavigate();

  const [groupIdInput, setGroupIdInput] = useState('NER-1024');
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupIdInput.trim()) return;

    const result = joinGroupTrip(groupIdInput.trim());
    setFeedback(result);

    if (result.success) {
      setTimeout(() => {
        navigate('/group');
      }, 1200);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 py-4">
      <PageHeader
        title="Join Group Trip"
        subtitle="Enter the Group Trip ID provided by your group leader to join the local peer safety mesh."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Group Hub', href: '/group' },
          { label: 'Join Group' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-6">
        {feedback && (
          <div
            className={`p-4 rounded-xl border text-xs flex items-center gap-3 animate-in fade-in ${
              feedback.success
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                : 'bg-rose-50 text-rose-900 border-rose-200'
            }`}
          >
            {feedback.success ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            )}
            <div>
              <span className="font-bold block">{feedback.message}</span>
              {feedback.success && (
                <span className="text-[11px] text-emerald-700">
                  Redirecting to Group Safety Dashboard...
                </span>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleJoin} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Group Trip ID
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={groupIdInput}
                onChange={(e) => setGroupIdInput(e.target.value.toUpperCase())}
                placeholder="e.g. NER-1024"
                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold text-slate-900 uppercase focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
              <KeyRound className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Format: 3-letter prefix followed by 4 digits (e.g. NER-1024)
            </span>
          </div>

          <div className="p-3 bg-brand-50 rounded-xl border border-brand-100 flex items-center justify-between text-brand-900 text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>Demo Group: <strong>NER-1024</strong> (Meghalaya Adventure)</span>
            </div>
            <button
              type="button"
              onClick={() => setGroupIdInput('NER-1024')}
              className="text-xs font-bold text-brand-700 underline cursor-pointer"
            >
              Autofill
            </button>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Link
              to="/group"
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span>Join Group Mesh</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
