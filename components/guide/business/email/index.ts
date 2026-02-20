import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import type { Step } from "../../shared/types";

export const businessEmailSteps: Step[] = [
    { id: "1", label: "Send your first email",                completed: true,  component: Step1 },
    { id: "2", label: "Check email delivery reports",         completed: true,  component: Step2 },
    { id: "3", label: "Set up sender domain authentication",  completed: false, component: Step3 },
    { id: "4", label: "Get ready to start sending campaigns", completed: false, component: Step4 },
];