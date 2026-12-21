import { useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { getQuiz } from '../../data/studentWork.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import styles from '../studentShared.module.css'
import detail from './QuizDetail.module.css'

function formatClock(totalSeconds) {
  const safe = Math.max(0, totalSeconds)
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

// Front-end quiz flow: intro -> runner -> result, all local state.
// TODO: load questions from the API and POST answers once the backend is ready,
// e.g. await axios.post(`/student/quizzes/${quiz.id}/submit`, { answers })
function QuizDetail() {
  const { quizId } = useParams()
  const quiz = getQuiz(quizId)
  const [stage, setStage] = useState('intro') // 'intro' | 'running' | 'result'
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [secondsLeft, setSecondsLeft] = useState(null)
  const [timedOut, setTimedOut] = useState(false)
  const deadlineRef = useRef(null)
  const submittedRef = useRef(false)

  // One submit path for the button and the timer. The ref guard makes the
  // auto-submit at zero happen exactly once, even if effects re-run.
  const submitQuiz = useCallback((reason) => {
    if (submittedRef.current) return
    submittedRef.current = true
    setTimedOut(reason === 'timeout')
    setStage('result')
    // TODO: POST the answers to the API once the backend is ready,
    // e.g. await axios.post(`/student/quizzes/${quizId}/submit`, { answers })
  }, [])

  // Countdown runs off a fixed deadline, so moving between questions (or a
  // slow render) never pauses or stretches it. It only ticks while running.
  useEffect(() => {
    if (stage !== 'running') return undefined
    const tick = () => {
      if (deadlineRef.current === null) return
      const remaining = Math.ceil((deadlineRef.current - Date.now()) / 1000)
      setSecondsLeft(Math.max(0, remaining))
    }
    tick()
    const intervalId = setInterval(tick, 250)
    return () => clearInterval(intervalId)
  }, [stage])

  useEffect(() => {
    if (stage === 'running' && secondsLeft !== null && secondsLeft <= 0) {
      submitQuiz('timeout')
    }
  }, [stage, secondsLeft, submitQuiz])

  if (!quiz) return <Navigate to="/student/quizzes" replace />

  const questions = quiz.questions
  const answeredCount = Object.keys(answers).length
  const correctCount = questions.filter((q, i) => answers[i] === q.correctIndex).length
  const scorePercent = Math.round((correctCount / questions.length) * 100)
  const canStart = quiz.status === 'Open' || quiz.status === 'Graded'

  const totalSeconds = quiz.durationMin * 60
  const timeUsedSeconds =
    secondsLeft === null ? null : Math.max(0, totalSeconds - secondsLeft)
  const timerWarning = secondsLeft !== null && secondsLeft < 120
  const timerDanger = secondsLeft !== null && secondsLeft < 30

  function start() {
    submittedRef.current = false
    setTimedOut(false)
    setAnswers({})
    setCurrent(0)
    setSecondsLeft(totalSeconds)
    deadlineRef.current = Date.now() + totalSeconds * 1000
    setStage('running')
  }

  return (
    <>
      <div className={styles.pageHead}>
        <p className={styles.meta}>Quiz · {quiz.courseTitle}</p>
        <h1 className={styles.pageTitle}>{quiz.title}</h1>
        <p className={styles.pageSub}>
          {quiz.questionsCount} questions · {quiz.durationMin} min · {quiz.attemptsLabel}
          {quiz.score !== null ? ` · Score ${quiz.score}` : ''}
        </p>
      </div>

      {stage === 'intro' && (
        <div className="row g-3">
          <div className="col-12 col-xl-8">
            <section className={styles.card}>
              <p className={styles.sectionLabel}>About this quiz</p>
              <p className={styles.bodyText}>{quiz.description}</p>
              <p className={styles.bodyText}>
                The timer starts when you open question 1 and does not pause. When
                it reaches 00:00 your answers are submitted automatically. Answers
                save as you go, and you can change any answer before you submit.
              </p>
              {canStart ? (
                <button type="button" className="btn btn-lime mt-2" onClick={start}>
                  {quiz.status === 'Graded' ? 'Retake as practice' : 'Start quiz'}{' '}
                  <span aria-hidden="true">→</span>
                </button>
              ) : (
                <p className={`${styles.meta} mb-0 mt-2`}>
                  {quiz.status === 'Upcoming'
                    ? `This quiz opens ${quiz.opensLabel}.`
                    : 'This quiz has closed.'}
                </p>
              )}
            </section>
          </div>
          <div className="col-12 col-xl-4">
            <section className={styles.card}>
              <p className={styles.sectionLabel}>Details</p>
              <ul className={styles.list}>
                <li className={styles.row}>
                  <span>Status</span>
                  <span className={styles.meta}>{quiz.status}</span>
                </li>
                <li className={styles.row}>
                  <span>Opens</span>
                  <span className={styles.meta}>{quiz.opensLabel}</span>
                </li>
                <li className={styles.row}>
                  <span>Closes</span>
                  <span className={styles.meta}>{quiz.closesLabel}</span>
                </li>
                <li className={styles.row}>
                  <span>Attempts</span>
                  <span className={styles.meta}>{quiz.attemptsLabel}</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      )}

      {stage === 'running' && (
        <div className="row g-3">
          <div className="col-12 col-xl-8">
            <section className={styles.card}>
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
                <p className={styles.meta}>
                  Question {current + 1} of {questions.length}
                  <span className="d-block">
                    {answeredCount} answered · {questions.length - answeredCount} to
                    go
                  </span>
                </p>
                <p
                  className={`${detail.timer} ${
                    timerDanger
                      ? detail.timerDanger
                      : timerWarning
                        ? detail.timerWarning
                        : ''
                  }`}
                  role="timer"
                  aria-label={`Time left ${formatClock(secondsLeft ?? totalSeconds)}`}
                >
                  <i className="fa-regular fa-clock" aria-hidden="true" />
                  <span>{formatClock(secondsLeft ?? totalSeconds)}</span>
                  {timerDanger ? (
                    <small>Time is almost up</small>
                  ) : timerWarning ? (
                    <small>Less than 2 minutes left</small>
                  ) : null}
                </p>
              </div>
              <div className={detail.progressTrack} aria-hidden="true">
                <div
                  className={detail.progressFill}
                  style={{ width: `${(answeredCount / questions.length) * 100}%` }}
                />
              </div>
              <h2 className={detail.question}>{questions[current].question}</h2>
              <div className={detail.options} role="radiogroup" aria-label="Answers">
                {questions[current].options.map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={answers[current] === index}
                    className={`${detail.option} ${
                      answers[current] === index ? detail.optionSelected : ''
                    }`}
                    onClick={() => setAnswers((prev) => ({ ...prev, [current]: index }))}
                  >
                    <span className={detail.optionLetter}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                  </button>
                ))}
              </div>
              <div className="d-flex flex-wrap justify-content-between gap-2 mt-4">
                <button
                  type="button"
                  className={detail.navBtn}
                  disabled={current === 0}
                  onClick={() => setCurrent((value) => value - 1)}
                >
                  <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Previous
                </button>
                {current < questions.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-lime"
                    onClick={() => setCurrent((value) => value + 1)}
                  >
                    Next question <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-lime"
                    onClick={() => submitQuiz('manual')}
                  >
                    Submit quiz <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>
            </section>
          </div>
          <div className="col-12 col-xl-4">
            <section className={styles.card}>
              <p className={styles.sectionLabel}>Before you submit</p>
              <p className={styles.bodyText}>
                Answers save as you go. You can go back and change any answer before
                you submit.
              </p>
              <ul className={styles.list}>
                <li className={styles.row}>
                  <span>Questions answered</span>
                  <span className={styles.meta}>
                    {answeredCount} of {questions.length}
                  </span>
                </li>
                <li className={styles.row}>
                  <span>Time left</span>
                  <span className={styles.meta}>
                    {formatClock(secondsLeft ?? totalSeconds)} of {quiz.durationMin}{' '}
                    min
                  </span>
                </li>
              </ul>
              <p className={`${styles.meta} mt-3 mb-0`}>
                The timer keeps running while you move between questions, and your
                answers submit automatically at 00:00.
              </p>
              <button
                type="button"
                className={`${detail.navBtn} mt-3`}
                onClick={() => submitQuiz('manual')}
              >
                Submit now
              </button>
            </section>
          </div>
        </div>
      )}

      {stage === 'result' && (
        <div className="row g-3">
          <div className="col-12 col-xl-4">
            <section className={styles.card}>
              <p className={styles.sectionLabel}>Result</p>
              {timedOut && (
                <p className={detail.timeoutNote} role="status">
                  <i className="fa-regular fa-clock" aria-hidden="true" /> Time ran
                  out — your answers were submitted automatically.
                </p>
              )}
              <p className={styles.bigScore}>{scorePercent}</p>
              <p className={`${styles.meta} mt-2`}>{quiz.title}</p>
              <ul className={styles.list}>
                <li className={styles.row}>
                  <span>Correct</span>
                  <span className={styles.meta}>
                    {correctCount} of {questions.length}
                  </span>
                </li>
                <li className={styles.row}>
                  <span>Answered</span>
                  <span className={styles.meta}>
                    {answeredCount} of {questions.length}
                  </span>
                </li>
                {timeUsedSeconds !== null && (
                  <li className={styles.row}>
                    <span>Time used</span>
                    <span className={styles.meta}>
                      {formatClock(timeUsedSeconds)} of {formatClock(totalSeconds)}
                    </span>
                  </li>
                )}
              </ul>
              <button type="button" className={`${detail.navBtn} mt-3`} onClick={start}>
                Try again
              </button>
            </section>
          </div>
          <div className="col-12 col-xl-8">
            <section className={styles.card}>
              <p className={styles.sectionLabel}>Review</p>
              <ul className={styles.list}>
                {questions.map((q, index) => {
                  const picked = answers[index]
                  const right = picked === q.correctIndex
                  return (
                    <li className={detail.reviewRow} key={q.question}>
                      <span className={detail.reviewNumber}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className={detail.reviewText}>
                        <strong>{q.question}</strong>
                        <small>
                          {picked === undefined
                            ? `Not answered · correct was ${q.options[q.correctIndex]}`
                            : right
                              ? `You answered ${q.options[picked]} · correct`
                              : `You answered ${q.options[picked]} · correct was ${q.options[q.correctIndex]}`}
                        </small>
                      </span>
                      <span className={right ? detail.right : detail.wrong}>
                        {right ? 'Right' : 'Wrong'}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </section>
          </div>
        </div>
      )}

      <div className={styles.backRow}>
        <BackButton to="/student/quizzes" label="Back to quizzes" />
        <BackButton />
      </div>
    </>
  )
}

export default QuizDetail
