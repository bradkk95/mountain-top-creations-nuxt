import { getCollectionProducts } from "../../shopify";

export default defineEventHandler(async (event) => {
  const handle = getRouterParam(event, "handle")!;
  const query = getQuery(event);
  return getCollectionProducts(handle, (query.sort as string) || "BEST_SELLING");
});
