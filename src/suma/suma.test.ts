import { describe, it, expect } from "@jest/globals";
import { suma } from "./suma";

describe("suma", () => {
  it("debería sumar dos números positivos", () => {
    expect(suma(2, 3)).toBe(5);
  });

  it("debería sumar números negativos", () => {
    expect(suma(-2, -3)).toBe(-5);
  });

  it("debería manejar ceros", () => {
    expect(suma(0, 5)).toBe(5);
    expect(suma(5, 0)).toBe(5);
    expect(suma(0, 0)).toBe(0);
  });

  it("debería sumar números decimales", () => {
    expect(suma(2.5, 3.7)).toBeCloseTo(6.2);
  });
});
