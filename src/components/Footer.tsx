export const Footer = () => {
  return (
    <footer className="py-12 border-t border-dotted-custom bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black flex items-center justify-center rounded-sm">
            <span className="text-brand-accent font-bold text-sm">D</span>
          </div>
          <span className="font-display font-bold text-lg tracking-tight">DentAI</span>
        </div>
        
        <div className="flex gap-8 text-sm text-gray-500">
          <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-black transition-colors">Cookies</a>
        </div>
        
        <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
          © 2026 DENTAI_SYSTEMS_CORP // ALL_RIGHTS_RESERVED
        </div>
      </div>
    </footer>
  );
};
