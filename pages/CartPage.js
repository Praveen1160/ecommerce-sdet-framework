
class CartPage {
  constructor(page) {
    this.page = page;

    this.cartItems = page.locator('.cart_item');
    this.continueShoppingButton = page.getByTestId(
      'continue-shopping'
    );
    this.checkoutButton = page.getByTestId('checkout');
  }

  cartItem(productName) {
    return this.cartItems.filter({
      hasText: productName
    });
  }

  async removeProduct(productName) {
    const product = this.cartItem(productName);

    await product.getByRole('button', {
      name: 'Remove'
    }).click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

export default CartPage;
