const prompt = require("prompt-sync")();

function pediroNota(mensagem) {
    let valor = Number(prompt(mensagem));
    while (isNaN(valor) ||valor < 0 || valor >10) {
    console.log("Erro! Digite um número válido.");
    valor = Number(prompt(mensagem))    
    } return valor }   

    while (true) {
    let a = pediroNota("Digite nota A: ");
 
    let b = pediroNota("Digite nota B: ");

    let c = pediroNota("Digite nota C: ");

    let d = pediroNota("Digite nota D: ");

    let media = (a+b+c+d)/4;
    let resultado;
    if (media <3) {
        resultado = "burro";
    } else if (media <5) {
        resultado = "reprovado";
    } else if (media <6) {
        resultado = "recuperação";
    }else { 
        resultado = "aprovado";
    }
    
    console.log(`sua média é: ${media.toFixed(2)} , ${resultado}`);
    let opcao = prompt("Deseja verificar novamente? (s/n)");
    if (opcao.toLowerCase() === "n") {
        console.log("Programa encerrado.")
        break}

}
