import { useState } from 'react';
import './App.css';
import './xiencia.css';
import { AuthProvider, useAuth } from './context/AuthContext';

// Components
import TopAnnouncement from './components/TopAnnouncement';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import BookShowcase from './components/BookShowcase';
import LatestBooks from './components/LatestBooks';
import BookDetailModal from './components/BookDetailModal';
import AdminModal from './components/AdminModal';
import LoginModal from './components/LoginModal';
import AdminDashboard from './components/AdminDashboard';
import About from './components/About';
import Bookmail from './components/Bookmail';
import Footer from './components/Footer';
import { ROUTES, useHashRoute } from './hooks/useHashRoute';

function EditorialMain() {
  const [cartCount, setCartCount] = useState(0);
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [currentView, setCurrentView] = useState('storefront'); // 'storefront' | 'dashboard'
  const [collectionRequest, setCollectionRequest] = useState(null);

  const { isAuthenticated, isAdmin } = useAuth();
  const { route } = useHashRoute();

  // Al salir del catálogo se olvida el filtro de colección pedido (el siguiente acceso muestra "Todas").
  const [previousRoute, setPreviousRoute] = useState(route);
  if (route !== previousRoute) {
    setPreviousRoute(route);
    if (previousRoute === ROUTES.catalog) setCollectionRequest(null);
  }

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  const handleSelectCollection = (key) => {
    setCollectionRequest({ key, at: Date.now() });
    window.location.hash = '#/catalogo';
  };

  const handleBookCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleOpenAdmin = () => {
    if (isAuthenticated && isAdmin) {
      setCurrentView('dashboard');
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoginOpen(false);
    setCurrentView('dashboard'); // Direct navigation into the executive admin dashboard upon login
  };

  // If user is currently in the dashboard view and is authenticated as ADMIN:
  if (currentView === 'dashboard' && isAuthenticated && isAdmin) {
    return (
      <AdminDashboard
        onBackToStore={() => setCurrentView('storefront')}
        onOpenBookModal={() => setIsAdminOpen(true)}
      />
    );
  }

  return (
    <div className="editorial-app">
      <TopAnnouncement />

      <Navbar
        cartCount={cartCount}
        onOpenAdmin={handleOpenAdmin}
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      <main>
        {route === ROUTES.about && <About onSelectCollection={handleSelectCollection} />}

        {route === ROUTES.catalog && (
          <BookShowcase
            onAddToCart={handleAddToCart}
            onSelectBook={(id) => setSelectedBookId(id)}
            refreshTrigger={refreshTrigger}
            collectionRequest={collectionRequest}
          />
        )}

        {route === ROUTES.home && (
          <>
            <Hero />

            <LatestBooks
              onAddToCart={handleAddToCart}
              onSelectBook={(id) => setSelectedBookId(id)}
              refreshTrigger={refreshTrigger}
            />

            <Collections onSelectCollection={handleSelectCollection} />

            <Bookmail />
          </>
        )}
      </main>

      <Footer onSelectCollection={handleSelectCollection} />

      {/* MODAL 1: Book Details & Reviews */}
      {selectedBookId && (
        <BookDetailModal
          bookId={selectedBookId}
          onClose={() => setSelectedBookId(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* MODAL 2: Admin Login Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      {/* MODAL 3: Admin / Gestión Panel Form */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onBookCreated={handleBookCreated}
        onOpenLogin={() => setIsLoginOpen(true)}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <EditorialMain />
    </AuthProvider>
  );
}

export default App;
