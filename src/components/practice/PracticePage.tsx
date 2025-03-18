import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InterviewSession from "@/components/interview/InterviewSession";
import { useNavigate } from "react-router-dom";

const PracticePage = () => {
  const navigate = useNavigate();

  const handleExit = () => {
    navigate("/");
  };

  const handleComplete = (results: any) => {
    console.log("Practice completed with results:", results);
    navigate("/progress");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <InterviewSession
          onExit={handleExit}
          onComplete={handleComplete}
          initialDifficulty="easy"
          timePerQuestion={300}
        />
      </main>
      <Footer />
    </div>
  );
};

export default PracticePage;
