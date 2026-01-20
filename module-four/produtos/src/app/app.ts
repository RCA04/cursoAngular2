import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Produto{
  nome:string;
  valor:number;
  imagem: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [
    CommonModule
  ]
})
export class App {
  produtos: Produto[] = [
    {
      nome: 'camiseta angular',
      valor: 79.90,
      imagem: 'https://picsum.photos/id/1/200/150'
    },

    {
      nome: 'caneca',
      valor: 49.90,
      imagem: 'https://picsum.photos/id/10/200/150'
    },

    {
      nome: 'Mouse',
      valor: 149.90,
      imagem: 'https://picsum.photos/id/25/200/150'
    }



    ]
}
