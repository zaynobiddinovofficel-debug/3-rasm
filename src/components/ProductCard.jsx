import { HeartIcon, StarIcon } from './Icons';

export default function ProductCard({ item, isFavorite, onFavorite, onSelect }) {
  return (
    <article className="bg-white rounded-3xl p-3 shadow-card relative animate-pop">
      <button
        onClick={onFavorite}
        className={`absolute top-3 right-3 w-9 h-9 rounded-2xl shadow-card flex items-center justify-center transition active:scale-95 ${
          isFavorite ? 'bg-ink text-white' : 'bg-white'
        }`}
      >
        <HeartIcon
          className="w-4 h-4"
          filled={isFavorite}
          color={isFavorite ? 'white' : '#111827'}
        />
      </button>
      <button onClick={onSelect} className="w-full text-left">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-32 object-cover rounded-2xl"
        />
        <div className="mt-3 space-y-1">
          <p className="font-semibold leading-tight">{item.name}</p>
          <div className="flex items-center justify-between text-xs text-ink/60">
            <span>{item.calories}</span>
            <span className="inline-flex items-center gap-1">
              <StarIcon className="w-3.5 h-3.5 text-sunshineDark" />
              {item.rating}
            </span>
          </div>
          <p className="font-bold text-lg text-ink">${item.price.toFixed(2)}</p>
        </div>
      </button>
    </article>
  );
}
