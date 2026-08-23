import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import AssessmentHeader from "../components/AssessmentHeader.jsx";
import AssessmentShell from "../components/AssessmentShell.jsx";
import Options from "../components/Options.jsx";
import QuestionArea from "../components/QuestionArea.jsx";
import QuestionPalette from "../components/QuestionPalette.jsx";
import NavButtons from "../components/NavButtons.jsx";
import CodingEditor from "../components/CodingEditor.jsx";
import CodingProblem from "../components/CodingProblem.jsx";
import { api } from "../services/api.js";

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [attemptId, setAttemptId] = useState(null);
  const [assessment, setAssessment] = useState(null);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [questionStates, setQuestionStates] = useState({});
  const [codingState, setCodingState] = useState({});
  const [remainingSeconds, setRemainingSeconds] = useState(600);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isExecuting, setIsExecuting] = useState(false);
  const [isSubmittingCode, setIsSubmittingCode] = useState(false);

  const timerRef = useRef(null);

  // 1. Load or Initialize Assessment Attempt
  useEffect(() => {
    let isMounted = true;

    async function init() {
      try {
        let storedId = sessionStorage.getItem("attemptId");
        let data;

        if (storedId) {
          try {
            data = await api.getAttempt(storedId);
          } catch (e) {
            console.warn("Existing attempt not found, starting new session...");
            data = await api.startAttempt();
            storedId = data.attemptId;
            sessionStorage.setItem("attemptId", storedId);
          }
        } else {
          data = await api.startAttempt();
          storedId = data.attemptId;
          sessionStorage.setItem("attemptId", storedId);
        }

        if (!isMounted) return;

        if (data.status === "submitted") {
          navigate("/complete");
          return;
        }

        setAttemptId(storedId);
        setAssessment(data.assessment);
        setCurrentSectionIndex(data.currentSection || 0);
        setCurrentQuestionIndex(data.currentQuestion || 0);
        setAnswers(data.answers || {});
        setQuestionStates(data.questionStates || {});
        setCodingState(data.codingState || {});

        // Calculate initial remaining section time
        const section = data.assessment.sections[data.currentSection || 0];
        const secDuration = section ? section.durationSeconds : 600;
        const sectionStartTimeObj = data.sectionStartTimes?.find(
          (s) => s.sectionIndex === (data.currentSection || 0),
        );
        const secStart = sectionStartTimeObj
          ? new Date(sectionStartTimeObj.startedAt).getTime()
          : Date.now();
        const elapsed = Math.floor((Date.now() - secStart) / 1000);
        const left = Math.max(0, secDuration - elapsed);

        setRemainingSeconds(left);
        setLoading(false);
      } catch (err) {
        console.error("Initialization error:", err);
        if (isMounted) {
          setError("Failed to load assessment. Please refresh.");
          setLoading(false);
        }
      }
    }

    init();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  // Helper: auto-advance section when timer expires
  const handleSectionTimeout = useCallback(() => {
    if (!assessment) return;
    if (currentSectionIndex < assessment.sections.length - 1) {
      const nextSec = currentSectionIndex + 1;
      setCurrentSectionIndex(nextSec);
      setCurrentQuestionIndex(0);
      const nextDuration = assessment.sections[nextSec].durationSeconds || 600;
      setRemainingSeconds(nextDuration);

      if (attemptId) {
        api.saveQuestionState(attemptId, {
          currentSection: nextSec,
          currentQuestion: 0,
          sectionStartTime: new Date(),
        });
      }
    } else {
      // Last section finished -> Submit
      navigate("/submit");
    }
  }, [assessment, currentSectionIndex, attemptId, navigate]);

  // 2. Section Timer Countdown
  useEffect(() => {
    if (loading || !assessment) return;

    timerRef.current = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleSectionTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, assessment, handleSectionTimeout]);

  // Helper: Format timer as "MM : SS"
  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m} : ${s}`;
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page">
        <div className="text-center">
          <div className="mb-3 text-lg font-semibold text-ink">
            Loading assessment session...
          </div>
          <div className="text-sm text-muted">
            Connecting to backend and restoring state...
          </div>
        </div>
      </div>
    );
  }

  if (error || !assessment) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page">
        <div className="rounded-lg bg-white p-8 shadow-md">
          <div className="mb-4 text-red-600">
            {error || "Unable to load assessment data."}
          </div>
          <button
            onClick={() => window.location.reload()}
            className="rounded bg-login-btn px-4 py-2 text-white"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const currentSection =
    assessment.sections[currentSectionIndex] || assessment.sections[0];
  const currentQuestions = currentSection.questions || [];
  const currentQuestion =
    currentQuestions[currentQuestionIndex] || currentQuestions[0];

  const totalQuestions = currentQuestions.length;
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : null;
  const currentMarked = currentQuestion
    ? !!questionStates[currentQuestion.id]?.markedForReview
    : false;
  const currentCodingState = currentQuestion
    ? codingState[currentQuestion.id] || {}
    : {};

  // Get active code and selected language for coding question
  const selectedCodingLang = currentCodingState.selectedLanguage || "python";
  const codeByLang = currentCodingState.codeByLanguage || {};
  const activeCode =
    codeByLang[selectedCodingLang] ||
    currentAnswer ||
    (currentQuestion?.starterCode
      ? currentQuestion.starterCode[selectedCodingLang]
      : "");

  // Handle Option Select (MCQ / Verbal)
  const handleSelectOption = (optionLabel) => {
    if (!currentQuestion || !attemptId) return;

    const newAnswers = { ...answers, [currentQuestion.id]: optionLabel };
    const newStates = {
      ...questionStates,
      [currentQuestion.id]: {
        ...(questionStates[currentQuestion.id] || {}),
        visited: true,
      },
    };

    setAnswers(newAnswers);
    setQuestionStates(newStates);

    api
      .saveAnswer(attemptId, {
        questionId: currentQuestion.id,
        answer: optionLabel,
        currentSection: currentSectionIndex,
        currentQuestion: currentQuestionIndex,
      })
      .catch((err) => console.error("Failed to persist answer:", err));
  };

  // Handle Coding Code Change
  const handleCodeChange = (newCode, lang) => {
    if (!currentQuestion || !attemptId) return;

    const targetLang = lang || selectedCodingLang;
    const updatedCodeByLang = {
      ...(currentCodingState.codeByLanguage || {}),
      [targetLang]: newCode,
    };
    const updatedCodingState = {
      ...codingState,
      [currentQuestion.id]: {
        ...currentCodingState,
        selectedLanguage: targetLang,
        codeByLanguage: updatedCodeByLang,
      },
    };

    const newAnswers = { ...answers, [currentQuestion.id]: newCode };

    setCodingState(updatedCodingState);
    setAnswers(newAnswers);

    api
      .saveAnswer(attemptId, {
        questionId: currentQuestion.id,
        answer: newCode,
        currentSection: currentSectionIndex,
        currentQuestion: currentQuestionIndex,
      })
      .catch((err) => console.error("Failed to persist code:", err));
  };

  // Handle Coding Language Select
  const handleLanguageChange = (newLang) => {
    if (!currentQuestion || !attemptId) return;

    const existingCodeForLang =
      (currentCodingState.codeByLanguage &&
        currentCodingState.codeByLanguage[newLang]) ||
      (currentQuestion.starterCode ? currentQuestion.starterCode[newLang] : "");

    const updatedCodingState = {
      ...codingState,
      [currentQuestion.id]: {
        ...currentCodingState,
        selectedLanguage: newLang,
        codeByLanguage: {
          ...(currentCodingState.codeByLanguage || {}),
          [newLang]: existingCodeForLang,
        },
      },
    };

    setCodingState(updatedCodingState);
  };

  // Handle Coding Run Code against Visible Test Cases
  const handleRunCode = async (lang, codeToRun) => {
    if (!currentQuestion || !attemptId) return;
    try {
      setIsExecuting(true);
      const res = await api.runCode(attemptId, {
        questionId: currentQuestion.id,
        language: lang,
        code: codeToRun,
      });

      if (res.codingState) {
        setCodingState(res.codingState);
      }
    } catch (err) {
      console.error("Failed to run code:", err);
      alert("Code execution failed. Please check your syntax.");
    } finally {
      setIsExecuting(false);
    }
  };

  // Handle Coding Submit Solution against All Test Cases
  const handleSubmitCode = async (lang, codeToSubmit) => {
    if (!currentQuestion || !attemptId) return;
    try {
      setIsSubmittingCode(true);
      const res = await api.submitCoding(attemptId, {
        questionId: currentQuestion.id,
        language: lang,
        code: codeToSubmit,
      });

      if (res.codingState) {
        setCodingState(res.codingState);
      }

      // Update question state as visited
      const newStates = {
        ...questionStates,
        [currentQuestion.id]: {
          ...(questionStates[currentQuestion.id] || {}),
          visited: true,
        },
      };
      setQuestionStates(newStates);
    } catch (err) {
      console.error("Failed to submit coding solution:", err);
      alert("Failed to submit solution. Please try again.");
    } finally {
      setIsSubmittingCode(false);
    }
  };

  // Toggle Mark for Review
  const handleMarkForReview = () => {
    if (!currentQuestion || !attemptId) return;
    const nextMarked = !currentMarked;
    const newStates = {
      ...questionStates,
      [currentQuestion.id]: {
        ...(questionStates[currentQuestion.id] || {}),
        visited: true,
        markedForReview: nextMarked,
      },
    };
    setQuestionStates(newStates);

    api
      .saveQuestionState(attemptId, {
        questionId: currentQuestion.id,
        markedForReview: nextMarked,
        visited: true,
        currentSection: currentSectionIndex,
        currentQuestion: currentQuestionIndex,
      })
      .catch((err) => console.error("Failed to toggle mark:", err));
  };

  // Clear Response
  const handleClearResponse = () => {
    if (!currentQuestion || !attemptId) return;
    const newAnswers = { ...answers };
    delete newAnswers[currentQuestion.id];
    setAnswers(newAnswers);

    api
      .saveAnswer(attemptId, {
        questionId: currentQuestion.id,
        answer: null,
        currentSection: currentSectionIndex,
        currentQuestion: currentQuestionIndex,
      })
      .catch((err) => console.error("Failed to clear answer:", err));
  };

  // Navigation handlers
  const handleSelectQuestion = (index) => {
    setCurrentQuestionIndex(index);
    if (attemptId && currentQuestions[index]) {
      api.saveQuestionState(attemptId, {
        questionId: currentQuestions[index].id,
        visited: true,
        currentSection: currentSectionIndex,
        currentQuestion: index,
      });
    }
  };

  const handleSelectSection = (sectionIndex) => {
    const section = assessment.sections[sectionIndex];
    setCurrentSectionIndex(sectionIndex);
    setCurrentQuestionIndex(0);
    setRemainingSeconds(section.durationSeconds || 600);
    if (attemptId) {
      api
        .saveQuestionState(attemptId, {
          currentSection: sectionIndex,
          currentQuestion: 0,
          sectionStartTime: new Date(),
        })
        .catch((err) => console.error("Failed to persist section:", err));
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      handleSelectQuestion(currentQuestionIndex - 1);
    } else if (currentSectionIndex > 0) {
      const prevSec = currentSectionIndex - 1;
      handleSelectSection(prevSec);
      setCurrentQuestionIndex(
        assessment.sections[prevSec].questions.length - 1,
      );
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      handleSelectQuestion(currentQuestionIndex + 1);
    } else if (currentSectionIndex < assessment.sections.length - 1) {
      const nextSec = currentSectionIndex + 1;
      handleSelectSection(nextSec);
    } else {
      navigate("/submit");
    }
  };

  const isLastSectionAndQuestion =
    currentSectionIndex === assessment.sections.length - 1 &&
    currentQuestionIndex === totalQuestions - 1;

  return (
    <AssessmentShell
      header={
        <div className="flex flex-col shrink-0">
          <AssessmentHeader
            time={formatTimer(remainingSeconds)}
            utilities={currentQuestion?.utilities || ["fullscreen", "help"]}
          />
          <div className="flex items-center border-b border-hairline bg-[#f8f9fa] px-4 py-2">
            <label className="sr-only" htmlFor="section-select">
              Assessment section
            </label>
            <select
              id="section-select"
              value={currentSectionIndex}
              onChange={(event) => handleSelectSection(Number(event.target.value))}
              className="max-w-full cursor-pointer rounded-md border border-[#cbd5e1] bg-white px-3 py-2 text-xs font-semibold text-[#334155] shadow-sm outline-none transition focus:border-[#005a9c] focus:ring-2 focus:ring-[#005a9c]/20"
            >
              {assessment.sections.map((sec, idx) => (
                <option key={sec.id} value={idx}>
                  {sec.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      }
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* Render question based on type */}
        {currentQuestion.type === "coding" ? (
          <div className="flex min-h-0 flex-1">
            <div className="w-1/2 min-w-0">
              <CodingProblem
                question={currentQuestion}
                selectedLanguage={selectedCodingLang}
              />
            </div>
            <div className="w-1/2 min-w-0">
              <CodingEditor
                question={currentQuestion}
                language={selectedCodingLang}
                code={activeCode}
                codingState={currentCodingState}
                onCodeChange={handleCodeChange}
                onLanguageChange={handleLanguageChange}
                onRunCode={handleRunCode}
                onSubmitCode={handleSubmitCode}
                isExecuting={isExecuting}
                isSubmitting={isSubmittingCode}
              />
            </div>
          </div>
        ) : currentQuestion.type === "verbal" ? (
          <div className="flex min-h-0 flex-1">
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
              <div
                className={`flex-1 px-5 py-6 sm:px-8 ${
                  currentQuestion.passage
                    ? "lg:flex lg:gap-8 lg:overflow-hidden"
                    : "flex justify-center"
                }`}
              >
                {currentQuestion.passage ? (
                  <article className="min-h-0 flex-1 overflow-y-auto border-b border-hairline bg-white px-5 py-5 lg:basis-1/2 lg:border-b-0 lg:border-r lg:px-6">
                    <p className="font-serif text-[14.5px] leading-7 text-ink">
                      {currentQuestion.passage}
                    </p>
                  </article>
                ) : null}
                <div
                  className={`min-w-0 overflow-y-auto ${
                    currentQuestion.passage
                      ? "flex-1 lg:basis-1/2"
                      : "w-full max-w-3xl"
                  }`}
                >
                <p className="mb-3 text-[14px] text-instruction font-medium">
                  {currentQuestion.instruction}
                </p>
                <h2 className="mb-5 text-lg font-bold text-ink">
                  {currentQuestion.question}
                </h2>
                <Options
                  options={currentQuestion.options}
                  selectedValue={currentAnswer}
                  heading="OPTIONS"
                  headingCaps
                  embedded
                  onSelectOption={handleSelectOption}
                />
                </div>
              </div>
            </div>
            <QuestionPalette
              questions={currentQuestions}
              currentIndex={currentQuestionIndex}
              answers={answers}
              questionStates={questionStates}
              onSelectQuestion={handleSelectQuestion}
            />
          </div>
        ) : (
          /* MCQ & Aptitude Layout */
          <div className="flex min-h-0 flex-1">
            <div className="flex flex-1 min-w-0">
              <div className="w-1/2 min-w-0 flex flex-col">
                <QuestionArea
                  instruction={currentQuestion.instruction}
                  boxed={currentQuestion.boxed}
                >
                  {currentQuestion.stemEmphasis ? (
                    <p className="text-2xl font-bold tracking-wide text-ink">
                      {currentQuestion.stemEmphasis}
                    </p>
                  ) : (
                    <p className="whitespace-pre-line text-ink text-[16px] leading-relaxed">
                      {currentQuestion.stem}
                    </p>
                  )}
                </QuestionArea>
              </div>
              <div className="w-1/2 min-w-0 border-l border-hairline bg-white flex flex-col">
                <Options
                  options={currentQuestion.options}
                  selectedValue={currentAnswer}
                  align={currentQuestion.align || "left"}
                  onSelectOption={handleSelectOption}
                />
              </div>
            </div>
            <QuestionPalette
              questions={currentQuestions}
              currentIndex={currentQuestionIndex}
              answers={answers}
              questionStates={questionStates}
              onSelectQuestion={handleSelectQuestion}
            />
          </div>
        )}

        {/* Global Footer Navigation */}
        <NavButtons
          hasPrev={currentSectionIndex > 0 || currentQuestionIndex > 0}
          onPrev={handlePrev}
          hasNext={!isLastSectionAndQuestion}
          onNext={handleNext}
          onMarkForReview={handleMarkForReview}
          isMarked={currentMarked}
          onClearResponse={handleClearResponse}
          hasResponse={
            currentAnswer !== null &&
            currentAnswer !== undefined &&
            currentAnswer !== ""
          }
          onSubmit={() => navigate("/submit")}
          isLastQuestion={isLastSectionAndQuestion}
        />
      </div>
    </AssessmentShell>
  );
}
