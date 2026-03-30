import Sidebar from "../components/Sidebar";
export default function Community() {
    return (
      <div className="flex bg-gray-50 min-h-screen">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Öğrenci Topluluğu</h1>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">
              Soru Sor 
            </button>
          </div>
  
          {/* Örnek Soru Kartı */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
              <div>
                <p className="font-bold text-sm">Ahmet Yılmaz</p>
                <p className="text-xs text-gray-400">2 saat önce</p>
              </div>
            </div>
            <h2 className="text-xl font-semibold mb-2">İkamet randevusu için hangi belgeler lazım? </h2>
            <div className="flex space-x-4 text-gray-500 text-sm">
              <span>👍 12 Beğeni </span>
              <span>💬 5 Cevap </span>
            </div>
          </div>
        </div>
      </div>
    );
  }