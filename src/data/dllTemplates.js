export const SCHOOL_DEFAULTS = {
  schoolName: 'Zambales National High School',
  division: 'Schools Division of Zambales',
  schoolYear: '2026–2027',
  currentQuarter: 'Quarter 2',
  currentWeek: 3,
};

export const WEEK_OPTIONS = [
  { week: 1, label: 'Week 1', dates: 'Nov 2–6, 2026' },
  { week: 2, label: 'Week 2', dates: 'Nov 9–13, 2026' },
  { week: 3, label: 'Week 3', dates: 'Nov 16–20, 2026' },
  { week: 4, label: 'Week 4', dates: 'Nov 23–27, 2026' },
];

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const SUBJECT_OPTIONS = [
  'Mathematics',
  'Science',
  'English',
  'Filipino',
  'Araling Panlipunan',
  'MAPEH',
  'TLE',
  'Edukasyon sa Pagpapakatao',
];

export const GRADE_LEVELS = ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'];

export const QUARTER_OPTIONS = ['Quarter 1', 'Quarter 2', 'Quarter 3', 'Quarter 4'];

export const PROCEDURE_SECTIONS = [
  { key: 'a', label: 'A. Reviewing previous lesson or presenting the new lesson' },
  { key: 'b', label: 'B. Establishing a purpose for the lesson' },
  { key: 'c', label: 'C. Presenting examples/instances of the new lesson' },
  { key: 'd', label: 'D. Discussing new concepts and practicing new skills #1' },
  { key: 'e', label: 'E. Discussing new concepts and practicing new skills #2' },
  { key: 'f', label: 'F. Developing mastery (Leads to Formative Assessment)' },
  { key: 'g', label: 'G. Finding practical applications of concepts and skills in daily living' },
  { key: 'h', label: 'H. Making generalizations and abstractions about the lesson' },
  { key: 'i', label: 'I. Evaluating learning' },
  { key: 'j', label: 'J. Additional activities for application or remediation' },
];

export const REFLECTION_SECTIONS = [
  { key: 'a', label: 'A. No. of learners who earned 80% in the evaluation' },
  { key: 'b', label: 'B. No. of learners who require additional activities for remediation' },
  { key: 'c', label: 'C. Did the remedial lessons work? No. of learners who have caught up' },
  { key: 'd', label: 'D. No. of learners who continue to require remediation' },
  { key: 'e', label: 'E. Which of my teaching strategies worked well? Why did these work?' },
  { key: 'f', label: 'F. What difficulties did I encounter which my principal or supervisor can help me solve?' },
  { key: 'g', label: 'G. What innovation or localized materials did I use/discover which I wish to share?' },
];

export const COMMENT_SECTIONS = [
  'General',
  'I. Objectives',
  'II. Content',
  'III. Learning Resources',
  'IV. Procedures',
  'V. Remarks',
  'VI. Reflection',
];

export const COMMENT_DAYS = ['All Days', ...DAYS];

export function createEmptyDayRecord() {
  return {
    content: '',
    learningCompetency: '',
    procedures: {
      a: '', b: '', c: '', d: '', e: '', f: '', g: '', h: '', i: '', j: '',
    },
    remarks: '',
    reflection: {
      a: '', b: '', c: '', d: '', e: '', f: '', g: '',
    },
  };
}

export function createEmptyDll(overrides = {}) {
  const weekNum = overrides.week ?? SCHOOL_DEFAULTS.currentWeek;
  const weekMeta = WEEK_OPTIONS.find((w) => w.week === weekNum) || WEEK_OPTIONS[2];

  const days = {};
  DAYS.forEach((day) => {
    days[day] = createEmptyDayRecord();
  });

  return {
    id: overrides.id || `dll-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    teacherEmail: overrides.teacherEmail || '',
    teacherName: overrides.teacherName || '',
    school: overrides.school || SCHOOL_DEFAULTS.schoolName,
    gradeLevel: overrides.gradeLevel || 'Grade 7',
    learningArea: overrides.learningArea || 'Mathematics',
    quarter: overrides.quarter || SCHOOL_DEFAULTS.currentQuarter,
    week: weekNum,
    teachingDates: overrides.teachingDates || weekMeta.dates,
    teachingTime: overrides.teachingTime || '7:30 AM – 8:30 AM',
    contentStandards: '',
    performanceStandards: '',
    learningCompetenciesWeek: '',
    references: {
      teachersGuide: '',
      learnersMaterial: '',
      textbookPages: '',
      additionalMaterials: '',
      otherResources: '',
    },
    days,
    status: overrides.status || 'Draft', // Draft | Pending Review | Approved | Needs Revision
    submittedAt: overrides.submittedAt || null,
    reviewedAt: overrides.reviewedAt || null,
    reviewedBy: overrides.reviewedBy || null,
    adminRemarks: overrides.adminRemarks || '',
    sideComments: overrides.sideComments || [],
    updatedAt: overrides.updatedAt || new Date().toISOString(),
  };
}

const SUBJECT_PRESETS = {
  Mathematics: {
    topic: 'Linear Equations and Inequalities in One Variable',
    lcCode: 'M7AL-IIh-4',
    contentStandards: 'The learner demonstrates understanding of key concepts of algebraic expressions, the properties of real numbers as applied in linear equations, and inequalities in one variable.',
    performanceStandards: 'The learner is able to model situations using oral, written, graphical, and algebraic methods in solving problems involving algebraic expressions, linear equations, and inequalities in one variable.',
    competency: 'Finds the solution of linear equation or inequality in one variable and solves word problems involving linear equations (M7AL-IIi-1).',
    tg: 'Grade 7 Math TG, pp. 142–155',
    lm: 'Grade 7 Math LM, pp. 112–128',
    tb: 'Elementary Algebra, pp. 88–101',
    lr: 'DepEd LR Portal – Module 5: Linear Equations',
    other: 'Graphing board, algebra tiles, slide deck, activity sheets',
    dailyTopics: {
      Monday: 'Introduction to Linear Equations in One Variable',
      Tuesday: 'Solving Linear Equations using Properties of Equality',
      Wednesday: 'Linear Inequalities and Graphing on a Number Line',
      Thursday: 'Solving Word Problems Involving Linear Equations',
      Friday: 'Weekly Formative Assessment and Remediation',
    },
  },
  Science: {
    topic: 'Cellular Structure and Functions',
    lcCode: 'S7LT-IIe-5',
    contentStandards: 'The learner demonstrates understanding of the different levels of biological organization and the cell as the basic structural and functional unit of life.',
    performanceStandards: 'The learner should be able to employ appropriate techniques using the compound microscope to gather data about very small objects.',
    competency: 'Differentiate plant and animal cells according to presence or absence of certain organelles (S7LT-IIe-5).',
    tg: 'Grade 7 Science TG, pp. 96–108',
    lm: 'Grade 7 Science LM, pp. 84–95',
    tb: 'Integrated Science I, pp. 112–126',
    lr: 'DepEd LR Portal – Cell Biology Interactive Sheet',
    other: 'Compound microscope, prepared slides, labeled cell chart',
    dailyTopics: {
      Monday: 'Levels of Biological Organization',
      Tuesday: 'Parts and Functions of the Compound Microscope',
      Wednesday: 'Structure of Plant and Animal Cells',
      Thursday: 'Comparing Plant and Animal Cell Organelles',
      Friday: 'Microscopy Lab Output and Summative Check',
    },
  },
  English: {
    topic: 'Reading Strategies and Expository Text Analysis',
    lcCode: 'EN7RC-II-a-1',
    contentStandards: 'The learner demonstrates understanding of Philippine literature during the Period of Apprenticeship as a means of examining conflicts and various reading styles.',
    performanceStandards: 'The learner transfers learning by resolving conflicts presented in literary selections and using appropriate reading strategies for specific purposes.',
    competency: 'Use listening and reading strategies based on purpose, familiarity with the topic, and levels of difficulty (EN7LC-II-a-6).',
    tg: 'Grade 7 English TG, pp. 78–89',
    lm: 'Grade 7 English LM, pp. 142–158',
    tb: 'English Communication Arts, pp. 95–109',
    lr: 'DepEd LR Portal – Reading Comprehension Set B',
    other: 'Printed reading passages, graphic organizers, rubric cards',
    dailyTopics: {
      Monday: 'Scanning and Skimming Informational Texts',
      Tuesday: 'Identifying Main Ideas and Supporting Details',
      Wednesday: 'Summarizing Short Expository Passages',
      Thursday: 'Evaluating Claims Using Textual Evidence',
      Friday: 'Reading Response Essay and Peer Feedback',
    },
  },
  Filipino: {
    topic: 'Pag-unawa sa Maikling Kuwento at Tayutay',
    lcCode: 'F7PB-IIc-d-8',
    contentStandards: 'Naipamamalas ng mag-aaral ang pag-unawa sa mga akdang pampanitikan mula sa Kabisayaan.',
    performanceStandards: 'Naisusulat ng mag-aaral ang sariling awiting-bayan o maikling talata gamit ang wika ng kabataan at angkop na tayutay.',
    competency: 'Nahihinuha ang kaligirang pangkasaysayan ng binasang alamat o maikling kuwento at nasusuri ang mga tayutay na ginamit (F7PB-IIc-d-8).',
    tg: 'Gabay ng Guro sa Filipino 7, ph. 64–74',
    lm: 'Modyul ng Mag-aaral sa Filipino 7, ph. 118–132',
    tb: 'Pluma 7, ph. 140–152',
    lr: 'DepEd LR Portal – Panitikang Bisaya',
    other: 'Tsart ng mga tayutay, kopya ng kuwento, manila paper',
    dailyTopics: {
      Monday: 'Pagkilala sa Elemento ng Maikling Kuwento',
      Tuesday: 'Pagsusuri sa Tauhan at Tagpuan',
      Wednesday: 'Mga Karaniwang Tayutay (Simili, Metapora, Personipikasyon)',
      Thursday: 'Pagsulat ng Maikling Talata Gamit ang Tayutay',
      Friday: 'Pagbabahagi sa Klase at Maikling Pagsusulit',
    },
  },
  'Araling Panlipunan': {
    topic: 'Kabihasnang Asyano at mga Ambag Nito',
    lcCode: 'AP7KSA-IIb-1.3',
    contentStandards: 'Naipamamalas ng mag-aaral ang pag-unawa sa mga kaisipang Asyano, pilosopiya, at relihiyon na nagbigay-daan sa paghubog ng sinaunang kabihasnan.',
    performanceStandards: 'Ang mag-aaral ay kritikal na nakapagsusuri sa mga kaisipang Asyano at nakapagpapahalaga sa mga ambag nito sa sangkatauhan.',
    competency: 'Napaghahambing ang mga sinaunang kabihasnan sa Asya (Sumer, Indus, Shang) (AP7KSA-IIc-1.4).',
    tg: 'AP 7 Gabay ng Guro, ph. 102–115',
    lm: 'AP 7 Modyul ng Mag-aaral, ph. 134–149',
    tb: 'Kasaysayan ng Daigdig, ph. 82–97',
    lr: 'DepEd LR Portal – Mapa ng Sinaunang Asya',
    other: 'World map, timeline cards, printed primary sources',
    dailyTopics: {
      Monday: 'Heograpiya ng Sinaunang Mesopotamia',
      Tuesday: 'Mga Ambag ng Kabihasnang Sumer',
      Wednesday: 'Kabihasnang Indus at Mohenjo-Daro',
      Thursday: 'Kabihasnang Shang sa Tsina',
      Friday: 'Paghahambing ng Tatlong Kabihasnan at Pagtataya',
    },
  },
};

export function autoGenerateDll(baseDll, customTopic = '') {
  const preset = SUBJECT_PRESETS[baseDll.learningArea] || SUBJECT_PRESETS.Mathematics;
  const topicTitle = customTopic.trim() || preset.topic;

  const days = {};
  DAYS.forEach((day, index) => {
    const dayTopic = customTopic.trim()
      ? `${topicTitle} — Part ${index + 1}`
      : preset.dailyTopics[day];

    days[day] = {
      content: dayTopic,
      learningCompetency: `${preset.competency}`,
      procedures: {
        a: index === 0
          ? 'Short recall activity (5 min) connecting prior quarter concepts to the new weekly topic.'
          : `Quick oral review (5 min) of ${DAYS[index - 1]}'s lesson: "${customTopic.trim() ? `${topicTitle} — Part ${index}` : preset.dailyTopics[DAYS[index - 1]]}".`,
        b: `State lesson objective clearly and ask an essential guiding question on ${dayTopic}.`,
        c: `Present 2–3 real-world or textbook examples introducing ${dayTopic}.`,
        d: `Teacher-led interactive discussion and guided practice on key concepts of ${dayTopic}.`,
        e: 'Pair/small-group practice exercise reinforcing core steps and checking misconceptions.',
        f: 'Board work / short formative drill (3–5 items) to measure student mastery before synthesis.',
        g: `Discuss how ${dayTopic} applies to everyday student life, community, or local context.`,
        h: 'Learners summarize the key takeaway rule or principle in 1–2 sentences.',
        i: index === 4
          ? '15-item weekly formative quiz covering Monday–Thursday objectives.'
          : '5-item exit ticket / short seatwork to assess understanding.',
        j: index === 4
          ? 'Remediation worksheet for learners scoring below 80%; enrichment challenge for early finishers.'
          : 'Short practice problem set in notebook to prepare for the next session.',
      },
      remarks: 'Lesson carried out as scheduled.',
      reflection: {
        a: '',
        b: '',
        c: '',
        d: '',
        e: 'Guided practice with concrete examples kept learners engaged.',
        f: '',
        g: '',
      },
    };
  });

  return {
    ...baseDll,
    contentStandards: preset.contentStandards,
    performanceStandards: preset.performanceStandards,
    learningCompetenciesWeek: preset.competency,
    references: {
      teachersGuide: preset.tg,
      learnersMaterial: preset.lm,
      textbookPages: preset.tb,
      additionalMaterials: preset.lr,
      otherResources: preset.other,
    },
    days,
    updatedAt: new Date().toISOString(),
  };
}

export const INITIAL_ACCOUNTS = [
  {
    id: 'a-1',
    name: 'Administrator',
    email: 'admin',
    password: '123456',
    role: 'admin',
    department: 'Administration',
    gradeLevel: 'All Grades',
    section: 'Office of the Principal',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 't-1',
    name: 'Teacher',
    email: 'email@gmail.com',
    password: '123456',
    role: 'teacher',
    department: 'Mathematics',
    gradeLevel: 'Grade 7',
    section: '',
    active: true,
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_TEACHERS = INITIAL_ACCOUNTS.filter((a) => a.role === 'teacher');

export const INITIAL_DLLS = [];

export const STATUS_META = {
  Draft: { label: 'Draft', tone: 'neutral' },
  'Pending Review': { label: 'Pending Review', tone: 'warning' },
  Approved: { label: 'Approved', tone: 'success' },
  'Needs Revision': { label: 'Needs Revision', tone: 'danger' },
  'Not Submitted': { label: 'Not Submitted', tone: 'missing' },
};

export function formatShortDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
