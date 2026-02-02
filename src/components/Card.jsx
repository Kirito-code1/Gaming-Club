import { Link } from "react-router-dom";
export default function CategoryCard({ title, description, image }) {
    const categoryId = title.toLowerCase().replace(/\s+/g, '-');
  return (
    <Link to={`/category/${categoryId}`}>
    <div className="shadow-2xs rounded-2xl overflow-hidden hover:scale-105 transition duration-300 shadow-lg">
      {/* Image */}
      <img src={image} alt={title} className="w-full h-40 object-cover" />

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-indigo-400">{title}</h3>

        <p className="text-gray-400 mt-2 text-sm">{description}</p>

        <button className="mt-4 w-full bg-indigo-500 hover:bg-indigo-600 py-2 rounded-xl font-semibold">
          View More
        </button>
      </div>
    </div>
    </Link>
  );
}
