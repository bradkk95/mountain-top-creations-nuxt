import { createStorefrontApiClient } from "@shopify/storefront-api-client";

let _client: ReturnType<typeof createStorefrontApiClient> | null = null;

export function getShopifyClient() {
  if (_client) return _client;
  const config = useRuntimeConfig();
  _client = createStorefrontApiClient({
    storeDomain: config.public.shopifyDomain as string,
    apiVersion: "2025-01",
    publicAccessToken: config.shopifyStorefrontToken as string,
  });
  return _client;
}

const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    handle
    title
    productType
    description
    descriptionHtml
    availableForSale
    tags
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    featuredImage { url altText width height }
    images(first: 10) {
      edges { node { url altText width height } }
    }
    options { id name values }
    variants(first: 100) {
      edges {
        node {
          id
          title
          availableForSale
          selectedOptions { name value }
          price { amount currencyCode }
        }
      }
    }
    seo { title description }
  }
`;

export async function getProducts(opts: { query?: string; sortKey?: string; reverse?: boolean } = {}) {
  const client = getShopifyClient();
  const { sortKey = "BEST_SELLING", reverse = false, query = "" } = opts;
  const { data, errors } = await client.request(
    `query getProducts($sortKey: ProductSortKeys, $reverse: Boolean, $query: String) {
      products(sortKey: $sortKey, reverse: $reverse, query: $query, first: 100) {
        edges { node { ...ProductFields } }
      }
    }
    ${PRODUCT_FRAGMENT}`,
    { variables: { sortKey, reverse, query } },
  );
  if (errors) throw new Error(errors.message);
  return (data as any).products.edges.map((e: any) => e.node);
}

export async function getCollectionProducts(collection: string, sortKey = "BEST_SELLING") {
  const client = getShopifyClient();
  const { data, errors } = await client.request(
    `query getCollectionProducts($handle: String!, $sortKey: ProductCollectionSortKeys) {
      collection(handle: $handle) {
        title
        description
        products(first: 100, sortKey: $sortKey) {
          edges { node { ...ProductFields } }
        }
      }
    }
    ${PRODUCT_FRAGMENT}`,
    { variables: { handle: collection, sortKey } },
  );
  if (errors) throw new Error(errors.message);
  const col = (data as any).collection;
  return { collection: col, products: col?.products.edges.map((e: any) => e.node) ?? [] };
}

export async function getProduct(handle: string) {
  const client = getShopifyClient();
  const { data, errors } = await client.request(
    `query getProduct($handle: String!) {
      product(handle: $handle) { ...ProductFields }
    }
    ${PRODUCT_FRAGMENT}`,
    { variables: { handle } },
  );
  if (errors) throw new Error(errors.message);
  return (data as any).product;
}

export async function getCollections() {
  const client = getShopifyClient();
  const { data, errors } = await client.request(
    `query { collections(first: 20) { edges { node { handle title } } } }`,
  );
  if (errors) throw new Error(errors.message);
  return (data as any).collections.edges.map((e: any) => e.node);
}

export async function createCart(lines: { merchandiseId: string; quantity: number }[]) {
  const client = getShopifyClient();
  const { data, errors } = await client.request(
    `mutation createCart($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart { id checkoutUrl }
      }
    }`,
    { variables: { lines } },
  );
  if (errors) throw new Error(errors.message);
  return (data as any).cartCreate.cart;
}

export async function addCartLines(cartId: string, lines: { merchandiseId: string; quantity: number }[]) {
  const client = getShopifyClient();
  const { data, errors } = await client.request(
    `mutation addLines($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { id checkoutUrl totalQuantity
          cost { totalAmount { amount currencyCode } }
          lines(first: 100) { edges { node {
            id quantity
            merchandise { ... on ProductVariant { id title price { amount currencyCode }
              product { title featuredImage { url altText } }
              selectedOptions { name value }
            }}
          }}}
        }
      }
    }`,
    { variables: { cartId, lines } },
  );
  if (errors) throw new Error(errors.message);
  return (data as any).cartLinesAdd.cart;
}

export async function getCart(cartId: string) {
  const client = getShopifyClient();
  const { data, errors } = await client.request(
    `query getCart($cartId: ID!) {
      cart(id: $cartId) { id checkoutUrl totalQuantity
        lines(first: 100) { edges { node {
          id quantity
          merchandise { ... on ProductVariant { id title price { amount currencyCode }
            product { title featuredImage { url } }
            selectedOptions { name value }
          }}
        }}}
        cost { totalAmount { amount currencyCode } }
      }
    }`,
    { variables: { cartId } },
  );
  if (errors) throw new Error(errors.message);
  return (data as any).cart;
}

export async function updateCartLines(cartId: string, lines: { id: string; quantity: number }[]) {
  const client = getShopifyClient();
  const { data, errors } = await client.request(
    `mutation updateLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { id totalQuantity cost { totalAmount { amount currencyCode } }
          lines(first: 100) { edges { node { id quantity
            merchandise { ... on ProductVariant { id title price { amount currencyCode }
              product { title featuredImage { url } }
              selectedOptions { name value }
            }}
          }}}
        }
      }
    }`,
    { variables: { cartId, lines } },
  );
  if (errors) throw new Error(errors.message);
  return (data as any).cartLinesUpdate.cart;
}

export async function removeCartLines(cartId: string, lineIds: string[]) {
  const client = getShopifyClient();
  const { data, errors } = await client.request(
    `mutation removeLines($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { id totalQuantity cost { totalAmount { amount currencyCode } }
          lines(first: 100) { edges { node { id quantity
            merchandise { ... on ProductVariant { id title price { amount currencyCode }
              product { title featuredImage { url } }
              selectedOptions { name value }
            }}
          }}}
        }
      }
    }`,
    { variables: { cartId, lineIds } },
  );
  if (errors) throw new Error(errors.message);
  return (data as any).cartLinesRemove.cart;
}
