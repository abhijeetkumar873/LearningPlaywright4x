export type RcaVerdict = {
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    priority: 'P0' | 'P1' | 'P2' | 'P3';
    rootCause: string;
    fixes: string[];
};

type FailureInput = {
    title: string;
    file: string;
    error: string;
    stack?: string;
};

export async function analyzeFailure(input: FailureInput): Promise<RcaVerdict> {
    const details = `${input.error}\n${input.stack ?? ''}`;

    if (/timeout|timed out/i.test(details)) {
        return {
            severity: 'Medium',
            priority: 'P1',
            rootCause: `The test "${input.title}" exceeded a timeout in ${input.file}.`,
            fixes: [
                'Check whether the page or target element is responding as expected.',
                'Wait for a specific page state instead of adding a fixed delay.',
            ],
        };
    }

    if (/locator|strict mode|not found|resolved to/i.test(details)) {
        return {
            severity: 'Medium',
            priority: 'P1',
            rootCause: `A locator or element assertion failed in ${input.file}.`,
            fixes: [
                'Verify the locator against the current page structure.',
                'Prefer an accessible role and name when one is available.',
            ],
        };
    }

    return {
        severity: 'Low',
        priority: 'P2',
        rootCause: `The test "${input.title}" failed. Review the error and stack trace for details.`,
        fixes: ['Reproduce the failure and inspect the failing assertion or browser action.'],
    };
}
