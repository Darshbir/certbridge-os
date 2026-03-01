import { NextResponse } from "next/server";
import { z } from "zod";
import { delay, randInt } from "@/lib/api-helpers";
import { CERTS } from "@/data/certs";
import type { EligibilityRequest, EligibilityResponse } from "@/types/api";

const schema = z.object({
  certId: z.string().min(1),
  currentCerts: z.array(z.string()),
});

/**
 * Eligibility Agent — checks prerequisites against cert metadata.
 * POST /api/agents/eligibility
 */
export async function POST(req: Request) {
  await delay(randInt(200, 400));

  let body: EligibilityRequest;
  try {
    const raw = await req.json();
    body = schema.parse(raw) as EligibilityRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid eligibility input." },
      { status: 400 },
    );
  }

  const cert = CERTS.find((c) => c.id === body.certId);
  if (!cert) {
    return NextResponse.json(
      { error: `Unknown cert: ${body.certId}` },
      { status: 404 },
    );
  }

  const held = new Set(body.currentCerts.map((c) => c.toLowerCase()));
  const missingPrereqs = cert.prerequisites.filter(
    (p) => !held.has(p.toLowerCase()),
  );
  const eligible = missingPrereqs.length === 0;

  const recommendations: string[] = [];
  if (!eligible) {
    for (const pid of missingPrereqs) {
      const prereqCert = CERTS.find((c) => c.id === pid);
      if (prereqCert) {
        recommendations.push(
          `Complete ${prereqCert.name} before attempting ${cert.name}.`,
        );
      }
    }
  } else {
    recommendations.push(
      `You meet all prerequisites for ${cert.name}. Good to go!`,
    );
  }

  const response: EligibilityResponse = {
    eligible,
    prereqs: missingPrereqs,
    recommendations,
  };

  return NextResponse.json(response);
}
