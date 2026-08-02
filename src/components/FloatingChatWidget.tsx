import React, { useState } from 'react';
import { Language } from '../types';
import { getDatabase } from '../services/database';
import { X, Send, Bot, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';

interface FloatingChatWidgetProps {
  language: Language;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const FloatingChatWidget: React.FC<FloatingChatWidgetProps> = ({ language }) => {
  const schoolInfo = getDatabase().schoolInfo;
  const faqs = getDatabase().faqs;

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text:
        language === 'ID'
          ? `Halo! Saya Asisten Virtual ${schoolInfo.name}. Ada yang bisa saya bantu mengenai informasi PPDB, Kurikulum Merdeka, fasilitas, atau jadwal kegiatan sekolah?`
          : `Hello! I am the Virtual Assistant of ${schoolInfo.name}. How can I help you with admissions, curriculum, facilities, or school schedules?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const getLocalReply = (queryText: string): string => {
    const lower = queryText.toLowerCase();

    if (
      lower.includes('ppdb') ||
      lower.includes('daftar') ||
      lower.includes('syarat') ||
      lower.includes('admission')
    ) {
      return language === 'ID'
        ? `PPDB ${schoolInfo.name} dibuka untuk Jalur Zonasi, Afirmasi, dan Prestasi. Pendaftaran tidak dipungut biaya pendaftaran (Gratis). Syarat utama: Akta Kelahiran, Kartu Keluarga, dan Pasfoto 3x4.`
        : `PPDB for ${schoolInfo.name} is open for Zoning, Affirmation, and Achievement tracks. Registration is completely free.`;
    } else if (
      lower.includes('biaya') ||
      lower.includes('uang') ||
      lower.includes('spp') ||
      lower.includes('bayar')
    ) {
      return language === 'ID'
        ? `Pendaftaran PPDB di ${schoolInfo.name} adalah GRATIS (bebas biaya pendaftaran) sesuai ketentuan Dinas Pendidikan.`
        : `New student registration at ${schoolInfo.name} is completely FREE.`;
    } else if (
      lower.includes('alamat') ||
      lower.includes('lokasi') ||
      lower.includes('posisi') ||
      lower.includes('dimana')
    ) {
      return `${schoolInfo.name} berlokasi di ${schoolInfo.address}.`;
    } else if (
      lower.includes('kurikulum') ||
      lower.includes('pancasila') ||
      lower.includes('merdeka')
    ) {
      return `Kami menerapkan Kurikulum Merdeka yang mengintegrasikan Proyek Penguatan Profil Pelajar Pancasila (P5) dan penguatan karakter peserta didik.`;
    } else if (
      lower.includes('kontak') ||
      lower.includes('telepon') ||
      lower.includes('wa') ||
      lower.includes('hubungi')
    ) {
      return `Silakan hubungi kami melalui Telepon: ${schoolInfo.phone} atau WhatsApp: ${schoolInfo.whatsapp}.`;
    } else if (
      lower.includes('guru') ||
      lower.includes('staf') ||
      lower.includes('kepala sekolah')
    ) {
      return `${schoolInfo.name} didukung oleh tenaga pendidik profesional dan berpengalaman. Anda dapat melihat daftar lengkap guru dan staf di menu SDM.`;
    } else if (
      lower.includes('fasilitas') ||
      lower.includes('ruang') ||
      lower.includes('lab') ||
      lower.includes('lapangan')
    ) {
      return `${schoolInfo.name} memiliki fasilitas kelas interaktif, laboratorium komputer, perpustakaan, taman sekolah yang asri, serta sarana olahraga.`;
    } else {
      return language === 'ID'
        ? `Terima kasih atas pertanyaan Anda! Untuk informasi lebih lanjut mengenai ${schoolInfo.name}, silakan hubungi tim kami via Telepon/WA di ${schoolInfo.phone} atau kunjungi sekretariat sekolah.`
        : `Thank you for reaching out! For more details regarding ${schoolInfo.name}, please contact us at ${schoolInfo.phone} or visit our administration desk.`;
    }
  };

  const handleSend = async (customQuery?: string) => {
    const queryText = customQuery || input;
    if (!queryText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customQuery) setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          language,
          schoolName: schoolInfo.name,
          schoolInfo,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.reply) {
          setMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              sender: 'ai',
              text: data.reply,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch (e) {
      console.warn('Network or API route unavailable, using local answer engine.');
    }

    // Fallback to local smart reply
    setTimeout(() => {
      const replyText = getLocalReply(queryText);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Pill Badge */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group bg-white hover:bg-emerald-50 text-gray-800 shadow-2xl border border-emerald-200 rounded-full py-2.5 px-4 flex items-center space-x-3 transition-all hover:scale-105 duration-300"
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-emerald-800 text-amber-300 font-black text-xs flex items-center justify-center shadow">
              SDN
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
          </div>

          <div className="text-left pr-2">
            <div className="text-xs font-bold text-gray-900">{schoolInfo.name}</div>
            <div className="text-xs text-gray-600 font-medium flex items-center gap-1">
              <span>{language === 'ID' ? 'Ada yang bisa dibantu?' : 'How can we help?'}</span>
            </div>
          </div>

          <div className="text-gray-400 group-hover:text-gray-600 pl-1">
            <MessageCircle className="w-4 h-4" />
          </div>
        </button>
      )}

      {/* Expanded Virtual Assistant Modal */}
      {isOpen && (
        <div className="w-[90vw] sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col h-[520px] animate-fadeIn">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-amber-400 text-emerald-950 font-black text-xs flex items-center justify-center shadow">
                SDN
              </div>
              <div>
                <h4 className="font-bold text-sm flex items-center gap-1.5">
                  <span>{schoolInfo.name}</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </h4>
                <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />
                  <span>Asisten Virtual Aktif</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close Chat Widget"
              className="text-emerald-100 hover:text-white p-1 rounded-lg hover:bg-emerald-900/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/70 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-emerald-700 text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <span
                    className={`block text-[10px] mt-1 text-right ${
                      msg.sender === 'user' ? 'text-emerald-200' : 'text-gray-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-gray-400 text-xs italic py-1">
                <Bot className="w-4 h-4 animate-bounce text-emerald-600" />
                <span>Asisten sedang mengetik...</span>
              </div>
            )}
          </div>

          {/* Quick FAQ Chips */}
          <div className="px-3 py-2 bg-white border-t border-gray-100 overflow-x-auto whitespace-nowrap flex gap-1.5">
            {(faqs || []).slice(0, 4).map((faq, idx) => {
              const qText = faq.question?.[language] || faq.question?.ID || '';
              return (
                <button
                  key={idx}
                  onClick={() => handleSend(qText)}
                  className="inline-flex items-center gap-1 text-[11px] font-medium bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full border border-emerald-200/60 transition-all shrink-0"
                >
                  <HelpCircle className="w-3 h-3 text-emerald-600" />
                  <span className="truncate max-w-[150px]">
                    {faq.category}: {qText.slice(0, 18)}...
                  </span>
                </button>
              );
            })}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-gray-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan Anda di sini..."
              className="flex-1 text-sm bg-gray-100 border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send Message"
              className="w-9 h-9 rounded-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white flex items-center justify-center transition-transform hover:scale-105"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
