import React, { useState, useEffect } from 'react';
import { Language, GalleryItem } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import { ImageIcon, X, ZoomIn, Calendar } from 'lucide-react';

interface GaleriViewProps {
  language: Language;
}

export const GaleriView: React.FC<GaleriViewProps> = ({ language }) => {
  const [db, setDb] = useState(getDatabase());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const schoolInfo = db.schoolInfo;
  const galleryItems = db.galleryItems || [];

  const categories = [
    { id: 'all', labelID: 'Semua Foto & Video', labelEN: 'All Photos & Videos' },
    { id: 'lingkungan', labelID: '🌿 Lingkungan & Taman', labelEN: '🌿 Garden & Campus' },
    { id: 'seni', labelID: '🎨 Kesenian & Budaya', labelEN: '🎨 Arts & Culture' },
    { id: 'upacara', labelID: '🇮🇩 Upacara & Sains', labelEN: '🇮🇩 Ceremonies & Science' },
    { id: 'olahraga', labelID: '🏀 Olahraga & Ekskul', labelEN: '🏀 Sports & Activities' },
  ];

  const filteredItems = galleryItems.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory
  );

  return (
    <div className="space-y-12 py-8">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-700/80 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-emerald-600">
              <ImageIcon className="w-4 h-4" />
              <span>
                Galeri Foto & Lingkungan Sekolah
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight">
              Galeri {schoolInfo.name}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Dokumentasi kegiatan siswa, fasilitas sekolah, dan momen kebersamaan di kampus kami.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white shadow'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {language === 'ID' ? cat.labelID : cat.labelEN}
            </button>
          ))}
        </div>
      </section>

      {/* Photo Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                  src={item.url}
                  alt={item.title[language]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/90 text-gray-900 p-3 rounded-full shadow-lg">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
                <span className="absolute top-3 left-3 bg-emerald-800 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shadow">
                  {item.category}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-base group-hover:text-emerald-700 transition-colors">
                  {item.title[language]}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {item.description[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl animate-fadeIn relative border border-gray-200"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[60vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={selectedImage.url}
                alt={selectedImage.title[language]}
                className="w-full h-full object-contain max-h-[60vh]"
              />
            </div>
            <div className="p-6 space-y-2 bg-white">
              <div className="flex items-center justify-between">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {selectedImage.category}
                </span>
                <span className="text-xs text-gray-500">{selectedImage.date}</span>
              </div>
              <h3 className="text-xl font-serif font-black text-gray-900">
                {selectedImage.title[language]}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {selectedImage.description[language]}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
