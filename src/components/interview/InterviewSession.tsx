import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, CheckCircle, XCircle } from "lucide-react";
import DifficultySelector from "./DifficultySelector";
import QuestionDisplay from "./QuestionDisplay";
import CodeEditor from "./CodeEditor";
import Timer from "./Timer";
import FeedbackDisplay from "./FeedbackDisplay";
import { useClaudeEvaluation } from "@/hooks/useClaudeEvaluation";

interface Question {
  id: number;
  text: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  codeSnippet?: string;
  hint?: string;
  idealAnswer: string;
}

interface InterviewSessionProps {
  onComplete?: (results: any) => void;
  onExit?: () => void;
  initialDifficulty?: string;
  timePerQuestion?: number; // in seconds
}

const InterviewSession = ({
  onComplete = () => {},
  onExit = () => {},
  initialDifficulty = "",
  timePerQuestion = 300, // 5 minutes default
}: InterviewSessionProps) => {
  // Session states
  const [sessionStarted, setSessionStarted] = useState(false);
  const [currentDifficulty, setCurrentDifficulty] = useState(initialDifficulty);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [timerRunning, setTimerRunning] = useState(true);

  const {
    evaluate,
    result: evaluationResult,
    loading: evaluationLoading,
    error: evaluationError,
    reset: resetEvaluation,
  } = useClaudeEvaluation();

  // Mock questions data - in a real app this would come from an API
  const mockQuestions: Question[] = [
    {
      id: 1,
      text: "Qual è la differenza tra '==' e '.equals()' in Java?",
      difficulty: "medium",
      category: "Fondamenti Java",
      codeSnippet:
        'String a = "hello";\
String b = new String("hello");\
\
System.out.println(a == b);      // ?\
System.out.println(a.equals(b)); // ?',
      hint: "Pensa alla comparazione di riferimenti vs comparazione di contenuto",
      idealAnswer:
        "In Java, l'operatore '==' confronta i riferimenti degli oggetti (indirizzi di memoria) per gli oggetti, ma confronta direttamente i valori per i tipi primitivi. Il metodo .equals() confronta il contenuto degli oggetti e può essere sovrascritto dalle classi per definire una logica di uguaglianza personalizzata.",
    },
    {
      id: 2,
      text: "Spiega il concetto di garbage collection di Java e come funziona.",
      difficulty: "medium",
      category: "Concetti JVM",
      hint: "Considera la gestione della memoria e il ciclo di vita degli oggetti",
      idealAnswer:
        "Il garbage collection di Java è un processo automatico di gestione della memoria che identifica e rimuove gli oggetti non più necessari all'applicazione. Funziona identificando gli oggetti che non sono più raggiungibili da thread attivi o riferimenti statici, e poi recuperando la memoria utilizzata da questi oggetti. La JVM utilizza diversi algoritmi di garbage collection come i collettori Serial, Parallel, CMS e G1.",
    },
    {
      id: 3,
      text: "Quali sono le principali differenze tra un'interfaccia e una classe astratta in Java?",
      difficulty: "medium",
      category: "Concetti OOP",
      codeSnippet:
        "interface Example {\n  void method1(); // implicitamente public e abstract\n  default void method2() { /* implementazione */ }\n}\n\nabstract class AbstractExample {\n  abstract void method1(); // deve essere implementato dalle sottoclassi\n  void method2() { /* implementazione */ }\n}",
      idealAnswer:
        "Le interfacce possono avere solo metodi astratti (prima di Java 8), costanti, metodi default (Java 8+) e metodi statici (Java 8+). Le classi astratte possono avere sia metodi astratti che metodi concreti con implementazioni. Una classe può implementare più interfacce ma può estendere solo una classe astratta. Tutti i metodi dell'interfaccia sono implicitamente pubblici, mentre i metodi della classe astratta possono avere qualsiasi visibilità. Le interfacce non possono avere costruttori o campi di istanza (eccetto costanti), mentre le classi astratte possono.",
    },
  ];

  const currentQuestion = mockQuestions[currentQuestionIndex];

  // Handle difficulty selection
  const handleSelectDifficulty = (difficulty: string) => {
    setCurrentDifficulty(difficulty);
    setSessionStarted(true);
  };

  // Handle code changes in the editor
  const handleCodeChange = (code: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: code,
    }));
  };

  // Handle timer expiration
  const handleTimeUp = () => {
    setTimerRunning(false);
    setShowFeedback(true);
    evaluate({
      questionText: currentQuestion.text,
      userAnswer: userAnswers[currentQuestion.id] || "",
      idealAnswer: currentQuestion.idealAnswer,
      difficulty: currentQuestion.difficulty,
    });
  };

  // Handle submitting an answer
  const handleSubmitAnswer = () => {
    setTimerRunning(false);
    setShowFeedback(true);
    evaluate({
      questionText: currentQuestion.text,
      userAnswer: userAnswers[currentQuestion.id] || "",
      idealAnswer: currentQuestion.idealAnswer,
      difficulty: currentQuestion.difficulty,
    });
  };

  // Handle moving to the next question
  const handleNextQuestion = () => {
    resetEvaluation();
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setShowFeedback(false);
      setTimerRunning(true);
    } else {
      // End of session
      onComplete({
        difficulty: currentDifficulty,
        answers: userAnswers,
        totalQuestions: mockQuestions.length,
      });
    }
  };

  // Handle skipping a question
  const handleSkipQuestion = () => {
    // Mark as skipped in userAnswers
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: "[SKIPPED]",
    }));
    handleNextQuestion();
  };

  // If session hasn't started, show difficulty selector
  if (!sessionStarted) {
    return (
      <div className="w-full max-w-6xl mx-auto p-4 bg-gray-50">
        <DifficultySelector
          onSelectDifficulty={handleSelectDifficulty}
          className="mt-8"
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 bg-gray-50">
      {/* Session header */}
      <div className="flex justify-between items-center mb-6">
        <Button
          variant="outline"
          onClick={onExit}
          className="flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Esci dalla Sessione
        </Button>
        <div className="text-center">
          <h2 className="text-xl font-bold">Sessione di Intervista Java</h2>
          <p className="text-sm text-gray-500">
            Difficoltà:{" "}
            {currentDifficulty.charAt(0).toUpperCase() +
              currentDifficulty.slice(1)}
          </p>
        </div>
        <div className="w-[100px]">
          {" "}
          {/* Empty div for flex alignment */}
          <Timer
            duration={timePerQuestion}
            onTimeUp={handleTimeUp}
            isRunning={timerRunning}
            warningThreshold={25}
          />
        </div>
      </div>

      {/* Main content area */}
      <div className="space-y-6">
        {/* Question display */}
        <QuestionDisplay
          question={currentQuestion.text}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={mockQuestions.length}
          difficulty={currentQuestion.difficulty}
          category={currentQuestion.category}
          codeSnippet={currentQuestion.codeSnippet}
          hint={currentQuestion.hint}
        />

        {/* Code editor */}
        {!showFeedback && (
          <>
            <CodeEditor
              initialCode={
                userAnswers[currentQuestion.id] ||
                "// Write your Java answer here\n"
              }
              onCodeChange={handleCodeChange}
              readOnly={showFeedback}
              height="300px"
            />

            {/* Action buttons */}
            <div className="flex justify-between mt-6">
              <Button
                variant="outline"
                onClick={handleSkipQuestion}
                className="flex items-center gap-2"
              >
                <XCircle size={16} />
                Salta Domanda
              </Button>
              <Button
                onClick={handleSubmitAnswer}
                className="flex items-center gap-2"
              >
                <CheckCircle size={16} />
                Invia Risposta
              </Button>
            </div>
          </>
        )}

        {/* Feedback display */}
        {showFeedback && (
          <FeedbackDisplay
            isVisible={showFeedback}
            questionText={currentQuestion.text}
            userAnswer={userAnswers[currentQuestion.id] || ""}
            idealAnswer={currentQuestion.idealAnswer}
            feedbackScore={evaluationResult?.score ?? 0}
            feedbackText={evaluationResult?.feedbackText ?? ""}
            strengths={evaluationResult?.strengths ?? []}
            weaknesses={evaluationResult?.weaknesses ?? []}
            isLoading={evaluationLoading}
            evaluationError={evaluationError}
            onNext={handleNextQuestion}
            onReview={() => {}}
            onRetry={() =>
              evaluate({
                questionText: currentQuestion.text,
                userAnswer: userAnswers[currentQuestion.id] || "",
                idealAnswer: currentQuestion.idealAnswer,
                difficulty: currentQuestion.difficulty,
              })
            }
          />
        )}

        {/* Progress indicator */}
        <Card className="p-4 mt-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">
              Domanda {currentQuestionIndex + 1} di {mockQuestions.length}
            </span>
            <div className="flex-1 mx-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary"
                  style={{
                    width: `${((currentQuestionIndex + 1) / mockQuestions.length) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-sm"
              onClick={handleNextQuestion}
              disabled={!showFeedback}
            >
              Avanti
              <ArrowRight size={16} className="ml-1" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default InterviewSession;
