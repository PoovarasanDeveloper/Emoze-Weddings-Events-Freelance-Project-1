import { WeddingGalleryItem, HeroSlide, Testimonial, FilmItem } from '../types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-1',
    title: 'Pure Love! Premium Kerala Wedding Photography',
    subtitle: 'Archive your day with the best candid wedding photographers in Kerala & beyond',
    category: 'Christian & Destination Wedding',
    bgImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=2000',
    videoUrl: 'https://www.youtube.com/embed/S43-3qf1L0E?autoplay=1',
    hasVideo: true,
  },
  {
    id: 'hero-2',
    title: 'Best Wedding Videography Experience | Authentic Life Stories',
    subtitle: 'Enjoy the services of best cinematic wedding filmers in South India',
    category: 'Cinematic Wedding Films',
    bgImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000',
    videoUrl: 'https://www.youtube.com/embed/_s7r1nNbCLg?autoplay=1',
    hasVideo: true,
  },
  {
    id: 'hero-3',
    title: 'Classic Chennai & Royal Destination Wedding Stories',
    subtitle: 'Register for our creative wedding photography services in Chennai & Abroad',
    category: 'Tamil & Royal Wedding',
    bgImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=2000',
    videoUrl: 'https://www.youtube.com/embed/bKRlt1MyH_4?autoplay=1',
    hasVideo: true,
  },
  {
    id: 'hero-4',
    title: 'Engagement & Pre-Wedding Visuals | True Love in Bloom',
    subtitle: 'Reach out to us for the most soul-stirring pre-wedding shoots',
    category: 'Pre-Wedding & Outdoor',
    bgImage: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=2000',
    hasVideo: false,
  }
];

export const GALLERY_ITEMS: WeddingGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Destination Wedding at Taj Green Cove Resort',
    subtitle: 'A Garden Brew Wedding Diary of Kevin & Karishma',
    category: 'destination',
    categoryLabel: 'Destination Wedding',
    location: 'Kovalam, Kerala',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200'
    ],
    featured: true,
    hasVideo: true,
    videoUrl: 'https://www.youtube.com/embed/S43-3qf1L0E?autoplay=1',
    storyDate: 'October 2025',
    photographerNotes: 'Set amidst the lush coastal slopes of Kovalam, Kevin & Karishma exchange vows in a serene cliffside ceremony surrounded by ocean breeze and sunset hues.',
    vendors: {
      venue: 'Taj Green Cove Resort & Spa, Kovalam',
      decor: 'Rainmaker Events',
      outfits: 'Sabyasachi',
      planner: 'Weva Event Curators'
    }
  },
  {
    id: 'gal-2',
    title: 'Vibrant Desi Celebration at The Leela Raviz Kovalam',
    subtitle: 'Aishwarya & Vikram’s Grand Coastal Nuptials',
    category: 'destination',
    categoryLabel: 'Destination Wedding',
    location: 'Kovalam, Trivandrum',
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1200'
    ],
    featured: true,
    hasVideo: true,
    videoUrl: 'https://www.youtube.com/embed/bKRlt1MyH_4?autoplay=1',
    storyDate: 'December 2025',
    photographerNotes: 'A extravaganza of marigold yellows, traditional South Indian rituals, and sunset beach pheras at the iconic Leela Kovalam.',
    vendors: {
      venue: 'The Leela Kovalam A Raviz Hotel',
      decor: 'Aangana Wedding Decor',
      makeup: 'Janas Artisans'
    }
  },
  {
    id: 'gal-3',
    title: 'The Trinket Box: Nature-Inspired Pre-Wedding Shoot',
    subtitle: 'Athirappally Waterfalls, Alleppey Backwaters & Munnar Hills',
    category: 'pre-wedding',
    categoryLabel: 'Pre-Wedding Shoot',
    location: 'Kerala Landscapes',
    coverImage: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200'
    ],
    featured: false,
    hasVideo: false,
    storyDate: 'January 2026',
    photographerNotes: 'Journeying through misty tea gardens in Munnar and golden sunsets on houseboats in Alleppey, capturing deep candid moments.',
    vendors: {
      venue: 'Munnar & Alleppey, Kerala',
      outfits: 'Custom Linen & Silk'
    }
  },
  {
    id: 'gal-4',
    title: 'Al Habtoor Polo Resort Dubai: Beenish & Saad',
    subtitle: 'The Moonflower Pre-Wedding Visuals',
    category: 'destination',
    categoryLabel: 'Dubai Destination',
    location: 'Dubai, UAE',
    coverImage: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1200'
    ],
    featured: true,
    hasVideo: true,
    videoUrl: 'https://www.youtube.com/embed/_s7r1nNbCLg?autoplay=1',
    storyDate: 'February 2026',
    photographerNotes: 'Regal equestrian vibes combined with desert twilight shots at Al Habtoor Polo Resort in Dubai.',
    vendors: {
      venue: 'Al Habtoor Polo Resort Dubai',
      planner: 'Luxurious Weddings Dubai'
    }
  },
  {
    id: 'gal-5',
    title: 'Royal Cathedral Christian Wedding of Tesa & Alexander',
    subtitle: 'Timeless Elegance & St. Andrews Cathedral Nuptials',
    category: 'christian',
    categoryLabel: 'Christian Wedding',
    location: 'Kochi, Kerala',
    coverImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200'
    ],
    featured: false,
    hasVideo: false,
    storyDate: 'November 2025',
    photographerNotes: 'Sacred choral choir tones, white lace veil trailing down cathedral steps, and a grand ballroom reception in Kochi.',
    vendors: {
      venue: 'St. Francis Cathedral & Bolgatty Palace',
      decor: 'Dream Wedding Kochi'
    }
  },
  {
    id: 'gal-6',
    title: 'Traditional Kerala Hindu Wedding: Gaya & Ragav',
    subtitle: 'Golden Kanjivaram Silks & Jasmine Flower Splendor',
    category: 'hindu',
    categoryLabel: 'Hindu Wedding',
    location: 'Guruvayur / Thrissur',
    coverImage: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1200'
    ],
    featured: true,
    hasVideo: false,
    storyDate: 'August 2025',
    photographerNotes: 'Nadaswaram melodies fill the traditional tharavadu courtyard as Gaya and Ragav exchange garlands in auspicious morning light.',
    vendors: {
      venue: 'Heritage Tharavadu, Thrissur',
      outfits: 'Kanchipuram Heritage Weaver'
    }
  },
  {
    id: 'gal-7',
    title: 'Grand Nikah Ceremony: Reema & Faizal',
    subtitle: 'Opulent Muslim Wedding at Grand Hyatt Kochi',
    category: 'muslim',
    categoryLabel: 'Muslim Wedding',
    location: 'Bolgatty, Kochi',
    coverImage: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200'
    ],
    featured: false,
    hasVideo: true,
    videoUrl: 'https://www.youtube.com/embed/S43-3qf1L0E?autoplay=1',
    storyDate: 'September 2025',
    photographerNotes: 'Shimmering emerald lehengas, intricate mehendi artwork, and heartfelt family moments by the backwaters.',
    vendors: {
      venue: 'Grand Hyatt Kochi Bolgatty',
      decor: 'Classy Events'
    }
  },
  {
    id: 'gal-8',
    title: 'Chennai Heritage Temple Wedding: Priyamvada & Karthik',
    subtitle: 'A Royal Tamil Kalyanam in Mylapore',
    category: 'hindu',
    categoryLabel: 'Tamil Wedding',
    location: 'Chennai, Tamil Nadu',
    coverImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200'
    ],
    featured: false,
    hasVideo: false,
    storyDate: 'March 2026',
    photographerNotes: 'Deep red Kanchipuram sarees, temple pillars drenched in morning sunlight, and classic South Indian rituals.',
    vendors: {
      venue: 'Mylapore Heritage Mandapam, Chennai',
      makeup: 'Chennai Bridal Couture'
    }
  }
];

export const FILMS: FilmItem[] = [
  {
    id: 'film-1',
    title: 'A Symphony of Ocean Hues',
    couple: 'Kevin & Karishma',
    location: 'Taj Green Cove Resort, Kovalam',
    duration: '4:15 min',
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/S43-3qf1L0E?autoplay=1',
    description: 'A cinematic wedding trailer capturing ocean cliffside vows and intimate sunset moments in Kerala.'
  },
  {
    id: 'film-2',
    title: 'Whispers of Kovalam Waves',
    couple: 'Aishwarya & Vikram',
    location: 'The Leela Kovalam',
    duration: '5:40 min',
    thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/bKRlt1MyH_4?autoplay=1',
    description: 'Vibrant marigold celebrations, joyous Baraat dances and heartfelt traditional promises.'
  },
  {
    id: 'film-3',
    title: 'Desert Mirage & Royal Horses',
    couple: 'Beenish & Saad',
    location: 'Al Habtoor Polo Resort, Dubai',
    duration: '3:50 min',
    thumbnail: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/_s7r1nNbCLg?autoplay=1',
    description: 'Opulent Dubai pre-wedding film set against golden dunes and twilight architectural grandeur.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    names: 'Navya Meriam & Joseph',
    location: 'Kochi, Kerala',
    review: 'We had a fantastic experience working with Weva. They covered all our wedding events with immense patience and creativity. The team was punctual, friendly, and truly captured our emotions without forcing unnatural poses!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    weddingDate: 'December 2025'
  },
  {
    id: 'test-2',
    names: 'Aishwarya & Vikram',
    location: 'Chennai & Kovalam',
    review: 'Weva Photography made our destination wedding feel like a high-budget movie! The drone shots, candid smiles, and cinematic teaser left our entire family in tears of joy.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    weddingDate: 'November 2025'
  },
  {
    id: 'test-3',
    names: 'Rhea & Dev',
    location: 'Dubai & Trivandrum',
    review: 'Hands down the best wedding photographers in South India. Their attention to detail, soft color tones, and storytelling approach is unmatched.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    weddingDate: 'January 2026'
  }
];
