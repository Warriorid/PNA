import {ProductCardComponent} from "../../components/product-card/index.js";
import {ProductPage} from "../product/index.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById('main-page');
    }

    getHTML() {
        return `<div id="main-page" class="d-flex flex-wrap"></div>`;
    }

    getData() {
        return [
            {
                id: 1,
                src: "https://avatars.mds.yandex.net/get-altay/11376278/2a0000019039736745447957ec56e8f2da97/orig",
                title: "Роснефть",
                text: "Крупнейшая нефтянная компания России."
            },
            {
                id: 2,
                src: "https://i.pinimg.com/originals/84/bb/9e/84bb9e34690e222a130f83a6ec1bc4e1.jpg",
                title: "KАМАЗ",
                text: "Один из ведущих мировых производителей грузовиков."
            },
            {
                id: 3,
                src: "https://static.alltime.ru/obj/article/sale/vmesto-deneg-b_08-08.jpg",
                title: "Альфа банк",
                text: "У нас лучшие вклады!"
            },
        ]
    }

    clickCard(e) {
        const cardId = e.target.dataset.id
    
        const productPage = new ProductPage(this.parent, cardId)
        productPage.render()
    }


    render() {
        this.parent.innerHTML = this.getHTML();
        
        const data = this.getData();
        data.forEach((item) => {
            const productCard = new ProductCardComponent(this.pageRoot)
            productCard.render(item, this.clickCard.bind(this))
        });
    }
}