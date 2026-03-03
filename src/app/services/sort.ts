import { Injectable } from '@angular/core';
import { STATUS } from '../constants/status.constants';

@Injectable({
  providedIn: 'root',
})
export class sort {

   constructor() { }

  sortByStatus(data: any[]) {
    return data.sort((a, b) => {
      if (a.status === 'completed' && b.status !== 'completed') return 1;
      if (a.status !== 'completed' && b.status === 'completed') return -1;
      return 0;
    });
  }
}

