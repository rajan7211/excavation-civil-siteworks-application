import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  MessageSquare,
  Trash2,
  X,
} from 'lucide-react';
import {
  getAdminEnquiries,
  getAdminEnquiry,
  updateEnquiryStatus,
  addEnquiryNote,
  deleteEnquiry,
} from '../../services/api';
import type { Enquiry, EnquiryStatus } from '../../types';

export const AdminEnquiriesPage: FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedIdFromUrl = searchParams.get('id');

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Selected enquiry for detail modal
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [noteSubmitting, setNoteSubmitting] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

  const statusList: { label: string; value: string }[] = [
    { label: 'All Statuses', value: 'ALL' },
    { label: 'New', value: 'NEW' },
    { label: 'Contacted', value: 'CONTACTED' },
    { label: 'Quotation Sent', value: 'QUOTATION_SENT' },
    { label: 'Converted', value: 'CONVERTED' },
    { label: 'Closed', value: 'CLOSED' },
  ];

  const fetchEnquiries = () => {
    setLoading(true);
    getAdminEnquiries({
      page,
      limit: 15,
      status: statusFilter === 'ALL' ? undefined : statusFilter,
      search: searchTerm.trim() || undefined,
    })
      .then((res) => {
        setEnquiries(res.items);
      })
      .catch((err) => console.error('Failed to load enquiries:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEnquiries();
  }, [page, statusFilter]);

  // Open detail modal if id in URL or clicked
  useEffect(() => {
    if (selectedIdFromUrl) {
      loadEnquiryDetails(selectedIdFromUrl);
    }
  }, [selectedIdFromUrl]);

  const loadEnquiryDetails = (id: string) => {
    setActionMsg('');
    getAdminEnquiry(id)
      .then((data) => setSelectedEnquiry(data))
      .catch((err) => console.error('Failed to load enquiry details:', err));
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchEnquiries();
  };

  const handleStatusChange = async (enquiryId: string, newStatus: EnquiryStatus) => {
    try {
      const updated = await updateEnquiryStatus(enquiryId, newStatus);
      setEnquiries((prev) =>
        prev.map((item) => (item.id === enquiryId ? { ...item, status: newStatus } : item)),
      );
      if (selectedEnquiry && selectedEnquiry.id === enquiryId) {
        setSelectedEnquiry(updated);
      }
      setActionMsg(`Status changed to ${newStatus}`);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleAddNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry || !newNoteText.trim()) return;

    setNoteSubmitting(true);
    try {
      const note = await addEnquiryNote(selectedEnquiry.id, newNoteText.trim());
      setSelectedEnquiry({
        ...selectedEnquiry,
        notes: [note, ...(selectedEnquiry.notes || [])],
      });
      setNewNoteText('');
      setActionMsg('Internal note recorded.');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to add note');
    } finally {
      setNoteSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to archive this tender inquiry?')) return;
    try {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((i) => i.id !== id));
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(null);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to archive enquiry');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'NEW':
        return (
          <span className="bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            NEW
          </span>
        );
      case 'CONTACTED':
        return (
          <span className="bg-amber-950 text-amber-400 border border-amber-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            CONTACTED
          </span>
        );
      case 'QUOTATION_SENT':
        return (
          <span className="bg-blue-950 text-blue-400 border border-blue-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            QUOTED
          </span>
        );
      case 'CONVERTED':
        return (
          <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            CONVERTED
          </span>
        );
      case 'CLOSED':
        return (
          <span className="bg-neutral-800 text-neutral-400 border border-neutral-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            CLOSED
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-neutral-800 pb-5">
        <span className="text-amber-500 text-[11px] font-bold uppercase tracking-widest">
          Lead & Tender Intake
        </span>
        <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
          Client Inquiries & Project Bids
        </h1>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#1a1614] border border-[#2e2621] p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Status Filter Buttons */}
        <div className="flex items-center overflow-x-auto gap-1.5 w-full md:w-auto no-scrollbar">
          {statusList.map((st) => (
            <button
              key={st.value}
              onClick={() => {
                setStatusFilter(st.value);
                setPage(1);
              }}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === st.value
                  ? 'bg-amber-500 text-black font-black'
                  : 'bg-[#251e1b] text-neutral-300 hover:bg-[#332b27] border border-neutral-800'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full md:w-80">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, phone, city..."
              className="w-full bg-[#120f0e] border border-neutral-700 pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
            />
            <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-2.5" />
          </div>
          <button
            type="submit"
            className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold uppercase tracking-wider text-white"
          >
            Search
          </button>
        </form>
      </div>

      {/* Enquiries Table */}
      <div className="bg-[#1a1614] border border-[#2e2621] overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs uppercase tracking-widest text-neutral-400 font-bold">
            Loading Inquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="py-16 text-center space-y-2">
            <p className="text-neutral-400 text-sm">No enquiries found matching your filter.</p>
            {statusFilter !== 'ALL' && (
              <button
                onClick={() => setStatusFilter('ALL')}
                className="text-xs font-bold text-amber-500 underline"
              >
                Reset Filter
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-800 bg-[#161210] text-neutral-400 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4">Client Contact</th>
                  <th className="py-3 px-4">Service Scope</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Area / Volume</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => {
                          setSelectedEnquiry(enq);
                          loadEnquiryDetails(enq.id);
                        }}
                        className="text-left font-bold text-white hover:text-amber-400 block cursor-pointer"
                      >
                        {enq.name}
                      </button>
                      <span className="text-[11px] text-neutral-500">{enq.phone}</span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-neutral-300">
                      {enq.serviceRequired || 'General'}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-400">{enq.location || '—'}</td>
                    <td className="py-3.5 px-4 text-neutral-400">{enq.estimatedArea || '—'}</td>
                    <td className="py-3.5 px-4">{getStatusBadge(enq.status)}</td>
                    <td className="py-3.5 px-4 text-neutral-500 font-mono text-[11px]">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          setSelectedEnquiry(enq);
                          loadEnquiryDetails(enq.id);
                        }}
                        className="px-2.5 py-1 bg-[#251e1b] hover:bg-neutral-700 text-[10px] font-bold uppercase tracking-wider text-neutral-300 border border-neutral-700 cursor-pointer"
                      >
                        Review
                      </button>
                      <button
                        onClick={() => handleDelete(enq.id)}
                        className="p-1 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Archive inquiry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail & Notes Modal / Drawer */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#1a1614] border border-[#382d27] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => {
                setSelectedEnquiry(null);
                setSearchParams({});
              }}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                {getStatusBadge(selectedEnquiry.status)}
                <span className="text-[10px] font-mono text-neutral-500">
                  ID: {selectedEnquiry.id}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white">
                {selectedEnquiry.name}
              </h2>
            </div>

            {actionMsg && (
              <div className="bg-emerald-950/80 border border-emerald-700 p-2.5 text-xs text-emerald-200">
                {actionMsg}
              </div>
            )}

            {/* Quick Metadata */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#14100e] p-4 border border-neutral-800 text-xs">
              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Phone</span>
                <a
                  href={`tel:${selectedEnquiry.phone}`}
                  className="text-amber-400 font-bold hover:underline"
                >
                  {selectedEnquiry.phone}
                </a>
              </div>
              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Email</span>
                <span className="text-white truncate block">
                  {selectedEnquiry.email || 'None provided'}
                </span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Location</span>
                <span className="text-white">{selectedEnquiry.location || '—'}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Scope</span>
                <span className="text-white">{selectedEnquiry.serviceRequired || 'General'}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Est. Area</span>
                <span className="text-white">{selectedEnquiry.estimatedArea || '—'}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Submitted</span>
                <span className="text-white font-mono text-[11px]">
                  {new Date(selectedEnquiry.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Project Message / Specification */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                Project Scope & Client Message:
              </span>
              <div className="bg-[#120f0e] border border-neutral-800 p-4 text-xs text-neutral-200 whitespace-pre-wrap leading-relaxed">
                {selectedEnquiry.message}
              </div>
            </div>

            {/* Status Transition Control */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 block">
                Update Tender Status:
              </span>
              <div className="flex flex-wrap gap-2">
                {(['NEW', 'CONTACTED', 'QUOTATION_SENT', 'CONVERTED', 'CLOSED'] as EnquiryStatus[]).map(
                  (st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusChange(selectedEnquiry.id, st)}
                      className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border cursor-pointer ${
                        selectedEnquiry.status === st
                          ? 'bg-amber-500 text-black border-amber-500 font-black'
                          : 'bg-[#221a16] text-neutral-400 border-neutral-700 hover:text-white hover:border-neutral-500'
                      }`}
                    >
                      {st.replace(/_/g, ' ')}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Internal Staff Notes */}
            <div className="space-y-4 pt-2 border-t border-neutral-800">
              <span className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
                Staff Internal Notes & History
              </span>

              {/* Add Note Input */}
              <form onSubmit={handleAddNote} className="space-y-2">
                <textarea
                  rows={2}
                  required
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Record call summary, pricing estimate notes, or machine mobilization schedule..."
                  className="w-full bg-[#120f0e] border border-neutral-700 p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  disabled={noteSubmitting}
                  className="btn-ecs-primary text-[10px] uppercase tracking-wider py-1.5 px-4 font-bold cursor-pointer"
                >
                  {noteSubmitting ? 'Recording...' : 'Add Internal Note'}
                </button>
              </form>

              {/* Note History List */}
              <div className="space-y-2 pt-2 max-h-48 overflow-y-auto">
                {selectedEnquiry.notes && selectedEnquiry.notes.length > 0 ? (
                  selectedEnquiry.notes.map((n) => (
                    <div
                      key={n.id}
                      className="bg-[#14100e] border border-neutral-800 p-3 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                        <span className="text-amber-400 font-bold">
                          {n.user?.name || 'Staff User'}
                        </span>
                        <span>{new Date(n.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="text-neutral-200">{n.note}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-neutral-500 text-[11px]">No notes logged yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
