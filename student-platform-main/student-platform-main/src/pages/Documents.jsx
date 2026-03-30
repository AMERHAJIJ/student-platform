import Sidebar from "../components/Sidebar";

export default function Documents() {
  const documents = [
    { id: 1, name: "Diploma", desc: "Mezuniyet belgenizin aslı ve noter onaylı tercümesi." },
    { id: 2, name: "Pasaport", desc: "Geçerlilik süresi en az 1 yıl olan pasaport." },
    { id: 3, name: "Biyometrik Fotoğraf", desc: "Son 6 ay içinde çekilmiş 4 adet fotoğraf." }
  ]; // Dokümandaki liste [cite: 48, 49, 50]

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar userType="Aday Öğrenci" />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Gerekli Belgeler</h1>
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <ul className="space-y-6">
            {documents.map((doc) => (
              <li key={doc.id} className="flex items-start p-4 border-b last:border-0">
                <input type="checkbox" className="mt-1 h-5 w-5 text-blue-600 rounded" />
                <div className="ml-4">
                  <h3 className="font-bold text-lg text-gray-800">{doc.name}</h3>
                  <p className="text-gray-500 text-sm">{doc.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}