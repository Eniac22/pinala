export function createPageUrl(page) {
  const routes = {
    'Home': '/',
    'home': '/',
    'catalog': '/catalog',
    'product': '/product',
    'visit-us': '/visit-us',
  };
  return routes[page] || '/';
}

export function cn(...inputs) {
  // Simple class name merger (can be replaced with clsx/tailwind-merge if needed)
  return inputs.filter(Boolean).join(' ');
}

