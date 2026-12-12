import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchAsteroids } from "./nasaApi";

// Verifica os parâmetros, a chave alternativa e os erros do feed.
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
describe("Serviço NASA", () => {
  it("envia o intervalo e usa DEMO_KEY quando não há chave", async () => {
    vi.stubEnv("VITE_NASA_API_KEY", "");
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ near_earth_objects: { "2026-12-10": [] } }),
    });
    vi.stubGlobal("fetch", fetchMock);
    expect(await fetchAsteroids("2026-12-04", "2026-12-10")).toEqual([]);
    const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
    expect(url.searchParams.get("start_date")).toBe("2026-12-04");
    expect(url.searchParams.get("end_date")).toBe("2026-12-10");
    expect(url.searchParams.get("api_key")).toBe("DEMO_KEY");
  });
  it("usa a chave configurada", async () => {
    vi.stubEnv("VITE_NASA_API_KEY", "test-public-key");
    const f = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => ({ near_earth_objects: {} }) });
    vi.stubGlobal("fetch", f);
    await fetchAsteroids("2026-12-04", "2026-12-10");
    expect(new URL(f.mock.calls[0]?.[0] as string).searchParams.get("api_key")).toBe(
      "test-public-key",
    );
  });
  it("informa o limite de requisições sem devolver dados falsos", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 429 }));
    await expect(fetchAsteroids("2026-12-04", "2026-12-10")).rejects.toThrow("request limit");
  });
});
