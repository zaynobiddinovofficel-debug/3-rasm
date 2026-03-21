export default function MetaRow({ item }) {
  const metas = [
    { label: 'Calories', value: item.calories },
    { label: 'Prep', value: item.time },
    { label: 'Rating', value: `${item.rating}★` },
  ];
  return (
    <div className="grid grid-cols-3 gap-3 mt-3">
      {metas.map((m) => (
        <div key={m.label} className="bg-softGray rounded-2xl py-3 text-center text-sm text-gray-600">
          <p className="font-semibold text-ink">{m.value}</p>
          <p className="text-xs">{m.label}</p>
        </div>
      ))}
    </div>
  );
}
