import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { QuoteProvider } from './context/QuoteContext';
import { useQuote } from './context/useQuote';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import QuoteDrawer from './components/QuoteDrawer';
import CompareBar from './components/CompareBar';
import ScrollProgress from './components/ScrollProgress';

// Lazy-loaded route chunks (EP-10 Code Splitting: each page downloads only when visited)
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ProductsPage = lazy(() => import('./pages/ProductsPage.jsx'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage.jsx'));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function QuoteToast() {
  const { toast, openDrawer } = useQuote();
  if (!toast) return null;
  return (
    <div className="fixed bottom-20 right-5 z-[85] animate-toast">
      <button
        type="button"
        onClick={openDrawer}
        className="flex items-center gap-2.5 rounded-2xl border border-[#25D366]/40 bg-[#071B33] px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-2xl hover:bg-[#0B2E54] cursor-pointer"
      >
        <CheckCircle2 className="h-4 w-4 text-[#25D366] shrink-0" />
        <span>{toast}</span>
        <span className="ml-1 rounded-lg bg-white/10 px-2 py-0.5 text-[11px] font-bold text-[#8BC0EE]">
          View
        </span>
      </button>
    </div>
  );
}

function PageLoader() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center pt-18 bg-[#F8FAFC]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-3 border-slate-200 border-t-[#0B2E54]" />
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Loading Frame-X...
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <QuoteProvider>
        <ScrollProgress />
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:category" element={<ProductsPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/calculator" element={<CalculatorPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingWhatsApp />
          <CompareBar />
          <QuoteToast />
          <QuoteDrawer />
        </div>
      </QuoteProvider>
    </BrowserRouter>
  );
}
