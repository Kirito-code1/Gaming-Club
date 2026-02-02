import { useParams, Link } from "react-router-dom";

export default function CategoryPage() {
  // Вытаскиваем id из URL
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <Link to="/category" className="text-indigo-400 hover:text-indigo-300 transition-colors">
        ← Назад ко всем категориям
      </Link>

      <div className="mt-10">
        <h1 className="text-5xl font-extrabold capitalize text-white">
          Раздел: <span className="text-indigo-500">{id.replace(/-/g, ' ')}</span>
        </h1>
        
        <div className="mt-8 p-6 bg-gray-900 border border-gray-800 rounded-2xl">
          <p className="text-gray-400 text-lg">
            Здесь будет контент для категории <b className="text-white">{id}</b>. 
            На следующем этапе мы научимся загружать сюда реальные данные через Axios.
          </p>
        </div>
      </div>
    </div>
  );
}