import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, User, FileText, CheckCircle2, Calendar, Building2 } from 'lucide-react';
import { storage } from '../../services/storage';

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (type: 'customer' | 'request' | 'commitment' | 'appointment' | 'business', id: string) => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({ isOpen, onClose, onSelectResult }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  // Search datasets
  const customers = storage.getCustomers().filter(
    (c) =>
      c.name.toLowerCase().includes(trimmed) ||
      c.email.toLowerCase().includes(trimmed) ||
      c.phone.includes(trimmed)
  );

  const requests = storage.getRequests().filter(
    (r) =>
      r.id.toLowerCase().includes(trimmed) ||
      r.title.toLowerCase().includes(trimmed) ||
      r.customerName.toLowerCase().includes(trimmed) ||
      r.category.toLowerCase().includes(trimmed)
  );

  const commitments = storage.getCommitments().filter(
    (c) =>
      c.id.toLowerCase().includes(trimmed) ||
      c.title.toLowerCase().includes(trimmed) ||
      c.customerName.toLowerCase().includes(trimmed)
  );

  const appointments = storage.getAppointments().filter(
    (a) =>
      a.customerName.toLowerCase().includes(trimmed) ||
      a.serviceName.toLowerCase().includes(trimmed) ||
      a.date.includes(trimmed)
  );

  const businesses = storage.getBusinesses().filter(
    (b) =>
      b.name.toLowerCase().includes(trimmed) ||
      b.oathId.toLowerCase().includes(trimmed) ||
      b.category.toLowerCase().includes(trimmed)
  );

  const hasResults =
    trimmed.length > 0 &&
    (customers.length > 0 ||
      requests.length > 0 ||
      commitments.length > 0 ||
      appointments.length > 0 ||
      businesses.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      <div
        className="fixed inset-0 bg-obsidian-pure/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative w-full max-w-2xl bg-warm-black border border-white/10 rounded-xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150"
        style={{
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 50px -5px rgba(197, 176, 138, 0.12)'
        }}
      >
        {/* Search Input bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-warm-stone/30">
          <Search className="w-5 h-5 text-champagne mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search promises, requests, customers, appointments, or OATH IDs..."
            className="w-full bg-transparent text-porcelain placeholder-porcelain-dark text-base focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-porcelain-dark hover:text-porcelain rounded mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10px] font-mono uppercase tracking-wider text-porcelain-dark bg-white/5 border border-white/10 px-2 py-0.5 rounded">
            ESC
          </span>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
          {trimmed.length === 0 ? (
            <div className="py-8 text-center text-porcelain-dark text-xs space-y-2">
              <p>Type anything to search across the entire OATH ecosystem.</p>
              <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-champagne/80">
                <span>Try: &quot;Rahul&quot;</span>
                <span>•</span>
                <span>&quot;Logic Board&quot;</span>
                <span>•</span>
                <span>&quot;OATH-AST-9021&quot;</span>
              </div>
            </div>
          ) : !hasResults ? (
            <div className="py-10 text-center text-porcelain-dark text-sm font-sans">
              No records found matching &ldquo;<span className="text-porcelain">{query}</span>&rdquo;.
            </div>
          ) : (
            <>
              {/* Commitments */}
              {commitments.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-champagne mb-2 px-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Commitments ({commitments.length})</span>
                  </div>
                  <div className="space-y-1">
                    {commitments.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          onSelectResult('commitment', c.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-white/[0.05] text-left transition-colors group"
                      >
                        <div className="min-w-0 pr-4">
                          <div className="text-sm font-medium text-porcelain group-hover:text-champagne transition-colors truncate">
                            {c.title}
                          </div>
                          <div className="text-xs text-porcelain-dark flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-champagne/70">{c.id}</span>
                            <span>•</span>
                            <span>{c.customerName}</span>
                            <span>•</span>
                            <span>Due: {c.deadline.replace('T', ' ')}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-porcelain-dark opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Requests */}
              {requests.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-sage mb-2 px-2">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Requests ({requests.length})</span>
                  </div>
                  <div className="space-y-1">
                    {requests.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => {
                          onSelectResult('request', r.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-white/[0.05] text-left transition-colors group"
                      >
                        <div className="min-w-0 pr-4">
                          <div className="text-sm font-medium text-porcelain group-hover:text-sage transition-colors truncate">
                            {r.title}
                          </div>
                          <div className="text-xs text-porcelain-dark flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-sage/70">{r.id}</span>
                            <span>•</span>
                            <span>{r.customerName}</span>
                            <span>•</span>
                            <span className="capitalize">{r.status.replace('_', ' ')}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-porcelain-dark opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Customers */}
              {customers.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-lavender mb-2 px-2">
                    <User className="w-3.5 h-3.5" />
                    <span>Customers ({customers.length})</span>
                  </div>
                  <div className="space-y-1">
                    {customers.map((cust) => (
                      <button
                        key={cust.id}
                        onClick={() => {
                          onSelectResult('customer', cust.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-white/[0.05] text-left transition-colors group"
                      >
                        <div>
                          <div className="text-sm font-medium text-porcelain group-hover:text-lavender transition-colors">
                            {cust.name}
                          </div>
                          <div className="text-xs text-porcelain-dark flex items-center gap-2 mt-0.5">
                            <span>{cust.email}</span>
                            <span>•</span>
                            <span className="capitalize">{cust.type} customer</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-porcelain-dark opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Appointments */}
              {appointments.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-silver mb-2 px-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Appointments ({appointments.length})</span>
                  </div>
                  <div className="space-y-1">
                    {appointments.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => {
                          onSelectResult('appointment', a.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-white/[0.05] text-left transition-colors group"
                      >
                        <div>
                          <div className="text-sm font-medium text-porcelain group-hover:text-silver transition-colors">
                            {a.serviceName}
                          </div>
                          <div className="text-xs text-porcelain-dark flex items-center gap-2 mt-0.5">
                            <span>{a.customerName}</span>
                            <span>•</span>
                            <span className="font-mono">{a.date} at {a.startTime}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-porcelain-dark opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Businesses */}
              {businesses.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-champagne mb-2 px-2">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Businesses ({businesses.length})</span>
                  </div>
                  <div className="space-y-1">
                    {businesses.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => {
                          onSelectResult('business', b.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-white/[0.05] text-left transition-colors group"
                      >
                        <div>
                          <div className="text-sm font-medium text-porcelain group-hover:text-champagne transition-colors">
                            {b.name}
                          </div>
                          <div className="text-xs text-porcelain-dark flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-champagne/80">{b.oathId}</span>
                            <span>•</span>
                            <span>{b.category}</span>
                            <span>•</span>
                            <span>{b.city}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-porcelain-dark opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
