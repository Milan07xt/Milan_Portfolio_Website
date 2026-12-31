(function () {
  'use strict';

  const allowedFonts = new Set([
    'Plus Jakarta Sans',
    'Inter',
    'Poppins',
    'Roboto',
    'Space Grotesk'
  ]);

  let lastAppliedContentHash = '';

  function safeLink(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' || url.protocol === 'http:';
    } catch (error) {
      return false;
    }
  }

  function setProfile(content) {
    const profile = content.profile;
    if (!profile) return;

    document.querySelectorAll('[data-profile-field]').forEach(element => {
      const field = element.dataset.profileField;
      let value = profile[field];
      if (field === 'instagramHandle' && profile.instagram) {
        value = new URL(profile.instagram).pathname.split('/').filter(Boolean)[0];
        value = value ? `@${value}` : profile.instagram;
      }
      if (field === 'github' && profile.github) {
        value = new URL(profile.github).pathname.split('/').filter(Boolean)[0];
        value = value ? `@${value}` : profile.github;
      }
      if (field === 'linkedin' && profile.linkedin) {
        value = new URL(profile.linkedin).pathname.split('/').filter(Boolean).pop();
      }

      if (value !== undefined && value !== null) {
        if (field === 'headline') {
          element.innerHTML = value.replace(/(clean,\s*scalable)/gi, '<em>$1</em>');
        } else {
          element.textContent = value;
        }
      }
    });

    document.querySelectorAll('[data-profile-link]').forEach(element => {
      const field = element.dataset.profileLink;
      let value = profile[field];
      if (field === 'email' && profile.email) value = `mailto:${profile.email}`;
      if (field === 'phone' && profile.phone) {
        const digits = profile.phone.replace(/\D/g, '');
        value = element.getAttribute('aria-label') === 'WhatsApp'
          ? `https://wa.me/${digits}`
          : `tel:${profile.phone}`;
      }
      if (value && safeLink(value)) {
        element.href = value;
        if (element.target === '_blank') element.rel = 'noopener noreferrer';
      }
    });

    const roleBadges = document.querySelectorAll('[data-profile-role]');
    roleBadges.forEach(roleBadge => {
      if (profile.role) {
        const dot = roleBadge.querySelector('.badge-dot');
        roleBadge.replaceChildren();
        if (dot) roleBadge.appendChild(dot);
        roleBadge.appendChild(document.createTextNode(` ${profile.role.toUpperCase()}`));
      }
    });

    document.querySelectorAll('[data-profile-image]').forEach(profileImg => {
      if (profile.profileImage) {
        profileImg.src = profile.profileImage;
        profileImg.alt = `${profile.name} - ${profile.role}`;
      }
    });

    // Detailed About Me Bio & Education / Projects Summaries
    if (profile.aboutBio) {
      const aboutFirstP = document.querySelector('.about-bio p');
      if (aboutFirstP) aboutFirstP.textContent = profile.aboutBio;
    }

    if (Array.isArray(content.education) && content.education.length > 0) {
      const miniList = document.querySelector('#about .about-mini-list');
      if (miniList) {
        miniList.replaceChildren(...content.education.map(edu => {
          const li = document.createElement('li');
          const strong = document.createElement('strong');
          strong.textContent = edu.degree || 'Qualification';
          const em = document.createElement('em');
          const meta = [edu.period, edu.duration || edu.status].filter(Boolean).join(' · ');
          em.textContent = meta ? ` (${meta})` : '';
          li.append(strong, document.createTextNode(` — ${edu.institution || ''}`), em);
          return li;
        }));
      }
      const eduHead = document.querySelector('#about .about-mini-box:first-child .about-mini-head span');
      if (eduHead) {
        eduHead.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> Education Summary (${content.education.length} Levels)`;
      }
    }

    if (Array.isArray(content.projects) && content.projects.length > 0) {
      const projChips = document.querySelector('#about .about-proj-chips');
      if (projChips) {
        projChips.replaceChildren(...content.projects.map(proj => {
          const a = document.createElement('a');
          a.href = '#projects';
          a.className = 'about-proj-chip';
          const iconClass = /^fa-[a-z0-9-]+$/.test(proj.icon || '') ? proj.icon : 'fa-code';
          const iconEl = document.createElement('i');
          iconEl.className = `fa-solid ${iconClass}`;
          a.append(iconEl, document.createTextNode(` ${proj.title || 'Project'}`));
          return a;
        }));
      }
      const projHead = document.querySelector('#about .about-mini-box:nth-child(2) .about-mini-head span');
      if (projHead) {
        projHead.innerHTML = `<i class="fa-solid fa-laptop-code"></i> Projects Summary (${content.projects.length} Built)`;
      }
    }

    // Resume Download Links
    if (profile.resumeUrl) {
      document.querySelectorAll('a[href*="Resume.pdf"], a[download]').forEach(el => {
        el.href = profile.resumeUrl;
      });
    }

    // Recruiter Avatar
    if (profile.avatarImage) {
      document.querySelectorAll('.recruiter-avatar img').forEach(el => {
        el.src = profile.avatarImage;
      });
    }

    // Recruiter Mode Overlay Highlights (Auto Edit, Update & Delete)
    const r = content.recruiter || {};

    // 1. Recruiter Role Subtitle
    const roleEl = document.querySelector('.recruiter-role');
    if (roleEl) {
      if (r.role && r.role.trim()) {
        roleEl.textContent = r.role.trim();
        roleEl.hidden = false;
      } else {
        roleEl.textContent = '';
        roleEl.hidden = true;
      }
    }

    // 2. Professional Summary / Pitch
    const summaryCard = document.getElementById('recruiterSummaryCard');
    const summaryText = document.getElementById('recruiterSummaryText');
    if (summaryCard && summaryText) {
      if (r.summary && r.summary.trim()) {
        summaryText.textContent = r.summary.trim();
        summaryCard.hidden = false;
      } else {
        summaryText.textContent = '';
        summaryCard.hidden = true;
      }
    }

    // 3. Core Skills Highlight
    const chipsEl = document.getElementById('recruiterChips') || document.querySelector('.recruiter-chips');
    const skillsBlock = document.getElementById('recruiterBlockSkills');
    if (chipsEl) {
      chipsEl.replaceChildren();
      const rawSkills = r.coreSkills ? r.coreSkills.split(',').map(s => s.trim()).filter(Boolean) : [];
      if (rawSkills.length > 0) {
        rawSkills.forEach(s => {
          const chip = document.createElement('span');
          const slug = s.toLowerCase().replace(/[^a-z0-9]/g, '');
          chip.className = `rc-chip ${slug}`;
          chip.textContent = s;
          chipsEl.appendChild(chip);
        });
        if (skillsBlock) skillsBlock.hidden = false;
      } else {
        if (skillsBlock) skillsBlock.hidden = true;
      }
    }

    // 4. Best Projects Highlight
    const projListEl = document.getElementById('recruiterProjectsList') || document.querySelector('.recruiter-projects-list');
    const projBlock = document.getElementById('recruiterBlockProjects');
    if (projListEl) {
      projListEl.replaceChildren();
      const rawProjects = r.bestProjects ? r.bestProjects.split(',').map(p => p.trim()).filter(Boolean) : [];
      if (rawProjects.length > 0) {
        rawProjects.forEach(p => {
          const li = document.createElement('li');
          li.innerHTML = `<i class="fa-solid fa-circle" style="color:#3776AB;font-size:8px"></i> <strong>${p}</strong>`;
          projListEl.appendChild(li);
        });
        if (projBlock) projBlock.hidden = false;
      } else {
        if (projBlock) projBlock.hidden = true;
      }
    }

    // 5. Education Note
    const eduText = document.getElementById('recruiterEducationText');
    const eduBlock = document.getElementById('recruiterBlockEducation');
    if (eduText) {
      if (r.educationNote && r.educationNote.trim()) {
        eduText.innerHTML = r.educationNote.trim().replace(/\n/g, '<br>');
        if (eduBlock) eduBlock.hidden = false;
      } else {
        eduText.textContent = '';
        if (eduBlock) eduBlock.hidden = true;
      }
    }

    // 6. Certifications Note
    const certText = document.getElementById('recruiterCertificationsText');
    const certBlock = document.getElementById('recruiterBlockCertifications');
    if (certText) {
      if (r.certificationsNote && r.certificationsNote.trim()) {
        certText.innerHTML = r.certificationsNote.trim().replace(/\n/g, '<br>');
        if (certBlock) certBlock.hidden = false;
      } else {
        certText.textContent = '';
        if (certBlock) certBlock.hidden = true;
      }
    }
  if (profile.name && profile.role) {
      document.title = `${profile.name} | ${profile.role}`;
    }
    const description = document.querySelector('meta[name="description"]');
    if (description && profile.bio) {
      description.content = profile.bio;
    }
  }

  function createAction(url, label, icon, primary) {
    if (!url || !safeLink(url)) return null;
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = `proj-btn ${primary ? 'proj-btn-primary' : 'proj-btn-ghost'}`;
    const iconElement = document.createElement('i');
    iconElement.className = icon;
    link.append(iconElement, document.createTextNode(` ${label}`));
    return link;
  }

  /* Dynamic Experience Renderer */
  function renderExperiences(experiences) {
    const timeline = document.querySelector('#experience .timeline');
    if (!timeline || !Array.isArray(experiences) || experiences.length === 0) return;
    timeline.replaceChildren();

    const track = document.createElement('div');
    track.className = 'timeline-track';
    timeline.appendChild(track);

    const icons = {
      'internship': 'fa-solid fa-briefcase',
      'freelance': 'fa-solid fa-code',
      'academic': 'fa-solid fa-graduation-cap',
      'full-time': 'fa-solid fa-building'
    };

    experiences.forEach((exp, i) => {
      const item = document.createElement('div');
      item.className = 'timeline-item reveal-up revealed';
      item.style.setProperty('--delay', `${i * 0.1}s`);

      const dot = document.createElement('div');
      dot.className = 'timeline-dot';
      const typeKey = (exp.type || '').toLowerCase().includes('intern')
        ? 'internship'
        : ((exp.type || '').toLowerCase().includes('freelance') ? 'freelance' : ((exp.type || '').toLowerCase().includes('academic') ? 'academic' : ''));
      const iconClass = icons[typeKey] || 'fa-solid fa-briefcase';
      dot.innerHTML = `<i class="${iconClass}"></i>`;

      const content = document.createElement('div');
      content.className = 'timeline-content glass-card';

      const header = document.createElement('div');
      header.className = 'timeline-header';
      header.innerHTML = `
        <span class="timeline-period">${exp.period || ''}</span>
        <span class="timeline-type ${typeKey}">${exp.type || 'Experience'}</span>
      `;

      const role = document.createElement('h3');
      role.className = 'timeline-role';
      role.textContent = exp.role || '';

      const org = document.createElement('h4');
      org.className = 'timeline-org';
      org.textContent = exp.company || '';

      const desc = document.createElement('p');
      desc.className = 'timeline-desc';
      desc.textContent = exp.description || '';

      const techWrap = document.createElement('div');
      techWrap.className = 'timeline-tech';
      (exp.technologies || []).forEach(t => {
        const span = document.createElement('span');
        span.textContent = t;
        techWrap.appendChild(span);
      });

      content.append(header, role, org, desc, techWrap);
      item.append(dot, content);
      timeline.appendChild(item);
    });
  }

  /* Dynamic Education Renderer */
  function renderEducation(educationList) {
    const container = document.querySelector('#education .timeline-container');
    if (!container || !Array.isArray(educationList) || educationList.length === 0) return;
    container.replaceChildren();

    const line = document.createElement('div');
    line.className = 'timeline-line animate';
    container.appendChild(line);

    const themes = [
      { color: '#8B5CF6', badge: 'purple', icon: 'fa-solid fa-graduation-cap' },
      { color: '#3B82F6', badge: 'blue', icon: 'fa-solid fa-graduation-cap' },
      { color: '#F59E0B', badge: 'orange', icon: 'fa-solid fa-book-open', cssVar: 'var(--edu-orange)' },
      { color: '#10B981', badge: 'green', icon: 'fa-solid fa-file-contract', cssVar: 'var(--edu-green)' }
    ];

    const semScores = [
      { sem: 'Sem-1', val: '6.83', pct: 68.3 },
      { sem: 'Sem-2', val: '5.67', pct: 56.7 },
      { sem: 'Sem-3', val: '6.09', pct: 60.9 },
      { sem: 'Sem-4', val: '6.36', pct: 63.6 },
      { sem: 'Sem-5', val: '6.45', pct: 64.5 },
      { sem: 'Sem-6', val: '6.67', pct: 66.7 }
    ];

    educationList.forEach((edu, index) => {
      const item = document.createElement('div');
      const statusClass = (edu.status || '').toLowerCase() === 'pursuing' ? 'pursuing' : 'completed';
      item.className = 'timeline-item reveal-up revealed';
      item.dataset.eduStatus = statusClass;
      const theme = themes[index % themes.length];
      item.style.cssText = `--delay:${(index + 1) * 0.1}s; --theme-color: ${theme.color};`;

      const node = document.createElement('div');
      node.className = 'timeline-node';
      node.textContent = String(index + 1).padStart(2, '0');

      const card = document.createElement('div');
      card.className = 'edu-card glass-card';

      const badgeColor = theme.badge;
      const isBsc = edu.id === 'edu-bsc' || /bachelor of science|b\.?\s*sc/i.test(edu.degree || '');
      const pctMatch = String((edu.duration || '') + ' ' + (edu.description || '')).match(/(\d+(?:\.\d+)?)\s*%/);

      let rightWidgetHtml = '';
      if (isBsc) {
        rightWidgetHtml = `
          <div class="edu-card-right">
            <div class="cgpa-graph-container">
              <h4 class="cgpa-graph-title">Semester Performance</h4>
              <div class="cgpa-graph">
                ${semScores.map((s, barIdx) => `
                  <div class="cgpa-bar-wrap" style="--bar-i: ${barIdx};">
                    <div class="cgpa-value">${s.val}</div>
                    <div class="cgpa-bar">
                      <div class="cgpa-fill" style="height: ${s.pct}%;"></div>
                    </div>
                    <div class="cgpa-label">${s.sem}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      } else if (pctMatch) {
        const pctVal = pctMatch[1];
        const isHsc = edu.id === 'edu-hsc' || /hsc|12th|higher secondary/i.test((edu.degree || '') + ' ' + (edu.mode || ''));
        const circleColor = isHsc ? 'orange' : 'green';
        const strokeColor = isHsc ? 'var(--edu-orange)' : 'var(--edu-green)';
        const trendTag = isHsc
          ? '<span class="tag orange">Great Performance! <i class="fa-solid fa-star"></i></span>'
          : '<span class="tag green">Keep Growing! <i class="fa-solid fa-seedling"></i></span>';
        const pathD = isHsc
          ? 'M10,40 Q30,20 50,30 T90,50 T130,20 T170,10 T190,20'
          : 'M10,50 Q40,30 70,40 T130,20 T160,30 T190,10';

        rightWidgetHtml = `
          <div class="edu-card-right">
            <div class="score-display">
              <div class="score-circle ${circleColor}">
                <div class="score-text">
                  <span class="num">${pctVal}<span class="pct">%</span></span>
                  <span class="lbl">Percentage</span>
                </div>
              </div>
              <div class="score-graph">
                <div class="graph-header">Performance Trend ${trendTag}</div>
                <svg viewBox="0 0 200 60" class="trend-line ${circleColor}">
                  <path d="${pathD}" fill="none" stroke="${strokeColor}" stroke-width="2"/>
                  <circle cx="10" cy="${isHsc ? 40 : 50}" r="3" fill="${strokeColor}"/>
                  <circle cx="${isHsc ? 50 : 70}" cy="${isHsc ? 30 : 40}" r="3" fill="${strokeColor}"/>
                  <circle cx="130" cy="20" r="3" fill="${strokeColor}"/>
                  <circle cx="${isHsc ? 170 : 160}" cy="${isHsc ? 10 : 30}" r="3" fill="${strokeColor}"/>
                  <circle cx="190" cy="${isHsc ? 20 : 10}" r="3" fill="${strokeColor}"/>
                </svg>
              </div>
            </div>
          </div>
        `;
      }

      const rawDuration = String(edu.duration || '').trim();
      const rawMode = String(edu.mode || 'Regular').trim();
      const cleanMode = rawMode.includes('·')
        ? rawMode.split('·').pop().replace(/\s*Mode$/i, '').trim()
        : rawMode.replace(/^(Higher Secondary|Secondary School)\s*\(([^)]+)\)$/i, '$2 · GSEB');
      const statusTitle = statusClass === 'pursuing' ? 'Pursuing' : 'Completed';
      const detailBoxes = [];

      if (/CGPA:/i.test(rawDuration) && rawDuration.includes('·')) {
        const [durPart, resPart] = rawDuration.split('·').map(s => s.trim());
        const cgpaVal = resPart.replace(/^CGPA:\s*/i, '').trim();
        detailBoxes.push({ icon: 'fa-regular fa-calendar', label: 'Duration', val: durPart });
        detailBoxes.push({ icon: 'fa-solid fa-award', label: 'Result', val: `${cgpaVal} CGPA` });
        detailBoxes.push({ icon: 'fa-solid fa-book-open', label: 'Mode', val: cleanMode || 'Regular' });
        detailBoxes.push({ icon: 'fa-solid fa-graduation-cap', label: 'Status', val: statusTitle });
      } else if (/^Result:/i.test(rawDuration)) {
        const resVal = rawDuration.replace(/^Result:\s*/i, '').trim();
        detailBoxes.push({ icon: 'fa-solid fa-award', label: 'Result', val: resVal });
        detailBoxes.push({ icon: 'fa-solid fa-book-open', label: 'Level', val: cleanMode || 'Completed' });
        detailBoxes.push({ icon: 'fa-solid fa-graduation-cap', label: 'Status', val: statusTitle });
      } else {
        const durVal = rawDuration.replace(/^Duration:\s*/i, '').trim();
        if (durVal) detailBoxes.push({ icon: 'fa-regular fa-calendar', label: 'Duration', val: durVal });
        detailBoxes.push({ icon: 'fa-solid fa-book-open', label: 'Mode', val: cleanMode || 'Regular' });
        detailBoxes.push({ icon: 'fa-solid fa-graduation-cap', label: 'Status', val: statusTitle });
      }

      card.innerHTML = `
        <div class="edu-card-left">
          <div class="edu-card-badge ${badgeColor}">
            <i class="${theme.icon}"></i>
            <div class="badge-time"><i class="${statusClass === 'pursuing' ? 'fa-regular fa-clock' : 'fa-solid fa-circle-check'}"></i></div>
          </div>
          <div class="edu-card-year">${edu.period || ''}</div>
          <div class="edu-status-badge ${statusClass}">${(edu.status || 'COMPLETED').toUpperCase()}</div>
          <div class="edu-label">${edu.mode || 'Degree'}</div>
        </div>
        <div class="edu-card-middle">
          <div class="top-badge-row">
            <h3 class="edu-card-degree">${edu.degree || ''}</h3>
            ${statusClass === 'pursuing'
              ? '<div class="top-status-badge purple"><i class="fa-regular fa-clock"></i> Pursuing</div>'
              : '<div class="top-status-badge green"><i class="fa-solid fa-check"></i> Completed</div>'}
          </div>
          <div class="edu-card-school">${edu.institution || ''}</div>
          <p class="edu-desc">${edu.description || ''}</p>
          ${detailBoxes.length ? `
            <div class="edu-details-row">
              ${detailBoxes.map(b => `<div class="detail-item"><i class="${b.icon}"></i><div><span>${b.label}</span><strong>${b.val}</strong></div></div>`).join('')}
            </div>
          ` : ''}
        </div>
        ${rightWidgetHtml}
      `;

      item.append(node, card);
      container.appendChild(item);
    });

    // Update Pursuing / Completed counts in filter tabs & summary cards
    const pursuingCount = educationList.filter(e => (e.status || '').toLowerCase() === 'pursuing').length;
    const completedCount = educationList.length - pursuingCount;
    const activeFilterBtn = document.querySelector('[data-edu-filter].active');
    const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.eduFilter : 'all';

    document.querySelectorAll('[data-edu-filter]').forEach(btn => {
      const f = btn.dataset.eduFilter;
      const count = f === 'all' ? educationList.length : (f === 'pursuing' ? pursuingCount : (f === 'completed' ? completedCount : null));
      if (count === null) return;
      const badge = btn.querySelector('.fp-count');
      if (badge) badge.textContent = String(count);
      else if (f === 'all') btn.textContent = `All Education (${count})`;
      else if (f === 'pursuing') btn.textContent = `Pursuing (${count})`;
      else if (f === 'completed') btn.textContent = `Completed (${count})`;
    });

    if (activeFilter && activeFilter !== 'all') {
      container.querySelectorAll('.timeline-item').forEach(item => {
        item.classList.toggle('hidden', item.dataset.eduStatus !== activeFilter);
      });
    }

    const summaryDeg = document.querySelector('#education .academic-summary .summary-item:first-child .sum-text');
    if (summaryDeg) {
      summaryDeg.innerHTML = `<strong>${educationList.length} <span>Qualifications</span></strong><span>${completedCount} Completed</span><span class="purple-text">${pursuingCount} Pursuing</span>`;
    }

    const summaryLevels = document.querySelector('#education .academic-summary .summary-item:nth-child(2) .sum-text');
    if (summaryLevels) {
      summaryLevels.innerHTML = `<strong>${educationList.length} <span>Academic Levels</span></strong><span>10th, 12th, Graduation,</span><span>Post Graduation</span>`;
    }

    const levelsGrid = document.getElementById('academicLevelsGrid');
    if (levelsGrid) {
      levelsGrid.replaceChildren();
      const levelMeta = [
        { tag: 'Post Graduation', color: 'purple', icon: 'fa-solid fa-graduation-cap' },
        { tag: 'Graduation', color: 'blue', icon: 'fa-solid fa-user-graduate' },
        { tag: '12th (HSC)', color: 'orange', icon: 'fa-solid fa-book-open' },
        { tag: '10th (SSC)', color: 'green', icon: 'fa-solid fa-file-contract' }
      ];

      educationList.forEach((edu, idx) => {
        const statusClass = (edu.status || '').toLowerCase() === 'pursuing' ? 'pursuing' : 'completed';
        const degText = `${edu.degree || ''} ${edu.mode || ''}`.toLowerCase();
        let meta = levelMeta[idx % levelMeta.length];
        if (/master|m\.?\s*sc|post graduation/i.test(degText)) meta = levelMeta[0];
        else if (/bachelor|b\.?\s*sc|graduation/i.test(degText) && !/higher secondary/i.test(degText)) meta = levelMeta[1];
        else if (/hsc|12th|higher secondary/i.test(degText)) meta = levelMeta[2];
        else if (/ssc|10th|secondary school/i.test(degText)) meta = levelMeta[3];

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `academic-level-card glass-card level-${meta.color}`;
        btn.style.setProperty('--level-i', String(idx));
        btn.dataset.eduIndex = String(idx);
        btn.innerHTML = `
          <div class="alc-top">
            <span class="alc-badge ${meta.color}"><i class="${meta.icon}"></i> ${meta.tag}</span>
            <span class="alc-status ${statusClass}">${(edu.status || 'COMPLETED').toUpperCase()}</span>
          </div>
          <strong class="alc-degree">${edu.degree || ''}</strong>
          <div class="alc-school">${edu.institution || ''}</div>
          <div class="alc-meta">
            <span><i class="fa-regular fa-calendar"></i> ${edu.period || ''}</span>
            ${edu.duration ? `<span><i class="fa-solid fa-award"></i> ${edu.duration}</span>` : ''}
            ${edu.mode ? `<span><i class="fa-solid fa-book-open"></i> ${edu.mode}</span>` : ''}
          </div>
        `;
        btn.addEventListener('click', () => {
          const allFilterBtn = document.querySelector('[data-edu-filter="all"]');
          if (allFilterBtn && !allFilterBtn.classList.contains('active')) {
            allFilterBtn.click();
          }
          const targetCard = container.querySelectorAll('.timeline-item')[idx];
          if (targetCard) {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetCard.classList.add('edu-highlight-flash');
            setTimeout(() => targetCard.classList.remove('edu-highlight-flash'), 1400);
          }
        });
        levelsGrid.appendChild(btn);
      });
    }
  }

  /* Dynamic Skills Galaxy Renderer */
  function renderSkills(skillsList) {
    const galaxy = document.getElementById('skillsGalaxy');
    if (!galaxy || !Array.isArray(skillsList) || skillsList.length === 0) return;

    const center = galaxy.querySelector('.galaxy-center');
    galaxy.replaceChildren();
    if (center) galaxy.appendChild(center);

    skillsList.forEach((skill, index) => {
      const node = document.createElement('div');
      node.className = `skill-node sn-${(index % 9) + 1}`;
      node.dataset.skill = skill.name || '';
      node.dataset.level = skill.level || '';
      node.dataset.desc = skill.category || '';

      const inner = document.createElement('div');
      inner.className = 'node-inner';

      if (skill.icon && skill.icon.startsWith('http')) {
        inner.innerHTML = `<img src="${skill.icon}" alt="${skill.name}" width="28" height="28"><span>${skill.name}</span>`;
      } else if (skill.icon && skill.icon.includes('fa-')) {
        inner.innerHTML = `<i class="${skill.icon}" style="font-size:22px"></i><span>${skill.name}</span>`;
      } else {
        inner.innerHTML = `<i class="fa-solid fa-code" style="font-size:22px"></i><span>${skill.name}</span>`;
      }

      const tooltip = document.createElement('div');
      tooltip.className = 'node-tooltip';
      tooltip.textContent = `${skill.name} • ${skill.level || 'Proficient'} · ${skill.category || 'Skill'}`;

      node.append(inner, tooltip);
      galaxy.appendChild(node);
    });

    const chipsRow = document.querySelector('.skills-chips-row');
    if (chipsRow) {
      chipsRow.replaceChildren();
      skillsList.forEach(skill => {
        const chip = document.createElement('span');
        chip.className = 'skill-chip';
        if (skill.icon && skill.icon.startsWith('http')) {
          chip.innerHTML = `<img src="${skill.icon}" width="16" height="16" alt=""> ${skill.name}`;
        } else if (skill.icon && skill.icon.includes('fa-')) {
          chip.innerHTML = `<i class="${skill.icon}"></i> ${skill.name}`;
        } else {
          chip.textContent = skill.name;
        }
        chipsRow.appendChild(chip);
      });
    }
  }

  /* Dynamic Certificates Renderer */
  function renderCertificates(certList) {
    const grid = document.getElementById('certGrid');
    if (!grid || !Array.isArray(certList) || certList.length === 0) return;
    const activeFilterBtn = document.querySelector('[data-cert-filter].active');
    const activeFilter = activeFilterBtn ? (activeFilterBtn.dataset.certFilter || 'all').toLowerCase() : 'all';
    grid.replaceChildren();

    certList.forEach((cert, index) => {
      const card = document.createElement('div');
      const cardTags = (cert.category || 'other').toLowerCase();
      card.className = 'cert-card glass-card reveal-up revealed';
      card.dataset.certTags = cardTags;
      if (activeFilter !== 'all' && !cardTags.includes(activeFilter)) {
        card.classList.add('hidden');
      }
      card.style.setProperty('--delay', `${(index * 0.05).toFixed(2)}s`);

      const imgWrap = document.createElement('div');
      imgWrap.className = 'cert-img-wrap';
      const img = document.createElement('img');
      img.src = cert.image || 'images/Profile.jpeg';
      img.alt = cert.title || 'Certificate';
      img.loading = 'lazy';
      const overlay = document.createElement('div');
      overlay.className = 'cert-img-overlay';
      imgWrap.append(img, overlay);

      const body = document.createElement('div');
      body.className = 'cert-card-body';
      const cat = (cert.category || 'Certificate').toLowerCase();

      const issuerRow = document.createElement('div');
      issuerRow.className = 'cert-issuer-row';
      const badgeLabel = cat === 'claude' ? 'Claude Academy' : (cert.category || 'Cert');
      issuerRow.innerHTML = `
        <span class="cert-org">${cert.issuer || ''}</span>
        <span class="cert-badge ${cat}">${badgeLabel}</span>
      `;

      const name = document.createElement('h3');
      name.className = 'cert-name';
      name.textContent = cert.title || '';

      let metaDate = null;
      if (cert.date) {
        metaDate = document.createElement('div');
        metaDate.className = 'cert-meta-date';
        metaDate.innerHTML = `<i class="fa-regular fa-calendar-check"></i><span>${cert.date}${cert.recipient ? ` · ${cert.recipient}` : ''}</span>`;
      }

      const tagsRow = document.createElement('div');
      tagsRow.className = 'cert-tags-row';
      (cert.tags || []).forEach(t => {
        const span = document.createElement('span');
        span.textContent = t;
        tagsRow.appendChild(span);
      });

      const actionsRow = document.createElement('div');
      actionsRow.className = 'cert-actions-row';

      const viewLink = document.createElement('a');
      viewLink.href = cert.pdfUrl || cert.verifyUrl || cert.image || '#';
      viewLink.target = '_blank';
      viewLink.rel = 'noopener noreferrer';
      viewLink.className = 'cert-view-btn';
      viewLink.innerHTML = cert.pdfUrl
        ? '<i class="fa-solid fa-file-pdf"></i> View Certificate'
        : '<i class="fa-solid fa-external-link-alt"></i> View Certificate';
      actionsRow.appendChild(viewLink);

      if (cert.pdfUrl && cert.verifyUrl && cert.verifyUrl !== cert.pdfUrl) {
        const verifyLink = document.createElement('a');
        verifyLink.href = cert.verifyUrl;
        verifyLink.target = '_blank';
        verifyLink.rel = 'noopener noreferrer';
        verifyLink.className = 'cert-verify-btn';
        verifyLink.innerHTML = '<i class="fa-solid fa-certificate"></i> Verify Certificate';
        actionsRow.appendChild(verifyLink);
      }

      if (metaDate) {
        body.append(issuerRow, name, metaDate, tagsRow, actionsRow);
      } else {
        body.append(issuerRow, name, tagsRow, actionsRow);
      }
      card.append(imgWrap, body);
      grid.appendChild(card);
    });

    const certCounter = document.querySelector('.dash-stat-num[data-dash-stat="certificates"], .dash-stat-num[data-stat="certs"]');
    if (certCounter) {
      if (certCounter._countRaf) {
        cancelAnimationFrame(certCounter._countRaf);
        certCounter._countRaf = null;
      }
      certCounter.dataset.count = certList.length;
      certCounter.textContent = certList.length;
    }
    const heroCertCounter = document.querySelector('.hero-stat-num[data-stat="certificates"]');
    if (heroCertCounter) {
      if (heroCertCounter._countRaf) {
        cancelAnimationFrame(heroCertCounter._countRaf);
        heroCertCounter._countRaf = null;
      }
      heroCertCounter.dataset.count = certList.length;
      heroCertCounter.textContent = certList.length;
    }
    if (typeof window.refreshCertFilterCounts === 'function') {
      window.refreshCertFilterCounts();
    }
  }

  /* Dynamic Projects Renderer */
  function renderProjects(projects) {
    const grid = document.getElementById('projectGrid');
    if (!grid || !Array.isArray(projects)) return;
    grid.replaceChildren();

    const caseStudyHandlers = {
      'ai': () => window.openAICaseStudy && window.openAICaseStudy(),
      'face-attendance': () => window.openFaceCaseStudy && window.openFaceCaseStudy(),
      'face': () => window.openFaceCaseStudy && window.openFaceCaseStudy(),
      'gym': () => window.openGymCaseStudy && window.openGymCaseStudy(),
      'hotel': () => window.openHotelCaseStudy && window.openHotelCaseStudy(),
      'salon': () => window.openSalonCaseStudy && window.openSalonCaseStudy()
    };

    projects.forEach((project, index) => {
      const card = document.createElement('div');
      card.className = 'project-card reveal-up tilt-card revealed';
      const rawTags = (project.technologies || []).join(' ').toLowerCase();
      const extraTags = [];
      if (/\b(openai|rag|llm|nlp|ai)\b/.test(rawTags) || project.id === 'ai') extraTags.push('ai');
      if (/\b(html5?|css3?|javascript|frontend)\b/.test(rawTags)) extraTags.push('frontend');
      card.dataset.tags = [rawTags, ...extraTags].filter(Boolean).join(' ');
      card.style.setProperty('--delay', `${index * 0.05}s`);

      const imageWrap = document.createElement('div');
      imageWrap.className = 'project-card-image-wrap';
      if (project.image) {
        const image = document.createElement('img');
        image.className = 'project-card-img';
        image.src = project.image;
        image.alt = project.title || 'Project Image';
        image.loading = 'lazy';
        imageWrap.appendChild(image);
      } else {
        const placeholder = document.createElement('div');
        placeholder.className = 'project-placeholder-img';
        placeholder.style.background = 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)';
        const icon = document.createElement('i');
        icon.className = `fa-solid ${/^fa-[a-z0-9-]+$/.test(project.icon) ? project.icon : 'fa-laptop-code'}`;
        icon.style.cssText = 'font-size:3.5rem;color:rgba(255,255,255,0.9)';
        placeholder.appendChild(icon);
        imageWrap.appendChild(placeholder);
      }

      const overlay = document.createElement('div');
      overlay.className = 'project-image-overlay';
      imageWrap.appendChild(overlay);

      if (project.liveUrl || project.id === 'ai') {
        const badge = document.createElement('span');
        badge.className = 'project-live-badge';
        badge.innerHTML = '<span class="pulse-dot"></span> LIVE';
        imageWrap.appendChild(badge);
      }

      const body = document.createElement('div');
      body.className = 'project-card-body';
      const tags = document.createElement('div');
      tags.className = 'project-card-tags';
      (project.technologies || []).forEach(technology => {
        const tag = document.createElement('span');
        tag.className = 'ptag';
        tag.textContent = technology;
        tags.appendChild(tag);
      });

      const title = document.createElement('h3');
      title.className = 'project-card-title';
      title.textContent = project.title || 'Untitled Project';

      const description = document.createElement('p');
      description.className = 'project-card-desc';
      description.textContent = project.description || '';

      const actions = document.createElement('div');
      actions.className = 'project-card-actions';

      if (project.id === 'ai') {
        const tryButton = document.createElement('button');
        tryButton.type = 'button';
        tryButton.className = 'proj-btn proj-btn-primary';
        tryButton.innerHTML = '<i class="fa-solid fa-comment-dots"></i> Try it now';
        tryButton.addEventListener('click', () => {
          const assistant = document.getElementById('ai-agent-btn');
          if (assistant) assistant.click();
        });
        const detailsButton = document.createElement('button');
        detailsButton.type = 'button';
        detailsButton.className = 'proj-btn proj-btn-details';
        detailsButton.innerHTML = '<i class="fa-solid fa-circle-info"></i> Details';
        detailsButton.addEventListener('click', () => {
          if (window.openAICaseStudy) window.openAICaseStudy();
        });
        actions.append(tryButton, detailsButton);
      } else {
        const liveLink = createAction(project.liveUrl, 'Live Demo', 'fa-solid fa-arrow-up-right-from-square', true);
        const codeLink = createAction(project.codeUrl, 'Code', 'fab fa-github', false);
        if (liveLink) actions.appendChild(liveLink);
        if (codeLink) actions.appendChild(codeLink);

        const modalOpener = caseStudyHandlers[project.id];
        if (modalOpener && !codeLink) {
          const detailsButton = document.createElement('button');
          detailsButton.type = 'button';
          detailsButton.className = 'proj-btn proj-btn-details';
          detailsButton.innerHTML = '<i class="fa-solid fa-circle-info"></i> Details';
          detailsButton.addEventListener('click', modalOpener);
          actions.appendChild(detailsButton);
        }
      }

      body.append(tags, title, description, actions);
      card.append(imageWrap, body);
      grid.appendChild(card);
    });

    const count = document.querySelector('.hero-stat-num[data-stat="projects"], .hero-stat-num[data-count]');
    if (count) {
      if (count._countRaf) {
        cancelAnimationFrame(count._countRaf);
        count._countRaf = null;
      }
      count.dataset.count = projects.length;
      count.textContent = projects.length;
    }
    const dashboardCount = document.querySelector('.dash-stat-num[data-dash-stat="projects"], .dash-stat-num[data-count]');
    if (dashboardCount) {
      if (dashboardCount._countRaf) {
        cancelAnimationFrame(dashboardCount._countRaf);
        dashboardCount._countRaf = null;
      }
      dashboardCount.dataset.count = projects.length;
      dashboardCount.textContent = projects.length;
    }
    if (typeof window.refreshProjectFilterCounts === 'function') {
      window.refreshProjectFilterCounts();
    }
  }

  function showLiveUpdatePill() {
    let pill = document.getElementById('portfolioLiveUpdatePill');
    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'portfolioLiveUpdatePill';
      pill.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%) translateY(40px);
        background: rgba(16, 185, 129, 0.95);
        color: #ffffff;
        padding: 10px 22px;
        border-radius: 999px;
        font-family: inherit;
        font-size: 0.85rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 8px;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.35);
        backdrop-filter: blur(8px);
        z-index: 99999;
        opacity: 0;
        pointer-events: none;
        transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.35s ease;
      `;
      pill.innerHTML = '<i class="fa-solid fa-arrows-rotate fa-spin" style="font-size:0.9rem"></i> Portfolio updated live';
      document.body.appendChild(pill);
    }

    requestAnimationFrame(() => {
      pill.style.opacity = '1';
      pill.style.transform = 'translateX(-50%) translateY(0)';
      setTimeout(() => {
        pill.style.opacity = '0';
        pill.style.transform = 'translateX(-50%) translateY(40px)';
      }, 2400);
    });
  }

  function updateStats(content) {
    const s = content.stats || {};
    const rawProj = s.projects !== undefined && s.projects !== '' ? s.projects : `${(content.projects || []).length || 6}+`;
    const rawCert = s.certificates !== undefined && s.certificates !== '' ? s.certificates : `${(content.certificates || []).length || 10}+`;
    const rawTech = s.technologies !== undefined && s.technologies !== '' ? s.technologies : `${Math.max((content.skills || []).length, 10)}+`;
    const rawCgpa = s.cgpa !== undefined && s.cgpa !== '' ? s.cgpa : '6.35';

    function parseStat(val) {
      const match = String(val).match(/^([\d.]+)(.*)$/);
      if (match) return { num: match[1], suffix: match[2] || '' };
      return { num: String(val), suffix: '' };
    }

    const p = parseStat(rawProj);
    const c = parseStat(rawCert);
    const t = parseStat(rawTech);
    const cg = parseStat(rawCgpa);

    // 1. Hero Stats Strip
    const statP = document.querySelector('[data-stat="projects"]');
    if (statP) {
      statP.dataset.count = p.num;
      statP.textContent = p.num;
      const plus = statP.parentElement ? statP.parentElement.querySelector('.hero-stat-plus') : null;
      if (plus) plus.textContent = p.suffix || '+';
    }

    const statC = document.querySelector('[data-stat="certificates"]');
    if (statC) {
      statC.dataset.count = c.num;
      statC.textContent = c.num;
      const plus = statC.parentElement ? statC.parentElement.querySelector('.hero-stat-plus') : null;
      if (plus) plus.textContent = c.suffix || '+';
    }

    const statT = document.querySelector('[data-stat="technologies"]');
    if (statT) {
      statT.dataset.count = t.num;
      statT.textContent = t.num;
      const plus = statT.parentElement ? statT.parentElement.querySelector('.hero-stat-plus') : null;
      if (plus) plus.textContent = t.suffix || '+';
    }

    const statCgpa = document.querySelector('[data-stat="cgpa"]');
    if (statCgpa) {
      statCgpa.dataset.count = cg.num;
      statCgpa.textContent = cg.num;
    }

    // 2. Dashboard Stats
    const dashP = document.querySelector('[data-dash-stat="projects"]');
    if (dashP) {
      dashP.dataset.count = p.num;
      dashP.textContent = p.num;
    }
    const dashT = document.querySelector('[data-dash-stat="technologies"]');
    if (dashT) {
      dashT.dataset.count = t.num;
      dashT.textContent = t.num;
    }
    const dashC = document.querySelector('[data-dash-stat="certificates"]');
    if (dashC) {
      dashC.dataset.count = c.num;
      dashC.textContent = c.num;
    }
    const dashDeg = document.querySelector('[data-dash-stat="degree"]');
    if (dashDeg) {
      const topEdu = (content.education && content.education[0]) ? content.education[0].degree : 'B.Sc. IT';
      if (/master|m\.?\s*sc/i.test(topEdu)) {
        dashDeg.textContent = 'M.Sc. IT';
      } else if (/bachelor|b\.?\s*sc/i.test(topEdu)) {
        dashDeg.textContent = 'B.Sc. IT';
      } else {
        const parts = topEdu.split(' ');
        dashDeg.textContent = (parts[0] || 'B.Sc.') + ' ' + (parts[1] || 'IT');
      }
    }
  }

  function applyContent(content, isLiveUpdate = false) {
    if (!content || !content.profile || !Array.isArray(content.projects)) return;
    window.__PORTFOLIO_CONTENT__ = content;
    try {
      window.dispatchEvent(new CustomEvent('portfolioContentUpdated', { detail: content }));
    } catch (e) {}
    const contentHash = JSON.stringify(content);
    if (contentHash === lastAppliedContentHash) return;
    lastAppliedContentHash = contentHash;

    setProfile(content);
    updateStats(content);
    renderProjects(content.projects);
    if (Array.isArray(content.experiences)) renderExperiences(content.experiences);
    if (Array.isArray(content.education)) renderEducation(content.education);
    if (Array.isArray(content.skills)) renderSkills(content.skills);
    if (Array.isArray(content.certificates)) renderCertificates(content.certificates);

    if (allowedFonts.has(content.font)) {
      document.documentElement.style.setProperty('--font', `'${content.font}', system-ui, sans-serif`);
    }

    if (isLiveUpdate) {
      showLiveUpdatePill();
    }
  }

  async function loadContent(isLiveUpdate = false) {
    const timestamp = Date.now();
    let loadedContent = null;

    try {
      const response = await fetch(`/api/portfolio-content?_t=${timestamp}`, { cache: 'no-store' });
      if (response.ok) {
        loadedContent = await response.json();
      }
    } catch (apiErr) {}

    if (!loadedContent) {
      try {
        const response = await fetch(`portfolio-content.json?_t=${timestamp}`, { cache: 'no-store' });
        if (response.ok) {
          loadedContent = await response.json();
        }
      } catch (jsonErr) {}
    }

    try {
      const localSynced = localStorage.getItem('milan_portfolio_synced_content');
      if (localSynced) {
        const parsed = JSON.parse(localSynced);
        if (parsed && parsed.content) {
          const serverEdu = Array.isArray(loadedContent && loadedContent.education) ? loadedContent.education : [];
          const syncedEdu = Array.isArray(parsed.content.education) ? parsed.content.education : [];
          const recoveredKey = 'milan_edu_all4_recovered_v1';
          if (!localStorage.getItem(recoveredKey) && serverEdu.length > 0) {
            const coreOrder = ['edu-msc', 'edu-bsc', 'edu-hsc', 'edu-ssc'];
            const byId = new Map();
            syncedEdu.forEach(e => {
              if (e && e.id) byId.set(e.id, e);
            });
            let changed = false;
            serverEdu.forEach(e => {
              if (e && e.id && !byId.has(e.id)) {
                byId.set(e.id, e);
                changed = true;
              }
            });
            if (changed) {
              const ordered = [];
              coreOrder.forEach(id => {
                if (byId.has(id)) {
                  ordered.push(byId.get(id));
                  byId.delete(id);
                }
              });
              byId.forEach(val => ordered.push(val));
              syncedEdu.forEach(e => {
                if (e && !e.id) ordered.push(e);
              });
              parsed.content.education = ordered;
              localStorage.setItem('milan_portfolio_synced_content', JSON.stringify(parsed));
            }
            localStorage.setItem(recoveredKey, '1');
          }
          const serverCerts = Array.isArray(loadedContent && loadedContent.certificates) ? loadedContent.certificates : [];
          const syncedCerts = Array.isArray(parsed.content.certificates) ? parsed.content.certificates : [];
          const certSyncKey = 'milan_certs_all10_recovered_v4';
          if (!localStorage.getItem(certSyncKey) && serverCerts.length > 0) {
            const byKey = new Map();
            syncedCerts.forEach(c => {
              if (!c) return;
              const k = c.id || (c.title || '').toLowerCase();
              if (k) byKey.set(k, c);
            });
            const mergedCerts = serverCerts.map(sc => {
              if (!sc) return sc;
              const k = sc.id || (sc.title || '').toLowerCase();
              const existing = k ? byKey.get(k) : null;
              if (existing) {
                byKey.delete(k);
                return Object.assign({}, existing, sc);
              }
              return sc;
            });
            byKey.forEach(extra => mergedCerts.push(extra));
            parsed.content.certificates = mergedCerts;
            if (!parsed.content.stats) parsed.content.stats = {};
            parsed.content.stats.certificates = `${mergedCerts.length}+`;
            localStorage.setItem('milan_portfolio_synced_content', JSON.stringify(parsed));
            localStorage.setItem(certSyncKey, '1');
          }
          const aboutSyncKey = 'milan_exp_nityam_gujarat_v5';
          if (!localStorage.getItem(aboutSyncKey) && loadedContent) {
            if (!parsed.content.profile) parsed.content.profile = {};
            if (loadedContent.profile) {
              if (loadedContent.profile.aboutBio) parsed.content.profile.aboutBio = loadedContent.profile.aboutBio;
              if (loadedContent.profile.location) parsed.content.profile.location = loadedContent.profile.location;
            }
            if (loadedContent.recruiter) {
              parsed.content.recruiter = Object.assign({}, parsed.content.recruiter || {}, loadedContent.recruiter);
            }
            if (Array.isArray(loadedContent.experiences)) {
              const serverNityam = loadedContent.experiences.find(e => e && (e.id === 'exp-nityam' || /nityam/i.test(e.company || '')));
              if (serverNityam && Array.isArray(parsed.content.experiences)) {
                const idx = parsed.content.experiences.findIndex(e => e && (e.id === 'exp-nityam' || /nityam/i.test(e.company || '')));
                if (idx >= 0) parsed.content.experiences[idx] = serverNityam;
              }
            }
            localStorage.setItem('milan_portfolio_synced_content', JSON.stringify(parsed));
            localStorage.setItem(aboutSyncKey, '1');
          }
          loadedContent = Object.assign({}, loadedContent || {}, parsed.content);
        }
      }
    } catch (lsErr) {}

    if (loadedContent) {
      applyContent(loadedContent, isLiveUpdate);
    }
  }

  loadContent(false);

  try {
    const syncChannel = new BroadcastChannel('milan_portfolio_sync');
    syncChannel.onmessage = (event) => {
      if (event.data && event.data.type === 'PORTFOLIO_UPDATED' && event.data.content) {
        applyContent(event.data.content, true);
      }
    };
  } catch (e) {}

  window.addEventListener('storage', (event) => {
    if (event.key === 'milan_portfolio_synced_content' && event.newValue) {
      try {
        const data = JSON.parse(event.newValue);
        if (data && data.content) {
          applyContent(data.content, true);
        }
      } catch (e) {}
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      loadContent(true);
    }
  });

  window.addEventListener('focus', () => {
    loadContent(true);
  });

  setInterval(() => {
    if (document.visibilityState === 'visible') {
      loadContent(false);
    }
  }, 4000);

})();
