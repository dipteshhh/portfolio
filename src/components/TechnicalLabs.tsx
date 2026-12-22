import { iamLinks } from "@/data/iam";

const labs = [
  {
    title: "Enterprise IAM Lifecycle Lab",
    category: "Independent lab",
    summary: "I built and tested onboarding and offboarding workflows for a fictional employer using synthetic HR records and an Oracle target.",
    tech: ["SailPoint IdentityIQ", "Oracle", "Java / BeanShell", "Tomcat", "MySQL"],
    details: [
      ["Implementation", "I deployed IdentityIQ on Tomcat with MySQL, mapped HR attributes and correlated accounts. The lifecycle workflows use roles and direct grants to manage Oracle access."],
      ["Verification", "I tested account locking, business-role removal and direct grant removal in the Leaver workflow. I documented separate Oracle Create and Modify tests with request outcomes and database readback."],
    ],
    links: [["Oracle request outcomes", iamLinks.oracleRequests], ["Database readback", iamLinks.oracleReadback], ["Lifecycle test scope", iamLinks.status]],
  },
  {
    title: "Northstar Active Directory",
    category: "Independent lab",
    summary: "I built a two-controller Windows Server 2025 domain and tested whether users could still sign in and help-desk staff could reset passwords during a controller outage.",
    tech: ["Windows Server 2025", "AD DS", "DNS", "Group Policy", "PowerShell", "VMware"],
    details: [
      ["Implementation", "I set up AD-integrated DNS, global catalog and FSMO roles, joined Windows clients, and tested password-reset delegation, Group Policy and shared-folder access."],
      ["Verification", "I confirmed fresh sign-in and delegated password resets while DC01 was offline."],
    ],
    links: [["AD architecture", iamLinks.adArchitecture], ["Access and resilience checks", iamLinks.adTests]],
  },
  {
    title: "Northstar Directory Integration",
    category: "Independent lab · Dec 2026",
    summary: "I found an offboarding gap after importing AD access into IdentityIQ. A terminated test employee still had an active AD account and HR group membership after Oracle access was disabled.",
    tech: ["IdentityIQ", "Active Directory", "LDAPS", "AD CS", "Java truststore"],
    details: [
      ["Implementation", "I connected IdentityIQ to Windows Server 2025 over LDAPS using an enterprise CA and a Java truststore for Tomcat. I resolved bind and Java module-access errors that interrupted aggregation."],
      ["Verification", "I imported eight accounts and four groups, then checked one HR employee-ID match and its group membership. The integration read directory access. The case study records the remediation work still open."],
    ],
    links: [["Read the LDAPS case study", iamLinks.ldaps]],
  },
  {
    title: "Microsoft Entra ID",
    category: "Cloud identity practice",
    summary: "I tested Conditional Access policies and reviewed sign-in logs to diagnose access denials in an Entra tenant.",
    tech: ["Microsoft Entra ID", "Conditional Access", "MFA", "Sign-in logs"],
    details: [
      ["Implementation", "I created users and dynamic groups, assigned roles, and tested policies for phishing-resistant MFA and blocking legacy authentication."],
      ["Verification", "I separately checked IdentityIQ connector connectivity and inspected the account schema. The connector notes record the scope of that check."],
    ],
    links: [["Entra connector notes", iamLinks.entra]],
  },
  {
    title: "Windows & IT Support",
    category: "Independent practice",
    summary: "I restored missing printers by restarting the Print Spooler and checked that migrated files were accessible on a replacement workstation.",
    tech: ["Windows 11", "Print Spooler", "Quick Assist"],
    details: [
      ["Implementation", "I reproduced the missing-printer issue by stopping the Print Spooler, checked a backup before migrating user data, and tested remote assistance with Quick Assist."],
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
            <ul className="project-tags" aria-label="Technologies used">
              {lab.tech.map((tech) => <li className="chip" key={tech}>{tech}</li>)}
            </ul>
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
            <div><dt>Diagnosis and recovery</dt><dd>I traced the replication error to DNS resolution and resynchronized the controllers after resolving it.</dd></div>
            <div><dt>Verification</dt><dd>I checked replication after resynchronizing the controllers. The recovery check reported zero failures.</dd></div>
          </dl>
          <ul className="project-tags" aria-label="Technologies used">
            {["AD DS", "DNS", "Repadmin"].map((tech) => <li className="chip" key={tech}>{tech}</li>)}
          </ul>
          <div className="link-row">
            <a className="text-link" href={iamLinks.adTests}>Read the validation record <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={iamLinks.recovery}>Oracle reconciliation case <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
    </section>
  );
}
