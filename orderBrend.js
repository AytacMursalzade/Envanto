class simpleList {
  constructor(title4) {
    this.title4 = title4;
  }

  showSimple() {
    return `<li class="listBtm">
      <div>${this.title4}  |</div>
    </li>`;
  }
}

const SimpLes = [
  new simpleList("Spor Ayakkabi"),
  new simpleList("Osho"),
  new simpleList("Mango"),
  new simpleList("H&M"),
  new simpleList("Stradivarius"),
  new simpleList("La Roche Posay"),
  new simpleList("Tommy Hilfiger"),
  new simpleList("Puma"),
  new simpleList("Victoria`s Secret"),
  new simpleList("adL"),
  new simpleList("Adidas"),
  new simpleList("Fissler"),
  new simpleList("Dilvin"),
  new simpleList("Defacto"),
  new simpleList("LcWaikiki"),
  new simpleList("Cerave"),
  new simpleList("L`Oreal Paris"),
  new simpleList("Colins"),
  new simpleList("Mavi"),
  new simpleList("Zara"),
  new simpleList("Bershka"),
  new simpleList("Beymen"),
  new simpleList("Addax"),
  new simpleList("Prada"),
  new simpleList("Solante"),
  new simpleList("Vans"),
  new simpleList("So Chic"),
  new simpleList("Mudo"),
  new simpleList("Nivea"),
];

document.getElementById("simpleListbtm").innerHTML = SimpLes.map((simple) =>
  simple.showSimple()
).join("");