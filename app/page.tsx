export default function Page() {
  const faqs = [
    {
      q: 'Which analytics platforms do you support?',
      a: 'Mixpanel and Amplitude are supported out of the box. More integrations are on the roadmap.'
    },
    {
      q: 'How are customer segments defined?',
      a: 'Segments are pulled directly from your analytics platform — plan tier, company size, signup cohort, or any custom property you track.'
    },
    {
      q: 'Is my data stored on your servers?',
      a: 'No. Queries run server-side on demand and results are never persisted. Your API keys are encrypted at rest.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold bg-[#161b22] border border-[#30363d] text-[#58a6ff] uppercase tracking-widest">
          Product Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          See exactly which features&nbsp;
          <span className="text-[#58a6ff]">each segment</span> actually uses
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect Mixpanel or Amplitude and get an interactive heatmap of feature adoption across every customer segment — in minutes, not sprints.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Get Access — $69/mo
        </a>
        {/* Mini heatmap preview */}
        <div className="mt-12 rounded-xl border border-[#30363d] bg-[#161b22] p-6 overflow-x-auto">
          <p className="text-xs text-[#8b949e] mb-4 text-left font-mono uppercase tracking-wider">Feature × Segment heatmap preview</p>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr>
                <th className="text-left text-[#8b949e] pb-2 pr-4 font-normal">Feature</th>
                {['Starter', 'Growth', 'Enterprise'].map(s => (
                  <th key={s} className="text-[#8b949e] pb-2 px-3 font-normal">{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Dashboard', vals: ['#0e4429', '#196c2e', '#2ea043'] },
                { name: 'Reports', vals: ['#196c2e', '#2ea043', '#56d364'] },
                { name: 'Integrations', vals: ['#0d1117', '#0e4429', '#196c2e'] },
                { name: 'API Access', vals: ['#0d1117', '#0d1117', '#2ea043'] },
                { name: 'Exports', vals: ['#0e4429', '#0e4429', '#56d364'] }
              ].map(row => (
                <tr key={row.name}>
                  <td className="pr-4 py-2 text-[#c9d1d9]">{row.name}</td>
                  {row.vals.map((bg, i) => (
                    <td key={i} className="px-3 py-2 text-center">
                      <span
                        className="inline-block w-10 h-6 rounded"
                        style={{ backgroundColor: bg }}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-sm text-[#8b949e] mb-1 uppercase tracking-widest font-semibold">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$69<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to understand your users</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Mixpanel & Amplitude connectors',
              'Unlimited segments & features',
              'Interactive D3.js heatmaps',
              'CSV export',
              'Slack digest (weekly)',
              'Priority support'
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#2ea043] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <p className="font-semibold text-[#58a6ff] mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
