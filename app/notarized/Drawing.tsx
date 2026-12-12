import { useId, type CSSProperties, type ReactNode } from "react";

// Two layouts of the same figure: wide for desktop, tall for phones. Every part
// is drawn from a top-left anchor, so a layout is just a table of positions.

type Point = { x: number; y: number };

type Note = { x: number; y: number; lines: string[]; anchor?: "start" | "middle" | "end" };

export type Layout = {
  width: number;
  height: number;
  phone: Point;
  agent: Point;
  storage: Point;
  agentLog: Point;
  storageNote: Point;
  receipt: Point;
  log: Point;
  paths: {
    task: string;
    act: string;
    connector: string;
    report: string;
    toLog: string;
    toPhone: string;
  };
  taskLabel: Note;
  actLabel: Note;
  agentLogNote: Note;
  storageNoteNote: Note;
  receiptNote: Note;
  logNote: Note;
};

export const WIDE: Layout = {
  width: 720,
  height: 420,
  phone: { x: 40, y: 220 },
  agent: { x: 312, y: 300 },
  storage: { x: 590, y: 270 },
  agentLog: { x: 298, y: 170 },
  storageNote: { x: 576, y: 196 },
  receipt: { x: 570, y: 40 },
  log: { x: 256, y: 44 },
  paths: {
    task: "M144 300 L308 334",
    act: "M412 336 L586 326",
    connector: "M360 246 V298",
    report: "M296 210 Q220 210 146 258",
    toLog: "M566 84 Q520 52 470 58",
    toPhone: "M252 58 Q100 66 90 214",
  },
  taskLabel: { x: 226, y: 306, lines: ["the job"], anchor: "middle" },
  actLabel: { x: 499, y: 320, lines: ["delete files"], anchor: "middle" },
  agentLogNote: { x: 360, y: 140, lines: ["written by the agent,", "about itself"], anchor: "middle" },
  storageNoteNote: { x: 640, y: 182, lines: ["you never see this"], anchor: "middle" },
  receiptNote: { x: 556, y: 110, lines: ["signed with a key", "the agent doesn't have"], anchor: "end" },
  logNote: { x: 360, y: 96, lines: ["anyone can store it, only you can open it"], anchor: "middle" },
};

export const TALL: Layout = {
  width: 360,
  height: 610,
  phone: { x: 16, y: 110 },
  agent: { x: 24, y: 340 },
  storage: { x: 130, y: 478 },
  agentLog: { x: 218, y: 340 },
  storageNote: { x: 236, y: 494 },
  receipt: { x: 204, y: 110 },
  log: { x: 76, y: 56 },
  paths: {
    task: "M96 280 V334",
    act: "M72 416 Q72 536 126 536",
    connector: "M122 378 H214",
    report: "M216 354 Q170 310 120 228",
    toLog: "M276 106 Q284 88 288 74",
    toPhone: "M72 70 Q44 80 56 106",
  },
  taskLabel: { x: 104, y: 312, lines: ["the job"], anchor: "start" },
  actLabel: { x: 90, y: 462, lines: ["delete files"], anchor: "start" },
  agentLogNote: { x: 280, y: 314, lines: ["written by the agent,", "about itself"], anchor: "middle" },
  storageNoteNote: { x: 298, y: 482, lines: ["you never see this"], anchor: "middle" },
  receiptNote: { x: 274, y: 286, lines: ["signed with a key", "the agent doesn't have"], anchor: "middle" },
  logNote: { x: 180, y: 22, lines: ["anyone can store it, only you can open it"], anchor: "middle" },
};

// Parts show on the listed steps. "enter" is the step where a part first appears,
// the only step its entrance animation plays on, so earlier parts stay put.
function Part({
  show,
  enter,
  delay = 0,
  className,
  style,
  children,
}: {
  show: number[];
  enter?: number;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <g
      className={["nz-part", className].filter(Boolean).join(" ")}
      data-show={show.join(" ")}
      data-enter={enter ?? show[0]}
      style={{ ...style, "--d": `${delay}s` } as CSSProperties}
    >
      {children}
    </g>
  );
}

function Text({ note, className = "nz-note-text" }: { note: Note; className?: string }) {
  return (
    <>
      {note.lines.map((line, index) => (
        <text key={line} className={className} x={note.x} y={note.y + index * 16} textAnchor={note.anchor ?? "start"}>
          {line}
        </text>
      ))}
    </>
  );
}

export function Drawing({ layout, step }: { layout: Layout; step: number }) {
  // The figure is on the page twice (wide and tall), and a marker inside a hidden
  // copy won't render, so each copy gets its own marker ids.
  const id = useId();
  const arrow = `${id}-arrow`;
  const arrowShu = `${id}-arrow-shu`;
  const { phone, agent, storage, agentLog, storageNote, receipt, log, paths } = layout;

  const sealX = receipt.x + 112;
  const sealY = receipt.y + 112;
  const flight = {
    "--fx": `${receipt.x + 70}px`,
    "--fy": `${receipt.y + 70}px`,
    "--tx": `${log.x + 4 * 44 + 16}px`,
    "--ty": `${log.y + 14}px`,
  } as CSSProperties;

  return (
    <svg className="nz-drawing" data-step={step} viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true">
      <defs>
        <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L9 5 L1 9" className="nz-line" />
        </marker>
        <marker id={arrowShu} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L9 5 L1 9" className="nz-line nz-shu-stroke" />
        </marker>
      </defs>

      {/* You: a phone */}
      <g className="nz-phone" transform={`translate(${phone.x} ${phone.y})`}>
        <rect className="nz-line nz-paper" width="100" height="164" rx="13" />
        <path className="nz-line" d="M38 10 H62" />
        <rect className="nz-line" x="8" y="20" width="84" height="134" rx="3" />
        <text className="nz-tag" x="50" y="184">
          You
        </text>
        <Part show={[0, 1]}>
          <text className="nz-screen-label" x="15" y="40">
            YOU ASKED
          </text>
          <text className="nz-screen" x="15" y="60">
            Clean up
          </text>
          <text className="nz-screen" x="15" y="77">
            old drafts
          </text>
        </Part>
        <Part show={[2, 3]} delay={0.9}>
          <text className="nz-screen-label" x="15" y="40">
            AGENT SAYS
          </text>
          <text className="nz-screen" x="15" y="60">
            Deleted 12
          </text>
          <text className="nz-screen" x="15" y="77">
            drafts ✓
          </text>
        </Part>
        {/* The agent's claim stays on screen, then gets struck out once the
            receipt arrives, so the gap between the two numbers is the last beat. */}
        <Part show={[4]}>
          <text className="nz-screen-label" x="15" y="38">
            AGENT SAYS
          </text>
          <text className="nz-screen" x="15" y="55">
            12 files
          </text>
        </Part>
        <Part show={[4]} delay={2.2}>
          <path className="nz-line nz-shu-stroke nz-draw" pathLength={1} d="M12 51 H66" />
        </Part>
        <Part show={[4]} delay={2.7}>
          <text className="nz-screen-label" x="15" y="78">
            STORAGE SAYS
          </text>
          <text className="nz-screen nz-shu-fill nz-strong" x="15" y="95">
            1,284 files
          </text>
        </Part>
        <Part show={[4]} delay={3.3}>
          <rect className="nz-shu-box" x="14" y="110" width="72" height="22" rx="3" />
          <text className="nz-screen nz-small-screen nz-paper-fill" x="50" y="125" textAnchor="middle">
            Mismatch
          </text>
        </Part>
      </g>

      {/* Your agent: a server */}
      <g transform={`translate(${agent.x} ${agent.y})`}>
        <rect className="nz-line nz-paper" width="96" height="74" rx="6" />
        <path className="nz-line nz-faint" d="M12 16 H84 M12 24 H84" />
        <text className="nz-inner-tag" x="48" y="50">
          YOUR AGENT
        </text>
        <circle className="nz-shu-dot" cx="84" cy="62" r="3.5" />
      </g>

      {/* File storage: a cylinder */}
      <g transform={`translate(${storage.x} ${storage.y})`}>
        <path className="nz-line nz-paper" d="M0 12 V98 A50 12 0 0 0 100 98 V12" />
        <ellipse className="nz-line nz-paper" cx="50" cy="12" rx="50" ry="12" />
        <path className="nz-line nz-faint" d="M0 42 A50 12 0 0 0 100 42 M0 70 A50 12 0 0 0 100 70" />
        <text className="nz-inner-tag" x="50" y="62">
          FILE STORAGE
        </text>
      </g>

      {/* Step 0: the job */}
      <Part show={[0]}>
        <path className="nz-line nz-draw" pathLength={1} d={paths.task} markerEnd={`url(#${arrow})`} />
        <Text note={layout.taskLabel} />
      </Part>

      {/* Step 1 on: the agent acts, and logs it */}
      <Part show={[1, 2, 3, 4]}>
        <path className="nz-line nz-draw" pathLength={1} d={paths.act} markerEnd={`url(#${arrow})`} />
        <Text note={layout.actLabel} />
      </Part>
      <Part show={[1, 2, 3, 4]} delay={0.9}>
        <path className="nz-line nz-faint" d={paths.connector} />
        <g transform={`translate(${agentLog.x} ${agentLog.y})`}>
          <path className="nz-line nz-paper" d="M0 0 H108 L122 14 V74 H0 Z" />
          <path className="nz-line" d="M108 0 V14 H122" />
          <text className="nz-screen-label" x="12" y="20">
            AGENT LOG
          </text>
          <text className="nz-screen" x="12" y="42">
            deleted 12
          </text>
          <text className="nz-screen" x="12" y="60">
            drafts
          </text>
        </g>
      </Part>
      <Part show={[1, 2]} delay={1.4}>
        <Text note={layout.agentLogNote} />
      </Part>
      <Part show={[1, 2]} delay={0.5}>
        <g transform={`translate(${storageNote.x} ${storageNote.y})`}>
          <rect className="nz-line nz-paper" width="122" height="46" rx="3" />
          <text className="nz-screen-label" x="10" y="18">
            ACTUALLY DELETED
          </text>
          <text className="nz-screen nz-strong" x="10" y="36">
            1,284 files
          </text>
        </g>
      </Part>

      {/* Step 2: the report reaches you */}
      <Part show={[2, 3, 4]}>
        <path className="nz-line nz-draw" pathLength={1} d={paths.report} markerEnd={`url(#${arrow})`} />
      </Part>
      <Part show={[2]} delay={1.6}>
        <Text note={layout.storageNoteNote} className="nz-note-text nz-shu-fill" />
      </Part>

      {/* Step 3: the storage service stamps a receipt */}
      <Part show={[3, 4]}>
        <g transform={`translate(${receipt.x} ${receipt.y})`}>
          <path
            className="nz-line nz-paper nz-shu-stroke"
            d="M0 0 H140 V138 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 Z"
          />
          <text className="nz-screen-label" x="12" y="22">
            RECEIPT
          </text>
          <text className="nz-screen nz-strong" x="12" y="44">
            deleted 1,284 files
          </text>
          <text className="nz-screen-label" x="12" y="70">
            SIGNED BY
          </text>
          <text className="nz-screen" x="12" y="86">
            file storage
          </text>
          <text className="nz-screen-label" x="12" y="108">
            SEALED TO
          </text>
          <text className="nz-screen" x="12" y="124">
            you
          </text>
        </g>
      </Part>
      <Part show={[3, 4]} delay={0.9}>
        <g transform={`translate(${sealX} ${sealY}) rotate(-14)`}>
          <circle className="nz-stamp" r="18" />
          <circle className="nz-stamp" r="14" />
          <text className="nz-stamp-text" y="3">
            SELLO
          </text>
        </g>
      </Part>
      <Part show={[3]} className="nz-stamp-tool" style={{ transform: `translate(${sealX}px, ${sealY}px)` }}>
        <g className="nz-press">
          <rect className="nz-line nz-paper" x="-20" y="-30" width="40" height="12" rx="3" />
          <rect className="nz-seal-pad" x="-18" y="-18" width="36" height="6" rx="2" />
          <path className="nz-line" d="M0 -30 V-46" />
          <circle className="nz-line nz-paper" cx="0" cy="-53" r="7" />
        </g>
      </Part>
      <Part show={[3]} delay={1.6}>
        <Text note={layout.receiptNote} className="nz-note-text nz-shu-fill" />
      </Part>

      {/* Step 4: into the public log, and you check it */}
      <Part show={[4]}>
        <text className="nz-screen-label" x={log.x + 104} y={log.y - 10} textAnchor="middle">
          PUBLIC LOG
        </text>
        {[0, 1, 2, 3, 4].map((index) => (
          <rect
            key={index}
            className="nz-line nz-paper"
            x={log.x + index * 44}
            y={log.y}
            width="32"
            height="28"
            rx="3"
          />
        ))}
        <path
          className="nz-line nz-faint"
          d={[0, 1, 2, 3].map((index) => `M${log.x + 32 + index * 44} ${log.y + 14} H${log.x + 44 + index * 44}`).join(" ")}
        />
        <path className="nz-line nz-shu-stroke nz-draw" pathLength={1} d={paths.toLog} markerEnd={`url(#${arrowShu})`} />
      </Part>
      <Part show={[4]} className="nz-flight" style={flight}>
        <rect className="nz-line nz-paper nz-shu-stroke" x="-12" y="-8" width="24" height="16" rx="2" />
        <path className="nz-line nz-shu-stroke" d="M-12 -8 L0 1 L12 -8" />
      </Part>
      <Part show={[4]} delay={1.4}>
        <rect className="nz-line nz-shu-stroke" x={log.x + 4 * 44} y={log.y} width="32" height="28" rx="3" />
        <Text note={layout.logNote} />
      </Part>
      <Part show={[4]} delay={1.6}>
        <path className="nz-line nz-shu-stroke nz-dashed" d={paths.toPhone} markerEnd={`url(#${arrowShu})`} />
      </Part>
    </svg>
  );
}
