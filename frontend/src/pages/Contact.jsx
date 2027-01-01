import { FadeUp, MaskedLines, Page, Breadcrumb } from "@/components/Reveal";
import Seo from "@/components/Seo";

const ENQUIRY_TYPES = [
  { id: "product-orders", label: "Product Orders", subject: "Product Enquiry" },
  { id: "general", label: "General Enquiries", subject: "General Enquiry" },
  { id: "retail", label: "Retail / Distribution", subject: "Retail & Distribution Enquiry" },
  { id: "gifting", label: "Corporate Gifting", subject: "Corporate Gifting Enquiry" },
  { id: "export", label: "Export Enquiries", subject: "Export Enquiry" },
  { id: "collaborations", label: "Collaborations", subject: "Collaboration Enquiry" },
  { id: "press", label: "Press / Media", subject: "Press & Media Enquiry" },
  { id: "wholesale", label: "Wholesale", subject: "Wholesale Enquiry" },
  { id: "sourcing", label: "Sourcing Partnerships", subject: "Sourcing Partnership Enquiry" },
];

const EMAIL = "contact@theharvesttheory.com";

function mailtoHref(subject) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export default function Contact() {
  return (
    <Page className="limewash">
      <Seo
        title="Contact  - The Harvest Theory"
        description="Get in touch with The Harvest Theory  - product orders, retail and distribution, corporate gifting, export, collaborations, press and wholesale enquiries welcome."
        canonical="https://theharvesttheory.com/contact"
      />
      <div className="mx-auto grid max-w-[1500px] gap-16 px-6 pt-32 pb-28 md:px-10 md:pt-40 lg:grid-cols-12 lg:px-16">
        <div className="lg:col-span-5">
          <FadeUp y={12}>
            <Breadcrumb items={[{ to: "/", label: "Home" }, { label: "Contact" }]} />
          </FadeUp>
          <FadeUp>
            <p className="eyebrow">Contact</p>
          </FadeUp>
          <MaskedLines
            as="h1"
            delay={0.15}
            lines={["Say", { text: "hello.", className: "font-accent italic" }]}
            className="mt-8 font-display text-[clamp(2.6rem,6vw,5rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink"
          />
          <FadeUp delay={0.4}>
            <p className="mt-8 max-w-md text-base font-light leading-relaxed text-ink/80 md:text-lg">
              Product enquiries, general questions, retail and distribution,
              corporate gifting, export, collaborations, press, wholesale and
              sourcing  - choose a category and drop us an email.
            </p>
          </FadeUp>
          <FadeUp delay={0.5}>
            <img
              src="/images/editorial/contact.jpg"
              alt="A ceramic cup of golden latte against warm plaster"
              loading="lazy"
              className="mt-14 hidden aspect-[4/5] w-full max-w-sm rounded-sm object-cover lg:block"
            />
          </FadeUp>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="border border-linewarm bg-creamdeep/50 p-8 md:p-14">
            <FadeUp>
              <p className="text-[11px] uppercase tracking-[0.22em] text-ink/60">
                What can we help you with?
              </p>
            </FadeUp>
            <div data-testid="contact-type-grid" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {ENQUIRY_TYPES.map((t) => (
                <a
                  key={t.id}
                  href={mailtoHref(t.subject)}
                  data-testid={`contact-type-${t.id}`}
                  className="border border-ink/15 px-4 py-3 text-left text-[12px] leading-snug tracking-[0.06em] text-ink/85 transition-colors duration-300 hover:border-olive hover:text-olive hover:bg-olive/5"
                >
                  {t.label}
                </a>
              ))}
            </div>

            <FadeUp delay={0.1}>
              <div className="mt-10 border-t border-ink/10 pt-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-ink/60">
                  Or write to us directly
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  data-testid="contact-email-direct"
                  className="mt-4 inline-block font-display text-xl font-light text-olive transition-colors duration-300 hover:text-olivedeep md:text-2xl"
                >
                  {EMAIL}
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </Page>
  );
}
