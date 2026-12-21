// Mock instructor data shaped like the future API responses.
// TODO: replace these exports with axios calls once the backend is ready,
// e.g. const { data } = await axios.get('/instructor/dashboard')

export const instructorStats = {
  students: { total: 48, active: 44, joinedThisMonth: 6 },
  courses: { total: 3, published: 2, draft: 1, lecturesLive: 24 },
}

// Students waiting for the instructor to approve their account.
export const pendingApprovals = [
  {
    id: 'student-pending-01',
    name: 'Omar Khaled',
    email: 'omar.khaled@example.com',
    course: 'JavaScript Fundamentals',
    requestedLabel: '2 hours ago',
  },
  {
    id: 'student-pending-02',
    name: 'Salma Nabil',
    email: 'salma.nabil@example.com',
    course: 'Front-End Development',
    requestedLabel: '5 hours ago',
  },
  {
    id: 'student-pending-03',
    name: 'Karim Fathy',
    email: 'karim.fathy@example.com',
    course: 'JavaScript Fundamentals',
    requestedLabel: 'yesterday',
  },
  {
    id: 'student-pending-04',
    name: 'Nour El Din',
    email: 'nour.eldin@example.com',
    course: 'Node.js and Express',
    requestedLabel: 'yesterday',
  },
]

// Submissions waiting to be graded.
export const needsGrading = [
  {
    id: 'submission-01',
    studentName: 'Hana Mostafa',
    assignment: 'Node.js API — build the REST layer',
    submittedLabel: '2 hours ago',
  },
  {
    id: 'submission-02',
    studentName: 'Omar Khaled',
    assignment: 'Node.js API — build the REST layer',
    submittedLabel: '5 hours ago',
  },
  {
    id: 'submission-03',
    studentName: 'Salma Nabil',
    assignment: 'Fetch and error states',
    submittedLabel: 'yesterday',
  },
  {
    id: 'submission-04',
    studentName: 'Youssef Tarek',
    assignment: 'Fetch and error states',
    submittedLabel: 'yesterday',
  },
  {
    id: 'submission-05',
    studentName: 'Karim Fathy',
    assignment: 'Fetch and error states',
    submittedLabel: '2 days ago',
  },
]

// What is coming up across the courses.
export const upcoming = [
  { id: 'upcoming-01', label: 'Lecture 9 goes up', course: 'Node.js' },
  { id: 'upcoming-02', label: 'Quiz 4 opens', course: 'JavaScript' },
  { id: 'upcoming-03', label: 'Assignment 3 due', course: 'Front-End' },
  { id: 'upcoming-04', label: 'Quiz 4 closes', course: 'JavaScript' },
]

// TODO: axios.get('/instructor/students')
export const instructorStudents = [
  {
    id: 'student-01', name: 'Youssef Sameh', email: 'youssef@example.com',
    course: 'JavaScript Fundamentals', enrolledLabel: '12 Jan 2026',
    progressPercent: 62, status: 'Approved', averageMark: 88,
    attendance: '19 of 20 lectures', onTime: '7 of 9 submissions',
    lastActive: 'Today, 12:41',
    progress: [
      { course: 'JavaScript Fundamentals', label: '7 of 12 lectures', percent: 62 },
      { course: 'Front-End Development', label: '4 of 12 lectures', percent: 33 },
    ],
    recentWork: [
      { title: 'Fetch and error states', mark: 85, label: '27 Nov' },
      { title: 'Quiz 3 — JavaScript basics', mark: 92, label: '18 Dec' },
      { title: 'Intro to the DOM', mark: 90, label: '20 Nov' },
    ],
    note: 'Strong on the fetch work. Needs a nudge on deadlines.',
  },
  {
    id: 'student-02', name: 'Omar Khaled', email: 'omar.khaled@example.com',
    course: 'Front-End Development', enrolledLabel: '12 Jan 2026',
    progressPercent: 41, status: 'Approved', averageMark: 92,
    attendance: '18 of 20 lectures', onTime: '8 of 9 submissions',
    lastActive: 'Yesterday, 21:03',
    progress: [{ course: 'Front-End Development', label: '5 of 12 lectures', percent: 41 }],
    recentWork: [
      { title: 'Your first page', mark: 94, label: '13 Nov' },
      { title: 'Quiz 3 — JavaScript basics', mark: 74, label: '18 Dec' },
      { title: 'The DOM in practice', mark: 90, label: '20 Nov' },
    ],
    note: 'Steady pace, clean code.',
  },
  {
    id: 'student-03', name: 'Salma Nabil', email: 'salma.nabil@example.com',
    course: 'JavaScript Fundamentals', enrolledLabel: '12 Jan 2026',
    progressPercent: 78, status: 'Approved', averageMark: 95,
    attendance: '20 of 20 lectures', onTime: '9 of 9 submissions',
    lastActive: 'Today, 09:15',
    progress: [{ course: 'JavaScript Fundamentals', label: '9 of 12 lectures', percent: 78 }],
    recentWork: [
      { title: 'Fetch and error states', mark: 96, label: '27 Nov' },
      { title: 'Quiz 3 — JavaScript basics', mark: 68, label: '18 Dec' },
      { title: 'Intro to the DOM', mark: 95, label: '20 Nov' },
    ],
    note: 'Ahead of the group, help her stretch.',
  },
  {
    id: 'student-04', name: 'Youssef Tarek', email: 'youssef.tarek@example.com',
    course: 'Node.js and Express', enrolledLabel: '—',
    progressPercent: 0, status: 'Pending', averageMark: null,
    attendance: '—', onTime: '—', lastActive: 'Requested yesterday',
    progress: [], recentWork: [], note: '',
  },
  {
    id: 'student-05', name: 'Karim Fathy', email: 'karim.fathy@example.com',
    course: 'Node.js and Express', enrolledLabel: '—',
    progressPercent: 0, status: 'Pending', averageMark: null,
    attendance: '—', onTime: '—', lastActive: 'Requested 2 days ago',
    progress: [], recentWork: [], note: '',
  },
  {
    id: 'student-06', name: 'Ali Sherif', email: 'ali.sherif@example.com',
    course: 'Front-End Development', enrolledLabel: '12 Jan 2026',
    progressPercent: 12, status: 'Paused', averageMark: 42,
    attendance: '6 of 20 lectures', onTime: '2 of 9 submissions',
    lastActive: '5 days ago',
    progress: [{ course: 'Front-End Development', label: '1 of 12 lectures', percent: 12 }],
    recentWork: [{ title: 'Your first page', mark: 42, label: '13 Nov' }],
    note: 'Paused by agreement, check in soon.',
  },
  {
    id: 'student-07', name: 'Hana Mostafa', email: 'hana.mostafa@example.com',
    course: 'JavaScript Fundamentals', enrolledLabel: '12 Jan 2026',
    progressPercent: 54, status: 'Approved', averageMark: 61,
    attendance: '15 of 20 lectures', onTime: '5 of 9 submissions',
    lastActive: 'Yesterday, 18:20',
    progress: [{ course: 'JavaScript Fundamentals', label: '6 of 12 lectures', percent: 54 }],
    recentWork: [{ title: 'Fetch and error states', mark: 64, label: '27 Nov' }],
    note: 'Needs support on async topics.',
  },
  {
    id: 'student-08', name: 'Nour Hassan', email: 'nour.hassan@example.com',
    course: 'Front-End Development', enrolledLabel: '12 Jan 2026',
    progressPercent: 67, status: 'Approved', averageMark: 78,
    attendance: '17 of 20 lectures', onTime: '7 of 9 submissions',
    lastActive: 'Today, 10:05',
    progress: [{ course: 'Front-End Development', label: '8 of 12 lectures', percent: 67 }],
    recentWork: [{ title: 'The DOM in practice', mark: 81, label: '16 Dec' }],
    note: 'Consistent, good questions in class.',
  },
  {
    id: 'student-pending-04', name: 'Nour El Din', email: 'nour.eldin@example.com',
    course: 'Node.js and Express', enrolledLabel: '—',
    progressPercent: 0, status: 'Pending', averageMark: null,
    attendance: '—', onTime: '—', lastActive: 'Requested yesterday',
    progress: [], recentWork: [], note: '',
  },
]

// TODO: axios.get('/instructor/courses')
export const instructorCourses = [
  {
    id: 'javascript-fundamentals', title: 'JavaScript Fundamentals',
    code: 'JS-101', track: 'Front-end track', status: 'Published',
    students: 22, summary: 'The language properly: scope, the event loop, promises and error handling.',
    coverImage: null,
    gradeWeights: { assignments: 40, quizzes: 30, finalProject: 30 },
    certificateEnabled: true,
    lectures: [
      { id: 'lec-09', title: 'Async, promises and await', description: 'Promises, async and await, and where the error handling goes.', length: '51 min', status: 'Published', order: 3, scheduledAt: '', noteForStudents: 'Try the worksheet before the next lecture.', notifyStudents: true, resources: [{ id: 'res-01', name: 'async-cheatsheet.pdf', size: 245000 }], videoSource: { type: 'file', name: 'async-promises.mp4', size: 184000000 } },
      { id: 'lec-08', title: 'Fetch and error states', description: 'Calling an API and handling loading, empty and error states calmly.', length: '47 min', status: 'Published', order: 2, scheduledAt: '', noteForStudents: '', notifyStudents: true, resources: [], videoSource: { type: 'url', url: 'https://youtube.com/watch?v=example' } },
      { id: 'lec-07', title: 'The DOM in practice', description: 'Selecting, creating and updating elements without a framework.', length: '44 min', status: 'Published', order: 1, scheduledAt: '', noteForStudents: '', notifyStudents: false, resources: [{ id: 'res-02', name: 'dom-exercises.zip', size: 640000 }] },
      { id: 'lec-10', title: 'Modules and the build step', description: 'Splitting code into modules and what the build step actually does.', length: '—', status: 'Scheduled', order: 4, scheduledAt: '2026-12-28T18:00', noteForStudents: 'Bring your project folder, we will split it together.', notifyStudents: true, resources: [] },
    ],
  },
  {
    id: 'front-end-development', title: 'Front-End Development',
    code: 'FE-102', track: 'Front-end track', status: 'Published',
    students: 18, summary: 'HTML, CSS and the browser, from the first page to a finished, responsive product.',
    coverImage: null,
    gradeWeights: { assignments: 50, quizzes: 20, finalProject: 30 },
    certificateEnabled: true,
    lectures: [
      { id: 'lec-05', title: 'Layout with grid and flex', description: 'Grid for the page, flex for the parts inside it.', length: '46 min', status: 'Published', order: 2, scheduledAt: '', noteForStudents: '', notifyStudents: true, resources: [] },
      { id: 'lec-04', title: 'Forms and validation', description: 'Building forms people can finish, with kind validation.', length: '39 min', status: 'Published', order: 1, scheduledAt: '', noteForStudents: '', notifyStudents: false, resources: [] },
      { id: 'lec-06', title: 'Responsive patterns', description: 'Patterns that keep a layout calm on a small screen.', length: '42 min', status: 'Draft', order: 3, scheduledAt: '', noteForStudents: '', notifyStudents: false, resources: [] },
    ],
  },
  {
    id: 'node-express', title: 'Node.js and Express',
    code: 'BE-201', track: 'Back-end track', status: 'Draft',
    students: 8, summary: 'APIs, databases and deployment, with a real project running by the last lecture.',
    coverImage: null,
    gradeWeights: { assignments: 40, quizzes: 20, finalProject: 40 },
    certificateEnabled: false,
    lectures: [
      { id: 'lec-01', title: 'Node from the ground up', description: 'What Node is, and running your first server.', length: '38 min', status: 'Draft', order: 1, scheduledAt: '', noteForStudents: '', notifyStudents: false, resources: [] },
      { id: 'lec-02', title: 'Express routes and middleware', description: 'Routes, middleware, and keeping controllers thin.', length: '45 min', status: 'Draft', order: 2, scheduledAt: '', noteForStudents: '', notifyStudents: false, resources: [] },
      { id: 'lec-03', title: 'Working with a database', description: 'Queries in one place, and returning proper status codes.', length: '—', status: 'Draft', order: 3, scheduledAt: '', noteForStudents: '', notifyStudents: false, resources: [] },
    ],
  },
]

// TODO: axios.get('/instructor/grading')
export const gradingSubmissions = [
  ...needsGrading.map((item, index) => ({
    ...item,
    course: index < 2 ? 'Node.js and Express' : 'JavaScript Fundamentals',
    fileName: index < 2 ? 'rest-api.zip' : 'fetch-states.zip',
    fileLabel: index < 2 ? '1.8 MB' : '640 KB',
    note: 'My submission for this assignment. The README explains how to run it.',
    rubric: index < 2
      ? 'Routes 40 · errors 30 · quality 20 · readme 10'
      : 'Fetch calls 40 · error states 30 · quality 20 · readme 10',
    rubricItems: index < 2
      ? [
          { label: 'Routes', max: 40 },
          { label: 'Errors', max: 30 },
          { label: 'Quality', max: 20 },
          { label: 'Readme', max: 10 },
        ]
      : [
          { label: 'Fetch calls', max: 40 },
          { label: 'Error states', max: 30 },
          { label: 'Quality', max: 20 },
          { label: 'Readme', max: 10 },
        ],
    maxScore: 100,
    status: 'Waiting',
  })),
  {
    id: 'submission-06', studentName: 'Nour Hassan',
    assignment: 'Responsive patterns', course: 'Front-End Development',
    submittedLabel: '3 hours ago', fileName: 'responsive-patterns.zip',
    fileLabel: '920 KB',
    note: 'Checked it on a small screen first, then scaled it up.',
    rubric: 'Layout 40 · responsiveness 30 · quality 20 · readme 10',
    rubricItems: [
      { label: 'Layout', max: 40 },
      { label: 'Responsiveness', max: 30 },
      { label: 'Quality', max: 20 },
      { label: 'Readme', max: 10 },
    ],
    maxScore: 100,
    status: 'Waiting',
  },
  {
    id: 'submission-07', studentName: 'Omar Khaled',
    assignment: 'Layout with grid and flex', course: 'Front-End Development',
    submittedLabel: 'yesterday', fileName: 'grid-flex-layout.zip',
    fileLabel: '780 KB',
    note: 'The README explains the layout choices.',
    rubric: 'Layout 40 · spacing 30 · quality 20 · readme 10',
    rubricItems: [
      { label: 'Layout', max: 40 },
      { label: 'Spacing', max: 30 },
      { label: 'Quality', max: 20 },
      { label: 'Readme', max: 10 },
    ],
    maxScore: 100,
    status: 'Waiting',
  },
]

export const gradedSubmissions = [
  { id: 'graded-01', studentName: 'Nour Hassan', assignment: 'Fetch and error states', course: 'JavaScript Fundamentals', submittedLabel: '20 Dec', score: 81, feedback: 'Clean handling of the error states.' },
  { id: 'graded-02', studentName: 'Hana Mostafa', assignment: 'The DOM in practice', course: 'Front-End Development', submittedLabel: '16 Dec', score: 64, feedback: 'Works, but tidy the event listeners.' },
  { id: 'graded-03', studentName: 'Ali Sherif', assignment: 'Your first page', course: 'Front-End Development', submittedLabel: '11 Dec', score: 42, feedback: 'Missing the second section, resubmit when ready.' },
  { id: 'graded-04', studentName: 'Salma Nabil', assignment: 'Fetch and error states', course: 'JavaScript Fundamentals', submittedLabel: '19 Dec', score: 96, feedback: 'Excellent, clear and complete.' },
  { id: 'graded-05', studentName: 'Youssef Sameh', assignment: 'Express routes — first API', course: 'Node.js and Express', submittedLabel: '18 Dec', score: 88, feedback: 'Solid routes, watch the error shapes.' },
]

// TODO: axios.get('/instructor/grades')
export const instructorGrades = [
  {
    courseId: 'javascript-fundamentals', courseTitle: 'JavaScript Fundamentals',
    students: 22, average: 82, gradesPublished: true, gradesLocked: false,
    rows: [
      { student: 'Salma Nabil', assignments: 94, quizzes: 96, overall: 95, standing: 'Pass' },
      { student: 'Youssef Sameh', assignments: 88, quizzes: 90, overall: 89, standing: 'Pass' },
      { student: 'Hana Mostafa', assignments: 64, quizzes: 58, overall: 61, standing: 'At risk' },
    ],
    distribution: [
      { range: '90 – 100', count: 6 }, { range: '80 – 89', count: 12 },
      { range: '70 – 79', count: 14 }, { range: '60 – 69', count: 9 },
      { range: 'Below 60', count: 7 },
    ],
  },
  {
    courseId: 'front-end-development', courseTitle: 'Front-End Development',
    students: 18, average: 76, gradesPublished: false, gradesLocked: false,
    rows: [
      { student: 'Omar Khaled', assignments: 92, quizzes: null, overall: 92, standing: 'Pass' },
      { student: 'Nour Hassan', assignments: 76, quizzes: 81, overall: 78, standing: 'Pass' },
      { student: 'Ali Sherif', assignments: 42, quizzes: null, overall: 42, standing: 'Incomplete' },
    ],
    distribution: [
      { range: '90 – 100', count: 3 }, { range: '80 – 89', count: 5 },
      { range: '70 – 79', count: 6 }, { range: '60 – 69', count: 3 },
      { range: 'Below 60', count: 1 },
    ],
  },
  {
    courseId: 'node-express', courseTitle: 'Node.js and Express',
    students: 8, average: null, gradesPublished: false, gradesLocked: false, rows: [], distribution: [],
  },
]

// Instructor assignments: same three the students see, from the
// instructor side (status, submission counts).
// TODO: axios.get('/instructor/assignments')
export const instructorAssignments = [
  {
    id: 'node-api-rest-layer',
    title: 'Node.js API — build the REST layer',
    courseId: 'node-express',
    courseTitle: 'Node.js and Express',
    dueDate: '2026-12-21',
    dueLabel: 'Tonight, 23:59',
    points: 100,
    submissions: 2,
    status: 'Open', // 'Open' | 'Closed' | 'Draft'
    marks: [
      { student: 'Hana Mostafa', email: 'hana.mostafa@example.com', score: null, status: 'Waiting', submittedLabel: '2 hours ago' },
      { student: 'Omar Khaled', email: 'omar.khaled@example.com', score: null, status: 'Waiting', submittedLabel: '5 hours ago' },
    ],
    description:
      'Build the REST layer for the course project: routes for courses, lectures and students, reading and writing to Postgres. Keep the controllers thin, put the queries in one place, and return proper status codes.',
    requirements:
      'All five routes working against your own database, tested with Postman or curl.\nOne error handler for the whole app, returning JSON, never HTML.\nA short README with the routes, the request bodies and one example response each.',
  },
  {
    id: 'promises-worksheet',
    title: 'Promises worksheet',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    dueDate: '2026-12-18',
    dueLabel: 'Fri 18 Dec, 23:59',
    points: 50,
    submissions: 19,
    status: 'Closed',
    marks: [
      { student: 'Salma Nabil', email: 'salma.nabil@example.com', score: 48, status: 'Graded', submittedLabel: '18 Dec' },
      { student: 'Youssef Sameh', email: 'youssef@example.com', score: 44, status: 'Graded', submittedLabel: '18 Dec' },
      { student: 'Hana Mostafa', email: 'hana.mostafa@example.com', score: 31, status: 'Graded', submittedLabel: '17 Dec' },
    ],
    description:
      'The worksheet from lecture 08: rewrite the callback examples with promises, then with async and await, and note where the error handling changes.',
    requirements:
      'All six examples rewritten both ways.\nOne short note per example on error handling.',
  },
  {
    id: 'dom-events-exercise',
    title: 'DOM events exercise',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    dueDate: '2026-12-11',
    dueLabel: 'Fri 11 Dec, 23:59',
    points: 100,
    submissions: 21,
    status: 'Closed',
    marks: [
      { student: 'Salma Nabil', email: 'salma.nabil@example.com', score: 95, status: 'Graded', submittedLabel: '11 Dec' },
      { student: 'Youssef Sameh', email: 'youssef@example.com', score: 90, status: 'Graded', submittedLabel: '11 Dec' },
      { student: 'Hana Mostafa', email: 'hana.mostafa@example.com', score: 64, status: 'Graded', submittedLabel: '10 Dec' },
    ],
    description:
      'Wire up the exercise page with event delegation: one listener on the list, not one per item.',
    requirements: 'One delegated listener.\nKeyboard support for every action.',
  },
]

// Instructor quizzes: same three the students see, with the questions
// and correct answers only the instructor can view.
// TODO: axios.get('/instructor/quizzes')
export const instructorQuizzes = [
  {
    id: 'quiz-4-promises-and-async',
    title: 'Quiz 4 — Promises and async',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    durationMin: 20,
    passScore: 60,
    availableDate: '2026-12-21',
    closesLabel: 'closes Sun 27 Dec, 23:59',
    closeDate: '2026-12-27T23:59',
    attemptsAllowed: 2,
    shuffleQuestions: true,
    shuffleOptions: true,
    gradeRelease: 'after-close', // 'immediately' | 'after-close' | 'manual'
    recentAttempts: [
      { id: 'attempt-q4-01', studentName: 'Salma Nabil', email: 'salma.nabil@example.com', score: 10, maxScore: 10, attemptNumber: 1, submittedLabel: 'Today, 11:20', status: 'Submitted' },
      { id: 'attempt-q4-02', studentName: 'Youssef Sameh', email: 'youssef@example.com', score: 8, maxScore: 10, attemptNumber: 1, submittedLabel: 'Today, 10:05', status: 'Submitted' },
      { id: 'attempt-q4-03', studentName: 'Hana Mostafa', email: 'hana.mostafa@example.com', score: 6, maxScore: 10, attemptNumber: 2, submittedLabel: 'Yesterday, 21:40', status: 'Submitted' },
    ],
    attempts: 9,
    status: 'Open', // 'Open' | 'Closed' | 'Draft'
    questions: [
      {
        question: 'Which of these runs after the current call stack is empty?',
        options: [
          "A promise's .then() callback",
          'A setTimeout callback with a 0 ms delay',
          'The next line of the same function',
          'Anything inside a try / catch block',
        ],
        correctIndex: 0,
        points: 2,
      },
      {
        question: 'What does await do to the function it sits in?',
        options: [
          'Blocks the whole program',
          'Pauses it until the promise settles',
          'Runs it in a worker thread',
          'Cancels the promise',
        ],
        correctIndex: 1,
        points: 2,
      },
      {
        question: 'Which runs first: a microtask or a macrotask?',
        options: ['A macrotask', 'Whichever was queued first', 'A microtask', 'They run together'],
        correctIndex: 2,
        points: 2,
      },
      {
        question: 'What does .catch() return?',
        options: ['undefined', 'The error', 'Nothing', 'A new promise'],
        correctIndex: 3,
        points: 2,
      },
      {
        question: 'Which is not a state of a promise?',
        options: ['Pending', 'Waiting', 'Fulfilled', 'Rejected'],
        correctIndex: 1,
        points: 2,
      },
    ],
  },
  {
    id: 'quiz-3-javascript-basics',
    title: 'Quiz 3 — JavaScript basics',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    durationMin: 20,
    passScore: 60,
    availableDate: '2026-12-18',
    closesLabel: 'closed Sun 20 Dec, 23:59',
    closeDate: '2026-12-20T23:59',
    attemptsAllowed: 1,
    shuffleQuestions: false,
    shuffleOptions: true,
    gradeRelease: 'immediately',
    recentAttempts: [
      { id: 'attempt-q3-01', studentName: 'Youssef Sameh', email: 'youssef@example.com', score: 9, maxScore: 10, attemptNumber: 1, submittedLabel: '18 Dec', status: 'Submitted' },
      { id: 'attempt-q3-02', studentName: 'Omar Khaled', email: 'omar.khaled@example.com', score: 7, maxScore: 10, attemptNumber: 1, submittedLabel: '18 Dec', status: 'Submitted' },
      { id: 'attempt-q3-03', studentName: 'Salma Nabil', email: 'salma.nabil@example.com', score: 7, maxScore: 10, attemptNumber: 1, submittedLabel: '19 Dec', status: 'Submitted' },
    ],
    attempts: 20,
    status: 'Closed',
    questions: [
      {
        question: 'Which keyword stops a loop early?',
        options: ['stop', 'exit', 'break', 'return false'],
        correctIndex: 2,
        points: 2,
      },
      {
        question: 'What is the difference between == and ===?',
        options: [
          'There is none',
          '=== compares type as well',
          '== is faster',
          '=== only works on numbers',
        ],
        correctIndex: 1,
        points: 2,
      },
      {
        question: 'Which of these creates a new promise?',
        options: ['async function()', 'Promise.make()', 'new Promise()', 'await'],
        correctIndex: 2,
        points: 2,
      },
      {
        question: 'What happens to errors thrown inside an async function?',
        options: [
          'They crash the page',
          'They reject the returned promise',
          'They are ignored',
          'They become warnings',
        ],
        correctIndex: 1,
        points: 2,
      },
      {
        question: 'Which value is falsy?',
        options: ["'0'", '[]', '0', '{}'],
        correctIndex: 2,
        points: 2,
      },
    ],
  },
  {
    id: 'quiz-1-browser-and-dom',
    title: 'Quiz 1 — The browser and the DOM',
    courseId: 'front-end-development',
    courseTitle: 'Front-End Development',
    durationMin: 20,
    passScore: 60,
    availableDate: '2026-12-04',
    closesLabel: 'closed Sun 6 Dec, 23:59',
    closeDate: '2026-12-06T23:59',
    attemptsAllowed: 2,
    shuffleQuestions: true,
    shuffleOptions: false,
    gradeRelease: 'manual',
    recentAttempts: [
      { id: 'attempt-q1-01', studentName: 'Nour Hassan', email: 'nour.hassan@example.com', score: 5, maxScore: 6, attemptNumber: 1, submittedLabel: '5 Dec', status: 'Submitted' },
      { id: 'attempt-q1-02', studentName: 'Omar Khaled', email: 'omar.khaled@example.com', score: 6, maxScore: 6, attemptNumber: 1, submittedLabel: '5 Dec', status: 'Submitted' },
      { id: 'attempt-q1-03', studentName: 'Ali Sherif', email: 'ali.sherif@example.com', score: 3, maxScore: 6, attemptNumber: 2, submittedLabel: '6 Dec', status: 'Submitted' },
    ],
    attempts: 17,
    status: 'Closed',
    questions: [
      {
        question: 'Which keyword stops a loop early?',
        options: ['stop', 'exit', 'break', 'return false'],
        correctIndex: 2,
        points: 2,
      },
      {
        question: 'What is the difference between == and ===?',
        options: [
          'There is none',
          '=== compares type as well',
          '== is faster',
          '=== only works on numbers',
        ],
        correctIndex: 1,
        points: 2,
      },
      {
        question: 'Which value is falsy?',
        options: ["'0'", '[]', '0', '{}'],
        correctIndex: 2,
        points: 2,
      },
    ],
  },
]
