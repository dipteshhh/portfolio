import { iamLinks } from "@/data/iam";

const labs = [
  {
    title: "Enterprise IAM Lifecycle Lab",
    category: "Independent lab",
    summary: "Simulate onboarding and offboarding for Northstar Health, a fictional organization using synthetic employee records.",
    details: [
      ["Implementation", "Deployed IdentityIQ on Tomcat with MySQL, mapped HR attributes and correlated accounts. Joiner and Leaver workflows use roles and direct grants to manage Oracle access."],
      ["Verification", "Oracle Create and Modify have captured evidence. Joiner and the primary Leaver paths are owner-reported. The final no-account Leaver path awaits retest, and Mover remains planned."],
    ],
    links: [["Captured Oracle tests", iamLinks.captured], ["Lifecycle status", iamLinks.status]],
  },
  {
    title: "Northstar Active Directory",
    category: "Independent lab",
    summary: "Test whether a small help desk can administer accounts and keep users signing in during a domain controller outage.",
    details: [
      ["Implementation", "Two Windows Server 2025 domain controllers with AD-integrated DNS, global catalog and FSMO roles, plus domain-joined Windows clients. Delegated password resets and tested Group Policy and file access."],
      ["Verification", "Fresh sign-in and delegated resets worked during a planned outage in owner-reported tests. Recovery checks reported zero failures after a DNS-related replication issue was resolved."],
    ],
    links: [["AD architecture", iamLinks.adArchitecture], ["Access and resilience checks", iamLinks.adTests]],
  },
  {
    title: "Northstar Directory Integration",
    category: "Independent lab · Dec 2026",
    summary: "A simulated leaver had a disabled Oracle account but an active AD account that still belonged to an HR group. Reading directory access in IdentityIQ exposed the gap.",
    details: [
      ["Implementation", "Connected IdentityIQ to Windows Server 2025 over LDAPS using an enterprise CA and a Java truststore for Tomcat. Resolved bind and Java module-access errors that interrupted aggregation."],
      ["Verification", "The lab write-up reports eight accounts and four groups imported, with one HR employee-ID match and its group membership checked. These are owner-reported observations. AD provisioning and automated removal remain planned."],
    ],
    links: [["Read the LDAPS case study", iamLinks.ldaps]],
  },
  {
    title: "Microsoft Entra ID",
    category: "Cloud identity practice",
    summary: "Explore cloud access policy and how an identity governance connector communicates with a tenant.",
    details: [
      ["Implementation", "The résumé describes practicing with users, dynamic groups, sign-in logs and Conditional Access. The IdentityIQ repo documents reported connector connectivity and schema inspection."],
      ["Verification", "End-to-end Entra provisioning, licensing and hybrid sync remain unverified. Tenant configuration and sign-in results are unavailable for public review."],
    ],
    links: [["Entra connector notes", iamLinks.entra]],
  },
  {
    title: "Windows & IT Support",
    category: "Independent practice",
    summary: "Practice endpoint troubleshooting, account support and workstation handoff.",
    details: [
      ["Implementation", "The résumé describes reproducing missing printers by stopping the Print Spooler, practicing data migration and testing remote assistance with Quick Assist."],
      ["Verification", "The résumé reports that printers reappeared after restarting the service and that migrated data was accessible on the replacement workstation."],
    ],
    links: [],
  },
];

export default function TechnicalLabs() {
  return (
    <section id="labs" className="portfolio-section section-rule" aria-labelledby="labs-title">
      <header className="section-heading">
        <p className="eyebrow">Systems and identity</p>
        <h2 id="labs-title">Technical Labs</h2>
        <p>Identity lifecycle, directory services and support workflows practiced in lab environments.</p>
      </header>
      <div className="lab-grid">
        {labs.map((lab) => (
          <article className="portfolio-panel lab-card" key={lab.title}>
            <p className="eyebrow">{lab.category}</p>
            <h3>{lab.title}</h3>
            <p>{lab.summary}</p>
            <details>
              <summary>Implementation and evidence</summary>
              <dl>{lab.details.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}</dl>
            </details>
            {lab.links.length > 0 && <div className="link-row">
              {lab.links.map(([label, href]) => <a className="text-link" key={href} href={href}>{label} <span aria-hidden="true">↗</span></a>)}
            </div>}
          </article>
        ))}
        <article className="portfolio-panel lab-card lab-highlight" id="replication-recovery">
          <p className="eyebrow">Troubleshooting case study</p>
          <h3>Restoring AD replication after an outage</h3>
          <dl>
            <div><dt>Symptom</dt><dd>After DC01 returned, replication failed with error 8524. During the outage, fresh sign-in and delegated password resets had continued through the remaining controller.</dd></div>
            <div><dt>Diagnosis and recovery</dt><dd>The lab traced the replication error to DNS lookup failure. After troubleshooting name resolution, the controllers were resynchronized.</dd></div>
            <div><dt>Verification</dt><dd>The recovery check showed zero failures as reported by the lab owner. Fresh post-cleanup replication output has not been published.</dd></div>
          </dl>
          <div className="link-row">
            <a className="text-link" href={iamLinks.adTests}>Read the validation record <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={iamLinks.recovery}>Oracle reconciliation case <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
    </section>
  );
}
