let nota1 = Number(Prompt("Digite a nota do juiz 1:"));
let nota2 = Number(Prompt("Digite a nota do juiz 2:"));
let nota3 = Number(Prompt("Digite a nota do juiz 3:"));

// calcular media 
let media = (nota1 + nota2 + nota3) /3;

console.log("media do lutador: " + media)

if (media> = 7) {
    console.log(Vitoria no torneio de Kung FU!");

        else if (media >= 5 && media <7) {
            console.log("luta equilibrada - decisão dos juizes.");
        }

        else { 
            console.log("Derrota - PRECISA TREINAR MAIS KUNG FU.");
        }
}
