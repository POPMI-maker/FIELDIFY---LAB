import Navbar from './Navbar';
import Footer from './Footer';

export default function PageLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6FFD9] text-[#0B0B0B] transition-colors duration-200 dark:bg-[#0B0B0B] dark:text-[#F6FFD9]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
