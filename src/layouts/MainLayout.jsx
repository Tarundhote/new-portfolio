import { Outlet } from 'react-router-dom';
import { useLenis } from '../hooks/useLenis';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';

export default function MainLayout() {
  // Initialize lenis smooth scrolling
  useLenis();

  return (
    <div className="relative min-h-screen flex flex-col selection:bg-primary/30">
      <CustomCursor />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
