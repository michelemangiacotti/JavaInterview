import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Play, BarChart2, Settings } from "lucide-react";

interface ActionPanelProps {
  onStartSession?: () => void;
  onViewProgress?: () => void;
  onOpenSettings?: () => void;
}

const ActionPanel = ({
  onStartSession = () => {},
  onViewProgress = () => {},
  onOpenSettings = () => {},
}: ActionPanelProps) => {
  const navigate = useNavigate();

  const handleStartSession = () => {
    // Either use the provided callback or navigate programmatically
    onStartSession();
    navigate("/interview");
  };

  const handleViewProgress = () => {
    onViewProgress();
    navigate("/progress");
  };

  const handleOpenSettings = () => {
    onOpenSettings();
    navigate("/settings");
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-background">
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Pronto per esercitarti?
          </CardTitle>
          <CardDescription className="text-center">
            Scegli un'opzione qui sotto per iniziare la tua preparazione al
            colloquio Java
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
          <Button
            onClick={handleStartSession}
            className="h-32 flex flex-col items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            variant="default"
          >
            <Play size={24} />
            <span className="font-semibold">Inizia Nuova Sessione</span>
            <span className="text-xs">
              Inizia una nuova pratica di colloquio
            </span>
          </Button>

          <Button
            onClick={handleViewProgress}
            className="h-32 flex flex-col items-center justify-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            variant="secondary"
          >
            <BarChart2 size={24} />
            <span className="font-semibold">Visualizza Progressi</span>
            <span className="text-xs">
              Controlla la cronologia delle prestazioni
            </span>
          </Button>

          <Button
            onClick={handleOpenSettings}
            className="h-32 flex flex-col items-center justify-center gap-2 bg-muted hover:bg-muted/90 text-muted-foreground"
            variant="outline"
          >
            <Settings size={24} />
            <span className="font-semibold">Impostazioni</span>
            <span className="text-xs">Personalizza la tua esperienza</span>
          </Button>
        </CardContent>
        <CardFooter className="flex justify-center pb-6">
          <p className="text-sm text-muted-foreground">
            La pratica rende perfetti! La simulazione regolare di colloqui
            migliora la tua sicurezza e le tue competenze.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ActionPanel;
