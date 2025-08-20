let livros = ["O Senhor dos Anéis", "1984", "Dom Quixote", "Orgulho e Preconceito"];

console.log("\n--- Exercício 4: Inventário de Livros ---");
console.log("Livros originais:", livros);

// Adicionar um novo livro ao final
livros.push("A Revolução dos Bichos");
console.log("Após adicionar 'A Revolução dos Bichos':", livros);

// Remover o segundo livro (índice 1)
livros.splice(1, 1); // Remove 1 item a partir do índice 1 ("1984")
console.log("Após remover o segundo livro:", livros);

// Encontrar a posição (índice) de um livro específico
let livroBuscado = "Dom Quixote";
let indiceLivro = livros.indexOf(livroBuscado);
if (indiceLivro !== -1) {
  console.log(`"${livroBuscado}" está na posição (índice) ${indiceLivro}.`);
} else {
  console.log(`"${livroBuscado}" não encontrado.`);
}

console.log("Array final de livros:", livros);
