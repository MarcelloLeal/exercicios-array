let medicoes = [15.3, 18.1, 12.0, 20.5, 17.8, 19.0, 16.5];
let maiorMedicao = medicoes[0]; // Assume o primeiro como o maior inicialmente

console.log("\n--- Exercício 8: Maior Valor em Amostra ---");
for (let i = 1; i < medicoes.length; i++) {
  if (medicoes[i] > maiorMedicao) {
    maiorMedicao = medicoes[i];
  }
}
console.log("Medições:", medicoes);
console.log("A maior medição encontrada é:", maiorMedicao);
