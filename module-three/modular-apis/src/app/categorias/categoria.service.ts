import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Categoria } from "./categoria";
import { Observable } from "rxjs";
import { environment } from '../../environments/environment'

@Injectable({
    providedIn:'root'
})
export class CategoriaService{
    constructor(private http: HttpClient){

    }

    api:string = environment.apiUrl + '/categorias';

    salvar(categoria:Categoria): Observable<Categoria>{
        return this.http.post<Categoria>(this.api, categoria);
    }

    obterTodas():Observable<Categoria[]>{
        return this.http.get<Categoria[]>(this.api);
    }
}