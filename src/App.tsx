import { HashRouter, Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "@/components/layout/AppLayout";
import { RouteFocus } from "@/components/layout/RouteFocus";
import { Toaster } from "@/components/ui/sonner";
import { CallPage } from "@/pages/CallPage";
import { EmergencyPage } from "@/pages/EmergencyPage";
import { HomePage } from "@/pages/HomePage";
import { MapPage } from "@/pages/MapPage";
import { ProtocolPage } from "@/pages/ProtocolPage";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { LocationProvider } from "@/state/LocationContext";
import { ReportProvider } from "@/state/ReportContext";
import { SimulationProvider } from "@/state/SimulationContext";

export default function App() {
  return (
    <LanguageProvider>
      <SimulationProvider>
        <LocationProvider>
          <ReportProvider>
            <HashRouter>
              <RouteFocus />
              <Routes>
                <Route element={<AppLayout withNav />}>
                  <Route index element={<HomePage />} />
                  <Route path="map" element={<MapPage />} />
                  <Route path="emergency/:type/protocol" element={<ProtocolPage />} />
                </Route>
                <Route element={<AppLayout />}>
                  <Route path="emergency/:type" element={<EmergencyPage />} />
                  <Route path="emergency/:type/call" element={<CallPage />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </HashRouter>
            <Toaster />
          </ReportProvider>
        </LocationProvider>
      </SimulationProvider>
    </LanguageProvider>
  );
}
