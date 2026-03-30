import { Link, useNavigate } from "react-router-dom"; 

export default function Sidebar({ userType }) {
  const navigate = useNavigate(); 

  const handleLogout = () => {
    // Gelecekte Backend (Ahmad Shahm) API'si buraya eklenecek [cite: 201, 203]
    navigate("/"); 
  };

  // Aday Öğrenci Menü Seçenekleri [cite: 32, 35, 43, 58]
  const adayMenu = [
    { name: "Kayıt Rehberi", path: "/kayit-rehberi" },
    { name: "Gerekli Belgeler", path: "/belgeler" },
    { name: "Vize Rehberi", path: "/vize" }
  ];

  // Kayıtlı Öğrenci Menü Seçenekleri [cite: 65, 68, 71, 77, 81]
  const kayitliMenu = [
    { name: "OBS Rehberi", path: "/obs" },
    { name: "Ödeme Sistemi", path: "/odeme" },
    { name: "Resmi İşlemler", path: "/resmi-islemler" },
    { name: "Üniversite Hizmetleri", path: "/hizmetler" }
  ];

  const currentMenu = userType === "Aday Öğrenci" ? adayMenu : kayitliMenu;

  return (
    <aside className="w-72 bg-white h-screen border-r border-gray-100 flex flex-col shadow-sm">
      
      {/* Logo ve Ana Sayfa Linki */}
      <Link to="/dashboard" className="p-8 hover:opacity-80 transition-all cursor-pointer">
        <h2 className="text-2xl font-black text-blue-600 tracking-tight">PLATFORM</h2>
        <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-widest">
          Uluslararası Destek 
        </p>
      </Link>

      {/* Dinamik Menü [cite: 115, 117] */}
      <nav className="flex-1 px-4 space-y-1">
        <p className="px-4 text-[11px] font-bold text-gray-400 uppercase mb-2">Menü</p>
        {currentMenu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="block px-4 py-3 text-gray-600 font-medium rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Topluluk Paneli [cite: 91, 107] */}
      <div className="px-4 mt-4">
        <Link 
          to="/community" 
          className="block px-4 py-3 bg-indigo-50 text-indigo-700 font-bold rounded-xl hover:bg-indigo-100 transition-all text-center"
        >
          Topluluk (Soru-Cevap)
        </Link>
      </div>

      {/* Çıkış Yap Butonu */}
      <div className="p-6 border-t border-gray-50">
        <button 
          onClick={handleLogout} 
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-red-500 font-bold hover:bg-red-50 rounded-xl transition-colors"
        >
          <span>Çıkış Yap</span>
        </button>
      </div>
    </aside>
  );
}