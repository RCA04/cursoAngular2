import { Component, OnInit} from '@angular/core';
import { MatInputModule } from  '@angular/material/input';
import { MatCardModule } from  '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Cliente } from '../cadastro/cliente';
import { ClienteService } from '../../services/cliente/cliente-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-consulta',
  imports: [
    MatInputModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    MatButtonModule,
    FlexLayoutModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss',
})
export class Consulta implements OnInit {

  nomeBusca : string = '';
  deletando : boolean = false;
  listaClientes: Cliente[] = [];
  colunasTabela: string[] = ["id", "nome", "cpf", "dataNascimento", "email", 'acoes'];

  constructor (
    private service: ClienteService,
    private router : Router
  ){
    

  }

  ngOnInit(){
    this.listaClientes = this.service.pesquisarCliente("");
  }

  pesquisar(){
    this.listaClientes = this.service.pesquisarCliente(this.nomeBusca)
  }

  preparaEditar(id : string){
    this.router.navigate(['/Cadastro'], {queryParams:{'id': id}})

  }

  preparaDeletar(id : string){
    this.deletando = true;
  }

  deletar(cliente: Cliente){
    this.service.deletar(cliente);
    this.listaClientes = this.service.pesquisarCliente("");
    this.deletando = false;
  }
  

}
