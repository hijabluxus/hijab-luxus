// Mock Shopify Storefront API Service
// In production, this would use real tokens and the Shopify Storefront API

export const fetchShopifyProduct = async (handle) => {
  // Simulate API delay
  await new Promise(r => setTimeout(r, 500));
  
  // For now, return our local data structure matched to Shopify's expected format
  // This makes it easy to swap with real fetch call later
  return {
    id: 'gid://shopify/Product/123456789',
    title: 'Signature Growth Elixir',
    handle: 'signature-growth-elixir',
    priceRange: {
      minVariantPrice: { amount: '34.00', currencyCode: 'USD' }
    },
    variants: {
      nodes: [{ id: 'gid://shopify/ProductVariant/1', title: 'Default Title' }]
    }
  };
};

export const createShopifyCheckout = async (lineItems) => {
  // Mock checkout URL
  return {
    webUrl: 'https://hairnature.myshopify.com/checkout/mock-id'
  };
};
