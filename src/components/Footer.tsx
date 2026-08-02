import React, { useState, useEffect } from 'react';
import { NavTab, Language, SchoolInfo } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  HeartHandshake,
  Facebook,
  Instagram,
  Youtube,
  Clock,
  ShieldCheck,
  Database,
  Lock,
} from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  language: Language;
  onOpenPPDB: () => void;
  onOpenSIAP: () => void;
  onOpenDatabase?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  language,
  onOpenPPDB,
  onOpenSIAP,
  onOpenDatabase,
}) => {
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>(getDatabase().schoolInfo);

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setSchoolInfo(getDatabase().schoolInfo);
    });
    return () => unsub();
  }, []);

  return (
    <footer className="bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-white border-t-4 border-amber-400">
      {/* Upper callout strip */}
      <div className="bg-emerald-800/80 border-b border-emerald-700/60 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-serif font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <HeartHandshake className="w-6 h-6 text-amber-400 shrink-0" />
              <span>
                {language === 'ID'
                  ? 'Mencetak Generasi Unggul, Berkarakter & Peduli Lingkungan'
                  : 'Cultivating Excellent, Character-Driven & Ecological Youth'}
              </span>
            </h3>
            <p className="text-sm text-emerald-100 mt-1">
              {language === 'ID'
                ? 'Mari bergandeng tangan mendidik putra-putri bangsa di SDN SUMBEREJO 04.'
                : 'Join hands in educating our future leaders at SDN SUMBEREJO 04.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenPPDB}
              className="px-5 py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-emerald-500 shadow transition-colors"
            >
              {language === 'ID' ? '✨ Informasi PPDB' : '✨ Admissions'}
            </button>
            <button
              onClick={onOpenSIAP}
              className="px-5 py-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center gap-1.5"
            >
              <Lock className="w-4 h-4" />
              <span>{language === 'ID' ? 'Portal SIAP' : 'SIAP Portal'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {schoolInfo.logoUrl ? (
                <img
                  src={schoolInfo.logoUrl}
                  alt={schoolInfo.name}
                  className="w-12 h-12 rounded-xl object-cover shadow-md border border-emerald-500/50"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-600 flex items-center justify-center text-white shadow-md border border-emerald-500/50">
                  <div className="relative flex flex-col items-center">
                    <GraduationCap className="w-6 h-6 text-amber-300" />
                    <span className="text-[8px] font-bold tracking-wider uppercase text-emerald-100 -mt-1">
                      SDN
                    </span>
                  </div>
                </div>
              )}
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                  SEKOLAH DASAR NEGERI
                </span>
                <h4 className="text-lg font-serif font-black tracking-tight text-white">
                  {schoolInfo.name}
                </h4>
              </div>
            </div>

            <p className="text-xs text-emerald-200 leading-relaxed italic">
              "{schoolInfo.motto[language]}"
            </p>

            <div className="pt-2">
              <span className="inline-block bg-emerald-800/80 text-emerald-200 border border-emerald-600/60 text-[11px] font-bold px-2.5 py-1 rounded-full">
                🏆 {schoolInfo.accreditation}
              </span>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={schoolInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-100 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={schoolInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-100 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={schoolInfo.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-100 flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h5 className="font-serif font-bold text-sm uppercase tracking-wider text-amber-300 mb-4 border-b border-emerald-800 pb-2">
              {language === 'ID' ? 'Navigasi Utama' : 'Quick Navigation'}
            </h5>
            <ul className="space-y-2.5 text-xs text-emerald-100">
              {[
                { id: 'beranda', labelID: 'Beranda (Home)', labelEN: 'Home' },
                { id: 'profil', labelID: 'Profil Sekolah & Visi Misi', labelEN: 'Profile & Vision' },
                { id: 'sdm', labelID: 'SDM (Guru & Staf)', labelEN: 'Faculty & Staff' },
                { id: 'akademik', labelID: 'Akademik & Ekstrakurikuler', labelEN: 'Academics & Activities' },
                { id: 'galeri', labelID: 'Galeri Foto & Lingkungan', labelEN: 'Photo Gallery' },
                { id: 'berita', labelID: 'Berita & Pengumuman', labelEN: 'News & Events' },
                { id: 'kontak', labelID: 'Kontak & Lokasi', labelEN: 'Contact & Location' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      onSelectTab(link.id as NavTab);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-emerald-400">›</span>
                    <span>{language === 'ID' ? link.labelID : link.labelEN}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Jam Operasional & Layanan */}
          <div>
            <h5 className="font-serif font-bold text-sm uppercase tracking-wider text-amber-300 mb-4 border-b border-emerald-800 pb-2">
              {language === 'ID' ? 'Jam Operasional Sekolah' : 'School Hours'}
            </h5>
            <ul className="space-y-3 text-xs text-emerald-100">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">
                    {language === 'ID' ? 'Senin – Jumat:' : 'Monday – Friday:'}
                  </div>
                  <div>07.00 – 15.00 WIB</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">
                    {language === 'ID' ? 'Sabtu (Ekskul & Pramuka):' : 'Saturday (Extracurriculars):'}
                  </div>
                  <div>07.30 – 12.00 WIB</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">
                    {language === 'ID' ? 'Database Terhubung:' : 'Connected Database:'}
                  </div>
                  <div>Local Storage & Dynamic Schema</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Alamat */}
          <div>
            <h5 className="font-serif font-bold text-sm uppercase tracking-wider text-amber-300 mb-4 border-b border-emerald-800 pb-2">
              {language === 'ID' ? 'Alamat & Kontak' : 'Address & Contact'}
            </h5>
            <ul className="space-y-3 text-xs text-emerald-100">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{schoolInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{schoolInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{schoolInfo.email}</span>
              </li>
            </ul>

            <div className="mt-4">
              <a
                href={`https://wa.me/${schoolInfo.whatsapp.replace(/[^0-9]/g, '')}?text=Halo%20SDN%20SUMBEREJO%2004%2C%20saya%20ingin%20berkonsultasi.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1ebd5a] text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow transition-colors"
              >
                <span>💬 WhatsApp Sekolah</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & database info */}
        <div className="mt-12 pt-6 border-t border-emerald-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-300">
          <div>
            © {new Date().getFullYear()} {schoolInfo.name}.{' '}
            {language === 'ID' ? 'Hak Cipta Dilindungi.' : 'All Rights Reserved.'}
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenSIAP}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-bold text-amber-400"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{language === 'ID' ? 'Portal SIAP' : 'SIAP Portal'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
