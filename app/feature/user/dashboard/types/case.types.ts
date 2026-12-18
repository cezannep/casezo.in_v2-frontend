export type CaseStatus = 'In Progress' | 'Pending' | 'Completed' | 'Closed';
export type CaseFilter = 'All Cases' | CaseStatus;
export interface LegalCase {
  id: string;
  title: string;
  lawyer: string;
  initials: string;
  status: CaseStatus;
  updated: string;
  color: string;
  background: string;
}
