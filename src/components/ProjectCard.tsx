import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, GitBranch, ArrowRight } from 'lucide-react';

interface Project {
    title: string;
    description: string;
    image: string;
    tags: string[];
    github: string;
    demo: string;
}

interface ProjectCardProps {
    project: Project;
}

interface ProjectLinkProps {
    icon: React.ReactNode;
    href: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            style={{
                backgroundColor: 'var(--surface-color)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--outline)',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column'
            }}
            onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(99, 102, 241, 0.3)';
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'var(--outline)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/9' }}>
                <img
                    src={project.image}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
                    onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    display: 'flex',
                    gap: '0.5rem'
                }}>
                    <ProjectLink icon={<GitBranch size={18} />} href={project.github} />
                    <ProjectLink icon={<ExternalLink size={18} />} href={project.demo} />
                </div>
            </div>

            <div style={{ padding: '2rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    {project.tags.map(tag => (
                        <span key={tag} style={{
                            fontSize: '0.7rem',
                            fontFamily: 'var(--font-mono)',
                            backgroundColor: 'var(--surface-light)',
                            color: 'var(--secondary)',
                            padding: '0.2rem 0.6rem',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--outline)'
                        }}>
                            {tag.toUpperCase()}
                        </span>
                    ))}
                </div>

                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-high)' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-medium)', fontSize: '0.95rem', marginBottom: '2rem', flexGrow: 1 }}>{project.description}</p>

                <a
                    href={project.demo}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'var(--primary)',
                        fontWeight: 600,
                        fontSize: '0.9rem'
                    }}
                >
                    View Case Study <ArrowRight size={16} />
                </a>
            </div>
        </motion.div>
    );
};

const ProjectLink: React.FC<ProjectLinkProps> = ({ icon, href }) => (
    <a
        href={href}
        style={{
            backgroundColor: 'rgba(15, 15, 15, 0.8)',
            backdropFilter: 'blur(4px)',
            color: 'white',
            padding: '0.5rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease'
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'var(--primary)')}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'rgba(15, 15, 15, 0.8)')}
    >
        {icon}
    </a>
);

export default ProjectCard;
