import { createContext, useContext, useState } from 'react';
import type { FC, ReactNode } from 'react';

export type CurrencyCode = 'USD' | 'EUR' | 'CAD';
export type UnitSystem = 'metric' | 'imperial';
export type LanguageCode = 'en' | 'es' | 'pt';

const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  CAD: { symbol: 'C$', rate: 1.38 },
};

const TRANSLATIONS: Record<
  LanguageCode,
  {
    navHome: string;
    navInventory: string;
    navServices: string;
    navTools: string;
    navAbout: string;
    navContact: string;
    getQuote: string;
    trustedBadge: string;
    heroLine1: string;
    heroLine2: string;
    heroSubtitle: string;
    browseInventory: string;
    requestQuote: string;
    featuredInventory: string;
    equipmentReady: string;
    viewFullInventory: string;
    sendRequest: string;
  }
> = {
  en: {
    navHome: 'HOME',
    navInventory: 'INVENTORY',
    navServices: 'SERVICES',
    navTools: 'BUYER TOOLS',
    navAbout: 'ABOUT',
    navContact: 'CONTACT',
    getQuote: 'GET A QUOTE',
    trustedBadge: 'TRUSTED DEALER SINCE 2013',
    heroLine1: 'HEAVY EQUIPMENT',
    heroLine2: 'BUILT TO WORK.',
    heroSubtitle:
      'Excavators, bulldozers, loaders, cranes and more. Quality used and new construction machinery shipped worldwide from our Medley, Florida yard.',
    browseInventory: 'BROWSE INVENTORY',
    requestQuote: 'REQUEST A QUOTE',
    featuredInventory: 'FEATURED INVENTORY',
    equipmentReady: 'EQUIPMENT READY TO SHIP',
    viewFullInventory: 'VIEW FULL INVENTORY',
    sendRequest: 'SEND REQUEST',
  },
  es: {
    navHome: 'INICIO',
    navInventory: 'INVENTARIO',
    navServices: 'SERVICIOS',
    navTools: 'HERRAMIENTAS',
    navAbout: 'NOSOTROS',
    navContact: 'CONTACTO',
    getQuote: 'COTIZAR',
    trustedBadge: 'DISTRIBUIDOR CONFIABLE DESDE 2013',
    heroLine1: 'MAQUINARIA PESADA',
    heroLine2: 'LISTA PARA TRABAJAR.',
    heroSubtitle:
      'Excavadoras, bulldozers, cargadores, grúas y más. Maquinaria nueva y usada de calidad enviada a todo el mundo desde nuestro patio en Medley, Florida.',
    browseInventory: 'VER INVENTARIO',
    requestQuote: 'SOLICITAR COTIZACIÓN',
    featuredInventory: 'INVENTARIO DESTACADO',
    equipmentReady: 'EQUIPOS LISTOS PARA ENVÍO',
    viewFullInventory: 'VER INVENTARIO COMPLETO',
    sendRequest: 'ENVIAR SOLICITUD',
  },
  pt: {
    navHome: 'INÍCIO',
    navInventory: 'ESTOQUE',
    navServices: 'SERVIÇOS',
    navTools: 'FERRAMENTAS',
    navAbout: 'SOBRE',
    navContact: 'CONTATO',
    getQuote: 'ORÇAMENTO',
    trustedBadge: 'FORNECEDOR CONFIÁVEL DESDE 2013',
    heroLine1: 'MÁQUINAS PESADAS',
    heroLine2: 'FEITAS PARA TRABALHAR.',
    heroSubtitle:
      'Escavadeiras, tratores de esteira, carregadeiras, guindastes e mais. Máquinas novas e seminovas enviadas para o mundo todo do nosso pátio em Medley, Flórida.',
    browseInventory: 'VER ESTOQUE',
    requestQuote: 'SOLICITAR ORÇAMENTO',
    featuredInventory: 'ESTOQUE EM DESTAQUE',
    equipmentReady: 'MÁQUINAS PRONTAS PARA ENVIO',
    viewFullInventory: 'VER ESTOQUE COMPLETO',
    sendRequest: 'ENVIAR SOLICITAÇÃO',
  },
};

interface PreferencesContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  unitSystem: UnitSystem;
  setUnitSystem: (u: UnitSystem) => void;
  lang: LanguageCode;
  setLang: (l: LanguageCode) => void;
  t: (typeof TRANSLATIONS)['en'];
  formatUsd: (usdAmount: number) => string;
  formatEstMonthly: (estMonthlyStr: string) => string;
  formatSpecValue: (rawValue: string) => string;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export const PreferencesProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric');
  const [lang, setLang] = useState<LanguageCode>('en');

  const formatUsd = (usdAmount: number): string => {
    const cfg = CURRENCY_RATES[currency];
    const converted = Math.round(usdAmount * cfg.rate);
    return `${cfg.symbol}${converted.toLocaleString()}`;
  };

  const formatEstMonthly = (estMonthlyStr: string): string => {
    const num = parseInt(estMonthlyStr.replace(/[^0-9]/g, ''), 10);
    if (!num) return estMonthlyStr;
    return `${formatUsd(num)}/mo`;
  };

  const formatSpecValue = (rawValue: string): string => {
    if (unitSystem === 'metric') return rawValue;

    // Convert kg -> lbs
    const kgMatch = rawValue.match(/^([\d,.]+)\s*kg$/i);
    if (kgMatch) {
      const kg = parseFloat(kgMatch[1].replace(/,/g, ''));
      if (!Number.isNaN(kg)) {
        return `${Math.round(kg * 2.20462).toLocaleString()} lbs`;
      }
    }

    // Convert m³ -> yd³
    const m3Match = rawValue.match(/^([\d,.]+)\s*m³$/i);
    if (m3Match) {
      const m3 = parseFloat(m3Match[1].replace(/,/g, ''));
      if (!Number.isNaN(m3)) {
        return `${(m3 * 1.30795).toFixed(2)} yd³`;
      }
    }

    // Convert standalone meters "8.2 m" -> "26.9 ft"
    const mMatch = rawValue.match(/^([\d,.]+)\s*m$/i);
    if (mMatch) {
      const m = parseFloat(mMatch[1].replace(/,/g, ''));
      if (!Number.isNaN(m)) {
        return `${(m * 3.28084).toFixed(1)} ft`;
      }
    }

    // Convert km/h -> mph
    const kmhMatch = rawValue.match(/^([\d,.]+)\s*km\/h$/i);
    if (kmhMatch) {
      const kmh = parseFloat(kmhMatch[1].replace(/,/g, ''));
      if (!Number.isNaN(kmh)) {
        return `${(kmh * 0.621371).toFixed(1)} mph`;
      }
    }

    return rawValue;
  };

  return (
    <PreferencesContext.Provider
      value={{
        currency,
        setCurrency,
        unitSystem,
        setUnitSystem,
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        formatUsd,
        formatEstMonthly,
        formatSpecValue,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = (): PreferencesContextValue => {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
};
