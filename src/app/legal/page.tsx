import type { Metadata } from "next";
import Link from "next/link";

// Plain-language summary of the app's legal and privacy posture, written for
// ONSC leadership. Public (no passcode) on purpose: it holds no personal data
// and no secrets, only how the app handles data. Keep it honest — when a
// safeguard changes or a gap closes, update this page and LAST_UPDATED.

export const metadata: Metadata = {
  title: "Privacy & Legal · ONSC Alumni Digitizer",
};

const LAST_UPDATED = "December 6, 2026";

const FLOW = [
  ["Volunteer photographs a form", "An ONSC volunteer photographs a paper registration form from ONSC's own archive. The photo is never saved to the phone's photo library or storage. It exists only in the open app, only while that one form is on screen, and is erased when the volunteer saves, retakes, cancels, or closes or refreshes the page."],
  ["Photo goes to the app's server", "Sent over an encrypted (HTTPS) connection to the app's server, hosted on Vercel. The server does not save it."],
  ["Claude reads the form", "The server sends the photo to Anthropic's Claude API, which returns the handwritten fields as text."],
  ["Volunteer checks every field", "The volunteer sees what Claude read, fixes mistakes, and only then taps Save."],
  ["One row lands in ONSC's Google Sheet", "The Sheet is the only place the information is kept. The photo is erased from the app as soon as the form is saved."],
] as const;

const FIELDS = [
  "Participant: name, date of birth, cell phone, email, mailing address",
  "Parent/guardian: name, email, cell phone, relationship",
  "Program and year attended",
  "Name of the volunteer who scanned it, and when",
];

type Law = { name: string; verdict: "Applies" | "Likely not" | "Confirm"; why: string };

const LAWS: Law[] = [
  {
    name: "Arkansas Personal Information Protection Act",
    verdict: "Applies",
    why: "ONSC holds personal information about Arkansas residents. It requires reasonable security, secure disposal when records are no longer needed, and notifying people if a breach occurs.",
  },
  {
    name: "COPPA (federal children's online privacy law)",
    verdict: "Likely not",
    why: "COPPA covers information collected online from children under 13. Here, adult volunteers digitize paper forms ONSC already holds; children never use the app. The FTC's guidance says information about children supplied by adults isn't covered.",
  },
  {
    name: "Arkansas Children and Teens' Online Privacy Protection Act (effective July 1, 2026)",
    verdict: "Confirm",
    why: "Aimed at online services that collect data from children and teens. This is an internal staff tool, and the law has a nonprofit exclusion that may cover ONSC. New law; worth a quick confirmation from an attorney.",
  },
  {
    name: "FERPA (school records)",
    verdict: "Likely not",
    why: "Applies to schools receiving U.S. Department of Education funding. ONSC is independent. Would change only if ONSC handles records on behalf of a school.",
  },
  {
    name: "HIPAA (health records)",
    verdict: "Likely not",
    why: "Applies to healthcare providers and insurers. The app does not save any health information, though forms may contain some (see gaps).",
  },
];

const RISKS = [
  ["A spreadsheet of children's information leaks", "Many families' contact details sit in one file; a bad sharing link would expose all of it."],
  ["Someone who shouldn't gets into the app", "They could scan forms or add bad rows. They could not see saved records: the app has no screen that shows them."],
  ["An outside company sees the forms", "Anthropic, Vercel and Google each handle the data on ONSC's behalf."],
] as const;

const DONE: { group: string; items: string[] }[] = [
  {
    group: "Keeping as little as possible",
    items: [
      "No database and no photo storage. The Google Sheet is the only copy; each photo is erased from the app once its form is saved.",
      "Photos never go to the phone's camera roll.",
      "Only the fields listed above are saved. Anything else on the form (medical notes, signatures, emergency contacts) is not written down.",
      "The app's server logs never contain names, contact details or photos.",
    ],
  },
  {
    group: "Keeping people out",
    items: [
      "A passcode protects every screen and every server action, not just the front page.",
      "Every wrong passcode attempt is slowed down, and five in a row lock that network out for 15 minutes.",
      "Sessions end when the app is closed, and after 24 hours at most.",
      "The keys that connect to Claude and Google live only on the server; they can't be read from a phone.",
      "All traffic is encrypted in transit (HTTPS).",
      "The app can only add rows to the Sheet. It has no way to display or download saved records, so getting into the app doesn't expose them.",
    ],
  },
  {
    group: "Outside companies",
    items: [
      "Claude is used through Anthropic's paid business API, not the consumer chat app. Under Anthropic's commercial terms, forms are not used to train its AI.",
      "Anthropic deletes the photos and results from its systems within 30 days (no law requires this; it is Anthropic's own published retention practice for business customers, Anthropic Privacy Center, updated July 1, 2026).",
      "Anthropic's Data Processing Addendum limits it to processing the data only to provide the service, and requires notice within 48 hours of a breach it discovers.",
      "Usage runs on a separate ONSC account key, so ONSC's AI usage and cost are tracked on their own.",
    ],
  },
  {
    group: "Accuracy and accountability",
    items: [
      "A person reviews and can correct every field before anything is saved.",
      "Each saved row records which volunteer scanned it and when.",
    ],
  },
];

const GAPS: { title: string; detail: string; next: string }[] = [
  {
    title: "ONSC hasn't formally approved this process yet",
    detail: "There is no written approval from ONSC to digitize forms with these services, and no volunteer confidentiality agreement.",
    next: "A short written approval naming Anthropic, Vercel and Google, and a one-paragraph confidentiality pledge for volunteers.",
  },
  {
    title: "Who can open the Google Sheet",
    detail: "The Sheet holds everything. Its sharing settings and which Google account owns it haven't been reviewed with ONSC.",
    next: "Owned by an ONSC account, shared only with named staff, never “anyone with the link.”",
  },
  {
    title: "Everyone shares one passcode",
    detail: "There are no individual logins, so one volunteer's access can't be removed without changing the passcode for all. The “scanned by” name is typed in by the volunteer, not verified.",
    next: "Change the passcode whenever a volunteer leaves; individual logins are possible later if needed.",
  },
  {
    title: "The Anthropic account isn't in ONSC's name",
    detail: "The Claude account and its data agreement belong to the app's developer, with an ONSC workspace inside it. ONSC isn't a direct party to Anthropic's terms.",
    next: "Either ONSC opens its own Anthropic account, or ONSC's written approval covers this arrangement.",
  },
  {
    title: "Anthropic keeps photos for up to 30 days",
    detail: "Each photo, including anything else written on the form (such as medical notes or signatures), sits on Anthropic's systems for up to 30 days before deletion. Anything Anthropic's automated safety checks flag can be kept up to 2 years, which is unlikely for a registration form. Same-day deletion (“zero data retention”) requires Anthropic's approval.",
    next: "Decide whether 30 days is acceptable, or request zero data retention.",
  },
  {
    title: "Families weren't told about digitizing",
    detail: "The original forms didn't mention that they might be digitized or read by an AI service.",
    next: "Decide whether a short privacy notice is wanted for families and on future forms.",
  },
  {
    title: "No retention or breach plan",
    detail: "There's no written rule for how long the Sheet keeps records, what happens to the paper originals, or who does what if the data leaks. Arkansas law requires notifying affected people after a breach.",
    next: "Agree on a retention period and a one-page “if something leaks” plan.",
  },
  {
    title: "Mailing addresses may not be needed",
    detail: "The app saves home addresses. If ONSC only needs email and phone for alumni outreach, collecting less is safer.",
    next: "Confirm whether addresses are needed; the field can be removed.",
  },
  {
    title: "No attorney has reviewed this",
    detail: "The legal summary above reflects published guidance, not a lawyer's opinion. ONSC's nonprofit status matters for the new Arkansas law.",
    next: "A short review by an attorney familiar with Arkansas privacy law.",
  },
];

const VERDICT_STYLE: Record<Law["verdict"], string> = {
  Applies: "bg-neutral-900 text-white",
  "Likely not": "bg-neutral-200 text-neutral-700",
  Confirm: "bg-amber-100 text-amber-900",
};

function Section({ n, title, intro, children }: { n: number; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-t border-neutral-200 pt-8">
      <div>
        <h2 className="text-lg font-semibold">
          <span className="mr-2 text-neutral-400">{n}</span>
          {title}
        </h2>
        {intro && <p className="mt-1 text-sm text-neutral-500">{intro}</p>}
      </div>
      {children}
    </section>
  );
}

export default function LegalPage() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-10 px-5 py-8 text-[15px] leading-relaxed">
      <header className="flex flex-col gap-3">
        <Link href="/" className="text-sm text-neutral-500">
          ← Back to app
        </Link>
        <h1 className="text-2xl font-semibold">Privacy &amp; legal</h1>
        <p className="text-neutral-600">
          How this app handles children&rsquo;s and families&rsquo; information: the legal
          risks, what is already in place, and what is still open.
        </p>
        <div className="grid grid-cols-3 gap-2 pt-2 text-center">
          {[
            [String(DONE.reduce((n, g) => n + g.items.length, 0)), "safeguards in place"],
            [String(GAPS.length), "open items to decide"],
            ["0", "photos stored by the app"],
          ].map(([num, label]) => (
            <div key={label} className="rounded-xl border border-neutral-200 bg-white px-2 py-3">
              <div className="text-2xl font-semibold">{num}</div>
              <div className="text-xs text-neutral-500">{label}</div>
            </div>
          ))}
        </div>
      </header>

      <Section n={1} title="What happens to a form">
        <ol className="flex flex-col gap-3">
          {FLOW.map(([title, body], i) => (
            <li key={title} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-medium text-white">
                {i + 1}
              </span>
              <div>
                <div className="font-medium">{title}</div>
                <div className="text-sm text-neutral-600">{body}</div>
              </div>
            </li>
          ))}
        </ol>
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <div className="text-sm font-medium">What gets saved</div>
          <ul className="mt-1 list-disc pl-5 text-sm text-neutral-600">
            {FIELDS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section n={2} title="Legal risks" intro="Which laws matter, and the practical ways things could go wrong.">
        <div className="flex flex-col divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
          {LAWS.map((law) => (
            <div key={law.name} className="flex flex-col gap-1.5 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="font-medium">{law.name}</div>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${VERDICT_STYLE[law.verdict]}`}>
                  {law.verdict}
                </span>
              </div>
              <p className="text-sm text-neutral-600">{law.why}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {RISKS.map(([title, body]) => (
            <div key={title} className="rounded-xl border border-neutral-200 bg-white p-4">
              <div className="font-medium">{title}</div>
              <div className="text-sm text-neutral-600">{body}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section n={3} title="What's in place">
        <div className="flex flex-col gap-5">
          {DONE.map((g) => (
            <div key={g.group}>
              <div className="text-sm font-semibold uppercase tracking-wide text-neutral-500">{g.group}</div>
              <ul className="mt-2 flex flex-col gap-1.5">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm">
                    <span className="mt-0.5 text-green-700" aria-hidden>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section n={4} title="Open items to discuss" intro="Not yet addressed. Each has a suggested next step.">
        <ol className="flex flex-col gap-3">
          {GAPS.map((g, i) => (
            <li key={g.title} className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
              <div className="font-medium">
                <span className="mr-2 text-amber-700">{i + 1}.</span>
                {g.title}
              </div>
              <p className="mt-1 text-sm text-neutral-700">{g.detail}</p>
              <p className="mt-2 text-sm">
                <span className="font-medium">Next step: </span>
                {g.next}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <footer className="border-t border-neutral-200 pt-6 text-xs text-neutral-500">
        Last updated {LAST_UPDATED}. This page explains how the app works and summarizes
        published guidance. It is not legal advice.
      </footer>
    </main>
  );
}
