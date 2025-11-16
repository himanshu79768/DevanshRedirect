import React from 'react';
import {
  APP_NAME,
  APP_SUBTITLE,
  APP_DESCRIPTION,
  OFFICIAL_APK_URL,
  APKPURE_URL,
  WEB_APP_URL,
  APP_VERSION,
  APK_SIZE,
  LAST_UPDATED,
  FEATURES,
  WHY_CHOOSE_US_FEATURES,
  COPYRIGHT_HOLDER,
  DEVELOPER_NAME,
  DEVELOPER_PHONE,
} from './constants';
import { AnimatedSection } from './components/AnimatedSection';
import { DownloadButton, ButtonVariant } from './components/DownloadButton';
import { FeatureChip } from './components/FeatureChip';
import { AppIconPlaceholder } from './components/icons/AppIconPlaceholder';
import { InfoIcon } from './components/icons/InfoIcon';
import { PackageIcon } from './components/icons/PackageIcon';
import { CalendarIcon } from './components/icons/CalendarIcon';
import { ShieldCheckIcon } from './components/icons/ShieldCheckIcon';
import { GlobeIcon } from './components/icons/GlobeIcon';
import { RocketIcon } from './components/icons/RocketIcon';
import { LockIcon } from './components/icons/LockIcon';
import { UsersIcon } from './components/icons/UsersIcon';
import { Navbar } from './components/Navbar';


const App: React.FC = () => {
    const whyChooseUsIcons = [<RocketIcon />, <LockIcon />, <UsersIcon />];
  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans">
      <Navbar />

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-[#f5efe3] bg-[linear-gradient(to_right,#0b37280f_1px,transparent_1px),linear-gradient(to_bottom,#0b37280f_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="absolute top-0 left-0 -z-20 h-full w-full bg-gradient-to-br from-emerald-200/20 via-[#f5efe3] to-[#f5efe3] animate-gradient-pan"></div>

      <main className="container mx-auto px-4 pt-28 sm:pt-32 text-center">
        
        {/* Hero Section */}
        <AnimatedSection className="flex flex-col items-center">
            <AppIconPlaceholder className="w-36 h-36 md:w-40 md:h-40 mb-6" />
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#4a2c2a]">
            {APP_NAME}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-[#0b3728]/70 max-w-2xl mx-auto">
            {APP_SUBTITLE}
          </p>
        </AnimatedSection>
        
        {/* Main Content Card */}
        <AnimatedSection delay={0.1}>
          <div id="download" className="mt-12 max-w-4xl mx-auto bg-white/60 backdrop-blur-xl border border-white/50 shadow-lg rounded-3xl p-6 md:p-10 transition-all duration-300 hover:shadow-2xl hover:border-white/80">

            {/* App Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <InfoItem icon={<PackageIcon />} label="Version" value={APP_VERSION} />
              <InfoItem icon={<InfoIcon />} label="File Size" value={APK_SIZE} />
              <InfoItem icon={<CalendarIcon />} label="Last Updated" value={LAST_UPDATED} />
            </div>

            {/* Download Buttons Section */}
            <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
              <DownloadButton href={OFFICIAL_APK_URL} variant={ButtonVariant.Primary}>
                Download APK (Official)
              </DownloadButton>
              <DownloadButton href={APKPURE_URL} variant={ButtonVariant.Secondary}>
                Mirror on APKPure
              </DownloadButton>
              <DownloadButton href={WEB_APP_URL} variant={ButtonVariant.Tertiary} icon={<GlobeIcon />}>
                Use on Web
              </DownloadButton>
            </div>
            <div className="mt-4 flex items-center justify-center text-sm text-[#0b3728]">
                <ShieldCheckIcon className="w-4 h-4 mr-2" />
                <span>Secure and verified download</span>
            </div>

            {/* Description Section */}
            <div id="about" className="mt-10 pt-8 border-t border-[#0b3728]/10">
              <h2 className="text-2xl font-semibold text-[#0b3728]">About the App</h2>
              <p className="mt-3 text-[#0b3728]/80 max-w-2xl mx-auto">
                {APP_DESCRIPTION}
              </p>
            </div>

            {/* Features Section */}
            <div id="features" className="mt-8">
               <h3 className="text-lg font-semibold text-[#0b3728]/90 mb-4">Key Features</h3>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {FEATURES.map((feature, index) => (
                  <FeatureChip key={index} text={feature} />
                ))}
              </div>
            </div>

          </div>
        </AnimatedSection>

        {/* Why Choose Us Section */}
        <AnimatedSection delay={0.2}>
            <div className="mt-12 py-12 max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold text-[#0b3728] mb-12">Built For Your Business</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    {WHY_CHOOSE_US_FEATURES.map((feature, index) => (
                        <div key={index} className="bg-white/70 p-6 rounded-2xl border border-white/60 transition-all duration-300 hover:shadow-xl hover:border-white hover:-translate-y-2">
                           <div className="text-[#0b3728] mb-4">
                                {React.cloneElement(whyChooseUsIcons[index], { className: "w-8 h-8" })}
                            </div>
                            <h3 className="text-xl font-semibold text-[#0b3728] mb-2">{feature.title}</h3>
                            <p className="text-[#0b3728]/80">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedSection>


        {/* Footer */}
        <AnimatedSection delay={0.2}>
          <footer className="mt-4 py-8 text-center text-[#0b3728]/60 border-t border-[#0b3728]/10">
            <p>&copy; {new Date().getFullYear()} {COPYRIGHT_HOLDER}. All Rights Reserved.</p>
             <p className="text-sm mt-2">Developed by {DEVELOPER_NAME} | Contact: {DEVELOPER_PHONE}</p>
          </footer>
        </AnimatedSection>
      </main>
    </div>
  );
};

interface InfoItemProps {
    icon: React.ReactNode;
    label: string;
    value: string;
}

const InfoItem: React.FC<InfoItemProps> = ({ icon, label, value }) => (
    <div className="flex items-center gap-4 bg-white/70 p-4 rounded-xl border border-white/50">
        <div className="flex-shrink-0 text-[#0b3728]">
            {icon}
        </div>
        <div>
            <p className="text-sm text-[#0b3728]/70">{label}</p>
            <p className="font-semibold text-[#0b3728]">{value}</p>
        </div>
    </div>
);


export default App;