import { Component } from '@angular/core';
import { SharedService } from '../Shared/shared.service';
@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css']
})
export class ToastComponent {
toast$ = this.toastService.toast$;

  constructor(private toastService: SharedService) {}

  dismiss() {
    this.toastService.dismiss();
  }
}
