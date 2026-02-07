import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Procedures from "./pages/citoyen/Procedures";
import DossierForm from "./pages/citoyen/DossierForm";
import DashboardAgent from "./pages/agent/DashboardAgent";
import ProtectedRoute from "./components/common/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
       <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/procedures" element={<ProtectedRoute roles={["citoyen"]}><Procedures /></ProtectedRoute>} />
          <Route path="/procedures/:id" element={<DossierForm />} />
          <Route path="/agent" element={<ProtectedRoute roles={["agent", "admin"]}><DashboardAgent /></ProtectedRoute>} />
       </Routes>
    </BrowserRouter>
  );
}