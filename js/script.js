
// 1. DARK MODE TOGGLE

function toggleDark() {
  // Toggle dark-mode class on body
  document.body.classList.toggle('dark-mode');

  // Change the icon depending on current mode
  const icon = document.getElementById('darkIcon');
  if (document.body.classList.contains('dark-mode')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
    // Save preference to localStorage
    localStorage.setItem('darkMode', 'on');
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
    localStorage.setItem('darkMode', 'off');
  }
}

// Apply saved dark mode preference on page load
(function applyDarkMode() {
  if (localStorage.getItem('darkMode') === 'on') {
    document.body.classList.add('dark-mode');
    const icon = document.getElementById('darkIcon');
    if (icon) {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    }
  }
})();

// 2. LIVE CLOCK & DATE

function updateClock() {
  const clockEl = document.getElementById('liveClock');
  const dateEl  = document.getElementById('liveDate');

  if (!clockEl) return; // Only exists on home page

  const now = new Date();

  // Format time: 12-hour with AM/PM
  let hours   = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  const ampm  = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  minutes = String(minutes).padStart(2, '0');
  seconds = String(seconds).padStart(2, '0');
  clockEl.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;

  // Format date: e.g. Saturday, 16 May 2026
  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
  dateEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

// Update every second
updateClock();
setInterval(updateClock, 1000);
// 3. MOBILE HAMBURGER MENU TOGGLE

function toggleMenu() {
  const navLinks  = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');

  navLinks.classList.toggle('open');

  // Animate hamburger to X when open
  if (navLinks.classList.contains('open')) {
    hamburger.style.transform = 'rotate(90deg)';
  } else {
    hamburger.style.transform = 'rotate(0deg)';
  }
}

// Close menu when clicking a nav link (on mobile)
document.addEventListener('DOMContentLoaded', function() {
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(function(item) {
    item.addEventListener('click', function() {
      document.getElementById('navLinks').classList.remove('open');
    });
  });
});
// 4. NAVBAR SCROLL EFFECT

window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.35)';
    navbar.style.height    = '56px';
  } else {
    navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.25)';
    navbar.style.height    = '62px';
  }
});
// 5. SEARCH BAR

const searchItems = [
  { label: 'Home Page',                  url: 'index.html' },
  { label: 'Computer Science (CSE)',     url: 'departments.html' },
  { label: 'AI & Machine Learning',      url: 'departments.html' },
  { label: 'Electronics & Communication (ECE)', url: 'departments.html' },
  { label: 'Mechanical Engineering',     url: 'departments.html' },
  { label: 'Civil Engineering',          url: 'departments.html' },
  { label: 'Business School',            url: 'departments.html' },
  { label: 'Campus Map',                 url: 'map.html' },
  { label: 'Library',                    url: 'map.html' },
  { label: 'Auditorium',                 url: 'map.html' },
  { label: 'Cafeteria',                  url: 'map.html' },
  { label: 'Hostel',                     url: 'map.html' },
  { label: 'Sports Complex',             url: 'map.html' },
  { label: 'Administrative Block',       url: 'map.html' },
  { label: 'Tech Fest',                  url: 'events.html' },
  { label: 'Cultural Fest',              url: 'events.html' },
  { label: 'Sports Meet',               url: 'events.html' },
  { label: 'Workshop Seminar',           url: 'events.html' },
  { label: 'Timetable / Class Schedule', url: 'timetable.html' },
  { label: 'Contact Us',                 url: 'contact.html' },
  { label: 'Emergency Contacts',         url: 'contact.html' },
];

function searchSite() {
  const query      = document.getElementById('searchInput');
  const resultsBox = document.getElementById('searchResults');
  if (!query || !resultsBox) return;

  const val = query.value.trim().toLowerCase();

  if (val.length < 2) {
    resultsBox.style.display = 'none';
    resultsBox.innerHTML = '';
    return;
  }

  // Filter matching items
  const matches = searchItems.filter(function(item) {
    return item.label.toLowerCase().includes(val);
  });

  if (matches.length === 0) {
    resultsBox.innerHTML = '<div class="sr-item">No results found.</div>';
  } else {
    resultsBox.innerHTML = matches.map(function(m) {
      return `<div class="sr-item" onclick="location.href='${m.url}'">${m.label}</div>`;
    }).join('');
  }
  resultsBox.style.display = 'block';
}

// Close search results when clicking outside
document.addEventListener('click', function(e) {
  const resultsBox = document.getElementById('searchResults');
  if (resultsBox && !e.target.closest('.search-wrap')) {
    resultsBox.style.display = 'none';
  }
});
// 6. SMOOTH CARD ENTRANCE (Intersection Observer)

document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll(
    '.feature-card, .dept-card, .event-card, .contact-card, .loc-card'
  );

  // Add initial hidden style
  cards.forEach(function(card) {
    card.style.opacity  = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  // Use IntersectionObserver to animate them in
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, { threshold: 0.12 });

  cards.forEach(function(card) {
    observer.observe(card);
  });
});
// 7. NOTICE BOARD AUTO-SCROLL (Home page)
(function noticeHighlight() {
  const notices = document.querySelectorAll('.notice-item');
  if (notices.length === 0) return;

  let current = 0;
  setInterval(function() {
    notices.forEach(function(n) { n.style.background = ''; });
    notices[current].style.background = 'rgba(26,58,108,0.07)';
    current = (current + 1) % notices.length;
  }, 2500);
})();
// 8. CURRENT YEAR IN FOOTER (auto-update)
function showToast(message) {
  // Create toast element
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.cssText = `
    position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
    background:#1a3a6c; color:#fff; padding:12px 24px; border-radius:8px;
    font-size:0.88rem; z-index:9999; box-shadow:0 4px 18px rgba(0,0,0,0.25);
    transition:opacity 0.3s ease;
  `;
  document.body.appendChild(toast);

  // Auto-remove after 3 seconds
  setTimeout(function() {
    toast.style.opacity = '0';
    setTimeout(function() { toast.remove(); }, 400);
  }, 3000);
}