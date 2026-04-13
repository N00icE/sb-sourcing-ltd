import { Mail, Phone, Globe } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-[#1a1a1a] text-white py-2 px-4 hidden md:block">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
        <div className="flex items-center gap-6">
          <a href="mailto:tariqul@rssourcingltd.com" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
            <Mail size={14} />
            <span>tariqul@rssourcingltd.com</span>
          </a>
          <div className="flex items-center gap-2">
            <Phone size={14} />
            <span>+880 1711319267 & +880 1732232481</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Globe size={14} />
          <span className="flex items-center gap-1">
            EN <span className="text-[10px]">▼</span>
          </span>
        </div>
      </div>
    </div>
  );
}
