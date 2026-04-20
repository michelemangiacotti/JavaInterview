import React from "react";
import {
  ThumbsUp,
  ThumbsDown,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/card";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { Alert, AlertDescription } from "../ui/alert";

interface FeedbackDisplayProps {
  isVisible?: boolean;
  questionText?: string;
  userAnswer?: string;
  idealAnswer?: string;
  feedbackScore?: number; // 0-100
  feedbackText?: string;
  strengths?: string[];
  weaknesses?: string[];
  isLoading?: boolean;
  evaluationError?: string | null;
  onNext?: () => void;
  onReview?: () => void;
  onRetry?: () => void;
}

const FeedbackDisplay = ({
  isVisible = true,
  questionText = "Qual è la differenza tra '==' e '.equals()' in Java?",
  userAnswer = "In Java, '==' confronta i riferimenti degli oggetti mentre '.equals()' confronta il contenuto effettivo o i valori degli oggetti.",
  idealAnswer = "In Java, l'operatore '==' confronta direttamente i valori primitivi, ma per gli oggetti confronta i riferimenti (indirizzi di memoria). Per confrontare il contenuto degli oggetti, dovresti usare il metodo .equals() che può essere sovrascritto dalle classi per definire una logica di uguaglianza personalizzata.",
  feedbackScore = 75,
  feedbackText = "Buona spiegazione di '==' per gli oggetti, ma non hai spiegato come funziona con i tipi primitivi. Hai correttamente menzionato .equals() ma non hai spiegato che può essere sovrascritto.",
  strengths = [
    "Hai correttamente identificato che '==' confronta i riferimenti per gli oggetti",
    "Hai menzionato il metodo .equals() per il confronto del contenuto",
  ],
  weaknesses = [
    "Non hai spiegato come '==' funziona con i tipi primitivi",
    "Non hai menzionato che .equals() può essere sovrascritto",
    "La spiegazione potrebbe essere più dettagliata con esempi",
  ],
  isLoading = false,
  evaluationError = null,
  onNext = () => console.log("Next question"),
  onReview = () => console.log("Review answer"),
  onRetry,
}: FeedbackDisplayProps) => {
  if (!isVisible) return null;

  // Determine feedback category based on score
  const getFeedbackCategory = (score: number) => {
    if (score >= 90)
      return {
        label: "Eccellente",
        color: "text-green-600",
        icon: <CheckCircle className="h-6 w-6 text-green-600" />,
      };
    if (score >= 70)
      return {
        label: "Buono",
        color: "text-blue-600",
        icon: <ThumbsUp className="h-6 w-6 text-blue-600" />,
      };
    if (score >= 50)
      return {
        label: "Discreto",
        color: "text-yellow-600",
        icon: <AlertCircle className="h-6 w-6 text-yellow-600" />,
      };
    return {
      label: "Da Migliorare",
      color: "text-red-600",
      icon: <ThumbsDown className="h-6 w-6 text-red-600" />,
    };
  };

  const feedbackCategory = getFeedbackCategory(feedbackScore);

  return (
    <div className="w-full bg-white p-4 rounded-lg shadow-md">
      <Card className="w-full">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold">
              Feedback sulla Risposta
            </CardTitle>
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-6 w-6 rounded-full" />
                <Skeleton className="h-6 w-16" />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className={`font-semibold ${feedbackCategory.color}`}>
                  {feedbackCategory.label}
                </span>
                {feedbackCategory.icon}
                <span className="ml-2 text-lg font-bold">
                  {feedbackScore}/100
                </span>
              </div>
            )}
          </div>
          <CardDescription className="mt-2">
            <div className="font-medium">Domanda:</div>
            <div className="text-gray-700 mb-2">{questionText}</div>
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-semibold">La Tua Risposta:</h3>
            <div className="p-3 bg-gray-50 rounded-md text-gray-800">
              {userAnswer}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">Risposta Ideale:</h3>
            <div className="p-3 bg-blue-50 rounded-md text-gray-800">
              {idealAnswer}
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-16 w-full" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            </div>
          ) : evaluationError ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{evaluationError}</AlertDescription>
            </Alert>
          ) : (
            <>
              <div className="space-y-2">
                <h3 className="font-semibold">Feedback:</h3>
                <div className="p-3 bg-gray-50 rounded-md text-gray-800">
                  {feedbackText}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-green-600 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" /> Punti di Forza
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    {strengths.map((strength, index) => (
                      <li key={index} className="text-gray-700">
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold text-red-600 flex items-center gap-2">
                    <XCircle className="h-5 w-5" /> Aree di Miglioramento
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    {weaknesses.map((weakness, index) => (
                      <li key={index} className="text-gray-700">
                        {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </CardContent>

        <CardFooter className="flex justify-between">
          {evaluationError && onRetry ? (
            <Button variant="outline" onClick={onRetry}>
              Riprova
            </Button>
          ) : (
            <Button variant="outline" onClick={onReview}>
              Revisione Dettagliata
            </Button>
          )}
          <Button onClick={onNext} disabled={isLoading}>
            Prossima Domanda
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default FeedbackDisplay;
