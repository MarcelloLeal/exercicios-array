let temperaturasSemanais = [28, 30, 27, 29, 31, 26, 28];

console.log("\n--- Exercício 2: Temperaturas Diárias ---");
for (let i = 0; i < temperaturasSemanais.length; i++) {
  console.log(`Dia ${i + 1}: ${temperaturasSemanais[i]}°C`);
}
// Ou usando forEach:
// temperaturasSemanais.forEach((temp, index) => {
//   console.log(`Dia ${index + 1}: ${temp}°C`);
