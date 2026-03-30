import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import universityImg from "../img/1.jpg";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("Aday Öğrenci"); // 

  const handleLogin = (e) => {
    e.preventDefault();
    // Dokümandaki Dashboard'a giriş adımı [cite: 31]
    navigate("/dashboard");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Sol Taraf: Görsel */}
        <div className="md:w-1/2 relative hidden md:block">
          <img 
            src={universityImg}
            alt="University" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Sağ Taraf: Login Formu */}
        <div className="md:w-1/2 p-8 md:p-12">
          <form onSubmit={handleLogin} className="space-y-6">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-8">Giriş Yap</h2>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">E-posta</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Şifre</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

           

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition-transform active:scale-95">
              Giriş Yap
            </button>
          </form>

          <div className="mt-10 text-center text-sm">
            <p className="text-gray-600">
              Henüz bir hesabın yok mu?{" "}
              <Link to="/register" className="text-blue-600 font-bold hover:underline">Kayıt Ol</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}