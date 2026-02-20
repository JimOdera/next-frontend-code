import React from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

const MessageVolumeTrend = () => {
    // Line Chart (SMS Success vs. Failure)
    const lineLabels = ["Active", "Scheduled", "Completed"];
    // Updated colors: Active remains blue, Scheduled is now orange, and Completed is green.
    const lineColors = ["#1976D2", "#FFA500", "#388E3C"];

    const lineOptions: ApexOptions = {
        chart: {
            type: "line",
            toolbar: { show: false },
            parentHeightOffset: 0, // Removes extra offset that may push labels out
        },
        stroke: { curve: "smooth", width: 1 },
        xaxis: {
            categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
            labels: {
                style: { colors: "#666", fontSize: "12px" },
                offsetX: 0, // Ensure labels are aligned within the container
                offsetY: 0
            }
        },
        yaxis: {
            labels: { style: { colors: "#666", fontSize: "12px" } }
        },
        grid: {
            borderColor: "#E0E0E0",
            padding: { bottom: 10 } // Adjust grid padding if needed
        },
        colors: lineColors,
        legend: { show: false } // Hide the default legend to avoid duplicate entries
    };

    const lineSeries = [
        { name: "Active", data: [1000, 1200, 1500, 1100, 1300] },
        { name: "Scheduled", data: [800, 1000, 1300, 900, 1100] },
        { name: "Completed", data: [1200, 1800, 1500, 1000, 1430] },
    ];

    // Pie Chart (Top Sender IDs)
    const pieLabels = ["Sender A", "Sender B", "Sender C", "Sender D"];
    const pieColors = ["#4A148C", "#8E24AA", "#BA68C8", "#E1BEE7"];

    const pieOptions: ApexOptions = {
        labels: pieLabels,
        legend: { show: false }, // Hide default legend
        colors: pieColors,
        dataLabels: { style: { fontSize: "14px", colors: ["#fff"] } },
    };

    const pieSeries = [4000, 3000, 2500, 1500];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Line Chart (3 cols on large screens) */}
            <div className="lg:col-span-3 bg-white p-2 md:p-6 rounded-lg">
                <p className="text-lg text-gray-800 border-b border-gray-200 pb-2 mb-4">
                    SMS Delivery Status
                </p>
                <Chart options={lineOptions} series={lineSeries} type="line" height={350} />
                {/* Custom Legend for Line Chart */}
                <div className="mt-4 flex items-center justify-center gap-1">
                    {lineLabels.map((label, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: lineColors[index] }}
                            ></span>
                            <span className="text-sm text-gray-700">{label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Pie Chart (1 col on large screens) */}
            <div className="bg-white p-2 md:p-6 rounded-lg">
                <p className="text-lg text-gray-800">Top Sender IDs</p>
                <p className="text-sm text-gray-500 mb-4">Monthly sender distribution</p>
                <Chart options={pieOptions} series={pieSeries} type="donut" height={300} />
                {/* Custom Legend for Pie Chart */}
                <div className="mt-4 flex flex-col items-start gap-1">
                    {pieLabels.map((label, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: pieColors[index] }}
                            ></span>
                            <span className="text-sm text-gray-700">{label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MessageVolumeTrend;


