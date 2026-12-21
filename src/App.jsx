import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing/Landing.jsx'
import SignIn from './pages/SignIn/SignIn.jsx'
import SignUp from './pages/SignUp/SignUp.jsx'
import ResetPassword from './pages/ResetPassword/ResetPassword.jsx'
import PendingApproval from './pages/PendingApproval/PendingApproval.jsx'
import StudentLayout from './components/StudentLayout/StudentLayout.jsx'
import MyCourses from './pages/MyCourses/MyCourses.jsx'
import CourseOverview from './pages/CourseOverview/CourseOverview.jsx'
import LecturePlayer from './pages/LecturePlayer/LecturePlayer.jsx'
import Assignments from './pages/Assignments/Assignments.jsx'
import AssignmentDetail from './pages/Assignments/AssignmentDetail.jsx'
import Quizzes from './pages/Quizzes/Quizzes.jsx'
import QuizDetail from './pages/Quizzes/QuizDetail.jsx'
import Grades from './pages/Grades/Grades.jsx'
import GradeDetail from './pages/Grades/GradeDetail.jsx'
import Profile from './pages/Profile/Profile.jsx'
import InstructorLayout from './components/InstructorLayout/InstructorLayout.jsx'
import InstructorDashboard from './pages/InstructorDashboard/InstructorDashboard.jsx'
import InstructorPlaceholder from './pages/InstructorPlaceholder/InstructorPlaceholder.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'

// On GitHub Pages the app lives under /commit-y/ (Vite base), so the router
// needs the same prefix as its basename; locally BASE_URL is '/' and this
// becomes an empty basename, leaving routes at the root.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/platform" element={<Landing section="platform" />} />
        <Route path="/courses" element={<Landing section="courses" />} />
        <Route path="/instructor" element={<Landing section="instructor" />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/pending-approval" element={<PendingApproval />} />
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
        {/* Instructor area, built one page at a time after the student side.
            Pathless layout so /instructor stays the landing section route. */}
        <Route element={<InstructorLayout />}>
          <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
          <Route
            path="/instructor/students"
            element={<InstructorPlaceholder title="Students" />}
          />
          <Route
            path="/instructor/courses"
            element={<InstructorPlaceholder title="Courses" />}
          />
          <Route
            path="/instructor/grading"
            element={<InstructorPlaceholder title="Grading" />}
          />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
