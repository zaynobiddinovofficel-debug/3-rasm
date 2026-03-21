const foods = [
  {
    id: 'burger-1',
    name: 'Sunny Smash Burger',
    category: 'Burgers',
    price: 12.5,
    calories: '650 kcal',
    time: '18 min',
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
    description:
      'Double beef patties, molten cheddar, sunny sauce, crunchy pickles, and a toasted brioche bun that soaks up every drop.',
  },
  {
    id: 'burger-2',
    name: 'Honey Mustard Burger',
    category: 'Burgers',
    price: 11.0,
    calories: '610 kcal',
    time: '16 min',
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80',
    description:
      'Seared beef, smoky bacon, honey-mustard drizzle, tomato, and crisp lettuce in a cloud-soft bun.',
  },
  {
    id: 'pizza-1',
    name: 'Golden Margherita',
    category: 'Pizza',
    price: 13.5,
    calories: '720 kcal',
    time: '20 min',
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1548365328-9da9d88b3380?auto=format&fit=crop&w=900&q=80',
    description:
      'Heritage tomatoes, milky mozzarella, sweet basil, and a sunshine olive oil finish on a wood-fired crust.',
  },
  {
    id: 'pasta-1',
    name: 'Truffle Cream Pasta',
    category: 'Pasta',
    price: 14.25,
    calories: '680 kcal',
    time: '17 min',
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=80',
    description:
      'Silky fettuccine in white truffle cream, parmesan snow, and lemon zest for a bright finish.',
  },
  {
    id: 'chicken-1',
    name: 'Crispy Fire Chicken',
    category: 'Fried Chicken',
    price: 10.75,
    calories: '540 kcal',
    time: '15 min',
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    description:
      'Ultra-crunchy coating, juicy dark meat, and a honey-chili glaze that sticks in the best way.',
  },
  {
    id: 'samosa-1',
    name: 'Street Samosa Box',
    category: 'Samosa',
    price: 8.0,
    calories: '430 kcal',
    time: '12 min',
    rating: 4.4,
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
    description:
      'Potato-pea filling, flaky pastry, and tangy tamarind dip—crunchy, cozy, and sharable.',
  },
  {
    id: 'pasta-2',
    name: 'Sunrise Penne',
    category: 'Pasta',
    price: 12.25,
    calories: '590 kcal',
    time: '16 min',
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1523987355523-c7b5b84bec99?auto=format&fit=crop&w=900&q=80',
    description:
      'Roasted peppers, cherry tomatoes, basil oil, and parmesan tossed through al dente penne.',
  },
  {
    id: 'fruit-1',
    name: 'Golden Pineapple Bowl',
    category: 'Fruits',
    price: 7.5,
    calories: '190 kcal',
    time: '8 min',
    rating: 4.3,
    image:
      'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=900&q=80',
    description:
      'Pineapple, mango, kiwi, and citrus with chia crunch and a lime-honey drizzle.',
  },
  {
    id: 'pizza-2',
    name: 'Smoky Pepperoni',
    category: 'Pizza',
    price: 14.0,
    calories: '760 kcal',
    time: '21 min',
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1548365328-2f91a6a4b0ae?auto=format&fit=crop&w=900&q=80',
    description:
      'Spicy pepperoni, smoked mozzarella, charred crust bubbles, and a brush of chili oil.',
  },
];

export const categories = [
  'Burgers',
  'Pizza',
  'Pasta',
  'Fried Chicken',
  'Samosa',
  'Fruits',
];

export default foods;
