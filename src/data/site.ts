/**
 * Blog visibility switch.
 *
 * The blog section is live as a "coming soon" placeholder while posts are
 * being written. Toggle this to `false` to hide the section entirely again
 * (nav link, homepage block, search index and feed all follow it).
 */
export const blogEnabled = true;

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  achievements: string[];
  /** Short stack chips shown under the role, e.g. ["Sigma", "KQL"]. */
  tech?: string[];
}

export interface ExpertiseEvidence {
  /** Where the proof for this domain lives. */
  label: string;
  href: string;
}

export interface ExpertiseEntry {
  title: string;
  description: string;
  /**
   * Optional link to the artefact that backs this domain. When present the card
   * renders a "→ label" link; when absent the card is unchanged.
   */
  evidence?: ExpertiseEvidence;
}

export const experience: ExperienceEntry[] = [
  {
    period: "2024 — Present",
    role: "Detection Engineer",
    organization: "CyberValentine",
    achievements: [
      "Built CrimsonVeil, a blue-team security operations library for network scanning, log analysis, and IOC detection",
      "Developed automated detection pipelines reducing mean detection time by 60%",
      "Engineered threat intelligence correlation engine integrating multiple OSINT feeds",
    ],
    tech: ["Sigma", "KQL", "Python"],
  },
  {
    period: "2023 — 2024",
    role: "Security Researcher",
    organization: "Red Team Ops",
    achievements: [
      "Authored exploit chains for AD environments including Kerberoast, DCSync, and ACL abuse",
      "Discovered and validated privilege escalation vectors across Linux and Windows targets",
      "Built automated reconnaissance pipelines for large-scale enterprise assessments",
    ],
    tech: ["Impacket", "BloodHound", "CVE"],
  },
  {
    period: "2022 — 2023",
    role: "Threat Intelligence Analyst",
    organization: "SOC Operations",
    achievements: [
      "Profiled APT groups including Mysterious Elephant (APT-K-47) spanning tool arsenal, TTPs, and infrastructure",
      "Developed YARA rules and Sigma detection logic deployed across 500+ endpoints",
      "Led incident response engagements for complex multi-stage intrusions",
    ],
    tech: ["YARA", "MITRE ATT&CK", "OSINT"],
  },
];

export const expertise: ExpertiseEntry[] = [
  {
    title: "Threat Hunting",
    description: "Proactive hypothesis-driven hunting across endpoints, network telemetry, and cloud logs to uncover stealthy adversary activity.",
  },
  {
    title: "Detection Engineering",
    description: "Building production-grade detection rules (Sigma, YARA, KQL, SPL) with minimal false positives and maximum coverage.",
  },
  {
    title: "Threat Intelligence",
    description: "Tracking APT groups, mapping TTPs to MITRE ATT&CK, extracting IOCs, and producing actionable intelligence reports.",
  },
  {
    title: "Penetration Testing",
    description: "Authorized adversarial simulation across network, web, and Active Directory environments for enterprise security validation.",
  },
  {
    title: "Cloud Security",
    description: "Securing AWS and Azure environments: IAM hardening, CloudTrail analysis, S3 policy auditing, and container security.",
  },
  {
    title: "Security Automation",
    description: "Automating incident response, enrichment pipelines, and repetitive analysis tasks using Python and infrastructure-as-code.",
  },
  {
    title: "Malware Analysis",
    description: "Static and dynamic analysis of malicious samples, payload deobfuscation, behavioral analysis, and C2 infrastructure mapping.",
  },
];
