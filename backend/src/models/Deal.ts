export type DealStage = 'New Lead' | 'Contacted' | 'Proposal' | 'Won' | 'Lost';

export interface Deal {
  id: string;
  userId: string;
  contactId: string;
  value: number;
  stage: DealStage;
  createdAt: Date;
}
