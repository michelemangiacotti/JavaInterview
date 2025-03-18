import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";
import { BarChart, Calendar, Filter, Download, Info } from "lucide-react";
import { cn } from "../../lib/utils";
import PerformanceChart from "./PerformanceChart";
import SessionList from "./SessionList";

interface ProgressDashboardProps {
  userName?: string;
  totalSessions?: number;
  averageScore?: number;
  className?: string;
}

const ProgressDashboard = ({
  userName = "Java Developer",
  totalSessions = 12,
  averageScore = 76,
  className,
}: ProgressDashboardProps) => {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  // Mock data for demonstration purposes
  const mockPerformanceData = [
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
  ];

  const mockSessionData = [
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
    {
      id: "session-4",
      date: "2023-06-25",
      duration: "50 minutes",
      difficulty: "Medium",
      score: 78,
      totalQuestions: 10,
      correctAnswers: 8,
    },
    {
      id: "session-5",
      date: "2023-06-30",
      duration: "65 minutes",
      difficulty: "Easy",
      score: 90,
      totalQuestions: 10,
      correctAnswers: 9,
    },
  ];

  const handleSessionSelect = (sessionId: string) => {
    console.log(`Viewing details for session ${sessionId}`);
    // In a real implementation, this would navigate to a detailed view
    // or open a modal with session details
  };

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    // In a real implementation, this would filter the data accordingly
  };

  const handleExportData = () => {
    console.log("Exporting progress data...");
    // In a real implementation, this would generate and download a CSV/PDF
  };

  return (
    <div className={cn("w-full max-w-7xl mx-auto p-6 bg-slate-50", className)}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Progress Dashboard
          </h1>
          <p className="text-slate-600 mt-1">
            Track your Java interview preparation progress
          </p>
        </div>
        <div className="flex space-x-2 mt-4 md:mt-0">
          <Button variant="outline" size="sm" onClick={handleExportData}>
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button variant="default" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Practice
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Total Practice Sessions
            </CardTitle>
            <div className="text-3xl font-bold">{totalSessions}</div>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-slate-500">
              <span className="text-green-500 font-medium">+2</span> from last
              week
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Average Score
            </CardTitle>
            <div className="text-3xl font-bold">{averageScore}%</div>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-slate-500">
              <span className="text-green-500 font-medium">+5%</span>{" "}
              improvement
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Strongest Topics
            </CardTitle>
            <div className="text-xl font-medium">OOP, Collections</div>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-slate-500">
              Focus on: <span className="text-amber-500">Concurrency, JVM</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="performance" className="w-full">
        <TabsList className="w-full max-w-md mb-6">
          <TabsTrigger value="performance" className="flex-1">
            <BarChart className="h-4 w-4 mr-2" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="sessions" className="flex-1">
            <Calendar className="h-4 w-4 mr-2" />
            Sessions
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex-1">
            <Info className="h-4 w-4 mr-2" />
            Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-slate-800">
              Performance Overview
            </h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
          <PerformanceChart data={mockPerformanceData} />
        </TabsContent>

        <TabsContent value="sessions" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-slate-800">
              Practice Sessions
            </h2>
            <div className="flex items-center space-x-2">
              <div className="flex bg-slate-100 rounded-lg p-1">
                <Button
                  variant={activeFilter === "all" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleFilterChange("all")}
                >
                  All
                </Button>
                <Button
                  variant={activeFilter === "easy" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleFilterChange("easy")}
                >
                  Easy
                </Button>
                <Button
                  variant={activeFilter === "medium" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleFilterChange("medium")}
                >
                  Medium
                </Button>
                <Button
                  variant={activeFilter === "hard" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleFilterChange("hard")}
                >
                  Hard
                </Button>
              </div>
            </div>
          </div>
          <SessionList
            sessions={mockSessionData}
            onSessionSelect={handleSessionSelect}
          />
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Learning Insights</CardTitle>
              <CardDescription>
                Personalized recommendations based on your performance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <h3 className="font-medium text-blue-800 mb-2">
                  Strength: Object-Oriented Programming
                </h3>
                <p className="text-sm text-blue-700">
                  You consistently score well on OOP concepts. Consider
                  mentoring others in this area.
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
                <h3 className="font-medium text-amber-800 mb-2">
                  Improvement Area: Concurrency
                </h3>
                <p className="text-sm text-amber-700">
                  Your scores on concurrency questions are below average. We
                  recommend focusing on threading and synchronization concepts.
                </p>
              </div>

              <div className="bg-green-50 border border-green-100 rounded-lg p-4">
                <h3 className="font-medium text-green-800 mb-2">
                  Recommendation
                </h3>
                <p className="text-sm text-green-700">
                  Based on your progress, you should be ready for
                  intermediate-level interviews. Try increasing the difficulty
                  of your practice sessions.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProgressDashboard;
