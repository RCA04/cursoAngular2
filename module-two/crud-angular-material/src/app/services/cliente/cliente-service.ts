import { Injectable } from '@angular/core';
import { Cliente } from '../../components/cadastro/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  
  static REPO_CLIENTES =  "_CLIENTES";

  salvar(cliente:Cliente){
    console.log(cliente)
  }
  
  obterStorage() : Cliente[] { 

    const repositorioClientes = localStorage.getItem(ClienteService.REPO_CLIENTES) 
    if(repositorioClientes){
      const clientes: Cliente[] = JSON.parse(repositorioClientes)
      return clientes;
    }

    const clientes : Cliente[] = [];
      localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes))
      return clientes;
    
  }

}
