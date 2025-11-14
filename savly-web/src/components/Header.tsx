"use client";

import { Home, LayoutDashboard, Settings, LogOut, User, Monitor, Smartphone } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useLanguage } from './LanguageProvider';
import { useDeviceMode } from '@/hooks/useDeviceMode';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

type View = 'home' | 'budgets' | 'settings';

type HeaderProps = {
  currentView: View;
  onNavigate: (view: View) => void;
  isAuthenticated: boolean;
  onLogout: () => void;
  userEmail?: string;
};

export default function Header({
  currentView,
  onNavigate,
  isAuthenticated,
  onLogout,
  userEmail,
}: HeaderProps) {
  const { t } = useLanguage();
  const { isMobile, toggleDeviceMode } = useDeviceMode();

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <h1 className="text-primary cursor-pointer" onClick={() => onNavigate('home')}>
            Savly
          </h1>
          
          {isAuthenticated && (
            <nav className="hidden md:flex gap-1">
              <Button
                variant={currentView === 'home' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('home')}
              >
                <Home className="mr-2 h-4 w-4" />
                {t('nav.home')}
              </Button>
              <Button
                variant={currentView === 'budgets' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('budgets')}
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                {t('nav.budgets')}
              </Button>
              <Button
                variant={currentView === 'settings' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('settings')}
              >
                <Settings className="mr-2 h-4 w-4" />
                {t('nav.settings')}
              </Button>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={toggleDeviceMode}
                    className="h-9 w-9"
                  >
                    {isMobile ? (
                      <Smartphone className="h-4 w-4" />
                    ) : (
                      <Monitor className="h-4 w-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {isMobile ? 'Switch to Desktop View' : 'Switch to Mobile View'}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
          
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem disabled className="text-muted-foreground">
                  {userEmail || 'user@example.com'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  {t('nav.logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
        </div>
      </div>

      {/* Mobile navigation */}
      {isAuthenticated && (
        <nav className="md:hidden flex border-t border-border">
          <Button
            variant={currentView === 'home' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onNavigate('home')}
            className="flex-1 rounded-none"
          >
            <Home className="h-4 w-4" />
          </Button>
          <Button
            variant={currentView === 'budgets' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onNavigate('budgets')}
            className="flex-1 rounded-none"
          >
            <LayoutDashboard className="h-4 w-4" />
          </Button>
          <Button
            variant={currentView === 'settings' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onNavigate('settings')}
            className="flex-1 rounded-none"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </nav>
      )}
    </header>
  );
}

