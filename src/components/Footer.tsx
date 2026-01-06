import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/5 text-center relative z-10 bg-[#0a0a16]">
      <p className="text-gray-500 flex items-center justify-center gap-2 text-sm">
        © 2025 Kaviya Govindan. Built with <Heart size={14} className="text-red-500 fill-red-500" /> using React & Tailwind.
      </p>
    </footer>
  );
};
