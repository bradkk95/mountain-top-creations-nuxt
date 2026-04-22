import { getProducts } from "../shopify";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const sort = (query.sort as string) || "BEST_SELLING";
  const reverse = sort === "PRICE_DESC";
  return getProducts({
    query: query.q as string,
    sortKey: sort === "PRICE_DESC" ? "PRICE" : sort,
    reverse,
  });
});
