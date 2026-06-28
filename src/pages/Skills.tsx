import React from 'react';
import { motion } from 'framer-motion';
import { Database, Server, Globe, Cpu } from 'lucide-react';

interface SkillCategory {
    title: string;
    icon: React.ReactNode;
    color: string;
    skills: string[];
}

interface Experience {
    year: string;
    role: string;
    company: string;
    desc: string;
}

const Skills: React.FC = () => {
    const skillCategories: SkillCategory[] = [
        {
            title: "Frontend Engineering",
            icon: <Globe size={24} />,
            color: "var(--primary)",
            skills: ["React / Angular.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 / CSS3", "Axios / API Integration", "React Router", "Authentication Handling", "UI Designing"]
        },
        {
            title: "Backend Development",
            icon: <Server size={24} />,
            color: "var(--secondary)",
            skills: ["Node.js / Express", "Go (Golang)", "Python / FastAPI", "Java", "Spring Boot", "JWT Authentication", "Backend Integration"]
        },
        {
            title: "Database & Storage",
            icon: <Database size={24} />,
            color: "var(--tertiary)",
            skills: ["PostgreSQL / PgAdmin", "MySQL", "Vector DB", "Database Design", "Prisma ORM", "Schema Design", "CRUD Operations", "Firebase"]
        },
        {
            title: "Tools & DevOps",
            icon: <Cpu size={24} />,
            color: "var(--primary)",
            skills: ["AWS / GCP", "Docker / K8s", "Terraform", "CI/CD Pipelines", "Linux Systems", "Cybersecurity"]
        }
    ];

    const experience: Experience[] = [
        {
            year: "2025(December) - Present",
            role: "Full Stack Software Engineer",
            company: "Krishnamurthy Software Solutions Pvt Ltd",
            desc: "Aspiring Full Stack Software Engineer with hands-on experience in building scalable web applications using React.js, Node.js, Express.js, JavaScript, and TypeScript. Worked on authentication systems, JWT token management, smart session handling, API integration, and database management using PostgreSQL and MySQL. Experienced in developing responsive frontend interfaces, backend APIs, and integrating real-world features such as survey management systems, rich text editors, and role-based authentication. Familiar with Git, GitHub workflows, Postman, Prisma ORM, pgAdmin, and deployment workflows. Also exploring AI-powered development workflows using MCP servers, AI coding assistants, vector databases, and modern developer tools. Passionate about learning scalable architectures, clean code practices, and building intelligent applications with AI integrations.."
        },
        {
            year: "2025(June) - 2025(Novemeber)",
            role: "Full Stack Developer Intern",
            company: "KrishnamurthyEdTech Pvt Ltd",
            desc: "Full Stack Developer Intern with hands-on experience in designing and developing modern web applications. Skilled in building responsive user interfaces, developing scalable backend services, integrating APIs, and working with databases. Passionate about learning new technologies, solving real-world problems, and delivering reliable, user-focused software solutions."
        },
        {
            year: "2023(Septmeber) - 2023(November)",
            role: "Full Stack Intern",
            company: "Varcons Pvt Ltd.",
            desc: "My role here was to work on building website, web templates and to assign responsibilities to teammates. Tech stack used: HTML, Css, Django, Node Js, Python."
        }
    ];

    return (
        <div style={{ paddingTop: '160px', paddingBottom: '100px' }}>
            <div className="container">
                {/* Skills Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: '6rem' }}
                >
                    <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4rem)', marginBottom: '4rem' }}>Technical <span style={{ color: 'var(--primary)' }}>Stack</span></h1>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem'
                    }}>
                        {skillCategories.map((cat, i) => (
                            <motion.div
                                key={cat.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                style={{
                                    backgroundColor: 'var(--surface-color)',
                                    padding: '2.5rem',
                                    borderRadius: 'var(--radius-lg)',
                                    border: '1px solid var(--outline)',
                                    height: '100%'
                                }}
                            >
                                <div style={{
                                    color: cat.color,
                                    marginBottom: '1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem'
                                }}>
                                    {cat.icon}
                                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-high)' }}>{cat.title}</h3>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                    {cat.skills.map(skill => (
                                        <span key={skill} style={{
                                            fontSize: '0.8rem',
                                            fontFamily: 'var(--font-mono)',
                                            backgroundColor: 'rgba(0,0,0,0.3)',
                                            color: 'var(--text-medium)',
                                            padding: '0.4rem 0.8rem',
                                            border: '1px solid var(--outline)',
                                            borderRadius: 'var(--radius-sm)'
                                        }}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Experience Timeline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Professional <span style={{ color: 'var(--secondary)' }}>Timeline</span></h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'var(--outline)' }}>
                        {experience.map((exp, i) => (
                            <div key={i} style={{
                                display: 'grid',
                                gridTemplateColumns: '200px 1fr',
                                backgroundColor: 'var(--background)',
                                padding: '3rem 0',
                                gap: '2rem'
                            }}>
                                <div style={{
                                    fontFamily: 'var(--font-mono)',
                                    color: 'var(--primary)',
                                    fontSize: '0.9rem',
                                    fontWeight: 600
                                }}>
                                    {exp.year}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{exp.role}</h3>
                                    <h4 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1rem', fontWeight: 500 }}>{exp.company}</h4>
                                    <p style={{ color: 'var(--text-medium)', maxWidth: '700px', lineHeight: '1.7' }}>{exp.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    div[style*="grid-template-columns: 200px 1fr"] {
                        grid-template-columns: 1fr !important;
                        padding: 2rem 0 !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Skills;
