import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import {
  History as HistoryIcon,
  Target,
  Compass,
  Music,
  Sparkles,
  BookOpen,
  Award,
} from 'lucide-react';

interface ProfilViewProps {
  language: Language;
}

export const ProfilView: React.FC<ProfilViewProps> = ({ language }) => {
  const [db, setDb] = useState(getDatabase());

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const schoolInfo = db.schoolInfo;
  const hymne = db.hymne || {
    title: 'Mars SDN SUMBEREJO 04',
    composer: 'Tim Pendidik SDN SUMBEREJO 04',
    lyrics: {
      ID: 'Derap langkah nan tegas dan pasti...',
      EN: 'With firm and confident steps...',
    },
  };

  const visionText = schoolInfo.vision ? schoolInfo.vision[language] : '';
  const missionList = schoolInfo.mission || [];

  return (
    <div className="space-y-16 py-8">
      {/* Page Title Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-700/80 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-emerald-600">
              <HistoryIcon className="w-4 h-4" />
              <span>
                {language === 'ID' ? 'Profil & Identitas Sekolah' : 'School Profile & Identity'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight">
              {language === 'ID'
                ? `Profil ${schoolInfo.name}`
                : `Profile of ${schoolInfo.name}`}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Mendidik putra-putri bangsa dengan Kurikulum Merdeka, pembiasaan karakter luhur, berbudaya, dan ramah lingkungan.
            </p>
          </div>
        </div>
      </section>

      {/* 1. SEJARAH SEKOLAH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              {language === 'ID' ? 'Identitas Resmi' : 'Official Identity'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900">
              {schoolInfo.name}
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              {schoolInfo.name} adalah sekolah dasar negeri unggulan di bawah naungan Dinas Pendidikan yang berfokus pada pengembangan akademis, kreativitas, dan pembentukan karakter peserta didik.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Dengan akreditasi {schoolInfo.accreditation} dan NPSN {schoolInfo.npsn}, sekolah kami dilengkapi fasilitas belajar modern, perpustakaan digital, taman sekolah yang asri, serta ragam ekstrakurikuler.
            </p>
            <div className="flex items-center gap-6 pt-2">
              <div className="border-l-4 border-amber-400 pl-4">
                <div className="font-serif font-bold text-xl text-emerald-900">{schoolInfo.npsn}</div>
                <div className="text-xs text-gray-600">NPSN Resmi</div>
              </div>
              <div className="border-l-4 border-amber-400 pl-4">
                <div className="font-serif font-bold text-xl text-emerald-900">{schoolInfo.accreditation}</div>
                <div className="text-xs text-gray-600">Akreditasi BAN-S/M</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80"
                alt="Gedung Sekolah SDN SUMBEREJO 04"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-emerald-900 text-white p-5 rounded-2xl shadow-xl border border-emerald-700 max-w-xs">
              <div className="flex items-center gap-2 font-bold text-amber-300 text-sm mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Lingkungan Asri</span>
              </div>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Suasana sekolah yang bersih, hijau, dan aman bagi tumbuh kembang anak.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISI, MISI */}
      <section className="bg-emerald-50/80 border-y border-emerald-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Visi */}
            <div className="bg-white rounded-3xl p-8 border border-emerald-200/80 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-black text-gray-900">
                {language === 'ID' ? 'Visi Sekolah' : 'Our Vision'}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                "{visionText}"
              </p>
            </div>

            {/* Misi */}
            <div className="bg-white rounded-3xl p-8 border border-emerald-200/80 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-black text-gray-900">
                {language === 'ID' ? 'Misi Sekolah' : 'Our Mission'}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                {missionList.map((m, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
                    <span>{m[language]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MARS / HYMNE SEKOLAH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-emerald-200 p-8 sm:p-12 shadow-sm text-center max-w-3xl mx-auto space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
            <Music className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Lagu Kebanggaan Sekolah
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 mt-1">
              {hymne.title}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Pencipta: {hymne.composer}
            </p>
          </div>
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-6 text-sm text-emerald-950 font-serif italic whitespace-pre-line leading-relaxed">
            {hymne.lyrics[language]}
          </div>
        </div>
      </section>
    </div>
  );
};
