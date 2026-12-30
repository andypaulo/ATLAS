import * as Clarity from '@microsoft/react-native-clarity';

const PROJECT_ID = process.env.EXPO_PUBLIC_CLARITY_PROJECT_ID?.trim();

let initialized = false;

export function initClarity(): void {
  if (initialized) {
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

  try {
    Clarity.initialize(PROJECT_ID, {
      logLevel: __DEV__ ? Clarity.LogLevel.Verbose : Clarity.LogLevel.None,
    });
    initialized = true;
  } catch (error) {
    if (__DEV__) {
      console.warn('[Clarity] Falha ao inicializar o SDK nativo:', error);
    }
  }
}
