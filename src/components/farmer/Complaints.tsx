import { useState } from 'react';
import { MessageSquare, CheckCircle2, Send, Clock, AlertCircle, Package } from 'lucide-react';
import { useI18n } from '../../i18n';

type ComplaintStatus = 'Submitted' | 'Under Review' | 'Resolved';

interface Complaint {
  id: string;
  category: string;
  description: string;
  orderId?: string;
  date: string;
  status: ComplaintStatus;
}

const STATUS_STYLES: Record<ComplaintStatus, string> = {
  Submitted: 'bg-blue-100 text-blue-700',
  'Under Review': 'bg-amber-100 text-amber-700',
  Resolved: 'bg-brand-100 text-brand-700',
};

const STATUS_ICONS: Record<ComplaintStatus, typeof Clock> = {
  Submitted: Clock,
  'Under Review': AlertCircle,
  Resolved: CheckCircle2,
};

const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'KSN-1023',
    category: 'Payment Issue',
    description: 'Advance payment not received after order confirmation.',
    orderId: 'O1',
    date: '2026-08-28',
    status: 'Resolved',
  },
  {
    id: 'KSN-1022',
    category: 'Delivery Issue',
    description: 'Buyer delayed pickup by 3 days.',
    orderId: 'O2',
    date: '2026-08-25',
    status: 'Under Review',
  },
];

export default function Complaints() {
  const { t } = useI18n();
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [orderId, setOrderId] = useState('');
  const [submitted, setSubmitted] = useState<Complaint | null>(null);

  const categories = [
    { value: 'Payment Issue', label: t('complaint.payment') },
    { value: 'Buyer Issue', label: t('complaint.buyer') },
    { value: 'Delivery Issue', label: t('complaint.delivery') },
    { value: 'Quality Issue', label: t('complaint.quality') },
    { value: 'App Problem', label: t('complaint.app') },
    { value: 'Other', label: t('complaint.other') },
  ];

  const handleSubmit = () => {
    if (!category || !description.trim()) return;
    const id = `KSN-${1024 + complaints.length}`;
    const newComplaint: Complaint = {
      id,
      category,
      description: description.trim(),
      orderId: orderId.trim() || undefined,
      date: new Date().toISOString().split('T')[0],
      status: 'Submitted',
    };
    setComplaints((prev) => [newComplaint, ...prev]);
    setSubmitted(newComplaint);
    setCategory('');
    setDescription('');
    setOrderId('');
  };

  if (submitted) {
    return (
      <div className="space-y-6 pb-4 max-w-2xl mx-auto">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900">{t('complaint.title')}</h1>
        </div>
        <div className="card p-8 text-center border-brand-200 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-brand-600" />
          </div>
          <h2 className="text-xl font-bold text-stone-900">{t('complaint.success')}</h2>
          <div className="mt-4 rounded-xl bg-stone-50 p-4">
            <p className="text-sm text-stone-500">{t('complaint.complaintId')}</p>
            <p className="text-2xl font-extrabold text-brand-600 mt-1">{submitted.id}</p>
          </div>
          <div className="mt-4 text-left space-y-1">
            <p className="text-sm text-stone-600"><span className="font-semibold">{t('complaint.category')}:</span> {submitted.category}</p>
            <p className="text-sm text-stone-600"><span className="font-semibold">{t('complaint.date')}:</span> {submitted.date}</p>
            <p className="text-sm text-stone-600"><span className="font-semibold">{t('complaint.status')}:</span> {submitted.status}</p>
          </div>
          <button onClick={() => setSubmitted(null)} className="btn-primary mt-6 w-full">
            {t('complaint.newComplaint')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-4 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">{t('complaint.title')}</h1>
        <p className="text-stone-500 mt-1">{t('complaint.subtitle')}</p>
      </div>

      {/* New complaint form */}
      <div className="card p-6 space-y-5">
        <h2 className="font-bold text-stone-900 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-brand-600" /> {t('complaint.newComplaint')}
        </h2>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1.5">{t('complaint.category')}</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">{t('complaint.selectCategory')}</option>
            {categories.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1.5">{t('complaint.description')}</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder={t('complaint.descriptionPlaceholder')}
            className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1.5">{t('complaint.orderId')}</label>
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder={t('complaint.orderIdPlaceholder')}
            className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!category || !description.trim()}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" /> {t('complaint.submit')}
        </button>
      </div>

      {/* My complaints */}
      <div>
        <h2 className="font-bold text-stone-900 mb-4">{t('complaint.myComplaints')}</h2>
        {complaints.length === 0 ? (
          <div className="card p-12 flex flex-col items-center gap-3 text-center">
            <Package className="w-12 h-12 text-stone-300" />
            <p className="text-stone-500">{t('complaint.noComplaints')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {complaints.map((c) => {
              const StatusIcon = STATUS_ICONS[c.status];
              return (
                <div key={c.id} className="card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-stone-900 text-sm">{c.id}</p>
                        <span className={`badge ${STATUS_STYLES[c.status]} flex items-center gap-1`}>
                          <StatusIcon className="w-3 h-3" /> {c.status}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-stone-700 mt-1">{c.category}</p>
                      <p className="text-sm text-stone-500 mt-1">{c.description}</p>
                      {c.orderId && (
                        <p className="text-xs text-stone-400 mt-1">{t('complaint.orderId')}: {c.orderId}</p>
                      )}
                    </div>
                    <p className="text-xs text-stone-400 flex-shrink-0">{c.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
