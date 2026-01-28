import { products } from "./data.js";
import template from './portfolio-templ.hbs'

const list = document.querySelector('.list');

products.map(product => {
    list.innerHTML += template(product);
})