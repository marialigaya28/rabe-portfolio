MARY JOY RABE — PORTFOLIO SITE
================================

HOW TO VIEW IT
1. Unzip this folder anywhere on your computer.
2. Open the folder in VS Code (File > Open Folder).
3. Right-click index.html and choose "Open with Live Server"
   (install the free "Live Server" extension by Ritwick Dey if you
   don't have it yet) — or just double-click index.html to open it
   straight in your browser.

All the text is already filled in from your resume.

ADDING YOUR PHOTOS (no code editing required)
Just save your image files into the "images" folder using these
exact names — the site will pick them up automatically:

  images/profile.jpg              -> your headshot, shown in the hero
  images/project-capstone.jpg     -> Capstone Documenter project
  images/project-hospital.jpg     -> Hospital Appointment System
  images/cert-1.jpg               -> Civil Service Professional Eligibility
  images/cert-2.jpg               -> Responsive Web Design
  images/cert-3.jpg               -> Cisco Cyber Threat Management
  images/cert-4.jpg               -> HP Cybersecurity Awareness
  images/cert-5.jpg               -> EF SET Certification
  images/cert-6.jpg               -> WPM Certification

Tips:
- A portrait-ish photo (taller than wide) works best for profile.jpg,
  since it sits in a tall rounded card.
- Wide (16:9) photos work best for the two project images.
- Certificate scans/photos work best square-ish (they show as small
  56x56 thumbnails next to each certification).
- .png also works — just change ".jpg" to ".png" for that image's
  filename inside index.html (search for it and edit).
- Until you add a photo, that spot shows a clean placeholder with
  the filename it's waiting for, so nothing looks broken.

EDITING TEXT LATER
Open index.html in VS Code. Each section is clearly labeled with
a comment block like:

  <!-- ============================================================
       PROJECTS
       ============================================================ -->

Find the section you want to change and edit the text between the
tags. The certifications and the tools marquee are generated from
small lists at the top of js/script.js (look for TOOLS and CERTS)
if you ever want to add or reorder those.

FOLDER STRUCTURE
  index.html      -> all the content and structure
  css/style.css   -> all the styling (colors, fonts, layout)
  js/script.js    -> tools list, certifications list, photo
                     fallback, and background animation
  images/         -> put your photos here
