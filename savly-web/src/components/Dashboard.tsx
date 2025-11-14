"use client";

import { useDeviceMode } from '@/hooks/useDeviceMode';
import MobileDashboard from './MobileDashboard';
import DesktopDashboard from './DesktopDashboard';

export default function Dashboard() {
  const { isMobile } = useDeviceMode();

  if (isMobile) {
    return <MobileDashboard />;
  }

  return <DesktopDashboard />;
}

