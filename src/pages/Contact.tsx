import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, Globe, MapPin } from 'lucide-react';

interface ContactLinkProps {
    icon: React.ReactNode;
    title: string;
    value: string;
}

const Contact: React.FC = () => {
    return (
        <div style={{ paddingTop: '120px', paddingBottom: '80px' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '5rem' }}>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Let's <span style={{ color: 'var(--primary)' }}>Connect</span></h1>
                        <p style={{ color: 'var(--text-medium)', fontSize: '1.1rem', marginBottom: '3rem' }}>
                            Have a complex architectural challenge or a high-performance application in mind? I'm available for strategic consulting and engineering roles.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <ContactLink icon={<Mail color="var(--primary)" />} title="Email" value="harsha@devarchitect.io" />
                            <ContactLink icon={<MessageSquare color="var(--secondary)" />} title="Discord" value="harsha_dev#1234" />
                            <ContactLink icon={<MapPin color="var(--tertiary)" />} title="Location" value="Remote / San Francisco" />
                            <ContactLink icon={<Globe color="var(--primary)" />} title="Timezone" value="EST (UTC-5)" />
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{
                            backgroundColor: 'var(--surface-color)',
                            padding: '3rem',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--outline)',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                        }}
                    >
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-medium)', fontFamily: 'var(--font-mono)' }}>FULL NAME</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    style={{
                                        backgroundColor: 'rgba(0,0,0,0.2)',
                                        border: '1px solid var(--outline)',
                                        borderRadius: 'var(--radius-sm)',
                                        padding: '1rem',
                                        color: 'white',
                                        outline: 'none',
                                        transition: 'border-color 0.2s ease'
                                    }}
                                    onFocus={(e) => (e.target.style.borderColor = 'var(--primary)')}
                                    onBlur={(e) => (e.target.style.borderColor = 'var(--outline)')}
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-medium)', fontFamily: 'var(--font-mono)' }}>EMAIL ADDRESS</label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    style={{
                                        backgroundColor: 'rgba(0,0,0,0.2)',
                                        border: '1px solid var(--outline)',
                                        borderRadius: 'var(--radius-sm)',
                                        padding: '1rem',
                                        color: 'white',
                                        outline: 'none'
                                    }}
                                    onFocus={(e) => (e.target.style.borderColor = 'var(--primary)')}
                                    onBlur={(e) => (e.target.style.borderColor = 'var(--outline)')}
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-medium)', fontFamily: 'var(--font-mono)' }}>MESSAGE</label>
                                <textarea
                                    rows={5}
                                    placeholder="Tell me about your project..."
                                    style={{
                                        backgroundColor: 'rgba(0,0,0,0.2)',
                                        border: '1px solid var(--outline)',
                                        borderRadius: 'var(--radius-sm)',
                                        padding: '1rem',
                                        color: 'white',
                                        outline: 'none',
                                        resize: 'none'
                                    }}
                                    onFocus={(e) => (e.target.style.borderColor = 'var(--primary)')}
                                    onBlur={(e) => (e.target.style.borderColor = 'var(--outline)')}
                                />
                            </div>

                            <button
                                type="submit"
                                style={{
                                    backgroundColor: 'var(--primary)',
                                    color: 'white',
                                    padding: '1rem',
                                    borderRadius: 'var(--radius-sm)',
                                    border: 'none',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.75rem',
                                    marginTop: '1rem',
                                    transition: 'opacity 0.2s ease'
                                }}
                                onMouseOver={(e) => (e.currentTarget.style.opacity = '0.9')}
                                onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
                            >
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const ContactLink: React.FC<ContactLinkProps> = ({ icon, title, value }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{
            padding: '14px',
            backgroundColor: 'var(--surface-light)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex'
        }}>
            {icon}
        </div>
        <div>
            <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{title.toUpperCase()}</h4>
            <p style={{ fontSize: '1rem', color: 'var(--text-high)' }}>{value}</p>
        </div>
    </div>
);

export default Contact;
