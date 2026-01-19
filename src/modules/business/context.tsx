import React, { createContext, useContext, useEffect, useState } from 'react';

// ---- Types ----
export interface BusinessConfig {
  id: string;
  name: string;
  currency: string;          // Symbol, e.g. "RD$", "$", "€"
  currencyCode?: string;     // ISO code, e.g. "DOP", "USD", "EUR"
  locale?: string;           // e.g. "es-DO", "en-US"
}

interface BusinessContextValue {
  business: BusinessConfig | null;
  loading: boolean;
  setBusiness: (business: BusinessConfig) => void;
  clearBusiness: () => void;
}

// ---- Context ----
const BusinessContext = createContext<BusinessContextValue | undefined>(undefined);

// ---- Provider ----
export const BusinessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [business, setBusinessState] = useState<BusinessConfig | null>(null);
  const [loading, setLoading] = useState(true);

  // Load business from persistence (login / bootstrap)
  useEffect(() => {
    const stored = localStorage.getItem('colmapp.business');

    if (stored) {
      try {
        setBusinessState(JSON.parse(stored));
      } catch {
        localStorage.removeItem('colmapp.business');
      }
    }

    setLoading(false);
  }, []);

  const setBusiness = (data: BusinessConfig) => {
    setBusinessState(data);
    localStorage.setItem('colmapp.business', JSON.stringify(data));
  };

  const clearBusiness = () => {
    setBusinessState(null);
    localStorage.removeItem('colmapp.business');
  };

  return (
    <BusinessContext.Provider
      value={{
        business,
        loading,
        setBusiness,
        clearBusiness,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

// ---- Hook ----
export const useBusiness = (): BusinessContextValue => {
  const ctx = useContext(BusinessContext);

  if (!ctx) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }

  return ctx;
};
