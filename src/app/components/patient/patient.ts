import { Component } from '@angular/core';
import { addDoc, collection, collectionData, doc, Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Patient } from '../../models/patient.model';
import { FormsModule } from '@angular/forms';
import { deleteDoc } from 'firebase/firestore';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient',
  imports: [FormsModule,CommonModule],
  templateUrl: './patient.html',
  styleUrl: './patient.scss',
})
export class PatientData {
patients$!: Observable<Patient[]>;
patient: Patient = {name: '',age: 0, guardianName:'',address:'', reason:''}
ShowModal = false;
  constructor(private firestore:Firestore){} 
ngOnInit() {
  const ref = collection(this.firestore, 'patients');

  this.patients$ = collectionData(ref, { idField: 'id' }) as Observable<Patient[]>;
}
async addPatient(){
  this.ShowModal = true;
  const ref = collection(this.firestore,'patients');
  await addDoc(ref,this.patient);
  this.patient = {name: '',age: 0, guardianName:'',address:'', reason:''}
}
async deletePatient(id?:string){
  const ref = doc(this.firestore, `patients/${id}`);
  await deleteDoc(ref);
}

openModal(){
  this.ShowModal = true;
}

closeModal(){
  this.ShowModal = false;
}
}