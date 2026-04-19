import { LightningElement, track } from 'lwc';
import PRODUCTS from './productData';

export default class ProductCatalog extends LightningElement {
    @track products = PRODUCTS;
    @track filteredProducts = PRODUCTS;
    @track cartItems = [];
    @track lastAddedProductName = '';

    handleSearch(event) {
        const searchKey = (event.detail || '').toLowerCase().trim();

        this.filteredProducts = this.products.filter(p =>
            p.name.toLowerCase().includes(searchKey)
        );
    }

    handleAddToCart(event) {
        const product = event.detail;
        this.cartItems = [...this.cartItems, product];
        this.lastAddedProductName = product.name;
    }

    get cartItemCount() {
        return this.cartItems.length;
    }

    get filteredProductCount() {
        return this.filteredProducts.length;
    }

    get totalPrice() {
        return this.cartItems.reduce((total, item) => total + item.price, 0);
    }
}