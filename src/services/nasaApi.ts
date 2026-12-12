import type { Asteroid } from "../types/asteroid";
import type { NasaFeedResponse } from "../types/nasa";
import { mapAsteroid } from "../utils/mapAsteroid";

const NASA_FEED_URL = "https://api.nasa.gov/neo/rest/v1/feed";

// Tempo máximo de espera pela NASA antes de desistir (30 segundos).
const TIMEOUT_MS = 30_000;

// Lê a chave do arquivo .env. Sem chave, usa a DEMO_KEY pública da NASA.
function getApiKey(): string {
  return import.meta.env.VITE_NASA_API_KEY?.trim() || "DEMO_KEY";
}

// Transforma o código de erro HTTP numa mensagem que o usuário entende.
function getErrorMessage(status: number): string {
  if (status === 429) {
    return "NASA's request limit has been reached. Try again later or configure your own NASA API key.";
  }
  if (status === 403) {
    return "NASA denied this request. Check your API key or try again later.";
  }
  return "NASA data is currently unavailable. Try again later.";
}

// Busca na NASA os asteroides entre duas datas ("AAAA-MM-DD") e devolve
// uma lista única, já convertida para o nosso tipo Asteroid.
// "async" = a função espera a resposta da rede sem travar a página.
export async function fetchAsteroids(startDate: string, endDate: string): Promise<Asteroid[]> {
  // Monta a parte "?start_date=...&end_date=...&api_key=..." do endereço.
  const params = new URLSearchParams({
    start_date: startDate,
    end_date: endDate,
    api_key: getApiKey(),
  });

  // 1) Faz a requisição. Se a rede falhar (sem internet, demora demais), cai no catch.
  let response: Response;
  try {
    response = await fetch(`${NASA_FEED_URL}?${params}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new Error("Unable to reach NASA. Check your connection and try again.");
  }

  // 2) A NASA respondeu, mas com erro (ex.: 429 = limite de uso atingido).
  if (!response.ok) {
    throw new Error(getErrorMessage(response.status));
  }

  // 3) Lê o JSON e confere se veio no formato esperado.
  const data = (await response.json()) as NasaFeedResponse;
  if (!data.near_earth_objects || typeof data.near_earth_objects !== "object") {
    throw new Error("NASA returned an unexpected response. Please try again later.");
  }

  // 4) Os asteroides vêm separados por dia: { "2026-12-10": [...], "2026-12-11": [...] }.
  //    Object.values pega só as listas, .flat() junta tudo numa lista só
  //    e .map(mapAsteroid) converte cada item para o nosso formato.
  return Object.values(data.near_earth_objects).flat().map(mapAsteroid);
}
