var idade = parseInt(prompt("Digite sua idade:"));

if (idade < 16) {
    alert("Você não pode votar.");
} else if ((idade >= 18 && idade <= 70)) {
    alert("Voto obrigatório.");
} else {
    alert("Voto facultativo.");
}