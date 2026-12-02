"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/data/interiorData";
import { MapPin, Calendar, ArrowUpRight } from "lucide-react";
import { useQuoteModal } from "@/components/QuoteModalContext";

interface ProjectsCatalogProps {
  projects: Project[];
}

export default function ProjectsCatalog({ projects }: ProjectsCatalogProps) {
  const { openQuoteModal } = useQuoteModal();
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filterTabs = [
    { label: "All Projects", id: "all" },
    { label: "Modular Kitchen", id: "Modular Kitchen" },
    { label: "Wardrobe", id: "Wardrobe" },
    { label: "TV Unit", id: "TV Unit" },
    { label: "Sofa", id: "Sofa" },
    { label: "Bedroom", id: "Bedroom" },
    { label: "Living Room", id: "Living Room" },
    { label: "Office Furniture", id: "Office Furniture" },
  ];

  // Filter projects based on tab selection
  const filteredProjects = projects.filter((project) => {
    return selectedFilter === "all" || project.category === selectedFilter;
  });

  return (
    <>
      {/* 2. Interactive Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-stone-200 pb-6">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedFilter(tab.id)}
            className={`px-5 py-2.5 text-xs font-bold rounded-lg transition duration-350 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${selectedFilter === tab.id
              ? "bg-primary text-white shadow"
              : "text-stone-600 bg-white border border-stone-200 hover:border-stone-400"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3. Portfolio Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group bg-white border border-stone-200/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition"
          >
            {/* Project Image Box */}
            <Link href={`/projects/${project.slug}`} className="block relative h-64 sm:h-80 w-full overflow-hidden bg-stone-100">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 620px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Category overlay */}
              <span className="absolute top-4 left-4 font-outfit text-xs font-bold text-stone-900 bg-white/95 px-2.5 py-1 rounded shadow-sm z-10">
                {project.category}
              </span>

              {/* Year overlay */}
              <span className="absolute bottom-4 right-4 flex items-center gap-1.5 font-outfit text-xs font-bold text-stone-300 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded z-10">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                Completed: {project.year}
              </span>
            </Link>

            {/* Text Content */}
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-outfit font-semibold text-base md:text-lg leading-normal tracking-normal text-stone-900 group-hover:text-primary transition">
                    <Link href={`/projects/${project.slug}`} className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      {project.title}
                    </Link>
                  </h3>
                  <div className="flex items-center gap-1.5 font-outfit text-xs sm:text-sm text-stone-500 mt-1.5">
                    <MapPin className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                    <span>{project.location}</span>
                  </div>
                </div>

                {/* Action button */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary border border-primary-cream transition hover:bg-primary hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  title="Request similar interior design"
                >
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </Link>
              </div>

              <p className="font-outfit text-sm md:text-base leading-relaxed text-stone-600 border-t border-stone-100 pt-4">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
