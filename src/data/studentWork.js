// Mock data shaped like the future API responses.
// TODO: replace these exports with axios calls once the backend is ready,
// e.g. const { data } = await axios.get('/student/assignments')

export const assignments = [
  {
    id: 'node-api-rest-layer',
    title: 'Node.js API — build the REST layer',
    courseId: 'node-js-and-express',
    courseTitle: 'Node.js and Express',
    dueLabel: 'Tonight, 23:59',
    dueDetail: '11 hours left · Mon 21 Dec',
    status: 'Due today', // 'Due today' | 'Not started' | 'Submitted' | 'Graded'
    points: 100,
    grade: null,
    attemptsLabel: '1 of 1',
    description:
      'Build the REST layer for the course project: routes for courses, lectures and students, reading and writing to Postgres. Keep the controllers thin, put the queries in one place, and return proper status codes.',
    requirements: [
      'All five routes working against your own database, tested with Postman or curl.',
      'One error handler for the whole app, returning JSON, never HTML.',
      'A short README with the routes, the request bodies and one example response each.',
    ],
    rubric: [
      { label: 'Routes and structure', weight: '40%' },
      { label: 'Error handling', weight: '30%' },
      { label: 'Code quality', weight: '20%' },
      { label: 'README', weight: '10%' },
    ],
    feedback: null,
  },
  {
    id: 'responsive-product-page',
    title: 'Responsive product page',
    courseId: 'front-end-development',
    courseTitle: 'Front-End Development',
    dueLabel: 'Fri 25, 23:59',
    dueDetail: 'Due Fri 25 Dec, 23:59',
    status: 'Not started',
    points: 100,
    grade: null,
    attemptsLabel: '1 of 1',
    description:
      'Rebuild the product page from lecture 04 so it works from a small phone to a wide monitor. One layout, no separate mobile page, and no horizontal scrolling anywhere.',
    requirements: [
      'Grid on desktop, single column under 640px.',
      'Images keep their aspect ratio at every width.',
      'Tap targets at least 44px on touch screens.',
    ],
    rubric: [
      { label: 'Layout', weight: '40%' },
      { label: 'Responsiveness', weight: '40%' },
      { label: 'Code quality', weight: '20%' },
    ],
    feedback: null,
  },
  {
    id: 'promises-worksheet',
    title: 'Promises worksheet',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    dueLabel: 'Fri 18, 23:59',
    dueDetail: 'Submitted Fri 18 Dec',
    status: 'Submitted',
    points: 50,
    grade: null,
    attemptsLabel: '1 of 1',
    description:
      'The worksheet from lecture 08: rewrite the callback examples with promises, then with async and await, and note where the error handling changes.',
    requirements: [
      'All six examples rewritten both ways.',
      'One short note per example on error handling.',
    ],
    rubric: [
      { label: 'Correctness', weight: '70%' },
      { label: 'Notes', weight: '30%' },
    ],
    feedback: null,
  },
  {
    id: 'dom-events-exercise',
    title: 'DOM events exercise',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    dueLabel: 'Fri 11, 23:59',
    dueDetail: 'Graded · Fri 11 Dec',
    status: 'Graded',
    points: 100,
    grade: 88,
    attemptsLabel: '1 of 1',
    description:
      'Wire up the exercise page with event delegation: one listener on the list, not one per item.',
    requirements: ['One delegated listener.', 'Keyboard support for every action.'],
    rubric: [
      { label: 'Delegation', weight: '60%' },
      { label: 'Accessibility', weight: '40%' },
    ],
    feedback: 'Good structure on the DOM task. Group your event listeners and it will read much better.',
  },
  {
    id: 'grid-layout-rebuild',
    title: 'Grid layout rebuild',
    courseId: 'front-end-development',
    courseTitle: 'Front-End Development',
    dueLabel: 'Fri 4, 23:59',
    dueDetail: 'Graded · Fri 4 Dec',
    status: 'Graded',
    points: 100,
    grade: 92,
    attemptsLabel: '1 of 1',
    description: 'Rebuild the dashboard layout from the screenshot using CSS grid only.',
    requirements: ['Grid areas named clearly.', 'No absolute positioning for layout.'],
    rubric: [
      { label: 'Layout match', weight: '70%' },
      { label: 'Code quality', weight: '30%' },
    ],
    feedback: null,
  },
  {
    id: 'fetch-and-error-states',
    title: 'Fetch and error states',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    dueLabel: 'Fri 27 Nov, 23:59',
    dueDetail: 'Graded · Fri 27 Nov',
    status: 'Graded',
    points: 100,
    grade: 85,
    attemptsLabel: '1 of 1',
    description:
      'Fetch the course list from the mock API and handle loading, empty and error states properly.',
    requirements: ['All three states visible and styled.', 'Retry button on error.'],
    rubric: [
      { label: 'States', weight: '60%' },
      { label: 'Code quality', weight: '40%' },
    ],
    feedback:
      'Your fetch refactor was clean. Next time, handle the empty state before the happy path.',
  },
]

const promiseQuestions = [
  {
    question: 'Which of these runs after the current call stack is empty?',
    options: [
      "A promise's .then() callback",
      'A setTimeout callback with a 0 ms delay',
      'The next line of the same function',
      'Anything inside a try / catch block',
    ],
    correctIndex: 0,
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
  },
  {
    question: 'Which runs first: a microtask or a macrotask?',
    options: ['A macrotask', 'Whichever was queued first', 'A microtask', 'They run together'],
    correctIndex: 2,
  },
  {
    question: 'What does .catch() return?',
    options: ['undefined', 'The error', 'Nothing', 'A new promise'],
    correctIndex: 3,
  },
  {
    question: 'Which is not a state of a promise?',
    options: ['Pending', 'Waiting', 'Fulfilled', 'Rejected'],
    correctIndex: 1,
  },
]

const basicsQuestions = [
  {
    question: 'Which keyword stops a loop early?',
    options: ['stop', 'exit', 'break', 'return false'],
    correctIndex: 2,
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
  },
  {
    question: 'Which of these creates a new promise?',
    options: ['async function()', 'Promise.make()', 'new Promise()', 'await'],
    correctIndex: 2,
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
  },
  {
    question: 'Which value is falsy?',
    options: ["'0'", '[]', '0', '{}'],
    correctIndex: 2,
  },
]

export const quizzes = [
  {
    id: 'quiz-4-promises-and-async',
    title: 'Quiz 4 — Promises and async',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    questionsCount: 10,
    durationMin: 20,
    status: 'Open', // 'Open' | 'Graded' | 'Missed' | 'Upcoming'
    score: null,
    attemptsLabel: '1 attempt',
    metaLabel: '10 questions · 20 min · closes Sun 27, 23:59',
    description:
      'Promises and async. Ten questions, twenty minutes, one attempt. Auto-marked the moment you submit. Covers promises, await, the event loop and error handling — the four chapters from lesson 08.',
    opensLabel: 'Open now',
    closesLabel: 'Sun 27, 23:59',
    questions: promiseQuestions,
  },
  {
    id: 'quiz-3-javascript-basics',
    title: 'Quiz 3 — JavaScript basics',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    questionsCount: 10,
    durationMin: 20,
    status: 'Graded',
    score: 92,
    attemptsLabel: '1 attempt · taken Fri 18',
    metaLabel: '10 questions · taken Fri 18 · 14 of 20 min',
    description: 'The basics so far: values, functions, scope and the DOM.',
    opensLabel: 'Fri 18, 09:00',
    closesLabel: 'Sun 20, 23:59',
    questions: basicsQuestions,
  },
  {
    id: 'quiz-2-scope-and-closures',
    title: 'Quiz 2 — Scope and closures',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    questionsCount: 10,
    durationMin: 20,
    status: 'Graded',
    score: 88,
    attemptsLabel: '1 attempt · taken Fri 11',
    metaLabel: '10 questions · taken Fri 11 · 17 of 20 min',
    description: 'Scope, closures and the call stack, from lectures 03 and 04.',
    opensLabel: 'Fri 11, 09:00',
    closesLabel: 'Sun 13, 23:59',
    questions: basicsQuestions,
  },
  {
    id: 'quiz-1-browser-and-dom',
    title: 'Quiz 1 — The browser and the DOM',
    courseId: 'front-end-development',
    courseTitle: 'Front-End Development',
    questionsCount: 10,
    durationMin: 20,
    status: 'Missed',
    score: null,
    attemptsLabel: 'Closed Fri 4',
    metaLabel: '10 questions · closed Fri 4',
    description: 'How the browser renders a page, and finding things in the DOM.',
    opensLabel: 'Fri 4, 09:00',
    closesLabel: 'Sun 6, 23:59',
    questions: basicsQuestions,
  },
  {
    id: 'quiz-5-modules',
    title: 'Quiz 5 — Modules',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    questionsCount: 10,
    durationMin: 20,
    status: 'Upcoming',
    score: null,
    attemptsLabel: 'Opens Fri 1 May',
    metaLabel: 'Opens Fri 1 May',
    description: 'Imports, exports and how the module system loads your code.',
    opensLabel: 'Fri 1 May, 09:00',
    closesLabel: 'Sun 3 May, 23:59',
    questions: promiseQuestions,
  },
  {
    id: 'quiz-6-final-review',
    title: 'Quiz 6 — Final review',
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    questionsCount: 20,
    durationMin: 30,
    status: 'Upcoming',
    score: null,
    attemptsLabel: 'Opens Fri 8 May',
    metaLabel: 'Opens Fri 8 May',
    description: 'Everything from the term, in one sitting.',
    opensLabel: 'Fri 8 May, 09:00',
    closesLabel: 'Sun 10 May, 23:59',
    questions: promiseQuestions,
  },
]

export const courseGrades = [
  {
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    term: 'Term 1',
    overall: 89,
    letter: 'B+',
    lecturesLabel: '7 of 12 lectures',
    assignmentsAverage: 88,
    quizzesAverage: 90,
    items: [
      { title: 'Quiz 3 — JavaScript basics', type: 'Quiz', score: 92, dateLabel: 'Fri 18 Dec' },
      { title: 'DOM events exercise', type: 'Assignment', score: 88, dateLabel: 'Fri 11 Dec' },
      { title: 'Quiz 2 — Scope and closures', type: 'Quiz', score: 88, dateLabel: 'Fri 11 Dec' },
      { title: 'Fetch and error states', type: 'Assignment', score: 85, dateLabel: 'Fri 27 Nov' },
    ],
  },
  {
    courseId: 'front-end-development',
    courseTitle: 'Front-End Development',
    term: 'Term 1',
    overall: 92,
    letter: 'A-',
    lecturesLabel: '4 of 12 lectures',
    assignmentsAverage: 92,
    quizzesAverage: null,
    items: [
      { title: 'Grid layout rebuild', type: 'Assignment', score: 92, dateLabel: 'Fri 4 Dec' },
      { title: 'Intro to the DOM', type: 'Assignment', score: 90, dateLabel: 'Fri 20 Nov' },
      { title: 'Your first page', type: 'Assignment', score: 94, dateLabel: 'Fri 13 Nov' },
    ],
  },
  {
    courseId: 'node-js-and-express',
    courseTitle: 'Node.js and Express',
    term: 'Term 2',
    overall: null,
    letter: '—',
    lecturesLabel: 'Not started',
    assignmentsAverage: null,
    quizzesAverage: null,
    items: [],
  },
]

export function getAssignment(id) {
  return assignments.find((item) => item.id === id)
}

export function getQuiz(id) {
  return quizzes.find((item) => item.id === id)
}

export function getCourseGrades(courseId) {
  return courseGrades.find((item) => item.courseId === courseId)
}
