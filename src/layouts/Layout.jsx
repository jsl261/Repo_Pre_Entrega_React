import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-pink-50">
      <Header />
      <Navbar />
      <main className="flex-grow p-6 max-w-6xl w-full mx-auto">
        {children}
      </main>
      <Footer />
    </div>
  );
}