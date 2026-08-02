import React, { useState, useEffect } from 'react';
import { Language, DatabaseSchema, TeacherItem, NewsItem } from '../types';
import {
  getDatabase,
  saveDatabase,
  resetDatabaseToDefaults,
  exportDatabaseJSON,
  importDatabaseJSON,
  subscribeToDatabase,
} from '../services/database';
import {
  Database,
  X,
  RefreshCw,
  Download,
  Upload,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Users,
  Newspaper,
  School,
  FileText,
  Mail,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';

interface DatabaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const DatabaseModal: React.FC<DatabaseModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const [db, setDb] = useState<DatabaseSchema>(getDatabase());
  const [activeTab, setActiveTab] = useState<
    'info' | 'teachers' | 'news' | 'ppdb' | 'messages' | 'raw'
  >('info');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Form states for adding teacher
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  const [newTeacher, setNewTeacher] = useState<{
    name: string;
    nip: string;
    education: string;
    category: 'pimpinan' | 'guru_kelas' | 'guru_bidang' | 'staf';
    roleID: string;
    photo: string;
    quoteText: string;
  }>({
    name: '',
    nip: '',
    education: '',
    category: 'guru_kelas',
    roleID: 'Guru Kelas',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    quoteText: '',
  });

  // Form states for adding news
  const [showAddNews, setShowAddNews] = useState(false);
  const [newNews, setNewNews] = useState({
    titleID: '',
    summaryID: '',
    contentID: '',
    category: 'Kegiatan' as const,
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
  });

  // Image Upload Handlers
  const handleLogoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result as string;
      setDb((prev) => ({
        ...prev,
        schoolInfo: {
          ...prev.schoolInfo,
          logoUrl: dataUrl,
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleTeacherPhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result as string;
      setNewTeacher((prev) => ({ ...prev, photo: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const handleNewsImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result as string;
      setNewNews((prev) => ({ ...prev, image: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const unsubscribe = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsubscribe();
  }, []);

  if (!isOpen) return null;

  const handleSaveSchoolInfo = (e: React.FormEvent) => {
    e.preventDefault();
    saveDatabase(db);
    setStatusMsg('Informasi sekolah berhasil diperbarui di Database!');
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleDeleteTeacher = (id: string) => {
    const updated = db.teachers.filter((t) => t.id !== id);
    const newDb = { ...db, teachers: updated };
    saveDatabase(newDb);
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacher.name) return;

    const teacherData: TeacherItem = {
      id: editingTeacherId || `t-${Date.now()}`,
      name: newTeacher.name,
      nip: newTeacher.nip || undefined,
      education: newTeacher.education || 'S1 Pendidikan',
      category: newTeacher.category,
      role: { ID: newTeacher.roleID || 'Guru Pengajar', EN: newTeacher.roleID || 'Teacher' },
      photo: newTeacher.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      quote: newTeacher.quoteText ? { ID: newTeacher.quoteText, EN: newTeacher.quoteText } : undefined,
    };

    let updatedTeachers: TeacherItem[];
    if (editingTeacherId) {
      updatedTeachers = db.teachers.map((t) => (t.id === editingTeacherId ? teacherData : t));
    } else {
      updatedTeachers = [...db.teachers, teacherData];
    }

    const newDb = { ...db, teachers: updatedTeachers };
    saveDatabase(newDb);
    setShowAddTeacher(false);
    setEditingTeacherId(null);
    setNewTeacher({
      name: '',
      nip: '',
      education: '',
      category: 'guru_kelas',
      roleID: 'Guru Kelas',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      quoteText: '',
    });
    setStatusMsg(editingTeacherId ? 'Data guru berhasil diperbarui!' : 'Guru baru berhasil ditambahkan!');
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleStartEditTeacher = (teacher: TeacherItem) => {
    setEditingTeacherId(teacher.id);
    setNewTeacher({
      name: teacher.name,
      nip: teacher.nip || '',
      education: teacher.education,
      category: teacher.category,
      roleID: teacher.role.ID,
      photo: teacher.photo,
      quoteText: teacher.quote?.ID || '',
    });
    setShowAddTeacher(true);
  };

  const handleDeleteNews = (id: string) => {
    const updated = db.newsArticles.filter((n) => n.id !== id);
    const newDb = { ...db, newsArticles: updated };
    saveDatabase(newDb);
  };

  const handleCreateNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNews.titleID) return;
    const item: NewsItem = {
      id: `news-${Date.now()}`,
      title: { ID: newNews.titleID, EN: newNews.titleID },
      summary: { ID: newNews.summaryID, EN: newNews.summaryID },
      content: { ID: newNews.contentID, EN: newNews.contentID },
      category: newNews.category,
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      image: newNews.image,
      author: 'Admin Database SDN SUMBEREJO 04',
      readTime: '3 menit',
    };
    const newDb = { ...db, newsArticles: [item, ...db.newsArticles] };
    saveDatabase(newDb);
    setShowAddNews(false);
    setNewNews({
      titleID: '',
      summaryID: '',
      contentID: '',
      category: 'Kegiatan',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    });
    setStatusMsg('Berita baru berhasil ditambahkan ke Database!');
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleReset = () => {
    if (
      window.confirm(
        'Apakah Anda yakin ingin meriset seluruh database ke data awal murni SDN SUMBEREJO 04?'
      )
    ) {
      resetDatabaseToDefaults();
      setStatusMsg('Database berhasil diriset ke versi awal SDN SUMBEREJO 04!');
      setTimeout(() => setStatusMsg(null), 3000);
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text && importDatabaseJSON(text)) {
        setStatusMsg('Database berhasil diimpor dari file JSON!');
        setTimeout(() => setStatusMsg(null), 3000);
      } else {
        alert('File JSON tidak valid!');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-5xl w-full h-[88vh] overflow-hidden shadow-2xl flex flex-col animate-fadeIn border border-gray-200">
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 text-white p-5 sm:p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center font-black shadow-md">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Local Storage & Service Database Engine</span>
              </div>
              <h2 className="text-lg sm:text-xl font-serif font-black">
                {language === 'ID'
                  ? 'Pengelola Database SDN SUMBEREJO 04'
                  : 'SDN SUMBEREJO 04 Database Manager'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Notification */}
        {statusMsg && (
          <div className="bg-emerald-100 border-b border-emerald-200 text-emerald-900 px-6 py-2.5 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 pt-3 flex items-center gap-2 overflow-x-auto text-xs font-bold text-gray-600 shrink-0">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'info'
                ? 'border-emerald-700 text-emerald-800 bg-white shadow-sm'
                : 'border-transparent hover:text-gray-900'
            }`}
          >
            <School className="w-4 h-4" />
            <span>Profil Sekolah</span>
          </button>
          <button
            onClick={() => setActiveTab('teachers')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'teachers'
                ? 'border-emerald-700 text-emerald-800 bg-white shadow-sm'
                : 'border-transparent hover:text-gray-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Guru & Staff ({db.teachers.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'news'
                ? 'border-emerald-700 text-emerald-800 bg-white shadow-sm'
                : 'border-transparent hover:text-gray-900'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Berita ({db.newsArticles.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('ppdb')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'ppdb'
                ? 'border-emerald-700 text-emerald-800 bg-white shadow-sm'
                : 'border-transparent hover:text-gray-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Pendaftar PPDB ({db.ppdbRegistrations.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'messages'
                ? 'border-emerald-700 text-emerald-800 bg-white shadow-sm'
                : 'border-transparent hover:text-gray-900'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Pesan ({db.contactMessages.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('raw')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'raw'
                ? 'border-emerald-700 text-emerald-800 bg-white shadow-sm'
                : 'border-transparent hover:text-gray-900'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Ekspor / Impor JSON</span>
          </button>
        </div>

        {/* Tab Content Area */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: SCHOOL INFO */}
          {activeTab === 'info' && (
            <form onSubmit={handleSaveSchoolInfo} className="space-y-4">
              <h3 className="text-base font-bold text-gray-900">
                Ubah Profil Sekolah di Database Utama
              </h3>

              {/* Logo Sekolah Upload Section */}
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl space-y-3">
                <label className="block text-xs font-bold text-emerald-950 uppercase">
                  Logo Resmi Sekolah (Profil Sekolah)
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-emerald-300 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
                    {db.schoolInfo.logoUrl ? (
                      <img
                        src={db.schoolInfo.logoUrl}
                        alt="Logo Sekolah"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-1">
                        <GraduationCap className="w-6 h-6 text-emerald-700 mx-auto" />
                        <span className="text-[9px] font-bold text-emerald-800">No Logo</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2 flex-1 w-full">
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Pilih File Logo (Upload Gambar)</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoFileUpload}
                          className="hidden"
                        />
                      </label>
                      {db.schoolInfo.logoUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setDb({
                              ...db,
                              schoolInfo: { ...db.schoolInfo, logoUrl: undefined },
                            })
                          }
                          className="px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg transition-colors font-semibold"
                        >
                          Hapus Logo
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      placeholder="Atau masukkan URL gambar logo (https://...)"
                      value={db.schoolInfo.logoUrl || ''}
                      onChange={(e) =>
                        setDb({
                          ...db,
                          schoolInfo: { ...db.schoolInfo, logoUrl: e.target.value },
                        })
                      }
                      className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-1.5 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Nama Sekolah
                  </label>
                  <input
                    type="text"
                    value={db.schoolInfo.name}
                    onChange={(e) =>
                      setDb({
                        ...db,
                        schoolInfo: { ...db.schoolInfo, name: e.target.value },
                      })
                    }
                    className="w-full text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    NPSN
                  </label>
                  <input
                    type="text"
                    value={db.schoolInfo.npsn}
                    onChange={(e) =>
                      setDb({
                        ...db,
                        schoolInfo: { ...db.schoolInfo, npsn: e.target.value },
                      })
                    }
                    className="w-full text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Motto Sekolah (ID)
                  </label>
                  <input
                    type="text"
                    value={db.schoolInfo.motto.ID}
                    onChange={(e) =>
                      setDb({
                        ...db,
                        schoolInfo: {
                          ...db.schoolInfo,
                          motto: { ...db.schoolInfo.motto, ID: e.target.value },
                        },
                      })
                    }
                    className="w-full text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Nomor Telepon / WA
                  </label>
                  <input
                    type="text"
                    value={db.schoolInfo.phone}
                    onChange={(e) =>
                      setDb({
                        ...db,
                        schoolInfo: { ...db.schoolInfo, phone: e.target.value },
                      })
                    }
                    className="w-full text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Alamat Lengkap
                </label>
                <textarea
                  rows={2}
                  value={db.schoolInfo.address}
                  onChange={(e) =>
                    setDb({
                      ...db,
                      schoolInfo: { ...db.schoolInfo, address: e.target.value },
                    })
                  }
                  className="w-full text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
              >
                Simpan Perubahan Sekolah
              </button>
            </form>
          )}

          {/* TAB 2: TEACHERS */}
          {activeTab === 'teachers' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-gray-900">
                  Daftar Guru & Staff ({db.teachers.length})
                </h3>
                <button
                  onClick={() => {
                    setEditingTeacherId(null);
                    setNewTeacher({
                      name: '',
                      nip: '',
                      education: '',
                      category: 'guru_kelas',
                      roleID: 'Guru Kelas',
                      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
                      quoteText: '',
                    });
                    setShowAddTeacher(!showAddTeacher);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showAddTeacher ? 'Batal' : 'Tambah Guru Baru'}</span>
                </button>
              </div>

              {showAddTeacher && (
                <form
                  onSubmit={handleSaveTeacher}
                  className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl space-y-4 shadow-sm"
                >
                  <h4 className="font-bold text-xs text-emerald-950 uppercase tracking-wider">
                    {editingTeacherId ? 'Edit Data Guru & Staf' : 'Form Tambah Guru & Staf Baru'}
                  </h4>

                  {/* Upload Foto Guru */}
                  <div className="bg-white p-3.5 rounded-xl border border-gray-200 space-y-2">
                    <label className="block text-xs font-bold text-gray-700">
                      Upload Foto Profil Guru / Staf
                    </label>
                    <div className="flex items-center gap-4">
                      <img
                        src={newTeacher.photo}
                        alt="Pratinjau Guru"
                        className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500 shadow-sm shrink-0"
                      />
                      <div className="space-y-1.5 flex-1">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Pilih Foto Guru (Upload)</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleTeacherPhotoFileUpload}
                            className="hidden"
                          />
                        </label>
                        <input
                          type="text"
                          placeholder="Atau masukkan URL foto (https://...)"
                          value={newTeacher.photo}
                          onChange={(e) =>
                            setNewTeacher({ ...newTeacher, photo: e.target.value })
                          }
                          className="w-full text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-1 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Nama Lengkap & Gelar *
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Drs. Ahmad Dahlan, M.Pd."
                        required
                        value={newTeacher.name}
                        onChange={(e) =>
                          setNewTeacher({ ...newTeacher, name: e.target.value })
                        }
                        className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        NIP / Nomor Identitas Resmi
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: 19850312 201001 1 008"
                        value={newTeacher.nip}
                        onChange={(e) =>
                          setNewTeacher({ ...newTeacher, nip: e.target.value })
                        }
                        className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Jabatan / Peran
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Wali Kelas 4 & Pembina Pramuka"
                        value={newTeacher.roleID}
                        onChange={(e) =>
                          setNewTeacher({ ...newTeacher, roleID: e.target.value })
                        }
                        className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Kategori SDM
                      </label>
                      <select
                        value={newTeacher.category}
                        onChange={(e) =>
                          setNewTeacher({
                            ...newTeacher,
                            category: e.target.value as any,
                          })
                        }
                        className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2 font-semibold"
                      >
                        <option value="pimpinan">Pimpinan Sekolah</option>
                        <option value="guru_kelas">Wali Kelas / Guru SD</option>
                        <option value="guru_bidang">Guru Bidang Studi</option>
                        <option value="staf">Staf & Perpustakaan</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Pendidikan Terakhir
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: S1 PGSD - Universitas Negeri Malang"
                        value={newTeacher.education}
                        onChange={(e) =>
                          setNewTeacher({ ...newTeacher, education: e.target.value })
                        }
                        className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Moto / Kata Mutiara Mengajar Guru
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Contoh: Mendidik anak dengan keikhlasan, keteladanan, dan kasih sayang tanpa batas."
                      value={newTeacher.quoteText}
                      onChange={(e) =>
                        setNewTeacher({ ...newTeacher, quoteText: e.target.value })
                      }
                      className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2 italic text-emerald-950"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow transition-colors"
                    >
                      {editingTeacherId ? 'Simpan Perubahan' : 'Simpan Guru ke Database'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddTeacher(false);
                        setEditingTeacherId(null);
                      }}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold rounded-xl"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {db.teachers.map((teacher) => (
                  <div
                    key={teacher.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between bg-white border border-gray-200 p-3.5 rounded-2xl text-xs gap-3 hover:border-emerald-300 transition-colors shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={teacher.photo}
                        alt={teacher.name}
                        className="w-12 h-12 rounded-full object-cover shrink-0 border border-emerald-500 shadow-sm"
                      />
                      <div className="space-y-0.5">
                        <div className="font-bold text-gray-900 text-sm flex items-center gap-2">
                          <span>{teacher.name}</span>
                          {teacher.nip && (
                            <span className="text-[10px] font-mono font-normal bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                              NIP: {teacher.nip}
                            </span>
                          )}
                        </div>
                        <div className="text-emerald-700 font-semibold">
                          {teacher.role.ID} • <span className="text-gray-500 font-normal">{teacher.education}</span>
                        </div>
                        {teacher.quote?.ID && (
                          <div className="text-[11px] italic text-emerald-900 bg-emerald-50/70 px-2.5 py-1 rounded-lg mt-1 border border-emerald-100">
                            "{teacher.quote.ID}"
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                      <button
                        onClick={() => handleStartEditTeacher(teacher)}
                        className="p-2 text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors flex items-center gap-1 font-bold"
                        title="Edit Data Guru"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span className="hidden sm:inline text-[11px]">Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteTeacher(teacher.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus Guru"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: NEWS */}
          {activeTab === 'news' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-gray-900">
                  Daftar Berita & Pengumuman ({db.newsArticles.length})
                </h3>
                <button
                  onClick={() => setShowAddNews(!showAddNews)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showAddNews ? 'Batal' : 'Tambah Berita Baru'}</span>
                </button>
              </div>

              {showAddNews && (
                <form
                  onSubmit={handleCreateNews}
                  className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl space-y-3"
                >
                  <h4 className="font-bold text-xs text-emerald-950 uppercase">
                    Form Tulis Berita Baru
                  </h4>

                  {/* Upload Foto Berita */}
                  <div className="bg-white p-3.5 rounded-xl border border-gray-200 space-y-2">
                    <label className="block text-xs font-bold text-gray-700">
                      Upload Foto Sampul Berita
                    </label>
                    <div className="flex items-center gap-4">
                      <img
                        src={newNews.image}
                        alt="Sampul Berita"
                        className="w-20 h-14 rounded-xl object-cover border border-emerald-300 shrink-0 shadow-sm"
                      />
                      <div className="space-y-1.5 flex-1">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Pilih Foto Sampul (Upload)</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleNewsImageFileUpload}
                            className="hidden"
                          />
                        </label>
                        <input
                          type="text"
                          placeholder="Atau masukkan URL foto (https://...)"
                          value={newNews.image}
                          onChange={(e) =>
                            setNewNews({ ...newNews, image: e.target.value })
                          }
                          className="w-full text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-1 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Judul Berita *"
                    required
                    value={newNews.titleID}
                    onChange={(e) =>
                      setNewNews({ ...newNews, titleID: e.target.value })
                    }
                    className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2 font-bold"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={newNews.category}
                      onChange={(e) =>
                        setNewNews({
                          ...newNews,
                          category: e.target.value as any,
                        })
                      }
                      className="text-xs bg-white border border-gray-300 rounded-xl px-3 py-2 font-bold"
                    >
                      <option value="Kegiatan">Kegiatan</option>
                      <option value="Prestasi">Prestasi</option>
                      <option value="Akademik">Akademik</option>
                      <option value="Pengumuman">Pengumuman</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Ringkasan Singkat Berita *"
                    value={newNews.summaryID}
                    onChange={(e) =>
                      setNewNews({ ...newNews, summaryID: e.target.value })
                    }
                    className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2"
                  />
                  <textarea
                    rows={4}
                    placeholder="Isi Konten Berita Lengkap *"
                    value={newNews.contentID}
                    onChange={(e) =>
                      setNewNews({ ...newNews, contentID: e.target.value })
                    }
                    className="w-full text-xs bg-white border border-gray-300 rounded-xl px-3 py-2"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-700 text-white text-xs font-bold rounded-xl shadow"
                  >
                    Simpan Berita ke Database
                  </button>
                </form>
              )}

              <div className="space-y-2">
                {db.newsArticles.map((article) => (
                  <div
                    key={article.id}
                    className="flex items-center justify-between bg-white border border-gray-200 p-3 rounded-2xl text-xs gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={article.image}
                        alt={article.title.ID}
                        className="w-14 h-10 rounded-xl object-cover shrink-0 border border-gray-200"
                      />
                      <div>
                        <div className="font-bold text-gray-900">{article.title.ID}</div>
                        <div className="text-[11px] text-gray-500">
                          {article.date} • Kategori: {article.category}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteNews(article.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                      title="Hapus Berita"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PPDB REGISTRATIONS */}
          {activeTab === 'ppdb' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-gray-900">
                Pendaftar PPDB Online Terimpan di Database ({db.ppdbRegistrations.length})
              </h3>
              {db.ppdbRegistrations.length === 0 ? (
                <p className="text-xs text-gray-500">Belum ada pendaftar baru.</p>
              ) : (
                <div className="space-y-3">
                  {db.ppdbRegistrations.map((reg) => (
                    <div
                      key={reg.id}
                      className="bg-white border border-gray-200 p-4 rounded-2xl shadow-sm text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-emerald-800 text-sm">{reg.studentName}</span>
                        <span className="bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full text-[10px] uppercase font-black">
                          {reg.status}
                        </span>
                      </div>
                      <div className="text-gray-600">
                        Orang Tua / Wali: <strong className="text-gray-800">{reg.parentName}</strong> • HP: {reg.phone}
                      </div>
                      <div className="text-gray-500 text-[11px]">
                        Target: {reg.targetGrade} • Asal Sekolah: {reg.prevSchool} • Tanggal: {reg.submittedAt}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: CONTACT MESSAGES */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-gray-900">
                Pesan Masuk dari Formulir Kontak ({db.contactMessages.length})
              </h3>
              {db.contactMessages.length === 0 ? (
                <p className="text-xs text-gray-500">Belum ada pesan masuk.</p>
              ) : (
                <div className="space-y-3">
                  {db.contactMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="bg-white border border-gray-200 p-4 rounded-2xl shadow-sm text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-emerald-800 text-sm">{msg.name}</span>
                        <span className="text-gray-400 font-mono text-[10px]">{msg.submittedAt}</span>
                      </div>
                      <div className="text-gray-600">
                        Subjek: <strong className="text-gray-800">{msg.subject}</strong> • Email: {msg.email} • Tel: {msg.phone}
                      </div>
                      <div className="bg-gray-50 p-2.5 rounded-xl text-gray-700 text-xs italic mt-2">
                        "{msg.message}"
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: RAW DB IMPORT / EXPORT */}
          {activeTab === 'raw' && (
            <div className="space-y-6">
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl space-y-3">
                <h4 className="font-serif font-black text-emerald-950 text-base">
                  Cadangkan & Impor Database SDN SUMBEREJO 04
                </h4>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Anda dapat mengunduh seluruh isi database website ini dalam format file JSON
                  atau mengunggah file JSON kustom untuk memperbarui isi website secara instan.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={exportDatabaseJSON}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Ekspor Database (.JSON)</span>
                  </button>

                  <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-emerald-600 text-emerald-800 hover:bg-emerald-50 font-bold text-xs rounded-xl shadow cursor-pointer transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>Impor File JSON</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </label>

                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow transition-colors ml-auto"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Reset Database ke Default</span>
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-xs text-gray-700 uppercase tracking-wider mb-2">
                  Pratinjau Struktur JSON Database Saat Ini:
                </h4>
                <pre className="bg-gray-900 text-emerald-400 p-4 rounded-2xl text-[11px] font-mono h-64 overflow-y-auto leading-relaxed border border-gray-800">
                  {JSON.stringify(db, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
