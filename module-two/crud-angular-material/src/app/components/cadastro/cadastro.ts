import { Component, OnInit, inject } from '@angular/core';
import {FlexLayoutModule} from '@angular/flex-layout'
import {MatCardModule} from '@angular/material/card'
import {MatFormFieldModule} from '@angular/material/form-field'
import {MatInputModule} from '@angular/material/input'
import {MatIconModule} from '@angular/material/icon'
import {MatButtonModule} from '@angular/material/button'
import {MatSelectChange, MatSelectModule} from '@angular/material/select'
import {FormsModule} from '@angular/forms'
import { CommonModule } from '@angular/common';
import {MatSnackBar} from '@angular/material/snack-bar'
import { Cliente } from './cliente';
import { ClienteService } from '../../services/cliente/cliente-service';
import { ActivatedRoute, Router } from '@angular/router';
import {NgxMaskDirective , provideNgxMask} from  'ngx-mask'
import { BrasilapiService } from '../../services/api/brasilapi-service';
import { Estado, Municipio } from '../../services/api/brasilapi.models';

@Component({
  selector: 'app-cadastro',
  imports:
  [
    FlexLayoutModule, 
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    FormsModule, 
    CommonModule,
    NgxMaskDirective
  ],providers:[ 
    provideNgxMask()
  ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})
export class Cadastro implements OnInit{

  cliente: Cliente = Cliente.newClient();
  atualizando : boolean = false;
  ufSelecionada: string = ''
  snack: MatSnackBar = inject(MatSnackBar);
  estados: Estado[] = [];
  municipios: Municipio[] = [];

  constructor(
    private service: ClienteService,
    private BrasilApiservice: BrasilapiService,
    private route: ActivatedRoute,
    private router: Router  
  ){

  }

  ngOnInit(): void {
    this.carregarUFs();

    this.route.queryParamMap.subscribe((query : any) =>{
      const params = query['params']
      const id = params['id']
      if(id){
      
        let clienteEncontrado = this.service.buscarClientePorId(id);
        if(clienteEncontrado){
          this.atualizando = true;
          this.cliente = clienteEncontrado
          if(this.cliente.uf){
            const e = { value : this.cliente.uf}
            this.carregarMunicipios(e as MatSelectChange)
          }
        }
        this.cliente = this.service.buscarClientePorId(id) || Cliente.newClient();
  
      }
    })
  }

  salvar(){
    if(!this.atualizando){
      this.service.salvar(this.cliente);
      this.cliente = Cliente.newClient();
      this.mostarMensagem('Salvo com Sucesso')
    } else{
      this.service.atualizar(this.cliente);
      this.router.navigate(['/Consulta'])
      this.mostarMensagem('Cliente Alterado com Sucesso')
    }
  }

  mostarMensagem(message: string){
    this.snack.open(message , '',{
      duration: 1500
    })
  }

  carregarUFs(){
    this.BrasilApiservice.listarUFs().subscribe({
      next: listaEstados => this.estados = listaEstados,
      error: erro => console.log('algo deu errado! ERROR: ',  erro)
    })
  }

  carregarMunicipios( e : MatSelectChange){
   const ufSelecionada = e.value;

   this.BrasilApiservice.listarMunicipios(ufSelecionada).subscribe({
    next: listarMunicipios => this.municipios = listarMunicipios,
    error : erro => console.log('algo deu errado! ERROR: ', erro)

   })

  }

}
