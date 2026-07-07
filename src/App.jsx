import { lazy, Suspense, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import MainLayout from './layouts/MainLayout';
import Preloader from './components/Preloader';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <Suspense fallback={null}>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="*" element={
                  <div className="min-h-screen flex items-center justify-center flex-col gap-4 text-center">
                    <h1 className="text-4xl font-bold">404</h1>
                    <p className="text-foreground/60">Page not found</p>
                  </div>
                } />
              </Route>
            </Routes>
          </motion.div>
        )}
      </Suspense>
    </>
  );
}

export default App;
