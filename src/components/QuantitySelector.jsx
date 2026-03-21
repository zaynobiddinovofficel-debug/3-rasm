export default function QuantitySelector({ value, onChange }) {
  return (
    <div className="flex items-center gap-4 bg-softGray rounded-full px-4 py-2 w-fit">
      <button
        onClick={() => onChange(Math.max(1, value - 1))}
        className="w-9 h-9 rounded-full bg-white shadow-card flex items-center justify-center text-xl"
      >
        –
      </button>
      <span className="min-w-[24px] text-center font-semibold text-ink">{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        className="w-9 h-9 rounded-full bg-sunshine text-ink shadow-card flex items-center justify-center text-xl"
      >
        +
      </button>
    </div>
  );
}
