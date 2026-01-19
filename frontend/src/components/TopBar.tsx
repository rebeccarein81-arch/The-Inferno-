import { useUser } from "../state/userStore";

export default function TopBar() {
  const { username, role } = useUser();

  return (
    <header className="h-16 bg-neutral-900/50 backdrop-blur-md border-b border-neutral-800 flex items-center justify-between px-8">
      <div className="flex items-center gap-4">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
        </span>
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">
          System Status: Operational
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest leading-none mb-1">{role}</p>
          <p className="text-sm font-black text-white uppercase tracking-tighter leading-none">{username}</p>
        </div>
        <div className="h-8 w-8 bg-neutral-800 border border-neutral-700 rounded-full flex items-center justify-center text-xs font-bold text-neutral-400">
          {username.charAt(0)}
        </div>
      </div>
    </header>
  );
}