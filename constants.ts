import { Cake } from './types';

export const CAKES: Cake[] = [
  {
    id: '1',
    name: 'Champion\'s Red Velvet (Custom)',
    description: 'A custom-designed football tribute cake. Our signature moist Red Velvet layers, covered in swiss meringue buttercream with edible gold leaf and fondant accents.',
    price: 4500,
    category: 'birthday',
    // Red theme placeholder for Man Utd Cake
    image: 'https://images.unsplash.com/photo-1586788680434-30d3244363c3?q=80&w=800&auto=format&fit=crop',
    rating: 5.0,
    ingredients: ['Red Velvet Sponge', 'Cream Cheese', 'Fondant', 'Edible Gold'],
    reviews: [
      { id: 'r1', user: 'Trevor\'s Mum', rating: 5, comment: 'The Red Velvet is the best I have ever tasted! Soft, spongy, and the design was exactly what we wanted.', date: '2025-02-10' },
      { id: 'r2', user: 'Kevin M.', rating: 5, comment: 'Reviewers were right about the Red Velvet. Absolutely delicious.', date: '2025-01-28' }
    ]
  },
  {
    id: '2',
    name: 'Romantic Heart Forest',
    description: 'Express your love with this heart-themed Black Forest delight. Layers of chocolate sponge, cherry filling, and a personalized photo print.',
    price: 3800,
    category: 'occasional',
    // Chocolate/Dark theme placeholder for Heart Cake
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    ingredients: ['Dark Chocolate', 'Cherries', 'Fresh Cream', 'Edible Print'],
    reviews: [
      { id: 'r3', user: 'David O.', rating: 5, comment: 'My wife loved the photo surprise. The cake was fresh and moist.', date: '2025-02-14' }
    ]
  },
  {
    id: '3',
    name: 'Princess Barbie Dream',
    description: 'A magical pink vanilla cake with custom toppers and butterfly accents. The perfect centerpiece for a little girl\'s special day.',
    price: 4200,
    category: 'birthday',
    // Pink theme placeholder for Barbie Cake
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?q=80&w=800&auto=format&fit=crop',
    rating: 5.0,
    ingredients: ['Vanilla Bean', 'Pink Buttercream', 'Sprinkles', 'Fondant Butterflies'],
    reviews: [
      { id: 'r4', user: 'Kylie\'s Parents', rating: 5, comment: 'She wouldn\'t stop smiling! Great customer service and timely delivery.', date: '2025-02-01' }
    ]
  },
  {
    id: '4',
    name: 'Playful Blue Toffee (Blippi Style)',
    description: 'Fun and colorful! A moist banana and toffee cake decorated with vibrant orange drips and blue frosting for the adventurous kid.',
    price: 3500,
    category: 'birthday',
    // Colorful/Blue theme placeholder
    image: 'https://images.unsplash.com/photo-1588195538326-c5f1f9fa478f?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    ingredients: ['Ripe Bananas', 'Toffee Sauce', 'Blue Buttercream', 'Chocolate Coins'],
    reviews: [
      { id: 'r5', user: 'Mama Boi', rating: 4, comment: 'Tastes just like home. The toffee sauce is addictive.', date: '2025-01-15' }
    ]
  },
  {
    id: '5',
    name: 'Coastal Spiced Fruit',
    description: 'A rich, dense fruit cake packed with dried fruits, nuts, and coastal spices. Perfect for weddings and grand celebrations.',
    price: 5000,
    category: 'wedding',
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    ingredients: ['Dried Fruits', 'Cinnamon', 'Nutmeg', 'Brandy'],
    reviews: [
      { id: 'r7', user: 'Esther & John', rating: 5, comment: 'We had this for our wedding. Guests are still talking about it!', date: '2024-12-12' }
    ]
  },
  {
    id: '6',
    name: 'Savanna Golden Vanilla',
    description: 'Simple elegance. A light, airy vanilla bean sponge layered with silky swiss meringue buttercream.',
    price: 3200,
    category: 'occasional',
    image: 'https://images.unsplash.com/photo-1562777717-dc6984f65392?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    ingredients: ['Madagascan Vanilla', 'Butter', 'Eggs', 'Flour'],
    reviews: [
      { id: 'r8', user: 'Grace N.', rating: 5, comment: 'Fresh, delicious, and not too sweet.', date: '2025-02-20' }
    ]
  },
];

export const CATEGORIES = [
  { id: 'all', label: 'All Creations' },
  { id: 'birthday', label: 'Custom Birthdays' },
  { id: 'wedding', label: 'Weddings' },
  { id: 'occasional', label: 'Just Because' },
];