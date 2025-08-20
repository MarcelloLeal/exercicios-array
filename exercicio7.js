let filaAtendimento = ["Ana", "Bruno", "Carla", "Daniel", "Eva"];

console.log("\n--- Exercício 7: Invertendo a Ordem da Fila ---");
console.log("Fila original:", filaAtendimento);
console.log("Chamando a fila na ordem inversa:");
for (let i = filaAtendimento.length - 1; i >= 0; i--) {
  console.log(`Próximo a ser chamado: ${filaAtendimento[i]}`);
}