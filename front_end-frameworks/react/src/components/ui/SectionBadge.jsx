function SectionBadge({ children }) {
  return (
    <p className="flex flex-row justify-center items-center gap-2 px-4 py-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
      <span className="block text-[8px]">{"\u2726"}</span>
        {children}
      <span className="block text-[8px]">{"\u2726"}</span>
    </p>
  );
}

export default SectionBadge;
