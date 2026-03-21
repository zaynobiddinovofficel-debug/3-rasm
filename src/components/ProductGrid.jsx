import ProductCard from './ProductCard';

export default function ProductGrid({ items, onFavorite, onOpen }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {items.map((item) => (
        <ProductCard key={item.id} item={item} onFavorite={onFavorite} onOpen={onOpen} />
      ))}
    </div>
  );
}
