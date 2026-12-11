function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Les arguments doivent être des nombres");
  }

  return a + b;
}

function multiply(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Les arguments doivent être des nombres");
  }

  return a * b;
}

module.exports = { add, multiply };