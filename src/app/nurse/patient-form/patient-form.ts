import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';   // ✅ Import this

@Component({
  selector: 'app-patient-form',
  imports: [FormsModule],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.scss',
})
export class PatientForm {

}
