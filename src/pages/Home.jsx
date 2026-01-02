import React from 'react';
import { ArrowRight, Settings, Code, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Slideshow from '../components/UI/Slideshow';

const Home = () => {
    return (
        <div className="home-page fade-in">
            {/* Slideshow Hero Section */}
            <Slideshow />


            {/* Welcome Section */}
            <section className="section bg-white text-center">
                {/* ... existing welcome content ... */}
                <div className="container">
                    <h4 className="welcome-label">WELCOME TO</h4>
                    <h2 className="welcome-title">GENTRIKS TECHNOLOGIES!</h2>
                    <div className="welcome-divider"></div>

                    <p className="welcome-text">
                        Gentriks Technologies is a specialized engineering consultancy delivering high-quality Mechanical Engineering and Design solutions. We help organizations and individuals turn ideas into reliable, efficient, and production-ready products using precision engineering and advanced simulation techniques.

                    </p>

                    <p className="welcome-text">
                        We offer a complete range of services including Product Design & Drafting, Reverse Engineering, Value Engineering, 3D Scan to CAD, and CAD-based design, supported by FEA services such as Static and Thermal Analysis. Our client-focused approach ensures optimized performance, reduced development time, and cost-effective solutions—making Gentriks Technologies a trusted engineering partner across industries.
                    </p>

                    <a href="https://peopletech.com/" target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                        About Company
                    </a>
                </div>
            </section>

            {/* Statistics Visualization Section */}
            <section className="section bg-secondary">
                <div className="container">
                    <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Our Impact</h2>
                    <div style={{ width: '100%', height: 400 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={[
                                    { name: 'Projects', completed: 150 },
                                    { name: 'Clients', completed: 80 },
                                    { name: 'Awards', completed: 12 },
                                    { name: 'Years', completed: 10 },
                                ]}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                                <XAxis dataKey="name" stroke="#ccc" tick={{ fill: '#ccc' }} />
                                <YAxis stroke="#ccc" tick={{ fill: '#ccc' }} />
                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.1)' }} contentStyle={{ backgroundColor: '#222', border: '1px solid #444', color: '#fff' }} />
                                <Bar dataKey="completed" name="Count" fill="var(--accent-primary)" barSize={50} radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="section bg-[var(--bg-primary)]">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Our Expertise</h2>
                        <p className="section-desc">Professional engineering solutions tailored to your needs.</p>
                    </div>

                    <div className="services-grid full-width-grid">
                        <ServiceCard
                            icon={<Settings size={32} />}
                            title="Mechanical Design"
                            desc="Comprehensive mechanical design and CAD drafting services."
                        />
                        <ServiceCard
                            icon={<Layers size={32} />}
                            title="FEA Services"
                            desc="Finite Element Analysis to ensure structural integrity."
                        />
                        <ServiceCard
                            icon={<Code size={32} />}
                            title="3D Scan to CAD"
                            desc="Reverse engineering from physical parts to digital models."
                        />
                        <ServiceCard
                            icon={<Settings size={32} />}
                            title="AI Projects"
                            desc="Detailed AI projects for production."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const ServiceCard = ({ icon, title, desc }) => (
    <div className="service-card">
        <div className="card-icon">{icon}</div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>
    </div>
);

export default Home;
