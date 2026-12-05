import fs from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_PORTFOLIO_DATA } from "@/data/default-portfolio";
import { ContactInquiry, PortfolioData } from "@/types/portfolio";

const STORE_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(STORE_DIR, "portfolio-store.json");

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

async function readLocalStore(): Promise<PortfolioData> {
  try {
    const raw = (await fs.readFile(STORE_FILE, "utf8")).replace(/^\uFEFF/, "");
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile ?? {}) },
      about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about ?? {}) },
      settings: { ...DEFAULT_PORTFOLIO_DATA.settings, ...(parsed.settings ?? {}) },
      projects: parsed.projects ?? DEFAULT_PORTFOLIO_DATA.projects,
      skills: parsed.skills ?? DEFAULT_PORTFOLIO_DATA.skills,
      experience: parsed.experience ?? DEFAULT_PORTFOLIO_DATA.experience,
      education: parsed.education ?? DEFAULT_PORTFOLIO_DATA.education,
      certifications: parsed.certifications ?? DEFAULT_PORTFOLIO_DATA.certifications,
      achievements: parsed.achievements ?? DEFAULT_PORTFOLIO_DATA.achievements,
      services: parsed.services ?? DEFAULT_PORTFOLIO_DATA.services,
      inquiries: parsed.inquiries ?? [],
    };
  } catch {
    await writeLocalStore(DEFAULT_PORTFOLIO_DATA);
    return DEFAULT_PORTFOLIO_DATA;
  }
}

async function writeLocalStore(data: PortfolioData): Promise<void> {
  await fs.mkdir(STORE_DIR, { recursive: true });
  const payload: PortfolioData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(STORE_FILE, JSON.stringify(payload, null, 2), "utf8");
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("portfolio_state")
        .select("payload")
        .eq("id", "primary")
        .maybeSingle();

      if (!error && data?.payload) {
        return {
          ...DEFAULT_PORTFOLIO_DATA,
          ...(data.payload as Partial<PortfolioData>),
        };
      }
    } catch {
      // Fall back to local store if Supabase table hasn't been initialized yet
    }
  }
  return readLocalStore();
}

export async function savePortfolioData(data: PortfolioData): Promise<PortfolioData> {
  const updated: PortfolioData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };

  await writeLocalStore(updated);

  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      await supabase.from("portfolio_state").upsert({
        id: "primary",
        payload: updated,
        updated_at: updated.updatedAt,
      });
    } catch {
      // Local store already persisted
    }
  }

  return updated;
}

export async function appendContactInquiry(inquiry: ContactInquiry): Promise<void> {
  const current = await getPortfolioData();
  const next: PortfolioData = {
    ...current,
    inquiries: [inquiry, ...(current.inquiries ?? [])],
  };
  await savePortfolioData(next);

  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      await supabase.from("contact_inquiries").insert({
        id: inquiry.id,
        name: inquiry.name,
        email: inquiry.email,
        company: inquiry.company,
        opportunity_type: inquiry.opportunityType,
        subject: inquiry.subject,
        message: inquiry.message,
        status: inquiry.status,
        email_delivered: inquiry.emailDelivered,
        created_at: inquiry.createdAt,
      });
    } catch {
      // Already saved in primary state
    }
  }
}

