export interface Prescription {
  id?: string;
  patientId: string;
  doctorName: string;
  tablets: string[];
  injections: string[];
  notes?: string;
  date: any;
  status : 'sent' | 'completed';

}
