import Link from "next/link";
import { Wordmark } from "@/components/Nav";
import { Button } from "@/components/ui";

const SIGNALS = ["Discovery", "Catalog", "Saves", "Follows", "Retention"];

export default function Landing() {
  return (
    <div className="overflow-hidden">
      <header className="absolute inset-x-0 top-0 z-40 border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center px-5 md:px-8">
          <Link href="/" aria-label="Cortex home"><Wordmark size="lg" /></Link>
          <nav className="ml-auto flex items-center gap-5">
            <Link href="/dashboard" className="hidden text-sm text-fog hover:text-bone sm:block">Workspace</Link>
            <Button href="/analyze" variant="ghost">Open Cortex <span aria-hidden>↗</span></Button>
          </nav>
        </div>
      </header>

      <section className="noise relative flex min-h-[100svh] items-end border-b border-white/10 pt-28">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-[18%] top-[10%] h-[78vw] max-h-[980px] w-[78vw] max-w-[980px] rounded-full border border-violet/20" />
          <div className="absolute -right-[10%] top-[18%] h-[62vw] max-h-[760px] w-[62vw] max-w-[760px] rounded-full border border-white/10" />
          <div className="absolute right-[8%] top-[32%] h-[36vw] max-h-[460px] w-[36vw] max-w-[460px] rounded-full border border-violet/30 shadow-[inset_0_0_100px_rgba(200,255,61,.04)]" />
          <HeroNetwork />
          <div className="scan-line absolute right-0 top-0 h-px w-[58%] bg-gradient-to-r from-transparent via-violet/50 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-end gap-12 px-5 pb-10 md:px-8 md:pb-14 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="rise mono mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[.24em] text-fog">
              <span className="h-px w-10 bg-violet" /> Artist profile intelligence
            </div>
            <h1 className="display rise delay-1 max-w-5xl text-[clamp(4.5rem,13vw,11rem)] font-semibold uppercase leading-[.74] text-bone">
              Read the<br /><span className="text-violet">signal.</span>
            </h1>
            <div className="rise delay-2 mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Button href="/analyze">Start an analysis <span aria-hidden>→</span></Button>
              <p className="max-w-sm text-sm leading-6 text-fog">See exactly how discovery becomes catalog exploration, follows, repeat listening, and durable fandom.</p>
            </div>
          </div>
          <div className="rise delay-3 border-l border-white/10 pl-6">
            <div className="mono text-[9px] uppercase tracking-[.22em] text-fog">Inputs understood</div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {SIGNALS.map((signal) => <span key={signal} className="text-sm text-bone">{signal}</span>)}
            </div>
            <div className="mt-7 flex items-center gap-2 text-xs text-fog"><span className="h-1.5 w-1.5 rounded-full bg-violet" /> Analysis engine online</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-8 md:py-36">
        <div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <span className="mono text-[10px] uppercase tracking-[.22em] text-violet">01 / The system</span>
            <h2 className="display mt-5 max-w-sm text-5xl font-semibold leading-[.92] text-bone md:text-6xl">Less dashboard.<br />More direction.</h2>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {[
              ["Profile", "Build one evidence-led view of the artist across discovery, catalog, saves, and follows."],
              ["Diagnose", "See where casual listeners deepen into fans—and where they disappear."],
              ["Improve", "Leave with profile interventions and one measurable conversion experiment."],
            ].map(([title, copy], index) => (
              <div key={title} className="group grid gap-4 py-7 sm:grid-cols-[52px_150px_1fr] sm:items-start">
                <span className="mono text-[10px] text-fog">0{index + 1}</span>
                <h3 className="text-xl font-semibold text-bone transition-transform group-hover:translate-x-1">{title}</h3>
                <p className="max-w-lg text-sm leading-6 text-fog">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-panel/55">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="flex min-h-[520px] flex-col justify-between border-b border-white/10 p-7 md:p-12 lg:border-b-0 lg:border-r">
            <div>
              <span className="mono text-[10px] uppercase tracking-[.22em] text-violet">02 / Behavior graph</span>
              <h2 className="display mt-5 max-w-lg text-5xl font-semibold leading-[.94] md:text-6xl">Every outcome has a path.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-fog">Cortex maps the path from lead track to catalog exploration, follow behavior, and repeat listening so the profile’s conversion gap becomes testable.</p>
          </div>
          <div className="relative min-h-[520px] overflow-hidden bg-ink"><ProductGraph /></div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-8 md:py-36">
        <div className="flex flex-col items-start justify-between gap-10 border-t border-white/10 pt-10 md:flex-row md:items-end">
          <div>
            <span className="mono text-[10px] uppercase tracking-[.22em] text-fog">Your next move is in the data</span>
            <h2 className="display mt-5 max-w-3xl text-5xl font-semibold leading-[.9] md:text-7xl">Stop guessing.<br /><span className="text-violet">Run Cortex.</span></h2>
          </div>
          <Button href="/analyze">Begin analysis <span aria-hidden>→</span></Button>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-7 text-xs text-fog sm:flex-row sm:items-center sm:justify-between md:px-8">
          <Wordmark />
          <span className="mono uppercase tracking-[.14em]">Artist profile intelligence / 2026</span>
        </div>
      </footer>
    </div>
  );
}

function HeroNetwork() {
  return (
    <svg className="absolute right-[-8%] top-[12%] h-[70%] w-[70%] opacity-70" viewBox="0 0 900 700" fill="none">
      {[[120,350,380,130],[120,350,430,390],[380,130,700,250],[430,390,700,250],[430,390,710,540],[700,250,710,540]].map((e,i) => <line key={i} className="graph-line" style={{animationDelay:`${i*.12}s`}} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} stroke={i===3?"#C8FF3D":"#3A3E36"} strokeWidth="1" />)}
      {[[120,350],[380,130],[430,390],[700,250],[710,540]].map((n,i) => <g key={i} className="graph-node" style={{animationDelay:`${i*.45}s`}}><circle cx={n[0]} cy={n[1]} r={i===2?13:8} fill={i===2?"#C8FF3D":"#F3F5ED"}/><circle cx={n[0]} cy={n[1]} r={i===2?35:25} stroke={i===2?"#C8FF3D":"#F3F5ED"} opacity=".18"/></g>)}
    </svg>
  );
}

function ProductGraph() {
  const nodes = [{x:80,y:250,label:"Artist"},{x:240,y:120,label:"Release"},{x:250,y:390,label:"Catalog"},{x:440,y:245,label:"Audience"},{x:650,y:150,label:"Repeat"},{x:670,y:370,label:"Drop-off"}];
  const edges = [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5]];
  return <svg viewBox="0 0 760 520" className="absolute inset-0 h-full w-full">
    <defs><radialGradient id="g"><stop stopColor="#C8FF3D" stopOpacity=".18"/><stop offset="1" stopColor="#C8FF3D" stopOpacity="0"/></radialGradient></defs>
    <circle cx="440" cy="245" r="220" fill="url(#g)" />
    {edges.map(([a,b],i)=><line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={i===4?"#C8FF3D":"#34382F"} strokeWidth={i===4?2:1}/>) }
    {nodes.map((n,i)=><g key={n.label}><circle cx={n.x} cy={n.y} r={i===3?11:7} fill={i===3?"#C8FF3D":"#F3F5ED"}/><text x={n.x} y={n.y+28} textAnchor="middle" fill="#92998C" fontSize="11" fontFamily="monospace">{n.label}</text></g>)}
  </svg>;
}
