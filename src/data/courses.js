// Mock data shaped like the future API responses.
// TODO: replace these exports with axios calls once the backend is ready,
// e.g. const { data } = await axios.get('/student/courses')

function lecture(number, title, durationMin, status, extra = {}) {
  return {
    id: `lecture-${String(number).padStart(2, '0')}`,
    number,
    title,
    durationMin,
    status, // 'done' | 'current' | 'next' | 'locked'
    ...extra,
  }
}

export const courses = [
  {
    id: 'javascript-fundamentals',
    code: 'JS-101',
    title: 'JavaScript Fundamentals',
    term: 'Term 1',
    description:
      'The language properly: scope, the event loop, promises and error handling.',
    longDescription:
      'The language properly: scope, the event loop, promises and error handling. Every lecture has notes, a transcript and the code from the video.',
    status: 'In progress',
    progressPercent: 62,
    completedLectures: 8,
    nextLectureLabel: 'Next — 09 Modules',
    startedLabel: 'Course started 12 Jan · ends 28 Mar',
    stats: [
      { label: 'Lectures watched', value: '7 of 12' },
      { label: 'Assignments graded', value: '3 of 4' },
      { label: 'Quizzes taken', value: '3 of 6' },
    ],
    materials: [
      { label: 'Course notes — term 1', type: 'PDF' },
      { label: 'Starter files — week 4', type: 'ZIP' },
    ],
    lectures: [
      lecture(1, 'How JavaScript runs', 18, 'done', { watchedLabel: 'watched 12 Jan' }),
      lecture(2, 'Values, types and coercion', 26, 'done', { watchedLabel: 'watched 15 Jan' }),
      lecture(3, 'Functions and the call stack', 27, 'done', { watchedLabel: 'watched 19 Jan' }),
      lecture(4, 'Scope and closures', 31, 'done', { watchedLabel: 'watched 22 Jan' }),
      lecture(5, 'Arrays and objects in practice', 29, 'done', { watchedLabel: 'watched 26 Jan' }),
      lecture(6, 'Classes and inheritance', 24, 'done', { watchedLabel: 'watched 9 Dec' }),
      lecture(7, 'Objects, prototypes and classes', 31, 'done', { watchedLabel: 'watched 14 Dec' }),
      lecture(8, 'Async, promises and the event loop', 24, 'current', {
        watchedPercent: 62,
        recordedLabel: 'recorded Fri 18 Dec',
        chapters: [
          { title: 'Why async exists', time: '00:00', seconds: 0 },
          { title: 'The call stack, again', time: '03:12', seconds: 192 },
          { title: 'Promises', time: '08:40', seconds: 520 },
          { title: 'await, step by step', time: '13:25', seconds: 805 },
          { title: 'The event loop', time: '18:02', seconds: 1082 },
          { title: 'What to practise this week', time: '22:10', seconds: 1330 },
        ],
        materials: [
          { label: 'Code from this lecture', type: 'ZIP' },
          { label: 'Transcript', type: 'PDF' },
        ],
        notes:
          'await pauses the function, not the program. The rest of the page keeps running, which is why the console order surprised me in the demo.\n\nAsk about microtasks vs macrotasks next session.',
      }),
      lecture(9, 'Modules and the module system', 21, 'next'),
      lecture(10, 'Working with the DOM', 28, 'locked'),
      lecture(11, 'Fetch, APIs and error states', 33, 'locked'),
      lecture(12, 'Building the final project', 42, 'locked'),
    ],
  },
  {
    id: 'front-end-development',
    code: 'FE-102',
    title: 'Front-End Development',
    term: 'Term 1',
    description:
      'HTML, CSS and the browser, from the first page to a finished, responsive product.',
    longDescription:
      'HTML, CSS and the browser, from the first page to a finished, responsive product. Every lecture has notes, a transcript and the code from the video.',
    status: 'In progress',
    progressPercent: 33,
    completedLectures: 4,
    nextLectureLabel: 'Next — 05 Layout',
    startedLabel: 'Course started 12 Jan · ends 28 Mar',
    stats: [
      { label: 'Lectures watched', value: '4 of 12' },
      { label: 'Assignments graded', value: '2 of 4' },
      { label: 'Quizzes taken', value: '2 of 6' },
    ],
    materials: [
      { label: 'Course notes — term 1', type: 'PDF' },
      { label: 'Starter files — week 4', type: 'ZIP' },
    ],
    lectures: [
      lecture(1, 'How the web works', 20, 'done', { watchedLabel: 'watched 13 Jan' }),
      lecture(2, 'Semantic HTML', 25, 'done', { watchedLabel: 'watched 20 Jan' }),
      lecture(3, 'CSS selectors and the cascade', 28, 'done', { watchedLabel: 'watched 27 Jan' }),
      lecture(4, 'CSS grid in practice', 22, 'done', { watchedLabel: 'watched 11 Dec' }),
      lecture(5, 'Layout with flexbox and grid', 30, 'current', { watchedPercent: 0 }),
      lecture(6, 'Responsive design', 26, 'next'),
      lecture(7, 'Forms and validation', 24, 'locked'),
      lecture(8, 'JavaScript in the browser', 32, 'locked'),
      lecture(9, 'Components and state', 34, 'locked'),
      lecture(10, 'Routing and data fetching', 31, 'locked'),
      lecture(11, 'Accessibility and polish', 23, 'locked'),
      lecture(12, 'Shipping the final product', 40, 'locked'),
    ],
  },
  {
    id: 'node-js-and-express',
    code: 'BE-201',
    title: 'Node.js and Express',
    term: 'Term 2',
    description:
      'APIs, databases and deployment, with a real project running by the last lecture.',
    longDescription:
      'APIs, databases and deployment, with a real project running by the last lecture. The outline below is what Term 2 will cover.',
    status: 'Starts 6 Apr',
    progressPercent: 0,
    completedLectures: 0,
    nextLectureLabel: '12 lectures',
    startedLabel: 'Course starts 6 Apr · ends 20 Jun',
    stats: [
      { label: 'Lectures watched', value: '0 of 12' },
      { label: 'Assignments graded', value: '0 of 4' },
      { label: 'Quizzes taken', value: '0 of 6' },
    ],
    materials: [{ label: 'Course outline — term 2', type: 'PDF' }],
    lectures: [
      lecture(1, 'Node.js and the runtime', 22, 'next'),
      lecture(2, 'Modules and npm', 24, 'locked'),
      lecture(3, 'Building a server with Express', 30, 'locked'),
      lecture(4, 'Routing and middleware', 28, 'locked'),
      lecture(5, 'REST APIs in practice', 33, 'locked'),
      lecture(6, 'Databases and models', 35, 'locked'),
      lecture(7, 'Authentication and sessions', 32, 'locked'),
      lecture(8, 'Validation and error handling', 26, 'locked'),
      lecture(9, 'File uploads', 24, 'locked'),
      lecture(10, 'Testing the API', 29, 'locked'),
      lecture(11, 'Deployment', 27, 'locked'),
      lecture(12, 'Building the final project', 42, 'locked'),
    ],
  },
]

export const recentLectures = [
  { title: 'Async, promises and the event loop', meta: 'JavaScript · Fri 18 · 24 min', courseId: 'javascript-fundamentals', lectureId: 'lecture-08' },
  { title: 'Scope and closures', meta: 'JavaScript · Wed 16 · 31 min', courseId: 'javascript-fundamentals', lectureId: 'lecture-04' },
  { title: 'Functions and the call stack', meta: 'JavaScript · Mon 14 · 27 min', courseId: 'javascript-fundamentals', lectureId: 'lecture-03' },
  { title: 'CSS grid in practice', meta: 'Front-End · Fri 11 · 22 min', courseId: 'front-end-development', lectureId: 'lecture-04' },
  { title: 'Objects, prototypes and classes', meta: 'JavaScript · Mon 14 · 31 min', courseId: 'javascript-fundamentals', lectureId: 'lecture-07' },
]

export const termDates = [
  { label: 'Term 1', value: '12 Jan – 28 Mar' },
  { label: 'Term 2', value: '6 Apr – 20 Jun' },
  { label: 'Live session — debugging', value: 'Thu 24 · 18:00' },
  { label: 'Office hours', value: 'Sun 27 · 16:00' },
]

export function getCourse(courseId) {
  return courses.find((course) => course.id === courseId)
}
