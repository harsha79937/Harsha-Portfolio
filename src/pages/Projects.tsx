import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';

interface Project {
    title: string;
    description: string;
    image: string;
    tags: string[];
    github: string;
    demo: string;
}

const Projects: React.FC = () => {
    const projects: Project[] = [
        {
            title: "AUGMENTED REALITY PRODUCT SHOWROOM",
            description: "Developed an interactive Augmented Reality (AR) product showroom using Unity and AR SDKs such as ARCore/ARKit, enabling users to visualize and interact with 3D product models in real-world environments. The application featured functionalities like real-time scaling, rotation, and lighting adjustments to simulate an immersive in-store experience. Focused on optimizing 3D asset performance for mobile devices, improving rendering efficiency and ensuring smooth cross-platform operation.",
            image: "https://www.kompanions.com/blog/ar-in-car-augmented-reality-in-automotive-industry",
            tags: ["HTML", "CSS", "Django", "Node Js"],
            github: "#",
            demo: "#"
        },
        {
            title: "AUTOMATED PNEUMONIA DIAGNOSIS LEVERAGING RESNET50 AND VGG16",
            description: "This project implements an automated pneumonia detection system using deep convolutional neural networks, specifically ResNet50 and VGG16 architectures. The models are fine-tuned on labeled chest X-ray datasets to perform binary classification (pneumonia vs. normal). Transfer learning and data augmentation techniques are employed to optimize performance, improve generalization, and achieve high diagnostic accuracy.",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200",
            tags: ["Flask", "Tensorflow", "Matplot", "HTML", "CSS", "React", "Open CV"],
            github: "#",
            demo: "#"
        },
        {
            title: "OmniStore Backend",
            description: "Architected a scalable e-commerce backbone supporting 10k+ concurrent requests using horizontally scaled Node.js clusters and PostgreSQL.",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200",
            tags: ["Node.js", "PostgreSQL", "AWS Lambda", "Terraform"],
            github: "#",
            demo: "#"
        },
        {
            title: "VaultGuard Security",
            description: "Zero-trust authentication framework designed for enterprise cloud applications, implementing OAuth2 and biometric verification.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
            tags: ["TypeScript", "Next.js", "Kuoer", "Vault"],
            github: "#",
            demo: "#"
        }
    ];

    return (
        <div style={{ paddingTop: '160px', paddingBottom: '100px' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: '5rem', maxWidth: '800px' }}
                >
                    <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4rem)', marginBottom: '1.5rem' }}>Architectural <span style={{ color: 'var(--primary)' }}>Showcase</span></h1>
                    <p style={{ color: 'var(--text-medium)', fontSize: '1.2rem', lineHeight: '1.6' }}>
                        A selection of engineered solutions focused on scalability, performance, and technical precision.
                    </p>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
                    gap: '4rem'
                }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                @media (max-width: 600px) {
                    div[style*="grid-template-columns"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Projects;
