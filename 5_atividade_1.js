let prompt = require("prompt-sync")()

// ETAPA 1

console.log("Boas vindas ao GoTravel!\n")

let primeiro_nome = prompt("Por gentileza, digite seu primeiro nome: ")
let segundo_nome = prompt("Agora digite seu segundo nome: ")


console.log("Olá Sr(a)" +primeiro_nome+" "+segundo_nome+ " Vamos continuar seu cadastro...")

let endereco = prompt("Digite seu endereço: ")
let bairro = prompt("Digite seu bairro: ")
let cidade = prompt("Digite sua cidade: ")
let estado = prompt("Digite seu estado: ")

console.log("Olá Sr(a)" + segundo_nome+ " mora na cidade "+cidade+ " - "+estado+ ", no endereço "+endereco+ ", no bairro "+bairro)

let viagens_passado = parseInt(prompt("Quantas viagens você fez no ano passado? ") )
let viagens_atual = parseInt(prompt("Quantas viagens você planejou fazer este ano? ") )

let total_viagens = viagens_passado + viagens_atual
let objetivo_viagens = 10 - (viagens_passado + viagens_atual)
let media_viagens = (viagens_passado + viagens_atual) / 2
let intervalo_viagens = 12 / viagens_atual

console.log("Você já fez um total de viagens de: "+total_viagens)
console.log("Para completar as 10 viagens que planejou faltam : "+objetivo_viagens)
console.log("A média de viagens é : "+media_viagens)
console.log("O intervalo entre as viagens é : "+intervalo_viagens)

console.log(" Obrigado "+primeiro_nome+" "+segundo_nome+", Seu cadastro foi realizado com sucesso!")


// ETAPA 2

let desconto = prompt("Digite seu cupom de desconto: ")

if(desconto == "Conradito10"){
    console.log("Parabéns, você recebeu 10% de desconto na sua próxima viagem")
    }else {
    console.log("Esse cupom não existe")
}

let email = prompt("Você gostaria de receber promoções no seu email? ")
if (email == "Sim"){
    console.log("Obrigado "+primeiro_nome+" por se registrar, você receberá novos e-mails em breve. ")
}else{
    console.log("Ok, você não receberá e-mails de promoções. ")
}

console.log("Obrigado, e volte sempre!")