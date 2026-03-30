import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import universityImg from "../img/1.jpg";


export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("Aday Öğrenci");

  const handleRegister = (e) => {
    e.preventDefault();
    // Kayıt sonrası Login'e yönlendirme [cite: 202, 203]
    navigate("/login");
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

        {/* Sağ Taraf: Kayıt Formu */}
        <div className="md:w-1/2 p-8 md:p-12 text-black">
          <form onSubmit={handleRegister} className="space-y-4">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Hesap Oluştur</h2>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Ad Soyad</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Adınız ve Soyadınız"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">E-posta</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Şifre</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Kullanıcı Türü</label>
              <select 
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 outline-none text-black"
              >
                <option value="Aday Öğrenci">Aday Öğrenci</option>
                <option value="Kayıtlı Öğrenci">Kayıtlı Öğrenci</option>
              </select>
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition-transform active:scale-95 mt-4">
              Kayıt Ol
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <p className="text-gray-600">
              Zaten bir hesabın var mı?{" "}
              <Link to="/login" className="text-blue-600 font-bold hover:underline">Giriş Yap</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}