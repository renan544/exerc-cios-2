var salarioMinimo = parseFloat(prompt("Digite o valor do salário mínimo:"));

var salario = parseFloat(prompt("Digite o salário do funcionário:"));

var qtd = salario / salarioMinimo;

alert("O funcionário recebe " + qtd.toFixed(2) + " salários mínimos.");