import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'billy_auto_paint_custom_logo_v1';

export interface CustomLogoConfig {
  dataUrl: string | null;
  showWordmark: boolean;
  wordmarkPreferenceVersion?: number;
}

interface LogoContextValue {
  config: CustomLogoConfig;
  setCustomLogo: (dataUrl: string, showWordmark?: boolean) => void;
  setShowWordmark: (show: boolean) => void;
  resetLogo: () => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const DEFAULT_CONFIG: CustomLogoConfig = {
  dataUrl: null,
  showWordmark: false,
  wordmarkPreferenceVersion: 2,
};

const DEFAULT_FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M7 4H33L37 8V32L33 36H7L3 32V8L7 4Z' fill='%23121417' stroke='%234B5563' stroke-width='1.5'/%3E%3Cpath d='M10 29L17.5 11H23L15.5 29H10Z' fill='%23E63946'/%3E%3Cpath d='M19 29L26.5 11H30.5L23 29H19Z' fill='%23FFB703'/%3E%3Ccircle cx='28.5' cy='26.5' r='2.5' fill='%23FFFFFF'/%3E%3C/svg%3E";

const LogoContext = createContext<LogoContextValue | null>(null);

function loadStoredConfig(): CustomLogoConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<CustomLogoConfig>;
    const hasV2Pref = parsed.wordmarkPreferenceVersion === 2;
    return {
      dataUrl: typeof parsed.dataUrl === 'string' ? parsed.dataUrl : null,
      showWordmark: hasV2Pref && typeof parsed.showWordmark === 'boolean' ? parsed.showWordmark : false,
      wordmarkPreferenceVersion: 2,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function LogoProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<CustomLogoConfig>(() => loadStoredConfig());
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    try {
      if (config.dataUrl) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors cleanly
    }

    const link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (link) {
      link.href = config.dataUrl ?? DEFAULT_FAVICON;
    }
  }, [config]);

  const setCustomLogo = (dataUrl: string, showWordmark = config.showWordmark) => {
    setConfig({ dataUrl, showWordmark, wordmarkPreferenceVersion: 2 });
  };

  const setShowWordmark = (show: boolean) => {
    setConfig((prev) => ({
      ...prev,
      showWordmark: show,
      wordmarkPreferenceVersion: 2,
    }));
  };

  const resetLogo = () => {
    setConfig(DEFAULT_CONFIG);
  };

  return (
    <LogoContext.Provider
      value={{
        config,
        setCustomLogo,
        setShowWordmark,
        resetLogo,
        isModalOpen,
        openModal: () => setIsModalOpen(true),
        closeModal: () => setIsModalOpen(false),
      }}
    >
      {children}
    </LogoContext.Provider>
  );
}

export function useLogo() {
  const ctx = useContext(LogoContext);
  if (!ctx) {
    throw new Error('useLogo debe utilizarse dentro de LogoProvider');
  }
  return ctx;
}
