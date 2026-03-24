const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o primeiro número: ", (n1) => {
  rl.question("Digite o segundo número: ", (n2) => {
    rl.question("Escolha a operação (+, -, , /): ", (op) => {

      n1 = Number(n1);
      n2 = Number(n2);
      let resultado;

      if (op === '+') resultado = n1 + n2;
      else if (op === '-') resultado = n1 - n2;
      else if (op === '') resultado = n1 * n2;
      else if (op === '/') resultado = n2 !== 0 ? n1 / n2 : "Erro: divisão por zero";
      else resultado = "Operação inválida";

      console.log("Resultado:", resultado);

      rl.close();
    });
  });
});