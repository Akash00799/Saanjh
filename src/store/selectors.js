import { createSelector } from "@reduxjs/toolkit";

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.quantity, 0)
);

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.price * i.quantity, 0)
);

export const selectProducts = (state) => state.products.list;

export const makeSelectProductById = () =>
  createSelector([selectProducts, (_, id) => id], (list, id) =>
    list.find((p) => p.id === id)
  );



















