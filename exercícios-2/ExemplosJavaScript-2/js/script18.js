var nome = prompt("Digite seu nome:");

var turno = prompt("Digite seu turno (M - Matutino / V - Vespertino):").toUpperCase();

if (turno === "M") {
    alert("Bom dia, " + nome + "!");
} else if (turno === "V") {
    alert("Boa tarde, " + nome + "!");
} else {
    alert("Turno inválido.");
}