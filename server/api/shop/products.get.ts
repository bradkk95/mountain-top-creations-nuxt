import { getProducts } from "../shopify";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  return getProducts({
    query: query.q as string,
    sortKey: (query.sort as string) || "BEST_SELLING",
  });
});
