import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import Step5 from "./Step5";
import Step6 from "./Step6";
import type { Step } from "../../shared/types";

export const businessWhatsAppSteps: Step[] = [
    { id: "1", label: "Send your test message",                    completed: true,  component: Step1 },
    { id: "2", label: "Check message status log",                  completed: true,  component: Step2 },
    { id: "3", label: "Register your WhatsApp Sender",             completed: false, component: Step3 },
    { id: "4", label: "Create WhatsApp templates",                 completed: false, component: Step4 },
    { id: "5", label: "Understand messaging types and pricing",    completed: false, component: Step5 },
    { id: "6", label: "Set up broadcast campaigns",                completed: false, component: Step6 },
];