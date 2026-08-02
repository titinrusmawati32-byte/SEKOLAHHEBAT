import React, { useState } from 'react';
import { Language } from '../types';
import { getDatabase, addPPDBRegistration } from '../services/database';
import { X, CheckCircle2, Calendar, FileText, Phone, Send, Download } from 'lucide-react';

interface PPDBModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const PPDBModal: React.FC<PPDBModalProps> = ({ isOpen, onClose, language }) => {
  const schoolInfo = getDatabase().schoolInfo;
  const ppdbData = getDatabase().ppdbInfo;

  const [activeTab, setActiveTab] = useState<'info' | 'alur' | 'daftar'>('info');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    nik: '',
    phone: '',
    email: '',
    targetGrade: 'Kelas 1',
    prevSchool: '',
  });

  if (!isOpen) return null;

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPPDBRegistration(formData);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        studentName: '',
        parentName: '',
        nik: '',
        phone: '',
        email: '',
        targetGrade: 'Kelas 1',
        prevSchool: '',
      });
      setActiveTab('info');
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-fadeIn border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-700 text-white p-6 relative">
          <button
            onClick={onClose}
            aria-label="Close PPDB Modal"
            className="absolute top-5 right-5 text-emerald-200 hover:text-white p-1 rounded-full hover:bg-emerald-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-amber-400 text-emerald-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              PPDB {ppdbData.year}
            </span>
            <span className="text-emerald-200 text-xs font-semibold">
              • {ppdbData.status === 'Buka' ? 'Pendaftaran Dibuka' : 'Open for Admission'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-black tracking-tight">
            {language === 'ID'
              ? 'Penerimaan Peserta Didik Baru ' + schoolInfo.name
              : 'New Student Admissions ' + schoolInfo.name}
          </h2>
          <p className="text-sm text-emerald-100 mt-1">
            {language === 'ID'
              ? 'Proses pendaftaran mudah, transparan, dan terhubung langsung dengan Database sekolah.'
              : 'Easy and transparent registration process stored directly in our database.'}
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex border-b border-gray-200 bg-gray-50/60 px-6">
          <button
            onClick={() => setActiveTab('info')}
            className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'info'
                ? 'border-emerald-700 text-emerald-800 bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {language === 'ID' ? '📋 Syarat & Periode' : '📋 Requirements & Dates'}
          </button>
          <button
            onClick={() => setActiveTab('alur')}
            className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'alur'
                ? 'border-emerald-700 text-emerald-800 bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {language === 'ID' ? '🚀 Alur Pendaftaran' : '🚀 Admission Flow'}
          </button>
          <button
            onClick={() => setActiveTab('daftar')}
            className={`py-3 px-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'daftar'
                ? 'border-emerald-700 text-emerald-800 bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {language === 'ID' ? '✍️ Form PPDB Online' : '✍️ Online Registration'}
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'info' && (
            <div className="space-y-6">
              {/* Registration period banner */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
                <Calendar className="w-6 h-6 text-emerald-700 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    {language === 'ID' ? 'Jadwal Pendaftaran PPDB' : 'Admission Schedule'}
                  </h4>
                  <p className="text-sm font-semibold text-emerald-950">
                    {ppdbData.registrationPeriod[language]}
                  </p>
                </div>
              </div>

              {/* Requirements Checklist */}
              <div>
                <h3 className="font-bold text-gray-900 text-base mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-700" />
                  <span>
                    {language === 'ID'
                      ? 'Persyaratan Dokumen & Administrasi'
                      : 'Document & Administrative Requirements'}
                  </span>
                </h3>
                <ul className="space-y-2.5">
                  {ppdbData.requirements.map((req, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-gray-700 bg-gray-50/80 p-3 rounded-lg border border-gray-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{req[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-4 text-xs text-amber-900">
                <strong>{language === 'ID' ? 'Bebas Biaya (Gratis):' : 'Free Registration:'}</strong>{' '}
                {language === 'ID'
                  ? 'Pendaftaran siswa baru di SDN SUMBEREJO 04 tidak dipungut biaya pendaftaran sesuai kebijakan nasional.'
                  : 'New student admissions at SDN SUMBEREJO 04 are completely free of registration fees.'}
              </div>
            </div>
          )}

          {activeTab === 'alur' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ppdbData.steps.map((stepItem) => (
                  <div
                    key={stepItem.step}
                    className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/30 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-full bg-emerald-700 text-white font-bold text-sm flex items-center justify-center mb-3">
                        {stepItem.step}
                      </div>
                      <h4 className="font-bold text-gray-900 mb-1">
                        {stepItem.title[language]}
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {stepItem.desc[language]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'daftar' && (
            <div>
              {formSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-emerald-950 text-base">
                    Pendaftaran Berhasil Disimpan di Database!
                  </h4>
                  <p className="text-xs text-emerald-800">
                    Data calon peserta didik telah terdaftar di database {schoolInfo.name}. Panitia PPDB akan segera memproses berkas Anda.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">Nama Lengkap Siswa *</label>
                      <input
                        type="text"
                        required
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        placeholder="Contoh: Muhammad Rizky"
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">Nama Orang Tua / Wali *</label>
                      <input
                        type="text"
                        required
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        placeholder="Contoh: Bambang Setyono"
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">NIK Calon Siswa / Orang Tua *</label>
                      <input
                        type="text"
                        required
                        value={formData.nik}
                        onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                        placeholder="3507..."
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">Nomor HP / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0812-3456-7890"
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">Target Kelas</label>
                      <select
                        value={formData.targetGrade}
                        onChange={(e) => setFormData({ ...formData, targetGrade: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl px-2.5 py-2 font-semibold"
                      >
                        <option value="Kelas 1">Kelas 1 (Siswa Baru)</option>
                        <option value="Kelas 2">Kelas 2 (Pindahan)</option>
                        <option value="Kelas 3">Kelas 3 (Pindahan)</option>
                        <option value="Kelas 4">Kelas 4 (Pindahan)</option>
                        <option value="Kelas 5">Kelas 5 (Pindahan)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">Asal Sekolah / TK</label>
                      <input
                        type="text"
                        value={formData.prevSchool}
                        onChange={(e) => setFormData({ ...formData, prevSchool: e.target.value })}
                        placeholder="TK Dharma Wanita / RA"
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Kirim Pendaftaran ke Database Sekolah</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={`https://wa.me/${schoolInfo.whatsapp.replace(/[^0-9]/g, '')}?text=Halo%20SDN%20SUMBEREJO%2004%2C%20saya%20membutuhkan%20brosur%20dan%20info%20PPDB.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all"
          >
            <Download className="w-4 h-4" />
            <span>
              {language === 'ID' ? 'Unduh Brosur PPDB (PDF)' : 'Download Admissions Brochure'}
            </span>
          </a>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-semibold transition-colors"
          >
            {language === 'ID' ? 'Tutup' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
