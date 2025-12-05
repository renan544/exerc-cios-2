var codigo = parseInt(prompt("Digite o código do produto (1 a 3):"));

var qtd = parseInt(prompt("Digite a quantidade comprada:"));

var preco;

if (codigo === 1) preco = 10;
else if (codigo === 2) preco = 20;
else if (codigo === 3) preco = 30;
else preco = 0;

if (preco > 0) {
    alert("Valor total: R$ " + (preco * qtd).toFixed(2));
} else {
    alert("Código inválido.");
}