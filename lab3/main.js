import { ajax } from './modules/ajax.js';
import { stockUrls } from './modules/stockUrls.js';
import { ProductCardComponent } from './components/product-card/index.js';
import { ProductComponent } from './components/product/index.js';
import { BackButtonComponent } from './components/back-button/index.js';

class App {
    constructor() {
        this.appElement = document.getElementById('root');
        this.stocksData = []; 
        this.currentView = 'list';
        this.loadStocks();
    }
    
    async loadStocks() {
        try {
            this.stocksData = await ajax.get(stockUrls.getStocks());
            this.renderStocks();
        } catch (error) {
            console.error('Ошибка загрузки данных:', error);
            this.appElement.innerHTML = '<p>Ошибка загрузки данных</p>';
        }
    }

    renderStocks() {
        this.clearView();
        this.currentView = 'list';
        
        this.stocksData.forEach(stock => {
            const productCard = new ProductCardComponent(this.appElement);
            productCard.render(stock, () => this.showProductDetail(stock.id));
        });
    }

    showProductDetail(productId) {
        this.clearView();
        this.currentView = 'detail';
        
        const product = this.stocksData.find(item => item.id == productId);
        
        const productDetail = new ProductComponent(this.appElement);
        productDetail.render(product);
        
        const backButton = new BackButtonComponent(this.appElement);
        backButton.render(() => this.renderStocks());
    }

    clearView() {
        this.appElement.innerHTML = '';
    }
}

new App();