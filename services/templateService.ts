import { CandidateData, DocumentType } from '../types';

const OFFER_LETTER_TEMPLATE = `
Date: {{currentDate}}

To,
{{fullName}}

Subject: Offer of Employment

Dear {{fullName}},

We are pleased to offer you the position of {{position}} at {{companyName}} in our {{department}} department. We were impressed with your skills and experience and believe you will be a valuable asset to our team.

Your annual Cost to Company (CTC) will be {{salary}}. Your expected joining date is {{joiningDate}}.

We look forward to welcoming you to the {{companyName}} family.

Sincerely,

HR Manager
{{companyName}}
`;

const JOINING_LETTER_TEMPLATE = `
Date: {{currentDate}}

To,
{{fullName}}
Employee ID: {{employeeId}}

Subject: Appointment Letter

Dear {{fullName}},

Welcome to {{companyName}}! We are delighted to have you on board as a {{position}} in the {{department}} department, effective from {{joiningDate}}.

We look forward to a long and successful journey together.

Best Regards,

HR Department
{{companyName}}
`;

const EXPERIENCE_LETTER_TEMPLATE = `
Date: {{currentDate}}

TO WHOM IT MAY CONCERN

This is to certify that Mr./Ms. {{fullName}} (Employee ID: {{employeeId}}) was employed with {{companyName}} as a {{position}} in the {{department}} department.

Their employment tenure was from {{joiningDate}} to {{currentDate}}. During their tenure, we found them to be sincere, hardworking, and result-oriented.

We wish them all the best in their future endeavors.

Authorized Signatory,
{{companyName}}
`;

export const getTemplateRaw = (type: DocumentType): string => {
  switch (type) {
    case DocumentType.OFFER_LETTER:
      return OFFER_LETTER_TEMPLATE;
    case DocumentType.JOINING_LETTER:
      return JOINING_LETTER_TEMPLATE;
    case DocumentType.EXPERIENCE_LETTER:
      return EXPERIENCE_LETTER_TEMPLATE;
    default:
      return '';
  }
};

export const generateDocumentContent = (data: CandidateData): string => {
  let template = getTemplateRaw(data.documentType);
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Replace placeholders
  template = template.replace(/{{fullName}}/g, data.fullName);
  template = template.replace(/{{email}}/g, data.email);
  template = template.replace(/{{employeeId}}/g, data.employeeId);
  template = template.replace(/{{position}}/g, data.position);
  template = template.replace(/{{department}}/g, data.department);
  template = template.replace(/{{joiningDate}}/g, data.joiningDate);
  template = template.replace(/{{salary}}/g, data.salary);
  template = template.replace(/{{companyName}}/g, data.companyName);
  template = template.replace(/{{currentDate}}/g, currentDate);

  return template;
};
