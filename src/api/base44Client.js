// Mock API client - Replace with actual base44 client implementation
// This is a placeholder that returns mock data for development

const mockProducts = [
  {
    id: '1',
    name: 'Premium Cotton Dress',
    description: 'Beautifully crafted cotton dress with elegant detailing. Perfect for special occasions. Made with premium quality fabric that ensures comfort and style.',
    price: 2499,
    category: 'girls',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&h=1066&fit=crop',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=1066&fit=crop',
      'https://images.unsplash.com/photo-1602826278167-5e18337b355b?w=800&h=1066&fit=crop',
    ],
    sizes: ['2Y', '3Y', '4Y', '5Y'],
    is_new_arrival: true,
  },
  {
    id: '2',
    name: 'Classic Blue Shirt',
    description: 'Classic blue shirt with modern fit. Made from premium cotton blend for all-day comfort.',
    price: 1899,
    category: 'boys',
    images: [
      'https://images.unsplash.com/photo-1503919545885-7f494119963c?w=800&h=1066&fit=crop',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&h=1066&fit=crop',
    ],
    sizes: ['3Y', '4Y', '5Y', '6Y'],
    is_new_arrival: false,
  },
  {
    id: '3',
    name: 'Elegant Party Dress',
    description: 'Stunning party dress with intricate embroidery and premium fabric.',
    price: 3499,
    category: 'girls',
    images: [
      'https://images.unsplash.com/photo-1602826278167-5e18337b355b?w=800&h=1066&fit=crop',
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&h=1066&fit=crop',
    ],
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y'],
    is_new_arrival: true,
  },
  {
    id: '4',
    name: 'Casual Denim Set',
    description: 'Comfortable denim set perfect for everyday wear.',
    price: 2199,
    category: 'boys',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&h=1066&fit=crop',
      'https://images.unsplash.com/photo-1503919545885-7f494119963c?w=800&h=1066&fit=crop',
    ],
    sizes: ['3Y', '4Y', '5Y'],
    is_new_arrival: false,
  },
  {
    id: '5',
    name: 'Baby Romper Set',
    description: 'Soft and comfortable romper for your little one.',
    price: 1499,
    category: 'infants',
    images: [
      'https://images.unsplash.com/photo-1602826278167-5e18337b355b?w=800&h=1066&fit=crop',
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&h=1066&fit=crop',
    ],
    sizes: ['0-3M', '3-6M', '6-9M'],
    is_new_arrival: true,
  },
  {
    id: '6',
    name: 'Designer Headband',
    description: 'Elegant headband with premium materials.',
    price: 499,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&h=1066&fit=crop',
    ],
    sizes: ['One Size'],
    is_new_arrival: false,
  },
  {
    id: '7',
    name: 'Formal Blazer Set',
    description: 'Premium formal blazer set for special occasions.',
    price: 4299,
    category: 'boys',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&h=1066&fit=crop',
      'https://images.unsplash.com/photo-1503919545885-7f494119963c?w=800&h=1066&fit=crop',
    ],
    sizes: ['4Y', '5Y', '6Y', '7Y'],
    is_new_arrival: true,
  },
  {
    id: '8',
    name: 'Floral Summer Dress',
    description: 'Light and airy summer dress with beautiful floral pattern.',
    price: 1999,
    category: 'girls',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&h=1066&fit=crop',
      'https://images.unsplash.com/photo-1602826278167-5e18337b355b?w=800&h=1066&fit=crop',
    ],
    sizes: ['2Y', '3Y', '4Y', '5Y'],
    is_new_arrival: false,
  },
];

class Base44Client {
  entities = {
    Product: {
      list: async ({ filter = {}, sort = {}, limit = 100 } = {}) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 300));
        
        let results = [...mockProducts];
        
        // Apply filter
        if (filter.id) {
          results = results.filter(p => p.id === filter.id);
        }
        if (filter.category) {
          results = results.filter(p => p.category === filter.category);
        }
        
        // Apply sort
        if (sort.created_date) {
          results.sort((a, b) => {
            // Mock sort by id for now
            return sort.created_date === -1 ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id);
          });
        }
        
        // Apply limit
        if (limit) {
          results = results.slice(0, limit);
        }
        
        return results;
      },
    },
  };
}

export const base44 = new Base44Client();

