export default function PromoBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-sunshine p-4 shadow-card flex items-center">
      <div className="w-16 h-16 bg-white/50 rounded-2xl mr-4 flex items-center justify-center">
        <span className="text-3xl">🍔</span>
      </div>
      <div>
        <p className="text-xs uppercase tracking-wide text-ink/70">Today Only</p>
        <p className="text-xl font-semibold text-ink leading-tight">Free delivery on orders over $20</p>
      </div>
      <span className="absolute -right-6 -bottom-10 w-28 h-28 bg-white/30 rounded-full blur-2xl"></span>
    </div>
  );
}
