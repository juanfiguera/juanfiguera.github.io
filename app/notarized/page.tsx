import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/app/components/Footer";
import { Reveal } from "@/app/components/Reveal";
import { CopyCitation } from "./CopyCitation";
import { Story } from "./Story";
import { WhatIf } from "./WhatIf";
import "./notarized.css";

const ARXIV_URL = "https://arxiv.org/abs/2606.04193";
const PDF_URL = "https://arxiv.org/pdf/2606.04193";
const CODE_URL = "https://github.com/juanfiguera/sello";
const SPEC_URL = "https://sello.build";

const TOP_LINKS = [
  { label: "Paper", href: ARXIV_URL },
  { label: "PDF", href: PDF_URL },
  { label: "Code", href: CODE_URL },
  { label: "sello.build", href: SPEC_URL },
];

const CLOSING_LINE = "The agent isn\u2019t the right narrator of its own actions. The services it touches are.";

export const metadata: Metadata = {
  title: "Receipts for your agent's work · Notarized Agents · Juan Figuera",
  description:
    "An illustrated version of Notarized Agents: the service an AI agent calls signs a receipt of what it saw, seals it to the agent's owner, and publishes it to a public log.",
  alternates: { canonical: "/notarized/" },
  openGraph: {
    title: "Receipts for your agent's work",
    description:
      "An illustrated version of Notarized Agents: the services an AI agent calls sign receipts of what it did, sealed so only you can read them.",
    type: "article",
    images: [{ url: "/notarized/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Receipts for your agent's work",
    images: ["/notarized/og.png"],
  },
};

type Mark = "yes" | "partial" | "no";

const COMPARISON: { system: string; marks: [Mark, Mark, Mark, Mark]; self?: boolean }[] = [
  { system: "Agent Receipts", marks: ["no", "no", "no", "no"] },
  { system: "Signet (v0.10)", marks: ["no", "partial", "no", "no"] },
  { system: "Pipelock", marks: ["no", "no", "no", "no"] },
  { system: "Agent Passport System", marks: ["no", "no", "no", "no"] },
  { system: "draft-farley-acta", marks: ["no", "no", "no", "no"] },
  { system: "draft-nivalto-agentroa", marks: ["no", "no", "yes", "no"] },
  { system: "Attested Intelligence", marks: ["no", "no", "partial", "no"] },
  { system: "Sello", marks: ["yes", "yes", "yes", "yes"], self: true },
];

const RECEIPT_BODY = `action-type:         "tools/call"
action-input-hash:   sha256(4c1e…)
action-output-hash:  sha256(b07d…)
result-status:       "success"
timestamp:           2026-06-02T14:31:07Z
agent-identifier:    derived from the token`;

const TOKEN_CLAIM = `{
  ...
  "owner_hpke_pk": "base64url(32-byte X25519 key)",
  "sello_logs": ["https://log1.example.com"]
}`;

const BIBTEX = `@article{figuera2026notarized,
  title   = {Notarized Agents: Receiver-Attested Confidential
             Receipts for AI Agent Actions},
  author  = {Figuera, Juan},
  journal = {arXiv preprint arXiv:2606.04193},
  year    = {2026}
}`;

export default function NotarizedPage() {
  return (
    <div className="nz">
      <div className="wrap nz-top">
        <Reveal as="header" className="head">
          <Link href="/" className="name">
            Juan Figuera
          </Link>
          <Link href="/#publications" className="head-back">
            ← Publications
          </Link>
        </Reveal>

        <header className="note-page nz-hero">
          <div className="note-page-meta">Paper · June 2026</div>
          <h1 className="note-page-title">Receipts for your agent&apos;s work</h1>
          <p className="nz-dek">
            An illustrated version of{" "}
            <a href={ARXIV_URL} target="_blank" rel="noopener noreferrer">
              Notarized Agents: Receiver-Attested Confidential Receipts for AI Agent Actions
            </a>
            . Scroll through the short version below. The details follow.
          </p>
          <nav className="nz-links" aria-label="Paper and code">
            {TOP_LINKS.map((link) => (
              <a key={link.label} className="nz-link" href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} ↗
              </a>
            ))}
          </nav>
        </header>
      </div>

      <Story />

      <div className="wrap">
        <p className="nz-closing">{CLOSING_LINE}</p>
      </div>

      <div className="wrap">
        <article className="note-page nz-essay">
          <h2>The problem</h2>
          <p>
            Agent observability tools today work the same way. Langfuse, LangSmith, Helicone and the
            rest collect traces from inside the agent, or from a proxy the operator runs. So when you ask what your agent did, the answer comes from the agent.
          </p>
          <p>
            That&apos;s fine while the agent behaves. It falls apart when it doesn&apos;t. If the
            agent gets prompt-injected or just has a bug, the code that misbehaves is the same code
            writing the trace. And whoever runs the agent can edit the trace before you ever see it.
          </p>

          <hr />

          <h2>A proposed solution</h2>
          <p>
            People worked this out a long time ago. Mesopotamian contracts were pressed into clay
            and sealed by named witnesses. Notaries, court reporters, customs officers: the person
            keeping the record was there, but had no stake in what it said.
          </p>
          <p>
            Apple&apos;s Find My is a modern version. An AirTag can&apos;t phone home.
            Instead, iPhones that walk past it report where they saw it, encrypted so only the
            owner can read the report. The tag never vouches for itself. The phones around it do.
          </p>
          <p>
            The paper proposes Sello, which does the same thing for agents. Every service an agent
            calls, whether it&apos;s an MCP server, an API or another agent, becomes a witness. It
            signs a receipt of what it saw, seals it so only you can read it, and posts it to a
            public log.
          </p>

          <hr />

          <h2>What a receipt looks like</h2>
          <p>When a service handles a call from an agent, it writes down what it saw:</p>
          <pre>
            <code>{RECEIPT_BODY}</code>
          </pre>
          <p>
            Inputs and outputs go in as hashes, so every receipt is the same size no matter what the
            call was. About 467 bytes on the wire.
          </p>
          <p>
            The service encrypts that to your public key (HPKE), signs the result with its own key
            (Ed25519, in a COSE_Sign1 envelope), and posts it to a public transparency log, the same
            kind Certificate Transparency and Sigstore use.
          </p>
          <p>
            The tricky part is how the service knows your key. It&apos;s never met you. So your key
            travels inside the agent&apos;s authorization token:
          </p>
          <pre>
            <code>{TOKEN_CLAIM}</code>
          </pre>
          <p>
            The token is signed by whoever issued it. If the agent swaps in a key of its own, the
            signature breaks.
          </p>

          <hr />

          <h2>Checking your receipts</h2>
          <p>
            Later, you go looking. You hash the agent&apos;s token and ask the log for every receipt
            filed under that hash. For each one you check that it&apos;s really in the log, look up
            which service signed it, verify the signature, and decrypt it with your key. If any of
            that fails, the receipt doesn&apos;t count.
          </p>
          <p>Nobody in the middle can read your receipts, and the agent is never asked anything.</p>

          <hr />

          <h2>What it protects against</h2>
          <p>Pick a scenario to compare what happens today with what happens with Sello.</p>
          <WhatIf />

          <hr />

          <h2>Is it fast enough?</h2>
          <p>
            For the crypto, yes. Measured on an Apple M2 laptop, a service spends about 0.45 ms making a receipt, and
            you spend about 0.28 ms checking one. A full day of 100,000 receipts takes roughly 32
            seconds of CPU to verify.
          </p>
          <p>
            Posting to a hosted log adds a network round trip. The service can do that after it has
            already answered the agent, so the agent doesn&apos;t wait on it.
          </p>

          <hr />

          <h2>Who else is working on this</h2>
          <p>
            Several projects sign receipts for agent actions. Most of them sign on the agent&apos;s
            side of the line, in its runtime or in a proxy the operator controls. Signet comes
            closest, since the MCP server does the signing. Here&apos;s how they compare on the four
            pieces Sello puts together.
          </p>
          <div className="nz-table-wrap">
            <table className="nz-table">
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Service signs</th>
                  <th scope="col">Sealed to you</th>
                  <th scope="col">Public log</th>
                  <th scope="col">You look it up</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.system} className={row.self ? "nz-self" : undefined}>
                    <th scope="row">{row.system}</th>
                    {row.marks.map((mark, index) => (
                      <td key={index} className={`nz-mark nz-mark-${mark}`}>
                        {mark === "yes" ? "yes" : mark === "partial" ? "partly" : "·"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <hr />

          <h2>What it doesn&apos;t solve</h2>
          <p>The paper names three open problems.</p>
          <p>
            <strong>Silence.</strong>{" "}If the agent never calls a service, there&apos;s no receipt.
            An empty log could mean it did nothing, or that it did something off the record.
            Heartbeat receipts from a few anchor services could help. They aren&apos;t in v0.1.
          </p>
          <p>
            <strong>Collusion.</strong>{" "}A service working with the operator can sign a lie. The
            defense is numbers: a real action usually touches several services, and only a real
            action gets receipts from all of them.
          </p>
          <p>
            <strong>Adoption.</strong>{" "}Services have to choose to send receipts, and right now none
            have a reason to. That could change if regulators require it (the EU AI Act already asks
            for logs), if agent payments only settle with a receipt, or if agents start preferring
            services that send them. Either way, the protocol has to exist first.
          </p>

          <hr />

          <p>
            The full paper is on{" "}
            <a href={ARXIV_URL} target="_blank" rel="noopener noreferrer">
              arXiv
            </a>
            , and the protocol and reference implementation are at{" "}
            <a href={SPEC_URL} target="_blank" rel="noopener noreferrer">
              sello.build
            </a>
            . Review, adversarial testing and pull requests are welcome.
          </p>

          <h2>Cite</h2>
          <pre>
            <code>{BIBTEX}</code>
          </pre>
          <CopyCitation text={BIBTEX} />
        </article>

        <Footer />
      </div>
    </div>
  );
}
