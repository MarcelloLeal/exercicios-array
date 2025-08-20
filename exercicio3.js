let minhasTarefas = ["Comprar pão", "Estudar JavaScript", "Ir à academia", "Ligar para o banco", "Passear com o cachorro"];

console.log("\n--- Exercício 3: Gerenciamento de Tarefas ---");
console.log("Tarefas antes:", minhasTarefas);

// Remover a primeira tarefa
minhasTarefas.shift(); // Remove "Comprar pão"

// Remover a última tarefa
minhasTarefas.pop(); // Remove "Passear com o cachorro"

console.log("Tarefas após remoção das concluídas:", minhasTarefas);
