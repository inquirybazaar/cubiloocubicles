import React from 'react'
import Hero from '../LocationComponents/Locations/Hero'
import IndustryIntro from '../LocationComponents/Locations/IndustryIntro'
import Link from 'next/link'
import IndustryApplications from '../LocationComponents/Locations/IndustryApplications';
import ProductSystems from '../LocationComponents/Locations/ProductSystems';
import CubicleBenefits from '../LocationComponents/Locations/CubicleBenefits';
import WhyChooseUs from '../LocationComponents/Locations/WhyChooseUs';
import ProjectExecution from '../LocationComponents/Locations/ProjectExecution';
import ProjectCTA from '../LocationComponents/Locations/ProjectCTA';
import FAQSection from '../LocationComponents/Locations/FAQSection';
import Partners from '../home/Partners';

export default function CommercialToilet({ city }) {
    const commercialIndustries = [
        {
            id: 1,
            icon: "office",
            title: "Corporate Offices & IT Parks",
            image: "/industry/office.webp",
            imageAlt: "Commercial toilet cubicles for corporate offices and IT parks",
            paragraphs: [
                "Modern commercial toilet cubicles for corporate offices, IT parks, business centres and co-working spaces.",
                "Our cubicle systems help create organized restroom environments with a professional appearance, privacy and efficient space utilization.",
            ],
        },
        {
            id: 4,
            icon: "hospital",
            title: "Hospitals & Healthcare Facilities",
            image: "/industry/hospital.webp",
            imageAlt: "Hygienic toilet cubicle systems for hospitals and healthcare facilities",
            paragraphs: [
                "Healthcare establishments require practical restroom partition systems that support hygiene, privacy and convenient maintenance.",
                "Our toilet cubicle solutions can be planned for hospitals, clinics, healthcare centres and other medical facilities according to their space and functional requirements.",
            ],
        },
        {
            id: 3,
            icon: "hotel",
            title: "Hotels & Hospitality",
            image: "/industry/hotel.webp",
            imageAlt: "Modern toilet cubicle solutions for hotels and hospitality spaces",
            paragraphs: [
                "Restroom design contributes to the overall guest experience in hotels, resorts and hospitality establishments.",
                "Cubiloo Cubicles provides modern toilet cubicle solutions designed to complement hospitality interiors while offering privacy, convenience and durability.",
            ],
        },
        {
            id: 2,
            icon: "mall",
            title: "Shopping Malls & Retail Complexes",
            image: "/industry/mall.webp",
            imageAlt: "Premium toilet cubicles for shopping malls and retail complexes",
            paragraphs: [
                "Shopping malls and retail establishments require durable restroom solutions that can handle frequent daily usage.",
                "Our commercial toilet cubicles are suitable for shopping malls, supermarkets, retail outlets and entertainment centres where functionality, maintenance and aesthetics are important.",
            ],
        },
        {
            id: 5,
            icon: "school",
            title: "Schools, Colleges & Universities",
            image: "/industry/kids.webp",
            imageAlt: "Toilet cubicle solutions for schools and educational institutions",
            paragraphs: [
                "Educational institutions require functional restroom facilities designed for regular student and staff usage.",
                "Our commercial toilet cubicles include solutions suitable for schools, colleges, universities and educational campuses, including dedicated children's restroom solutions.",
            ],
        },
        {
            id: 6,
            icon: "airport",
            title: "Airports & Transportation Hubs",
            image: "/industry/airport.webp",
            imageAlt: "Commercial toilet cubicles for airports and transportation hubs",
            paragraphs: [
                "Airports and transportation facilities experience significant daily visitor movement and require well-organized restroom infrastructure.",
                "Our toilet cubicle systems are suitable for public and commercial washroom projects where durability, privacy and efficient space planning are essential.",
            ],
        },
        {
            id: 7,
            icon: "factory",
            title: "Factories & Industrial Facilities",
            image: "/industry/mall.webp",
            imageAlt: "Durable toilet cubicle systems for factories and industrial facilities",
            paragraphs: [
                "Manufacturing facilities, warehouses and industrial establishments require practical toilet cubicle solutions for employee washrooms and common restroom areas.",
                "Our systems can be configured according to industrial project requirements and available restroom dimensions.",
            ],
        },
        {
            id: 8,
            icon: "restaurant",
            title: "Restaurants & Food Establishments",
            image: "/industry/hotel.webp",
            imageAlt: "Modern toilet cubicles for restaurants and food establishments",
            paragraphs: [
                "Restaurants, food courts, cafes and hospitality businesses require compact and functional restroom solutions.",
                "Cubiloo Cubicles offers customized restroom partition systems designed to optimize available space while maintaining privacy, convenience and contemporary aesthetics.",
            ],
        },
    ];

    const commercialProducts = [
        {
            id: 1,
            title: "CUBILOO Neo",
            category: "Classic Range",
            image: "/products/neo.webp",
            imageAlt: "Cubiloo Neo commercial toilet cubicle system",
            href: "/products/neo",
            paragraphs: [
                "A modern toilet cubicle solution designed for contemporary commercial washrooms, combining functional design with a refined appearance.",
            ],
        },
        {
            id: 2,
            title: "CUBILOO Maxi",
            category: "Classic Range",
            image: "/products/maxi.webp",
            imageAlt: "Cubiloo Maxi commercial restroom cubicle system",
            href: "/products/maxi",
            paragraphs: [
                "A practical cubicle system designed to provide privacy, functionality and dependable everyday performance in commercial restroom environments.",
            ],
        },
        {
            id: 3,
            title: "CUBILOO Maxi Pro",
            category: "Classic Range",
            image: "/products/maxi-pro.webp",
            imageAlt: "Cubiloo Maxi Pro toilet cubicles with aluminium structure",
            href: "/products/maxi-pro",
            paragraphs: [
                "The Maxi Pro series features a stable aluminium structure, precision-fitted panels, flexible door configurations and stainless steel hardware.",
            ],
        },
        {
            id: 4,
            title: "CUBILOO Duro",
            category: "Classic Range",
            image: "/products/duro.webp",
            imageAlt: "Cubiloo Duro toilet cubicles with stainless steel supports",
            href: "/products/duro",
            paragraphs: [
                "The Duro series is engineered for strength and stability, featuring Grade 316 stainless steel supports, secure floor anchoring and reinforced panel connections.",
            ],
        },
        {
            id: 5,
            title: "CUBILOO Duro Pro",
            category: "Classic Range",
            image: "/products/duro-pro.webp",
            imageAlt: "Cubiloo Duro Pro commercial toilet cubicle system",
            href: "/products/duro-pro",
            paragraphs: [
                "A toilet cubicle system designed for commercial applications where structural stability, durable components and dependable performance are important.",
            ],
        },
        {
            id: 6,
            title: "CUBILOO Luron",
            category: "Commercial Range",
            image: "/products/luron.webp",
            imageAlt: "Cubiloo Luron modern restroom cubicle system",
            href: "/products/luron",
            paragraphs: [
                "A modern restroom cubicle solution designed to accommodate different commercial washroom layouts and project requirements.",
            ],
        },
        {
            id: 7,
            title: "CUBILOO Cubi Doorz",
            category: "Door Solutions",
            image: "/products/cubic-doorz2.webp",
            imageAlt: "Cubiloo Cubi Doorz restroom partition door solution",
            href: "/products/cubic-doorz",
            paragraphs: [
                "A dedicated cubicle door solution designed to complement restroom partition systems and their functional requirements.",
            ],
        },
        {
            id: 8,
            title: "CUBILOO Kiddiez & Kiddiez Pro",
            category: "Kids Range",
            image: "/products/kiddiez.webp",
            imageAlt: "Cubiloo Kiddiez toilet cubicles for children's washrooms",
            href: "/products/kiddiez",
            paragraphs: [
                "Specialized toilet cubicle solutions designed for children's washrooms in schools, daycare facilities and educational environments.",
            ],
        },
        {
            id: 9,
            title: "Urinal Modesty Panels",
            category: "Partition Solutions",
            image: "/Commercial Urinal Partitions.webp",
            imageAlt: "Urinal modesty panels for commercial restroom privacy",
            href: "/products/urinal-modesty-panels",
            paragraphs: [
                "Functional urinal partition solutions designed to provide privacy and create organized restroom spaces in commercial and institutional washrooms.",
            ],
        },
    ];

    const commercialBenefits = [
        {
            id: 1,
            icon: "durability",
            title: "Durability & Structural Stability",
            description:
                "Commercial cubicle systems require dependable structural support and properly fitted components to handle regular usage.",
            label: "Built for Everyday Use",
        },
        {
            id: 2,
            icon: "privacy",
            title: "Privacy & User Comfort",
            description:
                "Well-planned cubicle layouts provide individual restroom compartments and improve user privacy.",
            label: "Designed for Comfort",
        },
        {
            id: 3,
            icon: "maintenance",
            title: "Easy Maintenance",
            description:
                "Suitable materials, accessible fittings and practical designs help simplify routine cleaning and maintenance.",
            label: "Simplified Maintenance",
        },
        {
            id: 4,
            icon: "aesthetics",
            title: "Modern Aesthetics",
            description:
                "Different cubicle designs, colours and finishes can complement the architectural style of commercial interiors.",
            label: "Contemporary Design",
        },
        {
            id: 5,
            icon: "space",
            title: "Efficient Space Utilization",
            description:
                "Customized cubicle layouts help maximize the available restroom area while maintaining convenient access and movement.",
            label: "Smart Space Planning",
        },
        {
            id: 6,
            icon: "hardware",
            title: "Reliable Hardware",
            description:
                "Quality hinges, locks, support legs and fittings contribute to the functionality and overall performance of commercial toilet cubicles.",
            label: "Dependable Performance",
        },
    ];

    const whyChooseData = [
        {
            id: 1,
            icon: "experience",
            value: "26+",
            unit: "Years",
            title: "Industry Experience",
            description:
                "With experience dating back to 2000, Cubiloo Cubicles brings established expertise in toilet cubicle and restroom partition solutions.",
            label: "Experience Since 2000",
        },
        {
            id: 2,
            icon: "projects",
            value: "7,500+",
            title: "Projects Completed",
            description:
                "Our project experience reflects our involvement in commercial, institutional and other restroom infrastructure requirements.",
            label: "Extensive Project Experience",
        },
        {
            id: 3,
            icon: "partners",
            value: "Quality",
            title: "Material Partnerships",
            description:
                "We work with established material partners, including TESA, Stylam, CenturyPly, Crown, Virgo and Greenply.",
            label: "Established Material Partners",
        },
        {
            id: 4,
            icon: "engineering",
            value: "Precision",
            title: "Engineering",
            description:
                "We focus on accurate measurements, detailed planning, component fitting and installation precision.",
            label: "Attention to Every Detail",
        },
        {
            id: 5,
            icon: "support",
            value: "Complete",
            title: "Project Support",
            description:
                "From initial design and product selection to manufacturing and installation, we provide coordinated support for restroom cubicle projects.",
            label: "End-to-End Solutions",
        },
        {
            id: 6,
            icon: "products",
            value: "Multiple",
            title: "Product Configurations",
            description:
                "Our product range includes different restroom cubicle systems to suit commercial environments, functional requirements and project budgets.",
            label: "Solutions for Every Space",
        },
    ];

    const projectExecutionData = [
        {
            id: 1,
            icon: "assessment",
            title: "Requirement Assessment",
            description:
                "We understand the project type, restroom dimensions, number of cubicles and functional requirements.",
            label: "Understanding Your Project",
        },
        {
            id: 2,
            icon: "design",
            title: "Design & Layout Planning",
            description:
                "Our team plans suitable cubicle arrangements according to the available space and architectural layout.",
            label: "Planning Every Detail",
        },
        {
            id: 3,
            icon: "selection",
            title: "Product Selection",
            description:
                "We help select appropriate restroom cubicle systems, panels and hardware configurations.",
            label: "Selecting Suitable Systems",
        },
        {
            id: 4,
            icon: "manufacturing",
            title: "Manufacturing & Preparation",
            description:
                "Cubicle components are prepared according to the approved design and project specifications.",
            label: "Precision Manufacturing",
        },
        {
            id: 5,
            icon: "installation",
            title: "Installation",
            description:
                "The installation process focuses on accurate positioning, panel alignment, hardware fitting and finishing.",
            label: "Professional Installation",
        },
        {
            id: 6,
            icon: "inspection",
            title: "Final Quality Inspection",
            description:
                "The completed restroom cubicle installation is checked for alignment, hardware functionality and overall finishing.",
            label: "Final Quality Checks",
        },
    ];

    const commercialFAQs = [
        {
            id: 1,
            question: "What is a commercial toilet cubicle?",
            answer:
                "A commercial toilet cubicle is a modular restroom enclosure made using partition panels, doors, hardware and supporting structures. It creates individual private compartments in offices, shopping malls, hotels, hospitals, airports and other commercial establishments.",
        },
        {
            id: 2,
            question:
                "Which toilet cubicle system is suitable for commercial washrooms?",
            answer:
                "The appropriate system depends on the restroom environment, usage frequency, structural requirements and project budget. Cubiloo offers Neo, Maxi, Maxi Pro, Duro, Duro Pro and Luron toilet cubicle systems for different commercial applications.",
        },
        {
            id: 3,
            question:
                "What materials are used in commercial toilet cubicles?",
            answer:
                "Commercial toilet cubicle systems can use different panel materials, structural supports and hardware configurations. Material selection depends on the chosen product series and project specifications.",
        },
        {
            id: 4,
            question: "Can commercial toilet cubicles be customized?",
            answer:
                "Yes. Commercial toilet cubicles can be planned according to restroom dimensions, cubicle quantity, door configuration, panel specifications, hardware and design preferences.",
        },
        {
            id: 5,
            question:
                "Are commercial toilet cubicles suitable for high-traffic areas?",
            answer:
                "Yes. Commercial toilet cubicle systems are designed for applications such as shopping malls, airports, offices, hospitals and educational institutions. The appropriate system should be selected according to expected usage and project requirements.",
        },
        {
            id: 6,
            question: `Does Cubiloo Cubicles provide installation services in ${city}?`,
            answer:
                `Cubiloo provides complete project support covering design, manufacturing and installation for restroom cubicle projects. Contact the team to discuss your ${city} project requirements.`,
        },
        {
            id: 7,
            question:
                "Can toilet cubicles be installed in schools and educational institutions?",
            answer:
                "Yes. Cubiloo offers dedicated Kiddiez and Kiddiez Pro cubicle solutions for children's washrooms, along with other systems for educational facilities.",
        },
        {
            id: 8,
            question:
                "What hardware is used in commercial toilet cubicles?",
            answer:
                "Depending on the selected system, commercial cubicles can include hinges, locks, support legs, brackets, handles and other fittings. Cubiloo offers nylon hardware, stainless steel hardware and SS PVD-coated hardware options.",
        },
        {
            id: 9,
            question:
                `How much do commercial toilet cubicles cost in ${city}?`,
            answer:
                "The price depends on the product series, panel material, dimensions, number of cubicles, hardware selection, design and installation requirements. Contact Cubiloo Cubicles for a project-specific quotation.",
        },
        {
            id: 10,
            question:
                "Can Cubiloo Cubicles handle large commercial projects?",
            answer:
                "Cubiloo offers complete restroom solutions for commercial and institutional projects, with experience across thousands of completed projects. Contact the team to discuss project size, quantities and execution requirements.",
        },
        {
            id: 11,
            question:
                "How do I select the right commercial toilet cubicle system?",
            answer:
                "Consider the available space, number of users, expected usage frequency, material requirements, hardware, maintenance needs and project budget before selecting a system.",
        },
        {
            id: 12,
            question:
                "How can I request a quotation for commercial toilet cubicles?",
            answer:
                "Share your project location, restroom layout, approximate cubicle quantity and preferred product requirements through the Cubiloo Cubicles enquiry form or contact team to request a quotation.",
        },
    ];

    return (
        <>
            <Hero
                eyebrow="PREMIUM RESTROOM SOLUTIONS"
                title={`Commercial Toilet Cubicles in ${city}`}
                description="Modern, durable and aesthetically designed toilet cubicle solutions engineered for high-traffic commercial spaces, ensuring privacy, hygiene and lasting performance."
                tagNumber="01"
                tagText="COMMERCIAL RESTROOM SOLUTIONS"
                bottomLeft="DESIGNED FOR EVERY SPACE"
                bottomRight="ENGINEERED TO LAST"
            />

            <ProductSystems
                eyebrow="OUR PRODUCT COLLECTION"
                title="Explore Our Commercial"
                highlight="Toilet Cubicle Systems"
                description="Cubiloo Cubicles offers a range of toilet cubicle systems designed for different commercial environments, performance requirements and project budgets."
                subDescription="Our product collection includes multiple configurations to suit different restroom layouts and applications."
                products={commercialProducts}
                whatsappNumber="917837830803"
            />

            <Partners />

            <IndustryIntro
                eyebrow="Cubiloo Cubicles — Commercial Solutions"

                title="Premium Commercial Toilet Cubicle Solutions"

                highlight="for Modern Spaces"

                image="/industry/office.webp"

                imageAlt={`Premium Commercial Toilet Cubicle Solutions in ${city} by Cubiloo Cubicles`}

                imageLabel="Cubiloo Commercial Collection"

                imageTitle="Designed for Modern Spaces"

                paragraphs={[
                    <>
                        Looking for high-quality{" "}
                        <strong className="text-white font-semibold">
                            Commercial Toilet Cubicle Solutions in {city}
                        </strong>
                        ?{" "}
                        <Link
                            href="/"
                            className="text-[#E8F000] font-medium hover:underline"
                        >
                            Cubiloo Cubicles
                        </Link>{" "}
                        offers modern, durable and customized toilet cubicle
                        systems designed for commercial, corporate,
                        institutional and public spaces.
                    </>,

                    <>
                        Our commercial toilet cubicles are designed to combine
                        privacy, functionality, durability and contemporary
                        aesthetics. From corporate offices and shopping malls
                        to hotels, hospitals, airports, educational institutions
                        and industrial facilities, we provide complete restroom
                        partition solutions for different project requirements.
                    </>,

                    <>
                        With expertise in{" "}
                        <strong className="text-white font-semibold">
                            design, manufacturing and installation
                        </strong>
                        , we focus on delivering restroom cubicle systems
                        that meet the practical demands of high-traffic
                        commercial environments.
                    </>,

                    <>
                        Whether you are planning a new commercial building,
                        renovating an existing washroom or developing a large
                        institutional facility, Cubiloo Cubicles provides
                        solutions tailored to your space, design preferences
                        and project specifications.
                    </>,
                ]}

                featuresTitle="Key Features of Our Commercial Toilet Cubicles"

                features={[
                    {
                        icon: "design",
                        title: "Modern and Functional Designs",
                    },
                    {
                        icon: "durability",
                        title: "Durable Panel and Hardware Systems",
                    },
                    {
                        icon: "customization",
                        title: "Customized Cubicle Configurations",
                    },
                    {
                        icon: "material",
                        title: "Premium Material Options",
                    },
                    {
                        icon: "hardware",
                        title: "Stainless Steel Hardware Options",
                    },
                    {
                        icon: "maintenance",
                        title: "Easy Maintenance",
                    },
                    {
                        icon: "installation",
                        title: "Professional Installation",
                    },
                    {
                        icon: "support",
                        title: "Complete Project Support",
                    },
                ]}

                ctaTitle={`Planning a Commercial Washroom Project in ${city}?`}

                ctaDescription="Get in touch with Cubiloo Cubicles for customized restroom partition solutions tailored to your project requirements."

                ctaText="Get in Touch"

                ctaLink="/contact-us"
            />

            <IndustryApplications
                eyebrow="INDUSTRIES WE SERVE"
                title="Commercial Toilet Cubicle Solutions"
                highlight="for Different Industries"
                description="Every commercial establishment has different restroom requirements. Factors such as visitor movement, available space, privacy, hygiene and maintenance play an important role in selecting the right commercial toilet cubicle system."
                subDescription="Cubiloo Cubicles offers restroom solutions for different industries and commercial applications."
                industries={commercialIndustries}
            />

            <CubicleBenefits
                eyebrow="DESIGNED FOR PERFORMANCE"
                title="Commercial Toilet Cubicles"
                highlight="for High-Traffic Washrooms"
                description="Commercial washrooms experience considerably different usage patterns compared to residential bathrooms. They require cubicle systems that can withstand frequent usage while maintaining their appearance and functionality."
                subDescription="Cubiloo Cubicles focuses on providing commercial toilet cubicle solutions with attention to material selection, structural support, hardware quality and installation precision."
                benefits={commercialBenefits}
            />

            <WhyChooseUs
                eyebrow="THE CUBILOO ADVANTAGE"
                title="Why Choose Cubiloo Cubicles"
                highlight="for Restroom Cubicle Solutions?"
                description="Choosing the right restroom cubicle system is important for long-term functionality, appearance and user convenience."
                subDescription="Cubiloo Cubicles combines industry experience, product expertise and coordinated project execution to provide complete restroom solutions."
                features={whyChooseData}
            />

            <ProjectExecution
                eyebrow="OUR WORKING PROCESS"
                title="Restroom Cubicle"
                highlight="Project Execution Process"
                description="Successful restroom development requires careful planning, suitable product selection and accurate installation."
                subDescription="Cubiloo Cubicles follows a structured project approach."
                steps={projectExecutionData}
                background="#F5F3ED"
            />

            <ProjectCTA
                title={`Get Customized Restroom Cubicle Solutions in ${city}`}
                description="Contact us today for product information, project consultation and customized quotations."
                buttonText="Get a Quote"
                buttonLink="/contact-us"
                phoneNumber="+919797977832"
                phoneText="+91 97979 77832"
            />

            <FAQSection
                eyebrow="FREQUENTLY ASKED QUESTIONS"
                title="Frequently Asked Questions"
                highlight="About Commercial Toilet Cubicles"
                description="Find answers to common questions about commercial toilet cubicle systems, materials, customization, installation and project requirements."
                faqs={commercialFAQs}
                ctaEyebrow="WE ARE HERE TO HELP"
                ctaTitle="Still Have Questions?"
                ctaDescription="Speak with our team for expert guidance, product recommendations and customized quotations for your commercial restroom project."
                buttonText="Contact Our Team"
                buttonLink="/contact-us"
                whatsappText="WhatsApp Us"
                whatsappNumber="917837830803"
                whatsappMessage={`Hello Cubiloo Cubicles, I have some questions regarding commercial toilet cubicle solutions in ${city}. Please assist me.`}
                background="#F5F3ED"
                defaultOpen={0}
            />

            <section className='pb-50 bg-[#F5F3ED]'></section>
        </>
    )
}
