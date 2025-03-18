import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SettingsPanel from "@/components/settings/SettingsPanel";

const SettingsPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <SettingsPanel />
      </main>
      <Footer />
    </div>
  );
};

export default SettingsPage;
