import { Country } from "@/components/icons/countries-icons";

export const experiences: {
  title: string;
  company: { name: string; src: string };
  date: string;
  location: string;
  country: Country;
  technologies: string[];
  image: { src: string; alt: string };
}[] = [
  {
    title: "Graduate Research Assistant",
    company: {
      name: "Columbia University Mailman School of Public Health",
      src: "https://www.publichealth.columbia.edu/",
    },
    date: "Mar 2025 - Now",
    location: "New York, NY, USA",
    country: "united_states_of_america",
    technologies: [
      "Python"
    ],
    image: {
      src: "/images/experiences_images/columbia_mailman.png",
      alt: "Columbia University Mailman School of Public Health",
    },
  },
  {
    title: "Data Scientist Intern",
    company: {
      name: "Analysis Group",
      src: "https://www.analysisgroup.com/",
    },
    date: "Jun 2024 - Aug 2024",
    location: "Boston, MA, USA",
    country: "united_states_of_america",
    technologies: [
      "Python",
      "TypeScript & React.js",
      ".NET",
      "Microsoft Azure",
    ],
    image: {
      src: "/images/experiences_images/analysis_group.png",
      alt: "Analysis Group",
    },
  },
  {
    title: "Software Engineer Intern",
    company: {
      name: "Bionomous SA",
      src: "https://bionomous.ch/",
    },
    date: "Feb 2023 - Aug 2023",
    location: "Villaz-Saint-Pierre, FR, CHE",
    country: "switzerland",
    technologies: ["Java & Android", "TypeScript & Vue.js", "Microsoft Azure"],
    image: {
      src: "/images/experiences_images/bionomous.jpg",
      alt: "Bionomous SA",
    },
  },
];
