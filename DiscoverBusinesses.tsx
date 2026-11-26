import React, { useState } from 'react';
import { Business } from '../../types';
import { storage } from '../../services/storage';
import { Search, Building2, MapPin, Clock, Calendar, ArrowRight, Plus } from 'lucide-react';
import { Button } from '../../components/ui/Button';

interface DiscoverBusinessesProps {
  onSelectBusiness: (biz: Business) => void;
  onStartRequest: (bizId: string) => void;
  onBookService: (bizId: string) => void;
}

export const DiscoverBusinesses: React.FC<DiscoverBusinessesProps> = ({
  onSelectBusiness,
  onStartRequest,
  onBookService
}) => {
  const businesses = storage.getBusinesses();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(businesses.map((b) => b.category)))];

  const filtered = businesses.filter((b) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      b.name.toLowerCase().includes(query) ||
      b.oathId.toLowerCase().includes(query) ||
      b.category.toLowerCase().includes(query) ||
      b.city.toLowerCase().includes(query);

    const matchesCategory = selectedCategory === 'all' || b.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="pb-6 border-b border-white/10">
        <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5">
          Directory &amp; Verified Providers
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-porcelain">
          Find a Business
        </h1>
        <p className="text-sm text-porcelain-muted mt-1 font-sans">
          Discover registered service partners, hostel facilities, and technical studios using their unique OATH ID.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-champagne absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by business name, OATH ID (e.g. OATH-AST-9021), category, or city..."
            className="w-full bg-warm-stone/50 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-porcelain placeholder-porcelain-dark focus:outline-none focus:ring-1 focus:ring-champagne/40 font-sans"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-mono transition-all capitalize ${
                selectedCategory === cat
                  ? 'bg-champagne/15 text-champagne border border-champagne/40 font-medium'
                  : 'bg-warm-stone/30 text-porcelain-dark hover:text-porcelain border border-white/5'
              }`}
            >
              {cat === 'all' ? 'All Providers' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Business Cards Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-porcelain-dark text-sm rounded-2xl bg-warm-stone/20 border border-white/5 space-y-2">
          <p>No registered businesses found matching your search.</p>
          <p className="text-xs text-porcelain-dark/70 font-mono">
            Check the spelling or try searching for &quot;Aster&quot; or &quot;Verdant&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((biz) => (
            <div
              key={biz.id}
              className="p-6 rounded-2xl bg-satin-card border border-white/10 hover:border-champagne/40 transition-all flex flex-col justify-between group space-y-4 shadow-card"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3
                      onClick={() => onSelectBusiness(biz)}
                      className="font-serif text-2xl text-porcelain group-hover:text-champagne transition-colors cursor-pointer"
                    >
                      {biz.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono text-xs text-champagne bg-champagne/10 px-2 py-0.5 rounded border border-champagne/20">
                        {biz.oathId}
                      </span>
                      <span className="text-xs text-porcelain-dark font-sans">
                        {biz.category}
                      </span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-warm-stone/60 border border-white/10 flex items-center justify-center text-champagne">
                    <Building2 className="w-5 h-5" />
                  </div>
                </div>

                <p className="text-xs text-porcelain-dark font-sans line-clamp-2 leading-relaxed">
                  {biz.description}
                </p>

                {/* Location & Hours metadata */}
                <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono text-porcelain-dark border-t border-white/5">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-champagne/70 flex-shrink-0" />
                    <span className="truncate">{biz.city}</span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <Clock className="w-3.5 h-3.5 text-sage/70 flex-shrink-0" />
                    <span>{biz.workingHours.open} - {biz.workingHours.close}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-white/5 gap-2">
                <button
                  onClick={() => onSelectBusiness(biz)}
                  className="text-xs text-porcelain-muted hover:text-champagne font-mono flex items-center gap-1 transition-colors"
                >
                  <span>View Services ({biz.services.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onStartRequest(biz.id)}
                    icon={<Plus className="w-3 h-3" />}
                  >
                    Lodge Issue
                  </Button>
                  <Button
                    size="sm"
                    variant="champagne"
                    onClick={() => onBookService(biz.id)}
                    icon={<Calendar className="w-3 h-3" />}
                  >
                    Book Slot
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
