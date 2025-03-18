import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Sun, Moon, Type, Code } from "lucide-react";

interface DisplaySettingsProps {
  syntaxHighlighting?: boolean;
  theme?: "light" | "dark" | "system";
  fontSize?: "small" | "medium" | "large";
  onSyntaxHighlightingChange?: (enabled: boolean) => void;
  onThemeChange?: (theme: "light" | "dark" | "system") => void;
  onFontSizeChange?: (size: "small" | "medium" | "large") => void;
}

const DisplaySettings = ({
  syntaxHighlighting = true,
  theme = "system",
  fontSize = "medium",
  onSyntaxHighlightingChange = () => {},
  onThemeChange = () => {},
  onFontSizeChange = () => {},
}: DisplaySettingsProps) => {
  const [syntaxHighlightingEnabled, setSyntaxHighlightingEnabled] =
    useState(syntaxHighlighting);
  const [currentTheme, setCurrentTheme] = useState(theme);
  const [currentFontSize, setCurrentFontSize] = useState(fontSize);

  const handleSyntaxHighlightingChange = (checked: boolean) => {
    setSyntaxHighlightingEnabled(checked);
    onSyntaxHighlightingChange(checked);
  };

  const handleThemeChange = (value: string) => {
    const newTheme = value as "light" | "dark" | "system";
    setCurrentTheme(newTheme);
    onThemeChange(newTheme);
  };

  const handleFontSizeChange = (value: string) => {
    const newSize = value as "small" | "medium" | "large";
    setCurrentFontSize(newSize);
    onFontSizeChange(newSize);
  };

  return (
    <Card className="w-full bg-background">
      <CardHeader>
        <CardTitle className="text-xl">Impostazioni Display</CardTitle>
        <CardDescription>
          Personalizza l'aspetto del Simulatore di Colloquio Java
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Code className="h-5 w-5 text-primary" />
            <div>
              <Label
                htmlFor="syntax-highlighting"
                className="text-base font-medium"
              >
                Evidenziazione Sintassi
              </Label>
              <p className="text-sm text-muted-foreground">
                Abilita l'evidenziazione della sintassi per esempi di codice e
                editor
              </p>
            </div>
          </div>
          <Switch
            id="syntax-highlighting"
            checked={syntaxHighlightingEnabled}
            onCheckedChange={handleSyntaxHighlightingChange}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {currentTheme === "dark" ? (
              <Moon className="h-5 w-5 text-primary" />
            ) : (
              <Sun className="h-5 w-5 text-primary" />
            )}
            <div>
              <Label htmlFor="theme-selector" className="text-base font-medium">
                Tema
              </Label>
              <p className="text-sm text-muted-foreground">
                Scegli tra tema chiaro, scuro o di sistema
              </p>
            </div>
          </div>
          <Select value={currentTheme} onValueChange={handleThemeChange}>
            <SelectTrigger id="theme-selector" className="w-[180px]">
              <SelectValue placeholder="Seleziona tema" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">Chiaro</SelectItem>
              <SelectItem value="dark">Scuro</SelectItem>
              <SelectItem value="system">Sistema</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Type className="h-5 w-5 text-primary" />
            <div>
              <Label
                htmlFor="font-size-selector"
                className="text-base font-medium"
              >
                Dimensione Carattere
              </Label>
              <p className="text-sm text-muted-foreground">
                Regola la dimensione del carattere per una migliore leggibilità
              </p>
            </div>
          </div>
          <Select value={currentFontSize} onValueChange={handleFontSizeChange}>
            <SelectTrigger id="font-size-selector" className="w-[180px]">
              <SelectValue placeholder="Seleziona dimensione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Piccolo</SelectItem>
              <SelectItem value="medium">Medio</SelectItem>
              <SelectItem value="large">Grande</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};

export default DisplaySettings;
