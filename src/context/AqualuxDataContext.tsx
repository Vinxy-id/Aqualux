import React, { createContext, useContext, useState } from 'react';
import { LocationInfo, ClassType, SessionCount, LocationKey, GalleryItem } from '../types';
import { LOCATIONS_DATA, COURSE_RATES, INITIAL_GALLERY_DATA } from '../data/aqualuxData';

export interface AdminContacts {
  faqihPhone: string;
  abedPhone: string;
}

export interface LinkBioProfile {
  title?: string;
  handle: string;
  bioText: string;
  instagramUrl: string;
}

export interface LinkBioItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  badge: string;
  iconName: string;
  enabled: boolean;
}

interface AqualuxDataContextType {
  locations: Record<LocationKey, LocationInfo>;
  courseRates: Record<ClassType, Record<SessionCount, { price: number; perSession: number; discount?: string }>>;
  adminContacts: AdminContacts;
  linkBioProfile: LinkBioProfile;
  linkBioItems: LinkBioItem[];
  galleryItems: GalleryItem[];
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isWaModalOpen: boolean;
  waModalMessage: string;
  openWaModal: (message?: string) => void;
  closeWaModal: () => void;
  updateLocation: (key: LocationKey, updated: Partial<LocationInfo>) => void;
  updateCourseRate: (classType: ClassType, sessions: SessionCount, price: number, discount?: string) => void;
  updateAdminContacts: (contacts: Partial<AdminContacts>) => void;
  updateLinkBioProfile: (profile: Partial<LinkBioProfile>) => void;
  addLinkBioItem: (item: Omit<LinkBioItem, 'id'>) => void;
  updateLinkBioItem: (id: string, item: Partial<LinkBioItem>) => void;
  deleteLinkBioItem: (id: string) => void;
  toggleLinkBioItem: (id: string) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  resetToDefault: () => void;
}

const DEFAULT_CONTACTS: AdminContacts = {
  faqihPhone: '082142698440',
  abedPhone: '08995911927'
};

const DEFAULT_LINKBIO_PROFILE: LinkBioProfile = {
  title: 'Aqualux Swimming Course',
  handle: '@aqualux.swimcourse',
  bioText: 'Kursus Renang Privat 1-on-1 & Reguler di Malang, dibimbing oleh pelatih berlisensi.',
  instagramUrl: 'https://www.instagram.com/aqualux.swimcourse/'
};

const DEFAULT_LINKBIO_ITEMS: LinkBioItem[] = [
  {
    id: '1',
    title: 'Kunjungi Website Resmi Aqualux',
    subtitle: 'Landing Page & Informasi Lengkap',
    url: '/',
    badge: 'WEBSITE',
    iconName: 'Globe',
    enabled: true
  },
  {
    id: '2',
    title: 'Chat WA Coach Faqih',
    subtitle: 'Konsultasi Program & Pendaftaran',
    url: 'wa_admin1',
    badge: 'WHATSAPP',
    iconName: 'MessageCircle',
    enabled: true
  },
  {
    id: '3',
    title: 'Chat WA Coach Abed',
    subtitle: 'Konsultasi Program & Pendaftaran',
    url: 'wa_admin2',
    badge: 'WHATSAPP',
    iconName: 'MessageCircle',
    enabled: true
  },
  {
    id: '4',
    title: 'Instagram Resmi @aqualux.swimcourse',
    subtitle: 'Galeri Foto, Video Sesi & Info Terbaru',
    url: 'https://www.instagram.com/aqualux.swimcourse/',
    badge: 'INSTAGRAM',
    iconName: 'Instagram',
    enabled: true
  }
];

const AqualuxDataContext = createContext<AqualuxDataContextType | undefined>(undefined);

export const AqualuxDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Always start from the content in the code. Nothing is saved in the browser,
  // so every visitor sees new prices, pools and contacts after a deploy.
  const [locations, setLocations] = useState<Record<LocationKey, LocationInfo>>(LOCATIONS_DATA);

  const [courseRates, setCourseRates] = useState<Record<ClassType, Record<SessionCount, { price: number; perSession: number; discount?: string }>>>(COURSE_RATES);

  const [adminContacts, setAdminContacts] = useState<AdminContacts>(DEFAULT_CONTACTS);

  const [linkBioProfile, setLinkBioProfile] = useState<LinkBioProfile>(DEFAULT_LINKBIO_PROFILE);

  const [linkBioItems, setLinkBioItems] = useState<LinkBioItem[]>(DEFAULT_LINKBIO_ITEMS);

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(INITIAL_GALLERY_DATA);

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isWaModalOpen, setIsWaModalOpen] = useState(false);
  const [waModalMessage, setWaModalMessage] = useState('');

  const openWaModal = (message?: string) => {
    setWaModalMessage(message || '');
    setIsWaModalOpen(true);
  };

  const closeWaModal = () => {
    setIsWaModalOpen(false);
  };

  const updateLocation = (key: LocationKey, updated: Partial<LocationInfo>) => {
    setLocations(prev => ({
      ...prev,
      [key]: { ...prev[key], ...updated }
    }));
  };

  const updateCourseRate = (classType: ClassType, sessions: SessionCount, price: number, discount?: string) => {
    setCourseRates(prev => {
      const updatedClass = { ...prev[classType] };
      const currentObj = updatedClass[sessions];
      const perSession = Math.round(price / sessions);

      updatedClass[sessions] = {
        ...currentObj,
        price,
        perSession,
        discount
      };

      return {
        ...prev,
        [classType]: updatedClass
      };
    });
  };

  const updateAdminContacts = (updated: Partial<AdminContacts>) => {
    setAdminContacts(prev => ({ ...prev, ...updated }));
  };

  const updateLinkBioProfile = (updated: Partial<LinkBioProfile>) => {
    setLinkBioProfile(prev => ({ ...prev, ...updated }));
  };

  const addLinkBioItem = (item: Omit<LinkBioItem, 'id'>) => {
    const newItem: LinkBioItem = {
      ...item,
      id: Date.now().toString()
    };
    setLinkBioItems(prev => [...prev, newItem]);
  };

  const updateLinkBioItem = (id: string, updated: Partial<LinkBioItem>) => {
    setLinkBioItems(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
  };

  const deleteLinkBioItem = (id: string) => {
    setLinkBioItems(prev => prev.filter(item => item.id !== id));
  };

  const toggleLinkBioItem = (id: string) => {
    setLinkBioItems(prev => prev.map(item => item.id === id ? { ...item, enabled: !item.enabled } : item));
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...item,
      id: 'gal-' + Date.now().toString()
    };
    setGalleryItems(prev => [newItem, ...prev]);
  };

  const deleteGalleryItem = (id: string) => {
    setGalleryItems(prev => prev.filter(item => item.id !== id));
  };

  const resetToDefault = () => {
    setLocations(LOCATIONS_DATA);
    setCourseRates(COURSE_RATES);
    setAdminContacts(DEFAULT_CONTACTS);
    setLinkBioProfile(DEFAULT_LINKBIO_PROFILE);
    setLinkBioItems(DEFAULT_LINKBIO_ITEMS);
    setGalleryItems(INITIAL_GALLERY_DATA);
  };

  return (
    <AqualuxDataContext.Provider
      value={{
        locations,
        courseRates,
        adminContacts,
        linkBioProfile,
        linkBioItems,
        galleryItems,
        isAdminOpen,
        setIsAdminOpen,
        isWaModalOpen,
        waModalMessage,
        openWaModal,
        closeWaModal,
        updateLocation,
        updateCourseRate,
        updateAdminContacts,
        updateLinkBioProfile,
        addLinkBioItem,
        updateLinkBioItem,
        deleteLinkBioItem,
        toggleLinkBioItem,
        addGalleryItem,
        deleteGalleryItem,
        resetToDefault
      }}
    >
      {children}
    </AqualuxDataContext.Provider>
  );
};

export const useAqualuxData = () => {
  const context = useContext(AqualuxDataContext);
  if (!context) {
    throw new Error('useAqualuxData must be used within AqualuxDataProvider');
  }
  return context;
};
