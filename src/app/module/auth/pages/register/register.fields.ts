export interface Field {
  key: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'password' | 'number' | 'date' | 'datetime-local' | 'url' | 'textarea' | 'select' | 'checkbox';
  required?: boolean;
  options?: string[];
  maxlength?: number;
  list?: boolean; // typed comma separated, sent as an array
}

// same list as JOB_ROLES in ai_api
const JOB_ROLES = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Angular Developer',
    'React Developer',
    'Node.js Developer',
    'Java Developer',
    'Python Developer',
    '.NET Developer',
    'PHP Developer',
    'Mobile App Developer',
    'DevOps Engineer',
    'AI/ML Developer',
    'QA / Test Engineer',
];

// mirrors UserRegistationDto in ai_api
export const SECTIONS: { title: string; fields: Field[] }[] = [
  {
    title: 'Application',
    fields: [{ key: 'jobRole', label: 'Job Role', type: 'select', required: true, options: JOB_ROLES }],
  },
  {
    title: 'Personal Information',
    fields: [
      { key: 'firstName', label: 'First Name', type: 'text', required: true, maxlength: 50 },
      { key: 'lastName', label: 'Last Name', type: 'text', required: true, maxlength: 50 },
      { key: 'email', label: 'Email', type: 'email', required: true, maxlength: 100 },
      { key: 'phoneNumber', label: 'Mobile Number', type: 'tel', required: true, maxlength: 10 },
      { key: 'password', label: 'Password (8 to 20 characters)', type: 'password', required: true, maxlength: 20 },
      { key: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
      { key: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other', 'Prefer not to say'] },
      { key: 'currentLocation', label: 'Current Location', type: 'text', required: true, maxlength: 150 },
      { key: 'profilePhoto', label: 'Profile Photo URL', type: 'url' },
    ],
  },
  {
    title: 'Professional Information',
    fields: [
      { key: 'currentJobTitle', label: 'Current Job Title', type: 'text', maxlength: 100 },
      { key: 'currentCompany', label: 'Current Company', type: 'text', maxlength: 100 },
      { key: 'totalExperience', label: 'Total Experience (years)', type: 'number', required: true },
      { key: 'employmentStatus', label: 'Employment Status', type: 'select', options: ['Fresher', 'Employed', 'Unemployed', 'Self-employed', 'Student', 'Other'] },
      { key: 'expectedSalary', label: 'Expected Salary', type: 'number' },
      { key: 'noticePeriod', label: 'Notice Period', type: 'text', maxlength: 50 },
      { key: 'linkedInUrl', label: 'LinkedIn URL', type: 'url' },
      { key: 'githubUrl', label: 'GitHub URL', type: 'url' },
      { key: 'portfolioUrl', label: 'Portfolio URL', type: 'url' },
    ],
  },
  {
    title: 'Education',
    fields: [
      { key: 'highestQualification', label: 'Highest Qualification', type: 'text', required: true, maxlength: 100 },
      { key: 'collegeName', label: 'College Name', type: 'text', required: true, maxlength: 150 },
      { key: 'degree', label: 'Degree', type: 'text', required: true, maxlength: 100 },
      { key: 'specialization', label: 'Specialization', type: 'text', maxlength: 100 },
      { key: 'graduationYear', label: 'Graduation Year', type: 'number', required: true },
      { key: 'percentage', label: 'Percentage', type: 'number' },
      { key: 'cgpa', label: 'CGPA (out of 10)', type: 'number' },
    ],
  },
  {
    title: 'Skills & Experience (separate items with commas)',
    fields: [
      { key: 'technicalSkills', label: 'Technical Skills', type: 'text', required: true, list: true },
      { key: 'programmingLanguages', label: 'Programming Languages', type: 'text', list: true },
      { key: 'frameworksAndTechnologies', label: 'Frameworks & Technologies', type: 'text', list: true },
      { key: 'softSkills', label: 'Soft Skills', type: 'text', list: true },
      { key: 'certifications', label: 'Certifications', type: 'text', list: true },
      { key: 'workExperienceDescription', label: 'Work Experience', type: 'textarea', maxlength: 3000 },
      { key: 'projectsDescription', label: 'Projects', type: 'textarea', maxlength: 3000 },
    ],
  },
  {
    title: 'Documents',
    fields: [
      { key: 'coverLetterUrl', label: 'Cover Letter URL', type: 'url' },
      { key: 'certificateUrls', label: 'Certificate URLs', type: 'text', list: true },
      { key: 'experienceLetterUrl', label: 'Experience Letter URL', type: 'url' },
    ],
  },
  {
    title: 'Additional Information',
    fields: [
      { key: 'reasonForJoining', label: 'Reason for Joining', type: 'textarea', required: true, maxlength: 2000 },
      { key: 'suitabilityDescription', label: 'Why are you suitable?', type: 'textarea', required: true, maxlength: 2000 },
      { key: 'interviewAvailability', label: 'Interview Availability', type: 'datetime-local', required: true },
      { key: 'referralSource', label: 'How did you hear about us?', type: 'text', maxlength: 100 },
      { key: 'willingToRelocate', label: 'Willing to relocate', type: 'checkbox' },
      { key: 'willingToWorkRemotely', label: 'Willing to work remotely', type: 'checkbox' },
      { key: 'informationAccurate', label: 'I confirm the information is accurate', type: 'checkbox', required: true },
      { key: 'privacyPolicyAccepted', label: 'I accept the privacy policy', type: 'checkbox', required: true },
    ],
  },
];
