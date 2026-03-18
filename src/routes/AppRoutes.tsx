import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import { DashboardPage } from "../pages/DashboardPage";
import { EventiPage } from "../pages/EventiPage";
import { UtentiPage } from "../pages/UtentiPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { IscrizioniPage } from "../pages/IscrizioniPage";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route
          index element={
                          <ProtectedRoute>
                            <DashboardPage />
                          </ProtectedRoute>
                        }/>
        <Route
          path="eventi" element={
                          <ProtectedRoute>
                            <EventiPage />
                          </ProtectedRoute>
                        }
        />
        <Route
          path="utenti" element={
                            <ProtectedRoute>
                              <UtentiPage />
                            </ProtectedRoute>
                          }
        />
        <Route
        path="iscrizioni"
        element={
          <ProtectedRoute>
            <IscrizioniPage />
          </ProtectedRoute>
        } />
      </Route>
      
                
    </Routes>
  );
};