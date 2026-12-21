import { TrafficCone } from "lucide-react";
import electrilePics from "../assets/images/electrilePics.webp";
import kolibrizPics from "../assets/images/kolibriz-site.webp";
import runMysteryPics from "../assets/images/run-mystery-reunion.webp";
import lavalPics from "../assets/images/site-dr-laval.webp";
import sofiaPics from "../assets/images/site-sofia-piccirilli.webp";
import CardWork from "../ui/CardWork";
import TitleSection from "./TitleSection";

export default function WorksSection() {
  const iconWorks = <TrafficCone size={36} color="#234E42" />;
  return (
    <section
      className="w-full h-auto flex-col justify-start items-start bg-[#F5F3EF]"
      id="projects"
    >
      <TitleSection
        icon={iconWorks}
        title="Works"
        textSize="text-4xl"
        color="text-black"
      />
      <ul className="w-full pt-16 xs:pt-2 tablet:pt-16">
        <li>
          <CardWork
            title="Electr'île"
            desc="spécialiste de la mobilité électrique à la Réunion"
            number="01"
            titleMarquee="ELECTR'ÎLE"
            link="https://www.electrile.re/"
            skillOne="Design"
            skillTwo="Next.js"
            skillThree="Tailwind CSS"
            skillFour="Directus CMS"
            skillFive="Maquettage"
            pics={electrilePics}
          />
        </li>
        <li>
          <CardWork
            title="Kolibriz"
            desc="Massage et Bien-être à la Réunion"
            number="02"
            titleMarquee="KOLIBRIZ"
            link="https://www.kolibriz.com/"
            skillOne="Migration"
            skillTwo="Wordpress"
            pics={kolibrizPics}
          />
        </li>
        <li>
          <CardWork
            title="Run Mystery"
            desc="Murder Party à la Réunion"
            number="03"
            titleMarquee="RUN MYSTERY"
            link="https://runmystery.com/"
            skillOne="Refonte"
            skillTwo="Wordpress"
            skillThree="Elementor"
            pics={runMysteryPics}
          />
        </li>
        <li>
          <CardWork
            title="VILLA SURYA"
            desc="Massage & Hosting"
            number="04"
            titleMarquee="VILLA SURYA"
            link="https://sofiapiccirilli.com/"
            skillOne="Next JS"
            skillTwo="Tailwind CSS"
            skillThree="Directus CMS"
            skillFour="Maquettage"
            pics={sofiaPics}
          />
        </li>
        <li>
          <CardWork
            title="Docteur Valérie Laval"
            desc="Medicine & Aesthetics"
            number="05"
            titleMarquee="DR VALERIE LAVAL"
            link="https://lyon-esthetique-dr-laval.com/"
            skillOne="Wordpress"
            skillTwo="Elementor"
            skillThree="Carte de visite"
            skillFour="Logo"
            pics={lavalPics}
          />
        </li>
      </ul>
    </section>
  );
}
