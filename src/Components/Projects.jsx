import React from "react";

function Projects() {
  const projects = [
    {
      title: "NagarSetu – AI-Powered Civic Complaint System",
      techStack: "React, Node.js, Express, Supabase, PostgreSQL, Gemini API",
      points: [
        "Architected a full-stack multi-portal system with role-based workflows for citizens, authorities, and contractors, enabling end-to-end complaint lifecycle management.",
        "Integrated Google Gemini API for AI-driven complaint prioritization and summarization; enforced RBAC with Supabase Auth and OTP-based 2FA.",
        "Built real-time tracking dashboards and a contractor assignment module, automating status updates and centralizing monitoring.",
      ],
    },
    {
      title: "Blogging Platform – RESTful Backend",
      techStack: "Java, Spring Boot, MySQL, Spring Data JPA, JWT",
      points: [
        "Designed a scalable REST API backend supporting CRUD for posts, tagging, and multi-role user management with JWT-based authentication and RBAC.",
        "Implemented pagination, sorting, and full-text search APIs; optimized MySQL queries via Spring Data JPA and efficient ORM mappings.",
      ],
    },
    {
      title: "Contact Management System – REST API",
      techStack: "Java, Spring Boot, MySQL, Postman",
      points: [
        "Built a RESTful microservice for full CRUD contact management with layered architecture, input validation, global exception handling, and Postman-documented endpoints.",
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14 underline underline-offset-8">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <div className="p-6 flex-grow">
                <h3 className="text-2xl font-bold text-blue-600 mb-2">
                  {proj.title}
                </h3>
                <p className="text-sm font-semibold text-gray-500 mb-4">
                  {proj.techStack}
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm">
                  {proj.points.map((point, i) => (
                    <li key={i} className="leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
