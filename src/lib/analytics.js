// Analytics & Conversion Tracking Service
// This module abstracts calls to GA4 and Meta Pixel

export const initAnalytics = () => {
  console.log('[Analytics] Initializing GA4 and Meta Pixel tracking...');
  // In production, real script tags would be injected or GTM loaded here
};

export const trackPageView = (path) => {
  console.log(`[Analytics] Page View: ${path}`);
  // gtag('event', 'page_view', { page_path: path });
  // fbq('track', 'PageView');
};

export const trackProductView = (product) => {
  console.log(`[Analytics] Product View: ${product.name}`, product);
  // gtag('event', 'view_item', {
  //   currency: 'USD',
  //   value: product.price,
  //   items: [{ item_id: product.id, item_name: product.name, price: product.price }]
  // });
  // fbq('track', 'ViewContent', { content_name: product.name, content_ids: [product.id], content_type: 'product', value: product.price, currency: 'USD' });
};

export const trackAddToCart = (product, quantity) => {
  console.log(`[Analytics] Add to Cart: ${product.name} (Qty: ${quantity})`);
  // gtag('event', 'add_to_cart', {
  //   currency: 'USD',
  //   value: product.price * quantity,
  //   items: [{ item_id: product.id, item_name: product.name, price: product.price, quantity }]
  // });
  // fbq('track', 'AddToCart', { content_name: product.name, content_ids: [product.id], content_type: 'product', value: product.price * quantity, currency: 'USD' });
};

export const trackInitiateCheckout = (cart, total) => {
  console.log(`[Analytics] Initiate Checkout. Total: ${total}`, cart);
  // gtag('event', 'begin_checkout', {
  //   currency: 'USD',
  //   value: total,
  //   items: cart.map(item => ({ item_id: item.id, item_name: item.name, price: item.price, quantity: item.quantity }))
  // });
  // fbq('track', 'InitiateCheckout', { value: total, currency: 'USD', content_ids: cart.map(i => i.id), content_type: 'product' });
};

export const trackPurchase = (orderId, cart, total) => {
  console.log(`[Analytics] Purchase Successful! Order: ${orderId}, Total: ${total}`);
  // gtag('event', 'purchase', {
  //   transaction_id: orderId,
  //   currency: 'USD',
  //   value: total,
  //   items: cart.map(item => ({ item_id: item.id, item_name: item.name, price: item.price, quantity: item.quantity }))
  // });
  // fbq('track', 'Purchase', { value: total, currency: 'USD', content_ids: cart.map(i => i.id), content_type: 'product' });
};
