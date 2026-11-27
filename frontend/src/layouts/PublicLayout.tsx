import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { MobileActionBar } from '../components/MobileActionBar';
import { getPublicSettings } from '../services/api';
import type { SiteSettings } from '../types';

export const PublicLayout: FC = () => {
  const [settings, setSettings] = useState<SiteSettings>({
    phone: '(645) 246-5248',
    whatsapp_number: '(645) 246-5248',
    email: 'info@machineryintertrade.com',
    company_name: 'Machinery Inter Trade Group Inc.',
    short_name: 'MITG',
  });

  useEffect(() => {
    getPublicSettings()
      .then((data) => {
        if (data && Object.keys(data).length > 0) {
          setSettings(data);
        }
      })
      .catch((err) => {
        console.warn('Failed to load public settings:', err);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white pb-14 sm:pb-0">
      <Navbar phone={settings.phone} />
      <main className="flex-grow">
        <Outlet context={{ settings }} />
      </main>
      <Footer settings={settings} />
      <WhatsAppButton phone={settings.whatsapp_number || settings.phone} />
      <MobileActionBar
        phone={settings.phone}
        whatsappNumber={settings.whatsapp_number || settings.phone}
      />
    </div>
  );
};
