import { useEffect, useState } from "react";
import type { Asteroid } from "../types/asteroid";
import { fetchAsteroids } from "../services/nasaApi";
import { getLastSevenDays } from "../utils/dates";

// Hook customizado: concentra TODA a lógica de carregar os dados da NASA.
// O componente que usa este hook só recebe o resultado pronto:
// a lista, se está carregando, se deu erro e uma função para tentar de novo.
export function useAsteroids() {
  // useState = memória do componente. Quando muda, a tela se atualiza sozinha.
  const [asteroids, setAsteroids] = useState<Asteroid[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Contador de tentativas: mudar este número faz o useEffect rodar de novo.
  const [attempt, setAttempt] = useState(0);

  // Chamado pelo botão "Try again": limpa o erro e dispara uma nova busca.
  const refetch = () => {
    setError(null);
    setIsLoading(true);
    setAttempt((value) => value + 1);
  };

  // useEffect = "faça isto depois que a tela aparecer".
  // Roda na primeira vez e sempre que "attempt" mudar.
  useEffect(() => {
    // Se o componente sair da tela antes da resposta chegar,
    // "active" vira false e ignoramos o resultado.
    let active = true;
    const { startDate, endDate } = getLastSevenDays();

    fetchAsteroids(startDate, endDate)
      .then((data) => {
        if (active) setAsteroids(data);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Unable to load NASA data.");
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    // Função de "limpeza": o React a chama quando o efeito vai rodar de novo
    // ou quando o componente sai da tela.
    return () => {
      active = false;
    };
  }, [attempt]);

  return { asteroids, isLoading, error, refetch };
}
