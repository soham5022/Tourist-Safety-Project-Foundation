import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { 
  KeyRound, 
  CheckCircle2, 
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
      }, 1000);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-4 py-2 pb-8">
      <PageHeader
        title="Connect to Group Safety Grid"
        subtitle="Enter the Group Trip ID provided by your group leader to join the local peer safety mesh."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Group Hub', href: '/group' },
          { label: 'Join Group' },
        ]}
      />

      <div className="bg-white rounded border border-slate-300 p-5 shadow-xs space-y-4">
        {feedback && (
          <div
            className={`p-3 rounded border text-xs flex items-center gap-2.5 ${
              feedback.success
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-rose-50 text-rose-900 border-rose-300'
            }`}
          >
            {feedback.success ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <div>
              <span className="font-bold block">{feedback.message}</span>
              {feedback.success && (
                <span className="text-[11px] text-emerald-700">
                  Connecting to group radar telemetry...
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
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs font-mono font-bold text-slate-900 uppercase focus:outline-none focus:border-brand-600"
              />
              <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5" />
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Format: 3-letter prefix followed by 4 digits (e.g. NER-1024)
            </span>
          </div>

          <div className="p-2.5 bg-slate-50 rounded border border-slate-200 flex items-center justify-between text-xs text-slate-700">
            <span>Demo Group: <strong className="font-mono text-slate-900">NER-1024</strong> (Meghalaya Adventure)</span>
            <button
              type="button"
              onClick={() => setGroupIdInput('NER-1024')}
              className="text-xs font-bold text-brand-700 hover:underline cursor-pointer"
            >
              Use ID
            </button>
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-2">
            <Link
              to="/group"
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="px-4 py-2 bg-brand-700 hover:bg-brand-600 text-white rounded text-xs font-bold transition-colors shadow-xs cursor-pointer"
            >
              Connect to Group
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
