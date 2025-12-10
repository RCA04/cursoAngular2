import { Component, OnInit, inject} from '@angular/core';
import { MatInputModule } from  '@angular/material/input';
import { MatCardModule } from  '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import {MatSnackBar} from '@angular/material/snack-bar'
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
  listaClientes: Cliente[] = [];
  colunasTabela: string[] = ["id", "nome", "cpf", "dataNascimento", "email", 'acoes'];
  snack: MatSnackBar = inject(MatSnackBar);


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

  preparaDeletar(cliente:Cliente){
    cliente.deletando = true;
  }

  deletar(cliente: Cliente){
    this.service.deletar(cliente);
    this.listaClientes = this.service.pesquisarCliente("");
    this.mostarMensagem('Cliente Deletado com Sucesso')
  }

  mostarMensagem(message: string){
  this.snack.open(message , '',{
    duration: 1500
  })
};
  
}
