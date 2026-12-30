const PROJECT_ID = process.env.EXPO_PUBLIC_CLARITY_PROJECT_ID?.trim();

type ClarityFunction = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: ClarityFunction;
  }
}

let initialized = false;

export function initClarity(): void {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  if (!PROJECT_ID) {
    if (__DEV__) {
      console.warn(
        '[Clarity] EXPO_PUBLIC_CLARITY_PROJECT_ID não definido. A telemetria não foi iniciada.'
      );
    }
    return;
  }

  if (window.clarity) {
    initialized = true;
    return;
  }

  const queue: ClarityFunction = function (...args: unknown[]) {
    queue.q = queue.q ?? [];
    queue.q.push(args);
  };
  window.clarity = queue;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(PROJECT_ID)}`;

  const firstScript = document.getElementsByTagName('script')[0];
  if (firstScript?.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }

  initialized = true;
}
