import { Card, CardBody } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Image } from "@heroui/image";

import { LinkIcon } from "../icons/general-icons";
import { Country, CountryFlag } from "../icons/countries-icons";

import { CompanyType, ImageType } from "@/types";

interface Props {
  title: string;
  company: CompanyType;
  date: string;
  location: string;
  country: Country;
  technologies: string[];
  image: ImageType;
}

export const ExperienceCard = ({
  title,
  company,
  date,
  location,
  country,
  technologies,
  image,
}: Props) => {
  return (
    <>
      <Card
        isHoverable
        as="a"
        className="bg-primary-700 w-full"
        href={company.src}
        rel="noopener noreferrer"
        target="_blank"
      >
        <CardBody className="hover:bg-primary-500">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <div className="flex-shrink-0">
              <Image
                alt={image.alt}
                className="object-cover rounded-md w-24 h-24 sm:w-[200px] sm:h-[200px]"
                shadow="md"
                src={image.src}
              />
            </div>
            <div className="flex flex-col flex-grow min-w-0">
              <div className="flex flex-col gap-2">
                <h1 className="text-large font-md">{title}</h1>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground/90">
                    {company.name}
                  </h3>
                  <LinkIcon aria-hidden="true" className="flex-shrink-0" />
                </div>
                <p className="text-small text-foreground/80">{date}</p>
                <div className="flex flex-row items-center gap-2 text-small text-foreground/80">
                  <span>{location}</span>
                  <CountryFlag country={country} />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {technologies.map((tech) => (
                  <Chip
                    key={tech}
                    className="bg-primary-400 text-foreground font-bold"
                    size="lg"
                  >
                    {tech}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </>
  );
};
