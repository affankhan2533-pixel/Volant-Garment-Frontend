import { create } from 'zustand';
import { wishlistService } from '../services/wishlistService.js';

const useWishlistStore = create((set, get) => ({
  wishlist: [],
  loading: false,

  fetchWishlist: async () => {
    set({ loading: true });
    try {
      const res = await wishlistService.get();
      set({ wishlist: res.data.wishlist, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  toggle: async (productId) => {
    try {
      const res = await wishlistService.toggle(productId);
      set({ wishlist: res.data.wishlist });
      return res.data.message;
    } catch (err) {
      console.error(err);
    }
  },

  isInWishlist: (productId) => {
    return get().wishlist.some((p) => p._id === productId || p === productId);
  },
}));

export default useWishlistStore;
