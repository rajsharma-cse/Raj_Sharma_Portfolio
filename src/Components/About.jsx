import React from "react";

import { FaJava, FaReact } from "react-icons/fa";
import {
  SiSpringboot,
  SiMysql,
  SiTailwindcss,
  SiPostman,
  SiApachekafka,
  SiRedis,
} from "react-icons/si";

function About() {
  return (
    <section id="about" className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-10">

          <div>
            <h2 className="text-3xl font-bold mb-3"> About</h2>
            <p className="text-gray-600 leading-relaxed">
              I am Raj Sharma, a passionate Full Stack Developer focused
              on Java, Spring Boot, React and scalable backend systems.
              Enthusiastic in solving DSA problems and building
              real-world applications.
            </p>
          </div>

          <div>
            <h2 className="text-green-500 font-semibold text-xl">
             Education
            </h2>

            <ul className="text-gray-600 space-y-2">
              <li>🎓 B.Tech CSE – United University (2023–2027)</li>
              <li>📘 Intermediate – Kendriya Vidyalaya No. 2 (2023)</li>
              <li>📗 High School – Kendriya Vidyalaya No. 2 (2021)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-green-500 font-semibold text-xl">
               Skills & Expertise
            </h2>

            <div className="flex flex-wrap gap-3">
              {[
                "Java",
                "Python",
                "C",
                "MySQL",
                "JavaScript",
                "HTML/CSS",
                "Spring Boot",
                "React",
                "Hibernate",
                "JUnit"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-blue-600 hover:text-white transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-green-500 font-semibold text-xl">
              Certifications & Achievements
            </h2>

            <ul className="text-gray-600 space-y-2 list-disc list-inside mt-3">
              <li>2nd Position — 49-Day Coding Voyage (Aug 2025)</li>
              <li>3rd Position — Codehunt Inter-College Coding Competition (Nov 2024)</li>
              <li>4th Position — AI Startup Event, GDG Prayagraj (Team VRIDDHI– Seniornest) (May 2024)</li>
            </ul>
          </div>

        </div>

        {/* RIGHT SIDE ORBIT */}
        <div className="relative flex justify-center items-center h-[350px]">

          {/* CENTER TEXT */}
          <div className="absolute text-center">
            <h3 className="text-xl font-bold text-blue-600">
              Tech Stack
            </h3>
            <p className="text-sm text-gray-600">
              Enthusiastic in solving DSA 
            </p>
          </div>

          {/* ORBIT */}
          <div className="orbit-large">

            <FaJava className="orbit-item text-red-500" />
            <FaReact className="orbit-item text-blue-500" />
            <SiSpringboot className="orbit-item text-green-600" />
            <SiMysql className="orbit-item text-blue-700" />
            <SiTailwindcss className="orbit-item text-cyan-500" />
            <SiPostman className="orbit-item text-orange-500" />
            <SiApachekafka className="orbit-item text-black" />
            <SiRedis className="orbit-item text-red-600" />

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;