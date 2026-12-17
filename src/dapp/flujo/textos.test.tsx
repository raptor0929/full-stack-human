import { beforeEach, describe, expect, it } from "vitest";
import { MODULE, openApp, seedAccount, session } from "./preparar";
import { saveBooking } from "../bookings";

describe("Transversal", () => {
  beforeEach(seedAccount);

  const sinCripto = (_name: string, hash: string) => {
    saveBooking(session(1));
    openApp(hash);
    expect(document.body).not.toHaveTextContent(
      /USDC|wallet|escrow|blockchain|testnet|stellar|\bgas\b|1 a 1/i,
    );
  };

  it.each([
    ["módulos", "#/modulos"],
    ["detalle del módulo", `#/modulo/${MODULE.id}`],
  ])("CP-P-01: sin palabras de cripto ni «1 a 1» en %s", sinCripto);

  it.fails.each([
    ["panel", "#/"],
    ["sesión", "#/sesion/CSESION1"],
    ["perfil", "#/perfil"],
  ])("CP-P-01: sin palabras de cripto ni «1 a 1» en %s", sinCripto);
});
