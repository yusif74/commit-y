import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing/Landing.jsx'
import RequireSession from './components/RequireSession/RequireSession.jsx'
import StudentLayout from './components/StudentLayout/StudentLayout.jsx'
import InstructorLayout from './components/InstructorLayout/InstructorLayout.jsx'
import PageFallback from './components/PageFallback/PageFallback.jsx'

// Route-level code-splitting: each page downloads only when visited, so the
// landing page no longer carries the whole student/instructor app. Landing
// and the layouts stay eager (entry page + shells, no layout flash); the
// layouts render <PageFallback /> around their <Outlet /> while a chunk loads.
const lazyNamed = (load, name) =>
  lazy(() => load().then((module) => ({ default: module[name] })))

const SignIn = lazy(() => import('./pages/SignIn/SignIn.jsx'))
const SignUp = lazy(() => import('./pages/SignUp/SignUp.jsx'))
const ResetPassword = lazy(() => import('./pages/ResetPassword/ResetPassword.jsx'))
const PendingApproval = lazy(
  () => import('./pages/PendingApproval/PendingApproval.jsx'),
)
const MyCourses = lazy(() => import('./pages/MyCourses/MyCourses.jsx'))
const CourseOverview = lazy(
  () => import('./pages/CourseOverview/CourseOverview.jsx'),
)
const LecturePlayer = lazy(
  () => import('./pages/LecturePlayer/LecturePlayer.jsx'),
)
const Assignments = lazy(() => import('./pages/Assignments/Assignments.jsx'))
const AssignmentDetail = lazy(
  () => import('./pages/Assignments/AssignmentDetail.jsx'),
)
const Quizzes = lazy(() => import('./pages/Quizzes/Quizzes.jsx'))
const QuizDetail = lazy(() => import('./pages/Quizzes/QuizDetail.jsx'))
const Grades = lazy(() => import('./pages/Grades/Grades.jsx'))
const GradeDetail = lazy(() => import('./pages/Grades/GradeDetail.jsx'))
const Profile = lazy(() => import('./pages/Profile/Profile.jsx'))
const InstructorDashboard = lazy(
  () => import('./pages/InstructorDashboard/InstructorDashboard.jsx'),
)
const loadStudents = () => import('./pages/InstructorSections/InstructorStudents.jsx')
const InstructorStudents = lazyNamed(loadStudents, 'InstructorStudents')
const InstructorStudentDetail = lazyNamed(loadStudents, 'InstructorStudentDetail')
const InstructorAddStudent = lazyNamed(loadStudents, 'InstructorAddStudent')
const loadCourses = () => import('./pages/InstructorSections/InstructorCourses.jsx')
const InstructorCourses = lazyNamed(loadCourses, 'InstructorCourses')
const InstructorCourseDetail = lazyNamed(loadCourses, 'InstructorCourseDetail')
const InstructorCreateCourse = lazyNamed(loadCourses, 'InstructorCreateCourse')
const InstructorEditCourse = lazyNamed(loadCourses, 'InstructorEditCourse')
const InstructorUploadLecture = lazyNamed(loadCourses, 'InstructorUploadLecture')
const InstructorEditLecture = lazyNamed(loadCourses, 'InstructorEditLecture')
const loadGrading = () => import('./pages/InstructorSections/InstructorGrading.jsx')
const InstructorGrading = lazyNamed(loadGrading, 'InstructorGrading')
const InstructorGradingDetail = lazyNamed(loadGrading, 'InstructorGradingDetail')
const loadInstructorGrades = () =>
  import('./pages/InstructorSections/InstructorGrades.jsx')
const InstructorGrades = lazyNamed(loadInstructorGrades, 'InstructorGrades')
const InstructorGradeDetail = lazyNamed(loadInstructorGrades, 'InstructorGradeDetail')
const loadInstructorAssignments = () =>
  import('./pages/InstructorSections/InstructorAssignments.jsx')
const InstructorAssignments = lazyNamed(
  loadInstructorAssignments,
  'InstructorAssignments',
)
const InstructorAssignmentDetail = lazyNamed(
  loadInstructorAssignments,
  'InstructorAssignmentDetail',
)
const InstructorAssignmentForm = lazyNamed(
  loadInstructorAssignments,
  'InstructorAssignmentForm',
)
const loadInstructorQuizzes = () =>
  import('./pages/InstructorSections/InstructorQuizzes.jsx')
const InstructorQuizzes = lazyNamed(loadInstructorQuizzes, 'InstructorQuizzes')
const InstructorQuizDetail = lazyNamed(loadInstructorQuizzes, 'InstructorQuizDetail')
const InstructorQuizForm = lazyNamed(loadInstructorQuizzes, 'InstructorQuizForm')
const NotFound = lazy(() => import('./pages/NotFound/NotFound.jsx'))

// On GitHub Pages the app lives under /commit-y/ (Vite base), so the router
// needs the same prefix as its basename; locally BASE_URL is '/' and this
// becomes an empty basename, leaving routes at the root.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

function App() {
  return (
    <BrowserRouter basename={basename}>
      <Suspense fallback={<PageFallback full />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/platform" element={<Landing section="platform" />} />
          <Route path="/courses" element={<Landing section="courses" />} />
          <Route path="/instructor" element={<Landing section="instructor" />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/pending-approval" element={<PendingApproval />} />
          {/* Internal pages need a signed-in session of the matching role;
              typing the URL directly without one redirects to sign-in.
              Front-end guard only — real protection is the backend token
              and role check (see src/auth/session.js). */}
          <Route element={<RequireSession role="student" />}>
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<Navigate to="/student/courses" replace />} />
              <Route path="courses" element={<MyCourses />} />
              <Route path="courses/:courseId" element={<CourseOverview />} />
              <Route
                path="courses/:courseId/lectures/:lectureId"
                element={<LecturePlayer />}
              />
              <Route path="assignments" element={<Assignments />} />
              <Route path="assignments/:assignmentId" element={<AssignmentDetail />} />
              <Route path="quizzes" element={<Quizzes />} />
              <Route path="quizzes/:quizId" element={<QuizDetail />} />
              <Route path="grades" element={<Grades />} />
              <Route path="grades/:courseId" element={<GradeDetail />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          </Route>
          {/* Pathless layout so /instructor stays the landing section route. */}
          <Route element={<RequireSession role="instructor" />}>
            <Route element={<InstructorLayout />}>
              <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
              <Route path="/instructor/students" element={<InstructorStudents />} />
              <Route path="/instructor/students/new" element={<InstructorAddStudent />} />
              <Route
                path="/instructor/students/:studentId"
                element={<InstructorStudentDetail />}
              />
              <Route path="/instructor/courses" element={<InstructorCourses />} />
              <Route path="/instructor/courses/new" element={<InstructorCreateCourse />} />
              <Route
                path="/instructor/courses/:courseId"
                element={<InstructorCourseDetail />}
              />
              <Route
                path="/instructor/courses/:courseId/edit"
                element={<InstructorEditCourse />}
              />
              <Route
                path="/instructor/courses/:courseId/lectures/new"
                element={<InstructorUploadLecture />}
              />
              <Route
                path="/instructor/courses/:courseId/lectures/:lectureId/edit"
                element={<InstructorEditLecture />}
              />
              <Route path="/instructor/assignments" element={<InstructorAssignments />} />
              <Route
                path="/instructor/assignments/new"
                element={<InstructorAssignmentForm />}
              />
              <Route
                path="/instructor/assignments/:assignmentId"
                element={<InstructorAssignmentDetail />}
              />
              <Route
                path="/instructor/assignments/:assignmentId/edit"
                element={<InstructorAssignmentForm />}
              />
              <Route path="/instructor/quizzes" element={<InstructorQuizzes />} />
              <Route path="/instructor/quizzes/new" element={<InstructorQuizForm />} />
              <Route
                path="/instructor/quizzes/:quizId"
                element={<InstructorQuizDetail />}
              />
              <Route
                path="/instructor/quizzes/:quizId/edit"
                element={<InstructorQuizForm />}
              />
              <Route path="/instructor/grading" element={<InstructorGrading />} />
              <Route
                path="/instructor/grading/:submissionId"
                element={<InstructorGradingDetail />}
              />
              <Route path="/instructor/grades" element={<InstructorGrades />} />
              <Route
                path="/instructor/grades/:courseId"
                element={<InstructorGradeDetail />}
              />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
