import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Chip } from "@heroui/chip";
import { Image } from "@heroui/image";

import { GithubIcon } from "../icons/general-icons";
import { WebsiteIcon } from "../icons/general-icons";
import { LinkButton } from "../buttons/link-button";

import { ImageType } from "@/types";

interface Props {
  header: string;
  body: string;
  technologies: string[];
  image: ImageType;
  githubLink: string;
  websiteLink?: string;
}

export const ProjectCard = ({
  header,
  body,
  technologies,
  image,
  githubLink,
  websiteLink,
}: Props) => {
  return (
    <>
      <Card
        isHoverable
        className="bg-primary-700 border-primary-600 max-w-[400px]"
      >
        <CardBody className="hover:bg-primary-500 flex flex-col items-center justify-center gap-4">
          <div className="flex flex-col items-center gap-4">
            <div className="justify-center">
              <p>
                <strong>{header}</strong>
              </p>
            </div>
            <Divider className="bg-primary-500" />
            <div className="flex flex-wrap justify-center gap-2">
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
            <Image
              isZoomed
              alt={image.alt}
              height={300}
              src={image.src}
              width={400}
            />
            <div>
              <p className="h-[70px]">{body}</p>
            </div>
          </div>
          <Divider className="bg-primary-500" />
          <div className="flex flex-row justify-center gap-6">
            <LinkButton href={githubLink} icon={<GithubIcon />} text="Code" />
            {websiteLink && (
              <LinkButton
                href={websiteLink}
                icon={<WebsiteIcon />}
                text="Demo"
              />
            )}
          </div>
        </CardBody>
      </Card>
    </>
  );
};
