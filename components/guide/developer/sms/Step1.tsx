"use client";

import { useState } from "react";
import { Copy, Check, ShieldAlert } from "lucide-react";

const ENV_SNIPPET = `# .env
INFOBIP_API_KEY=your_api_key_here
INFOBIP_BASE_URL=https://{base_url}.api.infobip.com`;

export default function Step1() {
    const [copied, setCopied] = useState(false);

    const copy = () => {
        navigator.clipboard.writeText(ENV_SNIPPET);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Every API request to Infobip must include your API key in the{" "}
                <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">Authorization</code> header.
                Generate one now and store it securely.
            </p>

            {/* Steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>In the portal, go to <strong>Settings → API Keys</strong>.</> },
                    { step: 2, text: <>Click <strong>Generate API key</strong>, give it a descriptive name (e.g. <em>sms-production</em>), and click <strong>Generate</strong>.</> },
                    { step: 3, text: <>Copy the key immediately — it's only shown once.</> },
                    { step: 4, text: <>Note your <strong>Base URL</strong> on the same page — it's unique to your account.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-100 text-violet-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* .env snippet */}
            <div>
                <div className="flex items-center justify-between mb-1.5">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">.env template</p>
                    <button
                        onClick={copy}
                        className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded px-2 py-1 transition"
                    >
                        {copied ? <><Check size={11} className="text-green-500" /> Copied</> : <><Copy size={11} /> Copy</>}
                    </button>
                </div>
                <pre className="bg-gray-900 text-green-400 text-xs rounded-lg p-4 overflow-x-auto leading-relaxed">
                    {ENV_SNIPPET}
                </pre>
            </div>

            {/* Security warning */}
            <div className="flex gap-3 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                <ShieldAlert size={16} className="text-red-500 shrink-0 mt-0.5" />
                <div className="text-sm text-red-800 space-y-1">
                    <p className="font-semibold">Never expose your API key</p>
                    <ul className="text-xs space-y-0.5 text-red-700 list-disc list-inside">
                        <li>Don't commit it to version control — add <code className="bg-red-100 px-1 rounded">.env</code> to <code className="bg-red-100 px-1 rounded">.gitignore</code></li>
                        <li>Don't hardcode it in client-side code</li>
                        <li>Rotate immediately if you suspect it's compromised</li>
                    </ul>
                </div>
            </div>

            {/* Auth header format */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Authorization header format</p>
                <div className="bg-gray-900 text-gray-100 text-xs rounded-lg p-4 font-mono leading-relaxed">
                    <span className="text-gray-400">Authorization: </span>
                    <span className="text-yellow-300">App </span>
                    <span className="text-blue-300">{"<YOUR_API_KEY>"}</span>
                </div>
            </div>
        </div>
    );
}
