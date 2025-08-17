// Tele-call Screen
screens.telecall = () => `
  <div style="background:var(--color-card-gray); width:100vw; height:100vh; display:flex; flex-direction:column;">
    <div style="padding:16px; font-size:20px; font-family:var(--font-heading);">Tele-Call</div>
    <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin:16px; padding:16px; text-align:center;">
      <div style="font-size:16px; font-family:var(--font-heading);">Camera Preview</div>
      <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Doctor" style="width:80px; height:80px; border-radius:50%; margin:16px auto;">
      <div style="font-size:14px; color:var(--color-primary);">Dr. Anjali Mehta</div>
      <div style="margin:12px 0;">
        <button class="tap-target rounded-2xl" style="background:var(--color-primary); color:var(--color-white); border:none; padding:8px 20px; margin-right:8px;">Mute</button>
        <button class="tap-target rounded-2xl" style="background:var(--color-accent); color:var(--color-white); border:none; padding:8px 20px;">End Call</button>
      </div>
      <div style="font-size:13px; color:var(--color-accent); margin-top:8px;">Vitals: BP 132/82, Sugar 126, HR 76</div>
      <div style="font-size:13px; color:var(--color-primary); margin-top:8px;">Offline/poor network: Retry or schedule callback</div>
    </div>
    <div style="position:fixed; bottom:0; left:0; width:100vw; background:var(--color-white); display:flex; justify-content:space-around; align-items:center; height:64px; box-shadow:0 -2px 12px rgba(0,0,0,0.06);">
      <div id="nav-home" style="color:var(--color-card-gray); font-size:24px; cursor:pointer;">🏠</div>
      <div style="color:var(--color-card-gray); font-size:24px;">📄</div>
      <div style="color:var(--color-card-gray); font-size:24px;">👥</div>
      <div style="color:var(--color-primary); font-size:24px;">💬</div>
      <div style="color:var(--color-card-gray); font-size:24px;">☰</div>
    </div>
  </div>
`;

// Settings Screen
screens.settings = () => `
  <div style="background:var(--color-card-gray); width:100vw; height:100vh; display:flex; flex-direction:column;">
    <div style="padding:16px; font-size:20px; font-family:var(--font-heading);">Settings & Menu</div>
    <div style="margin:0 16px;">
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Profile</div>
        <div style="font-size:13px; color:var(--color-primary);">Edit guardian & patient info</div>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">My Family</div>
        <div style="font-size:13px; color:var(--color-primary);">Add secondary caregivers</div>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Payments</div>
        <div style="font-size:13px; color:var(--color-primary);">Cards, corporate billing</div>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Language</div>
        <div style="font-size:13px; color:var(--color-primary);">English/Hindi toggle</div>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Privacy & Consent</div>
        <div style="font-size:13px; color:var(--color-primary);">Consent modal, EHR lineage</div>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Help & Support</div>
        <div style="font-size:13px; color:var(--color-primary);">Contact, FAQ</div>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Logout</div>
      </div>
    </div>
    <div style="position:fixed; bottom:0; left:0; width:100vw; background:var(--color-white); display:flex; justify-content:space-around; align-items:center; height:64px; box-shadow:0 -2px 12px rgba(0,0,0,0.06);">
      <div id="nav-home" style="color:var(--color-card-gray); font-size:24px; cursor:pointer;">🏠</div>
      <div style="color:var(--color-card-gray); font-size:24px;">📄</div>
      <div style="color:var(--color-card-gray); font-size:24px;">👥</div>
      <div style="color:var(--color-card-gray); font-size:24px;">💬</div>
      <div style="color:var(--color-primary); font-size:24px;">☰</div>
    </div>
  </div>
`;
// Mental Health Screen
screens.mental = () => `
  <div style="background:var(--color-card-gray); width:100vw; height:100vh; display:flex; flex-direction:column;">
    <div style="padding:16px; font-size:20px; font-family:var(--font-heading);">Mental Health</div>
    <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin:16px; padding:16px;">
      <div style="font-size:16px; font-family:var(--font-heading);">Score: <span style='color:var(--color-accent);'>72</span></div>
      <div style="font-size:14px; color:var(--color-primary);">Good progress — continue same routine.</div>
      <button class="tap-target rounded-2xl" style="background:var(--color-accent); color:var(--color-white); border:none; padding:8px 20px; margin-top:12px;">Quick Check</button>
      <div style="margin-top:16px; font-size:13px; color:var(--color-primary);">Breathing exercise animation here</div>
    </div>
    <div style="position:fixed; bottom:0; left:0; width:100vw; background:var(--color-white); display:flex; justify-content:space-around; align-items:center; height:64px; box-shadow:0 -2px 12px rgba(0,0,0,0.06);">
      <div id="nav-home" style="color:var(--color-card-gray); font-size:24px; cursor:pointer;">🏠</div>
      <div style="color:var(--color-card-gray); font-size:24px;">📄</div>
      <div style="color:var(--color-primary); font-size:24px;">👥</div>
      <div style="color:var(--color-card-gray); font-size:24px;">💬</div>
      <div style="color:var(--color-card-gray); font-size:24px;">☰</div>
    </div>
  </div>
`;

// Community Screen
screens.community = () => `
  <div style="background:var(--color-card-gray); width:100vw; height:100vh; display:flex; flex-direction:column;">
    <div style="padding:16px; font-size:20px; font-family:var(--font-heading);">Community</div>
    <div style="margin:0 16px;">
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Live session: Diabetes care today at 6 PM</div>
        <div style="font-size:13px; color:var(--color-accent);">Join care circle</div>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Curated post: "Tips for daily exercise"</div>
        <div style="font-size:13px; color:var(--color-primary);">Read-only comments</div>
      </div>
    </div>
    <div style="position:fixed; bottom:0; left:0; width:100vw; background:var(--color-white); display:flex; justify-content:space-around; align-items:center; height:64px; box-shadow:0 -2px 12px rgba(0,0,0,0.06);">
      <div id="nav-home" style="color:var(--color-card-gray); font-size:24px; cursor:pointer;">🏠</div>
      <div style="color:var(--color-card-gray); font-size:24px;">📄</div>
      <div style="color:var(--color-primary); font-size:24px;">👥</div>
      <div style="color:var(--color-card-gray); font-size:24px;">💬</div>
      <div style="color:var(--color-card-gray); font-size:24px;">☰</div>
    </div>
  </div>
`;

// Messages/Doctor Chat Screen
screens.messages = () => `
  <div style="background:var(--color-card-gray); width:100vw; height:100vh; display:flex; flex-direction:column;">
    <div style="padding:16px; font-size:20px; font-family:var(--font-heading);">Messages / Doctor Chat</div>
    <div style="margin:0 16px;">
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">Dr. Anjali Mehta</div>
        <div style="font-size:14px; color:var(--color-primary);">Vitals are stable. Continue current plan.</div>
        <div style="font-size:13px; color:var(--color-accent); margin-top:8px;">Unread: 2</div>
        <button class="tap-target rounded-2xl" style="background:var(--color-primary); color:var(--color-white); border:none; padding:8px 20px; margin-top:8px;">Attach Latest Report</button>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:14px; color:var(--color-primary);">Good improvement — keep walking 20 mins daily.</div>
        <div style="font-size:13px; color:var(--color-accent); margin-top:8px;">Clinician ID: Dr. Anjali Mehta</div>
      </div>
    </div>
    <div style="position:fixed; bottom:0; left:0; width:100vw; background:var(--color-white); display:flex; justify-content:space-around; align-items:center; height:64px; box-shadow:0 -2px 12px rgba(0,0,0,0.06);">
      <div id="nav-home" style="color:var(--color-card-gray); font-size:24px; cursor:pointer;">🏠</div>
      <div style="color:var(--color-card-gray); font-size:24px;">📄</div>
      <div style="color:var(--color-card-gray); font-size:24px;">👥</div>
      <div style="color:var(--color-primary); font-size:24px;">💬</div>
      <div style="color:var(--color-card-gray); font-size:24px;">☰</div>
    </div>
  </div>
`;
// Reports Screen
screens.reports = () => `
  <div style="background:var(--color-card-gray); width:100vw; height:100vh; display:flex; flex-direction:column;">
    <div style="padding:16px; font-size:20px; font-family:var(--font-heading);">Reports</div>
    <div style="margin:0 16px;">
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">2025-08-12</div>
        <div style="font-size:14px; color:var(--color-primary);">Nurse Priya Verma</div>
        <div style="font-size:13px; color:var(--color-accent);">Vitals recorded — V-2345</div>
        <button class="tap-target rounded-2xl" style="background:var(--color-accent); color:var(--color-white); border:none; padding:8px 20px; margin-top:8px;">Download PDF</button>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">2025-08-12</div>
        <div style="font-size:14px; color:var(--color-primary);">Lab (Thyrocare)</div>
        <div style="font-size:13px; color:var(--color-accent);">Sample collected — L-5543</div>
        <button class="tap-target rounded-2xl" style="background:var(--color-accent); color:var(--color-white); border:none; padding:8px 20px; margin-top:8px;">Download PDF</button>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin-bottom:16px; padding:16px;">
        <div style="font-size:16px; font-family:var(--font-heading);">2025-08-12</div>
        <div style="font-size:14px; color:var(--color-primary);">Dr. Anjali Mehta</div>
        <div style="font-size:13px; color:var(--color-accent);">Prescription issued — P-9982</div>
        <button class="tap-target rounded-2xl" style="background:var(--color-accent); color:var(--color-white); border:none; padding:8px 20px; margin-top:8px;">Download PDF</button>
      </div>
    </div>
    <div style="position:fixed; bottom:0; left:0; width:100vw; background:var(--color-white); display:flex; justify-content:space-around; align-items:center; height:64px; box-shadow:0 -2px 12px rgba(0,0,0,0.06);">
      <div id="nav-home" style="color:var(--color-card-gray); font-size:24px; cursor:pointer;">🏠</div>
      <div style="color:var(--color-primary); font-size:24px;">📄</div>
      <div style="color:var(--color-card-gray); font-size:24px;">👥</div>
      <div style="color:var(--color-card-gray); font-size:24px;">💬</div>
      <div style="color:var(--color-card-gray); font-size:24px;">☰</div>
    </div>
  </div>
`;
// Eldopy App — Vanilla JS Mobile Prototype
// All screens/components are rendered in #app

const screens = {};

// Splash Screen
screens.splash = () => `
  <div style="background: var(--color-primary); width:100vw; height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center;">
    <div style="text-align:center;">
      <h1 style="color:var(--color-white); font-family:var(--font-heading); font-size:40px; letter-spacing:2px; margin-bottom:8px;">Eldopy</h1>
      <div style="color:var(--color-white); font-size:18px; font-family:var(--font-body); margin-bottom:32px;">your parents our parents</div>
      <button class="tap-target rounded-2xl shadow-card" style="background:var(--color-cta); color:var(--color-white); font-size:18px; border:none; padding:12px 32px; margin-top:24px; cursor:pointer;">Get Started / Shuru karen</button>
    </div>
  </div>
`;

// App init
function render(screen) {
  document.getElementById('app').innerHTML = screens[screen]();
}

// Initial render
render('splash');

// Splash CTA click → Login
setTimeout(() => {
  const btn = document.querySelector('button');
  if (btn) {
    btn.addEventListener('click', () => {
      render('login');
    });
  }
}, 500);

// Login/Signup Screen
screens.login = () => `
  <div style="background:var(--color-card-gray); width:100vw; height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center;">
    <div class="rounded-2xl shadow-card" style="background:var(--color-white); padding:32px 24px; width:90%; max-width:340px;">
      <div style="display:flex; justify-content:center; margin-bottom:16px;">
        <button id="toggle-child" class="tap-target" style="background:var(--color-primary); color:var(--color-white); border:none; border-radius:16px 0 0 16px; padding:8px 16px; font-family:var(--font-heading); font-size:16px;">Child (Caregiver)</button>
        <button id="toggle-parent" class="tap-target" style="background:var(--color-card-gray); color:var(--color-primary); border:none; border-radius:0 16px 16px 0; padding:8px 16px; font-family:var(--font-heading); font-size:16px;">Parent (Elder)</button>
      </div>
      <form id="login-form">
        <input type="text" placeholder="Name" style="width:100%; margin-bottom:12px; padding:12px; border-radius:12px; border:1px solid var(--color-card-gray); font-size:16px;">
        <input type="tel" placeholder="Mobile (OTP)" style="width:100%; margin-bottom:12px; padding:12px; border-radius:12px; border:1px solid var(--color-card-gray); font-size:16px;">
        <input type="text" placeholder="Relationship (for child)" style="width:100%; margin-bottom:12px; padding:12px; border-radius:12px; border:1px solid var(--color-card-gray); font-size:16px;">
        <select style="width:100%; margin-bottom:16px; padding:12px; border-radius:12px; border:1px solid var(--color-card-gray); font-size:16px;">
          <option>Mumbai</option>
          <option>Bengaluru</option>
          <option>Delhi</option>
          <option>Pune</option>
        </select>
        <button type="submit" class="tap-target rounded-2xl shadow-card" style="background:var(--color-primary); color:var(--color-white); font-size:18px; border:none; padding:12px 32px; margin-top:8px; cursor:pointer;">Login / Shuru karen</button>
      </form>
      <div style="margin-top:16px; font-size:14px; color:var(--color-primary);">
        <span style="font-size:13px;">Aapka data surakshit hai.<br>Data encrypted & shared only with Eldopy care team.<br>आपका डेटा सुरक्षित है।</span>
      </div>
    </div>
  </div>
`;

// Login form submit → Dashboard
setTimeout(() => {
  const form = document.getElementById('login-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      render('dashboard');
    });
  }
}, 1000);

// Dashboard Screen
screens.dashboard = () => `
  <div style="background:var(--color-card-gray); width:100vw; height:100vh; display:flex; flex-direction:column;">
    <!-- Header -->
    <div style="display:flex; align-items:center; justify-content:space-between; padding:16px 16px 0 16px;">
      <div><span style="font-size:28px; font-family:var(--font-heading);">☰</span></div>
      <div style="text-align:center;">
        <div style="font-size:20px; font-family:var(--font-heading);">Welcome, Mr. Ramesh</div>
        <div style="font-size:14px; color:var(--color-accent);">Caregiver: Sonal</div>
      </div>
      <div style="font-size:12px; color:var(--color-accent);">eldopy.ai</div>
    </div>
    <!-- Carousel -->
    <div id="carousel" style="margin:24px 0 0 0;">
      <!-- Slides will be injected here -->
    </div>
    <!-- Core Cards -->
    <div style="margin:16px;">
      <div class="rounded-2xl shadow-card tap-target" style="background:var(--color-white); margin-bottom:16px; padding:16px; cursor:pointer;">
        <b>Eldopy Reports</b><br><span style="font-size:13px; color:var(--color-primary);">Chronological visits & EHR lineage</span>
      </div>
      <div class="rounded-2xl shadow-card tap-target" style="background:var(--color-white); margin-bottom:16px; padding:16px; cursor:pointer;">
        <b>Mental Health Score</b><br><span style="font-size:13px; color:var(--color-primary);">72 <span style="color:#00A3E0;">(Good)</span></span>
      </div>
      <div class="rounded-2xl shadow-card tap-target" style="background:var(--color-white); margin-bottom:16px; padding:16px; cursor:pointer;">
        <b>Eldopy Community</b><br><span style="font-size:13px; color:var(--color-primary);">Support circles & curated posts</span>
      </div>
    </div>
    <!-- Vitals Snapshot -->
    <div class="rounded-2xl shadow-glass" style="margin:0 16px 16px 16px; padding:16px;">
      <div style="font-size:16px; font-family:var(--font-heading); margin-bottom:8px;">Vitals Snapshot</div>
      <div style="display:flex; justify-content:space-between;">
        <div style="text-align:center;">
          <div>BP</div>
          <div><b>132/82</b></div>
          <div style="font-size:12px; color:var(--color-accent);">-2</div>
        </div>
        <div style="text-align:center;">
          <div>Blood Sugar</div>
          <div><b>126</b></div>
          <div style="font-size:12px; color:var(--color-accent);">-4</div>
        </div>
        <div style="text-align:center;">
          <div>Pulse</div>
          <div><b>76</b></div>
          <div style="font-size:12px; color:var(--color-accent);">-2</div>
        </div>
        <div style="text-align:center;">
          <div>Weight</div>
          <div><b>68</b></div>
          <div style="font-size:12px; color:var(--color-accent);">+1</div>
        </div>
      </div>
    </div>
    <!-- Doctor Message Card -->
    <div class="rounded-2xl shadow-card" style="background:var(--color-white); margin:0 16px 16px 16px; padding:16px;">
      <div style="display:flex; align-items:center;">
        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Dr. Anjali Mehta" style="width:44px; height:44px; border-radius:50%; margin-right:12px;">
        <div>
          <div style="font-size:15px; font-family:var(--font-heading);">Dr. Anjali Mehta</div>
          <div style="font-size:14px; color:var(--color-primary);">Vitals stable. Keep current meds and exercise 20 mins today.</div>
        </div>
      </div>
      <div style="margin-top:12px; display:flex; gap:12px;">
        <button class="tap-target rounded-2xl" style="background:var(--color-primary); color:var(--color-white); border:none; padding:8px 20px;">Acknowledge / Samjha</button>
        <button class="tap-target rounded-2xl" style="background:var(--color-accent); color:var(--color-white); border:none; padding:8px 20px;">Message Doctor</button>
      </div>
    </div>
    <!-- Progress & Adherence -->
    <div style="margin:0 16px 16px 16px;">
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); padding:16px; margin-bottom:8px;">
        <div>Medication Adherence</div>
        <div style="font-size:20px; color:var(--color-accent);">87%</div>
      </div>
      <div class="rounded-2xl shadow-card" style="background:var(--color-white); padding:16px;">
        <div>Weekly Improvement</div>
        <div style="font-size:20px; color:var(--color-accent);">68</div>
      </div>
    </div>
    <!-- Bottom Nav -->
    <div style="position:fixed; bottom:0; left:0; width:100vw; background:var(--color-white); display:flex; justify-content:space-around; align-items:center; height:64px; box-shadow:0 -2px 12px rgba(0,0,0,0.06);">
      <div style="color:var(--color-primary); font-size:24px;">🏠</div>
      <div style="color:var(--color-card-gray); font-size:24px;">📄</div>
      <div style="color:var(--color-card-gray); font-size:24px;">👥</div>
      <div style="color:var(--color-card-gray); font-size:24px;">💬</div>
      <div style="color:var(--color-card-gray); font-size:24px;">☰</div>
    </div>
    <!-- Floating Eldopy.AI Bot -->
    <div style="position:fixed; bottom:80px; right:24px; z-index:10;">
      <button id="eldopy-bot" class="tap-target rounded-2xl shadow-card" style="width:56px; height:56px; background:var(--color-accent); border:none; display:flex; align-items:center; justify-content:center;">
        <span style="font-size:28px; color:var(--color-white);">🤖</span>
      </button>
    </div>
  </div>
`;

// Carousel slides
const carouselSlides = [
  {
    title: "India’s most reliable elder care platform.",
    visual: "<img src='https://images.unsplash.com/photo-elder-indian.jpg' alt='Nurse greeting elder' style='width:100%; border-radius:16px;'>",
    cta: "<span style='font-size:13px; color:var(--color-accent);'>Learn more</span>"
  },
  {
    title: "Next appointment tracking",
    visual: "<div style='font-size:16px; color:var(--color-primary);'>Dr. Anjali Mehta — Home Visit by Nurse Priya — 2025-08-15, 11:00 AM — Status: Confirmed</div>",
    cta: ""
  },
  {
    title: "Talk to Doctor — Instant teleconsult",
    visual: "<div style='font-size:16px; color:var(--color-accent);'>Doctor available</div>",
    cta: "<button class='tap-target rounded-2xl' style='background:var(--color-primary); color:var(--color-white); border:none; padding:8px 20px;'>Start Call</button>"
  },
  {
    title: "2× more budget-friendly than conventional healthcare",
    visual: "<div style='font-size:16px; color:var(--color-primary);'>INR visual</div>",
    cta: "<span style='font-size:13px; color:var(--color-accent);'>More info</span>"
  }
];

// Carousel logic
function renderCarousel() {
  const carousel = document.getElementById('carousel');
  if (!carousel) return;
  let idx = 0;
  function showSlide(i) {
    const slide = carouselSlides[i];
    carousel.innerHTML = `
      <div class='rounded-2xl shadow-card' style='background:var(--color-white); padding:16px; margin:0 16px; text-align:center;'>
        <div style='font-size:18px; font-family:var(--font-heading); margin-bottom:8px;'>${slide.title}</div>
        <div style='margin-bottom:8px;'>${slide.visual}</div>
        <div>${slide.cta}</div>
        <div style='margin-top:12px;'>
          ${carouselSlides.map((_, j) => `<span style='display:inline-block; width:8px; height:8px; border-radius:50%; background:${j===i?'var(--color-accent)':'var(--color-card-gray)'}; margin:0 2px;'></span>`).join('')}
        </div>
      </div>
    `;
  }
  showSlide(idx);
  let timer = setInterval(() => {
    idx = (idx + 1) % carouselSlides.length;
    showSlide(idx);
  }, 1500);
  carousel.addEventListener('touchstart', () => clearInterval(timer));
  carousel.addEventListener('touchend', () => {
    timer = setInterval(() => {
      idx = (idx + 1) % carouselSlides.length;
      showSlide(idx);
    }, 1500);
  });
}


// Navigation logic for Dashboard and Reports
function setupNav() {
  // Dashboard nav
  const navReports = document.querySelector('.rounded-2xl.shadow-card.tap-target');
  if (navReports && navReports.innerText.includes('Eldopy Reports')) {
    navReports.addEventListener('click', () => {
      render('reports');
      setTimeout(setupNav, 500);
    });
  }
  const navMental = document.querySelectorAll('.rounded-2xl.shadow-card.tap-target')[1];
  if (navMental && navMental.innerText.includes('Mental Health')) {
    navMental.addEventListener('click', () => {
      render('mental');
      setTimeout(setupNav, 500);
    });
  }
  const navCommunity = document.querySelectorAll('.rounded-2xl.shadow-card.tap-target')[2];
  if (navCommunity && navCommunity.innerText.includes('Eldopy Community')) {
    navCommunity.addEventListener('click', () => {
      render('community');
      setTimeout(setupNav, 500);
    });
  }
  // Bottom nav for all screens
  const navHome = document.getElementById('nav-home');
  if (navHome) {
    navHome.addEventListener('click', () => {
      render('dashboard');
      setTimeout(() => {
        renderCarousel();
        setupNav();
      }, 500);
    });
  }
  // Bottom nav icons for all screens
  const navIcons = document.querySelectorAll('[style*="position:fixed"] > div');
  if (navIcons.length === 5) {
    // Home
    navIcons[0].onclick = () => {
      render('dashboard');
      setTimeout(() => { renderCarousel(); setupNav(); }, 500);
    };
    // Reports
    navIcons[1].onclick = () => {
      render('reports');
      setTimeout(setupNav, 500);
    };
    // Community
    navIcons[2].onclick = () => {
      render('community');
      setTimeout(setupNav, 500);
    };
    // Messages
    navIcons[3].onclick = () => {
      render('messages');
      setTimeout(setupNav, 500);
    };
    // Settings/Menu
    navIcons[4].onclick = () => {
      render('settings');
      setTimeout(setupNav, 500);
    };
  }
}

// Render dashboard after login
setTimeout(() => {
  if (document.getElementById('app').innerHTML.includes('dashboard')) {
    renderCarousel();
    setupNav();
  }
}, 1200);
