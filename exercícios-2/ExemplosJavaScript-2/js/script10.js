var a = parseInt(prompt("Digite o primeiro número:"));

var b = parseInt(prompt("Digite o segundo número:"));

var c = parseInt(prompt("Digite o terceiro número:"));

var numeros = [a, b, c];

numeros.sort((x, y) => x - y);
alert("Ordem crescente: " + numeros.join(", "));