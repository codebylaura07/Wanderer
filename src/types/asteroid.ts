// Formato de um asteroide DENTRO do nosso app.
// É mais simples que o objeto da NASA: só tem os campos que a tela usa,
// com nomes claros e com a distância já convertida para número.
export type Asteroid = {
  id: string;
  name: string;
  diameterMinKm: number; // diâmetro estimado mínimo, em km
  diameterMaxKm: number; // diâmetro estimado máximo, em km
  missDistanceKm: number; // distância em que passou da Terra, em km
  closeApproachDate: string; // dia da passagem, no formato "AAAA-MM-DD"
  isHazardous: boolean; // true = potencialmente perigoso
};
