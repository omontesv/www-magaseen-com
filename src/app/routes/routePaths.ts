export const ROUTES = {
  HOME: '/',
  SHOP: '/tienda',
  CATEGORY: '/tienda/:categorySlug',
  PRODUCT: '/producto/:productSlug',
  SERVICES: '/servicios',
  CART: '/carrito',
  CHECKOUT: '/checkout',
  FAVORITES: '/favoritos',
  SEARCH: '/buscar',
  ORDER_SUCCESS: '/pedido/confirmado',
} as const