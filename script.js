// Load data from JSON
let portfolioData = {}
let currentLang = localStorage.getItem("portfolioLang") || "en"

const uiTranslations = {
  en: {
    exp_subtitle: "My professional internship, organizational, and committee involvement",
    exp_intern_title: "Internship Experience",
    nav_home: "Home",
    nav_about: "About",
    nav_resume: "Resume",
    nav_experience: "Experience",
    nav_certifications: "Certifications",
    nav_projects: "Projects",
    nav_reflections: "Reflections",
    nav_contact: "Contact",
    btn_view_work: "View My Work",
    btn_get_in_touch: "Get in Touch",
    scroll_down: "Scroll Down",
    about_title: "About Me",
    about_greeting: "Hi, I'm",
    label_major: "Major:",
    label_university: "University:",
    label_location: "Location:",
    label_interests: "Interests",
    label_goals: "Goals",
    btn_watch_video: "Watch My Introduction Video",
    btn_connect_linkedin: "Connect on LinkedIn",
    resume_title: "Resume / CV",
    resume_intro: "Download or view my complete resume below. It includes my education, skills, experience, and achievements.",
    btn_download_pdf: "Download PDF",
    exp_title: "Experience",
    exp_subtitle: "My involvement in organizations and committee activities",
    exp_org_title: "Organizational Experience",
    exp_comm_title: "Committee Experience",
    cert_title: "Certifications & Training",
    cert_subtitle: "Professional certifications and training programs completed",
    skills_title: "Skills",
    soft_skills_title: "Soft Skills",
    hard_skills_title: "Hard Skills",
    achievements_title: "Achievements",
    projects_title: "Projects & Works",
    projects_subtitle: "A showcase of my academic and personal projects at Universitas Airlangga",
    view_details: "View Details →",
    modal_tech: "Technologies Used",
    modal_features: "Key Features",
    modal_demo: "View Demo",
    modal_code: "View Code",
    modal_drive: "View on Drive",
    reflections_title: "Reflections",
    reflection_journey_title: "My Learning Journey",
    reflection_challenges_title: "Key Challenges",
    reflection_highlights_title: "Proudest Moments",
    reflection_aspirations_title: "Future Aspirations",
    contact_title: "Get In Touch",
    contact_subtitle: "Feel free to reach out for collaborations, opportunities, or just to say hi!",
    social_title: "Connect With Me",
    footer_text: "Crafted with care for Universitas Airlangga.",
    footer_sub: "Midterm Project - Informatics Engineering"
  },
  id: {
    exp_subtitle: "Pengalaman magang profesional serta keterlibatan organisasi dan kepanitiaan",
    exp_intern_title: "Pengalaman Magang / PKL",
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_resume: "CV / Resume",
    nav_experience: "Pengalaman",
    nav_certifications: "Sertifikasi",
    nav_projects: "Proyek",
    nav_reflections: "Refleksi",
    nav_contact: "Kontak",
    btn_view_work: "Lihat Karya Saya",
    btn_get_in_touch: "Hubungi Saya",
    scroll_down: "Gulir ke Bawah",
    about_title: "Tentang Saya",
    about_greeting: "Halo, Saya",
    label_major: "Program Studi:",
    label_university: "Universitas:",
    label_location: "Lokasi:",
    label_interests: "Minat",
    label_goals: "Tujuan",
    btn_watch_video: "Tonton Video Perkenalan Saya",
    btn_connect_linkedin: "Terhubung di LinkedIn",
    resume_title: "Resume / CV",
    resume_intro: "Unduh atau lihat CV lengkap saya di bawah ini. Mencakup pendidikan, keahlian, pengalaman, dan pencapaian.",
    btn_download_pdf: "Unduh PDF",
    exp_title: "Pengalaman",
    exp_subtitle: "Keterlibatan saya dalam kegiatan organisasi dan kepanitiaan",
    exp_org_title: "Pengalaman Organisasi",
    exp_comm_title: "Pengalaman Kepanitiaan",
    cert_title: "Sertifikasi & Pelatihan",
    cert_subtitle: "Sertifikasi profesional dan program pelatihan yang telah diselesaikan",
    skills_title: "Keahlian",
    soft_skills_title: "Soft Skills",
    hard_skills_title: "Hard Skills",
    achievements_title: "Pencapaian",
    projects_title: "Proyek & Karya",
    projects_subtitle: "Kumpulan proyek akademik dan pribadi saya selama di Universitas Airlangga",
    view_details: "Lihat Detail →",
    modal_tech: "Teknologi yang Digunakan",
    modal_features: "Fitur Utama",
    modal_demo: "Lihat Demo",
    modal_code: "Lihat Kode",
    modal_drive: "Lihat di Drive",
    reflections_title: "Refleksi",
    reflection_journey_title: "Perjalanan Belajar Saya",
    reflection_challenges_title: "Tantangan Utama",
    reflection_highlights_title: "Momen Paling Membanggakan",
    reflection_aspirations_title: "Aspirasi Masa Depan",
    contact_title: "Hubungi Saya",
    contact_subtitle: "Jangan ragu untuk menghubungi saya untuk kolaborasi, peluang kerja, atau sekadar menyapa!",
    social_title: "Terhubung Dengan Saya",
    footer_text: "Dibuat dengan sepenuh hati untuk Universitas Airlangga.",
    footer_sub: "Proyek Ujian Tengah Semester - Teknik Informatika"
  }
}

// Apply static UI translations
function applyStaticTranslations(lang) {
  const dict = uiTranslations[lang] || uiTranslations.en
  document.documentElement.lang = lang
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n")
    if (dict[key]) {
      el.textContent = dict[key]
    }
  })

  const langBtn = document.getElementById("langToggle")
  if (langBtn) {
    langBtn.textContent = lang === "en" ? "ID" : "EN"
    langBtn.title = lang === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English"
  }
}

// Fetch data from JSON file based on language
async function loadData(lang = currentLang) {
  const fileName = lang === "id" ? "data-id.json" : "data.json"
  try {
    const response = await fetch(fileName)
    if (!response.ok) throw new Error(`Failed to load ${fileName}`)
    portfolioData = await response.json()
    applyStaticTranslations(lang)
    populateContent()
    initScrollAnimations()
  } catch (error) {
    console.error("Error loading data:", error)
    setDefaultData()
  }
}

// Use default data as fallback
function setDefaultData() {
  portfolioData = {
    personal: {
      name: "Your Name",
      title: "Information Engineering Student",
      major: "Information Engineering",
      location: "Surabaya, Indonesia",
      email: "festianaramaya@gmail.com",
      phone: "088217803188",
      whatsapp: "https://wa.me/088217803188",
      linkedin: "https://linkedin.com/in/yourprofile",
      github: "https://github.com/festianaramaya",
      instagram: "https://instagram.com/festiana.rp",
      twitter: "https://x.com/f3cti",
      videoIntro: "https://youtube.com/watch?v=your-video",
      resumePdf: "your-resume.pdf",
    },
    home: {
      welcome: "Welcome to My Portfolio",
      subtitle: "Building the future, one project at a time",
      quote: "The only way to do great work is to love what you do. - Steve Jobs",
    },
    about: {
      bio: "I'm a passionate student at Universitas Airlangga, majoring in Information Engineering. My journey in technology has been driven by curiosity and a desire to create meaningful solutions that make a difference in people's lives.",
      interests: ["Web Development", "UI/UX Design", "Data Science", "Mobile Apps"],
      goals: [
        "Become a full-stack developer",
        "Contribute to open-source projects",
        "Build products that solve real-world problems",
      ],
    },
    reflections: {
      journey:
        "My time at Universitas Airlangga has been transformative. From learning the fundamentals of programming to building complex applications, each project has taught me valuable lessons about problem-solving, teamwork, and perseverance. The challenges I've faced have shaped me into a more resilient and creative thinker.",
      challenges:
        "Balancing multiple projects while maintaining academic excellence, learning new technologies independently, and collaborating effectively in team environments.",
      highlights:
        "Successfully deploying my first full-stack application, presenting at university tech events, and mentoring junior students in programming fundamentals.",
      aspirations:
        "I aim to continue growing as a developer, contribute to meaningful open-source projects, and eventually build technology solutions that positively impact my community.",
    },
    projects: [],
    organizations: [],
    committees: [],
    certifications: [],
    skills: { soft: [], hard: [] },
    achievements: [],
  }
  applyStaticTranslations(currentLang)
  populateContent()
}

// Populate content from data
function populateContent() {
  const data = portfolioData
  const dict = uiTranslations[currentLang] || uiTranslations.en

  // Home section
  document.getElementById("homeTitle").textContent = data.home.welcome
  document.getElementById("homeSubtitle").textContent = data.home.subtitle
  document.getElementById("homeQuote").textContent = data.home.quote

  // About section
  document.getElementById("aboutName").textContent = `${dict.about_greeting} ${data.personal.name}`
  document.getElementById("aboutMajor").textContent = data.personal.major
  document.getElementById("aboutLocation").textContent = data.personal.location
  document.getElementById("aboutBio").textContent = data.about.bio

  // Interests
  const interestsContainer = document.getElementById("interestsTags")
  interestsContainer.innerHTML = data.about.interests.map((interest) => `<span class="tag">${interest}</span>`).join("")

  // Goals
  const goalsList = document.getElementById("goalsList")
  goalsList.innerHTML = data.about.goals.map((goal) => `<li>${goal}</li>`).join("")

  // Links
  document.getElementById("videoLink").href = data.personal.videoIntro
  document.getElementById("linkedinLink").href = data.personal.linkedin

  // Resume PDF
  if (data.personal.resumePdf && data.personal.resumePdf !== "your-resume.pdf") {
    const resumeIframe = document.getElementById("resumeIframe")
    const pdfPlaceholder = document.getElementById("pdfPlaceholder")
    const downloadBtn = document.getElementById("downloadResumeBtn")

    resumeIframe.src = data.personal.resumePdf
    resumeIframe.style.display = "block"
    pdfPlaceholder.style.display = "none"
    downloadBtn.href = data.personal.resumePdf
  } else {
    const resumeIframe = document.getElementById("resumeIframe")
    const pdfPlaceholder = document.getElementById("pdfPlaceholder")
    const downloadBtn = document.getElementById("downloadResumeBtn")

    resumeIframe.style.display = "none"
    pdfPlaceholder.style.display = "flex"
    downloadBtn.href = "#"
    downloadBtn.onclick = (e) => {
      e.preventDefault()
      alert("Please add your resume PDF file to the public folder and update the resumePdf field in data.json")
    }
  }

  // Internships
  if (data.internships) {
    renderInternships(data.internships)
  }

  // Organizations
  if (data.organizations) {
    renderOrganizations(data.organizations)
  }

  // Committees
  if (data.committees) {
    renderCommittees(data.committees)
  }

  // Certifications, Skills, and Achievements
  if (data.certifications) {
    renderCertifications(data.certifications)
  }
  if (data.skills) {
    renderSkills(data.skills)
  }
  if (data.achievements) {
    renderAchievements(data.achievements)
  }

  // Reflections
  document.getElementById("reflectionText").textContent = data.reflections.journey
  document.getElementById("challengesText").textContent = data.reflections.challenges
  document.getElementById("highlightsText").textContent = data.reflections.highlights
  document.getElementById("aspirationsText").textContent = data.reflections.aspirations

  // Contact
  document.getElementById("contactEmail").textContent = data.personal.email
  document.getElementById("contactEmail").href = `mailto:${data.personal.email}`
  document.getElementById("contactWhatsapp").href = data.personal.whatsapp

  // Social links
  document.getElementById("socialLinkedin").href = data.personal.linkedin
  document.getElementById("socialGithub").href = data.personal.github
  document.getElementById("socialInstagram").href = data.personal.instagram
  document.getElementById("socialTwitter").href = data.personal.twitter

  // Footer
  document.getElementById("footerName").textContent = data.personal.name

  // Projects
  renderProjects(data.projects)
}

// Render internships
function renderInternships(internships) {
  const internshipsList = document.getElementById("internshipsList")
  if (!internshipsList) return
  internshipsList.innerHTML = internships
    .map(
      (intern) => `
        <div class="timeline-item fade-in">
          <div class="timeline-marker"></div>
          <div class="timeline-content">
              <div class="timeline-header">
                  <h3>${intern.company}</h3>
                  <span class="timeline-period">${intern.period}</span>
              </div>
              <p class="timeline-role">${intern.role}</p>
              <p class="timeline-description">${intern.description}</p>
          </div>
        </div>
      `,
    )
    .join("")
}

// Render projects
function renderProjects(projects) {
  const dict = uiTranslations[currentLang] || uiTranslations.en
  const projectsGrid = document.getElementById("projectsGrid")
  projectsGrid.innerHTML = projects
    .map(
      (project) => `
        <div class="project-card" onclick="openProjectModal(${project.id})">
            <img src="${project.image}" alt="${project.title}" class="project-image">
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
                </div>
                <div class="project-links">
                    <span class="project-link">${dict.view_details}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Open project modal
function openProjectModal(projectId) {
  const project = portfolioData.projects.find((p) => p.id === projectId)
  if (!project) return
  const dict = uiTranslations[currentLang] || uiTranslations.en

  const modalBody = document.getElementById("modalBody")
  modalBody.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="modal-image">
        <h2 class="modal-title">${project.title}</h2>
        <div class="project-tags" style="margin-bottom: 1.5rem;">
            ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
        </div>
        <p class="modal-description">${project.fullDescription}</p>
        <div class="modal-details">
            <div class="modal-detail-item">
                <h4>${dict.modal_tech}</h4>
                <div class="interests-tags">
                    ${project.technologies.map((tech) => `<span class="tag">${tech}</span>`).join("")}
                </div>
            </div>
            <div class="modal-detail-item">
                <h4>${dict.modal_features}</h4>
                <ul>
                    ${project.features.map((feature) => `<li>${feature}</li>`).join("")}
                </ul>
            </div>
        </div>
        <div class="modal-links">
            ${project.links.demo && project.links.demo !== "#" ? `<a href="${project.links.demo}" class="btn btn-primary" target="_blank">${dict.modal_demo}</a>` : ""}
            ${project.links.github && project.links.github !== "#" ? `<a href="${project.links.github}" class="btn btn-secondary" target="_blank">${dict.modal_code}</a>` : ""}
            ${project.links.drive ? `<a href="${project.links.drive}" class="btn btn-secondary" target="_blank">${dict.modal_drive}</a>` : ""}
        </div>
    `

  const modal = document.getElementById("projectModal")
  modal.classList.add("active")
  document.body.style.overflow = "hidden"
}

// Close modal
function closeModal() {
  const modal = document.getElementById("projectModal")
  modal.classList.remove("active")
  document.body.style.overflow = "auto"
}

// Navigation functionality
const navbar = document.getElementById("navbar")
const navToggle = document.getElementById("navToggle")
const navMenu = document.getElementById("navMenu")
const navLinks = document.querySelectorAll(".nav-link")

let lastScroll = 0

// Hide/show navbar on scroll
window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > lastScroll && currentScroll > 100) {
    navbar.classList.add("hidden")
  } else {
    navbar.classList.remove("hidden")
  }

  lastScroll = currentScroll

  // Update active nav link
  updateActiveNavLink()
})

// Toggle mobile menu
navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
  navToggle.classList.toggle("active")
})

// Close mobile menu when clicking a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
    navToggle.classList.remove("active")
  })
})

// Language toggle event listener
const langToggleBtn = document.getElementById("langToggle")
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "id" : "en"
    localStorage.setItem("portfolioLang", currentLang)
    loadData(currentLang)
  })
}

// Update active nav link based on scroll position
function updateActiveNavLink() {
  const sections = document.querySelectorAll(".section")
  const scrollPos = window.pageYOffset + 100

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.offsetHeight
    const sectionId = section.getAttribute("id")

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active")
        }
      })
    }
  })
}

// Modal event listeners
document.getElementById("modalClose").addEventListener("click", closeModal)
document.getElementById("modalOverlay").addEventListener("click", closeModal)

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal()
  }
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Render organizations
function renderOrganizations(organizations) {
  const organizationsList = document.getElementById("organizationsList")
  organizationsList.innerHTML = organizations
    .map((org) => {
      if (org.link) {
        return `
          <div class="timeline-item fade-in">
            <div class="timeline-marker"></div>
            <a href="${org.link}" target="_blank" rel="noopener noreferrer" class="timeline-card-link">
              <div class="timeline-content">
                  <div class="timeline-header">
                      <h3>${org.name}</h3>
                      <span class="timeline-period">${org.period}</span>
                  </div>
                  <p class="timeline-role">${org.role}</p>
                  <p class="timeline-description">${org.description}</p>
              </div>
            </a>
          </div>
        `
      } else {
        return `
          <div class="timeline-item fade-in">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <h3>${org.name}</h3>
                    <span class="timeline-period">${org.period}</span>
                </div>
                <p class="timeline-role">${org.role}</p>
                <p class="timeline-description">${org.description}</p>
            </div>
          </div>
        `
      }
    })
    .join("")
}

// Render committees
function renderCommittees(committees) {
  const committeesList = document.getElementById("committeesList")
  committeesList.innerHTML = committees
    .map((committee) => {
      if (committee.link) {
        return `
          <div class="timeline-item fade-in">
            <div class="timeline-marker"></div>
            <a href="${committee.link}" target="_blank" rel="noopener noreferrer" class="timeline-card-link">
              <div class="timeline-content">
                  <div class="timeline-header">
                      <h3>${committee.event}</h3>
                      <span class="timeline-period">${committee.period}</span>
                  </div>
                  <p class="timeline-role">${committee.role}</p>
              </div>
            </a>
          </div>
        `
      } else {
        return `
          <div class="timeline-item fade-in">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <h3>${committee.event}</h3>
                    <span class="timeline-period">${committee.period}</span>
                </div>
                <p class="timeline-role">${committee.role}</p>
            </div>
          </div>
        `
      }
    })
    .join("")
}

// Render certifications
function renderCertifications(certifications) {
  const certificationsList = document.getElementById("certificationsList")
  certificationsList.innerHTML = certifications
    .map(
      (cert) => `
        <div class="certification-card">
            <div class="certification-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
                </svg>
            </div>
            <h3>${cert.name}</h3>
            <p class="cert-issuer">${cert.issuer}</p>
            <p class="cert-year">${cert.year}</p>
        </div>
    `,
    )
    .join("")
}

// Render skills
function renderSkills(skills) {
  const softSkillsList = document.getElementById("softSkillsList")
  const hardSkillsList = document.getElementById("hardSkillsList")

  softSkillsList.innerHTML = skills.soft.map((skill) => `<span class="tag">${skill}</span>`).join("")
  hardSkillsList.innerHTML = skills.hard.map((skill) => `<span class="tag">${skill}</span>`).join("")
}

// Render achievements
function renderAchievements(achievements) {
  const achievementsList = document.getElementById("achievementsList")
  achievementsList.innerHTML = achievements.map((achievement) => `<li>${achievement}</li>`).join("")
}

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible")
      }
    })
  }, observerOptions)

  // Observe all elements with animation classes
  document.querySelectorAll(".fade-in, .slide-in-left, .slide-in-right, .scale-in").forEach((el) => {
    observer.observe(el)
  })
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadData(currentLang)
})