let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let numerosPares = [];

console.log("\n--- Exercício 6: Filtrando Números Pares ---");
for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    numerosPares.push(numeros[i]);
  }
}
console.log("Array original:", numeros);
console.log("Números pares:", numerosPares);
