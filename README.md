# Decentralized Spam Filter Engine (Hasnain-NB v2.0)

**Distributed Spam Detection using Java RMI and Naive Bayes Text Classification**

Created & architected by **Shaik Hasnain** ([github.com/ShaikHasnain-2007/SpamFilter](https://github.com/ShaikHasnain-2007/SpamFilter)).

## Overview

A modern cybersecurity console and technical architecture showcase demonstrating distributed spam classification through **Java RMI** (`SpamService`) and **Hasnain-NB v2.0** (Multinomial Naive Bayes with log-space inference and Laplace smoothing).

## Features

- **Live Spam Detector Workbench (Demo Mode)**: Dual-pane console running the in-browser **Hasnain-NB v2.0** classifier with text normalization, tokenization, stop-word filtering, log-space posteriors, Laplace smoothing ($\alpha = 1.0$), confidence arc gauge, keyword highlighting, and an integration-ready `JavaRmiGatewayProvider` bridge stub.
- **Distributed System Architecture**: Interactive topology of `Client` → `RMI Registry` → `Remote Classifier Services (SpamService)` → `Naive Bayes Classification` → `Result Aggregation` → `SPAM / HAM Output`, with a live packet simulation trace.
- **Classification Pipeline & Numerical Safety**: 8-stage interactive data debugger detailing log probabilities, Laplace smoothing, and zero-probability prevention.
- **Performance Analytics & System Monitor**: Recharts dashboards with clearly labelled illustrative demo data, inline benchmark customization, and live classification history synced with the detector.
- **Failure Modes, Security & Java Implementation**: Distributed RMI risk/mitigation matrix and syntax-highlighted Java RMI reference code authored by Shaik Hasnain.

## Tech Stack

- React 19 + TypeScript
- Vite + Tailwind CSS v4
- Framer Motion
- Recharts
- Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Author

- **Shaik Hasnain** — Creator, Lead Architect & Developer ([ShaikHasnain-2007](https://github.com/ShaikHasnain-2007))
