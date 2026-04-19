import { LightningElement, api } from 'lwc';

export default class Cart extends LightningElement {
    @api items;
    @api total;
}