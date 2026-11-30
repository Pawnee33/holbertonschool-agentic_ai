import { Bot } from "lucide-react";
import Header from "./components/layout/Header";

function App() {
  return (
    <>
    <Header />
     <h1 className="flex text-2xl text-red-500 justify-center items-center m-8">Mon super projet React !!!</h1>
     <div className="flex justify-center items-center m-2">
      <Bot className="size-24 text-emerald-600" />
     </div>
     <h2 className="flex text-4xl text-blue-950 justify-center items-center m-3">Agentic AI</h2>
    </>
  );
}

export default App;
