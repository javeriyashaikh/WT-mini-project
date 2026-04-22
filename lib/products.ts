import { Product } from './store'

export const products: Product[] = [
  // Hair Extensions
  {
    id: 'hair-1',
    name: 'Luxe Clip-In Hair Extensions',
    price: 189.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600',
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600',
    ],
    category: 'Hair Extensions',
    subcategory: 'Clip-In',
    rating: 4.8,
    reviews: 234,
    description: 'Premium 100% Remy human hair clip-in extensions. Silky smooth, tangle-free, and heat-friendly up to 400°F. Available in 20-inch length with 7 pieces per set.',
    inStock: true,
    colors: ['Natural Black', 'Dark Brown', 'Chestnut', 'Honey Blonde', 'Platinum'],
    tags: ['bestseller', 'premium'],
  },
  {
    id: 'hair-2',
    name: 'Seamless Tape-In Extensions',
    price: 279.99,
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600',
    images: [
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
    ],
    category: 'Hair Extensions',
    subcategory: 'Tape-In',
    rating: 4.9,
    reviews: 189,
    description: 'Ultra-thin tape wefts for a natural, undetectable look. Professional-grade adhesive that lasts 6-8 weeks. Set of 20 pieces.',
    inStock: true,
    colors: ['Jet Black', 'Off Black', 'Dark Brown', 'Light Brown', 'Blonde'],
    tags: ['new', 'professional'],
  },
  {
    id: 'hair-3',
    name: 'Ponytail Extension Wrap',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600',
    category: 'Hair Extensions',
    subcategory: 'Ponytails',
    rating: 4.7,
    reviews: 156,
    description: 'Instant glamour with our wrap-around ponytail extension. 24-inch length with a natural wave pattern. Secure clip attachment.',
    inStock: true,
    colors: ['Black', 'Brown', 'Ombre', 'Balayage'],
    tags: ['sale'],
  },
  {
    id: 'hair-4',
    name: 'Halo Hair Extension',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600',
    category: 'Hair Extensions',
    subcategory: 'Halo',
    rating: 4.6,
    reviews: 98,
    description: 'No-clip, no-damage halo wire extension. Sits invisibly on your head for instant volume and length. 18-inch length.',
    inStock: true,
    colors: ['Natural Black', 'Dark Brown', 'Auburn', 'Blonde'],
    tags: ['trending'],
  },

  // Clothing - Western
  {
    id: 'cloth-1',
    name: 'Silk Midi Slip Dress',
    price: 245.00,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600',
    ],
    category: 'Clothing',
    subcategory: 'Western',
    rating: 4.9,
    reviews: 312,
    description: 'Luxurious 100% silk slip dress with delicate lace trim. Perfect for evening events or elevated casual wear. Features adjustable straps and a flattering bias cut.',
    inStock: true,
    colors: ['Champagne', 'Black', 'Dusty Rose', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    tags: ['bestseller', 'luxury'],
  },
  {
    id: 'cloth-2',
    name: 'Oversized Blazer',
    price: 189.00,
    originalPrice: 259.00,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600',
    category: 'Clothing',
    subcategory: 'Western',
    rating: 4.8,
    reviews: 187,
    description: 'Relaxed fit blazer in premium wool blend. Single-button closure with padded shoulders. Perfect for office or street style.',
    inStock: true,
    colors: ['Camel', 'Black', 'Grey', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L'],
    tags: ['sale', 'trending'],
  },
  {
    id: 'cloth-3',
    name: 'High-Waist Tailored Trousers',
    price: 145.00,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600',
    category: 'Clothing',
    subcategory: 'Western',
    rating: 4.7,
    reviews: 243,
    description: 'Elegant wide-leg trousers with a high waist and pleated front. Made from premium stretch fabric for all-day comfort.',
    inStock: true,
    colors: ['Black', 'Ivory', 'Taupe', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    tags: ['essential'],
  },
  {
    id: 'cloth-4',
    name: 'Cashmere Wrap Cardigan',
    price: 325.00,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600',
    category: 'Clothing',
    subcategory: 'Western',
    rating: 4.9,
    reviews: 156,
    description: 'Pure cashmere wrap cardigan with a waterfall front. Incredibly soft and cozy, perfect for layering.',
    inStock: true,
    colors: ['Oatmeal', 'Charcoal', 'Blush', 'Black'],
    sizes: ['S/M', 'M/L', 'L/XL'],
    tags: ['luxury', 'new'],
  },

  // Clothing - Ethnic
  {
    id: 'cloth-5',
    name: 'Embroidered Anarkali Suit',
    price: 389.00,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600',
    category: 'Clothing',
    subcategory: 'Ethnic',
    rating: 4.8,
    reviews: 178,
    description: 'Stunning floor-length Anarkali with intricate gold thread embroidery. Includes matching dupatta and churidar. Perfect for festive occasions.',
    inStock: true,
    colors: ['Maroon', 'Royal Blue', 'Emerald', 'Black'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tags: ['festive', 'premium'],
  },
  {
    id: 'cloth-6',
    name: 'Banarasi Silk Saree',
    price: 499.00,
    originalPrice: 699.00,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600',
    category: 'Clothing',
    subcategory: 'Ethnic',
    rating: 5.0,
    reviews: 89,
    description: 'Handwoven Banarasi silk saree with traditional motifs. Comes with a matching blouse piece. A timeless heirloom piece.',
    inStock: true,
    colors: ['Red & Gold', 'Purple & Silver', 'Green & Gold'],
    tags: ['luxury', 'handcrafted'],
  },

  // Accessories
  {
    id: 'acc-1',
    name: 'Gold-Plated Statement Earrings',
    price: 68.00,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600',
    category: 'Accessories',
    subcategory: 'Jewelry',
    rating: 4.7,
    reviews: 234,
    description: '18k gold-plated drop earrings with freshwater pearl details. Lightweight and perfect for everyday elegance.',
    inStock: true,
    colors: ['Gold', 'Rose Gold', 'Silver'],
    tags: ['bestseller'],
  },
  {
    id: 'acc-2',
    name: 'Italian Leather Tote Bag',
    price: 295.00,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600',
    category: 'Accessories',
    subcategory: 'Bags',
    rating: 4.9,
    reviews: 167,
    description: 'Handcrafted Italian leather tote with gold hardware. Features interior pockets and a removable pouch. Fits a 15" laptop.',
    inStock: true,
    colors: ['Tan', 'Black', 'Burgundy', 'Cream'],
    tags: ['luxury', 'handcrafted'],
  },
  {
    id: 'acc-3',
    name: 'Silk Scarf Collection',
    price: 85.00,
    originalPrice: 120.00,
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600',
    category: 'Accessories',
    subcategory: 'Scarves',
    rating: 4.6,
    reviews: 143,
    description: 'Pure silk scarf with exclusive Veloura print. Can be worn as a headscarf, neck tie, or bag accessory. 90x90cm.',
    inStock: true,
    colors: ['Floral Nude', 'Abstract Gold', 'Classic Check'],
    tags: ['sale', 'signature'],
  },
  {
    id: 'acc-4',
    name: 'Crystal Hair Claw Clips Set',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600',
    category: 'Accessories',
    subcategory: 'Hair Accessories',
    rating: 4.5,
    reviews: 198,
    description: 'Set of 3 crystal-embellished hair claw clips in assorted sizes. Perfect for elegant updos and everyday styling.',
    inStock: true,
    colors: ['Gold Crystal', 'Silver Crystal', 'Rose Gold'],
    tags: ['trending'],
  },

  // Beauty Products
  {
    id: 'beauty-1',
    name: 'Luxury Makeup Brush Set',
    price: 125.00,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600',
    category: 'Beauty',
    subcategory: 'Tools',
    rating: 4.8,
    reviews: 289,
    description: 'Professional 12-piece brush set with soft synthetic bristles. Includes a luxury vegan leather case. Cruelty-free and hypoallergenic.',
    inStock: true,
    colors: ['Rose Gold', 'Champagne', 'Black'],
    tags: ['bestseller', 'professional'],
  },
  {
    id: 'beauty-2',
    name: 'Hydrating Face Serum',
    price: 78.00,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600',
    category: 'Beauty',
    subcategory: 'Skincare',
    rating: 4.9,
    reviews: 412,
    description: 'Hyaluronic acid serum with vitamin C and niacinamide. Deeply hydrates and brightens skin. Suitable for all skin types.',
    inStock: true,
    tags: ['bestseller', 'clean beauty'],
  },
  {
    id: 'beauty-3',
    name: 'Velvet Matte Lipstick Set',
    price: 95.00,
    originalPrice: 140.00,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600',
    category: 'Beauty',
    subcategory: 'Makeup',
    rating: 4.7,
    reviews: 267,
    description: 'Set of 5 velvet matte lipsticks in curated nude and berry shades. Long-lasting formula with vitamin E.',
    inStock: true,
    colors: ['Nude Collection', 'Berry Collection', 'Classic Collection'],
    tags: ['sale', 'gift set'],
  },
  {
    id: 'beauty-4',
    name: 'Hair Oil Elixir',
    price: 58.00,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600',
    category: 'Beauty',
    subcategory: 'Hair Care',
    rating: 4.8,
    reviews: 345,
    description: 'Nourishing blend of argan, jojoba, and rosemary oils. Tames frizz, adds shine, and protects heat-styled hair.',
    inStock: true,
    tags: ['clean beauty', 'vegan'],
  },
]

export const categories = [
  {
    id: 'hair-extensions',
    name: 'Hair Extensions',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
    description: 'Premium clip-ins, tape-ins, and more',
  },
  {
    id: 'clothing',
    name: 'Clothing',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',
    description: 'Western & ethnic fashion',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600',
    description: 'Jewelry, bags & more',
  },
  {
    id: 'beauty',
    name: 'Beauty',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600',
    description: 'Skincare & styling products',
  },
]

export const testimonials = [
  {
    id: '1',
    name: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    rating: 5,
    text: 'Absolutely love the hair extensions! They blend seamlessly with my natural hair. The quality is unmatched.',
    product: 'Luxe Clip-In Hair Extensions',
  },
  {
    id: '2',
    name: 'Emily Chen',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    rating: 5,
    text: 'The silk dress is stunning! Perfect fit and the quality exceeded my expectations. Will definitely be ordering more.',
    product: 'Silk Midi Slip Dress',
  },
  {
    id: '3',
    name: 'Aisha Khan',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150',
    rating: 5,
    text: 'Fast shipping and beautiful packaging. The Banarasi saree is a masterpiece. Worth every penny!',
    product: 'Banarasi Silk Saree',
  },
  {
    id: '4',
    name: 'Sophie Williams',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    rating: 5,
    text: 'The makeup brush set is professional quality. So soft and perfect for everyday use. Highly recommend!',
    product: 'Luxury Makeup Brush Set',
  },
]

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase())
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    p =>
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.category.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  )
}

export function getRecommendedProducts(currentProductId: string, limit = 4): Product[] {
  const currentProduct = getProductById(currentProductId)
  if (!currentProduct) return products.slice(0, limit)
  
  // Simple recommendation based on same category, excluding current product
  const sameCategory = products.filter(
    p => p.category === currentProduct.category && p.id !== currentProductId
  )
  
  // If not enough in same category, add from other categories
  const others = products.filter(p => p.category !== currentProduct.category)
  
  return [...sameCategory, ...others].slice(0, limit)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.tags?.includes('bestseller') || p.tags?.includes('trending')).slice(0, 8)
}

export function getNewArrivals(): Product[] {
  return products.filter(p => p.tags?.includes('new') || p.tags?.includes('trending')).slice(0, 4)
}

export function getSaleProducts(): Product[] {
  return products.filter(p => p.originalPrice && p.originalPrice > p.price)
}
