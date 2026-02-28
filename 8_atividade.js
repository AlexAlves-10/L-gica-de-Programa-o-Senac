
// let contador = 10

// while(contador > 0){
//     contador--
//     console.log("Lançando em: "+contador)
//     if(contador == 0){
//         console.log("Lançamento!")
//     }
// }



let tanque = 100


while(tanque >= 0){
    tanque -= 3
    console.log("Quantidade restate de água: "+tanque)

    if(tanque == 1){
        tanque --
        console.log("Quantidade restate de água: "+tanque)
        break
    }

}
