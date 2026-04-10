const jobs = [
    { id: 1, company: "Mobile First Corp", title: "React Native Developer", meta: "Remote • Full-time • $130k - $175k", desc: "Build cross-platform mobile applications using React Native for millions of users." },
    { id: 2, company: "WebFlow Agency", title: "Web Designer & Developer", meta: "LA • Part-time • $80k - $120k", desc: "Create stunning web experiences for high-profile clients with modern trends." },
    { id: 3, company: "DataViz Solutions", title: "Data Visualization Specialist", meta: "Boston • Full-time • $125k - $165k", desc: "Transform complex data into compelling visualizations using D3.js and React." },
    { id: 4, company: "CloudFirst Inc", title: "Backend Developer", meta: "Seattle • Full-time • $140k - $190k", desc: "Design and maintain scalable backend systems using Python and AWS infrastructure." },
    { id: 5, company: "Innovation Labs", title: "UI/UX Engineer", meta: "Austin • Full-time • $110k - $150k", desc: "Create beautiful and functional user interfaces for our suite of products." },
    { id: 6, company: "MegaCorp Solutions", title: "JavaScript Developer", meta: "NY • Full-time • $130k - $170k", desc: "Build enterprise applications with JavaScript and modern frameworks." },
    { id: 7, company: "StartupXYZ", title: "Full Stack Engineer", meta: "Remote • Full-time • $120k - $160k", desc: "Join our fast-growing startup and work on our core platform using Node.js." },
    { id: 8, company: "TechCorp Industries", title: "Senior Frontend Developer", meta: "SF • Full-time • $130k - $175k", desc: "Build scalable web applications using React, TypeScript and modern tools." }
];

let tracker = JSON.parse(localStorage.getItem('jobTracker')) || {};

function render() {
    const grid = document.getElementById('job-grid');
    const filter = document.querySelector('.filter-btn.active').dataset.filter;
    grid.innerHTML = '';

    const filtered = jobs.filter(j => filter === 'all' ? true : tracker[j.id] === filter);

    filtered.forEach(job => {
        const status = tracker[job.id] || 'none';
        const card = document.createElement('div');
        card.className = `job-card status-${status}`;
        card.innerHTML = `
            <span class="company-tag">${job.company}</span>
            <h3 class="job-title">${job.title}</h3>
            <div class="job-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${job.meta.split('•')[0]}</span>
                <span><i class="fas fa-clock"></i> ${job.meta.split('•')[1]}</span>
            </div>
            <p class="job-desc">${job.desc}</p>
            <div class="card-actions">
                <button onclick="setStatus(${job.id}, 'interviewed')" class="btn btn-int">
                    <i class="fas fa-check"></i> Interview
                </button>
                <button onclick="setStatus(${job.id}, 'rejected')" class="btn btn-rej">
                    <i class="fas fa-times"></i> Rejected
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
    updateStats();
}

function setStatus(id, status) {
    tracker[id] = status;
    localStorage.setItem('jobTracker', JSON.stringify(tracker));
    render();
}

function updateStats() {
    const vals = Object.values(tracker);
    document.getElementById('total-count').innerText = vals.length;
    document.getElementById('interview-count').innerText = vals.filter(v => v === 'interviewed').length;
    document.getElementById('rejected-count').innerText = vals.filter(v => v === 'rejected').length;
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        render();
    };
});

render();