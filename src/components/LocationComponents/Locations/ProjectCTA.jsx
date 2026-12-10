
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import {
    FaFacebookF,
    FaInstagram,
    FaWhatsapp,
    FaPhoneAlt,
    FaArrowRight,
} from "react-icons/fa";
import { handleCallClick } from "@/libs/track";

const SOCIAL_LINKS = [
    {
        label: "Facebook",
        href: "https://www.facebook.com/p/Cubiloo-Cubicles-61593586059881/",
        icon: FaFacebookF,
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/cubiloocubicles/",
        icon: FaInstagram,
    },
    {
        label: "WhatsApp",
        href: "https://wa.me/917837830803",
        icon: FaWhatsapp,
    },
];

export default function ProjectCTA({
    title = "Get Customized Restroom Cubicle Solutions in Delhi",
    description = "Contact us today for product information, project consultation and customized quotations.",
    buttonText = "Get a Quote",
    buttonLink = "/contact-us",
    phoneNumber = "+919797977832",
    phoneText = "+91 97979 77832",
    socialLinks = SOCIAL_LINKS,
}) {
    return (
        <section className="relative bg-[#10110C] text-[#F5F3ED] py-12 md:py-16 lg:py-20 overflow-hidden">

            {/* Background Decoration */}
            <div className="absolute -top-48 -right-32 w-[500px] h-[500px] rounded-full border border-white/[0.06] pointer-events-none" />

            <div className="absolute -top-32 -right-16 w-[370px] h-[370px] rounded-full border border-white/[0.06] pointer-events-none" />

            <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-[#E8F000]/[0.04] blur-[120px] pointer-events-none" />

            <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

                <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] items-center gap-8 lg:gap-16">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >

                        {/* Accent Line */}
                        <div className="w-14 h-[3px] bg-[#E8F000] mb-5" />

                        {/* Heading */}
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] xl:text-[54px] leading-[1.15] tracking-tight">
                            {title}
                        </h2>

                        {/* One Line Description */}
                        <p className="text-white/65 text-sm sm:text-base leading-relaxed mt-4">
                            {description}
                        </p>

                    </motion.div>

                    {/* RIGHT CONTACT AREA */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="lg:border-l lg:border-white/15 lg:pl-10"
                    >

                        {/* CTA BUTTONS */}
                        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">

                            {/* Get a Quote */}
                            <Link
                                href={buttonLink}
                                className="group flex-1 inline-flex items-center
                justify-center gap-5 px-6 py-4
                bg-[#E8F000] text-[#10110C]
                text-sm font-semibold whitespace-nowrap
                hover:bg-white transition-colors duration-300"
                            >
                                {buttonText}

                                <FaArrowRight
                                    size={15}
                                    className="group-hover:translate-x-1 transition-transform duration-300"
                                />
                            </Link>

                            {/* Call Button */}
                            <a onClick={() => handleCallClick({ source: "Website", })}
                                href={`tel:${phoneNumber}`}
                                className="flex-1 inline-flex items-center
                justify-center gap-3 px-5 py-4
                border border-white/25 text-white
                text-sm font-medium whitespace-nowrap
                hover:bg-white hover:text-[#10110C]
                transition-all duration-300"
                            >
                                <FaPhoneAlt size={15} />

                                {phoneText}
                            </a>

                        </div>

                        {/* SOCIAL LINKS */}
                        <div className="flex flex-wrap items-center gap-4 mt-6">

                            <span className="text-white/50 text-[11px] uppercase tracking-[0.18em]">
                                Connect With Us
                            </span>

                            <div className="w-8 h-px bg-white/20" />

                            <div className="flex items-center gap-2.5">

                                {socialLinks.map((social) => {
                                    const Icon = social.icon;

                                    return (
                                        <a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                            title={social.label}
                                            className="group w-11 h-11 sm:w-12 sm:h-12
                      rounded-full border border-white/20
                      flex items-center justify-center
                      text-[#F5F3ED]
                      hover:bg-[#E8F000]
                      hover:border-[#E8F000]
                      hover:text-[#10110C]
                      transition-all duration-300"
                                        >
                                            <Icon
                                                size={19}
                                                className="group-hover:scale-110 transition-transform duration-300"
                                            />
                                        </a>
                                    );
                                })}

                            </div>

                        </div>

                    </motion.div>

                </div>

            </div>

            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#E8F000] via-[#E8F000]/20 to-transparent" />

        </section>
    );
}
