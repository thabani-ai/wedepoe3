/* NAVIGATION MENU TOGGLE*/
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
  });
}

/* PROJECT SEARCH + SORT */

// Sample project data (GreenSteps projects)
const projects = [
  { id: 1, name: "Khayelitsha Tree Planting", date: "June 2024", description: "200 indigenous trees planted with 50 volunteers." },
  { id: 2, name: "Durban Beach Clean-up", date: "March 2025", description: "300 kg of waste removed from Durban beaches." },
  { id: 3, name: "Johannesburg Recycling Drive", date: "January 2025", description: "500 households reached with recycling education." },
];

const projectContainer = document.getElementById('projectContainer');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');

function displayProjects(items) {
  if (!projectContainer) return; // Avoid errors on pages without project section
  projectContainer.innerHTML = '';
  items.forEach(project => {
    const projectDiv = document.createElement('div');
    projectDiv.classList.add('project-card');
    projectDiv.innerHTML = `
      <h3>${project.name}</h3>
      <p><strong>Date:</strong> ${project.date}</p>
      <p>${project.description}</p>
    `;
    projectContainer.appendChild(projectDiv);
  });
}

function filterAndSortProjects() {
  if (!searchInput || !sortSelect) return;
  let filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchInput.value.toLowerCase())
  );

  const sortValue = sortSelect.value;
  if (sortValue === 'name-asc') filteredProjects.sort((a,b) => a.name.localeCompare(b.name));
  if (sortValue === 'name-desc') filteredProjects.sort((a,b) => b.name.localeCompare(a.name));
  if (sortValue === 'date-asc') filteredProjects.sort((a,b) => new Date(a.date) - new Date(b.date));
  if (sortValue === 'date-desc') filteredProjects.sort((a,b) => new Date(b.date) - new Date(a.date));

  displayProjects(filteredProjects);
}

// Initial load (only runs on project page)
if (projectContainer) displayProjects(projects);
if (searchInput && sortSelect) {
  searchInput.addEventListener('input', filterAndSortProjects);
  sortSelect.addEventListener('change', filterAndSortProjects);
}

/*  LIGHTBOX GALLERY */
const galleryImages = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;

function openLightbox(index) {
  lightbox.style.display = 'flex';
  lightboxImg.src = galleryImages[index].src;
  currentIndex = index;
}

function closeLightbox() {
  lightbox.style.display = 'none';
}

function showPrev() {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  lightboxImg.src = galleryImages[currentIndex].src;
}

function showNext() {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  lightboxImg.src = galleryImages[currentIndex].src;
}

if (galleryImages.length > 0) {
  galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => openLightbox(index));
  });
}

if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
if (prevBtn) prevBtn.addEventListener('click', showPrev);
if (nextBtn) nextBtn.addEventListener('click', showNext);

window.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});


