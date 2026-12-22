import React from 'react'
import Projects from './Projects'

export const metadata = {
    title: "Our Projects | Washroom Cubicle Installations | Cubiloo",
    description:
        "See toilet cubicle projects by Cubiloo Cubicles at schools, offices and government buildings across Delhi NCR and India. Get a free quote today.",
    alternates: {
        canonical: "https://www.cubiloocubicles.com/projects",
    },
};

export default function page() {
    return (
        <Projects />
    )
}