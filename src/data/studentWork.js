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
    status: 'Due today', // 'Due today' (open) | 'Submitted' | 'Graded'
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
    status: 'Open', // 'Open' | 'Graded' | 'Missed'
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
]

// How the final course grade is built. The overall shown per course
// reflects graded work so far and settles as the rest is marked.
// TODO: read these weights from the API once the backend is ready,
// e.g. const { data } = await axios.get('/student/grades/weights')
export const gradeWeights = [
  { label: 'Assignments', weight: 40, detail: 'Marked assignment work' },
  { label: 'Quizzes', weight: 30, detail: 'Auto-marked quiz scores' },
  { label: 'Lectures watched', weight: 30, detail: 'Lectures completed in the course' },
]

export const courseGrades = [
  {
    courseId: 'javascript-fundamentals',
    courseTitle: 'JavaScript Fundamentals',
    overall: 89,
    letter: 'B+',
    lecturesLabel: '7 of 12 lectures',
    assignmentsAverage: 88,
    quizzesAverage: 90,
    courseFeedback:
      'Strong run, Youssef. Your async work is nearly there — keep naming things for what they do and the code will read itself.',
    items: [
      {
        title: 'Quiz 3 — JavaScript basics',
        type: 'Quiz',
        score: 92,
        dateLabel: 'Fri 18 Dec',
        feedback: 'Nearly perfect. Revisit coercion once and this topic is closed.',
      },
      {
        title: 'DOM events exercise',
        type: 'Assignment',
        score: 88,
        dateLabel: 'Fri 11 Dec',
        feedback:
          'Good structure on the DOM task. Group your event listeners and it will read much better.',
      },
      {
        title: 'Quiz 2 — Scope and closures',
        type: 'Quiz',
        score: 88,
        dateLabel: 'Fri 11 Dec',
        feedback: 'Closures are solid. The two misses were both about hoisting order.',
      },
      {
        title: 'Fetch and error states',
        type: 'Assignment',
        score: 85,
        dateLabel: 'Fri 27 Nov',
        feedback:
          'Loading and error states are handled well. Add a retry path for failed requests next time.',
      },
    ],
  },
  {
    courseId: 'front-end-development',
    courseTitle: 'Front-End Development',
    overall: 92,
    letter: 'A-',
    lecturesLabel: '4 of 12 lectures',
    assignmentsAverage: 92,
    quizzesAverage: null,
    courseFeedback:
      'Layout is your strength so far. Next step: keep the same care when the page has to work on a small phone screen.',
    items: [
      {
        title: 'Grid layout rebuild',
        type: 'Assignment',
        score: 92,
        dateLabel: 'Fri 4 Dec',
        feedback: 'Clean grid, sensible breakpoints. Watch the gap sizes on narrow screens.',
      },
      {
        title: 'Intro to the DOM',
        type: 'Assignment',
        score: 90,
        dateLabel: 'Fri 20 Nov',
        feedback: 'Selectors are tidy. Prefer textContent over innerHTML where you can.',
      },
      {
        title: 'Your first page',
        type: 'Assignment',
        score: 94,
        dateLabel: 'Fri 13 Nov',
        feedback: 'Semantic and readable from the first try. Keep that habit.',
      },
    ],
  },
  {
    courseId: 'node-js-and-express',
    courseTitle: 'Node.js and Express',
    overall: null,
    letter: '—',
    lecturesLabel: 'Not started',
    assignmentsAverage: null,
    quizzesAverage: null,
    courseFeedback: null,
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
