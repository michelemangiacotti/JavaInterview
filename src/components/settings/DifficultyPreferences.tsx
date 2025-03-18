import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/card";
import { Slider } from "../ui/slider";
import { Switch } from "../ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Save, RefreshCw } from "lucide-react";

interface DifficultyPreferencesProps {
  defaultDifficulty?: string;
  enableAdvancedTopics?: boolean;
  questionCategories?: string[];
  questionDensity?: number;
  onSave?: (preferences: DifficultyPreferencesData) => void;
}

interface DifficultyPreferencesData {
  defaultDifficulty: string;
  enableAdvancedTopics: boolean;
  questionCategories: string[];
  questionDensity: number;
}

const DifficultyPreferences: React.FC<DifficultyPreferencesProps> = ({
  defaultDifficulty = "Medium",
  enableAdvancedTopics = false,
  questionCategories = [
    "Core Java",
    "OOP Concepts",
    "Collections",
    "Exception Handling",
    "Multithreading",
  ],
  questionDensity = 50,
  onSave = () => {},
}) => {
  const [difficulty, setDifficulty] = useState<string>(defaultDifficulty);
  const [advancedTopics, setAdvancedTopics] =
    useState<boolean>(enableAdvancedTopics);
  const [selectedCategories, setSelectedCategories] =
    useState<string[]>(questionCategories);
  const [density, setDensity] = useState<number>(questionDensity);

  const allCategories = [
    "Core Java",
    "OOP Concepts",
    "Collections",
    "Exception Handling",
    "Multithreading",
    "Java 8 Features",
    "Design Patterns",
    "Spring Framework",
    "Hibernate/JPA",
    "Testing (JUnit/Mockito)",
    "Build Tools (Maven/Gradle)",
    "Algorithms & Data Structures",
  ];

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category],
    );
  };

  const handleSave = () => {
    const preferences: DifficultyPreferencesData = {
      defaultDifficulty: difficulty,
      enableAdvancedTopics: advancedTopics,
      questionCategories: selectedCategories,
      questionDensity: density,
    };
    onSave(preferences);
  };

  const handleReset = () => {
    setDifficulty("Medium");
    setAdvancedTopics(false);
    setSelectedCategories([
      "Core Java",
      "OOP Concepts",
      "Collections",
      "Exception Handling",
      "Multithreading",
    ]);
    setDensity(50);
  };

  return (
    <Card className="w-full bg-white">
      <CardHeader>
        <CardTitle>Preferenze di Difficoltà</CardTitle>
        <CardDescription>
          Personalizza il livello di difficoltà e le categorie di domande per le
          tue sessioni di colloquio.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="default-difficulty">
            Livello di Difficoltà Predefinito
          </Label>
          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger id="default-difficulty">
              <SelectValue placeholder="Seleziona difficoltà" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Easy">Facile</SelectItem>
              <SelectItem value="Medium">Medio</SelectItem>
              <SelectItem value="Hard">Difficile</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="advanced-topics"
            checked={advancedTopics}
            onCheckedChange={setAdvancedTopics}
          />
          <Label htmlFor="advanced-topics">Abilita Argomenti Avanzati</Label>
        </div>

        <div className="space-y-2">
          <Label>Densità delle Domande</Label>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Meno</span>
            <Slider
              value={[density]}
              min={10}
              max={100}
              step={10}
              onValueChange={(values) => setDensity(values[0])}
              className="flex-1"
            />
            <span className="text-sm text-gray-500">Più</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Attuale: {density}% (Approssimativamente {Math.round(density / 10)}{" "}
            domande per sessione)
          </p>
        </div>

        <div className="space-y-2">
          <Label className="block mb-2">Categorie di Domande</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {allCategories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category}`}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => handleCategoryToggle(category)}
                />
                <Label htmlFor={`category-${category}`} className="text-sm">
                  {category}
                </Label>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Selezionate: {selectedCategories.length} di {allCategories.length}{" "}
            categorie
          </p>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={handleReset}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Ripristina Predefiniti
        </Button>
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Salva Preferenze
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DifficultyPreferences;
