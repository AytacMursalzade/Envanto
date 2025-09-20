class navBar {
  constructor(title7) {
    this.title7 = title7;
  }
  showNav() {
    return `<li><a target="_blank" href="#">${this.title7}</a></li>`;
  }
}
const navbars = [
  new navBar("Qadın"),
  new navBar("Kişi"),
  new navBar("Ana & Uşaq"),
  new navBar("Ev & Yaşayış"),
  new navBar("Supermarket"),
  new navBar("Kosmetika"),
  new navBar("Ayaqqabı & Çanta"),
  new navBar("Elektronika"),
  new navBar("Çok Satanlar"),
  new navBar("Flaş Ürünlər"),
];

document.getElementById("navbr").innerHTML = navbars
  .map((navbar) => navbar.showNav())
  .join("");
//-------------------------------dropdown

class dropMenu {
  constructor(title8) {
    this.title8 = title8;
  }
  showDrop() {
    return `<li><a target="_blank" href="#">${this.title8}</a></li>`;
  }
}

const drops = [
  new dropMenu("Qadın"),
  new dropMenu("Kişi"),
  new dropMenu("Ana & Uşaq"),
  new dropMenu("Ev & Yaşayış"),
  new dropMenu("Supermarket"),
  new dropMenu("Kosmetika"),
  new dropMenu("Ayaqqabı & Çanta"),
  new dropMenu("Elektronika"),
  new dropMenu("Çok Satanlar"),
  new dropMenu("Flaş Ürünlər"),
];

document.getElementById("dropItems").innerHTML = drops
  .map((drop) => drop.showDrop())
  .join("");

