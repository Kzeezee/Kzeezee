"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center pt-20 pb-16">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl"
                >
                    {/* Terminal-style intro */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="flex items-center gap-2 mb-8"
                    >
                        <Terminal className="w-4 h-4 text-primary" />
                        <span className="font-mono text-sm text-muted-foreground">
                            software_engineer <span className="text-primary">@</span> Singapore Management University (SMU)
                        </span>
                    </motion.div>

                    {/* Main headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-4xl font-mono sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
                    >
                        <span className="text-foreground">BUILDING</span>
                        <br />
                        <span className="text-gradient-accent">DIGITAL</span>
                        <br />
                        <span className="text-foreground">INFRASTRUCTURE</span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="font-mono text-base md:text-lg text-muted-foreground max-w-xl mb-8"
                    >
                        CS student at [University] with a focus on full-stack development.
                        I enjoy turning complex problems into simple, clean code—and learning a few new frameworks along the way.
                        Full-stack engineer crafting high-performance web applications and
                        scalable systems. Focused on clean architecture and developer experience.
                    </motion.p>

                    {/* Location */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="flex items-center gap-2 text-sm text-muted-foreground mb-10"
                    >
                        <MapPin className="w-4 h-4" />
                        <span className="font-mono">Singapore, SG</span>
                        <span className="text-tertiary mx-2">•</span>
                        <span className="font-mono text-tertiary">UTC+8</span>
                    </motion.div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        className="flex flex-wrap gap-4"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="group font-mono scanline"
                        >
                            <a href="#work">
                                View Projects
                                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </a>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            size="lg"
                            className="font-mono border-border hover:border-primary/50 hover:bg-surface-elevated"
                        >
                            <a href="#contact">
                                Say Hello
                            </a>
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Decorative grid lines */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute top-0 right-0 w-1/2 h-full pointer-events-none hidden lg:block"
                >
                    <div className="absolute top-1/4 right-20 w-px h-40 bg-gradient-to-b from-transparent via-border to-transparent" />
                    <div className="absolute top-1/3 right-40 w-px h-60 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
                    <div className="absolute top-1/2 right-60 w-32 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                </motion.div>
            </div>
        </section>
    );
}
