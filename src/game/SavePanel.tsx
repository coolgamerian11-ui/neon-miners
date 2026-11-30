import { useRef, useState } from "react";

export function SavePanel({ saveKey }: { saveKey: string }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  function exportSave() {
    const raw = localStorage.getItem(saveKey);
    if (!raw) { setMsg("No save found yet — play a few seconds first."); return; }
    const blob = new Blob([JSON.stringify({ game: "coinminers", version: 3, exportedAt: Date.now(), data: JSON.parse(raw) }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `coinminers-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
    setMsg("Backup downloaded.");
  }

  async function importSave(file: File) {
    try {
      const parsed = JSON.parse(await file.text());
      const data = parsed?.game === "coinminers" ? parsed.data : parsed;
      if (!data || typeof data !== "object" || typeof data.btc !== "number" || !Array.isArray(data.owned)) {
        setMsg("That file isn't a Coinminers backup."); return;
      }
      if (!confirm("Replace your current progress with this backup?")) return;
      localStorage.setItem(saveKey, JSON.stringify({ ...data, lastPlayed: Date.now() }));
      // Skip the unload auto-save so the restored backup isn't overwritten.
      (window as unknown as { __cmRestoring?: boolean }).__cmRestoring = true;
      window.location.reload();
    } catch { setMsg("Couldn't read that file."); }
  }

  return (
    <div className="p-3 space-y-3">
      <h2 className="font-pixel text-[11px] text-neon-cyan">▤ SAVES</h2>
      <div className="font-mono-pixel text-[14px] text-muted-foreground">
        Your progress auto-saves in this browser. Export a backup file to keep it safe or move it to another device.
      </div>
      <div className="metal-panel p-3">
        <div className="font-pixel text-[10px] text-neon-green mb-1">⇩ EXPORT BACKUP</div>
        <div className="font-mono-pixel text-[12px] text-muted-foreground mb-3">Downloads your current progress as a file.</div>
        <button onClick={exportSave} className="btn-buy px-4 py-2 font-pixel text-[10px]">EXPORT ▶</button>
      </div>
      <div className="metal-panel p-3">
        <div className="font-pixel text-[10px] text-neon-orange mb-1">⇧ RESTORE BACKUP</div>
        <div className="font-mono-pixel text-[12px] text-muted-foreground mb-3">Load a backup file. This replaces your current progress.</div>
        <button onClick={() => fileRef.current?.click()} className="btn-buy px-4 py-2 font-pixel text-[10px]">RESTORE ▶</button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) importSave(f); e.target.value = ""; }} />
      </div>
      {msg && <div className="font-mono-pixel text-[13px] text-neon-cyan">{msg}</div>}
    </div>
  );
}
