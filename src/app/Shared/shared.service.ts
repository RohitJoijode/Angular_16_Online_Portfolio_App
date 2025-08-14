import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor() { }
  private toastSubject = new BehaviorSubject<{message: string, type: 'success' | 'error'} | null>(null);
  toast$ = this.toastSubject.asObservable();

  showSuccess(message: string) {
    this.toastSubject.next({ message, type: 'success' });
    setTimeout(() => this.dismiss(), 3000);
  }

  showError(message: string) {
    this.toastSubject.next({ message, type: 'error' });
    setTimeout(() => this.dismiss(), 3000);
  }

  dismiss() {
    this.toastSubject.next(null);
  }
}
