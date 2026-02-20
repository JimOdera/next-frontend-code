import type { ReactNode } from "react";

interface StepListItem {
    text: ReactNode;
}

interface StepListProps {
    items: StepListItem[];
    /** "blue" for business, "violet" for developer */
    variant?: "blue" | "violet";
}

/**
 * Numbered step list used inside Step*.tsx components.
 *
 * Usage:
 *   <StepList
 *     variant="blue"
 *     items={[
 *       { text: <>Go to <strong>Settings → API Keys</strong>.</> },
 *       { text: "Click Generate and copy the key." },
 *     ]}
 *   />
 */
export function StepList({ items, variant = "blue" }: StepListProps) {
    const colors = {
        blue:   "bg-blue-100 text-blue-700",
        violet: "bg-violet-100 text-violet-700",
    };

    return (
        <ol className="space-y-3">
            {items.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span
                        className={`flex-shrink-0 w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold mt-0.5 ${colors[variant]}`}
                    >
                        {i + 1}
                    </span>
                    <span className="leading-relaxed pt-0.5">{item.text}</span>
                </li>
            ))}
        </ol>
    );
}
