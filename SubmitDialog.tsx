"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SubmitDialog() {
  const params = useSearchParams();
  const router = useRouter();
  const questId = params.get("submit");
  const open = !!questId;

  const [handle, setHandle] = useState("");
  const [proof, setProof] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string| null>(null);

  const close = () => {
    const sp = new URLSearchParams(Array.from(params.entries()));
    sp.delete("submit");
    router.replace(`/quests?${sp.toString()}`);
  };

  useEffect(() => {
    const saved = localStorage.getItem("handle");
    if (saved) setHandle(saved);
  }, []);

  const disabled = useMemo(() => !handle || !proof || loading, [handle, proof, loading]);

  async function submit() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle, questId, proof })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      localStorage.setItem("handle", handle);
      setMessage("Submitted for review");
      setProof("");
      setTimeout(close, 800);
    } catch (e:any) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center p-4" onClick={close}>
      <div className="bg-white rounded-2xl w-full max-w-md p-5 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-semibold">Submit Proof</h3>
        <p className="text-xs text-gray-600 mt-1">Enter your handle and a link or text proof.</p>
        <div className="mt-4 space-y-3">
          <input value={handle} onChange={(e)=>setHandle(e.target.value)} placeholder="Your handle" className="w-full border rounded-xl px-3 py-2"/>
          <textarea value={proof} onChange={(e)=>setProof(e.target.value)} placeholder="Paste link or write proof" rows={4} className="w-full border rounded-xl px-3 py-2"/>
          <button disabled={disabled} onClick={submit} className="w-full rounded-xl bg-gray-900 text-white py-2 disabled:opacity-50">
            {loading ? "Submitting..." : "Submit"}
          </button>
          {message && <p className="text-xs text-center mt-2">{message}</p>}
        </div>
      </div>
    </div>
  );
}
