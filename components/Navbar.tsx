import React from 'react';
import { APP_NAME, NAV_LINKS, OFFICIAL_APK_URL } from '../constants';
import { DownloadCloudIcon } from './icons/DownloadCloudIcon';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#f5efe3]/80 backdrop-blur-xl border-b border-[#0b3728]/10 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#0b3728]">{APP_NAME}</span>
          </a>
          
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-[#0b3728]/80 hover:text-[#0b3728] transition-colors duration-300 relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-[#0b3728] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <a
            href={OFFICIAL_APK_URL}
            className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0b3728] to-[#10b981] rounded-full shadow-md hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-[#0b3728]/30"
          >
            <DownloadCloudIcon className="w-4 h-4" />
            Download
          </a>
          
        </div>
      </div>
    </header>
  );
};