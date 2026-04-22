import { createCart, addCartLines, getCart, updateCartLines, removeCartLines } from "../shopify";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { action, cartId, lines, lineIds } = body;

  if (action === "create") return createCart(lines);
  if (action === "add") return addCartLines(cartId, lines);
  if (action === "get") return getCart(cartId);
  if (action === "update") return updateCartLines(cartId, lines);
  if (action === "remove") return removeCartLines(cartId, lineIds);

  throw createError({ statusCode: 400, message: "Unknown action" });
});
