let produtosEmEstoque = ["Camisa", "Calça", "Tênis", "Meia", "Boné"];
let produtoBuscado1 = "Tênis";
let produtoBuscado2 = "Óculos";
let produtoEncontrado = false; // Flag para controlar se encontrou

console.log("\n--- Exercício 10: Verificando Disponibilidade ---");

// Busca 1
produtoEncontrado = false; // Resetar a flag para a nova busca
for (let i = 0; i < produtosEmEstoque.length; i++) {
  if (produtosEmEstoque[i] === produtoBuscado1) {
    produtoEncontrado = true;
    break; // Sai do loop assim que encontrar para otimizar
  }
}
if (produtoEncontrado) {
  console.log(`O produto "${produtoBuscado1}" está Disponível.`);
} else {
  console.log(`O produto "${produtoBuscado1}" está Indisponível.`);
}

// Busca 2
produtoEncontrado = false; // Resetar a flag
for (let i = 0; i < produtosEmEstoque.length; i++) {
  if (produtosEmEstoque[i] === produtoBuscado2) {
    produtoEncontrado = true;
    break;
  }
}
if (produtoEncontrado) {
  console.log(`O produto "${produtoBuscado2}" está Disponível.`);
} else {
  console.log(`O produto "${produtoBuscado2}" está Indisponível.`);
}

// Uma forma mais simples usando .includes() (introduzido em ES6/ES2015)
// console.log(`O produto "${produtoBuscado1}" está ${produtosEmEstoque.includes(produtoBuscado1) ? "Disponível" : "Indisponível"}.`);
// console.log(`O produto "${produtoBuscado2}" está ${produtosEmEstoque.includes(produtoBuscado2) ? "Disponível" : "Indisponível"}.`);