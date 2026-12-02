import SectionBadge from "../ui/SectionBadge.jsx";
import Button from "../ui/Button.jsx";
import StatCard from "../cards/StatCard.jsx";

function Hero() {
  const statsarea = [
    {
      value: "10K+",
      title: "Active agents"
    },
    {
      value: "99.9%",
      title: "Uptime"
    },
    {
      value: "50M+",
      title: "Tasks automated"
    },
    {
      value: "24/7",
      title: "Support"
    },
  ];

  return (
    <section id="hero-section" className="relative pt-36 pb-24 flex flex-col justify-center items-center border-b border-slate-900 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 hero-background"></div>
      <div className="absolute inset-0 hero-linear-background bg-size-[72px_72px] opacity-30"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-black"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>

      <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <SectionBadge>The future of coding</SectionBadge>

        <h1 className="text-5xl md:text-7xl text-slate-50 font-black tracking-tight leading-none">
          Build smarter workflows
          <span className="block text-violet-300">with Agentic AI</span>
        </h1>

        <p className="max-w-2xl text-sm md:text-base text-slate-300">
          Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.
        </p>

        <div className="flex flex-col mt-8 sm:flex-row justify-center items-center gap-4">
          <Button href="https://www.holbertonschool.fr/">
            Start learning with Holberton School →
          </Button>

          <Button href="https://www.holbertonschool.fr/methodologie" variant="secondary">
            Methodology
          </Button>

        </div>

        <div className="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsarea.map(function (statarea) {
            return (
              <StatCard key={statarea.title} value={statarea.value} title={statarea.title} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Hero;
