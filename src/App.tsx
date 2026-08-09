import React, { useState } from 'react';
import { PageView } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { AudioProvider } from './context/AudioContext';
import { CartProvider } from './context/CartContext';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';
import { CartDrawer } from './components/CartDrawer';

import { Home } from './pages/Home';
import { MusicPage } from './pages/MusicPage';
import { InstrumentalsPage } from './pages/InstrumentalsPage';
import { BeatStorePage } from './pages/BeatStorePage';
import { ArtistsPage } from './pages/ArtistsPage';
import { ProducerPage } from './pages/ProducerPage';
import { OtherArtistsPage } from './pages/OtherArtistsPage';
import { NewsPage } from './pages/NewsPage';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { GuidePage } from './pages/GuidePage';

function MainAppContent() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedGenre, setSelectedGenre] = useState<string>('Todos');
  const { logout } = useAuth();

  const handlePageChange = (newPage: PageView, genre?: string) => {
    // If navigating away from admin page, force admin logout so credentials are required next time
    if (activePage === 'admin' && newPage !== 'admin') {
      logout();
    }

    if (genre) {
      setSelectedGenre(genre);
    } else if (newPage === 'musics' && !genre) {
      // default to 'Todos' if no specific genre supplied
      setSelectedGenre('Todos');
    }

    setActivePage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={handlePageChange} />;
      case 'musics':
        return <MusicPage initialGenre={selectedGenre} />;
      case 'instrumentals':
        return <InstrumentalsPage />;
      case 'beat-store':
        return <BeatStorePage />;
      case 'artists':
        return <ArtistsPage />;
      case 'producer':
        return <ProducerPage />;
      case 'other-artists':
        return <OtherArtistsPage />;
      case 'news':
        return <NewsPage />;
      case 'login':
        return <LoginPage setActivePage={handlePageChange} />;
      case 'admin':
        return <AdminDashboard setActivePage={handlePageChange} />;
      case 'guide':
        return <GuidePage />;
      default:
        return <Home setActivePage={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0c10] text-[#f3f4f6] font-['Outfit'] selection:bg-[#ffd700] selection:text-black">
      
      {/* Top Sticky Navigation */}
      <Header activePage={activePage} setActivePage={handlePageChange} />

      {/* Page Content */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Global Audio Player Bar */}
      <AudioPlayer />

      {/* Shopping Cart Drawer */}
      <CartDrawer />

      {/* Footer */}
      <Footer setActivePage={handlePageChange} />

    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AuthProvider>
        <CartProvider>
          <AudioProvider>
            <MainAppContent />
          </AudioProvider>
        </CartProvider>
      </AuthProvider>
    </DataProvider>
  );
}
