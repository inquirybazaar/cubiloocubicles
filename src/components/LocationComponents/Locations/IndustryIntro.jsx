
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    CheckCircle2,
    LayoutGrid,
    ShieldCheck,
    SlidersHorizontal,
    Layers3,
    Wrench,
    Sparkles,
    HardHat,
    Headset,
} from "lucide-react";

const iconMap = {
    design: LayoutGrid,
    durability: ShieldCheck,
    customization: SlidersHorizontal,
    material: Layers3,
    hardware: Wrench,
    maintenance: Sparkles,
    installation: HardHat,
    support: Headset,
};

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function IndustryIntro({
    eyebrow = "Cubiloo Cubicles",
    title,
    highlight,
    paragraphs = [],
    image = "/industry/office.webp",
    imageAlt = "Premium toilet cubicle solutions",
    imageLabel = "Cubiloo Collection",
    imageTitle = "Modern Restroom Spaces",
    featuresTitle = "Key Features",
    features = [],
    ctaTitle,
    ctaDescription,
    ctaText = "Get in Touch",
    ctaLink = "/contact",
}) {
    return (
        <section className="relative bg-[#10110C] text-[#F5F3EC] overflow-hidden py-12 md:py-20">

            {/* Background Glow */}
            <div
                className="absolute top-0 left-0 w-[500px] h-[500px]
        bg-[#E8F000]/[0.035] blur-[140px] rounded-full
        pointer-events-none"
            />

            <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* INTRO CONTENT */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

                    {/* LEFT CONTENT */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="relative z-10"
                    >

                        {/* Eyebrow */}
                        <motion.div
                            variants={fadeUp}
                            className="flex items-center gap-4 mb-3"
                        >
                            <span className="w-12 h-[2px] bg-[#E8F000]" />

                            <span className="text-xs tracking-[0.22em] uppercase font-medium">
                                {eyebrow}
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h2
                            variants={fadeUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-[48px]
              xl:text-[50px] leading-[1.12] tracking-tight"
                        >
                            {title}

                            {highlight && (
                                <span className="block text-[#E8F000]">
                                    {highlight}
                                </span>
                            )}
                        </motion.h2>

                        {/* Decorative Line */}
                        <motion.div
                            variants={fadeUp}
                            className="w-24 h-[2px] bg-[#E8F000] mt-2 mb-6"
                        />

                        {/* Dynamic Paragraphs */}
                        <div className="space-y-3">
                            {paragraphs.map((paragraph, index) => (
                                <motion.p
                                    key={index}
                                    variants={fadeUp}
                                    className="text-white/65 text-sm sm:text-base leading-[1.2]"
                                >
                                    {paragraph}
                                </motion.p>
                            ))}
                        </div>

                    </motion.div>

                    {/* RIGHT IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, x: 60, scale: 0.96 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: 1,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative w-full lg:pl-3"
                    >

                        {/* Decorative Border */}
                        <div
                            className="absolute inset-0 border border-[#E8F000]/50
              -translate-x-2 translate-y-3"
                            style={{
                                clipPath:
                                    "polygon(12% 0, 100% 0, 100% 100%, 0 100%)",
                            }}
                        />

                        {/* Image Container */}
                        <div
                            className="relative w-full h-[350px] sm:h-[480px]
              lg:h-[500px] overflow-hidden"
                            style={{
                                clipPath:
                                    "polygon(12% 0, 100% 0, 100% 100%, 0 100%)",
                            }}
                        >

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={image}
                                    alt={imageAlt}
                                    fill
                                    sizes="(max-width: 1023px) 100vw, 50vw"
                                    className="object-cover object-center"
                                />
                            </motion.div>

                            {/* Gradient Overlay */}
                            <div
                                className="absolute inset-0 bg-gradient-to-t
                from-black/60 via-transparent to-transparent
                pointer-events-none"
                            />

                            {/* Floating Image Label */}
                            <div
                                className="absolute bottom-4 right-4 sm:bottom-7
                sm:right-7 border border-[#E8F000]/40
                bg-[#10110C]/85 backdrop-blur-md px-5 py-4"
                            >
                                <span
                                    className="block text-[#E8F000] text-[10px]
                  uppercase tracking-[0.2em] mb-2"
                                >
                                    {imageLabel}
                                </span>

                                <p className="font-serif text-lg sm:text-2xl text-white">
                                    {imageTitle}
                                </p>
                            </div>

                            {/* Top Right Icon */}
                            <div
                                className="absolute top-5 right-5 w-12 h-12
                rounded-full border border-white/30
                bg-black/20 backdrop-blur-md flex items-center
                justify-center"
                            >
                                <ArrowUpRight size={22} />
                            </div>

                        </div>
                    </motion.div>

                </div>

                {/* KEY FEATURES */}
                {features.length > 0 && (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="mt-14 lg:mt-20 border-t border-white/15 pt-10"
                    >

                        {/* Features Heading */}
                        <motion.div
                            variants={fadeUp}
                            className="flex items-center gap-4 mb-8"
                        >
                            <span className="w-8 h-[2px] bg-[#E8F000]" />

                            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl">
                                {featuresTitle}
                            </h3>
                        </motion.div>

                        {/* Features Grid */}
                        <div
                            className="grid grid-cols-2 md:grid-cols-4
              gap-px bg-white/10 border border-white/10"
                        >
                            {features.map((feature, index) => {
                                const Icon =
                                    iconMap[feature.icon] || CheckCircle2;

                                return (
                                    <motion.div
                                        key={index}
                                        variants={fadeUp}
                                        className="group relative bg-[#151610]
                    hover:bg-[#1D1F12] transition-colors
                    duration-300 p-5 sm:p-7 overflow-hidden"
                                    >

                                        {/* Feature Number */}
                                        <span
                                            className="absolute top-4 right-4 text-xs
                      font-medium text-white/25"
                                        >
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        {/* Icon */}
                                        <div
                                            className="w-12 h-12 sm:w-14 sm:h-14
                      border border-[#E8F000]/20 bg-[#E8F000]/5
                      flex items-center justify-center mb-5
                      group-hover:bg-[#E8F000]
                      transition-colors duration-300"
                                        >
                                            <Icon
                                                size={27}
                                                strokeWidth={1.5}
                                                className="text-[#E8F000]
                        group-hover:text-black transition-colors"
                                            />
                                        </div>

                                        <h4
                                            className="text-sm sm:text-base
                      font-medium leading-relaxed"
                                        >
                                            {feature.title}
                                        </h4>

                                        {feature.description && (
                                            <p className="text-xs sm:text-sm text-white/45 mt-2 leading-relaxed">
                                                {feature.description}
                                            </p>
                                        )}

                                        {/* Hover Bottom Line */}
                                        <div
                                            className="absolute bottom-0 left-0 w-0 h-[2px]
                      bg-[#E8F000] group-hover:w-full
                      transition-all duration-500"
                                        />

                                    </motion.div>
                                );
                            })}
                        </div>

                    </motion.div>
                )}

                {/* CONTACT CTA */}
                {/* {ctaTitle && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                        className="relative mt-10 lg:mt-14 p-6 sm:p-9
            border border-[#E8F000]/25 bg-[#E8F000]/[0.035]
            flex flex-col lg:flex-row lg:items-center
            justify-between gap-6 overflow-hidden"
                    >

                        <div
                            className="absolute -right-20 -top-32 w-80 h-80
              border border-[#E8F000]/10 rotate-45
              pointer-events-none"
                        />

                        <div className="relative z-10 max-w-[850px]">
                            <span
                                className="block text-[#E8F000] text-[11px]
                tracking-[0.2em] uppercase mb-3"
                            >
                                Let's Build Together
                            </span>

                            <h3 className="font-serif text-2xl sm:text-3xl leading-tight">
                                {ctaTitle}
                            </h3>

                            {ctaDescription && (
                                <p className="text-sm text-white/55 mt-3 leading-relaxed">
                                    {ctaDescription}
                                </p>
                            )}
                        </div>

                        <Link
                            href={ctaLink}
                            className="group relative z-10 inline-flex items-center
              justify-center gap-5 bg-[#E8F000] text-[#10110C]
              font-semibold text-sm px-7 py-4 shrink-0
              hover:bg-white transition-colors duration-300"
                        >
                            {ctaText}

                            <ArrowUpRight
                                size={20}
                                className="group-hover:translate-x-1
                group-hover:-translate-y-1 transition-transform"
                            />
                        </Link>

                    </motion.div>
                )} */}

            </div>
        </section>
    );
}
