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
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import {
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  BarChart2,
  RefreshCw,
} from "lucide-react";

interface Question {
  id: string;
  question: string;
  userAnswer: string;
  idealAnswer: string;
  isCorrect: boolean;
  skipped: boolean;
  timeSpent: number; // in seconds
  score: number; // 0-100
}

interface SessionSummaryProps {
  sessionId?: string;
  totalQuestions?: number;
  correctAnswers?: number;
  skippedQuestions?: number;
  averageScore?: number;
  totalTime?: number; // in seconds
  questions?: Question[];
  onReviewAnswers?: () => void;
  onStartNewSession?: () => void;
  onReturnHome?: () => void;
}

const SessionSummary: React.FC<SessionSummaryProps> = ({
  sessionId = "session-123",
  totalQuestions = 10,
  correctAnswers = 6,
  skippedQuestions = 1,
  averageScore = 68,
  totalTime = 1800, // 30 minutes
  questions = [
    {
      id: "q1",
      question: "What is the difference between '==' and '===' in Java?",
      userAnswer:
        "In Java, there is only '==' for comparing objects and primitives. It compares references for objects and values for primitives.",
      idealAnswer:
        "In Java, there is only the '==' operator which compares references when used with objects and actual values when used with primitives. The '===' operator doesn't exist in Java (it's a JavaScript concept).",
      isCorrect: true,
      skipped: false,
      timeSpent: 120,
      score: 90,
    },
    {
      id: "q2",
      question: "Explain the concept of Java garbage collection.",
      userAnswer:
        "Garbage collection is automatic memory management in Java that frees memory by removing objects that are no longer referenced.",
      idealAnswer:
        "Java garbage collection is an automatic memory management process that identifies and removes objects no longer needed by the application, freeing up memory. It runs on the JVM and uses different algorithms like Mark-Sweep and Generational Collection to identify unreferenced objects.",
      isCorrect: false,
      skipped: false,
      timeSpent: 180,
      score: 60,
    },
    {
      id: "q3",
      question:
        "What are the main principles of Object-Oriented Programming in Java?",
      userAnswer: "",
      idealAnswer:
        "The main principles of OOP in Java are: Encapsulation (hiding implementation details), Inheritance (creating new classes from existing ones), Polymorphism (same interface for different underlying forms), and Abstraction (simplifying complex systems by modeling classes appropriate to the problem).",
      isCorrect: false,
      skipped: true,
      timeSpent: 30,
      score: 0,
    },
  ],
  onReviewAnswers = () => console.log("Review answers clicked"),
  onStartNewSession = () => console.log("Start new session clicked"),
  onReturnHome = () => console.log("Return home clicked"),
}) => {
  // Format time from seconds to minutes:seconds
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  // Calculate performance metrics
  const incorrectAnswers = totalQuestions - correctAnswers - skippedQuestions;
  const completionRate =
    ((totalQuestions - skippedQuestions) / totalQuestions) * 100;
  const successRate = (correctAnswers / totalQuestions) * 100;

  return (
    <div className="bg-background p-6 rounded-lg max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Interview Session Summary
      </h1>

      {/* Overall Performance Card */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Overall Performance</CardTitle>
          <CardDescription>Session ID: {sessionId}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="flex flex-col items-center p-4 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">
                {averageScore}%
              </div>
              <div className="text-sm text-muted-foreground">Average Score</div>
            </div>
            <div className="flex flex-col items-center p-4 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-green-500 mb-2">
                {correctAnswers}/{totalQuestions}
              </div>
              <div className="text-sm text-muted-foreground">
                Correct Answers
              </div>
            </div>
            <div className="flex flex-col items-center p-4 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-blue-500 mb-2">
                {formatTime(totalTime)}
              </div>
              <div className="text-sm text-muted-foreground">Total Time</div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span>Completion Rate</span>
                <span>{completionRate.toFixed(0)}%</span>
              </div>
              <Progress value={completionRate} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span>Success Rate</span>
                <span>{successRate.toFixed(0)}%</span>
              </div>
              <Progress value={successRate} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question Breakdown */}
      <h2 className="text-2xl font-semibold mb-4">Question Breakdown</h2>
      <div className="space-y-4 mb-8">
        {questions.map((question, index) => (
          <Card
            key={question.id}
            className={`border-l-4 ${question.isCorrect ? "border-l-green-500" : question.skipped ? "border-l-yellow-500" : "border-l-red-500"}`}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">Question {index + 1}</CardTitle>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">
                    {formatTime(question.timeSpent)}
                  </span>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              <CardDescription className="text-base font-medium">
                {question.question}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {!question.skipped ? (
                  <>
                    <div>
                      <h4 className="text-sm font-semibold mb-1">
                        Your Answer:
                      </h4>
                      <p className="text-sm p-3 bg-muted rounded-md">
                        {question.userAnswer}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-1">
                        Ideal Answer:
                      </h4>
                      <p className="text-sm p-3 bg-muted rounded-md">
                        {question.idealAnswer}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center p-4 bg-muted rounded-md">
                    <p className="text-yellow-500 flex items-center">
                      <Clock className="mr-2 h-5 w-5" /> Question Skipped
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex items-center">
                {question.isCorrect ? (
                  <span className="text-green-500 flex items-center">
                    <CheckCircle className="mr-1 h-4 w-4" /> Correct
                  </span>
                ) : question.skipped ? (
                  <span className="text-yellow-500 flex items-center">
                    <Clock className="mr-1 h-4 w-4" /> Skipped
                  </span>
                ) : (
                  <span className="text-red-500 flex items-center">
                    <XCircle className="mr-1 h-4 w-4" /> Incorrect
                  </span>
                )}
              </div>
              {!question.skipped && (
                <div className="flex items-center">
                  <span className="font-semibold mr-2">Score:</span>
                  <span
                    className={`${question.score >= 70 ? "text-green-500" : question.score >= 40 ? "text-yellow-500" : "text-red-500"}`}
                  >
                    {question.score}/100
                  </span>
                </div>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Statistics Summary */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Statistics Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <div className="flex justify-center mb-2">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <div className="text-2xl font-bold">{correctAnswers}</div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
            <div className="p-4 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <div className="flex justify-center mb-2">
                <XCircle className="h-8 w-8 text-red-500" />
              </div>
              <div className="text-2xl font-bold">{incorrectAnswers}</div>
              <div className="text-sm text-muted-foreground">Incorrect</div>
            </div>
            <div className="p-4 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <div className="flex justify-center mb-2">
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="text-2xl font-bold">{skippedQuestions}</div>
              <div className="text-sm text-muted-foreground">Skipped</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator className="my-8" />

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button
          onClick={onReviewAnswers}
          variant="outline"
          className="flex items-center"
        >
          <BarChart2 className="mr-2 h-4 w-4" /> Detailed Analysis
        </Button>
        <Button onClick={onStartNewSession} className="flex items-center">
          <RefreshCw className="mr-2 h-4 w-4" /> Start New Session
        </Button>
        <Button
          onClick={onReturnHome}
          variant="secondary"
          className="flex items-center"
        >
          <ArrowRight className="mr-2 h-4 w-4" /> Return to Home
        </Button>
      </div>
    </div>
  );
};

export default SessionSummary;
