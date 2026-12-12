"use client";

import { handleCallClick, handleWhatsappClick } from "@/libs/track";

export default function TrackedContactLink({
    type,
    href,
    target,
    rel,
    className,
    children,
}) {
    const handleClick =
        type === "whatsapp"
            ? () => handleWhatsappClick({ source: "Website" })
            : () => handleCallClick({ source: "Website" });

    return (
        <a
            onClick={handleClick}
            href={href}
            target={target}
            rel={rel}
            className={className}
        >
            {children}
        </a>
    );
}
