import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Patient } from '../../models/patient.model';
import { CommonModule } from '@angular/common';
import { addDoc, deleteDoc, doc, Firestore, orderBy, query, updateDoc, where } from '@angular/fire/firestore';
import { collection, collectionData } from '@angular/fire/firestore';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { sort } from '../../services/sort';
import { onSnapshot } from 'firebase/firestore';
@Component({
  selector: 'app-doctor-dashboard',
  imports: [CommonModule,FormsModule],
  templateUrl: './doctor-dashboard.html',
  styleUrl: './doctor-dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DoctorDashboard {
  inventory :any[] =[];
patients$! : Observable<Patient[]>
selectedPatient: Patient | null =null;
isModalOpen = false;
medicineList: string[] = [];
medicineName: string = "";
 prescription = {
    notes: ''
  };
    loading: boolean = false;

  constructor(private firestore: Firestore,private cdr: ChangeDetectorRef,private sort:sort) {}

ngOnInit() {
  const ref = collection(this.firestore, 'patients');

  const nonPendingQuery = query(
    ref,
    where('status', '!=', 'pending'), // 👈 exclude pending
    orderBy('status') // required when using !=
  );

  this.patients$ = collectionData(nonPendingQuery, { idField: 'id' }).pipe(
    map((data) =>{
      const patients = data as Patient[]; // 👈 cast here
      return this.sort.sortByStatus(patients);
    })
  )

  const invRef = collection(this.firestore,'inventory');
  onSnapshot(invRef, (snapshot) => {
    this.inventory = snapshot.docs.map(doc => doc.data());
})
}
openModel(patient:Patient){
  this.selectedPatient = patient;
   this.isModalOpen = true;

     const pateintRef = doc(this.firestore,'patients',patient.id!);
       updateDoc(pateintRef, {status: 'consulting'})


}
closeModel(){
   this.isModalOpen = false;
   this.selectedPatient = null;
}
addMedicine(){
  if(this.medicineName.trim() !== ''){
    this.medicineList.push(this.medicineName.trim());
    this.medicineName = "";
  }
}
removeMedicine(med:string){

  this.medicineList = this.medicineList.filter(m => m !== med)
}
async addPrescription(){
  if(!this.selectedPatient){
    alert('please select a patient');
    return;
  }
  if(this.medicineList.length === 0){
    alert("Add at least one medicine");
    return
  }
  this.loading = true;

  try{
  const prescriptionData = {
    patientId : this.selectedPatient.id,
    patientName: this.selectedPatient.name,
    medcine: this.medicineList,
    notes: this.prescription.notes,
    date: new Date(),
    status: 'sent-to-pharmacy'
  };
const prescriptionRef = collection(this.firestore, 'prescriptions');
await addDoc(prescriptionRef, prescriptionData);

if (!this.selectedPatient?.id) {
  console.error('Patient ID not found');
  return;
}
const patientDocRef = doc(this.firestore,'patients',this.selectedPatient.id);
  await updateDoc(patientDocRef,{
    status: 'completed'
  });
  alert('Prescription added successfully');
  this.closeModel();


this.medicineList = [];
this.prescription.notes = "";
this.selectedPatient = null;
}
catch (error) {
    console.error('Failed to send to doctor:', error);
  }
}
async submitPrescription() {

  if (!this.selectedPatient?.id) return;

  // 1️⃣ Save prescription
  await addDoc(collection(this.firestore, 'prescriptions'), {
    patientId: this.selectedPatient.id,
    patientName: this.selectedPatient.name,
    age: this.selectedPatient.age,
    issue: this.selectedPatient.reason,
    notes: this.prescription.notes,
    medicines: this.medicineList,
    status: 'sent',
    createdAt: new Date()
  });

  // 
  // 
  const patientRef = doc(this.firestore, 'patients', this.selectedPatient.id);

  await updateDoc(patientRef, {
    status: 'Waiting_medicine'
  });

  alert("Prescription Sent Successfully");
  this.closeModel();
}
get filteredMedicines() {
  return this.inventory.filter(item =>
    item.type === 'tablet' &&
    item.name.toLowerCase().includes((this.medicineName || '').toLowerCase())
  );
}
}