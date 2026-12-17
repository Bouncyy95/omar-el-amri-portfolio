import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'copied' | 'failed';

/** Copies text and reports the real outcome, per key, for two seconds. */
export function useCopyFeedback() {
  const [result, setResult] = useState<{ key: string; status: CopyStatus } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(async (key: string, text: string) => {
    let status: CopyStatus = 'copied';
    try {
      // navigator.clipboard is undefined on plain http, which also lands in the catch
      await navigator.clipboard.writeText(text);
    } catch {
      status = 'failed';
    }
    setResult({ key, status });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setResult(null), 2000);
  }, []);

  const statusOf = (key: string): CopyStatus => (result?.key === key ? result.status : 'idle');

  return { copy, statusOf };
}
