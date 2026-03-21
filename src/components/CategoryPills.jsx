export default function CategoryPills({ categories, active, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto scroll-hide pb-1">
      {categories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`px-4 py-2 rounded-pill text-sm font-semibold border transition whitespace-nowrap active:scale-95 ${
              isActive
                ? 'bg-ink text-white border-ink'
                : 'bg-white text-ink border-ink/10'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
