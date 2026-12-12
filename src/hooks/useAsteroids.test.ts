import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchAsteroids } from "../services/nasaApi";
import { useAsteroids } from "./useAsteroids";
vi.mock("../services/nasaApi", () => ({ fetchAsteroids: vi.fn() }));
afterEach(() => vi.resetAllMocks());
// Confere as transições do carregamento, sucesso e falha.
describe("Estado dos asteroides", () => {
  it("começa carregando e termina com o resultado", async () => {
    vi.mocked(fetchAsteroids).mockResolvedValue([]);
    const { result } = renderHook(() => useAsteroids());
    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.asteroids).toEqual([]);
    expect(result.current.error).toBeNull();
  });
  it("expõe a falha e encerra o carregamento", async () => {
    vi.mocked(fetchAsteroids).mockRejectedValue(new Error("NASA unavailable"));
    const { result } = renderHook(() => useAsteroids());
    await waitFor(() => expect(result.current.error).toBe("NASA unavailable"));
    expect(result.current.isLoading).toBe(false);
  });
  it("refaz a consulta após um erro e limpa o estado anterior", async () => {
    vi.mocked(fetchAsteroids)
      .mockRejectedValueOnce(new Error("NASA unavailable"))
      .mockResolvedValueOnce([]);
    const { result } = renderHook(() => useAsteroids());
    await waitFor(() => expect(result.current.error).toBe("NASA unavailable"));
    act(() => result.current.refetch());
    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBeNull();
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(fetchAsteroids).toHaveBeenCalledTimes(2);
    expect(result.current.error).toBeNull();
  });
});
