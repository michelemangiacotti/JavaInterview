import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Button } from "../ui/button";
import { BookOpen, Code, Zap } from "lucide-react";

interface DifficultyOption {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

interface DifficultySelectorProps {
  onSelectDifficulty?: (difficulty: string) => void;
  className?: string;
}

const DifficultySelector = ({
  onSelectDifficulty = () => {},
  className = "",
}: DifficultySelectorProps) => {
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<string>("medium");

  const difficultyOptions: DifficultyOption[] = [
    {
      id: "easy",
      name: "Facile",
      description:
        "Concetti base di Java, sintassi e principi OOP semplici. Ideale per principianti.",
      icon: <BookOpen className="h-6 w-6 text-green-500" />,
    },
    {
      id: "medium",
      name: "Medio",
      description:
        "Concetti Java intermedi, strutture dati e design pattern. Per chi ha già un po' di esperienza.",
      icon: <Code className="h-6 w-6 text-yellow-500" />,
    },
    {
      id: "hard",
      name: "Difficile",
      description:
        "Argomenti Java avanzati, algoritmi complessi e progettazione di sistemi. Per sviluppatori esperti.",
      icon: <Zap className="h-6 w-6 text-red-500" />,
    },
  ];

  const handleDifficultyChange = (value: string) => {
    setSelectedDifficulty(value);
  };

  const handleStartSession = () => {
    onSelectDifficulty(selectedDifficulty);
  };

  return (
    <Card className={`w-full max-w-3xl mx-auto bg-white ${className}`}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          Seleziona Difficoltà dell'Intervista
        </CardTitle>
        <CardDescription className="text-center">
          Scegli il livello di difficoltà che corrisponde alla tua esperienza
          con Java
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedDifficulty}
          onValueChange={handleDifficultyChange}
          className="space-y-4"
        >
          {difficultyOptions.map((option) => (
            <div
              key={option.id}
              className={`flex items-start space-x-4 p-4 rounded-lg border-2 transition-all ${selectedDifficulty === option.id ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"}`}
            >
              <RadioGroupItem
                value={option.id}
                id={option.id}
                className="mt-1"
              />
              <div className="flex-1">
                <div className="flex items-center">
                  {option.icon}
                  <label
                    htmlFor={option.id}
                    className="text-lg font-medium ml-2 cursor-pointer"
                  >
                    {option.name}
                  </label>
                </div>
                <p className="text-gray-500 mt-1">{option.description}</p>
              </div>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter className="flex justify-center">
        <Button
          onClick={handleStartSession}
          size="lg"
          className="w-full max-w-xs font-semibold"
        >
          Inizia Sessione di Intervista
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DifficultySelector;
