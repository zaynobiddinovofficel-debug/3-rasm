export default function Header({ user }) {
  return (
    <header className="flex items-center justify-between pb-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-sunshine/30 border-2 border-white shadow-card overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=200&q=80"
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="leading-tight">
          <p className="text-sm text-gray-500">Good morning</p>
          <p className="text-lg font-semibold text-ink">{user}</p>
        </div>
      </div>
      <div className="flex gap-3 items-center">
        <button className="relative w-11 h-11 bg-white shadow-card rounded-full flex items-center justify-center">
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
          <svg width="20" height="20" fill="none" stroke="black" strokeWidth="2">
            <path d="M10 3a4 4 0 00-4 4v2.8L5 12v1h10v-1l-1-2.2V7a4 4 0 00-4-4Z" />
            <path d="M9 15a1 1 0 002 0" />
          </svg>
        </button>
      </div>
    </header>
  );
}
