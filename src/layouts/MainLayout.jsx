import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Outlet } from 'react-router-dom';

export function MainLayout({ }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      {/* This main tag is the Body. flex-1 forces it to fill all empty space */}
      <main className="flex-grow p-6 bg-gray-50">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}