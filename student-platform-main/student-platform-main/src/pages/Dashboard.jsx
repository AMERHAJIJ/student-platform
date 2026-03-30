import { useState } from "react";
import { Link } from "react-router-dom"; // Link bileşenini ekledik
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  // Aday Öğrenci ve Kayıtlı Öğrenci ayrımı [cite: 20, 21]
  const [userType, setUserType] = useState("Aday Öğrenci"); 

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans text-black">
      <Sidebar userType={userType} />

      <div className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Hoş Geldin, Mosab! 👋</h1>
            <p className="text-gray-500 mt-1">Sürecini buradan takip edebilirsin.</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold shadow-sm">
              {userType} Paneli 
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* 1. Kayıt Rehberi [cite: 35] */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 text-blue-600 font-bold text-xl">1</div>
            <h3 className="text-lg font-bold text-gray-800">Kayıt Rehberi</h3>
            <p className="text-sm text-gray-500 mt-2">Başvuru, Kabul ve Ödeme adımları.</p>
            {/* Navigasyon Aktif Edildi */}
            <Link to="/kayit-rehberi" className="mt-4 inline-block text-blue-600 text-sm font-semibold hover:underline">
              Detayları Gör →
            </Link>
          </div>

          {/* 2. Gerekli Belgeler [cite: 43] */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-4 text-green-600 font-bold text-xl">2</div>
            <h3 className="text-lg font-bold text-gray-800">Gerekli Belgeler</h3>
            <p className="text-sm text-gray-500 mt-2">Diploma, Pasaport ve Fotoğraf listesi.</p>
            {/* Navigasyon Aktif Edildi */}
            <Link to="/belgeler" className="mt-4 inline-block text-green-600 text-sm font-semibold hover:underline">
              Checklist'e Git →
            </Link>
          </div>

          {/* 3. Vize Rehberi [cite: 58] */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mb-4 text-purple-600 font-bold text-xl">3</div>
            <h3 className="text-lg font-bold text-gray-800">Vize Rehberi</h3>
            <p className="text-sm text-gray-500 mt-2">Vize adımları ve gerekli tüm evraklar.</p>
            {/* Navigasyon Aktif Edildi */}
            <Link to="/vize-rehberi" className="mt-4 inline-block text-purple-600 text-sm font-semibold hover:underline">
              Bilgi Al →
            </Link>
          </div>
        </div>

        {/* Belge Nereden Alınır? [cite: 51] */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Önemli Yerler (Map) </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Noter", "Tercüme Bürosu", "Göç İdaresi"].map((place) => (
              <div key={place} className="p-4 border border-gray-100 rounded-2xl bg-gray-50 text-center hover:bg-white hover:border-blue-200 transition-all cursor-pointer">
                <span className="text-sm font-medium text-gray-700">{place} </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}