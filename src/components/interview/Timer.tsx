import React, { useState, useEffect, useCallback } from "react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Clock, AlertCircle } from "lucide-react";

interface TimerProps {
  duration?: number; // Duration in seconds
  onTimeUp?: () => void;
  isRunning?: boolean;
  warningThreshold?: number; // Percentage at which to show warning (e.g., 25 means last 25% of time)
}

const Timer = ({
  duration = 300, // Default 5 minutes
  onTimeUp = () => {},
  isRunning = true,
  warningThreshold = 25,
}: TimerProps) => {
  const [timeRemaining, setTimeRemaining] = useState(duration);
  const [isWarning, setIsWarning] = useState(false);

  // Calculate percentage of time remaining
  const percentRemaining = Math.floor((timeRemaining / duration) * 100);

  // Format time as MM:SS
  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }, []);

  useEffect(() => {
    let timer: number | undefined;

    if (isRunning && timeRemaining > 0) {
      timer = window.setInterval(() => {
        setTimeRemaining((prev) => {
          const newTime = prev - 1;
          // Check if we should show warning
          if (newTime > 0 && (newTime / duration) * 100 <= warningThreshold) {
            setIsWarning(true);
          }
          return newTime;
        });
      }, 1000);
    } else if (timeRemaining === 0) {
      onTimeUp();
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunning, timeRemaining, duration, onTimeUp, warningThreshold]);

  // Reset timer when duration changes
  useEffect(() => {
    setTimeRemaining(duration);
    setIsWarning(false);
  }, [duration]);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md w-full max-w-[150px]">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center">
          <Clock className="h-4 w-4 mr-1" />
          <span className="text-sm font-medium">Time Left</span>
        </div>
        {isWarning && (
          <AlertCircle className="h-4 w-4 text-red-500 animate-pulse" />
        )}
      </div>

      <div
        className={cn(
          "text-2xl font-bold text-center",
          isWarning ? "text-red-500" : "text-gray-800",
        )}
      >
        {formatTime(timeRemaining)}
      </div>

      <Progress
        value={percentRemaining}
        className={cn(
          "mt-2 h-1.5",
          isWarning ? "bg-red-200" : "bg-gray-200",
          percentRemaining <= 25
            ? "[&>div]:bg-red-500"
            : percentRemaining <= 50
              ? "[&>div]:bg-yellow-500"
              : "[&>div]:bg-green-500",
        )}
      />
    </div>
  );
};

export default Timer;
