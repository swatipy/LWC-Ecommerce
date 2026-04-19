import { LightningElement, api } from 'lwc';

export default class ProductCard extends LightningElement {
    @api product;

    handleAdd() {
        this.dispatchEvent(new CustomEvent('addtocart', {
            detail: this.product,
            bubbles: true,
            composed: true
        }));
    }
}