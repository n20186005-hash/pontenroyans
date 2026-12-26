import Link from 'next/link'
import { itineraries, itineraryFaqs, itineraryTips } from '../data/royans-itineraries'
import { sources } from '../data/site-content'

const diagrams: Record<string, { points: [number, number][]; returnPath?: string }> = {
  P: { points: [[162, 215], [200, 208], [225, 230], [186, 248]] },
  N: { points: [[276, 190], [307, 165], [330, 134]] },
  E: { points: [[151, 323], [177, 286], [214, 300], [217, 361]], returnPath: 'M217 361 Q181 377 151 323' },
  F: { points: [[56, 252], [84, 231], [64, 201]] },
  C: { points: [[222, 104], [184, 122], [164, 90], [195, 66]], returnPath: 'M195 66 Q228 69 222 104' },
}

const linkClass = 'underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
const cardClass = 'rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-7'

function RoyansMap() {
  return (
    <figure className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-6">
      <div className="grid items-center gap-6 md:grid-cols-2">
        <svg viewBox="0 0 390 420" width="390" height="420" role="img"
          aria-labelledby="royans-map-title royans-map-desc"
          className="mx-auto block h-auto w-full max-w-[28rem] rounded-lg" fontFamily="system-ui, sans-serif">
          <title id="royans-map-title">Carte des cinq itinéraires autour de Pont-en-Royans</title>
          <desc id="royans-map-desc">Pont-en-Royans au centre sur la Bourne, Saint-André au nord, Choranche à l’est, Sainte-Eulalie au sud et Saint-Nazaire à l’ouest. Les points numérotés renvoient aux étapes.</desc>
          <rect width="390" height="420" fill="#faf1df" />
          <path d="M250 52q30-30 56 0t70-10M262 65q24-23 53-4t61-7M13 139q36-28 82-5m-76 15q31-23 70-6M276 319q29-30 54-12t47-7m-99 32q30-27 56-9t43-10" fill="none" stroke="#cbbf9d" strokeWidth="2" strokeLinecap="round" />
          <path d="M-8 234 C51 273 111 275 170 246 S245 202 277 210 S345 203 397 160 M179 419 C184 390 226 361 221 333 S193 276 188 242" fill="none" stroke="#9ec9d5" strokeWidth="8" />
          <g fill="#334850" fontSize="13" fontWeight="600">
            <text x="104" y="262">Bourne</text><text x="257" y="365">Vernaison</text>
          </g>
          <g stroke="#817768" strokeWidth="1.5" fill="none">
            <path d="M110 218L151 218M224 206L266 193M192 195L211 132M172 251L154 310" strokeDasharray="2 5" />
            <path d="M355 69V44m-6 7 6-7 6 7" />
          </g>
          <g fill="#342f29" fontSize="15" fontWeight="700">
            <text x="350" y="36">N</text>
            <text x="14" y="161">Saint-Nazaire-</text><text x="14" y="179">en-Royans</text>
            <text x="111" y="49">Saint-André-en-Royans</text>
            <text x="112" y="190">Pont-en-Royans</text><text x="269" y="232">Choranche</text>
            <text x="14" y="355">Sainte-Eulalie-</text><text x="14" y="373">en-Royans</text>
          </g>
          {itineraries.map(({ code, color }) => {
            const { points, returnPath } = diagrams[code]
            return (
              <g key={code} stroke={color} strokeWidth="3">
                <polyline points={points.map(([x, y]) => x + ',' + y).join(' ')} fill="none" strokeDasharray="4 5" strokeLinecap="round" />
                {returnPath && <path d={returnPath} fill="none" strokeDasharray="2 6" />}
                {points.map(([x, y], index) => (
                  <g key={index}>
                    <circle cx={x} cy={y} r="13" fill="#fff8ee" />
                    <text x={x} y={y} fill={color} stroke="none" fontSize="12" fontWeight="800" textAnchor="middle" dominantBaseline="central">
                      {code + (index + 1)}
                    </text>
                  </g>
                ))}
              </g>
            )
          })}
        </svg>
        <nav aria-label="Légende de la carte" className="space-y-2">
          {itineraries.map(({ id, code, theme, color }) => (
            <a key={id} href={'#' + id} className={'flex min-h-12 items-center gap-3 rounded-lg border border-[var(--border)] px-3 py-2 ' + linkClass}>
              <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full font-bold" style={{ color, backgroundColor: '#fff8ee' }}>{code}</span>
              {theme}
            </a>
          ))}
        </nav>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
        Carte schématique du Royans, sans échelle. Les pointillés indiquent l’ordre des étapes. Sur place, suivez les plans et tracés officiels.
      </figcaption>
    </figure>
  )
}

export default function RoyansItineraries() {
  return (
    <div className="container mx-auto mb-16 max-w-[var(--container)] space-y-8 px-4">
      <section aria-labelledby="carte-itineraires">
        <h2 id="carte-itineraires" className="font-display text-3xl">Carte des cinq itinéraires</h2>
        <RoyansMap />
      </section>
      {itineraries.map((route) => (
        <section key={route.id} id={route.id} aria-labelledby={route.id + '-titre'} className={cardClass + ' scroll-mt-28'}>
          <p className="font-semibold text-[var(--text-secondary)]">{route.theme}</p>
          <h2 id={route.id + '-titre'} className="mt-1 font-display text-3xl">{route.title}</h2>
          <p className="mt-3 leading-7 text-[var(--text-secondary)]">{route.summary}</p>
          <ol className="mt-5 divide-y divide-[var(--border)]">
            {route.stops.map(({ name, access, detail, guide }, index) => (
              <li key={name} className="flex min-w-0 items-start gap-3 py-4">
                <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-extrabold" style={{ color: route.color, backgroundColor: '#fff8ee' }}>{route.code + (index + 1)}</span>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="text-sm font-semibold leading-6 text-[var(--text-secondary)]">{access}</p>
                  <p className="leading-7 text-[var(--text-secondary)]">{detail}</p>
                  {guide && <Link href={guide[1]} className={linkClass}>{guide[0]}</Link>}
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-3 space-y-3 leading-7 text-[var(--text-secondary)]">
            <p>{route.advice}</p>
            <p>{route.booking}</p>
            <p><a className={linkClass} href={route.reference[1]}>{route.reference[0]}</a></p>
            {route.ticket && (
              <a href={route.ticket[1]} className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#19483b] px-4 py-3 text-center font-semibold leading-6 text-white hover:bg-[#22624f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto">
                {route.ticket[0]}
              </a>
            )}
          </div>
        </section>
      ))}
      <section aria-labelledby="conseils-itineraires" className={cardClass}>
        <h2 id="conseils-itineraires" className="font-display text-3xl">Conseils pour préparer la sortie</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-[var(--text-secondary)]">
          {itineraryTips.map(([tip, label, href]) => (
            <li key={href}>{tip}{' '}{href.startsWith('/') ? <Link href={href} className={linkClass}>{label}</Link> : <a href={href} className={linkClass}>{label}</a>}</li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <li><a href={sources.office} className={linkClass}>Horaires de l’office de tourisme</a></li>
          <li><a href={sources.road} className={linkClass}>État des routes du Vercors</a></li>
          <li><a href="https://storage.googleapis.com/is-wp-170-prod/uploads-prod/2026/08/cars_region_drome_ligned05_2026_2027.pdf" className={linkClass}>D05, secteur Valence–Romans</a></li>
        </ul>
      </section>
      <section aria-labelledby="faq-itineraires" className={cardClass}>
        <h2 id="faq-itineraires" className="font-display text-3xl">Questions fréquentes</h2>
        <dl className="mt-4 space-y-5">
          {itineraryFaqs.map(([question, answer]) => (
            <div key={question}>
              <dt className="font-semibold">{question}</dt>
              <dd className="mt-1 leading-7 text-[var(--text-secondary)]">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
