import {
  DatabaseSchema,
  DatabaseTableKey,
  SchoolInfo,
  HeroSlide,
  CoreValueItem,
  TeacherItem,
  NewsItem,
  GalleryItem,
  FacilityItem,
  ExtracurricularItem,
  FAQItem,
  PPDBInfo,
  PPDBRegistration,
  ContactMessage,
} from '../types';
import {
  SCHOOL_INFO,
  HERO_SLIDES,
  CORE_VALUES,
  TEACHERS,
  NEWS_ARTICLES,
  GALLERY_ITEMS,
  FACILITIES,
  EXTRACURRICULARS,
  FREQUENTLY_ASKED_QUESTIONS,
  PPDB_DATA,
  HYMNE_DATA,
} from '../data/schoolData';

import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

const DB_STORAGE_KEY = 'sdn_sumberejo04_database_v1';

// Initial seed data
const DEFAULT_DATABASE: DatabaseSchema = {
  schoolInfo: SCHOOL_INFO,
  heroSlides: HERO_SLIDES,
  coreValues: CORE_VALUES,
  teachers: TEACHERS,
  newsArticles: NEWS_ARTICLES,
  galleryItems: GALLERY_ITEMS,
  facilities: FACILITIES,
  extracurriculars: EXTRACURRICULARS,
  faqs: FREQUENTLY_ASKED_QUESTIONS,
  ppdbInfo: PPDB_DATA,
  hymne: HYMNE_DATA,
  ppdbRegistrations: [
    {
      id: 'reg-001',
      studentName: 'Ahmad Zakaria',
      parentName: 'Bambang Zakaria',
      nik: '3507123456780001',
      phone: '081234567890',
      email: 'bambang.z@gmail.com',
      targetGrade: 'Kelas 1',
      prevSchool: 'TK Dharma Wanita Sumberejo',
      submittedAt: '2026-07-01 09:15',
      status: 'Diterima',
    },
    {
      id: 'reg-002',
      studentName: 'Anisa Putri Ramadhani',
      parentName: 'Siti Kholifah',
      nik: '3507123456780002',
      phone: '085733445566',
      email: 'siti.kholifah@yahoo.com',
      targetGrade: 'Kelas 1',
      prevSchool: 'RA Perwanida Malang',
      submittedAt: '2026-07-02 11:30',
      status: 'Diproses',
    },
  ],
  contactMessages: [
    {
      id: 'msg-001',
      name: 'Rudi Hermawan',
      email: 'rudi.h@gmail.com',
      phone: '081399887766',
      subject: 'PPDB / Pendaftaran Murid Baru',
      message: 'Apakah ada kuota khusus jalur zonasi untuk RT 04 desa Sumberejo?',
      submittedAt: '2026-07-03 14:10',
    },
  ],
};

// Event listener mechanism for reactivity
type DBChangeListener = () => void;
const listeners: Set<DBChangeListener> = new Set();

export const subscribeToDatabase = (listener: DBChangeListener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const notifyListeners = () => {
  listeners.forEach((fn) => fn());
};

// Load or initialize DB
export const getDatabase = (): DatabaseSchema => {
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(DEFAULT_DATABASE));
      return DEFAULT_DATABASE;
    }
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_DATABASE,
      ...parsed,
      schoolInfo: {
        ...DEFAULT_DATABASE.schoolInfo,
        ...(parsed.schoolInfo || {}),
      },
      hymne: parsed.hymne || DEFAULT_DATABASE.hymne,
    };
  } catch (e) {
    console.error('Failed to parse database from localStorage', e);
    return DEFAULT_DATABASE;
  }
};

// Save entire DB
export const saveDatabase = (data: DatabaseSchema) => {
  try {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(data));
    notifyListeners();
  } catch (e) {
    console.error('Failed to save database to localStorage', e);
  }
};

// Reset Database
export const resetDatabaseToDefaults = () => {
  localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(DEFAULT_DATABASE));
  notifyListeners();
  return DEFAULT_DATABASE;
};

// Generic Table Setter
export const updateDatabaseTable = <K extends DatabaseTableKey>(
  key: K,
  value: DatabaseSchema[K]
) => {
  const db = getDatabase();
  db[key] = value;
  saveDatabase(db);
};

// Helper Adders & Updaters
export const addPPDBRegistration = (
  reg: Omit<PPDBRegistration, 'id' | 'submittedAt' | 'status'>
) => {
  const dbLocal = getDatabase();
  const newReg: PPDBRegistration = {
    ...reg,
    id: `reg-${Date.now()}`,
    submittedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
    status: 'Diproses',
  };
  dbLocal.ppdbRegistrations = [newReg, ...dbLocal.ppdbRegistrations];
  saveDatabase(dbLocal);

  // Sync to Firestore
  const path = 'ppdbRegistrations';
  addDoc(collection(db, path), newReg).catch((err) => {
    handleFirestoreError(err, OperationType.CREATE, path);
  });

  return newReg;
};

export const addContactMessage = (
  msg: Omit<ContactMessage, 'id' | 'submittedAt'>
) => {
  const dbLocal = getDatabase();
  const newMsg: ContactMessage = {
    ...msg,
    id: `msg-${Date.now()}`,
    submittedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
  };
  dbLocal.contactMessages = [newMsg, ...dbLocal.contactMessages];
  saveDatabase(dbLocal);

  // Sync to Firestore
  const path = 'contactMessages';
  addDoc(collection(db, path), newMsg).catch((err) => {
    handleFirestoreError(err, OperationType.CREATE, path);
  });

  return newMsg;
};

export const exportDatabaseJSON = () => {
  const db = getDatabase();
  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(db, null, 2)
  )}`;
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute('download', 'database_sdn_sumberejo04.json');
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

export const importDatabaseJSON = (jsonString: string): boolean => {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.schoolInfo && parsed.teachers) {
      saveDatabase(parsed);
      return true;
    }
  } catch (e) {
    console.error('Invalid JSON file', e);
  }
  return false;
};
