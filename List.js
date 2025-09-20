class Product2 {
  constructor(title1, context1, images1, bgColor) {
    this.title1 = title1;
    this.context1 = context1;
    this.images1 = images1;
    this.bgColor = bgColor;
  }

  showGoods() {
    return `<li class="intoLi" style="background-color: ${this.bgColor};">
                  <div class="smallPro">                    
                          <h3>${this.title1}</h3>
                          <p>${this.context1}</p>                    
                  </div>
                  <div><img class="brend" src="${this.images1}" alt="goods" /></div>
            </li>`;
  }
}

const Goods = [
  new Product2(
    "Up to 50% <br/>  off",
    "latest fashion <br/> shopping",
    "./images/defacto.jpg",
    "#C59392"
  ),
  new Product2(
    "Up to 20% <br/>  off",
    "latest fashion <br/> shopping",
    "./images/baby.jpg",
    "#92AED6"
  ),
  new Product2(
    "Up to 70% <br/> off",
    "latest fashion <br/> shopping",
    "./images/mayo.jpg",
    "#B49785"
  ),
  new Product2(
    "Up to 70% <br/> off",
    "latest fashion <br/> shopping",
    "./images/pijama.jpg",
    "#D47D76"
  ),
  new Product2(
    "Up to 15% <br/> off",
    "latest fashion <br/> shopping",
    "./images/polo.jpg",
    "#181E2E"
  ),
  new Product2(
    "Up to 50% <br/> off",
    "latest fashion <br/> shopping",
    "./images/baby.jpg",
    "#CAF0FF"
  ),
  new Product2(
    "Up to 50% <br/> off",
    "latest fashion <br/> shopping",
    "./images/defacto.jpg",
    "#F18B0D"
  ),
  new Product2(
    "Up to 75% <br/> off",
    "latest fashion <br/> shopping",
    "./images/pijama.jpg",
    "#136476"
  ),
  new Product2(
    "Up to 50% <br/> off",
    "latest fashion <br/> shopping",
    "./images/mayo.jpg",
    "#503C4A"
  ),
  new Product2(
    "Up to 35% <br/> off",
    "latest fashion <br/> shopping",
    "./images/lovely.jpg",
    "#7A7A7A"
  ),
  new Product2(
    "Up to 66% <br/> off",
    "latest fashion <br/> shopping",
    "./images/polo.jpg",
    "#A40D2C"
  ),
  new Product2(
    "Up to 70% <br/> off",
    "latest fashion <br/> shopping",
    "./images/mayo.jpg",
    "#B49785"
  ),
  new Product2(
    "Up to 70% <br/> off",
    "latest fashion <br/> shopping",
    "./images/pijama.jpg",
    "#D47D76"
  ),
  new Product2(
    "Up to 48% <br/> off",
    "latest fashion <br/> shopping",
    "./images/lovely.jpg",
    "#BCC08F"
  ),
  new Product2(
    "Up to 10% <br/> off",
    "latest fashion <br/> shopping",
    "./images/baby.jpg",
    "#E3B941"
  ),
];

document.getElementById("allList").innerHTML = Goods.map((good) =>
  good.showGoods()
).join("");