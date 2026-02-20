import React from "react";

interface SummaryCardProps {
    title: string;
    value: string | number;
    percentageChange: number;
    previousValue: number;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, percentageChange, previousValue }) => {
    return (
        <div className="w-full bg-white shadow-sm border-none rounded-lg px-3 py-5 md:px-4 md:py-8">
            <div className="text-gray-500 text-xs md:text-sm font-medium text-center">
                {title}
            </div>
            <div className="text-center mt-1 md:mt-0">
                <div className="text-2xl md:text-3xl font-bold">{value.toLocaleString()}</div>
                <div className="flex justify-center items-center text-xs md:text-sm text-gray-600 mt-1.5 md:mt-2 flex-wrap gap-x-1">
                    <div className="flex items-center gap-1">
                        <span className="text-black font-medium">{percentageChange}%</span>
                        <span>change</span>
                    </div>
                    <span className="mx-1">|</span>
                    <div className="flex items-center gap-1">
                        <span className="font-medium">{previousValue.toLocaleString()}</span>
                        <span>prev 30d</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SummaryCard;