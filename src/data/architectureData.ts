import type {
  AnalyticsMetrics,
  ArchitectureComparisonRow,
  HistoryLogEntry,
} from '../types/spam';

export interface ArchitectureNodeSpec {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  technicalDetails: string[];
  javaArtifact: string;
  accent: 'blue' | 'cyan' | 'violet' | 'emerald';
}

export const ARCHITECTURE_FLOW_NODES: ArchitectureNodeSpec[] = [
  {
    id: 'client',
    step: '01',
    title: 'Client Application',
    subtitle: 'Message Producer & Stub Caller',
    badge: 'Caller JVM',
    description:
      'Captures incoming emails or text payloads, validates input bounds, and initiates a remote classification request through a local RMI stub.',
    technicalDetails: [
      'Resolves the remote reference via LocateRegistry.getRegistry(host, 1099)',
      'Invokes spamService.classify(message) as if calling a local Java method',
      'Handles RemoteException and NotBoundException gracefully with retries or fallback',
    ],
    javaArtifact: 'SpamClient.java',
    accent: 'blue',
  },
  {
    id: 'registry',
    step: '02',
    title: 'Java RMI Registry',
    subtitle: 'Service Directory (Port 1099)',
    badge: 'Naming Lookup',
    description:
      'Acts as the bootstrap directory mapping logical service names ("SpamService") to live remote classifier stubs across the network.',
    technicalDetails: [
      'Binds named classifier server instances using Registry.rebind("SpamService", stub)',
      'Returns serialized remote stubs to authorized client applications on lookup',
      'Decouples client code from hardcoded server IP addresses or socket plumbing',
    ],
    javaArtifact: 'LocateRegistry (1099)',
    accent: 'cyan',
  },
  {
    id: 'remote-services',
    step: '03',
    title: 'Remote Classifier Services',
    subtitle: 'Modular SpamService Instances',
    badge: 'Remote Interface',
    description:
      'Independent worker JVMs implementing the shared java.rmi.Remote interface (SpamService) to evaluate incoming message payloads concurrently.',
    technicalDetails: [
      'Exposes String classify(String message) throws RemoteException',
      'Multiple stateless worker nodes register under partitioned or load-balanced names',
      'Java RMI marshals string arguments and return values over JRMP/TCP streams',
    ],
    javaArtifact: 'SpamService.java & SpamClassifierServer.java',
    accent: 'violet',
  },
  {
    id: 'naive-bayes',
    step: '04',
    title: 'Naive Bayes Classification',
    subtitle: 'Hasnain-NB Probabilistic Scoring',
    badge: 'ML Inference',
    description:
      'Normalizes text, extracts token frequencies, and computes log-posterior probabilities for SPAM vs HAM using Laplace-smoothed likelihoods.',
    technicalDetails: [
      'Requires model parameters / training dataset loaded on server startup or synced separately',
      'Uses log-space summation to eliminate floating-point underflow on long messages',
      'Applies add-one Laplace smoothing (α = 1) to prevent unseen-word zero probabilities',
    ],
    javaArtifact: 'NaiveBayesModel.java',
    accent: 'cyan',
  },
  {
    id: 'aggregation',
    step: '05',
    title: 'Result Aggregation',
    subtitle: 'Consensus & Confidence Synthesis',
    badge: 'Decision Layer',
    description:
      'Collects predictions from one or multiple remote classifier nodes, reconciles scores (majority vote or probability averaging), and attaches diagnostics.',
    technicalDetails: [
      'Supports single-node direct response or multi-node quorum aggregation',
      'Records response latency, node identifier, and top contributing token signals',
      'Maintains predictable output contract even if a secondary worker node times out',
    ],
    javaArtifact: 'ClassificationAggregator',
    accent: 'blue',
  },
  {
    id: 'output',
    step: '06',
    title: 'SPAM / HAM Output',
    subtitle: 'Actionable Security Verdict',
    badge: 'Final Verdict',
    description:
      'Delivers the final binary classification label (SPAM or HAM), posterior confidence, and feature rationale back to the client policy engine.',
    technicalDetails: [
      'Quarantines or flags messages exceeding the spam decision threshold',
      'Allows legitimate HAM messages through with transparent audit logging',
      'Structured payload ready for SIEM, mail gateway, or dashboard telemetry',
    ],
    javaArtifact: 'ClassificationResult',
    accent: 'emerald',
  },
];

export interface PipelineStageSpec {
  id: string;
  index: number;
  title: string;
  shortTitle: string;
  summary: string;
  inputSample: string;
  outputSample: string;
  technicalNote: string;
}

export const PIPELINE_STAGES: PipelineStageSpec[] = [
  {
    id: 'input',
    index: 1,
    title: 'Message Input',
    shortTitle: 'Message Input',
    summary: 'Raw email subject, body, or SMS payload enters the client boundary.',
    inputSample: '"URGENT!! Claim $1000 FREE prize at http://promo.example!"',
    outputSample: 'Validated UTF-8 String (len <= 32 KB)',
    technicalNote:
      'Enforces payload size bounds and character encoding checks before marshaling over RMI.',
  },
  {
    id: 'preprocessing',
    index: 2,
    title: 'Text Preprocessing',
    shortTitle: 'Preprocessing',
    summary: 'Lowercasing, URL/currency canonicalization, and noise stripping.',
    inputSample: '"URGENT!! Claim $1000 FREE prize at http://promo.example!"',
    outputSample: '"urgent claim cash_amount free prize at url_link"',
    technicalNote:
      'Preserves high-value structural markers (URLs, currency lures, urgency caps) before punctuation removal.',
  },
  {
    id: 'tokenization',
    index: 3,
    title: 'Tokenization',
    shortTitle: 'Tokenization',
    summary: 'Splits normalized text into discrete lexical tokens and structural flags.',
    inputSample: '"urgent claim cash_amount free prize at url_link"',
    outputSample: '["urgent", "claim", "cash_amount", "free", "prize", "at", "url_link"]',
    technicalNote:
      'Whitespace and boundary splitting converts unstructured prose into an iterable token sequence.',
  },
  {
    id: 'features',
    index: 4,
    title: 'Feature Extraction',
    shortTitle: 'Features',
    summary: 'Filters stop-words and builds a bag-of-words frequency vector.',
    inputSample: '["urgent", "claim", "cash_amount", "free", "prize", "at", "url_link"]',
    outputSample: '{ urgent: 1, claim: 1, cash_amount: 1, free: 1, prize: 1, url_link: 1 }',
    technicalNote:
      'Removes low-information stop words ("at", "the", "is") so discriminative vocabulary dominates.',
  },
  {
    id: 'naive-bayes',
    index: 5,
    title: 'Naive Bayes Probability',
    shortTitle: 'Naive Bayes',
    summary: 'Evaluates log-posterior scores for SPAM and HAM using Laplace smoothing.',
    inputSample: 'Feature Vector + Prior P(SPAM), P(HAM)',
    outputSample: 'log P(SPAM|x) = -18.42 vs log P(HAM|x) = -31.07',
    technicalNote:
      'Summing logarithms prevents numerical underflow; Laplace smoothing guarantees non-zero likelihoods for unseen words.',
  },
  {
    id: 'remote-call',
    index: 6,
    title: 'Remote Classification',
    shortTitle: 'Remote Call',
    summary: 'Java RMI dispatches classification across modular SpamService nodes.',
    inputSample: 'SpamService stub = (SpamService) registry.lookup("SpamService")',
    outputSample: 'hasnain-rmi-02 Verdict: SPAM (marshaled over JRMP)',
    technicalNote:
      'Java RMI handles stub serialization and remote invocation; model distribution across nodes is managed independently.',
  },
  {
    id: 'aggregation',
    index: 7,
    title: 'Result Aggregation',
    shortTitle: 'Aggregation',
    summary: 'Combines node responses into normalized confidence percentages.',
    inputSample: 'Log-posteriors from distributed classifier node(s)',
    outputSample: 'SPAM: 99.99% | HAM: 0.01% (log-sum-exp normalized)',
    technicalNote:
      'Applies numerically stable log-sum-exp normalization and optional multi-node quorum voting.',
  },
  {
    id: 'decision',
    index: 8,
    title: 'Final Decision',
    shortTitle: 'Final Decision',
    summary: 'Outputs actionable SPAM/HAM verdict with human-readable evidence.',
    inputSample: 'Normalized probabilities + Top feature log-odds',
    outputSample: 'Verdict: SPAM — Highlighted keywords & audit trail',
    technicalNote:
      'Returns the classification string and feature explanation to the caller for quarantine or delivery.',
  },
];

export const DEFAULT_DEMO_METRICS: AnalyticsMetrics = {
  accuracy: 96.4,
  precision: 95.8,
  recall: 94.9,
  f1Score: 95.3,
  latencyMs: 18.4,
  throughputRps: 420,
};

export const DEMO_BENCHMARK_SERIES = [
  { batch: 'Batch 1', accuracy: 94.2, precision: 93.8, recall: 92.6, standaloneLatency: 11.2, distributedLatency: 17.5 },
  { batch: 'Batch 2', accuracy: 95.1, precision: 94.6, recall: 93.9, standaloneLatency: 12.8, distributedLatency: 18.1 },
  { batch: 'Batch 3', accuracy: 95.8, precision: 95.2, recall: 94.4, standaloneLatency: 15.4, distributedLatency: 18.0 },
  { batch: 'Batch 4', accuracy: 96.1, precision: 95.5, recall: 94.7, standaloneLatency: 19.6, distributedLatency: 18.6 },
  { batch: 'Batch 5', accuracy: 96.4, precision: 95.8, recall: 94.9, standaloneLatency: 26.5, distributedLatency: 18.4 },
];

export const DEMO_SCALING_COMPARISON = [
  { concurrency: '10 req/s', standaloneRps: 10, distributedRps: 10 },
  { concurrency: '100 req/s', standaloneRps: 98, distributedRps: 100 },
  { concurrency: '250 req/s', standaloneRps: 195, distributedRps: 248 },
  { concurrency: '500 req/s', standaloneRps: 210, distributedRps: 420 },
  { concurrency: '750 req/s', standaloneRps: 205, distributedRps: 590 },
];

export const ARCHITECTURE_COMPARISON_ROWS: ArchitectureComparisonRow[] = [
  {
    metric: 'Single-Request Latency',
    standalone: 'Lower (~4–10 ms in-process)',
    distributed: 'Slightly higher (~15–22 ms due to RMI serialization)',
    note: 'RMI adds JRMP socket & marshaling overhead per call.',
  },
  {
    metric: 'Concurrent Throughput',
    standalone: 'Bounded by single JVM CPU & heap',
    distributed: 'Scales horizontally across remote classifier nodes',
    note: 'Ideal when multiple clients submit bursts concurrently.',
  },
  {
    metric: 'Fault Isolation',
    standalone: 'Single point of failure in caller JVM',
    distributed: 'Isolated worker JVMs; clients can fail over',
    note: 'Requires explicit RemoteException handling and timeouts.',
  },
  {
    metric: 'Deployment & Maintenance',
    standalone: 'Simple single JAR packaging',
    distributed: 'Requires RMI Registry, model sync, & network security',
    note: 'Model training/updates must be distributed separately.',
  },
];

export const INITIAL_DEMO_HISTORY: HistoryLogEntry[] = [
  {
    id: 'seed-1',
    timestamp: '17:04:10',
    snippet: 'URGENT: Verify your corporate SSO token before expiration...',
    label: 'SPAM',
    confidence: 98.7,
    nodeId: 'hasnain-rmi-01',
    latencyMs: 17,
    isDemo: true,
  },
  {
    id: 'seed-2',
    timestamp: '17:06:42',
    snippet: 'Hi Shaik Hasnain, sprint retrospective notes are uploaded...',
    label: 'HAM',
    confidence: 96.2,
    nodeId: 'hasnain-rmi-02',
    latencyMs: 15,
    isDemo: true,
  },
  {
    id: 'seed-3',
    timestamp: '17:08:05',
    snippet: 'Claim your guaranteed 300% crypto bonus airdrop today...',
    label: 'SPAM',
    confidence: 99.4,
    nodeId: 'hasnain-rmi-03',
    latencyMs: 19,
    isDemo: true,
  },
  {
    id: 'seed-4',
    timestamp: '17:09:19',
    snippet: 'Invoice #4821 receipt for cloud compute usage in November...',
    label: 'HAM',
    confidence: 94.8,
    nodeId: 'hasnain-rmi-01',
    latencyMs: 16,
    isDemo: true,
  },
];

export interface FailureModeItem {
  title: string;
  category: string;
  risk: string;
  mitigation: string;
  mitigationTag: string;
}

export const FAILURE_MODES: FailureModeItem[] = [
  {
    title: 'Dataset Quality & Class Imbalance',
    category: 'Data Integrity',
    risk: 'Biased, noisy, or stale training corpora cause high false-positive rates on legitimate transactional emails or missed spam.',
    mitigation: 'Curate balanced, representative training data with stratified validation splits and regular vocabulary audits.',
    mitigationTag: 'Representative Training Data',
  },
  {
    title: 'Changing Spam Patterns (Concept Drift)',
    category: 'Model Decay',
    risk: 'Adversaries continuously rotate obfuscated spellings, novel phishing lures, and link shorteners not seen during training.',
    mitigation: 'Track precision, recall, and false-positive drift over time, triggering scheduled model retraining pipelines.',
    mitigationTag: 'Metric Monitoring',
  },
  {
    title: 'Network Dependency & Partial Failures',
    category: 'Distributed Systems',
    risk: 'RMI calls cross network boundaries—packet loss, registry restarts, or hung classifier nodes can block client threads.',
    mitigation: 'Enforce strict RMI socket timeouts, catch RemoteException cleanly, and implement retry/fallback policies.',
    mitigationTag: 'Remote Failure Handling',
  },
  {
    title: 'RMI Security & Access Controls',
    category: 'Cybersecurity',
    risk: 'Exposed RMI registries or unvalidated Java object deserialization can allow unauthorized callers or gadget attacks.',
    mitigation: 'Use SSL/TLS RMI socket factories, deserialization allowlists (JEP 290), and strict network ACLs.',
    mitigationTag: 'Secure Network Communication',
  },
  {
    title: 'Model Coordination Across Nodes',
    category: 'Consistency',
    risk: 'Java RMI routes method calls but does not sync ML state—nodes can drift onto different vocabulary versions.',
    mitigation: 'Version model artifacts centrally (checksummed bundles) and enforce input length/character validation before inference.',
    mitigationTag: 'Input Validation & Model Versioning',
  },
  {
    title: 'Serialization & Resource Overhead',
    category: 'Performance',
    risk: 'Large email payloads or unbounded token maps inflate JVM heap pressure and JRMP serialization latency under load.',
    mitigation: 'Bound input payload sizes, cap vocabulary pruning thresholds, and pool remote stubs cleanly.',
    mitigationTag: 'Input Validation & Resource Bounds',
  },
];

export interface JavaCodeTab {
  id: string;
  filename: string;
  title: string;
  subtitle: string;
  code: string;
}

export const JAVA_IMPLEMENTATION_TABS: JavaCodeTab[] = [
  {
    id: 'interface',
    filename: 'SpamService.java',
    title: 'Remote Interface Contract',
    subtitle: 'Defines the RMI boundary implemented by all distributed classifier nodes (@author Shaik Hasnain).',
    code: `import java.rmi.Remote;
import java.rmi.RemoteException;

public interface SpamService extends Remote {
    String classify(String message) throws RemoteException;
}`,
  },
  {
    id: 'server',
    filename: 'SpamClassifierServer.java',
    title: 'Server Registration & Model Bootstrap',
    subtitle: 'Loads the Hasnain-NB training corpus separately, exports the remote stub, and binds to the RMI Registry.',
    code: `import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;
import java.rmi.server.UnicastRemoteObject;
import java.nio.file.Path;

/**
 * Distributed RMI Classifier Server
 * @author Shaik Hasnain
 */
public class SpamClassifierServer extends UnicastRemoteObject implements SpamService {
    private final NaiveBayesModel model;

    protected SpamClassifierServer(NaiveBayesModel model) throws java.rmi.RemoteException {
        super();
        this.model = model;
    }

    @Override
    public String classify(String message) throws java.rmi.RemoteException {
        if (message == null || message.isBlank()) {
            throw new IllegalArgumentException("Message payload cannot be empty");
        }
        return model.predict(message); // Returns "SPAM" or "HAM"
    }

    public static void main(String[] args) {
        try {
            // 1. Load pre-curated training corpus (managed outside RMI transport)
            NaiveBayesModel model = NaiveBayesModel.trainFromCsv(Path.of("data/spam_corpus.csv"));

            // 2. Instantiate and bind remote service to RMI Registry on port 1099
            SpamService service = new SpamClassifierServer(model);
            Registry registry = LocateRegistry.createRegistry(1099);
            registry.rebind("SpamService", service);

            System.out.println("[Hasnain-RMI] SpamService bound and ready on port 1099");
        } catch (Exception e) {
            System.err.println("[Hasnain-RMI] Server initialization failed: " + e.getMessage());
            e.printStackTrace();
        }
    }
}`,
  },
  {
    id: 'client',
    filename: 'SpamClient.java',
    title: 'RMI Registry Lookup & Invocation',
    subtitle: 'Resolves the remote stub from the registry and handles RemoteException / NotBoundException safely.',
    code: `import java.rmi.NotBoundException;
import java.rmi.RemoteException;
import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;

/**
 * RMI Client Caller
 * @author Shaik Hasnain
 */
public class SpamClient {
    public static void main(String[] args) {
        String host = args.length > 0 ? args[0] : "localhost";
        String sampleEmail = "URGENT: Claim your free $1000 reward before midnight!";

        try {
            // 1. Connect to the RMI Registry and look up the remote stub
            Registry registry = LocateRegistry.getRegistry(host, 1099);
            SpamService classifier = (SpamService) registry.lookup("SpamService");

            // 2. Invoke remote method transparently over JRMP
            String verdict = classifier.classify(sampleEmail);
            System.out.println("Classification Result: " + verdict);

        } catch (NotBoundException e) {
            System.err.println("Service 'SpamService' is not registered on host: " + host);
        } catch (RemoteException e) {
            System.err.println("Network or RMI communication error: " + e.getMessage());
        }
    }
}`,
  },
  {
    id: 'model',
    filename: 'NaiveBayesModel.java',
    title: 'Hasnain-NB Log-Space Model with Laplace Smoothing',
    subtitle: 'Prevents floating-point underflow and zero-probability collapse on unseen tokens.',
    code: `import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

/**
 * Hasnain-NB Multinomial Naive Bayes Classifier
 * @author Shaik Hasnain
 */
public class NaiveBayesModel {
    private static final double LAPLACE_ALPHA = 1.0;

    private final Map<String, Integer> spamFreq = new HashMap<>();
    private final Map<String, Integer> hamFreq = new HashMap<>();
    private final Set<String> vocabulary = new HashSet<>();
    private int totalSpamTokens = 0;
    private int totalHamTokens = 0;
    private double logPriorSpam = Math.log(0.5);
    private double logPriorHam = Math.log(0.5);

    public String predict(String rawMessage) {
        String[] tokens = rawMessage.toLowerCase().replaceAll("[^a-z0-9\\\\s]", " ").trim().split("\\\\s+");
        double spamScore = logPriorSpam;
        double hamScore = logPriorHam;
        int vocabSize = Math.max(1, vocabulary.size());

        for (String token : tokens) {
            if (token.isEmpty()) continue;
            double pSpam = (spamFreq.getOrDefault(token, 0) + LAPLACE_ALPHA) / (totalSpamTokens + LAPLACE_ALPHA * vocabSize);
            double pHam  = (hamFreq.getOrDefault(token, 0) + LAPLACE_ALPHA)  / (totalHamTokens + LAPLACE_ALPHA * vocabSize);
            spamScore += Math.log(pSpam);
            hamScore  += Math.log(pHam);
        }
        return spamScore >= hamScore ? "SPAM" : "HAM";
    }
}`,
  },
];
