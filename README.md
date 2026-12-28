# prime-checker

Um módulo npm simples que verifica se um número é primo.

[![npm version](https://img.shields.io/npm/v/@gabrielsoares-dev/prime-checker)](https://www.npmjs.com/package/@gabrielsoares-dev/prime-checker)
![license](https://img.shields.io/npm/l/@gabrielsoares-dev/prime-checker)

---

## Instalação

```bash
npm install @gabrielsoares-dev/prime-checker
```

## Uso

```js
const { isPrime } = require('@gabrielsoares-dev/prime-checker');

isPrime(7);   // true
isPrime(10);  // false
isPrime(2);   // true
```

### `isPrime(num)`

Verifica se um número é primo.

Um número primo é um inteiro maior que 1 que não tem divisores além de 1 e dele próprio (ex.: 2, 3, 5, 7, 11).

**Parâmetro**

| Nome | Tipo | Descrição |
|---|---|---|
| `num` | `number` | O número a ser verificado |

**Retorno:** `boolean` — `true` se for primo, `false` caso contrário.

**Comportamento em entradas inválidas**

Valores que não são inteiros — `NaN`, `Infinity`, `null`, strings numéricas como `"7"` — retornam `false` em vez de lançar erro.

```js
isPrime(1);        // false — 1 não é primo
isPrime(0);        // false
isPrime(-7);       // false — negativos não são primos
isPrime(3.5);      // false — não é inteiro
isPrime('7');      // false — string, não número
isPrime(NaN);      // false
isPrime(Infinity); // false
```

---

## Como funciona

O algoritmo testa divisores ímpares apenas até a raiz quadrada do número: se `num = a × b`, então um dos dois fatores é menor ou igual à raiz de `num`. Isso reduz bastante o número de operações em relação a testar todos os divisores.

O código também trata os casos triviais antes do laço — números menores ou iguais a 1, o 2 (único primo par) e os demais pares — de forma que o laço só percorra divisores ímpares.

---

## Testes

```bash
npm test
```

Os testes rodam com o módulo `assert` do Node, sem dependências externas. O arquivo `test.js` cobre casos primos, compostos, negativos, não inteiros e valores inválidos.

---

## Requisitos

- Node.js — sem dependências de runtime

---

## Licença

[MIT](LICENSE)

## Autor

Gabriel Soares Parrião
🔗 [GitHub](https://github.com/Gabriel-Soares-code)
📦 [npm](https://www.npmjs.com/~gabrielsoares-dev)
