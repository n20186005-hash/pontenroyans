type Reference = [label: string, href: string]
type Stop = { name: string; access: string; detail: string; guide?: Reference }
type Route = {
  id: string
  code: string
  theme: string
  title: string
  color: string
  summary: string
  stops: Stop[]
  advice: string
  booking: string
  reference: Reference
  ticket: Reference | null
}

export const itineraryPath = '/que-faire-pont-en-royans'
export const itineraryTitle = "Pont-en-Royans : la carte de 5 itinéraires dans le Royans et le Vercors"
export const itineraryDescription = "Choisissez parmi 5 itinéraires à Pont-en-Royans : maisons suspendues, grotte, cascade, balades en famille et à la campagne. Préparez votre sortie."
export const itineraryIntro = "Choisissez une sortie à partir de la carte : les maisons suspendues pour une heure à pied, Choranche pour une visite souterraine, la cascade Blanche pour marcher au fil de l’eau, Saint-Nazaire pour une sortie en famille ou Saint-André pour les chemins de campagne. Les temps de trajet, les boucles et les visites sur créneau vous aident à décider quoi combiner."

export const itineraries: Route[] = [
  {
    "code": "P",
    "id": "patrimoine",
    "theme": "Patrimoine",
    "title": "Les maisons suspendues à pied",
    "color": "#a33b32",
    "summary": "À pied · 1 h à 1 h 30 pauses comprises · de la place de la Halle aux berges de la Bourne. Idéal pour une première visite ou des photos.",
    "stops": [
      {
        "name": "Place de la Halle",
        "access": "Départ dans le centre ancien · 10 à 15 min · accès libre",
        "detail": "Commencez le matin sur cette petite place, puis suivez les ruelles du circuit patrimonial.",
        "guide": [
          "Histoire du bourg",
          "/histoire-pont-en-royans"
        ]
      },
      {
        "name": "Maisons suspendues",
        "access": "Environ 5 min à pied · 10 à 15 min · extérieurs en accès libre",
        "detail": "Repérez le surplomb des façades depuis les passages publics en allant vers le pont. Gardez les photos d’ensemble pour la rivière.",
        "guide": [
          "Où observer les façades",
          "/maisons-suspendues-pont-en-royans"
        ]
      },
      {
        "name": "Pont Picard",
        "access": "Environ 5 min à pied · 5 à 10 min · accès libre",
        "detail": "Sur le pont, tournez-vous d’abord vers les façades, puis vers le resserrement de la Bourne. Libérez le passage si vous prenez des photos."
      },
      {
        "name": "Berges de la Bourne",
        "access": "5 à 10 min à pied · 15 à 25 min · accès libre",
        "detail": "Descendez par les accès publics pour cadrer les maisons depuis le bas. En été, venez en début de matinée pour avoir plus d’espace sur les quais."
      }
    ],
    "advice": "Le pavé et les escaliers ralentissent la marche. Pour raccourcir le parcours, privilégiez le pont et les berges en repérant les accès sur le plan officiel.",
    "booking": "La promenade est gratuite. Si vous préférez une visite commentée, regardez les dates proposées par l’office de tourisme avant de fixer votre journée.",
    "reference": [
      "Plan patrimonial de l’office de tourisme",
      "https://tourisme.saintmarcellin-vercors-isere.fr/wp-content/uploads/2023/04/plan-pont-en-royans-2023-web.pdf"
    ],
    "ticket": null
  },
  {
    "code": "N",
    "id": "nature",
    "theme": "Nature et karst",
    "title": "De Choranche aux concrétions du Vercors",
    "color": "#226940",
    "summary": "Voiture et marche · 2 h 30 à 3 h aller-retour depuis Pont-en-Royans. Pour découvrir comment l’eau façonne les falaises et la roche.",
    "stops": [
      {
        "name": "Village de Choranche",
        "access": "Environ 10 min de route par la D531 · 15 à 20 min · accès libre",
        "detail": "Garez-vous sur le parking autorisé à la sortie du village. Faites la halte le matin si votre rendez-vous à la grotte est plus tard."
      },
      {
        "name": "Sentier d’accès de la grotte",
        "access": "Environ 10 min en voiture jusqu’au site, puis 15 min à pied depuis la billetterie",
        "detail": "Ajustez ce temps à votre rythme sur la montée. Le chemin se prend depuis le site de visite, après le rendez-vous en billetterie."
      },
      {
        "name": "Grotte de Choranche",
        "access": "Au bout du sentier · visite guidée payante d’environ 1 h",
        "detail": "Prévoyez 1 h 30 sur le site au total. Il fait environ 10 °C dans la cavité. Choisissez votre horaire de visite avant de caler les autres étapes.",
        "guide": [
          "Guide de la grotte et de ses accès",
          "/grotte-de-choranche"
        ]
      }
    ],
    "advice": "Regardez les restrictions sur la D531 le jour du départ. Sans visite souterraine, gardez la halte au village et revenez aux berges de Pont-en-Royans. Utilisez les parkings autorisés et les sentiers balisés.",
    "booking": "L’exploitant recommande la réservation en ligne et annonce la vente jusqu’à une heure avant chaque départ, selon les places. Réservez dès que votre horaire est fixé, surtout pendant les vacances.",
    "reference": [
      "Accès et sentiers autour de Choranche (Parc du Vercors)",
      "https://rando.parc-du-vercors.fr/trek/28039-Les-Grottes-de-Choranche"
    ],
    "ticket": [
      "Voir les créneaux officiels de la grotte de Choranche",
      "https://www.visites-nature-vercors.com/fr/grotte-de-choranche/reservez-vos-places-grotte-de-choranche/"
    ]
  },
  {
    "code": "E",
    "id": "eau",
    "theme": "Eau douce",
    "title": "De l’ancienne voie du tram à la cascade Blanche",
    "color": "#166398",
    "summary": "Boucle à pied depuis Sainte-Eulalie-en-Royans · 7,5 km et 240 m de montée selon le Parc · 2 h de marche, 2 h 30 à 3 h avec les pauses et le trajet en voiture depuis Pont-en-Royans.",
    "stops": [
      {
        "name": "Église de Sainte-Eulalie-en-Royans",
        "access": "5 à 10 min de voiture depuis Pont-en-Royans par la D518 · 5 à 10 min sur place",
        "detail": "Partez du parking du village près de l’église. Le balisage jaune et vert vous envoie d’abord vers Pont-en-Royans. Départ conseillé le matin, surtout en été."
      },
      {
        "name": "Chemin des Tracols",
        "access": "Environ 20 à 35 min de marche · 5 min · accès libre",
        "detail": "Au carrefour, continuez vers Pont-en-Royans. Avant la Voie du Tram, l’itinéraire emprunte aussi de petites portions de route."
      },
      {
        "name": "Voie du Tram",
        "access": "Environ 25 à 35 min à pied · 5 à 10 min · accès libre",
        "detail": "Retrouvez le GR9 en direction du Pylone. Soyez attentif lors de la traversée de la D54 vers La Côte."
      },
      {
        "name": "Cascade Blanche",
        "access": "Environ 25 à 40 min à pied via La Côte · 10 à 20 min · accès libre si le sentier est ouvert",
        "detail": "Faites le crochet balisé depuis La Côte puis revenez à ce carrefour. Regagnez Sainte-Eulalie par Torpédo en gardant 15 à 25 min pour ce dernier tronçon."
      }
    ],
    "advice": "Observez la Vernaison depuis le sentier. Si la descente est fermée ou glissante après la pluie, poursuivez la boucle depuis La Côte sans le crochet.",
    "booking": "La randonnée est gratuite et se fait en autonomie. Téléchargez le tracé du Parc. Si vous arrivez par le car D05, consultez notamment l’horaire du retour.",
    "reference": [
      "Topo de la voie du Tram et de la cascade Blanche (Parc du Vercors)",
      "https://geo.pnr-vercors.fr/api/fr/treks/28285/la-voie-du-tram-cascade-blanche.pdf"
    ],
    "ticket": null
  },
  {
    "code": "F",
    "id": "famille",
    "theme": "Famille",
    "title": "Le lac et l’aqueduc de Saint-Nazaire-en-Royans",
    "color": "#9b4c12",
    "summary": "Voiture et courtes marches · 2 h 30 à 3 h 30 avec une visite, aller-retour depuis Pont-en-Royans. Une sortie à adapter à l’âge des enfants.",
    "stops": [
      {
        "name": "Bord du lac de la Bourne",
        "access": "15 à 20 min de voiture depuis Pont-en-Royans · 20 à 30 min · accès libre",
        "detail": "Commencez au pied de l’aqueduc, côté village. Prévoyez une pause près du lac et repérez les arches depuis la rive."
      },
      {
        "name": "Aqueduc de Saint-Nazaire-en-Royans",
        "access": "Environ 5 min à pied depuis la rive · 25 à 40 min · montée payante en saison",
        "detail": "Montez par l’ascenseur panoramique quand il fonctionne. Vérifiez l’heure de dernière montée avant de prévoir une visite sur le créneau du déjeuner."
      },
      {
        "name": "Grotte de Thaïs",
        "access": "5 à 10 min à pied après la descente de l’aqueduc · visite guidée payante d’environ 1 h",
        "detail": "Rendez-vous place des Fontaines de Thaïs. Munissez-vous d’un pull. La grotte est à environ 13 °C et l’exploitant n’y accepte pas les poussettes."
      }
    ],
    "advice": "L’exploitant annonce le retour de Thaïs au printemps 2027 après travaux. Hors ouverture, gardez les berges et la vue de l’aqueduc depuis le bas. Avec une poussette, restez sur les abords aménagés et vérifiez les accès avant la montée.",
    "booking": "Vérifiez les horaires et la billetterie de l’aqueduc auprès de l’office de tourisme. Si vous retenez Thaïs quand la grotte est ouverte, choisissez le départ guidé dès que vous avez fixé la date.",
    "reference": [
      "Horaires de montée et tarifs de l’aqueduc",
      "https://www.vercors-drome.com/preparer-son-sejour/quoi-faire-dans-le-royans-vercors/5451012_aqueduc-espace-royans-vercors/"
    ],
    "ticket": [
      "Consulter la billetterie officielle de la grotte de Thaïs",
      "https://www.visites-nature-vercors.com/fr/grotte-de-thais/reservez-vos-places-grotte-de-thais/"
    ]
  },
  {
    "code": "C",
    "id": "campagne",
    "theme": "Campagne",
    "title": "Hameaux et chemins de Saint-André-en-Royans",
    "color": "#743c8d",
    "summary": "Boucle à pied au départ du village · 6,5 km, environ 175 m de montée et 2 h de marche selon le Parc · 2 h 45 à 3 h avec les pauses et le trajet depuis Pont-en-Royans.",
    "stops": [
      {
        "name": "Village de Saint-André-en-Royans",
        "access": "Environ 10 à 15 min en voiture par la D58 · 15 à 20 min · accès libre aux rues",
        "detail": "Partez du centre et observez les abords du château et de l’église. Vérifiez les ouvertures séparément si vous souhaitez entrer."
      },
      {
        "name": "Hameau des Courtioux",
        "access": "Environ 25 à 35 min à pied via La Vieille Église · 5 à 10 min · accès libre sur le chemin",
        "detail": "Suivez le balisage jaune et vert. Traversez le hameau par le passage public et continuez vers le ruisseau du Tarze."
      },
      {
        "name": "Monteux",
        "access": "Environ 20 à 30 min à pied · 5 min · accès libre sur le chemin",
        "detail": "Après le ruisseau, poursuivez vers Saint-Romans jusqu’aux Granges. Laissez les accès aux parcelles dégagés."
      },
      {
        "name": "Les Granges",
        "access": "Environ 15 à 25 min à pied · 5 à 10 min · accès libre sur le chemin",
        "detail": "Obliquez vers Le Tarze, puis rentrez par le chemin de Bise. Gardez environ 35 à 45 min de marche pour revenir au village."
      }
    ],
    "advice": "Préférez le matin ou la fin d’après-midi par temps chaud. Si le terrain est détrempé, réduisez la sortie au bourg. Refermez les barrières et restez sur le balisage.",
    "booking": "Aucun billet pour cette boucle balisée. Téléchargez le topo du Parc. Si les horaires des cars ne conviennent pas, organisez votre retour en voiture ou en covoiturage.",
    "reference": [
      "Boucle de Saint-André-en-Royans, tracé et accès (Parc du Vercors)",
      "https://rando.parc-du-vercors.fr/fr/trek/29635-Decouvrir-le-patrimoine-de-Saint-Andre"
    ],
    "ticket": null
  }
]

export const itineraryFaqs: [question: string, answer: string][] = [
  [
    "Que voir à Pont-en-Royans si je n’ai qu’une heure ?",
    "Admirez les façades depuis le pont Picard puis depuis les berges. L’accès aux espaces publics est gratuit."
  ],
  [
    "Peut-on visiter Pont-en-Royans sans voiture ?",
    "Oui pour le village. Consultez le car T60 depuis Grenoble et le D05 depuis le secteur de Valence et Romans. Vérifiez l’aller et le dernier retour à la date de votre sortie. Pour la grotte de Choranche, prévoyez un trajet vérifié jusqu’au site."
  ],
  [
    "Quelle sortie choisir avec de jeunes enfants ?",
    "Pour peu de marche, privilégiez la rive à Saint-Nazaire et la vue de l’aqueduc. Les deux grottes ne prennent pas les poussettes. À Pont-en-Royans, les berges permettent une promenade courte sans monter dans toutes les ruelles."
  ],
  [
    "Le Musée de l’Eau peut-il remplacer une promenade sous la pluie ?",
    "L’exposition est fermée pour rénovation depuis octobre 2026. L’office de tourisme indique que la dégustation d’eaux se fait sur réservation. Si vous prévoyez une grotte à la place, vérifiez les créneaux et l’accès routier."
  ]
]

export const itineraryTips: [text: string, label: string, href: string][] = [
  [
    "En été, commencez tôt. Après une pluie, gardez une sortie courte au bourg si le terrain est glissant.",
    "Météo-France",
    "https://meteofrance.com/"
  ],
  [
    "Enregistrez le billet de la grotte avec l’heure de rendez-vous. Pour une dégustation d’eaux, consultez les modalités du musée.",
    "Musée de l’Eau",
    "/musee-eau-pont-en-royans"
  ],
  [
    "Vérifiez vos titres de voyage et, si nécessaire, vos démarches. Gardez une copie hors ligne de votre document, de votre itinéraire et de vos coordonnées d’assurance.",
    "France-Visas",
    "https://france-visas.gouv.fr/"
  ],
  [
    "Consultez le dernier car et téléchargez les cartes avant de partir. Emportez quelques euros pour les petits achats, une carte bancaire et un adaptateur type E si nécessaire.",
    "Car T60 depuis Grenoble",
    "https://www.laregionvoustransporte.fr/cars-region/cars-region-de-lisere/ligne/t60-pont-en-royans-grenoble/"
  ],
  [
    "Restez dans les passages publics et refermez les barrières en campagne. En cas d’urgence, composez le 112.",
    "Numéro d’urgence européen",
    "https://lannuaire.service-public.gouv.fr/centres-contact/R12069"
  ]
]
