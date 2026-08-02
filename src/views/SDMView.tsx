import React, { useState, useEffect } from 'react';
import { Language, TeacherItem } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import { Users, Search, GraduationCap, Quote } from 'lucide-react';

interface SDMViewProps {
  language: Language;
}

export const SDMView: React.FC<SDMViewProps> = ({ language }) => {
  const [db, setDb] = useState(getDatabase());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const schoolInfo = db.schoolInfo;
  const teachers = db.teachers;

  const filterCategories = [
    { id: 'all', labelID: 'Semua SDM', labelEN: 'All Faculty & Staff' },
    { id: 'pimpinan', labelID: 'Pimpinan Sekolah', labelEN: 'Leadership' },
    { id: 'guru_kelas', labelID: 'Wali Kelas & Guru SD', labelEN: 'Homeroom Teachers' },
    { id: 'guru_bidang', labelID: 'Guru Bidang Studi', labelEN: 'Subject Specialists' },
    { id: 'staf', labelID: 'Staf & Perpustakaan', labelEN: 'Staff & Library' },
  ];

  const filteredTeachers = teachers.filter((teacher) => {
    const matchCat =
      selectedCategory === 'all' || teacher.category === selectedCategory;
    const matchSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.role[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      (teacher.subject && teacher.subject[language].toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-12 py-8">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-700/80 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-emerald-600">
              <Users className="w-4 h-4" />
              <span>
                {language === 'ID'
                  ? 'Sumber Daya Manusia (SDM)'
                  : 'Faculty & Administrative Staff'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight">
              {language === 'ID'
                ? `Guru & Tenaga Pendidik ${schoolInfo.name}`
                : `Faculty & Staff at ${schoolInfo.name}`}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Tenaga pendidik profesional yang berdedikasi tinggi, bersertifikasi, dan siap mendidik generasi penerus bangsa.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {language === 'ID' ? cat.labelID : cat.labelEN}
              </button>
            ))}
          </div>

          {/* Search Field */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'ID' ? 'Cari nama atau mata pelajaran...' : 'Search name or subject...'
              }
              className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
          </div>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredTeachers.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="font-bold text-gray-800 text-lg">
              {language === 'ID' ? 'SDM tidak ditemukan' : 'No faculty member found'}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {language === 'ID'
                ? 'Coba gunakan kata kunci pencarian atau kategori filter lain.'
                : 'Try adjusting your search terms or filter category.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTeachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img
                      src={teacher.photo}
                      alt={teacher.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    {teacher.category === 'pimpinan' && (
                      <span className="absolute top-3 left-3 bg-amber-400 text-emerald-950 font-black text-[10px] uppercase px-3 py-1 rounded-full shadow">
                        {language === 'ID' ? 'Pimpinan' : 'Leadership'}
                      </span>
                    )}
                    {teacher.grade && (
                      <span className="absolute top-3 right-3 bg-emerald-800 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-full shadow">
                        {teacher.grade}
                      </span>
                    )}
                    {teacher.subject && (
                      <span className="absolute top-3 right-3 bg-indigo-700 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-full shadow">
                        {teacher.subject[language]}
                      </span>
                    )}
                  </div>

                  <div className="p-6 space-y-3">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg group-hover:text-emerald-700 transition-colors">
                        {teacher.name}
                      </h3>
                      <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                        {teacher.role[language]}
                      </p>
                      {teacher.nip && (
                        <p className="text-[11px] font-mono text-gray-500 mt-1">
                          NIP / ID: {teacher.nip}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-600 border-t border-gray-100 pt-3">
                      <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="truncate">{teacher.education}</span>
                    </div>

                    {teacher.quote && (
                      <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100 text-xs italic text-emerald-900 flex gap-2">
                        <Quote className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>"{teacher.quote[language]}"</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-4 pt-2 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-medium">
                  <span>{schoolInfo.name}</span>
                  <span className="text-emerald-700 font-bold">• Terverifikasi DB</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
