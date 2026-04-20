import { useState, useCallback } from "react";
import {
  evaluateAnswer,
  EvaluationInput,
  EvaluationResult,
} from "../lib/claude";

interface UseClaudeEvaluationReturn {
  evaluate: (input: EvaluationInput) => Promise<void>;
  result: EvaluationResult | null;
  loading: boolean;
  error: string | null;
  reset: () => void;
}

export function useClaudeEvaluation(): UseClaudeEvaluationReturn {
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const evaluate = useCallback(async (input: EvaluationInput) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const evaluation = await evaluateAnswer(input);
      setResult(evaluation);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Errore sconosciuto.");
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setLoading(false);
  }, []);

  return { evaluate, result, loading, error, reset };
}
