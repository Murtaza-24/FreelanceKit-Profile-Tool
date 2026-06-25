document.addEventListener('DOMContentLoaded', () => {

    // --- SVGs ---
    const svgs = {
        trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`,
        close: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
        link: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`
    };

    // --- Application State ---
    const state = {
        profile: {
            image: '',
            name: 'Alex Developer',
            rate: 65,
            title: 'Flutter & Firebase Expert',
            bio: 'I specialize in building high-performance, cross-platform mobile and web applications. With deep expertise in Flutter and Firebase, I deliver seamless user experiences and robust backend architectures tailored to your business needs.',
            skills: ['Flutter', 'Firebase', 'Dart', 'UI/UX Design'],
            experience: [
                { company: 'Freelance Developer', role: 'Mobile Architect', years: '2023 - Present' },
                { company: 'Tech Agency Co.', role: 'Frontend Engineer', years: '2020 - 2023' }
            ],
            portfolio: [
                { title: 'LaptopHarbor E-Commerce', desc: 'A complete mobile shop with real-time cart and payment gateway.', link: '#' }
            ]
        },
        proposal: {
            client: 'LaptopHarbor LLC',
            title: 'Cross-Platform E-Commerce App Development',
            desc: 'Development of a scalable mobile application using Flutter and Firebase, featuring user authentication, product catalog, cart management, and payment gateway integration.',
            start: new Date().toISOString().split('T')[0],
            duration: '6 Weeks',
            services: [
                { name: 'UI/UX Design & Prototyping', hours: 20, rate: 65 },
                { name: 'Flutter Frontend Development', hours: 60, rate: 65 },
                { name: 'Firebase Backend & Auth Setup', hours: 30, rate: 65 }
            ],
            terms: '50% Upfront, 50% on Completion',
            msg: 'Thank you for considering my services. I look forward to the possibility of working together to bring LaptopHarbor to life.'
        }
    };

    // --- Tab Navigation ---
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
        });
    });

    // --- Utility: Format Currency ---
    const formatMoney = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    // --- PROFILE BUILDER LOGIC ---
    
    // File Upload
    document.getElementById('profileImg').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                state.profile.image = e.target.result;
                document.getElementById('prevAvatar').style.backgroundImage = `url(${e.target.result})`;
            }
            reader.readAsDataURL(file);
        }
    });

    // Basic Inputs
    const bindProfileInput = (inputId, stateKey, prevId, isNumber = false) => {
        document.getElementById(inputId).addEventListener('input', (e) => {
            state.profile[stateKey] = isNumber ? Number(e.target.value) : e.target.value;
            document.getElementById(prevId).textContent = state.profile[stateKey];
            
            // Also sync proposal variables if it's name or title
            if(stateKey === 'name') renderProposalPreview();
            if(stateKey === 'title') renderProposalPreview();
        });
    };

    bindProfileInput('profName', 'name', 'prevName');
    bindProfileInput('profRate', 'rate', 'prevRate', true);
    bindProfileInput('profTitle', 'title', 'prevTitle');
    bindProfileInput('profBio', 'bio', 'prevBio');

    // Skills
    const renderSkills = () => {
        // Form
        document.getElementById('skillsTagContainer').innerHTML = state.profile.skills.map((skill, i) => `
            <div class="tag-badge">
                ${skill}
                <button onclick="window.app.removeSkill(${i})">${svgs.close}</button>
            </div>
        `).join('');
        // Preview
        document.getElementById('prevSkills').innerHTML = state.profile.skills.map(s => `<span>${s}</span>`).join('');
    };

    document.getElementById('addSkillBtn').addEventListener('click', () => {
        const input = document.getElementById('newSkillInput');
        if(input.value.trim()) {
            state.profile.skills.push(input.value.trim());
            input.value = '';
            renderSkills();
        }
    });

    // Experience
    const renderExperience = () => {
        // Form
        document.getElementById('experienceInputs').innerHTML = state.profile.experience.map((exp, i) => `
            <div class="dynamic-item-card">
                <button class="btn-icon-danger" onclick="window.app.removeExp(${i})">${svgs.trash}</button>
                <div class="form-group"><label>Company/Client</label><input type="text" value="${exp.company}" onchange="window.app.updateExp(${i}, 'company', this.value)"></div>
                <div class="form-row">
                    <div class="form-group mb-0"><label>Role</label><input type="text" value="${exp.role}" onchange="window.app.updateExp(${i}, 'role', this.value)"></div>
                    <div class="form-group mb-0"><label>Years</label><input type="text" value="${exp.years}" onchange="window.app.updateExp(${i}, 'years', this.value)"></div>
                </div>
            </div>
        `).join('');
        
        // Preview
        document.getElementById('prevExp').innerHTML = state.profile.experience.map(exp => `
            <div class="timeline-item">
                <h4>${exp.role}</h4>
                <div class="co-name">${exp.company}</div>
                <div class="duration">${exp.years}</div>
            </div>
        `).join('');
    };

    document.getElementById('addExpBtn').addEventListener('click', () => {
        state.profile.experience.push({ company: 'New Company', role: 'Role', years: 'Year' });
        renderExperience();
    });

    // Portfolio
    const renderPortfolio = () => {
        // Form
        document.getElementById('portfolioInputs').innerHTML = state.profile.portfolio.map((port, i) => `
            <div class="dynamic-item-card">
                <button class="btn-icon-danger" onclick="window.app.removePort(${i})">${svgs.trash}</button>
                <div class="form-group"><label>Project Title</label><input type="text" value="${port.title}" onchange="window.app.updatePort(${i}, 'title', this.value)"></div>
                <div class="form-group"><label>Description</label><input type="text" value="${port.desc}" onchange="window.app.updatePort(${i}, 'desc', this.value)"></div>
                <div class="form-group mb-0"><label>Link</label><input type="text" value="${port.link}" onchange="window.app.updatePort(${i}, 'link', this.value)"></div>
            </div>
        `).join('');

        // Preview
        document.getElementById('prevPort').innerHTML = state.profile.portfolio.map(port => `
            <div class="portfolio-card">
                <h4>${port.title}</h4>
                <p>${port.desc}</p>
                ${port.link ? `<a href="${port.link}" target="_blank">${svgs.link} View Project</a>` : ''}
            </div>
        `).join('');
    };

    document.getElementById('addPortBtn').addEventListener('click', () => {
        state.profile.portfolio.push({ title: 'New Project', desc: 'Description', link: '#' });
        renderPortfolio();
    });

    // --- PROPOSAL GENERATOR LOGIC ---

    const bindProposalInput = (inputId, stateKey, prevId) => {
        const el = document.getElementById(inputId);
        if(el) {
            if(stateKey === 'start') el.value = state.proposal.start; // Init date
            
            el.addEventListener('input', (e) => {
                state.proposal[stateKey] = e.target.value;
                document.getElementById(prevId).textContent = e.target.value;
            });
        }
    };

    bindProposalInput('propClient', 'client', 'docClient');
    bindProposalInput('propTitle', 'title', 'docTitle');
    bindProposalInput('propDesc', 'desc', 'docDesc');
    bindProposalInput('propStart', 'start', 'docStart');
    bindProposalInput('propDuration', 'duration', 'docDuration');
    bindProposalInput('propTerms', 'terms', 'docTerms');
    bindProposalInput('propMsg', 'msg', 'docMsg');

    // Itemized Services
    const renderServices = () => {
        // Form
        document.getElementById('servicesInputs').innerHTML = state.proposal.services.map((svc, i) => `
            <div class="ste-row">
                <input type="text" value="${svc.name}" onchange="window.app.updateSvc(${i}, 'name', this.value)">
                <input type="number" value="${svc.hours}" onchange="window.app.updateSvc(${i}, 'hours', this.value)">
                <input type="number" value="${svc.rate}" onchange="window.app.updateSvc(${i}, 'rate', this.value)">
                <button class="btn-icon-danger" onclick="window.app.removeSvc(${i})">${svgs.trash}</button>
            </div>
        `).join('');

        renderProposalPreview();
    };

    document.getElementById('addSvcBtn').addEventListener('click', () => {
        state.proposal.services.push({ name: 'New Service', hours: 0, rate: state.profile.rate });
        renderServices();
    });

    // Full Proposal Render
    const renderProposalPreview = () => {
        // Header info from Profile state
        document.getElementById('docMyName').textContent = state.profile.name;
        document.getElementById('docMyTitle').textContent = state.profile.title;
        document.getElementById('docDate').textContent = `Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`;

        let total = 0;
        document.getElementById('docTableBody').innerHTML = state.proposal.services.map(svc => {
            const lineTotal = svc.hours * svc.rate;
            total += lineTotal;
            return `
                <tr>
                    <td>${svc.name}</td>
                    <td class="text-right">${svc.hours}</td>
                    <td class="text-right">${formatMoney(svc.rate)}</td>
                    <td class="text-right">${formatMoney(lineTotal)}</td>
                </tr>
            `;
        }).join('');

        document.getElementById('docTotal').textContent = formatMoney(total);
    };

    // --- Global Methods attached to Window for inline handlers ---
    window.app = {
        // Skills
        removeSkill: (i) => { state.profile.skills.splice(i, 1); renderSkills(); },
        // Experience
        updateExp: (i, key, val) => { state.profile.experience[i][key] = val; renderExperience(); },
        removeExp: (i) => { state.profile.experience.splice(i, 1); renderExperience(); },
        // Portfolio
        updatePort: (i, key, val) => { state.profile.portfolio[i][key] = val; renderPortfolio(); },
        removePort: (i) => { state.profile.portfolio.splice(i, 1); renderPortfolio(); },
        // Services
        updateSvc: (i, key, val) => { 
            state.proposal.services[i][key] = key === 'name' ? val : Number(val); 
            renderServices(); 
        },
        removeSvc: (i) => { state.proposal.services.splice(i, 1); renderServices(); }
    };

    // Initial Renders
    renderSkills();
    renderExperience();
    renderPortfolio();
    renderServices();

});