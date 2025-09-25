export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 shadow-md transform hover:scale-105 ${selected === category ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800 hover:bg-gray-200'
            }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
