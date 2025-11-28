import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';
import { Play, RotateCcw } from 'lucide-react';

const PhysicsHero = () => {
    const containerRef = useRef(null);
    const requestRef = useRef();
    const [antigravity, setAntigravity] = useState(false);
    const [showHint, setShowHint] = useState(true);
    const [showControls, setShowControls] = useState(false);

    // Physics constants
    const GRAVITY = 0.3;
    const FRICTION = 0.99;
    const BOUNCE = 0.7;

    // Ball data
    const ballData = [
        { label: "🍎", size: 90, type: "food" },
        { label: "☕", size: 85, type: "food" },
        { label: "🍞", size: 80, type: "food" },
        { label: "🥛", size: 75, type: "food" },
        { label: "🥑", size: 70, type: "food" },
        { label: "🍫", size: 65, type: "food" },
        { label: "Mood", size: 100, type: "mood" },
        { label: "Energy", size: 95, type: "energy" },
        { label: "Sleep", size: 90, type: "sleep" },
        { label: "Gut", size: 85, type: "gut" }
    ];

    const ballsRef = useRef([]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const initBalls = () => {
            const width = container.offsetWidth;
            const height = container.offsetHeight;
            const isMobile = width < 768;
            const centerX = isMobile ? width / 2 : width * 0.65;
            const centerY = height / 2;

            // Clear existing balls from DOM if any (React handles this via state usually, but for physics perf we might manipulate DOM directly or use refs)
            // Here we'll use a hybrid approach: State for rendering, Ref for physics

            ballsRef.current = ballData.map((data, i) => {
                const size = isMobile ? data.size * 0.6 : data.size;
                const angle = (i / ballData.length) * Math.PI * 2;
                const dist = isMobile ? 80 + (i * 15) : 120 + (i * 20);

                return {
                    ...data,
                    id: i,
                    x: centerX + Math.cos(angle) * dist - size / 2,
                    y: centerY + Math.sin(angle) * dist * 0.7 - size / 2,
                    vx: 0,
                    vy: 0,
                    currentSize: size,
                    dragging: false,
                    floatPhase: Math.random() * Math.PI * 2,
                    floatSpeed: 0.02 + Math.random() * 0.02
                };
            });
        };

        initBalls();

        const update = () => {
            const width = container.offsetWidth;
            const height = container.offsetHeight;

            ballsRef.current.forEach((ball, i) => {
                if (ball.dragging) return;

                if (antigravity) {
                    ball.floatPhase += ball.floatSpeed;
                    const floatForceX = Math.sin(ball.floatPhase) * 0.05;
                    const floatForceY = Math.cos(ball.floatPhase * 0.7) * 0.05;
                    ball.vy -= 0.02;
                    ball.vx += floatForceX;
                    ball.vy += floatForceY;
                    ball.vx *= 0.995;
                    ball.vy *= 0.995;
                } else {
                    ball.vy += GRAVITY;
                    ball.vx *= FRICTION;
                    ball.vy *= FRICTION;
                }

                ball.x += ball.vx;
                ball.y += ball.vy;

                // Boundary collisions
                if (ball.x < 0) {
                    ball.x = 0;
                    ball.vx *= -BOUNCE;
                }
                if (ball.x + ball.currentSize > width) {
                    ball.x = width - ball.currentSize;
                    ball.vx *= -BOUNCE;
                }
                if (ball.y < 0) {
                    ball.y = 0;
                    ball.vy *= -BOUNCE;
                }
                if (ball.y + ball.currentSize > height) {
                    ball.y = height - ball.currentSize;
                    ball.vy *= -BOUNCE;
                }

                // Ball-to-ball collisions
                for (let j = i + 1; j < ballsRef.current.length; j++) {
                    const other = ballsRef.current[j];
                    const dx = (other.x + other.currentSize / 2) - (ball.x + ball.currentSize / 2);
                    const dy = (other.y + other.currentSize / 2) - (ball.y + ball.currentSize / 2);
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const minDist = (ball.currentSize + other.currentSize) / 2;

                    if (dist < minDist && dist > 0) {
                        const overlap = minDist - dist;
                        const nx = dx / dist;
                        const ny = dy / dist;

                        ball.x -= nx * overlap / 2;
                        ball.y -= ny * overlap / 2;
                        other.x += nx * overlap / 2;
                        other.y += ny * overlap / 2;

                        const dvx = ball.vx - other.vx;
                        const dvy = ball.vy - other.vy;
                        const dot = dvx * nx + dvy * ny;

                        ball.vx -= dot * nx * BOUNCE;
                        ball.vy -= dot * ny * BOUNCE;
                        other.vx += dot * nx * BOUNCE;
                        other.vy += dot * ny * BOUNCE;
                    }
                }
            });

            // Force re-render or direct DOM manipulation
            // For performance, direct DOM manipulation is better here than React state updates every frame
            ballsRef.current.forEach(ball => {
                const el = document.getElementById(`ball-${ball.id}`);
                if (el) {
                    el.style.transform = `translate(${ball.x}px, ${ball.y}px)`;
                }
            });

            requestRef.current = requestAnimationFrame(update);
        };

        requestRef.current = requestAnimationFrame(update);

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [antigravity]); // Re-init if antigravity changes? No, just update loop handles it.

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            // Reset balls on resize for simplicity in MVP
            // In a real app we might scale positions
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    const handleDragStart = (e, ballId) => {
        e.preventDefault();
        const ball = ballsRef.current[ballId];
        if (!ball) return;

        ball.dragging = true;
        ball.vx = 0;
        ball.vy = 0;

        if (showHint) {
            setShowHint(false);
            setShowControls(true);
        }

        const touch = e.touches ? e.touches[0] : e;
        const containerRect = containerRef.current.getBoundingClientRect();
        const offsetX = touch.clientX - containerRect.left - ball.x;
        const offsetY = touch.clientY - containerRect.top - ball.y;

        const handleMove = (moveEvent) => {
            const moveTouch = moveEvent.touches ? moveEvent.touches[0] : moveEvent;
            const newX = moveTouch.clientX - containerRect.left - offsetX;
            const newY = moveTouch.clientY - containerRect.top - offsetY;

            ball.vx = newX - ball.x;
            ball.vy = newY - ball.y;
            ball.x = newX;
            ball.y = newY;

            // Direct update for responsiveness
            const el = document.getElementById(`ball-${ballId}`);
            if (el) {
                el.style.transform = `translate(${ball.x}px, ${ball.y}px)`;
            }
        };

        const handleEnd = () => {
            ball.dragging = false;
            document.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseup', handleEnd);
            document.removeEventListener('touchmove', handleMove);
            document.removeEventListener('touchend', handleEnd);
        };

        document.addEventListener('mousemove', handleMove);
        document.addEventListener('mouseup', handleEnd);
        document.addEventListener('touchmove', handleMove, { passive: false });
        document.addEventListener('touchend', handleEnd);
    };

    const toggleAntigravity = () => {
        setAntigravity(!antigravity);
        if (antigravity) {
            // Turning off
        } else {
            // Turning on - add some random velocity
            ballsRef.current.forEach(ball => {
                ball.vy -= 2 + Math.random() * 2;
                ball.vx += (Math.random() - 0.5) * 2;
            });
        }
        if (showHint) {
            setShowHint(false);
            setShowControls(true);
        }
    };

    const resetBalls = () => {
        // Re-run init logic
        const container = containerRef.current;
        if (!container) return;

        const width = container.offsetWidth;
        const height = container.offsetHeight;
        const isMobile = width < 768;
        const centerX = isMobile ? width / 2 : width * 0.65;
        const centerY = height / 2;

        ballsRef.current = ballData.map((data, i) => {
            const size = isMobile ? data.size * 0.6 : data.size;
            const angle = (i / ballData.length) * Math.PI * 2;
            const dist = isMobile ? 80 + (i * 15) : 120 + (i * 20);

            return {
                ...data,
                id: i,
                x: centerX + Math.cos(angle) * dist - size / 2,
                y: centerY + Math.sin(angle) * dist * 0.7 - size / 2,
                vx: 0,
                vy: 0,
                currentSize: size,
                dragging: false,
                floatPhase: Math.random() * Math.PI * 2,
                floatSpeed: 0.02 + Math.random() * 0.02
            };
        });
        setAntigravity(false);
        setShowHint(true);
        setShowControls(false);
    };

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" ref={containerRef}>
            {/* Balls */}
            {ballsRef.current.map((ball, i) => (
                <div
                    key={i}
                    id={`ball-${i}`}
                    onMouseDown={(e) => handleDragStart(e, i)}
                    onTouchStart={(e) => handleDragStart(e, i)}
                    className={cn(
                        "absolute rounded-full flex items-center justify-center font-semibold cursor-grab active:cursor-grabbing select-none shadow-lg transition-shadow hover:shadow-xl pointer-events-auto will-change-transform",
                        ball.type === 'food' ? "bg-gradient-to-br from-white to-gray-100 text-3xl" : "text-white text-sm"
                    )}
                    style={{
                        width: ball.currentSize,
                        height: ball.currentSize,
                        // Initial position will be set by JS, but we need to ensure they are hidden or positioned correctly before first frame
                        transform: `translate(${ball.x}px, ${ball.y}px)`,
                        background: ball.type === 'mood' ? 'linear-gradient(135deg, var(--mood-color), #9BB5F0)' :
                            ball.type === 'energy' ? 'linear-gradient(135deg, var(--energy-color), #F0C99B)' :
                                ball.type === 'sleep' ? 'linear-gradient(135deg, var(--sleep-color), #B59BF0)' :
                                    ball.type === 'gut' ? 'linear-gradient(135deg, var(--gut-color), #9BF0C0)' : undefined
                    }}
                >
                    {ball.label}
                </div>
            ))}

            {/* Hint */}
            <div className={cn(
                "absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 text-muted text-sm transition-opacity duration-500",
                showHint ? "opacity-100" : "opacity-0"
            )}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-bounce">
                    <path d="M14 4l-4 4 4 4" />
                    <path d="M10 20l4-4-4-4" />
                </svg>
                Drag to explore · Your data tells a story
            </div>

            {/* Controls */}
            <div className={cn(
                "fixed bottom-6 right-6 flex gap-3 transition-all duration-300 pointer-events-auto",
                showControls ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
                <button
                    onClick={toggleAntigravity}
                    className={cn(
                        "flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm transition-all shadow-md",
                        antigravity ? "bg-gradient-to-br from-accent to-accent-light text-white" : "bg-foreground text-white hover:bg-[#333]"
                    )}
                >
                    <Play size={16} className={antigravity ? "rotate-90" : ""} />
                    {antigravity ? "Gravity" : "Antigravity"}
                </button>
                <button
                    onClick={resetBalls}
                    className="flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm bg-foreground text-white hover:bg-[#333] shadow-md"
                >
                    <RotateCcw size={16} />
                    Reset
                </button>
            </div>
        </div>
    );
};

export default PhysicsHero;
