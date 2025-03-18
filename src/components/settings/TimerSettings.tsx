import React, { useState } from "react";
import { Clock, AlertTriangle } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/card";
import { Slider } from "../ui/slider";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

interface TimerSettingsProps {
  defaultQuestionTime?: number;
  warningThreshold?: number;
  enableSoundAlerts?: boolean;
  enableVisualWarnings?: boolean;
  onSave?: (settings: {
    questionTime: number;
    warningThreshold: number;
    soundAlerts: boolean;
    visualWarnings: boolean;
  }) => void;
}

const TimerSettings = ({
  defaultQuestionTime = 300, // 5 minutes in seconds
  warningThreshold = 60, // 1 minute warning in seconds
  enableSoundAlerts = true,
  enableVisualWarnings = true,
  onSave = () => {},
}: TimerSettingsProps) => {
  const [questionTime, setQuestionTime] = useState(defaultQuestionTime);
  const [warningTime, setWarningTime] = useState(warningThreshold);
  const [soundAlerts, setSoundAlerts] = useState(enableSoundAlerts);
  const [visualWarnings, setVisualWarnings] = useState(enableVisualWarnings);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleSave = () => {
    onSave({
      questionTime,
      warningThreshold: warningTime,
      soundAlerts,
      visualWarnings,
    });
  };

  return (
    <Card className="w-full bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Impostazioni Timer
        </CardTitle>
        <CardDescription>
          Configura quanto tempo viene assegnato per ogni domanda e imposta le
          soglie di avviso.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label htmlFor="question-time">Tempo per Domanda</Label>
              <span className="text-sm font-medium">
                {formatTime(questionTime)}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Slider
                id="question-time"
                min={60}
                max={600}
                step={30}
                value={[questionTime]}
                onValueChange={(value) => setQuestionTime(value[0])}
                className="flex-1"
              />
              <Input
                type="number"
                min={1}
                max={10}
                value={Math.floor(questionTime / 60)}
                onChange={(e) => setQuestionTime(Number(e.target.value) * 60)}
                className="w-20"
              />
              <span className="text-sm">min</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Imposta il tempo consentito per ogni domanda (1-10 minuti).
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label htmlFor="warning-time" className="flex items-center gap-1">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Soglia di Avviso
              </Label>
              <span className="text-sm font-medium">
                {formatTime(warningTime)}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Slider
                id="warning-time"
                min={10}
                max={120}
                step={5}
                value={[warningTime]}
                onValueChange={(value) => setWarningTime(value[0])}
                className="flex-1"
              />
              <Input
                type="number"
                min={10}
                max={120}
                value={warningTime}
                onChange={(e) => setWarningTime(Number(e.target.value))}
                className="w-20"
              />
              <span className="text-sm">sec</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Imposta quando mostrare gli avvisi di tempo prima della scadenza
              del timer (10-120 secondi).
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sound-alerts">Avvisi Sonori</Label>
              <p className="text-xs text-muted-foreground">
                Riproduci notifiche sonore quando il timer sta per scadere.
              </p>
            </div>
            <Switch
              id="sound-alerts"
              checked={soundAlerts}
              onCheckedChange={setSoundAlerts}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="visual-warnings">Avvisi Visivi</Label>
              <p className="text-xs text-muted-foreground">
                Mostra indicatori visivi quando il tempo sta per scadere.
              </p>
            </div>
            <Switch
              id="visual-warnings"
              checked={visualWarnings}
              onCheckedChange={setVisualWarnings}
            />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSave} className="ml-auto">
          Salva Impostazioni
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TimerSettings;
