import { StudioReferral } from "@/features/marketing/studio-entry";
import { getTranslator } from "@/lib/i18n/server";
import { publicOrigin } from "@/features/marketing/public-origin";
import { headers } from "next/headers";
import { landingMetadata } from "@/features/marketing/metadata";
import GeneralLanding from "@/features/marketing/general/landing";
import WeddingLanding from "@/features/marketing/wedding/landing";
async function weddingHost() {
  const host = ((await headers()).get("host") ?? "")
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");
  return host === "save.thedate.now";
}
export async function generateMetadata() {
  const i18n = await getTranslator();

  return {
    ...landingMetadata(await weddingHost(), i18n),
    robots: {
      index: !!(await publicOrigin()),
      follow: !!(await publicOrigin()),
    },
  };
}
export default async function Home({
  searchParams,
}: {
  searchParams?: Promise<{ ref?: string | string[] }>;
} = {}) {
  const { ref } = (await searchParams) ?? {};
  const code = typeof ref === "string" && /^[a-f0-9]{24}$/.test(ref) ? ref : "";
  return (
    <StudioReferral code={code}>
      {(await weddingHost()) ? <WeddingLanding /> : <GeneralLanding />}
    </StudioReferral>
  );
}
