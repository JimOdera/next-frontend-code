import type { ReactNode } from "react";
import { Info, AlertTriangle, Lightbulb, ShieldAlert } from "lucide-react";

type BannerVariant = "info" | "tip" | "warning" | "danger";

interface InfoBannerProps {
    variant?: BannerVariant;
    children: ReactNode;
}

const CONFIG: Record<BannerVariant, {
    wrapper: string;
    icon: ReactNode;
}> = {
    info: {
        wrapper: "bg-blue-50 border-blue-100 text-blue-800",
        icon: <Info size={15} className="text-blue-500 shrink-0 mt-0.5" />,
    },
    tip: {
        wrapper: "bg-amber-50 border-amber-200 text-amber-800",
        icon: <Lightbulb size={15} className="text-amber-500 shrink-0 mt-0.5" />,
    },
    warning: {
        wrapper: "bg-orange-50 border-orange-200 text-orange-800",
        icon: <AlertTriangle size={15} className="text-orange-500 shrink-0 mt-0.5" />,
    },
    danger: {
        wrapper: "bg-red-50 border-red-200 text-red-800",
        icon: <ShieldAlert size={15} className="text-red-500 shrink-0 mt-0.5" />,
    },
};

/**
 * Coloured banner for tips, warnings, or info callouts inside steps.
 *
 * Usage:
 *   <InfoBanner variant="tip">
 *     Use your own number for the first test.
 *   </InfoBanner>
 *
 *   <InfoBanner variant="danger">
 *     <strong>Never expose your API key</strong> in client-side code.
 *   </InfoBanner>
 */
export function InfoBanner({ variant = "info", children }: InfoBannerProps) {
    const { wrapper, icon } = CONFIG[variant];
    return (
        <div className={`flex gap-3 border rounded-lg px-4 py-3 text-sm leading-relaxed ${wrapper}`}>
            {icon}
            <div>{children}</div>
        </div>
    );
}
