export interface Step {
    id: string;
    label: string;
    completed: boolean;
    component: React.ComponentType;
}

export interface Channel {
    id: string;
    name: string;
    icon: React.FC;
    steps: Step[];
}

export type UserType = "Business user" | "Developer";
