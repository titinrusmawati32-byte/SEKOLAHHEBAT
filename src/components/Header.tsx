import React, { useState, useEffect } from 'react';
import { NavTab, Language, SchoolInfo } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import { 
  Menu, 
  X, 
  GraduationCap, 
  Lock, 
  Sparkles,
  Database,
  BookOpen
} from 'lucide-react';

interface HeaderProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  onOpenPPDB: () => void;
  onOpenSIAP: () => void;
  onOpenDatabase?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  language,
  onToggleLanguage,
  onOpenPPDB,
  onOpenSIAP,
  onOpenDatabase,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>(getDatabase().schoolInfo);

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setSchoolInfo(getDatabase().schoolInfo);
    });
    return () => unsub();
  }, []);

  const menuItems: { id: NavTab; labelID: string; labelEN: string }[] = [
    { id: 'beranda', labelID: 'Beranda', labelEN: 'Home' },
    { id: 'profil', labelID: 'Profil', labelEN: 'Profile' },
    { id: 'sdm', labelID: 'SDM', labelEN: 'Faculty & Staff' },
    { id: 'akademik', labelID: 'Akademik', labelEN: 'Academic' },
    { id: 'galeri', labelID: 'Galeri', labelEN: 'Gallery' },
    { id: 'berita', labelID: 'Berita', labelEN: 'News' },
    { id: 'kontak', labelID: 'Kontak', labelEN: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-emerald-100 transition-all">
      {/* Top subtle bar */}
      <div className="bg-emerald-900 text-emerald-100 text-xs px-4 py-1.5 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="font-medium tracking-wide flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {language === 'ID'
                  ? 'Sekolah Dasar Negeri Unggulan • NPSN: ' + schoolInfo.npsn
                  : 'Excellence Public Elementary School • NPSN: ' + schoolInfo.npsn}
              </span>
            </span>
            <span className="text-emerald-300">|</span>
            <span className="italic">{schoolInfo.motto[language]}</span>
          </div>
          <div className="flex items-center space-x-4 font-medium">
            <button
              onClick={onOpenPPDB}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-semibold text-amber-300"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {language === 'ID' ? 'PPDB 2027/2028' : 'Admissions 2027'}
            </button>
            <span className="text-emerald-600">•</span>
            <button
              onClick={onOpenSIAP}
              className="hover:text-white transition-colors flex items-center gap-1 font-semibold"
            >
              <Lock className="w-3 h-3 text-amber-300" />
              {language === 'ID' ? 'Portal SIAP' : 'SIAP Portal'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & School Title */}
          <button
            onClick={() => {
              onSelectTab('beranda');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center space-x-3.5 text-left group focus:outline-none"
          >
            {/* Crest Icon or Uploaded Logo for SDN SUMBEREJO 04 */}
            {schoolInfo.logoUrl ? (
              <img
                src={schoolInfo.logoUrl}
                alt={schoolInfo.name}
                className="w-12 h-12 rounded-xl object-cover shadow-md group-hover:scale-105 transition-transform border border-emerald-200"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-800 to-emerald-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <div className="relative flex flex-col items-center">
                  <GraduationCap className="w-6 h-6 text-amber-300" />
                  <span className="text-[9px] font-bold tracking-wider uppercase text-emerald-100 -mt-1">
                    SDN
                  </span>
                </div>
              </div>
            )}
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                  SEKOLAH DASAR NEGERI
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                  AKREDITASI A
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-serif font-black tracking-tight text-emerald-950 group-hover:text-emerald-700 transition-colors">
                {schoolInfo.name}
              </h1>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {menuItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative px-3.5 py-2 text-sm font-semibold transition-all rounded-lg ${
                    isActive
                      ? 'text-emerald-800 bg-emerald-50/80 font-bold'
                      : 'text-gray-700 hover:text-emerald-700 hover:bg-gray-100/60'
                  }`}
                >
                  {language === 'ID' ? item.labelID : item.labelEN}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-emerald-700 rounded-full" />
                  )}
                </button>
              );
            })}

            <div className="h-4 w-px bg-gray-200 mx-2" />

            <button
              onClick={onOpenSIAP}
              className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-emerald-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm transition-all flex items-center gap-1.5"
              title="Akses Portal SIAP"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Portal SIAP</span>
            </button>
          </nav>

          {/* Language Toggle Flag Switcher */}
          <div className="hidden sm:flex items-center space-x-2 border-l border-gray-200 pl-4">
            <button
              onClick={() => onToggleLanguage('EN')}
              className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-bold transition-all ${
                language === 'EN'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
              title="Switch to English"
            >
              <span className="text-sm">🇬🇧</span>
              <span>EN</span>
            </button>
            <button
              onClick={() => onToggleLanguage('ID')}
              className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-bold transition-all ${
                language === 'ID'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
              title="Beralih ke Bahasa Indonesia"
            >
              <span className="text-sm">🇮🇩</span>
              <span>ID</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2.5 rounded-lg text-gray-700 hover:text-emerald-800 hover:bg-emerald-50 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-emerald-100 shadow-xl px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {menuItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-700 text-white font-bold shadow-sm'
                      : 'text-gray-700 hover:bg-emerald-50'
                  }`}
                >
                  {language === 'ID' ? item.labelID : item.labelEN}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-gray-100 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onOpenPPDB();
                setMobileMenuOpen(false);
              }}
              className="py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow text-center"
            >
              {language === 'ID' ? '✨ Info PPDB' : '✨ Admissions'}
            </button>
            <button
              onClick={() => {
                onOpenSIAP();
                setMobileMenuOpen(false);
              }}
              className="py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow text-center flex items-center justify-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{language === 'ID' ? 'Portal SIAP' : 'SIAP Portal'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
