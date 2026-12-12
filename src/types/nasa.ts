// Formato dos dados como a NASA os envia (API NeoWs, endpoint "feed").
// Descrevemos só os campos que usamos; o resto da resposta é ignorado.

// Um asteroide, do jeito que vem da NASA.
export type NasaAsteroid = {
  id: string;
  name: string;
  estimated_diameter: {
    kilometers: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
  };
  is_potentially_hazardous_asteroid: boolean;
  // Lista de passagens perto da Terra. No feed, a primeira é a do período consultado.
  close_approach_data: {
    close_approach_date: string;
    miss_distance: {
      kilometers: string; // atenção: a NASA manda a distância como TEXTO
    };
  }[];
};

// A resposta completa do feed: os asteroides vêm agrupados por dia.
// Record<string, NasaAsteroid[]> = um objeto cujas chaves são datas
// ("2026-12-10") e cujos valores são listas de asteroides daquele dia.
export type NasaFeedResponse = {
  near_earth_objects: Record<string, NasaAsteroid[]>;
};
