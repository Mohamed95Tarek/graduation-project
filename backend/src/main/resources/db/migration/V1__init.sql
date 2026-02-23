-- Users
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT TRUE
);

-- Courses
CREATE TABLE courses (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    level VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    term VARCHAR(255) NOT NULL,
    section VARCHAR(255) NOT NULL,
    instructor_id BIGINT NOT NULL,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_course_instructor FOREIGN KEY (instructor_id) REFERENCES users(id)
);

-- Enrollments
CREATE TABLE enrollments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    course_id BIGINT NOT NULL,
    student_id BIGINT NOT NULL,
    status VARCHAR(20) NOT NULL,
    enrolled_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_enrollment UNIQUE (course_id, student_id),
    CONSTRAINT fk_enrollment_course FOREIGN KEY (course_id) REFERENCES courses(id),
    CONSTRAINT fk_enrollment_student FOREIGN KEY (student_id) REFERENCES users(id)
);

-- Modules
CREATE TABLE modules (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    course_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_module_course FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- Resources
CREATE TABLE resources (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    module_id BIGINT NOT NULL,
    type VARCHAR(20) NOT NULL,
    url VARCHAR(2000),
    file_path VARCHAR(2000),
    duration_seconds INT,
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_resource_module FOREIGN KEY (module_id) REFERENCES modules(id)
);

-- Assignments
CREATE TABLE assignments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    course_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    due_at TIMESTAMP NULL,
    max_points INT DEFAULT 100,
    late_policy VARCHAR(255),
    CONSTRAINT fk_assignment_course FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- Submissions
CREATE TABLE submissions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    assignment_id BIGINT NOT NULL,
    student_id BIGINT NOT NULL,
    file_path VARCHAR(2000),
    grade DOUBLE,
    feedback VARCHAR(2000),
    submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    graded_at TIMESTAMP NULL,
    CONSTRAINT fk_submission_assignment FOREIGN KEY (assignment_id) REFERENCES assignments(id),
    CONSTRAINT fk_submission_student FOREIGN KEY (student_id) REFERENCES users(id)
);

-- Quizzes
CREATE TABLE quizzes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    course_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    available_from TIMESTAMP NULL,
    due_at TIMESTAMP NULL,
    time_limit_minutes INT,
    max_points INT DEFAULT 100,
    CONSTRAINT fk_quiz_course FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- Quiz Questions
CREATE TABLE quiz_questions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    quiz_id BIGINT NOT NULL,
    type VARCHAR(20) NOT NULL,
    prompt VARCHAR(2000) NOT NULL,
    options_json VARCHAR(2000),
    correct_answer VARCHAR(2000),
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_question_quiz FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
);

-- Quiz Attempts
CREATE TABLE quiz_attempts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    quiz_id BIGINT NOT NULL,
    student_id BIGINT NOT NULL,
    started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    submitted_at TIMESTAMP NULL,
    score DOUBLE,
    CONSTRAINT fk_attempt_quiz FOREIGN KEY (quiz_id) REFERENCES quizzes(id),
    CONSTRAINT fk_attempt_student FOREIGN KEY (student_id) REFERENCES users(id)
);

-- Announcements
CREATE TABLE announcements (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    course_id BIGINT NOT NULL,
    author_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    body TEXT NOT NULL,
    posted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_announcement_course FOREIGN KEY (course_id) REFERENCES courses(id),
    CONSTRAINT fk_announcement_author FOREIGN KEY (author_id) REFERENCES users(id)
);

-- Audit Logs
CREATE TABLE audit_logs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    actor_id BIGINT NOT NULL,
    action VARCHAR(255) NOT NULL,
    entity_type VARCHAR(255) NOT NULL,
    entity_id BIGINT,
    details VARCHAR(2000),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_audit_actor FOREIGN KEY (actor_id) REFERENCES users(id)
);

-- Seed users (passwords are bcrypt hashed)
INSERT INTO users (name, email, password, role, enabled) VALUES
('Admin', 'admin@example.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5nYeD1yfknhk6aoCA8DmSOSzrQ9q.', 'ADMIN', TRUE),
('Instructor One', 'instructor@example.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5nYeD1yfknhk6aoCA8DmSOSzrQ9q.', 'INSTRUCTOR', TRUE),
('Student One', 'student1@example.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5nYeD1yfknhk6aoCA8DmSOSzrQ9q.', 'STUDENT', TRUE),
('Student Two', 'student2@example.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5nYeD1yfknhk6aoCA8DmSOSzrQ9q.', 'STUDENT', TRUE);

-- Seed course
INSERT INTO courses (title, description, level, subject, term, section, instructor_id, published)
VALUES ('Intro to CS', 'Sample course for demo', 'Undergraduate', 'Computer Science', 'Fall 2025', 'A', 2, TRUE);

-- Seed enrollment
INSERT INTO enrollments (course_id, student_id, status) VALUES (1, 3, 'ACTIVE'), (1, 4, 'ACTIVE');

ALTER TABLE courses MODIFY created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP;