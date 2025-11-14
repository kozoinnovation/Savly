"use client";

import { useEffect, useState, createContext, useContext, ReactNode, ReactElement } from 'react';

type DeviceMode = 'mobile' | 'desktop';

type DeviceModeContextType = {
  isMobile: boolean;
  isDesktop: boolean;
  deviceMode: DeviceMode;
  toggleDeviceMode: () => void;
};

const DeviceModeContext = createContext<DeviceModeContextType | undefined>(undefined);

export function DeviceModeProvider({ children }: { children: ReactNode }): ReactElement {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleDeviceMode = () => {
    setDeviceMode(prev => prev === 'mobile' ? 'desktop' : 'mobile');
  };

  const isDesktop = !isMobile;

  return (
    <DeviceModeContext.Provider value={{ isMobile, isDesktop, deviceMode, toggleDeviceMode }}>
      {children}
    </DeviceModeContext.Provider>
  );
}

export function useDeviceMode() {
  const context = useContext(DeviceModeContext);
  if (context === undefined) {
    throw new Error('useDeviceMode must be used within a DeviceModeProvider');
  }
  return context;
}
