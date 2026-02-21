import React from 'react'

export default function AboutOurApp() {
    return (
        <>
            <h1 className="text-2xl sm:text-3xl font-semibold text-center mx-auto px-4 py-10">About our apps</h1>
            <p className="text-sm sm:text-base text-slate-500 text-center mt-2 max-w-lg mx-auto px-4">
                A visual collection of our most recent works - each piece crafted with intention, emotion and style.
            </p>
            <div className="relative max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-10 md:pt-10 sm:pt-20 px-4 sm:px-0 pb-20">
                <div className="size-[200px] sm:size-[300px] md:size-[400px] -top-20 sm:-top-40 left-1/2 -translate-x-1/2 rounded-full absolute blur-[100px] sm:blur-[150px] md:blur-[300px] -z-10 bg-[#FBFFE1]"></div>
                
                {/* card1 */}
                <div className="py-6 sm:py-8 px-4 border-b sm:border-b-0 sm:border-r border-gray-200 sm:px-6">
                    <div className="size-10 p-2 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/flashEmoji.png" alt="" />
                    </div>
                    <div className="mt-4 space-y-2">
                        <h3 className="text-base sm:text-lg font-medium text-slate-600">24/7 customer support</h3>
                        <p className="text-sm text-slate-500">No matter the time zone, we’re here to help.</p>
                    </div>
                </div>
                 {/* card2 */}

                <div className="py-6 sm:py-8 px-4 border-b lg:border-b-0 lg:border-r border-gray-200 sm:px-6">
                    <div className="size-10 p-2 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/colorsEmoji.png" alt="" />
                    </div>
                    <div className="mt-4 space-y-2">
                        <h3 className="text-base sm:text-lg font-medium text-slate-600">Earn rewards</h3>
                        <p className="text-sm text-slate-500">Explore, earn, redeem, and repeat with our loyalty program.</p>
                    </div>
                </div>
                
                {/* card3 */}
                <div className="py-6 sm:py-8 px-4 sm:px-6">
                    <div className="size-10 p-2 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/puzzelEmoji.png" alt="" />
                    </div>
                    <div className="mt-4 space-y-2">
                        <h3 className="text-base sm:text-lg font-medium text-slate-600">Millions of reviews</h3>
                        <p className="text-sm text-slate-500">Plan and book with confidence using reviews from fellow travelers.</p>
                    </div>
                </div>
            </div>
        </>
    )
}