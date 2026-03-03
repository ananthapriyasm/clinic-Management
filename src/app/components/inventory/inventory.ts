import { Component } from '@angular/core';
import{Observable} from 'rxjs';
import { medicine } from '../../models/medicine.model';
import { collection, Firestore,collectionData, doc, addDoc } from '@angular/fire/firestore';
import { deleteDoc, updateDoc } from 'firebase/firestore';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-inventory',
  imports: [FormsModule,CommonModule],
  templateUrl: './inventory.html',
  styleUrl: './inventory.scss',
})
export class Inventory {
inventory$!: Observable <medicine[]>;
  inventory: medicine = { name: '', type: 'tablet', quantity: 0, unit: '', expiryDate: '' };
  showModal = false;

  constructor(private firestore:Firestore){}
  
  ngOnInit(){
    const ref = collection(this.firestore,'inventory');
    this.inventory$ = collectionData (ref,{idField:'id'}) as Observable<medicine[]>;
  }
 async addItem(){
  const ref = collection(this.firestore,'inventory');
  await addDoc(ref,this.inventory);
  this.inventory = { name: '', type: 'tablet', quantity: 0, unit: '', expiryDate: '' };
 } 

 async deleteItem(id?:string){
  const ref = doc(this.firestore,`inventory/${id}`);
  await deleteDoc(ref);
 }

 async updateItem(id:string, data: medicine){
  const ref = doc (this.firestore,`inventory/${id}`);
  await updateDoc(ref, {
    name: data.name,
    type: data.type,
    quantity: data.quantity,
    unit: data.unit,
    expiryDate: data.expiryDate
  });
 }
}

