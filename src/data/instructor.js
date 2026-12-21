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
    studentName: 'Mariam Adel',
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
