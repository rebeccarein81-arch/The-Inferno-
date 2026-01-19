export default function Payouts() {
  const factionBalance = "4,250,000,000";
  
  const pendingPayouts = [
    { name: "Vanguard", amount: "150,000,000", reason: "War Hits" },
    { name: "Reaper", amount: "45,000,000", reason: "OC Participation" }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-900/20 to-neutral-900 p-8 rounded-2xl border border-orange-600/20 shadow-2xl">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-500 mb-2">Vault Balance</p>
        <h2 className="text-4xl font-black text-white font-mono">${factionBalance}</h2>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-neutral-800 bg-neutral-800/30">
          <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400">Pending Distributions</h3>
        </div>
        <table className="w-full text-left text-sm">
          <tbody className="divide-y divide-neutral-800">
            {pendingPayouts.map((p) => (
              <tr key={p.name} className="hover:bg-white/5 transition">
                <td className="p-4 font-bold text-white uppercase tracking-tighter">{p.name}</td>
                <td className="p-4 text-neutral-500 italic">{p.reason}</td>
                <td className="p-4 text-right text-green-500 font-mono font-bold">${p.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}