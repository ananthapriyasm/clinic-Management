export type PatientStatus =
  | 'pending'
  | 'sent'
  | 'consulting'
  | 'waiting_medicine'
  | 'completed';

export interface Patient {
  id?: string;            // Firestore document ID
  name: string;
  age: number;
  guardianName: string;
  address: string;
  reason: string;          // Reason for visit
  createdAt?: any;
  status?: PatientStatus;
}
