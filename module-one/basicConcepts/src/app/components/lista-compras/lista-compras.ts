import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemLista} from './carlist';
import { NgClass } from '@angular/common';


@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, NgClass],
  templateUrl: './lista-compras.html',
  styleUrl: './lista-compras.scss',
})
export class ListaCompras {

  lista: ItemLista[] = [];
  item:string = '';

  adicionarItem(){
    let itemLista = new ItemLista();
    itemLista.nome = this.item;
    itemLista.id = this.lista.length + 1;

    this.lista.push(itemLista);

    this.item = '';
  }

  riscarItem(i:ItemLista){
    i.listed = !i.listed
  }

  cleanupList(){
    this.lista = [];
  }

}
