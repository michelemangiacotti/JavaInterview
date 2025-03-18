import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { AlertCircle, Code, HelpCircle } from "lucide-react";

interface QuestionDisplayProps {
  question: string;
  questionNumber?: number;
  totalQuestions?: number;
  difficulty?: "easy" | "medium" | "hard";
  category?: string;
  codeSnippet?: string;
  hint?: string;
}

const QuestionDisplay = ({
  question = "Qual è la differenza tra '==' e '.equals()' in Java?",
  questionNumber = 1,
  totalQuestions = 10,
  difficulty = "medium",
  category = "Fondamenti Java",
  codeSnippet = 'String a = "hello";\
String b = new String("hello");\
\
System.out.println(a == b);      // ?\
System.out.println(a.equals(b)); // ?',
  hint = "Pensa alla comparazione di riferimenti vs comparazione di contenuto",
}: QuestionDisplayProps) => {
  // Map difficulty to color
  const difficultyColor = {
    easy: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    hard: "bg-red-100 text-red-800",
  }[difficulty];

  return (
    <Card className="w-full bg-white border-gray-200">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              Domanda {questionNumber} di {totalQuestions}
            </span>
            <span
              className={`text-xs px-2 py-1 rounded-full ${difficultyColor}`}
            >
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </span>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              {category}
            </span>
          </div>
          <button
            className="text-gray-500 hover:text-gray-700 flex items-center gap-1 text-sm"
            aria-label="Show hint"
          >
            <HelpCircle size={16} />
            <span>Suggerimento</span>
          </button>
        </div>
        <CardTitle className="text-xl font-bold mt-4">{question}</CardTitle>
        {hint && (
          <CardDescription className="mt-2 flex items-start gap-2 p-3 bg-amber-50 rounded-md border border-amber-200">
            <AlertCircle size={18} className="text-amber-500 mt-0.5" />
            <span>{hint}</span>
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {codeSnippet && (
          <div className="bg-gray-50 p-4 rounded-md border border-gray-200 font-mono text-sm relative">
            <div className="absolute top-3 right-3 text-gray-400">
              <Code size={16} />
            </div>
            <pre className="whitespace-pre-wrap overflow-x-auto">
              {codeSnippet}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default QuestionDisplay;
