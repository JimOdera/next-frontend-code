import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import type { Step } from "../../shared/types";

export const businessVoiceSteps: Step[] = [
    { id: "1", label: "Send your first message",              completed: true,  component: Step1 },
    { id: "2", label: "Check message status log",             completed: true,  component: Step2 },
    { id: "3", label: "Set up for your country",              completed: false, component: Step3 },
    { id: "4", label: "Get ready to start sending live traffic", completed: false, component: Step4 },
];
