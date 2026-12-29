import type { Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/chat-links";

export function buildWelcomeEmail(locale: Locale): {
  subject: string;
  html: string;
  text: string;
} {
  const waUrl = buildWhatsAppUrl({
    intent: "general",
    locale,
    sourcePage: locale === "bn" ? "/newsletter-welcome" : "/en/newsletter-welcome",
  });

  if (locale === "en") {
    return {
      subject: "Welcome to Tehzib Fitness Hub — Start with these 3 guides",
      text: [
        "Assalamu Alaikum,",
        "",
        "Thank you for subscribing to Tehzib Fitness Hub.",
        "You'll receive one calm, practical email whenever a new guide on strength training, everyday family meals, or sustainable health is published — never spam.",
        "",
        "Start reading:",
        `1. Why Strength Training Matters for Everyday People: ${SITE_URL}/en/articles/strength-training-for-everyday-people`,
        `2. Fat Loss With Everyday South Asian Home Food: ${SITE_URL}/en/articles/balanced-south-asian-home-meals-for-fat-loss`,
        `3. Explore Online Coaching Programs: ${SITE_URL}/en/coaching`,
        "",
        `Have a question about your own routine? Message me directly on WhatsApp: ${waUrl}`,
        "",
        "Warm regards,",
        "Tehzib Rahman",
        "Health Coach (ISSA) · Fitness Nutrition Coach (NESTA)",
        SITE_URL,
      ].join("\n"),
      html: `
        <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; background:#F7F6F2; padding:32px 16px; color:#1B1F1C;">
          <div style="max-width:580px; margin:0 auto; background:#FFFFFF; border:1px solid #E4E2DA; border-radius:20px; overflow:hidden;">
            <div style="background:#1F4D3A; padding:28px 32px; color:#FFFFFF;">
              <div style="font-size:13px; letter-spacing:0.08em; text-transform:uppercase; color:#FBE9DA; font-weight:700;">Tehzib Fitness Hub</div>
              <h1 style="margin:10px 0 0; font-size:26px; line-height:1.25;">Assalamu Alaikum — Welcome!</h1>
            </div>
            <div style="padding:28px 32px; font-size:16px; line-height:1.7; color:#3E4541;">
              <p style="margin:0 0 16px;">Thank you for joining <strong>Tehzib Fitness Hub</strong>. Whenever a new evidence-based guide goes live, I’ll send you one clear email — no spam, ever.</p>
              <p style="margin:0 0 14px; font-weight:700; color:#1F4D3A;">Popular guides to start with:</p>
              <ul style="margin:0 0 24px; padding-left:20px;">
                <li style="margin-bottom:8px;"><a href="${SITE_URL}/en/articles/strength-training-for-everyday-people" style="color:#1F4D3A; font-weight:600;">Why Strength Training Matters for Everyday People</a></li>
                <li style="margin-bottom:8px;"><a href="${SITE_URL}/en/articles/balanced-south-asian-home-meals-for-fat-loss" style="color:#1F4D3A; font-weight:600;">Fat Loss With Everyday South Asian Home Food</a></li>
                <li><a href="${SITE_URL}/en/coaching" style="color:#1F4D3A; font-weight:600;">1-on-1 Online Mentorship &amp; Consultancy</a></li>
              </ul>
              <div style="background:#FBE9DA; border-radius:14px; padding:18px 20px; margin-bottom:24px;">
                <p style="margin:0 0 12px; color:#1B1F1C; font-weight:600;">Not sure where to begin with your own routine?</p>
                <a href="${waUrl}" style="display:inline-block; background:#1F4D3A; color:#FFFFFF; text-decoration:none; padding:11px 20px; border-radius:999px; font-weight:700; font-size:14px;">Message on WhatsApp</a>
              </div>
              <p style="margin:0; font-size:14px; color:#5B625D;">Warm regards,<br/><strong style="color:#1F4D3A;">Tehzib Rahman</strong><br/>Health Coach (ISSA) · Fitness Nutrition Coach (NESTA)</p>
            </div>
          </div>
        </div>
      `,
    };
  }

  return {
    subject: "তেহজীব ফিটনেস হাব-এ স্বাগতম — শুরুর ৩টি গাইড",
    text: [
      "আসসালামু আলাইকুম,",
      "",
      "তেহজীব ফিটনেস হাব-এ সাবস্ক্রাইব করার জন্য আন্তরিক ধন্যবাদ।",
      "নতুন কোনো বাস্তবসম্মত গাইড প্রকাশ হলেই আপনাকে একটি ইমেইলে জানানো হবে — কোনো স্প্যাম নয়।",
      "",
      "শুরু করার জন্য জনপ্রিয় ৩টি লেখা:",
      `১. মহিলাদের পেটের মেদ কমানোর উপায়: ${SITE_URL}/articles/mohilader-peter-med-komanor-upay`,
      `২. মেয়েদের ওজন কমানোর ডায়েট চার্ট (ভাত বাদ না দিয়েই): ${SITE_URL}/articles/meyeder-ojon-komanor-diet-chart`,
      `৩. ঘরে বসে ব্যায়াম — ডাম্বেল দিয়ে শুরু করার প্ল্যান: ${SITE_URL}/articles/ghore-bose-beyam-dumbbell-plan`,
      "",
      `ব্যক্তিগত কোচিং বা রুটিন নিয়ে কথা বলতে সরাসরি হোয়াটসঅ্যাপে লিখুন: ${waUrl}`,
      "",
      "শুভেচ্ছান্তে,",
      "তেহজীব রহমান",
      "Health Coach (ISSA) · Fitness Nutrition Coach (NESTA)",
      SITE_URL,
    ].join("\n"),
    html: `
      <div style="font-family: 'Hind Siliguri', Arial, sans-serif; background:#F7F6F2; padding:32px 16px; color:#1B1F1C;">
        <div style="max-width:580px; margin:0 auto; background:#FFFFFF; border:1px solid #E4E2DA; border-radius:20px; overflow:hidden;">
          <div style="background:#1F4D3A; padding:28px 32px; color:#FFFFFF;">
            <div style="font-size:13px; letter-spacing:0.06em; color:#FBE9DA; font-weight:700;">তেহজীব ফিটনেস হাব</div>
            <h1 style="margin:10px 0 0; font-size:26px; line-height:1.3;">আসসালামু আলাইকুম — স্বাগতম!</h1>
          </div>
          <div style="padding:28px 32px; font-size:16px; line-height:1.8; color:#3E4541;">
            <p style="margin:0 0 16px;"><strong>তেহজীব ফিটনেস হাব</strong>-এ যুক্ত হওয়ার জন্য ধন্যবাদ। বাড়ির খাবার, ঘরের ব্যায়াম ও স্ট্রেংথ ট্রেইনিং নিয়ে নতুন কোনো লেখা প্রকাশ হলেই আপনি একটি ইমেইল পাবেন।</p>
            <p style="margin:0 0 12px; font-weight:700; color:#1F4D3A;">শুরু করার জন্য ৩টি জনপ্রিয় গাইড:</p>
            <ul style="margin:0 0 24px; padding-left:20px;">
              <li style="margin-bottom:8px;"><a href="${SITE_URL}/articles/mohilader-peter-med-komanor-upay" style="color:#1F4D3A; font-weight:600;">মহিলাদের পেটের মেদ কমানোর উপায়: ব্যায়াম, খাবার ও বাস্তব কথা</a></li>
              <li style="margin-bottom:8px;"><a href="${SITE_URL}/articles/meyeder-ojon-komanor-diet-chart" style="color:#1F4D3A; font-weight:600;">মেয়েদের ওজন কমানোর ডায়েট চার্ট: ভাত বাদ না দিয়েই</a></li>
              <li><a href="${SITE_URL}/articles/ghore-bose-beyam-dumbbell-plan" style="color:#1F4D3A; font-weight:600;">ঘরে বসে ব্যায়াম: ডাম্বেল দিয়ে শুরু করার প্ল্যান</a></li>
            </ul>
            <div style="background:#FBE9DA; border-radius:14px; padding:18px 20px; margin-bottom:24px;">
              <p style="margin:0 0 12px; color:#1B1F1C; font-weight:600;">কোথা থেকে শুরু করবেন বুঝতে পারছেন না?</p>
              <a href="${waUrl}" style="display:inline-block; background:#1F4D3A; color:#FFFFFF; text-decoration:none; padding:11px 20px; border-radius:999px; font-weight:700; font-size:14px;">হোয়াটসঅ্যাপে কথা বলুন</a>
            </div>
            <p style="margin:0; font-size:14px; color:#5B625D;">শুভেচ্ছান্তে,<br/><strong style="color:#1F4D3A;">তেহজীব রহমান</strong><br/>Health Coach (ISSA) · Fitness Nutrition Coach (NESTA)</p>
          </div>
        </div>
      </div>
    `,
  };
}
