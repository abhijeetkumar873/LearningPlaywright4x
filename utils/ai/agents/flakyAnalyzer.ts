export type TestStatus = 'passed' | 'failed' | 'skipped' | 'timedOut';

export type BuildSummary = {
    runId: string;
    tests: Record<string, TestStatus>;
};

export type FlakyResult = {
    flaky: string[];
    summary?: string;
    counts: {
        flaky: number;
        failing: number;
        total: number;
    };
};

export async function analyzeFlaky(
    previous: BuildSummary,
    current: BuildSummary,
    _useAiSummary: boolean,
): Promise<FlakyResult> {
    const names = new Set([...Object.keys(previous.tests), ...Object.keys(current.tests)]);
    const flaky = [...names].filter(
        (name) => previous.tests[name] !== undefined
            && current.tests[name] !== undefined
            && previous.tests[name] !== current.tests[name],
    );
    const failing = Object.values(current.tests).filter(
        (status) => status === 'failed' || status === 'timedOut',
    ).length;

    return {
        flaky,
        counts: {
            flaky: flaky.length,
            failing,
            total: names.size,
        },
    };
}
