"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

interface Command {
  cmd: string;
  output: string;
  duration?: string;
}

const commands: Command[] = [
  { cmd: "npm install gangniaga-sdk", output: "Installing dependencies..." },
  { cmd: "npx gangniaga init", output: "Initializing project configuration..." },
  { cmd: "gangniaga deploy --production", output: "Deploying to production..." },
];

export const HeroTerminal = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [completedLines, setCompletedLines] = useState<Command[]>([]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (currentLine < commands.length) {
      const command = commands[currentLine];

      if (typedText.length < command.cmd.length) {
        timeout = setTimeout(() => {
          setTypedText(command.cmd.slice(0, typedText.length + 1));
        }, 50);
      } else if (!showOutput) {
        timeout = setTimeout(() => {
          setShowOutput(true);
        }, 500);
      } else {
        timeout = setTimeout(() => {
          const duration = (Math.random() * 0.5 + 0.1).toFixed(2);
          setCompletedLines((prev) => [...prev, { ...command, duration }]);
          setCurrentLine((prev) => prev + 1);
          setTypedText("");
          setShowOutput(false);
        }, 800);
      }
    } else {
       // Loop back
       timeout = setTimeout(() => {
         setCompletedLines([]);
         setCurrentLine(0);
       }, 3000);
    }

    return () => clearTimeout(timeout);
  }, [currentLine, typedText, showOutput]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-gang-surface/90 font-mono text-sm shadow-2xl backdrop-blur-xl"
    >
      <div className="flex items-center justify-between border-b border-white/5 bg-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <div className="h-3 w-3 rounded-full bg-green-500/80" />
        </div>
        <div className="text-xs text-text-dim">gangniaga-cli — zsh</div>
        <Terminal className="h-4 w-4 text-text-dim" />
      </div>
      <div className="p-4 h-64 overflow-y-auto">
        {completedLines.map((line, i) => (
          <div key={i} className="mb-4">
            <div className="flex items-center gap-2 text-gang-cyan">
              <span className="text-pink-500">➜</span>
              <span>~</span>
              <span className="text-text-titanium">{line.cmd}</span>
            </div>
            <div className="mt-1 text-text-slate">{line.output}</div>
            {line.duration && (
              <div className="mt-1 text-green-500">✔ Done in {line.duration}s</div>
            )}
          </div>
        ))}

        {currentLine < commands.length && (
          <div>
            <div className="flex items-center gap-2 text-gang-cyan">
              <span className="text-pink-500">➜</span>
              <span>~</span>
              <span className="text-text-titanium">
                {typedText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block h-4 w-2 translate-y-0.5 bg-gang-cyan"
                />
              </span>
            </div>
            {showOutput && (
              <div className="mt-1 text-text-slate">
                {commands[currentLine].output}
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};
