function atividadeCadastro() {
    alert("Atividade Cadastro:\n1. Crie um cadastro fictício de cliente.\n2. Crie um cadastro fictício de fornecedor.\nDica: Use uma mini planilha ou tabela para organizar.");
}

function atividadeFerias() {
    let salario = prompt("Digite o salário do funcionário:");
    if (salario && !isNaN(salario)) {
        let umTerco = salario / 3;
        let total = parseFloat(salario) + umTerco;
        alert(`Valor de 1/3 das férias: R$ ${umTerco.toFixed(2)}\nTotal a receber: R$ ${total.toFixed(2)}`);
    } else {
        alert("Por favor, digite um valor válido.");
    }
}

function atividadeFGTS() {
    let salario = prompt("Digite o salário bruto:");
    if (salario && !isNaN(salario)) {
        let fgtsMensal = salario * 0.08;
        let saldo = prompt("Digite o saldo acumulado do FGTS:");
        let multa = saldo * 0.40;
        let total = parseFloat(saldo) + multa;
        alert(`FGTS mensal: R$ ${fgtsMensal.toFixed(2)}\nMulta de 40%: R$ ${multa.toFixed(2)}\nTotal a receber: R$ ${total.toFixed(2)}`);
    } else {
        alert("Por favor, digite um valor válido.");
    }
}
