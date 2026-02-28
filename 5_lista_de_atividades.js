let prompt = require("prompt-sync")()

// Peixes

function atividade_peixes() {

    let peso_peixes = parseInt(prompt("Informe o peso total dos peixes: "))
    let multa = (peso_peixes - 50) * 4.25

    if (peso_peixes > 50) {
        console.log("A pesagem excedeu o limite! valor da multa é = R$ " + multa)
    } else {
        console.log("A pesagem está dentro do limite!")
    }

}

// Salário

function atividade_salario() {
    let salario = parseFloat(prompt("Digite o valor do seu salário: R$ "))

    let aumento_15 = (salario * 0.15) + salario
    let aumento_10 = (salario * 0.10) + salario
    let aumento_5 = (salario * 0.05) + salario

    if (salario < 1.500) {
        console.log("O reajuste do seu salário é de 15%! Novo valor é R$ " + aumento_15)
    }
    if (salario >= 1.500) {
        if (salario <= 2.350) {
            console.log("O reajuste do seu salário é de 10%! Novo valor é R$ " + aumento_10)
        }
        if (salario > 2.350) {
            console.log("O reajuste do seu salário é de 5%! Novo valor é R$ " + aumento_5)
        }
    }

}



// Futebol

function atividade_futebol() {
    let time_1 = parseInt(prompt("Digite os gols do time 1: "))
    let time_2 = parseInt(prompt("Digite os gols do time 2: "))

    // Jeito 1 de fazer com vários IFs

    if (time_1 > time_2) {
        console.log("O time 1 Venceu!")
    }

    if (time_2 > time_1) {
        console.log("O time 2 Venceu!")
    }


    if (time_2 == time_1) {
        console.log("EMPATE!")
    }
}

// Jeito 2 emendando o if no else CUIDADO !
/*
if(time_1> time_2){
    console.log("O time 1 venceu!")

}else if(time_2 > time_1){
    console.log("O time 2 venceu!")
}
else{
    console.log("Empate")
}
    }
*/

// Pagamento    

function atividade_forma_pagamento() {
    let produto = parseFloat(prompt("Digite o valor do produto desejado: R$ "))
    let forma_de_pagamento = prompt("Digite a forma de pagamento: ")

    let a_vista = produto - (produto * 0.15)
    let dinheiro = produto - (produto * 0.15)
    let pix = produto - (produto * 0.15)
    let credito_vista = produto - (produto * 0.10)
    let cartao_2x = produto
    let cartao_3x = produto + (produto * 0.10)

    if (forma_de_pagamento == "a vista") {
        console.log("O valor total a ser pago é: R$ " + a_vista)
    }

    if (forma_de_pagamento == "dinheiro") {
        console.log("O valor total a ser pago é: R$ " + dinheiro)
    }

    if (forma_de_pagamento == "a pix") {
        console.log("O valor total a ser pago é: R$ " + pix)
    }

    if (forma_de_pagamento == "credito a vista") {
        console.log("O valor total a ser pago é: R$ " + credito_vista)
    }
    if (forma_de_pagamento == "cartao 2x") {
        console.log("O valor total a ser pago é: R$ " + cartao_2x)
    }
    if (forma_de_pagamento == "cartao 3x") {
        console.log("O valor total a ser pago é: R$ " + cartao_3x)
    }
}


// Investigação Criminal

atividade_investigacao()
function atividade_investigacao() {

    let telefone = prompt("Telefonou para a vítima? ")
    let local = prompt("Esteve no local do crime? ")
    let proximidade = prompt("Mora perto da vítima? ")
    let divida = prompt("Deve para a vítima? ")
    let trabalho = prompt("Já trabalhou a vítima? ")

    let total = 0

    if(telefone == "sim") {
        total ++
    }
    if(local == "sim") {
        total ++
    }
    if(proximidade == "sim") {
        total ++
    }
    if(divida == "sim") {
        total ++
    }
    if(trabalho == "sim") {
        total ++
    }

    if(total == 1){
        console.log("Inocente")
    }

    if(total == 2){
        console.log("Suspeita")
    }
     
    if(total == 3 || total == 4){   
         console.log("Cúmplice")
        } else if ( total == 5 ){ 
    
        console.log("Assassino")
    }
}