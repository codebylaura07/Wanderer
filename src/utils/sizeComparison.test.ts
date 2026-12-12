import { describe, expect, it } from "vitest";
import { averageDiameterInMeters, getSizeComparison, SIZE_REFERENCES } from "./sizeComparison";

describe("averageDiameterInMeters", () => {
  it("converte a média dos diâmetros de km para metros", () => {
    expect(averageDiameterInMeters(0.5, 1.5)).toBe(1000);
  });
});

describe("getSizeComparison", () => {
  it("mantém a lista de referências com os tamanhos acordados", () => {
    expect(SIZE_REFERENCES.map((reference) => reference.sizeInMeters)).toEqual([
      12, 30, 38, 105, 330, 396, 828, 8849,
    ]);
  });

  it("compara com a maior referência que não ultrapassa o diâmetro", () => {
    expect(getSizeComparison(759)).toBe("≈ 1.9× Sugarloaf Mountain");
    expect(getSizeComparison(360)).toBe("≈ 1.1× the Eiffel Tower");
    expect(getSizeComparison(8849 * 2.5)).toBe("≈ 2.5× Mount Everest");
    expect(getSizeComparison(200)).toBe("≈ 1.9× a football field");
  });

  it("usa a menor referência quando o objeto é menor que todas", () => {
    expect(getSizeComparison(10)).toBe("≈ 0.8× a school bus");
  });

  it("dispensa o multiplicador quando o tamanho é praticamente o da referência", () => {
    expect(getSizeComparison(340)).toBe("≈ about the size of the Eiffel Tower");
  });

  it("arredonda para inteiro acima de dez vezes a referência", () => {
    expect(getSizeComparison(100000)).toBe("≈ 11× Mount Everest");
  });

  it("não descreve diâmetros inexistentes", () => {
    expect(getSizeComparison(0)).toBe("");
    expect(getSizeComparison(-5)).toBe("");
    expect(getSizeComparison(Number.NaN)).toBe("");
  });
});
