
class InventoryPage {
  constructor(page) {
    this.page = page;

    this.pageTitle = page.locator('.title');
    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');

    this.sortDropdown = page.getByTestId(
      'product-sort-container'
    );

    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  productCard(productName) {
    return this.productCards.filter({
      hasText: productName
    });
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  async addProductToCart(productName) {
    const product = this.productCard(productName);

    await product.getByRole('button', {
      name: 'Add to cart'
    }).click();
  }

  async removeProductFromInventory(productName) {
    const product = this.productCard(productName);

    await product.getByRole('button', {
      name: 'Remove'
    }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  async getProductPrices() {
    return await this.productPrices.allTextContents();
  }
}

export default InventoryPage;
