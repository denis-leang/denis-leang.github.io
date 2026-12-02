import { Country } from "@/components/icons/countries-icons";

export const timelineItems = [
  {
    title: "Sep 2023 - Dec 2024",
    cardTitle: "Columbia University",
    cardSubtitle: "M.S. in Data Science",
  },
  {
    title: "Sep 2020 - Aug 2023",
    cardTitle: "Télécom Saint-Étienne",
    cardSubtitle: "B.S./M.S. in Computer Science (Diplôme d'ingénieur)",
  },
  {
    title: "Sep 2017 - Aug 2020",
    cardTitle: "Lycée du Parc",
    cardSubtitle:
      "Preparation for the French national entrance examinations to Grandes Ecoles",
  },
];

export const timelineContent: {
  alt: string;
  src: string;
  url: string;
  location: string;
  country: Country;
}[] = [
  {
    alt: "Columbia University",
    src: "/images/timeline_images/columbia_university.jpg",
    url: "https://datascience.columbia.edu/",
    location: "New York City, NY, USA",
    country: "united_states_of_america",
  },
  {
    alt: "Telecom Saint-Etienne",
    src: "/images/timeline_images/telecom_saint_etienne.jpeg",
    url: "https://www.telecom-st-etienne.fr/en/",
    location: "Saint-Étienne, France",
    country: "france",
  },
  {
    alt: "Lycee du Parc",
    src: "/images/timeline_images/lycee_du_parc.jpg",
    url: "https://lyceeduparc.fr/ldp/rubrique1.html",
    location: "Lyon, France",
    country: "france",
  },
];
