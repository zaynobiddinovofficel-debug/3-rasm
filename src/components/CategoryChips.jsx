export default function CategoryChips({ categories, active, onSelect }) {
  return (
    <div className="flex gap-3 overflow-x-auto scroll-hide py-3">
      {categories.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={`px-4 py-2 rounded-pill text-sm font-medium whitespace-nowrap transition ${
              isActive
                ? 'bg-sunshine text-ink shadow-card'
                : 'bg-white text-gray-500 border border-gray-200'
            }`}
          >
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
