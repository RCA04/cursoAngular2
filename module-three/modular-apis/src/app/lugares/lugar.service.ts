import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Lugar } from "./lugar";
import { Observable } from "rxjs";
import { environment } from '../../environments/environment'

@Injectable({
    providedIn: 'root'
})

export class LugarService {

    constructor(private http: HttpClient){

    }

    apiUrl:string = environment.apiUrl + '/lugares';

    salvar( lugar : Lugar) : Observable<Lugar>{
        return this.http.post<Lugar>(this.apiUrl, lugar)
    }

    obterTodos() : Observable<Lugar[]>{
        return this.http.get<Lugar[]>(this.apiUrl)
    }

    filtrar(nome:string,categoria:string): Observable<Lugar[]>{
        
        let params = new HttpParams();

        if(nome){
            params = params.set('nome_like', nome)
        }

        if(categoria && categoria !== '-1'){
            params = params.set('categoria', categoria)
        }
        
        return this.http.get<Lugar[]>(this.apiUrl,{
            params: params
        })

    }

}