import type { RoleSlug } from '@/config/routes';

/**
 * The interview-prep pages, one per role (`/interview-prep/<slug>`). English only for now, like
 * the docs: the route is in ENGLISH_ONLY_ROUTES, so under /de the chrome is German, the body is
 * this text, and the canonical is the English URL. Move this into the message catalogue when it is
 * translated, and take the route out of that list.
 *
 * The sample questions are examples of what each interview covers, not output of the app: the
 * app writes its own questions from the reader's CV and the job description, and the page says
 * so. Product claims live in the shared parts of the page (RolePage), not here, so they stay in
 * one place and in step with the client. The first question of each role is the one on its
 * home-page slide.
 */
export interface RoleQuestion {
  question: string;
  /** What an interviewer listens for in a strong answer. */
  strong: string;
}

export interface RoleContent {
  slug: RoleSlug;
  /** Short name, as in "Nurse interview questions". */
  label: string;
  /** Page title; the metadata suffix " - Power Interview AI" follows, 60 characters in all. */
  metaTitle: string;
  /** 120-160 characters. */
  metaDescription: string;
  title: string;
  intro: string;
  questions: readonly RoleQuestion[];
  /** What this kind of interview is testing. */
  tests: readonly { title: string; body: string }[];
  tips: readonly string[];
  /** The role-specific line of the live-help card. */
  live: string;
}

export const ROLES: Record<RoleSlug, RoleContent> = {
  developer: {
    slug: 'developer',
    label: 'Developer',
    metaTitle: 'Developer Interview Practice with AI',
    metaDescription:
      'Practice developer interviews out loud: system design, debugging and behavioral questions from your CV, scored with a stronger answer for each. 15 minutes free.',
    title: 'Developer interview practice',
    intro:
      'Software interviews test how you think as much as what you know. Rehearse system design, debugging and behavioral questions out loud with an AI interviewer, then see a scored answer and a stronger version for each one.',
    questions: [
      {
        question: 'Walk me through how you would design a rate limiter for a public API.',
        strong:
          'Requirements first (per user or per key, limits, scale), a named approach such as a token bucket or sliding window, where the counters live, and what happens when that store is slow or down.',
      },
      {
        question: 'Tell me about a production incident you were part of. What changed afterwards?',
        strong:
          'A clear timeline, your own part in it, the root cause rather than the symptom, and a concrete follow-up such as a new alert, a test or a runbook.',
      },
      {
        question: 'This function is slow on large inputs. How would you find out why?',
        strong:
          'Measuring before guessing: reproduce with real sizes, profile, reason about time complexity, then fix the hot path and confirm with the same measurement.',
      },
      {
        question: 'Describe a technical disagreement with a teammate and how it was resolved.',
        strong:
          'Trade-offs and evidence rather than opinion, a decision the team could live with, and a working relationship that survived it.',
      },
      {
        question: 'Explain a project on your CV to someone outside engineering.',
        strong:
          'Plain language, the problem it solved for users or the business, and a clear line between what you did and what the team did.',
      },
      {
        question: 'How do you decide that a change is ready to merge?',
        strong:
          'Tests that cover the risk, a readable diff, a reviewer who understands it, and a sense of when good enough should ship.',
      },
    ],
    tests: [
      {
        title: 'Problem solving out loud',
        body: 'Interviewers score the reasoning they can hear. A correct answer reached in silence scores lower than a clear path with a fixed mistake.',
      },
      {
        title: 'Design trade-offs',
        body: 'From mid level up, expect open design questions where there is no single answer, only choices you can defend.',
      },
      {
        title: 'Ownership',
        body: 'Behavioral questions look for incidents, deadlines and disagreements you handled yourself, with results you can name.',
      },
    ],
    tips: [
      'Think out loud. Silence reads as being stuck, even when you are not.',
      'State the complexity and the edge cases before you are asked.',
      'Ask about scale and constraints before you draw a single box in a design question.',
      'Keep two or three project stories ready, each with a number: latency, users, time saved.',
    ],
    live: 'Capture a coding problem with a screenshot and get a suggested approach with syntax-highlighted code, then practice explaining it yourself.',
  },

  sales: {
    slug: 'sales',
    label: 'Sales',
    metaTitle: 'Sales Interview Practice with AI',
    metaDescription:
      'Rehearse sales interview questions out loud: pipeline, objections, lost deals and "sell me this", scored with a stronger answer for each. 15 minutes free.',
    title: 'Sales interview practice',
    intro:
      'A sales interview is a sale: you are the product, and the interviewer is listening for numbers, process and composure. Practice the questions out loud and hear what a stronger answer sounds like.',
    questions: [
      {
        question: 'How would you recover a deal that has gone quiet before quarter end?',
        strong:
          'A plan with dates, a reason for the buyer to talk again that is about their problem, and honesty about whether the deal still belongs in the forecast.',
      },
      {
        question: 'Sell me this product.',
        strong:
          'Questions before the pitch: who the buyer is and what they need. Then two or three benefits tied to that need, and a close.',
      },
      {
        question: 'Walk me through your best quarter. What drove it?',
        strong:
          'Quota, attainment and pipeline in numbers, and the repeatable actions behind them rather than one lucky deal.',
      },
      {
        question: 'Tell me about a deal you lost. What did you learn?',
        strong:
          'Owning your part without blaming the product or the price, one specific lesson, and what you now do differently.',
      },
      {
        question: 'A prospect says your price is too high. What do you do?',
        strong:
          'Exploring the objection before answering it, reframing on value and cost of doing nothing, and not leading with a discount.',
      },
      {
        question: 'How do you build and manage your pipeline?',
        strong:
          'A prospecting routine, a qualification method you actually use, and how you keep the CRM honest.',
      },
    ],
    tests: [
      {
        title: 'Results in numbers',
        body: 'Attainment, deal size, cycle length and pipeline coverage. Vague success is the most common weak answer.',
      },
      {
        title: 'Process',
        body: 'How you prospect, qualify and close, so the interviewer can picture you doing it again on their team.',
      },
      {
        title: 'Composure under pressure',
        body: 'Role plays and objection questions show how you think while someone pushes back.',
      },
    ],
    tips: [
      'Lead with the number, then the story behind it.',
      'In "sell me this", ask questions before you pitch.',
      'Rehearse role plays out loud. Objection handling sounds different spoken than written.',
      'Know your figures as percentages of quota, not just totals.',
    ],
    live: 'Keep short talking points beside the call, drawn from your own CV: the numbers and deals you want to mention, when the question comes.',
  },

  nurse: {
    slug: 'nurse',
    label: 'Nurse',
    metaTitle: 'Nursing Interview Practice with AI',
    metaDescription:
      'Practice nursing interview questions out loud: prioritization, patient safety, difficult families and teamwork, scored with a stronger answer. 15 minutes free.',
    title: 'Nursing interview practice',
    intro:
      'Nursing interviews ask for real situations: two patients at once, an error caught in time, an upset family. Rehearse them out loud with an AI interviewer and get a scored answer with a stronger version for each.',
    questions: [
      {
        question: 'Describe how you prioritize care when two patients need you at once.',
        strong:
          'A clear method such as airway, breathing, circulation or acuity, when you escalate or delegate, and patient safety as the deciding factor.',
      },
      {
        question: 'Tell me about a time you caught an error before it reached a patient.',
        strong:
          'What you noticed, that you spoke up and stopped it, and that you followed the reporting process so it would not happen again.',
      },
      {
        question: 'How do you handle a patient or family member who is upset or aggressive?',
        strong:
          'Listening and empathy first, keeping everyone safe, calm de-escalation, and knowing when to bring in a colleague or security.',
      },
      {
        question: 'Tell me about a time you questioned a doctor’s order.',
        strong:
          'Advocating for the patient through the proper channel, checking your concern with evidence, and documenting the outcome.',
      },
      {
        question: 'How do you look after yourself on a hard shift?',
        strong:
          'Honest self-awareness, what you actually do to recover, and leaning on the team rather than pushing through alone.',
      },
      {
        question: 'Why do you want to work on this unit?',
        strong:
          'That you know what the unit does and who it serves, and how your experience fits its patients.',
      },
    ],
    tests: [
      {
        title: 'Clinical judgment',
        body: 'How you prioritize, when you escalate, and whether you reach for the right protocol under pressure.',
      },
      {
        title: 'Patient safety',
        body: 'Speaking up, reporting and following procedure, even when it is uncomfortable.',
      },
      {
        title: 'Compassion and teamwork',
        body: 'Patients, families and colleagues: how you communicate when stakes and emotions are high.',
      },
    ],
    tips: [
      'Answer with a real situation: what happened, what you did, how it ended.',
      'Name the framework or protocol you followed.',
      'Show escalation and teamwork, not just individual effort.',
      'Keep patient details anonymous in every example.',
    ],
    live: 'Keep short talking points beside a video interview, drawn from your CV and the job description, so the right example comes to mind.',
  },

  teacher: {
    slug: 'teacher',
    label: 'Teacher',
    metaTitle: 'Teacher Interview Practice with AI',
    metaDescription:
      'Practice teacher interview questions out loud: behaviour, differentiation, assessment and parents, scored with a stronger answer for each. 15 minutes free.',
    title: 'Teacher interview practice',
    intro:
      'Teaching interviews want to see your classroom: how you plan, how you handle behaviour, how you reach the student who is behind. Rehearse the questions out loud and see a stronger answer for each one.',
    questions: [
      {
        question: 'How do you support a student who has fallen behind the class?',
        strong:
          'Finding the actual gap first, a specific intervention, involving parents or support staff, and how you measured whether it worked.',
      },
      {
        question: 'Walk me through a lesson you are proud of.',
        strong:
          'A clear objective, how students were engaged, how you checked they learned it, and what you would change next time.',
      },
      {
        question: 'How do you manage disruptive behaviour?',
        strong:
          'Clear expectations set early, consistency, relationships with students, and calm de-escalation in the moment.',
      },
      {
        question: 'How do you use assessment data to plan your teaching?',
        strong:
          'Formative checks during lessons, what the data told you, and a concrete change you made because of it.',
      },
      {
        question: 'Tell me about working with a difficult parent.',
        strong:
          'Listening, a shared goal for the child, staying professional, and following up on what you agreed.',
      },
      {
        question: 'How do you teach a mixed-ability class?',
        strong:
          'Concrete differentiation: scaffolds for some, extension for others, and grouping that changes with the task.',
      },
    ],
    tests: [
      {
        title: 'Classroom practice',
        body: 'Planning, behaviour and differentiation, described through lessons you have actually taught.',
      },
      {
        title: 'Student outcomes',
        body: 'Whether you measure learning and change your teaching because of what you find.',
      },
      {
        title: 'Partnership',
        body: 'Working with parents, colleagues and support staff for the good of a student.',
      },
    ],
    tips: [
      'Bring specific examples, including from placements if you are new.',
      'Mention the curriculum or standards you have taught to.',
      'End each answer with what changed for the students.',
      'Be ready to describe a lesson step by step, the way you would teach it.',
    ],
    live: 'Keep short talking points beside a video interview, drawn from your CV and the job description, so the right classroom example comes to mind.',
  },

  finance: {
    slug: 'finance',
    label: 'Finance',
    metaTitle: 'Finance Interview Practice with AI',
    metaDescription:
      'Practice finance interview questions out loud: forecasts, statements, variances and month-end, scored with a stronger answer for each. 15 minutes free.',
    title: 'Finance interview practice',
    intro:
      'Finance interviews mix technical checks with judgment: a forecast that missed, a variance to explain, an error in someone else’s numbers. Rehearse them out loud and get a scored answer with a stronger version for each.',
    questions: [
      {
        question: 'Tell me about a forecast that was wrong and what you changed.',
        strong:
          'Owning the miss, finding the driver behind it, and a specific change to the model, its inputs or the process.',
      },
      {
        question: 'Walk me through how the three financial statements connect.',
        strong:
          'Net income flowing into cash flow and retained earnings, cash ending on the balance sheet, and one example change traced through all three.',
      },
      {
        question: 'How would you explain a budget variance to a non-finance manager?',
        strong:
          'Plain language, the one or two drivers that matter, and what the manager can do about it.',
      },
      {
        question: 'Tell me about a time you found an error in someone else’s numbers.',
        strong:
          'Checking before raising it, raising it with tact, fixing the control that let it through.',
      },
      {
        question: 'How do you prioritize month-end close tasks under a tight deadline?',
        strong:
          'Knowing the dependencies, doing the critical path first, and telling people early when something will slip.',
      },
      {
        question: 'Which metrics would you watch for a business like ours?',
        strong:
          'Research on the company, a few metrics that fit its model, and why each one matters to a decision.',
      },
    ],
    tests: [
      {
        title: 'Technical accuracy',
        body: 'Statements, accounting treatment and modeling basics, explained correctly and without hedging.',
      },
      {
        title: 'Judgment',
        body: 'What the numbers mean for a decision, not just what they are.',
      },
      {
        title: 'Communication',
        body: 'Explaining finance to people who are not in finance, clearly and briefly.',
      },
    ],
    tips: [
      'Be precise. A wrong number said confidently costs more than a pause.',
      'Refresh the technical basics for the role: statements, close, modeling.',
      'Connect every analysis to the decision it supported.',
      'Have one story about an error you caught and one about an error you made.',
    ],
    live: 'Keep short talking points beside the call, drawn from your CV and the job description, so the right figures and examples are in front of you.',
  },
};

export const getRole = (slug: string): RoleContent | undefined =>
  Object.prototype.hasOwnProperty.call(ROLES, slug) ? ROLES[slug as RoleSlug] : undefined;
