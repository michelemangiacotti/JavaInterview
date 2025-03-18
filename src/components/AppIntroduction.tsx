import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, BookOpen, Award } from "lucide-react";

interface AppIntroductionProps {
  onStartSession?: () => void;
  onViewDocs?: () => void;
}

const AppIntroduction = ({
  onStartSession = () => {},
  onViewDocs = () => {},
}: AppIntroductionProps) => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Simulatore di Colloquio Java Junior
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            Esercitati per i tuoi colloqui di lavoro come sviluppatore Java con
            il nostro simulatore interattivo. Rispondi a domande reali, ricevi
            feedback immediato e monitora i tuoi progressi nel tempo per
            migliorare le tue capacità di colloquio.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                <Code className="h-5 w-5 text-blue-600 dark:text-blue-300" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">
                  Domande Realistiche
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Esercitati con domande comuni dei colloqui Java
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                <BookOpen className="h-5 w-5 text-green-600 dark:text-green-300" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">
                  Feedback Immediato
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Ricevi feedback dettagliato sulle tue risposte
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-full">
                <Award className="h-5 w-5 text-purple-600 dark:text-purple-300" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">
                  Monitoraggio Progressi
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Monitora il tuo miglioramento nel tempo
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-100 dark:bg-amber-900 rounded-full">
                <div className="h-5 w-5 flex items-center justify-center text-amber-600 dark:text-amber-300 font-bold">
                  ⏱️
                </div>
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">
                  Sessioni Cronometrate
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Esercitati sotto pressione temporale realistica
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={onStartSession}
              className="bg-blue-600 hover:bg-blue-700 text-white"
              size="lg"
            >
              Inizia Sessione di Colloquio
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button onClick={onViewDocs} variant="outline" size="lg">
              Visualizza Documentazione
            </Button>
          </div>
        </div>

        <div className="flex-shrink-0 w-full md:w-2/5">
          <div className="relative rounded-lg overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"
              alt="Preparazione Colloquio Java"
              className="w-full h-auto"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="text-white text-sm font-medium">
                Pronto a superare il tuo colloquio Java?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppIntroduction;
