import { MenuItem, StoryChapter, ExperienceScene, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'espresso',
    price: 4.50,
    description: 'A concentrated, rich double shot with bright notes of jasmine flower, bergamot, and a dynamic stone fruit acidity.',
    origin: 'Ethiopian Yirgacheffe (Anaerobic)',
    intensity: 5,
    notes: ['Bergamot', 'Jasmine', 'Candied Citrus'],
    image: 'https://images.unsplash.com/photo-1510707577719-0d767db043e4?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'espresso',
    price: 5.50,
    description: 'Balanced espresso paired with velvety steamed milk, topped with a dense microfoam head and dusted with hand-grated heirloom cacao.',
    origin: 'Colombian Pink Bourbon',
    intensity: 3,
    notes: ['Milk Chocolate', 'Toasted Hazelnut', 'Custard'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'latte',
    name: 'Latte',
    category: 'espresso',
    price: 5.75,
    description: 'Intricately poured espresso over a generous layer of hot stretched milk, focusing on rich caramel dynamics and silky mouthfeel.',
    origin: 'Costa Rican Tarrazú',
    intensity: 2,
    notes: ['Almond Butter', 'Maple Caramel', 'Silky Vanilla'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'mocha',
    name: 'Mocha',
    category: 'espresso',
    price: 6.25,
    description: 'A decadent combination of our signature double shot, single-origin dark chocolate ganache, textured milk, and sea salt flakes.',
    origin: 'Ugandan Rwenzori & Madagascar Cocoa',
    intensity: 4,
    notes: ['Dark Sea Salt Cocoa', 'Ripe Currants', 'Brown Sugar'],
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    category: 'cold-brew',
    price: 6.00,
    description: 'Slow-steeped in cold mountain water for 18 hours, bringing forward crisp, winey complexity and zero bitterness.',
    origin: 'Kyoto-style Kenya SL28',
    intensity: 3,
    notes: ['Blackberry Wine', 'Hibiscus Tea', 'Dark Honey'],
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ninety-plus-blend',
    name: 'Signature Ninety Plus Blend',
    category: 'signature',
    price: 8.50,
    description: 'Our award-winning Geisha beans lightly roasted. Incredible floral perfume, juicy undertones, and persistent lavender finish.',
    origin: 'Panama Gesha Estates (Barú Volcán)',
    intensity: 2,
    notes: ['Peach Blossom', 'Lavender Honey', 'Wild Mangosteen'],
    image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=600'
  }
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'origin',
    year: '2016',
    title: 'The Ninety Plus Protocol',
    subtitle: 'Where Taste Transcends the Scale',
    content: 'We founded Ninety Plus on a simple, uncompromising premise: to seek out coffees that score 90 points or higher on the strict specialty coffee scale. This pursuit led us to deep relationships with micro-lot farmers in the volcanic highlands of Panama and the ancient forests of Ethiopia. We don’t just buy beans; we curate soil, climate, and fermentation variables in unison.',
    badge: 'Our Origin',
    image: '/src/assets/images/coffee_beans_1779376657261.png',
    align: 'left'
  },
  {
    id: 'culture',
    year: '2019',
    title: 'Artisan Brewing is a Dialogue',
    subtitle: 'Crafting Intimacy Over Steam',
    content: 'A great cup of coffee is an exchange of stories. Every morning, our baristas carefully measure TDS, test water mineralization, and adjust pressure profiles on our customized espresso machines. This scientific discipline is married to a warm, humble hospitality—shaping a slow coffee movement that welcomes you to stay, observe, and connect with the hands that nurtured the harvest.',
    badge: 'The Craft',
    image: '/src/assets/images/barista_pouring_1779376635488.png',
    align: 'right'
  }
];

export const EXPERIENCE_SCENES: ExperienceScene[] = [
  {
    id: 'architecture',
    title: 'Designed for Quiet Focus',
    subtitle: 'Slow Minimalist Interior',
    description: 'Constructed from salvaged dark pine, hand-cast concrete, and patinated copper rails. Floor-to-ceiling glass captures the quiet movement of rain, creating a warm, protective sanctuary.',
    image: '/src/assets/images/cafe_interior_1779376680688.png',
    stat: { value: '24', label: 'Handcrafted Seats' }
  },
  {
    id: 'dialogue',
    title: 'Precision in Flight',
    subtitle: 'Interactive Espresso Bar',
    description: 'Our open bar layout removes the barrier between guest and barista. Watch the flow, smell the freshly crushed oils, and listen to the rhythmic grind of our zero-retention burrs.',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1200',
    stat: { value: '93.4°C', label: 'Brew Temperature' }
  },
  {
    id: 'harvest',
    title: 'Single-Origin Estate Focus',
    subtitle: 'The Micro-Lot Cabinet',
    description: 'We rotate small-batch roasts weekly, stored in airtight copper test vials. Every cup served provides a sensory passport detailing the farm elevation, variety, and drying process.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1200',
    stat: { value: '100%', label: 'Directly Sourced' }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Clara Delphine',
    role: 'Sensory Architect & Writer',
    comment: 'The Signature Gesha at Ninety Plus is a spiritual experience. I sat by the rainy glass for three hours. The lavender honey notes evolved elegantly as the cup cooled down. Truly handcrafted.',
    rating: 5,
    date: 'April 2026'
  },
  {
    id: 't2',
    author: 'Marcus Vance',
    role: 'Editorial Designer',
    comment: 'An aesthetic marvel of a slow café. No flashing neon, no corporate rush. The concrete surfaces and copper accents feel honest. Plus, their cold brew has the floral depth of a fine Pinot Noir.',
    rating: 5,
    date: 'May 2026'
  },
  {
    id: 't3',
    author: 'Evelyn Koh',
    role: 'Local Resident',
    comment: 'Ninety Plus is my daily reset button. The baristas treat every single espresso with the focus of a clockmaker. They explain the origin with so much respect. Cultured but thoroughly warm.',
    rating: 5,
    date: 'May 2026'
  }
];
