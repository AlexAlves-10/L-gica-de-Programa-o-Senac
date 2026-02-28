let prompt = require("prompt-sync")()

let saldo = 300
let resposta = prompt("Digite 1 para depositar ou 2 para sacar: ")

 let valor = parseFloat( prompt("Digite o valor: R$  ") )

if(resposta == "1"){
    //saldo = saldo + valor
    if(valor >= 1){
        saldo += valor   
    }else{
        console.log("O valor mínimo para depositar é de: R$ 1,00")
    }

}else{

    if(valor > saldo){
        console.log("Você não tem saldo suficiente")
    }else
    saldo -= valor
}

console.log("Saldo atual R$ "+saldo)





