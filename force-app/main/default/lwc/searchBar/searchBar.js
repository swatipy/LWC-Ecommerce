import { LightningElement } from 'lwc';

export default class SearchBar extends LightningElement {

    handleChange(event) {
        const value = event.detail?.value ?? event.target?.value ?? '';
        this.dispatchEvent(new CustomEvent('search', {
            detail: value
        }));
    }
}