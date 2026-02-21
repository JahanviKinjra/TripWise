import React, { useState } from 'react'

export default function Faq() {
    const [openIndex, setOpenIndex] = useState(-1);

    const faqs = [
        {
            question: "What are web tools and why do they matter?",
            answer: "Web tools help streamline workflows, automate tasks and improve productivity."
        },
        {
            question: "Who can benefit from using web tools?",
            answer: "Web tools benefit businesses of all sizes, freelancers, developers, and designers."
        },
        {
            question: "Do web tools require technical knowledge?",
            answer: "Most modern web tools are designed to be user-friendly."
        },
        {
            question: "Can web tools integrate with existing platforms?",
            answer: "Yes, most web tools offer integrations with popular platforms."
        },
        {
            question: "How do I choose the right tool for business?",
            answer: "Consider your specific needs, budget, and scalability requirements."
        }
    ]

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    }

    return (
        <div 
            className="relative min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('https://thumbs.dreamstime.com/z/aerial-view-road-forest-highway-throu-forest-view-drone-natural-landscape-summer-time-air-travel-148337384.jpg?ct=jpeg')" }}
        >
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-3xl mx-auto py-12 px-4">
                <div className="text-center mb-12">
                    <p className="text-sm font-medium tracking-wider text-white mb-2">FAQ'S</p>
                    <h1 className="text-3xl font-medium text-white">Everything you need to know</h1>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index}>
                            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg overflow-hidden">
                                <button 
                                    onClick={() => toggleFAQ(index)} 
                                    className="w-full flex items-center justify-between p-4 text-left hover:bg-white/10 transition-colors"
                                >
                                    <span className="text-sm text-white pr-4">{faq.question}</span>
                                    <span className="shrink-0 text-white">
                                        {openIndex === index ? (
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="m8.348 8.348 6.874 6.874m.001-6.874-6.875 6.874" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        ) : (
                                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                                                <path d="M3.472 8.332h9.722M8.333 3.473v9.722" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        )}
                                    </span>
                                </button>
                            </div>

                            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                <div className="px-5 py-4">
                                    <p className="text-sm text-gray-200 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}