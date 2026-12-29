import { SITE_URL } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import { getArticles } from "@/lib/data/cms";

export async function GET() {
  const articles = await getArticles();

  const lines = [
    `# ${siteConfig.brandShort}`,
    "",
    "> Online Health & Strength Training Coaching for Everyday People by Tehzib Rahman — serving Bangladesh, UK, USA, Canada, and Australia in Bangla and English.",
    "",
    "## Coach & Credentials",
    "- Name: Tehzib Rahman (তেহজীব রহমান)",
    "- Focus: Strength training for everyday people (busy professionals, parents, stay-at-home mothers training at home with dumbbells, or gym-goers) using normal home-cooked family food.",
    "- Experience: 800+ clients coached online, 115,000+ Facebook readers.",
    "- Professional Certifications: Health Coach (ISSA), Fitness Nutrition Coach (NESTA).",
    "- Online University Coursework: University of Colorado Boulder (Science of Exercise), The Chinese University of Hong Kong (Sports Related Musculo-Skeletal Anatomy), Stanford University (Stanford Introduction to Food & Health).",
    "- Privacy Policy: No photos are ever requested from female clients, and no client photos are published.",
    "",
    "## Programs",
    `- 1-on-1 Mentorship (3 or 6 months): Customized workout & meal plan, regular check-ins, exercise form checks, direct WhatsApp support. (${SITE_URL}/coaching)`,
    `- Consultancy (One-time): Customized workout program, family meal plan, and supplement guide. (${SITE_URL}/en/coaching)`,
    "",
    "## Contact",
    `- WhatsApp: ${siteConfig.whatsappDisplay}`,
    `- Email: ${siteConfig.email}`,
    `- Facebook: ${siteConfig.facebookPageUrl}`,
    "",
    "## Key Pages",
    `- Bangla Home: ${SITE_URL}/`,
    `- English Home: ${SITE_URL}/en`,
    `- Coaching Programs: ${SITE_URL}/coaching | ${SITE_URL}/en/coaching`,
    `- Client Reviews: ${SITE_URL}/reviews | ${SITE_URL}/en/reviews`,
    `- About Coach: ${SITE_URL}/about | ${SITE_URL}/en/about`,
    `- Articles Hub: ${SITE_URL}/articles | ${SITE_URL}/en/articles`,
    "",
    "## Published Guides",
    ...articles.map((a) => {
      const url =
        a.language === "en"
          ? `${SITE_URL}/en/articles/${a.slug}`
          : `${SITE_URL}/articles/${a.slug}`;
      return `- [${a.title}](${url}): ${a.shortAnswer}`;
    }),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
