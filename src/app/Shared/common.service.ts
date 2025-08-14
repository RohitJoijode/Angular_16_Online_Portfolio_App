import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export abstract class CommonService<T> {
  protected defaultHeaders: HttpHeaders;
  //constructor(private _httpClient: HttpClient) {}

  constructor(protected _httpClient: HttpClient) {
    this.defaultHeaders = new HttpHeaders({
      'Content-Type': 'application/json',
      //'Authorization': 'Bearer your-token-here',
      'Username': 'admin',
      'Password': 'admin@123'
    });
  }

   protected getHeaders(customHeaders?: HttpHeaders): HttpHeaders {
    return customHeaders || this.defaultHeaders;
  }

  public getAll(Url: string, customHeaders?: HttpHeaders): Observable<T[]> {
    return this._httpClient.get<T[]>(Url, { 
      headers: this.getHeaders(customHeaders) 
    });
  }

  public get(Url: string, id: string, customHeaders?: HttpHeaders): Observable<T> {
    return this._httpClient.get<T>(`${Url}/${id}`, { 
      headers: this.getHeaders(customHeaders) 
    });
  }

  public add(Url: string, data: T, customHeaders?: HttpHeaders): Observable<T> {
    return this._httpClient.post<T>(Url, data, { 
      headers: this.getHeaders(customHeaders) 
    });
  }

  public update(Url: string, data: T, customHeaders?: HttpHeaders): Observable<T> {
    return this._httpClient.put<T>(Url, data, { 
      headers: this.getHeaders(customHeaders) 
    });
  }

  public delete(Url: string, id: string, customHeaders?: HttpHeaders): Observable<unknown> {
    return this._httpClient.delete<unknown>(`${Url}/${id}`, { 
      headers: this.getHeaders(customHeaders) 
    });
  }

  // In your service file
fileDownload(url: string): Observable<Blob> {
  return this._httpClient.get(url, {
    responseType: 'blob',
    headers: this.getHeaders(this.defaultHeaders)
  })

  }
 
}

  
  

