let votos = [1, 2, 1, 3, 2, 1, 1, 4, 2, 3, 1];

let votosCandidato1 = 0;
let votosCandidato2 = 0;

console.log("\n--- Exercício 5: Contagem de Votos ---");
for (let i = 0; i < votos.length; i++) {
  if (votos[i] === 1) {
    votosCandidato1++;
  } else if (votos[i] === 2) {
    votosCandidato2++;
  }
}

console.log(`Total de votos para o Candidato 1: ${votosCandidato1}`);
console.log(`Total de votos para o Candidato 2: ${votosCandidato2}`);
