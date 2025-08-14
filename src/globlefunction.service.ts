import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class GloblefunctionService {
  constructor(private _httpClient : HttpClient) { }
  publicKey : string = '-----BEGIN PUBLIC KEY-----MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDTXmw0/xYRrgwY3zz5uNM9c2mPT8SadYUppae785hiXvdMXoYMb+cwMvCrnwZaaJoEC519J24MjZTp/tqtBleV9Y3EQ7zVQt0W0ljIW6FcbuD+IwvV0+j32nxlNHktUO1ZCqoqDDyy9HBZ5w4Eus/M0aXa3gcGymJlT7stIiBGewIDAQAB-----END PUBLIC KEY-----';
  DataEncrypted : string = "";
  
  // RSAFunction(data : string) : string {
  //   debugger;
  //   this.DataEncrypted = '';
  //   var rsa = forge.pki.publicKeyFromPem(this.publicKey);
  //   this.DataEncrypted = window.btoa(rsa.encrypt(data)); 
  //   return this.DataEncrypted;
  // }

  



}
