# prime-checker

Módulo npm que verifica se um número é primo. Primeiro projeto de certificação da trilha de Desenvolvimento Back-End e APIs.

## Instalação

```bash
npm install
```

## Uso

```js
const { isPrime } = require('prime-checker');

console.log(isPrime(7));   // true
console.log(isPrime(8));   // false
console.log(isPrime(1));   // false
console.log(isPrime(-3));  // false
```

## API

### `isPrime(num)`

Recebe um número e devolve `true` se ele for primo, `false` caso contrário.

Um número primo é um inteiro maior que 1 que não possui divisores além de 1 e dele próprio.

| Entrada | Retorno | Por quê |
|---|---|---|
| `2` | `true` | menor primo, único par primo |
| `7` | `true` | primo |
| `1` | `false` | não é maior que 1 |
| `0` | `false` | não é maior que 1 |
| `9` | `false` | divisível por 3 |
| `-7` | `false` | negativo |
| `4.5` | `false` | não é inteiro |
| `"7"` | `false` | string, não número |

## Como funciona

1. Descarta tudo que não seja inteiro maior que 1 (`Number.isInteger` cobre `NaN`, `Infinity` e strings numéricas).
2. Trata o `2` separadamente, porque é o único primo par.
3. Descarta os demais pares.
4. Testa apenas divisores ímpares, de 3 até a raiz quadrada do número. Se `num = a × b`, pelo menos um dos fatores é menor ou igual à raiz — então não é preciso testar além disso.
5. Se nenhum divisor foi encontrado, o número é primo.

Para 7.919 (primo), isso resolve em 44 divisões em vez de 7.918.

## Testes

```bash
npm test
```

## Licença

MIT
