function SectionTitle({ children, highlight, size = "default" }) {
  let classTitle = "max-w-4xl text-slate-50 font-black tracking-tight leading-none";

  if (size === "default") {
    classTitle += " text-4xl md:text-5xl";
  }

  if (size === "large") {
    classTitle += " text-5xl md:text-7xl";
  }

  return (
    <h2 className={classTitle}>
      {children}

    {highlight && (
      <span className="block text-violet-300">
        {highlight}
      </span>
    )}
    </h2>
  );
}

export default SectionTitle;
