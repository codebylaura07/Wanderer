// Referência do mundo real usada para imaginar o tamanho de um asteroide.
export type SizeReference = {
  // Como a referência aparece escrita no card.
  label: string;
  // Tamanho real aproximado, em metros.
  sizeInMeters: number;
};

// Lista de referências, da menor para a maior; basta editar aqui para trocá-las.
export const SIZE_REFERENCES = [
  { label: "a school bus", sizeInMeters: 12 },
  { label: "a blue whale", sizeInMeters: 30 },
  { label: "Christ the Redeemer", sizeInMeters: 38 },
  { label: "a football field", sizeInMeters: 105 },
  { label: "the Eiffel Tower", sizeInMeters: 330 },
  { label: "Sugarloaf Mountain", sizeInMeters: 396 },
  { label: "the Burj Khalifa", sizeInMeters: 828 },
  { label: "Mount Everest", sizeInMeters: 8849 },
] as const satisfies readonly SizeReference[];

// Converte o diâmetro mínimo e máximo, em km, no diâmetro médio em metros.
export function averageDiameterInMeters(diameterMinKm: number, diameterMaxKm: number): number {
  return ((diameterMinKm + diameterMaxKm) / 2) * 1000;
}

// Escolhe a maior referência que não ultrapassa o diâmetro, para a comparação ler como um múltiplo inteiro.
function pickReference(averageDiameterMeters: number): SizeReference {
  let best: SizeReference = SIZE_REFERENCES[0];
  for (const reference of SIZE_REFERENCES) {
    if (
      reference.sizeInMeters <= averageDiameterMeters &&
      reference.sizeInMeters > best.sizeInMeters
    )
      best = reference;
  }
  return best;
}

// Mostra uma casa decimal até 10× e um inteiro acima disso.
function formatRatio(ratio: number): string {
  if (ratio >= 10) return String(Math.round(ratio));
  return ratio.toFixed(1).replace(/\.0$/, "");
}

// Descreve o diâmetro médio comparado a uma referência real; vazio quando não há medida válida.
export function getSizeComparison(averageDiameterMeters: number): string {
  if (!Number.isFinite(averageDiameterMeters) || averageDiameterMeters <= 0) return "";
  const reference = pickReference(averageDiameterMeters);
  const ratio = averageDiameterMeters / reference.sizeInMeters;
  // Um diâmetro praticamente igual à referência dispensa o multiplicador.
  if (ratio >= 0.95 && ratio < 1.05) return `≈ about the size of ${reference.label}`;
  return `≈ ${formatRatio(ratio)}× ${reference.label}`;
}
