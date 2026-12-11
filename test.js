/**
 * Testes do módulo isPrime.
 * Rode com: npm test   (ou: node test.js)
 */

const { isPrime } = require('./index.js');

const casos = [
  // [número, resultado esperado, motivo]
  [2, true, 'menor primo, único par primo'],
  [3, true, 'primo'],
  [5, true, 'primo'],
  [7, true, 'primo'],
  [11, true, 'primo'],
  [13, true, 'primo'],
  [97, true, 'primo grande'],
  [7919, true, 'primo grande'],
  [0, false, 'não é maior que 1'],
  [1, false, 'não é maior que 1'],
  [4, false, 'par'],
  [9, false, 'quadrado de 3'],
  [15, false, 'divisível por 3 e 5'],
  [21, false, 'divisível por 3 e 7'],
  [25, false, 'quadrado de 5'],
  [100, false, 'par'],
  [-7, false, 'negativo'],
  [4.5, false, 'não é inteiro'],
  [NaN, false, 'não é número'],
  ['7', false, 'string, não número']
];

let passou = 0;
const falhas = [];

for (const [entrada, esperado, motivo] of casos) {
  const obtido = isPrime(entrada);
  const ok = obtido === esperado;
  if (ok) {
    passou++;
    console.log(`PASSOU  isPrime(${JSON.stringify(entrada)}) === ${esperado}  (${motivo})`);
  } else {
    falhas.push(entrada);
    console.log(`FALHOU  isPrime(${JSON.stringify(entrada)}) deu ${obtido}, esperado ${esperado}  (${motivo})`);
  }
}

console.log(`\n${passou}/${casos.length} testes passaram.`);
if (falhas.length) {
  console.log('Entradas que falharam:', falhas);
  process.exit(1);
}
