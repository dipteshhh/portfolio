import Link from "next/link";

const RESEARCH_DATA = [
  {
    label: "Completed research co-op",
    title: "LearnEase formative usability study",
    timeframe: "Summer 2026",
    mentor: "Dr. Samia Tasnim",
    context: "University of Toledo, Department of Electrical Engineering and Computer Science",
    summary: "Extended LearnEase with a source-grounded Study Brief, narration, Focus Mode and lecture-only Visual Notes. Five students reviewed course materials across five disciplines.",
    details: "Participants gave the Study Brief a mean rating of 4.80/5. The small, self-reported evaluation informed design revisions. I authored the draft ASEE manuscript with listed coauthors and under faculty supervision.",
    areas: ["Accessibility", "Source grounding", "Formative usability"],
    href: "/projects/learn-ease",
  },
  {
    label: "Research proposal",
    title: "Data-Driven Neural Network Models for Intelligent Engineering Applications",
    timeframe: "Spring 2026",
    mentor: "Dr. Devinder Kaur",
    context:
      "University of Toledo, Department of Electrical Engineering and Computer Science",
    summary:
      "The proposal outlined a process for selecting engineering datasets, benchmarking baseline models and designing reproducible neural-network experiments.",
    details:
      "The recorded scope covers exploratory analysis, baseline modeling and experimental design.",
    areas: [
      "Problem Definition",
      "Dataset Selection",
      "EDA",
      "Baseline ML",
      "Neural Networks / MLPs",
      "Experiment Design",
    ],
  },
  {
    label: "Security Research Case Work",
    title: "Security Analysis of QUIC Protocol",
    timeframe: "Fall 2025",
    mentor: "Independent Analysis",
    context: "Research-oriented protocol security analysis",
    summary:
      "Protocol-security case study evaluating QUIC connection migration behavior and the privacy implications of persistent connection identifiers across network changes.",
    details:
      "Using Wireshark, I captured QUIC traffic while moving between Wi-Fi and mobile hotspot connections, then inspected SCID and DCID behavior across packets and resumed sessions. The analysis showed how QUIC preserves session continuity effectively, but also why insufficient CID rotation can increase tracking and correlation risk.",
    areas: [
      "QUIC",
      "Wireshark",
      "Connection Migration",
      "CID Analysis",
      "TLS 1.3",
      "Privacy and Security",
    ],
  },
  {
    label: "Prior Research",
    title: "Predictive Disease Diagnosis Using Machine Learning",
    timeframe: "Summer 2025",
    mentor: "University of Toledo EECS",
    context: "Faculty-supervised applied machine learning research",
    summary:
      "Faculty-supervised research project comparing multiple machine learning models for diabetes, heart disease, and breast cancer prediction using structured patient data in MATLAB.",
    details:
      "Built a reproducible preprocessing, training, and evaluation pipeline across three UCI datasets. Best results reached 80.7% ROC AUC for diabetes, 93.1% for heart disease, and 99.9% for breast cancer after model comparison and tuning.",
    areas: [
      "MATLAB",
      "Preprocessing",
      "Feature Importance",
      "Hyperparameter Tuning",
      "ROC AUC Evaluation",
      "Reproducible Pipelines",
    ],
  },
  {
    label: "Academic ML Case Study",
    title: "Email Spam Classification using Logistic Regression",
    timeframe: "Spring 2025",
    mentor: "EECS 4750/5750",
    context: "Binary-classification case study in applied machine learning",
    summary:
      "Course case study evaluating logistic regression for spam-versus-ham classification using normalized email word-frequency features and probability-based evaluation metrics.",
    details:
      "Compared against a Gaussian Naive Bayes baseline on a dataset of 3,000 emails with 30 normalized features. The final logistic regression model used cross-validation and held-out evaluation, reaching 10-fold mean AUC 0.8747, split-test AUC 0.8894, held-out AUC 0.8458, and TPR 0.0977 at 1% FPR. The write-up also emphasized interpretable probabilities, low-false-positive evaluation, threshold tuning, and periodic retraining for real-world deployment.",
    areas: [
      "Logistic Regression",
      "Spam Classification",
      "scikit-learn",
      "AUC / TPR",
      "Cross-Validation",
      "Binary Classification",
    ],
  },
];

export default function Research() {
  return (
    <section id="research" className="portfolio-section section-rule" aria-labelledby="research-title">
      <header className="section-heading">
        <h2 id="research-title">Research</h2>
        <p>Accessibility, applied machine learning and networking case work.</p>
      </header>

      <div className="lab-grid">
        {RESEARCH_DATA.map((entry) => (
          <div
            key={entry.title}
            className="portfolio-panel lab-card"
          >
            <p className="eyebrow">{entry.label} · {entry.timeframe}</p>
            <h3>{entry.title}</h3>
            <p>{entry.context} · {entry.mentor}</p>
            <p>{entry.summary}</p>
            <p>{entry.details}</p>
            <div className="project-tags">
              {entry.areas.map((area) => (
                <span
                  key={area}
                  className="chip"
                >
                  {area}
                </span>
              ))}
            </div>
            {entry.href && <Link className="text-link" href={entry.href}>View LearnEase case study <span aria-hidden="true">→</span></Link>}
          </div>
        ))}
      </div>
    </section>
  );
}
