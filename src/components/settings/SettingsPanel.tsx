import React from "react";
import { Settings, Save } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/card";
import { Button } from "../ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import TimerSettings from "./TimerSettings";
import DisplaySettings from "./DisplaySettings";
import DifficultyPreferences from "./DifficultyPreferences";

interface SettingsPanelProps {
  onSaveSettings?: (settings: SettingsData) => void;
  initialSettings?: SettingsData;
}

interface SettingsData {
  timer: {
    questionTime: number;
    warningThreshold: number;
    soundAlerts: boolean;
    visualWarnings: boolean;
  };
  display: {
    syntaxHighlighting: boolean;
    theme: "light" | "dark" | "system";
    fontSize: "small" | "medium" | "large";
  };
  difficulty: {
    defaultDifficulty: string;
    enableAdvancedTopics: boolean;
    questionCategories: string[];
    questionDensity: number;
  };
}

const defaultSettings: SettingsData = {
  timer: {
    questionTime: 300,
    warningThreshold: 60,
    soundAlerts: true,
    visualWarnings: true,
  },
  display: {
    syntaxHighlighting: true,
    theme: "system" as const,
    fontSize: "medium" as const,
  },
  difficulty: {
    defaultDifficulty: "Medium",
    enableAdvancedTopics: false,
    questionCategories: [
      "Core Java",
      "OOP Concepts",
      "Collections",
      "Exception Handling",
      "Multithreading",
    ],
    questionDensity: 50,
  },
};

class SettingsPanel extends React.Component<
  SettingsPanelProps,
  { settings: SettingsData; activeTab: string }
> {
  constructor(props: SettingsPanelProps) {
    super(props);
    this.state = {
      settings: props.initialSettings || defaultSettings,
      activeTab: "timer",
    };
  }

  handleTimerSettingsSave = (timerSettings: {
    questionTime: number;
    warningThreshold: number;
    soundAlerts: boolean;
    visualWarnings: boolean;
  }) => {
    this.setState({
      settings: {
        ...this.state.settings,
        timer: timerSettings,
      },
    });
  };

  handleDisplaySettingsChange = {
    syntaxHighlighting: (enabled: boolean) => {
      this.setState({
        settings: {
          ...this.state.settings,
          display: {
            ...this.state.settings.display,
            syntaxHighlighting: enabled,
          },
        },
      });
    },
    theme: (theme: "light" | "dark" | "system") => {
      this.setState({
        settings: {
          ...this.state.settings,
          display: {
            ...this.state.settings.display,
            theme,
          },
        },
      });
    },
    fontSize: (fontSize: "small" | "medium" | "large") => {
      this.setState({
        settings: {
          ...this.state.settings,
          display: {
            ...this.state.settings.display,
            fontSize,
          },
        },
      });
    },
  };

  handleDifficultyPreferencesSave = (preferences: {
    defaultDifficulty: string;
    enableAdvancedTopics: boolean;
    questionCategories: string[];
    questionDensity: number;
  }) => {
    this.setState({
      settings: {
        ...this.state.settings,
        difficulty: preferences,
      },
    });
  };

  handleSaveAllSettings = () => {
    if (this.props.onSaveSettings) {
      this.props.onSaveSettings(this.state.settings);
    }
  };

  setActiveTab = (value: string) => {
    this.setState({ activeTab: value });
  };

  render() {
    const { settings, activeTab } = this.state;

    return (
      <div className="w-full max-w-4xl mx-auto p-4 bg-background">
        <Card className="w-full">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Settings className="h-6 w-6 text-primary" />
              <CardTitle>Impostazioni Applicazione</CardTitle>
            </div>
            <CardDescription>
              Personalizza la tua esperienza con il Simulatore di Colloquio Java
              regolando queste impostazioni
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              value={activeTab}
              onValueChange={this.setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="timer">Timer</TabsTrigger>
                <TabsTrigger value="display">Display</TabsTrigger>
                <TabsTrigger value="difficulty">Difficoltà</TabsTrigger>
              </TabsList>
              <TabsContent value="timer" className="space-y-4">
                <TimerSettings
                  defaultQuestionTime={settings.timer.questionTime}
                  warningThreshold={settings.timer.warningThreshold}
                  enableSoundAlerts={settings.timer.soundAlerts}
                  enableVisualWarnings={settings.timer.visualWarnings}
                  onSave={this.handleTimerSettingsSave}
                />
              </TabsContent>
              <TabsContent value="display" className="space-y-4">
                <DisplaySettings
                  syntaxHighlighting={settings.display.syntaxHighlighting}
                  theme={settings.display.theme}
                  fontSize={settings.display.fontSize}
                  onSyntaxHighlightingChange={
                    this.handleDisplaySettingsChange.syntaxHighlighting
                  }
                  onThemeChange={this.handleDisplaySettingsChange.theme}
                  onFontSizeChange={this.handleDisplaySettingsChange.fontSize}
                />
              </TabsContent>
              <TabsContent value="difficulty" className="space-y-4">
                <DifficultyPreferences
                  defaultDifficulty={settings.difficulty.defaultDifficulty}
                  enableAdvancedTopics={
                    settings.difficulty.enableAdvancedTopics
                  }
                  questionCategories={settings.difficulty.questionCategories}
                  questionDensity={settings.difficulty.questionDensity}
                  onSave={this.handleDifficultyPreferencesSave}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button
              onClick={this.handleSaveAllSettings}
              className="flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              Salva Tutte le Impostazioni
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }
}

export default SettingsPanel;
