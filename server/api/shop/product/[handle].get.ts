import { getProduct } from "../../shopify";

export default defineEventHandler(async (event) => {
  const handle = getRouterParam(event, "handle")!;
  return getProduct(handle);
});
