import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CodeEditorProps {
  initialCode?: string;
  language?: string;
  placeholder?: string;
  onCodeChange?: (code: string) => void;
  readOnly?: boolean;
  height?: string;
  className?: string;
}

const CodeEditor = ({
  initialCode = "// Write your Java code here\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Your implementation\n    }\n}",
  language = "java",
  placeholder = "Type your code here...",
  onCodeChange = () => {},
  readOnly = false,
  height = "350px",
  className = "",
}: CodeEditorProps) => {
  const [code, setCode] = useState<string>(initialCode);
  const [lineNumbers, setLineNumbers] = useState<number[]>(
    Array.from({ length: initialCode.split("\n").length }, (_, i) => i + 1),
  );

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newCode = e.target.value;
    setCode(newCode);
    onCodeChange(newCode);

    // Update line numbers
    const lineCount = newCode.split("\n").length;
    setLineNumbers(Array.from({ length: lineCount }, (_, i) => i + 1));
  };

  const handleReset = () => {
    setCode(initialCode);
    onCodeChange(initialCode);
    setLineNumbers(
      Array.from({ length: initialCode.split("\n").length }, (_, i) => i + 1),
    );
  };

  return (
    <div
      className={cn("flex flex-col w-full bg-gray-100 rounded-md", className)}
    >
      <div className="flex items-center justify-between bg-gray-200 px-4 py-2 rounded-t-md">
        <div className="text-sm font-medium">
          {language.toUpperCase()} Editor
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            disabled={readOnly}
          >
            Reset
          </Button>
        </div>
      </div>

      <div className="flex relative" style={{ height }}>
        {/* Line numbers */}
        <div className="bg-gray-200 text-gray-500 text-right p-2 select-none w-12 font-mono text-sm">
          {lineNumbers.map((num) => (
            <div key={num}>{num}</div>
          ))}
        </div>

        {/* Code editor */}
        <textarea
          value={code}
          onChange={handleCodeChange}
          placeholder={placeholder}
          className="flex-1 p-2 font-mono text-sm resize-none outline-none bg-gray-50 border-0"
          style={{ height: "100%", width: "calc(100% - 3rem)" }}
          readOnly={readOnly}
          spellCheck="false"
        />
      </div>

      <div className="flex justify-between items-center bg-gray-200 px-4 py-2 rounded-b-md text-xs text-gray-600">
        <div>{code.length} characters</div>
        <div>{lineNumbers.length} lines</div>
      </div>
    </div>
  );
};

export default CodeEditor;
