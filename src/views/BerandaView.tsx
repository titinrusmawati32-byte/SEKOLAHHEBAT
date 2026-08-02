import React, { useState, useEffect } from 'react';
import { Language, NavTab, SchoolInfo, HeroSlide, CoreValueItem, NewsItem, TeacherItem } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import {
  Sparkles,
  Award,
  Calendar,
  ArrowRight,
  Heart,
  ShieldCheck,
  Lightbulb,
  Sprout,
  BookOpen,
  Building,
} from 'lucide-react';

interface BerandaViewProps {
  language: Language;
  onSelectTab: (tab: NavTab) => void;
  onOpenPPDB: () => void;
}

export const BerandaView: React.FC<BerandaViewProps> = ({
  language,
  onSelectTab,
  onOpenPPDB,
}) => {
  const [db, setDb] = useState(getDatabase());
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const heroSlides = db.heroSlides || [];
  const coreValues = db.coreValues || [];
  const newsArticles = db.newsArticles || [];
  const schoolInfo = db.schoolInfo;
  const principal = db.teachers.find((t) => t.role.ID.toLowerCase().includes('kepala sekolah')) || db.teachers[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartHandshake':
        return <Heart className="w-6 h-6 text-emerald-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      case 'Lightbulb':
        return <Lightbulb className="w-6 h-6 text-emerald-600" />;
      case 'Sprout':
        return <Sprout className="w-6 h-6 text-emerald-600" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-emerald-600" />;
      default:
        return <Award className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <div className="space-y-16 pb-12">
      {/* 1. HERO SECTION FOR SDN SUMBEREJO 04 */}
      <section className="relative overflow-hidden bg-emerald-950">
        <div className="relative h-[480px] sm:h-[580px] lg:h-[640px] w-full overflow-hidden">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title[language]}
                className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/30 to-transparent" />
            </div>
          ))}

          {/* Hero Content Overlay */}
          <div className="absolute bottom-10 left-0 right-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md text-emerald-900 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {language === 'ID'
                    ? 'Sekolah Dasar Negeri Unggulan • NPSN ' + schoolInfo.npsn
                    : 'Excellence Public Elementary School'}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white tracking-tight leading-tight drop-shadow-md">
                {heroSlides[currentSlide]?.title[language] || schoolInfo.name}
              </h1>
              <p className="text-sm sm:text-base text-emerald-100 leading-relaxed max-w-2xl drop-shadow">
                {heroSlides[currentSlide]?.subtitle[language]}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={onOpenPPDB}
                  className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-xl transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {language === 'ID' ? 'Daftar PPDB Online' : 'Apply Admissions'}
                  </span>
                </button>
                <button
                  onClick={() => {
                    onSelectTab('profil');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/40 font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  {language === 'ID' ? 'Mengenal Sekolah Kami' : 'Explore Our School'}
                </button>
              </div>
            </div>
          </div>

          {/* Slide indicators */}
          <div className="absolute bottom-4 right-6 z-20 flex items-center gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide
                    ? 'w-8 bg-amber-400'
                    : 'w-2.5 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>

        {/* PROMINENT PPDB BANNER */}
        <div className="bg-[#158028] text-white py-5 px-4 shadow-inner text-center">
          <button
            onClick={onOpenPPDB}
            className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 group focus:outline-none"
          >
            <span className="text-base sm:text-xl font-extrabold uppercase tracking-wide group-hover:text-amber-300 transition-colors">
              PENERIMAAN PESERTA DIDIK BARU (PPDB) {db.ppdbInfo.year} — GRATIS
            </span>
            <span className="inline-flex items-center gap-1 text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full font-bold uppercase tracking-wider transition-all">
              <span>{language === 'ID' ? 'Formulir Online' : 'Online Form'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </section>

      {/* 2. CORE VALUES / PILAR SEKOLAH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
            {language === 'ID' ? 'Pilar Kurikulum Merdeka' : 'Core Pillars'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 mt-2">
            {language === 'ID' ? 'Pilar Karakter SDN SUMBEREJO 04' : 'School Character Pillars'}
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            {language === 'ID'
              ? 'Menanamkan Profil Pelajar Pancasila, kedisiplinan, berwawasan lingkungan, dan kecerdasan digital.'
              : 'Instilling Pancasila learner profile, discipline, environmental awareness, and digital literacy.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val) => (
            <div
              key={val.id}
              className="bg-white rounded-2xl p-6 border border-emerald-100/80 shadow-sm hover:shadow-lg transition-all group relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                {getIcon(val.icon)}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-emerald-800 transition-colors">
                {val.title[language]}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {val.desc[language]}
              </p>
              <div className="absolute top-4 right-4 text-emerald-100 font-serif font-black text-3xl select-none">
                {val.code}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PRINCIPAL WELCOME & SCHOOL MOTTO MESSAGE */}
      {principal && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center relative z-10">
              <div className="lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="relative">
                  <img
                    src={principal.photo}
                    alt={principal.name}
                    className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl object-cover border-4 border-amber-400 shadow-xl"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-amber-400 text-emerald-950 text-[10px] font-black px-2.5 py-1 rounded-lg uppercase shadow">
                    SDN 04
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="font-bold text-lg text-white">{principal.name}</h3>
                  <p className="text-xs text-emerald-200">{principal.role[language]}</p>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-4">
                <div className="inline-flex items-center gap-2 bg-emerald-800/80 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-700">
                  <span>
                    {language === 'ID'
                      ? '🌸 Sambutan Kepala Sekolah'
                      : '🌸 Principal Welcome Message'}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
                  "{principal.quote?.[language]}"
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                  {language === 'ID'
                    ? `${schoolInfo.name} berdedikasi menciptakan lingkungan belajar yang ramah anak, bersih, dan berprestasi. Melalui Kurikulum Merdeka dan pembiasaan Projek Penguatan Profil Pelajar Pancasila (P5), kami membimbing setiap peserta didik untuk tumbuh menjadi generasi unggul dan berakhlak mulia.`
                    : `${schoolInfo.name} is dedicated to creating a child-friendly, clean, and achievement-oriented learning environment.`}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      onSelectTab('profil');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs px-4 py-2 rounded-xl transition-colors"
                  >
                    <span>{language === 'ID' ? 'Baca Profil Lengkap' : 'Read Full Profile'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. QUICK CAMPUS STATISTICS */}
      <section className="bg-emerald-50/70 border-y border-emerald-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100">
              <div className="text-2xl sm:text-3xl font-black text-emerald-800 font-serif">
                {schoolInfo.accreditation}
              </div>
              <div className="text-xs font-bold text-gray-700 mt-1">
                {language === 'ID' ? 'Akreditasi Sekolah' : 'School Accreditation'}
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5">
                BAN-S/M Kemendikbud
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100">
              <div className="text-2xl sm:text-3xl font-black text-emerald-800 font-serif">
                {schoolInfo.npsn}
              </div>
              <div className="text-xs font-bold text-gray-700 mt-1">
                {language === 'ID' ? 'NPSN Resmi' : 'Official NPSN'}
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5">
                Kementerian Pendidikan
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100">
              <div className="text-2xl sm:text-3xl font-black text-emerald-800 font-serif">
                {db.extracurriculars.length}+
              </div>
              <div className="text-xs font-bold text-gray-700 mt-1">
                {language === 'ID' ? 'Ekstrakurikuler' : 'Extracurriculars'}
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5">
                Pramuka, Drumband, Pencak Silat
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100">
              <div className="text-2xl sm:text-3xl font-black text-emerald-800 font-serif">
                100%
              </div>
              <div className="text-xs font-bold text-gray-700 mt-1">
                {language === 'ID' ? 'Database Terhubung' : 'Connected DB'}
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5">
                Real-time Data Sync
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LATEST NEWS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              {language === 'ID' ? 'Kabar Terbaru' : 'Latest Updates'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 mt-2">
              {language === 'ID'
                ? 'Berita & Kegiatan ' + schoolInfo.name
                : 'School News & Activities'}
            </h2>
          </div>
          <button
            onClick={() => {
              onSelectTab('berita');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800"
          >
            <span>{language === 'ID' ? 'Lihat Semua Berita' : 'View All News'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsArticles.slice(0, 3).map((news) => (
            <article
              key={news.id}
              onClick={() => {
                onSelectTab('berita');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title[language]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-emerald-800 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shadow">
                    {news.category}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{news.date}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-base leading-snug group-hover:text-emerald-700 transition-colors">
                    {news.title[language]}
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-2">
                    {news.summary[language]}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-4 pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                <span>{language === 'ID' ? 'Baca Selengkapnya' : 'Read Article'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION FOR GALLERY & ACADEMICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {language === 'ID' ? 'Fasilitas & Lingkungan' : 'Facilities & Environment'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold">
              {language === 'ID'
                ? 'Jelajahi Fasilitas Pembelajaran ' + schoolInfo.name
                : 'Explore Learning Facilities at ' + schoolInfo.name}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
              Saksikan suasana ruang kelas ber-AC, perpustakaan digital, taman hidroponik, dan lapangan olahraga sekolah kami.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onSelectTab('galeri');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-transform hover:scale-105"
            >
              {language === 'ID' ? '📸 Lihat Galeri Foto' : '📸 View Photo Gallery'}
            </button>
            <button
              onClick={() => {
                onSelectTab('akademik');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-white/30 transition-all"
            >
              {language === 'ID' ? '📚 Program Akademik' : '📚 Academic Programs'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
