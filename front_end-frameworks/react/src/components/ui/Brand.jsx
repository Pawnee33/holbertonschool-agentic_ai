import { BrainCircuit } from "lucide-react";

function Brand({ href = "#top" }) {
  return (
    <a className="flex flex-row justify-center items-center gap-2" href={href}>
      <div className="w-7 h-7 flex flex-row justify-center items-center text-xs font-black bg-violet-500 rounded-lg shadow-lg shadow-violet-500/40">
        <BrainCircuit className="w-4 h-4" color="white" />
      </div>
      <span className="text-white text-sm font-bold">Agentic AI</span>
    </a>
  );
}

export default Brand;
