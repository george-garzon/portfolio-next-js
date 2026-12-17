import { Section } from "./rows";

export const skillGroups = [
  { title: "Skills", items: ["Web Development", "API Development", "AI / LLM Workflows", "Database Design", "DevOps / CI/CD", "Automation Testing", "UI/UX Implementation", "Mobile Development", "Containerization", "System Design", "Version Control (Git)", "Linux Administration"] },
  { title: "Programming Languages", items: ["JavaScript", "TypeScript", "Python", "PHP", "Dart", "Bash", "HTML5", "CSS3"] },
  { title: "Frameworks", items: ["Next.js", "React", "Flutter", "Vue.js", "Tailwind CSS", "CodeIgniter", "Node.js", "Fastify", "Express", "Flask", "Django", ".NET"] },
  { title: "Technologies", items: ["Linux", "Ubuntu", "Docker", "Git", "NPM", "Postman", "Swagger / OpenAPI", "LLM APIs", "Selenium", "Jenkins", "MySQL", "MariaDB", "MongoDB"] },
];

export function SkillsList() {
  return <Section id="skills" title="My toolkit" index={7}><div className="pf-skill-groups">{skillGroups.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div></Section>;
}
