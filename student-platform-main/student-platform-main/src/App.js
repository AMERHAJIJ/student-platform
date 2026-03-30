import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Community from "./pages/Community";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ana sayfa açıldığında (/) direkt Login'i göster */}
        <Route path="/" element={<Login />} />
        
        {/* Diğer yollar */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Yanlış bir adres girilirse ana sayfaya at */}
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/belgeler" element={<Documents />} />
        <Route path="/community" element={<Community />} />   
      </Routes>
    </BrowserRouter>
  );
}

export default App;