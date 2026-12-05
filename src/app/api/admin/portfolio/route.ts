import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { getPortfolioData, savePortfolioData } from "@/lib/store";
import { PortfolioData } from "@/types/portfolio";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getPortfolioData();
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const incoming = (await req.json()) as PortfolioData;
    if (!incoming || !incoming.profile || !Array.isArray(incoming.projects)) {
      return NextResponse.json({ error: "Invalid portfolio payload." }, { status: 400 });
    }

    const saved = await savePortfolioData(incoming);
    revalidatePath("/");
    revalidatePath("/resume");
    revalidatePath("/projects/[slug]", "page");

    return NextResponse.json({ ok: true, data: saved });
  } catch {
    return NextResponse.json({ error: "Failed to save portfolio data." }, { status: 500 });
  }
}

