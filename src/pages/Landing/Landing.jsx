import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import CodeVisual from '../../components/CodeVisual/CodeVisual.jsx'
import styles from './Landing.module.css'

const stats = [
  { value: '+40', label: 'Cohorts taught' },
  { value: '200', label: 'Students taught' },
  { value: '50', label: 'Lectures recorded' },
]

const courses = [
  {
    name: 'JavaScript Fundamentals',
    detail: 'Variables, functions, arrays and the DOM — the language first, properly.',
    meta: 'Beginner',
  },
  {
    name: 'Front-End with React',
    detail: 'Components, props, state and routing, built the way real apps are built.',
    meta: 'Front-end · Intermediate',
  },
  {
    name: 'Back-End with Node & Express',
    detail: 'APIs, databases and authentication, from your first server to deployment.',
    meta: 'Back-end · Intermediate',
  },
]

function Landing({ section }) {
  const isFirstRender = useRef(true)

  // /platform, /courses and /instructor render this page scrolled to the
  // matching section. A direct visit lands there instantly; clicking a
  // navbar link while already on the landing scrolls smoothly.
  useEffect(() => {
    if (!section) {
      if (!isFirstRender.current) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    } else {
      document.getElementById(section)?.scrollIntoView({
        behavior: isFirstRender.current ? 'instant' : 'smooth',
      })
    }
    isFirstRender.current = false
  }, [section])

  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section id="platform" className={`container ${styles.section}`}>
          <div className="row align-items-center g-5 py-4 py-lg-5">
            <div className="col-lg-6">
              <p className="eyebrow">Personal learning platform · Cairo</p>
              <h1 className={styles.heroTitle}>
                Learn to build the web, one commit at a time.
              </h1>
              <p className={styles.heroText}>
                Video lectures, assignments, quizzes and grades in one quiet
                place. Built for the students in my classroom, not for a
                marketplace.
              </p>
              <div className="d-flex flex-wrap align-items-center gap-4 mt-4">
                <Link to="/signup" className="btn btn-lime">
                  Enter the platform <span aria-hidden="true">→</span>
                </Link>
                <Link to="/courses" className={styles.plainLink}>See the courses</Link>
              </div>
              <p className={styles.heroNote}>
                Taught by Yusif Sameh · Student and instructor access
              </p>
            </div>

            <div className="col-lg-6">
              <CodeVisual />
            </div>
          </div>
        </section>

        {/* Instructor */}
        <section id="instructor" className={`container py-4 py-lg-5 ${styles.section}`}>
          <div className={styles.instructorPanel}>
            <div className="row g-4 align-items-end">
              <div className="col-lg-5">
                <p className={styles.panelEyebrow}>The instructor</p>
                <h2 className={styles.panelTitle}>
                  I teach the course I work in every day.
                </h2>
              </div>
              <div className="col-lg-7">
                <p className={styles.panelText}>
                  I build web applications for a living and teach them to a
                  classroom of students in every course. Everything on this
                  platform is the material I actually use, in the order I
                  actually teach it.
                </p>
                <div className="row g-3 mt-2">
                  {stats.map((stat) => (
                    <div className="col-4" key={stat.label}>
                      <div className={styles.statValue}>{stat.value}</div>
                      <div className={styles.statLabel}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courses */}
        <section id="courses" className={`container py-4 py-lg-5 ${styles.section}`}>
          <p className="eyebrow">Courses</p>
          <h2 className={styles.sectionTitle}>One track, taught in order.</h2>
          <div className={styles.courseList}>
            {courses.map((course, index) => (
              <article className={styles.courseRow} key={course.name}>
                <span className={styles.courseIndex}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex-grow-1">
                  <h3 className={styles.courseName}>{course.name}</h3>
                  <p className={styles.courseDetail}>{course.detail}</p>
                </div>
                <span className={styles.courseMeta}>{course.meta}</span>
              </article>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="container text-center py-5">
          <p className="eyebrow">Commit-Y</p>
          <h2 className={styles.ctaTitle}>Start where you are.</h2>
          <p className={styles.ctaText}>
            Courses are open. Accounts are approved by me, usually within a day.
          </p>
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-4 mt-4">
            <Link to="/signup" className="btn btn-lime">
              Enter the platform <span aria-hidden="true">→</span>
            </Link>
            <Link to="/signin" className={styles.plainLink}>Sign in</Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Landing
