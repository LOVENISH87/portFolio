import React, { useState, useEffect, useRef } from 'react';

// --- Sub Components (Defined first to avoid hoisting issues with arrow functions, 
// though function declarations would also work) ---

const MenuItem = ({ shortcut, label, onClick }) => (
    <div
        onClick={onClick}
        className="group cursor-pointer hover:text-terminal-pink transition-colors mb-2"
    >
        <span className="text-terminal-pink mr-4">[{shortcut}]</span>
        <span className="group-hover:underline underline-offset-4 decoration-terminal-pink">{label}</span>
    </div>
);

const SectionHeader = ({ title }) => (
    <div className="mb-8">
        <h2 className="text-2xl md:text-3xl text-terminal-pink font-bold mb-2">~/ {title}</h2>
        <div className="h-px bg-gray-700 dashed-border w-full"></div>
    </div>
);

const BackButton = ({ onClick }) => (
    <div className="mt-12 cursor-pointer inline-block" onClick={onClick}>
        <span className="border border-gray-600 px-4 py-2 font-bold rounded text-sm text-gray-400 hover:text-terminal-pink  hover:bg-blue-700 transition-colors">
            &larr; Back [esc]
        </span>
    </div>
);

const HomeScreen = ({ typedText, navigate }) => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in text-center">
        {/* Pipeline Failed Badge */}
        <div className="mb-8 text-left border-l-4 border-red-500 pl-4 py-2 bg-red-500/10 w-fit mx-auto pr-6 rounded-r">
            <div className="text-red-500 font-bold text-sm tracking-wider">✖ PIPELINE FAILED</div>
            <div className="text-red-400 font-mono text-xs mt-1">Error: Success is not final, failure is not fatal.</div>
            <div className="text-gray-500 text-[10px] mt-2">at /src/life/resilience.jsx:404</div>
        </div>

        {/* Welcome & Prompt */}
        <div className="text-xl md:text-2xl mb-12">
            <span className="text-terminal-blue mr-2">user@void:~$</span>
            <span>{typedText}</span>
            <span className="animate-blink text-blue-500 inline-block w-3 h-6 bg-terminal-text ml-1 align-middle"></span>
        </div>

        {/* Menu */}
        <nav className="flex flex-col items-start gap-[2px]    text-lg">
            <MenuItem shortcut="a" label="About" onClick={() => navigate('about')} />
            <MenuItem shortcut="s" label="Skills" onClick={() => navigate('skills')} />
            <MenuItem shortcut="p" label="Projects" onClick={() => navigate('projects')} />
            <MenuItem shortcut="c" label="Contact" onClick={() => navigate('contact')} />
        </nav>
    </div>
);

const AboutScreen = ({ goBack }) => (
    <div className="animate-fade-in w-full max-w-4xl mx-auto">
        <SectionHeader title="about" />
        <div className="space-y-4 leading-relaxed text-terminal-text/90 max-w-2xl text-lg">
            <p>
                Hello! I'm Lovenish, a student and a passionate MERN Stack + DevOps Developer. I enjoy building efficient, scalable web applications and robust infrastructure.
                My journey involves deep diving into modern web technologies and cloud-native practices to create tools that solve real-world problems.
            </p>
            <p>
                My main focus these days is mastering the MERN ecosystem alongside DevOps methodologies, ensuring seamless development, deployment, and scalability of high-quality digital experiences.
            </p>
        </div>
        <BackButton onClick={goBack} />
    </div>
);

const SkillsScreen = ({ goBack }) => {
    const skills = [
        "JavaScript", "React", "Express.js", "Node.js", "Docker", "TailwindCSS", "PostgreSQL", "Git", "GitHub", "Linux", "Redux-Toolkit", "C++"
    ];

    return (
        <div className="animate-fade-in w-full max-w-4xl mx-auto">
            <SectionHeader title="skills" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {skills.map((skill) => (
                    <div key={skill} className="border border-terminal-pink/30 p-4 text-center hover:bg-terminal-pink/10 transition-colors rounded cursor-default text-sm md:text-base">
                        {skill}
                    </div>
                ))}
            </div>
            <BackButton onClick={goBack} />
        </div>
    );
};

const ProjectsScreen = ({ goBack }) => {
    const projects = [
        {
            title: "PriceScout_DPP",
            desc: "Price tracking and comparison platform. React frontend + Node.js backend.",
            tech: ["JavaScript", "HTML", "React", "Node.js"],
            link: "https://github.com/LOVENISH87/PriceScout_DPP"
        },
        {
            title: "LogiTrack",
            desc: "Modern logistics tracking with real-time updates and user management.",
            tech: ["Node.js", "Express", "MongoDB", "Docker"],
            link: "https://github.com/LOVENISH87/LogiTrack"
        },
        {
            title: "ecobin",
            desc: "Community-focused platform for E-Waste pickup and reward credits.",
            tech: ["JavaScript", "Jenkins", "Docker Compose"],
            link: "https://github.com/LOVENISH87/ecobin"
        }
    ];

    return (
        <div className="animate-fade-in w-full max-w-4xl mx-auto">
            <SectionHeader title="projects" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((p, i) => (
                    <a key={i} href={p.link} target="_blank" rel="noopener noreferrer" className="block bg-terminal-overlay/20 p-6 rounded hover:bg-terminal-overlay/40 transition-all duration-300 border border-transparent hover:border-terminal-pink/30 group">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold group-hover:text-terminal-pink transition-colors">{p.title}</h3>
                            <span className="text-terminal-pink opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                        </div>
                        <p className="text-gray-400 mb-6 text-sm h-12 leading-relaxed">{p.desc}</p>
                        <div className="flex gap-2 flex-wrap">
                            {p.tech.map(t => (
                                <span key={t} className="text-xs bg-terminal-black px-2 py-1 rounded text-terminal-pink border border-terminal-pink/20">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </a>
                ))}
            </div>
            <BackButton onClick={goBack} />
        </div>
    );
};

const ContactScreen = ({ goBack }) => (
    <div className="animate-fade-in w-full max-w-4xl mx-auto">
        <SectionHeader title="contact" />
        <div className="space-y-6 text-lg">
            <p className="text-gray-300 max-w-2xl">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <div>
                <a href="mailto:lovenish369@gmail.com" className="inline-block border border-terminal-pink text-terminal-pink px-8 py-3 rounded hover:bg-terminal-pink/10 transition-colors">
                    Say Hello
                </a>
            </div>
        </div>
        <BackButton onClick={goBack} />
    </div>
);

// --- Main App Component ---

const App = () => {
    const [currentScreen, setCurrentScreen] = useState('home'); // home, about, skills, projects, contact
    const [typedText, setTypedText] = useState("Hi, I'm Lovenish!");
    // const fullText = "Hi, I'm ???!"; // As per reference

    const navigate = (screen) => setCurrentScreen(screen);
    const goBack = () => setCurrentScreen('home');

    // Typing animation removed as requested
    // useEffect(() => { ... }, []);

    // Global key navigation

    // Global key navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            const key = e.key.toLowerCase();

            if (key === 'escape') {
                setCurrentScreen('home');
                return;
            }

            // If we are NOT on home screen, usually only ESC works in these TUIs
            // But for speed, let's allow jumping if desired. 
            // The reference site allows jumping from anywhere.

            switch (key) {
                case 'h': setCurrentScreen('home'); break;
                case 'a': setCurrentScreen('about'); break;
                case 's': setCurrentScreen('skills'); break;
                case 'p': setCurrentScreen('projects'); break;
                case 'c': setCurrentScreen('contact'); break;
                default: break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const renderScreen = () => {
        switch (currentScreen) {
            case 'home': return <HomeScreen typedText={typedText} navigate={navigate} />;
            case 'about': return <AboutScreen goBack={goBack} />;
            case 'skills': return <SkillsScreen goBack={goBack} />;
            case 'projects': return <ProjectsScreen goBack={goBack} />;
            case 'contact': return <ContactScreen goBack={goBack} />;
            default: return <HomeScreen typedText={typedText} navigate={navigate} />;
        }
    };

    return (
        <div className="min-h-screen bg-terminal-black text-terminal-text p-6 md:p-12 font-mono flex flex-col overflow-y-auto">
            {/* Main Content Area */}
            <main className="flex-grow w-full max-w-5xl mx-auto flex flex-col justify-center">
                {renderScreen()}
            </main>

            {/* Footer */}
            <footer className="mt-12 text-center text-sm text-gray-600 pb-4">
                <div className="flex justify-center gap-6 mb-4">
                    <a href="https://github.com/LOVENISH87" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-pink transition-colors">Github</a>
                    <a href="https://www.linkedin.com/in/lovenish-thakur-225a5b297" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-pink transition-colors">LinkedIn</a>
                    <a href="mailto:lovenish369@gmail.com" className="hover:text-terminal-pink transition-colors">Email</a>
                </div>
                <p>© {new Date().getFullYear()} Terminal Portfolio</p>
            </footer>
        </div>
    );
};

export default App;
