let nome = "Jett"
let qtdXp = 1
let nivel = ""

if(qtdXp < 0){

    console.log("O xp nao pode ser negativo")
    
}else{    

    switch(true){

    case (qtdXp < 1000):
        nivel = "ferro"
        break;
    case (qtdXp < 2000):
         nivel = "Bronze"
        break;
    case (qtdXp < 5000):
         nivel = "Prata"
        break;
    case (qtdXp < 7000):
         nivel = "Ouro"
        break;
    case (qtdXp < 8000):
         nivel = "Platina"
        break;
    case (qtdXp < 9000):
         nivel = "Ascendente"
        break;
    case (qtdXp < 10000):
         nivel = "Imortal"
        break;
    case (qtdXp > 10000):
         nivel = "Radiante"
        break;
    default:
        nivel = "Sem rank para o heroi"
    }
console.log("O heroi de nome " + nome + " Esta no nivel " + nivel)
}
