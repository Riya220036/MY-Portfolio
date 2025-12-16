import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import GameMenu from "./components/GameMenu";
import WorldMap from "./components/WorldMap";
import GameHUDOverlay from "./components/GameHUDOverlay";
import CharacterPage from "./pages/CharacterPage";
import CertificationsPage from "./pages/CertificationsPage";
import SkillsPage from "./pages/SkillsPage";
import QuestsPage from "./pages/QuestsPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <GameHUDOverlay />
            <Routes>
              <Route path="/" element={<GameMenu />} />
              <Route path="/world-map" element={<WorldMap />} />
              <Route path="/character" element={<CharacterPage />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/quests" element={<QuestsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;