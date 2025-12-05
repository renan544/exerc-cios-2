var qtd = parseInt(prompt("Digite o número de maçãs compradas:"));

var preco = qtd < 12 ? 0.5 : 0.4;

var total = qtd * preco;

alert("Valor total: R$ " + total.toFixed(2));