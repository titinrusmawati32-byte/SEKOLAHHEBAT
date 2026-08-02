import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  Calendar,
  User,
} from 'lucide-react';

interface AkademikViewProps {
  language: Language;
}

export const AkademikView: React.FC<AkademikViewProps> = ({ language }) => {
  const [db, setDb] = useState(getDatabase());
  const [activeTab, setActiveTab] = useState<'kurikulum' | 'fasilitas' | 'ekskul'>('kurikulum');
  const [facilityFilter, setFacilityFilter] = useState<string>('All');
  const [ekskulFilter, setEkskulFilter] = useState<string>('All');

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const schoolInfo = db.schoolInfo;
  const facilities = db.facilities;
  const extracurriculars = db.extracurriculars;

  const facilityCategories = ['All', 'Akademik', 'Seni & Olahraga', 'Sains & Tekno', 'Umum'];
  const ekskulCategories = ['All', 'Seni', 'Olahraga', 'Akademik & Sains', 'Kepemimpinan'];

  const filteredFacilities = facilities.filter(
    (item) => facilityFilter === 'All' || item.category === facilityFilter
  );

  const filteredEkskuls = extracurriculars.filter(
    (item) => ekskulFilter === 'All' || item.category === ekskulFilter
  );

  return (
    <div className="space-y-12 py-8">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-700/80 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-emerald-600">
              <BookOpen className="w-4 h-4" />
              <span>
                {language === 'ID'
                  ? 'Program Akademik & Kesiswaan'
                  : 'Academic & Student Programs'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight">
              Kurikulum Merdeka {schoolInfo.name}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Menerapkan Kurikulum Merdeka yang berfokus pada penguatan Projek Penguatan Profil Pelajar Pancasila (P5), keterampilan abad 21, dan pendidikan karakter.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex border-b border-gray-200 bg-gray-50/70 rounded-2xl overflow-hidden p-1.5">
          <button
            onClick={() => setActiveTab('kurikulum')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'kurikulum'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white'
            }`}
          >
            {language === 'ID' ? '📖 Kurikulum & Jadwal' : '📖 Curriculum & Schedule'}
          </button>
          <button
            onClick={() => setActiveTab('fasilitas')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'fasilitas'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white'
            }`}
          >
            {language === 'ID' ? '🏛️ Fasilitas Sekolah' : '🏛️ Facilities'}
          </button>
          <button
            onClick={() => setActiveTab('ekskul')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'ekskul'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white'
            }`}
          >
            {language === 'ID' ? '🏆 Ekstrakurikuler' : '🏆 Extracurriculars'}
          </button>
        </div>
      </section>

      {/* TAB 1: KURIKULUM & JADWAL */}
      {activeTab === 'kurikulum' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                Inovasi Pembelajaran
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900">
                Penerapan Kurikulum Merdeka
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {schoolInfo.name} berkomitmen menciptakan proses belajar yang menyenangkan, berorientasi pada peserta didik, serta mendorong kreativitas dan kemandirian anak.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  {
                    titleID: 'Projek Penguatan Profil Pelajar Pancasila (P5)',
                    titleEN: 'Pancasilan Learner Profile Project',
                    descID: 'Proyek tematik lintas disiplin ilmu mengenai kewirausahaan, gaya hidup berkelanjutan, dan kebhinekaan.',
                    descEN: 'Cross-curricular thematic projects on sustainability and diversity.',
                  },
                  {
                    titleID: 'Literasi Digital & Calistung Terintegrasi',
                    titleEN: 'Integrated Literacy & Numeracy',
                    descID: 'Pendampingan belajar membaca, menulis, dan berhitung dengan metode interaktif.',
                    descEN: 'Reading, writing, and math mentoring with interactive tools.',
                  },
                  {
                    titleID: 'Penguatan Pendidikan Karakter & Keagamaan',
                    titleEN: 'Character & Moral Education',
                    descID: 'Pembiasaan ibadah, kedisiplinan, serta kepedulian terhadap kebersihan lingkungan.',
                    descEN: 'Daily moral habits, discipline, and environmental care.',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">
                        {language === 'ID' ? item.titleID : item.titleEN}
                      </h4>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {language === 'ID' ? item.descID : item.descEN}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-xl space-y-6">
              <div className="flex items-center gap-3 border-b border-emerald-800 pb-4">
                <Clock className="w-6 h-6 text-amber-400" />
                <div>
                  <h3 className="font-bold text-lg text-white">
                    Jadwal Pembelajaran Harian
                  </h3>
                  <p className="text-xs text-emerald-300">
                    Senin – Jumat di Kampus {schoolInfo.name}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                {[
                  { time: '06.45 – 07.00 WIB', titleID: 'Kedatangan Siswa & Apel Pagi', titleEN: 'Student Arrival & Morning Assembly' },
                  { time: '07.00 – 07.15 WIB', titleID: 'Pembiasaan Menyanyikan Lagu Indonesia Raya & Literasi', titleEN: 'National Anthem & Reading' },
                  { time: '07.15 – 09.15 WIB', titleID: 'Sesi Pembelajaran Utama 1', titleEN: 'Core Session 1' },
                  { time: '09.15 – 09.45 WIB', titleID: 'Istirahat & Makan Sehat Bersama', titleEN: 'Healthy Snack Break' },
                  { time: '09.45 – 11.45 WIB', titleID: 'Sesi Pembelajaran 2 (Tematik / P5)', titleEN: 'Core Session 2' },
                  { time: '11.45 – 12.30 WIB', titleID: 'Istirahat Siang & Ekstrakurikuler Opsional', titleEN: 'Lunch & Extracurriculars' },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2.5 border-b border-emerald-800/60 last:border-0"
                  >
                    <span className="font-mono font-bold text-amber-300">{row.time}</span>
                    <span className="text-right text-white font-medium">
                      {language === 'ID' ? row.titleID : row.titleEN}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: FASILITAS SEKOLAH */}
      {activeTab === 'fasilitas' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-serif font-black text-gray-900">
                Fasilitas Pembelajaran {schoolInfo.name}
              </h2>
              <p className="text-xs text-gray-600">
                Lengkap dan menunjang kenyamanan serta keamanan siswa setiap hari.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {facilityCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFacilityFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    facilityFilter === cat
                      ? 'bg-emerald-700 text-white shadow'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFacilities.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={fac.image}
                      alt={fac.name[language]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 bg-emerald-800 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full shadow">
                      {fac.category}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-emerald-700 transition-colors">
                      {fac.name[language]}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {fac.description[language]}
                    </p>
                    <div className="pt-2 border-t border-gray-100">
                      <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                        Fitur Utama:
                      </h4>
                      <ul className="space-y-1.5 text-xs text-gray-700">
                        {fac.features.map((ft, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{ft[language]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: EKSTRAKURIKULER */}
      {activeTab === 'ekskul' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-serif font-black text-gray-900">
                Ekstrakurikuler & Bakat Siswa
              </h2>
              <p className="text-xs text-gray-600">
                Wadah minat, bakat, dan karakter kepemimpinan siswa.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {ekskulCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setEkskulFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    ekskulFilter === cat
                      ? 'bg-emerald-700 text-white shadow'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEkskuls.map((eks) => (
              <div
                key={eks.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={eks.image}
                      alt={eks.name[language]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-amber-400 text-emerald-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow">
                      {eks.category}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-emerald-700 transition-colors">
                      {eks.name[language]}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {eks.description[language]}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold bg-emerald-50 px-3 py-1.5 rounded-lg">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{eks.schedule[language]}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-gray-400" />
                    <span className="font-medium">{eks.coach}</span>
                  </div>
                  <span className="text-emerald-700 font-bold text-[11px] uppercase">
                    Aktif DB
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
