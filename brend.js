
class brendList {
  constructor(title3) {
    this.title3 = title3;
  }

  showBrend() {
    return `<li class="BList">
                <div>${this.title3}</div>
            </li>`;
  }
}

const Brends = [
  new brendList("iPhone 11 Pro MAX"),
  new brendList("DP Parfum"),
  new brendList("Adidas Gri Kadin Terlik"),
  new brendList("Bioderma Gunes Kremi"),
  new brendList("Clinex Cilt Bakim"),
  new brendList("iPhone 7 "),
  new brendList("Garnier Deodorant"),
  new brendList("L'oreal sac Boyasi"),
  new brendList("Kil Maskesi"),
  new brendList("Kagit Maske"),
  new brendList("Kore Cilt Bakim "),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
  new brendList("Zara Parfum"),
];

document.getElementById("brList").innerHTML = Brends.map((brend) =>
  brend.showBrend()
).join("");



