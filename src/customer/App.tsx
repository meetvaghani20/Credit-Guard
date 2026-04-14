import "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import ReactGA from "react-ga4";
import { useEffect, Suspense, lazy } from "react";
import { HelmetProvider } from "react-helmet-async";
import { useAuth } from "@/contexts/AuthContext";

// Lazy load pages for better performance
const Index = lazy(() => import("./Index"));
const Dashboard = lazy(() => import("./Dashboard"));
const Upload = lazy(() => import("./Upload"));
const Predict = lazy(() => import("./Predict"));
const Banks = lazy(() => import("./Banks"));
const AllLoan = lazy(() => import("./AllLoan"));
const Settings = lazy(() => import("./Settings"));
const Profile = lazy(() => import("./Profile"));
const FAQ = lazy(() => import("./FAQ"));
const About = lazy(() => import("./About"));
const Contact = lazy(() => import("./Contact"));
const Login = lazy(() => import("./Login"));
const Register = lazy(() => import("./Register"));
const NotFound = lazy(() => import("./NotFound"));

// Initialize GA only if measurement ID is provided (non-blocking)
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || "";
if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== "GA_MEASUREMENT_ID") {
  try {
    ReactGA.initialize(GA_MEASUREMENT_ID);
  } catch (error) {
    console.warn("Failed to initialize Google Analytics:", error);
  }
}

const queryClient = new QueryClient();

const AppContent = () => {
  const location = useLocation();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== "GA_MEASUREMENT_ID") {
      ReactGA.send({ hitType: "pageview", page: location.pathname });
    }
  }, [location]);

  const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      );
    }

    if (!user) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
  };

  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <Routes>
        <Route path="" element={<Index />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <Upload />
            </ProtectedRoute>
          }
        />
        <Route
          path="/predict"
          element={
            <ProtectedRoute>
              <Predict />
            </ProtectedRoute>
          }
        />
        <Route
          path="/banks"
          element={
            <ProtectedRoute>
              <Banks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/AllLoan"
          element={
            <ProtectedRoute>
              <AllLoan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Profile"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;



