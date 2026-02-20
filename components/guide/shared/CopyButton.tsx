"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CopyButtonProps {
    text: string;
    /** Optional label override (default "Copy") */
    label?: string;
}

/**
 * Copy-to-clipboard button. Typically used as the `action` prop on SectionLabel.
 *
 * Usage:
 *   <SectionLabel action={<CopyButton text={snippet} />}>
 *     .env template
 *   </SectionLabel>
 */
export function CopyButton({ text, label = "Copy" }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const copy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={copy}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded px-2 py-1 transition"
        >
            {copied
                ? <><Check size={11} className="text-green-500" /> Copied</>
                : <><Copy size={11} /> {label}</>
            }
        </button>
    );
}
