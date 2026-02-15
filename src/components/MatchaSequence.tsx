// MatchaSequence.tsx
import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";

interface MatchaSequenceProps {
    scrollRef: React.RefObject<HTMLElement | null>;
}

export default function MatchaSequence({ scrollRef }: MatchaSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [frames, setFrames] = useState<string[]>([]);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Scroll logic: track scroll of the PARENT Hero section
    const { scrollYProgress } = useScroll({
        target: scrollRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, { mass: 0.5, stiffness: 80, damping: 20 });

    // Fetch frame list
    useEffect(() => {
        const fetchFrames = async () => {
            try {
                const res = await fetch("/api/matcha-frames");
                const data = await res.json();
                if (data.frames && data.frames.length > 0) {
                    setFrames(data.frames);
                }
            } catch (error) {
                console.error("Failed to fetch frames:", error);
            }
        };
        fetchFrames();
    }, []);

    // Preload images
    useEffect(() => {
        if (frames.length === 0) return;

        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        frames.forEach((frame) => {
            const img = new Image();
            img.src = `/matcha_img_seq/${frame}`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frames.length) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        });

        setImages(loadedImages);
    }, [frames]);

    const lastRenderedIndex = useRef<number>(-1);

    // Transform scroll progress (0-1) to frame index (0 - totalFrames-1)
    const currentIndex = useTransform(smoothProgress, [0, 1], [0, frames.length - 1]);

    // Render to canvas on scroll change
    useMotionValueEvent(currentIndex, "change", (latest) => {
        if (!canvasRef.current || !isLoaded || images.length === 0) return;

        const frameIndex = Math.min(
            Math.max(Math.floor(latest), 0),
            frames.length - 1
        );

        // Optimization: Only redraw if the frame has actually changed
        if (frameIndex === lastRenderedIndex.current) return;
        lastRenderedIndex.current = frameIndex;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d", { alpha: false }); // Optimize for no transparency
        if (!ctx) return;

        const img = images[frameIndex];

        if (img) {
            requestAnimationFrame(() => {
                // Calculate aspect ratio to cover
                const canvasRatio = canvas.width / canvas.height;
                const imgRatio = img.width / img.height;

                let drawWidth, drawHeight, offsetX, offsetY;

                if (imgRatio > canvasRatio) {
                    drawHeight = canvas.height;
                    drawWidth = img.width * (canvas.height / img.height);
                    offsetX = (canvas.width - drawWidth) / 2;
                    offsetY = 0;
                } else {
                    drawWidth = canvas.width;
                    drawHeight = img.height * (canvas.width / img.width);
                    offsetX = 0;
                    offsetY = (canvas.height - drawHeight) / 2;
                }

                // Explicitly clear only if needed, but drawing over is faster if opaque.
                // However, safe to clear to avoid artifacts if aspect ratio changes drastically.
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            });
        }
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded && canvasRef.current && images.length > 0) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d", { alpha: false });
            if (ctx) {
                // Cap resolution at 1920px width for performance on 4k/Retina screens
                const maxRes = 1920;
                const scale = Math.min(window.innerWidth / canvas.clientWidth, maxRes / canvas.clientWidth);
                // Actually simplicity: just match window innerWidth but capped.
                // Better: Set to window size but cap max pixels.

                // Let's just use window sizes but consider capping for performance if "lagging"
                // The frame images are likely 1080p or similar. Rendering them on a 4k canvas is wasteful.
                // Let's cap the canvas internal resolution to 1920x1080 (aspect ratio preserved relative to window)

                const dpr = Math.min(window.devicePixelRatio, 1.5); // Cap DPR at 1.5 for performance
                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;

                // Scale context to match
                const ctx = canvas.getContext("2d", { alpha: false });
                if (ctx) {
                    // ctx.scale(dpr, dpr); // If we scale context, we need to adjust drawImage coords. 
                    // Simpler: Just rely on drawImage scaling into the larger canvas.

                    const img = images[0];
                    const canvasRatio = canvas.width / canvas.height;
                    const imgRatio = img.width / img.height;
                    let drawWidth, drawHeight, offsetX, offsetY;

                    if (imgRatio > canvasRatio) {
                        drawHeight = canvas.height;
                        drawWidth = img.width * (canvas.height / img.height);
                        offsetX = (canvas.width - drawWidth) / 2;
                        offsetY = 0;
                    } else {
                        drawWidth = canvas.width;
                        drawHeight = img.height * (canvas.width / img.width);
                        offsetX = 0;
                        offsetY = (canvas.height - drawHeight) / 2;
                    }
                    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
                    lastRenderedIndex.current = 0;
                }
            }
        }
    }, [isLoaded, images]);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current && isLoaded && images.length > 0) {
                const canvas = canvasRef.current;
                const dpr = Math.min(window.devicePixelRatio, 1.5);
                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;

                // Redraw current frame immediately to prevent blank screen on resize
                const idx = lastRenderedIndex.current !== -1 ? lastRenderedIndex.current : 0;
                const img = images[idx];
                if (img) {
                    const ctx = canvas.getContext("2d", { alpha: false });
                    if (ctx) {
                        const canvasRatio = canvas.width / canvas.height;
                        const imgRatio = img.width / img.height;
                        let drawWidth, drawHeight, offsetX, offsetY;

                        if (imgRatio > canvasRatio) {
                            drawHeight = canvas.height;
                            drawWidth = img.width * (canvas.height / img.height);
                            offsetX = (canvas.width - drawWidth) / 2;
                            offsetY = 0;
                        } else {
                            drawWidth = canvas.width;
                            drawHeight = img.height * (canvas.width / img.width);
                            offsetX = 0;
                            offsetY = (canvas.height - drawHeight) / 2;
                        }
                        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
                    }
                }
            }
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded, images]);

    return (
        <div className="w-full h-full transform-gpu"> {/* Hardware acceleration hint */}
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-jet-black/20 animate-pulse bg-petal-white">
                    Loading Sanctuary...
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="w-full h-full block object-cover will-change-transform" // Optimize composition
            />
        </div>
    );
}
