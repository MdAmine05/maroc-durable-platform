
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import StyleGuide from "./components/StyleGuide";
import Formations from "./pages/Formations";
import QuizCertification from "./pages/QuizCertification";
import Auth from "./pages/Auth";
import Auth2 from "./pages/Auth2";
import FormationSpace from "./pages/FormationSpace";
import AdminDashboard from "./pages/AdminDashboard";
import Contact from "./pages/Contact";
import FormationContent from "./pages/FormationContent";
import Formateur2 from "./pages/Formateur2";
import FormationGestion from "./pages/FormationGestion";
import FormationStats from "./pages/FormationStats";
import FormationSettings from "./pages/FormationSettings";
import FormationPayments from "./pages/FormationPayments";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/style-guide" element={<StyleGuide />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/formation/:id" element={<FormationContent />} />
          <Route path="/quiz" element={<QuizCertification />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/auth2" element={<Auth2 />} />
          <Route path="/formateur" element={<FormationSpace />} />
          <Route path="/formateur2" element={<Formateur2 />} />
          <Route path="/formateur2/gestion" element={<FormationGestion />} />
          <Route path="/formateur2/stats" element={<FormationStats />} />
          <Route path="/formateur2/parametres" element={<FormationSettings />} />
          <Route path="/formateur2/paiements" element={<FormationPayments />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
