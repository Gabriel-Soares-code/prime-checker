/**
 * Verifica se um número é primo.
 *
 * Um número primo é um inteiro maior que 1 que não tem divisores
 * além de 1 e dele próprio (ex.: 2, 3, 5, 7, 11).
 *
 * @param {number} num - O número a ser verificado.
 * @returns {boolean} true se for primo, false caso contrário.
 */
function isPrime(num) {
  // Só inteiros maiores que 1 podem ser primos.
  // Number.isInteger também elimina NaN, Infinity, null e strings numéricas.
  if (!Number.isInteger(num) || num <= 1) {
    return false;
  }

  // 2 é o único primo par.
  if (num === 2) {
    return true;
  }

  // Qualquer outro par é divisível por 2.
  if (num % 2 === 0) {
    return false;
  }

  // Só precisamos testar divisores ímpares até a raiz quadrada:
  // se num = a * b, um dos dois é <= raiz de num.
  for (let divisor = 3; divisor * divisor <= num; divisor += 2) {
    if (num % divisor === 0) {
      return false;
    }
  }

  return true;
}

module.exports = {
  isPrime
};
