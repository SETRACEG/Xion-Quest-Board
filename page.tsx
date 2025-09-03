import Link from "next/link";
import { prisma } from "@/lib/db";

async function getTop() {
  const users = await prisma.user.findMany({
    orderBy: { xp: "desc" },
    take: 10,
    select: { handle: true, xp: true }
  });
  return users;
}

export default async function HomePage() {
  const top = await getTop();
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border p-8 text-center bg-gradient-to-b from-white to-gray-50">
        <h1 className="text-3xl font-bold">XION Quest Board</h1>
        <p className="text-gray-600 mt-2">Complete community tasks earn XP and unlock badges. Built for the XION ecosystem.</p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <Link href="/quests" className="rounded-xl bg-gray-900 text-white px-4 py-2">View Quests</Link>
          <Link href="/admin" className="rounded-xl border px-4 py-2">Admin</Link>
        </div>
      </section>

      <section className="rounded-3xl border p-6">
        <h2 className="text-xl font-semibold">Leaderboard</h2>
        <ol className="mt-4 space-y-2">
          {top.length === 0 && <p className="text-sm text-gray-500">No users yet</p>}
          {top.map((u, i) => (
            <li key={u.handle} className="flex items-center justify-between border rounded-xl px-4 py-2">
              <span className="font-medium">{i+1}. {u.handle}</span>
              <span className="text-sm">{u.xp} XP</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border p-6">
        <h2 className="text-xl font-semibold">XION Walletless Onboarding</h2>
        <p className="text-sm text-gray-600 mt-2">
          This starter ships without wallet integration to keep setup simple. Later add XION Abstraxion to enable social login and gasless tx.
        </p>
        <ul className="list-disc pl-6 text-sm text-gray-600 mt-2">
          <li>Docs: Add Abstraxion for web to support walletless accounts and fee abstraction.</li>
          <li>Then verify submissions on-chain or award on-chain badges.</li>
        </ul>
      </section>
    </div>
  );
}
