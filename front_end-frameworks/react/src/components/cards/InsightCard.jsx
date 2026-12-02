function InsightCard({ insight, index }) {
  let insightClassStyle = "group relative min-h-80 rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40 overflow-hidden";

  if (index === 0) {
    insightClassStyle = "group relative min-h-80 sm:col-span-2 rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40 overflow-hidden";
  }

  return (
    <article className={insightClassStyle}>
      <img className="absolute inset-0 w-full h-full object-cover opacity-50 transition duration-500 group-hover:scale-110 group-hover:opacity-75" src={insight.image} alt={insight.title} />
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/70 to-transparent"></div>
      <div className="relative min-h-80 p-6 flex flex-col justify-end items-start text-start z-10">
        <span className="flex flex-row justify-center items-center text-xs text-violet-300 rounded-full px-4 py-2 gap-2 bg-violet-500/10 border border-violet-500/20">{insight.category}</span>
        <h3 className="mt-2 text-2xl font-bold">{insight.title}</h3>
        <p className="max-w-sm mt-1 text-sm text-slate-500">{insight.description}</p>
      </div>
    </article>
  );
}

export default InsightCard;
