import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/card";
import { Button } from "../ui/button";
import { Calendar, Clock, Star, Eye } from "lucide-react";

interface SessionData {
  id: string;
  date: string;
  duration: string;
  difficulty: "Easy" | "Medium" | "Hard";
  score: number;
  totalQuestions: number;
  correctAnswers: number;
}

interface SessionListProps {
  sessions?: SessionData[];
  onSessionSelect?: (sessionId: string) => void;
}

const SessionList = ({
  sessions = [
    {
      id: "session-1",
      date: "2023-06-15",
      duration: "45 minutes",
      difficulty: "Easy",
      score: 85,
      totalQuestions: 10,
      correctAnswers: 8,
    },
    {
      id: "session-2",
      date: "2023-06-18",
      duration: "60 minutes",
      difficulty: "Medium",
      score: 72,
      totalQuestions: 12,
      correctAnswers: 9,
    },
    {
      id: "session-3",
      date: "2023-06-22",
      duration: "75 minutes",
      difficulty: "Hard",
      score: 68,
      totalQuestions: 15,
      correctAnswers: 10,
    },
  ],
  onSessionSelect = (id) => console.log(`Session ${id} selected`),
}: SessionListProps) => {
  // Function to format date in a more readable format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("it-IT", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Function to determine badge color based on difficulty
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Translate difficulty levels
  const translateDifficulty = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "Facile";
      case "Medium":
        return "Medio";
      case "Hard":
        return "Difficile";
      default:
        return difficulty;
    }
  };

  return (
    <div className="w-full bg-white p-6 rounded-lg shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Sessioni di Pratica
        </h2>
        <p className="text-gray-600">
          Rivedi le tue sessioni di pratica di colloquio passate
        </p>
      </div>

      {sessions.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg">
          <p className="text-gray-500">
            Nessuna sessione di pratica trovata. Inizia una nuova sessione per
            vedere i tuoi progressi!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sessions.map((session) => (
            <Card
              key={session.id}
              className="overflow-hidden border-gray-200 hover:border-blue-300 transition-all duration-200"
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg font-medium">
                      Sessione Colloquio Java
                    </CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                      {formatDate(session.date)}
                    </CardDescription>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(session.difficulty)}`}
                  >
                    {translateDifficulty(session.difficulty)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 py-2">
                  <div className="flex flex-col items-center p-2 bg-gray-50 rounded-md">
                    <Clock className="h-5 w-5 text-gray-600 mb-1" />
                    <span className="text-sm font-medium">
                      {session.duration.replace("minutes", "minuti")}
                    </span>
                    <span className="text-xs text-gray-500">Durata</span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-gray-50 rounded-md">
                    <Star className="h-5 w-5 text-yellow-500 mb-1" />
                    <span className="text-sm font-medium">
                      {session.score}%
                    </span>
                    <span className="text-xs text-gray-500">Punteggio</span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-gray-50 rounded-md">
                    <div className="text-sm font-medium">
                      {session.correctAnswers}/{session.totalQuestions}
                    </div>
                    <span className="text-xs text-gray-500">
                      Risposte Corrette
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t bg-gray-50 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center"
                  onClick={() => onSessionSelect(session.id)}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  Visualizza Dettagli
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default SessionList;
