export type HealReport = {
    failedSelector: string;
    intent: string;
    verified: Array<{
        selector: string;
        strategy: string;
        matchCount: number;
        visible: boolean;
        reasoning: string;
    }>;
    rejected: Array<{
        selector: string;
        reason: string;
    }>;
    unavailableReason?: string;
};
