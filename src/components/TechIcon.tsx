"use client";

import React from "react";
import {
  Atom,
  Boxes,
  Braces,
  Cloud,
  Cpu,
  CreditCard,
  Database,
  Flame,
  GitBranch,
  Layers,
  Radio,
  Rocket,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wind,
} from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
}

export default function TechIcon({ name, className = "w-14 h-14" }: TechIconProps) {
  switch (name) {
    case "react":
      return <Atom className={className} strokeWidth={1.5} />;
    case "nextjs":
      return (
        <span className="font-black italic text-5xl tracking-tighter leading-none select-none">
          N<span className="text-3xl font-normal">/</span>
        </span>
      );
    case "typescript":
      return (
        <span className="font-black text-4xl tracking-tighter border-[3px] border-current px-2.5 py-1 leading-none select-none">
          TS
        </span>
      );
    case "tailwind":
      return <Wind className={className} strokeWidth={1.5} />;
    case "flutter":
      return <Smartphone className={className} strokeWidth={1.5} />;
    case "streamlit":
      return <Sparkles className={className} strokeWidth={1.5} />;
    case "django":
      return (
        <span className="font-black text-4xl tracking-tighter leading-none select-none">
          dj
        </span>
      );
    case "websocket":
      return <Radio className={className} strokeWidth={1.5} />;
    case "node":
      return <Server className={className} strokeWidth={1.5} />;
    case "postgres":
      return <Database className={className} strokeWidth={1.5} />;
    case "mongo":
      return <Layers className={className} strokeWidth={1.5} />;
    case "llm":
      return <Cpu className={className} strokeWidth={1.5} />;
    case "git":
      return <GitBranch className={className} strokeWidth={1.5} />;
    case "cloud":
      return <Cloud className={className} strokeWidth={1.5} />;
    case "firebase":
      return <Flame className={className} strokeWidth={1.5} />;
    case "payment":
      return <CreditCard className={className} strokeWidth={1.5} />;
    case "auth":
      return <ShieldCheck className={className} strokeWidth={1.5} />;
    case "deploy":
      return <Rocket className={className} strokeWidth={1.5} />;
    case "code":
      return <Braces className={className} strokeWidth={1.5} />;
    case "boxes":
      return <Boxes className={className} strokeWidth={1.5} />;
    default:
      return <Terminal className={className} strokeWidth={1.5} />;
  }
}
