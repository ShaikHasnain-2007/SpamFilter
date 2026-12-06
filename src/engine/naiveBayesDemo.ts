import type {
  ClassificationResult,
  PipelineTrace,
  TokenContribution,
} from '../types/spam';

/**
 * Hasnain-NB v2.0 — Illustrative Multinomial Naive Bayes text classifier
 * authored by Shaik Hasnain for the Decentralized Spam Filter Engine.
 */
export const MODEL_METADATA = {
  modelName: 'Hasnain-NB v2.0',
  author: 'Shaik Hasnain',
  smoothing: 'Laplace Add-Alpha (configurable)',
  numericMode: 'Log-Space + Log-Sum-Exp',
};

const SPAM_TRAINING_SAMPLES: string[] = [
  'Congratulations you have won a free $1000 gift card claim now before offer expires',
  'URGENT verify your bank account immediately or your access will be suspended click link',
  'Limited time offer get 90% discount on luxury watches buy now fast delivery',
  'You are selected winner of $500000 lottery prize send your bank details to claim',
  'Claim your free crypto airdrop bitcoin bonus 200% guaranteed returns invest today',
  'Act now double your income working from home earn $5000 weekly no experience needed',
  'Final warning your password expired reset account credentials at http://verify-login.example',
  'Exclusive deal unlock VIP casino bonus free spins deposit now cash reward',
  'Your package delivery failed pay small customs fee online immediately to reschedule',
  'Pre-approved instant cash loan zero credit check apply today guaranteed approval',
  'Hot singles in your area click here free registration limited spots',
  'IRS tax refund pending submit your SSN and debit card information immediately',
  'Lose 20 pounds in 7 days miracle weight loss pill doctor approved order now',
  'Security alert unusual sign in detected confirm your identity immediately at bit.ly/alert',
  'Win brand new iPhone 16 Pro enter sweepstakes click link free prize',
  'Cheap pharmacy pills viagra cialis online without prescription fast shipping discount',
  'Wire transfer urgent invoice payment overdue click link to download remittance',
  'Make money fast automated trading bot 500% profit guaranteed sign up free',
];

const HAM_TRAINING_SAMPLES: string[] = [
  'Hi team please review the pull request for the Java RMI registry error handling module',
  'Meeting reminder our sprint planning starts at 10:30 AM in conference room B tomorrow',
  'Hey can you share the updated lecture notes for Distributed Systems before Friday',
  'Your monthly AWS billing statement for October is available in the management console',
  'Thanks for sending the quarterly project report I have added feedback on section three',
  'Let us grab lunch near the campus library after the compiler design lab session',
  'Hi Shaik Hasnain please check the latest Java RMI architecture diagram and benchmark updates',
  'Order confirmation your textbook shipment has been dispatched and arrives Thursday',
  'Code review feedback looks solid please add unit tests for the Naive Bayes tokenizer',
  'Reminder dentist appointment scheduled for Tuesday November 12 at 3:00 PM',
  'Can you push the latest commit to the SpamFilter repository so we can run integration tests',
  'Happy birthday hope you have a wonderful weekend celebrating with family and friends',
  'Quarterly engineering sync agenda performance metrics roadmap and deployment schedule',
  'Please find attached the receipt for your recent train ticket reservation',
  'Hey Hasnain I reviewed your Hasnain-NB v2.0 classifier module and updated the README',
  'Server maintenance window scheduled Sunday 02:00 UTC expected downtime 15 minutes',
  'Thanks for the clarification on Laplace smoothing that resolves the zero probability bug',
  'Let me know when you are free to rehearse the Advanced Java project presentation',
];

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'it', 'its', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she',
  'we', 'they', 'my', 'your', 'our', 'their', 'as', 'if', 'so', 'can', 'will',
  'have', 'has', 'had', 'do', 'does', 'did', 'not', 'no', 'yes', 'all', 'just',
  'more', 'up', 'out', 'about', 'into', 'over', 'after', 'before', 'than',
]);

export const DEMO_SAMPLE_MESSAGES = [
  {
    id: 'spam-phishing',
    label: 'Phishing Alert (Spam)',
    category: 'SPAM' as const,
    text: 'URGENT SECURITY ALERT: Your bank account has been suspended due to unusual activity! Verify your credentials immediately at http://secure-verify-portal.example to claim your $500 compensation bonus before 24 hours expire.',
  },
  {
    id: 'spam-promo',
    label: 'Prize & Crypto Offer (Spam)',
    category: 'SPAM' as const,
    text: 'CONGRATULATIONS!! You are our lucky winner of a FREE $2,500 gift card + 200% guaranteed bitcoin bonus! Click now to claim limited time cash reward with zero credit check.',
  },
  {
    id: 'ham-engineering',
    label: 'RMI Code Review (Ham)',
    category: 'HAM' as const,
    text: 'Hi team, please review the updated pull request in SpamFilter for the Java RMI classifier service. I added unit tests for Laplace smoothing and exception handling in the registry lookup. Let us discuss during tomorrow sprint planning at 10:30 AM.',
  },
  {
    id: 'ham-academic',
    label: 'Hasnain-NB Release Note (Ham)',
    category: 'HAM' as const,
    text: 'Hey Shaik Hasnain, I verified the Hasnain-NB v2.0 Naive Bayes tokenizer and pushed the updated architecture notes to the repository. Let me know when you are free to review the benchmark metrics before Friday.',
  },
];

interface TrainedModel {
  vocab: Set<string>;
  spamCounts: Map<string, number>;
  hamCounts: Map<string, number>;
  totalSpamTokens: number;
  totalHamTokens: number;
  logPriorSpam: number;
  logPriorHam: number;
}

export interface ClassificationOptions {
  alpha?: number;
  extraSpamSamples?: string[];
  extraHamSamples?: string[];
  simulatedLatencyMs?: number;
}

export function normalizeAndTokenize(raw: string): {
  normalizedText: string;
  allTokens: string[];
  extractedFeatures: string[];
  structuralSignals: string[];
} {
  const structuralSignals: string[] = [];

  if (/https?:\/\/\S+|www\.\S+|\bbit\.ly\/\S+/i.test(raw)) {
    structuralSignals.push('__signal_url__');
  }
  if (/[$€£¥]\s?\d+|\b\d+\s?(?:usd|dollars)\b/i.test(raw)) {
    structuralSignals.push('__signal_currency__');
  }
  if (/\b\d{2,3}%/.test(raw)) {
    structuralSignals.push('__signal_percentage__');
  }
  if (/!{2,}/.test(raw)) {
    structuralSignals.push('__signal_exclamation_burst__');
  }
  const uppercaseWords = raw.match(/\b[A-Z]{4,}\b/g);
  if (uppercaseWords && uppercaseWords.length >= 1) {
    structuralSignals.push('__signal_caps_urgency__');
  }

  const normalizedText = raw
    .toLowerCase()
    .replace(/https?:\/\/\S+|www\.\S+/g, ' url_link ')
    .replace(/[$€£¥]\s?\d[\d,.]*/g, ' cash_amount ')
    .replace(/[^a-z0-9_\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const allTokens = normalizedText ? normalizedText.split(' ').filter(Boolean) : [];

  const wordFeatures = allTokens.filter(
    (token) => token.length >= 2 && !STOP_WORDS.has(token) && !/^\d+$/.test(token)
  );

  const extractedFeatures = [...wordFeatures, ...structuralSignals];

  return {
    normalizedText,
    allTokens,
    extractedFeatures,
    structuralSignals,
  };
}

function buildTrainedDemoModel(
  extraSpamSamples: string[] = [],
  extraHamSamples: string[] = []
): TrainedModel {
  const vocab = new Set<string>();
  const spamCounts = new Map<string, number>();
  const hamCounts = new Map<string, number>();
  let totalSpamTokens = 0;
  let totalHamTokens = 0;

  const spamCorpus = [...SPAM_TRAINING_SAMPLES, ...extraSpamSamples];
  const hamCorpus = [...HAM_TRAINING_SAMPLES, ...extraHamSamples];

  for (const sample of spamCorpus) {
    const { extractedFeatures } = normalizeAndTokenize(sample);
    for (const token of extractedFeatures) {
      vocab.add(token);
      spamCounts.set(token, (spamCounts.get(token) ?? 0) + 1);
      totalSpamTokens += 1;
    }
  }

  for (const sample of hamCorpus) {
    const { extractedFeatures } = normalizeAndTokenize(sample);
    for (const token of extractedFeatures) {
      vocab.add(token);
      hamCounts.set(token, (hamCounts.get(token) ?? 0) + 1);
      totalHamTokens += 1;
    }
  }

  const totalDocs = spamCorpus.length + hamCorpus.length;
  const logPriorSpam = Math.log(spamCorpus.length / totalDocs);
  const logPriorHam = Math.log(hamCorpus.length / totalDocs);

  return {
    vocab,
    spamCounts,
    hamCounts,
    totalSpamTokens,
    totalHamTokens,
    logPriorSpam,
    logPriorHam,
  };
}

const BASE_DEMO_MODEL = buildTrainedDemoModel();

const DEMO_NODES = ['hasnain-rmi-01', 'hasnain-rmi-02', 'hasnain-rmi-03'];

const SIGNAL_HUMAN_LABELS: Record<string, string> = {
  __signal_url__: 'Embedded external URL detected',
  __signal_currency__: 'Monetary amount / currency symbol',
  __signal_percentage__: 'High-percentage promotional claim',
  __signal_exclamation_burst__: 'Repeated exclamation punctuation',
  __signal_caps_urgency__: 'Uppercase urgency phrasing',
};

export function runDemoNaiveBayesClassification(
  message: string,
  optionsOrLatency?: number | ClassificationOptions
): ClassificationResult {
  const opts: ClassificationOptions =
    typeof optionsOrLatency === 'number'
      ? { simulatedLatencyMs: optionsOrLatency }
      : optionsOrLatency ?? {};

  const alpha = Math.max(0.1, Math.min(5.0, opts.alpha ?? 1.0));
  const hasCustomCorpus =
    (opts.extraSpamSamples?.length ?? 0) > 0 ||
    (opts.extraHamSamples?.length ?? 0) > 0;

  const model = hasCustomCorpus
    ? buildTrainedDemoModel(opts.extraSpamSamples, opts.extraHamSamples)
    : BASE_DEMO_MODEL;

  const start = performance.now();
  const { normalizedText, allTokens, extractedFeatures, structuralSignals } =
    normalizeAndTokenize(message);

  const {
    vocab,
    spamCounts,
    hamCounts,
    totalSpamTokens,
    totalHamTokens,
    logPriorSpam,
    logPriorHam,
  } = model;

  const vocabSize = vocab.size;
  const spamDenom = totalSpamTokens + alpha * vocabSize;
  const hamDenom = totalHamTokens + alpha * vocabSize;

  let logPosteriorSpam = logPriorSpam;
  let logPosteriorHam = logPriorHam;

  const tokenFrequencies = new Map<string, number>();
  for (const feature of extractedFeatures) {
    tokenFrequencies.set(feature, (tokenFrequencies.get(feature) ?? 0) + 1);
  }

  const contributions: TokenContribution[] = [];

  for (const [token, count] of tokenFrequencies.entries()) {
    const spamProb = ((spamCounts.get(token) ?? 0) + alpha) / spamDenom;
    const hamProb = ((hamCounts.get(token) ?? 0) + alpha) / hamDenom;

    const logSpam = Math.log(spamProb);
    const logHam = Math.log(hamProb);

    logPosteriorSpam += count * logSpam;
    logPosteriorHam += count * logHam;

    const logOdds = (logSpam - logHam) * count;
    const impact: TokenContribution['impact'] =
      logOdds > 0.25 ? 'spam' : logOdds < -0.25 ? 'ham' : 'neutral';

    contributions.push({
      token,
      count,
      logOdds,
      spamProb,
      hamProb,
      impact,
    });
  }

  const maxLog = Math.max(logPosteriorSpam, logPosteriorHam);
  const expSpam = Math.exp(logPosteriorSpam - maxLog);
  const expHam = Math.exp(logPosteriorHam - maxLog);
  const sumExp = expSpam + expHam;

  const spamProbability = Number(((expSpam / sumExp) * 100).toFixed(2));
  const hamProbability = Number(((expHam / sumExp) * 100).toFixed(2));
  const label = spamProbability >= 50 ? 'SPAM' : 'HAM';
  const confidence = label === 'SPAM' ? spamProbability : hamProbability;

  contributions.sort((a, b) => Math.abs(b.logOdds) - Math.abs(a.logOdds));

  const suspiciousKeywords = contributions
    .filter((c) => c.impact === 'spam' && !c.token.startsWith('__signal_'))
    .map((c) => c.token);

  const legitimateSignals = contributions
    .filter((c) => c.impact === 'ham' && !c.token.startsWith('__signal_'))
    .map((c) => c.token);

  const explanation: string[] = [];

  if (label === 'SPAM') {
    if (suspiciousKeywords.length > 0) {
      explanation.push(
        `High spam log-likelihood triggered by keywords: ${suspiciousKeywords
          .slice(0, 6)
          .map((w) => `"${w}"`)
          .join(', ')}.`
      );
    }
    if (structuralSignals.length > 0) {
      explanation.push(
        `Structural risk indicators detected: ${structuralSignals
          .map((s) => SIGNAL_HUMAN_LABELS[s] ?? s)
          .join('; ')}.`
      );
    }
    if (explanation.length === 0) {
      explanation.push(
        'Aggregate log-posterior probability favors the SPAM class after Laplace smoothing.'
      );
    }
  } else {
    if (legitimateSignals.length > 0) {
      explanation.push(
        `Contextual vocabulary aligns with legitimate (HAM) communication: ${legitimateSignals
          .slice(0, 6)
          .map((w) => `"${w}"`)
          .join(', ')}.`
      );
    } else {
      explanation.push(
        'No strong promotional, phishing, or urgency indicators exceeded the spam log-odds threshold.'
      );
    }
    if (structuralSignals.length === 0) {
      explanation.push(
        'Zero high-risk structural heuristics (no suspicious links, currency lures, or urgency bursts).'
      );
    } else {
      explanation.push(
        'Minor structural tokens were outweighed by legitimate contextual word probabilities.'
      );
    }
  }

  explanation.push(
    `Hasnain-NB v2.0 Laplace smoothing (α = ${alpha.toFixed(1)}) scored ${extractedFeatures.length} features across a ${vocabSize}-token demo vocabulary without zero-probability collapse.`
  );

  const computeMs = Math.max(1, Math.round(performance.now() - start));
  const latencyMs = opts.simulatedLatencyMs ?? computeMs + 11;
  const nodeIndex = Math.abs(message.length + allTokens.length) % DEMO_NODES.length;

  const trace: PipelineTrace = {
    rawLength: message.length,
    normalizedText,
    allTokens,
    extractedFeatures,
    structuralSignals,
    logPriorSpam,
    logPriorHam,
    logPosteriorSpam,
    logPosteriorHam,
    laplaceAlpha: alpha,
    vocabularySize: vocabSize,
  };

  return {
    id: `cls-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
    message,
    label,
    spamProbability,
    hamProbability,
    confidence,
    latencyMs,
    nodeId: DEMO_NODES[nodeIndex],
    providerMode: 'demo-local',
    isDemo: true,
    suspiciousKeywords,
    legitimateSignals,
    tokenContributions: contributions,
    explanation,
    trace,
  };
}
