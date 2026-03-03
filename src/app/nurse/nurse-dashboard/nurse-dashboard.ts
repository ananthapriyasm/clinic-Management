import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { addDoc, deleteDoc, doc, Firestore, query, updateDoc, where } from '@angular/fire/firestore';
import { collectionData } from '@angular/fire/firestore';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Patient } from '../../models/patient.model';
import { collection, onSnapshot } from '@angular/fire/firestore';import { sort } from '../../services/sort';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-nurse-dashboard',
  imports: [FormsModule,CommonModule],
  standalone: true,
  templateUrl: './nurse-dashboard.html',
  styleUrl: './nurse-dashboard.scss',
})
export class NurseDashboard {
 patients$!: Observable<any[]>;
  selectedPatient: any = {};

 showModal = false;
patients: Patient[] = [];
 patient:Patient = {
    name: '',
    age: 0,
    guardianName: '',
    address: '',
    reason: '',
    createdAt: new Date(),
    status: 'pending'
  };
  
constructor(private firestore: Firestore, private sort: sort) {}

ngOnInit() {
  const ref = collection(this.firestore, 'patients');

  this.patients$ = collectionData(ref, { idField: 'id' }).pipe(
    map((data) => {
      const patients = data as Patient[]; // 👈 cast here
      return this.sort.sortByStatus(patients);
    })
  );
}
  

  openModal() {
      console.log("Button clicked"); // ✅ debug

    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  async addPatient() {

    const ref = collection(this.firestore, 'patients');
    await addDoc(ref, this.patient);

    alert("Patient Added Successfully");

    // Reset form
    this.patient = {
      name: '',
      age: 0,
      guardianName: '',
      address: '',
      reason: '',
      createdAt: new Date(),
      status : 'pending'
    };

    this.closeModal();
  }
  async updatePatient() {

  // ✅ Check ID
  if (!this.selectedPatient?.id) {
    alert("Patient ID not found!");
    return;
  }

  // ✅ Firestore document reference
  const ref = doc(this.firestore, `patients/${this.selectedPatient.id}`);

  // ✅ Remove id field before update
  const { id, ...patientData } = this.selectedPatient;

  try {
    await updateDoc(ref, patientData);
    alert("Patient Updated Successfully");

    this.closeEdit(); // close modal
  } 
  catch (error) {
    console.error("Update Error:", error);
    alert("Failed to update patient");
  }
}

   async deletePatient(id: string) {
    const ref = doc(this.firestore, `patients/${id}`);
    await deleteDoc(ref);
    alert("Patient Deleted");
  }
  showEditModal = false;

  
  
   editPatient(patient: any) {
    this.selectedPatient = { ...patient };
    this.showEditModal = true;
  }

   closeEdit() {
    this.showEditModal = false;
  }
async sendToDoctor(patientId: string) {
  this.showModal = false;

 if (!patientId) {
    console.error('Patient ID missing:', patientId);
    return;
  }

  try {
    const ref = doc(this.firestore, `patients/${patientId}`);
    await updateDoc(ref, {
      status:'sent'
    });
  } catch (error) {
    console.error('Failed to send to doctor:', error);
  }
}
}

