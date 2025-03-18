import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import AppIntroduction from "./AppIntroduction";
import ActionPanel from "./ActionPanel";
import Footer from "./Footer";
import { useAuth } from "../hooks/useSupabase";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleStartSession = () => {
    navigate("/interview");
  };

  const handleViewProgress = () => {
    navigate("/progress");
  };

  const handleOpenSettings = () => {
    navigate("/settings");
  };

  const handleViewDocs = () => {
    // Navigate to documentation page or open external docs
    window.open("https://docs.oracle.com/en/java/", "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 space-y-10">
        {user && (
          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold mb-2">
              Benvenuto, {user.user_metadata?.nome || "Utente"}!
            </h2>
            <p className="text-slate-600">
              Sei pronto per esercitarti con il tuo prossimo colloquio Java?
            </p>
          </div>
        )}

        <section className="mb-10">
          <AppIntroduction
            onStartSession={handleStartSession}
            onViewDocs={handleViewDocs}
          />
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-center mb-6">Azioni Rapide</h2>
          <ActionPanel
            onStartSession={handleStartSession}
            onViewProgress={handleViewProgress}
            onOpenSettings={handleOpenSettings}
          />
        </section>

        <section className="mb-10">
          <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">
              Perché Esercitarsi con Noi?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">
                  Esperienza di Colloquio Realistica
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Il nostro simulatore imita le condizioni reali di colloquio
                  con sessioni a tempo e domande comunemente poste nei colloqui
                  per sviluppatori Java junior.
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">
                  Feedback Completo
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Ricevi feedback dettagliato sulle tue risposte, con
                  suggerimenti per migliorare e riferimenti alla documentazione
                  pertinente.
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">
                  Traccia i Tuoi Progressi
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Monitora il tuo miglioramento nel tempo con analisi
                  dettagliate delle prestazioni e identifica le aree che
                  necessitano di maggiore attenzione.
                </p>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/20 p-5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">
                  Esperienza Personalizzabile
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Personalizza le tue sessioni di pratica selezionando livelli
                  di difficoltà e argomenti Java specifici su cui vuoi
                  concentrarti.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4">
                  Pronto per Iniziare?
                </h2>
                <p className="text-slate-600 dark:text-slate-300 mb-6">
                  Inizia oggi il tuo percorso di preparazione al colloquio.
                  Esercitati regolarmente per acquisire sicurezza e migliorare
                  le tue competenze Java per il tuo prossimo colloquio.
                </p>
                <button
                  onClick={handleStartSession}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium"
                >
                  Inizia la Tua Prima Sessione
                </button>
              </div>
              <div className="w-full md:w-2/5">
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80"
                  alt="Sviluppatore Java"
                  className="rounded-lg shadow-md w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
