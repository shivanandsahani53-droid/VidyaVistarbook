import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { motion } from 'motion/react';
import { Search, Filter, ShoppingCart, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

const MOCK_BOOKS = [
  { id: 1, title: 'NCERT Physics Class 12', author: 'NCERT', price: 250, type: 'new', category: 'school', image: 'https://images.unsplash.com/photo-1603145733146-ae562a55031e?w=800&q=80', rating: 4.8 },
  { id: 2, title: 'Concepts of Physics Vol 1', author: 'H.C. Verma', price: 180, type: 'old', category: 'engineering', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80', rating: 4.5 },
  { id: 3, title: 'Indian Polity for Civil Services', author: 'M. Laxmikanth', price: 650, type: 'new', category: 'upsc', image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80', rating: 4.9 },
  { id: 4, title: 'Objective Biology for NEET', author: 'Ali & Ali', price: 400, type: 'old', category: 'neet', image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80', rating: 4.2 },
  { id: 5, title: 'The Palace of Illusions', author: 'Chitra Banerjee', price: 299, type: 'new', category: 'story', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80', rating: 4.7 },
  { id: 6, title: 'Bhagavad Gita As It Is', author: 'A. C. Bhaktivedanta', price: 150, type: 'old', category: 'religious', image: 'https://images.unsplash.com/photo-1600188769045-bc602dcbcb1e?w=800&q=80', rating: 5.0 },
];

export function Shop() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [filterType, setFilterType] = useState<'all' | 'new' | 'old'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = MOCK_BOOKS.filter(book => {
    const matchesType = filterType === 'all' || book.type === filterType;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-serif font-bold text-brand-blue mb-2">{t('nav.shop')}</h1>
          <p className="text-slate-600">Discover millions of books, both new and certified pre-owned.</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search books..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent" 
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-slate-700 font-medium whitespace-nowrap">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0 space-y-8 hidden md:block">
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4 text-slate-800">Condition</h3>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="radio" name="type" checked={filterType === 'all'} onChange={() => setFilterType('all')} className="w-4 h-4 text-brand-gold focus:ring-brand-gold accent-brand-gold" />
                <span className="text-slate-600 group-hover:text-brand-blue transition-colors">All Books</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="radio" name="type" checked={filterType === 'new'} onChange={() => setFilterType('new')} className="w-4 h-4 text-brand-gold focus:ring-brand-gold accent-brand-gold" />
                <span className="text-slate-600 group-hover:text-brand-blue transition-colors">New Books</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="radio" name="type" checked={filterType === 'old'} onChange={() => setFilterType('old')} className="w-4 h-4 text-brand-gold focus:ring-brand-gold accent-brand-gold" />
                <span className="text-slate-600 group-hover:text-brand-blue transition-colors">Old Books</span>
              </label>
            </div>
          </div>
          
          {/* Mock Categories */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4 text-slate-800">{t('nav.categories')}</h3>
            <div className="flex flex-col gap-2">
              {['School Books', 'UPSC', 'NEET/JEE', 'Story Books'].map(cat => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="rounded text-brand-gold focus:ring-brand-gold accent-brand-gold w-4 h-4" />
                  <span className="text-slate-600 group-hover:text-brand-blue transition-colors text-sm">{cat}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                key={book.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl hover:border-brand-gold/30 transition-all duration-300 group flex flex-col"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                  <div className="absolute top-3 left-3 z-10 flex gap-2">
                    {book.type === 'old' && (
                      <span className="px-2 py-1 bg-brand-blue text-white text-[10px] font-bold uppercase tracking-wider rounded-md">PRE-OWNED</span>
                    )}
                    {book.type === 'new' && (
                      <span className="px-2 py-1 bg-brand-gold text-brand-blue-dark text-[10px] font-bold uppercase tracking-wider rounded-md">NEW</span>
                    )}
                  </div>
                  <img 
                    src={book.image} 
                    alt={book.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay actions */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                    <button className="w-full bg-brand-gold text-brand-blue-dark font-semibold py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-gold-light transition-colors">
                      <ShoppingCart className="w-4 h-4" /> Add to Cart
                    </button>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-1 mb-2 text-brand-gold">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs font-medium text-slate-600">{book.rating}</span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-brand-blue line-clamp-2 leading-tight mb-1 group-hover:text-brand-gold-dark transition-colors">{book.title}</h3>
                  <p className="text-sm text-slate-500 mb-4">{book.author}</p>
                  
                  <div className="mt-auto flex items-end justify-between">
                    <span className="text-xl font-bold text-slate-800">₹{book.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <p className="text-lg">No books found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
