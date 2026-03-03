import { Routes } from '@angular/router';
import { NurseDashboard } from './nurse/nurse-dashboard/nurse-dashboard';
import { PatientForm } from './nurse/patient-form/patient-form';
import { DoctorDashboard } from './components/doctor-dashboard/doctor-dashboard';
import { PrescriptionSummary } from './components/prescription-summary/prescription-summary';
import { Inventory } from './components/inventory/inventory';
import { PatientData } from './components/patient/patient';

export const routes: Routes = [
 { path: '', redirectTo: 'nurse', pathMatch: 'full' },
 { path: 'nurse', component: NurseDashboard },
 { path: 'nurse/add-patient', component: PatientForm },
  { path: 'doctor', component: DoctorDashboard },
  {path:'summary',component:PrescriptionSummary},
  {path:'inventory',component:Inventory},
  {path:'patient',component:PatientData}


];
