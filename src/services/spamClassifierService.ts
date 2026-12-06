import {
  runDemoNaiveBayesClassification,
  type ClassificationOptions,
} from '../engine/naiveBayesDemo';
import type {
  ClassificationResult,
  ProviderMode,
  SpamClassifierProvider,
} from '../types/spam';

/**
 * Local illustrative Multinomial Naive Bayes classifier running in the browser.
 * Clearly marked as simulated demo logic; does not communicate with a Java RMI server.
 */
export class LocalDemoNaiveBayesProvider implements SpamClassifierProvider {
  public readonly id: ProviderMode = 'demo-local';
  public readonly displayName = 'Hasnain-NB v2.0 (Browser Demo Mode)';
  public readonly isSimulated = true;

  public async classify(
    message: string,
    options?: ClassificationOptions
  ): Promise<ClassificationResult> {
    const simulatedNetworkJitterMs = 14 + (message.length % 9);
    await new Promise((resolve) => setTimeout(resolve, 140));
    return runDemoNaiveBayesClassification(message, {
      ...options,
      simulatedLatencyMs: simulatedNetworkJitterMs,
    });
  }
}

export interface JavaRmiGatewayConfig {
  endpointUrl: string;
  timeoutMs: number;
  fallbackToDemoOnOffline: boolean;
}

/**
 * API integration-ready service adapter for connecting to a future Java REST/gRPC
 * gateway that bridges HTTP requests to the Java RMI Registry (`SpamService.classify`).
 */
export class JavaRmiGatewayProvider implements SpamClassifierProvider {
  public readonly id: ProviderMode = 'java-rmi-gateway';
  public readonly displayName = 'Java RMI HTTP Bridge (Integration Stub)';
  public readonly isSimulated = false;

  private readonly config: JavaRmiGatewayConfig;
  private readonly demoFallback = new LocalDemoNaiveBayesProvider();

  constructor(config?: Partial<JavaRmiGatewayConfig>) {
    this.config = {
      endpointUrl: config?.endpointUrl ?? 'http://localhost:8080/api/v1/classify',
      timeoutMs: config?.timeoutMs ?? 4000,
      fallbackToDemoOnOffline: config?.fallbackToDemoOnOffline ?? false,
    };
  }

  public getEndpointUrl(): string {
    return this.config.endpointUrl;
  }

  public async classify(message: string): Promise<ClassificationResult> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.config.timeoutMs);

    try {
      const response = await fetch(this.config.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`RMI Gateway returned HTTP ${response.status}`);
      }

      const payload = (await response.json()) as Partial<ClassificationResult>;
      if (!payload.label) {
        throw new Error('Invalid response schema from RMI Gateway');
      }

      return {
        ...runDemoNaiveBayesClassification(message),
        ...payload,
        providerMode: 'java-rmi-gateway',
      };
    } catch (err) {
      if (this.config.fallbackToDemoOnOffline) {
        return this.demoFallback.classify(message);
      }
      const reason =
        err instanceof Error ? err.message : 'Unable to reach Java RMI Gateway';
      throw new Error(
        `Java RMI Gateway offline (${this.config.endpointUrl}): ${reason}. Switch back to Hasnain-NB Demo Mode or start your Java bridge service.`
      );
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

export const spamClassifierService = {
  demo: new LocalDemoNaiveBayesProvider(),
  rmiGateway: new JavaRmiGatewayProvider(),
};
