export enum DocumentType {
  OFFER_LETTER = 'Offer Letter',
  JOINING_LETTER = 'Joining Letter',
  EXPERIENCE_LETTER = 'Experience Letter',
}

export interface CandidateData {
  fullName: string;
  email: string;
  employeeId: string;
  position: string;
  department: string;
  joiningDate: string;
  salary: string;
  companyName: string;
  documentType: DocumentType;
}

export interface TemplateConfig {
  title: string;
  body: string; // Contains placeholders like {{fullName}}
}
