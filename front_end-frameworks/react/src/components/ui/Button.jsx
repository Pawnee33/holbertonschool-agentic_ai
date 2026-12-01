function Button({ children, href, variant = "primary" }) {
  let classStyle = "px-4 py-2 font-semibold rounded-md text-violet-50 TransitionEvent";

  if (variant === "primary") {
    classStyle += " bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40";
  }

    if (variant === "secondary") {
    classStyle += " border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40";
  }

  return (
    <a className={classStyle} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default Button;
