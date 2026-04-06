const workflowSteps = [
  {
    title: 'Capture Tasks',
    description: 'Collect incoming requests from email, meetings, and chat.',
    status: 'Done',
  },
  {
    title: 'Prioritize Work',
    description: 'Sort tasks by urgency, impact, and estimated effort.',
    status: 'In Progress',
  },
  {
    title: 'Execute & Track',
    description: 'Work in focused blocks and update status as you finish.',
    status: 'Next',
  },
  {
    title: 'Review Results',
    description: 'Validate outcomes and prepare handoff or follow-up items.',
    status: 'Next',
  },
]

const summaryCards = [
  {
    label: 'Active tasks',
    value: '12',
    detail: '+3 today',
  },
  {
    label: 'Completed this week',
    value: '38',
    detail: '91% on time',
  },
  {
    label: 'Team focus',
    value: '4h 20m',
    detail: 'Deep work block',
  },
]

const statusClasses = {
  Done: 'bg-emerald-400/15 text-emerald-200 ring-1 ring-inset ring-emerald-400/25',
  'In Progress': 'bg-amber-400/15 text-amber-100 ring-1 ring-inset ring-amber-400/25',
  Next: 'bg-sky-400/15 text-sky-100 ring-1 ring-inset ring-sky-400/25',
}

function App() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.2),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.16),transparent_32%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:items-end">
            <div className="space-y-5">
              <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-slate-950/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-200">
                Taskflow
              </span>
              <div className="space-y-3">
                <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  A focused workflow for planning, tracking, and shipping work.
                </h1>
                <p className="max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                  Replace the starter screen with a dashboard that keeps tasks moving through capture,
                  prioritization, execution, and review.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">
                  Create task
                </button>
                <button className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  View board
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {summaryCards.map((card) => (
                <article
                  key={card.label}
                  className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 shadow-lg shadow-slate-950/20"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-400">{card.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{card.value}</p>
                  <p className="mt-1 text-sm text-slate-300">{card.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-4" aria-label="Taskflow workflow">
          {workflowSteps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-[1.5rem] border border-white/10 bg-slate-950/55 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-950/65"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                  Step {index + 1}
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[step.status]}`}>
                  {step.status}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-white">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">{step.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}

export default App
