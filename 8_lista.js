// Listas / Vetor / Array
// Listas usam colchetes

let nomes = [ "Pedro", "Luan", "Luiz", "Esabele" ]

// Listar um índice da lista
console.log("O primeiro nome é: "+nomes[0] + " E o último nome é: " + nomes[3])


nomes[3] = "Isabele" // Alterar um índice da lista
nomes[2] = null // Limpar um item da lista (não remove)
console.log("O último nome agora é: "+nomes[3]+ " E o terceiro é: "+nomes[2]) 


// Adicionar um item novo na lista (Sempre entra por último)
nomes.push("Leonardo")
console.log("Lista final: "+nomes)

