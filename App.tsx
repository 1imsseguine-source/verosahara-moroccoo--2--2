
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ToursPage from './pages/ToursPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import Article1Page from './pages/Article1Page';
import Article2Page from './pages/Article2Page';
import Article3Page from './pages/Article3Page';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const pageKey = Object.keys(Page).find(key => Page[key as keyof typeof Page] === hash);
      if (pageKey) {
        setCurrentPage(Page[pageKey as keyof typeof Page]);
      } else {
        setCurrentPage(Page.Home);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); 

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
  
  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage navigate={navigate} />;
      case Page.Tours:
        return <ToursPage />;
      case Page.About:
        return <AboutPage />;
      case Page.Contact:
        return <ContactPage />;
      case Page.Article1:
        return <Article1Page navigate={navigate}/>;
      case Page.Article2:
        return <Article2Page navigate={navigate}/>;
      case Page.Article3:
        return <Article3Page navigate={navigate}/>;
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="bg-[#FFF8F0] min-h-screen flex flex-col text-[#4A4A4A]">
      <Header navigate={navigate} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
