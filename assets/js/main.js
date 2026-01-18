import { COURSES, TEACHERS, IMAGES } from './data.js';

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }));
  }

  // Highlight active link
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPath || (currentPath === '/' && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Page Specific Logic
  if (currentPath.includes('index.html') || currentPath === '/') {
    renderHomeCourses();
    renderHomeTeachers();
  } else if (currentPath.includes('courses.html')) {
    renderAllCourses();
  } else if (currentPath.includes('teachers.html')) {
    renderAllTeachers();
  } else if (currentPath.includes('teacher-profile.html')) {
    renderTeacherProfile();
  }
});

// Helper to create Course Card HTML
function createCourseCard(course) {
  const teacher = TEACHERS.find(t => t.id === course.teacherId);
  return `
    <div class="card">
      <div class="card-img-wrapper">
        <div style="position:absolute; top:12px; right:12px; z-index:10; background:white; padding:4px 12px; border-radius:100px; font-size:12px; font-weight:bold; color:var(--primary-color); box-shadow:0 2px 4px rgba(0,0,0,0.1);">
          ${course.level}
        </div>
        <img src="${course.image}" alt="${course.title}" class="card-img">
      </div>
      <div class="card-body">
        <h3 class="card-title">${course.title}</h3>
        <p class="card-text">${course.description}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; font-size:0.85rem; color:var(--text-light);">
          <span><i class="fa-regular fa-clock"></i> ${course.duration}</span>
          <span><i class="fa-solid fa-user"></i> ${teacher ? teacher.name : 'Staff'}</span>
        </div>
      </div>
      <div class="card-footer">
        <a href="contact.html?id=${course.id}">
          <button class="btn btn-primary" style="width:100%">Enroll Now</button>
        </a>
      </div>

    </div>
  `;
}

// Helper to create Teacher Card HTML
function createTeacherCard(teacher) {
  return `
    <div class="card">
      <div class="card-img-wrapper" style="padding-top: 120%;">
        <img src="${teacher.image}" alt="${teacher.name}" class="card-img">
      </div>
      <div class="card-body" style="text-align:center;">
        <span style="background:rgba(245, 158, 11, 0.1); color:var(--secondary-color); font-size:0.75rem; font-weight:bold; padding:4px 8px; border-radius:4px; text-transform:uppercase;">
          ${teacher.subject}
        </span>
        <h3 class="card-title" style="margin-top:0.5rem; margin-bottom:0.25rem;">${teacher.name}</h3>
        <p class="card-text" style="margin-bottom:1rem;">${teacher.experience} Experience</p>
      </div>
      <div class="card-footer">
        <a href="teacher-profile.html?id=${teacher.id}" class="btn btn-outline-primary" style="width:100%; display:block;">View Profile</a>
      </div>
    </div>
  `;
}

function renderHomeCourses() {
  const container = document.getElementById('popular-courses-grid');
  if (!container) return;
  const html = COURSES.slice(0, 4).map(createCourseCard).join('');
  container.innerHTML = html;
}

function renderHomeTeachers() {
  const container = document.getElementById('home-teachers-grid');
  if (!container) return;
  const html = TEACHERS.slice(0, 4).map(createTeacherCard).join('');
  container.innerHTML = html;
}

function renderAllCourses() {
  const container = document.getElementById('all-courses-grid');
  if (!container) return;
  const html = COURSES.map(createCourseCard).join('');
  container.innerHTML = html;
}

function renderAllTeachers() {
  const container = document.getElementById('all-teachers-grid');
  if (!container) return;
  const html = TEACHERS.map(createTeacherCard).join('');
  container.innerHTML = html;
}

function renderTeacherProfile() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const container = document.getElementById('profile-container');
  
  if (!container) return;

  const teacher = TEACHERS.find(t => t.id === id);
  
  if (!teacher) {
    container.innerHTML = '<div class="text-center py-20"><h2>Teacher not found</h2><a href="teachers.html" class="btn btn-primary mt-4">Back to Teachers</a></div>';
    return;
  }

  // Render Profile
  const teacherCourses = COURSES.filter(c => teacher.courses.includes(c.id));
  
  document.getElementById('profile-image').src = teacher.image;
  document.getElementById('profile-name').textContent = teacher.name;
  document.getElementById('profile-subject').textContent = teacher.subject + ' Expert';
  document.getElementById('profile-qualification').textContent = teacher.qualification;
  document.getElementById('profile-experience').textContent = teacher.experience + ' Experience';
  
  document.getElementById('about-name').textContent = teacher.name.split(' ')[1];
  document.getElementById('teacher-bio').textContent = teacher.bio;
  document.getElementById('teacher-style').textContent = teacher.style;

  const coursesHtml = teacherCourses.map(course => `
    <div style="background:white; padding:1.5rem; border-radius:0.5rem; border:1px solid var(--border-color); box-shadow:var(--shadow-sm);">
      <h3 style="font-size:1.1rem; font-weight:bold; margin-bottom:0.5rem;">${course.title}</h3>
      <p style="font-size:0.9rem; color:var(--text-light); margin-bottom:1rem;">${course.description}</p>
      <span style="font-size:0.8rem; font-weight:bold; color:var(--secondary-color); text-transform:uppercase;">
        ${course.duration} • ${course.level}
      </span>
    </div>
  `).join('');
  
  document.getElementById('teacher-courses-grid').innerHTML = coursesHtml;
}
