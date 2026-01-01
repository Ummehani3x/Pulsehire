const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Upload setup
const upload = multer({ dest: 'uploads/' });

// Mock Database (InMemory)
let candidates = [];

/**
 * Enhanced Mock AI Logic with Role Context and Recommendations
 */
/**
 * Enhanced Mock AI Logic with Role Context and Recommendations
 */
const generateMockAnalysis = (filename, jobDescription, demoType = null, role = 'Fullstack Engineer') => {

    const strongResumeText = `
Alex Rivera
Senior Fullstack Engineer
San Francisco, CA | alex.rivera@example.com | github.com/arivera

SUMMARY
Senior Fullstack Engineer with 6+ years of experience building scalable web applications. Proficient in the React ecosystem (Next.js, TypeScript, Tailwind) and Node.js microservices. Passionate about performance optimization and developer tooling.

EXPERIENCE
Senior Software Engineer | TechFlow Inc. | 2021 - Present
- Led the migration of a legacy monolithic app to a microservices architecture using Node.js and Docker, reducing deployment time by 40%.
- Architected and built the core design system using React and Tailwind CSS, adopted by 3 cross-functional teams.
- Mentored 4 junior engineers, conducting code reviews and pairing sessions to improve code quality.

Software Engineer | StartUp Hype | 2018 - 2021
- Developed customer-facing dashboards using React, Redux, and D3.js, handling over 10k daily active users.
- Implemented a real-time notification service using socket.io and Redis.
- Optimized database queries in PostgreSQL, improving API response times by 30%.

EDUCATION
B.S. Computer Science | University of California, Berkeley | 2014 - 2018

SKILLS
Frontend: React, Next.js, TypeScript, Tailwind CSS, Redux, GraphQL
Backend: Node.js, Express, PostgreSQL, Redis, Docker, AWS
Tools: Git, Jira, CI/CD (GitHub Actions)
    `;

    const weakResumeText = `
Jordan Smith
Junior Developer
Austin, TX | jordan.smith@example.com

OBJECTIVE
Motivated individual looking for a challenging role in software development.

EXPERIENCE
IT Support Specialist | Global Corp | 2020 - Present
- Assisted employees with hardware and software issues.
- Managed user accounts and permissions in Active Directory.
- Wrote scripts to automate data backups.

Web Intern | Creative Agency | Summer 2019
- Updated content on client websites using WordPress and HTML/CSS.
- Fixed layout bugs and improved mobile responsiveness.
- Learned basic JavaScript for form validation.

EDUCATION
B.A. Communications | Texas State University | 2015 - 2019
Coding Bootcamp Certificate | Austin Coding Academy | 2020

SKILLS
Languages: HTML, CSS, JavaScript (Basic)
Tools: WordPress, Microsoft Office, Photoshop
    `;

    const fakeResumeText = `
John Doe
Lead Architect & Senior Developer
New York, NY | john.doe@example.com

PROFESSIONAL SUMMARY
Visionary architect with 12 years of experience in React, Node.js, Python, Java, C++, Go, Rust, and Blockchain. specialized in synergistic cloud-native AI-driven hyper-scalable solutions. Validated history of 10x developer performance.

EXPERIENCE
Senior Lead Developer | Stealth Mode Startup | 2022 - Present
- Architected the entire platform using React, Next.js, and Kubernetes in 2 weeks.
- Synergized backend microservices to optimize low-latency high-throughput data streams.
- Utilized AI blockchain integration to revolutionize the fintech user experience.

Lead Engineer | Tech Giants Inc. | 2010 - 2022
- Managed a team of 50 developers delivering mission-critical infrastructure.
- Invented a new JavaScript framework that increased productivity by 500%.
- Mastered all AWS services and deployed serverless architecture globally.

SKILLS
React, Angular, Vue, Svelte, Node.js, Python, Django, Flask, Java, Spring, Hibernate, C++, C#, .NET, Go, Rust, Ruby, Rails, PHP, Laravel, SQL, NoSQL, MongoDB, Cassandra, Redis, Elasticsearch, Docker, Kubernetes, AWS, Azure, GCP, Terraform, Ansible, Jenkins, CI/CD, AI/ML, Blockchain, Web3.
    `;

    // Skil Dictionaries by Role
    const roleSkills = {
        'Frontend Engineer': ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux'],
        'Backend Engineer': ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
        'Data Scientist': ['Python', 'Pandas', 'PyTorch', 'SQL', 'Tableau', 'Scikit-learn'],
        'Fullstack Engineer': ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Tailwind CSS']
    };

    const targetSkills = roleSkills[role] || roleSkills['Fullstack Engineer'];

    // 1. Handle Explicit Demo Modes
    if (demoType) {
        if (demoType === 'demo_strong') {
            return {
                id: 'demo-strong-' + Date.now(),
                name: "Alex Rivera",
                role,
                score: 94,
                status: 'Strong',
                confidence: 'High',
                topSkills: targetSkills.slice(0, 5),
                missingSkills: [],
                summary: `Exceptional match for the ${role} position. Candidate demonstrates deep expertise in core required technologies.`,
                reasons: [
                    `5+ years of relevant ${role} experience`,
                    "Strong GitHub activity provided",
                    "Perfect skill match for our stack"
                ],
                risks: [],
                recommendation: 'HIRE',
                isFake: false,
                roleFit: '98%',
                experienceLevel: 'Senior',
                rawResumeText: strongResumeText,
                highlights: []
            };
        }

        if (demoType === 'demo_weak') {
            return {
                id: 'demo-weak-' + Date.now(),
                name: "Jordan Smith",
                role,
                score: 45,
                status: 'Weak',
                confidence: 'High',
                topSkills: ['HTML', 'CSS', 'Basic JS'],
                missingSkills: targetSkills.slice(0, 4),
                summary: `Candidate lacks required depth for a ${role} role. Experience focuses on unrelated or outdated technologies.`,
                reasons: [
                    "Missing core tech stack requirements",
                    "Experience does not align with Seniority level"
                ],
                risks: [
                    "Significant skill gap",
                    "Short tenure at previous roles"
                ],
                recommendation: 'REJECT',
                isFake: false,
                roleFit: '30%',
                experienceLevel: 'Junior',
                rawResumeText: weakResumeText,
                highlights: [
                    { text: "HTML, CSS, JavaScript (Basic)", type: "skill_gap", reason: "Missing modern frameworks check" }
                ]
            };
        }

        if (demoType === 'demo_fake') {
            const riskyPhrases = [
                { text: "12 years of experience in React", type: "critical_risk", reason: "Impossible Timeline (React released 2013)" },
                { text: "synergistic cloud-native AI-driven", type: "warning", reason: "Buzzword stuffing detected" },
                { text: "increased productivity by 500%", type: "warning", reason: "Unverified inflated claim" },
                { text: "Mastered all AWS services", type: "critical_risk", reason: "Statistically improbable claim" }
            ];

            return {
                id: 'demo-fake-' + Date.now(),
                name: "John Doe",
                role,
                score: 15,
                status: 'Risky',
                confidence: 'Very High',
                topSkills: ['React', 'React', 'React', 'Java'],
                missingSkills: ['Verified History'],
                summary: "Suspicious resume detected. High probability of keyword stuffing or AI generation without substance.",
                reasons: [
                    "Keywords match but context is missing"
                ],
                risks: [
                    "⚠️ Keyword stuffing detected",
                    "⚠️ Vague or generated job descriptions",
                    "⚠️ Formatting anomalies detected"
                ],
                recommendation: 'REJECT',
                isFake: true,
                roleFit: '10%',
                experienceLevel: 'Unknown',
                rawResumeText: fakeResumeText,
                highlights: riskyPhrases
            };
        }
    }

    // 2. Normal File Upload Simulation
    const consistencySeed = filename.length + (jobDescription ? jobDescription.length : 0);
    let baseScore = 60 + (consistencySeed % 35); // 60-95
    const isRisky = (consistencySeed % 15) === 0;

    if (isRisky) {
        return {
            id: Date.now() + Math.random().toString(36).substr(2, 9),
            name: filename.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") + " (Risky)",
            role,
            score: 25,
            status: 'Risky',
            confidence: 'Medium',
            topSkills: ['Unknown'],
            missingSkills: ['Verified History'],
            summary: "Analysis flagged potential inconsistencies in this document.",
            reasons: ["Keywords present but formatting is suspicious"],
            risks: ["⚠️ Possible white-text keyword hiding", "⚠️ Unverifiable timeline"],
            recommendation: 'REJECT',
            isFake: true,
            roleFit: '25%',
            experienceLevel: 'Unknown',
            rawResumeText: "Content protected or unreadable due to formatting errors.",
            highlights: []
        };
    }

    // Determine Status & Recommendation
    let status = 'Moderate';
    let recommendation = 'CONSIDER';

    if (baseScore > 85) {
        status = 'Strong';
        recommendation = 'HIRE';
    }
    if (baseScore < 70) {
        status = 'Weak';
        recommendation = 'REJECT';
    }

    // Mock skills based on status and ROLE
    const shuffled = [...targetSkills, 'Git', 'Jira', 'Agile'].sort(() => 0.5 - Math.random());
    const topSkills = shuffled.slice(0, 3 + (baseScore % 2));
    const missSkills = shuffled.slice(4, 6);

    return {
        id: Date.now() + Math.random().toString(36).substr(2, 9),
        name: filename.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
        role,
        score: baseScore,
        status,
        confidence: baseScore > 80 ? 'High' : 'Medium',
        topSkills,
        missingSkills: missSkills,
        summary: `AI analysis of ${filename} for ${role} position.`,
        reasons: [
            `Matches ${topSkills.length} core ${role} skills`,
            `Experience level aligns with requirements`
        ],
        risks: baseScore < 75 ? ["Missing some preferred technologies"] : [],
        recommendation,
        isFake: false,
        experienceLevel: baseScore > 80 ? 'Senior' : 'Mid-Level',
        roleFit: `${baseScore}%`,
        rawResumeText: `[Simulated Content for ${filename}]\n\nCandidates with score ${baseScore} typically demonstrate competency in ${topSkills.join(', ')}...`,
        highlights: []
    };
};

/**
 * Routes
 */

// POST /analyze
app.post('/api/analyze', upload.array('resumes'), (req, res) => {
    try {
        const { jobDescription, type, role } = req.body;

        // Handle Demo Mode (No files needed)
        if (type && type.startsWith('demo_')) {
            const demoResult = generateMockAnalysis(null, null, type, role);
            candidates.push(demoResult);
            return res.json({ success: true, data: [demoResult] });
        }

        // Handle File Uploads
        const files = req.files;
        if (!files || files.length === 0) {
            return res.status(400).json({ error: 'No files uploaded' });
        }

        const results = files.map(file => {
            const analysis = generateMockAnalysis(file.originalname, jobDescription, null, role);
            candidates.push(analysis);
            return analysis;
        });

        res.json({ success: true, data: results });
    } catch (error) {
        console.error('Analysis error:', error);
        res.status(500).json({ error: 'Failed to process resumes' });
    }
});

// GET /candidates
app.get('/api/candidates', (req, res) => {
    res.json(candidates.reverse()); // Newest first
});

// GET /candidate/:id
app.get('/api/candidate/:id', (req, res) => {
    const candidate = candidates.find(c => c.id === req.params.id);
    if (!candidate) {
        return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json(candidate);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
