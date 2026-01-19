import { NavLink } from "react-router-dom";
import { useUser } from "../state/userStore";

export default function Sidebar() {
  const { role } = useUser();

  return (
    <aside className="w-64 bg-neutral-900 border-r border-neutral-800 p-4">
      <h1 className="text-xl font-bold mb-6 italic text-orange-600">BLACK INFERNO</h1>
      <nav className="flex flex-col gap-2">
        <NavLink to="/" className="p-2 hover:bg-white/5 rounded">Dashboard</NavLink>
        <NavLink to="/war" className="p-2 hover:bg-white/5 rounded">War Intel</NavLink>
        <NavLink to="/notes" className="p-2 hover:bg-white/5 rounded">Notes</NavLink>
        <NavLink to="/payouts" className="p-2 hover:bg-white/5 rounded">Payouts</NavLink>

        {(role === "OFFICER" || role === "LEADER") && (
          <div className="pt-4 mt-4 border-t border-neutral-800">
            <p className="text-[10px] uppercase tracking-widest text-neutral-500 mb-2">Command</p>
            <NavLink to="/admin" className="p-2 hover:bg-orange-600/20 text-orange-500 rounded block">Admin Panel</NavLink>
          </div>
        )}
      </nav>
    </aside>
  );
}