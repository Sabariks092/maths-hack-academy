// All copy is taken from the academy's posters and course document
// (/public and /public/assets/content-assets). Keep new copy to what they say.

export const brand = {
  name: 'Math Hacks',
  tagline: 'Smart way to success',
}

// Short taglines, one per section of the landing page.
export const taglines = {
  method: 'Maths made easy by Vedic Maths',
  benefits: 'Learn Smart, Calculate Fast',
  challenge: 'Then the solution is here',
  compare: 'Know the difference',
  course: 'Learn Smart. Calculate Fast. Succeed Always.',
  world: 'We are making Maths easy',
  audience: 'We are trusted by Schools, Parents & Students',
}

export const contact = {
  phone: '7010269252',
  phoneHref: 'tel:+917010269252',
}

// The one call to action used across the site: the registration form.
export const enrollCta = {
  href: '/register/',
  label: 'Enroll now',
}

export const navLinks = [
  { href: '#method', label: 'The method' },
  { href: '#why', label: 'Why Vedic Maths' },
  { href: '#compare', label: 'Vedic vs Abacus' },
  { href: '#course', label: 'The course' },
  { href: '#who', label: 'Who can learn' },
  { href: '#trainer', label: 'The trainer' },
]

// Short promises that run through the ticker under the hero.
export const tickerPhrases = [
  '★ Learn Vedic Maths in 24 hours ★',
  'Faster. Smarter. Better.',
  'Proven techniques, easy to learn',
  'Fast, easy, fun learning',
  'Ancient techniques, modern success',
  'Learn Smart. Calculate Fast. Succeed Always.',
  'Boost calculation speed',
  'Improve focus & confidence',
  'Smart techniques made easy',
  'Better performance, better future',
  'New Batch, New Beginning!',
]

// Course document, section 1 — Introduction to Vedic Mathematics.
export const introduction = [
  'Vedic Mathematics is a system of mathematical techniques that simplifies calculations and enhances mental computation skills. These methods help students solve problems quickly and accurately while developing logical thinking and analytical abilities.',
  'The techniques complement the existing school curriculum and make Mathematics more enjoyable and less intimidating for students.',
]

// Course document, section 2 — Objectives of the program.
export const objectives = [
  'Improve calculation speed and accuracy',
  'Enhance mental mathematics skills',
  'Develop logical and analytical thinking',
  "Increase students' confidence in Mathematics",
  'Strengthen problem-solving abilities',
  'Prepare students for Olympiads and Competitive examinations',
  'Create interest and enthusiasm towards Mathematics',
]

export const curriculumNote =
  'Vedic Maths does not replace school Maths. Instead, it supports the curriculum by making calculations easier and quicker.'

// Value points for the enrolment section.
export const courseValue = [
  { icon: 'growth', text: 'Maximum learning at a minimum price' },
  { icon: 'clock', text: 'Make your time and money valuable by joining the course' },
  { icon: 'discount', text: 'Multiple discounts on the course fee' },
]

export const trainer = {
  name: 'Kiruthika R.',
  credentials: 'M.Sc., B.Ed. (Mathematics)',
  title: 'International Certified Vedic Maths Trainer',
  role: 'Founder & Director, Math Hacks Academy',
  paragraphs: [
    'I am Kiruthika R., M.Sc., B.Ed. (Mathematics), a Mathematics Teacher and Vedic Mathematics Trainer. I have trained and certified numerous students in Vedic Mathematics, helping them master rapid calculation techniques that are useful for school examinations, Olympiads, aptitude tests, and competitive examinations.',
    'As the Founder and Director of Math Hacks Academy, I conduct Vedic Mathematics training programmes for students and organise Vedic Maths courses in schools. Through these programmes, I aim to develop strong numerical skills, enhance calculation speed, and build confidence in Mathematics through practical and engaging learning methods.',
  ],
  focus: ['School examinations', 'Olympiads', 'Aptitude tests', 'Competitive exams'],
}

export const sums = ['25 × 4 = 100', '72 ÷ 8 = 9', '48 × 12 = 576', '36 × 25 = 900', '25² = 625']

export const heroFacts = [
  { value: 'Grade 4+', label: 'Who can learn' },
  { value: '5 to 10', label: 'Small batch' },
  { value: '24 hrs', label: 'Full course' },
]

export const benefits = [
  {
    icon: 'hourglass',
    title: 'Learn Vedic Maths in 24 hours',
    text: 'Master all levels in shorter duration',
  },
  {
    icon: 'speed',
    title: 'Improves calculation speed',
    text: 'Students can solve calculations much faster than traditional methods.',
  },
  {
    icon: 'target',
    title: 'Increases accuracy',
    text: 'Reduces mistakes and improves confidence in solving Maths problems.',
  },
  {
    icon: 'mind',
    title: 'Boosts brain development',
    text: 'Vedic Maths activates both the left and right sides of the brain, improving memory, concentration, creativity, and logical thinking.',
  },
  {
    icon: 'idea',
    title: 'Enhances problem-solving skills',
    text: 'Children learn multiple ways to solve a problem, helping them think smarter and faster.',
  },
  {
    icon: 'confidence',
    title: 'Builds confidence in mathematics',
    text: 'Students who fear Maths often start enjoying the subject after learning Vedic techniques.',
  },
  {
    icon: 'exam',
    title: 'Useful for school & competitive exams',
    text: 'Very helpful in olympiad exams, entrance exams like NEET, JEE and competitive exams like SSC, UPSC, TNPSC, Banking and all government exams.',
  },
  {
    icon: 'details',
    title: 'Improves mental maths ability',
    text: 'Students can do large calculations mentally without depending too much on calculators.',
  },
  {
    icon: 'clock',
    title: 'Develops concentration & focus',
    text: 'Regular practice improves attention span and analytical thinking.',
  },
]

// "Does your child…" poster.
export const painPoints = ['Take too long to solve calculations?', 'Fear Maths exams?', 'Depend on fingers or calculators?']

// Poster challenges. Answers are worked out (965382 × 999999, ∛262144, ∛704969).
export const challenges = [
  {
    id: 'multiply',
    label: 'Multiplication',
    question: '965382 × 999999',
    answer: '965381034618',
    steps: [
      'Left part: one less than the number — 965382 − 1 = 965381',
      'Right part: what it needs to reach 1000000 — 1000000 − 965382 = 034618',
      'Put them side by side: 965381 | 034618',
    ],
  },
  {
    id: 'cube1',
    label: 'Cube root',
    question: '∛262144',
    answer: '64',
    steps: [
      'Last digit 4 → the root ends in 4 (only 4³ ends in 4)',
      'Drop the last three digits: 262 lies between 6³ = 216 and 7³ = 343 → first digit 6',
      'So ∛262144 = 64',
    ],
  },
  {
    id: 'cube2',
    label: 'Cube root',
    question: '∛704969',
    answer: '89',
    steps: [
      'Last digit 9 → the root ends in 9 (only 9³ ends in 9)',
      'Drop the last three digits: 704 lies between 8³ = 512 and 9³ = 729 → first digit 8',
      'So ∛704969 = 89',
    ],
  },
]

// Abacus vs Vedic Maths poster.
export const comparison = [
  { point: 'Method', abacus: 'Uses a mental image of an abacus (beads)', vedic: 'Uses mathematical shortcuts and formulas' },
  { point: 'Best age', abacus: '5–14 years', vedic: '10+ years (basic arithmetic needed)' },
  { point: 'Focus', abacus: 'Mental arithmetic, concentration, visualization', vedic: 'Fast calculations, problem-solving techniques' },
  { point: 'Learning curve', abacus: 'Easier for young children', vedic: 'Requires understanding of patterns and formulas' },
  { point: 'Speed in basic arithmetic', abacus: 'Excellent', vedic: 'Excellent' },
  { point: 'Advanced math applications', abacus: 'Limited', vedic: 'Useful in algebra, squares, multiplication, competitive exams' },
  { point: 'Cognitive benefits', abacus: 'Memory, focus, visualization, confidence', vedic: 'Analytical thinking, number sense, flexibility' },
]

// "What makes our Vedic Maths course special and unique" poster.
export const courseFeatures = [
  { icon: 'growth', title: 'All levels', text: 'Basic, Intermediate and Advanced' },
  { icon: 'hourglass', title: 'Short duration' },
  { icon: 'discount', title: 'Very affordable price' },
  { icon: 'students', title: 'Small batch', text: '5 to 10 students' },
  { icon: 'check', title: 'Test' },
  { icon: 'book', title: 'Revision' },
  { icon: 'question', title: 'Doubt clarification session' },
  { icon: 'cap', title: 'Course certification ceremony' },
  { icon: 'certificate', title: 'Certificate' },
  { icon: 'tablet', title: 'Provide ebooks' },
]

// Course document, section 4 — Benefits to students.
export const outcomes = [
  'Perform calculations faster than conventional methods',
  'Improve concentration and memory',
  'Solve Mathematical problems with greater confidence',
  'Save time during examinations',
  'Develop strong numerical aptitude',
  'Apply shortcut methods in competitive examinations',
]

export const coursePillars = [
  'Strengthen Concepts',
  'Improve Speed & Accuracy',
  'Build Confidence in Mathematics',
  'Excel in Exams & Competitions',
]

// "Vedic Maths around the world" + "Importance in today's curriculum" poster.
export const world = {
  countries: ['India', 'USA', 'UK', 'Australia', 'Singapore'],
  text: 'Vedic Maths is now being learned by students in many countries including India, USA, UK, Australia, Singapore, and several other nations. Millions of students and professionals worldwide use Vedic Maths techniques to improve speed and efficiency in calculations.',
  endorsement:
    'Vedic Maths has been encouraged by national leaders, including Prime Minister Narendra Modi, for developing faster calculation skills and mathematical confidence among students.',
  curriculum:
    "In today's fast-paced education system, speed and accuracy are very important. Vedic Maths supports school curriculum by making calculations easier and less stressful.",
  helps: [
    'Perform better in exams',
    'Active participation in class',
    'Improve overall academic performance',
    'Save time during tests',
    'Develop strong numerical skills',
    'Gain confidence in higher Mathematics',
  ],
  closing: 'Vedic Maths makes learning Maths easy, interesting, and enjoyable for every child.',
}

export const audienceFacts = [
  { icon: 'students', title: 'Students of Grade 4 & above', text: 'School learners building speed and confidence' },
  { icon: 'exam', title: 'Government exam aspirants', text: 'e.g. TNPSC, RRB, SSC, etc.' },
  {
    icon: 'confidence',
    title: 'Olympiad exams',
    text: 'Very helpful for Olympiad exams as the speed and accuracy is increased through Vedic Maths',
  },
  {
    icon: 'idea',
    title: 'And anyone who wants to improve calculation speed and mathematical confidence',
  },
]


