const repository = "https://github.com/dipteshhh/enterprise-iam-lifecycle-lab";
const docs = `${repository}/blob/main`;

export const iamLinks = {
  repository,
  architecture: `${docs}/docs/architecture/current-lab.md`,
  status: `${docs}/docs/implementation-status.md`,
  captured: `${docs}/sailpoint-identityiq/workflows/conditional-oracle-provisioning/lab-2026-11-20/README.md`,
  oracleRequests: `${docs}/docs/evidence/oracle-create-modify-2026-11-20/iiq-outcomes.txt`,
  oracleReadback: `${docs}/docs/evidence/oracle-create-modify-2026-11-20/final-target.txt`,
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
    evidence: "I used synthetic employee records to test changes in employment status.",
    href: iamLinks.architecture,
    linkLabel: "View the source and architecture",
  },
  {
    name: "IdentityIQ",
    subtitle: "Aggregate and correlate",
    description: "IdentityIQ links source and target records to an identity. Identity Refresh processes lifecycle events when the HR status changes.",
    evidence: "I ran the aggregation and refresh sequence in my November 26 lifecycle tests.",
    href: iamLinks.leaver,
    linkLabel: "Read the implementation record",
  },
  {
    name: "Leaver workflow",
    subtitle: "Plan access changes",
    description: "When an employee is marked terminated, the workflow plans Oracle account locking and removes assigned business roles. It reads Oracle again after role removal to identify remaining direct grants.",
    evidence: "I tested account locking, business-role removal and direct Oracle grant removal. The published XML is a reconstruction.",
    href: iamLinks.leaver,
    linkLabel: "Review the evidence and limits",
  },
  {
    name: "Oracle",
    subtitle: "Apply and verify",
    description: "Target-side SQL checks compare account state and grants with IdentityIQ. A separate account aggregation reconciles the stored view after Oracle changes.",
    evidence: "I documented separate Oracle account creation and modification tests with request outcomes and database readback.",
    href: iamLinks.captured,
    linkLabel: "Inspect the captured Oracle tests",
  },
];

export const directoryNodes = [
  {
    name: "Active Directory",
    subtitle: "Accounts and groups",
    description: "The Windows Server 2025 domain held the users and group memberships I wanted to compare with HR records.",
    evidence: "One synthetic worker still had an enabled AD account and HR group membership after termination.",
    href: iamLinks.adArchitecture,
    linkLabel: "Explore the AD lab architecture",
  },
  {
    name: "LDAPS",
    subtitle: "Certificate trust",
    description: "I enrolled the domain controller certificate with a lab enterprise CA and configured the running Tomcat JVM to trust that CA.",
    evidence: "In a separate LDAPS transport test, I checked the certificate chain and hostname and observed TLS 1.3.",
    href: iamLinks.ldaps,
    linkLabel: "Read the LDAPS integration notes",
  },
  {
    name: "IdentityIQ",
    subtitle: "Read directory access",
    description: "The Active Directory Direct connector read users, groups and memberships. I fixed bind and Java module-access errors that interrupted aggregation.",
    evidence: "The read-only aggregation imported eight accounts and four groups.",
    href: iamLinks.ldaps,
    linkLabel: "Review aggregation and troubleshooting",
  },
  {
    name: "HR correlation",
    subtitle: "Find residual access",
    description: "I checked one employee-ID match and its HR group membership in IdentityIQ. The exercise also revealed a terminated worker with a disabled Oracle account and active AD access.",
    evidence: "This exercise identified the gap. The write-up tracks AD remediation as future work.",
    href: iamLinks.ldaps,
    linkLabel: "Read the residual-access case",
  },
];
