let prompt = require("prompt-sync")()

// &&  e
// windows + ponto = coloca emoji
//  ||   ou

// Number é igual a parseint ou parsefloat
// let numero = Number(prompt("Digite um nímero: "))

let usuario_padrao = "conrado"
let senha_padrao = "123"

let resposta = prompt("Digite 1 para cadastrar ou 2 para logar: ")
if(resposta ==1){
    let usuario_padrao = prompt("Crie um novo usuário: ")
    let senha_padrao = prompt("Escolha uma senha: ")
    console.log("Cadastro realizado com sucesso!\n------------\n")
}

let usuario = prompt("Digite o usuário: ")
let senha = prompt("Digite a senha: ")

if(usuario == usuario_padrao && senha == senha_padrao){
    console.log("🆗 Usuário autenticado com sucesso")
}else{
    console.log("❌ Usuário ou senha incorretos...")
}


