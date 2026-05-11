import React from "react";

function Experience() {
  const experiences = [
    {
      role: "Java Developer Intern (REST API)",
      company: "Prodesk IT",
      duration: "Jun 2025 – Jul 2025",
      location: "Remote",
      points: [
        "Built RESTful endpoints using Spring Boot following clean architecture; integrated API validations, exception handling, and DTO layers for efficient data transfer.",
        "Wrote unit tests for service layers, resolved API bugs, and collaborated with senior developers on microservice workflows and real-world deployments.",
      ],
    },
    {
      role: "Java Developer Intern (REST API)",
      company: "Code For Success",
      duration: "Jan 2025 – Jun 2025",
      location: "Remote",
      points: [
        "Developed production-grade REST APIs using Java and Spring Boot, implementing CRUD operations, authentication modules, and optimizing API response times.",
        "Managed data persistence with MySQL and conducted thorough API testing using Postman.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14 underline underline-offset-8">
          Internship Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md border border-gray-100"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-blue-600">
                    {exp.role}
                  </h3>
                  <p className="text-lg font-semibold text-gray-800 mt-1">
                    {exp.company}
                  </p>
                </div>
                <div className="mt-2 md:mt-0 text-gray-500 font-medium md:text-right">
                  <p>{exp.duration}</p>
                  <p>{exp.location}</p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4">
                {exp.points.map((point, i) => (
                  <li key={i} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
