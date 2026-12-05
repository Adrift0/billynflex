// src/lib/shopify.js
// Shopify Storefront API client + helper queries
// Docs: https://shopify.dev/docs/api/storefront

const DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const TOKEN  = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
const API_URL = `https://${DOMAIN}/api/2024-01/graphql.json`;

// ─────────────────────────────────────────────
// Raw GraphQL fetcher
// ─────────────────────────────────────────────
async function shopifyFetch(query, variables = {}) {
  if (!TOKEN || TOKEN === 'your_storefront_api_token_here') {
    // Fall back to public REST endpoint (no auth needed, limited data)
    return null;
  }
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Shopify API ${res.status}`);
  const { data, errors } = await res.json();
  if (errors?.length) throw new Error(errors[0].message);
  return data;
}

// ─────────────────────────────────────────────
// Public REST fallback (no token needed)
// ─────────────────────────────────────────────
export async function fetchProductsREST(limit = 24, page = 1) {
  const url = `https://${DOMAIN}/products.json?limit=${limit}&page=${page}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch products');
  const { products } = await res.json();
  return products.map(normalizeRESTProduct);
}

function normalizeRESTProduct(p) {
  return {
    id: String(p.id),
    title: p.title,
    handle: p.handle,
    type: p.product_type,
    vendor: p.vendor,
    price: p.variants?.[0]?.price ?? '0.00',
    compareAtPrice: p.variants?.[0]?.compare_at_price ?? null,
    image: p.images?.[0]?.src ?? null,
    images: p.images?.map(i => i.src) ?? [],
    variants: p.variants ?? [],
    tags: Array.isArray(p.tags) ? p.tags : (p.tags ? p.tags.split(', ') : []),
    availableForSale: p.variants?.some(v => v.available) ?? true,
  };
}

// ─────────────────────────────────────────────
// GraphQL queries (require Storefront token)
// ─────────────────────────────────────────────
const PRODUCTS_QUERY = `
  query Products($first: Int!, $after: String, $query: String) {
    products(first: $first, after: $after, query: $query) {
      pageInfo { hasNextPage endCursor }
      edges {
        node {
          id title handle productType vendor
          availableForSale
          tags
          images(first: 3) { edges { node { url altText } } }
          variants(first: 5) {
            edges {
              node {
                id title availableForSale
                price { amount currencyCode }
                compareAtPrice { amount currencyCode }
              }
            }
          }
        }
      }
    }
  }
`;

function normalizeGQLProduct(node) {
  const variants = node.variants.edges.map(e => e.node);
  const images   = node.images.edges.map(e => e.node.url);
  return {
    id: node.id,
    title: node.title,
    handle: node.handle,
    type: node.productType,
    vendor: node.vendor,
    price: variants[0]?.price?.amount ?? '0.00',
    compareAtPrice: variants[0]?.compareAtPrice?.amount ?? null,
    image: images[0] ?? null,
    images,
    variants,
    tags: node.tags,
    availableForSale: node.availableForSale,
  };
}

export async function fetchProducts({ first = 50, after = null, query = '' } = {}) {
  const data = await shopifyFetch(PRODUCTS_QUERY, { first, after, query: query || null });
  if (!data) return fetchProductsREST(first);
  return data.products.edges.map(e => normalizeGQLProduct(e.node));
}

// ─────────────────────────────────────────────
// Cart mutations
// ─────────────────────────────────────────────
const CART_CREATE = `
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id checkoutUrl
        cost { totalAmount { amount currencyCode } }
        lines(first: 20) {
          edges {
            node {
              id quantity
              merchandise { ... on ProductVariant { id title product { title } price { amount } } }
            }
          }
        }
      }
      userErrors { field message }
    }
  }
`;

export async function createCart(lines) {
  const data = await shopifyFetch(CART_CREATE, { lines });
  if (!data) return null;
  return data.cartCreate.cart;
}

export const SHOP_DOMAIN = DOMAIN;
