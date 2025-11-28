import React from 'react';
import PhysicsHero from '../components/PhysicsHero';
import { Button } from '../components/ui/Button';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-white overflow-x-hidden">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-black/5 transition-all duration-300">
                <nav className="container mx-auto px-6 h-[72px] flex justify-between items-center">
                    <a href="/" className="font-extrabold text-2xl tracking-tight flex items-center gap-1">
                        nouri<span className="text-accent text-3xl leading-none">.</span>
                    </a>
                    <ul className="hidden md:flex gap-8 items-center font-medium text-sm text-muted">
                        <li><a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a></li>
                        <li><a href="#insights" className="hover:text-foreground transition-colors">Insights</a></li>
                        <li><Button variant="primary" className="ml-2 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10">Get Early Access</Button></li>
                    </ul>
                </nav>
            </header>

            <main>
                {/* Hero Section */}
                <section className="relative min-h-[100dvh] flex items-center pt-[72px] overflow-hidden">
                    {/* Subtle Background Gradient */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,155,140,0.05),transparent_60%)] pointer-events-none"></div>

                    {/* Physics Background */}
                    <PhysicsHero />

                    <div className="container mx-auto px-6 relative z-10 pointer-events-none">
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div className="pointer-events-auto text-center md:text-left">
                                <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-6 animate-fade-in-up">
                                    Now in Early Access
                                </div>
                                <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight text-foreground">
                                    Understand how food affects <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">your</span> body.
                                </h1>
                                <p className="text-xl text-muted mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed">
                                    Nouri learns your unique patterns. Snap meals, track symptoms, and discover personalized insights about how food impacts your mood, energy, gut, and sleep.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                    <Button variant="primary" className="text-base px-8 py-4 shadow-xl shadow-accent/20 hover:shadow-2xl hover:shadow-accent/30 transition-all duration-300 transform hover:-translate-y-1">Get Early Access</Button>
                                    <Button variant="outline" className="text-base px-8 py-4 border-2 hover:bg-surface/50">See How It Works</Button>
                                </div>
                            </div>
                            {/* Right side is empty to let physics balls float there */}
                            <div className="hidden md:block"></div>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section id="how-it-works" className="py-32 relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/50 to-transparent pointer-events-none"></div>
                    <div className="container mx-auto px-6 relative">
                        <div className="text-center max-w-2xl mx-auto mb-20">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">How Nouri Works</h2>
                            <p className="text-muted text-xl leading-relaxed">Three simple steps to unlock your personal food-health patterns.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-12">
                            {[
                                { icon: "📸", title: "Snap Your Meals", desc: "Take a quick photo. Our AI identifies foods automatically—just confirm and go." },
                                { icon: "📊", title: "Track How You Feel", desc: "Quick 10-second check-ins throughout the day. Rate your mood, energy, gut, and sleep." },
                                { icon: "💡", title: "Discover Your Patterns", desc: "After 2 weeks, Nouri surfaces personalized insights unique to your body." }
                            ].map((step, i) => (
                                <div key={i} className="text-center group p-8 rounded-3xl hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-300 border border-transparent hover:border-black/5">
                                    <div className="w-24 h-24 rounded-full bg-surface flex items-center justify-center text-5xl mb-8 mx-auto group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-300 shadow-inner">
                                        {step.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4 text-foreground">{step.title}</h3>
                                    <p className="text-muted leading-relaxed text-lg">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Insights Preview */}
                <section id="insights" className="py-32 bg-surface/30 relative overflow-hidden">
                    {/* Decorative blobs */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
                        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-mood/20 blur-[100px]"></div>
                        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-energy/20 blur-[100px]"></div>
                    </div>

                    <div className="container mx-auto px-6 relative">
                        <div className="text-center max-w-2xl mx-auto mb-20">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Insights That Actually Matter</h2>
                            <p className="text-muted text-xl leading-relaxed">Real correlations from real data. No generic advice—just what works for you.</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {[
                                { food: "🍞", text: "Gluten increases next-day bloating by 42%", conf: "High confidence · 12 observations", color: "bg-gut", width: "85%", accent: "border-gut/20" },
                                { food: "☕", text: "Coffee reduces fatigue by 23% but raises anxiety by 11%", conf: "Medium confidence · 8 observations", color: "bg-energy", width: "65%", accent: "border-energy/20" },
                                { food: "🥛", text: "Dairy increases depressive symptoms 8 hours later", conf: "Medium confidence · 6 observations", color: "bg-mood", width: "55%", accent: "border-mood/20" },
                                { food: "🥣", text: "Oatmeal before 7pm improves sleep quality", conf: "Low confidence · 4 observations", color: "bg-sleep", width: "40%", accent: "border-sleep/20" }
                            ].map((card, i) => (
                                <div key={i} className={`bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:shadow-black/5 transition-all duration-300 border ${card.accent} group`}>
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="text-5xl p-4 bg-surface rounded-2xl group-hover:scale-105 transition-transform duration-300">{card.food}</div>
                                        <div className="px-3 py-1 rounded-full bg-surface text-xs font-bold text-muted uppercase tracking-wider">Correlation</div>
                                    </div>
                                    <div className="font-bold text-2xl mb-3 leading-tight">{card.text}</div>
                                    <div className="text-base text-muted mb-8 font-medium">{card.conf}</div>
                                    <div className="h-3 bg-surface rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full ${card.color} transition-all duration-1000 ease-out w-0 group-hover:w-[var(--target-width)]`} style={{ '--target-width': card.width, width: card.width }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-32 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,155,140,0.1),transparent_70%)] pointer-events-none"></div>
                    <div className="container mx-auto px-6 relative">
                        <h2 className="text-4xl md:text-6xl font-extrabold mb-8 max-w-4xl mx-auto leading-tight tracking-tight">
                            Your body is unique. <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">Your nutrition advice should be too.</span>
                        </h2>
                        <p className="text-muted text-xl mb-12 max-w-lg mx-auto leading-relaxed">
                            Join the waitlist and be first to discover your personal food-health patterns.
                        </p>
                        <Button variant="primary" className="text-lg px-12 py-5 shadow-xl shadow-accent/20 hover:shadow-2xl hover:shadow-accent/30 hover:-translate-y-1 transition-all duration-300">Get Early Access</Button>
                    </div>
                </section>
            </main>

            <footer className="py-12 text-center text-muted text-sm border-t border-black/5 bg-surface/30">
                <div className="container mx-auto px-6">
                    <p>© 2025 Nouri. Built to nourish.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
