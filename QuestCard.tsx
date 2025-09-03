import Link from "next/link";
import type { Quest } from "@prisma/client";

export function QuestCard({ quest }: { quest: Quest }) {
  return (
    <div className="rounded-2xl border p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{quest.title}</h3>
        <span className="text-xs bg-gray-900 text-white px-3 py-1 rounded-full">{quest.xp} XP</span>
      </div>
      <p className="text-sm mt-2 text-gray-600">{quest.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-gray-500">Category: {quest.category}</span>
        <Link href={`/quests?submit=${quest.id}`} className="text-sm underline">Submit</Link>
      </div>
    </div>
  );
}
