export interface CartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    price: { amount: string; currencyCode: string };
    selectedOptions: { name: string; value: string }[];
    product: { title: string; featuredImage: { url: string } | null };
  };
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  lines: { edges: { node: CartLine }[] };
  cost: { totalAmount: { amount: string; currencyCode: string } };
}

const cart = ref<Cart | null>(null);
const cartId = ref<string | null>(null);
const isOpen = ref(false);
const isLoading = ref(false);

export function useCart() {
  const lines = computed(() =>
    cart.value?.lines.edges.map((e) => e.node) ?? [],
  );
  const totalQuantity = computed(() => cart.value?.totalQuantity ?? 0);
  const totalAmount = computed(() =>
    cart.value?.cost.totalAmount ?? { amount: "0", currencyCode: "USD" },
  );

  async function callCart(body: Record<string, unknown>) {
    return $fetch<Cart>("/api/shop/cart", { method: "POST", body });
  }

  async function addItem(merchandiseId: string, quantity = 1) {
    isLoading.value = true;
    try {
      if (!cartId.value) {
        const c = await callCart({ action: "create", lines: [{ merchandiseId, quantity }] });
        cart.value = await callCart({ action: "get", cartId: c.id });
        cartId.value = c.id;
      } else {
        cart.value = await callCart({ action: "add", cartId: cartId.value, lines: [{ merchandiseId, quantity }] });
      }
      isOpen.value = true;
    } finally {
      isLoading.value = false;
    }
  }

  async function updateItem(lineId: string, quantity: number) {
    if (!cartId.value) return;
    isLoading.value = true;
    try {
      cart.value = await callCart({ action: "update", cartId: cartId.value, lines: [{ id: lineId, quantity }] });
    } finally {
      isLoading.value = false;
    }
  }

  async function removeItem(lineId: string) {
    if (!cartId.value) return;
    isLoading.value = true;
    try {
      cart.value = await callCart({ action: "remove", cartId: cartId.value, lineIds: [lineId] });
    } finally {
      isLoading.value = false;
    }
  }

  function openCart() { isOpen.value = true; }
  function closeCart() { isOpen.value = false; }

  return { cart, lines, totalQuantity, totalAmount, isOpen, isLoading, addItem, updateItem, removeItem, openCart, closeCart };
}
