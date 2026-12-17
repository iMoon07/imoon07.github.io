// DATA BLOG / BLOG DATA
// Manifest daftar artikel blog (dipakai blog.html, read.html?post=). Edit/tambah entri di sini.
// Blog posts manifest (used by blog.html, read.html?post=). Add/edit entries here.
const myProjects = [
  {
    id: "server-side-request-forgery-ssrf-portswigger",
    title: "Server-Side Request Forgery (SSRF) — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["ssrf", "server-side-request-forgery", "portswigger"],
    publishedDate: "2026-12-09",
    publishedTime: "08:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/Server-Side-Request-Forgery-SSRF-Attacks/ssrf-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/Server-Side-Request-Forgery-SSRF-Attacks",
  },
  {
    id: "authentication-vulnerabilities-portswigger",
    title: "Authentication Vulnerabilities — PortSwigger Web Security Academy",
    category: "web-security",
    tags: [ "authentication", "portswigger", "web-security"],
    publishedDate: "2026-11-17",
    publishedTime: "08:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/Authentication-Vulnerabilities/authentication-vulnerabilities-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/Authentication-Vulnerabilities",
  },
  {
    id: "access-control-portswigger",
    title: "Access Control — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["access-control", "privilege-escalation", "portswigger"],
    publishedDate: "2026-11-25",
    publishedTime: "13:40",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/Access-Control/access-control-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/Access-Control",
  },
  {
    id: "path-traversal-portswigger",
    title: "Path Traversal — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["portswigger", "path-traversal", "web-security"],
    publishedDate: "2026-12-08",
    publishedTime: "08:29",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/Path-Traversal/path-traversal-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/Path-Traversal",
  },
  {
    id: "file-upload-portswigger",
    title: "File Uploads Vulnerabilities — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["file-upload", "webshell", "portswigger"],
    publishedDate: "2026-12-05",
    publishedTime: "14:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/File-Upload-Vulnerabilities/file-upload-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/File-Upload-Vulnerabilities",
  },
  {
    id: "os-command-injection-portswigger",
    title: "OS Command Injection — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["os-command-injection", "shell-injection", "portswigger"],
    publishedDate: "2026-12-06",
    publishedTime: "18:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/OS-Command-Injection/os-command-injection-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/OS-Command-Injection",
  },
  {
    id: "sql-injection-portswigger",
    title: "SQL Injection — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["sql-injection", "portswigger", "database"],
    publishedDate: "2026-10-30",
    publishedTime: "22:40",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/SQL-Injection/sql-injection-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/SQL-Injection",
  },
  {
    id: "nosql-injection-portswigger",
    title: "NoSQL Injection — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["nosql-injection", "portswigger", "mongodb"],
    publishedDate: "2026-11-12",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/NoSQL-Injection/nosql-injection-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/NoSQL-Injection",
  },
  {
    id: "server-side-template-injection-portswigger",
    title: "Server-Side Template Injection — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["ssti", "server-side-template-injection", "portswigger"],
    publishedDate: "2026-12-11",
    publishedTime: "08:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/Server-Side-Template-Injection-SSTI-Attacks/ssti-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/Server-Side-Template-Injection-SSTI-Attacks",
  },
  {
    id: "xml-external-entity-xxe-portswigger",
    title: "XML External Entity (XXE) Injection — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["xxe", "xml-external-entity", "portswigger"],
    publishedDate: "2026-12-14",
    publishedTime: "08:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/XML-External-Entity-XXE-Injection/xxe-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/XML-External-Entity-XXE-Injection",
  },
  {
    id: "information-disclosure-portswigger",
    title: "Information Disclosure — PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["information-disclosure", "sensitive-data-exposure", "portswigger"],
    publishedDate: "2026-12-17",
    publishedTime: "08:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/Information-Disclosure/information-disclosure-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/Information-Disclosure",
  },
  {
    id: "web-cache-deception-portswigger",
    title: "Web Cache Deception - PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["web-cache-deception", "portswigger", "web-security"],
    publishedDate: "2026-12-15",
    publishedTime: "08:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/Web-Cache-Deception/web-cache-deception-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/Web-Cache-Deception",
  },
  {
    id: "api-testing-portswigger",
    title: "API Testing - PortSwigger Web Security Academy",
    category: "web-security",
    tags: ["api-testing", "portswigger", "web-security"],
    publishedDate: "2026-12-18",
    publishedTime: "08:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Port-Swigger/Web-Security-Academy/API-Testing/api-testing-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Port-Swigger/Web-Security-Academy/API-Testing",
  },
  {
    id: "setup-mitmproxy",
    title: "How to Setup mitmproxy from the Terminal",
    category: "tools",
    tags: ["mitmproxy", "proxy", "tutorial"],
    publishedDate: "2026-12-15",
    publishedTime: "02:30",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/mitm-proxy/Setup-MITM-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/mitm-proxy",
  },
  {
    id: "setup-burpsuite-community",
    title: "How to Setup Burpsuite Community on Firefox",
    category: "tools",
    tags: ["burpsuite", "proxy", "tutorial"],
    publishedDate: "2026-10-29",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/burpsuite-community/Setup-Burpsuite-Community-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/burpsuite-community",
  },
  {
    id: "webshell-reverse-shell",
    title: "Unrestricted File Upload: From Webshell to Reverse Shell Access",
    category: "web-security",
    tags: ["file-upload", "webshell", "reverse-shell"],
    publishedDate: "2026-09-28",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/web-security/WEBSHELL-REVERSE-SHELL/webshell-reverse-shell-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/web-security/WEBSHELL-REVERSE-SHELL",
  },
  {
    id: "sqli-webshell-reverse-shell",
    title: "SQLi: From Injection to Webshell and Reverse Shell",
    category: "web-security",
    tags: ["sql-injection", "webshell", "reverse-shell"],
    publishedDate: "2026-09-25",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/web-security/SQLI-WEBSHELL-REVSHELL/sqli-webshell-reverse-shell-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/web-security/SQLI-WEBSHELL-REVSHELL",
  },
  {
    id: "command-injection-reverse-shell",
    title: "Reverse Shell with One-Lin3r: Crafting a Reverse Shell Payload in a Single Command",
    category: "web-security",
    tags: ["command-injection", "reverse-shell", "web-security"],
    publishedDate: "2026-09-22",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/web-security/COMMAND-INJECTION-REVERSE-SHELL/command-injection-reverse-shell-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/web-security/COMMAND-INJECTION-REVERSE-SHELL",
  },
  {
    id: "reverse-shell-server-side",
    title: "Reverse Shell: Process, Log, and Network Analysis",
    category: "investigation",
    tags: ["reverse-shell-detection", "linux-forensics", "network-analysis"],
    publishedDate: "2026-09-19",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-investigation/REVERSE-SHELL-DETECTION/reverse-shell-server-side-id.md",
    rawUrlEn:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-investigation/REVERSE-SHELL-DETECTION/reverse-shell-server-side-en.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/linux-investigation/REVERSE-SHELL-DETECTION",
  },
  {
    id: "linux-enumeration-investigation",
    title: "Linux: Execution, History, and Timeline Analysis",
    category: "investigation",
    tags: ["linux-forensics", "execution-analysis", "timeline-analysis"],
    publishedDate: "2026-09-16",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-investigation/LINUX-ENUMERATION-INVESTIGATION/linux-enumeration-investigation-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/linux-investigation/LINUX-ENUMERATION-INVESTIGATION",
  },
  {
    id: "post-exploitation-priv-esca-copyfail",
    title: "Linux Kernel Privilege Escalation: Copy.Fail (CVE-2026-31431)",
    category: "post-exploitation",
    tags: ["linux-kernel", "privilege-escalation", "cve-2026-31431"],
    publishedDate: "2026-09-13",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-PRIVILEGE-ESCALATION/post-exploitation-priv-esca-copyfail-id.md",
    repoUrl:
      "https://github.com/iMoon07/OWASP-Lab-Toolkit/tree/main/CVE-2026-31431",
  },
  {
    id: "post-exploitation-pivoting",
    title: "Linux Pivoting: Exploring Internal Network Access with AdaptixC2 SOCKS5 Tunnel and Proxychains",
    category: "post-exploitation",
    tags: ["linux", "network-pivoting", "proxychains"],
    publishedDate: "2026-09-10",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-PIVOTING/post-exploitation-pivoting-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-PIVOTING",
  },
  {
    id: "post-exploitation-persistence",
    title: "Linux Persistence: Getting Started with PANIX",
    category: "post-exploitation",
    tags: ["linux", "persistence", "panix"],
    publishedDate: "2026-09-07",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-PERSISTENT/post-exploitation-persistence-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-PERSISTENT",
  },
  {
    id: "post-exploitation-lateral-movement",
    title: "Linux Lateral Movement: Internal Network Assessment dan Validasi Samba CVE-2026-4480 (Debian)",
    category: "post-exploitation",
    tags: ["linux", "lateral-movement", "samba-security"],
    publishedDate: "2026-09-04",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-LATERAL-MOVEMENT/post-exploitation-lateral-movement-id.md",
    repoUrl:
      "https://github.com/iMoon07/OWASP-Lab-Toolkit/tree/main/CVE-2026-4480",
  },
  {
    id: "post-exploitation-foothold",
    title: "Linux Foothold: Establishing a C2 Session with Adaptix Framework",
    category: "post-exploitation",
    tags: ["linux", "command-and-control", "adaptix-framework"],
    publishedDate: "2026-09-01",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-FOOTHOLD/post-exploitation-foothold-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-FOOTHOLD",
  },
  {
    id: "post-exploitation-priv-enum",
    title: "Linux Post-Exploitation: Privilege Enumeration",
    category: "post-exploitation",
    tags: ["linux", "privilege-enumeration", "privilege-escalation"],
    publishedDate: "2026-08-09",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-PRIVILEGE-ENUMERATION/post-exploitation-priv-enum-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-PRIVILEGE-ENUMERATION",
  },
  {
    id: "post-exploitation-filesystemexplore",
    title: "Linux Post-Exploitation: File System Exploration",
    category: "post-exploitation",
    tags: ["linux", "filesystem-enumeration", "file-permissions"],
    publishedDate: "2026-08-06",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-FILE-SYSTEM-EXPLORE/post-exploitation-filesystemexplore-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-FILE-SYSTEM-EXPLORE",
  },
  {
    id: "post-exploitation-enum",
    title: "Linux Enumeration: Basic System Information",
    category: "post-exploitation",
    tags: ["linux", "system-enumeration", "host-reconnaissance"],
    publishedDate: "2026-08-03",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-ENUMERATION/post-exploitation-enum-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/linux-post-exploitation/POST-EXPLOITATION-ENUMERATION",
  },
  {
    id: "owasp-lab-toolkit",
    title: "Build Your Own Hacking Dojo: OWASP Lab Toolkit",
    category: "web-security",
    tags: ["owasp", "security-lab", "penetration-testing"],
    publishedDate: "2025-05-15",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/web-security/OWASP-LAB-TOOLKIT/owasp-lab-toolkit-id.md",
    repoUrl: "https://github.com/iMoon07/OWASP-Lab-Toolkit",
  },
    {
    // CONTOH TEMPLATE ARTIKEL — duplikasi ini untuk artikel baru
    id: "blog-post-template",
    title: "Write for Fun, Build for Enjoy",
    category: "experiments",
    tags: ["markdown", "blog", "template"],
    publishedDate: "2025-01-01",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/blog-post-template/template-for-you-id.md",
    repoUrl:
      "https://github.com/iMoon07/imoon07.github.io",
  },
  {
    id: "literasi-dan-sumber-belajar-gratis",
    title: "List of Free Literacy and Learning Resources",
    category: "reference",
    tags: ["literacy", "learning-resources", "multidisciplinary"],
    publishedDate: "2026-10-28",
    publishedTime: "19:00",
    rawUrl:
      "https://raw.githubusercontent.com/iMoon07/Penjelajah-CyberSecurity/main/Experiments/Reference/literasi-dan-sumber-belajar-gratis-id.md",
    repoUrl:
      "https://github.com/iMoon07/Penjelajah-CyberSecurity/tree/main/Experiments/Reference",
  },
];
