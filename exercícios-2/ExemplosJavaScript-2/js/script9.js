var mes = prompt("Digite o nome de um mês:").toLowerCase();

var dias;

if (["janeiro", "março", "maio", "julho", "agosto", "outubro", "dezembro"].includes(mes)) {
    dias = 31;
} else if (["abril", "junho", "setembro", "novembro"].includes(mes)) {
    dias = 30;
} else if (mes === "fevereiro") {
    dias = 28;
} else {
    dias = "inválido";
}

if (dias !== "inválido") {
    alert("O mês de " + mes + " tem " + dias + " dias.");
} else {
    alert("Mês inválido.");
}