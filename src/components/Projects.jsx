import React from "react";

const sampleProjects = [
  {
    title: "Project One",
    desc: "A short description of a business-oriented project.",
    url: "#"
  },
  {
    title: "Project Two",
    desc: "A creative passion project — interactive demo or art piece.",
    url: "#"
  },
  {
    title: "Project Three",
    desc: "Open-source tool or library showcase.",
    url: "#"
  }
];

export default function Projects() {
  return (
    <section className="projects container">
      <h2>Projects</h2>
      <div className="grid">
        {sampleProjects.map((p, i) => (
          <article key={i} className="card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a className="link" href={p.url}>View</a>
          </article>
        ))}
      </div>
    </section>
  );
}