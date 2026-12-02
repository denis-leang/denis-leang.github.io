import { Card, CardHeader } from "@heroui/card";
import { Image } from "@heroui/image";
import { Spacer } from "@heroui/spacer";

import { Country, CountryFlag } from "../icons/countries-icons";

interface Props {
  title: string;
  alt: string;
  src: string;
  country: Country;
}

export const TravelImageCard = ({ title, alt, src, country }: Props) => {
  return (
    <Card className="flex-1 bg-primary-600 border-primary-500 overflow-auto">
      <CardHeader className="pb-0 pt-2 px-4 flex-col items-center">
        <div className="flex flex-row items-center gap-2">
          <h1 className="text-md font-bold">{title}</h1>
          <CountryFlag country={country} />
        </div>
        <Spacer y={2} />
      </CardHeader>
      <Image
        isZoomed
        alt={alt}
        className="object-cover w-full lg:w-[320px]"
        classNames={{ wrapper: "w-full !max-w-full lg:w-auto" }}
        height={300}
        src={src}
      />
    </Card>
  );
};
