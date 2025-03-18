import React from "react";
import InterviewSession from "@/components/interview/InterviewSession";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const InterviewPage = () => {
  const navigate = useNavigate();

  const handleExit = () => {
    navigate("/");
  };

  const handleComplete = (results: any) => {
    // In a real app, you would save the results to a database
    console.log("Interview completed with results:", results);
    navigate("/progress");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <InterviewSession
          onExit={handleExit}
          onComplete={handleComplete}
          initialDifficulty="medium"
          timePerQuestion={300}
        />
      </main>
      <Footer />
    </div>
  );
};

export default InterviewPage;
