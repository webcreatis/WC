"use client";

import { BoxReveal } from "@/components/ui/box-reveal";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import Image from "next/image";
import Link from "next/link";
import electrilePics from "../assets/images/site-electrile.webp";
import MarqueeHeader from "../ui/MarqueeHeader";
import ScrollIndicator from "./ScrollIndicator";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="hero-section w-full min-h-screen 2xl:h-screen flex flex-col justify-center items-center pt-10 s:pt-28 relative overflow-hidden"
    >
      {/* Background screenshot — covers the entire hero */}
      <div className="absolute inset-0 hidden md:block">
        <Image
          src={electrilePics}
          alt=""
          fill
          className="object-cover object-top opacity-30"
          priority
          aria-hidden="true"
        />
        {/* Left fade — protects text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgb(20,20,20) 20%, rgba(20,20,20,0.7) 45%, rgba(20,20,20,0.15) 75%, transparent 100%)",
          }}
        />
        {/* Bottom fade — blends into the next section */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgb(20,20,20) 0%, rgba(20,20,20,0.5) 15%, transparent 40%)",
          }}
        />
        {/* Top fade — blends with navbar */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgb(20,20,20) 0%, rgba(20,20,20,0.6) 10%, transparent 25%)",
          }}
        />
        {/* Green ambient tint */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-green/[0.03] to-green/[0.06]" />
      </div>

      {/* All content sits on top */}
      <div className="relative z-10 flex flex-col justify-center items-center w-full flex-1">
        <h2 className="text-9xl uppercase font-bold tracking-wide text-white font-jaapokki animate-fadeIn xs:mt-32 s:mt-16">
          <div className="flex space-x-1">
            <span className="letter inline-block min-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              w
            </span>
            <span className="letter inline-block min-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              e
            </span>
            <span className="letter inline-block min-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              b
            </span>
            <span className="letter inline-block min-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              c
            </span>
            <span className="letter inline-blockmin-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              r
            </span>
            <span className="letter inline-block min-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              e
            </span>
            <span className="letter inline-block min-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              a
            </span>
            <span className="letter inline-block min-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              t
            </span>
            <span className="letter inline-block min-w-[2vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              i
            </span>
            <span className="letter inline-block min-w-[3vw] text-[10vw] transform transition-all duration-300 ease-in-out">
              s
            </span>
          </div>
        </h2>
        <MarqueeHeader />

        {/* CTA HEADER */}
        <div className="w-full mt-5">
          <div className="max-w-7xl mx-auto px-6 py-10 lg:py-16 flex flex-col lg:flex-row items-center lg:items-center justify-between gap-10">
            {/* Texte */}
            <div className="flex-1 text-center lg:text-left lg:max-w-xl flex flex-col justify-center">
              <BoxReveal boxColor="#5FC593" width="100%" duration={0.4}>
                <h1 className="text-2xl text-left p-5 md:text-center md:text-3xl lg:text-left lg:p-0 font-bold mb-4 animate-fadeIn tracking-[-1] text-white">
                  <strong className="text-corail text-2xl md:text-3xl md:pr-1">
                    C
                  </strong>
                  réation web sur mesure à Lyon
                  <br />
                  <strong className="text-corail text-2xl md:text-3xl md:pr-1">
                    R
                  </strong>
                  efonte & Boost de votre présence web
                  <br />
                  <strong className="text-corail text-2xl md:text-3xl md:pr-1">
                    U
                  </strong>
                  X/UI Design qui convertit
                  <br />
                  <strong className="text-corail text-2xl md:text-3xl md:pr-1">
                    D
                  </strong>
                  éveloppement & solutions IA
                </h1>
              </BoxReveal>
              <BoxReveal boxColor="#5FC593" duration={0.6}>
                <p className="p-5 text-lg text-left md:text-xl mb-6 animate-fadeIn md:p-5 lg:p-0 text-white/80">
                  Freelance web à Lyon — je crée des sites qui attirent vos
                  visiteurs et transforment vos clics en clients. Design, code,
                  SEO, le tout boosté à l&#39;IA pour aller vite et taper fort.
                  <br />
                  <strong className="text-green">On en parle ?</strong>
                </p>
              </BoxReveal>

              {/* Boutons CTA */}
              <BoxReveal boxColor="#5FC593" width="100%" duration={0.8}>
                <div className="mt-5 flex flex-col items-center gap-5 md:flex-row md:justify-center lg:justify-start md:w-full">
                  <InteractiveHoverButton className="bg-[#8AE4B6] border-transparent rounded-sm">
                    <Link
                      href="/contact"
                      className="animate-fadeIn buttonAction z-20 flex justify-center w-[200px] h-[3rem] p-2 text-xs items-center uppercase cursor-pointer text-black hover:text-white mobile:text-sm laptop:w-[150px] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-corail"
                    >
                      Devis gratuit
                    </Link>
                  </InteractiveHoverButton>
                  <InteractiveHoverButton className="border-transparent rounded-sm">
                    <Link
                      href="https://calendly.com/contact-webcreatis/30min"
                      className="buttonAction z-20 flex justify-center w-[200px] h-[3rem] p-2 text-xs items-center uppercase cursor-pointer rounded-md text-[#5FC593] mobile:text-sm laptop:w-[150px] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-corail"
                    >
                      RDV en ligne
                    </Link>
                  </InteractiveHoverButton>
                </div>
              </BoxReveal>
            </div>

            {/* Dernier Projet — floating badge, cliquable */}
            <BoxReveal boxColor="#5FC593" duration={0.6}>
              <div className="hidden lg:flex flex-col items-end gap-3 animate-fadeIn self-end">
                <div className="flex items-center gap-2 backdrop-blur-md bg-black/30 border border-white/10 rounded-full px-4 py-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green" />
                  </span>
                  <span className="text-green text-xs uppercase tracking-[0.2em] font-raleway">
                    Dernier projet
                  </span>
                </div>
                <Link
                  href="https://www.electrile.re"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-jaapokki text-xl tracking-wider hover:text-green transition-colors duration-300"
                >
                  ELECTR&apos;ÎLE ↗
                </Link>
                <span className="text-white/40 text-xs font-raleway">
                  Mobilité électrique · La Réunion
                </span>
              </div>
            </BoxReveal>
          </div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
