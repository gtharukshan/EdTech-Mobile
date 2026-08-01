import { create } from 'zustand';
import { BookItem, Invoice } from '../types';
import { mockBooks, mockInvoices } from '../constants/mockData';

interface CartState {
  cart: BookItem[];
  wishlist: BookItem[];
  invoices: Invoice[];
  addToCart: (book: BookItem) => void;
  removeFromCart: (id: string) => void;
  toggleWishlist: (book: BookItem) => void;
  payInvoice: (invoiceId: string, method: string) => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],
  wishlist: mockBooks.filter((b) => b.isWishlisted),
  invoices: mockInvoices,

  addToCart: (book) => {
    set((state) => ({
      cart: [...state.cart.filter((b) => b.id !== book.id), book],
    }));
  },

  removeFromCart: (id) => {
    set((state) => ({
      cart: state.cart.filter((b) => b.id !== id),
    }));
  },

  toggleWishlist: (book) => {
    set((state) => {
      const exists = state.wishlist.some((b) => b.id === book.id);
      return {
        wishlist: exists ? state.wishlist.filter((b) => b.id !== book.id) : [...state.wishlist, book],
      };
    });
  },

  payInvoice: (invoiceId, method) => {
    set((state) => ({
      invoices: state.invoices.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              status: 'Paid',
              paidDate: new Date().toISOString().split('T')[0],
              paymentMethod: method,
              receiptNumber: `REC-${Math.floor(100000 + Math.random() * 900000)}`,
            }
          : inv
      ),
    }));
  },
}));
