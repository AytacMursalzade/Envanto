document.addEventListener("DOMContentLoaded", () => {
class shopList {
  constructor(list) {
    this.list = list;
  }

  showShop() {
    return `
    <li>${this.list}</li>`;
  }
}

const Lists = [
  new shopList("Penti"),
  new shopList("Mango"),
  new shopList("Stradivarius"),
  new shopList("Bershka"),
  new shopList("LcWaikiki"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("English Home"),
  new shopList("Columbia"),
  new shopList("Apple"),
  new shopList("Penti"),
  new shopList("Penti"),
  new shopList("Penti"),
];

const itemsPerColumn = 15;
const columnCount = 6;
const container = document.getElementById("pageBtm");

if (container) {
  for (let col = 0; col < columnCount; col++) {
    const columnDiv = document.createElement("div");
    columnDiv.className = "column";

    for (let row = 0; row < itemsPerColumn; row++) {
      const index = col * itemsPerColumn + row;
      if (Lists[index]) {
        const itemDiv = document.createElement("div");
        itemDiv.className = "shop-item";
        itemDiv.textContent = Lists[index].list;
        columnDiv.appendChild(itemDiv);
      }
    }

    container.appendChild(columnDiv);
  }
}

class Topic {
  constructor(title5) {
    this.title5 = title5;
  }
  showTopic() {
    return `<h1>${this.title5}</h1>`;
  }
}

const myTopic = new Topic("Popüler Marka ve Mağazalar");
const topicEl = document.getElementById("topic");
if (topicEl) topicEl.innerHTML = myTopic.showTopic();

class Topic2 {
  constructor(title6) {
    this.title6 = title6;
  }

  showTopic2() {
    return `<h1>${this.title6}</h1>`;
  }
}

const myTopic2 = new Topic2("Popüler Sayfalar");
const topic2El = document.getElementById("topic2");
if (topic2El) topic2El.innerHTML = myTopic2.showTopic2();

// -------------------------Footer-------------------

const mySert = {
  "Güvənlik Sertifikası": [
    "./images/security.png",
    "./images/Tr_go.png",
    "./images/pci.png",
    "./images/iso.png",
  ],
  "Güvənli alışveriş": [
    "./images/masterclass.png",
    "./images/visa.png",
    "./images/express.png",
  ],
  "Mobil uygulamalar": [
    { src: "./images/appstore.png", style: "width:120px; padding-top:20px" },
    { src: "./images/gallery.png", style: "width:120px; padding-top:20px" },
    { src: "./images/play.png", style: "width:120px; padding-top:20px" },
  ],
};

const securityDiv = document.getElementById("security");
if (securityDiv) {
  const html = Object.entries(mySert)
    .map(([title, imag]) => {
      return `
      <div class="col-4">
        <h2 class="sertfica">${title}</h2>
        <ul class="footImg">
          ${imag
            .map((img) => {
              if (typeof img === "string") {
                return `<li><a href="/" target="_blank"><img src="${img}" alt="${title}"></a></li>`;
              } else {
                return `<li><a href="/" target="_blank"><img src="${img.src}" style="${img.style}" alt="${title}"></a></li>`;
              }
            })
            .join("")}
        </ul>
      </div>
      `;
    })
    .join("");
  securityDiv.innerHTML = html;
}
});
