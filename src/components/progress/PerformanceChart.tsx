import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import { cn } from "../../lib/utils";
import { format } from "date-fns";
import { it } from "date-fns/locale";

interface PerformanceData {
  date: string;
  score: number;
  difficulty: "Easy" | "Medium" | "Hard";
  questionsAnswered: number;
  questionsCorrect: number;
}

interface PerformanceChartProps {
  data?: PerformanceData[];
  className?: string;
}

// Helper function to get color based on difficulty
const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty) {
    case "Easy":
      return "bg-green-500";
    case "Medium":
      return "bg-yellow-500";
    case "Hard":
      return "bg-red-500";
    default:
      return "bg-blue-500";
  }
};

// Helper function to format date
const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return format(date, "dd/MM", { locale: it });
  } catch (error) {
    return dateString;
  }
};

const PerformanceChart = ({
  data = [
    {
      date: "2023-06-01",
      score: 65,
      difficulty: "Easy",
      questionsAnswered: 10,
      questionsCorrect: 6,
    },
    {
      date: "2023-06-05",
      score: 70,
      difficulty: "Easy",
      questionsAnswered: 10,
      questionsCorrect: 7,
    },
    {
      date: "2023-06-10",
      score: 75,
      difficulty: "Medium",
      questionsAnswered: 8,
      questionsCorrect: 6,
    },
    {
      date: "2023-06-15",
      score: 68,
      difficulty: "Medium",
      questionsAnswered: 8,
      questionsCorrect: 5,
    },
    {
      date: "2023-06-20",
      score: 82,
      difficulty: "Easy",
      questionsAnswered: 10,
      questionsCorrect: 8,
    },
    {
      date: "2023-06-25",
      score: 78,
      difficulty: "Hard",
      questionsAnswered: 6,
      questionsCorrect: 4,
    },
    {
      date: "2023-06-30",
      score: 85,
      difficulty: "Medium",
      questionsAnswered: 8,
      questionsCorrect: 7,
    },
  ],
  className,
}: PerformanceChartProps) => {
  // Calculate average scores by difficulty
  const difficultyScores = {
    Easy: { total: 0, count: 0 },
    Medium: { total: 0, count: 0 },
    Hard: { total: 0, count: 0 },
  };

  data.forEach((session) => {
    difficultyScores[session.difficulty].total += session.score;
    difficultyScores[session.difficulty].count += 1;
  });

  const averageScores = {
    Easy: difficultyScores.Easy.count
      ? Math.round(difficultyScores.Easy.total / difficultyScores.Easy.count)
      : 0,
    Medium: difficultyScores.Medium.count
      ? Math.round(
          difficultyScores.Medium.total / difficultyScores.Medium.count,
        )
      : 0,
    Hard: difficultyScores.Hard.count
      ? Math.round(difficultyScores.Hard.total / difficultyScores.Hard.count)
      : 0,
  };

  // Calculate overall average
  const overallAverage = Math.round(
    data.reduce((sum, session) => sum + session.score, 0) / data.length,
  );

  // Get the most recent score
  const latestScore = data.length > 0 ? data[data.length - 1].score : 0;

  // Calculate improvement (difference between latest and first score)
  const improvement = data.length > 0 ? latestScore - data[0].score : 0;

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
    <Card className={cn("w-full bg-white", className)}>
      <CardHeader>
        <CardTitle>Panoramica Prestazioni</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Panoramica</TabsTrigger>
            <TabsTrigger value="byDifficulty">Per Difficoltà</TabsTrigger>
            <TabsTrigger value="trend">Tendenza</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="bg-slate-100 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-slate-500">
                  Punteggio Medio
                </h3>
                <p className="text-2xl font-bold">{overallAverage}%</p>
              </div>
              <div className="bg-slate-100 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-slate-500">
                  Ultimo Punteggio
                </h3>
                <p className="text-2xl font-bold">{latestScore}%</p>
              </div>
              <div className="bg-slate-100 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-slate-500">
                  Miglioramento
                </h3>
                <p
                  className={`text-2xl font-bold ${improvement >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {improvement > 0 ? "+" : ""}
                  {improvement}%
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium mb-2">Grafico Prestazioni</h3>
              <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-200">
                {/* Placeholder for actual chart implementation */}
                <div className="flex h-48 w-full px-4">
                  {data.map((session, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-end h-full flex-1"
                    >
                      <div
                        className={`w-6 rounded-t-sm ${getDifficultyColor(session.difficulty)}`}
                        style={{ height: `${session.score}%` }}
                      ></div>
                      <span className="text-xs mt-1">
                        {formatDate(session.date)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="byDifficulty">
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <h3 className="text-sm font-medium text-green-700">Facile</h3>
                <p className="text-2xl font-bold">{averageScores.Easy}%</p>
                <p className="text-xs text-slate-500 mt-1">
                  {difficultyScores.Easy.count} sessioni
                </p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                <h3 className="text-sm font-medium text-yellow-700">Medio</h3>
                <p className="text-2xl font-bold">{averageScores.Medium}%</p>
                <p className="text-xs text-slate-500 mt-1">
                  {difficultyScores.Medium.count} sessioni
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                <h3 className="text-sm font-medium text-red-700">Difficile</h3>
                <p className="text-2xl font-bold">{averageScores.Hard}%</p>
                <p className="text-xs text-slate-500 mt-1">
                  {difficultyScores.Hard.count} sessioni
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="trend">
            <div className="mt-4">
              <div className="bg-slate-100 p-4 rounded-lg mb-4">
                <h3 className="text-sm font-medium text-slate-500 mb-2">
                  Tendenza Punteggio
                </h3>
                <div className="h-48 bg-white rounded-lg flex items-end justify-between p-4 border border-slate-200">
                  {data.map((session, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center h-full"
                      style={{ width: `${100 / data.length}%` }}
                    >
                      <div
                        className={`w-4 rounded-t-sm ${getDifficultyColor(session.difficulty)}`}
                        style={{ height: `${session.score}%` }}
                      ></div>
                      <span className="text-xs mt-1 rotate-45 origin-left">
                        {formatDate(session.date)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-100 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-slate-500 mb-2">
                  Statistiche per Sessione
                </h3>
                <div className="space-y-2">
                  {data.map((session, index) => (
                    <div
                      key={index}
                      className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center"
                    >
                      <div>
                        <span className="text-sm font-medium">
                          {formatDate(session.date)}
                        </span>
                        <span className="text-xs text-slate-500 ml-2">
                          {translateDifficulty(session.difficulty)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-xs text-slate-500">
                          {session.questionsCorrect}/{session.questionsAnswered}{" "}
                          corrette
                        </div>
                        <div className="text-sm font-bold">
                          {session.score}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default PerformanceChart;
