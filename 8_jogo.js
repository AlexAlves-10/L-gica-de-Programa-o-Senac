let prompt = require("prompt-sync")()

let resposta = Math.floor(Math.random() * 1000 + 1) 
let tentativas = 0
let maximo = 3

 // console.log("A resposta é: "+resposta)  // Debug, para saber a resposta e ver se o programa funciona corretamente

while(tentativas < maximo){
    let numero = parseInt(prompt("Digite um número: "))

    if(numero == resposta){
        console.log("Acertou o número")
        break
    }else{
        console.log("Você errou!")
        tentativas++
        if(numero > resposta){
            console.log("O número é MENOR")
        }else{
            console.log("O número é MAIOR")
        }

    }


}

console.log(" ---- FIM DE JOGO ---- ")

