function SocialLink({ href, label, iconName }) {
  return (
    <a className="flex flex-row justify-center items-center w-8 h-8 rounded-md bg-slate-950 hover:bg-violet-500 border border-slate-800 shadow-xl shadow-slate-950/40 hover:shadow-violet-500/40 transition" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <i className={iconName}></i>
    </a>
  );
}

export default SocialLink;
