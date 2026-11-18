
import { test, expect } from '@playwright/test';

import LoginPage from '../../pages/LoginPage.js';
import InventoryPage from '../../pages/InventoryPage.js';
import CartPage from '../../pages/CartPage.js';

test.describe('Product and Cart Tests', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.goto();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await expect(inventoryPage.pageTitle)
      .toHaveText('Products');
  });

  test('should sort products by price low to high', async () => {
    await inventoryPage.sortProducts('lohi');

    const prices = await inventoryPage.getProductPrices();

    const actualPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    const expectedPrices = [...actualPrices].sort(
      (a, b) => a - b
    );

    expect(actualPrices).toEqual(expectedPrices);
  });

  test('should sort products by name A to Z', async () => {
    await inventoryPage.sortProducts('az');

    const actualNames = await inventoryPage.getProductNames();

    const expectedNames = [...actualNames].sort(
      (a, b) => a.localeCompare(b)
    );

    expect(actualNames).toEqual(expectedNames);
  });

  test('should add backpack to cart', async ({ page }) => {
    await inventoryPage.addProductToCart(
      'Sauce Labs Backpack'
    );

    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();

    await expect(
      cartPage.cartItem('Sauce Labs Backpack')
    ).toHaveCount(1);
  });

  test('should remove backpack from cart', async ({ page }) => {
    await inventoryPage.addProductToCart(
      'Sauce Labs Backpack'
    );

    await inventoryPage.openCart();

    await cartPage.removeProduct(
      'Sauce Labs Backpack'
    );

    await expect(cartPage.cartItems).toHaveCount(0);

    await expect(
      page.locator('.shopping_cart_badge')
    ).toHaveCount(0);
  });
});
