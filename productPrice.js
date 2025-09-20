class Product {
  constructor(title, oldPrice, newPrice) {
    this.title = title;
    this.oldPrice = oldPrice;
    this.newPrice = newPrice;
  }

  render() {
    return `
      <div class="product-card">
        <h3>${this.title}</h3>
        <div class="price">
          <span class="old-price">₺${this.oldPrice}</span>
          <span class="new-price">₺${this.newPrice}</span>
        </div>
      </div>
    `;
  }
}

const products = [
  new Product("Bulaşık Makinesi Deterjanı", 199, 149),
  new Product("Şampuan", 50, 39),
];

document.getElementById("airplane").innerHTML = products.map(p => p.render()).join("");
/*sehifeni yeniden redakte et ve html add ed*/