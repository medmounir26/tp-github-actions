const { describe, it } = require("node:test");
const assert = require("node:assert");

const { add, multiply } = require("../src/math");

describe("Fonctions mathématiques", () => {

  it("additionne deux nombres positifs", () => {
    assert.strictEqual(add(2, 3), 5);
  });

  it("multiplie deux nombres", () => {
    assert.strictEqual(multiply(4, 5), 20);
  });

  it("lève une erreur si un argument n'est pas un nombre", () => {
    assert.throws(() => add("2", 3), TypeError);
  });

});