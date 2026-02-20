import type { ReactNode } from "react";

interface SectionLabelProps {
    children: ReactNode;
    /** Trailing action, e.g. a copy button */
    action?: ReactNode;
}

/**
 * Small uppercase label used above code blocks, tables, and reference panels.
 *
 * Usage:
 *   <SectionLabel>Expected response</SectionLabel>
 *
 *   <SectionLabel action={<CopyButton ... />}>
 *     .env template
 *   </SectionLabel>
 */
export function SectionLabel({ children, action }: SectionLabelProps) {
    return (
        <div className="flex items-center justify-between mb-1.5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                {children}
            </p>
            {action && <div>{action}</div>}
        </div>
    );
}
