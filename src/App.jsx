import { useEffect, useMemo, useState } from 'react';
import foodsData, { categories } from './data/foods';
import BottomNav from './components/BottomNav';
import CategoryPills from './components/CategoryPills';
import ProductCard from './components/ProductCard';
import {
  BellIcon,
  HeartIcon,
  SearchIcon,
  FilterIcon,
  ArrowLeftIcon,
  StarIcon,
  FlameIcon,
  ClockIcon,
} from './components/Icons';

const layoutClass =
  'min-h-screen bg-softGray text-ink flex justify-center px-4 pb-20 sm:pb-24';

const containerClass = 'w-full max-w-md mx-auto';

export default function App() {
  const [screen, setScreen] = useState('welcome'); // welcome | home | details
  const [activeCategory, setActiveCategory] = useState('Burgers');
  const [favorites, setFavorites] = useState({});
  const [nav, setNav] = useState('home');
  const [selectedFood, setSelectedFood] = useState(foodsData[0]);
  const [quantity, setQuantity] = useState(1);
  const [spice, setSpice] = useState('Mild');
  const [toast, setToast] = useState('');

  const filteredFoods = useMemo(() => {
    if (activeCategory === 'All') return foodsData;
    return foodsData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 1400);
    return () => clearTimeout(timer);
  }, [toast]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openDetails = (item) => {
    setSelectedFood(item);
    setQuantity(1);
    setSpice('Mild');
    setScreen('details');
  };

  const handleAddToCart = () => {
    setToast(`${selectedFood.name} x${quantity} added to cart`);
  };

  return (
    <div className={layoutClass}>
      <div className={containerClass}>
        {screen === 'welcome' && (
          <WelcomeScreen
            onStart={() => setScreen('home')}
            onSkip={() => setScreen('home')}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            activeCategory={activeCategory}
            onCategoryChange={(cat) => {
              setActiveCategory(cat);
              setNav('home');
            }}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            onSelect={openDetails}
            filteredFoods={filteredFoods}
          />
        )}

        {screen === 'details' && (
          <DetailsScreen
            item={selectedFood}
            quantity={quantity}
            spice={spice}
            setSpice={setSpice}
            setQuantity={setQuantity}
            isFavorite={!!favorites[selectedFood.id]}
            onFavorite={() => toggleFavorite(selectedFood.id)}
            onBack={() => setScreen('home')}
            onAdd={handleAddToCart}
          />
        )}

        <BottomNav
          active={nav}
          onChange={(key) => {
            setNav(key);
            if (key === 'home') setScreen('home');
            if (key === 'saved') setScreen('home');
          }}
        />

        {toast && (
          <div className="fixed bottom-28 left-1/2 -translate-x-1/2 rounded-full bg-ink text-white px-4 py-2 shadow-card animate-pop text-sm">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}

function WelcomeScreen({ onStart, onSkip }) {
  return (
    <div className="animate-pop">
      <div className="relative bg-sunshine rounded-b-[46px] shadow-card overflow-hidden">
        <div className="absolute top-4 right-4 text-ink/60 text-xs font-semibold bg-white/60 px-3 py-1 rounded-full">
          24/7 Fresh
        </div>
        <div className="pt-10 pb-16 px-6 text-white">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold opacity-80 mb-3">
            Sunny Eats
          </p>
          <h1 className="text-4xl leading-tight font-semibold drop-shadow-sm">
            Food That
            <br />
            Feels Just Right...
          </h1>
          <p className="mt-3 text-white/90 text-sm max-w-xs">
            Bold flavors, bright vibes, and lightning-fast delivery straight to
            your door.
          </p>
          <div className="relative mt-6">
            <div className="absolute -left-3 -top-3 bg-white rounded-full px-3 py-1 text-xs text-ink font-semibold shadow-card">
              + Express
            </div>
            <img
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"
              alt="Hero Burger"
              className="w-full rounded-3xl shadow-lg border-4 border-white/60 animate-float"
            />
            <div className="absolute -right-3 bottom-6 bg-white rounded-full px-3 py-1 text-xs text-ink font-semibold shadow-card">
              Chef&apos;s pick
            </div>
          </div>
        </div>
        <div className="bg-white rounded-t-[40px] -mt-10 px-6 pt-12 pb-10 shadow-inner">
          <p className="text-base text-ink/80">
            Welcome to Sunny Eats—your cheerful way to order burgers, pizza,
            pasta, fried chicken, and more.
          </p>
          <div className="mt-6 space-y-3">
            <button
              onClick={onStart}
              className="w-full bg-ink text-white py-3 rounded-pill font-semibold shadow-card active:scale-[0.99] transition"
            >
              Start Ordering
            </button>
            <button
              onClick={onSkip}
              className="w-full border border-ink/15 text-ink py-3 rounded-pill font-semibold bg-white hover:border-ink/30 transition active:scale-[0.99]"
            >
              Explore First
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeScreen({
  activeCategory,
  onCategoryChange,
  favorites,
  toggleFavorite,
  onSelect,
  filteredFoods,
}) {
  return (
    <div className="pt-6 space-y-5">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80"
            alt="User avatar"
            className="w-11 h-11 rounded-2xl object-cover shadow-card"
          />
          <div>
            <p className="text-xs text-ink/50">Good afternoon</p>
            <p className="font-semibold text-lg">Hey, Jamie</p>
          </div>
        </div>
        <button className="w-11 h-11 rounded-2xl bg-white shadow-card flex items-center justify-center active:scale-95 transition">
          <BellIcon className="w-5 h-5 text-ink" />
        </button>
      </header>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-white rounded-2xl px-3 py-3 shadow-card flex-1">
          <SearchIcon className="w-5 h-5 text-ink/50" />
          <input
            className="w-full bg-transparent outline-none text-sm placeholder:text-ink/40"
            placeholder="Search sunny bites..."
          />
        </div>
        <button className="w-12 h-12 rounded-2xl bg-ink text-white flex items-center justify-center shadow-card active:scale-95 transition">
          <FilterIcon className="w-5 h-5" />
        </button>
      </div>

      <PromoBanner />

      <CategoryPills
        categories={['All', ...categories]}
        active={activeCategory}
        onSelect={onCategoryChange}
      />

      <div className="grid grid-cols-2 gap-4 pb-8">
        {filteredFoods.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            isFavorite={!!favorites[item.id]}
            onFavorite={() => toggleFavorite(item.id)}
            onSelect={() => onSelect(item)}
          />
        ))}
      </div>
    </div>
  );
}

function PromoBanner() {
  return (
    <div className="bg-gradient-to-r from-sunshine to-sunshineDark rounded-3xl p-4 shadow-card text-ink relative overflow-hidden">
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/20 rounded-full" />
      <div className="flex items-center gap-3">
        <div className="bg-white rounded-2xl p-2 shadow-card">
          <img
            src="https://images.unsplash.com/photo-1606756790138-261d2b021d77?auto=format&fit=crop&w=160&q=80"
            alt="Combo"
            className="w-16 h-16 object-cover rounded-xl"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink/70">
            Sunny Combo
          </p>
          <p className="text-lg font-bold leading-snug">Free drink on any meal</p>
          <p className="text-sm text-ink/70">Today only</p>
        </div>
      </div>
    </div>
  );
}

function DetailsScreen({
  item,
  quantity,
  setQuantity,
  spice,
  setSpice,
  isFavorite,
  onFavorite,
  onBack,
  onAdd,
}) {
  const changeQty = (delta) =>
    setQuantity((q) => Math.max(1, Math.min(9, q + delta)));

  return (
    <div className="pt-4 pb-10 animate-pop">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="w-11 h-11 rounded-2xl bg-white shadow-card flex items-center justify-center active:scale-95 transition"
        >
          <ArrowLeftIcon className="w-5 h-5 text-ink" />
        </button>
        <p className="font-semibold text-base">Details</p>
        <button
          onClick={onFavorite}
          className={`w-11 h-11 rounded-2xl shadow-card flex items-center justify-center active:scale-95 transition ${
            isFavorite ? 'bg-ink text-white' : 'bg-white'
          }`}
        >
          <HeartIcon
            filled={isFavorite}
            className="w-5 h-5"
            color={isFavorite ? 'white' : '#111827'}
          />
        </button>
      </div>

      <div className="mt-5 bg-white rounded-3xl p-4 shadow-card">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-56 object-cover rounded-2xl"
        />
        <div className="flex items-start justify-between mt-4">
          <div>
            <p className="text-xl font-bold leading-tight">{item.name}</p>
            <p className="text-sm text-ink/60 mt-1">{item.category}</p>
          </div>
          <p className="text-xl font-bold text-ink">${item.price.toFixed(2)}</p>
        </div>

        <div className="flex items-center gap-3 mt-3 text-sm text-ink/70">
          <MetaPill icon={<FlameIcon className="w-4 h-4" />} label={item.calories} />
          <MetaPill icon={<ClockIcon className="w-4 h-4" />} label={item.time} />
          <MetaPill
            icon={<StarIcon className="w-4 h-4" />}
            label={`${item.rating}★`}
          />
        </div>

        <p className="mt-4 text-sm text-ink/80 leading-relaxed">
          {item.description}
        </p>

        <div className="mt-5 bg-softGray rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-ink">Spice level</p>
            <div className="flex gap-2">
              {['Mild', 'Medium', 'Hot'].map((level) => (
                <button
                  key={level}
                  onClick={() => setSpice(level)}
                  className={`px-3 py-1.5 text-xs rounded-pill border transition ${
                    spice === level
                      ? 'bg-ink text-white border-ink'
                      : 'bg-white border-ink/15 text-ink'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="font-semibold text-ink">Quantity</p>
            <div className="flex items-center gap-3">
              <QtyButton onClick={() => changeQty(-1)}>-</QtyButton>
              <span className="font-bold text-lg w-6 text-center">{quantity}</span>
              <QtyButton onClick={() => changeQty(1)}>+</QtyButton>
            </div>
          </div>
        </div>

        <button
          onClick={onAdd}
          className="w-full mt-5 bg-ink text-white py-4 rounded-pill font-semibold shadow-card active:scale-[0.99] transition"
        >
          Add to cart • ${(item.price * quantity).toFixed(2)}
        </button>
      </div>
    </div>
  );
}

function MetaPill({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-2 bg-softGray rounded-pill">
      {icon}
      <span className="text-xs font-semibold">{label}</span>
    </span>
  );
}

function QtyButton({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="w-9 h-9 rounded-2xl bg-white border border-ink/10 shadow-card flex items-center justify-center font-bold text-lg active:scale-95 transition"
    >
      {children}
    </button>
  );
}
