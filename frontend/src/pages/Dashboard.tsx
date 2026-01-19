export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {["Respect", "Chain", "Members Online", "Hospitalized"].map((label) => (
        <div key={label} className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 shadow-lg">
          <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">{label}</p>
          <p className="text-3xl font-black text-white">--</p>
        </div>
      ))}
    </div>
  );
}