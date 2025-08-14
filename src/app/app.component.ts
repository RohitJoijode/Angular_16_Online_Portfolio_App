import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonService } from './Shared/common.service';
import { NgForm, NgModel } from '@angular/forms';
import { GloblefunctionService } from 'src/globlefunction.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment.development';
import { SharedService } from './Shared/shared.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  apiURL = environment.apiURL;  
  // Form data model
  contactData = {
    name: '',
    emailId: '',  // Make sure this matches your template
    message: ''
  };
  Url: string = "";
  constructor(private toastService : SharedService,private Service: CommonService<any>,private _httpClient : HttpClient,private router: Router,private globlefunction : GloblefunctionService) {}

  // Reference to the form
  @ViewChild('contactForm') contactForm!: NgForm;

  OnclickSubmit() {
    debugger;
    if (this.contactForm.valid) {
      console.log('Form data:', this.contactData);
      this.Url = this.apiURL + "/Portpholio/SaveDataFromPortpholio";
      this.Service.add(this.Url,this.contactData).subscribe((e: any) => {
        //console.log(e);
        if(e.isSuccess){
         this.contactForm.resetForm();
         this.contactData = {name: '', emailId: '',message: ''};
         this.toastService.showSuccess(e.message);
         //window.alert('Data submit Successfully!!!!');
        }else{
          this.toastService.showError(e.message);
          //window.alert('Something went wrong !!!');
        }
         
      });
      // Your submission logic here
    }
  }

  downloadResume() {
    debugger;
    this.Url = this.apiURL + "/Portpholio/DownloadResume";
  this.Service.fileDownload(this.Url).subscribe(blob => {
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'Rohit_Ram_Joijode_Resume.pdf';
    link.click();
    window.URL.revokeObjectURL(downloadUrl);
  });
}
}