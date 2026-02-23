import { apiGet, requireAuth } from './api.js';

requireAuth('STUDENT');

const enrollmentList = document.getElementById('enrollmentList');
const coursesSelect = document.getElementById('coursesSelect');
const enrollBtn = document.getElementById('enrollBtn');
const status = document.getElementById('status');

async function loadEnrollments() {
  status.textContent = 'Loading enrollments...';
  try {
    const enrollments = await apiGet('/enrollments/me');
    enrollmentList.innerHTML = '';
    enrollments.forEach(e => {
      const li = document.createElement('li');
      li.textContent = `${e.course.title} - ${e.course.term} ${e.course.section}`;
      enrollmentList.appendChild(li);
    });
    status.textContent = '';
  } catch (err) {
    status.textContent = err.message;
  }
}

async function loadCourses() {
  const courses = await apiGet('/courses');
  coursesSelect.innerHTML = '<option value=\"\">Select course</option>';
  courses.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.title} (${c.term} - ${c.section})`;
    coursesSelect.appendChild(opt);
  });
}

enrollBtn.addEventListener('click', async () => {
  const courseId = coursesSelect.value;
  if (!courseId) return alert('Choose a course');
  try {
    await apiGet(`/enrollments/${courseId}/self`);
    status.textContent = 'Enrollment request sent';
    loadEnrollments();
  } catch (err) {
    status.textContent = err.message;
  }
});

loadCourses();
loadEnrollments();
