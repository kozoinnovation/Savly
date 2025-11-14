"use client";

import { useEffect, useState } from "react";
import { useSessionContext } from "@supabase/auth-helpers-react";
import AuthPage from "@/components/AuthPage";
import BudgetsPage from "@/components/BudgetsPage";
import Dashboard from "@/components/Dashboard";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SettingsPage from "@/components/SettingsPage";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { DeviceModeProvider } from "@/hooks/useDeviceMode";
import { toast } from "sonner";
import { getBrowserSupabaseClient } from "@/lib/supabase/client";

type View = "home" | "budgets" | "settings";

export default function Page() {
  const { session } = useSessionContext();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>("home");
  const [userEmail, setUserEmail] = useState<string | undefined>();

  useEffect(() => {
    if (session) {
      setIsAuthenticated(true);
      setUserEmail(session.user.email);
    } else {
      setIsAuthenticated(false);
      setUserEmail(undefined);
    }
  }, [session]);

  useEffect(() => {
    const handleOnline = () => {
      toast.success("オンラインに戻りました");
    };

    const handleOffline = () => {
      toast.warning("オフライン中です。データはローカルに保存されます");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    toast.success("ログインしました");
  };

  const handleLogout = async () => {
    const supabase = getBrowserSupabaseClient();
    await supabase.auth.signOut();
    setIsAuthenticated(false);
    setCurrentView("home");
    toast.info("ログアウトしました");
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };

  return (
    <ThemeProvider defaultTheme="dark">
      <LanguageProvider defaultLanguage="ja">
        <DeviceModeProvider>
          {isAuthenticated ? (
            <div className="min-h-screen flex flex-col">
              <Header
                currentView={currentView}
                onNavigate={handleNavigate}
                isAuthenticated={isAuthenticated}
                onLogout={handleLogout}
                userEmail={userEmail}
              />

              <main className="container mx-auto px-4 py-6 flex-1">
                {currentView === "home" && <Dashboard />}
                {currentView === "budgets" && <BudgetsPage />}
                {currentView === "settings" && <SettingsPage onLogout={handleLogout} />}
              </main>

              <Footer />
            </div>
          ) : (
            <AuthPage onAuthSuccess={handleAuthSuccess} />
          )}

          <Toaster position="top-center" richColors />
        </DeviceModeProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
