# Reference Screenshot Implementation Mapping

This document maps each major reference screenshot located in `/reference` to its corresponding frontend component and implementation in the workspace.

---

| Reference Screenshot | Description | Corresponding Component / Page | Implementation Details |
| :--- | :--- | :--- | :--- |
| `initial_login_pg.png` | Landing / Login screen | [`client/src/pages/StartPage.jsx`](file:///d:/AMCAT/client/src/pages/StartPage.jsx) | Simplified landing instructions flow with direct "Start Assessment" action, fulfilling Requirement 7 (login removal). |
| `coding-screen.png` | Automata Coding Problem Statement | [`client/src/components/CodingProblem.jsx`](file:///d:/AMCAT/client/src/components/CodingProblem.jsx) | Left pane displaying programming language notice ("The current selected programming language is..."), problem description, Input format, Output format, Constraints, and Sample Examples. |
| `coding-editor.png` | Monaco Coding Editor & Test Panel | [`client/src/components/CodingEditor.jsx`](file:///d:/AMCAT/client/src/components/CodingEditor.jsx) | Right pane featuring Monaco Editor, "Code saved" badge, multi-language selector (Python, Java, C++, JS), line numbers, light theme, collapsible test case output drawer, "COMPILE & RUN" button, and "SOLUTION" submit button. |
| `question-mcq.png` | Standard MCQ Question Screen | [`client/src/components/QuestionArea.jsx`](file:///d:/AMCAT/client/src/components/QuestionArea.jsx), [`client/src/components/Options.jsx`](file:///d:/AMCAT/client/src/components/Options.jsx) | Question stem area on the left with options drawer on the right. Options display selection highlight `#cfe8f6`. |
| `question-mcq1.png` | Single-word Emphasis Question | [`client/src/components/QuestionArea.jsx`](file:///d:/AMCAT/client/src/components/QuestionArea.jsx) | Displays bold single-word emphasis (e.g. `TRANQUIL`) with 4-option card layout. |
| `question-aptitude.png` | Quantitative Statement Question | [`client/src/components/QuestionArea.jsx`](file:///d:/AMCAT/client/src/components/QuestionArea.jsx) | Formatted problem statement with multiline statements (I and II) and 5-option choices. |
| `question-aptitude2.png` | Bounded Code/Array Problem | [`client/src/components/QuestionArea.jsx`](file:///d:/AMCAT/client/src/components/QuestionArea.jsx) | Boxed question styling for array/algorithm questions (`boxed: true`). |
| `question-aptitude3.png` | Circular Permutation Question | [`client/src/components/QuestionArea.jsx`](file:///d:/AMCAT/client/src/components/QuestionArea.jsx) | Aptitude question layout with inline formulas and text options. |
| `question-palette.png` | Question Palette Column | [`client/src/components/QuestionPalette.jsx`](file:///d:/AMCAT/client/src/components/QuestionPalette.jsx) | Vertical column of numbered circular buttons: Green for answered (`#5aa12e`), Purple for marked (`#8b5cf6`), Gray for unvisited, and Blue outline for active question. |
| `question-verbal.png` | Reading Comprehension Passage Layout | [`client/src/pages/AssessmentPage.jsx`](file:///d:/AMCAT/client/src/pages/AssessmentPage.jsx) | 3-column split view: Left scrollable passage column (Georgia serif), Middle question and options column, Right question palette. |
| `question-verbal.3_right_half.png` | Verbal Question Options Detail | [`client/src/components/Options.jsx`](file:///d:/AMCAT/client/src/components/Options.jsx) | Embedded options layout under passage question. |
| `SHL logo.png` | Header Brand Logo | [`client/src/components/Logo.jsx`](file:///d:/AMCAT/client/src/components/Logo.jsx) | SHL SVG logo matching reference colors and proportions. |
