import { WIR_COURSE_LINKS } from './wirCourseLinks.js';

// Approval letter dated November 13, 2026. Keep this statement verbatim.
export const NBCC_APPROVAL_STATEMENT = 'Therapist Resources has been approved by NBCC as an Approved Continuing Education Provider, ACEP No. 8223. Programs that do not qualify for NBCC credit are clearly identified. Therapist Resources is solely responsible for all aspects of the programs.';
export const NBCC_LOGO = '/nbcc-acep-192.webp';
export const NBCC_LOGO_SRCSET = '/nbcc-acep-96.webp 1x, /nbcc-acep-192.webp 2x, /nbcc-acep-288.webp 3x';

export const HIPAA_2027_COURSE_LINK = 'https://courses.therapistresources.com/courses/2027-annual-hipaa-training-80363419';

// Write it Right credit amounts checked on November 16, 2026.
// The bundle contains the four documentation courses; Foundations is separate.
export const NBCC_CREDIT_HOURS = {
  [HIPAA_2027_COURSE_LINK]: 1.5,
  [WIR_COURSE_LINKS.foundations]: 1,
  [WIR_COURSE_LINKS.soapNotes]: 2.5,
  [WIR_COURSE_LINKS.treatmentPlanning]: 1.5,
  [WIR_COURSE_LINKS.diagnosticAssessment]: 3.5,
  [WIR_COURSE_LINKS.discharge]: 2,
  [WIR_COURSE_LINKS.bundle]: 9.5,
};
