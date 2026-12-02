"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import { WorkStack } from "./WorkStack";
import type { WorkProject } from "./WorkCard";

export function SelectedWork() {
  const [headerVisible, setHeaderVisible] =
    useState(false);

  const sampleProjects: WorkProject[] = [
    {
      slug: "neel-dentistry",
      client: "Neel Dentistry",
      title: "Neel Dentistry",
      tags: ["Healthcare", "Website Development", "UI/UX"],
      image: "/images/work-office.jpg",
      number: "01",
      summary:
        "Neel Dentistry is a dental healthcare practice focused on providing professional dental care and treatment services. Its digital presence should communicate the clinic’s services clearly and help visitors learn more about the practice. The Dot’s work is centred on presenting the clinic through a clear, approachable online experience. The website content and structure are intended to make key information easier to explore and help prospective patients take the next step in contacting the practice.",
    },
    {
      slug: "dharaa-fashions",
      client: "DHARAA Fashions",
      title: "DHARAA Fashions",
      tags: ["Fashion", "E-commerce", "Website Development"],
      image: "/images/work-interior.jpg",
      number: "02",
      summary:
        "DHARAA Fashions is a fashion brand showcasing clothing and style collections to its customers. The brand’s digital storefront provides a space to present its products and communicate its identity to an online audience. The Dot’s project focuses on enhancing the brand’s digital shopping experience, with an emphasis on organised product presentation and straightforward browsing. The goal is to make it easier for customers to explore the collection and engage with the brand online.",
    },
    {
      slug: "poster-theory",
      client: "Poster Theory",
      title: "Poster Theory",
      tags: ["E-commerce", "Posters", "Art Prints", "UI/UX"],
      image: "/images/work-tower.jpg",
      number: "03",
      summary:
        "Poster Theory is an online poster store offering creative prints and Polaroid-style products. It gives customers a way to discover designs and bring visual expression into their personal spaces. The Dot is developing a distinctive e-commerce experience with a minimal, design-led interface. The platform is planned around curated poster collections, clear product choices, and options that allow customers to select suitable sizes and materials.",
    },
    {
      slug: "chandra-productions",
      client: "Chandra Productions",
      title: "Chandra Productions",
      tags: ["Media", "Website Development", "SEO", "GEO", "AEO"],
      image: "/images/work-office.jpg",
      number: "04",
      summary:
        "Chandra Productions is a creative production company operating in the media and production space. Its website serves as a central platform to introduce the company, communicate its services, and present its work to prospective clients. The Dot’s engagement focuses on strengthening the company’s digital presence through website development and a broader online visibility strategy. This includes search engine optimization (SEO), Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO).",
    },
    {
      slug: "hypx-wholesale",
      client: "HYPX Wholesale",
      title: "HYPX Wholesale",
      tags: ["Wholesale", "E-commerce", "Content Creation", "Reels", "T-shirt Photography", "Website Enhancement"],
      image: "/images/work-interior.jpg",
      number: "05",
      summary:
        "HYPX Wholesale is an online wholesale platform for clothing, serving customers looking to purchase apparel in bulk. Its e-commerce presence is designed to make wholesale product discovery and enquiries easier for buyers. The Dot supported the brand with content creation and website enhancement. This included scripting and producing short-form videos, shooting reels, photographing T-shirts, and improving the existing website to strengthen the brand’s online presentation.",
    },
    {
      slug: "vybn",
      client: "VYBN",
      title: "VYBN",
      tags: ["Fashion", "Apparel", "Content Creation", "Reels", "Product Photography", "Website Enhancement"],
      image: "/images/work-tower.jpg",
      number: "06",
      summary:
        "VYBN is a fashion and apparel brand offering streetwear and lifestyle pieces, including caps, T-shirts, and hoodies. The brand uses visual content to showcase its collections and connect with its audience. The Dot worked on the brand’s content production and digital presentation. Our work included developing reel scripts, shooting and producing short-form videos, carrying out product photography, and enhancing the brand’s existing website.",
    },
  ];

  /* =========================================================
     WORK INTRO HEADER

     NavigationTrigger controls the opening mascot journey.

     When DOT reaches its left-centre position:
       dot:work-header-show

     When leaving Work:
       dot:work-reset
     ========================================================= */

  useEffect(() => {
    const showHeader = () => {
      setHeaderVisible(true);
    };

    const resetHeader = () => {
      setHeaderVisible(false);
    };

    window.addEventListener(
      "dot:work-header-show",
      showHeader
    );

    window.addEventListener(
      "dot:work-reset",
      resetHeader
    );

    return () => {
      window.removeEventListener(
        "dot:work-header-show",
        showHeader
      );

      window.removeEventListener(
        "dot:work-reset",
        resetHeader
      );
    };
  }, []);

  return (
    <section
      id="work"
      className="
        relative
        h-[100svh]
        min-h-[720px]
        w-full
        overflow-hidden
        bg-white
        px-4
        py-9
        md:px-8
        md:py-11
        xl:py-12
      "
    >
      <div
        className="
          mx-auto
          flex
          h-full
          w-full
          max-w-[1440px]
          flex-col
        "
      >
        {/* =================================================
            HEADER

            Hidden until DOT finishes:
            NAV → CENTRE → LEFT-CENTRE
           ================================================= */}

        <div
          className="
            relative
            z-20
            flex
            shrink-0
            items-start
            justify-between
            gap-8
            transition-[opacity,transform]
            duration-700
            ease-[cubic-bezier(.16,1,.3,1)]
          "
          style={{
            opacity:
              headerVisible
                ? 1
                : 0,

            transform:
              headerVisible
                ? "translateY(0px)"
                : "translateY(14px)",

            pointerEvents:
              headerVisible
                ? "auto"
                : "none",
          }}
        >
          <div>
            <p
              className="
                font-sora
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.22em]
                text-black/38
                md:text-[11px]
              "
            >
              Selected work
            </p>

            <h2
              className="
                mt-2.5
                font-sora
                text-[34px]
                font-bold
                leading-[0.95]
                tracking-[-0.055em]
                text-[#181818]
                sm:text-[40px]
                md:text-[48px]
                xl:text-[52px]
              "
            >
              Featured Case Studies
            </h2>
          </div>

          <Link
            href="/work"
            className="
              group
              mt-1
              hidden
              items-center
              gap-2
              font-sora
              text-[12px]
              font-medium
              text-black/42
              transition-colors
              duration-300
              hover:text-black
              md:flex
            "
          >
            All projects

            <span
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            >
              →
            </span>
          </Link>
        </div>

        {/* =================================================
            WORK STAGE
           ================================================= */}

        <div
          className="
            min-h-0
            flex-1
          "
        >
          <WorkStack
            projects={sampleProjects}
          />
        </div>

        {/* MOBILE CTA */}

        <div
          className="
            mt-4
            shrink-0
            md:hidden
          "
          style={{
            opacity:
              headerVisible
                ? 1
                : 0,
          }}
        >
          <Link
            href="/work"
            className="
              inline-flex
              items-center
              gap-2
              font-sora
              text-[13px]
              font-semibold
              text-black/55
            "
          >
            All projects
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
