import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const { handle, questId, proof } = await req.json();
  if (!handle || !questId || !proof) {
    return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
  }

  const user = await prisma.user.upsert({
    where: { handle },
    create: { handle },
    update: {}
  });

  const quest = await prisma.quest.findUnique({ where: { id: questId }});
  if (!quest) return new Response(JSON.stringify({ error: "Quest not found" }), { status: 404 });

  const sub = await prisma.submission.create({
    data: { userId: user.id, questId: quest.id, proof }
  });

  return Response.json({ ok: true, submissionId: sub.id });
}
