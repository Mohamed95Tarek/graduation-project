import { apiGet, apiPost, requireAuth } from './api.js';

requireAuth('INSTRUCTOR');

const courseForm = document.getElementById('courseForm');
const courseList = document.getElementById('courseList');
const moduleForm = document.getElementById('moduleForm');
const modulesList = document.getElementById('modulesList');
const assignmentForm = document.getElementById('assignmentForm');
const assignmentsList = document.getElementById('assignmentsList');

let selectedCourseId = null;

courseForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(courseForm));
  data.published = courseForm.published.checked;
  try {
    const course = await apiPost('/courses', data);
    selectedCourseId = course.id;
    courseForm.reset();
    loadCourses();
    loadModules();
    loadAssignments();
  } catch (err) {
    alert(err.message);
  }
});

courseList.addEventListener('change', (e) => {
  selectedCourseId = e.target.value;
  loadModules();
  loadAssignments();
});

moduleForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!selectedCourseId) return alert('Select a course first');
  const data = Object.fromEntries(new FormData(moduleForm));
  data.orderIndex = Number(data.orderIndex || 0);
  try {
    await apiPost(`/modules/${selectedCourseId}`, data);
    moduleForm.reset();
    loadModules();
  } catch (err) {
    alert(err.message);
  }
});

assignmentForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!selectedCourseId) return alert('Select a course first');
  const data = Object.fromEntries(new FormData(assignmentForm));
  data.maxPoints = Number(data.maxPoints || 100);
  try {
    await apiPost(`/assignments/${selectedCourseId}`, data);
    assignmentForm.reset();
    loadAssignments();
  } catch (err) {
    alert(err.message);
  }
});

async function loadCourses() {
  const courses = await apiGet('/courses');
  courseList.innerHTML = '<option value=\"\">Select course</option>';
  courses.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.title} (${c.term} - ${c.section})`;
    courseList.appendChild(opt);
  });
  if (!selectedCourseId && courses.length) {
    selectedCourseId = courses[0].id;
    courseList.value = selectedCourseId;
  }
}

async function loadModules() {
  if (!selectedCourseId) { modulesList.innerHTML = ''; return; }
  const modules = await apiGet(`/modules/${selectedCourseId}`);
  modulesList.innerHTML = '';
  modules.forEach(m => {
    const li = document.createElement('li');
    li.textContent = `${m.orderIndex}. ${m.title}`;
    modulesList.appendChild(li);
  });
}

async function loadAssignments() {
  if (!selectedCourseId) { assignmentsList.innerHTML = ''; return; }
  const assignments = await apiGet(`/assignments/course/${selectedCourseId}`);
  assignmentsList.innerHTML = '';
  assignments.forEach(a => {
    const li = document.createElement('li');
    li.textContent = `${a.title} (max ${a.maxPoints})`;
    assignmentsList.appendChild(li);
  });
}

loadCourses().then(() => {
  loadModules();
  loadAssignments();
});
