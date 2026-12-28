// CareerIQ Career Exploration
// Illustrative occupational profiles.
// Requirements vary by employer and location.

const careerData = [

    {
        id: "software-developer",
        title: "Software Developer",
        category: "Technology",
        level: "Intermediate",

        description:
            "Design, develop and maintain software applications and systems.",

        skills: [
            "Python", "JavaScript", "SQL",
            "Git", "REST APIs", "Testing"
        ],

        education:
            "Computer science, software engineering or a related qualification. Equivalent practical experience may be accepted.",

        responsibilities: [
            "Develop and maintain software applications.",
            "Write and test application code.",
            "Troubleshoot software defects.",
            "Collaborate with development teams."
        ],

        pathway: [
            "Junior Software Developer",
            "Software Developer",
            "Senior Software Developer",
            "Software Architect"
        ]
    },

    {
        id: "data-scientist",
        title: "Data Scientist",
        category: "Data and AI",
        level: "Advanced",

        description:
            "Analyze complex datasets and develop statistical and machine learning models.",

        skills: [
            "Python", "SQL", "Statistics",
            "Machine Learning", "Pandas", "Data Visualization"
        ],

        education:
            "A degree in computer science, statistics, mathematics or data science. Some positions prefer graduate qualifications.",

        responsibilities: [
            "Collect and prepare structured datasets.",
            "Perform exploratory data analysis.",
            "Develop and evaluate predictive models.",
            "Communicate analytical findings."
        ],

        pathway: [
            "Data Analyst",
            "Junior Data Scientist",
            "Data Scientist",
            "Senior Data Scientist"
        ]
    },

    {
        id: "data-analyst",
        title: "Data Analyst",
        category: "Data and AI",
        level: "Foundational",

        description:
            "Transform raw data into meaningful insights that support business decisions.",

        skills: [
            "SQL", "Excel", "Power BI",
            "Python", "Statistics", "Data Visualization"
        ],

        education:
            "A degree or diploma in data analytics, business, mathematics, computer science or a related field.",

        responsibilities: [
            "Clean and validate datasets.",
            "Develop dashboards and reports.",
            "Identify trends and patterns.",
            "Present findings to stakeholders."
        ],

        pathway: [
            "Junior Data Analyst",
            "Data Analyst",
            "Senior Data Analyst",
            "Analytics Manager"
        ]
    },

    {
        id: "it-support",
        title: "IT Support Specialist",
        category: "Technology",
        level: "Foundational",

        description:
            "Provide technical assistance and troubleshoot hardware, software and connectivity issues.",

        skills: [
            "Windows", "Networking", "Active Directory",
            "Microsoft 365", "Troubleshooting", "Ticketing Systems"
        ],

        education:
            "An information technology diploma, degree, relevant certifications or equivalent technical experience.",

        responsibilities: [
            "Resolve technical support requests.",
            "Configure computers and user accounts.",
            "Troubleshoot network connectivity.",
            "Maintain technical documentation."
        ],

        pathway: [
            "Help Desk Technician",
            "IT Support Specialist",
            "Systems Administrator",
            "IT Operations Manager"
        ]
    },

    {
        id: "business-analyst",
        title: "Business Analyst",
        category: "Business",
        level: "Intermediate",

        description:
            "Evaluate business processes and translate organizational needs into practical solutions.",

        skills: [
            "Excel", "SQL", "Power BI",
            "Requirements Analysis", "Documentation",
            "Process Mapping"
        ],

        education:
            "A degree or diploma in business, information technology, management or a related discipline.",

        responsibilities: [
            "Gather business requirements.",
            "Analyze operational processes.",
            "Document proposed solutions.",
            "Coordinate with technical teams."
        ],

        pathway: [
            "Junior Business Analyst",
            "Business Analyst",
            "Senior Business Analyst",
            "Business Analysis Manager"
        ]
    },

    {
        id: "cybersecurity-analyst",
        title: "Cybersecurity Analyst",
        category: "Cybersecurity",
        level: "Intermediate",

        description:
            "Monitor information systems and help protect organizational assets from security threats.",

        skills: [
            "Networking", "Linux", "SIEM",
            "Security Monitoring", "Risk Assessment",
            "Incident Response"
        ],

        education:
            "An information technology or cybersecurity qualification. Relevant certifications and practical labs may support entry.",

        responsibilities: [
            "Monitor security events.",
            "Investigate suspicious activity.",
            "Support incident response processes.",
            "Document security findings."
        ],

        pathway: [
            "IT Support Technician",
            "Junior Security Analyst",
            "Cybersecurity Analyst",
            "Security Engineer"
        ]
    },

    {
        id: "cloud-engineer",
        title: "Cloud Engineer",
        category: "Technology",
        level: "Advanced",

        description:
            "Deploy, manage and maintain cloud infrastructure and services.",

        skills: [
            "Azure", "AWS", "Linux",
            "Docker", "Networking", "Terraform"
        ],

        education:
            "A computer science or information technology qualification combined with cloud infrastructure knowledge.",

        responsibilities: [
            "Configure cloud infrastructure.",
            "Monitor cloud service performance.",
            "Automate infrastructure deployments.",
            "Support availability and security."
        ],

        pathway: [
            "Cloud Support Associate",
            "Junior Cloud Engineer",
            "Cloud Engineer",
            "Cloud Architect"
        ]
    },

    {
        id: "machine-learning-engineer",
        title: "Machine Learning Engineer",
        category: "Data and AI",
        level: "Advanced",

        description:
            "Build and deploy machine learning systems for practical applications.",

        skills: [
            "Python", "Machine Learning", "PyTorch",
            "Docker", "FastAPI", "MLOps"
        ],

        education:
            "A computer science, engineering, artificial intelligence or related qualification with strong programming and mathematics skills.",

        responsibilities: [
            "Develop machine learning pipelines.",
            "Deploy trained models.",
            "Evaluate model performance.",
            "Maintain production ML systems."
        ],

        pathway: [
            "Junior ML Developer",
            "Machine Learning Engineer",
            "Senior ML Engineer",
            "ML Engineering Lead"
        ]
    },

    {
        id: "database-administrator",
        title: "Database Administrator",
        category: "Technology",
        level: "Intermediate",

        description:
            "Manage databases and maintain data availability, integrity and performance.",

        skills: [
            "SQL", "PostgreSQL", "SQL Server",
            "Database Security", "Backup and Recovery",
            "Performance Tuning"
        ],

        education:
            "A computer science or information technology qualification with database management experience.",

        responsibilities: [
            "Maintain database systems.",
            "Manage backups and recovery.",
            "Monitor database performance.",
            "Implement access controls."
        ],

        pathway: [
            "Database Support Technician",
            "Junior Database Administrator",
            "Database Administrator",
            "Database Architect"
        ]
    },

    {
        id: "business-intelligence-analyst",
        title: "Business Intelligence Analyst",
        category: "Data and AI",
        level: "Intermediate",

        description:
            "Develop reporting solutions and business dashboards using organizational data.",

        skills: [
            "Power BI", "SQL", "Excel",
            "DAX", "Data Modeling", "ETL"
        ],

        education:
            "A degree or diploma in information technology, business analytics, data science or a related field.",

        responsibilities: [
            "Develop business intelligence dashboards.",
            "Create analytical data models.",
            "Maintain reporting pipelines.",
            "Translate data into business insights."
        ],

        pathway: [
            "Reporting Analyst",
            "BI Analyst",
            "Senior BI Analyst",
            "BI Manager"
        ]
    },

    {
        id: "quality-assurance-analyst",
        title: "Quality Assurance Analyst",
        category: "Technology",
        level: "Foundational",

        description:
            "Evaluate software quality and identify defects through structured testing.",

        skills: [
            "Software Testing", "SQL", "Jira",
            "API Testing", "Test Cases", "Git"
        ],

        education:
            "A computer science or information technology qualification, software testing training or equivalent experience.",

        responsibilities: [
            "Create and execute test cases.",
            "Document software defects.",
            "Perform regression testing.",
            "Collaborate with developers."
        ],

        pathway: [
            "Junior QA Tester",
            "QA Analyst",
            "Senior QA Analyst",
            "QA Lead"
        ]
    },

    {
        id: "project-coordinator",
        title: "Project Coordinator",
        category: "Business",
        level: "Foundational",

        description:
            "Support project planning, scheduling, documentation and team coordination.",

        skills: [
            "Excel", "Project Planning", "Jira",
            "Documentation", "Scheduling",
            "Risk Tracking"
        ],

        education:
            "A diploma or degree in business, management, information technology or a related field.",

        responsibilities: [
            "Maintain project schedules.",
            "Track project deliverables.",
            "Coordinate team communication.",
            "Prepare project status reports."
        ],

        pathway: [
            "Project Assistant",
            "Project Coordinator",
            "Project Manager",
            "Program Manager"
        ]
    }

];

const $ = id => document.getElementById(id);

let previousFocus = null;


// Create a reusable HTML element

function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}


// Calculate summary statistics

function updateStatistics(filteredData) {

    const categories = new Set(
        careerData.map(career => career.category)
    );

    const skills = new Set(
        careerData.flatMap(career => career.skills)
    );

    $("total-careers").textContent =
        careerData.length;

    $("total-categories").textContent =
        categories.size;

    $("total-skills").textContent =
        skills.size;

    $("matching-careers").textContent =
        filteredData.length;
}


// Create skill tags

function createSkills(skills) {

    const container = createElement(
        "div",
        "skill-list"
    );

    skills.forEach(skill => {

        const tag = createElement(
            "span",
            "skill-tag",
            skill
        );

        container.appendChild(tag);

    });

    return container;
}


// Create career cards

function createCareerCard(career) {

    const card = createElement(
        "article",
        "career-card"
    );

    const category = createElement(
        "span",
        "category-label",
        career.category
    );

    const title = createElement(
        "h3",
        "",
        career.title
    );

    const description = createElement(
        "p",
        "career-description",
        career.description
    );

    const skills = createSkills(
        career.skills.slice(0, 4)
    );

    const level = createElement(
        "p",
        "career-level",
        "Typical entry barrier: " + career.level
    );

    const button = createElement(
        "button",
        "profile-button",
        "View Career Profile"
    );

    button.type = "button";

    button.addEventListener("click", () => {
        openCareerProfile(career.id);
    });

    card.append(
        category,
        title,
        description,
        skills,
        level,
        button
    );

    return card;
}


// Render career results

function renderCareers(data) {

    const grid = $("career-grid");

    grid.replaceChildren();

    if (data.length === 0) {

        const empty = createElement(
            "div",
            "empty-careers",
            "No matching careers found. Try changing your search or filters."
        );

        grid.appendChild(empty);

    } else {

        data.forEach(career => {
            grid.appendChild(
                createCareerCard(career)
            );
        });

    }

    $("results-message").textContent =
        `Showing ${data.length} of ${careerData.length} career profiles.`;

    updateStatistics(data);
}


// Search and filter careers

function filterCareers() {

    const search = $("career-search")
        .value.trim().toLowerCase();

    const category = $("career-category").value;

    const level = $("career-level").value;

    const filtered = careerData.filter(career => {

        const searchableText = [
            career.title,
            career.category,
            career.description,
            ...career.skills
        ].join(" ").toLowerCase();

        const searchMatch =
            searchableText.includes(search);

        const categoryMatch =
            category === "all" ||
            career.category === category;

        const levelMatch =
            level === "all" ||
            career.level === level;

        return searchMatch &&
               categoryMatch &&
               levelMatch;

    });

    renderCareers(filtered);
}


// Reset filters

function resetFilters() {

    $("career-search").value = "";
    $("career-category").value = "all";
    $("career-level").value = "all";

    renderCareers(careerData);
}


// Create modal sections

function createSection(title, content) {

    const section = createElement(
        "section",
        "profile-section"
    );

    section.appendChild(
        createElement("h3", "", title)
    );

    if (typeof content === "string") {

        section.appendChild(
            createElement("p", "", content)
        );

    } else {

        section.appendChild(content);

    }

    return section;
}


// Create responsibility list

function createResponsibilities(items) {

    const list = document.createElement("ul");

    items.forEach(item => {

        list.appendChild(
            createElement("li", "", item)
        );

    });

    return list;
}


// Create career pathway

function createPathway(items) {

    const pathway = createElement(
        "div",
        "pathway"
    );

    items.forEach((item, index) => {

        const step = createElement(
            "div",
            "pathway-step"
        );

        step.append(

            createElement(
                "span",
                "",
                "STAGE " + (index + 1)
            ),

            createElement(
                "strong",
                "",
                item
            )

        );

        pathway.appendChild(step);

    });

    return pathway;
}


// Open detailed career profile

function openCareerProfile(id) {

    const career = careerData.find(
        item => item.id === id
    );

    if (!career) return;

    previousFocus = document.activeElement;

    $("modal-title").textContent =
        career.title;

    $("modal-category").textContent =
        career.category;

    const content = $("modal-content");

    content.replaceChildren();

    content.append(

        createSection(
            "Career Overview",
            career.description
        ),

        createSection(
            "Education and Qualifications",
            career.education
        ),

        createSection(
            "Key Responsibilities",
            createResponsibilities(
                career.responsibilities
            )
        ),

        createSection(
            "Required Skills",
            createSkills(career.skills)
        ),

        createSection(
            "Illustrative Career Pathway",
            createPathway(career.pathway)
        ),

        createSection(
            "Important Information",
            "This profile is illustrative. Actual job requirements and career progression vary by employer and individual experience."
        )

    );

    $("career-modal").showModal();

    $("close-modal").focus();
}


// Initialize application

document.addEventListener("DOMContentLoaded", () => {

    renderCareers(careerData);

    $("career-search").addEventListener(
        "input",
        filterCareers
    );

    $("career-category").addEventListener(
        "change",
        filterCareers
    );

    $("career-level").addEventListener(
        "change",
        filterCareers
    );

    $("reset-careers").addEventListener(
        "click",
        resetFilters
    );

    $("close-modal").addEventListener(
        "click",
        () => $("career-modal").close()
    );

    $("career-modal").addEventListener(
        "close",
        () => previousFocus?.focus()
    );

    console.log(
        "CareerIQ career exploration loaded successfully."
    );

});
