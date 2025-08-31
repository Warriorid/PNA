export class ProductCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(item) {
        return `
            <div class="card" style="width: 18rem; margin: 10px;">
                <img src="${item.src}" class="card-img-top" alt="${item.title}">
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">${item.text}</p>
                    <button class="btn btn-primary" id="click-card-${item.id}" data-id="${item.id}">
                        Узнать больше
                    </button>
                </div>
            </div>
        `;
    }

    addListeners(item, listener) {
        document
            .getElementById(`click-card-${item.id}`)
            .addEventListener("click", listener);
    }
    
    render(data, listener) {
        const html = this.getHTML(data)
        this.parent.insertAdjacentHTML('beforeend', html)
        this.addListeners(data, listener)
    }
}