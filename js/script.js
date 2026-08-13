// ================================================================
// TOOLS — scrolling marquee, each chip with its logo
// ================================================================
// ================================================================
// TOOLS — scrolling marquee, each chip with its logo
// ================================================================
const TOOLS = [
  { name: 'Microsoft Excel', bg: '#217346', icon: 'microsoftexcel' },
  { name: 'Microsoft Word', bg: '#2B579A', icon: 'microsoftword' },
  { name: 'Microsoft PowerPoint', bg: '#B7472A', icon: 'microsoftpowerpoint' },

  { name: 'Google Workspace', bg: '#4285F4', icon: 'googledrive' },

  { name: 'Google Meet', bg: '#00897B', icon: 'googlemeet' },
  { name: 'Zoom', bg: '#2D8CFF', icon: 'zoom' },
  { name: 'Microsoft Teams', bg: '#6264A7', icon: 'microsoftteams' },

  { name: 'Asana', bg: '#F06A6A', icon: 'asana' },
  { name: 'Loom', bg: '#625DF5', icon: 'loom' },

  { name: 'VS Code', bg: '#007ACC', icon: 'visualstudiocode' },

  { name: 'MySQL', bg: '#4479A1', icon: 'mysql' },
  { name: 'HTML', bg: '#E34F26', icon: 'html5' },
  { name: 'Canva', bg: '#00C4CC', icon: 'canva' },
];

function chipHTML(tool) {
  return `<span class="sticker">
    <span class="chip-icon" style="background:${tool.bg}">
      <img src="https://cdn.simpleicons.org/${tool.icon}/ffffff" alt="${tool.name}"
           crossorigin="anonymous" onerror="this.parentNode.style.display='none'">
    </span>${tool.name}
  </span>`;
}

const marquee = document.getElementById('marquee');
if (marquee) {
  // duplicate the row once so the CSS marquee loop (-50%) is seamless
  const rowContent = TOOLS.concat(TOOLS).map(chipHTML).join('');
  marquee.innerHTML = `
    <div class="marquee-row mq-left">${rowContent}</div>
    <div class="marquee-row mq-right">${rowContent}</div>
  `;
}

// ================================================================
// CERTIFICATIONS — photo-card grid + clickable certificate viewer
// ================================================================

const CERTS = [
  { file: 'cert-2.png', name: 'Certificate of Recognition', issuer: 'Southern Leyte State University' },
  { file: 'cert-7.png', name: 'Microsoft Digital Literacy', issuer: 'TOP Tesda' },
  { file: 'cert-1.png', name: 'Honor Graduate Eligibility', issuer: 'Civil Service Commission' },
  { file: 'cert-5.png', name: 'C2 Proficient Certification', issuer: 'EF Standard English Test' },
  { file: 'cert-3.png', name: 'Cyber Threat Management', issuer: 'Cisco Networking Academy' },
  { file: 'cert-4.png', name: 'Cybersecurity Awareness', issuer: 'HP LIFE' },
  { file: 'cert-7.1.png', name: 'Responsive Web Design', issuer: 'freeCodeCamp' },
  { file: 'cert-8.png', name: 'Virtual Assistant Training', issuer: 'Rene AI' },
  { file: 'cert-9.png', name: 'Project Leadev', issuer: 'SLSU-KF21' },
  { file: 'cert-10.png', name: 'Certificate of Appreciation', issuer: 'Southern Leyte State University' },
  { file: 'cert-11.png', name: 'Certificate of Participation', issuer: 'De La Salle University - CICS' },
  { file: 'cert-12.png', name: 'Certificate of Completion', issuer: 'Salvacion Oppus Yñiguez Memorial Hospital' },
];

const certGrid = document.getElementById('cert-grid');

if (certGrid) {

  certGrid.innerHTML = CERTS.map((c, index) => `
    <div class="cert-card" data-cert-index="${index}" tabindex="0">

      <div class="cert-photo" data-photo-slot>
        <img src="images/${c.file}" alt="${c.name}" data-photo>

        <div class="photo-fallback" data-photo-fallback>
          <span>🏆</span>
          <span class="fallback-note">images/${c.file}</span>
        </div>
      </div>

      <div class="cert-body">
        <p class="cert-name">${c.name}</p>
        <p class="cert-issuer">${c.issuer}</p>
        <p class="cert-click"></p>
      </div>

    </div>
  `).join('');
}


/* ================================================================
   CERTIFICATE POPUP
   ================================================================ */

const certModal = document.getElementById('certModal');
const certModalImage = document.getElementById('certModalImage');
const certModalClose = document.getElementById('certModalClose');
const certModalOverlay = document.querySelector('.cert-modal-overlay');


function openCertificate(cert) {

  certModalImage.src = `images/${cert.file}`;
  certModalImage.alt = cert.name;

  certModal.classList.add('active');

  document.body.style.overflow = 'hidden';
}


function closeCertificate() {

  certModal.classList.remove('active');

  document.body.style.overflow = '';

  certModalImage.src = '';
}


/* Click a certificate */

if (certGrid) {

  certGrid.addEventListener('click', function(event) {

    const card = event.target.closest('.cert-card');

    if (!card) return;

    const index = card.dataset.certIndex;

    openCertificate(CERTS[index]);

  });


  /* Keyboard support */

  certGrid.addEventListener('keydown', function(event) {

    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }

    const card = event.target.closest('.cert-card');

    if (!card) return;

    event.preventDefault();

    const index = card.dataset.certIndex;

    openCertificate(CERTS[index]);

  });

}


/* Close button */

if (certModalClose) {

  certModalClose.addEventListener('click', closeCertificate);

}


/* Click dark background */

if (certModalOverlay) {

  certModalOverlay.addEventListener('click', closeCertificate);

}


/* ESC key */

document.addEventListener('keydown', function(event) {

  if (
    event.key === 'Escape' &&
    certModal.classList.contains('active')
  ) {
    closeCertificate();
  }

});

// ================================================================
// PHOTO FALLBACKS
// Runs after the tools/certs above are injected, so it also
// covers those dynamically-created photo slots.
// ================================================================
function wirePhotoFallbacks() {
  document.querySelectorAll('[data-photo-slot]').forEach((slot) => {
    const img = slot.querySelector('[data-photo]');
    if (!img || slot.dataset.wired) return;
    slot.dataset.wired = 'true';

    const showFallback = () => {
      img.classList.add('broken');
      slot.classList.add('no-photo');
    };

    if (img.complete && img.naturalWidth === 0) showFallback();
    img.addEventListener('error', showFallback);
    img.addEventListener('load', () => {
      if (img.naturalWidth > 0) {
        slot.classList.remove('no-photo');
        img.classList.remove('broken');
      }
    });
  });
}
wirePhotoFallbacks();

// ================================================================
// SCROLL REVEAL
// ================================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

/* ================================================================
   EXPERIENCE — WORK IMAGE VIEWER
   ================================================================ */

const workData = {

  billing: {
    title: "Hospital Billing Intern",
    images: [
      "images/billing-1.png",
      "images/billing-2.png",
      "images/billing-3.png"
    ]
  },

  tutor: {
    title: "Academic Tutor",
    images: [
      "images/tutor-1.png",
      "images/tutor-2.png",
      "images/tutor-3.png"
    ]
  },

  youthmappers: {
    title: "YouthMappers — Secretary",
    images: [
      "images/ym-1.png",
      "images/ym-2.png",
      "images/ym-3.png"
    ]
  }

};

let currentWork = null;
let currentImage = 0;

function openWork(event, type) {

  event.preventDefault();

  const work = workData[type];

  if (!work) return;

  currentWork = work;
  currentImage = 0;

  document.getElementById("workModalTitle").textContent = work.title;

  showImage();

  document.getElementById("workModal").classList.add("active");

  document.body.style.overflow = "hidden";
}


function showImage() {

  const image = document.getElementById("workModalImage");
  const counter = document.getElementById("imageCounter");

  image.src = currentWork.images[currentImage];
  image.alt = currentWork.title;

  counter.textContent =
    `${currentImage + 1} / ${currentWork.images.length}`;

}


function nextImage() {

  if (!currentWork) return;

  currentImage++;

  if (currentImage >= currentWork.images.length) {
    currentImage = 0;
  }

  showImage();

}


function previousImage() {

  if (!currentWork) return;

  currentImage--;

  if (currentImage < 0) {
    currentImage = currentWork.images.length - 1;
  }

  showImage();

}


function closeWork() {

  document.getElementById("workModal").classList.remove("active");

  document.body.style.overflow = "";

  currentWork = null;
  currentImage = 0;

}


/* Keyboard controls */

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {
    closeWork();
  }

  if (event.key === "ArrowRight" && currentWork) {
    nextImage();
  }

  if (event.key === "ArrowLeft" && currentWork) {
    previousImage();
  }

});


