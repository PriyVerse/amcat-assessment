export const screens = {
  login: { path: '/', label: 'Login' },
  start: { path: '/start', label: 'Start / instructions (inferred)' },
  mcqSelected: { path: '/assessment/mcq', label: 'MCQ — selected' },
  mcqUnanswered: { path: '/assessment/vocab', label: 'MCQ — unanswered (vocab)' },
  technical: { path: '/assessment/technical', label: 'Technical MCQ — unanswered' },
  aptitude: { path: '/assessment/aptitude', label: 'Aptitude — 5 options' },
  aptitudeSelected: { path: '/assessment/quant', label: 'Quantitative — selected' },
  cs: { path: '/assessment/cs', label: 'CS MCQ — boxed stem' },
  verbal: { path: '/assessment/verbal', label: 'Reading comprehension' },
  verbalPalette: { path: '/assessment/verbal-palette', label: 'RC + palette + submit' },
  coding: { path: '/coding', label: 'Coding screen' },
  submit: { path: '/submit', label: 'Submit confirmation (inferred)' },
  complete: { path: '/complete', label: 'Completion (inferred)' },
}

export const questions = {
  mcq: {
    time: '17 : 30',
    instruction:
      'Select the correct option that fills the blank(s) to make the sentence meaningfully complete.',
    stem: 'Hardly a day goes ____ when I don\'t remember all those great people who had gathered ____ my home on his birthday.',
    options: ['out, in', 'by, in', 'through, on', 'for, on'],
    selectedIndex: 1,
    utilities: ['fullscreen', 'help'],
  },
  vocab: {
    time: '10:58',
    instruction: 'Select the word or phrase which best expresses the meaning of the given word.',
    stemEmphasis: 'TRANQUIL',
    options: ['Disturbing', 'Agitated', 'Numb', 'Calm'],
    selectedIndex: null,
    utilities: ['fullscreen'],
  },
  technical: {
    time: '28 : 40',
    instruction: 'Choose the correct option.',
    stem: "Which of the given statements is TRUE about a 'bipartite graph' with 'n' nodes?",
    options: [
      'It contains n edges.',
      'It contains a cycle of odd length.',
      'It contains no cycle of odd length.',
      'It contains n² edges.',
    ],
    selectedIndex: null,
    align: 'center',
    utilities: ['fullscreen', 'help', 'exit', 'menu'],
  },
  aptitude: {
    time: '09:50',
    instruction:
      'The question consists of a problem question followed by two statements I and II. Find out if the information given in the statement(s) is sufficient in finding the solution to the problem.',
    stem: `Four company leaders are to present in an order based on age.

I. Vipul is younger than at least two of the others.
II. Mukul is the oldest among the four.`,
    options: [
      'I alone is sufficient while II alone is not sufficient',
      'II alone is sufficient while I alone is not sufficient',
      'Either I or II is sufficient',
      'Neither I nor II is sufficient',
      'Both I and II together are sufficient',
    ],
    selectedIndex: null,
    utilities: ['fullscreen', 'help'],
  },
  quant: {
    time: '17 : 30',
    instruction: 'Choose the correct option.',
    stem: 'The causes of productivity loss are to be written around a circle in the annual report. In how many ways can an analyst write them around the circle, if the number of causes are 5?',
    options: ['5!', '5C5', '5P5', '4!', '4C4'],
    selectedIndex: 3,
    utilities: ['fullscreen', 'help'],
  },
  cs: {
    time: '34 : 50',
    instruction: 'Choose the correct option.',
    stem: 'A programmer writes a program to find an element in the array A[5] with the elements: 8 30 40 45 70. The program is run to find a number "X", that is found in the first iteration of binary search. What is the value of "X"?',
    options: ['40', '8', '70', '30'],
    selectedIndex: null,
    boxed: true,
    utilities: ['fullscreen', 'help'],
  },
  verbal: {
    time: '09:44',
    instruction: 'Select the correct answer option based on the passage.',
    question: 'Why has the situation been described as bizarre?',
    options: [
      'English spelling has remained irregular despite centuries of reform attempts',
      'Text messaging has reversed the goals of spelling reform',
      'Scholars disagree on the origin of English orthography',
      'Printing technology made spelling more consistent',
    ],
    selectedIndex: null,
    passage: `English spelling has long been regarded as irregular. Over centuries, writers and reformers have argued that the written form of the language should more closely match its sounds. Attempts at reform have repeatedly stalled, even as printing, education, and later digital communication spread a relatively fixed set of spellings.

The rise of text messaging introduced abbreviations and phonetic shortcuts that, to some observers, looked like a grassroots reform. Commentators described the contrast as bizarre: a culture that resisted planned simplification appeared to embrace informal compression in everyday messages.

Whether these habits will influence standard spelling remains an open question. What is clear from the passage is that public conversation about English orthography mixes history, technology, and habit.`,
  },
  verbalPalette: {
    time: '05:40',
    instruction: 'Select the correct answer option based on the passage.',
    question: "What is the meaning of 'blemish'?",
    options: [
      'Covering the entire surface',
      'Rough and uneven',
      'Appear to be dull',
      'Spoil the appearance of',
    ],
    selectedIndex: null,
    passage: `The craft of dyeing and altering fabrics has always required care. A small mark on a finished cloth can spoil the appearance of an otherwise even surface. Artisans learned to inspect each piece in strong light, looking for any blemish before the work left the workshop.

Dyes were mixed to a consistent strength so that colour would not appear dull in one area and saturated in another. Uneven texture was treated as a separate fault from a stain or bruise in the weave.

The passage uses ordinary workshop language: covering, roughness, dullness, and the idea of spoiling a surface.`,
    paletteStart: 6,
    paletteEnd: 15,
  },
}
