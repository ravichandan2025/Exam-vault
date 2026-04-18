document.addEventListener('DOMContentLoaded', () => {
    const homeGrid = document.getElementById('home-papers-grid');
    if (homeGrid && typeof papers !== 'undefined') {
      const courseColors = { CSE:'#1a3a2a', MECH:'#b85c2c', ECE:'#2c6e49', AIDS:'#c9962a', RAI:'#5c3d8f', CIVIL:'#9e5700', IT:'#1a3a2a', EEE:'#7a5c00' };
      homeGrid.innerHTML = papers.slice(0,4).map(p => `
        <div class="paper-card" onclick="showPage('papers')">
          <div class="paper-header">
            <span class="paper-course">${p.course}</span>
            <span class="paper-year">${p.year}</span>
          </div>
          <div class="paper-title">${p.subject}</div>
          <div class="paper-meta">${p.courseCode} · Sem ${p.semester} · ${p.type}</div>
          <div class="paper-footer">
            <button class="paper-btn" onclick="event.stopPropagation();viewPaper(${p.id})">View Paper</button>
          </div>
        </div>`).join('');
    }
  });