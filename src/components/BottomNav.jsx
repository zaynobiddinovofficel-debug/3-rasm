import { HomeIcon, HeartIcon, BagIcon, UserIcon } from './Icons';

const navItems = [
  { key: 'home', label: 'Home', icon: HomeIcon },
  { key: 'saved', label: 'Saved', icon: HeartIcon },
  { key: 'cart', label: 'Cart', icon: BagIcon },
  { key: 'profile', label: 'Profile', icon: UserIcon },
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-md bg-white rounded-full shadow-nav px-3 py-2 flex items-center justify-between">
      {navItems.map(({ key, label, icon: Icon }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-full transition ${
              isActive ? 'bg-sunshine/50 text-ink' : 'text-ink/60'
            } active:scale-95`}
          >
            <Icon
              className="w-5 h-5"
              color={isActive ? '#111827' : '#6B7280'}
              filled={isActive}
            />
            <span className="text-[11px] font-semibold">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
