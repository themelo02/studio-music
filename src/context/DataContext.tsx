import React, { createContext, useContext, useState, useEffect } from 'react';
import { Track, Beat, NewsArticle, OtherArtistTrack, AdminStats, SiteSettings } from '../types';
import { INITIAL_TRACKS, INITIAL_BEATS, INITIAL_NEWS, INITIAL_OTHER_ARTISTS } from '../data/initialData';
import { db } from '../lib/firebase';
import { 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  deleteDoc, 
  updateDoc, 
  increment 
} from 'firebase/firestore';

const DEFAULT_SETTINGS: SiteSettings = {
  adminPassword: 'gueto2026',
  studioName: 'Melo Music Record',
  studioSlogan: 'Som do Gueto',
  phone: '+244 923 000 000',
  whatsapp: '+244 923 000 000',
  email: 'contato@melomusicrecord.com',
  address: 'Luanda, Angola - Som do Gueto Studio',
  instagramUrl: 'https://instagram.com/melomusicrecord',
  youtubeUrl: 'https://youtube.com/@melomusicrecord',
  spotifyUrl: 'https://spotify.com/artist/melomusicrecord',
  bio: 'Estúdio profissional de gravação, mixagem, masterização e produtora independente de Kuduro, Kizomba, Semba, Amapiano, Afro House, Trap e Hip-Hop.',
};

interface DataContextType {
  tracks: Track[];
  beats: Beat[];
  news: NewsArticle[];
  otherArtists: OtherArtistTrack[];
  siteSettings: SiteSettings;
  stats: AdminStats;
  addTrack: (track: Omit<Track, 'id' | 'downloadsCount' | 'playsCount'>) => Promise<void>;
  deleteTrack: (id: string) => Promise<void>;
  addBeat: (beat: Omit<Beat, 'id' | 'playsCount'>) => Promise<void>;
  deleteBeat: (id: string) => Promise<void>;
  addNews: (newsItem: Omit<NewsArticle, 'id'>) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;
  addOtherArtist: (artistTrack: Omit<OtherArtistTrack, 'id' | 'downloadsCount' | 'addedAt'>) => Promise<void>;
  deleteOtherArtist: (id: string) => Promise<void>;
  incrementDownload: (type: 'track' | 'other_artist', id: string) => Promise<void>;
  updateSiteSettings: (newSettings: Partial<SiteSettings>) => Promise<void>;
  resetToDefaults: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tracks, setTracks] = useState<Track[]>(INITIAL_TRACKS);
  const [beats, setBeats] = useState<Beat[]>(INITIAL_BEATS);
  const [news, setNews] = useState<NewsArticle[]>(INITIAL_NEWS);
  const [otherArtists, setOtherArtists] = useState<OtherArtistTrack[]>(INITIAL_OTHER_ARTISTS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  const [stats, setStats] = useState<AdminStats>({
    totalTracks: 0,
    totalBeats: 0,
    totalNews: 0,
    totalOtherArtists: 0,
    totalDownloads: 14200,
    totalSalesBrl: 28500,
  });

  // 1. Subscribe to Tracks Collection in Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'tracks'), 
      (snapshot) => {
        if (snapshot.empty) {
          // Seed initial tracks to Firestore
          INITIAL_TRACKS.forEach((t) => {
            setDoc(doc(db, 'tracks', t.id), t).catch(console.error);
          });
        } else {
          const loadedTracks: Track[] = snapshot.docs.map((d) => d.data() as Track);
          setTracks(loadedTracks);
        }
      },
      (error) => console.error('Firestore tracks listener error:', error)
    );
    return () => unsubscribe();
  }, []);

  // 2. Subscribe to Beats Collection in Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'beats'), 
      (snapshot) => {
        if (snapshot.empty) {
          // Seed initial beats to Firestore
          INITIAL_BEATS.forEach((b) => {
            setDoc(doc(db, 'beats', b.id), b).catch(console.error);
          });
        } else {
          const loadedBeats: Beat[] = snapshot.docs.map((d) => d.data() as Beat);
          setBeats(loadedBeats);
        }
      },
      (error) => console.error('Firestore beats listener error:', error)
    );
    return () => unsubscribe();
  }, []);

  // 3. Subscribe to News Collection in Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'news'), 
      (snapshot) => {
        if (snapshot.empty) {
          // Seed initial news to Firestore
          INITIAL_NEWS.forEach((n) => {
            setDoc(doc(db, 'news', n.id), n).catch(console.error);
          });
        } else {
          const loadedNews: NewsArticle[] = snapshot.docs.map((d) => d.data() as NewsArticle);
          setNews(loadedNews);
        }
      },
      (error) => console.error('Firestore news listener error:', error)
    );
    return () => unsubscribe();
  }, []);

  // 4. Subscribe to Other Artists Collection in Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'otherArtists'), 
      (snapshot) => {
        if (snapshot.empty) {
          // Seed initial other artists to Firestore
          INITIAL_OTHER_ARTISTS.forEach((a) => {
            setDoc(doc(db, 'otherArtists', a.id), a).catch(console.error);
          });
        } else {
          const loadedArtists: OtherArtistTrack[] = snapshot.docs.map((d) => d.data() as OtherArtistTrack);
          setOtherArtists(loadedArtists);
        }
      },
      (error) => console.error('Firestore otherArtists listener error:', error)
    );
    return () => unsubscribe();
  }, []);

  // 5. Subscribe to Settings Doc in Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'settings', 'admin_config'), 
      (docSnap) => {
        if (!docSnap.exists()) {
          setDoc(doc(db, 'settings', 'admin_config'), DEFAULT_SETTINGS).catch(console.error);
        } else {
          setSiteSettings({ ...DEFAULT_SETTINGS, ...(docSnap.data() as SiteSettings) });
        }
      },
      (error) => console.error('Firestore settings listener error:', error)
    );
    return () => unsubscribe();
  }, []);

  // Recalculate stats
  useEffect(() => {
    const trackDownloads = tracks.reduce((acc, t) => acc + (t.downloadsCount || 0), 0);
    const artistDownloads = otherArtists.reduce((acc, a) => acc + (a.downloadsCount || 0), 0);

    setStats((prev) => ({
      ...prev,
      totalTracks: tracks.length,
      totalBeats: beats.length,
      totalNews: news.length,
      totalOtherArtists: otherArtists.length,
      totalDownloads: 14200 + trackDownloads + artistDownloads,
    }));
  }, [tracks, beats, news, otherArtists]);

  // Actions writing to Firestore
  const addTrack = async (newTrackData: Omit<Track, 'id' | 'downloadsCount' | 'playsCount'>) => {
    const id = `track-${Date.now()}`;
    const newTrack: Track = {
      ...newTrackData,
      id,
      downloadsCount: 0,
      playsCount: 0,
    };
    await setDoc(doc(db, 'tracks', id), newTrack);
  };

  const deleteTrack = async (id: string) => {
    await deleteDoc(doc(db, 'tracks', id));
  };

  const addBeat = async (newBeatData: Omit<Beat, 'id' | 'playsCount'>) => {
    const id = `beat-${Date.now()}`;
    const newBeat: Beat = {
      ...newBeatData,
      id,
      playsCount: 0,
    };
    await setDoc(doc(db, 'beats', id), newBeat);
  };

  const deleteBeat = async (id: string) => {
    await deleteDoc(doc(db, 'beats', id));
  };

  const addNews = async (newsData: Omit<NewsArticle, 'id'>) => {
    const id = `news-${Date.now()}`;
    const newArticle: NewsArticle = {
      ...newsData,
      id,
    };
    await setDoc(doc(db, 'news', id), newArticle);
  };

  const deleteNews = async (id: string) => {
    await deleteDoc(doc(db, 'news', id));
  };

  const addOtherArtist = async (artistData: Omit<OtherArtistTrack, 'id' | 'downloadsCount' | 'addedAt'>) => {
    const id = `artist-${Date.now()}`;
    const newArtistTrack: OtherArtistTrack = {
      ...artistData,
      id,
      downloadsCount: 0,
      addedAt: new Date().toISOString().split('T')[0],
    };
    await setDoc(doc(db, 'otherArtists', id), newArtistTrack);
  };

  const deleteOtherArtist = async (id: string) => {
    await deleteDoc(doc(db, 'otherArtists', id));
  };

  const incrementDownload = async (type: 'track' | 'other_artist', id: string) => {
    try {
      const collectionName = type === 'track' ? 'tracks' : 'otherArtists';
      await updateDoc(doc(db, collectionName, id), {
        downloadsCount: increment(1),
      });
    } catch (e) {
      console.error('Error incrementing download in Firestore:', e);
    }
  };

  const updateSiteSettings = async (newSettings: Partial<SiteSettings>) => {
    await setDoc(doc(db, 'settings', 'admin_config'), newSettings, { merge: true });
  };

  const resetToDefaults = async () => {
    // Re-seed all collections in Firestore
    for (const t of INITIAL_TRACKS) {
      await setDoc(doc(db, 'tracks', t.id), t);
    }
    for (const b of INITIAL_BEATS) {
      await setDoc(doc(db, 'beats', b.id), b);
    }
    for (const n of INITIAL_NEWS) {
      await setDoc(doc(db, 'news', n.id), n);
    }
    for (const a of INITIAL_OTHER_ARTISTS) {
      await setDoc(doc(db, 'otherArtists', a.id), a);
    }
    await setDoc(doc(db, 'settings', 'admin_config'), DEFAULT_SETTINGS);
  };

  return (
    <DataContext.Provider
      value={{
        tracks,
        beats,
        news,
        otherArtists,
        siteSettings,
        stats,
        addTrack,
        deleteTrack,
        addBeat,
        deleteBeat,
        addNews,
        deleteNews,
        addOtherArtist,
        deleteOtherArtist,
        incrementDownload,
        updateSiteSettings,
        resetToDefaults,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
