// Revisão de Loops
let prompt = require("prompt-sync")()
let veiculo = false

while(true){
    console.log("Bem-vindo ao Conradito`s Park")
    let resposta = prompt("Digite 1 para estacionar, 2 para retirar ou 3 para sair: ")

    if(resposta == "1"){
        // Estacionar
        veiculo = true
        console.log("Veículo estacionado com sucesso!")
    }else if(resposta == "2"){
        // Retirar
        if(veiculo == true){
            veiculo = false
            console.log("Veículo retirado do estacionamento!")
        }else{
            console.log("Não há veículos estacionados nesse momento...")
        }
    }else if(resposta == "3"){
        // Sair
        console.log("---- Você saiu do sistema ----")
        break
    }else{
        // Errou o comando
        console.log("Resposta inválida...")
    }
        

}









