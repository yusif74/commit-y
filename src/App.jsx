import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing/Landing.jsx'
import SignIn from './pages/SignIn/SignIn.jsx'
import SignUp from './pages/SignUp/SignUp.jsx'
import ResetPassword from './pages/ResetPassword/ResetPassword.jsx'
import PendingApproval from './pages/PendingApproval/PendingApproval.jsx'
import RequireSession from './components/RequireSession/RequireSession.jsx'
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
import {
  InstructorStudents,
  InstructorStudentDetail,
  InstructorAddStudent,
} from './pages/InstructorSections/InstructorStudents.jsx'
import {
  InstructorCourses,
  InstructorCourseDetail,
  InstructorCreateCourse,
  InstructorEditCourse,
  InstructorUploadLecture,
  InstructorEditLecture,
} from './pages/InstructorSections/InstructorCourses.jsx'
import {
  InstructorGrading,
  InstructorGradingDetail,
} from './pages/InstructorSections/InstructorGrading.jsx'
import {
  InstructorGrades,
  InstructorGradeDetail,
} from './pages/InstructorSections/InstructorGrades.jsx'
import {
  InstructorAssignments,
  InstructorAssignmentDetail,
  InstructorAssignmentForm,
} from './pages/InstructorSections/InstructorAssignments.jsx'
import {
  InstructorQuizzes,
  InstructorQuizDetail,
  InstructorQuizForm,
} from './pages/InstructorSections/InstructorQuizzes.jsx'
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
    </BrowserRouter>
  )
}

export default App
