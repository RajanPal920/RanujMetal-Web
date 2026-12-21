// OurStrengths.jsx
import React, { useEffect, useRef, useState } from 'react';

const strengths = [
    {
        number: '01',
        heading: 'Diverse Product Portfolio',
        description:
            'An extensive range of metal products, including stainless steel, copper, brass, aluminium, pipes, fittings, sheets, plates, bars and industrial raw materials.',
    },
    {
        number: '02',
        heading: 'Multiple Stainless Steel Grades',
        description:
            'Product availability includes stainless steel grades SS 202, SS 304 and SS 410.',
    },
    {
        number: '03',
        heading: 'Ferrous & Non-Ferrous Metals',
        description:
            'Product offerings cover both ferrous and non-ferrous metal categories.',
    },
    {
        number: '04',
        heading: 'Wide Industrial Material Selection',
        description:
            'Multiple product forms, including pipes, pipe fittings, sheets, plates, circles, rings, round bars, hex bars, nuts, bolts and filler wires.',
    },
    {
        number: '05',
        heading: 'IMT Manesar Business Location',
        description:
            'Located at IMT Chowk, Manesar, Gurugram, Haryana, providing a business address within an established industrial area.',
    },
];

const OurStrengths = () => {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative py-16 md:py-24 bg-white overflow-hidden"
            aria-labelledby="strengths-heading"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Heading */}
                <div className="mb-10 md:mb-14">
                    <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#07509A] mb-3 border-l-4 border-[#07509A] pl-3">
                        WHY RANUJA METAL INDUSTRIES
                    </span>
                    <h2
                        id="strengths-heading"
                        className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-[#123B68]"
                    >
                        Our <span className="text-[#07509A]">Strengths</span>
                    </h2>
                    <p className="mt-4 text-xl md:text-2xl font-semibold text-[#123B68] max-w-3xl">
                        A Diverse Metal Range. A Focus on Industrial Supply.
                    </p>
                    <p className="mt-3 text-base md:text-lg text-gray-600 max-w-2xl leading-relaxed">
                        At Ranuja Metal Industries, our business is focused on supplying a
                        diverse range of ferrous and non-ferrous metal products for
                        different industrial material requirements.
                    </p>
                </div>

                {/* Asymmetric Layout: 45% image / 55% content */}
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
                    {/* LEFT VISUAL AREA (approx 45%) */}
                    <div className="lg:w-[45%] relative">
                        <div
                            className={`relative h-full min-h-[320px] md:min-h-[420px] lg:min-h-[600px] overflow-hidden rounded-sm shadow-sm transition-all duration-700 ease-out ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                                }`}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=1200&q=80"
                                alt="Industrial metal warehouse with organized stainless steel sheets and plates"
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                            {/* Overlapping blue info label */}
                            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-[#07509A] text-white px-4 py-2 md:px-5 md:py-3 shadow-md">
                                <span className="text-xs md:text-sm font-semibold tracking-wider uppercase">
                                    FERROUS &amp; NON-FERROUS METALS
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT CONTENT AREA (approx 55%) */}
                    <div className="lg:w-[55%] flex flex-col justify-between">
                        <div className="space-y-6 md:space-y-8">
                            {strengths.map((item, index) => {
                                // Subtle internal alignment variation
                                const alignment =
                                    index === 0
                                        ? 'pl-0'
                                        : index === 1
                                            ? 'pl-4 md:pl-8'
                                            : index === 2
                                                ? 'pl-0'
                                                : index === 3
                                                    ? 'pl-4 md:pl-8'
                                                    : 'pl-0';

                                return (
                                    <div
                                        key={item.number}
                                        className={`strength-item group border-b border-[#07509A]/20 pb-5 md:pb-6 transition-all duration-500 ease-out ${visible
                                                ? 'opacity-100 translate-y-0'
                                                : 'opacity-0 translate-y-6'
                                            } ${alignment}`}
                                        style={{
                                            transitionDelay: visible ? `${index * 100 + 150}ms` : '0ms',
                                        }}
                                    >
                                        <div className="flex items-start gap-4 md:gap-6">
                                            <span
                                                className="number-label text-4xl md:text-5xl font-extrabold leading-none text-[#07509A] shrink-0 transition-colors duration-200 group-hover:text-[#123B68]"
                                                style={{
                                                    opacity: visible ? 1 : 0,
                                                    transition: `opacity 0.5s ease ${visible ? `${index * 100 + 200}ms` : '0ms'
                                                        }`,
                                                }}
                                            >
                                                {item.number}
                                            </span>
                                            <div>
                                                <h3 className="strength-heading text-lg md:text-xl font-bold text-[#123B68] mb-1 transition-colors duration-200 group-hover:text-[#07509A]">
                                                    {item.heading}
                                                </h3>
                                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Wide horizontal statement near bottom */}
                        <div
                            className={`mt-8 md:mt-10 pt-6 border-t-2 border-[#07509A] transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                }`}
                            style={{ transitionDelay: visible ? '750ms' : '0ms' }}
                        >
                            <p className="text-base md:text-lg font-bold text-[#123B68] tracking-tight">
                                A Broad Selection of Metals for Diverse Industrial Requirements.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reduced motion support */}
            <style>{`
        @media (prefers-reduced-motion: reduce) {
          .strength-item,
          .number-label,
          .image-anchor {
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
        </section>
    );
};

export default OurStrengths;