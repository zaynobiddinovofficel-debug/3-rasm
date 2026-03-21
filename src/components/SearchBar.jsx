export default function SearchBar({ value, onChange, onFilter }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 flex items-center bg-white rounded-2xl px-4 py-3 shadow-card">
        <svg width="18" height="18" fill="none" stroke="#9CA3AF" strokeWidth="2" className="mr-2">
          <circle cx="8" cy="8" r="6" />
          <path d="m12 12 4 4" />
        </svg>
        <input
          className="flex-1 text-sm outline-none placeholder:text-gray-400"
          placeholder="Search your craving..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <button
        onClick={onFilter}
        className="w-12 h-12 rounded-2xl bg-sunshine text-ink font-semibold shadow-card flex items-center justify-center"
      >
        <svg width="20" height="20" fill="none" stroke="black" strokeWidth="2">
          <path d="M3 5h14M6 10h8M9 15h2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
