// src/pages/Academy/data/coursesData.js

const createModule = (id, title, desc, time, difficulty) => ({
    id: `mod_${id}`,
    title,
    shortDescription: desc,
    estimatedTime: time,
    difficulty,
    content: {
        summary: "This module covers the core principles required to understand this security concept in depth.",
        keyConcepts: [
            "Understanding the threat landscape",
            "Identifying vulnerabilities vs threats",
            "Mitigation strategies and best practices",
            "Real-world application scenarios"
        ],
        steps: [
            "Review the theoretical foundation.",
            "Analyze the provided case study.",
            "Set up your secure environment.",
            "Execute the practical verification steps.",
            "Document your findings."
        ],
        checklist: [
            "Read documentation thoroughly",
            "Verify environment isolation",
            "Execute command sequences",
            "Validate output results",
            "Clean up test environment"
        ],
        commonMistakes: [
            "Skipping the verification phase",
            "Running tools with insufficient privileges",
            "Misinterpreting log outputs",
            "Forgetting to document remediation steps"
        ],
        resources: [
            "Official Documentation (Link)",
            "NIST Guidelines (Link)",
            "OWASP Cheatsheets (Link)"
        ],
        labTask: {
            title: "Practical Verification",
            description: "Apply your knowledge to solve a simulated security scenario. You will need to identify the misconfiguration and correct it.",
            task: "Identify the open port on the target machine and secure it using firewall rules."
        },
        quiz: [
            { question: "What is the primary goal of this security control?", options: ["Confidentiality", "Speed", "Cost Reduction", "Marketing"], answer: 0, explanation: "Security controls primarily aim to preserve the CIA triad: Confidentiality, Integrity, and Availability." },
            { question: "Which tool is best suited for this task?", options: ["Nmap", "Paint", "Calculator", "Notepad"], answer: 0, explanation: "Nmap is the industry standard for network discovery and security auditing." },
            { question: "What is a common indicator of compromise?", options: ["Unusual Outbound Traffic", "Fast Internet", "New Keyboard", "Screen Glare"], answer: 0, explanation: "Unusual outbound traffic often indicates data exfiltration or C2 communication." },
            { question: "How often should you update this configuration?", options: ["Regularly", "Never", "Once a year", "When hacked"], answer: 0, explanation: "Regular updates are crucial to patch new vulnerabilities." },
            { question: "Which principle applies here?", options: ["Least Privilege", "Most Privilege", "Random Access", "Open Access"], answer: 0, explanation: "Least Privilege ensures users only have the access strictly necessary for their role." }
        ]
    }
});

export const coursesData = [
    // === EASY COURSES ===
    {
        id: 'c_easy_1',
        title: 'Cyber Hygiene Fundamentals',
        level: 'Easy',
        description: 'Master the basics of personal and organizational digital security. Learn to protect identities and devices.',
        duration: '4h 30m',
        tags: ['Basics', 'Defense', 'Security'],
        prerequisites: ['None'],
        outcomes: ['Secure Password Management', 'MFA Implementation', 'Phishing Recognition', 'Safe Browsing', 'Device Encryption', 'Data Backup Strategies'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`e1_${i}`, `Module ${i + 1}: Fundamental Security Concepts`, "Building your defensive foundation.", "30m", "Easy"))
    },
    {
        id: 'c_easy_2',
        title: 'Linux for Security Professionals',
        level: 'Easy',
        description: 'Essential Linux command line skills required for any cybersecurity role. Navigate and control the OS.',
        duration: '6h 00m',
        tags: ['Linux', 'OS', 'CLI'],
        prerequisites: ['None'],
        outcomes: ['CLI Navigation', 'File Permissions', 'Process Management', 'User Management', 'Network Config', 'Bash Scripting Basics'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`e2_${i}`, `Module ${i + 1}: Linux Essentials`, "Command line mastery.", "45m", "Easy"))
    },
    {
        id: 'c_easy_3',
        title: 'Networking 101: The OSI Model',
        level: 'Easy',
        description: 'Deep dive into how the internet works. From physical cables to application layer protocols.',
        duration: '5h 30m',
        tags: ['Networking', 'Theory', 'Protocols'],
        prerequisites: ['None'],
        outcomes: ['OSI 7 Layers', 'TCP/IP Stack', 'DNS Resolution', 'Subnetting', 'Routing Basics', 'Common Ports'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`e3_${i}`, `Module ${i + 1}: Networking Core`, "Understanding data flow.", "40m", "Easy"))
    },
    {
        id: 'c_easy_4',
        title: 'Intro to Cryptography',
        level: 'Easy',
        description: 'Demystifying encryption, hashing, and digital signatures. Protect data at rest and in transit.',
        duration: '5h 00m',
        tags: ['Crypto', 'Encryption', 'Math'],
        prerequisites: ['None'],
        outcomes: ['Symmetric vs Asymmetric', 'Hashing Algorithms', 'PKI Basics', 'Certificate Authorities', 'SSL/TLS Handshake', 'Data Integrity'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`e4_${i}`, `Module ${i + 1}: Crypto Basics`, "Protecting secrets.", "40m", "Easy"))
    },

    // === MEDIUM COURSES ===
    {
        id: 'c_med_1',
        title: 'Network Defense & Firewalls',
        level: 'Medium',
        description: 'Architect secure networks. Configure firewalls, IDS/IPS, and segment traffic to stop attackers.',
        duration: '8h 00m',
        tags: ['Network Security', 'Firewalls', 'Blue Team'],
        prerequisites: ['Networking 101'],
        outcomes: ['Firewall Rules', 'DMZ Config', 'IDS Signatures', 'VPN Setup', 'Log Analysis', 'Network Segmentation'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`m1_${i}`, `Module ${i + 1}: Perimeter Defense`, "Securing the edge.", "60m", "Medium"))
    },
    {
        id: 'c_med_2',
        title: 'Web Application Security (OWASP)',
        level: 'Medium',
        description: 'Understanding the OWASP Top 10 vulnerabilities and how to mitigate them in modern web apps.',
        duration: '10h 00m',
        tags: ['Web', 'OWASP', 'AppSec'],
        prerequisites: ['HTTP Basics'],
        outcomes: ['SQL Injection', 'XSS Prevention', 'CSRF Tokens', 'Broken Auth Fixes', 'Insecure Deserialization', 'Security Headers'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`m2_${i}`, `Module ${i + 1}: Web Vulnerabilities`, "Breaking and fixing apps.", "75m", "Medium"))
    },
    {
        id: 'c_med_3',
        title: 'SOC Analyst Fundamentals',
        level: 'Medium',
        description: 'Learn the workflow of a Security Operations Center. Monitoring, triage, and incident response.',
        duration: '12h 00m',
        tags: ['SOC', 'Blue Team', 'Operations'],
        prerequisites: ['Networking 101', 'Linux Basics'],
        outcomes: ['SIEM Usage', 'Log Ingestion', 'Alert Triage', 'Incident Response Lifecycle', 'Threat Intel', 'Writing Reports'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`m3_${i}`, `Module ${i + 1}: SOC Operations`, "Eyes on glass.", "90m", "Medium"))
    },
    {
        id: 'c_med_4',
        title: 'Cloud Security Essentials',
        level: 'Medium',
        description: 'Securing AWS, Azure, and GCP environments. IAM, VPCs, and compliance in the cloud.',
        duration: '9h 30m',
        tags: ['Cloud', 'AWS', 'Azure'],
        prerequisites: ['Networking 101'],
        outcomes: ['Shared Responsibility Model', 'IAM Policies', 'S3 Bucket Security', 'CloudTrail Logging', 'VPC Peering', 'Container Security'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`m4_${i}`, `Module ${i + 1}: Cloud Hardening`, "Secure the sky.", "70m", "Medium"))
    },

    // === HARD COURSES ===
    {
        id: 'c_hard_1',
        title: 'Advanced Penetration Testing',
        level: 'Hard',
        description: 'Offensive security methodologies. From reconnaissance to exploitation and post-exploitation.',
        duration: '25h 00m',
        tags: ['Red Team', 'Pentesting', 'Exploits'],
        prerequisites: ['Linux', 'Networking', 'Scripting'],
        outcomes: ['C2 Infrastructure', 'Active Directory Attacks', 'Buffer Overflows', 'Privilege Escalation', 'Evasion Techniques', 'Reporting'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`h1_${i}`, `Module ${i + 1}: Advanced Offense`, "Hack the planet.", "120m", "Hard"))
    },
    {
        id: 'c_hard_2',
        title: 'Malware Analysis & Reverse Engineering',
        level: 'Hard',
        description: 'Dissecting malicious software. Static and dynamic analysis to understand behavior and indicators.',
        duration: '30h 00m',
        tags: ['Malware', 'Reverse Engineering', 'Assembly'],
        prerequisites: ['C/C++', 'Assembly Basics'],
        outcomes: ['Static Analysis', 'Dynamic Analysis', 'Decompilers (Ghidra)', 'Unpacking Malware', 'Signature Creation', 'Behavioral Analysis'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`h2_${i}`, `Module ${i + 1}: Code Dissection`, "Inside the binary.", "150m", "Hard"))
    },
    {
        id: 'c_hard_3',
        title: 'Forensics & Incident Response',
        level: 'Hard',
        description: 'Digital forensics processing. Memory analysis, disk imaging, and timeline reconstruction.',
        duration: '20h 00m',
        tags: ['DFIR', 'Forensics', 'Blue Team'],
        prerequisites: ['OS Internals'],
        outcomes: ['Disk Imaging', 'Memory Volatility', 'Registry Analysis', 'Network Forensics', 'Chain of Custody', 'Timeline Analysis'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`h3_${i}`, `Module ${i + 1}: Digital Evidence`, "Finding the smoking gun.", "100m", "Hard"))
    },
    {
        id: 'c_hard_4',
        title: 'Zero Trust Architecture Design',
        level: 'Hard',
        description: 'Designing enterprise-scale Zero Trust environments. Identity-centric security for modern orgs.',
        duration: '18h 00m',
        tags: ['Architecture', 'Strategy', 'Design'],
        prerequisites: ['Cloud Security', 'Network Defense'],
        outcomes: ['Identity Governance', 'Micro-segmentation', 'SDP Context', 'Continuous Auth', 'Policy Engines', 'Legacy Migration'],
        modules: Array.from({ length: 8 }, (_, i) => createModule(`h4_${i}`, `Module ${i + 1}: Zero Trust Design`, "Never trust, always verify.", "90m", "Hard"))
    }
];
