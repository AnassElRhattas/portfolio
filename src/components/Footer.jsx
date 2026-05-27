import { Heart } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 py-8 text-center">
      <p className="text-gray-500 text-sm flex items-center justify-center">
        &copy; {year} Anass El Rhattas. Conçu avec <Heart className="w-4 h-4 text-secondary mx-1 fill-current" /> et React & Tailwind CSS.
      </p>
    </footer>
  );
};

export default Footer;
