
import React from "react";
import Link from "next/link";

import Hero from "../LocationComponents/Locations/Hero";
import IndustryIntro from "../LocationComponents/Locations/IndustryIntro";
import IndustryApplications from "../LocationComponents/Locations/IndustryApplications";
import ProductSystems from "../LocationComponents/Locations/ProductSystems";
import CubicleBenefits from "../LocationComponents/Locations/CubicleBenefits";
import WhyChooseUs from "../LocationComponents/Locations/WhyChooseUs";
import ProjectExecution from "../LocationComponents/Locations/ProjectExecution";
import ProjectCTA from "../LocationComponents/Locations/ProjectCTA";
import FAQSection from "../LocationComponents/Locations/FAQSection";

import { FaCheckCircle, FaMapMarkerAlt } from "react-icons/fa";

export default function RestroomCubicle({ city = "Delhi" }) {

    const restroomIndustries = [
        {
            id: 1,
            icon: "office",
            title: "Corporate Offices & IT Parks",
            image: "/industry/office.webp",
            imageAlt: "Modern restroom cubicles for corporate offices",
            paragraphs: [
                "Modern restroom cubicles for corporate offices, IT parks, business centres and co-working spaces.",
                "Our systems help create organized and professional washroom environments while providing individual privacy and efficient space management.",
            ],
        },
        {
            id: 2,
            icon: "mall",
            title: "Shopping Malls & Retail Complexes",
            image: "/industry/mall.webp",
            imageAlt: "Restroom cubicles for shopping malls and retail complexes",
            paragraphs: [
                "Shopping malls and retail establishments require functional restroom facilities that can accommodate frequent visitor movement.",
                "Our restroom cubicle solutions are suitable for shopping malls, supermarkets, retail outlets and entertainment centres where durability, maintenance and appearance are important.",
            ],
        },
        {
            id: 3,
            icon: "hotel",
            title: "Hotels & Hospitality",
            image: "/industry/hotel.webp",
            imageAlt: "Premium restroom cubicles for hotels and hospitality",
            paragraphs: [
                "Restroom design plays an important role in the overall guest experience.",
                "Cubiloo Cubicles provides contemporary restroom cubicle solutions for hotels, resorts, restaurants and hospitality establishments, combining practical functionality with modern aesthetics.",
            ],
        },
        {
            id: 4,
            icon: "hospital",
            title: "Hospitals & Healthcare Facilities",
            image: "/industry/hospital.webp",
            imageAlt: "Restroom cubicles for hospitals and healthcare facilities",
            paragraphs: [
                "Healthcare facilities require restroom solutions that support hygiene, privacy and convenient maintenance.",
                "Our restroom cubicle systems can be planned for hospitals, clinics, medical centres and healthcare establishments according to their specific requirements.",
            ],
        },
        {
            id: 5,
            icon: "school",
            title: "Schools & Educational Institutions",
            image: "/industry/kids.webp",
            imageAlt: "Restroom cubicles for schools and educational institutions",
            paragraphs: [
                "Educational establishments require functional restroom facilities for students, teachers and staff.",
                "Cubiloo offers restroom cubicle solutions suitable for schools, colleges, universities and educational campuses, including specialized Kiddiez and Kiddiez Pro systems for children's washrooms.",
            ],
        },
        {
            id: 6,
            icon: "airport",
            title: "Airports & Public Facilities",
            image: "/industry/airport.webp",
            imageAlt: "Restroom cubicles for airports and public facilities",
            paragraphs: [
                "Airports, railway stations and other public facilities experience considerable daily footfall and require well-organized restroom infrastructure.",
                "Our restroom cubicle systems are suitable for public washroom projects where durability, privacy and efficient space planning are essential.",
            ],
        },
        {
            id: 7,
            icon: "factory",
            title: "Industrial & Manufacturing Facilities",
            image: "/industry/factory.webp",
            imageAlt: "Restroom cubicles for industrial and manufacturing facilities",
            paragraphs: [
                "Factories, warehouses and manufacturing units require practical restroom facilities for employees and visitors.",
                "Our restroom cubicle solutions can be configured according to industrial layouts, usage requirements and available space.",
            ],
        },
        {
            id: 8,
            icon: "restaurant",
            title: "Restaurants & Food Courts",
            image: "/industry/restaurant.webp",
            imageAlt: "Modern restroom cubicles for restaurants and food courts",
            paragraphs: [
                "Restaurants, cafes, food courts and hospitality businesses require compact and functional restroom facilities.",
                "Our cubicle systems help create organized washroom spaces while complementing the overall interior design.",
            ],
        },
    ];

    const restroomProducts = [
        {
            id: 1,
            title: "Neo Restroom Cubicle",
            category: "Classic Range",
            image: "/products/neo.webp",
            imageAlt: "Cubiloo Neo restroom cubicle",
            href: "/products/neo",
            paragraphs: [
                "A modern cubicle solution designed for contemporary washroom environments, combining functional configurations with an attractive appearance.",
            ],
        },
        {
            id: 2,
            title: "Maxi Restroom Cubicle",
            category: "Classic Range",
            image: "/products/maxi.webp",
            imageAlt: "Cubiloo Maxi restroom cubicle",
            href: "/products/maxi",
            paragraphs: [
                "A practical restroom cubicle system designed for commercial spaces requiring organized compartments, privacy and everyday functionality.",
            ],
        },
        {
            id: 3,
            title: "Maxi Pro Restroom Cubicle",
            category: "Classic Range",
            image: "/products/maxi-pro.webp",
            imageAlt: "Cubiloo Maxi Pro restroom cubicle",
            href: "/products/maxi-pro",
            paragraphs: [
                "A refined cubicle system featuring an aluminium structure, precision-fitted panels, flexible door configurations and stainless steel hardware options.",
            ],
        },
        {
            id: 4,
            title: "Duro Restroom Cubicle",
            category: "Classic Range",
            image: "/products/duro.webp",
            imageAlt: "Cubiloo Duro restroom cubicle",
            href: "/products/duro",
            paragraphs: [
                "A system designed for strength and structural stability, featuring Grade 316 stainless steel supports, secure floor anchoring and reinforced panel connections.",
            ],
        },
        {
            id: 5,
            title: "Duro Pro Restroom Cubicle",
            category: "Classic Range",
            image: "/products/duro-pro.webp",
            imageAlt: "Cubiloo Duro Pro restroom cubicle",
            href: "/products/duro-pro",
            paragraphs: [
                "A cubicle solution for commercial environments where structural stability, dependable components and performance are important.",
            ],
        },
        {
            id: 6,
            title: "Luron Restroom Cubicle",
            category: "Commercial Range",
            image: "/products/luron.webp",
            imageAlt: "Cubiloo Luron restroom cubicle",
            href: "/products/luron",
            paragraphs: [
                "A contemporary restroom cubicle system designed to accommodate different commercial layouts and project requirements.",
            ],
        },
        {
            id: 7,
            title: "Kiddiez & Kiddiez Pro Restroom Cubicles",
            category: "Kids Range",
            image: "/products/kiddiez.webp",
            imageAlt: "Cubiloo Kiddiez restroom cubicles for children",
            href: "/products/kiddiez",
            paragraphs: [
                "Specialized cubicle systems for children's washrooms in schools, daycare centres and educational institutions.",
            ],
        },
        {
            id: 8,
            title: "Urinal Modesty Panels",
            category: "Partition Solutions",
            image: "/products/urinal-modesty-panels.webp",
            imageAlt: "Cubiloo urinal modesty panels",
            href: "/products/urinal-modesty-panels",
            paragraphs: [
                "Functional restroom partitions designed to provide privacy around urinal areas in commercial and institutional washrooms.",
            ],
        },
    ];

    const restroomBenefits = [
        {
            id: 1,
            icon: "privacy",
            title: "Privacy & Comfort",
            description:
                "Individual cubicle compartments provide privacy and improve convenience for restroom users.",
            label: "Designed for Comfort",
        },
        {
            id: 2,
            icon: "space",
            title: "Efficient Space Management",
            description:
                "Modular cubicle layouts help utilize available washroom space effectively while creating separate compartments.",
            label: "Smart Space Planning",
        },
        {
            id: 3,
            icon: "durability",
            title: "Durability & Stability",
            description:
                "Appropriate panel materials, support structures and hardware help withstand regular commercial usage.",
            label: "Built for Everyday Use",
        },
        {
            id: 4,
            icon: "maintenance",
            title: "Easy Maintenance",
            description:
                "Suitable materials and practical designs support routine cleaning and maintenance.",
            label: "Simplified Maintenance",
        },
        {
            id: 5,
            icon: "aesthetics",
            title: "Modern Appearance",
            description:
                "Different panel designs, colours and finishes can complement contemporary commercial interiors.",
            label: "Contemporary Design",
        },
        {
            id: 6,
            icon: "space",
            title: "Customized Configurations",
            description:
                "Restroom cubicles can be planned according to the dimensions, number of compartments and architectural requirements of individual projects.",
            label: "Tailored to Your Space",
        },
    ];

    const customizationOptions = [
        "Cubicle dimensions and configurations",
        "Panel material and thickness",
        "Door size and opening direction",
        "Structural support selection",
        "Hardware and accessory requirements",
        "Colour and finish selection",
        "Floor-mounted and supported configurations",
        "Urinal partition arrangements",
        "Children's restroom configurations",
        "Project-specific design requirements",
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

    const delhiLocations = [
        {
            id: 1,
            title: "Central & South Delhi",
            areas: [
                "Connaught Place",
                "Karol Bagh",
                "Nehru Place",
                "Saket",
                "Hauz Khas",
                "Vasant Kunj",
                "Okhla",
            ],
        },
        {
            id: 2,
            title: "West & North Delhi",
            areas: [
                "Rohini",
                "Pitampura",
                "Janakpuri",
                "Dwarka",
                "Kirti Nagar",
                "Naraina",
                "Wazirpur",
            ],
        },
        {
            id: 3,
            title: "East Delhi & Industrial Areas",
            areas: [
                "Patparganj",
                "Mayur Vihar",
                "Shahdara",
                "Bawana",
                "Narela",
                "Mayapuri",
            ],
        },
        {
            id: 4,
            title: "Commercial & Business Districts",
            areas: [
                "Aerocity",
                "New Delhi",
                "Bhikaji Cama Place",
                "Barakhamba Road",
                "Connaught Place",
            ],
        },
    ];

    const restroomFAQs = [
        {
            id: 1,
            question: "What is a restroom cubicle?",
            answer:
                "A restroom cubicle is an individual enclosure created using partition panels, doors, hardware and supporting structures. It provides privacy and organized restroom spaces in commercial buildings, offices, hotels, hospitals and public facilities.",
        },
        {
            id: 2,
            question: "What are the different types of restroom cubicles?",
            answer:
                "Restroom cubicles are available in different designs and configurations depending on material, structural support, panel specifications and application requirements. Cubiloo offers Neo, Maxi, Maxi Pro, Duro, Duro Pro, Luron and Kiddiez systems.",
        },
        {
            id: 3,
            question:
                "Which material is suitable for commercial restroom cubicles?",
            answer:
                "The suitable material depends on the restroom environment, expected usage, moisture exposure, maintenance requirements and project specifications. Panel and hardware selection should be made according to the intended application.",
        },
        {
            id: 4,
            question: "Are restroom cubicles suitable for high-traffic areas?",
            answer:
                "Yes. Commercial restroom cubicle systems can be designed for high-traffic environments such as shopping malls, airports, corporate offices, hospitals and public facilities. The system should be selected according to expected usage and project requirements.",
        },
        {
            id: 5,
            question: "Can restroom cubicles be customized?",
            answer:
                "Yes. Restroom cubicles can be customized according to available dimensions, compartment quantity, panel specifications, door configurations, hardware, colours and finishes.",
        },
        {
            id: 6,
            question: `Does Cubiloo Cubicles provide restroom cubicle installation in ${city}?`,
            answer:
                `Cubiloo provides complete restroom cubicle project support, including design, manufacturing and installation. Contact the team to discuss your ${city} project requirements.`,
        },
        {
            id: 7,
            question:
                "Are restroom cubicles suitable for schools and children's washrooms?",
            answer:
                "Yes. Cubiloo offers Kiddiez and Kiddiez Pro systems designed for children's restroom applications in schools, daycare centres and educational institutions.",
        },
        {
            id: 8,
            question: "What hardware is used in restroom cubicle systems?",
            answer:
                "Depending on the selected system, restroom cubicles can include hinges, locks, support legs, brackets, handles and other accessories. Hardware options include nylon and stainless steel configurations.",
        },
        {
            id: 9,
            question: `What is the cost of restroom cubicles in ${city}?`,
            answer:
                "The cost depends on the selected product series, panel material, dimensions, number of compartments, hardware and installation requirements. Contact Cubiloo Cubicles for a project-specific quotation.",
        },
        {
            id: 10,
            question: "How can I get a quotation for restroom cubicles?",
            answer:
                "Share your project location, restroom layout, required quantity and preferred specifications through the Cubiloo Cubicles enquiry form or contact team to request a quotation.",
        },
    ];

    const isDelhi = city.trim().toLowerCase() === "delhi";

    return (
        <>
            {/* HERO SECTION */}
            <Hero
                eyebrow="PREMIUM RESTROOM SOLUTIONS"
                title="Restroom Cubicle"
                description="Modern, durable and aesthetically designed restroom cubicle solutions engineered for commercial, corporate, institutional and public spaces, ensuring privacy, functionality and lasting performance."
                tagNumber="01"
                tagText="RESTROOM CUBICLE SOLUTIONS"
                bottomLeft="DESIGNED FOR EVERY SPACE"
                bottomRight="ENGINEERED TO LAST"
            />

            {/* INTRODUCTION SECTION */}
            <IndustryIntro
                eyebrow="Cubiloo Cubicles — Restroom Solutions"

                title="Modern & Durable Restroom Cubicle Solutions"

                highlight="for Commercial Spaces"

                image="/industry/office.webp"

                imageAlt={`Premium Restroom Cubicle Solutions in ${city} by Cubiloo Cubicles`}

                imageLabel="Cubiloo Restroom Collection"

                imageTitle="Designed for Modern Spaces"

                paragraphs={[
                    <>
                        Looking for premium{" "}
                        <strong className="text-white font-semibold">
                            Restroom Cubicle Solutions in {city}
                        </strong>
                        ?{" "}
                        <Link
                            href="/"
                            className="text-[#E8F000] font-medium hover:underline"
                        >
                            Cubiloo Cubicles
                        </Link>{" "}
                        offers modern, durable and customized restroom
                        cubicle systems designed for commercial,
                        corporate, institutional and public facilities.
                    </>,

                    <>
                        Our restroom cubicles are designed to provide
                        privacy, functionality, efficient space
                        utilization and contemporary aesthetics. From
                        corporate offices and shopping malls to hotels,
                        hospitals, airports, educational institutions
                        and industrial facilities, we offer complete
                        restroom partition solutions for diverse project
                        requirements.
                    </>,

                    <>
                        With expertise in{" "}
                        <strong className="text-white font-semibold">
                            design, manufacturing and installation
                        </strong>
                        , we focus on delivering restroom cubicle systems
                        that meet the functional and architectural
                        requirements of modern commercial environments.
                    </>,

                    <>
                        Whether you are developing a new commercial
                        property, upgrading an existing washroom or
                        planning a large institutional project, Cubiloo
                        Cubicles provides solutions tailored to your
                        space, usage requirements and design preferences.
                    </>,
                ]}

                featuresTitle="Key Features of Our Restroom Cubicle Systems"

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
                        icon: "design",
                        title: "Efficient Space Utilization",
                    },
                    {
                        icon: "installation",
                        title: "Professional Installation Support",
                    },
                ]}

                ctaTitle={`Planning a Restroom Project in ${city}?`}

                ctaDescription="Connect with Cubiloo Cubicles today for customized restroom cubicle solutions tailored to your project requirements."

                ctaText="Get in Touch"

                ctaLink="/contact"
            />

            {/* INDUSTRIES SECTION */}
            <IndustryApplications
                eyebrow="INDUSTRIES WE SERVE"
                title="Restroom Cubicle Solutions"
                highlight="for Different Industries"
                description="Different commercial establishments have different restroom requirements. Factors such as visitor movement, available space, hygiene, privacy and maintenance influence the selection of an appropriate restroom cubicle system."
                subDescription="Cubiloo Cubicles offers customized restroom solutions for a wide range of commercial and institutional applications."
                industries={restroomIndustries}
            />

            {/* PRODUCTS SECTION */}
            <ProductSystems
                eyebrow="OUR PRODUCT COLLECTION"
                title="Types of"
                highlight="Restroom Cubicle Systems"
                description="Selecting the right restroom cubicle system depends on the application, material preferences, structural requirements and expected usage."
                subDescription="Cubiloo Cubicles offers different product series to accommodate varied commercial and institutional projects."
                products={restroomProducts}
                whatsappNumber="917837830803"
            />

            {/* BENEFITS SECTION */}
            <CubicleBenefits
                eyebrow="DESIGNED FOR PERFORMANCE"
                title="Benefits of Installing"
                highlight="Modern Restroom Cubicles"
                description="A well-designed restroom cubicle system improves the overall functionality and user experience of commercial washrooms."
                benefits={restroomBenefits}
            />

            {/* CUSTOMIZATION SECTION */}
            {/* <IndustryIntro
                eyebrow="TAILORED TO YOUR SPACE"

                title="Customized Restroom"

                highlight="Cubicle Designs"

                image="/industry/hotel.webp"

                imageAlt={`Customized restroom cubicle designs in ${city}`}

                imageLabel="CUSTOMIZED SOLUTIONS"

                imageTitle="Designed Around Your Requirements"

                paragraphs={[
                    "Every commercial restroom has unique architectural and functional requirements. A suitable cubicle system should be planned according to available dimensions, user capacity, desired layout and material preferences.",

                    "Cubiloo Cubicles provides customized restroom cubicle solutions based on project specifications.",

                    "We work with architects, interior designers, builders, contractors and facility management professionals to understand project requirements and provide suitable restroom solutions.",
                ]}

                featuresTitle="Customization Options"

                features={customizationOptions.map((option, index) => ({
                    id: index + 1,
                    icon: [
                        "customization",
                        "material",
                        "design",
                        "durability",
                        "hardware",
                        "design",
                        "installation",
                        "customization",
                        "design",
                        "support",
                    ][index],
                    title: option,
                }))}

                ctaTitle={`Looking for Customized Restroom Cubicles in ${city}?`}

                ctaDescription="Share your project specifications with our team to discuss suitable restroom cubicle designs."

                ctaText="Discuss Your Project"

                ctaLink="/contact"
            /> */}

            {/* WHY CHOOSE US SECTION */}
            <WhyChooseUs
                eyebrow="THE CUBILOO ADVANTAGE"
                title="Why Choose Cubiloo Cubicles"
                highlight="for Restroom Cubicle Solutions?"
                description="Choosing the right restroom cubicle system is important for long-term functionality, appearance and user convenience."
                subDescription="Cubiloo Cubicles combines industry experience, product expertise and coordinated project execution to provide complete restroom solutions."
                features={whyChooseData}
            />

            {/* PROJECT EXECUTION SECTION */}
            <ProjectExecution
                eyebrow="OUR WORKING PROCESS"
                title="Restroom Cubicle"
                highlight="Project Execution Process"
                description="Successful restroom development requires careful planning, suitable product selection and accurate installation."
                subDescription="Cubiloo Cubicles follows a structured project approach."
                steps={projectExecutionData}
                background="#F5F3ED"
            />

            {/* CONTACT CTA SECTION */}
            <ProjectCTA
                title={`Get Customized Restroom Cubicle Solutions in ${city}`}
                description="Contact us today for product information, project consultation and customized quotations."
                buttonText="Get a Quote"
                buttonLink="/contact"
                phoneNumber="+919797977832"
                phoneText="+91 97979 77832"
            />

            {/* FAQ SECTION */}
            <FAQSection
                eyebrow="FREQUENTLY ASKED QUESTIONS"
                title="Frequently Asked Questions"
                highlight="About Restroom Cubicles"
                description="Find answers to common questions about restroom cubicle systems, materials, customization, installation, pricing and project requirements."
                faqs={restroomFAQs}
                ctaEyebrow="WE ARE HERE TO HELP"
                ctaTitle="Still Have Questions?"
                ctaDescription="Speak with our team for expert guidance, product recommendations and customized quotations for your restroom cubicle project."
                buttonText="Contact Our Team"
                buttonLink="/contact"
                whatsappText="WhatsApp Us"
                whatsappNumber="917837830803"
                whatsappMessage={`Hello Cubiloo Cubicles, I have some questions regarding restroom cubicle solutions in ${city}. Please assist me.`}
                background="#F5F3ED"
                defaultOpen={0}
            />

            <section className="pb-50 bg-[#F5F3ED]" />
        </>
    );
}
