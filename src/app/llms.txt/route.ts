import { EMAIL, WHATSAPP, faqs, projects } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const text = `# Varksha

> Varksha builds fast websites and apps that get found on Google and in AI answers, with SEO, AEO and GEO built in.

Website: https://varksha.com
Contact: ${EMAIL}
WhatsApp: https://wa.me/${WHATSAPP}

## Services
- Web and app development: UI and UX design, custom software, workflow automation
- SEO and AI presence: SEO, AEO and GEO, content and metadata, AI-readable pages
- Technical consultation: architecture planning, infrastructure audits, scaling

## Selected work
${projects.map((p) => `- [${p.name}](${p.url}): ${p.kind}`).join("\n")}

## Questions and answers
${faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
