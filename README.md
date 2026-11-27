# Decentralized Spam Filter Engine

**Distributed Spam Detection using Java RMI and Naive Bayes Text Classification**

A futuristic, interactive web dashboard and technical showcase for the **Decentralized Spam Filter Engine** Advanced Java / AI-ML project.

## Features

- **Live Spam Detector Console (Demo Mode)**: In-browser Multinomial Naive Bayes classifier with text normalization, tokenization, stop-word filtering, log-space posteriors, Laplace smoothing ($\alpha = 1.0$), keyword highlighting, and an integration-ready `SpamClassifierProvider` service layer (`JavaRmiGatewayProvider` stub).
- **Distributed System Architecture**: Interactive visualization of `Client` → `RMI Registry` → `Remote Classifier Services (SpamService)` → `Naive Bayes Classification` → `Result Aggregation` → `SPAM / HAM Output`.
- **Classification Pipeline & Numerical Safety**: Step-by-step interactive pipeline covering log probabilities, Laplace smoothing, and zero-probability prevention.
- **Performance Analytics & System Monitor**: Interactive Recharts dashboards with clearly labelled illustrative demo data, inline benchmark editor, and live classification history synced with the detector.
- **Failure Modes, Security & Java Implementation**: Technical breakdown of distributed RMI risks, mitigations, and syntax-highlighted Java RMI reference code (`SpamService.java`, `SpamClassifierServer.java`, `SpamClient.java`, `NaiveBayesModel.java`).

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

## Project Team

- **TVV Tejaswi** — Project Lead & PPT Creator
- **MD Anish** — Technical Content Contributor & Co-Author
