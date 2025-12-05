var nome = prompt("Digite o nome do aluno:");

var nota = parseFloat(prompt("Digite a nota:"));

if (nota >= 7) {
    alert(nome + " está aprovado!");
} else {
    alert(nome + " está em recuperação.");
}