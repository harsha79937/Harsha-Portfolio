
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Contact from './pages/Contact';

function App() {
    return (
        <Router>
            <div style={{
                minHeight: '100vh',
                backgroundColor: 'var(--background)',
                color: 'var(--text-high)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Background Decorative Element */}
                <div style={{
                    position: 'fixed',
                    top: '-10%',
                    right: '-10%',
                    width: '60vw',
                    height: '60vw',
                    background: 'radial-gradient(circle, rgba(192, 193, 255, 0.08) 0%, transparent 70%)',
                    zIndex: 0,
                    pointerEvents: 'none'
                }} />
                <div style={{
                    position: 'fixed',
                    bottom: '-10%',
                    left: '-10%',
                    width: '50vw',
                    height: '50vw',
                    background: 'radial-gradient(circle, rgba(76, 215, 246, 0.05) 0%, transparent 70%)',
                    zIndex: 0,
                    pointerEvents: 'none'
                }} />

                <Navbar />
                <main style={{ position: 'relative', zIndex: 1 }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/skills" element={<Skills />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>

                <footer style={{
                    padding: '4rem 0',
                    borderTop: '1px solid var(--outline)',
                    marginTop: 'var(--section-gap)',
                    position: 'relative',
                    zIndex: 1,
                    backgroundColor: 'rgba(12, 19, 34, 0.5)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                        <p>© 2026 HARSHA // DEVARCHITECT. POWERED BY KINETIC LOGIC.</p>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;
