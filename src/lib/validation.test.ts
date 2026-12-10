import { describe, expect, it } from "vitest";
import { validateExcuse } from "./validation";

describe("validateExcuse", () => {
  it("accepte une excuse valide", () => {
    const result = validateExcuse({
      texte: "Ça marchait sur ma machine",
      categorie: "PROD",
      auteur: "Pierre",
    });
    expect(result.ok).toBe(true);
  });
});
