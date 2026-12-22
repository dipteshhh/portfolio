const repository = "https://github.com/dipteshhh/enterprise-iam-lifecycle-lab";
const docs = `${repository}/blob/main`;

export const iamLinks = {
  repository,
  architecture: `${docs}/docs/architecture/current-lab.md`,
  status: `${docs}/docs/implementation-status.md`,
  captured: `${docs}/sailpoint-identityiq/workflows/conditional-oracle-provisioning/lab-2026-11-20/README.md`,
  leaver: `${docs}/docs/evidence/leaver-2026-11-26.md`,
  recovery: `${docs}/labs/leaver/troubleshooting.md`,
  ad: `${docs}/active-directory/README.md`,
  adArchitecture: `${docs}/active-directory/architecture.md`,
  adTests: `${docs}/active-directory/validation.md`,
  ldaps: `${docs}/active-directory/identityiq-ldaps.md`,
  entra: `${docs}/sailpoint-identityiq/applications/entra-id/README.md`,
};

export const lifecycleNodes = [
  {
    name: "HR source",
    subtitle: "Synthetic CSV",
    description: "A fictional HR feed supplies employee identifiers and employment status. Account aggregation maps those attributes into IdentityIQ for correlation.",
    evidence: "Documented lab design. The CSV simulates an authoritative source.",
    href: iamLinks.architecture,
    linkLabel: "View the source and architecture",
  },
  {
    name: "IdentityIQ",
    subtitle: "Aggregate and correlate",
    description: "IdentityIQ links source and target records to an identity. Identity Refresh processes lifecycle events when the HR status changes.",
    evidence: "This is the documented workflow, with November 26 execution reported by the lab owner.",
    href: iamLinks.leaver,
    linkLabel: "Read the implementation record",
  },
  {
    name: "Leaver workflow",
    subtitle: "Plan access changes",
    description: "When an employee is marked terminated, the workflow plans Oracle account locking and removes assigned business roles. It reads Oracle again after role removal to identify remaining direct grants.",
    evidence: "Primary paths were tested as reported. The published Leaver XML is a reconstruction and has not been executed.",
    href: iamLinks.leaver,
    linkLabel: "Review the evidence and limits",
  },
  {
    name: "Oracle",
    subtitle: "Apply and verify",
    description: "Target-side SQL checks compare account state and grants with IdentityIQ. A separate account aggregation reconciles the stored view after Oracle changes.",
    evidence: "Earlier Oracle Create and Modify tests have captured evidence. Leaver outcomes are owner-reported.",
    href: iamLinks.captured,
    linkLabel: "Inspect the captured Oracle tests",
  },
];
