import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { collection, doc, Firestore, onSnapshot, updateDoc } from '@angular/fire/firestore';
import { ActivatedRoute } from '@angular/router';
import { Patient } from '../../models/patient.model';
import { FormsModule } from '@angular/forms';
import { sort } from '../../services/sort';

@Component({
  selector: 'app-prescription-summary',
  imports: [CommonModule,FormsModule],
  templateUrl: './prescription-summary.html',
  styleUrl: './prescription-summary.scss',

})
export class PrescriptionSummary {
prescriptions :any[]=[];
patient! : Patient;
selectedPrescription:any = null;
isModalOpen:boolean = false;
constructor(private firestore: Firestore,private cdr: ChangeDetectorRef, private sort:sort)
 {
}

ngOnInit(): void {
  const prescriptionRef = collection(this.firestore, 'prescriptions');
  onSnapshot(prescriptionRef, (snapshot) => {
    this.prescriptions = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    this.prescriptions = this.sort.sortByStatus(this.prescriptions);
    console.log(this.prescriptions);
    this.cdr.detectChanges();
    
  });
  
}

openModal(p: any) {
  this.selectedPrescription = p;
  this.isModalOpen = true;
}

closeModal() {
  this.isModalOpen = false;
  this.selectedPrescription = null;
}

async updatePrescription(){
  if(!this.selectedPrescription) return;
const prescriptionRef = doc(this.firestore,'prescriptions',this.selectedPrescription.id);

await updateDoc(prescriptionRef,{
  status:'completed'
})
const patientRef =doc(this.firestore,'patients',this.selectedPrescription.patientId);

await updateDoc(patientRef,{
  status:'completed'
})
this.closeModal();

}
async completePatient(id: string) {

  if (!id) {
    console.log("ID missing");
    return;
  }

  const patientRef = doc(this.firestore, `patients/${id}`);
console.log(id);

  await updateDoc(patientRef, {
    status: 'completed'
  });
   const prescriptionRef = doc(this.firestore, `prescriptions/${this.selectedPrescription.id}`);
  await updateDoc(prescriptionRef, {
    status: 'completed'
  });

console.log(id);

  alert("Patient Completed");

  this.closeModal(); // optional
}

}
