var n1 = parseFloat(prompt("Digite a primeira nota:"));

var n2 = parseFloat(prompt("Digite a segunda nota:"));

var n3 = parseFloat(prompt("Digite a terceira nota:"));

var media = (n1 + n2 + n3) / 3;

if (media >= 7) {
    alert("Aprovado! Média: " + media.toFixed(2));
} else {
    alert("Reprovado! Média: " + media.toFixed(2));
}