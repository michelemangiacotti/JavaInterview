export interface EvaluationInput {
  questionText: string;
  userAnswer: string;
  idealAnswer: string;
  difficulty: string;
}

export interface EvaluationResult {
  score: number;
  feedbackText: string;
  strengths: string[];
  weaknesses: string[];
}

export class ClaudeEvaluationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ClaudeEvaluationError";
  }
}

const SYSTEM_PROMPT = `Sei un valutatore esperto di colloqui tecnici Java. Il tuo compito è valutare le risposte dei candidati in modo obiettivo e costruttivo. Rispondi SEMPRE e SOLO in italiano. Restituisci esclusivamente un oggetto JSON valido, senza testo aggiuntivo, markdown o spiegazioni esterne al JSON.`;

function buildUserPrompt(input: EvaluationInput): string {
  const difficultyLabel: Record<string, string> = {
    easy: "facile",
    medium: "intermedio",
    hard: "difficile",
  };
  const level = difficultyLabel[input.difficulty] ?? input.difficulty;

  return `Valuta la seguente risposta a una domanda di colloquio Java di livello ${level}.

DOMANDA:
${input.questionText}

RISPOSTA IDEALE:
${input.idealAnswer}

RISPOSTA DEL CANDIDATO:
${input.userAnswer || "(nessuna risposta fornita)"}

Restituisci un oggetto JSON con questa struttura esatta:
{
  "score": <numero intero da 0 a 100>,
  "feedbackText": "<commento generale di 2-3 frasi in italiano>",
  "strengths": ["<punto di forza 1>", "<punto di forza 2>"],
  "weaknesses": ["<area di miglioramento 1>", "<area di miglioramento 2>"]
}

Criteri di valutazione:
- 90-100: Risposta completa, accurata, con esempi concreti
- 70-89: Risposta corretta ma incompleta
- 50-69: Risposta parzialmente corretta con lacune significative
- 0-49: Risposta errata o molto incompleta

Se il candidato non ha fornito risposta (campo vuoto o "[SKIPPED]"), assegna 0 e indica che la domanda è stata saltata.
strengths e weaknesses devono avere da 1 a 4 elementi ciascuno.`;
}

export async function evaluateAnswer(
  input: EvaluationInput
): Promise<EvaluationResult> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new ClaudeEvaluationError(
      "Chiave API non configurata. Aggiungi VITE_ANTHROPIC_API_KEY nel file .env."
    );
  }

  let response: Response;
  try {
    response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5",
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: buildUserPrompt(input) }],
      }),
    });
  } catch {
    throw new ClaudeEvaluationError(
      "Errore di rete. Controlla la connessione e riprova."
    );
  }

  if (!response.ok) {
    throw new ClaudeEvaluationError(
      `Errore API (${response.status}). Controlla la chiave API e riprova.`
    );
  }

  let data: { content: Array<{ type: string; text: string }> };
  try {
    data = await response.json();
  } catch {
    throw new ClaudeEvaluationError(
      "Risposta non valida dal servizio AI. Riprova."
    );
  }

  const text = data?.content?.[0]?.text?.trim();
  if (!text) {
    throw new ClaudeEvaluationError(
      "Risposta vuota dal servizio AI. Riprova."
    );
  }

  let parsed: EvaluationResult;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new ClaudeEvaluationError(
      "Formato risposta AI non valido. Riprova."
    );
  }

  if (
    typeof parsed.score !== "number" ||
    typeof parsed.feedbackText !== "string" ||
    !Array.isArray(parsed.strengths) ||
    !Array.isArray(parsed.weaknesses)
  ) {
    throw new ClaudeEvaluationError(
      "La valutazione AI è incompleta. Riprova."
    );
  }

  return {
    score: Math.min(100, Math.max(0, Math.round(parsed.score))),
    feedbackText: parsed.feedbackText,
    strengths: parsed.strengths.slice(0, 4),
    weaknesses: parsed.weaknesses.slice(0, 4),
  };
}
