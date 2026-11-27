
import { test as base, expect } from '@playwright/test';

import LoginPage from '../pages/LoginPage.js';
import InventoryPage from '../pages/InventoryPage.js';
import CartPage from '../pages/CartPage.js';

const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);

    await use(inventoryPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);

    await use(cartPage);
  },

authenticatedInventoryPage: async ({ loginPage, inventoryPage }, use) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await use(inventoryPage);
}

});

export { test, expect };
