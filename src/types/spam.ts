export type ClassificationLabel = 'SPAM' | 'HAM';

export type ProviderMode = 'demo-local' | 'java-rmi-gateway';

export interface TokenContribution {
  token: string;
  count: number;
  logOdds: number; // positive => pushes toward SPAM, negative => pushes toward HAM
  spamProb: number;
  hamProb: number;
  impact: 'spam' | 'ham' | 'neutral';
}

export interface PipelineTrace {
  rawLength: number;
  normalizedText: string;
  allTokens: string[];
  extractedFeatures: string[];
  structuralSignals: string[];
  logPriorSpam: number;
  logPriorHam: number;
  logPosteriorSpam: number;
  logPosteriorHam: number;
  laplaceAlpha: number;
  vocabularySize: number;
}

export interface ClassificationResult {
  id: string;
  timestamp: string;
  message: string;
  label: ClassificationLabel;
  spamProbability: number; // 0..100
  hamProbability: number;  // 0..100
  confidence: number;      // 0..100
  latencyMs: number;
  nodeId: string;
  providerMode: ProviderMode;
  isDemo: true;
  suspiciousKeywords: string[];
  legitimateSignals: string[];
  tokenContributions: TokenContribution[];
  explanation: string[];
  trace: PipelineTrace;
}

export interface SpamClassifierProvider {
  readonly id: ProviderMode;
  readonly displayName: string;
  readonly isSimulated: boolean;
  classify(message: string): Promise<ClassificationResult>;
}

export interface AnalyticsMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  latencyMs: number;
  throughputRps: number;
}

export interface ArchitectureComparisonRow {
  metric: string;
  standalone: string;
  distributed: string;
  note: string;
}

export interface HistoryLogEntry {
  id: string;
  timestamp: string;
  snippet: string;
  label: ClassificationLabel;
  confidence: number;
  nodeId: string;
  latencyMs: number;
  isDemo: boolean;
}
