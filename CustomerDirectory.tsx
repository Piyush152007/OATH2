import React, { useState } from 'react';
import { Customer, RequestItem, Commitment } from '../../types';
import { Drawer } from '../../components/ui/Drawer';
import { Badge } from '../../components/ui/Badge';
import { OathArc } from '../../components/ui/OathArc';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Input';
import { storage } from '../../services/storage';
import { Search, User, Phone, Mail, FileText, CheckCircle2, Clock, Plus } from 'lucide-react';

interface CustomerDirectoryProps {
  customers: Customer[];
  requests: RequestItem[];
  commitments: Commitment[];
  onOpenNewCommitmentForCustomer?: (cust: Customer) => void;
}

export const CustomerDirectory: React.FC<CustomerDirectoryProps> = ({
  customers,
  requests,
  commitments,
  onOpenNewCommitmentForCustomer
}) => {
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'requests' | 'commitments' | 'notes'>('overview');
  const [noteText, setNoteText] = useState('');

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const customerRequests = selectedCustomer
    ? requests.filter((r) => r.customerId === selectedCustomer.id)
    : [];

  const customerCommitments = selectedCustomer
    ? commitments.filter((c) => c.customerId === selectedCustomer.id)
    : [];

  const handleSaveNotes = () => {
    if (!selectedCustomer) return;
    selectedCustomer.notes = noteText;
    storage.saveCustomer(selectedCustomer);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5">
            Client Registry
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-porcelain">
            Customers &amp; Students
          </h1>
          <p className="text-sm text-porcelain-muted mt-1 font-sans">
            Client relationship history, service records, and direct commitments.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-champagne absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone..."
            className="w-full bg-warm-stone/50 border border-white/10 rounded-xl pl-9 pr-3.5 py-2 text-xs text-porcelain placeholder-porcelain-dark focus:outline-none focus:ring-1 focus:ring-champagne/40 font-sans"
          />
        </div>
      </div>

      {/* Customer Table / Card List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cust) => {
          const custReqs = requests.filter((r) => r.customerId === cust.id);
          const activeReqCount = custReqs.filter(
            (r) => r.status === 'in_progress' || r.status === 'accepted' || r.status === 'waiting'
          ).length;

          return (
            <div
              key={cust.id}
              onClick={() => {
                setSelectedCustomer(cust);
                setNoteText(cust.notes || '');
                setActiveTab('overview');
              }}
              className="p-5 rounded-2xl bg-satin-card border border-white/10 hover:border-champagne/40 transition-all cursor-pointer group space-y-3 shadow-card"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-warm-stone/80 border border-white/10 flex items-center justify-center font-serif text-lg text-champagne font-semibold">
                    {cust.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-porcelain group-hover:text-champagne transition-colors">
                      {cust.name}
                    </h3>
                    <div className="text-[11px] font-mono text-porcelain-dark flex items-center gap-1.5 mt-0.5">
                      <span className="capitalize">{cust.type}</span>
                      {cust.studentDetails?.hostel && (
                        <>
                          <span>•</span>
                          <span>{cust.studentDetails.hostel}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-xs text-porcelain-dark font-sans pt-1">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-champagne/60" />
                  <span>{cust.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-sage/60" />
                  <span className="truncate">{cust.email}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs font-mono">
                <span className="text-porcelain-dark">
                  Requests: <strong className="text-porcelain">{custReqs.length}</strong>
                </span>
                {activeReqCount > 0 ? (
                  <span className="text-champagne font-bold">{activeReqCount} active</span>
                ) : (
                  <span className="text-sage">0 active</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Customer Detail Drawer */}
      <Drawer
        isOpen={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        title={selectedCustomer?.name}
        subtitle={`${selectedCustomer?.type.toUpperCase()} CLIENT • ${selectedCustomer?.email}`}
        width="xl"
      >
        {selectedCustomer && (
          <div className="space-y-6">
            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-2 text-xs">
              {(['overview', 'requests', 'commitments', 'notes'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`px-3 py-1.5 rounded-lg capitalize font-mono transition-colors ${
                    activeTab === t
                      ? 'bg-champagne/15 text-champagne border border-champagne/30 font-semibold'
                      : 'text-porcelain-dark hover:text-porcelain'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* TAB: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-warm-stone/40 border border-white/5">
                    <div className="text-[10px] font-mono text-porcelain-dark uppercase">
                      Contact Details
                    </div>
                    <div className="text-porcelain mt-1 font-medium">{selectedCustomer.phone}</div>
                    <div className="text-porcelain-dark font-mono text-[11px] mt-0.5 truncate">
                      {selectedCustomer.email}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-warm-stone/40 border border-white/5">
                    <div className="text-[10px] font-mono text-porcelain-dark uppercase">
                      Account Type
                    </div>
                    <div className="text-champagne capitalize mt-1 font-medium">
                      {selectedCustomer.type} Client
                    </div>
                    {selectedCustomer.studentDetails && (
                      <div className="text-porcelain-dark text-[11px] font-mono mt-0.5">
                        {selectedCustomer.studentDetails.college}
                      </div>
                    )}
                  </div>
                </div>

                {selectedCustomer.studentDetails && (
                  <div className="p-4 rounded-xl bg-warm-stone/30 border border-white/5 space-y-1 text-xs">
                    <div className="text-[10px] font-mono uppercase text-champagne">
                      Student Residence Data
                    </div>
                    <div className="text-porcelain font-serif text-sm">
                      {selectedCustomer.studentDetails.hostel}
                      {selectedCustomer.studentDetails.room ? ` • ${selectedCustomer.studentDetails.room}` : ''}
                    </div>
                    <div className="text-porcelain-dark font-mono text-[11px]">
                      {selectedCustomer.studentDetails.city}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3.5 rounded-xl bg-warm-stone/20 border border-white/5">
                    <div className="text-lg font-serif text-porcelain">{customerRequests.length}</div>
                    <div className="text-[10px] font-mono text-porcelain-dark uppercase">Requests</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-warm-stone/20 border border-white/5">
                    <div className="text-lg font-serif text-champagne">{customerCommitments.length}</div>
                    <div className="text-[10px] font-mono text-porcelain-dark uppercase">Promises</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-warm-stone/20 border border-white/5">
                    <div className="text-lg font-serif text-sage">
                      {customerRequests.filter((r) => r.status === 'completed').length}
                    </div>
                    <div className="text-[10px] font-mono text-porcelain-dark uppercase">Resolved</div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: REQUESTS */}
            {activeTab === 'requests' && (
              <div className="space-y-3">
                {customerRequests.length === 0 ? (
                  <div className="py-8 text-center text-xs text-porcelain-dark font-mono">
                    No requests found for this customer.
                  </div>
                ) : (
                  customerRequests.map((r) => (
                    <div
                      key={r.id}
                      className="p-3.5 rounded-xl bg-warm-stone/40 border border-white/5 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-serif text-sm text-porcelain">{r.title}</div>
                        <div className="text-porcelain-dark font-mono text-[10px] mt-0.5">
                          {r.id} • {r.category}
                        </div>
                      </div>
                      <Badge status={r.status} size="sm" />
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB: COMMITMENTS */}
            {activeTab === 'commitments' && (
              <div className="space-y-3">
                {customerCommitments.length === 0 ? (
                  <div className="py-8 text-center text-xs text-porcelain-dark font-mono">
                    No commitments found for this customer.
                  </div>
                ) : (
                  customerCommitments.map((c) => (
                    <div
                      key={c.id}
                      className="p-3.5 rounded-xl bg-warm-stone/40 border border-white/5 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <OathArc status={c.status} size="sm" />
                        <div>
                          <div className="font-serif text-sm text-porcelain">{c.title}</div>
                          <div className="text-porcelain-dark font-mono text-[10px] mt-0.5">
                            Due: {c.deadline.replace('T', ' ')}
                          </div>
                        </div>
                      </div>
                      <Badge status={c.status} size="sm" />
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB: NOTES */}
            {activeTab === 'notes' && (
              <div className="space-y-3">
                <Textarea
                  label="Private Service & Client Notes"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Record customer preferences, hardware nuances, or delivery constraints..."
                  rows={4}
                />
                <div className="flex justify-end">
                  <Button size="sm" variant="champagne" onClick={handleSaveNotes}>
                    Save Notes
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
};
