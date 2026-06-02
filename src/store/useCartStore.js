import { create } from 'zustand';
import { cartService } from '../services/cartService.js';

const useCartStore = create((set, get) => ({
  cart: null,
  isOpen: false,   // Cart drawer open state
  loading: false,

  // Toggle cart drawer
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

  // Fetch cart from API
  fetchCart: async () => {
    set({ loading: true });
    try {
      const res = await cartService.get();
      set({ cart: res.data.cart, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  // Add item to cart
  addToCart: async (productId, size, quantity = 1) => {
    set({ loading: true });
    try {
      const res = await cartService.add({ productId, size, quantity });
      set({ cart: res.data.cart, loading: false, isOpen: true });
      return { success: true };
    } catch (err) {
      set({ loading: false });
      return { success: false, message: err.response?.data?.message || 'Failed to add to cart' };
    }
  },

  // Update item quantity
  updateItem: async (itemId, quantity) => {
    try {
      const res = await cartService.update(itemId, { quantity });
      set({ cart: res.data.cart });
    } catch (err) {
      console.error(err);
    }
  },

  // Remove item
  removeItem: async (itemId) => {
    try {
      const res = await cartService.remove(itemId);
      set({ cart: res.data.cart });
    } catch (err) {
      console.error(err);
    }
  },

  // Clear cart
  clearCart: async () => {
    try {
      await cartService.clear();
      set({ cart: null });
    } catch (err) {
      console.error(err);
    }
  },

  // Computed: total items count
  get totalItems() {
    return get().cart?.totalItems || 0;
  },
}));

export default useCartStore;
