import React, { useState } from 'react';
import { DownloadCloudIcon } from './icons/DownloadCloudIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';

export enum ButtonVariant {
  Primary = 'primary',
  Secondary = 'secondary',
  Tertiary = 'tertiary'
}

interface DownloadButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  icon?: React.ReactNode;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  href,
  children,
  variant = ButtonVariant.Primary,
  icon = <DownloadCloudIcon />,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (isLoading) return;

    setIsLoading(true);

    try {
      const response = await fetch(href);
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      const filename = href.substring(href.lastIndexOf('/') + 1);
      a.download = filename || 'GayatriTimbers.apk';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback to direct navigation if fetch fails
      window.open(href, '_blank');
    } finally {
      setIsLoading(false);
    }
  };

  const isPrimaryDownload = variant === ButtonVariant.Primary;

  const baseClasses = "group relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantClasses = {
    [ButtonVariant.Primary]: "bg-gradient-to-r from-[#0b3728] to-[#10b981] text-white hover:opacity-90 focus:ring-[#0b3728] shadow-lg hover:shadow-xl hover:shadow-[#0b3728]/40",
    [ButtonVariant.Secondary]: "bg-transparent border-2 border-[#0b3728] text-[#0b3728] hover:bg-[#0b3728] hover:text-white focus:ring-[#0b3728]",
    [ButtonVariant.Tertiary]: "bg-white/70 text-[#0b3728]/80 border border-transparent hover:bg-white hover:border-white/50 focus:ring-[#0b3728]/50",
  };

  return (
    <a
      href={href}
      onClick={isPrimaryDownload ? handleDownload : undefined}
      target={isPrimaryDownload ? undefined : "_blank"}
      rel={isPrimaryDownload ? undefined : "noopener noreferrer"}
      className={`${baseClasses} ${variantClasses[variant]}`}
      style={isLoading ? { cursor: 'not-allowed' } : {}}
      aria-live="polite"
    >
      {isLoading && isPrimaryDownload ? (
        <>
          <SpinnerIcon className="w-5 h-5 mr-3" />
          Downloading...
        </>
      ) : (
        <>
          {React.cloneElement(icon as React.ReactElement, { className: "w-5 h-5 mr-3 transition-transform duration-300 group-hover:-translate-y-0.5" })}
          {children}
        </>
      )}
    </a>
  );
};
