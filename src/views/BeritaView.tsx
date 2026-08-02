import React, { useState, useEffect } from 'react';
import { Language, NewsItem } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import { Newspaper, Search, Calendar, User, Clock, ArrowRight, X } from 'lucide-react';

interface BeritaViewProps {
  language: Language;
}

export const BeritaView: React.FC<BeritaViewProps> = ({ language }) => {
  const [db, setDb] = useState(getDatabase());
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const schoolInfo = db.schoolInfo;
  const newsArticles = db.newsArticles || [];

  const categories = ['All', 'Prestasi', 'Kegiatan', 'Akademik', 'Pengumuman'];

  const filteredNews = newsArticles.filter((article) => {
    const matchCat =
      selectedCategory === 'All' || article.category === selectedCategory;
    const matchSearch =
      article.title[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary[language].toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-12 py-8">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-700/80 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-emerald-600">
              <Newspaper className="w-4 h-4" />
              <span>
                {language === 'ID' ? 'Berita & Pengumuman Resmi' : 'Official News & Updates'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight">
              Berita & Prestasi {schoolInfo.name}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Kabar terbaru mengenai prestasi siswa, kegiatan akademik, serta informasi resmi dari sekolah.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'ID' ? 'Cari judul atau topik berita...' : 'Search news title or topic...'
              }
              className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredNews.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
            <Newspaper className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="font-bold text-gray-800 text-lg">
              {language === 'ID' ? 'Berita tidak ditemukan' : 'No news articles found'}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Coba ubah kata kunci pencarian atau pilih kategori lain.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title[language]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-emerald-800 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full shadow">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-bold text-gray-900 text-lg leading-snug group-hover:text-emerald-700 transition-colors">
                      {article.title[language]}
                    </h3>

                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                      {article.summary[language]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-4 pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                  <span className="text-gray-500 text-[11px] truncate max-w-[150px]">
                    {article.author}
                  </span>
                  <span className="inline-flex items-center gap-1 group-hover:underline">
                    <span>{language === 'ID' ? 'Baca Selengkapnya' : 'Read Article'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Full Article Reader Modal */}
      {selectedArticle && (
        <div
          onClick={() => setSelectedArticle(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl animate-fadeIn max-h-[85vh] flex flex-col border border-gray-200"
          >
            {/* Modal Header Image */}
            <div className="relative h-64 sm:h-80 shrink-0">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title[language]}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                <span className="bg-emerald-700 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full shadow">
                  {selectedArticle.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-black leading-snug">
                  {selectedArticle.title[language]}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500 border-b border-gray-100 pb-4">
                <span className="flex items-center gap-1 font-semibold text-emerald-800">
                  <User className="w-3.5 h-3.5" />
                  {selectedArticle.author}
                </span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedArticle.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedArticle.readTime}
                  </span>
                </div>
              </div>

              <div className="text-sm sm:text-base text-gray-800 leading-relaxed whitespace-pre-line font-normal">
                {selectedArticle.content[language]}
              </div>

              <div className="pt-4 border-t border-gray-200 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
                >
                  {language === 'ID' ? 'Tutup Berita' : 'Close Article'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
