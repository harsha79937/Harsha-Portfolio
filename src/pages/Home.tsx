import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Mail, ArrowRight, Layers, Cpu, Globe } from 'lucide-react';

interface SocialIconProps {
    icon: React.ReactNode;
    href: string;
}

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const Home: React.FC = () => {
    return (
        <div style={{ paddingTop: '160px', paddingBottom: '100px' }}>
            <div className="container">
                <div style={{ maxWidth: '900px' }}>
                    {/* Status Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            backgroundColor: 'rgba(78, 222, 163, 0.1)',
                            border: '1px solid rgba(78, 222, 163, 0.3)',
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-full)',
                            marginBottom: '2.5rem'
                        }}
                    >
                        <span style={{
                            width: '8px',
                            height: '8px',
                            backgroundColor: 'var(--tertiary)',
                            borderRadius: '50%',
                            boxShadow: '0 0 10px var(--tertiary)'
                        }}></span>
                        <span style={{
                            color: 'var(--tertiary)',
                            fontSize: '0.8rem',
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 600,
                            letterSpacing: '0.05em'
                        }}>AVAILABLE FOR NEW ARCHITECTURAL CHALLENGES</span>
                    </motion.div>

                    {/* Hero Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{
                            fontSize: 'clamp(3rem, 10vw, 5rem)',
                            lineHeight: 1.1,
                            marginBottom: '2.5rem',
                            fontWeight: 800
                        }}
                    >
                        Designing <span style={{ color: 'var(--primary)' }}>Scalable</span> Systems & <span style={{ color: 'var(--secondary)' }}>High-Performance</span> Code.
                    </motion.h1>

                    {/* Hero Bio */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{
                            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                            color: 'var(--text-medium)',
                            lineHeight: 1.6,
                            marginBottom: '3.5rem',
                            maxWidth: '750px'
                        }}
                    >
                        I'm Harsha, a Full-Stack Architect specialized in building robust, low-latency applications and cloud-native infrastructure. I bridge the gap between complex backend logic and premium user experiences.
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}
                    >
                        <button
                            style={{
                                backgroundColor: 'var(--primary)',
                                color: 'white',
                                padding: '1.2rem 2.5rem',
                                borderRadius: 'var(--radius-sm)',
                                border: 'none',
                                fontWeight: 700,
                                fontSize: '1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(192, 193, 255, 0.4)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            View Architecture <ArrowRight size={20} />
                        </button>

                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <SocialIcon icon={<Globe size={20} />} href="#" />
                            <SocialIcon icon={<LinkedInIcon />} href="#" />
                            <SocialIcon icon={<Mail size={20} />} href="#" />
                        </div>
                    </motion.div>
                </div>

                {/* Service Cards */}
                <div style={{
                    marginTop: '120px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2.5rem'
                }}>
                    <ServiceCard
                        icon={<Terminal color="var(--primary)" />}
                        title="Backend Engineering"
                        description="Designing distributed systems and microservices with high concurrent throughput and data integrity."
                    />
                    <ServiceCard
                        icon={<Layers color="var(--secondary)" />}
                        title="Full-Stack Development"
                        description="Building seamless, interactive frontend layers integrated with complex state management."
                    />
                    <ServiceCard
                        icon={<Cpu color="var(--tertiary)" />}
                        title="Cloud Infrastructure"
                        description="Automating cloud scaling, CI/CD pipelines, and secure infrastructure-as-code deployments."
                    />
                </div>
            </div>
        </div>
    );
};

const SocialIcon: React.FC<SocialIconProps> = ({ icon, href }) => (
    <a
        href={href}
        style={{
            width: '56px',
            height: '56px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--surface-color)',
            border: '1px solid var(--outline)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-medium)',
            transition: 'all 0.2s ease'
        }}
        onMouseOver={(e) => {
            e.currentTarget.style.borderColor = 'var(--primary)';
            e.currentTarget.style.color = 'var(--primary)';
            e.currentTarget.style.backgroundColor = 'rgba(192, 193, 255, 0.05)';
        }}
        onMouseOut={(e) => {
            e.currentTarget.style.borderColor = 'var(--outline)';
            e.currentTarget.style.color = 'var(--text-medium)';
            e.currentTarget.style.backgroundColor = 'var(--surface-color)';
        }}
    >
        {icon}
    </a>
);

const LinkedInIcon: React.FC = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </svg>
);

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
    <motion.div
        whileHover={{ y: -10 }}
        style={{
            backgroundColor: 'var(--surface-color)',
            padding: '3rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--outline)',
            transition: 'border-color 0.3s ease'
        }}
        onMouseOver={(e) => (e.currentTarget.style.borderColor = 'rgba(192, 193, 255, 0.3)')}
        onMouseOut={(e) => (e.currentTarget.style.borderColor = 'var(--outline)')}
    >
        <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: 'var(--background)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem',
            border: '1px solid var(--outline)'
        }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-medium)', fontSize: '0.95rem' }}>{description}</p>
    </motion.div>
);

export default Home;
