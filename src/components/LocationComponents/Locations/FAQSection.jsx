
"use client";

import React, { useState, useId } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

import {
    FaPlus,
    FaMinus,
    FaWhatsapp,
    FaArrowRight,
    FaQuestionCircle,
    FaHeadset,
} from "react-icons/fa";
import { handleWhatsappClick } from "@/libs/track";

export default function FAQSection({
    eyebrow = "FREQUENTLY ASKED QUESTIONS",
    title = "Frequently Asked Questions",
    highlight = "About Commercial Toilet Cubicles",
    description,
    faqs = [],
    ctaEyebrow = "NEED MORE INFORMATION?",
    ctaTitle = "Still Have Questions?",
    ctaDescription = "Connect with our team for expert guidance, product information and customized restroom cubicle solutions.",
    buttonText = "Contact Our Team",
    buttonLink = "/contact",
    whatsappText = "WhatsApp Us",
    whatsappNumber = "917837830803",
    whatsappMessage = "Hello Cubiloo Cubicles, I would like to know more about your commercial toilet cubicle solutions.",
    background = "#F5F3ED",
    defaultOpen = 0,
}) {
    const [activeIndex, setActiveIndex] = useState(defaultOpen);
    const faqId = useId();

    const toggleFAQ = (index) => {
        setActiveIndex((prev) => (prev === index ? -1 : index));
    };

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
    )}`;

    return (
        <section
            style={{ backgroundColor: background }}
            className="relative text-[#10110C] py-12 md:py-20"
        >
            <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

                <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">

                    {/* LEFT SIDE - STICKY CONTENT */}
                    <div className="lg:sticky lg:top-28">

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75 }}
                        >

                            {/* Eyebrow */}
                            <div className="flex items-center gap-4 mb-3">
                                <span className="w-12 h-[2px] bg-[#E8F000]" />

                                <span className="text-xs font-medium uppercase tracking-[0.2em]">
                                    {eyebrow}
                                </span>
                            </div>

                            {/* Heading */}
                            <h2 className="font-serif text-xl sm:text-2xl lg:text-[30px] xl:text-[40px] leading-[1.3] tracking-tight">
                                {title}

                                {highlight && (
                                    <span className="block text-[#E8F000]">
                                        {highlight}
                                    </span>
                                )}
                            </h2>

                            {/* Description */}
                            {description && (
                                <p className="text-[#666666] text-sm sm:text-base leading-[1.85] mt-2">
                                    {description}
                                </p>
                            )}

                            {/* FAQ Count */}
                            <div className="flex items-center gap-3 mt-2">

                                <div className="w-10 h-10 bg-[#E8F000] flex items-center justify-center">
                                    <FaQuestionCircle size={18} />
                                </div>

                                <span className="text-sm text-[#555555]">
                                    {String(faqs.length).padStart(2, "0")} Frequently Asked Questions
                                </span>

                            </div>

                        </motion.div>

                        {/* LEFT CTA CARD */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                            className="relative bg-[#10110C] text-[#F5F3ED] mt-5 p-4 sm:p-6 overflow-hidden"
                        >

                            {/* Decorative Circles */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full border border-white/10 pointer-events-none" />

                            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full border border-white/10 pointer-events-none" />

                            {/* Decorative Icon */}
                            <FaQuestionCircle
                                size={160}
                                className="absolute -bottom-12 -right-10 text-white/[0.025] pointer-events-none"
                            />

                            <div className="relative z-10">

                                {/* Support Icon */}
                                <div className="w-14 h-14 bg-[#E8F000] text-[#10110C] flex items-center justify-center mb-4">
                                    <FaHeadset size={26} />
                                </div>

                                {/* CTA Eyebrow */}
                                <span className="text-[#E8F000] text-[10px] uppercase tracking-[0.2em]">
                                    {ctaEyebrow}
                                </span>

                                {/* CTA Title */}
                                <h3 className="font-serif text-2xl sm:text-[30px] leading-tight mt-1">
                                    {ctaTitle}
                                </h3>

                                {/* CTA Description */}
                                <p className="text-white/60 text-sm leading-[1.8] mt-2">
                                    {ctaDescription}
                                </p>

                                {/* Buttons */}
                                <div className="flex gap-3 mt-4">
                                    {/* Contact Button */}
                                    <Link
                                        href={buttonLink}
                                        className="group flex flex-1 items-center justify-between gap-4
                    bg-[#E8F000] text-[#10110C]
                    px-5 py-4 text-sm font-semibold
                    hover:bg-white transition-colors duration-300"
                                    >
                                        {buttonText}

                                        <FaArrowRight
                                            size={15}
                                            className="group-hover:translate-x-1 transition-transform duration-300"
                                        />
                                    </Link>

                                    {/* WhatsApp Button */}
                                    <a onClick={() => handleWhatsappClick({ source: "Website", })}
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex flex-1 items-center justify-center gap-3
                    border border-[#25D366]/50 text-[#25D366]
                    px-5 py-4 text-sm font-medium
                    hover:bg-[#25D366] hover:text-[#10110C]
                    transition-all duration-300"
                                    >
                                        <FaWhatsapp size={22} />

                                        {whatsappText}
                                    </a>
                                </div>
                            </div>
                        </motion.div>

                    </div>

                    {/* RIGHT SIDE - FAQ ACCORDION */}
                    <div className="space-y-3">

                        {faqs.map((faq, index) => {
                            const isOpen = activeIndex === index;
                            const questionId = `${faqId}-question-${index}`;
                            const answerId = `${faqId}-answer-${index}`;

                            return (
                                <motion.article
                                    key={faq.id ?? index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: Math.min(index * 0.05, 0.2),
                                    }}
                                    className={`relative overflow-hidden border transition-all duration-300 ${isOpen
                                        ? "bg-white border-[#B6BD00]"
                                        : "bg-white border-black/[0.08] hover:border-black/25"
                                        }`}
                                >

                                    {/* Active Left Border */}
                                    <motion.div
                                        initial={false}
                                        animate={{
                                            opacity: isOpen ? 1 : 0,
                                        }}
                                        className="absolute top-0 bottom-0 left-0 w-[4px] bg-[#E8F000]"
                                    />

                                    {/* FAQ QUESTION */}
                                    <h3>
                                        <button
                                            id={questionId}
                                            type="button"
                                            onClick={() => toggleFAQ(index)}
                                            aria-expanded={isOpen}
                                            aria-controls={answerId}
                                            className="group w-full flex items-center
                      gap-3 sm:gap-5 text-left
                      px-4 sm:px-6 py-5 sm:py-6
                      focus-visible:outline focus-visible:outline-2
                      focus-visible:outline-offset-[-3px]
                      focus-visible:outline-[#747900]"
                                        >

                                            {/* Question Number */}
                                            <span
                                                className={`shrink-0 font-serif text-lg sm:text-xl transition-colors duration-300 ${isOpen
                                                    ? "text-[#747900]"
                                                    : "text-black/30"
                                                    }`}
                                            >
                                                {String(index + 1).padStart(2, "0")}.
                                            </span>

                                            {/* Question Text */}
                                            <span
                                                className={`flex-1 font-serif text-base sm:text-lg leading-[1.4] transition-colors duration-300 ${isOpen
                                                    ? "text-[#10110C]"
                                                    : "text-[#333333]"
                                                    }`}
                                            >
                                                {faq.question}
                                            </span>

                                            {/* Plus / Minus Button */}
                                            <motion.span
                                                initial={false}
                                                animate={{
                                                    rotate: isOpen ? 180 : 0,
                                                }}
                                                transition={{ duration: 0.3 }}
                                                className={`shrink-0 w-9 h-9 sm:w-11 sm:h-11
                        rounded-full flex items-center justify-center
                        transition-colors duration-300 ${isOpen
                                                        ? "bg-[#E8F000] text-[#10110C]"
                                                        : "bg-[#F5F3ED] text-[#10110C] group-hover:bg-[#E8F000]"
                                                    }`}
                                            >
                                                {isOpen ? (
                                                    <FaMinus size={13} />
                                                ) : (
                                                    <FaPlus size={13} />
                                                )}
                                            </motion.span>

                                        </button>
                                    </h3>

                                    {/* ANIMATED FAQ ANSWER */}
                                    <div
                                        id={answerId}
                                        aria-labelledby={questionId}
                                        aria-hidden={!isOpen}
                                    >
                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    key="answer"
                                                    initial={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    animate={{
                                                        height: "auto",
                                                        opacity: 1,
                                                    }}
                                                    exit={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    transition={{
                                                        height: {
                                                            duration: 0.35,
                                                            ease: [0.25, 0.8, 0.25, 1],
                                                        },
                                                        opacity: {
                                                            duration: 0.25,
                                                        },
                                                    }}
                                                    className="overflow-hidden"
                                                >

                                                    <div className="px-4 sm:px-6 pb-4 pl-[46px] sm:pl-[70px]">

                                                        {/* Divider */}
                                                        <div className="w-full h-px bg-black/[0.08] mb-4" />

                                                        {/* Answer */}
                                                        <div className="text-[#666666] text-xs sm:text-sm leading-[1.85]">
                                                            {faq.answer}
                                                        </div>

                                                    </div>

                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                </motion.article>
                            );
                        })}

                    </div>

                </div>

            </div>
        </section>
    );
}
