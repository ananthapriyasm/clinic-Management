export interface Visit {
  id?: string;
  patientId: string;
  visitDate: any;
  illnessCause: string;
  previousTablets: string[];
  previousInjections: string[];
}
