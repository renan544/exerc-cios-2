var salario = parseFloat(prompt("Digite o salário do funcionário:"));

var bonus = salario > 2000 ? salario * 0.10 : salario * 0.05;

alert("O valor do bônus é: R$ " + bonus.toFixed(2));