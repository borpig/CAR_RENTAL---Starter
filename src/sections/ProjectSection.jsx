import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import ProjectCard from "../components/ProjectCard";

import {featuredServices} from "../assets/assets";

const ProjectSection = () => {
  return (
    <section className="section-padding bg-black">
      <div className="max-w-7xl mx-auto">
        {/* HEADING */}
        <div
          className="flex flex-col sm:flex-row justify-between
        items-start sm:items-center mb-12"
        >
          <div>
            <h2 className="heading-2 clash-display grad1 from-zinc-50">
              Our Projects & <br className="" /> Activities
            </h2>
            <p className="text-zinc-400 max-w-lg">
              Discover the exciting projects and activities that our club
              undertakes to push the boundaries of electric vehicle technology.
            </p>
          </div>

          <Link
            to="/projects"
            className="mt-4 sm:mt-0 flex items-center text-sky-500 hover:text-sky-400 transition-colors"
          >
            View All Projects <MoveRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        {/* PROJECT CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:px-16">
          {featuredServices.map((service, index) => (
            <ProjectCard
              key={index}
              {...service}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
