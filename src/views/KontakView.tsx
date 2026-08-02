import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getDatabase, subscribeToDatabase } from '../services/database';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';

interface KontakViewProps {
  language: Language;
}

export const KontakView: React.FC<KontakViewProps> = ({ language }) => {
  const [db, setDb] = useState(getDatabase());
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'PPDB / Pendaftaran Murid Baru',
    message: '',
  });

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const schoolInfo = db.schoolInfo;
  const faqs = db.faqs;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'PPDB / Pendaftaran Murid Baru',
        message: '',
      });
    }, 4000);
  };

  return (
    <div className="space-y-16 py-8">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-700/80 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-emerald-600">
              <Phone className="w-4 h-4" />
              <span>Hubungi & Kunjungi Kami</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight">
              Kontak {schoolInfo.name}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Kami siap membantu menjawab pertanyaan seputar PPDB, informasi sekolah, serta kunjungan langsung.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards & Form Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column: Contact Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
              <h3 className="text-xl font-serif font-black text-gray-900 border-b border-gray-100 pb-4">
                Informasi Kontak
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Alamat Sekolah</div>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      {schoolInfo.address}
                    </p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(schoolInfo.name + ' ' + schoolInfo.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 mt-2"
                    >
                      <span>Buka di Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Telepon & WhatsApp</div>
                    <p className="text-xs text-gray-600 mt-0.5">{schoolInfo.phone}</p>
                    <a
                      href={`https://wa.me/${schoolInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#25d366] mt-1"
                    >
                      <span>💬 Chat WhatsApp Panitia</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Surel / Email</div>
                    <p className="text-xs text-gray-600 mt-0.5">{schoolInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Jam Operasional Sekretariat</div>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Senin – Jumat: 07.00 – 15.00 WIB<br />Sabtu: 07.30 – 12.00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Banner */}
            <a
              href={`https://wa.me/${schoolInfo.whatsapp.replace(/[^0-9]/g, '')}?text=Halo%20${encodeURIComponent(schoolInfo.name)}%2C%20saya%20ingin%20bertanya%20seputar%20pendaftaran.`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gradient-to-r from-[#25d366] to-[#1ebd5a] hover:from-[#1ebd5a] hover:to-[#179f4c] text-white p-6 rounded-3xl shadow-lg transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-100">
                    Respon Cepat
                  </div>
                  <h4 className="font-bold text-base sm:text-lg">
                    Konsultasi via WhatsApp
                  </h4>
                  <p className="text-xs text-emerald-50 mt-1">
                    Hubungi panitia pendaftaran langsung.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
              </div>
            </a>
          </div>

          {/* Right 2 Columns: Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm relative overflow-hidden">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                Formulir Pertanyaan
              </span>
              <h3 className="text-2xl font-serif font-black text-gray-900 mt-2 mb-6">
                Kirim Pesan
              </h3>

              {formSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-emerald-950 text-lg">
                    Pesan Anda Telah Terkirim!
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                    Terima kasih telah menghubungi {schoolInfo.name}. Tim sekretariat kami akan membalas pesan Anda sesegera mungkin.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Nama Lengkap Anda / Orang Tua *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Nama Lengkap"
                        className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Alamat Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@domain.com"
                        className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Nomor WhatsApp / HP *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0812-3456-7890"
                        className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Kategori Pertanyaan *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2.5 font-medium"
                      >
                        <option value="PPDB / Pendaftaran Murid Baru">
                          PPDB / Pendaftaran Murid Baru
                        </option>
                        <option value="Konsultasi Kurikulum & Akademik">
                          Konsultasi Kurikulum & Akademik
                        </option>
                        <option value="Jadwal Kunjungan Kampus">
                          Jadwal Kunjungan Kampus
                        </option>
                        <option value="Lainnya">
                          Pertanyaan Lainnya
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Isi Pesan Anda *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tuliskan pertanyaan Anda..."
                      className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-8 py-3 rounded-xl shadow-md transition-all hover:scale-105"
                    >
                      <Send className="w-4 h-4" />
                      <span>Kirim Pesan Sekarang</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (FAQ ACCORDION) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              Pusat Informasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 mt-2">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Temukan jawaban cepat mengenai PPDB, kurikulum, fasilitas, dan operasional sekolah.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFAQ === idx;
              return (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFAQ(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 bg-gray-50/70 hover:bg-emerald-50/50 font-bold text-gray-900 text-sm sm:text-base transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-emerald-700 shrink-0" />
                      <span>{faq.question[language]}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-emerald-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-sm text-gray-700 leading-relaxed bg-white border-t border-gray-100">
                      {faq.answer[language]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
