// Job Database
const jobs = [
    {
        id: 19,
        title: "Python Intern",
        company: "Google",
        location: "Bangalore",
        salary: "₹15k/month",
        category: "IT",
        description: "Explore the core technologies powering Google's AI and data infrastructures. As a Python Intern, you will assist engineering teams in developing test frameworks and automating backend services.",
        requirements: "Python basics, familiarity with Git, understanding of data structures, currently pursuing a CS degree."
    },
    {
        id: 20,
        title: "Data Analyst Intern",
        company: "Microsoft",
        location: "Hyderabad",
        salary: "₹20k/month",
        category: "Data Science",
        description: "Analyze large datasets and present visualization reports directly to key product decision makers. Utilize SQL and PowerBI to find performance bottlenecks and user growth statistics.",
        requirements: "SQL knowledge, Excel proficiency, basic statistics, experience with PowerBI or Tableau is a plus."
    },
    {
        id: 21,
        title: "Frontend Intern",
        company: "Amazon",
        location: "Remote",
        salary: "₹18k/month",
        category: "Design",
        description: "Translate high-fidelity Figma mockups into interactive web elements for the retail catalog platform. Collaborate with UI design teams to establish highly performant user flows.",
        requirements: "HTML5, CSS3, JavaScript ES6 basics, familiarity with responsive layouts."
    },
    {
        id: 22,
        title: "AI Intern",
        company: "Infosys",
        location: "Pune",
        salary: "₹25k/month",
        category: "Data Science",
        description: "Assist research teams in tuning deep learning models and organizing training datasets for enterprise natural language processing solutions.",
        requirements: "Familiarity with PyTorch or TensorFlow, basic linear algebra, Python scripting."
    },
    {
        id: 1,
        title: "Frontend Developer",
        company: "Google",
        location: "Bangalore",
        salary: "₹10-15 LPA",
        category: "IT",
        description: "Work on responsive web applications for Google Cloud management interfaces. Implement modern UI/UX design paradigms and optimize component loading speeds.",
        requirements: "React or Vue.js experience, TypeScript proficiency, understanding of state management (Redux/Pinia)."
    },
    {
        id: 2,
        title: "Backend Developer",
        company: "Microsoft",
        location: "Hyderabad",
        salary: "₹12-18 LPA",
        category: "IT",
        description: "Scale Azure service microservices and design secure, reliable RESTful API structures. Optimize database query times and handle high throughput streaming logs.",
        requirements: "Node.js (Express) or C# ASP.NET, MongoDB or PostgreSQL experience, understanding of distributed caches (Redis)."
    },
    {
        id: 3,
        title: "Full Stack Developer",
        company: "Amazon",
        location: "Chennai",
        salary: "₹14-20 LPA",
        category: "IT",
        description: "Build robust logistics tracking features from database tables to interactive consumer interfaces. Focus on scaling data pipelines and optimizing system efficiency.",
        requirements: "Full stack knowledge (Node.js + React), AWS cloud services, CI/CD pipeline management, SQL databases."
    },
    {
        id: 4,
        title: "Software Engineer",
        company: "Infosys",
        location: "Pune",
        salary: "₹8-12 LPA",
        category: "IT",
        description: "Maintain core banking systems and migrate legacy code architectures to modern microservices networks. Engage directly in unit testing and design specifications.",
        requirements: "Java (Spring Boot) or C++, REST APIs, relational databases (Oracle/MySQL), excellent system design fundamentals."
    },
    {
        id: 5,
        title: "Cloud Engineer",
        company: "IBM",
        location: "Remote",
        salary: "₹12-16 LPA",
        category: "IT",
        description: "Manage hybrid cloud virtualization systems and automate cluster deployments using Terraform. Focus on container orchestration and site reliability engineering.",
        requirements: "Kubernetes, Docker, Terraform scripts, AWS or Azure certification, Linux scripting."
    },
    {
        id: 6,
        title: "Marketing Executive",
        company: "Amazon",
        location: "Mumbai",
        salary: "₹6-8 LPA",
        category: "Marketing",
        description: "Drive digital advertising campaigns for Prime Video promotions. Work alongside content creators and analyze monthly client acquisition costs.",
        requirements: "Marketing degree or equivalent experience, strong written communication, analytical skills for ad campaigns."
    },
    {
        id: 7,
        title: "SEO Specialist",
        company: "Wipro",
        location: "Hyderabad",
        salary: "₹7-9 LPA",
        category: "Marketing",
        description: "Boost organic search rankings for international e-commerce portfolios. Perform keyword research, build backlink networks, and audit landing page layouts.",
        requirements: "Google Analytics certification, experience with SEMrush or Ahrefs, basic HTML knowledge."
    },
    {
        id: 8,
        title: "Digital Marketer",
        company: "Accenture",
        location: "Remote",
        salary: "₹8-10 LPA",
        category: "Marketing",
        description: "Formulate cohesive marketing roadmaps covering social networks, email newsletters, and paid search funnels. Review dashboard conversion rates weekly.",
        requirements: "Social media ad management (Meta/Google), email campaign software, content creation experience."
    },
    {
        id: 9,
        title: "UI/UX Designer",
        company: "Adobe",
        location: "Pune",
        salary: "₹8-12 LPA",
        category: "Design",
        description: "Design high-fidelity interactive wireframes for creative cloud dashboard updates. Conduct user research tests and prototype interactive visual components.",
        requirements: "Figma master, Adobe XD experience, user testing experience, portfolio demonstrating complex interaction paradigms."
    },
    {
        id: 10,
        title: "Graphic Designer",
        company: "Canva",
        location: "Remote",
        salary: "₹7-10 LPA",
        category: "Design",
        description: "Craft vector templates, promotional illustrations, and creative assets to expand Canva's creator library. Engage with visual trends and format specifications.",
        requirements: "Adobe Illustrator/Photoshop, typography expertise, strong visual design portfolio."
    },
    {
        id: 11,
        title: "Financial Analyst",
        company: "Deloitte",
        location: "Mumbai",
        salary: "₹9-14 LPA",
        category: "Finance",
        description: "Provide comprehensive audits, cash flow predictions, and operational budget recommendations for client portfolios. Analyze company balance sheets and tax files.",
        requirements: "CA or MBA Finance, advanced financial modeling, knowledge of accounting standards."
    },
    {
        id: 12,
        title: "Investment Analyst",
        company: "KPMG",
        location: "Bangalore",
        salary: "₹10-15 LPA",
        category: "Finance",
        description: "Research market valuation trends and perform due diligence tests on startup investment proposals. Compile visual risk tables for management approval.",
        requirements: "CFA level 1 or higher, strong market analytics, excellent PowerPoint/Excel slide skills."
    },
    {
        id: 13,
        title: "Accountant",
        company: "EY",
        location: "Chennai",
        salary: "₹6-9 LPA",
        category: "Finance",
        description: "Review payroll disbursements, track ledger balances, and organize quarterly corporate tax forms. Ensure compliance with latest regional tax mandates.",
        requirements: "Bachelor's in Commerce, experience with Tally/ERP software, high numerical accuracy."
    },
    {
        id: 14,
        title: "HR Executive",
        company: "Infosys",
        location: "Hyderabad",
        salary: "₹5-8 LPA",
        category: "HR",
        description: "Coordinate new hire onboarding sessions, verify candidate identity documents, and manage employee benefit queries across regional offices.",
        requirements: "MBA in HR or equivalent, active listening, conflict resolution skills."
    },
    {
        id: 15,
        title: "Talent Acquisition Specialist",
        company: "TCS",
        location: "Bangalore",
        salary: "₹6-9 LPA",
        category: "HR",
        description: "Source qualified engineering candidates from tech portals, schedule initial screen calls, and coordinate final rounds with software directors.",
        requirements: "Candidate sourcing (LinkedIn Recruiter), technical term understanding, phone screening experience."
    },
    {
        id: 16,
        title: "Data Analyst",
        company: "Cognizant",
        location: "Pune",
        salary: "₹8-12 LPA",
        category: "Data Science",
        description: "Organize client database reports and construct query dashboards. Interpret metric anomalies and generate diagnostic graphs for senior management.",
        requirements: "SQL proficiency, Python (Pandas/NumPy), visualization libraries (Matplotlib/Seaborn)."
    },
    {
        id: 17,
        title: "Data Scientist",
        company: "Google",
        location: "Bangalore",
        salary: "₹18-25 LPA",
        category: "Data Science",
        description: "Research and implement custom classification systems to improve ad target rates. Clean and train high-dimensional models on secure database nodes.",
        requirements: "Master's or PhD in Statistics/CS, deep machine learning models, SQL, distributed computing systems (Spark)."
    },
    {
        id: 18,
        title: "ML Engineer",
        company: "Microsoft",
        location: "Remote",
        salary: "₹20-28 LPA",
        category: "Data Science",
        description: "Deploy large language models in server environments and manage model checkpoint pipelines. Focus on reducing inference lag times.",
        requirements: "PyTorch, CUDA programming basics, cloud GPU management, Docker containers."
    }
];

// Document Selectors
const jobsContainer = document.getElementById("jobsContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const jobCount = document.getElementById("jobCount");

const applyModal = document.getElementById("applyModal");
const loginModal = document.getElementById("loginModal");
const jobDetailsModal = document.getElementById("jobDetailsModal");
const postJobModal = document.getElementById("postJobModal");

const savedJobsList = document.getElementById("savedJobsList");
const userArea = document.getElementById("userArea");
const themeToggleBtn = document.getElementById("themeToggleBtn");

// Application States
let currentCategory = "All";
let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [1, 9, 16];

// Initialize UI
document.addEventListener("DOMContentLoaded", () => {
    // Theme Initial Load
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggleBtn.innerText = "☀️";
    } else {
        document.body.classList.remove("dark-theme");
        themeToggleBtn.innerText = "🌙";
    }

    checkAuthState();
    filterJobs();
});

// Render Job Cards
function renderJobs(jobList) {
    jobsContainer.innerHTML = "";
    jobCount.textContent = jobList.length;

    if (jobList.length === 0) {
        jobsContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
            <h3>No jobs match your criteria.</h3>
            <p>Try clearing your search query or choosing another category.</p>
        </div>`;
        updateSavedJobs();
        return;
    }

    jobList.forEach(job => {
        const saved = bookmarks.includes(job.id);
        const logo = job.company.charAt(0);
        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <div class="job-top">
                <div class="company-logo">${logo}</div>
                <div class="job-meta">
                    <div class="job-title" onclick="openJobDetailsModal(${job.id})" style="cursor: pointer; transition: color var(--transition-speed);">${job.title}</div>
                    <div class="company-name">${job.company}</div>
                </div>
            </div>
            <div class="job-details">
                <span class="job-tag">📍 ${job.location}</span>
                <span class="job-tag">💰 ${job.salary}</span>
                <span class="job-tag">💼 ${job.category}</span>
            </div>
            <div class="job-actions">
                <button class="bookmark-btn ${saved ? "saved" : ""}" onclick="toggleBookmark(${job.id})" title="${saved ? "Unsave job" : "Save job"}">
                    ${saved ? "★ Saved" : "☆ Save"}
                </button>
                <button class="apply-btn" onclick="openApplyModal('${job.title}')">
                    Apply Now
                </button>
            </div>
        `;

        jobsContainer.appendChild(card);
    });

    updateSavedJobs();
}

// Filter Jobs by Category and Search Query
function filterJobs() {
    let filtered = jobs;

    // Filter by tab category
    if (currentCategory !== "All") {
        filtered = filtered.filter(job => job.category === currentCategory);
    }

    // Filter by search query
    const search = searchInput.value.toLowerCase().trim();
    if (search !== "") {
        filtered = filtered.filter(job =>
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search) ||
            job.location.toLowerCase().includes(search)
        );
    }

    renderJobs(filtered);
}

// Search Actions (Trigger Filters, Scroll to section, Highlight Cards)
function executeSearch() {
    const searchValue = searchInput.value.toLowerCase().trim();
    
    // Filter and update list
    filterJobs();

    // Scroll to jobs section
    const jobsSection = document.getElementById("jobs");
    if (jobsSection) {
        jobsSection.scrollIntoView({ behavior: "smooth" });
    }

    // Highlight featured companies matching search
    document.querySelectorAll(".company-card").forEach(card => {
        card.classList.remove("highlight-company");
    });

    if (searchValue !== "") {
        const matches = ["google", "microsoft", "amazon", "deloitte", "infosys", "tcs"];
        matches.forEach(name => {
            if (searchValue.includes(name)) {
                const card = document.getElementById(`${name}-company`);
                if (card) {
                    card.classList.add("highlight-company");
                }
            }
        });
    }
}

// Event Listeners for Search
searchInput.addEventListener("input", filterJobs);
searchBtn.addEventListener("click", executeSearch);

// Keyboard Enter Search
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        executeSearch();
    }
});

// Category Tabs Selection
document.querySelectorAll(".category-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        filterJobs();
    });
});

// Toggle Save Bookmark Status
function toggleBookmark(id) {
    if (bookmarks.includes(id)) {
        bookmarks = bookmarks.filter(jobId => jobId !== id);
    } else {
        bookmarks.push(id);
    }

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    
    // Refresh lists
    filterJobs();
}
window.toggleBookmark = toggleBookmark;

// Update Saved Sidebar dynamically with full functional cards
function updateSavedJobs() {
    if (bookmarks.length === 0) {
        savedJobsList.innerHTML = '<p class="empty-save">No saved jobs yet.</p>';
        return;
    }

    savedJobsList.innerHTML = "";

    bookmarks.forEach(id => {
        const job = jobs.find(j => j.id === id);
        if (!job) return; // In case job doesn't exist anymore

        const card = document.createElement("div");
        card.className = "saved-item-card";

        card.innerHTML = `
            <div class="saved-item-info" onclick="openJobDetailsModal(${job.id})" style="cursor: pointer;">
                <strong>${job.title}</strong>
                <small>${job.company} • ${job.location}</small>
            </div>
            <div class="saved-item-actions">
                <button class="saved-apply-btn" onclick="openApplyModal('${job.title}')">
                    Apply
                </button>
                <button class="saved-remove-btn" onclick="toggleBookmark(${job.id})" title="Remove bookmark">
                    🗑️
                </button>
            </div>
        `;

        savedJobsList.appendChild(card);
    });
}

// Apply Job Modal Functions
function openApplyModal(jobTitle) {
    applyModal.style.display = "flex";
    document.getElementById("applyTitle").innerText = "Apply for " + jobTitle;
}
window.openApplyModal = openApplyModal;

document.getElementById("closeApply").addEventListener("click", () => {
    applyModal.style.display = "none";
});

document.getElementById("applyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully!");
    applyModal.style.display = "none";
    e.target.reset();
});

// User Auth State & Login Modal Functions
function checkAuthState() {
    const storedUser = localStorage.getItem("username");
    
    // Clear dynamic auth node if exists
    const existingProfile = userArea.querySelector(".user-profile");
    if (existingProfile) {
        existingProfile.remove();
    }

    if (storedUser) {
        // Hide standard login button
        document.getElementById("loginBtn").style.display = "none";

        // Create user profile dropdown or tag
        const profileDiv = document.createElement("div");
        profileDiv.className = "user-profile";
        profileDiv.innerHTML = `
            <span>👤 Welcome, <strong>${storedUser}</strong></span>
            <button class="logout-btn" onclick="logoutUser()">Logout</button>
        `;
        userArea.appendChild(profileDiv);
    } else {
        document.getElementById("loginBtn").style.display = "inline-block";
    }
}

function logoutUser() {
    localStorage.removeItem("username");
    checkAuthState();
}
window.logoutUser = logoutUser;

document.getElementById("loginBtn").addEventListener("click", () => {
    loginModal.style.display = "flex";
});

document.getElementById("closeLogin").addEventListener("click", () => {
    loginModal.style.display = "none";
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    localStorage.setItem("username", username);
    loginModal.style.display = "none";
    e.target.reset();
    checkAuthState();
});

// Job Details Modal Flow
function openJobDetailsModal(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    document.getElementById("detailsTitle").innerText = job.title;
    document.getElementById("detailsCompany").innerText = job.company;
    document.getElementById("detailsLocation").innerText = job.location;
    document.getElementById("detailsSalary").innerText = job.salary;
    
    const defaultDesc = `Join ${job.company} as a ${job.title}. We are seeking a qualified professional to contribute to our operations in ${job.location}. You will work with cutting-edge tools and collaborate with a global, cross-functional team of experts.`;
    const defaultReqs = `Relevant degree or equivalent experience, strong technical proficiency, excellent problem-solving abilities, and a collaborative mindset.`;
    
    document.getElementById("detailsDescription").innerText = job.description || defaultDesc;
    document.getElementById("detailsRequirements").innerText = job.requirements || defaultReqs;

    // Display Tags
    const tagsContainer = document.getElementById("detailsTags");
    tagsContainer.innerHTML = `
        <span class="job-tag">📍 ${job.location}</span>
        <span class="job-tag">💰 ${job.salary}</span>
        <span class="job-tag">💼 ${job.category}</span>
    `;

    // Apply Button Click inside Details Modal
    const applyBtn = document.getElementById("detailsApplyBtn");
    applyBtn.onclick = () => {
        jobDetailsModal.style.display = "none";
        openApplyModal(job.title);
    };

    // Bookmark/Save Button inside Details Modal
    const bookmarkBtn = document.getElementById("detailsBookmarkBtn");
    const isSaved = bookmarks.includes(job.id);
    bookmarkBtn.className = `bookmark-btn ${isSaved ? "saved" : ""}`;
    bookmarkBtn.innerHTML = isSaved ? "★ Saved" : "☆ Save Job";
    
    bookmarkBtn.onclick = () => {
        toggleBookmark(job.id);
        const nowSaved = bookmarks.includes(job.id);
        bookmarkBtn.className = `bookmark-btn ${nowSaved ? "saved" : ""}`;
        bookmarkBtn.innerHTML = nowSaved ? "★ Saved" : "☆ Save Job";
    };

    jobDetailsModal.style.display = "flex";
}
window.openJobDetailsModal = openJobDetailsModal;

document.getElementById("closeDetails").addEventListener("click", () => {
    jobDetailsModal.style.display = "none";
});

// Post a Job Modal Flow
const postJobBtn = document.getElementById("postJobBtn");
postJobBtn.addEventListener("click", () => {
    postJobModal.style.display = "flex";
});

document.getElementById("closePostJob").addEventListener("click", () => {
    postJobModal.style.display = "none";
});

document.getElementById("postJobForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("postTitle").value;
    const company = document.getElementById("postCompany").value;
    const category = document.getElementById("postCategory").value;
    const location = document.getElementById("postLocation").value;
    const salary = document.getElementById("postSalary").value;
    const description = document.getElementById("postDescription").value;
    const requirements = document.getElementById("postRequirements").value;

    const newId = jobs.length > 0 ? Math.max(...jobs.map(j => j.id)) + 1 : 1;

    // Add to local database
    jobs.unshift({
        id: newId,
        title,
        company,
        category,
        location,
        salary,
        description,
        requirements
    });

    alert("New Job Opportunity Posted Successfully!");
    postJobModal.style.display = "none";
    e.target.reset();

    // Re-render and filter immediately
    filterJobs();
});

// Theme Toggle Button Click Action
themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggleBtn.innerText = isDark ? "☀️" : "🌙";
});

// Close Modal on Overlay Click
window.addEventListener("click", (e) => {
    if (e.target === applyModal) applyModal.style.display = "none";
    if (e.target === loginModal) loginModal.style.display = "none";
    if (e.target === jobDetailsModal) jobDetailsModal.style.display = "none";
    if (e.target === postJobModal) postJobModal.style.display = "none";
});

// Top Skills Scroll function
function scrollToJobs() {
    const jobsSection = document.getElementById("jobs");
    if (jobsSection) {
        jobsSection.scrollIntoView({ behavior: "smooth" });
    }
}
window.scrollToJobs = scrollToJobs;

// AI Chat Assistant Redesign & Suggestions Implementation
const sendBtn = document.getElementById("sendBtn");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.querySelector(".chat-messages");

function sendMessage(text) {
    let question = text.trim();
    if (question === "") return;

    let answer = "Sorry, I don't understand that question yet. Try asking about 'resume tips', 'interview prep', 'in-demand skills' or 'Python'.";

    const normalized = question.toLowerCase();
    if (normalized.includes("resume")) {
        answer = "Make sure your resume is direct, concise (1 page if possible), and highlights specific achievements with quantifiable metrics.";
    } else if (normalized.includes("interview")) {
        answer = "Research the company values, prepare 3-4 structured STAR stories, and practice answering 'Tell me about yourself'.";
    } else if (normalized.includes("python")) {
        answer = "Python is extremely versatile and is widely used across AI, ML, Data Analytics, Backend APIs (Django/FastAPI), and scripting.";
    } else if (normalized.includes("skills") || normalized.includes("demand")) {
        answer = "Currently, SQL, Python, Cloud computing (AWS/Azure), React, and Machine Learning are among the highest in demand.";
    } else if (normalized.includes("best company") || normalized.includes("popular")) {
        answer = "Google, Microsoft, and Amazon are leading global employers, but check out growing startups for fast-tracked promotions and hands-on learning.";
    }

    // Append user message
    chatMessages.innerHTML += `<div class="chat-bubble user">${question}</div>`;
    
    // Append AI reply
    setTimeout(() => {
        chatMessages.innerHTML += `<div class="chat-bubble ai">${answer}</div>`;
        // Scroll chatbox to bottom
        const chatBox = document.querySelector(".chat-box");
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 250);

    chatInput.value = "";
    
    // Scroll chatbox to bottom immediately
    const chatBox = document.querySelector(".chat-box");
    chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener("click", () => {
    sendMessage(chatInput.value);
});

chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage(chatInput.value);
    }
});

// Quick suggestion chips binding
document.querySelectorAll(".suggestion-chip").forEach(chip => {
    chip.addEventListener("click", () => {
        sendMessage(chip.innerText);
    });
});