import React, { useState, useEffect } from 'react';
import { NavTab, Language } from './types';
import { getDatabase, subscribeToDatabase } from './services/database';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingSocialBar } from './components/FloatingSocialBar';
import { FloatingChatWidget } from './components/FloatingChatWidget';
import { PPDBModal } from './components/PPDBModal';
import { SIAPModal } from './components/SIAPModal';
import { DatabaseModal } from './components/DatabaseModal';

// Views for each menu tab: beranda, profil, sdm, akademik, galeri, berita, kontak
import { BerandaView } from './views/BerandaView';
import { ProfilView } from './views/ProfilView';
import { SDMView } from './views/SDMView';
import { AkademikView } from './views/AkademikView';
import { GaleriView } from './views/GaleriView';
import { BeritaView } from './views/BeritaView';
import { KontakView } from './views/KontakView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('beranda');
  const [language, setLanguage] = useState<Language>('ID');
  const [isPPDBModalOpen, setIsPPDBModalOpen] = useState(false);
  const [isSIAPModalOpen, setIsSIAPModalOpen] = useState(false);
  const [isDatabaseModalOpen, setIsDatabaseModalOpen] = useState(false);
  const [db, setDb] = useState(getDatabase());

  useEffect(() => {
    const unsub = subscribeToDatabase(() => {
      setDb(getDatabase());
    });
    return () => unsub();
  }, []);

  const schoolInfo = db.schoolInfo;

  // Set page document title dynamically
  useEffect(() => {
    const tabNames: Record<NavTab, Record<Language, string>> = {
      beranda: { ID: `Beranda - ${schoolInfo.name}`, EN: `Home - ${schoolInfo.name}` },
      profil: { ID: `Profil - ${schoolInfo.name}`, EN: `Profile - ${schoolInfo.name}` },
      sdm: { ID: `SDM (Guru & Staf) - ${schoolInfo.name}`, EN: `Faculty & Staff - ${schoolInfo.name}` },
      akademik: { ID: `Akademik - ${schoolInfo.name}`, EN: `Academics - ${schoolInfo.name}` },
      galeri: { ID: `Galeri Foto - ${schoolInfo.name}`, EN: `Gallery - ${schoolInfo.name}` },
      berita: { ID: `Berita & Prestasi - ${schoolInfo.name}`, EN: `News & Events - ${schoolInfo.name}` },
      kontak: { ID: `Kontak & PPDB - ${schoolInfo.name}`, EN: `Contact & Admissions - ${schoolInfo.name}` },
    };

    document.title = tabNames[currentTab][language];
  }, [currentTab, language, schoolInfo.name]);

  const handleSelectTab = (tab: NavTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900 selection:bg-emerald-700 selection:text-white">
      {/* Top Header & Navigation Bar */}
      <Header
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        language={language}
        onToggleLanguage={setLanguage}
        onOpenPPDB={() => setIsPPDBModalOpen(true)}
        onOpenSIAP={() => setIsSIAPModalOpen(true)}
        onOpenDatabase={() => setIsDatabaseModalOpen(true)}
      />

      {/* Floating Right Social Bar */}
      <FloatingSocialBar />

      {/* Main View Container */}
      <main className="flex-1">
        {currentTab === 'beranda' && (
          <BerandaView
            language={language}
            onSelectTab={handleSelectTab}
            onOpenPPDB={() => setIsPPDBModalOpen(true)}
          />
        )}

        {currentTab === 'profil' && <ProfilView language={language} />}

        {currentTab === 'sdm' && <SDMView language={language} />}

        {currentTab === 'akademik' && <AkademikView language={language} />}

        {currentTab === 'galeri' && <GaleriView language={language} />}

        {currentTab === 'berita' && <BeritaView language={language} />}

        {currentTab === 'kontak' && <KontakView language={language} />}
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={handleSelectTab}
        language={language}
        onOpenPPDB={() => setIsPPDBModalOpen(true)}
        onOpenSIAP={() => setIsSIAPModalOpen(true)}
        onOpenDatabase={() => setIsDatabaseModalOpen(true)}
      />

      {/* Floating Assistant Chat Widget */}
      <FloatingChatWidget language={language} />

      {/* Modals for PPDB, SIAP Portal & Database Management */}
      <PPDBModal
        isOpen={isPPDBModalOpen}
        onClose={() => setIsPPDBModalOpen(false)}
        language={language}
      />

      <SIAPModal
        isOpen={isSIAPModalOpen}
        onClose={() => setIsSIAPModalOpen(false)}
        language={language}
        onOpenDatabase={() => setIsDatabaseModalOpen(true)}
      />

      <DatabaseModal
        isOpen={isDatabaseModalOpen}
        onClose={() => setIsDatabaseModalOpen(false)}
        language={language}
      />
    </div>
  );
}
