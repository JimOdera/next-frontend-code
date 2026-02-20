"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export interface CodeTab {
    id: string;
    label: string;
    code: string;
}

interface CodeBlockProps {
    /** Single snippet — no tabs rendered */
    code?: string;
    /** Multiple snippets — renders a tab bar */
    tabs?: CodeTab[];
    /** Max height before scrolling (Tailwind class, e.g. "max-h-64") */
    maxHeight?: string;
}

/**
 * Dark code block with optional tab bar and copy-to-clipboard button.
 *
 * Single snippet:
 *   <CodeBlock code={`curl -X POST ...`} />
 *
 * Tabbed:
 *   <CodeBlock
 *     tabs={[
 *       { id: "curl",   label: "cURL",    code: "curl ..." },
 *       { id: "node",   label: "Node.js", code: "import ..." },
 *     ]}
 *   />
 */
export function CodeBlock({ code, tabs, maxHeight = "max-h-72" }: CodeBlockProps) {
    const [activeTab, setActiveTab] = useState(tabs?.[0]?.id ?? "");
    const [copied, setCopied] = useState(false);

    const activeCode = tabs
        ? (tabs.find((t) => t.id === activeTab)?.code ?? "")
        : (code ?? "");

    const copy = () => {
        navigator.clipboard.writeText(activeCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
            {/* Header bar */}
            <div className="flex items-center justify-between bg-gray-900 px-3 pt-2">
                {/* Tabs (only when multiple snippets) */}
                {tabs ? (
                    <div className="flex gap-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-3 py-1.5 text-xs font-medium rounded-t transition
                                    ${activeTab === tab.id
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-400 hover:text-gray-200"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                ) : (
                    <span />
                )}

                {/* Copy button */}
                <button
                    onClick={copy}
                    className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-200 pb-2 transition"
                >
                    {copied
                        ? <><Check size={11} className="text-green-400" /> Copied</>
                        : <><Copy size={11} /> Copy</>
                    }
                </button>
            </div>

            {/* Code */}
            <pre className={`bg-gray-900 text-gray-100 text-xs p-4 overflow-x-auto overflow-y-auto leading-relaxed ${maxHeight}`}>
                <code>{activeCode}</code>
            </pre>
        </div>
    );
}
