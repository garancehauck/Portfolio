
import {
  HeartHandshake,
  House,
  Users,
  Trophy,
  ArrowUpRight,
  HandHeart,
} from "lucide-react";

const engagements = [
  {
    icon: House,
    category: "Service civique · 2023–2024",
    title: "Vivre et partager le quotidien",
    organization: "Simon de Cyrène · Nantes",
    description:
      "Pendant 8 mois, j’ai vécu au sein d’un habitat partagé avec des personnes en situation de handicap. Une expérience qui s’est prolongée par 2 mois en tant qu’assistante interne, dans le cadre d’un contrat.",
    details: [
      "Accompagnement dans les activités du quotidien",
      "Préparation des repas et moments de vie partagés",
      "Organisation d’activités, de jeux et de sorties",
      "Participation à la vie collective de la maison",
    ],
    highlight:
      "Une expérience fondée sur le vivre-ensemble, la rencontre et le partage du quotidien.",
    color: "blue",
  },
  {
    icon: Users,
    category: "Bénévolat · Depuis plusieurs années",
    title: "Créer du lien et partager des moments",
    organization: "Comme les Autres",
    description:
      "Un engagement auprès de personnes en situation de handicap, à travers des temps de rencontre, des événements et des projets collectifs.",
    details: [
      "Organisation de CLApéros et de rencontres conviviales",
      "Participation au projet Baroud",
      "Recherche d’activités et de lieux accessibles",
    ],
    highlight:
      "Favoriser les rencontres, les découvertes et les moments partagés.",
    color: "coral",
  },
  {
    icon: Trophy,
    category: "Bénévolat · Événements sportifs",
    title: "Faire vivre le sport inclusif",
    organization: "CAPSAAA",
    description:
      "Une participation à différents événements autour du sport et du handicap, notamment lors de la Women’s Cup et du premier championnat du monde de rugby fauteuil féminin.",
    details: [
      "Accueil et orientation du public",
      "Gestion de la billetterie",
      "Distribution de programmes et de livrets",
      "Appui à l’organisation selon les besoins",
    ],
    highlight:
      "Découvrir les coulisses d’un événement sportif et contribuer à le rendre accessible au public.",
    color: "blue",
  },
  {
    icon: HandHeart,
    category: "Projet à venir · Sénégal",
    title: "S’engager autrement",
    organization: "Mission humanitaire · M’Bour",
    description:
      "Un projet de départ au Sénégal pour participer à une mission humanitaire auprès d’une pouponnière. Une nouvelle expérience de rencontre, de partage et d’engagement.",
    details: [
      "Participation à la vie quotidienne de la structure",
      "Rencontre avec les équipes et les enfants",
      "Découverte d’un nouvel environnement culturel",
    ],
    highlight:
      "Une aventure humaine que je m’apprête à vivre.",
    color: "coral",
    upcoming: true,
  },
];

function EngagementCard({ item, index }) {
  const Icon = item.icon;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#1B00C9]/10 bg-white p-6 shadow-[0_5px_22px_rgba(16,10,69,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(16,10,69,0.09)] sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span
          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
            item.color === "coral"
              ? "bg-[#F23850]/10 text-[#F23850]"
              : "bg-[#1B00C9]/[0.07] text-[#1B00C9]"
          }`}
        >
          <Icon size={22} />
        </span>

        {item.upcoming && (
          <span className="rounded-full bg-[#FFF0F2] px-3 py-1.5 text-[0.7rem] font-bold text-[#F23850]">
            À venir
          </span>
        )}
      </div>

      <p className="mb-2 text-[0.7rem] font-bold uppercase tracking-[0.13em] text-[#F23850]">
        {item.category}
      </p>

      <h3 className="mb-2 text-xl font-extrabold leading-snug tracking-tight text-[#171717]">
        {item.title}
      </h3>

      <p className="mb-4 text-sm font-bold text-[#1B00C9]">
        {item.organization}
      </p>

      <p className="mb-5 text-sm leading-relaxed text-[#171717]/65">
        {item.description}
      </p>

      <ul className="mb-6 space-y-2.5">
        {item.details.map((detail) => (
          <li
            key={detail}
            className="flex items-start gap-2 text-sm leading-relaxed text-[#171717]/75"
          >
            <span className="mt-0.5 font-bold text-[#F23850]">↗</span>
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto rounded-2xl bg-[#F5F5F7] p-4">
        <p className="text-sm font-semibold leading-relaxed text-[#100A45]">
          {item.highlight}
        </p>
      </div>
    </article>
  );
}

export default function Engagements() {
  return (
    <section
      id="engagements-section"
      className="scroll-mt-28 px-5 py-16 md:px-10 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl md:mb-12">
          <p className="section-kicker">Au-delà des projets</p>

          <h2 className="section-title">
            Mes engagements<span className="text-[#F23850]">.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm font-medium leading-relaxed text-[#171717]/65 sm:text-base">
            Parce que les rencontres et les expériences humaines font aussi
            partie de mon parcours, je m’investis dans différentes actions
            associatives et solidaires.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {engagements.map((item, index) => (
            <EngagementCard
              key={item.organization}
              item={item}
              index={index}
            />
          ))}
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#100A45] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-9">
          <div className="flex items-start gap-4">
            <HeartHandshake
              size={27}
              className="mt-1 shrink-0 text-[#F23850]"
            />
            <div>
              <h3 className="text-lg font-extrabold">
                Des expériences qui nourrissent ma pratique
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
                Ces engagements enrichissent mon regard sur l’accompagnement,
                l’autonomie, l’inclusion et la place de chacun dans la société.
              </p>
            </div>
          </div>
          <span className="handwritten shrink-0 text-xl text-[#F23850]">
            Et ce n’est pas fini !
          </span>
        </div>
      </div>
    </section>
  );
}
