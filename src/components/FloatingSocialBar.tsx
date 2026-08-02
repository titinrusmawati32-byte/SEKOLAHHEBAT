import React, { useState, useEffect } from 'react';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { getDatabase, subscribeToDatabase } from '../services/database';

export const FloatingSocialBar: React.FC = () => {
  const [db, setDb] = useState(getDatabase());

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const schoolInfo = db.schoolInfo;

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col shadow-2xl rounded-l-xl overflow-hidden">
      {/* Facebook */}
      <a
        href={schoolInfo.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook Sekolah"
        className="w-12 h-12 bg-[#8b3dff] hover:bg-[#722ed1] text-white flex items-center justify-center transition-all hover:w-14"
        title={`Facebook ${schoolInfo.name}`}
      >
        <Facebook className="w-5 h-5 fill-current" />
      </a>

      {/* Instagram */}
      <a
        href={schoolInfo.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram Sekolah"
        className="w-12 h-12 bg-[#e1306c] hover:bg-[#c13584] text-white flex items-center justify-center transition-all hover:w-14"
        title={`Instagram ${schoolInfo.name}`}
      >
        <Instagram className="w-5 h-5" />
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${schoolInfo.whatsapp.replace(/[^0-9]/g, '')}?text=Halo%20${encodeURIComponent(schoolInfo.name)}%2C%20saya%20ingin%20bertanya%20tentang%20pendaftaran.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Sekolah"
        className="w-12 h-12 bg-[#25d366] hover:bg-[#1ebd5a] text-white flex items-center justify-center transition-all hover:w-14"
        title={`WhatsApp ${schoolInfo.name}`}
      >
        <MessageCircle className="w-5 h-5 fill-current" />
      </a>
    </div>
  );
};
