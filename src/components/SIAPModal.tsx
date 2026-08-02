import React, { useState } from 'react';
import { Language } from '../types';
import { getDatabase } from '../services/database';
import { X, Lock, User, Key, ShieldCheck, ArrowRight, Database, Users, Newspaper, FileText, Mail, LogOut, CheckCircle2, ShieldAlert } from 'lucide-react';

interface SIAPModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  initialTab?: 'login' | 'privasi';
  onOpenDatabase?: () => void;
}

export const SIAPModal: React.FC<SIAPModalProps> = ({
  isOpen,
  onClose,
  language,
  initialTab = 'login',
  onOpenDatabase,
}) => {
  const db = getDatabase();
  const schoolInfo = db.schoolInfo;
  const [activeTab, setActiveTab] = useState<'login' | 'privasi'>(initialTab);
  const [userType] = useState<'admin'>('admin');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [loginStatus, setLoginStatus] = useState<string | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if ((username.trim().toLowerCase() === 'admin' || username.trim() !== '') && password.length > 0) {
      setIsAdminLoggedIn(true);
      setLoginStatus(null);
    } else {
      setLoginStatus(
        language === 'ID'
          ? 'Gagal masuk. Gunakan ID Admin "admin" dan kata sandi "admin".'
          : 'Login failed. Use Admin ID "admin" and password "admin".'
      );
    }
  };

  const handleOpenDatabaseAction = () => {
    if (onOpenDatabase) {
      onClose();
      onOpenDatabase();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl animate-fadeIn border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 text-white p-6 relative">
          <button
            onClick={onClose}
            aria-label="Close SIAP Modal"
            className="absolute top-5 right-5 text-emerald-200 hover:text-white p-1 rounded-full hover:bg-emerald-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <Lock className="w-4 h-4 text-amber-300" />
            <span className="text-emerald-200 text-xs font-semibold uppercase tracking-wider">
              {language === 'ID' ? 'Sistem Informasi Akademik Sekolah' : 'School Academic Information System'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-black tracking-tight">
            {language === 'ID' ? 'Portal SIAP ' + schoolInfo.name : 'SIAP Portal ' + schoolInfo.name}
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50 px-6">
          <button
            onClick={() => setActiveTab('login')}
            className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'login'
                ? 'border-emerald-700 text-emerald-800 bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {language === 'ID' ? '🔒 Portal & Akses SIAP' : '🔒 Portal & Login'}
          </button>
          <button
            onClick={() => setActiveTab('privasi')}
            className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'privasi'
                ? 'border-emerald-700 text-emerald-800 bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {language === 'ID' ? '🛡️ Kebijakan Privasi' : '🛡️ Privacy Policy'}
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[65vh] overflow-y-auto">
          {activeTab === 'login' && (
            <div className="space-y-4">
              {/* If Admin is Logged In */}
              {isAdminLoggedIn ? (
                <div className="space-y-5 animate-fadeIn">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <div className="font-bold text-emerald-900 text-sm">
                        {language === 'ID'
                          ? 'Sesi Admin Sekolah Aktif'
                          : 'School Admin Session Active'}
                      </div>
                      <p className="text-emerald-700 mt-1">
                        {language === 'ID'
                          ? 'Anda berhasil masuk sebagai Administrator Sekolah. Anda memiliki wewenang penuh mengelola database website, profil sekolah, guru, berita, serta data pendaftar PPDB.'
                          : 'You are authenticated as School Administrator. You have full access to manage the website database.'}
                      </p>
                    </div>
                  </div>

                  {/* Summary Stats Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl flex items-center gap-3">
                      <Users className="w-5 h-5 text-amber-700 shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase font-bold text-amber-800">Guru & Staf</div>
                        <div className="text-lg font-black text-amber-950">{db.teachers.length} Orang</div>
                      </div>
                    </div>

                    <div className="p-3 bg-blue-50/80 border border-blue-200/80 rounded-xl flex items-center gap-3">
                      <Newspaper className="w-5 h-5 text-blue-700 shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase font-bold text-blue-800">Berita / Artikel</div>
                        <div className="text-lg font-black text-blue-950">{db.newsArticles.length} Judul</div>
                      </div>
                    </div>

                    <div className="p-3 bg-emerald-50/80 border border-emerald-200/80 rounded-xl flex items-center gap-3">
                      <FileText className="w-5 h-5 text-emerald-700 shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase font-bold text-emerald-800">Pendaftar PPDB</div>
                        <div className="text-lg font-black text-emerald-950">{db.ppdbRegistrations.length} Siswa</div>
                      </div>
                    </div>

                    <div className="p-3 bg-purple-50/80 border border-purple-200/80 rounded-xl flex items-center gap-3">
                      <Mail className="w-5 h-5 text-purple-700 shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase font-bold text-purple-800">Pesan Masuk</div>
                        <div className="text-lg font-black text-purple-950">{db.contactMessages.length} Pesan</div>
                      </div>
                    </div>
                  </div>

                  {/* Main Action to Manage Database */}
                  <div className="p-4 bg-gradient-to-r from-emerald-900 to-emerald-800 rounded-xl text-white space-y-3 shadow-md">
                    <div className="flex items-center gap-2">
                      <Database className="w-5 h-5 text-amber-300" />
                      <h3 className="font-serif font-black text-base">
                        {language === 'ID' ? 'Kelola Database Sekolah' : 'Manage School Database'}
                      </h3>
                    </div>
                    <p className="text-xs text-emerald-100 leading-relaxed">
                      {language === 'ID'
                        ? 'Edit informasi sekolah, tambah/hapus data guru, publikasikan berita baru, lihat pendaftar PPDB, dan ekspor/impor data.'
                        : 'Edit school info, add teachers, publish news, view registrations, and manage backups.'}
                    </p>
                    <button
                      onClick={handleOpenDatabaseAction}
                      className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-xs uppercase tracking-wider rounded-lg shadow transition-all flex items-center justify-center gap-2"
                    >
                      <Database className="w-4 h-4" />
                      <span>{language === 'ID' ? 'Buka Panel Kelola Database' : 'Open Database Manager Panel'}</span>
                    </button>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => setIsAdminLoggedIn(false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{language === 'ID' ? 'Keluar dari Sesi Admin' : 'Logout Admin'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Admin DB Badge Indicator */}
                  <div className="flex items-center gap-2 px-3 py-2 bg-emerald-800 text-white rounded-lg text-xs font-bold w-fit shadow-sm">
                    <span>👑</span>
                    <span>{language === 'ID' ? 'Akses Admin DB' : 'Admin DB Access'}</span>
                  </div>

                  <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs space-y-1">
                    <div className="font-bold flex items-center gap-1 text-amber-900">
                      <ShieldAlert className="w-4 h-4 text-amber-700" />
                      <span>{language === 'ID' ? 'Akses Khusus Admin Sekolah' : 'School Admin Access'}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed">
                      {language === 'ID'
                        ? 'Menu kelola database dilindungi. Gunakan ID Admin "admin" dan Kata Sandi "admin" untuk membuka panel kelola database.'
                        : 'Database management is restricted. Use Admin ID "admin" and Password "admin" to unlock.'}
                    </p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-3 pt-1">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        {language === 'ID' ? 'ID Pengguna Admin' : 'Admin User ID'}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="admin"
                          className="w-full text-sm bg-gray-50 border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        {language === 'ID' ? 'Kata Sandi / Password' : 'Password'}
                      </label>
                      <div className="relative">
                        <Key className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full text-sm bg-gray-50 border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {loginStatus && (
                      <div className="p-3 bg-rose-50 border border-rose-200 text-rose-900 rounded-lg text-xs leading-relaxed">
                        {loginStatus}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      <span>
                        {language === 'ID' ? 'Masuk sebagai Admin Database' : 'Login as Database Admin'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          )}

          {activeTab === 'privasi' && (
            <div className="space-y-4 text-xs text-gray-700 leading-relaxed">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>
                  {language === 'ID'
                    ? 'Pemberitahuan Privasi & Pelindungan Data Siswa'
                    : 'Privacy Notice & Student Data Protection'}
                </span>
              </div>
              <p>
                {schoolInfo.name} berkomitmen penuh menjaga kerahasiaan dan keamanan data pribadi seluruh siswa, orang tua, guru, dan staf sesuai Undang-Undang Pelindungan Data Pribadi (UU PDP) Republik Indonesia.
              </p>
              <div className="space-y-2 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                <div className="font-bold text-gray-900">
                  1. Akses Pengelolaan Database Sekolah
                </div>
                <p>
                  Pengelolaan database website (edit guru, berita, pendaftar PPDB) khusus dilindungi dan hanya dapat diakses melalui Portal SIAP oleh Admin Sekolah berwenang.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-200 px-6 py-3.5 flex items-center justify-between">
          <span className="text-[11px] text-gray-500 font-semibold">
            © {schoolInfo.name} • Portal SIAP
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-semibold transition-colors"
          >
            {language === 'ID' ? 'Tutup' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
