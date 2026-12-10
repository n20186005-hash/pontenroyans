import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import StructuredData from '../../components/StructuredData'
import { siteUrl, sources } from '../../data/site-content'

const path = '/grotte-de-choranche'
const official = 'https://www.visites-nature-vercors.com/fr/grotte-de-choranche/'
const prepare = official + 'preparer-votre-visite/'
const faqs = [
  ['Peut-on entrer sans guide ?', 'Non. L’exploitant organise uniquement des visites accompagnées pour protéger la cavité. Choisissez un départ disponible ; l’achat sur place dépend des places restantes.'],
  ['Combien de temps prévoir ?', 'La visite guidée dure environ une heure. Prévoyez au moins une heure et demie sur le site et du temps pour rejoindre l’entrée depuis la billetterie.'],
  ['Comment s’habiller ?', 'La température annoncée est de 10 °C toute l’année. Emportez un vêtement chaud et des chaussures fermées, même après une promenade estivale dans le village.'],
  ['Une poussette peut-elle entrer ?', 'Non, les poussettes restent à l’entrée de la cavité. L’exploitant recommande un porte-bébé ventral ou dorsal ; le port sur les épaules est interdit.'],
  ['Peut-on prendre des photos ?', 'Oui, pendant la visite ordinaire, sans flash ni trépied et sans retarder le groupe. Les perches à selfies sont interdites.'],
  ['Les chiens sont-ils acceptés ?', 'Ils sont tolérés propres, calmes et tenus en laisse. Le guide peut refuser un animal selon son comportement ou le nombre de chiens déjà présents.'],
]

export const metadata: Metadata = {
  title: 'Grotte de Choranche : visite depuis Pont-en-Royans',
  description: 'Grotte de Choranche : fermeture pour travaux, réouverture annoncée le 16 décembre 2026 après-midi. Accès, billets, mobilité et conseils depuis Pont-en-Royans.',
  alternates: { canonical: path },
  openGraph: { title: 'Grotte de Choranche : préparer sa visite', url: siteUrl + path, locale: 'fr_FR', type: 'article', images: [{ url: '/images/nearby/choranche.jpg', alt: 'Concrétions à l’intérieur de la grotte de Choranche' }] },
}

export default function ChoranchePage() {
  return <main className="min-h-screen">
    <Header />
    <StructuredData data={[
      { '@context': 'https://schema.org', '@type': 'Article', headline: 'Grotte de Choranche : visite depuis Pont-en-Royans', inLanguage: 'fr', mainEntityOfPage: siteUrl + path, dateModified: '2026-12-09', author: { '@type': 'Organization', name: 'Pontenroyans' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: siteUrl }, { '@type': 'ListItem', position: 2, name: 'Grotte de Choranche', item: siteUrl + path }] },
    ]} />
    <article className="container mx-auto max-w-4xl px-4 pt-32 pb-16 text-[var(--text)]">
      <p className="text-sm"><Link href="/" className="underline">Accueil</Link> / <Link href="/que-faire-pont-en-royans" className="underline">Que faire</Link> / Grotte de Choranche</p>
      <h1 className="mt-8 font-display text-[clamp(2.2rem,5vw,4rem)] leading-tight">Grotte de Choranche : une visite souterraine après Pont-en-Royans</h1>
      <p className="mt-6 text-lg leading-8">Sous les falaises de Presles, la grotte de Choranche offre une étape différente des ruelles et des façades au-dessus de la Bourne. On y vient, en période d’ouverture, pour un parcours guidé autour des lacs, des rivières et des concrétions.</p>
      <aside className="mt-6 rounded-xl border border-[var(--border)] p-6 leading-8" aria-label="Fermeture temporaire">
        <h2 className="font-semibold text-xl">Fermeture pour travaux : réouverture annoncée le 16 décembre 2026 après-midi</h2>
        <p className="mt-3">Au 9 décembre 2026, la <a className="underline" href={official + 'reservez-vos-places-grotte-de-choranche/'}>billetterie officielle</a> indique que la grotte est fermée. L’exploitant annonce une reprise le mercredi 16 décembre après-midi : vérifiez sa confirmation avant de partir. Son <a className="underline" href="https://fr.linkedin.com/posts/visites-nature-vercors_fermeture-temporaire-de-la-grotte-de-choranche-activity-7525880570481078274-4Ki0">avis de travaux</a> interdit aussi l’accès à la route, au parking et aux chemins privés du site pendant la fermeture. Les conseils ci-dessous concernent une future visite en période d’ouverture.</p>
      </aside>
      <figure className="mt-8">
        <img src="/images/nearby/choranche.jpg" alt="Concrétions éclairées à l’intérieur de la grotte de Choranche" width="1456" height="2592" className="w-full max-h-[36rem] object-contain rounded-xl bg-black/20" />
        <figcaption className="mt-3 text-sm leading-6">Photo : <a className="underline" href="https://commons.wikimedia.org/wiki/User:Isabel_SBL">Isabel SBL</a>, 24 juillet 2016, <a className="underline" href="https://commons.wikimedia.org/wiki/File:Grotte_de_Choranche.jpg">Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Fichier original, sans modification.</figcaption>
      </figure>
      <h2 className="mt-12 font-display text-3xl">Ce que l’on découvre</h2>
      <p className="mt-4 leading-8">L’eau qui traverse le calcaire façonne les galeries et dépose la calcite. Les fines stalactites creuses, appelées fistuleuses, comptent parmi les particularités du site. Le parcours présente aussi des protées, animaux cavernicoles originaires de Slovénie. La Salle de la Cathédrale accueille un spectacle son et lumière ; son accès par escalier reste une étape facultative.</p>
      <p className="mt-4 leading-8">L’ouverture touristique remonte à 1967. Le récit de la découverte locale en 1871 et les explorations d’Oscar Descombaz en 1897 permettent de replacer les aménagements actuels dans l’histoire de la spéléologie. <a className="underline" href={official + 'decouvrir/'}>Lire la présentation de l’exploitant</a>.</p>
      <h2 className="mt-12 font-display text-3xl">Billets et organisation</h2>
      <p className="mt-4 leading-8">La page tarifaire officielle consultée le 9 décembre 2026 indique, pour la période du 1er septembre au 31 décembre 2026, 14,20 € par adulte, 12,60 € pour les 11–17 ans et 9 € pour les 4–10 ans ; les moins de 4 ans sont gratuits. Ces montants correspondent à cette période, pas à une garantie pour une visite ultérieure.</p>
      <p className="mt-4 leading-8">L’exploitant conseille fortement l’achat en ligne. Consultez les départs proposés pour votre date sur sa <a className="underline" href={prepare + 'horaires-et-tarifs/'}>page horaires et tarifs</a>. Après l’achat, vérifiez la réception du billet électronique. Le temps d’approche depuis l’accueil s’ajoute aux démarches en billetterie.</p>
      <h2 className="mt-12 font-display text-3xl">Venir depuis Pont-en-Royans</h2>
      <p className="mt-4 leading-8">L’adresse est 2865 route des Grottes, 38680 Choranche. L’exploitant annonce environ 20 minutes depuis Pont-en-Royans ; cette indication dépend de la circulation et des conditions routières. Un parking gratuit est prévu sur place. Vérifiez <a className="underline" href={sources.road}>l’état des routes du Vercors</a> avant de partir et utilisez les <a className="underline" href={prepare + 'comment-venir/'}>indications d’accès officielles</a>.</p>
      <h2 className="mt-12 font-display text-3xl">Mobilité : anticiper le chemin et les escaliers</h2>
      <p className="mt-4 leading-8">Un chemin d’environ 300 mètres sépare la billetterie de la cavité. La <a className="underline" href="https://www.visites-nature-vercors.com/fr/groupes/structure-medico-sociale/">page officielle destinée aux structures médico-sociales</a> annonce que les travaux rendent momentanément la grotte inaccessible aux fauteuils roulants. Une autre page décrit encore un accès avec accompagnateur : ne considérez donc pas cet ancien dispositif comme disponible. Contactez l’équipe avant tout achat. Le parcours intérieur comporte aussi des escaliers, notamment vers la Salle de la Cathédrale. <a className="underline" href={prepare + 'accessibilite-pmr/'}>Consulter les renseignements d’accessibilité</a>.</p>
      <h2 className="mt-12 font-display text-3xl">Un enchaînement simple pour la journée</h2>
      <ol className="mt-4 space-y-3 leading-8 list-decimal pl-6">
        <li>Promenez-vous dans Pont-en-Royans et repérez les <Link className="underline" href="/maisons-suspendues-pont-en-royans">maisons suspendues</Link> depuis les espaces publics.</li>
        <li>Rejoignez le site de Choranche en gardant une marge avant l’heure de rendez-vous indiquée sur le billet.</li>
        <li>Passez à l’accueil, puis suivez le chemin vers la grotte et le parcours accompagné.</li>
      </ol>
      <h2 className="mt-12 font-display text-3xl">Questions pratiques</h2>
      <p className="mt-4 leading-8">Les réponses suivantes s’appuient sur la <a className="underline" href={prepare + 'vos-questions-frequentes/'}>FAQ de l’exploitant</a>, consultée le 9 décembre 2026.</p>
      <dl className="mt-6 space-y-6">{faqs.map(([q, a]) => <div key={q}><dt className="font-semibold text-lg">{q}</dt><dd className="mt-2 leading-8 text-[var(--text-secondary)]">{a}</dd></div>)}</dl>
      <section className="mt-12 rounded-xl border border-[var(--border)] p-6">
        <h2 className="font-display text-3xl">Adresse et carte</h2>
        <p className="mt-4 leading-8">Grotte de Choranche — 2865 route des Grottes, 38680 Choranche.</p>
        <a className="mt-4 inline-block underline" href="https://www.google.com/maps/search/?api=1&query=Grotte+de+Choranche+2865+route+des+Grottes+38680+Choranche">Ouvrir le lieu dans Google Maps</a>
      </section>
      <p className="mt-10 text-sm leading-7">Rédaction : Pontenroyans. Vérification documentaire : 9 décembre 2026. Sources : pages de l’exploitant liées dans chaque rubrique ; <a className="underline" href="https://tourisme.saintmarcellin-vercors-isere.fr/top-10-incontournables/grotte-de-choranche/">présentation de l’office de tourisme</a>. Pour d’autres étapes, revenez au <Link className="underline" href="/que-faire-pont-en-royans">guide des visites autour du village</Link>.</p>
    </article>
    <Footer />
  </main>
}
